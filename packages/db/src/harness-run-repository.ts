import { getDbPool } from "./client.js";

export interface HarnessRunRow {
  id: string;
  task_id: string;
  room_id: string | null;
  agent_id: string | null;
  status: string;
  trigger_type: string;
  workspace_ref: string | null;
  started_at: string | null;
  finished_at: string | null;
  result_summary: string | null;
}

export interface RunEvaluationRow {
  id: string;
  run_id: string;
  evaluation_type: string;
  status: string;
  score: number | null;
  summary: string;
  evaluator_type: "user" | "agent" | "system";
  evaluator_id: string | null;
  created_at: string;
}

export async function listRunEvaluationRows(runId: string): Promise<RunEvaluationRow[]> {
  const pool = getDbPool();

  const result = await pool.query<RunEvaluationRow>(
    `
      select
        re.id::text,
        re.harness_run_id::text as run_id,
        re.evaluation_type,
        re.status,
        re.score,
        re.summary,
        re.evaluator_type,
        re.evaluator_id::text,
        re.created_at::text
      from run_evaluations re
      where re.harness_run_id = $1
      order by re.created_at desc
    `,
    [runId],
  );

  return result.rows;
}

export async function listHarnessRunRows(companyId: string, limit = 20): Promise<HarnessRunRow[]> {
  const pool = getDbPool();

  const result = await pool.query<HarnessRunRow>(
    `
      select
        hr.id::text,
        hr.task_id::text,
        hr.room_id::text,
        hr.agent_id::text,
        hr.status,
        hr.trigger_type,
        hr.workspace_ref,
        hr.started_at::text,
        hr.finished_at::text,
        hr.result_summary
      from harness_runs hr
      where hr.company_id = $1
      order by hr.created_at desc
      limit $2
    `,
    [companyId, limit],
  );

  return result.rows;
}

export async function getHarnessRunRow(runId: string): Promise<HarnessRunRow | null> {
  const pool = getDbPool();

  const result = await pool.query<HarnessRunRow>(
    `
      select
        hr.id::text,
        hr.task_id::text,
        hr.room_id::text,
        hr.agent_id::text,
        hr.status,
        hr.trigger_type,
        hr.workspace_ref,
        hr.started_at::text,
        hr.finished_at::text,
        hr.result_summary
      from harness_runs hr
      where hr.id = $1
      limit 1
    `,
    [runId],
  );

  return result.rows[0] ?? null;
}
