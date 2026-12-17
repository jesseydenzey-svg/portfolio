// Personnage 3D plein pied (three.js + modèle GLB). Il arrive en marchant, puis respire et suit le curseur.
// Repli : si WebGL, three.js ou le modèle manquent, la photo du héros reste affichée.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const box = document.querySelector('.hero-photo'), img = box && box.querySelector('img');
if (img) init();

function init() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = new URLSearchParams(location.search);
  const OUTFIT = new T.Color('#' + (q.get('tenue') || '14141c')); // couleur haut + pantalon (?tenue=ff3d9a pour tester)
  const FREEZE = q.has('t') ? +q.get('t') : null;                  // ?t=1.5 fige l'animation (tests)
  const H = 1.8;                                                    // hauteur du personnage dans la scène

  const cv = document.createElement('canvas');
  let gl;
  try { gl = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch { return; }
  gl.setPixelRatio(Math.min(devicePixelRatio, 2));
  gl.outputColorSpace = T.SRGBColorSpace;
  cv.className = 'hero-3d'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', img.alt);

  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 3 / 4, .1, 50), me = new T.Group();
  cam.position.set(0, 1.0, 3.85); cam.lookAt(0, .93, 0);
  scene.add(new T.HemisphereLight(0xffffff, 0x8a8fc0, 2.1));
  const light = (c, i, x, y, z) => { const l = new T.DirectionalLight(c, i); l.position.set(x, y, z); scene.add(l); };
  light(0xffffff, 1.2, 2, 3, 4); light(0xff3d9a, 2.2, -3, 2, -3); light(0xffd60a, 1.2, 3, 1, -3);
  scene.add(me);

  // ombre au sol
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,0,50,.55)'); g.addColorStop(1, 'rgba(0,0,50,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const shadow = new T.Mesh(new T.PlaneGeometry(1.5, 1.5), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .005; scene.add(shadow);

  let mesh, pos0, nor0, wL, wR, hipY;
  new GLTFLoader().load('/assets/3d/jessey.glb', gltf => {
    mesh = gltf.scene.getObjectByProperty('isMesh', true);
    if (!mesh) return;
    // recadrage : pieds au sol, centré, hauteur H
    const geo = mesh.geometry; geo.computeBoundingBox();
    const b = geo.boundingBox, s = H / (b.max.y - b.min.y);
    geo.applyMatrix4(new T.Matrix4().makeScale(s, s, s).premultiply(new T.Matrix4().makeTranslation(-(b.max.x + b.min.x) / 2 * s, -b.min.y * s, -(b.max.z + b.min.z) / 2 * s)));
    mesh.position.set(0, 0, 0); mesh.rotation.set(0, 0, 0); mesh.scale.set(1, 1, 1);
    recolor(mesh.material);
    geo.setAttribute('oy', new T.BufferAttribute(Float32Array.from(geo.attributes.position.array.filter((_, i) => i % 3 === 1)), 1));
    setupLegs(geo);
    me.add(mesh); box.classList.add('has3d'); img.after(cv); start();
  });

  // Recolore la tenue : zone (au-dessus des chaussures, sous le cou) ET pas de la peau. oy = hauteur d'origine (les jambes bougent)
  function recolor(m) {
    m.onBeforeCompile = sh => {
      sh.uniforms.uShirt = { value: OUTFIT }; sh.uniforms.uH = { value: H };
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float oy; varying float vY;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvY = oy;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vY; uniform vec3 uShirt; uniform float uH;')
        .replace('#include <map_fragment>', `#include <map_fragment>
        {
          vec3 c = diffuseColor.rgb;
          float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), sat = (mx - mn) / max(mx, .001);
          float zone = smoothstep(.07 * uH, .10 * uH, vY) * (1. - smoothstep(.86 * uH, .9 * uH, vY));
          float skin = smoothstep(.02, .06, c.r - c.g) * step(c.b, c.g + .01) * (1. - smoothstep(.4, .52, mx)) * smoothstep(.15, .3, sat);
          float k = zone * (1. - skin);
          float shade = .55 + .6 * smoothstep(.2, .95, mx);
          diffuseColor.rgb = mix(c, uShirt * shade, k);
        }`);
    };
  }

  // Pas de squelette dans le modèle : on fait pivoter chaque jambe autour de sa hanche, avec un dégradé à la ceinture.
  function setupLegs(geo) {
    const p = geo.attributes.position, n = geo.attributes.normal, N = p.count;
    pos0 = Float32Array.from(p.array); nor0 = Float32Array.from(n.array);
    hipY = .5 * H; wL = new Float32Array(N); wR = new Float32Array(N);
    const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
    for (let i = 0; i < N; i++) {
      const vx = pos0[i * 3], vy = pos0[i * 3 + 1], leg = sm(hipY + .05, hipY - .12, vy), side = sm(-.025, .025, vx);
      wR[i] = leg * side; wL[i] = leg * (1 - side);
    }
  }
  function swing(a) { // a = angle de la jambe gauche (rad), la droite fait l'inverse
    if (!pos0) return;
    const p = mesh.geometry.attributes.position, n = mesh.geometry.attributes.normal;
    for (let i = 0; i < p.count; i++) {
      const w1 = wL[i], w2 = wR[i];
      const ang = a * w1 - a * w2; // une seule des deux est non nulle (sauf au milieu)
      const o = i * 3;
      if (!ang) { p.array[o] = pos0[o]; p.array[o + 1] = pos0[o + 1]; p.array[o + 2] = pos0[o + 2]; n.array[o] = nor0[o]; n.array[o + 1] = nor0[o + 1]; n.array[o + 2] = nor0[o + 2]; continue; }
      const cs = Math.cos(ang), sn = Math.sin(ang), y = pos0[o + 1] - hipY, z = pos0[o + 2];
      p.array[o] = pos0[o]; p.array[o + 1] = hipY + y * cs - z * sn; p.array[o + 2] = y * sn + z * cs;
      const ny = nor0[o + 1], nz = nor0[o + 2];
      n.array[o] = nor0[o]; n.array[o + 1] = ny * cs - nz * sn; n.array[o + 2] = ny * sn + nz * cs;
    }
    p.needsUpdate = n.needsUpdate = true;
  }

  // animation : il arrive en marchant vers l'écran, puis respire et suit le curseur
  let px = 0, py = 0, yaw = 0, tilt = 0;
  addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; });
  const WALK = 3.2; let lastA = 0;
  function pose(t) {
    const p = Math.min(1, t / WALK), e = 1 - Math.pow(1 - p, 3), moving = 1 - e, ph = t * 7;
    me.position.z = -7 * moving;
    me.position.y = Math.abs(Math.sin(ph)) * .04 * moving;
    const a = Math.sin(ph) * .5 * moving; if (a !== lastA) { swing(a); lastA = a; }
    me.scale.y = 1 + Math.sin(t * 1.7) * .006 * e;
    yaw += (px * .5 * e - yaw) * .06; tilt += (py * .05 * e - tilt) * .06;
    me.rotation.set(tilt + .03 * moving, Math.PI + yaw + Math.sin(ph) * .06 * moving, Math.sin(ph) * .02 * moving);
    shadow.scale.setScalar(1 - .15 * moving);
  }
  function resize() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    gl.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  function start() {
    new ResizeObserver(resize).observe(cv); resize();
    if (reduce || FREEZE !== null) { pose(FREEZE ?? 99); gl.render(scene, cam); return; }
    let on = true, t0 = performance.now();
    new IntersectionObserver(([e]) => { on = e.isIntersecting; }).observe(box);
    (function loop(now) { if (on) { pose((now - t0) / 1000); gl.render(scene, cam); } requestAnimationFrame(loop); })(t0);
  }
}
