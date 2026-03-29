import type { FastifyInstance } from "fastify";
import { registerAgentRoutes } from "../modules/agents/routes.js";
import { registerDashboardRoutes } from "../modules/dashboard/routes.js";
import { registerGoalRoutes } from "../modules/goals/routes.js";
import { registerHarnessRunRoutes } from "../modules/harness-runs/routes.js";
import { registerInboxRoutes } from "../modules/inbox/routes.js";
import { registerMeetingRoomRoutes } from "../modules/meeting-rooms/routes.js";
import { registerOrgRoutes } from "../modules/org/routes.js";
import { registerTaskRoutes } from "../modules/tasks/routes.js";

export async function registerRoutes(app: FastifyInstance) {
  await app.register(async (api) => {
    await registerDashboardRoutes(api);
    await registerMeetingRoomRoutes(api);
    await registerOrgRoutes(api);
    await registerGoalRoutes(api);
    await registerTaskRoutes(api);
    await registerAgentRoutes(api);
    await registerInboxRoutes(api);
    await registerHarnessRunRoutes(api);
  }, { prefix: "/api" });
}
