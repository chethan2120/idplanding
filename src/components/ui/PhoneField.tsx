"use client";

import { PHONE_COUNTRIES } from "@/config/phone-countries";
import type { usePhoneInput } from "@/hooks/useFormInputs";
import { getDict, type Lang } from "@/i18n";
import { Field, describedBy } from "./Field";

type Phone = ReturnType<typeof usePhoneInput>;

export default function PhoneField({ id, lang, phone, error, label }: { id: string; lang: Lang; phone: Phone; error?: string; label?: string }) {
  const f = getDict(lang).form;
  const hint = phone.country.iso === "OTHER" ? f.otherHintFull(phone.expected) : f.hint(phone.country.code, phone.expected);
  return (
    <Field id={id} label={label ?? f.phone} required error={error} hint={hint} optionalLabel={f.optional}>
      <div className="flex gap-2">
        <select
          aria-label={f.countryCode}
          className="field-input w-[8.5rem] shrink-0"
          value={phone.iso}
          onChange={(e) => phone.changeCountry(e.target.value)}
        >
          {PHONE_COUNTRIES.map((c) => (
            <option key={c.iso} value={c.iso}>
              {c.iso === "OTHER" ? f.otherOption : f.option(f.countries[c.iso] ?? c.name, c.code)}
            </option>
          ))}
        </select>
        {phone.country.iso === "OTHER" && (
          <input
            aria-label={f.countryCodeDigits}
            className="field-input w-20 shrink-0"
            inputMode="numeric"
            dir="ltr"
            placeholder={f.codePlaceholder}
            value={phone.otherCode ? `+${phone.otherCode}` : ""}
            onChange={(e) => phone.setOtherCode(e.target.value)}
          />
        )}
        <input
          id={id}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          dir="ltr"
          className="field-input min-w-0 flex-1"
          value={phone.number}
          maxLength={phone.country.max + 6}
          onChange={(e) => phone.setNumber(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={describedBy(id, error, hint)}
          required
        />
      </div>
    </Field>
  );
}
