import { Elysia } from "elysia";

const loggerPlugin = (app: Elysia) =>
  app.onBeforeHandle(({ request }) => {
    console.log("🔧 Hook called!");
    console.log(`📨 ${request.method} ${request.url}`);
  });

const app = new Elysia()
  .use(loggerPlugin)
  .get("/", () => "Hello Elysia")
  .get("/id/:id", ({ params: { id } }) => id)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
