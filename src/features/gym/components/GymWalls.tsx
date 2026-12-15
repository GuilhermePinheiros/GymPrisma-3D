
/* Criando as paredes da academia */

export function GymWalls() {
  return (
    <group>
      {/* Parede do fundo */}
      <mesh position={[0, 2.5, -10]} receiveShadow>
        <boxGeometry args={[20, 5, 0.3]} />
        <meshStandardMaterial
          color="#252d38"
          roughness={0.9}
        />
      </mesh>

      {/* Parede lateral esquerda */}
      <mesh position={[-10, 2.5, 0]} receiveShadow>
        <boxGeometry args={[0.3, 5, 20]} />
        <meshStandardMaterial
          color="#202833"
          roughness={0.9}
        />
      </mesh>

      {/* Parede lateral direita */}
      <mesh position={[10, 2.5, 0]} receiveShadow>
        <boxGeometry args={[0.3, 5, 20]} />
        <meshStandardMaterial
          color="#202833"
          roughness={0.9}
        />
      </mesh>
    </group>
  )
}
