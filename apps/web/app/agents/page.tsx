import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import { PageHeader } from "../../components/page-header";
import { getAgents, getOrgRoles, getTasks } from "../../lib/api";

export default async function AgentsPage() {
  const [agents, roles, tasks] = await Promise.all([
    getAgents(),
    getOrgRoles(),
    getTasks(),
  ]);

  const busyAgents = agents.items.filter((agent) => agent.status !== "idle").length;

  return (
    <AppShell activeHref="/agents">
      <PageHeader
        title="Agents"
        description="Agents shows the current workforce state: role placement, manager chain and the work each agent is carrying right now."
      />

      <section className="stack">
        <div className="two-column">
          <div className="card">
            <div className="metric-card__label">Active Agents</div>
            <div className="metric-card__value">{agents.items.length}</div>
            <div className="metric-card__hint">
              Agents currently registered in the control plane.
            </div>
          </div>

          <div className="card">
            <div className="metric-card__label">Busy Agents</div>
            <div className="metric-card__value">{busyAgents}</div>
            <div className="metric-card__hint">
              Agents carrying work or running tasks right now.
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Agent Roster</h2>
          {agents.items.length > 0 ? (
            <div className="agent-roster">
              {agents.items.map((agent) => {
                const role = roles.items.find((item) => item.id === agent.roleId);
                const assignedTasks = tasks.items.filter(
                  (task) => task.assignedAgent?.id === agent.id,
                );
                const manager = agents.items.find((item) => item.id === agent.managerAgentId);

                return (
                  <article key={agent.id} className="agent-card">
                    <div className="agent-card__header">
                      <div>
                        <div className="list-row__title">{agent.name}</div>
                        <div className="list-row__meta">
                          {role?.name ?? "Unknown role"}
                          {manager ? ` · reports to ${manager.name}` : ""}
                        </div>
                      </div>
                      <span className="status-pill">{agent.status}</span>
                    </div>

                    <div className="agent-card__stats">
                      <div className="goal-card__stat">
                        <span className="task-detail-meta__label">Assigned Tasks</span>
                        <span>{assignedTasks.length}</span>
                      </div>
                      <div className="goal-card__stat">
                        <span className="task-detail-meta__label">Role Scope</span>
                        <span>{role?.agentCount ?? 0} in role</span>
                      </div>
                    </div>

                    {assignedTasks.length > 0 ? (
                      <div className="agent-card__tasks">
                        {assignedTasks.map((task) => (
                          <Link key={task.id} href={`/tasks/${task.id}`} className="agent-card__task-link">
                            <span>{task.title}</span>
                            <span className="status-pill">{task.status}</span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="empty-state">No tasks currently assigned.</div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">No agents available yet.</div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
