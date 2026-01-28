import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere } from '@react-three/drei';
import { useScroll } from '../../../hooks/useScroll';
import './MorphingShape.css';

/**
 * Animated morphing sphere
 */
function AnimatedSphere() {
    const meshRef = useRef();
    const { scrollProgress } = useScroll();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.rotation.x = time * 0.2 + scrollProgress * Math.PI;
            meshRef.current.rotation.y = time * 0.3;
        }
    });

    return (
        <Sphere ref={meshRef} args={[1, 64, 64]} scale={2}>
            <MeshDistortMaterial
                color="#00e676"
                attach="material"
                distort={0.4}
                speed={2}
                roughness={0.2}
                metalness={0.8}
            />
        </Sphere>
    );
}

/**
 * 3D Morphing Shape Component
 */
const MorphingShape = () => {
    return (
        <div className="morphing-shape">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <pointLight position={[-10, -10, -5]} intensity={0.5} color="#ff9800" />
                <AnimatedSphere />
            </Canvas>
        </div>
    );
};

export default MorphingShape;
