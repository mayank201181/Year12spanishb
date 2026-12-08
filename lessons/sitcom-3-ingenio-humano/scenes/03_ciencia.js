/* Scene 3: 3.3 Tecnología, ciencia y brecha digital (SL).
   Hispanophone Clean-Tech & Astronomy Showcase (Spain, Costa Rica ~98%, Atacama Cerro Dominador & ALMA) ->
   Margarita Salas & Phi29 DNA Helix Spotlight -> Showpiece 3: Animated Brecha Digital Spectrum ->
   Obsolescencia Programada & E-Waste -> Theme 3 False Friends & Tildes Alarm -> Bridge to P-A-S-E Passives. */
scene('ciencia', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('cultura'); d.who('profe_gil'); d.who('sofia'); d.who('registro');

  // 1. Hispanophone Clean-Tech & Astronomy Showcase ('hub')
  const hubG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, hubG);
  T(hubG, 0, -180, 'HISPANOPHONE CLEAN ENERGY & SCIENCE LEADERS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hubs = [
    ['ESPAÑA', 'Wind & solar grids', 'Leading European renewable', 'engineering & transition', -218, '#38BDF8'],
    ['COSTA RICA', '~98% RENEWABLE', 'Electricity from hydro,', 'wind, solar & geothermal', 0, '#22C55E'],
    ['ATACAMA, CHILE', 'CERRO DOMINADOR', '1st LatAm solar thermal tower', '+ ALMA radio observatory', 218, '#F5B731'],
  ].map(([cty, big, l1, l2, cx, col]) => {
    const g = G(hubG); tr(g, cx, -10);
    E('rect', { x: -102, y: -124, width: 204, height: 248, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -86, cty, { size: 17, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -86, y: -62, width: 172, height: 52, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 1.8 }, g);
    T(g, 0, -30, big, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 26, l1, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(g, 0, 52, l2, { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });
  T(hubG, 0, 174, 'Key IB Lexis: **las energías renovables · la transición energética**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 2. Margarita Salas & Phi29 DNA Helix Spotlight ('salas')
  const salasG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, salasG);
  T(salasG, 0, -180, 'BIOTECNOLOGÍA: MARGARITA SALAS (CSIC)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated DNA helix on left of panel
  const dnaG = G(salasG); tr(dnaG, -210, 10);
  E('rect', { x: -108, y: -146, width: 216, height: 292, rx: 16, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, dnaG);
  const dnaRungs = [];
  for (let i = 0; i < 8; i++) {
    const y = -108 + i * 30;
    const ln = E('line', { x1: -44, y1: y, x2: 44, y2: y, stroke: '#94A3B8', 'stroke-width': 3 }, dnaG);
    const d1 = E('circle', { cx: -44, cy: y, r: 7, fill: '#FB7185' }, dnaG);
    const d2 = E('circle', { cx: 44, cy: y, r: 7, fill: '#56D69B' }, dnaG);
    dnaRungs.push({ ln, d1, d2, i });
  }
  T(dnaG, 0, 128, 'Enzima Phi29', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Info panel on right
  E('rect', { x: -78, y: -136, width: 404, height: 292, rx: 16, fill: 'rgba(15,23,42,0.9)', stroke: IBSPB.gold, 'stroke-width': 3 }, salasG);
  T(salasG, -54, -96, 'SPANISH MOLECULAR BIOLOGIST', { size: 16.5, weight: 800, fill: '#7DD3FC' });
  T(salasG, -54, -56, '• Discovered **Phi29 DNA polymerase**', { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(salasG, -54, -22, '• Amplifies trace DNA millions of times', { size: 16, weight: 700, fill: '#E2E8F0', font: FB });
  T(salasG, -54, 14, '• **Most profitable patent** in Spanish', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(salasG, -54, 42, '  public science (CSIC)', { size: 16, weight: 700, fill: '#CBD5E1', font: FB });
  E('rect', { x: -56, y: 66, width: 360, height: 68, rx: 10, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, salasG);
  T(salasG, 124, 94, 'el avance científico · el hallazgo · la patente', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });
  T(salasG, 124, 120, 'biotecnología · robótica médica · IA médica', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Showpiece: Animated Brecha Digital Spectrum ('brecha')
  const brechaG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.bad, 'stroke-width': 4 }, brechaG);
  T(brechaG, 0, -180, 'LA BRECHA DIGITAL (THE DIGITAL DIVIDE)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Connected Urban Hub
  E('rect', { x: -324, y: -136, width: 280, height: 176, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, brechaG);
  T(brechaG, -184, -98, 'URBAN TECH HUB', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(brechaG, -184, -60, 'Madrid AI medical system', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brechaG, -184, -30, 'Diagnoses rare diseases 2x faster', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(brechaG, -184, 8, 'High-speed fibre & devices', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Gap Crack / Lightning Bolt in center
  T(brechaG, 0, -56, 'VS', { size: 30, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right: Rural Connectivity Gap
  E('rect', { x: 44, y: -136, width: 280, height: 176, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, brechaG);
  T(brechaG, 184, -98, 'RURAL ACCESS GAP', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(brechaG, 184, -60, 'La España vaciada & rural LatAm', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(brechaG, 184, -30, 'Andean clinics lack power & net', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(brechaG, 184, 8, 'Low conectividad rural', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Animated Spectrum Bar at bottom
  E('rect', { x: -300, y: 74, width: 600, height: 24, rx: 12, fill: linGrad('#22C55E', '#EF4444', false), stroke: '#FFFFFF', 'stroke-width': 2 }, brechaG);
  const sliderPin = E('circle', { cx: -240, cy: 86, r: 16, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 4 }, brechaG);
  T(brechaG, 0, 140, 'Does innovation **reduce** or **widen** socioeconomic inequality?', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(brechaG, 0, 172, 'Cite public infrastructure + **la conectividad rural** in essays & IO!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#5EEAD4', font: FB });

  // 4. Obsolescencia Programada & E-Waste ('waste')
  const wasteG = ibspbCard(d.fg,
    '**HARDWARE & AUTOMATION ETHICS:**\n• **La obsolescencia programada**: devices engineered to fail early\n• Drives **residuos electrónicos** (**basura electrónica**)\n• **La automatización** & **la inteligencia artificial generativa** reshape creative and industrial work amid **la transición energética**!',
    { w: 720, size: 21, tab: 'TECH SUSTAINABILITY & JOBS', tabCol: '#B45309', stroke: IBSPB.gold, boldFill: '#FFE45C' });

  // 5. Theme 3 False Friends & Accents Alarm ('friends')
  const ffG = ibspbSteps(d.fg, 'THEME 3 FALSE FRIENDS & TILDES ALARM', [
    ['actualmente', 'Means **currently** — use **en realidad**!'],
    ['soportar', 'Means **endure** — use **apoyar**!'],
    ['las noticias', 'Countable news — NEVER **las nuevas**!'],
    ['TILDES', '**tecnología, científico, análisis, público**'],
    ['NO ACCENT', '**algoritmo** takes ZERO accent mark!'],
  ], { w: 720, stroke: IBSPB.bad });

  // 6. Bridge to Objective Scientific Spanish ('objective')
  const objG = ibspbCard(d.fg,
    '**WRITING SCIENTIFIC ARTICLES & REPORTS (B2–C1):**\nStop translating English passives («is made by») word-for-word!\nNext up: Modo\'s **4 authentic Spanish passive & impersonal structures** (**P-A-S-E**) for Band 10–12 journalistic prose!',
    { w: 710, size: 22, tab: 'GRAMMAR BRIDGE · NEXT SCENE', tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('salas') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('brecha') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('waste') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('friends') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'annoyed' } } })
    .shot(at('objective') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(hubG, at('hub') + 0.06, end('hub') + 0.2, 780, 385);
  d.pop(salasG, at('salas') + 0.06, end('salas') + 0.2, 780, 385);
  d.pop(brechaG, at('brecha') + 0.06, end('brecha') + 0.2, 780, 385);
  d.pop(wasteG, at('waste') + 0.06, end('waste') + 0.2, 780, 385);
  d.pop(ffG, at('friends') + 0.06, end('friends') + 0.2, 780, 385);
  d.pop(objG, at('objective') + 0.06, end('objective') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('hub') && t <= end('hub') + 0.3) {
      hubs.forEach((g, i) => op(g, P(t, at('hub') + 0.12 + i * 0.5, 0.38, pop)));
    }
    if (t >= at('salas') && t <= end('salas') + 0.3) {
      const ph = S.reduce ? 0 : t * 2.2;
      dnaRungs.forEach(({ ln, d1, d2, i }) => {
        const dx = Math.sin(ph + i * 0.72) * 48;
        attr(ln, 'x1', -dx); attr(ln, 'x2', dx);
        attr(d1, 'cx', -dx); attr(d2, 'cx', dx);
      });
    }
    if (t >= at('brecha') && t <= end('brecha') + 0.3) {
      const p = P(t, at('brecha') + 0.4, 2.2, ease);
      attr(sliderPin, 'cx', lerp(-220, 220, p));
    }
    if (t >= at('friends') && t <= end('friends') + 0.3) {
      ffG.step(1 + (t - at('friends')) / 1.25);
    }
  };
});
