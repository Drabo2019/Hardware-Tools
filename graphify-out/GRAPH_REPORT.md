# Graph Report - vault  (2026-12-06)

## Corpus Check
- Corpus is ~3,936 words - fits in a single context window. You may not need a graph.

## Summary
- 48 nodes · 61 edges · 8 communities (7 shown, 1 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.68)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- BLE / Wi-Fi passerelle (iOS) / Jumeau nu
- CLA amont / designElectronics (C++/SDL3,
- Altium (via formats ouverts) / Eagle
- Budget ≤ 300 Ko / i18n FR EN PT AR SW (R
- Analyse des sources / Guide d'installati
- Afrique-Lite / Design et marque
- Architecture / Formats EDA
- Propositions A/B/C / Roadmap

## God Nodes (most connected - your core abstractions)
1. `Électron Mouvement Index` - 12 edges
2. `designElectronics (C++/SDL3, MIT)` - 10 edges
3. `Système de plugins .voltapack` - 10 edges
4. `Interface Bridge matériel` - 8 edges
5. `Proposition C : hybride modulaire (recommandée)` - 5 edges
6. `Shell React + Vite + Capacitor + PWA` - 5 edges
7. `Architecture` - 4 edges
8. `Afrique-Lite` - 4 edges
9. `Propositions A/B/C` - 3 edges
10. `Roadmap` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Jumeau numérique simulé vs mesuré` --semantically_similar_to--> `Mode formateur et specs vivantes`  [INFERRED] [semantically similar]
  05-Materiel-et-protocoles.md → 07-Afrique-Lite.md
- `Électron Mouvement Index` --references--> `Design et marque`  [EXTRACTED]
  00-Index.md → 08-Design-et-Marque.md
- `Électron Mouvement Index` --references--> `Formats EDA`  [EXTRACTED]
  00-Index.md → 06-Formats-EDA.md
- `Électron Mouvement Index` --references--> `Guide du formateur`  [EXTRACTED]
  00-Index.md → Guide-Formateur.md
- `Électron Mouvement Index` --references--> `Matériel et protocoles`  [EXTRACTED]
  00-Index.md → 05-Materiel-et-protocoles.md

## Hyperedges (group relationships)
- **Formats EDA supportés** — kicad, easyeda, eagle, altium, fritzing, gerber [EXTRACTED 0.90]
- **Transports matériel** — webserial, ble, scpi, mcu [EXTRACTED 0.90]
- **Stratégie Afrique-Lite** — budget, offline_pwa, plugins, i18n [INFERRED 0.80]

## Communities (8 total, 1 thin omitted)

### Community 0 - "BLE / Wi-Fi passerelle (iOS) / Jumeau nu"
Cohesion: 0.18
Nodes (11): BLE / Wi-Fi passerelle (iOS), Jumeau numérique simulé vs mesuré, Interface Bridge matériel, Serveur MCP / pilotage IA, Arduino / ESP32 / STM32 / RP2040, Téléphone comme oscilloscope, Robotics Lab (three.js, sans licence), SCPI : oscilloscope, générateur, alim (+3 more)

### Community 1 - "CLA amont / designElectronics (C++/SDL3,"
Cohesion: 0.22
Nodes (11): CLA amont, designElectronics (C++/SDL3, MIT), Format .dez (JSON v3), Fritzing, Licence MIT, Polices SIL OFL, Proposition A : coque React + WASM, Proposition B : natif SDL3 (+3 more)

### Community 2 - "Altium (via formats ouverts) / Eagle"
Cohesion: 0.33
Nodes (7): Altium (via formats ouverts), Eagle, EasyEDA, Gerber / Excellon, KiCad, ngspice WASM (BSD), Système de plugins .voltapack

### Community 3 - "Budget ≤ 300 Ko / i18n FR EN PT AR SW (R"
Cohesion: 0.40
Nodes (6): Budget ≤ 300 Ko, i18n FR EN PT AR SW (RTL), Icône puce + éclair, PWA hors-ligne, Palette cuivre/turquoise/or, thème sombre, Shell React + Vite + Capacitor + PWA

### Community 4 - "Analyse des sources / Guide d'installati"
Cohesion: 0.40
Nodes (5): Analyse des sources, Guide d'installation, Guide d'utilisation, Électron Mouvement Index, Licences et droits

### Community 5 - "Afrique-Lite / Design et marque"
Cohesion: 0.67
Nodes (3): Afrique-Lite, Design et marque, Guide du formateur

### Community 6 - "Architecture / Formats EDA"
Cohesion: 0.67
Nodes (3): Architecture, Formats EDA, Matériel et protocoles

## Knowledge Gaps
- **19 isolated node(s):** `Licences et droits`, `Analyse des sources`, `Guide d'installation`, `Guide d'utilisation`, `Vidéo Websites Goldmines` (+14 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 19 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Système de plugins .voltapack` connect `Altium (via formats ouverts) / Eagle` to `BLE / Wi-Fi passerelle (iOS) / Jumeau nu`, `CLA amont / designElectronics (C++/SDL3,`, `Budget ≤ 300 Ko / i18n FR EN PT AR SW (R`?**
  _High betweenness centrality (0.281) - this node is a cross-community bridge._
- **Why does `Interface Bridge matériel` connect `BLE / Wi-Fi passerelle (iOS) / Jumeau nu` to `Altium (via formats ouverts) / Eagle`?**
  _High betweenness centrality (0.194) - this node is a cross-community bridge._
- **Why does `designElectronics (C++/SDL3, MIT)` connect `CLA amont / designElectronics (C++/SDL3,` to `BLE / Wi-Fi passerelle (iOS) / Jumeau nu`, `Altium (via formats ouverts) / Eagle`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **What connects `Licences et droits`, `Analyse des sources`, `Guide d'installation` to the rest of the system?**
  _19 weakly-connected nodes found - possible documentation gaps or missing edges._