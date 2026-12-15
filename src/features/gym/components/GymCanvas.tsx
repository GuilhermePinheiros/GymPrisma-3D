
/* Responsável por criar a área 3D */

import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { GymFloor } from './GymFloor'

/* import { GymWalls } from './GymWalls' */ //Importação das paredes 
/* import { GymBenchPress } from './GymBenchPress' */
import { GymBench } from './GymBench'

export function GymCanvas() {
  return (
    <Canvas
      shadows
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
      }}
      camera={{ position: [8, 8, 8], fov: 50 }}
    >
      <color attach="background" args={['#111827']} />

      {/* Iluminação geral */}
      <ambientLight intensity={1} />

      {/* Luz principal */}
      <directionalLight
        position={[5, 10, 5]}
        intensity={2.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />

      {/* Luz complementar */}
      <directionalLight
        position={[-5, 5, -5]}
        intensity={0.8}
      />

      <GymFloor />
      {/* Aqui vai a importação das paresdes --> <GymWalls/> */}
      <GymBench />
{/*       <GymBenchPress/> */}

      {/* Controla a distancia */}
      <OrbitControls
        makeDefault
        minDistance={3}
        maxDistance={100}
      />
      {/* Controlar a posição ao redor da academia */}
      <OrbitControls
      makeDefault
      minDistance={3}
      maxDistance={100}
      maxPolarAngle={Math.PI / 2.2}
      />
    </Canvas>
  )
}
