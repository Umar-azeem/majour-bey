"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Lock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandButton from "./shared/BrandButton";
import Disclaimer from "./shared/Disclaimer";
import Reveal from "./shared/Reveal";
import SocialLinks from "./shared/SocialLinks";
import TextReveal from "./shared/TextReveal";
import { site } from "@/app/data/site-config";
import {
  TEXT_CONSENT_LABEL,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact-validation";

const inputBase =
  "w-full rounded-xl border bg-cream/60 px-4 py-3 text-brand-ink placeholder:text-stone-400 transition-all duration-300 focus:bg-white focus:outline-none focus:ring-4";
const inputOk = "border-input focus:border-brand focus:ring-brand/10";
const inputBad = "border-red-400 focus:border-red-500 focus:ring-red-500/10";

const contactMethods = [
  {
    icon: Phone,
    label: "Phone",
    value: site.phone.display,
    href: site.phone.href,
    note: "Call to start a conversation",
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email.display,
    href: site.email.href,
    note: "Best for detailed questions and documents",
  },
];

// "opened" = the visitor's email app was opened with the message ready to send.
type Status = "idle" | "opened" | "error";

// Most browsers and email apps cut off mailto links that are too long.
const MAX_MAILTO_LENGTH = 1900;

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

function buildMailto(
  to: string,
  values: typeof emptyForm,
  textConsent: boolean,
): string {
  const subject = `Website message from ${values.firstName} ${values.lastName}`;
  const body = [
    `Name: ${values.firstName} ${values.lastName}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `OK to contact by text message: ${textConsent ? "Yes" : "No"}`,
    "",
    "Message:",
    values.message,
  ].join("\r\n");

  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  // Unchecked by default; consent is never assumed.
  const [textConsent, setTextConsent] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  const fieldError = (field: ContactField) => (touched[field] ? errors[field] : undefined);

  const update = (field: ContactField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validateContact({ ...next, textConsent }).errors);
  };

  const blur = (field: ContactField) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact({ ...values, textConsent }).errors);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { errors: found } = validateContact({ ...values, textConsent });
    setErrors(found);
    setTouched({ firstName: true, lastName: true, email: true, phone: true, message: true });
    if (Object.keys(found).length > 0) {
      const first = (Object.keys(found) as ContactField[])[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    const href = buildMailto(site.email.display, values, textConsent);

    if (href.length > MAX_MAILTO_LENGTH) {
      setServerError("Your message is too long to send this way. Please shorten it a little.");
      setStatus("error");
      return;
    }

    setServerError("");
    setMailtoHref(href);
    setStatus("opened");
    // Opens the visitor's email app with everything filled in.
    window.location.href = href;
  };

  const reset = () => {
    setValues(emptyForm);
    setTextConsent(false);
    setTouched({});
    setErrors({});
    setMailtoHref("");
    setStatus("idle");
  };

  const field = (
    id: ContactField,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => {
    const err = fieldError(id);
    return (
      <div>
        <label htmlFor={`contact-${id}`} className="mb-2 block text-sm font-semibold">
          {label} <span className="text-red-600" aria-hidden="true">*</span>
        </label>
        <input
          id={`contact-${id}`}
          name={id}
          value={values[id]}
          onChange={(e) => update(id, e.target.value)}
          onBlur={() => blur(id)}
          aria-required="true"
          aria-invalid={err ? "true" : "false"}
          aria-describedby={err ? `contact-${id}-error` : undefined}
          className={`${inputBase} ${err ? inputBad : inputOk}`}
          {...props}
        />
        {err && (
          <p id={`contact-${id}-error`} className="mt-1.5 text-sm text-red-600">
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen text-brand-ink">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-deep via-brand to-brand-2 text-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity"
          style={{ backgroundImage: 'url("/img/h2.jpg")' }}
          aria-hidden="true"
        />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-80 w-80 animate-float-slow rounded-full bg-brand-accent/40 blur-3xl" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 pb-20 pt-32 sm:pt-40">
          <p className="animate-hero-in mb-4 text-xs font-bold uppercase tracking-[0.3em] text-brand-blush sm:text-sm">
            {site.title} · {site.company}
          </p>
          <TextReveal
            as="h1"
            immediate
            delay={150}
            text={`Contact ${site.name}`}
            className="mb-6 font-display text-4xl font-bold tracking-tight sm:text-6xl"
          />
          <p
            className="animate-hero-in mx-auto max-w-2xl text-lg font-light text-white/80 sm:text-xl"
            style={{ animationDelay: "600ms" }}
          >
            Buying, selling, refinancing, or building your dream home? Let&apos;s connect.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-5">
            <Reveal>
              <h2 className="mb-4 font-display text-3xl font-bold">A Direct Line to Expert Advice</h2>
              <p className="text-[15px] leading-relaxed text-stone-600">
                You&apos;re not just filling out a form. You&apos;re starting a
                conversation with an experienced loan officer who can help you
                explore the many financing options available.
              </p>
            </Reveal>

            <Reveal delay={100} className="space-y-4">
              {[
                {
                  title: "Personalized Service",
                  text: "Contact me anytime by phone or email for personalized service and expert advice.",
                },
                {
                  title: "Set Up An Appointment",
                  text: "Prefer to meet? Use the Message Me form to set up an appointment.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand" />
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm text-stone-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </Reveal>

            <div className="space-y-4 border-t border-sand pt-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-stone-500">
                Other Ways to Connect
              </h3>
              {contactMethods.map(({ icon: Icon, label, value, href, note }, i) => (
                <Reveal key={label} delay={i * 90}>
                  <a
                    href={href}
                    className="group flex items-start gap-4 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:border-sand hover:bg-white hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-brand transition-all duration-300 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[11px] uppercase tracking-wider text-stone-400">{label}</span>
                      <span className="block break-all text-lg font-bold leading-tight transition-colors group-hover:text-brand">
                        {value}
                      </span>
                      <span className="mt-1 block text-xs text-stone-500">{note}</span>
                    </span>
                  </a>
                </Reveal>
              ))}
              <Reveal delay={300}>
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-transparent p-3 transition-all duration-300 hover:border-sand hover:bg-white hover:shadow-md"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-mist text-brand transition-all duration-300 group-hover:-rotate-6 group-hover:bg-brand group-hover:text-white">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-wider text-stone-400">Office</span>
                    <span className="block font-bold leading-snug transition-colors group-hover:text-brand">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                    </span>
                    <span className="mt-1 block text-xs text-stone-500">Get directions</span>
                  </span>
                </a>
              </Reveal>
            </div>

            <div className="border-t border-sand pt-8">
              <h3 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-stone-500">
                Follow &amp; Connect
              </h3>
              <SocialLinks tone="dark" />
            </div>
          </div>

          <Reveal direction="left" className="lg:col-span-7">
            <section
              id="message-me"
              aria-labelledby="message-me-title"
              className="scroll-mt-28 rounded-3xl border border-sand bg-white p-6 shadow-[0_30px_70px_-35px_rgba(11,58,110,0.45)] sm:p-10"
            >
              <h2 id="message-me-title" className="mb-2 flex items-center gap-3 font-display text-3xl font-bold">
                <MessageSquare className="h-7 w-7 text-brand" aria-hidden="true" />
                Message Me
              </h2>
              <p className="mb-6 text-sm text-stone-500">
                Send a message or request an appointment and {site.firstName} will follow up personally.
              </p>

              {status === "opened" ? (
                <div role="status" className="animate-fade-in rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
                  <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-green-600" />
                  <h3 className="mb-2 font-display text-2xl font-bold text-brand-ink">Almost Done</h3>
                  <p className="mb-2 text-stone-600">
                    Your email app should have opened with your message ready. Press{" "}
                    <strong>Send</strong> in that app to deliver it to {site.firstName}.
                  </p>
                  <p className="mb-6 text-sm text-stone-500">
                    Nothing opened?{" "}
                    <a href={mailtoHref} className="font-semibold text-brand underline">
                      Click here to try again
                    </a>
                    , or email {site.firstName} directly at{" "}
                    <a href={site.email.href} className="font-semibold text-brand underline">
                      {site.email.display}
                    </a>
                    .
                  </p>
                  <Button
                    type="button"
                    onClick={reset}
                    className="rounded-xl bg-brand px-6 py-5 text-white hover:bg-brand-2"
                  >
                    Write Another Message
                  </Button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {field("firstName", "First Name", { type: "text", autoComplete: "given-name", placeholder: "First name", maxLength: 60 })}
                    {field("lastName", "Last Name", { type: "text", autoComplete: "family-name", placeholder: "Last name", maxLength: 60 })}
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email", placeholder: "you@example.com", maxLength: 254 })}
                    {field("phone", "Phone", { type: "tel", autoComplete: "tel", inputMode: "tel", placeholder: "(555) 123-4567", maxLength: 20 })}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold">
                      Message <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={1000}
                      value={values.message}
                      onChange={(e) => update("message", e.target.value)}
                      onBlur={() => blur("message")}
                      aria-required="true"
                      aria-invalid={fieldError("message") ? "true" : "false"}
                      aria-describedby={fieldError("message") ? "contact-message-error" : undefined}
                      className={`${inputBase} ${fieldError("message") ? inputBad : inputOk} resize-none`}
                      placeholder="How can I help? Let me know if you'd like to set up an appointment."
                    />
                    {fieldError("message") && (
                      <p id="contact-message-error" className="mt-1.5 text-sm text-red-600">
                        {fieldError("message")}
                      </p>
                    )}
                  </div>

                  {/* Optional text-message consent: unchecked by default. */}
                  <div className="flex items-start gap-3 rounded-xl border border-sand bg-cream/60 p-4">
                    <input
                      id="contact-textConsent"
                      name="textConsent"
                      type="checkbox"
                      checked={textConsent}
                      onChange={(e) => setTextConsent(e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-stone-300 accent-brand"
                    />
                    <label htmlFor="contact-textConsent" className="cursor-pointer text-sm leading-relaxed text-stone-700">
                      {TEXT_CONSENT_LABEL} <span className="text-stone-400">(Optional)</span>
                    </label>
                  </div>

                  {status === "error" && (
                    <div role="alert" className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                      <p>
                        {serverError} You can also reach {site.firstName} directly at{" "}
                        <a href={site.email.href} className="font-semibold underline">
                          {site.email.display}
                        </a>{" "}
                        or{" "}
                        <a href={site.phone.href} className="font-semibold underline">
                          {site.phone.display}
                        </a>
                        .
                      </p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="group w-full rounded-xl bg-gradient-to-r from-brand via-brand-2 to-brand-accent bg-[length:200%_100%] bg-left py-6 text-base font-semibold text-white shadow-lg shadow-brand/25 transition-all duration-500 hover:-translate-y-0.5 hover:bg-right hover:shadow-xl"
                  >
                    Send Message
                    <Send className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </Button>

                  <div className="flex items-center justify-center gap-2 text-xs text-stone-400">
                    <Lock className="h-3.5 w-3.5" />
                    <span>Your message opens in your email app, addressed to {site.email.display}</span>
                  </div>
                </form>
              )}
            </section>
          </Reveal>
        </div>

        <Reveal className="mt-16 overflow-hidden rounded-3xl border border-sand shadow-lg">
          <iframe
            title={`Map of ${site.name}'s office`}
            src={site.address.embedUrl}
            className="h-[320px] w-full grayscale-[30%] sm:h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>

        <div className="mt-16 rounded-3xl bg-cream p-6 sm:p-8">
          <Disclaimer tone="light" />
          <div className="mt-6 flex justify-center sm:justify-start">
            <BrandButton href={site.nmlsVerifyUrl} variant="ghost" arrow size="md">
              NMLS Consumer Access
            </BrandButton>
          </div>
        </div>
      </div>
    </div>
  );
}