export type ActorType = "user" | "agent" | "system";

export interface CompanySummary {
  id: string;
  name: string;
}

export interface ActorSummary {
  type: ActorType;
  id: string;
  name: string;
}

export interface LinkedTarget {
  type: string;
  id: string;
  title?: string;
}

export interface RunSpendSummary {
  amount: number;
  currency: string;
  period: string;
}

export interface DashboardMetrics {
  activeAgents: number;
  openTasks: number;
  pendingReviews: number;
  runSpend: RunSpendSummary;
}

export interface DashboardOverviewResponse {
  company: CompanySummary;
  metrics: DashboardMetrics;
  needsAttentionCount: number;
}

export interface RecentActivityItem {
  id: string;
  action: string;
  actor: ActorSummary;
  target: LinkedTarget;
  createdAt: string;
}

export interface RecentActivityResponse {
  items: RecentActivityItem[];
}

export interface TaskCardSummary {
  id: string;
  title: string;
  status: string;
  priority: string;
  assignedAgent?: {
    id: string;
    name: string;
  };
  updatedAt?: string;
  roomId?: string;
}

export interface RecentTasksResponse {
  items: TaskCardSummary[];
}

export interface NeedsAttentionItem {
  type: string;
  id: string;
  title: string;
  reason: string;
}

export interface NeedsAttentionResponse {
  items: NeedsAttentionItem[];
}

export interface GoalSummary {
  id: string;
  title: string;
}

export interface ProjectSummary {
  id: string;
  name: string;
}

export interface MeetingRoomListItem {
  id: string;
  title: string;
  description?: string;
  status: string;
  priority: string;
  requiresUserInput: boolean;
  goal?: GoalSummary;
  project?: ProjectSummary;
  summary?: MeetingRoomSummary;
  lastEventAt?: string;
  participantSummary: {
    count: number;
  };
}

export interface MeetingRoomsResponse {
  items: MeetingRoomListItem[];
}

export interface MeetingRoomSummary {
  stateSummary: string;
  requiresUserInput: boolean;
}

export interface MeetingRoomDetail {
  id: string;
  title: string;
  description?: string;
  status: string;
  goal?: GoalSummary;
  project?: ProjectSummary;
  summary: MeetingRoomSummary;
}

export interface RoomParticipant {
  participantType: ActorType;
  participantId: string;
  name: string;
  roleInRoom: string;
  canPost: boolean;
  canRequestAction: boolean;
}

export interface RoomParticipantsResponse {
  items: RoomParticipant[];
}

export interface TimelineLinkedObjects {
  messageId: string | null;
  taskId: string | null;
  reportId: string | null;
}

export interface TimelineEvent {
  id: string;
  eventType: string;
  createdAt: string;
  actor: ActorSummary;
  summaryText: string;
  linkedObjects: TimelineLinkedObjects;
}

export interface MeetingRoomTimelineResponse {
  items: TimelineEvent[];
  nextCursor: string | null;
}

export interface RoomMessageInput {
  senderType: ActorType;
  senderId: string;
  messageType: string;
  content: string;
  structuredPayload?: Record<string, unknown>;
}

export interface RoomActionInput {
  actorType: ActorType;
  actorId: string;
  actionType: string;
  payload: Record<string, unknown>;
}

export interface OrgOverviewResponse {
  company: CompanySummary;
  stats: {
    roleCount: number;
    agentCount: number;
    policyCount: number;
  };
}

export interface OrgRoleSummary {
  id: string;
  name: string;
  reportsToRoleId: string | null;
  agentCount: number;
}

export interface OrgRolesResponse {
  items: OrgRoleSummary[];
}

export interface AgentSummary {
  id: string;
  name: string;
  roleId: string;
  status: string;
  managerAgentId?: string;
}

export interface AgentListResponse {
  items: AgentSummary[];
}

export interface CommunicationPolicySummary {
  id: string;
  sourceRole: string;
  targetRole: string;
  direction: string;
  interactionType: string;
  allowed: boolean;
  requiresRoom: boolean;
  requiresManagerVisibility: boolean;
}

export interface CommunicationPoliciesResponse {
  items: CommunicationPolicySummary[];
}

export interface GoalListItem {
  id: string;
  title: string;
  status: string;
  priority: string;
}

export interface GoalsResponse {
  items: GoalListItem[];
}

export interface InboxItem {
  id: string;
  type: string;
  title: string;
  status: string;
  target: {
    type: string;
    id: string;
  };
}

export interface InboxResponse {
  items: InboxItem[];
}

export interface HarnessRunSummary {
  id: string;
  taskId: string;
  roomId: string;
  agentId: string;
  status: string;
  triggerType: string;
  workspaceRef?: string;
  startedAt?: string | null;
  finishedAt?: string | null;
  resultSummary?: string | null;
}

export interface HarnessRunsResponse {
  items: HarnessRunSummary[];
}

export interface RunEvaluationSummary {
  id: string;
  runId: string;
  evaluationType: string;
  status: string;
  score?: number | null;
  summary: string;
  evaluatorType: ActorType;
  evaluatorId?: string | null;
  createdAt: string;
}

export interface RunEvaluationsResponse {
  items: RunEvaluationSummary[];
}

export interface RunArtifactSummary {
  id: string;
  runId: string;
  taskId?: string | null;
  artifactType: string;
  path: string;
  title: string;
  createdByAgentId?: string | null;
  createdAt: string;
}

export interface RunArtifactsResponse {
  items: RunArtifactSummary[];
}

export interface HarnessRunCreateResponse {
  accepted: boolean;
  run: HarnessRunSummary;
  payload: unknown;
}

export interface HarnessRunMutationResponse {
  accepted: boolean;
  runId: string;
  payload: unknown;
}

export interface RunEvaluationCreateResponse {
  accepted: boolean;
  evaluation: RunEvaluationSummary;
  payload: unknown;
}

export interface RunArtifactCreateResponse {
  accepted: boolean;
  artifact: RunArtifactSummary;
  payload: unknown;
}
