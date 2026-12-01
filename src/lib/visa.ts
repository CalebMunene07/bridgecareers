// Visa application and air ticket booking: destinations, roles and form options.
// Prices, payment methods and payment instructions are edited in Admin → Forms → Pricing & payment (see pricing.ts).

import { countryNames } from "@/lib/countries";

export { asksEmployment, usd, visaTypeNames } from "@/lib/pricing";

/** Destinations an applicant can apply to: every country. */
export const destinationNames = countryNames;

// Visa types are edited in Admin → Forms → Pricing & payment (see pricing.ts).
/** Employment details asked for every visa type that isn't marked "skips employment questions". */
export const employmentFields = ["employment", "occupation", "employer", "income"];
export const applicantCounts = ["1", "2", "3", "4+"];
export const genders = ["Female", "Male", "Non-binary", "Prefer not to say"];
export const employmentStatuses = ["Employed", "Self-employed", "Between roles", "Retired"];
export const travelClasses = ["Economy", "Premium economy", "Business"];
/** Supporting documents for a visa application. Images or PDFs, MAX_UPLOAD_BYTES in total (photos are shrunk in the browser first). */
export const visaDocuments = [
  { key: "passport", label: "Passport bio page", required: true },
  { key: "certificates", label: "Relevant certificates", required: false },
  { key: "photo", label: "Passport-sized photograph", required: true },
] as const;

export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
export const DOC_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
export const DOC_ACCEPT = ".pdf,.jpg,.jpeg,.png,.webp";

/** Details asked for each passenger on the air ticket form (field names are p1_name, p2_name…). */
export const passengerFields = ["name", "birthDate", "gender", "nationality", "passportNumber", "passportExpiry", "passportCountry"] as const;
