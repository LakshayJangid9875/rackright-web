import type { NextRequest } from "next/server";
import { z } from "zod";
import {
  callBackend,
  isSameOrigin,
  jsonError,
  type OtpChallenge,
} from "@/lib/server/rackright-auth";
import { formSchemas, messages, toE164 } from "@/lib/validators";

const bodySchema = formSchemas.signin;

/** Step 1 of mobile sign-in: the backend texts a code to a registered staff member. */
export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return jsonError(403, "Forbidden");

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return jsonError(400, messages.mobile);

  const result = await callBackend<OtpChallenge>(request, "/api/v1/auth/otp/request", {
    identifier: toE164(parsed.data.mobile),
  });
  if (!result.ok) return jsonError(result.status, result.message, result.code);

  const challenge = z
    .object({
      challengeId: z.string().min(1),
      maskedAddress: z.string().optional(),
      expiresInSeconds: z.number().optional(),
      resendAfterSeconds: z.number().optional(),
    })
    .safeParse(result.data);
  if (!challenge.success) return jsonError(502, "Something went wrong. Please try again.");

  return Response.json(challenge.data);
}
