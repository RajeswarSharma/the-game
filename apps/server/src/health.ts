export function healthPayload() {
  return {
    ok: true,
    service: "the-game-server",
    mode: "prototype",
    dependencies: {
      postgres: "configured",
      redis: "configured"
    }
  };
}
