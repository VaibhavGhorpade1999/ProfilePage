import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ProfileSphere() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(320, 320);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(2.2, 3);
    const material = new THREE.ShaderMaterial({
      wireframe: true,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#06b6d4') },
      },
      vertexShader: `
        uniform float uTime;
        varying float vDisplacement;
        void main() {
          vec3 pos = position;
          float displacement = sin(pos.x * 2.0 + uTime) * 0.08 +
                              sin(pos.y * 3.0 + uTime * 0.7) * 0.06 +
                              sin(pos.z * 1.5 + uTime * 1.3) * 0.05;
          pos += normal * displacement;
          vDisplacement = displacement;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vDisplacement;
        void main() {
          float alpha = 0.3 + vDisplacement * 2.0;
          gl_FragColor = vec4(uColor, alpha * 0.6);
        }
      `,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);
    camera.position.z = 5;

    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const clock = new THREE.Clock();
    const animate = () => {
      const elapsed = clock.getElapsedTime();
      material.uniforms.uTime.value = elapsed;
      mesh.rotation.x += (mouseY * 0.3 - mesh.rotation.x) * 0.02;
      mesh.rotation.y += (mouseX * 0.3 - mesh.rotation.y) * 0.02;
      mesh.rotation.z = elapsed * 0.05;
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 flex items-center justify-center opacity-60" />;
}
