// Personnage 3D plein pied (three.js). Le visage est la photo de Jessey projetée sur la tête.
// Repli : si WebGL ou three.js manque, la photo du héros reste affichée.
(() => {
  const box = document.querySelector('.hero-photo'), img = box && box.querySelector('img');
  if (!img || !window.THREE) return;
  const T = THREE, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas');
  let gl;
  try { gl = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch { return; }
  gl.setPixelRatio(Math.min(devicePixelRatio, 2));
  cv.className = 'hero-3d'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', img.alt);

  const face = new Image();
  face.onload = () => { build(); box.classList.add('has3d'); img.after(cv); start(); };
  face.src = '/assets/img/jessey.webp';

  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 3 / 4, .1, 50), me = new T.Group();
  cam.position.set(0, 1.0, 3.85); cam.lookAt(0, .93, 0);
  scene.add(new T.HemisphereLight(0xffffff, 0x2433f5, 1.6));
  const light = (c, i, x, y, z) => { const l = new T.DirectionalLight(c, i); l.position.set(x, y, z); scene.add(l); };
  light(0xffffff, 1.8, 2, 3, 4); light(0xff3d9a, 2.4, -3, 2, -3); light(0xffd60a, 1.4, 3, 1, -3);
  scene.add(me);

  const mat = c => new T.MeshStandardMaterial({ color: c, roughness: .72 });
  const SKIN = 0x5d3b29, SHIRT = 0xf3f3fb, PANTS = 0x1c2038, SHOE = 0xf6f6f6, HAIR = 0x15100d;
  const V = (a) => new T.Vector3(...a);
  // capsule entre deux points
  const limb = (a, b, r, m) => {
    const A = V(a), d = V(b).sub(A), len = d.length();
    const mesh = new T.Mesh(new T.CapsuleGeometry(r, Math.max(len - 2 * r, .001), 6, 16), m);
    mesh.position.copy(A).addScaledVector(d, .5);
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    return mesh;
  };
  const ball = (p, r, m) => { const s = new T.Mesh(new T.SphereGeometry(r, 20, 16), m); s.position.set(...p); return s; };
  const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

  const legs = [], upper = new T.Group(), chest = new T.Group(), head = new T.Group();
  function build() {
    const skin = mat(SKIN), shirt = mat(SHIRT), pants = mat(PANTS), shoe = mat(SHOE);
    // jambes : pivot à la hanche pour le pas
    [-1, 1].forEach(s => {
      const g = new T.Group(); g.position.set(s * .1, .97, 0);
      g.add(limb([0, 0, 0], [0, -.45, 0], .098, pants), limb([0, -.45, 0], [0, -.88, 0], .068, pants), ball([0, -.45, 0], .075, pants),
        limb([0, -.9, -.03], [0, -.93, .15], .066, shoe));
      me.add(g); legs.push(g);
    });
    me.add(limb([-.1, .98, 0], [.1, .98, 0], .125, pants));
    upper.position.set(0, .97, 0); me.add(upper);
    const U = y => y - .97; // coordonnées locales du haut du corps
    // buste (respire) + épaules
    const torso = limb([0, U(1.0), 0], [0, U(1.46), 0], .13, shirt); torso.scale.set(1.85, 1, .82);
    chest.add(torso, ball([.245, U(1.38), 0], .072, shirt), ball([-.245, U(1.38), 0], .072, shirt));
    // bras croisés comme sur les photos
    [-1, 1].forEach(s => {
      const sh = [s * .255, U(1.38), 0], el = [s * .29, U(1.14), .06], hand = [-s * .2, U(1.24), s > 0 ? .2 : .25];
      chest.add(limb(sh, lerp3(sh, el, .6), .068, shirt), limb(lerp3(sh, el, .6), el, .056, skin),
        limb(el, hand, .05, skin), ball(hand, .05, skin));
    });
    chest.position.y = 0; upper.add(chest);
    // tête : crâne + visage (photo) + cheveux
    head.position.set(0, U(1.66), 0);
    upper.add(limb([0, U(1.46), 0], [0, U(1.6), 0], .05, skin), head);
    const sc = [.95, 1.18, 1.02];
    const skull = new T.Mesh(new T.SphereGeometry(.105, 32, 24), skin); skull.scale.set(...sc);
    head.add(skull);
    const ft = new T.CanvasTexture(faceCanvas()); ft.colorSpace = T.SRGBColorSpace;
    const patch = new T.Mesh(new T.SphereGeometry(.109, 40, 40, Math.PI / 2 - .66, 1.32, .95, 1.6),
      new T.MeshBasicMaterial({ map: ft, transparent: true }));
    patch.scale.set(...sc); head.add(patch);
    const hair = mat(HAIR);
    const cap = new T.Mesh(new T.SphereGeometry(.116, 32, 20, 0, Math.PI * 2, 0, 1.0), hair);
    const back = new T.Mesh(new T.SphereGeometry(.116, 32, 20, Math.PI / 2 + .66, Math.PI * 2 - 1.32, 1.0, 1.0), hair);
    [cap, back].forEach(h => { h.scale.set(1.04, 1.2, 1.1); head.add(h); });
    // ombre au sol
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(0,0,50,.55)'); g.addColorStop(1, 'rgba(0,0,50,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128);
    const sh = new T.Mesh(new T.PlaneGeometry(1.5, 1.5), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = .005; scene.add(sh);
  }
  // recadre le visage dans la photo et adoucit les bords pour fondre avec la peau
  function faceCanvas() {
    const c = document.createElement('canvas'); c.width = 512; c.height = 840;
    const x = c.getContext('2d');
    x.drawImage(face, 287, 125, 366, 600, 0, 0, 512, 840);
    x.globalCompositeOperation = 'destination-in';
    x.translate(256, 400); x.scale(1, 1.55);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 262);
    g.addColorStop(0, '#000'); g.addColorStop(.72, '#000'); g.addColorStop(1, 'transparent');
    x.fillStyle = g; x.fillRect(-300, -600, 600, 1200);
    return c;
  }

  // animation : il arrive en marchant vers l'écran, puis respire et suit le curseur
  let px = 0, py = 0, yaw = 0, hy = 0, hx = 0;
  addEventListener('pointermove', e => { px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; });
  const WALK = 3;
  function pose(t) {
    const p = Math.min(1, t / WALK), e = 1 - Math.pow(1 - p, 3), amp = .55 * (1 - e), ph = t * 7.5;
    me.position.z = -7 * (1 - e);
    me.position.y = Math.abs(Math.sin(ph)) * .035 * (1 - e);
    legs[0].rotation.x = Math.sin(ph) * amp; legs[1].rotation.x = -Math.sin(ph) * amp;
    chest.scale.y = 1 + Math.sin(t * 1.7) * .012 * e;
    yaw += (px * .28 * e - yaw) * .06; hy += (px * .65 * e - hy) * .08; hx += (py * .3 * e - hx) * .08;
    upper.rotation.set(.04 * e + Math.abs(Math.sin(ph)) * .03 * (1 - e), yaw, Math.sin(t * .9) * .012);
    me.rotation.y = 0;
    head.rotation.set(hx, hy - yaw, 0);
  }
  function resize() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    gl.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }
  function start() {
    new ResizeObserver(resize).observe(cv); resize();
    if (reduce) { pose(99); gl.render(scene, cam); return; }
    let on = true, t0 = performance.now();
    new IntersectionObserver(([e]) => { on = e.isIntersecting; }).observe(box);
    (function loop(now) { if (on) { pose((now - t0) / 1000); gl.render(scene, cam); } requestAnimationFrame(loop); })(t0);
  }
})();
