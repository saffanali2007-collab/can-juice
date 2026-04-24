import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0x00d2ff, 3);
    pointLight.position.set(-10, -10, 5);
    scene.add(pointLight);

    const rimLight = new THREE.PointLight(0x1a6fff, 2);
    rimLight.position.set(10, 10, -5);
    scene.add(rimLight);

    // Floating Objects (Fruits & Bubbles)
    const objects: THREE.Mesh[] = [];
    
    // Bubble Geometry
    const bubbleGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0,
      roughness: 0,
      transmission: 0.9,
      thickness: 0.1,
      transparent: true,
      opacity: 0.4,
    });

    // Apple-like spheres
    const appleGeo = new THREE.SphereGeometry(0.4, 32, 32);
    const appleMat = new THREE.MeshPhysicalMaterial({
      color: 0x4ade80,
      roughness: 0.2,
      metalness: 0.1,
      clearcoat: 1.0,
    });

    // Orange-like spheres
    const orangeGeo = new THREE.SphereGeometry(0.45, 32, 32);
    const orangeMat = new THREE.MeshPhysicalMaterial({
      color: 0xffa500,
      roughness: 0.4,
      metalness: 0.1,
      clearcoat: 0.5,
    });

    const createObject = (geo: THREE.BufferGeometry, mat: THREE.Material) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 10 - 5
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      const scale = 0.5 + Math.random();
      mesh.scale.set(scale, scale, scale);
      
      // Custom properties for animation
      (mesh as any).userData = {
        rotationSpeed: (Math.random() - 0.5) * 0.01,
        floatSpeed: (Math.random() - 0.5) * 0.005,
        offset: Math.random() * Math.PI * 2
      };
      
      scene.add(mesh);
      objects.push(mesh);
    };

    for (let i = 0; i < 40; i++) createObject(bubbleGeo, bubbleMat);
    for (let i = 0; i < 5; i++) createObject(appleGeo, appleMat);
    for (let i = 0; i < 5; i++) createObject(orangeGeo, orangeMat);

    camera.position.z = 10;

    // Mouse Parallax
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation
    const clock = new THREE.Clock();
    const animate = () => {
      const elapsedTime = clock.getElapsedTime();
      
      objects.forEach((obj) => {
        obj.rotation.x += obj.userData.rotationSpeed;
        obj.rotation.y += obj.userData.rotationSpeed;
        obj.position.y += Math.sin(elapsedTime + obj.userData.offset) * 0.002;
      });

      // Smooth camera parallax
      camera.position.x += (mouseX * 5 - camera.position.x) * 0.05;
      camera.position.y += (-mouseY * 5 - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none" />;
};

export default ThreeBackground;
