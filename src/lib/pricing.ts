// Prices, payment methods and payment instructions, edited in Admin → Forms → Pricing & payment
// (stored by pricing-repo.ts). These defaults apply until an admin saves the page. Shared with the browser.

import { findCountry } from "@/lib/countries";

export type Fee = { label: string; amount: number };
export type PaymentMethod = { id: string; label: string; note: string; mark: string };
/** A visa type applicants can choose. `employment` is false when the form should skip the employment questions (e.g. a student visa). */
export type VisaTypeOption = { name: string; employment: boolean; /** Visa fee in USD, used for destinations without their own list. */ fee: number };
/** The visas offered for one destination country, each with its own visa fee in USD. */
export type CountryVisas = { country: string; visas: { name: string; fee: number }[] };

/** Air ticket booking service fee tiers in USD (excludes the airline fare). */
export type RouteFees = { sameCountry: number; sameContinent: number; europeNorthAmerica: number; other: number };

export type Pricing = {
  /** Fixed visa application fees. Government visa fees vary by destination and are not quoted here. */
  visaFees: Fee[];
  /** Visa types in the dropdown on the visa form, edited in Admin → Forms → Pricing & payment. */
  visaTypes: VisaTypeOption[];
  routeFees: RouteFees;
  /** Visa types and prices per destination country. Countries not listed use the standard `visaTypes`. */
  countryVisas: CountryVisas[];
  /** VAT / tax in percent added to the visa application total (0 = none). */
  vatRate: number;
  /** Extra service fee in USD added when the client chooses a return trip (0 = same fee as one way). */
  returnTripFee: number;
  processingTime: string;
  cvDownloadFee: number;
  /** Fee charged for every job application, in USD. 0 makes applying free. */
  applicationFee: number;
  paymentMethods: PaymentMethod[];
  /** Shown wherever someone chooses how to pay. Empty hides the box. */
  paymentInstructions: string;
};

export const defaultPricing: Pricing = {
  visaFees: [{ label: "Processing fee", amount: 50 }],
  visaTypes: [
    { name: "Visit visa", employment: true, fee: 0 },
    { name: "Business visa", employment: true, fee: 0 },
    { name: "Work visa", employment: true, fee: 0 },
    { name: "Student visa", employment: false, fee: 0 },
    { name: "Medical visa", employment: true, fee: 0 },
    { name: "Family and spousal visa", employment: true, fee: 0 },
    { name: "Tourist visa", employment: true, fee: 0 },
    { name: "Refugee and asylum visa", employment: true, fee: 0 },
  ],
  routeFees: { sameCountry: 15, sameContinent: 25, europeNorthAmerica: 45, other: 60 },
  countryVisas: [],
  vatRate: 0,
  returnTripFee: 0,
  processingTime: "15 – 20 business days",
  cvDownloadFee: 13.99,
  applicationFee: 9.99,
  paymentMethods: [
    { id: "Card", label: "Visa card", note: "Credit / Debit", mark: "VISA · MC · AMEX" },
    { id: "Skrill", label: "Skrill", note: "", mark: "SKRILL" },
    { id: "Neteller", label: "Neteller", note: "", mark: "NETELLER" },
  ],
  paymentInstructions: "",
};

/** The visas offered for a destination, with their fees: the country's own list when the admin set one, otherwise the standard list. */
export function visaTypesFor(p: Pricing, country: string): { name: string; fee: number }[] {
  const own = p.countryVisas.find((c) => c.country === country);
  if (own && own.visas.length > 0) return own.visas;
  return p.visaTypes.map((v) => ({ name: v.name, fee: v.fee }));
}

export const visaTypeNames = (p: Pricing, country: string) => visaTypesFor(p, country).map((v) => v.name);

/** Employment details are asked for every visa type except those marked otherwise (by default, a student visa). */
export const asksEmployment = (p: Pricing, visaType: string) =>
  !/student/i.test(visaType) && (p.visaTypes.find((v) => v.name === visaType)?.employment ?? true);

export function usd(amount: number) {
  return `USD ${amount.toFixed(2)}`;
}

export function feesTotal(fees: Fee[]) {
  return fees.reduce((sum, f) => sum + f.amount, 0);
}

const cents = (n: number) => Math.round(n * 100) / 100;

/** Everything charged for a visa application, in USD: the destination's visa fee, the fixed fees, the air ticket booking fee and VAT. */
export function visaQuote(p: Pricing, origin: string, destination: string, visaType: string) {
  const countryFee = visaTypesFor(p, destination).find((v) => v.name === visaType)?.fee ?? 0;
  const fixed = feesTotal(p.visaFees);
  const ticket = routeFee(p.routeFees, origin, destination);
  const subtotal = cents(countryFee + fixed + ticket);
  const vat = cents((subtotal * (p.vatRate || 0)) / 100);
  return { countryFee, fixed, ticket, subtotal, vat, total: cents(subtotal + vat) };
}

/** Air ticket booking fee for a route, by the tiers in `fees`. 0 until both countries are chosen. */
export function routeFee(fees: RouteFees, from: string, to: string) {
  if (!from || !to) return 0;
  if (from === to) return fees.sameCountry;
  const a = findCountry(from)?.continent;
  const b = findCountry(to)?.continent;
  if (a && a === b) return fees.sameContinent;
  if ((a === "Europe" && b === "North America") || (a === "North America" && b === "Europe")) return fees.europeNorthAmerica;
  return fees.other;
}

/** English text explaining the route fee tiers; translate it with these values filled in. */
export const ROUTE_FEES_NOTE = "{same} within one country · {continent} within one continent · {euna} between Europe and North America · {other} other international routes";

export function routeFeesVars(fees: RouteFees) {
  const whole = (n: number) => `USD ${Number.isInteger(n) ? n : n.toFixed(2)}`;
  return { same: whole(fees.sameCountry), continent: whole(fees.sameContinent), euna: whole(fees.europeNorthAmerica), other: whole(fees.other) };
}

/** Every admin-written string, for translation. */
export function pricingStrings(p: Pricing) {
  return [
    ...p.visaFees.map((f) => f.label),
    "Visa fee",
    "VAT",
    ...p.visaTypes.map((v) => v.name),
    p.processingTime,
    ...p.paymentMethods.flatMap((m) => [m.label, m.note]),
    p.paymentInstructions,
  ].filter(Boolean);
}
