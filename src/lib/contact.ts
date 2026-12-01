import { contactEmail, contactPhone } from "@/lib/content";

/** Code defaults for the contact details. The live values come from Admin → Content → Contact details. */
export const contactDefaults = { contactEmail, contactPhone };

/** tel: and WhatsApp (wa.me) links for a phone number written in any format. */
export function phoneLinks(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return { tel: `tel:+${digits}`, whatsapp: `https://wa.me/${digits}` };
}

/** Old placeholder values saved in the admin earlier (hello@ email, 00 000 0000 numbers) must never show. */
const stale = (v?: string) => !v || /hello@|0000/.test(v);
export function resolveContact(company: { contactEmail?: string; contactPhone?: string }) {
  return {
    email: stale(company.contactEmail) ? contactDefaults.contactEmail : company.contactEmail!,
    phone: stale(company.contactPhone) ? contactDefaults.contactPhone : company.contactPhone!,
  };
}
