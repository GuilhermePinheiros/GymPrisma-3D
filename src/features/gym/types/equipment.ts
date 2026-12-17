export type Vector3Tuple = [number, number, number]

export type EquipmentScale = number | Vector3Tuple

export interface EquipmentDefinition<Id extends string = string> {
  id: Id
  name: string
  description: string
  muscleGroups: string[]
  exercises: string[]
  modelPath: string
}

export interface EquipmentInstance<Id extends string = string> {
  id: string
  equipmentId: Id
  position: Vector3Tuple
  rotation: Vector3Tuple
  scale: EquipmentScale
}
