import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LivingOrbProps {
    audioLevel: number;
}

// Layer 1: The Inner Wireframe Core
const InnerWireframeCore: React.FC<{ audioLevel: number }> = ({ audioLevel }) => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            // Rotate slowly on Y-axis
            meshRef.current.rotation.y += 0.002;
            meshRef.current.rotation.x += 0.001;

            // Subtle pulse based on audio
            const targetScale = 0.8 + audioLevel * 0.1;
            meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
        }
    });

    return (
        <mesh ref={meshRef} scale={0.8}>
            <icosahedronGeometry args={[1, 4]} />
            <meshBasicMaterial
                color="#4F46E5" // Dark Indigo
                wireframe={true}
                transparent={true}
                opacity={0.3}
            />
        </mesh>
    );
};

// Layer 2: The Outer Particle Shell
const OuterParticleShell: React.FC<{ audioLevel: number }> = ({ audioLevel }) => {
    const pointsRef = useRef<THREE.Points>(null);

    // Create geometry for particles
    // We use IcosahedronGeometry to get vertices distributed on a sphere
    const geometry = useMemo(() => {
        const geo = new THREE.IcosahedronGeometry(1, 8);
        return geo;
    }, []);

    useFrame((state) => {
        if (pointsRef.current) {
            // Audio Reactivity
            // Scale based on audio volume
            const targetScale = 1.2 + audioLevel * 0.3;
            pointsRef.current.scale.setScalar(THREE.MathUtils.lerp(pointsRef.current.scale.x, targetScale, 0.1));

            // Rotate slightly faster than core
            pointsRef.current.rotation.y -= 0.001;

            // Color intensity shift on loud sounds
            const material = pointsRef.current.material as THREE.PointsMaterial;
            const baseColor = new THREE.Color("#E11D48"); // Rose/Red
            const targetColor = new THREE.Color("#FFFFFF"); // White

            // Mix color based on audio level (clamped)
            const mixFactor = Math.min(audioLevel * 2, 1);
            material.color.lerpColors(baseColor, targetColor, mixFactor * 0.5);
            material.opacity = 0.8 + audioLevel * 0.2; // Pulse opacity too
        }
    });

    return (
        <points ref={pointsRef} scale={1.2}>
            <primitive object={geometry} attach="geometry" />
            <pointsMaterial
                size={0.03}
                color="#E11D48"
                transparent={true}
                opacity={0.8}
                blending={THREE.AdditiveBlending}
                sizeAttenuation={true}
            />
        </points>
    );
};

const LivingOrb: React.FC<LivingOrbProps> = ({ audioLevel }) => {
    return (
        <div className="w-full h-full">
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <InnerWireframeCore audioLevel={audioLevel} />
                <OuterParticleShell audioLevel={audioLevel} />
            </Canvas>
        </div>
    );
};

export default LivingOrb;
