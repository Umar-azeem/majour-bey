// lib/contact-validation.ts
// Shared by the "Message Me" form (client) and /api/contact (server) so both
// sides apply exactly the same rules.

export type ContactPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  /** True only when the visitor actively checked the text-consent box. */
  textConsent: boolean;
};

export type ContactField = Exclude<keyof ContactPayload, "textConsent">;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const TEXT_CONSENT_LABEL =
  "By checking this box, I give permission to be contacted via text.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_RE = /^[\p{L}\p{M}' .-]+$/u;

/** Digits only, without a leading US country code. */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
}

export function validateContact(input: Partial<Record<keyof ContactPayload, unknown>>): {
  data: ContactPayload;
  errors: ContactErrors;
} {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const data: ContactPayload = {
    firstName: str(input.firstName),
    lastName: str(input.lastName),
    email: str(input.email).toLowerCase(),
    phone: str(input.phone),
    message: str(input.message),
    // Strict check: consent is never assumed.
    textConsent: input.textConsent === true,
  };

  const errors: ContactErrors = {};

  if (!data.firstName) errors.firstName = "Please enter your first name.";
  else if (data.firstName.length > 60 || !NAME_RE.test(data.firstName))
    errors.firstName = "Please enter a valid first name.";

  if (!data.lastName) errors.lastName = "Please enter your last name.";
  else if (data.lastName.length > 60 || !NAME_RE.test(data.lastName))
    errors.lastName = "Please enter a valid last name.";

  if (!data.email) errors.email = "Please enter your email address.";
  else if (data.email.length > 254 || !EMAIL_RE.test(data.email))
    errors.email = "Please enter a valid email address.";

  if (!data.phone) errors.phone = "Please enter your phone number.";
  else if (normalizePhone(data.phone).length !== 10)
    errors.phone = "Please enter a valid 10-digit US phone number.";

  if (!data.message) errors.message = "Please enter a message.";
  else if (data.message.length < 10)
    errors.message = "Please add a little more detail (at least 10 characters).";
  else if (data.message.length > 5000)
    errors.message = "Please keep your message under 5,000 characters.";

  return { data, errors };
}

export function formatPhone(raw: string): string {
  const d = normalizePhone(raw);
  return d.length === 10 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : raw;
}
