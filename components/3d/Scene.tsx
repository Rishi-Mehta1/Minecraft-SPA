'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Stars, PerspectiveCamera } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import FloatingBlock from './FloatingBlock';
import Guard from './Guard';

// Component for the Torch Light following the mouse
function Torch() {
    const light = useRef<THREE.PointLight>(null);
    const { mouse, viewport } = useThree();

    useFrame(() => {
        if (light.current) {
            // Convert mouse x/y (-1 to 1) to viewport units
            const x = (mouse.x * viewport.width) / 2;
            const y = (mouse.y * viewport.height) / 2;

            // Smooth movement
            light.current.position.x += (x - light.current.position.x) * 0.1;
            light.current.position.y += (y - light.current.position.y) * 0.1;
        }
    });

    return (
        <pointLight
            ref={light}
            distance={10}
            intensity={2}
            color="#ffaa00"
            position={[0, 0, 2]}
        />
    );
}

export default function Scene() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 8]} />

                {/* Ambient environment */}
                <ambientLight intensity={0.2} color="#001133" />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                {/* The "Torch" following the mouse */}
                <Torch />

                {/* Floating Elements */}
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5} position={[-3, 2, -2]}>
                    <FloatingBlock />
                </Float>

                {/* The Guard Character */}
                <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5} position={[3, -1, 0]}>
                    <Guard scale={1.5} rotation={[0, -0.5, 0]} />
                </Float>

                {/* Deep Dark Atmosphere */}
                <fog attach="fog" args={['#050505', 5, 20]} />
            </Canvas>
        </div>
    );
}
