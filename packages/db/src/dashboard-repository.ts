import { getDbPool } from "./client.js";

export interface DashboardOverviewRow {
  company_id: string;
  company_name: string;
  active_agents: number;
  open_tasks: number;
  pending_reviews: number;
  needs_attention_count: number;
}

export interface RecentActivityRow {
  id: string;
  action: string;
  actor_type: string;
  actor_id: string | null;
  target_type: string;
  target_id: string | null;
  created_at: string;
}

export interface RecentTaskRow {
  id: string;
  title: string;
  status: string;
  priority: string;
  assigned_agent_id: string | null;
  assigned_agent_name: string | null;
  updated_at: string;
}

export interface NeedsAttentionRow {
  type: string;
  id: string;
  title: string;
  reason: string;
}

export async function getDashboardOverviewRow(companyId: string): Promise<DashboardOverviewRow | null> {
  const pool = getDbPool();

  const result = await pool.query<DashboardOverviewRow>(
    `
      select
        c.id as company_id,
        c.name as company_name,
        (
          select count(*)
          from agents a
          where a.company_id = c.id
            and a.status in ('busy', 'idle')
        )::int as active_agents,
        (
          select count(*)
          from tasks t
          where t.company_id = c.id
            and t.status in ('queued', 'in_progress', 'submitted', 'blocked')
        )::int as open_tasks,
        (
          select count(*)
          from reviews r
          where r.company_id = c.id
            and r.status = 'pending'
        )::int as pending_reviews,
        (
          (
            select count(*)
            from meeting_rooms mr
            where mr.company_id = c.id
              and mr.requires_user_input = true
          ) +
          (
            select count(*)
            from approvals ap
            where ap.company_id = c.id
              and ap.status = 'pending'
          ) +
          (
            select count(*)
            from tasks t2
            where t2.company_id = c.id
              and t2.status = 'blocked'
          )
        )::int as needs_attention_count
      from companies c
      where c.id = $1
      limit 1
    `,
    [companyId],
  );

  return result.rows[0] ?? null;
}

export async function getRecentActivityRows(companyId: string, limit = 10): Promise<RecentActivityRow[]> {
  const pool = getDbPool();

  const result = await pool.query<RecentActivityRow>(
    `
      select
        ae.id,
        ae.action,
        ae.actor_type,
        ae.actor_id::text,
        ae.target_type,
        ae.target_id::text,
        ae.created_at::text
      from audit_events ae
      where ae.company_id = $1
      order by ae.created_at desc
      limit $2
    `,
    [companyId, limit],
  );

  return result.rows;
}

export async function getRecentTaskRows(companyId: string, limit = 10): Promise<RecentTaskRow[]> {
  const pool = getDbPool();

  const result = await pool.query<RecentTaskRow>(
    `
      select
        t.id,
        t.title,
        t.status,
        t.priority,
        t.assigned_agent_id::text,
        a.name as assigned_agent_name,
        t.updated_at::text
      from tasks t
      left join agents a on a.id = t.assigned_agent_id
      where t.company_id = $1
      order by t.updated_at desc
      limit $2
    `,
    [companyId, limit],
  );

  return result.rows;
}

export async function getNeedsAttentionRows(companyId: string, limit = 10): Promise<NeedsAttentionRow[]> {
  const pool = getDbPool();

  const result = await pool.query<NeedsAttentionRow>(
    `
      select *
      from (
        select
          'blocked_task'::text as type,
          t.id::text as id,
          t.title,
          coalesce(t.blocked_reason, 'Task is blocked') as reason,
          t.updated_at
        from tasks t
        where t.company_id = $1
          and t.status = 'blocked'

        union all

        select
          'waiting_room'::text as type,
          mr.id::text as id,
          mr.title,
          coalesce(mr.state_summary, 'Waiting for input') as reason,
          mr.updated_at
        from meeting_rooms mr
        where mr.company_id = $1
          and mr.requires_user_input = true

        union all

        select
          'pending_approval'::text as type,
          ap.id::text as id,
          ap.approval_type as title,
          coalesce(ap.decision_note, 'Approval is pending') as reason,
          ap.created_at as updated_at
        from approvals ap
        where ap.company_id = $1
          and ap.status = 'pending'
      ) items
      order by updated_at desc
      limit $2
    `,
    [companyId, limit],
  );

  return result.rows;
}
