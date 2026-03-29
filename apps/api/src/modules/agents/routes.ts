import type { FastifyInstance } from "fastify";
import { demoData } from "../../lib/demo-data.js";

export async function registerAgentRoutes(app: FastifyInstance) {
  app.get("/agents", async () => {
    return {
      items: demoData.agents,
    };
  });

  app.get("/agents/:agentId", async (request, reply) => {
    const agent = demoData.agents.find((item) => item.id === (request.params as { agentId: string }).agentId);

    if (!agent) {
      return reply.code(404).send({ message: "Agent not found" });
    }

    return agent;
  });
}
