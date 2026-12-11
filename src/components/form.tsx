"use client";

import { useActionState, useEffect, useState } from "react";
import type { FormState } from "@/app/actions";
import { dialOptions } from "@/lib/countries";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "date" | "file" | "textarea" | "select" | "section" | "phone" | "checkbox";
  required?: boolean;
  options?: (string | { value: string; label: string })[];
  placeholder?: string;
  accept?: string;
  defaultValue?: string;
  hint?: string;
  full?: boolean; // span both columns
  /** A file field that turns every upload away and sends the applicant somewhere else instead. */
  /** A link shown beside the label, e.g. to the page where the applicant gets what this field asks for. */
  link?: { href: string; label: string };
  /** Pre-fills an empty field from this browser's localStorage key. */
  storageKey?: string;
  reject?: { message: string; href: string; linkLabel: string };
};

export const inputClass =
  "mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

export function Form({
  action,
  fields,
  submitLabel,
  hidden,
  ui = { submitted: "Submitted", sending: "Sending…", select: "Select…" },
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  fields: Field[];
  submitLabel: string;
  hidden?: Record<string, string>;
  ui?: { submitted: string; sending: string; select: string; pay?: string; code?: string };
}) {
  const [state, formAction, pending] = useActionState(action, { ok: false, message: "" });
  const storageFields = fields.filter((f) => f.storageKey);
  useEffect(() => {
    for (const f of storageFields) {
      try {
        const el = document.getElementById(`f-${f.name}`) as HTMLInputElement | null;
        const saved = localStorage.getItem(f.storageKey!);
        if (el && !el.value && saved) el.value = saved;
      } catch {
        // Storage unavailable: the applicant types the value in.
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const [turnedAway, setTurnedAway] = useState<Record<string, boolean>>({});

  // After a fee-based form is saved, go straight to the secure payment page.
  useEffect(() => {
    if (state.ok && state.redirect) window.location.assign(state.redirect);
  }, [state.ok, state.redirect]);

  if (state.ok) {
    return (
      <div role="status" className="rounded-2xl bg-emerald-50 p-8 text-emerald-900 ring-1 ring-emerald-200">
        <p className="text-lg font-semibold">{ui.submitted}</p>
        <p className="mt-2">{state.message}</p>
        {state.redirect && (
          <a href={state.redirect} className="mt-4 inline-block rounded-full bg-brand px-6 py-2.5 font-semibold text-white hover:bg-brand-dark">
            {ui.pay ?? "Continue to payment"}
          </a>
        )}
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-5 sm:grid-cols-2" noValidate>
      {hidden &&
        Object.entries(hidden).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}

      {fields.map((field) => {
        if (field.type === "section") return <SectionHeading key={field.name} title={field.label} text={field.hint} />;
        const id = `f-${field.name}`;
        const error = state.errors?.[field.name];
        const common = {
          id,
          name: field.name,
          required: field.required,
          placeholder: field.placeholder,
          defaultValue: field.defaultValue,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-error` : field.hint ? `${id}-hint` : undefined,
          className: `${inputClass} ${error ? "border-red-500" : ""}`,
        };

        if (field.type === "checkbox") {
          return (
            <div key={field.name} className="sm:col-span-2">
              <label className={`flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-800 ring-1 ${error ? "ring-red-400" : "ring-slate-200"}`}>
                <input id={id} type="checkbox" name={field.name} value="yes" aria-invalid={error ? true : undefined} className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand)]" />
                <span>
                  {field.label}
                  {field.required && <span className="text-red-600"> *</span>}
                </span>
              </label>
              {error && <p className="mt-1.5 text-sm text-red-600">{error}</p>}
            </div>
          );
        }
        return (
          <div key={field.name} className={field.full || field.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="text-sm font-medium text-slate-800">
              {field.label}
              {field.required && <span className="text-red-600"> *</span>}
            </label>
            {field.link && (
              <a href={field.link.href} className="ml-3 text-sm font-semibold text-brand underline">
                {field.link.label} →
              </a>
            )}
            {field.type === "textarea" ? (
              <textarea rows={5} {...common} />
            ) : field.type === "select" ? (
              <select {...common}>
                <option value="">{ui.select}</option>
                {field.options?.map((o) => {
                  const opt = typeof o === "string" ? { value: o, label: o } : o;
                  return (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  );
                })}
              </select>
            ) : field.type === "phone" ? (
              <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
                <select
                  name={`${field.name}Country`}
                  aria-label="Country code"
                  required={field.required}
                  defaultValue=""
                  className={`${inputClass} ${state.errors?.[`${field.name}Country`] ? "border-red-500" : ""}`}
                >
                  <option value="">{ui.code ?? "Code"}</option>
                  {dialOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <input type="tel" autoComplete="tel-national" {...common} />
              </div>
            ) : field.type === "file" ? (
              <input
                {...common}
                defaultValue={undefined}
                type="file"
                accept={field.accept}
                onChange={
                  field.reject
                    ? (e) => {
                        const has = (e.currentTarget.files?.length ?? 0) > 0;
                        if (has) e.currentTarget.value = "";
                        setTurnedAway((t) => ({ ...t, [field.name]: has }));
                      }
                    : undefined
                }
                className={`${common.className} file:mr-3 file:rounded-md file:border-0 file:bg-brand/10 file:px-3 file:py-1 file:text-sm file:font-semibold file:text-brand`}
              />
            ) : (
              <input type={field.type ?? "text"} {...common} />
            )}
            {field.reject && (turnedAway[field.name] || error) && (
              <div role="alert" className="mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200">
                {field.reject.message}{" "}
                <a href={field.reject.href} className="font-semibold text-brand underline">
                  {field.reject.linkLabel} →
                </a>
              </div>
            )}
            {field.hint && !error && (
              <p id={`${id}-hint`} className="mt-1.5 text-xs text-slate-500">
                {field.hint}
              </p>
            )}
            {field.type === "phone" && state.errors?.[`${field.name}Country`] && !error && (
              <p className="mt-1.5 text-sm text-red-600">{state.errors[`${field.name}Country`]}</p>
            )}
            {error && !field.reject && (
              <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="sm:col-span-2">
        {state.message && !state.ok && (
          <p role="alert" className="mb-4 text-sm font-medium text-red-600">
            {state.message}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
        >
          {pending ? ui.sending : submitLabel}
        </button>
      </div>
    </form>
  );
}

/** A heading that starts a new group of fields. */
export function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="border-b border-slate-200 pb-2 pt-3 sm:col-span-2">
      <h3 className="text-lg font-bold text-brand-dark">{title}</h3>
      {text && <p className="mt-1 text-sm text-slate-600">{text}</p>}
    </div>
  );
}
