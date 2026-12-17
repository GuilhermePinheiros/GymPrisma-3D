
import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import type {
  EquipmentDefinition,
  EquipmentInstance,
} from '../types/equipment'
import { equipmentCatalog } from '../data/equipment/equipmentCatalog'

interface GymBenchProps {
  equipment: EquipmentDefinition
  instance: EquipmentInstance
}

export function GymBench({ equipment, instance }: GymBenchProps) {
  const { scene } = useGLTF(equipment.modelPath)
  // O Drei mantém o GLB em cache; clonamos a hierarquia para permitir várias instâncias do mesmo equipamento.
  const equipmentScene = useMemo(() => scene.clone(true), [scene])

  return (
    <primitive
      object={equipmentScene}
      position={instance.position}
      rotation={instance.rotation}
      scale={instance.scale}
    />
  )
}

useGLTF.preload(equipmentCatalog['supino-reto-olimpico'].modelPath)
