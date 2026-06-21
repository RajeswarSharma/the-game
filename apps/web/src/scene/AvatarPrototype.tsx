import { useMemo } from "react";

import { usePrototypeStore } from "../state/prototypeStore";

const colors = {
  head: "#f1c89b",
  hair: "#3b2a22",
  torso: "#2f7dd3",
  arm: "#f1c89b",
  leg: "#24313d",
  boot: "#5b3b22"
};

export function AvatarPrototype() {
  const mode = usePrototypeStore((state) => state.mode);
  const avatarPosition = usePrototypeStore((state) => state.avatarPosition);
  const vehiclePosition = usePrototypeStore((state) => state.vehiclePosition);

  const position = useMemo<[number, number, number]>(() => {
    if (mode === "driving") {
      return [vehiclePosition[0], vehiclePosition[1] + 0.85, vehiclePosition[2] - 0.2];
    }

    return avatarPosition;
  }, [avatarPosition, mode, vehiclePosition]);

  return (
    <group name="avatar-prototype" position={position}>
      <mesh name="head" position={[0, 1.15, 0]} castShadow>
        <boxGeometry args={[0.7, 0.65, 0.7]} />
        <meshStandardMaterial color={colors.head} roughness={0.75} />
      </mesh>

      <mesh name="hair-block" position={[0, 1.52, -0.03]} castShadow>
        <boxGeometry args={[0.74, 0.18, 0.74]} />
        <meshStandardMaterial color={colors.hair} roughness={0.8} />
      </mesh>

      <mesh name="torso" position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.78, 0.78, 0.44]} />
        <meshStandardMaterial color={colors.torso} roughness={0.8} />
      </mesh>

      <mesh name="left-arm" position={[-0.58, 0.46, 0]} castShadow>
        <boxGeometry args={[0.24, 0.7, 0.28]} />
        <meshStandardMaterial color={colors.arm} roughness={0.78} />
      </mesh>

      <mesh name="right-arm" position={[0.58, 0.46, 0]} castShadow>
        <boxGeometry args={[0.24, 0.7, 0.28]} />
        <meshStandardMaterial color={colors.arm} roughness={0.78} />
      </mesh>

      <mesh name="left-leg" position={[-0.22, -0.18, 0]} castShadow>
        <boxGeometry args={[0.26, 0.64, 0.3]} />
        <meshStandardMaterial color={colors.leg} roughness={0.82} />
      </mesh>

      <mesh name="right-leg" position={[0.22, -0.18, 0]} castShadow>
        <boxGeometry args={[0.26, 0.64, 0.3]} />
        <meshStandardMaterial color={colors.leg} roughness={0.82} />
      </mesh>

      <mesh name="left-boot" position={[-0.22, -0.56, 0.03]} castShadow>
        <boxGeometry args={[0.32, 0.18, 0.42]} />
        <meshStandardMaterial color={colors.boot} roughness={0.85} />
      </mesh>

      <mesh name="right-boot" position={[0.22, -0.56, 0.03]} castShadow>
        <boxGeometry args={[0.32, 0.18, 0.42]} />
        <meshStandardMaterial color={colors.boot} roughness={0.85} />
      </mesh>
    </group>
  );
}
