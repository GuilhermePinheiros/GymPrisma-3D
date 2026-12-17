import { useEffect, useRef, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import {
  Box3,
  MathUtils,
  PerspectiveCamera,
  Sphere,
  Vector3,
  type Group,
} from 'three'
import type { EquipmentInstance } from '../types/equipment'

type EquipmentInstanceId = EquipmentInstance['id']

export interface OrbitControlsCameraApi {
  target: Vector3
  enabled: boolean
  minDistance: number
  maxDistance: number
}

interface CameraView {
  position: Vector3
  target: Vector3
}

interface CameraTransition extends CameraView {
  fromPosition: Vector3
  fromTarget: Vector3
  elapsed: number
  isReturningToOverview: boolean
}

interface EquipmentCameraControllerProps {
  selectedInstanceId: EquipmentInstanceId | null
  equipmentGroupsRef: RefObject<Map<EquipmentInstanceId, Group>>
  controlsRef: RefObject<OrbitControlsCameraApi | null>
}

const TRANSITION_DURATION_SECONDS = 0.8
const CAMERA_FRAMING_PADDING = 1.2

function calculateFitDistance(
  camera: PerspectiveCamera,
  aspectRatio: number,
  radius: number,
  controls: OrbitControlsCameraApi,
) {
  const verticalHalfFov = MathUtils.degToRad(camera.fov) / 2
  const horizontalHalfFov = Math.atan(
    Math.tan(verticalHalfFov) * Math.max(aspectRatio, 0.01),
  )
  const limitingHalfFov = Math.min(verticalHalfFov, horizontalHalfFov)
  const distance =
    (radius / Math.sin(limitingHalfFov)) * CAMERA_FRAMING_PADDING

  return MathUtils.clamp(distance, controls.minDistance, controls.maxDistance)
}

export function EquipmentCameraController({
  selectedInstanceId,
  equipmentGroupsRef,
  controlsRef,
}: EquipmentCameraControllerProps) {
  const camera = useThree((state) => state.camera)
  const size = useThree((state) => state.size)
  const transitionRef = useRef<CameraTransition | null>(null)
  const overviewRef = useRef<CameraView | null>(null)

  useEffect(() => {
    const controls = controlsRef.current
    if (!controls) return

    if (selectedInstanceId === null) {
      const overview = overviewRef.current
      if (!overview) return

      transitionRef.current = {
        fromPosition: camera.position.clone(),
        fromTarget: controls.target.clone(),
        position: overview.position.clone(),
        target: overview.target.clone(),
        elapsed: 0,
        isReturningToOverview: true,
      }
      controls.enabled = false
      return
    }

    const equipmentGroup = equipmentGroupsRef.current.get(selectedInstanceId)
    if (!equipmentGroup) return

    const bounds = new Box3().setFromObject(equipmentGroup)
    if (bounds.isEmpty()) return

    const boundingSphere = bounds.getBoundingSphere(new Sphere())
    const radius = Math.max(boundingSphere.radius, 0.01)
    const direction = camera.position.clone().sub(controls.target)

    if (direction.lengthSq() === 0) direction.set(1, 1, 1)
    direction.normalize()

    const aspectRatio =
      size.height > 0
        ? size.width / size.height
        : camera instanceof PerspectiveCamera
          ? camera.aspect
          : 1
    const distance =
      camera instanceof PerspectiveCamera
        ? calculateFitDistance(camera, aspectRatio, radius, controls)
        : MathUtils.clamp(
            radius * 3 * CAMERA_FRAMING_PADDING,
            controls.minDistance,
            controls.maxDistance,
          )
    const target = boundingSphere.center.clone()
    const position = target.clone().addScaledVector(direction, distance)

    // A primeira seleção guarda a visão atual; trocas de equipamento reutilizam essa origem.
    if (!overviewRef.current) {
      overviewRef.current = {
        position: camera.position.clone(),
        target: controls.target.clone(),
      }
    }

    transitionRef.current = {
      fromPosition: camera.position.clone(),
      fromTarget: controls.target.clone(),
      position,
      target,
      elapsed: 0,
      isReturningToOverview: false,
    }
    controls.enabled = false
  }, [
    camera,
    controlsRef,
    equipmentGroupsRef,
    selectedInstanceId,
    size.height,
    size.width,
  ])

  useFrame((_, delta) => {
    const transition = transitionRef.current
    const controls = controlsRef.current
    if (!transition || !controls) return

    transition.elapsed = Math.min(
      transition.elapsed + delta,
      TRANSITION_DURATION_SECONDS,
    )
    const progress = transition.elapsed / TRANSITION_DURATION_SECONDS
    const easedProgress = progress * progress * (3 - 2 * progress)

    camera.position.lerpVectors(
      transition.fromPosition,
      transition.position,
      easedProgress,
    )
    controls.target.lerpVectors(
      transition.fromTarget,
      transition.target,
      easedProgress,
    )
    camera.lookAt(controls.target)

    if (progress < 1) return

    camera.position.copy(transition.position)
    controls.target.copy(transition.target)
    camera.lookAt(controls.target)
    controls.enabled = true
    transitionRef.current = null

    if (transition.isReturningToOverview) {
      overviewRef.current = null
    }
  })

  useEffect(
    () => () => {
      if (controlsRef.current) controlsRef.current.enabled = true
      transitionRef.current = null
      overviewRef.current = null
    },
    [controlsRef],
  )

  return null
}
