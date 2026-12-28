import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** A process skid drawn in code: steel frame, equipment and piping, each in
 *  its own group so it can be shown on its own. Loaded only when needed. */

export type SkidPart = "frame" | "equipment" | "piping";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
type Vec = THREE.Vector3;
type Mat = THREE.MeshStandardMaterial;

const PALETTE = {
  silver: ["#cfd7de", 0.3, 0.6], white: ["#eef2f5", 0.35, 0.15], green: ["#00a651", 0.32, 0.25],
  steel: ["#2b3947", 0.42, 0.45], blue: ["#0072ce", 0.35, 0.25], orange: ["#f7941d", 0.4, 0.25],
  grey: ["#8f9ca8", 0.55, 0.4], red: ["#d9342b", 0.42, 0.25],
} as const;

/** Drawing helpers for one group. Every group owns its materials so it can fade. */
function pen(group: THREE.Group) {
  const mats = Object.fromEntries(
    Object.entries(PALETTE).map(([k, [color, roughness, metalness]]) => [
      k, new THREE.MeshStandardMaterial({ color, roughness, metalness }),
    ])
  ) as Record<keyof typeof PALETTE, Mat>;

  const add = (g: THREE.BufferGeometry, m: Mat) => {
    const x = new THREE.Mesh(g, m);
    x.castShadow = x.receiveShadow = true;
    group.add(x);
    return x;
  };
  const box = (m: Mat, w: number, h: number, d: number, x: number, y: number, z: number) =>
    add(new THREE.BoxGeometry(w, h, d), m).position.set(x, y, z);
  const cyl = (m: Mat, a: Vec, b: Vec, r: number, seg = 32) => {
    const d = b.clone().sub(a), c = add(new THREE.CylinderGeometry(r, r, d.length(), seg), m);
    c.position.copy(a).addScaledVector(d, 0.5);
    c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  };
  const dome = (m: Mat, x: number, y: number, z: number, r: number, axis: "x" | "y") => {
    const o = add(new THREE.SphereGeometry(r, 48, 32), m);
    o.scale[axis] = 0.5;
    o.position.set(x, y, z);
  };
  const pipe = (m: Mat, pts: Vec[], r: number, R = r * 2.6) => {
    const path = new THREE.CurvePath<Vec>();
    let last = pts[0];
    for (let i = 1; i < pts.length; i++) {
      if (i === pts.length - 1) { path.add(new THREE.LineCurve3(last, pts[i])); break; }
      const a = pts[i].clone().sub(pts[i - 1]).normalize(), b = pts[i + 1].clone().sub(pts[i]).normalize();
      const e = pts[i].clone().addScaledVector(a, -R), f = pts[i].clone().addScaledVector(b, R), k = 0.5523 * R;
      path.add(new THREE.LineCurve3(last, e));
      path.add(new THREE.CubicBezierCurve3(e, e.clone().addScaledVector(a, k), f.clone().addScaledVector(b, -k), f));
      last = f;
    }
    add(new THREE.TubeGeometry(path as unknown as THREE.Curve<Vec>, 40 * pts.length, r, 20, false), m);
  };
  const flange = (m: Mat, p: Vec, dir: Vec, r: number) => {
    for (const k of [-1, 1])
      cyl(m, p.clone().addScaledVector(dir, k * r * 0.03), p.clone().addScaledVector(dir, k * r * 0.35), r * 1.75);
    const a = V(0, 1, 0).cross(dir).normalize(), b = dir.clone().cross(a);
    for (let i = 0; i < 8; i++) {
      const t = ((i + 0.5) * Math.PI) / 4;
      const c = p.clone().addScaledVector(a, Math.cos(t) * r * 1.42).addScaledVector(b, Math.sin(t) * r * 1.42);
      cyl(m, c.clone().addScaledVector(dir, -r * 0.52), c.clone().addScaledVector(dir, r * 0.52), r * 0.15, 6);
    }
  };
  const beam = (m: Mat, a: Vec, b: Vec, h: number, w: number, up = V(0, 1, 0)) => {
    const x = w / 2, y = h / 2, tf = h * 0.075, t = h * 0.025, q = new THREE.Shape();
    [[-x, -y], [x, -y], [x, -y + tf], [t, -y + tf], [t, y - tf], [x, y - tf], [x, y], [-x, y], [-x, y - tf], [-t, y - tf], [-t, -y + tf], [-x, -y + tf]]
      .forEach(([px, py], i) => (i ? q.lineTo(px, py) : q.moveTo(px, py)));
    const z = b.clone().sub(a).normalize(), X = up.clone().cross(z).normalize(), Y = z.clone().cross(X);
    const o = add(new THREE.ExtrudeGeometry(q, { depth: a.distanceTo(b), bevelEnabled: false }), m);
    o.matrixAutoUpdate = false;
    o.matrix.makeBasis(X, Y, z).setPosition(a);
  };
  const wheel = (x: number, y: number, z: number, r = 0.2) => {
    const t = add(new THREE.TorusGeometry(r, 0.028, 10, 32), mats.red);
    t.rotation.x = Math.PI / 2;
    t.position.set(x, y, z);
    cyl(mats.grey, V(x, y - 0.32, z), V(x, y, z), 0.03, 12);
    for (const a of [0, Math.PI / 2])
      cyl(mats.red, V(x - Math.cos(a) * r, y, z - Math.sin(a) * r), V(x + Math.cos(a) * r, y, z + Math.sin(a) * r), 0.018, 8);
  };
  return { mats, box, cyl, dome, pipe, flange, beam, wheel };
}
type Pen = ReturnType<typeof pen>;

