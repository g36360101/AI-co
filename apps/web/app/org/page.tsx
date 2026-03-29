import { AppShell } from "../../components/app-shell";
import { PageHeader } from "../../components/page-header";
import { getAgentsForRole, getCommunicationPolicies, getOrgOverview, getOrgRoles } from "../../lib/api";

export default async function OrgPage() {
  const [overview, roles, policies] = await Promise.all([
    getOrgOverview(),
    getOrgRoles(),
    getCommunicationPolicies(),
  ]);
  const roleAgents = await Promise.all(
    roles.items.map(async (role) => ({
      role,
      agents: (await getAgentsForRole(role.id)).items,
    })),
  );

  return (
    <AppShell activeHref="/org">
      <PageHeader
        title="Org"
        description="Org 不是静态组织图，而是组织结构、汇报链、协作边界和多 Agent 通信规则的统一管理页。"
        actions={(
          <>
            <button className="button">Add Role</button>
            <button className="button button--accent">Add Policy</button>
          </>
        )}
      />

      <section className="metrics-grid">
        <div className="card">
          <div className="metric-card__label">Roles</div>
          <div className="metric-card__value">{overview.stats.roleCount}</div>
          <div className="metric-card__hint">组织层级和汇报链路的基础节点。</div>
        </div>
        <div className="card">
          <div className="metric-card__label">Agents</div>
          <div className="metric-card__value">{overview.stats.agentCount}</div>
          <div className="metric-card__hint">当前实际运行中的 Agent 实例总数。</div>
        </div>
        <div className="card">
          <div className="metric-card__label">Policies</div>
          <div className="metric-card__value">{overview.stats.policyCount}</div>
          <div className="metric-card__hint">已经定义的单向/双向通信与汇报约束。</div>
        </div>
        <div className="card">
          <div className="metric-card__label">Mode</div>
          <div className="metric-card__value">Managed</div>
          <div className="metric-card__hint">当前强调被管理的多 Agent 协作，而不是自由自治。</div>
        </div>
      </section>

      <section className="two-column">
        <div className="card">
          <h2 className="section-title">Role Structure</h2>
          <div className="org-role-list">
            {roleAgents.map(({ role, agents }) => (
              <div key={role.id} className="org-role-card">
                <div className="list-row__primary">
                  <div className="list-row__title">{role.name}</div>
                  <div className="list-row__meta">
                    reportsTo: {role.reportsToRoleId ?? "none"} · agents: {role.agentCount}
                  </div>
                </div>

                <div className="org-role-agents">
                  {agents.length > 0 ? (
                    agents.map((agent) => (
                      <div key={agent.id} className="org-agent-chip">
                        <span>{agent.name}</span>
                        <span className="org-agent-chip__meta">{agent.status}</span>
                      </div>
                    ))
                  ) : (
                    <div className="list-row__meta">No agents assigned yet.</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Communication Policies</h2>
          <div className="rule-list">
            {policies.items.map((policy) => (
              <div key={policy.id} className="rule-row">
                <div className="list-row__title">{policy.sourceRole} → {policy.targetRole}</div>
                <div className="list-row__meta" style={{ marginTop: 8 }}>
                  {policy.direction} · {policy.interactionType} · room: {String(policy.requiresRoom)} · manager visible: {String(policy.requiresManagerVisibility)}
                </div>
                <div className="policy-tags">
                  <span className={`policy-tag ${policy.allowed ? "policy-tag--good" : "policy-tag--warn"}`}>
                    {policy.allowed ? "allowed" : "blocked"}
                  </span>
                  <span className="policy-tag">{policy.direction}</span>
                  <span className="policy-tag">{policy.interactionType}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
