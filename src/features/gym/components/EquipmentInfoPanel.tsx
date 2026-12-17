import { useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import { Html } from '@react-three/drei'
import {
  Box3,
  Vector3,
  type Camera,
  type Group,
  type Object3D,
} from 'three'
import type { EquipmentDefinition } from '../types/equipment'
import './EquipmentInfoPanel.css'
import { useFrame } from '@react-three/fiber'



interface EquipmentInfoPanelProps {
  equipment: EquipmentDefinition
  equipmentGroupRef: RefObject<Group | null>
  onClose: () => void
}

interface CanvasSize {
  width: number
  height: number
}

interface ScreenBounds {
  minX: number
  maxX: number
  minY: number
  maxY: number
}

const SCREEN_MARGIN = 12
const EQUIPMENT_GAP = 14
const projectedCorner = new Vector3()

function getPanelDimensions(size: CanvasSize) {
  const isPortraitPhone = size.width <= 600 && size.height >= size.width
  const isCompactLandscape = size.width > size.height && size.height <= 520

  if (isPortraitPhone) {
    return {
      width: Math.min(360, size.width - SCREEN_MARGIN * 2),
      height: Math.min(280, size.height - SCREEN_MARGIN * 2),
      isPortraitPhone,
    }
  }

  if (isCompactLandscape) {
    return {
      width: Math.min(280, size.width - SCREEN_MARGIN * 2),
      height: Math.min(300, size.height - SCREEN_MARGIN * 2),
      isPortraitPhone,
    }
  }

  return {
    width: Math.min(320, size.width - SCREEN_MARGIN * 2),
    height: Math.min(340, size.height - SCREEN_MARGIN * 2),
    isPortraitPhone,
  }
}

function getProjectedBounds(bounds: Box3, camera: Camera, size: CanvasSize) {
  const screenBounds: ScreenBounds = {
    minX: Number.POSITIVE_INFINITY,
    maxX: Number.NEGATIVE_INFINITY,
    minY: Number.POSITIVE_INFINITY,
    maxY: Number.NEGATIVE_INFINITY,
  }

  for (let cornerIndex = 0; cornerIndex < 8; cornerIndex += 1) {
    projectedCorner
      .set(
        cornerIndex & 1 ? bounds.max.x : bounds.min.x,
        cornerIndex & 2 ? bounds.max.y : bounds.min.y,
        cornerIndex & 4 ? bounds.max.z : bounds.min.z,
      )
      .project(camera)

    const x = ((projectedCorner.x + 1) / 2) * size.width
    const y = ((1 - projectedCorner.y) / 2) * size.height

    screenBounds.minX = Math.min(screenBounds.minX, x)
    screenBounds.maxX = Math.max(screenBounds.maxX, x)
    screenBounds.minY = Math.min(screenBounds.minY, y)
    screenBounds.maxY = Math.max(screenBounds.maxY, y)
  }

  return screenBounds
}

function clampPosition(value: number, minimum: number, maximum: number) {
  return Math.min(Math.max(value, minimum), Math.max(minimum, maximum))
}

function calculatePanelPosition(
  _anchor: Object3D,
  camera: Camera,
  size: CanvasSize,
  bounds: Box3,
): [number, number] {
  const equipment = getProjectedBounds(bounds, camera, size)
  const panel = getPanelDimensions(size)
  const maximumLeft = size.width - panel.width - SCREEN_MARGIN
  const maximumTop = size.height - panel.height - SCREEN_MARGIN
  const centerX = (equipment.minX + equipment.maxX) / 2

  const spaceRight =
    size.width - equipment.maxX - EQUIPMENT_GAP - SCREEN_MARGIN
  const spaceLeft = equipment.minX - EQUIPMENT_GAP - SCREEN_MARGIN
  const spaceAbove = equipment.minY - EQUIPMENT_GAP - SCREEN_MARGIN
  const spaceBelow =
    size.height - equipment.maxY - EQUIPMENT_GAP - SCREEN_MARGIN

  if (panel.isPortraitPhone) {
    const top =
      spaceAbove >= panel.height
        ? equipment.minY - EQUIPMENT_GAP - panel.height
        : spaceBelow >= panel.height
          ? equipment.maxY + EQUIPMENT_GAP
          : spaceAbove >= spaceBelow
            ? SCREEN_MARGIN
            : maximumTop

    return [
      clampPosition(centerX - panel.width / 2, SCREEN_MARGIN, maximumLeft),
      clampPosition(top, SCREEN_MARGIN, maximumTop),
    ]
  }

  if (spaceRight >= panel.width || spaceLeft >= panel.width) {
    const placeRight =
      spaceRight >= panel.width &&
      (spaceLeft < panel.width || spaceRight >= spaceLeft)
    const left = placeRight
      ? equipment.maxX + EQUIPMENT_GAP
      : equipment.minX - panel.width - EQUIPMENT_GAP

    return [
      clampPosition(left, SCREEN_MARGIN, maximumLeft),
      clampPosition(equipment.minY, SCREEN_MARGIN, maximumTop),
    ]
  }

  const top =
    spaceAbove >= panel.height
      ? equipment.minY - EQUIPMENT_GAP - panel.height
      : spaceBelow >= panel.height
        ? equipment.maxY + EQUIPMENT_GAP
        : spaceAbove >= spaceBelow
          ? SCREEN_MARGIN
          : maximumTop

  return [
    clampPosition(centerX - panel.width / 2, SCREEN_MARGIN, maximumLeft),
    clampPosition(top, SCREEN_MARGIN, maximumTop),
  ]
}

export function EquipmentInfoPanel({
  equipment,
  equipmentGroupRef,
  onClose,
}: EquipmentInfoPanelProps) {
  const panelAnchorRef = useRef<Group>(null)
  const equipmentBoundsRef = useRef<Box3 | null>(null)

  // Referência da seta para atualizar sua posição sem renderizar novamente o React.
  const arrowRef = useRef<SVGSVGElement>(null)

  // Vetor reutilizado para calcular a posição mundial do equipamento.
  const equipmentWorldPosition = useMemo(() => new Vector3(), [])

  //Acrescente a lógica de distância
  const panelElementRef = useRef<HTMLDivElement>(null)

  // Acompanha o ângulo da câmera ao redor do equipamento selecionado.
  useFrame(({ camera }) => {
    const equipmentGroup = equipmentGroupRef.current
    const arrow = arrowRef.current

    if (!equipmentGroup || !arrow) return

    equipmentGroup.getWorldPosition(equipmentWorldPosition)

    // Verifica a distância da câmera em relação ao equipamento.
    const panel = panelElementRef.current
    const equipmentBounds = equipmentBoundsRef.current

    if (!panel || !equipmentBounds) return

    // Usa o tamanho real do equipamento para definir o limite de distância.
    const equipmentSize = equipmentBounds.getSize(new Vector3()).length()
    const maxDistance = equipmentSize * 6

    const distance = camera.position.distanceTo(equipmentWorldPosition)

    // Esconde o painel quando a câmera se afasta demais.
    panel.style.opacity = distance > maxDistance ? '0' : '1'
    panel.style.pointerEvents = distance > maxDistance ? 'none' : 'auto'

    const angle = Math.atan2(
      camera.position.z - equipmentWorldPosition.z,
      camera.position.x - equipmentWorldPosition.x,
    )

    arrow.style.setProperty(
      '--equipment-orbit-angle',
      `${angle}rad`,
    )
    
  })

  useLayoutEffect(() => {
    const equipmentGroup = equipmentGroupRef.current
    const panelAnchor = panelAnchorRef.current
    if (!equipmentGroup || !panelAnchor) return

    const bounds = new Box3().setFromObject(equipmentGroup)
    if (bounds.isEmpty()) return

    // O painel é filho do equipamento; convertemos o topo dos limites mundiais para coordenadas locais.
    const worldAnchor = bounds.getCenter(new Vector3())
    const dimensions = bounds.getSize(new Vector3())
    worldAnchor.y = bounds.max.y + Math.max(dimensions.y * 0.05, 0.1)

    equipmentGroup.worldToLocal(worldAnchor)
    panelAnchor.position.copy(worldAnchor)
    equipmentBoundsRef.current = bounds
  }, [equipmentGroupRef])

  const positionCalculator = useMemo(
    () => (anchor: Object3D, camera: Camera, size: CanvasSize) => {
      const bounds = equipmentBoundsRef.current
      if (bounds) return calculatePanelPosition(anchor, camera, size, bounds)

      projectedCorner.setFromMatrixPosition(anchor.matrixWorld).project(camera)
      return [
        ((projectedCorner.x + 1) / 2) * size.width,
        ((1 - projectedCorner.y) / 2) * size.height,
      ]
    },
    [],
  )

  return (
    <group ref={panelAnchorRef}>
<Html calculatePosition={positionCalculator}>
  {/* Agrupa o painel e a seta para que ambos acompanhem o mesmo ponto da cena 3D. */}
  <div ref={panelElementRef} className="equipment-info-panel-anchor" >
    <section
      className="equipment-info-panel"
          aria-labelledby="equipment-info-panel-title"
          aria-live="polite"
        >
          <header className="equipment-info-panel__header">
            <div className="equipment-info-panel__heading">
              <p className="equipment-info-panel__eyebrow">Equipamento</p>
              <h2
                className="equipment-info-panel__name"
                id="equipment-info-panel-title"
              >
                {equipment.name}
              </h2>
            </div>

            <button
              className="equipment-info-panel__close"
              type="button"
              aria-label={`Fechar informações sobre ${equipment.name}`}
              onClick={onClose}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                fill="none"
              >
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </header>

          <p className="equipment-info-panel__description">
            {equipment.description}
          </p>

          <section className="equipment-info-panel__section">
            <h3 className="equipment-info-panel__section-title">
              Grupos musculares
            </h3>
            <ul className="equipment-info-panel__tags">
              {equipment.muscleGroups.map((muscleGroup) => (
                <li className="equipment-info-panel__tag" key={muscleGroup}>
                  {muscleGroup}
                </li>
              ))}
            </ul>
          </section>

          <section className="equipment-info-panel__section">
            <h3 className="equipment-info-panel__section-title">
              Exercícios possíveis
            </h3>
            <ul className="equipment-info-panel__exercises">
              {equipment.exercises.map((exercise) => (
                <li key={exercise}>{exercise}</li>
              ))}
            </ul>
          </section>
        </section>

          {/* Indicador visual sincronizado com a posição da câmera ao redor do equipamento. */}
          <svg
            ref={arrowRef}
            className="equipment-info-panel__arrow"
            viewBox="0 0 100 100"
            aria-hidden="true"
          >
            <path d="M 50 20 L 50 2 M 42 10 L 50 2 L 58 10" />
          </svg>
        </div>
      </Html>
    </group>
  )
}
