import { Elysia } from "elysia";
import { checkDatabaseConnection } from "./db";

const port = Number(process.env.PORT) || 3000;

export const app = new Elysia()
  .get("/", () => ({
    message: "ElysiaJS + Drizzle + MySQL backend is running",
  }))
  .get("/health", async () => {
    const database = await checkDatabaseConnection();

    return {
      status: "ok",
      database,
    };
  })
  .listen(port);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`,
);
