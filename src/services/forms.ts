/**
 * Form submission layer (client-side).
 *
 * Each form is posted to this site's own /api/forms/<form> route, which passes it to the RackRight
 * backend from the server (src/app/api/forms/[form]/route.ts). Success is only reported once the
 * backend has stored the request. Sign-in has its own service (services/auth.ts).
 */
import type { FormName, FormValues } from "@/lib/validators";

export type SubmitResult = { ok: true } | { ok: false; message: string };

const GENERIC_ERROR = "Something went wrong. Please try again in a moment.";

export async function submitForm<F extends FormName>(
  form: F,
  values: FormValues<F>,
): Promise<SubmitResult> {
  try {
    const response = await fetch(`/api/forms/${form}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(values),
    });
    if (response.ok) return { ok: true };
    const body: unknown = await response.json().catch(() => null);
    const message =
      body && typeof body === "object" && "message" in body && typeof body.message === "string"
        ? body.message
        : GENERIC_ERROR;
    return { ok: false, message };
  } catch {
    return { ok: false, message: GENERIC_ERROR };
  }
}
