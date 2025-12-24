'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import FloatingBlock from './FloatingBlock';

export default function VoxelWorld() {
    // We can use scroll offset if wrapped in ScrollControls, but since BackgroundScene is fixed,
    // we might need to rely on the passed scroll prop or implicit full-page behavior.

    // For now, let's create layers that just drift slowly to ensure they are visible.

    return (
        <group>
            {/* Layer 1: Distant Mountains (Dark Silhouettes) */}
            <group position={[0, -5, -15]}>
                {/* Generate a few procedural mountain-like blocks */}
                {/* Center */}
                <mesh position={[0, 0, 0]} scale={[10, 10, 2]}>
                    <boxGeometry />
                    <meshStandardMaterial color="#050505" />
                </mesh>
                <mesh position={[-8, -2, 2]} scale={[12, 8, 2]}>
                    <boxGeometry />
                    <meshStandardMaterial color="#080808" />
                </mesh>
                <mesh position={[9, -1, 1]} scale={[10, 9, 2]}>
                    <boxGeometry />
                    <meshStandardMaterial color="#080808" />
                </mesh>
            </group>

            {/* Layer 2: Floating Islands (Mid-ground) */}
            <group>
                <group position={[-5, 2, -5]}>
                    <FloatingBlock />
                </group>
                <group position={[6, -1, -8]}>
                    <FloatingBlock />
                </group>
                <group position={[0, 4, -10]}>
                    <FloatingBlock />
                </group>
            </group>

            {/* Layer 3: Foreground Void Particles handled by SculkParticles, 
                but let's add some falling 'Ash' or 'Void' blocks 
            */}
            <group position={[0, 0, 2]}>
                <mesh position={[2, 2, 0]} scale={[0.2, 0.2, 0.2]}>
                    <boxGeometry />
                    <meshStandardMaterial color="#2d2d2d" />
                </mesh>
                <mesh position={[-3, -1, 0]} scale={[0.1, 0.1, 0.1]}>
                    <boxGeometry />
                    <meshStandardMaterial color="#2d2d2d" />
                </mesh>
            </group>
        </group>
    );
}
