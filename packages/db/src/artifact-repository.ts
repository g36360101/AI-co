import { getDbPool } from "./client.js";

export interface RunArtifactRow {
  id: string;
  run_id: string;
  task_id: string | null;
  artifact_type: string;
  path: string;
  title: string;
  created_by_agent_id: string | null;
  created_at: string;
}

export async function listRunArtifactRows(runId: string): Promise<RunArtifactRow[]> {
  const pool = getDbPool();

  const result = await pool.query<RunArtifactRow>(
    `
      select
        a.id::text,
        a.harness_run_id::text as run_id,
        a.task_id::text,
        a.artifact_type,
        a.path,
        a.title,
        a.created_by_agent_id::text,
        a.created_at::text
      from artifacts a
      where a.harness_run_id = $1
      order by a.created_at desc
    `,
    [runId],
  );

  return result.rows;
}
