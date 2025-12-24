'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import React, { useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '@/context/ThemeContext';
import CryingObsidianBackground from './CryingObsidianMaterial';
import SculkParticles from './SculkParticles';
import VoxelWorld from './VoxelWorld';

// Component to handle dynamic color shifting based on scroll
function ColorManager({ scrollProgress }: { scrollProgress: number }) {
    // We can pass these colors down to the shader via props, or let the shader handle it logic.
    // Easier to pass via props to CryingObsidianBackground.
    return null;
}

function Torch() {
    const light = useRef<THREE.PointLight>(null);
    const { mouse, viewport } = useThree();

    useFrame(() => {
        if (light.current) {
            const x = (mouse.x * viewport.width) / 2;
            const y = (mouse.y * viewport.height) / 2;
            light.current.position.x += (x - light.current.position.x) * 0.1;
            light.current.position.y += (y - light.current.position.y) * 0.1;
        }
    });

    return (
        <pointLight
            ref={light}
            distance={15}
            intensity={3}
            color="#ffaa00"
            decay={2}
            position={[0, 0, 5]}
        />
    );
}

export default function BackgroundScene() {
    // Access global scroll progress
    const { scrollProgress } = useTheme();

    // Determine colors based on scroll
    // 0.0 - 0.3: Deep Dark (Teal #009295 / #050505)
    // 0.3 - 0.7: The Descent / Mines (Gray #2A2A2A / #111111)
    // 0.7 - 1.0: Prizes / End (Purple #3B0B59 / #0a0014)

    // Simple Linear Interpolation Helper
    const lerpColor = (start: string, end: string, t: number) => {
        // Since complex lerp logic is verbose, we'll stick to threshold switching 
        // or simple tiered logic for now to ensure stability.
        return t < 0.5 ? start : end;
    }

    let primaryColor, secondaryColor;

    if (scrollProgress < 0.3) {
        // Deep Dark
        primaryColor = '#0f0518';
        secondaryColor = '#009295';
    } else if (scrollProgress < 0.7) {
        // The Descent (Gray/Stone)
        primaryColor = '#1a1a1a';
        secondaryColor = '#555555';
    } else {
        // The End (Purple)
        primaryColor = '#1a052a';
        secondaryColor = '#3B0B59';
    }

    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none">
            <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
                {/* 1. Base Gradient Shader */}
                <CryingObsidianBackground color1={primaryColor} color2={secondaryColor} />

                {/* 2. Ambient Lighting */}
                <ambientLight intensity={0.1} color="#001133" />

                {/* 3. The Torch */}
                <Torch />

                {/* 4. Particle System - Change color too? */}
                <SculkParticles count={500} mouseInfluence={3} />

                {/* 5. Parallax Voxel Layers */}
                <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
                    <VoxelWorld />
                </Float>

                {/* 6. Atmosphere */}
                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />
                <fog attach="fog" args={[primaryColor, 5, 25]} />
            </Canvas>
        </div>
    );
}
