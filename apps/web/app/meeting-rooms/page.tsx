import { AppShell } from "../../components/app-shell";
import { PageHeader } from "../../components/page-header";
import { RunActions } from "../../components/run-actions";
import {
  getHarnessRunArtifacts,
  getHarnessRunEvaluations,
  getHarnessRuns,
  getMeetingRoomDetail,
  getMeetingRoomParticipants,
  getMeetingRoomTasks,
  getMeetingRoomTimeline,
  getMeetingRooms,
  getPrimaryMeetingRoom,
} from "../../lib/api";

export default async function MeetingRoomsPage() {
  const rooms = await getMeetingRooms();
  const primaryRoom = getPrimaryMeetingRoom(rooms.items);
  const [detail, timelineData, tasks, participants, runs] = await Promise.all([
    getMeetingRoomDetail(primaryRoom.id),
    getMeetingRoomTimeline(primaryRoom.id),
    getMeetingRoomTasks(primaryRoom.id),
    getMeetingRoomParticipants(primaryRoom.id),
    getHarnessRuns(),
  ]);
  const roomRuns = runs.items.filter((run) => run.roomId === primaryRoom.id);
  const latestRun = roomRuns[0];
  const [evaluations, artifacts] = latestRun
    ? await Promise.all([
        getHarnessRunEvaluations(latestRun.id),
        getHarnessRunArtifacts(latestRun.id),
      ])
    : [{ items: [] }, { items: [] }];

  return (
    <AppShell activeHref="/meeting-rooms">
      <PageHeader
        title="会议室"
        description="会议室不是普通群聊，而是人类和多个 Agent 推进目标、创建任务、提交汇报和做出决策的协作现场。"
        actions={(
          <>
            <button className="button">Request Summary</button>
            <button className="button button--accent">Create Room</button>
          </>
        )}
      />

      <section className="meeting-grid">
        <div className="card">
          <h2 className="section-title">Rooms</h2>
          <div className="room-list">
            {rooms.items.map((room) => (
              <div
                key={room.id}
                className={`list-row room-row ${room.id === primaryRoom.id ? "room-row--active" : ""}`}
              >
                <div className="list-row__primary">
                  <div className="list-row__title">{room.title}</div>
                  <div className="list-row__meta">
                    {room.project?.name ?? room.goal?.title} · {room.status}
                  </div>
                  {room.summary?.stateSummary ? (
                    <div className="list-row__meta">{room.summary.stateSummary}</div>
                  ) : null}
                </div>
                <span className="status-pill">
                  <span className="status-dot" />
                  {room.participantSummary.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Timeline</h2>
          <div className="timeline-stack">
            {timelineData.items.map((event) => (
              <article key={event.id} className="timeline-event">
                <div className="timeline-event__type">{event.eventType.replaceAll("_", " ")}</div>
                <div className="list-row__title">{event.actor.name}</div>
                <div className="list-row__meta timeline-event__time">
                  {event.createdAt.replace("T", " ").slice(0, 16)}
                </div>
                <div className="list-row__meta" style={{ marginTop: 8 }}>{event.summaryText}</div>
              </article>
            ))}
          </div>
        </div>

        <div className="stack">
          <div className="card">
            <h2 className="section-title">Context</h2>
            <div className="list-row__primary">
              <div className="list-row__title">{detail.title}</div>
              <div className="list-row__meta">{detail.summary.stateSummary}</div>
              <div className="list-row__meta">
                Goal: {detail.goal?.title} · Project: {detail.project?.name}
              </div>
              <div className="context-tags">
                <span className="status-pill">{detail.status}</span>
                {detail.summary.requiresUserInput ? <span className="status-pill">waiting input</span> : null}
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">Participants</h2>
            <div className="agent-list">
              {participants.items.map((participant) => (
                <div key={participant.participantId} className="list-row">
                  <div className="list-row__primary">
                    <div className="list-row__title">{participant.name}</div>
                    <div className="list-row__meta">
                      {participant.roleInRoom} · post: {participant.canPost ? "yes" : "no"} · actions: {participant.canRequestAction ? "yes" : "no"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">Linked Tasks</h2>
            <div className="task-list">
              {tasks.items.map((task) => (
                <div key={task.id} className="list-row">
                  <div className="list-row__primary">
                    <div className="list-row__title">{task.title}</div>
                    <div className="list-row__meta">
                      {task.status} · {task.assignedAgent?.name ?? "Unassigned"}
                    </div>
                  </div>
                  <span className="status-pill">{task.priority}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">Latest Run</h2>
            {latestRun ? (
              <div className="run-stack">
                <div className="run-summary">
                  <div className="run-summary__title">
                    <span className="status-pill">{latestRun.status}</span>
                    <span className="run-summary__trigger">{latestRun.triggerType.replaceAll("_", " ")}</span>
                  </div>
                  <div className="list-row__meta">
                    started {latestRun.startedAt?.replace("T", " ").slice(0, 16) ?? "unknown"}
                  </div>
                  {latestRun.resultSummary ? (
                    <div className="list-row__meta">{latestRun.resultSummary}</div>
                  ) : null}
                  {latestRun.workspaceRef ? (
                    <div className="run-path">{latestRun.workspaceRef}</div>
                  ) : null}
                </div>

                <div className="run-subsection">
                  <div className="run-subsection__label">Evaluations</div>
                  {evaluations.items.length > 0 ? (
                    <div className="run-list">
                      {evaluations.items.map((evaluation) => (
                        <div key={evaluation.id} className="run-list__row">
                          <div className="run-list__title">
                            {evaluation.evaluationType.replaceAll("_", " ")}
                          </div>
                          <div className="list-row__meta">
                            {evaluation.status}
                            {typeof evaluation.score === "number" ? ` · score ${evaluation.score}` : ""}
                          </div>
                          <div className="list-row__meta">{evaluation.summary}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">No evaluations yet.</div>
                  )}
                </div>

                <div className="run-subsection">
                  <div className="run-subsection__label">Artifacts</div>
                  {artifacts.items.length > 0 ? (
                    <div className="run-list">
                      {artifacts.items.map((artifact) => (
                        <div key={artifact.id} className="run-list__row">
                          <div className="run-list__title">{artifact.title}</div>
                          <div className="list-row__meta">
                            {artifact.artifactType} · {artifact.createdAt.replace("T", " ").slice(0, 16)}
                          </div>
                          <div className="run-path">{artifact.path}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">No artifacts yet.</div>
                  )}
                </div>

                <div className="run-subsection">
                  <div className="run-subsection__label">Actions</div>
                  <RunActions
                    runId={latestRun.id}
                    taskId={latestRun.taskId}
                    roomId={latestRun.roomId}
                    agentId={latestRun.agentId}
                    artifactPath={artifacts.items[0]?.path ?? null}
                  />
                </div>
              </div>
            ) : (
              <div className="empty-state">
                This room has not created any harness runs yet.
              </div>
            )}
          </div>

          <div className="card">
            <h2 className="section-title">Structured Input</h2>
            <div className="structured-actions">
              <button className="button">Send Message</button>
              <button className="button">Add Context</button>
              <button className="button">Request Summary</button>
              <button className="button button--accent">Start Decision</button>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
