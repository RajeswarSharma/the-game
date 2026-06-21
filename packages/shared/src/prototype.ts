export const PROTOTYPE_CHUNKS_LOADED = 1;

export const PROTOTYPE_NETWORK_STATUS = "offline mock";

export const PROTOTYPE_ENTITY_LABELS = ["avatar", "vehicle", "test-block"] as const;

export type PrototypeNetworkStatus = typeof PROTOTYPE_NETWORK_STATUS;
export type PrototypeEntityLabel = (typeof PROTOTYPE_ENTITY_LABELS)[number];
