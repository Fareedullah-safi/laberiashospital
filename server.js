const port = Number(process.env.PORT || 3000);

async function startServer() {
  const { createServer } = await import("node:http");
  const nextModule = await import("next");
  const next = nextModule.default || nextModule;

  const app = next({ dev: false, port });
  const handle = app.getRequestHandler();

  await app.prepare();

  const server = createServer((request, response) => {
    handle(request, response);
  });

  server.listen(port, () => {
    console.log(`Next.js is listening on port ${port}`);
  });

  server.on("error", (error) => {
    console.error("Next.js server failed to start:", error);
    process.exit(1);
  });
}

startServer().catch((error) => {
  console.error("Next.js startup failed:", error);
  process.exit(1);
});