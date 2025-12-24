'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

export default function FloatingBlock() {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHover] = useState(false);

    // Load Minecraft textures (using placeholder colors/standard materials mostly to avoid heavy assets, 
    // but we will try to make it look like obsidian/sculk via shaders or multi-material)
    // Actually, let's use a procedural approach for "Deep Dark" block style.

    useFrame((state) => {
        if (!meshRef.current) return;

        // Rotation
        meshRef.current.rotation.x += 0.01;
        meshRef.current.rotation.y += 0.01;

        // Follow mouse slightly
        const { x, y } = state.mouse;
        meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, x * 2, 0.1);
        meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, y * 2, 0.1);
    });

    return (
        <mesh
            ref={meshRef}
            scale={hovered ? 2.2 : 2}
            onPointerOver={() => setHover(true)}
            onPointerOut={() => setHover(false)}
        >
            <boxGeometry args={[1, 1, 1]} />
            {/* Multi-material for sides to simulate a block, or just one cool shader */}
            {/* Let's go with a cool wireframe/emissive aesthetic for the "Digital/Deep Dark" vibe */}
            <meshStandardMaterial
                color="#050505"
                emissive="#009295"
                emissiveIntensity={hovered ? 2 : 0.5}
                roughness={0.2}
                metalness={0.8}
                wireframe={false}
            />
            <lineSegments>
                <edgesGeometry args={[new THREE.BoxGeometry(1, 1, 1)]} />
                <lineBasicMaterial color="#00ffff" />
            </lineSegments>
        </mesh>
    );
}
