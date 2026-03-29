import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import { PageHeader } from "../../components/page-header";
import { getGoals, getMeetingRooms, getTasks } from "../../lib/api";

export default async function GoalsPage() {
  const [goals, rooms, tasks] = await Promise.all([
    getGoals(),
    getMeetingRooms(),
    getTasks(),
  ]);

  return (
    <AppShell activeHref="/goals">
      <PageHeader
        title="Goals"
        description="Goals is the planning layer above tasks and meeting rooms. Each goal should make its current execution surface visible."
      />

      <section className="stack">
        <div className="two-column">
          <div className="card">
            <div className="metric-card__label">Active Goals</div>
            <div className="metric-card__value">{goals.items.length}</div>
            <div className="metric-card__hint">
              Goals currently tracked by the control plane.
            </div>
          </div>

          <div className="card">
            <div className="metric-card__label">Execution Surfaces</div>
            <div className="metric-card__value">{rooms.items.length + tasks.items.length}</div>
            <div className="metric-card__hint">
              Meeting rooms and tasks currently attached to these goals.
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Goal Queue</h2>
          {goals.items.length > 0 ? (
            <div className="goal-list">
              {goals.items.map((goal) => {
                const linkedRooms = rooms.items.filter((room) => room.goal?.id === goal.id);
                const linkedTasks = tasks.items.filter((task) =>
                  linkedRooms.some((room) => room.id === task.roomId),
                );

                return (
                  <article key={goal.id} className="goal-card">
                    <div className="goal-card__header">
                      <div className="task-list-page__title-row">
                        <div className="list-row__title">{goal.title}</div>
                        <span className="status-pill">{goal.priority}</span>
                      </div>
                      <span className="status-pill">{goal.status}</span>
                    </div>

                    <div className="goal-card__stats">
                      <div className="goal-card__stat">
                        <span className="task-detail-meta__label">Rooms</span>
                        <span>{linkedRooms.length}</span>
                      </div>
                      <div className="goal-card__stat">
                        <span className="task-detail-meta__label">Tasks</span>
                        <span>{linkedTasks.length}</span>
                      </div>
                    </div>

                    {linkedRooms.length > 0 ? (
                      <div className="goal-card__linked">
                        {linkedRooms.map((room) => (
                          <Link key={room.id} href="/meeting-rooms" className="goal-card__chip">
                            {room.title}
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="empty-state">No linked meeting rooms yet.</div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">No goals available yet.</div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
