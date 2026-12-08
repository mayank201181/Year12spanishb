/* Scene 1: 5.1 Medio ambiente y crisis climática (SL).
   Showpiece 1: Animated Theme 5 Compartir el planeta 4-Pillar Wheel ->
   La Amazonia carbon sink & tipping point -> Spain desertification & Doñana aquifers ->
   Showpiece 2: Linear Usar y Tirar vs Animated Economía Circular 4R Cycle ->
   Showpiece 3: Costa Rica PES Forest Recovery & >98% Renewables Gauge ->
   Spain wind & solar farmland debate -> B1->B2/C1 Eco-Lexis & False-Friend Alarm. */
scene('planeta', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('sofia');

  // 1. Showpiece: Theme 5 Compartir el Planeta 4-Pillar Wheel ('wheel')
  const wheelG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, wheelG);
  T(wheelG, 0, -186, 'THEME 5: COMPARTIR EL PLANETA — CORE PILLARS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ringEl = E('circle', { cx: 0, cy: 6, r: 126, fill: 'none', stroke: 'rgba(34,197,94,0.42)', 'stroke-width': 3.5, 'stroke-dasharray': '10 8' }, wheelG);
  const pillarDefs = [
    ['Medio ambiente', 'Climate & sustainability', -142, -88, '#22C55E', true],
    ['Derechos y paz', 'Rights, equality & memory', 142, -88, '#38BDF8', false],
    ['Globalización', 'Fair trade & ethics', -142, 100, '#F5B731', false],
    ['Urbano y rural', 'España vaciada vs megacities', 142, 100, '#FB7185', false],
  ];
  pillarDefs.forEach(([, , x, y, col, active]) => {
    E('line', { x1: 0, y1: 6, x2: x, y2: y, stroke: col, 'stroke-width': active ? 4 : 2.5, opacity: active ? 0.9 : 0.6 }, wheelG);
  });
  E('circle', { cx: 0, cy: 6, r: 62, fill: '#133128', stroke: '#56D69B', 'stroke-width': 4 }, wheelG);
  T(wheelG, 0, 0, 'PLANETA', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wheelG, 0, 22, 'B2 → C1', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const pillars = pillarDefs.map(([es, en, x, y, col, active]) => {
    const ng = G(wheelG); tr(ng, x, y);
    E('rect', { x: -130, y: -32, width: 260, height: 64, rx: 14, fill: active ? '#133128' : '#121829', stroke: col, 'stroke-width': active ? 3.5 : 2.5 }, ng);
    T(ng, 0, -5, es, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 18, en, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  });
  T(wheelG, 0, 196, '+ **[HL] Contraargumentación C1:** Si bien… no obstante… de ahí que + subj.', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. La Amazonia Carbon Sink & Tipping Point ('amazonia')
  const amzG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, amzG);
  T(amzG, 0, -178, 'LA DEFORESTACIÓN DE LA AMAZONIA', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(amzG, 0, -148, 'Perú · Colombia · Ecuador · Bolivia · Brasil', { size: 16, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  const amzDrivers = [
    ['la tala ilegal', 'Illegal logging', -164, -76],
    ['la ganadería extensiva', 'Extensive cattle ranching', 164, -76],
    ['la minería informal', 'Informal mining', -164, 6],
    ['los incendios provocados', 'Arson wildfires', 164, 6],
  ];
  amzDrivers.forEach(([es, en, cx, cy]) => {
    E('rect', { x: cx - 152, y: cy - 30, width: 304, height: 60, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 2.5 }, amzG);
    T(amzG, cx, cy - 3, es, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
    T(amzG, cx, cy + 20, en, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // Carbon sink + tipping-point meter
  E('rect', { x: -316, y: 62, width: 632, height: 132, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 3 }, amzG);
  T(amzG, 0, 96, 'Vital **sumidero de carbono** (carbon sink) & **biodiversidad**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  const tipBar = meter(amzG, { w: 460, h: 24, color: '#EF4444', track: '#1E293B' });
  tr(tipBar, -230, 118);
  T(amzG, 0, 174, 'Risk: pushing the rainforest past an irreversible **punto de no retorno**!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 3. Spain Desertification & Parque Nacional de Doñana ('donana')
  const donG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, donG);
  T(donG, 0, -178, 'DESERTIFICACIÓN Y ESTRÉS HÍDRICO: ESPAÑA Y DOÑANA', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left stat panel: 3/4 Spain desertification
  E('rect', { x: -324, y: -136, width: 296, height: 264, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: IBSPB.gold, 'stroke-width': 3 }, donG);
  T(donG, -176, -92, '~3 / 4', { size: 52, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(donG, -176, -52, 'of mainland Spain at', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(donG, -176, -28, '**desertificación** risk', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FCA5A5', font: FB });
  T(donG, -176, 14, 'Murcia · Almería · Andalucía', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(donG, -176, 42, '(+ northern Mexico)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(donG, -176, 86, '**sequía** · **estrés hídrico**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });

  // Right case panel: Parque Nacional de Doñana
  E('rect', { x: -8, y: -136, width: 332, height: 264, rx: 16, fill: 'rgba(56,189,248,0.13)', stroke: '#38BDF8', 'stroke-width': 3 }, donG);
  T(donG, 158, -98, 'PARQUE NACIONAL DE DOÑANA', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(donG, 158, -64, 'Flagship Wetland Tension', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  // Dropping aquifer bar
  T(donG, 158, -28, 'Aquifer Level (sobreexplotación)', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const aqBar = meter(donG, { w: 260, h: 22, color: '#38BDF8', track: '#0F172A' });
  tr(aqBar, 28, -14);
  T(donG, 158, 42, '• Multi-year drought & illegal boreholes', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(donG, 158, 70, '• Intensive strawberry irrigation', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(donG, 158, 102, '**Rural livelihoods vs wetland survival**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  T(donG, 0, 174, 'Paper 1 & IO Gold: cite **Doñana** to show economy-vs-ecology nuance!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 4. Showpiece: Linear Usar y Tirar vs Animated Economía Circular 4R ('circular')
  const circG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, circG);
  T(circG, 0, -178, 'USAR Y TIRAR vs LA ECONOMÍA CIRCULAR (LAS 4R)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Linear model
  E('rect', { x: -326, y: -136, width: 280, height: 292, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, circG);
  T(circG, -186, -102, '✗ MODELO LINEAL', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(circG, -186, -74, '«Usar y tirar»', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  ['1. Extraer', '2. Usar', '3. Tirar (residuos)'].forEach((lbl, idx) => {
    E('rect', { x: -292, y: -54 + idx * 48, width: 212, height: 36, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#F87171', 'stroke-width': 2 }, circG);
    T(circG, -186, -30 + idx * 48, lbl, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEE2E2', font: FB });
  });
  T(circG, -186, 108, 'Fuelled by **la obsolescencia**', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(circG, -186, 130, '**programada** (built to fail early)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // Right: Circular 4R loop
  E('rect', { x: -24, y: -136, width: 350, height: 292, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, circG);
  T(circG, 151, -98, '✓ ECONOMÍA CIRCULAR', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const loopRing = E('circle', { cx: 151, cy: 26, r: 84, fill: 'none', stroke: '#56D69B', 'stroke-width': 6, 'stroke-dasharray': '22 14' }, circG);
  T(circG, 151, 32, '4R', { size: 32, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rNodes = [
    ['Reducir', 151, -56, '#22C55E'],
    ['Reparar', 256, 26, '#38BDF8'],
    ['Reutilizar', 151, 108, '#F5B731'],
    ['Reciclar', 46, 26, '#A78BFA'],
  ];
  rNodes.forEach(([lbl, cx, cy, col]) => {
    E('rect', { x: cx - 54, y: cy - 20, width: 108, height: 40, rx: 12, fill: '#0F172A', stroke: col, 'stroke-width': 3 }, circG);
    T(circG, cx, cy + 6, lbl, { size: 16, weight: 800, anchor: 'middle', fill: col });
  });
  T(circG, 0, 192, 'Move past «reciclar» alone — design out waste across **las 4R**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Showpiece: Costa Rica PES Forest Recovery & >98% Renewables ('costarica')
  const crG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, crG);
  T(crG, 0, -178, 'COSTA RICA: REFORESTATION & RENEWABLE POWER', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: 1996 PES Law forest recovery
  E('rect', { x: -322, y: -140, width: 644, height: 146, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, crG);
  T(crG, 0, -106, '1996 Pago por Servicios Ambientales (PES Law)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(crG, -296, -68, '1980s Forest Cover: ~25%', { size: 15.5, weight: 700, fill: '#FCA5A5', font: FB });
  const fBarOld = meter(crG, { w: 230, h: 18, color: '#F59E0B', track: '#0F172A' }); tr(fBarOld, -296, -54); fBarOld.set(0.25);
  T(crG, 26, -68, 'Today Forest Cover: >50%!', { size: 15.5, weight: 800, fill: '#56D69B', font: FB });
  const fBarNew = meter(crG, { w: 270, h: 18, color: '#22C55E', track: '#0F172A' }); tr(fBarNew, 26, -54);
  T(crG, 0, -8, 'Paid landowners to protect watersheds, biodiversity & carbon storage!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom box: >98% renewables gauge
  E('rect', { x: -322, y: 24, width: 644, height: 162, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, crG);
  T(crG, -196, 108, '>98%', { size: 54, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crG, -196, 144, 'fuentes renovables', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(crG, 114, 68, 'Electricity from clean sources:', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(crG, 114, 104, '**Hidroeléctrica · Geotérmica**', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(crG, 114, 136, '**Eólica · Solar**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  const renBar = meter(crG, { w: 320, h: 16, color: '#56D69B', track: '#0F172A' }); tr(renBar, -46, 154);

  // 6. Spain Wind & Solar Photovoltaics + Rural Debate ('spain')
  const espG = ibspbCompare(d.fg,
    { title: '✓ SPAIN CLEAN ENERGY LEADER', col: '#56D69B',
      body: 'European leader in:\n• **energía eólica** (wind power)\n• **energía solar fotovoltaica**\n\nCrucial engine of **la transición energética**.' },
    { title: '⚖ RURAL LAND-USE DEBATE', col: '#F5B731',
      body: 'Nuanced Band 10–12 tension:\n• Rural communities debate the impact of **giant solar plants on farmland**\n• Proves green transitions still require local dialogue!' },
    { w: 720 });

  // 7. B1 -> B2/C1 Eco-Lexis & False Friend Alarm ('lexico')
  const lexG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.bad, 'stroke-width': 4 }, lexG);
  T(lexG, 0, -174, 'B2–C1 ECO-LEXIS UPGRADE & FALSE-FRIEND ALARM', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lexRows = [
    ['basura', 'Upgrade to **residuos**, **huella de carbono**, **huella ecológica**', -98],
    ['preservativos', 'Means **CONDOMS**! Use **conservación** (food: **conservantes**)', -24],
    ['actualmente', 'Means **currently** — use **en realidad** or **de hecho**!', 50],
    ['sumidero', '**sumidero de carbono** (carbon sink) · **estrés hídrico**', 124],
  ].map(([tag, desc, yy]) => {
    const rg = G(lexG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -26, width: 158, height: 52, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBSPB.gold, 'stroke-width': 2 }, rg);
    T(rg, -247, 7, tag, { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -152, 6, desc, { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });
  lexG.step = n => lexRows.forEach((rg, i) => op(rg, clamp(n - i)));

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('amazonia') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('donana') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'sad' } } })
    .shot(at('circular') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('costarica') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('spain') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lexico') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'annoyed' } } });

  d.pop(wheelG, at('wheel') + 0.06, end('wheel') + 0.2, 780, 385);
  d.pop(amzG, at('amazonia') + 0.06, end('amazonia') + 0.2, 780, 385);
  d.pop(donG, at('donana') + 0.06, end('donana') + 0.2, 780, 385);
  d.pop(circG, at('circular') + 0.06, end('circular') + 0.2, 780, 385);
  d.pop(crG, at('costarica') + 0.06, end('costarica') + 0.2, 780, 385);
  d.pop(espG, at('spain') + 0.06, end('spain') + 0.2, 780, 385);
  d.pop(lexG, at('lexico') + 0.06, end('lexico') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('wheel') && t <= end('wheel') + 0.3) {
      if (!S.reduce) attr(ringEl, 'stroke-dashoffset', (t * 22) % 36);
      pillars.forEach((ng, i) => op(ng, P(t, at('wheel') + 0.15 + i * 0.35, 0.35, pop)));
    }
    if (t >= at('amazonia') && t <= end('amazonia') + 0.3) {
      tipBar.set(lerp(0.25, 0.88, P(t, at('amazonia') + 0.4, 2.2, easeOut)));
    }
    if (t >= at('donana') && t <= end('donana') + 0.3) {
      aqBar.set(lerp(0.78, 0.22, P(t, at('donana') + 0.4, 2.2, easeOut)));
    }
    if (t >= at('circular') && t <= end('circular') + 0.3) {
      if (!S.reduce) attr(loopRing, 'stroke-dashoffset', -(t * 28) % 36);
    }
    if (t >= at('costarica') && t <= end('costarica') + 0.3) {
      fBarNew.set(lerp(0.25, 0.56, P(t, at('costarica') + 0.3, 1.4, easeOut)));
      renBar.set(lerp(0.1, 0.98, P(t, mid('costarica', 0.35), 1.4, easeOut)));
    }
    if (t >= at('lexico') && t <= end('lexico') + 0.4) {
      lexG.step(1 + (t - at('lexico')) / 1.4);
    }
  };
});
