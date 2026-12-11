"use client";

import { startTransition, useActionState, useEffect, useState } from "react";
import { submitTicketRequest, type FormState } from "@/app/actions";
import { Icon } from "@/components/icon";
import { CardHeading, CustomFields, Field, FileBox, makeL, PaymentInstructions, Select, shrinkImage, SummaryRow, TextArea, TextInput } from "@/components/visa/form-parts";
import { countryNames } from "@/lib/countries";
import { CUSTOM_FILE_TYPES, isRequired, shown, type FormLayout } from "@/lib/forms";
import { routeFee, type Pricing } from "@/lib/pricing";
import { dialOptions } from "@/lib/countries";
import { DOC_ACCEPT, DOC_TYPES, genders, MAX_UPLOAD_BYTES, passengerFields, travelClasses, usd } from "@/lib/visa";

const today = () => new Date().toISOString().slice(0, 10);

export function TicketForm({ labels, layout, pricing }: { labels: Record<string, string>; layout: FormLayout; pricing: Pricing }) {
  const L = makeL(labels);
  const [state, formAction, pending] = useActionState<FormState, FormData>(submitTicketRequest, { ok: false, message: "" });

  // The request is held until it is paid: go straight to the secure Paystack page.
  useEffect(() => {
    if (state.ok && state.redirect) window.location.assign(state.redirect);
  }, [state.ok, state.redirect]);
  const [v, setV] = useState<Record<string, string>>(() => ({
    from: "",
    to: "",
    tripType: "one-way",
    departDate: "",
    returnDate: "",
    passengers: "1",
    travelClass: travelClasses[0],
    email: "",
    phoneCountry: "",
    phone: "",
    homeAddress: "",
    stayAddress: "",
    notes: "",
    ...Object.fromEntries(Array.from({ length: 9 }, (_, i) => passengerFields.map((f) => [`p${i + 1}_${f}`, ""])).flat()),
    ...Object.fromEntries(layout.custom.map((c) => [c.key, ""])),
  }));
  // Uploads: the passport ("passportFile") and any custom file fields.
  const [codes, setCodes] = useState({ from: "", to: "" });
  const fareLinks = (() => {
    const f = codes.from.trim().toUpperCase();
    const t = codes.to.trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(f) || !/^[A-Z]{3}$/.test(t)) return null;
    const ret = v.tripType === "return" && v.returnDate;
    const sky = (d: string) => d.slice(2, 4) + d.slice(5, 7) + d.slice(8, 10);
    const adults = Math.max(1, Number(v.passengers) || 1);
    const business = /business|first/i.test(v.travelClass);
    const date = v.departDate;
    const skyscanner =
      `https://www.skyscanner.net/transport/flights/${f.toLowerCase()}/${t.toLowerCase()}/` +
      (date ? `${sky(date)}/` : "") + (date && ret ? `${sky(v.returnDate)}/` : "") +
      `?adultsv2=${adults}&cabinclass=${business ? "business" : "economy"}&rtn=${ret ? 1 : 0}`;
    const trip =
      `https://www.trip.com/flights/showfarefirst?dcity=${f.toLowerCase()}&acity=${t.toLowerCase()}` +
      (date ? `&ddate=${date}` : "") + (ret ? `&rdate=${v.returnDate}` : "") +
      `&triptype=${ret ? "rt" : "ow"}&class=${business ? "c" : "y"}&quantity=${adults}`;
    return { skyscanner, trip };
  })();
  const [files, setFiles] = useState<Record<string, File | undefined>>({});
  const [fileErrors, setFileErrors] = useState<Record<string, string>>({});
  const set = (key: string) => (value: string) => setV((s) => ({ ...s, [key]: value }));
  const errors: Record<string, string> = { ...state.errors, ...fileErrors };
  const show = (key: string) => shown(layout, key);
  const req = (key: string) => isRequired(layout, key);

  async function pickFile(key: string, file: File | undefined, types: string[], typeError: string) {
    setFileErrors((e) => {
      const next = { ...e };
      delete next[key];
      return next;
    });
    if (!file) return setFiles((f) => ({ ...f, [key]: undefined }));
    if (!types.includes(file.type)) return setFileErrors((e) => ({ ...e, [key]: L(typeError) }));
    const small = await shrinkImage(file);
    if (small.size > MAX_UPLOAD_BYTES) return setFileErrors((e) => ({ ...e, [key]: L("Please upload a file under 4 MB.") }));
    setFiles((f) => ({ ...f, [key]: small }));
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const missing: Record<string, string> = {};
    if (req("passportFile") && !files.passportFile) missing.passportFile = L("Please upload this document.");
    if (isReturn && show("returnDate") && !v.returnDate) missing.returnDate = L("Choose a return date for a return trip.");
    for (const c of layout.custom) if (c.type === "file" && c.required && !files[c.key]) missing[c.key] = L("Please upload this document.");
    const size = Object.values(files).reduce((sum, f) => sum + (f?.size ?? 0), 0);
    const first = Object.keys(missing)[0];
    if (first) {
      setFileErrors((e) => ({ ...e, ...missing }));
      document.getElementById(first)?.focus();
      return;
    }
    if (size > MAX_UPLOAD_BYTES) {
      const key = Object.keys(files).find((k) => files[k]) ?? "passportFile";
      setFileErrors((e) => ({ ...e, [key]: L("Your files are too large together. Please upload files under 4 MB in total.") }));
      return;
    }
    const fd = new FormData(e.currentTarget);
    for (const [k, f] of Object.entries(files)) if (f) fd.set(k, f);
    startTransition(() => formAction(fd));
  }
  const isReturn = v.tripType === "return";
  const baseFee = routeFee(pricing.routeFees, v.from, v.to);
  const fee = baseFee ? baseFee + (isReturn ? pricing.returnTripFee : 0) : 0;
  const countryOptions = countryNames.map((c) => ({ value: c, label: L(c) }));

  if (state.ok) {
    return (
      <div role="status" className="rounded-2xl bg-white p-8 text-center ring-1 ring-slate-200 sm:p-12">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Icon name="check" className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-2xl font-bold text-brand-dark">{L("Request received")}</h2>
        <p className="mt-3 text-slate-600">{state.message}</p>
        {state.redirect && (
          <a href={state.redirect} className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">
            {L("Continue to payment")}
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start">
      <form onSubmit={submit} noValidate className="min-w-0 rounded-2xl bg-white p-5 ring-1 ring-slate-200 sm:p-8">
        <CardHeading
          icon={<Icon name="plane" className="h-5 w-5" />}
          title={L("Tell us about your journey")}
          text={L("We will use these details to prepare a booking request.")}
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field id="from" label={L("Departure country")} required={req("from")} error={errors.from}>
            <Select id="from" value={v.from} onChange={set("from")} error={errors.from} placeholder={L("Select departure country")} options={countryOptions} />
          </Field>
          <Field id="to" label={L("Destination")} required={req("to")} error={errors.to}>
            <Select id="to" value={v.to} onChange={set("to")} error={errors.to} placeholder={L("Select destination")} options={countryOptions} />
          </Field>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 text-sm font-medium text-slate-700">{L("Trip type")}</legend>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "one-way", label: L("One way") },
                { value: "return", label: L("Return") },
              ].map((o) => (
                <label
                  key={o.value}
                  className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold ring-1 ${
                    v.tripType === o.value ? "bg-brand text-white ring-brand" : "bg-white text-slate-700 ring-slate-300 hover:ring-brand"
                  }`}
                >
                  <input
                    type="radio"
                    name="tripType"
                    value={o.value}
                    checked={v.tripType === o.value}
                    onChange={() => setV((s) => ({ ...s, tripType: o.value, ...(o.value === "one-way" ? { returnDate: "" } : {}) }))}
                    className="sr-only"
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
          {show("departDate") && (
            <Field id="departDate" label={L("Departure date")} required={req("departDate")} error={errors.departDate}>
              <TextInput id="departDate" type="date" min={today()} value={v.departDate} onChange={set("departDate")} error={errors.departDate} />
            </Field>
          )}
          {isReturn && show("returnDate") && (
            <Field id="returnDate" label={L("Return date")} required error={errors.returnDate}>
              <TextInput id="returnDate" type="date" min={v.departDate || today()} value={v.returnDate} onChange={set("returnDate")} error={errors.returnDate} />
            </Field>
          )}
          {show("passengers") && (
            <Field id="passengers" label={L("Passengers")} required={req("passengers")} error={errors.passengers}>
              <Select id="passengers" value={v.passengers} onChange={set("passengers")} error={errors.passengers} options={["1", "2", "3", "4", "5", "6", "7", "8", "9"]} />
            </Field>
          )}
          {show("travelClass") && (
            <Field id="travelClass" label={L("Travel class")} required={req("travelClass")} error={errors.travelClass}>
              <Select
                id="travelClass"
                value={v.travelClass}
                onChange={set("travelClass")}
                error={errors.travelClass}
                options={travelClasses.map((c) => ({ value: c, label: L(c) }))}
              />
            </Field>
          )}
          <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:col-span-2">
            <p className="text-sm font-semibold text-slate-800">{L("Compare live fares (optional)")}</p>
            <p className="mt-1 text-xs text-slate-600">{L("Enter the 3-letter airport or city codes (for example NBO, LHR, DXB) to see current prices on Skyscanner and Trip.com, then tell us the fare you prefer in the notes.")}</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <input aria-label={L("From airport code")} placeholder={L("From (e.g. NBO)")} maxLength={3} value={codes.from} onChange={(e) => setCodes((c) => ({ ...c, from: e.target.value.replace(/[^a-zA-Z]/g, "") }))} className="rounded-lg px-3 py-2 text-sm uppercase ring-1 ring-slate-300" />
              <input aria-label={L("To airport code")} placeholder={L("To (e.g. LHR)")} maxLength={3} value={codes.to} onChange={(e) => setCodes((c) => ({ ...c, to: e.target.value.replace(/[^a-zA-Z]/g, "") }))} className="rounded-lg px-3 py-2 text-sm uppercase ring-1 ring-slate-300" />
            </div>
            {fareLinks && (
              <div className="mt-3 flex flex-wrap gap-3 text-sm font-semibold">
                <a href={fareLinks.skyscanner} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-4 py-2 text-brand ring-1 ring-brand hover:bg-brand hover:text-white">Skyscanner</a>
                <a href={fareLinks.trip} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-white px-4 py-2 text-brand ring-1 ring-brand hover:bg-brand hover:text-white">Trip.com</a>
              </div>
            )}
          </div>
          {show("passengerDetails") &&
            Array.from({ length: Number(v.passengers) || 1 }, (_, n) => {
              const i = n + 1;
              const k = (f: string) => `p${i}_${f}`;
              return (
                <fieldset key={i} className="grid gap-4 rounded-xl border border-slate-200 p-4 sm:col-span-2 sm:grid-cols-2">
                  <legend className="px-2 text-sm font-bold text-brand-dark">
                    {L("Passenger")} {i}
                  </legend>
                  <Field id={k("name")} label={L("Full name (exactly as in passport)")} required error={errors[k("name")]} className="sm:col-span-2">
                    <TextInput id={k("name")} value={v[k("name")]} onChange={set(k("name"))} error={errors[k("name")]} autoComplete="off" />
                  </Field>
                  <Field id={k("birthDate")} label={L("Date of birth")} required error={errors[k("birthDate")]}>
                    <TextInput id={k("birthDate")} type="date" max={today()} value={v[k("birthDate")]} onChange={set(k("birthDate"))} error={errors[k("birthDate")]} />
                  </Field>
                  <Field id={k("gender")} label={L("Gender")} required error={errors[k("gender")]}>
                    <Select id={k("gender")} value={v[k("gender")]} onChange={set(k("gender"))} error={errors[k("gender")]} placeholder={L("Select gender")} options={genders.map((g) => ({ value: g, label: L(g) }))} />
                  </Field>
                  <Field id={k("nationality")} label={L("Nationality")} required error={errors[k("nationality")]}>
                    <Select id={k("nationality")} value={v[k("nationality")]} onChange={set(k("nationality"))} error={errors[k("nationality")]} placeholder={L("Select nationality")} options={countryOptions} />
                  </Field>
                  <Field id={k("passportCountry")} label={L("Passport country")} required error={errors[k("passportCountry")]}>
                    <Select id={k("passportCountry")} value={v[k("passportCountry")]} onChange={set(k("passportCountry"))} error={errors[k("passportCountry")]} placeholder={L("Select passport country")} options={countryOptions} />
                  </Field>
                  <Field id={k("passportNumber")} label={L("Passport number")} required error={errors[k("passportNumber")]}>
                    <TextInput id={k("passportNumber")} value={v[k("passportNumber")]} onChange={set(k("passportNumber"))} error={errors[k("passportNumber")]} autoComplete="off" />
                  </Field>
                  <Field id={k("passportExpiry")} label={L("Passport expiry date")} required error={errors[k("passportExpiry")]}>
                    <TextInput id={k("passportExpiry")} type="date" min={today()} value={v[k("passportExpiry")]} onChange={set(k("passportExpiry"))} error={errors[k("passportExpiry")]} />
                  </Field>
                </fieldset>
              );
            })}
          {show("email") && (
            <Field id="email" label={L("Email address")} required={req("email")} error={errors.email} className="sm:col-span-2">
              <TextInput id="email" type="email" value={v.email} onChange={set("email")} error={errors.email} placeholder="name@example.com" autoComplete="email" />
            </Field>
          )}
          {show("phone") && (
            <div>
              <p className="text-sm font-medium text-slate-800">
                {L("Phone number")}
                {req("phone") && <span className="text-brand"> *</span>}
              </p>
              <div className="mt-1.5 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2">
                <label htmlFor="phoneCountry" className="sr-only">{L("Country code")}</label>
                <Select id="phoneCountry" value={v.phoneCountry} onChange={set("phoneCountry")} error={errors.phoneCountry} placeholder={L("Code")} options={dialOptions} />
                <label htmlFor="phone" className="sr-only">{L("Phone number")}</label>
                <TextInput id="phone" type="tel" value={v.phone} onChange={set("phone")} error={errors.phone} placeholder={L("Enter phone number")} autoComplete="tel-national" />
              </div>
              {(errors.phoneCountry || errors.phone) && <p className="mt-1.5 text-sm text-red-600">{errors.phoneCountry || errors.phone}</p>}
            </div>
          )}
          {show("homeAddress") && (
            <Field id="homeAddress" label={L("Home address")} required={req("homeAddress")} error={errors.homeAddress}>
              <TextInput id="homeAddress" value={v.homeAddress} onChange={set("homeAddress")} error={errors.homeAddress} autoComplete="street-address" />
            </Field>
          )}
          {show("stayAddress") && (
            <Field id="stayAddress" label={L("Address where you will stay at the destination (hotel / host)")} required={req("stayAddress")} error={errors.stayAddress} className="sm:col-span-2">
              <TextInput id="stayAddress" value={v.stayAddress} onChange={set("stayAddress")} error={errors.stayAddress} />
            </Field>
          )}
          {show("passportFile") && (
            <FileBox
              id="passportFile"
              label={L("Travelling passport (bio page)")}
              required={req("passportFile")}
              file={files.passportFile}
              error={errors.passportFile}
              accept={DOC_ACCEPT}
              onPick={(f) => void pickFile("passportFile", f, DOC_TYPES, "Upload a PDF, JPG, PNG or WebP file.")}
              L={L}
            />
          )}
          {show("notes") && (
            <Field id="notes" label={L("Additional notes")} required={req("notes")} error={errors.notes} className="sm:col-span-2">
              <TextArea id="notes" value={v.notes} onChange={set("notes")} placeholder={L("Preferred airlines, flexible dates, baggage needs…")} />
            </Field>
          )}
        </div>

        {layout.custom.length > 0 && (
          <div className="mt-4">
            <CustomFields
              fields={layout.custom}
              values={v}
              onChange={set}
              files={files}
              onFile={(key, f) => void pickFile(key, f, CUSTOM_FILE_TYPES, "Upload a PDF, Word, JPG, PNG or WebP file.")}
              errors={errors}
              L={L}
            />
          </div>
        )}

        {state.message && !state.ok && (
          <p role="alert" className="mt-6 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {state.message}
          </p>
        )}

        <div className="mt-8 border-t border-slate-100 pt-6">
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
          >
            {pending ? L("Sending…") : fee > 0 ? L("Pay and request flight options") : L("Request flight options")} →
          </button>
        </div>
      </form>

      <aside className="space-y-4 lg:sticky lg:top-28">
        <div className="rounded-2xl border-t-4 border-brand bg-white p-6 ring-1 ring-slate-200">
          <h2 className="flex items-center gap-2 font-bold text-brand-dark">
            <Icon name="search" className="h-5 w-5 text-brand" />
            {L("Booking estimate")}
          </h2>
          <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-y border-slate-100 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{L("From")}</p>
              <p className="mt-1 font-semibold text-brand-dark">{v.from ? L(v.from) : L("Select origin")}</p>
            </div>
            <span aria-hidden="true" className="text-slate-400">→</span>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{L("To")}</p>
              <p className="mt-1 font-semibold text-brand-dark">{v.to ? L(v.to) : L("Select destination")}</p>
            </div>
          </div>
          <dl className="mt-2 divide-y divide-slate-100">
            {show("passengers") && <SummaryRow label={L("Passengers")} value={v.passengers} />}
            {show("travelClass") && <SummaryRow label={L("Travel class")} value={L(v.travelClass)} />}
            <SummaryRow label={L("Trip")} value={isReturn ? L("Return") : L("One way")} />
            <SummaryRow label={L("Booking service fee")} value={fee ? usd(fee) : "—"} strong />
          </dl>
          <p className="mt-4 text-xs text-slate-500">
            {L("Airline fare, taxes, baggage, seat charges and any applicable booking fees will be quoted after we review your route and travel preferences.")}
          </p>
        </div>
        {pricing.paymentInstructions.trim() && (
          <div className="rounded-2xl bg-white ring-1 ring-slate-200 [&>div]:ring-0">
            <PaymentInstructions text={pricing.paymentInstructions} L={L} />
          </div>
        )}
        <div className="rounded-2xl bg-brand-dark p-6 text-white">
          <h2 className="font-bold">{L("What happens next?")}</h2>
          <p className="mt-1 text-sm text-white/80">
            {L("We review your request, compare available options and contact you before any ticket purchase is made.")}
          </p>
        </div>
      </aside>
    </div>
  );
}
