import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function Box() {
    const meshRef = useRef()

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta
            meshRef.current.rotation.y += delta
        }
    })

    return (
        <mesh ref={meshRef}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#58a6ff" />
        </mesh>
    )
}

const Scene3D = () => {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />
                <Box />
            </Canvas>
        </div>
    )
}

export default Scene3D
