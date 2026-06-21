const DEFAULT_PORT = 3333;
const DEFAULT_DATABASE_URL = "postgresql://the_game:the_game_dev@localhost:5432/the_game_dev";
const DEFAULT_REDIS_URL = "redis://localhost:6379";
const DEFAULT_NODE_ENV = "development";

type ConfigEnv = Partial<Record<string, string | undefined>>;

export type ServerConfig = {
  port: number;
  databaseUrl: string;
  redisUrl: string;
  nodeEnv: string;
};

export function loadConfig(env: ConfigEnv = process.env): ServerConfig {
  const parsedPort = Number(env.PORT ?? DEFAULT_PORT);

  return {
    port: Number.isFinite(parsedPort) ? parsedPort : DEFAULT_PORT,
    databaseUrl: env.DATABASE_URL ?? DEFAULT_DATABASE_URL,
    redisUrl: env.REDIS_URL ?? DEFAULT_REDIS_URL,
    nodeEnv: env.NODE_ENV ?? DEFAULT_NODE_ENV
  };
}
