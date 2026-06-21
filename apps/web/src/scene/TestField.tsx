import { TEST_FIELD_LABEL, TEST_FIELD_SIZE } from "./sceneConstants";

const obstaclePositions = [
  [-6, 0.75, -4],
  [1, 0.5, -7],
  [6, 1, 3]
] as const;

export function TestField() {
  return (
    <group name={TEST_FIELD_LABEL}>
      <mesh name="prototype-ground" rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[TEST_FIELD_SIZE, TEST_FIELD_SIZE]} />
        <meshStandardMaterial color="#6cad5b" roughness={0.9} />
      </mesh>

      <mesh name="vehicle-staging-pad" position={[4, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.1, 32]} />
        <meshStandardMaterial color="#2f3f4b" roughness={0.85} />
      </mesh>

      {obstaclePositions.map((position, index) => (
        <mesh key={index} name={`test-block-${index + 1}`} position={position} castShadow receiveShadow>
          <boxGeometry args={[1.6, position[1] * 2, 1.6]} />
          <meshStandardMaterial color={index === 1 ? "#9a8f6a" : "#7d8b76"} roughness={0.8} />
        </mesh>
      ))}

      <gridHelper args={[TEST_FIELD_SIZE, TEST_FIELD_SIZE / 2, "#2f4452", "#24313d"]} position={[0, 0.02, 0]} />
    </group>
  );
}
