import { getDbPool } from "./client.js";

export interface OrgOverviewRow {
  company_id: string;
  company_name: string;
  role_count: number;
  agent_count: number;
  policy_count: number;
}

export interface OrgRoleRow {
  id: string;
  name: string;
  reports_to_role_id: string | null;
  agent_count: number;
}

export interface OrgAgentRow {
  id: string;
  name: string;
  role_id: string;
  status: string;
  manager_agent_id: string | null;
}

export interface CommunicationPolicyRow {
  id: string;
  source_role: string;
  target_role: string;
  direction: string;
  interaction_type: string;
  allowed: boolean;
  requires_room: boolean;
  requires_manager_visibility: boolean;
}

export async function getOrgOverviewRow(companyId: string): Promise<OrgOverviewRow | null> {
  const pool = getDbPool();

  const result = await pool.query<OrgOverviewRow>(
    `
      select
        c.id::text as company_id,
        c.name as company_name,
        (
          select count(*)
          from roles r
          where r.company_id = c.id
        )::int as role_count,
        (
          select count(*)
          from agents a
          where a.company_id = c.id
        )::int as agent_count,
        (
          select count(*)
          from communication_policies cp
          where cp.company_id = c.id
        )::int as policy_count
      from companies c
      where c.id = $1
      limit 1
    `,
    [companyId],
  );

  return result.rows[0] ?? null;
}

export async function getOrgRoleRows(companyId: string): Promise<OrgRoleRow[]> {
  const pool = getDbPool();

  const result = await pool.query<OrgRoleRow>(
    `
      select
        r.id::text,
        r.name,
        r.reports_to_role_id::text,
        (
          select count(*)
          from agents a
          where a.role_id = r.id
        )::int as agent_count
      from roles r
      where r.company_id = $1
      order by r.sort_order asc, r.created_at asc
    `,
    [companyId],
  );

  return result.rows;
}

export async function getOrgAgentRows(companyId: string, roleId: string): Promise<OrgAgentRow[]> {
  const pool = getDbPool();

  const result = await pool.query<OrgAgentRow>(
    `
      select
        a.id::text,
        a.name,
        a.role_id::text,
        a.status,
        a.manager_agent_id::text
      from agents a
      where a.company_id = $1
        and a.role_id = $2
      order by a.created_at asc
    `,
    [companyId, roleId],
  );

  return result.rows;
}

export async function getCommunicationPolicyRows(companyId: string): Promise<CommunicationPolicyRow[]> {
  const pool = getDbPool();

  const result = await pool.query<CommunicationPolicyRow>(
    `
      select
        cp.id::text,
        coalesce(sr.name, 'Unknown') as source_role,
        coalesce(tr.name, 'Unknown') as target_role,
        cp.direction,
        cp.interaction_type,
        cp.allowed,
        cp.requires_room,
        cp.requires_manager_visibility
      from communication_policies cp
      left join roles sr on sr.id = cp.source_role_id
      left join roles tr on tr.id = cp.target_role_id
      where cp.company_id = $1
      order by cp.created_at asc
    `,
    [companyId],
  );

  return result.rows;
}
