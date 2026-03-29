import type {
  DashboardOverviewResponse,
  NeedsAttentionResponse,
  RecentActivityResponse,
  RecentTasksResponse,
} from "../../../../packages/shared-types/src/index.js";
import {
  getDashboardOverviewRow,
  getNeedsAttentionRows,
  getRecentActivityRows,
  getRecentTaskRows,
  isDatabaseConfigured,
} from "../../../../packages/db/src/index.js";
import { demoData } from "../lib/demo-data.js";

const DEFAULT_COMPANY_ID = demoData.company.id;

export async function getDashboardOverview(): Promise<DashboardOverviewResponse> {
  if (!isDatabaseConfigured()) {
    return {
      company: demoData.company,
      metrics: demoData.dashboard.metrics,
      needsAttentionCount: demoData.dashboard.needsAttention.length,
    };
  }

  try {
    const row = await getDashboardOverviewRow(DEFAULT_COMPANY_ID);

    if (!row) {
      return {
        company: demoData.company,
        metrics: demoData.dashboard.metrics,
        needsAttentionCount: demoData.dashboard.needsAttention.length,
      };
    }

    return {
      company: {
        id: row.company_id,
        name: row.company_name,
      },
      metrics: {
        activeAgents: row.active_agents,
        openTasks: row.open_tasks,
        pendingReviews: row.pending_reviews,
        runSpend: {
          amount: 0,
          currency: "USD",
          period: "month",
        },
      },
      needsAttentionCount: row.needs_attention_count,
    };
  } catch {
    return {
      company: demoData.company,
      metrics: demoData.dashboard.metrics,
      needsAttentionCount: demoData.dashboard.needsAttention.length,
    };
  }
}

export async function getRecentActivity(): Promise<RecentActivityResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.dashboard.recentActivity,
    };
  }

  try {
    const rows = await getRecentActivityRows(DEFAULT_COMPANY_ID);

    return {
      items: rows.map((row) => ({
        id: row.id,
        action: row.action,
        actor: {
          type: row.actor_type as "agent" | "user" | "system",
          id: row.actor_id ?? "unknown",
          name: row.actor_type,
        },
        target: {
          type: row.target_type,
          id: row.target_id ?? "unknown",
        },
        createdAt: row.created_at,
      })),
    };
  } catch {
    return {
      items: demoData.dashboard.recentActivity,
    };
  }
}

export async function getRecentTasks(): Promise<RecentTasksResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.dashboard.recentTasks,
    };
  }

  try {
    const rows = await getRecentTaskRows(DEFAULT_COMPANY_ID);

    return {
      items: rows.map((row) => ({
        id: row.id,
        title: row.title,
        status: row.status,
        priority: row.priority,
        assignedAgent: row.assigned_agent_id && row.assigned_agent_name
          ? {
              id: row.assigned_agent_id,
              name: row.assigned_agent_name,
            }
          : undefined,
        updatedAt: row.updated_at,
      })),
    };
  } catch {
    return {
      items: demoData.dashboard.recentTasks,
    };
  }
}

export async function getNeedsAttention(): Promise<NeedsAttentionResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.dashboard.needsAttention,
    };
  }

  try {
    const rows = await getNeedsAttentionRows(DEFAULT_COMPANY_ID);

    return {
      items: rows.map((row) => ({
        type: row.type,
        id: row.id,
        title: row.title,
        reason: row.reason,
      })),
    };
  } catch {
    return {
      items: demoData.dashboard.needsAttention,
    };
  }
}
