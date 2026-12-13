// Titres des notes dans le sélecteur de la documentation (le français vient du nom du fichier).
export const DOCS_TITLES: Partial<Record<string, Record<string, string>>> = {
  pt: {
    '00-Index': 'Índice', '01-Licences-et-droits': 'Licenças e direitos', '02-Analyse-sources': 'Análise das fontes', '03-Propositions': 'Propostas', '04-Architecture': 'Arquitetura',
    '05-Materiel-et-protocoles': 'Hardware e protocolos', '06-Formats-EDA': 'Formatos EDA', '07-Afrique-Lite': 'África-Lite', '08-Design-et-Marque': 'Design e marca', '09-Roadmap': 'Roteiro',
    '10-IA-et-Communaute': 'IA e comunidade', '11-Sprint1-Schema-SPICE': 'Sprint 1: Esquema e SPICE', '12-Sprint2-Pont-materiel': 'Sprint 2: Ponte de hardware', '13-Sprint3-Import-KiCad': 'Sprint 3: Importação KiCad',
    '14-Sprint4-Modules-Export': 'Sprint 4: Módulos e exportação', '15-Sprint5-Plaque-et-Accueil-3D': 'Sprint 5: Placa de ensaio e página inicial 3D', '16-Sprint6-Editeur-PCB': 'Sprint 6: Editor de PCB',
    '17-Etabli': 'A bancada', '18-Cartes-et-code': 'Placas e código', '19-Catalogue-de-brochages': 'Catálogo de pinos', '20-Fiches-cartes': 'Fichas das placas',
    'Guide-CEM-PCB': 'Guia de CEM e PCB', 'Guide-Formateur': 'Guia do formador', 'Guide-Installation': 'Guia de instalação', 'Guide-Montage-Relais': 'Guia de montagem do relé',
    'Guide-Montages-NE555': 'Guia das montagens NE555', 'Guide-Publication-Stores': 'Guia de publicação nas lojas', 'Guide-Utilisation': 'Guia de utilização',
  },
  sw: {
    '00-Index': 'Faharasa', '01-Licences-et-droits': 'Leseni na haki', '02-Analyse-sources': 'Uchambuzi wa vyanzo', '03-Propositions': 'Mapendekezo', '04-Architecture': 'Usanifu',
    '05-Materiel-et-protocoles': 'Vifaa na itifaki', '06-Formats-EDA': 'Miundo ya EDA', '07-Afrique-Lite': 'Afrika-Nyepesi', '08-Design-et-Marque': 'Muundo na chapa', '09-Roadmap': 'Ramani ya njia',
    '10-IA-et-Communaute': 'AI na jamii', '11-Sprint1-Schema-SPICE': 'Sprint 1: Mchoro na SPICE', '12-Sprint2-Pont-materiel': 'Sprint 2: Daraja la vifaa', '13-Sprint3-Import-KiCad': 'Sprint 3: Kuleta KiCad',
    '14-Sprint4-Modules-Export': 'Sprint 4: Moduli na usafirishaji', '15-Sprint5-Plaque-et-Accueil-3D': 'Sprint 5: Ubao wa majaribio na ukurasa wa 3D', '16-Sprint6-Editeur-PCB': 'Sprint 6: Kihariri cha PCB',
    '17-Etabli': 'Meza ya kazi', '18-Cartes-et-code': 'Bodi na msimbo', '19-Catalogue-de-brochages': 'Katalogi ya pini', '20-Fiches-cartes': 'Kadi za bodi',
    'Guide-CEM-PCB': 'Mwongozo wa EMC na PCB', 'Guide-Formateur': 'Mwongozo wa mkufunzi', 'Guide-Installation': 'Mwongozo wa usakinishaji', 'Guide-Montage-Relais': 'Mwongozo wa kuunganisha relei',
    'Guide-Montages-NE555': 'Mwongozo wa mizunguko ya NE555', 'Guide-Publication-Stores': 'Mwongozo wa uchapishaji kwenye maduka', 'Guide-Utilisation': 'Mwongozo wa matumizi',
  },
};
