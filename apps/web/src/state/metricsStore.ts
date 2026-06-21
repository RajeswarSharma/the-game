import { create } from "zustand";

import { PROTOTYPE_CHUNKS_LOADED, PROTOTYPE_NETWORK_STATUS } from "@the-game/shared";

type NetworkStatus = "offline mock" | "connected";

type MetricsState = {
  fps: number;
  entities: number;
  chunksLoaded: number;
  networkStatus: NetworkStatus;
  setFps: (fps: number) => void;
  setEntities: (entities: number) => void;
  setChunksLoaded: (chunksLoaded: number) => void;
  setNetworkStatus: (networkStatus: NetworkStatus) => void;
};

export const useMetricsStore = create<MetricsState>((set) => ({
  fps: 0,
  entities: 0,
  chunksLoaded: PROTOTYPE_CHUNKS_LOADED,
  networkStatus: PROTOTYPE_NETWORK_STATUS,
  setFps: (fps) => set({ fps }),
  setEntities: (entities) => set({ entities }),
  setChunksLoaded: (chunksLoaded) => set({ chunksLoaded }),
  setNetworkStatus: (networkStatus) => set({ networkStatus })
}));
