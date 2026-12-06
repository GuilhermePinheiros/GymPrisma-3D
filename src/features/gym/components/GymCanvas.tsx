
/* Responsável por criar a área 3D */
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { GymFloor } from './GymFloor'
import { GymDumbbell } from './GymDumbbell'

export function GymCanvas() {
  return (
    <Canvas
        shadows
        gl={{
          antialias: true,
          powerPreference: 'high-performance', /* Melhorando a prefência de desempenho no navegador  */
        }}
        camera={{ position: [8, 8, 8], fov: 50 }}
    >{/* Canvas: Cria a área de renderização 3D. camera: Define a posição inicial e o campo de visão. */}   
      <color attach="background" args={['#111827']} />   {/* 	Define a cor de fundo da cena. */}
      <ambientLight intensity={0.6} /> {/* Ilumina os objetos de maneira geral. */}

      <directionalLight /* Cria uma iluminação com direção. */
        position={[5, 10, 5]}
        intensity={2}
        castShadow
        shadow-mapSize={[1024, 1024]} /* Melhorar a qualidade das sombras  */
      />



      <GymFloor />
      <GymDumbbell />

      <OrbitControls makeDefault /> {/* Permite girar e aproximar a câmera. */}
    </Canvas>
  )
}
