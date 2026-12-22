import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { z } from "zod";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  authConfig,
  callBackend,
  isSameOrigin,
  jsonError,
  type TokenPair,
} from "@/lib/server/rackright-auth";
import { messages } from "@/lib/validators";

const bodySchema = z.object({
  challengeId: z.string().min(1).max(100),
  code: z.string().regex(/^\d{4,8}$/),
});

const tokenSchema = z.object({
  accessToken: z.string().min(1),
  expiresIn: z.number().int().positive(),
  refreshToken: z.string().min(1),
  refreshExpiresAt: z.string().min(1),
});

/**
 * Step 2: check the code. On success the backend's token pair becomes the admin app's session
 * cookies and the visitor is told where the dashboard is.
 */
export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return jsonError(403, "Forbidden");

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError(400, messages.otp);

  const result = await callBackend<TokenPair>(request, "/api/v1/auth/otp/verify", parsed.data);
  if (!result.ok) return jsonError(result.status, result.message, result.code);

  const tokens = tokenSchema.safeParse(result.data);
  if (!tokens.success) return jsonError(502, "Something went wrong. Please try again.");

  const { dashboardUrl, cookieDomain } = authConfig();
  const cookieStore = await cookies();
  const base = {
    httpOnly: true,
    // Same as the admin app, which rewrites these cookies whenever it refreshes the session.
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    domain: cookieDomain,
  };
  cookieStore.set(ACCESS_COOKIE, tokens.data.accessToken, {
    ...base,
    maxAge: tokens.data.expiresIn,
  });
  cookieStore.set(REFRESH_COOKIE, tokens.data.refreshToken, {
    ...base,
    expires: new Date(tokens.data.refreshExpiresAt),
  });

  return Response.json({ redirectUrl: dashboardUrl });
}
