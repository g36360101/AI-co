import type {
  AgentSummary,
  CommunicationPolicySummary,
  DashboardOverviewResponse,
  GoalListItem,
  HarnessRunSummary,
  InboxItem,
  MeetingRoomDetail,
  MeetingRoomListItem,
  NeedsAttentionItem,
  OrgOverviewResponse,
  OrgRoleSummary,
  RecentActivityItem,
  RunArtifactSummary,
  RunEvaluationSummary,
  RoomParticipant,
  TaskCardSummary,
  TimelineEvent,
} from "@ai-co/shared-types";

export const dashboardOverview: DashboardOverviewResponse = {
  company: {
    id: "11111111-1111-1111-1111-111111111111",
    name: "AI-co",
  },
  metrics: {
    activeAgents: 4,
    openTasks: 1,
    pendingReviews: 0,
    runSpend: {
      amount: 0,
      currency: "USD",
      period: "month",
    },
  },
  needsAttentionCount: 1,
};

export const recentActivity: RecentActivityItem[] = [
  {
    id: "evt_1",
    action: "task_created",
    actor: {
      type: "agent",
      id: "33333333-3333-3333-3333-333333333331",
      name: "Manager Agent",
    },
    target: {
      type: "task",
      id: "77777777-7777-7777-7777-777777777771",
      title: "Draft Dashboard UI constraints",
    },
    createdAt: "2026-03-29T08:00:00Z",
  },
];

export const recentTasks: TaskCardSummary[] = [
  {
    id: "77777777-7777-7777-7777-777777777771",
    title: "Draft Dashboard UI constraints",
    status: "in_progress",
    priority: "high",
    assignedAgent: {
      id: "33333333-3333-3333-3333-333333333333",
      name: "Builder Agent",
    },
    updatedAt: "2026-03-29T08:10:00Z",
  },
];

export const needsAttention: NeedsAttentionItem[] = [
  {
    type: "waiting_room",
    id: "66666666-6666-6666-6666-666666666661",
    title: "V1 Planning Room",
    reason: "会议室结构已经成形，但结构化输入和真实任务协作链路还需要继续接入。",
  },
];

export const meetingRooms: MeetingRoomListItem[] = [
  {
    id: "66666666-6666-6666-6666-666666666661",
    title: "V1 Planning Room",
    description: "Main room for aligning product scope and implementation readiness.",
    status: "in_progress",
    priority: "high",
    requiresUserInput: false,
    goal: {
      id: "44444444-4444-4444-4444-444444444441",
      title: "Define AI-co MVP",
    },
    project: {
      id: "55555555-5555-5555-5555-555555555551",
      name: "V1 Planning",
    },
    summary: {
      stateSummary: "Planning is active and the first implementation scope is frozen.",
      requiresUserInput: false,
    },
    lastEventAt: "2026-03-29T08:20:00Z",
    participantSummary: {
      count: 4,
    },
  },
];

export const meetingRoomDetail: MeetingRoomDetail = {
  id: "66666666-6666-6666-6666-666666666661",
  title: "V1 Planning Room",
  description: "Main room for aligning product scope and implementation readiness.",
  status: "in_progress",
  goal: {
    id: "44444444-4444-4444-4444-444444444441",
    title: "Define AI-co MVP",
  },
  project: {
    id: "55555555-5555-5555-5555-555555555551",
    name: "V1 Planning",
  },
  summary: {
    stateSummary: "Planning is active and the first implementation scope is frozen.",
    requiresUserInput: false,
  },
};

export const timeline: TimelineEvent[] = [
  {
    id: "revt_1",
    eventType: "manager_summary",
    createdAt: "2026-03-29T08:30:00Z",
    actor: {
      type: "agent",
      id: "33333333-3333-3333-3333-333333333331",
      name: "Manager Agent",
    },
    summaryText: "The first implementation scope is now centered on Dashboard, Meeting Room and Org.",
    linkedObjects: {
      messageId: "88888888-8888-8888-8888-888888888881",
      taskId: "77777777-7777-7777-7777-777777777771",
      reportId: null,
    },
  },
];

export const meetingRoomParticipants: RoomParticipant[] = [
  {
    participantType: "agent",
    participantId: "33333333-3333-3333-3333-333333333331",
    name: "Manager Agent",
    roleInRoom: "manager",
    canPost: true,
    canRequestAction: true,
  },
  {
    participantType: "agent",
    participantId: "33333333-3333-3333-3333-333333333333",
    name: "Builder Agent",
    roleInRoom: "worker",
    canPost: true,
    canRequestAction: false,
  },
  {
    participantType: "agent",
    participantId: "33333333-3333-3333-3333-333333333334",
    name: "Reviewer Agent",
    roleInRoom: "reviewer",
    canPost: true,
    canRequestAction: true,
  },
];

