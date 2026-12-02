"use client";

import { AnimatePresence, motion } from "motion/react";
import { useActionState, useCallback, useRef, useState } from "react";
import { sendContact, type ContactField, type ContactState } from "@/app/actions/contact";
import { budgetOptions as budgets, contactLimits } from "@/app/actions/contact-options";
import { profile, services } from "@/content/site";
import { cn, ease } from "@/lib/utils";
import { serif } from "@/components/ui/section-header";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitText } from "@/components/ui/split-text";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Check } from "@/components/ui/icons";
import { CopyEmail } from "@/components/ui/copy-email";
import { LocalTime } from "@/components/ui/local-time";

const initial: ContactState = { status: "idle" };
/** Order in which invalid fields receive focus after a failed submit. */
const fieldOrder: readonly ContactField[] = ["name", "email", "message"];

function Chip({ name, value, type, defaultChecked }: { name: string; value: string; type: "checkbox" | "radio"; defaultChecked?: boolean }) {
  return (
    <label className="cursor-pointer">
      <input type={type} name={name} value={value} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="inline-flex h-10 items-center rounded-full px-4 text-[14px] font-medium ring-1 ring-line transition-all duration-300 hover:ring-line-strong peer-checked:bg-ink peer-checked:text-bg peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
        {value}
      </span>
    </label>
  );
}

