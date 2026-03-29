import type {
  AgentListResponse,
  CommunicationPoliciesResponse,
  DashboardOverviewResponse,
  GoalsResponse,
  HarnessRunsResponse,
  InboxResponse,
  MeetingRoomDetail,
  MeetingRoomListItem,
  MeetingRoomTimelineResponse,
  MeetingRoomsResponse,
  NeedsAttentionResponse,
  OrgOverviewResponse,
  OrgRolesResponse,
  RecentActivityResponse,
  RecentTasksResponse,
  RunArtifactsResponse,
  RunEvaluationsResponse,
  RoomParticipantsResponse,
  TaskCardSummary,
} from "@ai-co/shared-types";
import {
  communicationPolicies,
  dashboardOverview,
  goals,
  harnessRuns,
  inboxItems,
  meetingRoomDetail,
  meetingRoomParticipants,
  meetingRoomTasks,
  meetingRooms,
  needsAttention,
  orgOverview,
  orgAgents,
  orgRoles,
  recentActivity,
  recentTasks,
  runArtifacts,
  runEvaluations,
  timeline,
} from "./mock-data";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3001";
const DEFAULT_ROOM_ID = "66666666-6666-6666-6666-666666666661";

async function fetchJson<T>(path: string, fallback: T): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return fallback;
    }

    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export async function getDashboardOverview(): Promise<DashboardOverviewResponse> {
  return fetchJson("/api/dashboard/overview", dashboardOverview);
}

export async function getRecentActivity(): Promise<RecentActivityResponse> {
  return fetchJson("/api/dashboard/recent-activity", { items: recentActivity });
}

export async function getRecentTasks(): Promise<RecentTasksResponse> {
  return fetchJson("/api/dashboard/recent-tasks", { items: recentTasks });
}

export async function getTaskDetail(taskId: string): Promise<TaskCardSummary> {
  const fallback = meetingRoomTasks.find((task) => task.id === taskId)
    ?? recentTasks.find((task) => task.id === taskId)
    ?? meetingRoomTasks[0];

  return fetchJson(`/api/tasks/${taskId}`, fallback);
}

export async function getTasks(): Promise<RecentTasksResponse> {
  return fetchJson("/api/tasks", {
    items: meetingRoomTasks,
  });
}

export async function getInbox(): Promise<InboxResponse> {
  return fetchJson("/api/inbox", {
    items: inboxItems,
  });
}

export async function getGoals(): Promise<GoalsResponse> {
  return fetchJson("/api/goals", {
    items: goals,
  });
}

export async function getAgents(): Promise<AgentListResponse> {
  return fetchJson("/api/agents", {
    items: orgAgents,
  });
}

export async function getNeedsAttention(): Promise<NeedsAttentionResponse> {
  return fetchJson("/api/dashboard/needs-attention", { items: needsAttention });
}

export async function getMeetingRooms(): Promise<MeetingRoomsResponse> {
  return fetchJson("/api/meeting-rooms", { items: meetingRooms });
}

export async function getMeetingRoomDetail(roomId = DEFAULT_ROOM_ID): Promise<MeetingRoomDetail> {
  return fetchJson(`/api/meeting-rooms/${roomId}`, meetingRoomDetail);
}

export async function getMeetingRoomTimeline(roomId = DEFAULT_ROOM_ID): Promise<MeetingRoomTimelineResponse> {
  return fetchJson(`/api/meeting-rooms/${roomId}/timeline`, {
    items: timeline,
    nextCursor: null,
  });
}

export async function getMeetingRoomParticipants(roomId = DEFAULT_ROOM_ID): Promise<RoomParticipantsResponse> {
  return fetchJson(`/api/meeting-rooms/${roomId}/participants`, {
    items: meetingRoomParticipants,
  });
}

export async function getMeetingRoomTasks(roomId = DEFAULT_ROOM_ID): Promise<RecentTasksResponse> {
  return fetchJson(`/api/meeting-rooms/${roomId}/tasks`, {
    items: meetingRoomTasks,
  });
}

export async function getHarnessRuns(): Promise<HarnessRunsResponse> {
  return fetchJson("/api/internal/harness-runs", {
    items: harnessRuns,
  });
}

export async function getHarnessRunEvaluations(runId: string): Promise<RunEvaluationsResponse> {
  return fetchJson(`/api/internal/harness-runs/${runId}/evaluations`, {
    items: runEvaluations.filter((evaluation) => evaluation.runId === runId),
  });
}

export async function getHarnessRunArtifacts(runId: string): Promise<RunArtifactsResponse> {
  return fetchJson(`/api/internal/harness-runs/${runId}/artifacts`, {
    items: runArtifacts.filter((artifact) => artifact.runId === runId),
  });
}

export function getPrimaryMeetingRoom(rooms: MeetingRoomListItem[]): MeetingRoomListItem {
  return rooms[0] ?? meetingRooms[0];
}

export async function getOrgOverview(): Promise<OrgOverviewResponse> {
  return fetchJson("/api/org/overview", orgOverview);
}

export async function getOrgRoles(): Promise<OrgRolesResponse> {
  return fetchJson("/api/org/roles", { items: orgRoles });
}

export async function getAgentsForRole(roleId: string): Promise<AgentListResponse> {
  return fetchJson(`/api/org/roles/${roleId}/agents`, {
    items: orgAgents.filter((agent) => agent.roleId === roleId),
  });
}

export async function getCommunicationPolicies(): Promise<CommunicationPoliciesResponse> {
  return fetchJson("/api/org/policies", { items: communicationPolicies });
}
