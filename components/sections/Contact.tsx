"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import {
  contactSchema,
  matterValues,
  type ContactInput,
} from "@/lib/validators";

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      matter: "" as ContactInput["matter"],
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (data: ContactInput) => {
    setStatus("submitting");
    setErrorMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus("error");
        setErrorMsg(
          json.error ??
            "Something went wrong. Please try again or message us on WhatsApp."
        );
        return;
      }
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setErrorMsg(
        "Unable to reach the server. Please try again or message us on WhatsApp."
      );
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-bone/5 py-24 md:py-32 lg:py-40"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <Reveal className="lg:col-span-5 flex flex-col gap-8">
            <span className="text-[11px] uppercase tracking-[0.3em] text-jade">
              04 · Contact
            </span>
            <h2 className="font-display text-bone text-5xl md:text-6xl leading-[1.0]">
              Book a <span className="italic">consultation.</span>
            </h2>
            <p className="text-bone-dim text-base md:text-lg leading-relaxed max-w-md">
              The first 30 minutes are complimentary. Tell us about the matter and we&apos;ll be in touch within two business days.
            </p>

            <dl className="mt-4 flex flex-col gap-5 border-t border-bone/10 pt-8">
              <Detail term="Office">
                Riverside Drive, Suite 14B · Nairobi, Kenya
              </Detail>
              <Detail term="Phone">+254 7XX XXX XXX</Detail>
              <Detail term="WhatsApp">
                <a
                  href="https://wa.me/2547XXXXXXXX"
                  className="text-jade hover:text-jade-light transition-colors"
                >
                  Open chat ↗
                </a>
              </Detail>
              <Detail term="Email">
                <a
                  href="mailto:counsel@njorogekiriro.co.ke"
                  className="text-bone hover:text-jade transition-colors"
                >
                  counsel@njorogekiriro.co.ke
                </a>
              </Detail>
              <Detail term="Hours">Mon — Fri · 09:00 — 18:00 EAT</Detail>
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-7 relative">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative border border-jade/30 bg-gradient-to-br from-jade/[0.06] to-transparent p-10 md:p-14 flex flex-col gap-5 min-h-[460px] justify-center"
                >
                  <span className="absolute top-0 left-0 h-px w-16 bg-jade" />
                  <span className="absolute top-0 left-0 w-px h-16 bg-jade" />
                  <span className="absolute bottom-0 right-0 h-px w-16 bg-jade" />
                  <span className="absolute bottom-0 right-0 w-px h-16 bg-jade" />

                  <span className="text-[11px] uppercase tracking-[0.3em] text-jade">
                    Received
                  </span>
                  <h3 className="font-display italic text-bone text-4xl md:text-5xl leading-[1.05]">
                    Thank you. We&apos;ll be in touch.
                  </h3>
                  <p className="text-bone-dim leading-relaxed max-w-md">
                    Your enquiry has reached the firm. A partner will respond within two business days. For urgent matters, message us on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 self-start text-[11px] uppercase tracking-[0.3em] text-jade hover:text-jade-light border-b border-jade/40 pb-1 transition-colors"
                  >
                    Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col gap-6"
                  noValidate
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Field
                      label="Full name"
                      error={errors.name?.message}
                      inputProps={{
                        ...register("name"),
                        autoComplete: "name",
                        "aria-invalid": !!errors.name,
                      }}
                    />
                    <Field
                      label="Email"
                      error={errors.email?.message}
                      inputProps={{
                        type: "email",
                        ...register("email"),
                        autoComplete: "email",
                        "aria-invalid": !!errors.email,
                      }}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Field
                      label="Phone"
                      error={errors.phone?.message}
                      inputProps={{
                        type: "tel",
                        placeholder: "+254 7XX XXX XXX",
                        ...register("phone"),
                        autoComplete: "tel",
                        "aria-invalid": !!errors.phone,
                      }}
                    />
                    <SelectField
                      label="Matter type"
                      error={errors.matter?.message}
                      selectProps={{
                        ...register("matter"),
                        defaultValue: "",
                        "aria-invalid": !!errors.matter,
                      }}
                      options={matterValues}
                    />
                  </div>

                  <TextareaField
                    label="Brief description"
                    error={errors.message?.message}
                    textareaProps={{
                      rows: 5,
                      placeholder: "Tell us about the matter…",
                      ...register("message"),
                      "aria-invalid": !!errors.message,
                    }}
                  />

                  <label className="flex items-start gap-3 text-sm text-bone-dim">
                    <input
                      type="checkbox"
                      {...register("consent")}
                      aria-invalid={!!errors.consent}
                      className="mt-1 accent-jade"
                    />
                    <span>
                      I understand that submitting this form does not create a lawyer-client relationship, and that information shared is for initial assessment only.
                    </span>
                  </label>
                  {errors.consent?.message && (
                    <span className="-mt-3 text-xs text-red-300/80">
                      {errors.consent.message}
                    </span>
                  )}

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={status === "submitting"}
                    >
                      {status === "submitting" ? "Sending…" : "Send enquiry"}
                    </Button>
                    {errorMsg ? (
                      <span className="text-xs text-red-300/80">{errorMsg}</span>
                    ) : (
                      <span className="text-xs text-bone-dim/70">
                        Or message us on WhatsApp.
                      </span>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Detail({
  term,
  children,
}: {
  term: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-[0.3em] text-bone-dim">
        {term}
      </dt>
      <dd className="mt-1.5 text-bone">{children}</dd>
    </div>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;
type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;
type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

function Field({
  label,
  error,
  inputProps,
}: {
  label: string;
  error?: string;
  inputProps: InputProps;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-[0.3em] text-bone-dim">
        {label}
      </span>
      <input
        {...inputProps}
        className={cn(
          "bg-transparent border-b focus:border-jade outline-none py-3 text-bone placeholder:text-bone-dim/40 transition-colors",
          error ? "border-red-400/60" : "border-bone/15"
        )}
      />
      {error && (
        <span className="text-xs text-red-300/80 mt-1">{error}</span>
      )}
    </label>
  );
}

function SelectField({
  label,
  error,
  selectProps,
  options,
}: {
  label: string;
  error?: string;
  selectProps: SelectProps;
  options: readonly string[];
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-[0.3em] text-bone-dim">
        {label}
      </span>
      <select
        {...selectProps}
        className={cn(
          "bg-transparent border-b focus:border-jade outline-none py-3 text-bone transition-colors",
          error ? "border-red-400/60" : "border-bone/15"
        )}
      >
        <option value="" disabled className="bg-ink">
          Select one
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-ink">
            {o}
          </option>
        ))}
      </select>
      {error && (
        <span className="text-xs text-red-300/80 mt-1">{error}</span>
      )}
    </label>
  );
}

function TextareaField({
  label,
  error,
  textareaProps,
}: {
  label: string;
  error?: string;
  textareaProps: TextareaProps;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-[0.3em] text-bone-dim">
        {label}
      </span>
      <textarea
        {...textareaProps}
        className={cn(
          "bg-transparent border-b focus:border-jade outline-none py-3 text-bone placeholder:text-bone-dim/40 resize-y transition-colors",
          error ? "border-red-400/60" : "border-bone/15"
        )}
      />
      {error && (
        <span className="text-xs text-red-300/80 mt-1">{error}</span>
      )}
    </label>
  );
}