export const meetingRoomTasks: TaskCardSummary[] = [
  {
    id: "77777777-7777-7777-7777-777777777771",
    title: "Draft Dashboard UI constraints",
    status: "in_progress",
    priority: "high",
    assignedAgent: {
      id: "33333333-3333-3333-3333-333333333333",
      name: "Builder Agent",
    },
    updatedAt: "2026-03-29T08:10:00Z",
    roomId: "66666666-6666-6666-6666-666666666661",
  },
];

export const harnessRuns: HarnessRunSummary[] = [
  {
    id: "99999999-9999-9999-9999-999999999991",
    taskId: "77777777-7777-7777-7777-777777777771",
    roomId: "66666666-6666-6666-6666-666666666661",
    agentId: "33333333-3333-3333-3333-333333333333",
    status: "running",
    triggerType: "task_dispatch",
    workspaceRef: "workspace://demo/v1-planning-room/task-77777777",
    startedAt: "2026-03-29T08:40:00Z",
    finishedAt: null,
    resultSummary: "Dashboard constraints draft is in progress.",
  },
];

export const runEvaluations: RunEvaluationSummary[] = [
  {
    id: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa1",
    runId: "99999999-9999-9999-9999-999999999991",
    evaluationType: "manager_review",
    status: "passed",
    score: 0.84,
    summary: "The run produced a usable first draft and can proceed to review.",
    evaluatorType: "agent",
    evaluatorId: "33333333-3333-3333-3333-333333333331",
    createdAt: "2026-03-29T08:50:00Z",
  },
];

export const runArtifacts: RunArtifactSummary[] = [
  {
    id: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbb1",
    runId: "99999999-9999-9999-9999-999999999991",
    taskId: "77777777-7777-7777-7777-777777777771",
    artifactType: "plan",
    path: "artifacts/dashboard/dashboard-ui-constraints.md",
    title: "Dashboard UI Constraints Draft",
    createdByAgentId: "33333333-3333-3333-3333-333333333333",
    createdAt: "2026-03-29T08:48:00Z",
  },
];

export const inboxItems: InboxItem[] = [
  {
    id: "ibx_1",
    type: "approval",
    title: "Review the latest dashboard constraint draft before it moves to done.",
    status: "pending",
    target: {
      type: "task",
      id: "77777777-7777-7777-7777-777777777771",
    },
  },
  {
    id: "ibx_2",
    type: "waiting_input",
    title: "Planning room needs a user decision on the next backend milestone.",
    status: "pending",
    target: {
      type: "room",
      id: "66666666-6666-6666-6666-666666666661",
    },
  },
  {
    id: "ibx_3",
    type: "review",
    title: "Manager review is ready on the current task run.",
    status: "open",
    target: {
      type: "review",
      id: "77777777-7777-7777-7777-777777777771",
    },
  },
];

export const goals: GoalListItem[] = [
  {
    id: "44444444-4444-4444-4444-444444444441",
    title: "Define AI-co MVP",
    status: "active",
    priority: "high",
  },
];

export const orgOverview: OrgOverviewResponse = {
  company: {
    id: "11111111-1111-1111-1111-111111111111",
    name: "AI-co",
  },
  stats: {
    roleCount: 4,
    agentCount: 4,
    policyCount: 5,
  },
};

export const orgRoles: OrgRoleSummary[] = [
  {
    id: "22222222-2222-2222-2222-222222222221",
    name: "Manager",
    reportsToRoleId: null,
    agentCount: 1,
  },
  {
    id: "22222222-2222-2222-2222-222222222223",
    name: "Builder",
    reportsToRoleId: "22222222-2222-2222-2222-222222222221",
    agentCount: 1,
  },
];

export const communicationPolicies: CommunicationPolicySummary[] = [
  {
    id: "pol_1",
    sourceRole: "Builder",
    targetRole: "Reviewer",
    direction: "one_way",
    interactionType: "report",
    allowed: true,
    requiresRoom: true,
    requiresManagerVisibility: true,
  },
];

export const orgAgents: AgentSummary[] = [
  {
    id: "33333333-3333-3333-3333-333333333331",
    name: "Manager Agent",
    roleId: "22222222-2222-2222-2222-222222222221",
    status: "busy",
  },
  {
    id: "33333333-3333-3333-3333-333333333333",
    name: "Builder Agent",
    roleId: "22222222-2222-2222-2222-222222222223",
    status: "busy",
    managerAgentId: "33333333-3333-3333-3333-333333333331",
  },
  {
    id: "33333333-3333-3333-3333-333333333334",
    name: "Reviewer Agent",
    roleId: "22222222-2222-2222-2222-222222222224",
    status: "idle",
    managerAgentId: "33333333-3333-3333-3333-333333333331",
  },
];
