import { useEffect, useRef } from "react";
import * as THREE from "three";

/** A small 3D interpretation of Alyxa's orb, with a static image fallback. */
export default function AlyxaOrb({ active }: { active: boolean }) {
  const mount = useRef<HTMLSpanElement>(null);
  const isActive = useRef(active);
  useEffect(() => { isActive.current = active; }, [active]);
  useEffect(() => {
    const node = mount.current;
    if (!node || !window.WebGLRenderingContext) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 20);
    camera.position.z = 5;
    renderer.setSize(72, 72);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0, 0);
    node.appendChild(renderer.domElement);
    const orb = new THREE.Group();
    const bodyGeometry = new THREE.SphereGeometry(1, 40, 32);
    const bodyMaterial = new THREE.MeshPhysicalMaterial({ color: 0x5026ed, roughness: .22, metalness: .12, clearcoat: 1, clearcoatRoughness: .12 });
    orb.add(new THREE.Mesh(bodyGeometry, bodyMaterial));
    const eyeGeometry = new THREE.SphereGeometry(.115, 16, 16);
    const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (const x of [-.3, .3]) { const eye = new THREE.Mesh(eyeGeometry, eyeMaterial); eye.scale.set(.75, 1.45, .6); eye.position.set(x, .08, .94); orb.add(eye); }
    scene.add(orb, new THREE.AmbientLight(0xc8bcff, 1.25));
    const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(-3, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0xb3a0ff, 2); rim.position.set(3, -2, -2); scene.add(rim);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const render = (time: number) => { orb.rotation.y = reduce ? 0 : Math.sin(time / (isActive.current ? 600 : 1400)) * (isActive.current ? .48 : .18); orb.rotation.z = reduce ? 0 : Math.sin(time / 1100) * .08; renderer.render(scene, camera); if (!reduce) frame = requestAnimationFrame(render); };
    render(0);
    node.classList.add("has-webgl");
    return () => { cancelAnimationFrame(frame); node.classList.remove("has-webgl"); bodyGeometry.dispose(); bodyMaterial.dispose(); eyeGeometry.dispose(); eyeMaterial.dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <span ref={mount} className="alyxa-orb-3d" aria-hidden="true"><img src="/images/alyxa-orb-transparent.png" alt="" /></span>;
}
