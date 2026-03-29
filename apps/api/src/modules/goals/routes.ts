import type { FastifyInstance } from "fastify";
import { demoData } from "../../lib/demo-data.js";

export async function registerGoalRoutes(app: FastifyInstance) {
  app.get("/goals", async () => {
    return {
      items: demoData.goals,
    };
  });

  app.get("/goals/:goalId", async (request, reply) => {
    const goal = demoData.goals.find((item) => item.id === (request.params as { goalId: string }).goalId);

    if (!goal) {
      return reply.code(404).send({ message: "Goal not found" });
    }

    return goal;
  });

  app.post("/goals", async (request, reply) => {
    return reply.code(201).send({
      accepted: true,
      payload: request.body,
    });
  });
}
