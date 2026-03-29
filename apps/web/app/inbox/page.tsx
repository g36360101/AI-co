import Link from "next/link";
import type { InboxItem } from "@ai-co/shared-types";
import { AppShell } from "../../components/app-shell";
import { PageHeader } from "../../components/page-header";
import { getInbox } from "../../lib/api";

function getInboxHref(item: InboxItem) {
  if (item.target.type === "task" || item.target.type === "review") {
    return `/tasks/${item.target.id}`;
  }

  if (item.target.type === "room") {
    return "/meeting-rooms";
  }

  return "/inbox";
}

function formatInboxTarget(type: string) {
  return type.replaceAll("_", " ");
}

export default async function InboxPage() {
  const inbox = await getInbox();
  const pendingCount = inbox.items.filter((item) => item.status === "pending").length;

  return (
    <AppShell activeHref="/inbox">
      <PageHeader
        title="Inbox"
        description="Inbox is the operator queue for pending approvals, waiting input, reviews and other items that need an explicit decision."
      />

      <section className="stack">
        <div className="two-column">
          <div className="card">
            <div className="metric-card__label">Pending Items</div>
            <div className="metric-card__value">{pendingCount}</div>
            <div className="metric-card__hint">
              Items still waiting for an operator decision or follow-up.
            </div>
          </div>

          <div className="card">
            <div className="metric-card__label">Open Queue</div>
            <div className="metric-card__value">{inbox.items.length}</div>
            <div className="metric-card__hint">
              Current task, room and review items routed into the control plane.
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Queue</h2>
          {inbox.items.length > 0 ? (
            <div className="inbox-list">
              {inbox.items.map((item) => (
                <Link key={item.id} href={getInboxHref(item)} className="inbox-row">
                  <div className="inbox-row__primary">
                    <div className="task-list-page__title-row">
                      <div className="list-row__title">{item.title}</div>
                      <span className="status-pill">{item.status}</span>
                    </div>
                    <div className="list-row__meta">
                      item type: {formatInboxTarget(item.type)}
                    </div>
                    <div className="list-row__meta">
                      target: {formatInboxTarget(item.target.type)}
                    </div>
                    <div className="run-path">{item.target.id}</div>
                  </div>
                  <div className="inbox-row__side">
                    <span className="status-pill">{formatInboxTarget(item.target.type)}</span>
                    <span className="task-list-page__link">Open</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty-state">Inbox is empty.</div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
