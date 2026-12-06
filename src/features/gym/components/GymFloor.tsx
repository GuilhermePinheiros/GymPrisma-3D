
/* Criando a estrutura do chão */

import { useEffect, useState } from 'react' //importações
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

  // Busca as cores definidas no CSS
  const styles = getComputedStyle(document.documentElement)

  const floorColor =
    styles.getPropertyValue('--color-floor').trim() || '#30343b'

  const seamColor =
    styles.getPropertyValue('--color-floor-seam').trim() || '#252a31'

  const highlightColor =
    styles.getPropertyValue('--color-floor-highlight').trim() || '#3a4048'

  // Configurações das placas
  const tileSize = 128
  const tilesPerSide = canvas.width / tileSize

  // Fundo do piso
  context.fillStyle = floorColor
  context.fillRect(0, 0, canvas.width, canvas.height)

  // Desenha as placas
  for (let row = 0; row < tilesPerSide; row++) {
    for (let column = 0; column < tilesPerSide; column++) {
      const x = column * tileSize
      const y = row * tileSize

      // Superfície da placa
      context.fillStyle = floorColor
      context.fillRect(x, y, tileSize, tileSize)

      // Pequenos pontos para simular a textura da borracha
      context.fillStyle = 'rgba(255, 255, 255, 0.035)'

      for (let point = 0; point < 18; point++) {
        const pointX = x + ((point * 37 + row * 13) % tileSize)
        const pointY = y + ((point * 53 + column * 17) % tileSize)

        context.fillRect(pointX, pointY, 2, 2)
      }

      // Divisão entre as placas
      context.strokeStyle = seamColor
      context.lineWidth = 4
      context.strokeRect(
        x + 2,
        y + 2,
        tileSize - 4,
        tileSize - 4,
      )

      // Contorno interno discreto
      context.strokeStyle = highlightColor
      context.lineWidth = 1
      context.strokeRect(
        x + 5,
        y + 5,
        tileSize - 10,
        tileSize - 10,
      )
    }
  }

  // Converte o desenho em textura 3D
  const texture = new CanvasTexture(canvas)

  texture.wrapS = RepeatWrapping
  texture.wrapT = RepeatWrapping
  texture.repeat.set(10, 10)
  texture.colorSpace = SRGBColorSpace

  return texture
}

export function GymFloor() {
  const [floorTexture, setFloorTexture] =
    useState<CanvasTexture | null>(null)

  // Cria e libera a textura no ciclo de vida do componente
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
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[20, 20]} />

      <meshStandardMaterial
        map={floorTexture}
        roughness={0.9}
        metalness={0}
      />
    </mesh>
  )
}


