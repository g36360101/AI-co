import type { FastifyInstance } from "fastify";
import { demoData } from "../../lib/demo-data.js";

export async function registerInboxRoutes(app: FastifyInstance) {
  app.get("/inbox", async () => {
    return {
      items: demoData.inbox,
    };
  });
}
