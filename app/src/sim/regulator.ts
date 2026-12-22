// Régulateurs linéaires fixes du catalogue : sortie à « volts » tant que l'entrée dépasse volts + drop, sinon entrée − drop (jamais sous la masse).
// Non modélisés : limitation de courant, protection thermique, LM317 et régulateurs négatifs.
import type { Part } from '../core/circuit';
export interface RegDef { in: string; gnd: string; out: string; volts: number; drop: number }
const FIXED: Record<string, [number, number]> = { 'l7805': [5, 2], 'ams1117-3.3': [3.3, 1.1], 'lm2940': [5, 0.5] };
export function regOf(p: Part): RegDef | null {
  const r = FIXED[(p.props.pn ?? '').toLowerCase()]; if (!r || !p.type.startsWith('ic_')) return null;
  const names = (p.props.pins ?? '').split('|'); const at = (n: string) => String(names.indexOf(n) + 1);
  return { in: at('IN'), gnd: at('GND'), out: at('OUT'), volts: r[0], drop: r[1] };
}
