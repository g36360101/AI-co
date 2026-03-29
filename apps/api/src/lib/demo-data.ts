import type {
  AgentListResponse,
  CommunicationPoliciesResponse,
  CompanySummary,
  DashboardMetrics,
  GoalListItem,
  HarnessRunSummary,
  InboxItem,
  MeetingRoomListItem,
  OrgRoleSummary,
  RecentActivityItem,
  RunArtifactSummary,
  RunEvaluationSummary,
  RoomParticipantsResponse,
  TaskCardSummary,
  TimelineEvent,
} from "../../../../packages/shared-types/src/index.js";

export const DEMO_COMPANY_ID = "11111111-1111-1111-1111-111111111111";

export const demoData = {
  company: {
    id: DEMO_COMPANY_ID,
    name: "AI-co",
  } satisfies CompanySummary,
  dashboard: {
    metrics: {
      activeAgents: 4,
      openTasks: 1,
      pendingReviews: 0,
      runSpend: {
        amount: 0,
        currency: "USD",
        period: "month",
      },
    } satisfies DashboardMetrics,
    recentActivity: [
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
    ] satisfies RecentActivityItem[],
    recentTasks: [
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
    ] satisfies TaskCardSummary[],
    needsAttention: [
      {
        type: "room",
        id: "66666666-6666-6666-6666-666666666661",
        title: "V1 Planning Room",
        reason: "State machine and API scaffold still need implementation.",
      },
    ],
  },
  meetingRooms: [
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
  ] satisfies MeetingRoomListItem[],
  participants: [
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
  ] satisfies RoomParticipantsResponse["items"],
  timeline: [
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
  ] satisfies TimelineEvent[],
  org: {
    roles: [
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
    ] satisfies OrgRoleSummary[],
    policies: [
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
    ] satisfies CommunicationPoliciesResponse["items"],
  },
  tasks: [
    {
      id: "77777777-7777-7777-7777-777777777771",
      title: "Draft Dashboard UI constraints",
      status: "in_progress",
      priority: "high",
      assignedAgent: {
        id: "33333333-3333-3333-3333-333333333333",
        name: "Builder Agent",
      },
      roomId: "66666666-6666-6666-6666-666666666661",
    },
  ] satisfies TaskCardSummary[],
  harnessRuns: [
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
  ] satisfies HarnessRunSummary[],
  runEvaluations: [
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
  ] satisfies RunEvaluationSummary[],
  runArtifacts: [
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
  ] satisfies RunArtifactSummary[],
  goals: [
    {
      id: "44444444-4444-4444-4444-444444444441",
      title: "Define AI-co MVP",
      status: "active",
      priority: "high",
    },
  ] satisfies GoalListItem[],
  agents: [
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
    },
  ] satisfies AgentListResponse["items"],
  inbox: [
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
  ] satisfies InboxItem[],
};
