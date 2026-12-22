import type { NextRequest } from "next/server";
import { z } from "zod";
import { callBackend, isSameOrigin, jsonError } from "@/lib/server/rackright-auth";
import { formSchemas, toE164, validateForm, type FormValues } from "@/lib/validators";

/** What the backend accepts at POST /api/v1/public/leads. */
interface Lead {
  form: "signup" | "demo" | "get_app" | "contact" | "delete_account";
  name?: string;
  workshop?: string;
  mobile?: string;
  email?: string;
  message?: string;
}

/** Fields that take "email or mobile number" become whichever one was typed. */
function reach(identifier: string): Pick<Lead, "mobile" | "email"> {
  return z.email().safeParse(identifier).success
    ? { email: identifier }
    : { mobile: toE164(identifier) };
}

/** Each lead form of the site → the backend's request. Sign-in has its own routes (/api/auth). */
const toLead = {
  signup: (v: FormValues<"signup">): Lead => ({
    form: "signup",
    name: v.name,
    workshop: v.workshop,
    mobile: toE164(v.mobile),
  }),
  demo: (v: FormValues<"demo">): Lead => ({
    form: "demo",
    name: v.name,
    workshop: v.workshop,
    mobile: toE164(v.mobile),
  }),
  getapp: (v: FormValues<"getapp">): Lead => ({ form: "get_app", mobile: toE164(v.mobile) }),
  contact: (v: FormValues<"contact">): Lead => ({
    form: "contact",
    name: v.name,
    workshop: v.workshop,
    ...reach(v.identifier),
    message: v.message || undefined,
  }),
  deleteAccount: (v: FormValues<"deleteAccount">): Lead => ({
    form: "delete_account",
    workshop: v.workshop,
    ...reach(v.identifier),
    message: v.reason || undefined,
  }),
};

type LeadFormName = keyof typeof toLead;
const isLeadForm = (form: string): form is LeadFormName =>
  Object.hasOwn(toLead, form) && Object.hasOwn(formSchemas, form);

/** Sends one of the site's forms to RackRight, where it becomes a contact with a follow-up. */
export async function POST(request: NextRequest, { params }: RouteContext<"/api/forms/[form]">) {
  if (!isSameOrigin(request)) return jsonError(403, "Forbidden");
  const { form } = await params;
  if (!isLeadForm(form)) return jsonError(404, "Not found");

  const body: unknown = await request.json().catch(() => null);
  const parsed = validateForm(form, (body ?? {}) as Record<string, unknown>);
  if (!parsed.ok) {
    return jsonError(400, Object.values(parsed.errors).find(Boolean) ?? "Invalid request");
  }

  const lead = (toLead[form] as (values: unknown) => Lead)(parsed.data);
  const result = await callBackend<{ received: boolean }>(request, "/api/v1/public/leads", lead);
  if (!result.ok) return jsonError(result.status, result.message, result.code);
  return Response.json({ ok: true }, { status: 202 });
}
