import { AppShell } from "../components/app-shell";
import { MetricCard } from "../components/metric-card";
import { PageHeader } from "../components/page-header";
import { getDashboardOverview, getNeedsAttention, getRecentActivity, getRecentTasks } from "../lib/api";

export default async function DashboardPage() {
  const [overview, activity, tasks, attention] = await Promise.all([
    getDashboardOverview(),
    getRecentActivity(),
    getRecentTasks(),
    getNeedsAttention(),
  ]);

  return (
    <AppShell activeHref="/">
      <PageHeader
        title="Dashboard"
        description="AI-co 现在首先呈现的不是聊天入口，而是公司此刻的运行状态、任务推进节奏和需要管理者介入的地方。"
        actions={(
          <>
            <button className="button">Search</button>
            <button className="button button--accent">Create Goal</button>
          </>
        )}
      />

      <section className="metrics-grid">
        <MetricCard
          label="Active Agents"
          value={overview.metrics.activeAgents}
          hint="Manager、Builder、Reviewer 等执行单元当前是否处于活跃状态。"
        />
        <MetricCard
          label="Open Tasks"
          value={overview.metrics.openTasks}
          hint="当前已经进入任务闭环、仍在推进中的工作项数量。"
        />
        <MetricCard
          label="Pending Reviews"
          value={overview.metrics.pendingReviews}
          hint="需要审核、批准或管理者确认的结构化结果。"
        />
        <MetricCard
          label="Run Spend"
          value={`$${overview.metrics.runSpend.amount}`}
          hint="预算体系还未深入实现，先保留可扩展的成本卡位。"
        />
      </section>

      <section className="two-column">
        <div className="card">
          <h2 className="section-title">Recent Activity</h2>
          <div className="activity-list">
            {activity.items.map((item) => (
              <div key={item.id} className="list-row">
                <div className="list-row__primary">
                  <div className="list-row__title">{item.actor.name} {item.action}</div>
                  <div className="list-row__meta">{item.target.title ?? item.target.type}</div>
                </div>
                <div className="list-row__meta">{item.createdAt.slice(11, 16)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Recent Tasks</h2>
          <div className="task-list">
            {tasks.items.map((task) => (
              <div key={task.id} className="list-row">
                <div className="list-row__primary">
                  <div className="list-row__title">{task.title}</div>
                  <div className="list-row__meta">
                    {task.status} · {task.assignedAgent?.name ?? "Unassigned"}
                  </div>
                </div>
                <span className="status-pill">
                  <span className="status-dot" />
                  {task.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="section-title">Needs Attention</h2>
        {attention.items.length > 0 ? (
          <div className="attention-list">
            {attention.items.map((item) => (
              <div key={`${item.type}-${item.id}`} className="attention-row">
                <div className="attention-row__badge">{item.type.replaceAll("_", " ")}</div>
                <div className="list-row__primary">
                  <div className="list-row__title">{item.title}</div>
                  <div className="list-row__meta">{item.reason}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            当前没有需要管理者立即介入的阻塞项，说明 Dashboard 这条主线已经进入比较健康的推进状态。
          </div>
        )}
      </section>
    </AppShell>
  );
}