function Field({
  label,
  name,
  error,
  defaultValue,
  textarea,
  ...rest
}: {
  label: string;
  name: string;
  error?: string;
  defaultValue?: string;
  textarea?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `field-${name}`;
  const cls = cn(
    "peer w-full border-0 border-b bg-transparent pb-3 pt-7 text-[17px] text-ink outline-none transition-colors placeholder:text-transparent focus:placeholder:text-muted/60",
    error ? "border-red-500" : "border-line-strong focus:border-ink",
  );
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={name} rows={4} defaultValue={defaultValue} placeholder={rest.placeholder} maxLength={rest.maxLength} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={cn(cls, "resize-none")} />
      ) : (
        <input id={id} name={name} defaultValue={defaultValue} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} className={cls} {...rest} />
      )}
      {/* Floating label */}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-7 origin-left text-[17px] text-muted transition-all duration-300 ease-[var(--ease-out-expo)] peer-focus:top-1 peer-focus:scale-[0.78] peer-focus:text-ink peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:scale-[0.78]"
      >
        {label}
      </label>
      <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)] peer-focus:scale-x-100" />
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-err`}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-[13px] text-red-500"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Contact() {
  const [state, action, pending] = useActionState(sendContact, initial);
  // Dismissing a success state without a page reload or resetting server state.
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  const showSuccess = state.status === "success" && state !== dismissed;
  const v = state.status === "error" ? state.values : undefined;

  // Time-to-submit signal for the server's bot check: stamped once, when the form first mounts.
  const startedAt = useRef(0);
  const stampStart = useCallback((el: HTMLInputElement | null) => {
    if (!el) return;
    if (!startedAt.current) startedAt.current = Date.now();
    el.value = String(startedAt.current);
  }, []);

  // After a failed submit, move focus to the first invalid field. A ref callback (re-created per
  // state) runs once the new form has mounted — AnimatePresence swaps it in after the exit animation.
  const focusFirstInvalid = useCallback(
    (form: HTMLFormElement | null) => {
      if (!form || state.status !== "error") return;
      const first = fieldOrder.find((f) => state.errors?.[f]);
      if (first) form.querySelector<HTMLElement>(`#field-${first}`)?.focus();
    },
    [state],
  );

  const announcement =
    state.status === "error"
      ? [state.message, ...fieldOrder.map((f) => state.errors?.[f]).filter(Boolean)].join(" ")
      : "";

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="container-x">
        <div className="overflow-hidden rounded-[36px] bg-inverse text-on-inverse">
          <div className="grid lg:grid-cols-12">
            {/* Left — pitch */}
            <div className="relative flex flex-col p-7 [--muted:rgb(243_241_236/0.6)] sm:p-12 lg:col-span-5 lg:p-14 dark:[--muted:rgb(13_13_12/0.6)]">
              <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-accent/30 blur-[100px]" />
              <Eyebrow className="relative mb-5">
                Contact
              </Eyebrow>
              <SplitText
                segments={["Have a project in", { text: "mind?", className: `${serif} text-accent` }, "Let's talk."]}
                className="relative text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1] tracking-[-0.045em]"
              />
              <Reveal delay={0.15} className="relative">
                <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-on-inverse/65">
                  Tell me about your product and goals. I reply to every message within 24 hours.
                </p>
              </Reveal>

              <div className="relative mt-10 space-y-3 lg:mt-auto lg:pt-12">
                <CopyEmail variant="card" />
                <div className="flex items-center justify-between rounded-2xl bg-on-inverse/[0.06] p-5 ring-1 ring-on-inverse/10">
                  <span>
                    <span className="block text-[12px] uppercase tracking-[0.14em] text-on-inverse/50">Local time</span>
                    <span className="mt-1 block text-[17px] font-medium">{profile.location}</span>
                  </span>
                  <LocalTime timeZone={profile.timezone} className="font-mono text-[15px] text-on-inverse/80" />
                </div>
              </div>
            </div>

            {/* Right — form (light surface for legibility) */}
            <div className="m-2 rounded-[30px] bg-bg p-6 text-ink sm:p-10 lg:col-span-7 lg:m-3 lg:p-12">
              {/* Persistent live region: survives the form remount, so errors are always announced. */}
              <p className="sr-only" role="alert" aria-atomic="true">
                {announcement}
              </p>
              <AnimatePresence mode="wait">
                {showSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: ease.outExpo }}
                    className="flex min-h-[520px] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                      className="grid size-20 place-items-center rounded-full bg-accent text-on-accent"
                    >
                      <Check className="size-9" />
                    </motion.span>
                    <h3 className="mt-8 text-[32px] font-medium tracking-[-0.035em]">Message sent</h3>
                    <p className="mt-3 max-w-sm text-[17px] text-muted">{state.message}</p>
                    <button
                      type="button"
                      onClick={() => setDismissed(state)}
                      className="mt-8 text-[14px] font-medium underline decoration-line-strong underline-offset-4 hover:decoration-accent"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key={`form-${state.status}-${dismissed ? 1 : 0}`}
                    ref={focusFirstInvalid}
                    action={action}
                    noValidate
                    aria-describedby="contact-form-status"
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-9"
                  >
                    <fieldset>
                      <legend className="text-[14px] font-medium text-muted">I&apos;m interested in…</legend>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {services.map((s, i) => (
                          <Chip key={s.title} type="checkbox" name="services" value={s.title} defaultChecked={v ? v.services.includes(s.title) : i === 0} />
                        ))}
                      </div>
                    </fieldset>

                    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                      <Field label="Your name" name="name" autoComplete="name" maxLength={contactLimits.name} aria-required placeholder="Jane Cooper" defaultValue={v?.name} error={state.errors?.name} />
                      <Field label="Email address" name="email" type="email" autoComplete="email" maxLength={contactLimits.email} aria-required placeholder="jane@company.com" defaultValue={v?.email} error={state.errors?.email} />
                    </div>
                    <Field textarea label="Tell me about your project" name="message" maxLength={contactLimits.message} placeholder="Goals, timeline, links…" defaultValue={v?.message} error={state.errors?.message} />

                    <fieldset>
                      <legend className="text-[14px] font-medium text-muted">Project budget</legend>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {budgets.map((b, i) => (
                          <Chip key={b} type="radio" name="budget" value={b} defaultChecked={v ? v.budget === b : i === 1} />
                        ))}
                      </div>
                    </fieldset>

                    <input type="hidden" name="started_at" ref={stampStart} />

                    {/* Honeypot */}
                    <div aria-hidden className="absolute -left-[9999px]">
                      <label>
                        Website <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p id="contact-form-status" className={cn("text-[13px]", state.status === "error" ? "text-red-500" : "text-muted")}>
                        {state.status === "error" ? state.message : "Your details are never shared."}
                      </p>
                      <Button
                        type="submit"
                        variant="accent"
                        disabled={pending}
                        icon={
                          pending ? (
                            <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                          ) : undefined
                        }
                      >
                        {pending ? "Sending…" : "Send message"}
                      </Button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
