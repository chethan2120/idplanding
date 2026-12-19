// Per-country exact phone length (docs/06, decided 30 Nov 2026).
export type PhoneCountry = { iso: string; name: string; code: string; min: number; max: number };

export const PHONE_COUNTRIES: PhoneCountry[] = [
  { iso: "AE", name: "UAE", code: "971", min: 9, max: 9 },
  { iso: "SA", name: "Saudi Arabia", code: "966", min: 9, max: 9 },
  { iso: "OM", name: "Oman", code: "968", min: 8, max: 8 },
  { iso: "QA", name: "Qatar", code: "974", min: 8, max: 8 },
  { iso: "BH", name: "Bahrain", code: "973", min: 8, max: 8 },
  { iso: "KW", name: "Kuwait", code: "965", min: 8, max: 8 },
  { iso: "GB", name: "United Kingdom", code: "44", min: 10, max: 10 },
  { iso: "IN", name: "India", code: "91", min: 10, max: 10 },
  { iso: "ZA", name: "South Africa", code: "27", min: 9, max: 9 },
  { iso: "OTHER", name: "Other", code: "", min: 7, max: 12 },
];

export const DEFAULT_COUNTRY = PHONE_COUNTRIES[0];
export const countryByIso = (iso: string) =>
  PHONE_COUNTRIES.find((c) => c.iso === iso) ?? DEFAULT_COUNTRY;
