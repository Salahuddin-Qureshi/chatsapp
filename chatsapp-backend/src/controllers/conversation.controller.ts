import { Request, Response } from "express";
import { z } from "zod";
import {
  createConversation,
  getMessagesForConversation,
  listConversationsForUser,
  postMessage,
} from "../services/conversation.service";
import { HttpError } from "../utils/httpError";

const createConversationSchema = z.object({
  workspaceId: z.string().uuid(),
  title: z.string().min(3),
  participantIds: z.array(z.string().uuid()).default([]),
});

const postMessageSchema = z.object({
  content: z.string().min(1),
});

const workspaceQuerySchema = z.object({
  workspaceId: z.string().uuid(),
});

export const listConversationsHandler = async (req: Request, res: Response) => {
  if (!req.user) throw new HttpError(401, "Unauthenticated");
  const { workspaceId } = workspaceQuerySchema.parse(req.query);
  const conversations = await listConversationsForUser(req.user.id, workspaceId);
  return res.json({ conversations });
};

export const createConversationHandler = async (req: Request, res: Response) => {
  if (!req.user) throw new HttpError(401, "Unauthenticated");
  const payload = createConversationSchema.parse(req.body);
  const conversation = await createConversation(req.user.id, payload);
  return res.status(201).json({ conversation });
};

export const getMessagesHandler = async (req: Request, res: Response) => {
  if (!req.user) throw new HttpError(401, "Unauthenticated");
  const { conversationId } = z.object({ conversationId: z.string().uuid() }).parse(req.params);
  const { workspaceId } = workspaceQuerySchema.parse(req.query);
  const messages = await getMessagesForConversation(conversationId, req.user.id, workspaceId);
  return res.json({ messages });
};

export const postMessageHandler = async (req: Request, res: Response) => {
  if (!req.user) throw new HttpError(401, "Unauthenticated");
  const { conversationId } = z.object({ conversationId: z.string().uuid() }).parse(req.params);
  const { workspaceId } = workspaceQuerySchema.parse(req.query);
  const payload = postMessageSchema.parse(req.body);
  const message = await postMessage({
    conversationId,
    authorId: req.user.id,
    content: payload.content,
    workspaceId,
  });
  return res.status(201).json({ message });
};

