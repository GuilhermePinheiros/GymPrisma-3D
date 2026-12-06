

/* Construindo um equipamento  */


export function GymDumbbell() {
  return (
    <group 
    position={[0, 0.6, 0]}
    rotation-z={Math.PI / 2}
    scale={1.5}>

      {/* Haste central */}
      <mesh castShadow>
        <cylinderGeometry args={[0.12, 0.12, 1.2, 24]} />

        <meshStandardMaterial
        
          color="#a3a3a3"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Disco esquerdo */}
      <mesh castShadow position={[0, -0.7, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />

        <meshStandardMaterial
          color="#252a31"
          roughness={0.9}
          
        />
      </mesh>

      {/* Disco direito */}
      <mesh castShadow position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.2, 32]} />

        <meshStandardMaterial
          color="#252a31"
          roughness={0.9}
        />
      </mesh>

    </group>
  )
}
