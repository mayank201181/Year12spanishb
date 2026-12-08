/* Scene 1: 2.1 Ocio, vacaciones y turismo sostenible (SL).
   Covers the 3 tourism models, Barcelona/Mallorca/Canarias overtourism, Galápagos/Machu Picchu/Costa Rica
   sustainable tourism, Camino de Santiago/Oaxaca/Patagonia slow travel, Paper 2 lexical bias,
   IGCSE -> IB Band 10-12 Paper 1 upgrade, and Blog/Diario vs Artículo/Informe register choice. */
scene('turismo', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('sofia');

  // 1. Showpiece: 3 Tourism Models panel ('models')
  const modG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, modG);
  T(modG, 0, -176, 'OCIO Y VIAJES · THREE IB TOURISM MODELS', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(modG, 0, -144, 'Moving from IGCSE holiday descriptions (B1) to ethical & ecological debates (B2–C1)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const cols = [
    ['1. TURISMO DE MASAS', 'Sol y playa · Cruceros', 'Masificación,\npisos turísticos,\ngentrificación', '#FF6B6B', -222],
    ['2. ECOTURISMO', 'Turismo sostenible', 'Capacidad de carga,\nhuella ecológica,\ndesestacionalización', '#56D69B', 0],
    ['3. VIAJE LENTO', 'Intercambio cultural', 'Inmersión lingüística,\nempatía intercultural\nvs folclorización', '#38BDF8', 222],
  ].map(([h, sub, body, col, cx]) => {
    const cg = G(modG); tr(cg, cx, 16);
    E('rect', { x: -102, y: -128, width: 204, height: 256, rx: 16, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -92, h, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -60, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    E('line', { x1: -78, y1: -40, x2: 78, y2: -40, stroke: col, 'stroke-width': 1.5, opacity: 0.45 }, cg);
    T(cg, 0, -2, body, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 26 });
    return cg;
  });
  T(modG, 0, 184, 'Always weigh **economic revenue (divisas)** against **social & environmental limits**!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 2. Mass Tourism Case Studies ('mass')
  const massG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.bad, 'stroke-width': 4 }, massG);
  T(massG, 0, -176, 'TURISMO DE MASAS · HISPANIC CASE STUDIES', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const bcn = G(massG); tr(bcn, 0, -76);
  E('rect', { x: -326, y: -62, width: 652, height: 124, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, bcn);
  T(bcn, -304, -26, 'BARCELONA (ESPAÑA)', { size: 20, weight: 800, fill: '#FFE45C' });
  T(bcn, -304, 6, '• Raised **tasa turística** & curbed city-centre cruise terminals', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(bcn, -304, 34, '• Plans to phase out **10,000+ pisos turísticos** licences by **2028**', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const mal = G(massG); tr(mal, 0, 66);
  E('rect', { x: -326, y: -56, width: 652, height: 112, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, mal);
  T(mal, -304, -22, 'MALLORCA & ISLAS CANARIAS', { size: 20, weight: 800, fill: '#FFE45C' });
  T(mal, -304, 10, '• **Masificación turística** & **gentrificación** drive **encarecimiento del alquiler**', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mal, -304, 38, '• **Empleo estacional** & water strain vs **pérdida de tejido vecinal**', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  T(massG, 0, 178, 'Key B2–C1 lexis: **masificación · turistificación · temporada alta · pisos turísticos**', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 3. Sustainable Tourism & Ecotourism ('eco')
  const ecoG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.good, 'stroke-width': 4 }, ecoG);
  T(ecoG, 0, -176, 'ECOTURISMO Y TURISMO SOSTENIBLE', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const ecoRows = [
    ['GALÁPAGOS (EC)', 'Strict quotas, biosecurity, naturalist guides & fees', '#22C55E', -102],
    ['MACHU PICCHU (PE)', 'Capped daily tickets & timed one-way circuits', '#14B8A6', -22],
    ['COSTA RICA', 'Certificación de sostenibilidad & economía local', '#38BDF8', 58],
  ].map(([place, desc, col, yy]) => {
    const rg = G(ecoG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -32, width: 656, height: 64, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -312, 6, place, { size: 15, weight: 800, fill: col });
    T(rg, -138, 6, desc, { size: 14.5, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });

  E('rect', { x: -328, y: 112, width: 656, height: 84, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2 }, ecoG);
  T(ecoG, 0, 144, '**Capacidad de carga** (visitor limit) · **Huella ecológica** · **Desestacionalización**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ecoG, 0, 174, 'Nuance / Counter-argument: Higher conservation fees can risk **turismo elitista**!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });

  // 4. Slow Travel & Cultural Exchange ('slow')
  const slowG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, slowG);
  T(slowG, 0, -174, 'VIAJE LENTO E INTERCAMBIO CULTURAL', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const slowPlaces = [
    ['CAMINO DE SANTIAGO', 'España · Walking pilgrimage & local hospitality', '#F5B731', -88],
    ['OAXACA (MÉXICO)', 'Indigenous artisan co-ops & turismo comunitario', '#FB7185', -6],
    ['PATAGONIA (AR/CL)', 'Low-impact conservation trails & nature immersion', '#56D69B', 76],
  ].map(([t_, sub_, col, yy]) => {
    const sg = G(slowG); tr(sg, 0, yy);
    E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, sg);
    T(sg, -308, 6, t_, { size: 15, weight: 800, fill: col });
    T(sg, -92, 6, sub_, { size: 14.2, weight: 700, fill: '#F8FAFC', font: FB });
    return sg;
  });
  T(slowG, 0, 152, 'Goal: **inmersión lingüística**, **ampliar horizontes**, **empatía intercultural**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(slowG, 0, 184, 'Warning: Avoid **folclorización** (treating local people as decorative scenery)!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 5. Paper 2 Editorial Bias Detector ('bias')
  const biasG = ibspbCompare(d.fg,
    { title: 'HOSTILE / ALARMIST', col: '#FF6B6B',
      body: '• **«turista»** (outsider / consumer)\n• **«turismofobia»** (frames locals as irrational haters)\n• Minimises resident housing stress' },
    { title: 'RIGHTS & EMPATHY', col: '#56D69B',
      body: '• **«visitante»** (respectful guest)\n• **«defensa del derecho a la vivienda»**\n• Critiques unregulated economic model, not people' },
    { w: 710 });

  // 6. Showpiece: IGCSE -> IB Band 10-12 Paper 1 Upgrade ('upgrade')
  const upG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, upG);
  T(upG, 0, -176, 'PAPER 1 ARTÍCULO · IGCSE → IB BAND 10–12 UPGRADE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -144, width: 652, height: 92, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, upG);
  T(upG, -308, -110, '✗ IGCSE LEVEL (GENERIC):', { size: 16, weight: 800, fill: '#FCA5A5' });
  T(upG, -308, -76, '«El turismo es bueno porque da dinero, pero hay mucha gente en Barcelona y es caro.»', { size: 13.8, weight: 700, fill: '#E2E8F0', font: FB });

  const upArr = arrow(upG, 0, -48, 0, -14, { color: '#56D69B', width: 5, head: 14 });

  const ibBox = G(upG);
  E('rect', { x: -326, y: -6, width: 652, height: 152, rx: 16, fill: 'rgba(34,197,94,0.15)', stroke: '#56D69B', 'stroke-width': 3.5 }, ibBox);
  T(ibBox, -308, 26, '✓ IB BAND 10–12 (CONCESSION + B2–C1 LEXIS + HISPANIC CASE):', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(ibBox, -308, 58, '«**Si bien es cierto que** el sector turístico es un **motor económico** vital para', { size: 14.8, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ibBox, -308, 86, '**Barcelona**, la **masificación descontrolada** ha provocado un grave', { size: 14.8, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ibBox, -308, 114, '**encarecimiento de la vivienda** y el **desplazamiento del vecindario local**.»', { size: 14.8, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  T(upG, 0, 182, 'Formula: **Si bien es cierto que + indicativo, no obstante / sin embargo + …**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  // 7. Register Check ('register')
  const regCheck = ibspbCompare(d.fg,
    { title: 'BLOG / DIARIO', col: '#38BDF8',
      body: '• Audience: peers or personal self\n• Register: warm, **tú / vosotros** or 1st person\n• Personal travel & exchange reflections' },
    { title: 'ARTÍCULO / INFORME', col: '#F5B731',
      body: '• Audience: public readers or council\n• Register: semiformal / formal, balanced\n• Weighs **divisas** vs **capacidad de carga**' },
    { w: 710 });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mass') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('eco') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('slow') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('bias') - 0.05, { conf: 'registro', cast: { registro: { x: 235, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('upgrade') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('register') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(modG, at('models') + 0.06, end('models') + 0.2, 780, 385);
  d.pop(massG, at('mass') + 0.06, end('mass') + 0.2, 780, 385);
  d.pop(ecoG, at('eco') + 0.06, end('eco') + 0.2, 780, 385);
  d.pop(slowG, at('slow') + 0.06, end('slow') + 0.2, 780, 385);
  d.pop(biasG, at('bias') + 0.06, end('bias') + 0.2, 780, 385);
  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.2, 780, 385);
  d.pop(regCheck, at('register') + 0.06, end('register') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('models') && t <= end('models') + 0.3) {
      cols.forEach((cg, i) => op(cg, P(t, at('models') + 0.25 + i * 0.65, 0.4, pop)));
    }
    if (t >= at('eco') && t <= end('eco') + 0.3) {
      ecoRows.forEach((rg, i) => op(rg, P(t, at('eco') + 0.3 + i * 0.75, 0.4, pop)));
    }
    if (t >= at('slow') && t <= end('slow') + 0.3) {
      slowPlaces.forEach((sg, i) => op(sg, P(t, at('slow') + 0.2 + i * 0.55, 0.4, pop)));
    }
    if (t >= at('upgrade') && t <= end('upgrade') + 0.3) {
      upArr.set(P(t, mid('upgrade', 0.22), 0.5, easeOut));
      op(ibBox, P(t, mid('upgrade', 0.3), 0.5, pop));
    }
  };
});
