import { create } from "zustand";

import { AVATAR_START, TEST_FIELD_SIZE, VEHICLE_START } from "../scene/sceneConstants";

type PrototypeVector = [number, number, number];

type PrototypeMode = "walking" | "driving";

type PrototypeState = {
  mode: "walking" | "driving";
  avatarPosition: PrototypeVector;
  vehiclePosition: PrototypeVector;
  entityCount: number;
  enterVehicle: () => void;
  exitVehicle: () => void;
  moveAvatar: (delta: PrototypeVector) => void;
  moveVehicle: (delta: PrototypeVector) => void;
};

const bounds = TEST_FIELD_SIZE / 2 - 1;

function clampPosition([x, y, z]: PrototypeVector): PrototypeVector {
  return [Math.max(-bounds, Math.min(bounds, x)), y, Math.max(-bounds, Math.min(bounds, z))];
}

function addDelta(position: PrototypeVector, delta: PrototypeVector): PrototypeVector {
  return clampPosition([position[0] + delta[0], position[1] + delta[1], position[2] + delta[2]]);
}

export const usePrototypeStore = create<PrototypeState>((set) => ({
  mode: "walking" satisfies PrototypeMode,
  avatarPosition: [...AVATAR_START],
  vehiclePosition: [...VEHICLE_START],
  entityCount: 5,
  enterVehicle: () =>
    set((state) => ({
      mode: "driving",
      avatarPosition: [state.vehiclePosition[0], 1, state.vehiclePosition[2] - 0.2]
    })),
  exitVehicle: () =>
    set((state) => ({
      mode: "walking",
      avatarPosition: [state.vehiclePosition[0] - 1.8, 1, state.vehiclePosition[2]]
    })),
  moveAvatar: (delta) =>
    set((state) => ({
      avatarPosition: addDelta(state.avatarPosition, delta)
    })),
  moveVehicle: (delta) =>
    set((state) => {
      const vehiclePosition = addDelta(state.vehiclePosition, delta);

      return {
        vehiclePosition,
        avatarPosition: [vehiclePosition[0], 1, vehiclePosition[2] - 0.2]
      };
    })
}));
