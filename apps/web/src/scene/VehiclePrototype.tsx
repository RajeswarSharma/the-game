import { RigidBody } from "@react-three/rapier";

import { usePrototypeStore } from "../state/prototypeStore";

const vehicleColors = {
  body: "#5f7f45",
  bodyDark: "#3f5d35",
  glass: "#9ed4ff",
  wheel: "#15191d",
  rim: "#8b949e",
  bumper: "#9aa0a6"
};

function Wheel({ name, position }: { name: string; position: [number, number, number] }) {
  return (
    <group name={name} position={position}>
      <mesh name={`${name}-wheel`} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.32, 18]} />
        <meshStandardMaterial color={vehicleColors.wheel} roughness={0.9} />
      </mesh>
      <mesh name={`${name}-rim`} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.34, 16]} />
        <meshStandardMaterial color={vehicleColors.rim} roughness={0.65} />
      </mesh>
    </group>
  );
}

export function VehiclePrototype() {
  const vehiclePosition = usePrototypeStore((state) => state.vehiclePosition);

  return (
    <RigidBody type="kinematicPosition" colliders="cuboid" position={vehiclePosition}>
      <group name="vehicle-prototype">
        <mesh name="body-shell" position={[0, 0.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.7, 0.7, 1.55]} />
          <meshStandardMaterial color={vehicleColors.body} roughness={0.78} />
        </mesh>

        <mesh name="hood" position={[0, 0.72, -0.62]} castShadow>
          <boxGeometry args={[2.45, 0.22, 0.75]} />
          <meshStandardMaterial color={vehicleColors.bodyDark} roughness={0.8} />
        </mesh>

        <mesh name="cabin" position={[0, 1.1, 0.18]} castShadow>
          <boxGeometry args={[1.55, 0.82, 1.0]} />
          <meshStandardMaterial color={vehicleColors.body} roughness={0.78} />
        </mesh>

        <mesh name="windshield" position={[0, 1.16, -0.36]} castShadow>
          <boxGeometry args={[1.35, 0.42, 0.08]} />
          <meshStandardMaterial color={vehicleColors.glass} roughness={0.3} metalness={0.05} />
        </mesh>

        <mesh name="front-bumper" position={[0, 0.36, -1.03]} castShadow>
          <boxGeometry args={[2.95, 0.28, 0.18]} />
          <meshStandardMaterial color={vehicleColors.bumper} roughness={0.7} />
        </mesh>

        <mesh name="rear-bumper" position={[0, 0.36, 1.03]} castShadow>
          <boxGeometry args={[2.95, 0.28, 0.18]} />
          <meshStandardMaterial color={vehicleColors.bumper} roughness={0.7} />
        </mesh>

        <mesh name="spare-tire" position={[0, 0.75, 1.22]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.38, 0.18, 18]} />
          <meshStandardMaterial color={vehicleColors.wheel} roughness={0.9} />
        </mesh>

        <mesh name="roof-light-bar" position={[0, 1.57, -0.18]} castShadow>
          <boxGeometry args={[1.35, 0.12, 0.16]} />
          <meshStandardMaterial color={vehicleColors.bumper} roughness={0.6} />
        </mesh>

        <Wheel name="front-left" position={[-1.05, 0.03, -0.68]} />
        <Wheel name="front-right" position={[1.05, 0.03, -0.68]} />
        <Wheel name="rear-left" position={[-1.05, 0.03, 0.68]} />
        <Wheel name="rear-right" position={[1.05, 0.03, 0.68]} />
      </group>
    </RigidBody>
  );
}
