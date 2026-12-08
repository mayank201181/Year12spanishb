/* Scene 1: Estilos de vida, salud y bienestar (SL).
   Showpiece 1: 5-Subtopic Identidades Wheel highlighting Lifestyles & Health ->
   Draft A vs Draft B blog upgrade -> Dieta mediterránea & La sobremesa ->
   Showpiece 2: Black Octagonal Sellos de Advertencia (Chile 2016, Mexico 2020) ->
   Mental health & Spain's 024 helpline -> Bogotá's Sunday Ciclovía -> False friends alert. */
scene('estilos', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('registro'); d.who('cultura'); d.who('sofia');

  // 1. Showpiece: 5-Subtopic Identidades Wheel ('wheel')
  const wheelG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, wheelG);
  T(wheelG, 0, -186, 'THEME 1: IDENTIDADES — 5 PRESCRIBED SUB-TOPICS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Outer rotating dashed ring + spoke lines behind opaque pills + centre hub
  const ringEl = E('circle', { cx: 0, cy: 14, r: 132, fill: 'none', stroke: 'rgba(251,113,133,0.40)', 'stroke-width': 3.5, 'stroke-dasharray': '10 8' }, wheelG);
  const spokeDefs = [
    ['Estilos de vida', 'Lifestyles', -90, '#FB7185', true],
    ['Salud y bienestar', 'Health & well-being', -18, '#22C55E', true],
    ['Creencias y valores', 'Beliefs & values', 54, '#38BDF8', false],
    ['Subculturas', 'Youth subcultures', 126, '#A78BFA', false],
    ['Lengua e identidad', 'Language & identity', 198, '#F5B731', false],
  ];
  spokeDefs.forEach(([, , deg, col, active]) => {
    const rad = deg * Math.PI / 180;
    const x = Math.cos(rad) * 204, y = 14 + Math.sin(rad) * 124;
    E('line', { x1: Math.cos(rad) * 60, y1: 14 + Math.sin(rad) * 60, x2: x, y2: y, stroke: col, 'stroke-width': active ? 4 : 2.5, opacity: active ? 0.9 : 0.55 }, wheelG);
  });
  E('circle', { cx: 0, cy: 14, r: 62, fill: '#311E42', stroke: IBSPB.gold, 'stroke-width': 4 }, wheelG);
  T(wheelG, 0, 8, 'IDENTIDADES', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wheelG, 0, 29, 'Band 10–12', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const spokes = spokeDefs.map(([es, en, deg, col, active]) => {
    const rad = deg * Math.PI / 180;
    const x = Math.cos(rad) * 204, y = 14 + Math.sin(rad) * 124;
    const ng = G(wheelG); tr(ng, x, y);
    E('rect', { x: -98, y: -28, width: 196, height: 56, rx: 14, fill: active ? '#133128' : '#121829', stroke: col, 'stroke-width': active ? 3.5 : 2.5 }, ng);
    T(ng, 0, -4, es, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 17, en, { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  });
  T(wheelG, 0, 196, 'Move from IGCSE «¿Qué haces en tu tiempo libre?» → IB **B2–C1 analysis**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Draft A vs Draft B Comparison ('drafts')
  const draftsG = ibspbCompare(d.fg,
    { title: '✗ DRAFT A · IGCSE B1', col: '#FF6B6B',
      body: '«Es importante dormir ocho horas porque los jóvenes están muy cansados y tienen estrés.»\n\n• Flat infinitive (**dormir**)\n• Generic words (**cansados, estrés**)' },
    { title: '✓ DRAFT B · IB BAND 10–12', col: '#56D69B',
      body: '«**Resulta imprescindible que** los adolescentes **prioricen** el **descanso nocturno** para combatir el **agotamiento crónico** y salvaguardar su **equilibrio emocional**.»\n\n• **Impersonal subjunctive + B2–C1 lexis**' },
    { w: 720 });

  // 3. Spain's Dieta Mediterránea & La Sobremesa ('dieta')
  const dietaG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, dietaG);
  T(dietaG, 0, -178, 'SPAIN: LA DIETA MEDITERRÁNEA & LA SOBREMESA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left card: Pillars of the diet
  E('rect', { x: -326, y: -140, width: 306, height: 246, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 3 }, dietaG);
  T(dietaG, -173, -104, 'MEDITERRANEAN MODEL', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(dietaG, -173, -62, '• Aceite de oliva virgen extra', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dietaG, -173, -24, '• Las legumbres y pescado azul', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(dietaG, -173, 14, '• Productos de temporada', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -306, y: 38, width: 266, height: 52, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2 }, dietaG);
  T(dietaG, -173, 60, 'Modern Tension: obesidad infantil', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(dietaG, -173, 80, '& alimentos ultraprocesados', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FEE2E2', font: FB });

  // Right card: La sobremesa cultural anchor
  const sobCard = G(dietaG); tr(sobCard, 173, -17);
  E('rect', { x: -153, y: -123, width: 306, height: 246, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: IBSPB.gold, 'stroke-width': 3.5 }, sobCard);
  T(sobCard, 0, -84, 'LA SOBREMESA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sobCard, 0, -52, 'Unhurried post-meal conversation', { size: 16, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  // Little table illustration inside sobCard
  E('ellipse', { cx: 0, cy: 14, rx: 86, ry: 28, fill: '#78350F', stroke: '#FDE68A', 'stroke-width': 3 }, sobCard);
  [-56, 0, 56].forEach(cx => E('circle', { cx, cy: 10, r: 10, fill: '#F8FAFC', stroke: '#94A3B8', 'stroke-width': 2 }, sobCard));
  T(sobCard, 0, 74, 'Turns eating into social cohesion', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sobCard, 0, 98, '& protects mental well-being!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  T(dietaG, 0, 166, 'Paper 1 & IO Gold: health is a **social & cultural practice**, not just calories!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Showpiece: Latin America's Black Octagonal Sellos de Advertencia ('sellos')
  const sellosG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, sellosG);
  T(sellosG, 0, -178, 'LATIN AMERICA: SELLOS DE ADVERTENCIA & FOOD IDENTITY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeOct = (parent, cx, cy, l1, l2) => {
    const og = G(parent); tr(og, cx, cy);
    const r = 74, pts = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + i * Math.PI / 4;
      pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
    }
    E('polygon', { points: pts.join(' '), fill: '#09090B', stroke: '#FFFFFF', 'stroke-width': 5 }, og);
    E('polygon', { points: pts.join(' '), fill: 'none', stroke: '#09090B', 'stroke-width': 2, transform: 'scale(0.86)' }, og);
    T(og, 0, -12, l1, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(og, 0, 14, l2, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(og, 0, 40, 'MINISTERIO SALUD', { size: 9.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return og;
  };
  const oct1 = makeOct(sellosG, -210, -48, 'ALTO EN', 'AZÚCARES');
  const oct2 = makeOct(sellosG, -36, -48, 'EXCESO DE', 'SODIO');

  // Impact callout on right
  E('rect', { x: 64, y: -126, width: 262, height: 158, rx: 16, fill: 'rgba(251,113,133,0.12)', stroke: IBSPB.accent, 'stroke-width': 3 }, sellosG);
  T(sellosG, 195, -92, 'CHILE (2016) & MEXICO (2020)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(sellosG, 195, -56, '−24%', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sellosG, 195, -22, 'drop in Chilean sugary drink sales', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(sellosG, 195, 6, '+ Argentina & Colombia', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Ancestral staples bar at bottom
  E('rect', { x: -324, y: 66, width: 648, height: 118, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: IBSPB.teal, 'stroke-width': 3 }, sellosG);
  T(sellosG, 0, 102, 'LA SOBERANÍA ALIMENTARIA (Ancestral Staples)', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(sellosG, 0, 138, '**el maíz**  ·  **los frijoles**  ·  **la quinua**  ·  **el aguacate**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(sellosG, 0, 166, 'Plus sugary-drink taxes (impuestos a las bebidas azucaradas)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Mental Health & Spain's 024 Helpline ('mental')
  const mentalG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, mentalG);
  T(mentalG, 0, -178, 'BREAKING THE TABOO: LA SALUD MENTAL', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4 youth pressures tiles
  const pressures = [
    ['la ansiedad académica', 'Academic exam stress', -168, -96],
    ['el ciberacoso', 'Online bullying (acoso cibernético)', 168, -96],
    ['la presión estética', 'Social media filter pressure', -168, -14],
    ['coordinadores de bienestar', 'School well-being leads', 168, -14],
  ];
  pressures.forEach(([es, en, cx, cy]) => {
    E('rect', { x: cx - 154, y: cy - 32, width: 308, height: 64, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, mentalG);
    T(mentalG, cx, cy - 4, es, { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(mentalG, cx, cy + 20, en, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // 024 Helpline highlight box
  const box024 = G(mentalG); tr(box024, 0, 118);
  E('rect', { x: -322, y: -64, width: 644, height: 128, rx: 18, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3.5 }, box024);
  E('rect', { x: -298, y: -42, width: 132, height: 84, rx: 14, fill: '#15803D', stroke: '#86EFAC', 'stroke-width': 3 }, box024);
  T(box024, -232, 14, '024', { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(box024, -142, -18, 'Spain Free 24-Hour Helpline (Launched May 2022)', { size: 18, weight: 800, fill: '#56D69B' });
  T(box024, -142, 12, 'Over **100,000 calls** in year one — authentic IO anchor!', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(box024, -142, 40, 'Madrid · Bogotá · Buenos Aires · Ciudad de México', { size: 15, weight: 700, fill: '#CBD5E1', font: FB });

  // 6. Bogotá's Sunday Ciclovía ('ciclovia')
  const cicloG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, cicloG);
  T(cicloG, 0, -168, 'SPORT AS COMMUNITY IDENTITY: BOGOTÁ CICLOVÍA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Road strip with moving dashes
  E('rect', { x: -320, y: -110, width: 640, height: 112, rx: 14, fill: '#334155', stroke: '#94A3B8', 'stroke-width': 3 }, cicloG);
  const roadDash = E('path', { d: 'M-300,-54 L300,-54', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-dasharray': '26 22' }, cicloG);
  // Stylized bike icon gliding along road
  const bike = G(cicloG); tr(bike, -180, -56);
  E('circle', { cx: -24, cy: 14, r: 16, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, bike);
  E('circle', { cx: 24, cy: 14, r: 16, fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, bike);
  E('path', { d: 'M-24,14 L0,-10 L24,14 M0,-10 L-10,-22 M12,-18 L24,14', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 4, 'stroke-linecap': 'round' }, bike);

  const stats = [
    ['SINCE 1974', 'Every Sunday & holiday', -216],
    ['120+ km', 'Car-free main avenues', 0],
    ['1.5 MILLION', 'Cyclists, walkers & families', 216],
  ];
  stats.forEach(([big, sub, cx]) => {
    E('rect', { x: cx - 102, y: 28, width: 204, height: 108, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, cicloG);
    T(cicloG, cx, 72, big, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cicloG, cx, 108, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  T(cicloG, 0, 178, 'Promotes **el deporte inclusivo** & combats **el sedentarismo**!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 7. False Friends Alert ('friends')
  const ffG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.bad, 'stroke-width': 4 }, ffG);
  T(ffG, 0, -168, 'HEALTH & IDENTITY FALSE-FRIEND ALARM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ffRows = [
    ['sano', 'Use **sano / saludable** for healthy', -96],
    ['sensible', 'Means **sensitive** — use **sensato** for sensible!', -24],
    ['actualmente', 'Means **currently** — use **en realidad** for actually!', 48],
    ['soportar', 'Means **endure** — use **apoyar / respaldar** for support!', 120],
  ].map(([tag, desc, yy]) => {
    const rg = G(ffG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -25, width: 158, height: 50, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBSPB.gold, 'stroke-width': 2 }, rg);
    T(rg, -247, 7, tag, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -148, 6, desc, { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });
  ffG.step = n => ffRows.forEach((rg, i) => op(rg, clamp(n - i)));

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('drafts') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('dieta') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('sellos') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('mental') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ciclovia') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('friends') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'annoyed' } } });

  d.pop(wheelG, at('wheel') + 0.06, end('wheel') + 0.2, 780, 385);
  d.pop(draftsG, at('drafts') + 0.06, end('drafts') + 0.2, 780, 385);
  d.pop(dietaG, at('dieta') + 0.06, end('dieta') + 0.2, 780, 385);
  d.pop(sellosG, at('sellos') + 0.06, end('sellos') + 0.2, 780, 385);
  d.pop(mentalG, at('mental') + 0.06, end('mental') + 0.2, 780, 385);
  d.pop(cicloG, at('ciclovia') + 0.06, end('ciclovia') + 0.2, 780, 385);
  d.pop(ffG, at('friends') + 0.06, end('friends') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('wheel') && t <= end('wheel') + 0.3) {
      if (!S.reduce) attr(ringEl, 'stroke-dashoffset', (t * 22) % 36);
      spokes.forEach((ng, i) => op(ng, P(t, at('wheel') + 0.15 + i * 0.35, 0.35, pop)));
    }
    if (t >= at('sellos') && t <= end('sellos') + 0.3) {
      const p1 = P(t, at('sellos') + 0.25, 0.45, pop);
      const p2 = P(t, at('sellos') + 0.65, 0.45, pop);
      tr(oct1, -210, -48, Math.max(0.01, 0.7 + 0.3 * p1));
      tr(oct2, -36, -48, Math.max(0.01, 0.7 + 0.3 * p2));
    }
    if (t >= at('ciclovia') && t <= end('ciclovia') + 0.3) {
      const p = P(t, at('ciclovia') + 0.2, 4.5, linear);
      tr(bike, lerp(-230, 210, p), -56);
      if (!S.reduce) attr(roadDash, 'stroke-dashoffset', (t * 60) % 48);
    }
    if (t >= at('friends') && t <= end('friends') + 0.4) {
      ffG.step(1 + (t - at('friends')) / 1.4);
    }
  };
});
