/**
 * Form submission layer (client-side).
 *
 * MOCK: until the backend exists, submissions resolve after a short delay without sending
 * anything. Set NEXT_PUBLIC_FORMS_API_URL to POST each form as JSON to
 * `${NEXT_PUBLIC_FORMS_API_URL}/<form>` (for example /contact, /signin). The backend should
 * answer 2xx on success, or 4xx with `{ "message": "..." }` to show an error to the visitor.
 */
import type { FormName, FormValues } from "@/lib/validators";

export type SubmitResult = { ok: true } | { ok: false; message: string };

const GENERIC_ERROR = "Something went wrong. Please try again in a moment.";
const MOCK_LATENCY_MS = 600;

export async function submitForm<F extends FormName>(
  form: F,
  values: FormValues<F>,
): Promise<SubmitResult> {
  const baseUrl = process.env.NEXT_PUBLIC_FORMS_API_URL;

  if (!baseUrl) {
    // MOCK: replace with the backend endpoint (see the module comment).
    await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
    return { ok: true };
  }

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}/${form}`, {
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
