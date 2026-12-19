"use client";

import { useState } from "react";
import { countryByIso, DEFAULT_COUNTRY } from "@/config/phone-countries";

/** Arabic-Indic and Persian digits (from an Arabic keyboard) -> 0-9. */
export const toLatinDigits = (v: string) =>
  v.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => String((d.charCodeAt(0) & 0xf) % 10));

/** Name: strips digits (Latin and Arabic) on type and paste (WebNxt §10). Arabic letters and their marks are allowed. */
export const cleanName = (v: string) => v.replace(/[0-9\u0660-\u0669\u06F0-\u06F9]/g, "").replace(/\s{2,}/g, " ");
export const isValidName = (v: string) => /^[\p{L}][\p{L}\p{M}\s'’-]*[\p{L}\p{M}]$/u.test(v.trim()) && v.trim().length >= 2;

/**
 * Phone: digits only, exact length per country (docs/06).
 * Strips letters/symbols, a leading 0 and a pasted country code; extra digits are ignored.
 */
export function usePhoneInput(digits: (min: number, max: number) => string = (min, max) => (min === max ? `${max} digits` : `${min}–${max} digits`)) {
  const [iso, setIso] = useState(DEFAULT_COUNTRY.iso);
  const [otherCode, setOtherCode] = useState("");
  const [number, setNumber] = useState("");
  const country = countryByIso(iso);
  const code = country.iso === "OTHER" ? otherCode : country.code;

  const clean = (input: string) => {
    const raw = toLatinDigits(input);
    let d = raw.replace(/\D/g, "");
    if (raw.trim().startsWith("+") || raw.trim().startsWith("00")) {
      d = d.replace(/^00/, "");
      if (code && d.startsWith(code)) d = d.slice(code.length);
    } else if (code && d.length > country.max && d.startsWith(code)) {
      d = d.slice(code.length);
    }
    d = d.replace(/^0+/, "");
    return d.slice(0, country.max);
  };

  const changeCountry = (next: string) => {
    setIso(next);
    const c = countryByIso(next);
    setNumber((n) => n.slice(0, c.max));
  };

  const valid =
    number.length >= country.min &&
    number.length <= country.max &&
    (country.iso !== "OTHER" || /^\d{1,4}$/.test(otherCode));

  const expected = digits(country.min, country.max);

  return {
    iso,
    changeCountry,
    otherCode,
    setOtherCode: (v: string) => setOtherCode(toLatinDigits(v).replace(/\D/g, "").slice(0, 4)),
    number,
    setNumber: (raw: string) => setNumber(clean(raw)),
    country,
    valid,
    expected,
    full: `+${code} ${number}`,
    reset: () => setNumber(""),
  };
}

export const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Pasted link -> full http(s) URL, or "" if it isn't one. Adds https:// when missing. */
export const cleanLink = (v: string) => {
  const s = v.trim();
  if (!s || /\s/.test(s)) return "";
  try {
    const u = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(s) ? s : `https://${s}`);
    return /^https?:$/.test(u.protocol) && /\.[a-z]{2,}$/i.test(u.hostname) ? u.href : "";
  } catch {
    return "";
  }
};
