"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type Props = {
  tint?: string;
  spin?: boolean;
};

/**
 * The flacon, built from three lathes (glass, liquid, cap parts) with
 * MeshPhysicalMaterial transmission for the glass, a reflective stage and
 * drifting dust. Scroll turns the bottle and lifts the camera; pointer
 * position adds a small parallax.
 *
 * Decorative only: hidden from assistive tech, still under
 * prefers-reduced-motion, paused while off-screen, and every GPU resource
 * is disposed on unmount.
 */
function FlaconScene({ tint = "#5b1f22", spin = true }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = containerRef.current;
    if (!frame) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Renderer (WebGL may be unavailable; the gradient behind stays)
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    const smallScreen = frame.clientWidth < 640;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, smallScreen ? 1.5 : 2));
    renderer.setSize(frame.clientWidth, frame.clientHeight);
    renderer.domElement.style.position = "relative";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    frame.appendChild(renderer.domElement);

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0b060c, 7, 16);

    // Camera; distance follows the frame width, including on rotation
    let cameraDistance = smallScreen ? 6.4 : 5.0;
    const camera = new THREE.PerspectiveCamera(32, frame.clientWidth / frame.clientHeight, 0.1, 100);
    camera.position.set(0, 0.95, cameraDistance);
    camera.lookAt(0, 0.62, 0);

    // Environment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnvironment = new RoomEnvironment();
    const environment = pmrem.fromScene(roomEnvironment, 0.04).texture;
    scene.environment = environment;

    // Materials. The glass attenuation derives from the liquid tint, so a
    // green-blue composition does not get red glass.
    const attenuation = new THREE.Color(tint).lerp(new THREE.Color(0xffffff), 0.35);
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0xdfe7e6,
      metalness: 0,
      roughness: 0.05,
      transmission: 1,
      thickness: 0.5,
      ior: 1.5,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      attenuationColor: attenuation,
      attenuationDistance: 0.55,
      envMapIntensity: 1.3,
    });
    const liquid = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(tint),
      metalness: 0,
      roughness: 0.3,
      transmission: 0.15,
      thickness: 0.9,
      ior: 1.36,
      envMapIntensity: 1,
    });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd9a25f, metalness: 1, roughness: 0.28 });
    const paper = new THREE.MeshStandardMaterial({ color: 0xf2eae5, metalness: 0, roughness: 0.62 });

    // Shapes
    const figure = new THREE.Group();
    scene.add(figure);

    const lathe = (points: [number, number][], material: THREE.Material) => {
      const geometry = new THREE.LatheGeometry(points.map(([radius, height]) => new THREE.Vector2(radius, height)), 72);
      const mesh = new THREE.Mesh(geometry, material);
      figure.add(mesh);
      return mesh;
    };

    // Glass body
    lathe(
      [
        [0, 0.0],
        [0.3, 0.006],
        [0.4, 0.035],
        [0.44, 0.1],
        [0.44, 0.58],
        [0.4, 0.72],
        [0.3, 0.82],
        [0.19, 0.86],
        [0.12, 0.9],
        [0.12, 1.02],
        [0.14, 1.05],
      ],
      glass,
    );

    // Liquid, sitting inside the glass
    lathe(
      [
        [0, 0.02],
        [0.28, 0.026],
        [0.372, 0.05],
        [0.408, 0.115],
        [0.408, 0.6],
        [0.36, 0.7],
        [0.24, 0.74],
      ],
      liquid,
    );

    // Neck collar and cap
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.126, 0.018, 12, 48), gold);
    collar.position.y = 1.03;
    collar.rotation.x = Math.PI / 2;
    figure.add(collar);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.156, 0.19, 48), gold);
    cap.position.y = 1.15;
    figure.add(cap);

    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.152, 0.03, 48), gold);
    capTop.position.y = 1.26;
    figure.add(capTop);

    // Label plate and its hairline, centred on the camera at rest
    // (cylinder theta 0 faces +z, toward the camera).
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.447, 0.447, 0.28, 40, 1, true, -0.4, 0.8), paper);
    label.position.y = 0.36;
    figure.add(label);

    const labelLine = new THREE.Mesh(new THREE.CylinderGeometry(0.449, 0.449, 0.006, 40, 1, true, -0.3, 0.6), gold);
    labelLine.position.y = 0.29;
    figure.add(labelLine);

    // Dust in the room
    const dustCount = smallScreen ? 140 : 260;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 5;
      dustPositions[i * 3 + 1] = Math.random() * 2.4;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({ color: 0xd9a25f, size: 0.014, transparent: true, opacity: 0.5 });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dust);

    // Stage: a soft pool of shadow, no plane, so the page gradient stays
    // visible. Local y maps to world z after the rotation, so scaling y
    // is what makes the pool elliptical.
    const shadowMaterial = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.42 });
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.62, 48), shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.001;
    shadow.scale.set(1, 0.55, 1);
    scene.add(shadow);

    // Lights
    scene.add(new THREE.AmbientLight(0x3a1424, 0.7));

    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(2.2, 3.6, 2.8);
    scene.add(key);

    const rim = new THREE.PointLight(0xd9a25f, 22, 14, 2);
    rim.position.set(-2.4, 1.5, -1.8);
    scene.add(rim);

    const fill = new THREE.PointLight(0x7a2f4a, 14, 12, 2);
    fill.position.set(2, 0.7, -2.4);
    scene.add(fill);

    // Pointer parallax (skipped under reduced motion)
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    if (!reducedMotion) window.addEventListener("pointermove", onPointerMove);

    function renderFrame(elapsed: number) {
      const progress = reducedMotion ? 0 : Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);

      figure.rotation.y = (spin && !reducedMotion ? elapsed * 0.12 : 0) + progress * 1.4 + pointer.x * 0.28;
      dust.rotation.y = reducedMotion ? 0 : elapsed * 0.02;

      camera.position.y += (0.95 + progress * 0.55 - camera.position.y) * 0.06;
      camera.position.z += (cameraDistance - progress * 0.7 - camera.position.z) * 0.06;
      camera.lookAt(0, 0.62 + progress * 0.1, 0);

      renderer.render(scene, camera);
    }

    // Resize without a layout read every frame
    const resizeObserver = new ResizeObserver(() => {
      const width = frame.clientWidth;
      const height = frame.clientHeight;
      if (width === 0 || height === 0) return;
      cameraDistance = width < 640 ? 6.4 : 5.0;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderFrame(0);
    });
    resizeObserver.observe(frame);

    // Animate only while on-screen; elapsed time accumulates visible time
    // so the bottle does not jump when it comes back into view.
    let animationId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let visible = true;

    function animate(now: number) {
      animationId = requestAnimationFrame(animate);
      elapsed += Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      renderFrame(elapsed);
    }

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      const nowVisible = entry.isIntersecting;
      if (nowVisible === visible) return;
      visible = nowVisible;
      if (visible && !reducedMotion) {
        lastTime = performance.now();
        animationId = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(animationId);
      }
    });
    intersectionObserver.observe(frame);

    if (reducedMotion) {
      renderFrame(0);
    } else {
      animationId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      roomEnvironment.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (frame.contains(renderer.domElement)) frame.removeChild(renderer.domElement);
    };
  }, [tint, spin]);

  return (
    <div ref={containerRef} aria-hidden="true" className="relative h-full w-full">
      <div className="room absolute inset-0" />
    </div>
  );
}

export default FlaconScene;
