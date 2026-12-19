"use client";

import { useActionState, useState } from "react";
import type { ActionState } from "@/app/admin/actions";
import { savePricingAction } from "@/app/admin/form-actions";
import { countryNames } from "@/lib/countries";
import { feesTotal, type Pricing } from "@/lib/pricing";
import { input, Status } from "../fields-editor";

let nextRow = 0;
const row = <T extends object>(x: T) => ({ ...x, row: nextRow++ });

const routeTiers = [
  { key: "sameCountry", label: "Within one country" },
  { key: "sameContinent", label: "Within one continent" },
  { key: "europeNorthAmerica", label: "Between Europe and North America" },
  { key: "other", label: "Any other international route" },
] as const;

export function PricingEditor({ pricing }: { pricing: Pricing }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(savePricingAction, { ok: false, message: "" });
  const [visaFees, setVisaFees] = useState(() => pricing.visaFees.map((f) => row({ label: f.label, amount: String(f.amount) })));
  const [visaTypes, setVisaTypes] = useState(() => pricing.visaTypes.map((t) => row({ name: t.name, employment: t.employment, fee: String(t.fee) })));
  const [routeFees, setRouteFees] = useState(() => Object.fromEntries(routeTiers.map((t) => [t.key, String(pricing.routeFees[t.key])])));
  const [countryVisas, setCountryVisas] = useState(() =>
    pricing.countryVisas.map((c) => row({ country: c.country, visas: c.visas.map((v) => row({ name: v.name, fee: String(v.fee) })) })),
  );
  const [vatRate, setVatRate] = useState(String(pricing.vatRate));
  const [cvDownloadFee, setCvDownloadFee] = useState(String(pricing.cvDownloadFee));
  const [applicationFee, setApplicationFee] = useState(String(pricing.applicationFee));
  const [returnTripFee, setReturnTripFee] = useState(String(pricing.returnTripFee));
  const [processingTime, setProcessingTime] = useState(pricing.processingTime);
  const [methods, setMethods] = useState(() => pricing.paymentMethods.map(row));
  const [instructions, setInstructions] = useState(pricing.paymentInstructions);
  const err = (k: string) => (state.errors?.[k] ? <p className="mt-2 text-xs text-red-600">{state.errors[k]}</p> : null);

  const payload = JSON.stringify({
    visaFees: visaFees.map(({ label, amount }) => ({ label, amount })),
    visaTypes: visaTypes.map(({ name, employment, fee }) => ({ name, employment, fee })),
    routeFees,
    countryVisas: countryVisas.map((c) => ({ country: c.country, visas: c.visas.map(({ name, fee }) => ({ name, fee })) })),
    vatRate,
    cvDownloadFee,
    applicationFee,
    returnTripFee,
    processingTime,
    paymentMethods: methods.map(({ id, label, note, mark }) => ({ id, label, note, mark })),
    paymentInstructions: instructions,
  });
  const visaTotal = feesTotal(visaFees.map((f) => ({ label: f.label, amount: Number(f.amount) || 0 })));

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="pricing" value={payload} />

      <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="font-bold text-brand-dark">Visa application fees</h2>
        <p className="mt-1 text-sm text-slate-500">Fixed fees in USD on every visa application. The air ticket booking fee for the route is added on top.</p>
        <div className="mt-4 space-y-2">
          {visaFees.map((f) => (
            <div key={f.row} className="flex gap-2">
              <input
                aria-label="Fee name"
                value={f.label}
                onChange={(e) => setVisaFees((all) => all.map((x) => (x.row === f.row ? { ...x, label: e.target.value } : x)))}
                placeholder="e.g. Processing fee"
                className={input}
              />
              <input
                aria-label="Amount in USD"
                type="number"
                min="0"
                step="0.01"
                value={f.amount}
                onChange={(e) => setVisaFees((all) => all.map((x) => (x.row === f.row ? { ...x, amount: e.target.value } : x)))}
                placeholder="USD"
                className={`${input} w-32 shrink-0`}
              />
              <button type="button" onClick={() => setVisaFees((all) => all.filter((x) => x.row !== f.row))} className="shrink-0 rounded-md px-2 text-sm font-medium text-red-600 hover:bg-red-50">
                Remove
              </button>
            </div>
          ))}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => setVisaFees((all) => [...all, row({ label: "", amount: "" })])}
              className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand ring-1 ring-brand hover:bg-brand hover:text-white"
            >
              + Add fee
            </button>
            <p className="text-sm font-semibold text-brand-dark">Visa fees total: USD {visaTotal.toFixed(2)}</p>
          </div>
          {err("visaFees")}
        </div>
        <label className="mt-5 block text-sm font-medium">
          Typical processing time
          <input value={processingTime} onChange={(e) => setProcessingTime(e.target.value)} placeholder="e.g. 15 – 20 business days" className={`${input} mt-1`} />
        </label>
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="font-bold text-brand-dark">Visas and prices by destination country</h2>
        <p className="mt-1 text-sm text-slate-500">
          Every country has its own visas and prices. When an applicant picks a destination, the visa dropdown shows exactly the visas listed here for that
          country, with their prices. Countries you don&apos;t list use the standard visa types below. VAT is added to the total at checkout.
        </p>
        <div className="mt-4 space-y-4">
          {countryVisas.map((c) => (
            <div key={c.row} className="rounded-xl border border-slate-200 p-4">
              <div className="flex gap-2">
                <select
                  aria-label="Destination country"
                  value={c.country}
                  onChange={(e) => setCountryVisas((all) => all.map((x) => (x.row === c.row ? { ...x, country: e.target.value } : x)))}
                  className={input}
                >
                  <option value="">Choose a country</option>
                  {countryNames.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                <button type="button" onClick={() => setCountryVisas((all) => all.filter((x) => x.row !== c.row))} className="shrink-0 rounded-md px-2 text-sm font-medium text-red-600 hover:bg-red-50">
                  Remove country
                </button>
              </div>
              <div className="mt-3 space-y-2">
                {c.visas.map((v) => (
                  <div key={v.row} className="flex gap-2">
                    <input
                      aria-label="Visa name"
                      value={v.name}
                      onChange={(e) =>
                        setCountryVisas((all) => all.map((x) => (x.row === c.row ? { ...x, visas: x.visas.map((y) => (y.row === v.row ? { ...y, name: e.target.value } : y)) } : x)))
                      }
                      placeholder="e.g. Tourist visa"
                      className={`${input} flex-1`}
                    />
                    <input
                      aria-label="Visa fee in USD"
                      type="number"
                      min="0"
                      step="0.01"
                      value={v.fee}
                      onChange={(e) =>
                        setCountryVisas((all) => all.map((x) => (x.row === c.row ? { ...x, visas: x.visas.map((y) => (y.row === v.row ? { ...y, fee: e.target.value } : y)) } : x)))
                      }
                      placeholder="USD"
                      className={`${input} w-28 shrink-0`}
                    />
                    <button
                      type="button"
                      onClick={() => setCountryVisas((all) => all.map((x) => (x.row === c.row ? { ...x, visas: x.visas.filter((y) => y.row !== v.row) } : x)))}
                      className="shrink-0 rounded-md px-2 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setCountryVisas((all) => all.map((x) => (x.row === c.row ? { ...x, visas: [...x.visas, row({ name: "", fee: "0" })] } : x)))}
                  className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand ring-1 ring-brand hover:bg-brand hover:text-white"
                >
                  + Add visa
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setCountryVisas((all) => [...all, row({ country: "", visas: visaTypes.filter((t) => t.name.trim()).map((t) => row({ name: t.name, fee: t.fee })) })])
            }
            className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand ring-1 ring-brand hover:bg-brand hover:text-white"
          >
            + Add country (starts with the standard visas)
          </button>
          {err("countryVisas")}
        </div>
        <label className="mt-5 block max-w-xs text-sm font-medium">
          VAT / tax on visa applications (%)
          <input type="number" min="0" max="100" step="0.01" value={vatRate} onChange={(e) => setVatRate(e.target.value)} className={`${input} mt-1`} />
          {err("vatRate")}
        </label>
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="font-bold text-brand-dark">Visa types</h2>
        <p className="mt-1 text-sm text-slate-500">
          The standard visas and their fee in USD, used for every destination country that has no list of its own above. Untick
          &quot;Asks employment details&quot; for types where applicants shouldn&apos;t be asked about their job, such as a student visa. Past
          applications keep the type they were submitted with.
        </p>
        <div className="mt-4 space-y-2">
          {visaTypes.map((t, i) => (
            <div key={t.row} className="flex flex-wrap items-center gap-2">
              <input
                aria-label="Visa type"
                value={t.name}
                onChange={(e) => setVisaTypes((all) => all.map((x) => (x.row === t.row ? { ...x, name: e.target.value } : x)))}
                placeholder="e.g. Work visa"
                className={`${input} min-w-48 flex-1`}
              />
              <input
                aria-label="Standard visa fee in USD"
                type="number"
                min="0"
                step="0.01"
                value={t.fee}
                onChange={(e) => setVisaTypes((all) => all.map((x) => (x.row === t.row ? { ...x, fee: e.target.value } : x)))}
                placeholder="USD"
                className={`${input} w-28 shrink-0`}
              />
              <label className="flex shrink-0 items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={t.employment}
                  onChange={(e) => setVisaTypes((all) => all.map((x) => (x.row === t.row ? { ...x, employment: e.target.checked } : x)))}
                />
                Asks employment details
              </label>
              <button
                type="button"
                disabled={i === 0}
                aria-label="Move up"
                onClick={() => setVisaTypes((all) => all.map((x, j) => (j === i - 1 ? all[i] : j === i ? all[i - 1] : x)))}
                className="shrink-0 rounded-md px-2 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-30"
              >
                ↑
              </button>
              <button
                type="button"
                disabled={i === visaTypes.length - 1}
                aria-label="Move down"
                onClick={() => setVisaTypes((all) => all.map((x, j) => (j === i + 1 ? all[i] : j === i ? all[i + 1] : x)))}
                className="shrink-0 rounded-md px-2 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-30"
              >
                ↓
              </button>
              <button type="button" onClick={() => setVisaTypes((all) => all.filter((x) => x.row !== t.row))} className="shrink-0 rounded-md px-2 text-sm font-medium text-red-600 hover:bg-red-50">
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setVisaTypes((all) => [...all, row({ name: "", employment: true, fee: "0" })])}
            className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand ring-1 ring-brand hover:bg-brand hover:text-white"
          >
            + Add visa type
          </button>
          {err("visaTypes")}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="font-bold text-brand-dark">Air ticket booking fees</h2>
        <p className="mt-1 text-sm text-slate-500">Service fee in USD by route, quoted on the air ticket form and added to visa applications. The airline fare is quoted separately.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {routeTiers.map((t) => (
            <label key={t.key} className="text-sm font-medium">
              {t.label}
              <input
                type="number"
                min="0"
                step="0.01"
                value={routeFees[t.key]}
                onChange={(e) => setRouteFees((all) => ({ ...all, [t.key]: e.target.value }))}
                className={`${input} mt-1`}
              />
            </label>
          ))}
        </div>
        {err("routeFees")}
        <label className="mt-4 block max-w-xs text-sm font-medium">
          Extra fee for a return trip (USD)
          <input type="number" min="0" step="0.01" value={returnTripFee} onChange={(e) => setReturnTripFee(e.target.value)} className={`${input} mt-1`} />
        </label>
        <p className="mt-2 text-sm text-slate-500">Added to the route fee when the client chooses &ldquo;Return&rdquo;. Enter 0 to charge the same as one way.</p>
        {err("returnTripFee")}
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="font-bold text-brand-dark">CV maker</h2>
        <label className="mt-3 block max-w-xs text-sm font-medium">
          PDF download price (USD)
          <input type="number" min="0" step="0.01" value={cvDownloadFee} onChange={(e) => setCvDownloadFee(e.target.value)} className={`${input} mt-1`} />
        </label>
        {err("cvDownloadFee")}
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="font-bold text-brand-dark">Job applications</h2>
        <label className="mt-3 block max-w-xs text-sm font-medium">
          Application fee (USD)
          <input type="number" min="0" step="0.01" value={applicationFee} onChange={(e) => setApplicationFee(e.target.value)} className={`${input} mt-1`} />
        </label>
        <p className="mt-2 text-sm text-slate-500">Charged online with Paystack when someone applies for a job. Enter 0 to make applying free.</p>
        {err("applicationFee")}
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="font-bold text-brand-dark">Payment methods</h2>
        <p className="mt-1 text-sm text-slate-500">The choices applicants pick from on the visa form, CV download and your own forms.</p>
        <div className="mt-4 space-y-2">
          {methods.map((m) => (
            <div key={m.row} className="grid gap-2 sm:grid-cols-[1fr_1fr_160px_auto]">
              <input
                aria-label="Name"
                value={m.label}
                onChange={(e) => setMethods((all) => all.map((x) => (x.row === m.row ? { ...x, label: e.target.value } : x)))}
                placeholder="Name, e.g. Bank transfer"
                className={input}
              />
              <input
                aria-label="Note"
                value={m.note}
                onChange={(e) => setMethods((all) => all.map((x) => (x.row === m.row ? { ...x, note: e.target.value } : x)))}
                placeholder="Note (optional)"
                className={input}
              />
              <input
                aria-label="Badge"
                value={m.mark}
                onChange={(e) => setMethods((all) => all.map((x) => (x.row === m.row ? { ...x, mark: e.target.value } : x)))}
                placeholder="Badge, e.g. SWIFT"
                className={input}
              />
              <button type="button" onClick={() => setMethods((all) => all.filter((x) => x.row !== m.row))} className="rounded-md px-2 text-sm font-medium text-red-600 hover:bg-red-50">
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => setMethods((all) => [...all, row({ id: "", label: "", note: "", mark: "" })])}
            className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand ring-1 ring-brand hover:bg-brand hover:text-white"
          >
            + Add payment method
          </button>
          {err("paymentMethods")}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
        <h2 className="font-bold text-brand-dark">Payment instructions</h2>
        <p className="mt-1 text-sm text-slate-500">
          Shown on the visa payment step, the air ticket form, the CV download and your own forms (unless a form has its own). For example bank details or how payment links work. Leave empty to hide.
        </p>
        <textarea
          rows={6}
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          placeholder={"After we review your application we'll email you a secure payment link.\nBank transfer: Bridge Careers Global, account 0000000, reference = your full name."}
          className={`${input} mt-3`}
        />
      </section>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending} className="rounded-full bg-brand px-8 py-2.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-60">
          {pending ? "Saving…" : "Save pricing"}
        </button>
        <Status state={state} />
      </div>
      {state.errors && Object.keys(state.errors).length > 0 && (
        <ul className="space-y-1 rounded-xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-200">
          {Object.values(state.errors).map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}
    </form>
  );
}
