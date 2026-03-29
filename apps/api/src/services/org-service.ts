import type {
  AgentListResponse,
  CommunicationPoliciesResponse,
  OrgOverviewResponse,
  OrgRolesResponse,
} from "../../../../packages/shared-types/src/index.js";
import {
  getCommunicationPolicyRows,
  getOrgAgentRows,
  getOrgOverviewRow,
  getOrgRoleRows,
  isDatabaseConfigured,
} from "../../../../packages/db/src/index.js";
import { demoData } from "../lib/demo-data.js";

const DEFAULT_COMPANY_ID = demoData.company.id;

export async function getOrgOverview(): Promise<OrgOverviewResponse> {
  if (!isDatabaseConfigured()) {
    return {
      company: demoData.company,
      stats: {
        roleCount: demoData.org.roles.length,
        agentCount: demoData.agents.length,
        policyCount: demoData.org.policies.length,
      },
    };
  }

  try {
    const row = await getOrgOverviewRow(DEFAULT_COMPANY_ID);

    if (!row) {
      return {
        company: demoData.company,
        stats: {
          roleCount: demoData.org.roles.length,
          agentCount: demoData.agents.length,
          policyCount: demoData.org.policies.length,
        },
      };
    }

    return {
      company: {
        id: row.company_id,
        name: row.company_name,
      },
      stats: {
        roleCount: row.role_count,
        agentCount: row.agent_count,
        policyCount: row.policy_count,
      },
    };
  } catch {
    return {
      company: demoData.company,
      stats: {
        roleCount: demoData.org.roles.length,
        agentCount: demoData.agents.length,
        policyCount: demoData.org.policies.length,
      },
    };
  }
}

export async function getOrgRoles(): Promise<OrgRolesResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.org.roles,
    };
  }

  try {
    const rows = await getOrgRoleRows(DEFAULT_COMPANY_ID);

    return {
      items: rows.map((row) => ({
        id: row.id,
        name: row.name,
        reportsToRoleId: row.reports_to_role_id,
        agentCount: row.agent_count,
      })),
    };
  } catch {
    return {
      items: demoData.org.roles,
    };
  }
}

export async function getAgentsForRole(roleId: string): Promise<AgentListResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.agents.filter((agent) => agent.roleId === roleId),
    };
  }

  try {
    const rows = await getOrgAgentRows(DEFAULT_COMPANY_ID, roleId);

    return {
      items: rows.map((row) => ({
        id: row.id,
        name: row.name,
        roleId: row.role_id,
        status: row.status,
        managerAgentId: row.manager_agent_id ?? undefined,
      })),
    };
  } catch {
    return {
      items: demoData.agents.filter((agent) => agent.roleId === roleId),
    };
  }
}

export async function getCommunicationPolicies(): Promise<CommunicationPoliciesResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.org.policies,
    };
  }

  try {
    const rows = await getCommunicationPolicyRows(DEFAULT_COMPANY_ID);

    return {
      items: rows.map((row) => ({
        id: row.id,
        sourceRole: row.source_role,
        targetRole: row.target_role,
        direction: row.direction,
        interactionType: row.interaction_type,
        allowed: row.allowed,
        requiresRoom: row.requires_room,
        requiresManagerVisibility: row.requires_manager_visibility,
      })),
    };
  } catch {
    return {
      items: demoData.org.policies,
    };
  }
}
