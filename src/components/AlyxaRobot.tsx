import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * A small friendly 3D robot that stands in for Alyxa.
 * It bobs gently, tilts toward the pointer, blinks, and its antenna glows.
 * Rendered with Three.js and fully cleaned up on unmount.
 */
export default function AlyxaRobot({ size = 96, active = false }: { size?: number; active?: boolean }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || typeof WebGLRenderingContext === "undefined") return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0.35, 6.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.pointerEvents = "none";

    // lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x4cc9ff, 0.9);
    rim.position.set(-4, 2, -3);
    scene.add(rim);

    const robot = new THREE.Group();

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf5f7fa, roughness: 0.35, metalness: 0.15 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x132433, roughness: 0.4, metalness: 0.3 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0x1552bd, roughness: 0.3, metalness: 0.2 });

    // body
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.72, 0.9, 8, 20), bodyMat);
    body.position.y = -0.55;
    robot.add(body);

    // chest screen
    const screen = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.1), darkMat);
    screen.position.set(0, -0.5, 0.66);
    robot.add(screen);
    const screenGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.3, 0.02),
      new THREE.MeshBasicMaterial({ color: 0x2e9e63 }),
    );
    screenGlow.position.set(0, -0.5, 0.72);
    robot.add(screenGlow);

    // head
    const headGroup = new THREE.Group();
    headGroup.position.y = 0.95;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 24), bodyMat);
    head.scale.set(1, 0.92, 0.92);
    headGroup.add(head);

    // face visor
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 20), darkMat);
    visor.scale.set(0.82, 0.62, 0.5);
    visor.position.set(0, 0.02, 0.28);
    headGroup.add(visor);

    // eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x59e0ff });
    const eyeGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    eyeL.position.set(-0.18, 0.05, 0.66);
    const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    eyeR.position.set(0.18, 0.05, 0.66);
    headGroup.add(eyeL, eyeR);

    // antenna
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.34, 10), accentMat);
    stem.position.y = 0.72;
    headGroup.add(stem);
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0x2e9e63 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), bulbMat);
    bulb.position.y = 0.93;
    headGroup.add(bulb);

    // ears
    const earGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.12, 14);
    const earL = new THREE.Mesh(earGeo, accentMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(-0.62, 0, 0);
    const earR = earL.clone();
    earR.position.x = 0.62;
    headGroup.add(earL, earR);

    robot.add(headGroup);

    // arms
    const armGeo = new THREE.CapsuleGeometry(0.13, 0.5, 6, 12);
    const armL = new THREE.Mesh(armGeo, bodyMat);
    armL.position.set(-0.86, -0.5, 0);
    armL.rotation.z = 0.35;
    const armR = new THREE.Mesh(armGeo, bodyMat);
    armR.position.set(0.86, -0.5, 0);
    armR.rotation.z = -0.35;
    robot.add(armL, armR);

    robot.position.y = -0.15;
    scene.add(robot);

    // pointer tracking
    const target = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    const clock = new THREE.Clock();
    let raf = 0;
    let blinkAt = 2.2;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      if (!reduced) {
        robot.position.y = -0.15 + Math.sin(t * 1.6) * 0.09;
        robot.rotation.y += (target.x * 0.55 - robot.rotation.y) * 0.06;
        robot.rotation.x += (target.y * 0.18 - robot.rotation.x) * 0.06;
        headGroup.rotation.y += (target.x * 0.35 - headGroup.rotation.y) * 0.08;
        armL.rotation.x = Math.sin(t * 1.6) * 0.12;
        armR.rotation.x = -Math.sin(t * 1.6) * 0.12;

        // blink
        if (t > blinkAt) {
          const b = Math.max(0.08, Math.abs(Math.cos((t - blinkAt) * 18)));
          eyeL.scale.y = b;
          eyeR.scale.y = b;
          if (t > blinkAt + 0.28) blinkAt = t + 2 + Math.random() * 2.5;
        } else {
          eyeL.scale.y = 1;
          eyeR.scale.y = 1;
        }

        const pulse = 0.75 + Math.sin(t * 3) * 0.25;
        bulbMat.color.setHex(active ? 0xffd166 : 0x2e9e63);
        bulb.scale.setScalar(0.9 + pulse * 0.25);
        screenGlow.scale.x = 0.9 + Math.sin(t * 2.2) * 0.08;
      }

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) mount.removeChild(renderer.domElement);
    };
  }, [size, active]);

  return <div ref={mountRef} style={{ width: size, height: size }} aria-hidden="true" />;
}