function drawFrame({ mats: m, box, beam }: Pen) {
  for (const z of [-1.7, 1.7]) beam(m.steel, V(-3.8, 0.22, z), V(3.8, 0.22, z), 0.42, 0.24);
  for (let x = -3.8; x <= 3.81; x += 1.9) beam(m.steel, V(x, 0.22, -1.7), V(x, 0.22, 1.7), 0.42, 0.2);
  box(m.grey, 7.5, 0.05, 3.3, 0, 0.46, 0);
  for (const x of [-3.7, 0, 3.7]) for (const z of [-1.6, 1.6]) {
    if (x === 0 && z > 0) continue;
    beam(m.steel, V(x, 0.45, z), V(x, 4.7, z), 0.22, 0.2, V(1, 0, 0));
  }
  for (const z of [-1.6, 1.6]) beam(m.steel, V(-3.7, 4.7, z), V(3.7, 4.7, z), 0.24, 0.18);
  for (const x of [-3.7, 0, 3.7]) beam(m.steel, V(x, 4.7, -1.6), V(x, 4.7, 1.6), 0.24, 0.18);
}

function drawEquipment({ mats: m, box, cyl, dome }: Pen) {
  // Two vertical vessels on legs
  for (const x of [-2.6, -0.9]) {
    cyl(m.silver, V(x, 1.45, -0.5), V(x, 3.4, -0.5), 0.7, 64);
    dome(m.silver, x, 1.45, -0.5, 0.7, "y");
    dome(m.silver, x, 3.4, -0.5, 0.7, "y");
    for (const h of [1.45, 2.425, 3.4]) cyl(m.silver, V(x, h - 0.02, -0.5), V(x, h + 0.02, -0.5), 0.714, 64);
    for (const a of [0.5, 2.1, 3.6, 5.2]) {
      const px = x + Math.cos(a) * 0.55, pz = -0.5 + Math.sin(a) * 0.55;
      cyl(m.steel, V(px, 0.46, pz), V(px, 1.5, pz), 0.06, 12);
    }
  }
  // Horizontal exchanger on saddles
  cyl(m.blue, V(0.7, 3.2, -0.7), V(3.1, 3.2, -0.7), 0.5, 64);
  dome(m.blue, 0.7, 3.2, -0.7, 0.5, "x");
  dome(m.blue, 3.1, 3.2, -0.7, 0.5, "x");
  for (const x of [0.9, 2.9]) {
    box(m.steel, 0.2, 2.4, 0.8, x, 1.65, -0.7);
    cyl(m.blue, V(x - 0.05, 3.2, -0.7), V(x + 0.05, 3.2, -0.7), 0.62, 48);
  }
  // Pump sets
  for (const x of [1.2, 2.7]) {
    box(m.grey, 1.2, 0.18, 0.6, x, 0.56, 0.55);
    cyl(m.green, V(x - 0.45, 1, 0.55), V(x + 0.15, 1, 0.55), 0.27);
    cyl(m.blue, V(x + 0.17, 1, 0.55), V(x + 0.5, 1, 0.55), 0.34);
  }
  // Control panel
  box(m.white, 0.9, 1.5, 0.35, -3, 1.35, 0.55);
  box(m.green, 0.5, 0.3, 0.02, -3, 1.75, 0.74);
}

