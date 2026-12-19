"use client";

import { useState } from "react";
import { Field, Honeypot, describedBy } from "@/components/ui/Field";
import PhoneField from "@/components/ui/PhoneField";
import FormSuccess from "@/components/ui/FormSuccess";
import { buttonClass } from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { cleanLink, cleanName, isValidName, usePhoneInput } from "@/hooks/useFormInputs";
import { waLink } from "@/lib/whatsapp";
import { getDict, type Lang } from "@/i18n";

type Errors = Partial<Record<"name" | "company" | "phone" | "type" | "link" | "consent", string>>;

/**
 * Free preview request -> structured WhatsApp message (docs/06).
 * No backend: images come as an optional link, or the visitor sends them in the chat.
 */
export default function PreviewForm({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  const f = t.form;
  const phone = usePhoneInput(f.digits);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState("");
  const [link, setLink] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentHref, setSentHref] = useState("");

  const validate = (): Errors => {
    const e: Errors = {};
    if (!isValidName(name)) e.name = f.err.name;
    if (company.trim().length < 2) e.company = f.err.company;
    if (!phone.valid) e.phone = f.err.phone(phone.expected);
    if (!type) e.type = f.err.type;
    if (link.trim() && !cleanLink(link)) e.link = f.err.link;
    if (!consent) e.consent = f.err.consent;
    return e;
  };

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (trap) return; // bot
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`pv-${first}`)?.focus();
      return;
    }
    const msg = [
      f.wa.title,
      `${f.wa.name}: ${name.trim()}`,
      `${f.wa.company}: ${company.trim()}`,
      `${f.wa.mobile}: ${phone.full}`,
      `${f.wa.type}: ${type}`,
      link.trim() ? `${f.wa.link}: ${cleanLink(link)}` : f.wa.sendInChat,
    ].join("\n");
    const href = waLink(msg);
    window.open(href, "_blank", "noopener,noreferrer");
    setSentHref(href);
  };

  if (sentHref) return <FormSuccess lang={lang} href={sentHref} onReset={() => setSentHref("")} />;

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-5 sm:grid-cols-2" aria-label={f.aria}>
      <Honeypot label={f.honeypot} value={trap} onChange={setTrap} />
      <Field id="pv-name" label={f.name} required error={errors.name} optionalLabel={f.optional}>
        <input
          id="pv-name"
          className="field-input"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(cleanName(e.target.value))}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("pv-name", errors.name)}
          required
        />
      </Field>
      <Field id="pv-company" label={f.company} required error={errors.company} optionalLabel={f.optional}>
        <input
          id="pv-company"
          className="field-input"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          aria-invalid={!!errors.company}
          aria-describedby={describedBy("pv-company", errors.company)}
          required
        />
      </Field>
      <div className="sm:col-span-2">
        <PhoneField id="pv-phone" lang={lang} phone={phone} error={errors.phone} />
      </div>
      <Field id="pv-type" label={f.type} required error={errors.type} optionalLabel={f.optional} className="sm:col-span-2">
        <select
          id="pv-type"
          className="field-input"
          value={type}
          onChange={(e) => setType(e.target.value)}
          aria-invalid={!!errors.type}
          aria-describedby={describedBy("pv-type", errors.type)}
          required
        >
          <option value="" disabled>
            {f.select}
          </option>
          {f.types.map((pt) => (
            <option key={pt}>{pt}</option>
          ))}
        </select>
      </Field>
      <Field id="pv-link" label={f.link} error={errors.link} hint={f.linkHint} optionalLabel={f.optional} className="sm:col-span-2">
        <input
          id="pv-link"
          type="url"
          inputMode="url"
          dir="ltr"
          className="field-input"
          placeholder={f.linkPlaceholder}
          value={link}
          onChange={(e) => setLink(e.target.value)}
          aria-invalid={!!errors.link}
          aria-describedby={describedBy("pv-link", errors.link, f.linkHint)}
        />
      </Field>
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm">
          <input
            id="pv-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 size-5 shrink-0 accent-ink"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "pv-consent-err" : undefined}
          />
          <span>{f.consent}</span>
        </label>
        {errors.consent && (
          <p id="pv-consent-err" className="field-error mt-2 text-sm" role="alert">
            {errors.consent}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2">
        <button type="submit" className={buttonClass("dark", "lg", "w-full")}>
          <WhatsAppIcon className="size-[1.15em]" />
          {f.submit}
        </button>
        <p className="text-xs leading-relaxed opacity-65">
          {f.note}
        </p>
      </div>
    </form>
  );
}
