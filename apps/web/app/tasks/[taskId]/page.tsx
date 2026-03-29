import { AppShell } from "../../../components/app-shell";
import { PageHeader } from "../../../components/page-header";
import { RunActions } from "../../../components/run-actions";
import {
  getHarnessRunArtifacts,
  getHarnessRunEvaluations,
  getHarnessRuns,
  getTaskDetail,
} from "../../../lib/api";

function formatDateTime(value?: string | null) {
  if (!value) {
    return "unknown";
  }

  return value.replace("T", " ").slice(0, 16);
}

function formatToken(value: string) {
  return value.replaceAll("_", " ");
}

export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ taskId: string }>;
}) {
  const { taskId } = await params;
  const [task, runResponse] = await Promise.all([
    getTaskDetail(taskId),
    getHarnessRuns(),
  ]);
  const taskRuns = runResponse.items.filter((run) => run.taskId === taskId);
  const runBundles = await Promise.all(
    taskRuns.map(async (run) => {
      const [evaluations, artifacts] = await Promise.all([
        getHarnessRunEvaluations(run.id),
        getHarnessRunArtifacts(run.id),
      ]);

      return {
        run,
        evaluations: evaluations.items,
        artifacts: artifacts.items,
      };
    }),
  );
  const latestRun = runBundles[0] ?? null;

  return (
    <AppShell activeHref="/tasks">
      <PageHeader
        title={task.title}
        description="Task detail now carries the execution surface for the selected task, including harness runs, evaluations and produced artifacts."
      />

      <section className="task-detail-grid">
        <div className="stack">
          <div className="card">
            <h2 className="section-title">Task State</h2>
            <div className="task-detail-meta">
              <div className="task-detail-meta__row">
                <span className="task-detail-meta__label">Status</span>
                <span className="status-pill">{task.status}</span>
              </div>
              <div className="task-detail-meta__row">
                <span className="task-detail-meta__label">Priority</span>
                <span>{task.priority}</span>
              </div>
              <div className="task-detail-meta__row">
                <span className="task-detail-meta__label">Assigned</span>
                <span>{task.assignedAgent?.name ?? "Unassigned"}</span>
              </div>
              <div className="task-detail-meta__row">
                <span className="task-detail-meta__label">Updated</span>
                <span>{formatDateTime(task.updatedAt)}</span>
              </div>
              {task.roomId ? (
                <div className="task-detail-meta__row">
                  <span className="task-detail-meta__label">Room</span>
                  <span className="run-path">{task.roomId}</span>
                </div>
              ) : null}
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">Execution Snapshot</h2>
            {latestRun ? (
              <div className="task-run-overview">
                <div className="run-summary__title">
                  <span className="status-pill">{latestRun.run.status}</span>
                  <span className="run-summary__trigger">
                    {formatToken(latestRun.run.triggerType)}
                  </span>
                </div>
                <div className="list-row__meta">
                  Started {formatDateTime(latestRun.run.startedAt)}
                </div>
                {latestRun.run.resultSummary ? (
                  <div className="list-row__meta">{latestRun.run.resultSummary}</div>
                ) : null}
                <div className="task-run-overview__stats">
                  <div className="status-pill">
                    {latestRun.evaluations.length} evaluations
                  </div>
                  <div className="status-pill">
                    {latestRun.artifacts.length} artifacts
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                This task has not produced any harness runs yet.
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Harness Runs</h2>
          {runBundles.length > 0 ? (
            <div className="task-run-stack">
              {runBundles.map(({ run, evaluations, artifacts }) => (
                <article key={run.id} className="task-run-card">
                  <div className="task-run-card__header">
                    <div>
                      <div className="run-summary__title">
                        <span className="status-pill">{run.status}</span>
                        <span className="run-summary__trigger">
                          {formatToken(run.triggerType)}
                        </span>
                      </div>
                      <div className="list-row__meta">
                        Started {formatDateTime(run.startedAt)}
                        {run.finishedAt ? ` · Finished ${formatDateTime(run.finishedAt)}` : ""}
                      </div>
                    </div>
                    <div className="task-run-card__id">{run.id}</div>
                  </div>

                  {run.resultSummary ? (
                    <div className="list-row__meta">{run.resultSummary}</div>
                  ) : null}
                  {run.workspaceRef ? <div className="run-path">{run.workspaceRef}</div> : null}

                  <div className="task-run-sections">
                    <div className="run-subsection">
                      <div className="run-subsection__label">Evaluations</div>
                      {evaluations.length > 0 ? (
                        <div className="run-list">
                          {evaluations.map((evaluation) => (
                            <div key={evaluation.id} className="run-list__row">
                              <div className="run-list__title">
                                {formatToken(evaluation.evaluationType)}
                              </div>
                              <div className="list-row__meta">
                                {evaluation.status}
                                {typeof evaluation.score === "number"
                                  ? ` · score ${evaluation.score}`
                                  : ""}
                              </div>
                              <div className="list-row__meta">{evaluation.summary}</div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="empty-state">No evaluations recorded.</div>
                      )}
                    </div>

                    <div className="run-subsection">
                      <div className="run-subsection__label">Artifacts</div>
                      {artifacts.length > 0 ? (
                        <div className="run-list">
                          {artifacts.map((artifact) => (
                            <div key={artifact.id} className="run-list__row">
                              <div className="run-list__title">{artifact.title}</div>
                              <div className="list-row__meta">
                                {artifact.artifactType} · {formatDateTime(artifact.createdAt)}
                              </div>
                              <div className="run-path">{artifact.path}</div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="empty-state">No artifacts recorded.</div>
                      )}
                    </div>
                  </div>

                  <RunActions
                    runId={run.id}
                    taskId={run.taskId}
                    roomId={run.roomId}
                    agentId={run.agentId}
                    artifactPath={artifacts[0]?.path ?? null}
                  />
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              This task does not have a run history yet.
            </div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
