import { prisma } from "../lib/prisma";
import { getIO } from "../lib/socket";
import { HttpError } from "../utils/httpError";

export type CreateConversationInput = {
  workspaceId: string;
  title: string;
  participantIds: string[];
};

export type PostMessageInput = {
  conversationId: string;
  authorId: string;
  content: string;
};

const participantSelect = {
  id: true,
  role: true,
  user: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
    },
  },
};

const assertWorkspaceMembership = async (workspaceId: string, userId: string) => {
  const membership = await prisma.workspaceMember.findFirst({
    where: { workspaceId, userId },
  });

  if (!membership) {
    throw new HttpError(403, "You do not have access to this workspace");
  }

  return membership;
};

export const listConversationsForUser = async (userId: string, workspaceId: string) => {
  await assertWorkspaceMembership(workspaceId, userId);

  const conversations = await prisma.conversation.findMany({
    where: {
      workspaceId,
      participants: {
        some: {
          userId,
        },
      },
    },
    include: {
      participants: {
        select: participantSelect,
      },
      messages: {
        orderBy: { createdAt: "desc" },
        take: 1,
        select: {
          id: true,
          content: true,
          createdAt: true,
        },
      },
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  return conversations;
  return conversations;
};

export const createConversation = async (userId: string, input: CreateConversationInput) => {
  await assertWorkspaceMembership(input.workspaceId, userId);

  const uniqueParticipantIds = Array.from(
    new Set([userId, ...input.participantIds.filter(Boolean)]),
  );

  const members = await prisma.workspaceMember.findMany({
    where: {
      workspaceId: input.workspaceId,
      userId: { in: uniqueParticipantIds },
    },
  });

  if (members.length !== uniqueParticipantIds.length) {
    throw new HttpError(400, "One or more participants are not part of this workspace");
  }

  const conversation = await prisma.conversation.create({
    data: {
      workspaceId: input.workspaceId,
      title: input.title,
      participants: {
        create: uniqueParticipantIds.map((participantId) => ({
          userId: participantId,
        })),
      },
    },
    include: {
      participants: {
        select: participantSelect,
      },
    },
  });

  return conversation;
};

export const getMessagesForConversation = async (
  conversationId: string,
  userId: string,
  workspaceId: string,
) => {
  await assertWorkspaceMembership(workspaceId, userId);

  const conversation = await prisma.conversation.findUnique({
    where: { id: conversationId },
    select: { id: true, workspaceId: true },
  });

  if (!conversation || conversation.workspaceId !== workspaceId) {
    throw new HttpError(404, "Conversation not found");
  }

  const participant = await prisma.participant.findFirst({
    where: {
      conversationId,
      userId,
    },
  });

  if (!participant) {
    throw new HttpError(403, "You do not have access to this conversation");
  }

  const messages = await prisma.message.findMany({
    where: { conversationId },
    orderBy: { createdAt: "asc" },
    include: {
      author: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    },
  });

  return messages;
};

export const postMessage = async (
  input: PostMessageInput & { workspaceId: string },
) => {
  await assertWorkspaceMembership(input.workspaceId, input.authorId);

  const conversation = await prisma.conversation.findUnique({
    where: { id: input.conversationId },
    select: { id: true, workspaceId: true },
  });

  if (!conversation || conversation.workspaceId !== input.workspaceId) {
    throw new HttpError(404, "Conversation not found in this workspace");
  }

  const participant = await prisma.participant.findFirst({
    where: {
      conversationId: input.conversationId,
      userId: input.authorId,
    },
  });

  if (!participant) {
    throw new HttpError(403, "You do not have access to post in this conversation");
  }

  const message = await prisma.message.create({
    data: {
      conversationId: input.conversationId,
      authorId: input.authorId,
      content: input.content,
    },
    include: {
      author: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
    },
  });

  await prisma.conversation.update({
    where: { id: input.conversationId },
    data: { updatedAt: new Date() },
  });

  try {
    const io = getIO();
    io.to(input.conversationId).emit("conversation:message", message);
  } catch (error) {
    // Socket server might not be initialised during tests – fail silently
  }

  return message;
};

