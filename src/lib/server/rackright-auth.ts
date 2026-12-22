/**
 * Server-side bridge between the website's sign-in popup and the RackRight backend.
 *
 * The browser never calls the backend directly (it allows only the admin app's origin through
 * CORS). Instead the popup posts to this site's /api/auth/* route handlers, which call
 * `${RACKRIGHT_API_URL}/api/v1/auth/otp/*` from the server.
 *
 * Handoff to the admin app: the admin web app keeps its session in two HttpOnly cookies,
 * `rr_at` (access token) and `rr_rt` (refresh token), holding exactly the token pair the backend
 * returns from POST /api/v1/auth/otp/verify. After a successful verify we set those cookies for
 * AUTH_COOKIE_DOMAIN and send the visitor to ADMIN_DASHBOARD_URL; the admin app then sees a
 * signed-in user. This only works when the website and the admin app share that parent domain
 * (e.g. rackright.biz and app.rackright.biz with AUTH_COOKIE_DOMAIN=rackright.biz).
 */
import "server-only";

import type { NextRequest } from "next/server";

export const ACCESS_COOKIE = "rr_at";
export const REFRESH_COOKIE = "rr_rt";

const GENERIC_ERROR = "Something went wrong. Please try again in a moment.";
const NOT_CONFIGURED = "Sign-in isn’t available right now. Please try again later.";

export interface OtpChallenge {
  challengeId: string;
  maskedAddress?: string;
  expiresInSeconds?: number;
  resendAfterSeconds?: number;
}

export interface TokenPair {
  accessToken: string;
  expiresIn: number;
  refreshToken: string;
  refreshExpiresAt: string;
}

export type BackendResult<T> =
  { ok: true; data: T } | { ok: false; status: number; message: string; code?: string };

export function authConfig() {
  return {
    apiUrl: (process.env.RACKRIGHT_API_URL ?? "").replace(/\/$/, ""),
    dashboardUrl: process.env.ADMIN_DASHBOARD_URL ?? "",
    cookieDomain: process.env.AUTH_COOKIE_DOMAIN || undefined,
  };
}

/** The backend's error body: { error: { code, messageKey, message, fields: [{ message }] } }. */
function readError(body: unknown): { message?: string; code?: string } {
  if (!body || typeof body !== "object" || !("error" in body)) return {};
  const error = (body as { error: unknown }).error;
  if (!error || typeof error !== "object") return {};
  const { message, messageKey, fields } = error as Record<string, unknown>;
  const fieldMessage =
    Array.isArray(fields) && fields[0] && typeof fields[0].message === "string"
      ? (fields[0].message as string)
      : undefined;
  return {
    message: fieldMessage ?? (typeof message === "string" ? message : undefined),
    code: typeof messageKey === "string" ? messageKey : undefined,
  };
}

/** Calls the backend, passing on the visitor's language and address (for rate limits). */
export async function callBackend<T>(
  request: NextRequest,
  path: string,
  body: unknown,
): Promise<BackendResult<T>> {
  const { apiUrl } = authConfig();
  if (!apiUrl) return { ok: false, status: 503, message: NOT_CONFIGURED };

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Accept-Language": request.headers.get("accept-language") ?? "en",
  };
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) headers["X-Forwarded-For"] = forwardedFor;
  const userAgent = request.headers.get("user-agent");
  if (userAgent) headers["User-Agent"] = userAgent;

  try {
    const response = await fetch(`${apiUrl}${path}`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const json: unknown = await response.json().catch(() => null);
    if (response.ok) return { ok: true, data: json as T };
    const { message, code } = readError(json);
    return { ok: false, status: response.status, message: message ?? GENERIC_ERROR, code };
  } catch {
    return { ok: false, status: 502, message: GENERIC_ERROR };
  }
}

/**
 * Rejects posts from other sites (these routes set session cookies). Browsers always send
 * Origin on cross-origin POSTs; same-origin fetches send it too in every current browser.
 */
export function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function jsonError(status: number, message: string, code?: string) {
  return Response.json({ message, code }, { status });
}
