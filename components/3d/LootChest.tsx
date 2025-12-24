'use client';

import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/three';

export default function LootChest({ onClick, color = "#ffaa00" }: { onClick?: () => void, color?: string }) {
    const [isOpen, setIsOpen] = useState(false);

    // Spring animation for the lid
    const { rotation } = useSpring({
        rotation: isOpen ? [-Math.PI / 1.5, 0, 0] : [0, 0, 0],
        config: { mass: 1, tension: 170, friction: 26 }
    });

    const handleClick = (e: any) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
        if (onClick) onClick();
    };

    return (
        <group onClick={handleClick} scale={[1.5, 1.5, 1.5]}>
            {/* Chest Body */}
            <mesh position={[0, -0.5, 0]}>
                <boxGeometry args={[1.5, 1, 1]} />
                <meshStandardMaterial color="#5c3a1e" />
            </mesh>
            {/* Lock/Latch */}
            <mesh position={[0, -0.2, 0.52]}>
                <boxGeometry args={[0.2, 0.3, 0.05]} />
                <meshStandardMaterial color="#cccccc" />
            </mesh>

            {/* Lid Group - Rotating */}
            {/* @ts-ignore */}
            <animated.group position={[0, 0, -0.5]} rotation={rotation as any}>
                {/* Lid Mesh shifted to pivot around back edge */}
                <mesh position={[0, 0.25, 0.5]}>
                    <boxGeometry args={[1.5, 0.5, 1]} />
                    <meshStandardMaterial color="#6b4423" />
                </mesh>
                {/* Lid Border Detail (Optional) */}
            </animated.group>

            {/* Emitting Light from inside when open */}
            {isOpen && (
                <pointLight position={[0, 0, 0]} intensity={2} distance={3} color={color} />
            )}
        </group>
    );
}
