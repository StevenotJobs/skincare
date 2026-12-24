"use client";

import { useActionState } from "react";

export type ContactField = "name" | "email" | "phone" | "social" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors: Partial<Record<ContactField, string>>;
  values: Record<ContactField, string>;
};

export type ContactAction = (
  state: ContactState,
  formData: FormData,
) => Promise<ContactState>;

const INITIAL_STATE: ContactState = {
  status: "idle",
  message: "",
  errors: {},
  values: { name: "", email: "", phone: "", social: "", message: "" },
};

const labelClass =
  "block text-[12px] leading-none font-medium tracking-[0.6px] text-muted-dark uppercase";

const fieldClass =
  "mt-2 w-full border-b border-white/40 bg-transparent py-2 text-[14px] leading-5 text-on-primary focus:border-on-primary aria-invalid:border-on-primary";

type FieldProps = {
  id: ContactField;
  label: string;
  value: string;
  error?: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
  autoComplete?: string;
  multiline?: boolean;
  className?: string;
};

function Field({
  id,
  label,
  value,
  error,
  type = "text",
  required = false,
  autoComplete,
  multiline = false,
  className,
}: FieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          name={id}
          rows={1}
          defaultValue={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`${fieldClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          defaultValue={value}
          autoComplete={autoComplete}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={fieldClass}
        />
      )}

      {error ? (
        <p id={errorId} className="mt-2 text-[12px] leading-4 text-on-primary">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactForm({ action }: { action: ContactAction }) {
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE);

  return (
    <div>
      <p className="text-[13px] leading-5 font-medium text-on-primary">
        Contact Us
      </p>

      <form action={formAction} noValidate className="mt-6">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          <Field
            id="name"
            label="Your name*"
            value={state.values.name}
            error={state.errors.name}
            required
            autoComplete="name"
          />
          <Field
            id="email"
            label="Your email*"
            value={state.values.email}
            error={state.errors.email}
            type="email"
            required
            autoComplete="email"
          />
          <Field
            id="phone"
            label="Phone number*"
            value={state.values.phone}
            error={state.errors.phone}
            type="tel"
            required
            autoComplete="tel"
          />
          <Field
            id="social"
            label="WhatsApp / LinkedIn / Instagram"
            value={state.values.social}
            error={state.errors.social}
          />
          <Field
            id="message"
            label="Your message"
            value={state.values.message}
            error={state.errors.message}
            multiline
            className="sm:col-span-2"
          />
        </div>

        <p
          role="status"
          aria-live="polite"
          className="mt-4 min-h-5 text-[12px] leading-5 text-on-primary"
        >
          {state.message}
        </p>

        <div className="mt-6 flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={pending}
            className="flex h-[104px] w-[104px] shrink-0 items-center justify-center gap-2 rounded-full bg-on-primary text-[12px] leading-none font-medium tracking-[0.6px] text-primary uppercase transition-colors hover:bg-outline disabled:opacity-60"
          >
            {pending ? "Sending" : "Subscribe"}
            <span aria-hidden="true">&rarr;</span>
          </button>

          <p className="max-w-[200px] text-[12px] leading-[18px] text-muted-dark sm:text-right">
            Thoughtful skincare designed to bring balance and ease to every
            day.
          </p>
        </div>
      </form>
    </div>
  );
}
