import Link from "next/link";
import { AppShell } from "../../components/app-shell";
import { PageHeader } from "../../components/page-header";
import {
  getAgents,
  getDashboardOverview,
  getGoals,
  getInbox,
  getMeetingRooms,
  getOrgOverview,
  getTasks,
} from "../../lib/api";

const moduleDefinitions = [
  {
    title: "Dashboard",
    href: "/",
    status: "live",
    summary: "Operations overview, attention queue and company metrics are visible.",
  },
  {
    title: "Meeting Rooms",
    href: "/meeting-rooms",
    status: "live",
    summary: "Room list, timeline, participants, linked tasks and latest run are connected.",
  },
  {
    title: "Tasks",
    href: "/tasks",
    status: "live",
    summary: "Task queue and task-level run history are available.",
  },
  {
    title: "Inbox",
    href: "/inbox",
    status: "live",
    summary: "Pending approvals, waiting input and review items route into a single queue.",
  },
  {
    title: "Goals",
    href: "/goals",
    status: "live",
    summary: "Goal list is connected to rooms and tasks.",
  },
  {
    title: "Agents / Org",
    href: "/org",
    status: "live",
    summary: "Agent roster, org structure and communication policies are visible.",
  },
  {
    title: "Database-backed reads",
    href: "/meeting-rooms",
    status: "partial",
    summary: "Dashboard, meeting room and org reads prefer the database but still keep fallbacks.",
  },
  {
    title: "Harness integration",
    href: "/tasks",
    status: "partial",
    summary: "Run, evaluation and artifact APIs are present, but rerun flows still use mock/demo behavior.",
  },
];

const operatingBoundaries = [
  "Control plane and execution plane are connected through HarnessRun APIs.",
  "Most web routes use real API shapes, but PostgreSQL remains optional because local database tooling is not present.",
  "Program / Runbook abstractions from autoresearch remain intentionally deferred until after MVP.",
  "Execution evaluation is in scope; lineage and self-improvement loops remain out of scope.",
];

export default async function CompanyPage() {
  const [dashboard, orgOverview, goals, tasks, agents, rooms, inbox] = await Promise.all([
    getDashboardOverview(),
    getOrgOverview(),
    getGoals(),
    getTasks(),
    getAgents(),
    getMeetingRooms(),
    getInbox(),
  ]);

  return (
    <AppShell activeHref="/org">
      <PageHeader
        title="Company Overview"
        description="Company Overview is the top-level operating snapshot for AI-co: current scope, active modules and the boundaries that still define this MVP."
      />

      <section className="stack">
        <div className="metrics-grid">
          <div className="card">
            <div className="metric-card__label">Company</div>
            <div className="metric-card__value company-overview__name">
              {dashboard.company.name}
            </div>
            <div className="metric-card__hint">
              Active org with {orgOverview.stats.roleCount} roles and {agents.items.length} agents.
            </div>
          </div>

          <div className="card">
            <div className="metric-card__label">Planning Scope</div>
            <div className="metric-card__value">{goals.items.length}</div>
            <div className="metric-card__hint">
              goals · {rooms.items.length} rooms · {tasks.items.length} tasks
            </div>
          </div>

          <div className="card">
            <div className="metric-card__label">Operator Queue</div>
            <div className="metric-card__value">{inbox.items.length}</div>
            <div className="metric-card__hint">
              items waiting in inbox and {dashboard.needsAttentionCount} highlighted on dashboard
            </div>
          </div>

          <div className="card">
            <div className="metric-card__label">Run Spend</div>
            <div className="metric-card__value">
              {dashboard.metrics.runSpend.currency} {dashboard.metrics.runSpend.amount}
            </div>
            <div className="metric-card__hint">
              period: {dashboard.metrics.runSpend.period}
            </div>
          </div>
        </div>

        <div className="two-column">
          <div className="card">
            <h2 className="section-title">Module Readiness</h2>
            <div className="company-module-list">
              {moduleDefinitions.map((moduleItem) => (
                <Link
                  key={moduleItem.title}
                  href={moduleItem.href}
                  className="company-module-row"
                >
                  <div className="company-module-row__primary">
                    <div className="task-list-page__title-row">
                      <div className="list-row__title">{moduleItem.title}</div>
                      <span className="status-pill">{moduleItem.status}</span>
                    </div>
                    <div className="list-row__meta">{moduleItem.summary}</div>
                  </div>
                  <span className="task-list-page__link">Open</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">Operating Boundaries</h2>
            <div className="company-boundary-list">
              {operatingBoundaries.map((boundary) => (
                <div key={boundary} className="company-boundary-row">
                  <div className="company-boundary-row__marker" />
                  <div className="list-row__meta">{boundary}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
