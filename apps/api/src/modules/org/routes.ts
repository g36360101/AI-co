import type { FastifyInstance } from "fastify";
import {
  getAgentsForRole,
  getCommunicationPolicies,
  getOrgOverview,
  getOrgRoles,
} from "../../services/org-service.js";

export async function registerOrgRoutes(app: FastifyInstance) {
  app.get("/org/overview", async () => {
    return getOrgOverview();
  });

  app.get("/org/roles", async () => {
    return getOrgRoles();
  });

  app.get("/org/roles/:roleId/agents", async (request) => {
    return getAgentsForRole((request.params as { roleId: string }).roleId);
  });

  app.get("/org/policies", async () => {
    return getCommunicationPolicies();
  });

  app.post("/org/policies", async (request, reply) => {
    return reply.code(201).send({
      accepted: true,
      payload: request.body,
    });
  });

  app.patch("/org/policies/:policyId", async (request, reply) => {
    return reply.code(202).send({
      accepted: true,
      policyId: (request.params as { policyId: string }).policyId,
      payload: request.body,
    });
  });
}
