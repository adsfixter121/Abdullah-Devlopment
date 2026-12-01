"use server";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  values?: { name: string; email: string; message: string; services: string[]; budget: string };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never fill this hidden field.
  if (String(formData.get("company_website") ?? "").length > 0) {
    return { status: "success", message: "Thanks! I'll be in touch soon." };
  }

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };
  const services = formData.getAll("services").map(String);
  const budget = String(formData.get("budget") ?? "");

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.message.length < 10) errors.message = "Tell me a little more (10+ characters).";

  if (Object.keys(errors).length) {
    return { status: "error", errors, values: { ...values, services, budget }, message: "Please fix the highlighted fields." };
  }

  // TODO: connect a delivery provider (e.g. Resend, Postmark) here.
  // await resend.emails.send({ ... })
  console.info("[contact] new enquiry", { ...values, services, budget });
  await new Promise((r) => setTimeout(r, 700));

  return {
    status: "success",
    message: `Thanks ${values.name.split(" ")[0]}! I'll reply within 24 hours.`,
  };
}
