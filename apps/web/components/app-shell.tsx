import Link from "next/link";
import type { ReactNode } from "react";

const mainNav = [
  { href: "/", label: "Dashboard", meta: "1 live" },
  { href: "/meeting-rooms", label: "会议室" },
  { href: "/inbox", label: "Inbox" },
  { href: "/goals", label: "Goals" },
  { href: "/tasks", label: "Tasks" },
  { href: "/agents", label: "Agents" },
  { href: "/org", label: "Org" },
];

const projects = [
  { label: "V1 Planning", color: "#f4a33b" },
  { label: "Control Plane", color: "#70a0ff" },
  { label: "Meeting Room", color: "#89d27e" },
];

const agents = [
  { label: "Manager Agent", meta: "busy" },
  { label: "Builder Agent", meta: "1 live" },
  { label: "Reviewer Agent" },
];

export function AppShell({
  children,
  activeHref,
}: {
  children: ReactNode;
  activeHref: string;
}) {
  return (
    <div className="app-shell">
      <aside className="company-rail">
        <div className="company-rail__logo">AI</div>
        <div className="company-rail__company">A</div>
        <div className="company-rail__footer">+</div>
      </aside>

      <aside className="workspace-nav">
        <div className="workspace-nav__top">
          <div className="workspace-nav__title">AI-co</div>
          <div style={{ color: "var(--muted)" }}>⌕</div>
        </div>

        <nav className="stack">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${activeHref === item.href ? "nav-link--active" : ""}`}
            >
              <span>{item.label}</span>
              {item.meta ? <span className="nav-link__meta">{item.meta}</span> : null}
            </Link>
          ))}
        </nav>

        <section className="workspace-nav__section">
          <p className="workspace-nav__section-label">Projects</p>
          {projects.map((project) => (
            <div key={project.label} className="nav-project">
              <span className="nav-project__dot" style={{ background: project.color }} />
              <span>{project.label}</span>
            </div>
          ))}
        </section>

        <section className="workspace-nav__section">
          <p className="workspace-nav__section-label">Agents</p>
          {agents.map((agent) => (
            <div key={agent.label} className="nav-link">
              <span>{agent.label}</span>
              {agent.meta ? <span className="nav-link__meta">{agent.meta}</span> : null}
            </div>
          ))}
        </section>
      </aside>

      <main className="content-shell">{children}</main>
    </div>
  );
}
