import { AppShell } from "./app-shell";
import { PageHeader } from "./page-header";

export function PlaceholderPage({
  activeHref,
  title,
  description,
}: {
  activeHref: string;
  title: string;
  description: string;
}) {
  return (
    <AppShell activeHref={activeHref}>
      <PageHeader title={title} description={description} />
      <div className="card empty-state">
        This page is intentionally thin for now. The information architecture is frozen, and the next pass can
        connect it to the API once the main Dashboard, 会议室 and Org flows are stable.
      </div>
    </AppShell>
  );
}
