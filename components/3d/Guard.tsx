'use client';

import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Group } from 'three';
import { Vector3, MathUtils } from 'three';

export default function Guard(props: any) {
    const headRef = useRef<Group>(null);
    const bodyRef = useRef<Group>(null);
    const { mouse, viewport } = useThree();

    useFrame((state) => {
        if (!headRef.current) return;

        // Mouse tracking logic tailored for the global scene
        const x = (mouse.x * viewport.width) / 2;
        const y = (mouse.y * viewport.height) / 2;

        const targetX = -mouse.y * 0.5; // Up/Down
        const targetY = mouse.x * 0.8;  // Left/Right

        // Smooth head rotation
        headRef.current.rotation.x = MathUtils.lerp(headRef.current.rotation.x, targetX, 0.1);
        headRef.current.rotation.y = MathUtils.lerp(headRef.current.rotation.y, targetY, 0.1);
    });

    const skinColor = "#e0aa94";
    const shirtColor = "#009295";
    const pantsColor = "#3f0962";

    return (
        <group {...props}>
            {/* Character Body Structure */}
            <group ref={bodyRef}>
                <group ref={headRef} position={[0, 1.5, 0]}>
                    <mesh position={[0, 0, 0]}>
                        <boxGeometry args={[0.8, 0.8, 0.8]} />
                        <meshStandardMaterial color={skinColor} />
                    </mesh>
                </group>

                <mesh position={[0, 0.3, 0]}>
                    <boxGeometry args={[0.8, 1.2, 0.4]} />
                    <meshStandardMaterial color={shirtColor} />
                </mesh>

                {/* Arms */}
                <mesh position={[-0.6, 0.3, 0]}>
                    <boxGeometry args={[0.4, 1.2, 0.4]} />
                    <meshStandardMaterial color={skinColor} />
                    <mesh position={[0, 0.3, 0]}>
                        <boxGeometry args={[0.41, 0.6, 0.41]} />
                        <meshStandardMaterial color={shirtColor} />
                    </mesh>
                </mesh>
                <mesh position={[0.6, 0.3, 0]}>
                    <boxGeometry args={[0.4, 1.2, 0.4]} />
                    <meshStandardMaterial color={skinColor} />
                    <mesh position={[0, 0.3, 0]}>
                        <boxGeometry args={[0.41, 0.6, 0.41]} />
                        <meshStandardMaterial color={shirtColor} />
                    </mesh>
                </mesh>

                {/* Legs */}
                <mesh position={[-0.2, -1.2, 0]}>
                    <boxGeometry args={[0.4, 1.2, 0.4]} />
                    <meshStandardMaterial color={pantsColor} />
                </mesh>
                <mesh position={[0.2, -1.2, 0]}>
                    <boxGeometry args={[0.4, 1.2, 0.4]} />
                    <meshStandardMaterial color={pantsColor} />
                </mesh>
            </group>
        </group>
    );
}
