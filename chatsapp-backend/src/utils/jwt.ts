import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";

const ACCESS_TOKEN_TTL = "15m";
const REFRESH_TOKEN_TTL = "30d";

type TokenPayload = {
  sub: string;
  email: string;
};

export const signAccessToken = (payload: TokenPayload): string =>
  jwt.sign(payload, env.JWT_SECRET, { expiresIn: ACCESS_TOKEN_TTL });

export const signRefreshToken = (payload: TokenPayload): string =>
  jwt.sign(payload, env.JWT_SECRET, { expiresIn: REFRESH_TOKEN_TTL });

export const verifyToken = <T extends JwtPayload>(token: string): T =>
  jwt.verify(token, env.JWT_SECRET) as T;

