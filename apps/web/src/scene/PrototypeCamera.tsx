import { OrbitControls, PerspectiveCamera } from "@react-three/drei";

import { CAMERA_START, CAMERA_TARGET } from "./sceneConstants";

export function PrototypeCamera() {
  const cameraPosition: [number, number, number] = [...CAMERA_START];
  const cameraTarget: [number, number, number] = [...CAMERA_TARGET];

  return (
    <>
      <PerspectiveCamera makeDefault position={cameraPosition} fov={50} near={0.1} far={100} />
      <OrbitControls
        enableDamping
        enablePan={false}
        maxPolarAngle={Math.PI / 2.15}
        minDistance={5}
        maxDistance={18}
        target={cameraTarget}
      />
    </>
  );
}
