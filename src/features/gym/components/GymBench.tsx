
import { useGLTF } from '@react-three/drei'

const modelPath = `${import.meta.env.BASE_URL}models/equipment/supino-reto.glb`

export function GymBench() {
  const { scene } = useGLTF(modelPath)

  return (
    <primitive
      object={scene}
      scale={1}
      position={[0, 0, 0]}
    />
  )
}

useGLTF.preload(modelPath)
