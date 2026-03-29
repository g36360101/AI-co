import { getDbPool } from "./client.js";

export interface MeetingRoomListRow {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  requires_user_input: boolean;
  goal_id: string | null;
  goal_title: string | null;
  project_id: string | null;
  project_name: string | null;
  state_summary: string | null;
  last_event_at: string | null;
  participant_count: number;
}

export interface MeetingRoomDetailRow {
  id: string;
  title: string;
  description: string | null;
  status: string;
  goal_id: string | null;
  goal_title: string | null;
  project_id: string | null;
  project_name: string | null;
  state_summary: string | null;
  requires_user_input: boolean;
}

export interface RoomParticipantRow {
  participant_type: "user" | "agent" | "system";
  participant_id: string;
  participant_name: string;
  role_in_room: string;
  can_post: boolean;
  can_request_action: boolean;
}

export interface RoomTimelineRow {
  id: string;
  event_type: string;
  created_at: string;
  actor_type: "user" | "agent" | "system";
  actor_id: string | null;
  actor_name: string;
  summary_text: string | null;
  message_id: string | null;
  task_id: string | null;
  report_id: string | null;
}

export async function listMeetingRoomRows(companyId: string): Promise<MeetingRoomListRow[]> {
  const pool = getDbPool();

  const result = await pool.query<MeetingRoomListRow>(
    `
      select
        mr.id::text,
        mr.title,
        mr.description,
        mr.status,
        mr.priority,
        mr.requires_user_input,
        mr.goal_id::text,
        g.title as goal_title,
        mr.project_id::text,
        p.name as project_name,
        mr.state_summary,
        mr.last_event_at::text,
        (
          select count(*)
          from room_participants rp
          where rp.room_id = mr.id
            and rp.left_at is null
        )::int as participant_count
      from meeting_rooms mr
      left join goals g on g.id = mr.goal_id
      left join projects p on p.id = mr.project_id
      where mr.company_id = $1
      order by coalesce(mr.last_event_at, mr.updated_at) desc
    `,
    [companyId],
  );

  return result.rows;
}

export async function getMeetingRoomDetailRow(roomId: string): Promise<MeetingRoomDetailRow | null> {
  const pool = getDbPool();

  const result = await pool.query<MeetingRoomDetailRow>(
    `
      select
        mr.id::text,
        mr.title,
        mr.description,
        mr.status,
        mr.goal_id::text,
        g.title as goal_title,
        mr.project_id::text,
        p.name as project_name,
        mr.state_summary,
        mr.requires_user_input
      from meeting_rooms mr
      left join goals g on g.id = mr.goal_id
      left join projects p on p.id = mr.project_id
      where mr.id = $1
      limit 1
    `,
    [roomId],
  );

  return result.rows[0] ?? null;
}

export async function getMeetingRoomParticipantRows(roomId: string): Promise<RoomParticipantRow[]> {
  const pool = getDbPool();

  const result = await pool.query<RoomParticipantRow>(
    `
      select
        rp.participant_type,
        rp.participant_id::text,
        coalesce(a.name, rp.participant_type) as participant_name,
        rp.role_in_room,
        rp.can_post,
        rp.can_request_action
      from room_participants rp
      left join agents a
        on rp.participant_type = 'agent'
       and a.id = rp.participant_id
      where rp.room_id = $1
        and rp.left_at is null
      order by rp.joined_at asc
    `,
    [roomId],
  );

  return result.rows;
}

export async function getMeetingRoomTimelineRows(roomId: string, limit = 20): Promise<RoomTimelineRow[]> {
  const pool = getDbPool();

  const result = await pool.query<RoomTimelineRow>(
    `
      select
        re.id::text,
        re.event_type,
        re.created_at::text,
        re.actor_type,
        re.actor_id::text,
        coalesce(a.name, re.actor_type) as actor_name,
        re.summary_text,
        re.message_id::text,
        re.task_id::text,
        re.report_id::text
      from room_events re
      left join agents a
        on re.actor_type = 'agent'
       and a.id = re.actor_id
      where re.room_id = $1
      order by re.created_at desc
      limit $2
    `,
    [roomId, limit],
  );

  return result.rows;
}
