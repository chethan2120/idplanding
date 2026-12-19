import { en, type Dict, type Lang } from "./en";
import { ar } from "./ar";

export type { Dict, Lang };
export const DICTS: Record<Lang, Dict> = { en, ar };
export const getDict = (lang: Lang): Dict => DICTS[lang];
