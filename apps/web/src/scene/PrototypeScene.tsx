import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";

import { AvatarPrototype } from "./AvatarPrototype";
import { PrototypeCamera } from "./PrototypeCamera";
import { PrototypeControls } from "./PrototypeControls";
import { TestField } from "./TestField";
import { VehiclePrototype } from "./VehiclePrototype";

export function PrototypeScene() {
  return (
    <Canvas data-testid="prototype-canvas" shadows camera={{ position: [8, 6, 8], fov: 50 }}>
      <color attach="background" args={["#8fc8ff"]} />
      <ambientLight intensity={0.55} />
      <directionalLight castShadow position={[6, 8, 4]} intensity={1.8} shadow-mapSize={[1024, 1024]} />
      <PrototypeCamera />
      <Physics>
        <TestField />
        <VehiclePrototype />
        <AvatarPrototype />
      </Physics>
      <PrototypeControls />
    </Canvas>
  );
}
