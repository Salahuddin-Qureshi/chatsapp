import { Request, Response } from "express";
import { z } from "zod";
import {
  loginUser,
  logoutSession,
  refreshSession,
  registerUser,
  getUserProfile,
} from "../services/auth.service";
import { HttpError } from "../utils/httpError";

const registerSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  teamSize: z.coerce.number().int().positive().optional(),
  password: z.string().min(8),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const refreshSchema = z.object({
  refreshToken: z.string().min(10),
});

export const registerHandler = async (req: Request, res: Response) => {
  const payload = registerSchema.parse(req.body);
  const result = await registerUser(payload);
  return res.status(201).json(result);
};

export const loginHandler = async (req: Request, res: Response) => {
  const payload = loginSchema.parse(req.body);
  const result = await loginUser(payload);
  return res.json(result);
};

export const refreshHandler = async (req: Request, res: Response) => {
  const payload = refreshSchema.parse(req.body);
  const result = await refreshSession(payload);
  return res.json(result);
};

export const logoutHandler = async (req: Request, res: Response) => {
  const payload = refreshSchema.parse(req.body);
  await logoutSession(payload);
  return res.status(204).send();
};

export const meHandler = async (req: Request, res: Response) => {
  if (!req.user) {
    throw new HttpError(401, "Unauthenticated");
  }

  const profile = await getUserProfile(req.user.id);

  return res.json({
    user: profile,
  });
};

