import { useLayoutEffect, useRef, type ReactNode } from 'react'
import type { ThreeEvent } from '@react-three/fiber'
import type { Group } from 'three'
import type {
  EquipmentDefinition,
  EquipmentInstance,
} from '../types/equipment'
import { EquipmentInfoPanel } from './EquipmentInfoPanel'

export const MAX_POINTER_MOVEMENT_FOR_CLICK_PX = 8

interface SelectableEquipmentProps {
  instanceId: EquipmentInstance['id']
  onSelect: (instanceId: EquipmentInstance['id']) => void
  selected: boolean
  equipment: EquipmentDefinition
  onClose: () => void
  registerGroup: (
    instanceId: EquipmentInstance['id'],
    group: Group | null,
  ) => void
  children: ReactNode
}

export function SelectableEquipment({
  instanceId,
  onSelect,
  selected,
  equipment,
  onClose,
  registerGroup,
  children,
}: SelectableEquipmentProps) {
  const groupRef = useRef<Group>(null)

  useLayoutEffect(() => {
    const group = groupRef.current
    if (!group) return

    registerGroup(instanceId, group)
    return () => registerGroup(instanceId, null)
  }, [instanceId, registerGroup])

  function handleClick(event: ThreeEvent<MouseEvent>) {
    // Um único evento do R3F atende mouse e toque; não registramos handlers touch separados.
    event.stopPropagation()

    // O delta evita selecionar quando o ponteiro foi arrastado para orbitar a câmera.
    if (event.delta > MAX_POINTER_MOVEMENT_FOR_CLICK_PX) return

    onSelect(instanceId)
  }

  return (
    <group ref={groupRef} onClick={handleClick}>
      {children}
      {selected && (
        <EquipmentInfoPanel
          equipment={equipment}
          equipmentGroupRef={groupRef}
          onClose={onClose}
        />
      )}
    </group>
  )
}
