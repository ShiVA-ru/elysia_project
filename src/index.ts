import { Elysia, file, sse, t } from "elysia";
import { isHtml } from "@elysiajs/html";

function getMessage() {
  return new Date().toDateString();
}

function getHiMessage() {
  return "Hello, World!";
}

function getIdMessage({
  params: { id, name },
}: {
  params: { id: string | undefined; name: string | undefined };
}) {
  return `ID: ${id} and ${name} dynamic`;
}

const app = new Elysia()
  .onBeforeHandle(() => {
    console.log("1");
  })
  .get("/", () => "<h1>Hello World</h1>")
  // .get("/def", () => "<h1>Hello World</h1>")
  .onBeforeHandle(() => {
    console.log("2");
  })
  .onAfterHandle(({ responseValue, set }) => {
    if (isHtml(responseValue))
      set.headers["Content-Type"] = "text/html; charset=utf8";
  })
  .get("/hi", () => "<h1>Hello World</h1>")
  .get("/favicon.ico", file("src/person.svg"))
  .get("/id/:id", () => "Hello World!", {
    params: t.Object({
      id: t.Number({
        error({ errors, type, validation, value }) {
          return "Expected x to be a number";
        },
      }),
    }),
  })
  .get("/file", file("src/a.txt"))
  .get("/sse", function* ({ set }) {
    set.headers["x-name"] = "Elysia";
    yield sse("hello world");
    yield sse({
      event: "message",
      data: {
        message: "This is a message",
        timestamp: new Date().toISOString(),
      },
    });
  })
  .get("/ok", function* () {
    if (Math.random() > 0.5) return "ok";

    yield 1;
    yield 2;
    yield 3;
  })
  .get("/user-agent", ({ request }) => {
    return request.headers.get("user-agent");
  })
  .get("/port", ({ server }) => {
    return server?.port;
  })
  .get("/ip", ({ server, request }) => {
    return server?.requestIP(request);
  })
  .get("/none", ({ query }) => "hi")
  .guard({
    query: t.Object({
      name: t.String(),
    }),
  })
  .get("/query", ({ query }) => query)
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

// app.handle(new Request("http://localhost/id/4/sveta'")).then(console.log);
