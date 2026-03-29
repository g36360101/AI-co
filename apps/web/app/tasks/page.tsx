import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import { PageHeader } from "../../components/page-header";
import { getTasks } from "../../lib/api";

function formatDateTime(value?: string) {
  if (!value) {
    return "No recent update";
  }

  return value.replace("T", " ").slice(0, 16);
}

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <AppShell activeHref="/tasks">
      <PageHeader
        title="Tasks"
        description="Tasks is the execution index for assigned work, current status, recent updates and the path into task-level run history."
      />

      <section className="stack">
        <div className="card">
          <h2 className="section-title">Task Queue</h2>
          {tasks.items.length > 0 ? (
            <div className="task-list-page">
              {tasks.items.map((task) => (
                <Link
                  key={task.id}
                  href={`/tasks/${task.id}`}
                  className="task-list-page__row"
                >
                  <div className="task-list-page__primary">
                    <div className="task-list-page__title-row">
                      <div className="list-row__title">{task.title}</div>
                      <span className="status-pill">{task.priority}</span>
                    </div>
                    <div className="list-row__meta">
                      assigned: {task.assignedAgent?.name ?? "Unassigned"}
                    </div>
                    <div className="list-row__meta">
                      updated: {formatDateTime(task.updatedAt)}
                    </div>
                    {task.roomId ? <div className="run-path">{task.roomId}</div> : null}
                  </div>
                  <div className="task-list-page__side">
                    <span className="status-pill">{task.status}</span>
                    <span className="task-list-page__link">Open</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty-state">No tasks available yet.</div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
