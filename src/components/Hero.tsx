import React, { Suspense, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';
import * as THREE from 'three';
import { CartoonBlueberry, CartoonGreenApple, CartoonPeach } from './CartoonFruits';

const HeroCan: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(500, 700);
    containerRef.current.appendChild(renderer.domElement);

    // Geometry for a sleek transparent CAN
    const bodyGeo = new THREE.CylinderGeometry(1.4, 1.4, 4, 64);
    const topGeo = new THREE.CylinderGeometry(1.4, 1.35, 0.2, 64);
    const bottomGeo = new THREE.CylinderGeometry(1.35, 1.4, 0.2, 64);
    
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.98,
      thickness: 0.2,
      transparent: true,
      opacity: 0.3,
      envMapIntensity: 1.5,
      clearcoat: 1,
    });

    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a6fff, // Vibrant primary blue
      metalness: 0.1,
      roughness: 0.1,
      transmission: 0.4,
      transparent: true,
      opacity: 0.85,
    });

    const body = new THREE.Mesh(bodyGeo, glassMat);
    const top = new THREE.Mesh(topGeo, glassMat);
    top.position.y = 2.1;
    const bottom = new THREE.Mesh(bottomGeo, glassMat);
    bottom.position.y = -2.1;

    const liquidGeo = new THREE.CylinderGeometry(1.3, 1.3, 3.8, 64);
    const liquid = new THREE.Mesh(liquidGeo, liquidMat);
    
    const canGroup = new THREE.Group();
    canGroup.add(body, top, bottom, liquid);
    scene.add(canGroup);

    // Fizz Particles around can
    const fizzGeo = new THREE.SphereGeometry(0.04, 8, 8);
    const fizzMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 });
    const fizzGroup = new THREE.Group();
    for (let i = 0; i < 150; i++) {
        const p = new THREE.Mesh(fizzGeo, fizzMat);
        p.position.set(
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 6,
          (Math.random() - 0.5) * 4
        );
        (p as any).userData = { speed: 0.02 + Math.random() * 0.03 };
        fizzGroup.add(p);
    }
    scene.add(fizzGroup);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambientLight);
    const spotLight = new THREE.SpotLight(0xffffff, 5);
    spotLight.position.set(5, 10, 5);
    scene.add(spotLight);

    camera.position.z = 8;

    const animate = () => {
      requestAnimationFrame(animate);
      canGroup.rotation.y += 0.015;
      canGroup.rotation.z = Math.sin(Date.now() * 0.001) * 0.05;
      
      fizzGroup.children.forEach((p) => {
        p.position.y += (p as any).userData.speed;
        if (p.position.y > 4) p.position.y = -3;
      });

      renderer.render(scene, camera);
    };
    animate();

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      canGroup.rotation.x = y * 0.5;
      canGroup.rotation.y = x * 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full flex items-center justify-center cursor-pointer scale-110" />;
};

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block px-4 py-1.5 bg-slate-100 rounded-full text-slate-500 font-bold uppercase tracking-widest text-[10px] mb-6"
          >
            Essence Magic 🌈
          </motion.span>
          <h1 className="text-display mb-6">
            <span className="text-slate-900 block">Full of</span>
            <span className="text-primary block">Flavor</span>
            <span className="text-slate-400 block">& Fun!</span>
          </h1>
          <p className="text-lg text-slate-500 max-w-sm mb-10 leading-relaxed font-medium">
            Psst… It’s not just a drink. 🤫 Signature essences. Bubbly fusions. Pure flavor magic. ✨
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary flex items-center gap-3">
              I Want This!
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-8 py-3 border border-slate-200 rounded-full font-bold text-slate-400 hover:text-slate-900 transition-all text-sm">
              Play Story
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative h-[600px] flex items-center justify-center p-10"
        >
          {/* Subtle Shadow for Can */}
          <div className="absolute top-2/3 left-1/2 -translate-x-1/2 w-[300px] h-10 bg-slate-200/50 blur-[40px] rounded-full -z-10" />
          <HeroCan />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