function drawPiping({ mats: m, pipe, flange, wheel }: Pen) {
  const X = V(1, 0, 0);
  pipe(m.green, [V(-2.6, 3.7, -0.5), V(-2.6, 4.3, -0.5), V(-0.9, 4.3, -0.5), V(-0.9, 3.7, -0.5)], 0.13);
  flange(m.green, V(-1.75, 4.3, -0.5), X, 0.13);
  pipe(m.green, [V(-0.9, 2.6, -0.5), V(0.05, 2.6, -0.5), V(0.05, 3.2, -0.5), V(0.05, 3.2, -0.7), V(0.6, 3.2, -0.7)], 0.12, 0.09);
  pipe(m.orange, [V(3.5, 3.2, -0.7), V(4.5, 3.2, -0.7)], 0.13);
  flange(m.orange, V(4.2, 3.2, -0.7), X, 0.13);
  for (const x of [1.2, 2.7]) {
    pipe(m.silver, [V(x + 0.33, 1.3, 0.55), V(x + 0.33, 2.2, 0.55), V(x + 0.33, 2.2, 1.2)], 0.09);
    wheel(x + 0.33, 2.55, 0.95, 0.15);
  }
  pipe(m.silver, [V(-4.6, 2.2, 1.2), V(4.6, 2.2, 1.2)], 0.13);
  for (const x of [-3.2, -0.4]) flange(m.silver, V(x, 2.2, 1.2), X, 0.13);
  pipe(m.orange, [V(-4.6, 1, 1.2), V(0.1, 1, 1.2), V(0.1, 1, 0.55), V(0.75, 1, 0.55)], 0.12, 0.28);
  flange(m.orange, V(-1.9, 1, 1.2), X, 0.12);
  wheel(-1.9, 1.5, 1.2);
  wheel(-1.9, 2.7, 1.2);
}

export function mountSkid(host: HTMLElement, { still }: { still: boolean }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.autoUpdate = false; // nothing moves under the light
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%";
  host.append(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.75;

  const sun = new THREE.DirectionalLight("#fff", 2.6);
  sun.position.set(3, 16, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, far: 40 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);

  const ground = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.ShadowMaterial({ opacity: 0.2 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const draw = { frame: drawFrame, equipment: drawEquipment, piping: drawPiping };
  const parts = (Object.keys(draw) as SkidPart[]).map((name) => {
    const group = new THREE.Group(), p = pen(group);
    draw[name](p);
    scene.add(group);
    return { name, group, mats: Object.values(p.mats), opacity: 1, target: 1 };
  });

  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 2.2, 0);
  controls.enableZoom = controls.enablePan = false;
  controls.enableDamping = true;
  controls.minPolarAngle = 0.7;
  controls.maxPolarAngle = 1.5;
  controls.autoRotate = !still;
  controls.autoRotateSpeed = 0.9;
  controls.addEventListener("start", () => { controls.autoRotate = false; });
  // A finger moving up or down still scrolls the page; sideways turns the model.
  canvas.style.touchAction = "pan-y";

  const size = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Step back on narrow screens so the whole skid always fits.
    const dir = camera.position.lengthSq() ? camera.position.clone().sub(controls.target).normalize() : V(0.6, 0.29, 0.78);
    camera.position.copy(controls.target).addScaledVector(dir.normalize(), 14.6 * Math.max(1, 1.3 / camera.aspect));
    camera.updateProjectionMatrix();
  };
  size();
  const ro = new ResizeObserver(size);
  ro.observe(host);

  let raf = 0, awake = false;
  const frame = () => {
    raf = requestAnimationFrame(frame);
    for (const p of parts) {
      if (p.opacity === p.target) continue;
      p.opacity = still || Math.abs(p.target - p.opacity) < 0.01 ? p.target : p.opacity + (p.target - p.opacity) * 0.14;
      const solid = p.opacity === 1;
      for (const m of p.mats) {
        if (m.transparent === solid) { m.transparent = !solid; m.depthWrite = solid; m.needsUpdate = true; }
        m.opacity = p.opacity;
      }
      p.group.traverse((o) => { o.castShadow = p.opacity > 0.5; });
      renderer.shadowMap.needsUpdate = true;
    }
    controls.update();
    renderer.render(scene, camera);
  };
  // Draw only while on screen.
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting === awake) return;
    awake = e.isIntersecting;
    if (awake) frame(); else cancelAnimationFrame(raf);
  });
  io.observe(host);

  return {
    show(part: SkidPart | null) {
      for (const p of parts) p.target = !part || p.name === part ? 1 : 0.09;
    },
    turn(step: number) {
      controls.autoRotate = false;
      camera.position.sub(controls.target).applyAxisAngle(V(0, 1, 0), step).add(controls.target);
    },
    dispose() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      controls.dispose();
      scene.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
      parts.forEach((p) => p.mats.forEach((m) => m.dispose()));
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
