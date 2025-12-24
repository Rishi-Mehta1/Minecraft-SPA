'use client';

import React, { useState } from 'react';
import { useSpring, animated } from '@react-spring/three';

export function Lectern(props: any) {
    const [pageFlip, setPageFlip] = useState(false);

    const { rotation } = useSpring({
        rotation: pageFlip ? [0, 0, -Math.PI + 0.2] : [0, 0, 0],
        config: { mass: 1, tension: 120, friction: 14 }
    });

    const handleInteract = () => {
        setPageFlip(!pageFlip);
    };

    return (
        <group {...props} onClick={handleInteract}>
            {/* Lectern Base */}
            <mesh position={[0, -1, 0]}>
                <boxGeometry args={[0.5, 2, 0.5]} />
                <meshStandardMaterial color="#5e381b" />
            </mesh>
            <mesh position={[0, 0.2, 0]} rotation={[0.4, 0, 0]}>
                <boxGeometry args={[1.5, 0.1, 1]} />
                <meshStandardMaterial color="#5e381b" />
            </mesh>

            {/* Book Base (Right Page - Static) */}
            <mesh position={[0.3, 0.3, 0]} rotation={[0.4, 0, 0]}>
                <boxGeometry args={[0.5, 0.05, 0.7]} />
                <meshStandardMaterial color="#f0e6d2" />
            </mesh>

            {/* Book Left Page (Static base) */}
            <mesh position={[-0.3, 0.3, 0]} rotation={[0.4, 0, 0]}>
                <boxGeometry args={[0.5, 0.05, 0.7]} />
                <meshStandardMaterial color="#f0e6d2" />
            </mesh>

            {/* Flipping Page (Simple Plane) */}
            {/* Pivot point needs to be center spine */}
            <group position={[0, 0.35, 0]} rotation={[0.4, 0, 0]}>
                {/* @ts-ignore */}
                <animated.group rotation={rotation as any}>
                    {/* The page mesh needs to be offset so 0,0,0 is the spine */}
                    <mesh position={[0.25, 0, 0]}>
                        <boxGeometry args={[0.5, 0.02, 0.7]} />
                        <meshStandardMaterial color="#fff" />
                    </mesh>
                </animated.group>
            </group>
        </group>
    );
}

export default Lectern;
