// Hero: red de sistemas 3D — nodos conectados con "paquetes de datos" viajando entre ellos.
// Representa lo que hago: APIs y middlewares moviendo información entre SAP, SIAT, IA y bases de datos.
import * as THREE from "three";

const canvas = document.getElementById("hero-canvas");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function cssColor(name) {
  return new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#ffffff");
}

try {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
  camera.position.set(0, 0, 34);

  const group = new THREE.Group();
  scene.add(group);

  // ---------- nodos ----------
  const isMobile = innerWidth < 700;
  const N = isMobile ? 90 : 170;
  const R = 15;
  const nodes = [];
  for (let i = 0; i < N; i++) {
    // distribución en esfera con algo de ruido radial (fibonacci)
    const t = i / N;
    const phi = Math.acos(1 - 2 * t);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const r = R * (0.72 + Math.random() * 0.4);
    nodes.push(new THREE.Vector3(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta) * 0.82,
      r * Math.cos(phi)
    ));
  }

  const nodeGeo = new THREE.BufferGeometry().setFromPoints(nodes);
  const sizes = new Float32Array(N).map(() => (Math.random() < 0.12 ? 2.6 : 1));
  nodeGeo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

  const pointMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: cssColor("--accent") }, uColor2: { value: cssColor("--accent-2") }, uPR: { value: renderer.getPixelRatio() } },
    vertexShader: /* glsl */ `
      attribute float aSize; uniform float uPR; varying float vBig; varying float vDepth;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position,1.0);
        vBig = step(2.0, aSize);
        vDepth = clamp((-mv.z - 18.0) / 34.0, 0.0, 1.0);
        gl_PointSize = aSize * 9.0 * uPR * (30.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform vec3 uColor2; varying float vBig; varying float vDepth;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        float core = smoothstep(0.18, 0.0, d);
        vec3 c = mix(uColor, uColor2, vBig);
        gl_FragColor = vec4(c + core * 0.6, (a * 0.9 + core) * (1.0 - vDepth * 0.75));
      }`,
  });
  group.add(new THREE.Points(nodeGeo, pointMat));

  // ---------- aristas (k vecinos más cercanos) ----------
  const edges = [];
  const K = 3;
  for (let i = 0; i < N; i++) {
    const d = nodes.map((p, j) => [j, p.distanceToSquared(nodes[i])]).sort((a, b) => a[1] - b[1]);
    for (let k = 1; k <= K; k++) {
      const j = d[k][0];
      if (i < j || !edges.some((e) => e[0] === j && e[1] === i)) edges.push([i, j]);
    }
  }
  const linePos = new Float32Array(edges.length * 6);
  edges.forEach(([a, b], i) => {
    linePos.set([nodes[a].x, nodes[a].y, nodes[a].z, nodes[b].x, nodes[b].y, nodes[b].z], i * 6);
  });
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
  const lineMat = new THREE.LineBasicMaterial({ color: cssColor("--accent-2"), transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending });
  group.add(new THREE.LineSegments(lineGeo, lineMat));

  // ---------- paquetes de datos ----------
  const P = isMobile ? 40 : 90;
  const packets = Array.from({ length: P }, () => ({ e: (Math.random() * edges.length) | 0, t: Math.random(), s: 0.004 + Math.random() * 0.012 }));
  const pktPos = new Float32Array(P * 3);
  const pktGeo = new THREE.BufferGeometry();
  pktGeo.setAttribute("position", new THREE.BufferAttribute(pktPos, 3));
  const pktMat = new THREE.PointsMaterial({ color: cssColor("--accent-3"), size: 0.34, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending });
  group.add(new THREE.Points(pktGeo, pktMat));

  // ---------- polvo de fondo ----------
  const dustN = 500;
  const dust = new Float32Array(dustN * 3).map(() => (Math.random() - 0.5) * 120);
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
  const dustMat = new THREE.PointsMaterial({ color: cssColor("--muted"), size: 0.08, transparent: true, opacity: 0.5 });
  scene.add(new THREE.Points(dustGeo, dustMat));

  // ---------- tema ----------
  function applyTheme() {
    const light = document.documentElement.dataset.theme === "light";
    pointMat.uniforms.uColor.value = cssColor("--accent");
    pointMat.uniforms.uColor2.value = cssColor("--accent-2");
    lineMat.color = cssColor("--accent-2");
    pktMat.color = cssColor("--accent-3");
    dustMat.color = cssColor("--muted");
    const blend = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    [pointMat, lineMat, pktMat].forEach((m) => { m.blending = blend; m.needsUpdate = true; });
    lineMat.opacity = light ? 0.22 : 0.16;
  }
  applyTheme();
  new MutationObserver(applyTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // ---------- tamaño / interacción ----------
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // en desktop desplazamos la red a la derecha para no tapar el texto
    group.position.x = w > 900 ? 9 : 0;
    group.position.y = w > 900 ? 0 : -4;
  }
  resize();
  addEventListener("resize", resize);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener("pointermove", (e) => {
    mouse.tx = (e.clientX / innerWidth - 0.5) * 2;
    mouse.ty = (e.clientY / innerHeight - 0.5) * 2;
  });

  let visible = true;
  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(canvas);

  const clock = new THREE.Clock();
  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const speed = reduced ? 0 : 1;

    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;
    group.rotation.y += dt * 0.08 * speed;
    group.rotation.x = mouse.y * 0.25;
    group.rotation.z = mouse.x * -0.08;
    camera.position.x = mouse.x * 2;
    camera.position.y = -mouse.y * 1.5;
    camera.lookAt(0, 0, 0);

    // scroll: la red se aleja al bajar
    const sc = Math.min(scrollY / innerHeight, 1);
    group.scale.setScalar(1 + sc * 0.35);
    canvas.style.opacity = String(1 - sc * 0.9);

    for (let i = 0; i < P; i++) {
      const p = packets[i];
      p.t += p.s * speed * 60 * dt;
      if (p.t >= 1) {
        // salta a una arista conectada al nodo destino
        const end = edges[p.e][1];
        const next = edges.map((e, idx) => (e[0] === end ? idx : -1)).filter((x) => x >= 0);
        p.e = next.length ? next[(Math.random() * next.length) | 0] : (Math.random() * edges.length) | 0;
        p.t = 0;
      }
      const [a, b] = edges[p.e];
      pktPos[i * 3] = nodes[a].x + (nodes[b].x - nodes[a].x) * p.t;
      pktPos[i * 3 + 1] = nodes[a].y + (nodes[b].y - nodes[a].y) * p.t;
      pktPos[i * 3 + 2] = nodes[a].z + (nodes[b].z - nodes[a].z) * p.t;
    }
    pktGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }
  frame();
} catch (err) {
  // Sin WebGL: el hero sigue funcionando con el degradado de fondo.
  canvas.remove();
  console.warn("Hero 3D desactivado:", err);
}
