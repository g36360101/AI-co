import type {
  MeetingRoomDetail,
  MeetingRoomTimelineResponse,
  MeetingRoomsResponse,
  RecentTasksResponse,
  RoomParticipantsResponse,
} from "../../../../packages/shared-types/src/index.js";
import {
  getMeetingRoomDetailRow,
  getMeetingRoomParticipantRows,
  getMeetingRoomTimelineRows,
  isDatabaseConfigured,
  listMeetingRoomRows,
} from "../../../../packages/db/src/index.js";
import { demoData } from "../lib/demo-data.js";

const DEFAULT_COMPANY_ID = demoData.company.id;

export async function listMeetingRooms(): Promise<MeetingRoomsResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.meetingRooms,
    };
  }

  try {
    const rows = await listMeetingRoomRows(DEFAULT_COMPANY_ID);

    return {
      items: rows.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description ?? undefined,
        status: row.status,
        priority: row.priority,
        requiresUserInput: row.requires_user_input,
        goal: row.goal_id && row.goal_title ? {
          id: row.goal_id,
          title: row.goal_title,
        } : undefined,
        project: row.project_id && row.project_name ? {
          id: row.project_id,
          name: row.project_name,
        } : undefined,
        summary: {
          stateSummary: row.state_summary ?? "",
          requiresUserInput: row.requires_user_input,
        },
        lastEventAt: row.last_event_at ?? undefined,
        participantSummary: {
          count: row.participant_count,
        },
      })),
    };
  } catch {
    return {
      items: demoData.meetingRooms,
    };
  }
}

export async function getMeetingRoomDetail(roomId: string): Promise<MeetingRoomDetail | null> {
  if (!isDatabaseConfigured()) {
    const room = demoData.meetingRooms.find((item) => item.id === roomId);

    if (!room) {
      return null;
    }

    return {
      id: room.id,
      title: room.title,
      description: room.description,
      status: room.status,
      goal: room.goal,
      project: room.project,
      summary: room.summary,
    };
  }

  try {
    const row = await getMeetingRoomDetailRow(roomId);

    if (!row) {
      return null;
    }

    return {
      id: row.id,
      title: row.title,
      description: row.description ?? undefined,
      status: row.status,
      goal: row.goal_id && row.goal_title ? {
        id: row.goal_id,
        title: row.goal_title,
      } : undefined,
      project: row.project_id && row.project_name ? {
        id: row.project_id,
        name: row.project_name,
      } : undefined,
      summary: {
        stateSummary: row.state_summary ?? "",
        requiresUserInput: row.requires_user_input,
      },
    };
  } catch {
    const room = demoData.meetingRooms.find((item) => item.id === roomId);

    if (!room) {
      return null;
    }

    return {
      id: room.id,
      title: room.title,
      description: room.description,
      status: room.status,
      goal: room.goal,
      project: room.project,
      summary: room.summary,
    };
  }
}

export async function getMeetingRoomParticipants(roomId: string): Promise<RoomParticipantsResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.participants,
    };
  }

  try {
    const rows = await getMeetingRoomParticipantRows(roomId);

    return {
      items: rows.map((row) => ({
        participantType: row.participant_type,
        participantId: row.participant_id,
        name: row.participant_name,
        roleInRoom: row.role_in_room,
        canPost: row.can_post,
        canRequestAction: row.can_request_action,
      })),
    };
  } catch {
    return {
      items: demoData.participants,
    };
  }
}

export async function getMeetingRoomTimeline(roomId: string): Promise<MeetingRoomTimelineResponse> {
  if (!isDatabaseConfigured()) {
    return {
      items: demoData.timeline,
      nextCursor: null,
    };
  }

  try {
    const rows = await getMeetingRoomTimelineRows(roomId);

    return {
      items: rows.map((row) => ({
        id: row.id,
        eventType: row.event_type,
        createdAt: row.created_at,
        actor: {
          type: row.actor_type,
          id: row.actor_id ?? "unknown",
          name: row.actor_name,
        },
        summaryText: row.summary_text ?? "",
        linkedObjects: {
          messageId: row.message_id,
          taskId: row.task_id,
          reportId: row.report_id,
        },
      })),
      nextCursor: null,
    };
  } catch {
    return {
      items: demoData.timeline,
      nextCursor: null,
    };
  }
}

export async function getMeetingRoomTasks(): Promise<RecentTasksResponse> {
  return {
    items: demoData.tasks,
  };
}
