import type { EquipmentDefinition } from '../../types/equipment'

export const equipmentCatalog = {
  'supino-reto-olimpico': {
    id: 'supino-reto-olimpico',
    name: 'Supino reto olímpico',
    description:
      'Banco com suportes para a barra olímpica, utilizado na execução de exercícios de supino em posição deitada.',
    muscleGroups: [
      'Peitoral maior',
      'Deltoide anterior',
      'Tríceps braquial',
    ],
    exercises: [
      'Supino reto com barra',
      'Supino reto com pausa',
    ],
    // BASE_URL mantém o GLB resolvível quando a aplicação é publicada em um subcaminho.
    modelPath: `${import.meta.env.BASE_URL}models/equipment/supino-reto.glb`,
  },
} satisfies Record<string, EquipmentDefinition>

export type EquipmentId = keyof typeof equipmentCatalog
