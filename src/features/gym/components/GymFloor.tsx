
/* Piso de borracha da academia */

import { useEffect, useState } from 'react'
import type { ThreeEvent } from '@react-three/fiber'
import {
  CanvasTexture,
  RepeatWrapping,
  SRGBColorSpace,
} from 'three'

function createFloorTexture() {
  const canvas = document.createElement('canvas')

  canvas.width = 512
  canvas.height = 512

  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('Não foi possível criar a textura do piso.')
  }

  // Cores definidas no CSS
  const styles = getComputedStyle(document.documentElement)

  const floorColor =
    styles.getPropertyValue('--color-floor').trim() || '#30343b'

  const seamColor =
    styles.getPropertyValue('--color-floor-seam').trim() || '#252a31'

  // Base da borracha
  context.fillStyle = floorColor
  context.fillRect(0, 0, 512, 512)

  // Granulação irregular da borracha
  for (let point = 0; point < 3500; point++) {
    const x = Math.random() * 512
    const y = Math.random() * 512
    const size = Math.random() * 2 + 0.5

    const light = Math.random() > 0.5

    context.fillStyle = light
      ? 'rgba(255, 255, 255, 0.055)'
      : 'rgba(0, 0, 0, 0.09)'

    context.fillRect(x, y, size, size)
  }

  // Pequenas partículas de borracha
  for (let point = 0; point < 180; point++) {
    const x = Math.random() * 512
    const y = Math.random() * 512
    const size = Math.random() * 3 + 1

    context.fillStyle = 'rgba(0, 0, 0, 0.12)'
    context.beginPath()
    context.arc(x, y, size, 0, Math.PI * 2)
    context.fill()
  }

  // Emendas discretas entre placas
  context.strokeStyle = seamColor
  context.globalAlpha = 0.35
  context.lineWidth = 2
  context.strokeRect(1, 1, 510, 510)

  // Leve destaque nas bordas
  context.strokeStyle = 'rgba(255, 255, 255, 0.035)'
  context.lineWidth = 1
  context.strokeRect(3, 3, 506, 506)

  context.globalAlpha = 1

  // Conversão para textura 3D
  const texture = new CanvasTexture(canvas)

  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(40, 40)
  texture.colorSpace = SRGBColorSpace

  return texture
}

interface GymFloorProps {
  onClick?: (event: ThreeEvent<MouseEvent>) => void
}

export function GymFloor({ onClick }: GymFloorProps) {
  const [floorTexture, setFloorTexture] =
    useState<CanvasTexture | null>(null)

  useEffect(() => {
    const texture = createFloorTexture()

    setFloorTexture(texture)

    return () => {
      texture.dispose()
    }
  }, [])

  if (!floorTexture) {
    return null
  }

  return (
    <mesh onClick={onClick} rotation-x={-Math.PI / 2}>
      <planeGeometry args={[40, 40]} />

      <meshStandardMaterial
        map={floorTexture}
        roughness={0.95}
        metalness={0}
      />
    </mesh>
  )
}
