import { useCallback, useState } from 'react'
import type { EquipmentInstance } from '../types/equipment'

type EquipmentInstanceId = EquipmentInstance['id']

export function useEquipmentSelection() {
  // O ID da instância permite que câmera e painel consultem o mesmo equipamento selecionado.
  const [selectedInstanceId, setSelectedInstanceId] =
    useState<EquipmentInstanceId | null>(null)

  const toggleEquipmentSelection = useCallback(
    (instanceId: EquipmentInstanceId) => {
      // Um novo ID substitui a seleção; tocar ou clicar no ID atual a limpa.
      setSelectedInstanceId((currentId) =>
        currentId === instanceId ? null : instanceId,
      )
    },
    [],
  )

  const clearSelection = useCallback(() => {
    setSelectedInstanceId(null)
  }, [])

  return {
    selectedInstanceId,
    toggleEquipmentSelection,
    clearSelection,
  }
}
