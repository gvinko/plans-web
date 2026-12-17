// Which pair-coil sizes in pipeSizing.js have been checked against the maker's own document, and where.
// Add a model here only after reading the size for that exact model in the maker's document, and correct
// pipeSizing.js to match. Anything not listed is unchecked: the app flags it and never guesses.
export const PIPE_DOCS = {
  fgDucted: { maker: 'Fujitsu General', title: 'Ducted Range brochure FGADUCTED09/23 (J003300, October 2023)', url: 'https://coolcene.com.au/wp-content/uploads/2024/02/J003300_FujitsuAirstage_DuctedRange_AU_FINAL_-_updated_October_2023.pdf' },
  fgLifestyle: { maker: 'Fujitsu General', title: 'Lifestyle Range brochure FGAKMTD10/23 (J003519, October 2023)', url: 'https://martynelson.com.au/assets/documents/J003519%20FujitsuAirstage_LifestyleRange_AU_Oct23_Update_%C6%92_screen%20(3).pdf' },
  fgComfort: { maker: 'Fujitsu General', title: 'Comfort Range specifications (web page)', url: 'https://www.generalairstage.com.au/residential-products/single-room-solutions/wall-mounted/comfort-range' },
  actronAdvB: { maker: 'ActronAir', title: 'Installation and Commissioning Guide 0525-137 Ver. 8', url: 'https://docs.actronair.com.au/wp-content/uploads/0525-137-ICG-OD-Advance-B-R-32.pdf' },
};

const HP_OPTION = "Fujitsu's installation quick reference also allows 1/4 x 1/2 on this outdoor unit, with a different extra gas charge. Use one or the other and charge to suit.";

