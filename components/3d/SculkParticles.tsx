'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function SculkParticles({ count = 1000, mouseInfluence = 2 }) {
    const mesh = useRef<THREE.Points>(null);
    const { mouse, viewport } = useThree();

    // Create particles with random positions
    const particles = useMemo(() => {
        const temp = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 50;
            const y = (Math.random() - 0.5) * 50;
            const z = (Math.random() - 0.5) * 20; // Depth
            temp[i * 3] = x;
            temp[i * 3 + 1] = y;
            temp[i * 3 + 2] = z;
        }
        return temp;
    }, [count]);

    // Store original positions to "return" to them
    const originalPositions = useMemo(() => new Float32Array(particles), [particles]);

    useFrame((state) => {
        if (!mesh.current) return;

        const time = state.clock.getElapsedTime();
        const positions = mesh.current.geometry.attributes.position.array as Float32Array;

        // Current mouse position in world space (approx at z=0)
        const mx = (mouse.x * viewport.width) / 2;
        const my = (mouse.y * viewport.height) / 2;

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            // Original pos
            const ox = originalPositions[i3];
            const oy = originalPositions[i3 + 1];
            const oz = originalPositions[i3 + 2];

            // Ambient float
            positions[i3 + 1] = oy + Math.sin(time + ox) * 0.2;

            // Mouse interaction (Repel or Attract) - "Vibration"
            const dx = mx - positions[i3];
            const dy = my - positions[i3 + 1];
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < mouseInfluence) {
                // Flee from mouse
                const force = (mouseInfluence - dist) / mouseInfluence;
                positions[i3] -= dx * force * 0.05;
                positions[i3 + 1] -= dy * force * 0.05;
            } else {
                // Return to original x (dampened)
                positions[i3] += (ox - positions[i3]) * 0.02;
            }
        }

        mesh.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.length / 3}
                    array={particles}
                    itemSize={3}
                    args={[particles, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.15}
                color="#009295"
                transparent
                opacity={0.8}
                sizeAttenuation={true}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}
