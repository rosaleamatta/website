// The turning 3D model on a project page. project.js loads this only when the model is close to the screen.
// The 3D engine (three.js) comes from the address in project.html's "importmap".
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export async function show(stage, spec) {
  const [file, shade] = await Promise.all([
    new GLTFLoader().loadAsync("models/" + spec.model),
    new THREE.TextureLoader().loadAsync("models/" + spec.shade)
  ]);
  shade.flipY = false;
  shade.anisotropy = 8;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;

  /* ---------- light it like a product photo ---------- */
  const scene = new THREE.Scene();
  const room = new THREE.PMREMGenerator(renderer);
  scene.environment = room.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.7;
  const key = new THREE.DirectionalLight(0xfff1e2, 3.1);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -44, right: 44, top: 44, bottom: -40, near: 1, far: 220 });
  key.shadow.radius = 14;
  key.shadow.blurSamples = 25;
  key.shadow.bias = -0.0008;
  key.shadow.normalBias = 0.06;
  const fill = new THREE.DirectionalLight(0xffd9c9, 0.45);

  /* ---------- the model ---------- */
  const parts = {};
  const model = file.scene;
  model.traverse((o) => {
    if (!o.isMesh) return;
    parts[o.material.name] = o.material;
    o.material.aoMap = shade;
    o.material.aoMapIntensity = 1.5; // makes the shallow ribs easier to see
    o.material.roughness = 0.62;
    o.castShadow = true;
    o.receiveShadow = true;
  });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(200, 48), new THREE.ShadowMaterial({ color: 0x4a1f12, opacity: 0.34 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(model, floor);

  const camera = new THREE.PerspectiveCamera(24, 1, 1, 400);
  camera.position.set(-62, 34, 74);
  // The lights hang off the camera, so the model turns under them like on a turntable.
  key.position.set(-60, 66, -46);
  fill.position.set(70, 10, -70);
  camera.add(key, fill);
  scene.add(camera, key.target, fill.target);

  /* ---------- turning it ---------- */
  const canvas = renderer.domElement;
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableZoom: false, enablePan: false, enableDamping: true, dampingFactor: 0.06, autoRotateSpeed: 1.7, minPolarAngle: 0.35, maxPolarAngle: 1.5 });
  controls.target.set(0, 15.6, 0);
  canvas.style.touchAction = "pan-y"; // on a phone, sideways turns the model and up or down still scrolls the page
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", spec.alt + " Use the left and right arrow keys to turn it.");
  canvas.addEventListener("keydown", (event) => {
    const step = { ArrowLeft: -0.2, ArrowRight: 0.2 }[event.key];
    if (!step) return;
    event.preventDefault();
    camera.position.sub(controls.target).applyAxisAngle(new THREE.Vector3(0, 1, 0), step).add(controls.target);
  });

  function fit() {
    const { clientWidth: w, clientHeight: h } = stage;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    const far = Math.max(116, 116 * (0.9 / camera.aspect)); // stand further back when the space is narrow
    camera.position.sub(controls.target).setLength(far).add(controls.target);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(fit).observe(stage);
  stage.prepend(canvas);
  fit();

  let last = 0;
  function draw(now) {
    controls.update(Math.min(0.05, (now - last) / 1000));
    last = now;
    renderer.render(scene, camera);
  }
  new IntersectionObserver(([seen]) => renderer.setAnimationLoop(seen.isIntersecting ? draw : null)).observe(stage);

  return {
    turn(on) { controls.autoRotate = on; },
    paint([, lid, bin, slider]) {
      parts.lid.color.set(lid);
      parts.bin.color.set(bin);
      parts.slider.color.set(slider);
    }
  };
}
