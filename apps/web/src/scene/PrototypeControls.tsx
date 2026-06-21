import { useEffect, useRef } from "react";

import { useFrame } from "@react-three/fiber";

import { usePrototypeStore } from "../state/prototypeStore";

const movementKeys = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"]);

export function PrototypeControls() {
  const keysPressed = useRef(new Set<string>());
  const mode = usePrototypeStore((state) => state.mode);
  const enterVehicle = usePrototypeStore((state) => state.enterVehicle);
  const exitVehicle = usePrototypeStore((state) => state.exitVehicle);
  const moveAvatar = usePrototypeStore((state) => state.moveAvatar);
  const moveVehicle = usePrototypeStore((state) => state.moveVehicle);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (movementKeys.has(event.code)) {
        keysPressed.current.add(event.code);
      }

      if (event.code === "KeyE" && !event.repeat) {
        if (usePrototypeStore.getState().mode === "walking") {
          enterVehicle();
        } else {
          exitVehicle();
        }
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      keysPressed.current.delete(event.code);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [enterVehicle, exitVehicle]);

  useFrame((_, frameDelta) => {
    const x =
      Number(keysPressed.current.has("KeyD") || keysPressed.current.has("ArrowRight")) -
      Number(keysPressed.current.has("KeyA") || keysPressed.current.has("ArrowLeft"));
    const z =
      Number(keysPressed.current.has("KeyS") || keysPressed.current.has("ArrowDown")) -
      Number(keysPressed.current.has("KeyW") || keysPressed.current.has("ArrowUp"));

    if (x === 0 && z === 0) {
      return;
    }

    const length = Math.hypot(x, z);
    const speed = mode === "driving" ? 7 : 3.5;
    const delta: [number, number, number] = [(x / length) * speed * frameDelta, 0, (z / length) * speed * frameDelta];

    if (mode === "walking") {
      moveAvatar(delta);
    } else {
      moveVehicle(delta);
    }
  });

  return null;
}
