import type { FastifyInstance } from "fastify";
import {
  getDashboardOverview,
  getNeedsAttention,
  getRecentActivity,
  getRecentTasks,
} from "../../services/dashboard-service.js";

export async function registerDashboardRoutes(app: FastifyInstance) {
  app.get("/dashboard/overview", async () => {
    return getDashboardOverview();
  });

  app.get("/dashboard/recent-activity", async () => {
    return getRecentActivity();
  });

  app.get("/dashboard/recent-tasks", async () => {
    return getRecentTasks();
  });

  app.get("/dashboard/needs-attention", async () => {
    return getNeedsAttention();
  });
}
