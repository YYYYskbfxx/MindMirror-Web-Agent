import * as THREE from './vendor/three.module.js';

const container = document.querySelector('#mind-scene');
if (container) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 7.5;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.append(renderer.domElement);
    container.dataset.threeReady = 'true';

    const group = new THREE.Group();
    scene.add(group);
    const count = 52;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const points = [];
    const palette = [new THREE.Color('#d8d5ff'), new THREE.Color('#9fa8ff'), new THREE.Color('#c1b4f5')];
    for (let i = 0; i < count; i++) {
      const point = new THREE.Vector3((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 3);
      points.push(point);
      point.toArray(positions, i * 3);
      palette[i % palette.length].toArray(colors, i * 3);
    }
    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pointMaterial = new THREE.PointsMaterial({ size: 0.09, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false });
    group.add(new THREE.Points(pointGeometry, pointMaterial));

    const links = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (points[i].distanceTo(points[j]) < 1.65) links.push(...points[i].toArray(), ...points[j].toArray());
      }
    }
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(links, 3));
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0xc4c5ff, transparent: true, opacity: 0.18, depthWrite: false });
    group.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const coreGeometry = new THREE.IcosahedronGeometry(1.35, 2);
    const coreMaterial = new THREE.MeshBasicMaterial({ color: 0xd0caff, wireframe: true, transparent: true, opacity: 0.1 });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    core.position.set(2.7, 0.2, -0.6);
    group.add(core);

    const pointer = new THREE.Vector2();
    const hero = container.closest('.hero');
    const onPointerMove = event => {
      const rect = hero.getBoundingClientRect();
      pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, (event.clientY - rect.top) / rect.height * 2 - 1);
    };
    const onPointerLeave = () => pointer.set(0, 0);
    hero.addEventListener('pointermove', onPointerMove);
    hero.addEventListener('pointerleave', onPointerLeave);

    const resize = () => {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    let frame = 0;
    let disposed = false;
    const render = time => {
      if (disposed) return;
      const t = time * 0.001;
      group.rotation.y += (pointer.x * 0.16 - group.rotation.y) * 0.025;
      group.rotation.x += (-pointer.y * 0.08 - group.rotation.x) * 0.025;
      group.position.y = Math.sin(t * 0.45) * 0.08;
      core.rotation.x = t * 0.08;
      core.rotation.y = t * 0.12;
      const pulse = 1 + Math.sin(t * 0.8) * 0.035;
      core.scale.setScalar(pulse);
      renderer.render(scene, camera);
      if (!reducedMotion) frame = requestAnimationFrame(render);
    };
    render(0);

    const dispose = () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      for (const geometry of [pointGeometry, lineGeometry, coreGeometry]) geometry.dispose();
      for (const material of [pointMaterial, lineMaterial, coreMaterial]) material.dispose();
      renderer.dispose();
    };
    window.addEventListener('pagehide', dispose, { once: true });
  } catch {
    container.hidden = true;
  }
}
