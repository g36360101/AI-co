import type { FastifyInstance } from "fastify";
import { demoData } from "../../lib/demo-data.js";

export async function registerTaskRoutes(app: FastifyInstance) {
  app.get("/tasks", async () => {
    return {
      items: demoData.tasks,
    };
  });

  app.get("/tasks/:taskId", async (request, reply) => {
    const task = demoData.tasks.find((item) => item.id === (request.params as { taskId: string }).taskId);

    if (!task) {
      return reply.code(404).send({ message: "Task not found" });
    }

    return task;
  });

  app.post("/tasks", async (request, reply) => {
    return reply.code(201).send({
      accepted: true,
      payload: request.body,
    });
  });

  app.patch("/tasks/:taskId/status", async (request, reply) => {
    return reply.code(202).send({
      accepted: true,
      taskId: (request.params as { taskId: string }).taskId,
      payload: request.body,
    });
  });

  app.post("/tasks/:taskId/reports", async (request, reply) => {
    return reply.code(201).send({
      accepted: true,
      taskId: (request.params as { taskId: string }).taskId,
      payload: request.body,
    });
  });

  app.post("/tasks/:taskId/reviews", async (request, reply) => {
    return reply.code(201).send({
      accepted: true,
      taskId: (request.params as { taskId: string }).taskId,
      payload: request.body,
    });
  });
}
