import type { FastifyInstance } from "fastify";
import {
  createHarnessRunArtifact,
  createHarnessRun,
  createHarnessRunEvaluation,
  getHarnessRun,
  listHarnessRunArtifacts,
  listHarnessRuns,
  listHarnessRunEvaluations,
  submitHarnessRunResult,
  updateHarnessRunStatus,
} from "../../services/harness-run-service.js";

export async function registerHarnessRunRoutes(app: FastifyInstance) {
  app.get("/internal/harness-runs", async () => {
    return listHarnessRuns();
  });

  app.post("/internal/harness-runs", async (request, reply) => {
    return reply.code(201).send(createHarnessRun(request.body));
  });

  app.get("/internal/harness-runs/:runId", async (request, reply) => {
    const run = await getHarnessRun((request.params as { runId: string }).runId);

    if (!run) {
      return reply.code(404).send({ message: "Harness run not found" });
    }

    return run;
  });

  app.post("/internal/harness-runs/:runId/status", async (request, reply) => {
    return reply.code(202).send(
      updateHarnessRunStatus((request.params as { runId: string }).runId, request.body),
    );
  });

  app.post("/internal/harness-runs/:runId/result", async (request, reply) => {
    return reply.code(202).send(
      submitHarnessRunResult((request.params as { runId: string }).runId, request.body),
    );
  });

  app.get("/internal/harness-runs/:runId/evaluations", async (request) => {
    return listHarnessRunEvaluations((request.params as { runId: string }).runId);
  });

  app.post("/internal/harness-runs/:runId/evaluations", async (request, reply) => {
    return reply.code(201).send(
      createHarnessRunEvaluation((request.params as { runId: string }).runId, request.body),
    );
  });

  app.get("/internal/harness-runs/:runId/artifacts", async (request) => {
    return listHarnessRunArtifacts((request.params as { runId: string }).runId);
  });

  app.post("/internal/harness-runs/:runId/artifacts", async (request, reply) => {
    return reply.code(201).send(
      createHarnessRunArtifact((request.params as { runId: string }).runId, request.body),
    );
  });
}
