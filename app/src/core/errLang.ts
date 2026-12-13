// Langue des messages d'erreur des interpréteurs : le français est la source ; l'arabe et l'allemand sont des tables chargées à la demande (errAr.ts, errDe.ts).
export let trErr: ((m: string) => string) | null = null;
export async function setErrLang(lang: string) { trErr = lang === 'ar' ? (await import('./errAr')).trAr : lang === 'de' ? (await import('./errDe')).trDe : null; }
export const tr = (m: string) => (trErr ? trErr(m) : m);
