
/* Responsável por criar a área 3D */

import { useCallback, useRef } from 'react'
import { Canvas, type ThreeEvent } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { Group } from 'three'
import type { EquipmentInstance } from '../types/equipment'
import { GymFloor } from './GymFloor'
import { equipmentCatalog } from '../data/equipment/equipmentCatalog'
import { gymEquipmentInstances } from '../data/equipment/equipmentInstances'
import { useEquipmentSelection } from '../hooks/useEquipmentSelection'
import {
  EquipmentCameraController,
  type OrbitControlsCameraApi,
} from './EquipmentCameraController'
import {
  MAX_POINTER_MOVEMENT_FOR_CLICK_PX,
  SelectableEquipment,
} from './SelectableEquipment'

/* import { GymWalls } from './GymWalls' */ //Importação das paredes 
/* import { GymBenchPress } from './GymBenchPress' */
import { GymBench } from './GymBench'

export function GymCanvas() {
  // A seleção fica no nível da cena e pode ser compartilhada futuramente com câmera e painel.
  const selection = useEquipmentSelection()
  const equipmentGroupsRef = useRef(
    new Map<EquipmentInstance['id'], Group>(),
  )
  const controlsRef = useRef<OrbitControlsCameraApi | null>(null)

  const registerEquipmentGroup = useCallback(
    (instanceId: EquipmentInstance['id'], group: Group | null) => {
      if (group) {
        equipmentGroupsRef.current.set(instanceId, group)
      } else {
        equipmentGroupsRef.current.delete(instanceId)
      }
    },
    [],
  )

  const setControlsRef = useCallback(
    (controls: OrbitControlsCameraApi | null) => {
      controlsRef.current = controls
    },
    [],
  )

  function handleFloorClick(event: ThreeEvent<MouseEvent>) {
    // Só um clique curto no piso limpa a seleção; arrastos continuam controlando a câmera.
    if (event.delta <= MAX_POINTER_MOVEMENT_FOR_CLICK_PX) {
      selection.clearSelection()
    }
  }

  return (
    <Canvas
      onPointerMissed={selection.clearSelection}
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

      <GymFloor onClick={handleFloorClick} />
      {/* Aqui vai a importação das paresdes --> <GymWalls/> */}
      {gymEquipmentInstances.map((instance) => (
        <SelectableEquipment
          key={instance.id}
          instanceId={instance.id}
          onSelect={selection.toggleEquipmentSelection}
          selected={selection.selectedInstanceId === instance.id}
          equipment={equipmentCatalog[instance.equipmentId]}
          onClose={selection.clearSelection}
          registerGroup={registerEquipmentGroup}
        >
          <GymBench
            equipment={equipmentCatalog[instance.equipmentId]}
            instance={instance}
          />
        </SelectableEquipment>
      ))}
{/*       <GymBenchPress/> */}

      <EquipmentCameraController
        selectedInstanceId={selection.selectedInstanceId}
        equipmentGroupsRef={equipmentGroupsRef}
        controlsRef={controlsRef}
      />

      {/* Controlar a posição ao redor da academia */}
      <OrbitControls
        ref={setControlsRef}
        makeDefault
        minDistance={3}
        maxDistance={40}
        maxPolarAngle={Math.PI / 2.2}
      />
    </Canvas>
  )
}
