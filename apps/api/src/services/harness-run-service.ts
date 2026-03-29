import type {
  HarnessRunCreateResponse,
  HarnessRunsResponse,
  HarnessRunMutationResponse,
  RunArtifactCreateResponse,
  RunArtifactsResponse,
  RunEvaluationCreateResponse,
  RunEvaluationsResponse,
} from "../../../../packages/shared-types/src/index.js";
import {
  getHarnessRunRow,
  isDatabaseConfigured,
  listHarnessRunRows,
  listRunArtifactRows,
  listRunEvaluationRows,
} from "../../../../packages/db/src/index.js";
import { demoData } from "../lib/demo-data.js";

const DEFAULT_COMPANY_ID = demoData.company.id;

export function createHarnessRun(payload: unknown): HarnessRunCreateResponse {
  return {
    accepted: true,
    run: {
      ...demoData.harnessRuns[0],
    },
    payload,
  };
}

export function updateHarnessRunStatus(runId: string, payload: unknown): HarnessRunMutationResponse {
  return {
    accepted: true,
    runId,
    payload,
  };
}

export function submitHarnessRunResult(runId: string, payload: unknown): HarnessRunMutationResponse {
  return {
    accepted: true,
    runId,
    payload,
  };
}

export async function listHarnessRuns(): Promise<HarnessRunsResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.harnessRuns,
    };
  }

  try {
    const rows = await listHarnessRunRows(DEFAULT_COMPANY_ID);

    return {
      items: rows.map((row) => ({
        id: row.id,
        taskId: row.task_id,
        roomId: row.room_id ?? "",
        agentId: row.agent_id ?? "",
        status: row.status,
        triggerType: row.trigger_type,
        workspaceRef: row.workspace_ref ?? undefined,
        startedAt: row.started_at ?? undefined,
        finishedAt: row.finished_at ?? undefined,
        resultSummary: row.result_summary ?? undefined,
      })),
    };
  } catch {
    return {
      items: demoData.harnessRuns,
    };
  }
}

export async function getHarnessRun(runId: string) {
  if (!isDatabaseConfigured()) {
    return demoData.harnessRuns.find((run) => run.id === runId) ?? null;
  }

  try {
    const row = await getHarnessRunRow(runId);

    if (!row) {
      return null;
    }

    return {
      id: row.id,
      taskId: row.task_id,
      roomId: row.room_id ?? "",
      agentId: row.agent_id ?? "",
      status: row.status,
      triggerType: row.trigger_type,
      workspaceRef: row.workspace_ref ?? undefined,
      startedAt: row.started_at ?? undefined,
      finishedAt: row.finished_at ?? undefined,
      resultSummary: row.result_summary ?? undefined,
    };
  } catch {
    return demoData.harnessRuns.find((run) => run.id === runId) ?? null;
  }
}

export async function listHarnessRunEvaluations(runId: string): Promise<RunEvaluationsResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.runEvaluations.filter((evaluation) => evaluation.runId === runId),
    };
  }

  try {
    const rows = await listRunEvaluationRows(runId);

    return {
      items: rows.map((row) => ({
        id: row.id,
        runId: row.run_id,
        evaluationType: row.evaluation_type,
        status: row.status,
        score: row.score,
        summary: row.summary,
        evaluatorType: row.evaluator_type,
        evaluatorId: row.evaluator_id,
        createdAt: row.created_at,
      })),
    };
  } catch {
    return {
      items: demoData.runEvaluations.filter((evaluation) => evaluation.runId === runId),
    };
  }
}

export function createHarnessRunEvaluation(
  runId: string,
  payload: unknown,
): RunEvaluationCreateResponse {
  const fallback = demoData.runEvaluations.find((evaluation) => evaluation.runId === runId)
    ?? demoData.runEvaluations[0];

  return {
    accepted: true,
    evaluation: {
      ...fallback,
      runId,
    },
    payload,
  };
}

export async function listHarnessRunArtifacts(runId: string): Promise<RunArtifactsResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.runArtifacts.filter((artifact) => artifact.runId === runId),
    };
  }

  try {
    const rows = await listRunArtifactRows(runId);

    return {
      items: rows.map((row) => ({
        id: row.id,
        runId: row.run_id,
        taskId: row.task_id,
        artifactType: row.artifact_type,
        path: row.path,
        title: row.title,
        createdByAgentId: row.created_by_agent_id,
        createdAt: row.created_at,
      })),
    };
  } catch {
    return {
      items: demoData.runArtifacts.filter((artifact) => artifact.runId === runId),
    };
  }
}

export function createHarnessRunArtifact(
  runId: string,
  payload: unknown,
): RunArtifactCreateResponse {
  const fallback = demoData.runArtifacts.find((artifact) => artifact.runId === runId)
    ?? demoData.runArtifacts[0];

  return {
    accepted: true,
    artifact: {
      ...fallback,
      runId,
    },
    payload,
  };
}
