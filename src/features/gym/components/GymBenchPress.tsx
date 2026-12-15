
/* Equipamento: supino reto */

export function GymBenchPress() {
  return (
    <group position={[-4, 0, 0]}>

      {/* Estrutura metálica do suporte */}
      <mesh position={[-1.1, 1, -0.8]} castShadow>
        <boxGeometry args={[0.12, 2, 0.12]} />
        <meshStandardMaterial color="#252a31" metalness={0.7} roughness={0.4} />
      </mesh>

      <mesh position={[1.1, 1, -0.8]} castShadow>
        <boxGeometry args={[0.12, 2, 0.12]} />
        <meshStandardMaterial color="#252a31" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Bases do suporte */}
      <mesh position={[-1.1, 0.08, -0.4]} castShadow>
        <boxGeometry args={[0.18, 0.16, 1]} />
        <meshStandardMaterial color="#252a31" metalness={0.7} roughness={0.4} />
      </mesh>

      <mesh position={[1.1, 0.08, -0.4]} castShadow>
        <boxGeometry args={[0.18, 0.16, 1]} />
        <meshStandardMaterial color="#252a31" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Barra */}
      <mesh position={[0, 1.85, -0.8]} rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.045, 0.045, 3.2, 24]} />
        <meshStandardMaterial color="#a3a3a3" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* Anilhas da barra */}
      <mesh position={[-1.4, 1.85, -0.8]} rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.16, 32]} />
        <meshStandardMaterial color="#111827" roughness={0.7} />
      </mesh>

      <mesh position={[1.4, 1.85, -0.8]} rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.16, 32]} />
        <meshStandardMaterial color="#111827" roughness={0.7} />
      </mesh>

      {/* Estrutura do banco */}
      <mesh position={[0, 0.35, 0.3]} castShadow>
        <boxGeometry args={[0.12, 0.7, 0.12]} />
        <meshStandardMaterial color="#252a31" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Pés do banco */}
      <mesh position={[0, 0.08, 0.3]} castShadow>
        <boxGeometry args={[1, 0.16, 0.18]} />
        <meshStandardMaterial color="#252a31" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Estofado */}
      <mesh position={[0, 0.78, -0.05]} castShadow>
        <boxGeometry args={[0.75, 0.18, 1.5]} />
        <meshStandardMaterial color="#171717" roughness={0.85} />
      </mesh>

    </group>
  )
}
