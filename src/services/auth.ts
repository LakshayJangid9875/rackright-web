/**
 * Mobile-number sign-in (client-side). Talks only to this site's own route handlers
 * (src/app/api/auth/otp/*), which call the RackRight backend from the server and, on success,
 * set the admin app's session cookies. See src/lib/server/rackright-auth.ts.
 */

export interface OtpChallenge {
  /** E.164 number the code went to, e.g. +919829012345. */
  mobile: string;
  challengeId: string;
  /** As the backend shows it, e.g. "+91 ••••••2345". */
  maskedAddress?: string;
  expiresInSeconds?: number;
  resendAfterSeconds?: number;
}

export type AuthResult<T> = { ok: true; data: T } | { ok: false; message: string };

const GENERIC_ERROR = "Something went wrong. Please try again in a moment.";

async function post<T>(path: string, body: unknown): Promise<AuthResult<T>> {
  try {
    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    });
    const json: unknown = await response.json().catch(() => null);
    const record = json && typeof json === "object" ? (json as Record<string, unknown>) : {};
    if (response.ok) return { ok: true, data: record as T };
    return {
      ok: false,
      message: typeof record.message === "string" ? record.message : GENERIC_ERROR,
    };
  } catch {
    return { ok: false, message: GENERIC_ERROR };
  }
}

/** Texts a one-time code to a registered number. Each call cancels earlier codes. */
export async function requestOtp(mobile: string): Promise<AuthResult<OtpChallenge>> {
  const result = await post<Omit<OtpChallenge, "mobile">>("/api/auth/otp/request", { mobile });
  return result.ok ? { ok: true, data: { ...result.data, mobile } } : result;
}

/** Checks the code; on success the session is set and the dashboard URL is returned. */
export function verifyOtp(
  challengeId: string,
  code: string,
): Promise<AuthResult<{ redirectUrl: string }>> {
  return post("/api/auth/otp/verify", { challengeId, code });
}
