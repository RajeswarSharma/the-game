import { describe, expect, it } from "vitest";

import { loadConfig } from "./config";

describe("loadConfig", () => {
  it("uses local development defaults", () => {
    expect(loadConfig({})).toEqual({
      port: 3333,
      databaseUrl: "postgresql://the_game:the_game_dev@localhost:5432/the_game_dev",
      redisUrl: "redis://localhost:6379",
      nodeEnv: "development"
    });
  });

  it("uses provided environment overrides", () => {
    expect(
      loadConfig({
        PORT: "4444",
        DATABASE_URL: "postgresql://example:example@localhost:5433/example",
        REDIS_URL: "redis://localhost:6380",
        NODE_ENV: "test"
      })
    ).toEqual({
      port: 4444,
      databaseUrl: "postgresql://example:example@localhost:5433/example",
      redisUrl: "redis://localhost:6380",
      nodeEnv: "test"
    });
  });
});
