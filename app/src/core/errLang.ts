// Langue des messages d'erreur des interpréteurs : le français est la source ; l'arabe est une table chargée à la demande (errAr.ts).
export let trErr: ((m: string) => string) | null = null;
export async function setErrLang(lang: string) { trErr = lang === 'ar' ? (await import('./errAr')).trAr : null; }
export const tr = (m: string) => (trErr ? trErr(m) : m);
