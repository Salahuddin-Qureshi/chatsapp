import { Prisma } from "../generated/prisma/client";
import { prisma } from "../lib/prisma";
import { hashPassword, verifyPassword } from "../utils/crypto";
import { signAccessToken, signRefreshToken, verifyToken } from "../utils/jwt";
import { HttpError } from "../utils/httpError";

export type RegisterInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  teamSize?: number;
  password: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RefreshInput = {
  refreshToken: string;
};

const REFRESH_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

const defaultWorkspaceName = "Mission Control";
const organisationNameFromUser = (firstName: string, lastName: string) =>
  `${firstName} ${lastName}'s Workspace`;

const profileInclude = {
  organisation: {
    select: {
      id: true,
      name: true,
    },
  },
  memberships: {
    include: {
      workspace: {
        select: {
          id: true,
          name: true,
          description: true,
        },
      },
    },
  },
} as const;

type ProfileRecord = Prisma.UserGetPayload<{ include: typeof profileInclude }>;

const mapUserProfile = (user: ProfileRecord) => {
  const { passwordHash: _passwordHash, memberships, organisation, ...rest } = user;

  return {
    ...rest,
    organisation,
    workspaces: memberships.map((membership) => ({
      id: membership.workspace.id,
      name: membership.workspace.name,
      description: membership.workspace.description,
      role: membership.role,
    })),
  };
};

const fetchUserProfile = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: profileInclude,
  });

  if (!user) {
    throw new HttpError(404, "User not found");
  }

  return mapUserProfile(user);
};

const issueTokens = async (userId: string, email: string) => {
  const payload = { sub: userId, email };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  const expiresAt = new Date(Date.now() + REFRESH_TTL_MS);

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      userId,
      expiresAt,
    },
  });

  return { accessToken, refreshToken };
};

export const registerUser = async (input: RegisterInput) => {
  const existing = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase() },
  });

  if (existing) {
    throw new HttpError(409, "Account already exists for this email address");
  }

  const passwordHash = await hashPassword(input.password);

  const { user } = await prisma.$transaction(async (tx) => {
    const organisation = await tx.organisation.create({
      data: {
        name: organisationNameFromUser(input.firstName, input.lastName),
      },
    });

    const workspace = await tx.workspace.create({
      data: {
        name: defaultWorkspaceName,
        description: "Your unified workspace for conversations, automation, and insights.",
        organisationId: organisation.id,
      },
    });

    const createdUser = await tx.user.create({
      data: {
        organisationId: organisation.id,
        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email.toLowerCase(),
        phone: input.phone,
        teamSize: input.teamSize,
        passwordHash,
      },
    });

    await tx.workspaceMember.create({
      data: {
        workspaceId: workspace.id,
        userId: createdUser.id,
        role: "owner",
      },
    });

    return { user: createdUser };
  });

  const profile = await fetchUserProfile(user.id);
  const tokens = await issueTokens(user.id, user.email);

  return {
    user: profile,
    ...tokens,
  };
};

export const loginUser = async (input: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase() },
    include: profileInclude,
  });

  if (!user) {
    throw new HttpError(401, "Invalid credentials");
  }

  const isValid = await verifyPassword(input.password, user.passwordHash);
  if (!isValid) {
    throw new HttpError(401, "Invalid credentials");
  }

  // Clean up expired refresh tokens occasionally
  await prisma.refreshToken.deleteMany({
    where: {
      userId: user.id,
      expiresAt: { lt: new Date() },
    },
  });

  const tokens = await issueTokens(user.id, user.email);

  return {
    user: mapUserProfile(user),
    ...tokens,
  };
};

export const refreshSession = async ({ refreshToken }: RefreshInput) => {
  try {
    const payload = verifyToken<{ sub: string; email: string }>(refreshToken);

    const tokenRecord = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true },
    });

    if (!tokenRecord || tokenRecord.expiresAt < new Date()) {
      throw new HttpError(401, "Refresh token expired");
    }

    // Rotate refresh token
    await prisma.refreshToken.delete({
      where: { token: refreshToken },
    });

    const tokens = await issueTokens(tokenRecord.user.id, tokenRecord.user.email);
    const profile = await fetchUserProfile(tokenRecord.user.id);

    return {
      user: profile,
      ...tokens,
    };
  } catch (error) {
    if (error instanceof HttpError) {
      throw error;
    }
    throw new HttpError(401, "Invalid refresh token");
  }
};

export const logoutSession = async ({ refreshToken }: RefreshInput) => {
  await prisma.refreshToken.deleteMany({
    where: { token: refreshToken },
  });
};

export const getUserProfile = fetchUserProfile;