// model name in the app -> the maker's exact models, copper outside diameter in mm, and the page.
export const PIPE_CHECKED = {
  "Lifefstyle ASTG09KMTC - 2.5kW R32": { indoor: 'ASTG09KMTC', outdoor: 'AOTG09KMTC', liquid: 6.35, gas: 9.52, doc: 'fgLifestyle', page: 10 },
  "Lifefstyle ASTG12KMTC - 3.5kW R32": { indoor: 'ASTG12KMTC', outdoor: 'AOTG12KMTC', liquid: 6.35, gas: 9.52, doc: 'fgLifestyle', page: 10 },
  "Lifefstyle ASTH18KMTD - 5kW R32": { indoor: 'ASTH18KMTD', outdoor: 'AOTH18KMTD', liquid: 6.35, gas: 12.7, doc: 'fgLifestyle', page: 10 },
  "Comfort ASTH09KNCA - 2.5kW R32": { indoor: 'ASTH09KNCA', outdoor: '', liquid: 6.35, gas: 9.52, doc: 'fgComfort', page: null },
  "ARTH24KHTA 7.1kW High static Single Phase R32": { indoor: 'ARTH24KHTA', outdoor: 'AOTH24KBTA', liquid: 6.35, gas: 12.7, doc: 'fgDucted', page: 24 },
  "ARTH30KHTA 8.5kW High static Single Phase R32": { indoor: 'ARTH30KHTA', outdoor: 'AOTH30KBTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 24 },
  "ARTH36KHTA 10kW High static Single Phase R32": { indoor: 'ARTH36KHTA', outdoor: 'AOTH36KBTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 24 },
  "ARTH45KHTA 12.5kW High static Single Phase R32": { indoor: 'ARTH45KHTA', outdoor: 'AOTH45KBTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 24 },
  "ARTH54KHTA 14kW High static Single Phase R32": { indoor: 'ARTH54KHTA', outdoor: 'AOTH54KBTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 24 },
  "ARTH60KHTA 15.5kW High static Single Phase R32": { indoor: 'ARTH60KHTA', outdoor: 'AOTH60KBTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 24 },
  "ARTH30KHTA-HP 8.5kW High Static Single Phase (HP) R32": { indoor: 'ARTH30KHTA-HP', outdoor: 'AOTH30KCTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 25, note: HP_OPTION },
  "ARTH36KHTA-HP 10kW High Static Single Phase (HP) R32": { indoor: 'ARTH36KHTA-HP', outdoor: 'AOTH36KCTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 25, note: HP_OPTION },
  "ARTH45KHTA-HP 12.5kW High Static Single Phase (HP) R32": { indoor: 'ARTH45KHTA-HP', outdoor: 'AOTH45KCTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 25 },
  "ARTH54KHTA-HP 14kW High Static Single Phase (HP) R32": { indoor: 'ARTH54KHTA-HP', outdoor: 'AOTH54KCTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 25 },
  "ARTH60KHTB 16kW High Static Single Phase (HP) R32": { indoor: 'ARTH60KHTB', outdoor: 'AOTH60KCTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 25 },
  "ARTH36KHTA-3PH 10kW High Static 3 Phase R32": { indoor: 'ARTH36KHTA-3PH', outdoor: 'AOTH36KRTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 26 },
  "ARTH45KHTA-3PH 12.5kW High Static 3 Phase R32": { indoor: 'ARTH45KHTA-3PH', outdoor: 'AOTH45KRTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 26 },
  "ARTH54KHTA-3PH 14kW High Static 3 Phase R32": { indoor: 'ARTH54KHTA-3PH', outdoor: 'AOTH54KRTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 26 },
  "ARTH60KHTA-3PH 15.5kW High Static 3 Phase R32": { indoor: 'ARTH60KHTA-3PH', outdoor: 'AOTH60KRTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 26 },
  "ARTH09KSLAP 2.5kW Bulkhead R32": { indoor: 'ARTH09KSLAP', outdoor: 'AOTH09KBTA', liquid: 6.35, gas: 9.52, doc: 'fgDucted', page: 20 },
  "ARTH09KLLAP 2.5kW Bulkhead R32 450mm Deep": { indoor: 'ARTH09KLLAP', outdoor: 'AOTH09KBTA', liquid: 6.35, gas: 9.52, doc: 'fgDucted', page: 21 },
  "ARTH12KSLAP 3.5kW Bulkhead R32": { indoor: 'ARTH12KSLAP', outdoor: 'AOTH12KBTA', liquid: 6.35, gas: 9.52, doc: 'fgDucted', page: 20 },
  "ARTH12KLLAP 3.5kW Bulkhead R32 450mm Deep": { indoor: 'ARTH12KLLAP', outdoor: 'AOTH12KBTA', liquid: 6.35, gas: 9.52, doc: 'fgDucted', page: 21 },
  "ARTH18KSLAP 5.0kW Bulkhead R32": { indoor: 'ARTH18KSLAP', outdoor: 'AOTH18KBTA', liquid: 6.35, gas: 12.7, doc: 'fgDucted', page: 20 },
  "ARTH18KLLAP 5.0kW Bulkhead R32 450mm Deep": { indoor: 'ARTH18KLLAP', outdoor: 'AOTH18KBTA', liquid: 6.35, gas: 12.7, doc: 'fgDucted', page: 21 },
  "Fujitsu ARTH18KMTAP 5kW Mid Static Slimline Ducted R32": { indoor: 'ARTH18KMTAP', outdoor: 'AOTH18KBTA', liquid: 6.35, gas: 12.7, doc: 'fgDucted', page: 22 },
  "Fujitsu ARTH24KMTAP 7.1kW Mid Static Slimline Ducted R32": { indoor: 'ARTH24KMTAP', outdoor: 'AOTH24KBTA', liquid: 6.35, gas: 12.7, doc: 'fgDucted', page: 22 },
  "Fujitsu ARTH30KMTAP 8.5kW Mid Static Slimline Ducted R32": { indoor: 'ARTH30KMTAP', outdoor: 'AOTH30KBTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 22 },
  "Fujitsu ARTH36KMTAP 10kW Mid Static Slimline Ducted R32": { indoor: 'ARTH36KMTAP', outdoor: 'AOTH36KBTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 22 },
  "Fujitsu ARTH45KMTAP 12.5kW Mid Static Slimline Ducted R32": { indoor: 'ARTH45KMTAP', outdoor: 'AOTH45KBTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 22 },
  "Fujitsu ARTH54KMTAP 13kW Mid Static Slimline Ducted R32": { indoor: 'ARTH54KMTAP', outdoor: 'AOTH54KBTA', liquid: 9.52, gas: 15.88, doc: 'fgDucted', page: 22 },
  "Actron Advance CRV13BS / EVV13BS - 13.0kW (1Ph)": { indoor: 'EVV13BS', outdoor: 'CRV13BS', liquid: 9.52, gas: 19.05, doc: 'actronAdvB', page: 51 },
  "Actron Advance CRV13BT / EVV13BS - 13.0kW (3Ph)": { indoor: 'EVV13BS', outdoor: 'CRV13BT', liquid: 9.52, gas: 19.05, doc: 'actronAdvB', page: 51 },
  "Actron Advance CRV15BS / EVV15BS - 14.6kW (1Ph)": { indoor: 'EVV15BS', outdoor: 'CRV15BS', liquid: 9.52, gas: 19.05, doc: 'actronAdvB', page: 51 },
  "Actron Advance CRV15BT / EVV15BS - 14.6kW (3Ph)": { indoor: 'EVV15BS', outdoor: 'CRV15BT', liquid: 9.52, gas: 19.05, doc: 'actronAdvB', page: 51 },
  "Actron Advance CRV17BS / EVV17BS - 17.0kW (1Ph)": { indoor: 'EVV17BS', outdoor: 'CRV17BS', liquid: 9.52, gas: 19.05, doc: 'actronAdvB', page: 51 },
  "Actron Advance CRV17BT / EVV17BS - 17.0kW (3Ph)": { indoor: 'EVV17BS', outdoor: 'CRV17BT', liquid: 9.52, gas: 19.05, doc: 'actronAdvB', page: 51 },
};

/** "Fujitsu General, Ducted Range brochure …, page 24", or '' when the model has not been checked. */
export function pipeSource(model) {
  const c = Object.hasOwn(PIPE_CHECKED, model ?? '') ? PIPE_CHECKED[model] : null;
  if (!c) return '';
  const d = PIPE_DOCS[c.doc];
  return `${d.maker}, ${d.title}${c.page ? `, page ${c.page}` : ''}`;
}
