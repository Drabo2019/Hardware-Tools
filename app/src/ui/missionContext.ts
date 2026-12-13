// La mission en cours, transmise à la carte du panneau latéral sans passer par chaque vue. Reste minuscule : chargé au démarrage.
import { createContext } from 'react';
import type { View } from '../core/circuit';

export const TITLES = { led: 'Allumer une LED', button: 'Commander la LED', breadboard: "Passer sur la plaque d'essai", pcb: 'Dessiner la carte', npn: 'Le transistor interrupteur', relay: 'Commander un relais', ne555: 'Faire clignoter (NE555)', blink: 'Mon premier programme', doorbell: 'La sonnette', dimmer: 'Régler la lumière', servo: 'Piloter un servomoteur' };
// Titres du menu des missions (le contenu des cartes reste en français).
const TITLES_L: Record<string, Record<keyof typeof TITLES, string>> = {
  pt: { led: 'Acender um LED', button: 'Comandar o LED', breadboard: 'Passar para a placa de ensaio', pcb: 'Desenhar a placa', npn: 'O transístor interruptor', relay: 'Comandar um relé', ne555: 'Fazer piscar (NE555)', blink: 'O meu primeiro programa', doorbell: 'A campainha', dimmer: 'Regular a luz', servo: 'Pilotar um servomotor' },
  sw: { led: 'Washa LED', button: 'Dhibiti LED', breadboard: 'Hamia kwenye ubao wa majaribio', pcb: 'Chora bodi', npn: 'Transistori kama swichi', relay: 'Dhibiti relei', ne555: 'Fanya ipepese (NE555)', blink: 'Programu yangu ya kwanza', doorbell: 'Kengele ya mlango', dimmer: 'Rekebisha mwanga', servo: 'Endesha servomota' },
};
export const missionTitle = (id: keyof typeof TITLES, lang: string) => TITLES_L[lang]?.[id] ?? TITLES[id];
export const RELAY_NAME: Record<string, string> = { pt: 'Relé', sw: 'Relei' };
export interface MissionState { id: string; lang: string; setView: (v: View) => void; quit: () => void; start: (id: string) => void; win: (id: string) => void }
export const MissionCtx = createContext<MissionState | null>(null);
