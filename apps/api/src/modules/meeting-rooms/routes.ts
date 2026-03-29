import type { FastifyInstance } from "fastify";
import {
  getMeetingRoomDetail,
  getMeetingRoomParticipants,
  getMeetingRoomTasks,
  getMeetingRoomTimeline,
  listMeetingRooms,
} from "../../services/meeting-room-service.js";

export async function registerMeetingRoomRoutes(app: FastifyInstance) {
  app.get("/meeting-rooms", async () => {
    return listMeetingRooms();
  });

  app.get("/meeting-rooms/:roomId", async (request, reply) => {
    const room = await getMeetingRoomDetail((request.params as { roomId: string }).roomId);

    if (!room) {
      return reply.code(404).send({ message: "Meeting room not found" });
    }

    return room;
  });

  app.get("/meeting-rooms/:roomId/participants", async (request) => {
    return getMeetingRoomParticipants((request.params as { roomId: string }).roomId);
  });

  app.get("/meeting-rooms/:roomId/timeline", async (request) => {
    return getMeetingRoomTimeline((request.params as { roomId: string }).roomId);
  });

  app.get("/meeting-rooms/:roomId/tasks", async () => {
    return getMeetingRoomTasks();
  });

  app.post("/meeting-rooms/:roomId/messages", async (request, reply) => {
    return reply.code(202).send({
      accepted: true,
      type: "message",
      payload: request.body,
    });
  });

  app.post("/meeting-rooms/:roomId/actions", async (request, reply) => {
    return reply.code(202).send({
      accepted: true,
      type: "action",
      payload: request.body,
    });
  });
}
