/* Scene 2: 3.2 Medios, redes y tipos de texto (SL).
   Digital-Citizenship 6-tile grid -> B-U-L-O Fact-Checking Radar (Maldita.es, Chequeado, Verificado) ->
   Showpiece 2: 2D Media Text-Type Quadrant Matrix (Criterion C = 6/30) -> School Smartphone Editorial ->
   Bogotá TikTok Blog (4 W's) -> Paper 2 Minimal Justification Quote Highlighter (Universidad de Navarra) ->
   Balanced Register & Discourse Connectors. */
scene('medios', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('sofia');

  // 1. Digital Media & Citizenship 6-Tile Vocabulary Grid ('vocab')
  const vocabG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, vocabG);
  T(vocabG, 0, -180, 'DIGITAL MEDIA & CITIZENSHIP LEXIS (B2–C1)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const vTiles = [
    ['el bulo / la desinformación', 'Viral hoax / deliberate disinformation', -168, -104, '#FB7185'],
    ['el ciberanzuelo', 'Clickbait sensationalist headline', 168, -104, '#F5B731'],
    ['la cámara de eco', 'Algorithmic echo chamber', -168, -14, '#A78BFA'],
    ['el sesgo de confirmación', 'Confirmation bias in feeds', 168, -14, '#38BDF8'],
    ['la huella digital', 'Permanent online data footprint', -168, 76, '#14B8A6'],
    ['periodismo ciudadano', 'Citizen vs legacy print press', 168, 76, '#22C55E'],
  ].map(([es, en, cx, cy, col]) => {
    const g = G(vocabG); tr(g, cx, cy);
    E('rect', { x: -156, y: -36, width: 312, height: 72, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -6, es, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 20, en, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  });
  T(vocabG, 0, 174, 'Balance civic mobilisation against **pérdida de privacidad** & viral manipulation!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. B-U-L-O Fact-Checking Radar ('bulo')
  const buloG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, buloG);
  T(buloG, 0, -180, 'ALFABETIZACIÓN MEDIÁTICA: B-U-L-O', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Fact-checker badges bar
  const checkers = [
    ['Maldita.es', 'España', -216],
    ['Chequeado', 'Argentina', 0],
    ['Verificado', 'México · LatamChequea', 216],
  ];
  checkers.forEach(([name, loc, cx]) => {
    E('rect', { x: cx - 102, y: -146, width: 204, height: 64, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, buloG);
    T(buloG, cx, -116, name, { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(buloG, cx, -94, loc, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  const buloRows = [
    ['B', 'Buscar la fuente primaria', 'Contrastar las fuentes before sharing'],
    ['U', 'Ubicar la fecha y el contexto', 'Spot recycled or out-of-context clips'],
    ['L', 'Leer más allá del titular', 'Refuse clickbait (ciberanzuelo) traps'],
    ['O', 'Observar el sesgo', 'Ask who benefits from the viral framing'],
  ].map(([let_, title, desc], i) => {
    const rg = G(buloG); tr(rg, 0, -34 + i * 58);
    E('rect', { x: -318, y: -22, width: 46, height: 44, rx: 10, fill: '#F5B731' }, rg);
    T(rg, -295, 8, let_, { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -260, y: -22, width: 578, height: 44, rx: 10, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2 }, rg);
    T(rg, -242, -1, title, { size: 16.5, weight: 800, fill: '#7DD3FC' });
    T(rg, -242, 16, desc, { size: 13.5, weight: 700, fill: '#E2E8F0', font: FB });
    return rg;
  });

  // 3. Showpiece: 2D Media Text-Type Quadrant Matrix ('quadrant')
  const quadG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -188, 'MATRIZ DE TEXTOS MEDIÁTICOS (CRITERION C = 6/30)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -242, y1: 12, x2: 242, y2: 12, stroke: '#94A3B8', 'stroke-width': 2.5 }, quadG);
  E('line', { x1: 0, y1: -136, x2: 0, y2: 158, stroke: '#94A3B8', 'stroke-width': 2.5 }, quadG);
  T(quadG, 0, -148, 'FORMAL / INSTITUCIONAL', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(quadG, 0, 178, 'CERCANO / INTERACTIVO', { size: 14, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(quadG, -252, 8, 'Informativo', { size: 13, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  T(quadG, -252, 24, '(3.ª pers.)', { size: 12, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(quadG, 252, 8, 'Persuasivo', { size: 13, weight: 800, anchor: 'start', fill: '#FB7185' });
  T(quadG, 252, 24, '(postura)', { size: 12, weight: 700, anchor: 'start', fill: '#CBD5E1', font: FB });

  const qBoxes = [
    [-122, -62, 'Artículo / Entrevista', 'Signed Por… · datos · P:/R:', '#38BDF8', 'rgba(56,189,248,0.16)'],
    [122, -62, 'Editorial', 'Voz «nosotros» · SIN firma', '#FB7185', 'rgba(251,113,133,0.18)'],
    [-122, 86, 'Blog', 'Yo → tú · #etiquetas · debate', '#14B8A6', 'rgba(20,184,166,0.16)'],
    [122, 86, 'Reseña', 'Análisis crítico + valoración', '#F5B731', 'rgba(245,183,49,0.16)'],
  ].map(([cx, cy, title, sub, col, fill]) => {
    const bg = G(quadG); tr(bg, cx, cy);
    E('rect', { x: -108, y: -48, width: 216, height: 96, rx: 14, fill, stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -10, title, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 18, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return bg;
  });
  T(quadG, 0, 206, '5 Conceptual Understandings: **Audience · Context · Purpose · Meaning · Variation**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Discovery Prompt: School Smartphone Ban -> Editorial ('school')
  const schoolG = ibspbCard(d.fg,
    '**PROMPT:** Present your school paper\'s **postura oficial de la redacción** on banning smartphones all day.\n\n• ✗ Blog personal (too casual/individual)\n• ✗ Entrevista (Q&A dialogue)\n• ✓ **EDITORIAL:** Institutional **nosotros** («Desde esta redacción consideramos…»), **zero personal signature**!',
    { w: 720, size: 21, tab: 'PAPER 1 CHECK · EDITORIAL WINS', tabCol: '#B91C1C', stroke: IBSPB.rose, boldFill: '#56D69B' });

  // 5. Worked Example 1: Bogotá TikTok Bulos -> Blog ('bogota')
  const bogG = ibspbCard(d.fg,
    '**4 W\'S CHECK (Bogotá TikTok Conference):**\nWho? Student attendee · Readers? Young Spanish speakers · Purpose? Share personal tips & spark online swap!\n\n✓ **BLOG:** Catchy title + date/handle + direct **tú** questions + **#alfabetizaciónmediática** + **«¡Déjame tu opinión en los comentarios!»**',
    { w: 720, size: 20.5, tab: 'WORKED CHECK · BLOG WINS', tabCol: '#0F766E', stroke: IBSPB.teal, boldFill: '#FFE45C' });

  // 6. Paper 2 Reading Minimal Justification Highlighter ('navarra')
  const navG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, navG);
  T(navG, 0, -180, 'PAPER 2 READING: EXACT MINIMAL JUSTIFICATION', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Source extract box
  E('rect', { x: -324, y: -146, width: 648, height: 162, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#64748B', 'stroke-width': 2.5 }, navG);
  T(navG, -304, -120, 'EXTRACT (Universidad de Navarra):', { size: 14, weight: 800, fill: '#94A3B8' });
  T(navG, -304, -92, '«Aunque muchos jóvenes aseguran desconfiar de las redes,', { size: 16, weight: 600, fill: '#CBD5E1', font: FB });
  const hiRect = E('rect', { x: -308, y: -68, width: 0, height: 64, rx: 8, fill: 'rgba(34,197,94,0.28)', stroke: '#22C55E', 'stroke-width': 2.5 }, navG);
  T(navG, -304, -44, 'seis de cada diez comparten titulares llamativos', { size: 17, weight: 800, fill: '#56D69B', font: FB });
  T(navG, -304, -18, 'sin abrir el enlace completo.»  (60% = majority!)', { size: 17, weight: 800, fill: '#56D69B', font: FB });

  // Verdict card
  E('rect', { x: -324, y: 34, width: 648, height: 148, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 3 }, navG);
  T(navG, -302, 66, 'Claim: «La mayoría de los jóvenes lee la noticia entera…»', { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
  T(navG, -302, 102, 'VERDICT: **FALSO**  (6/10 = 60% forward WITHOUT opening!)', { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(navG, -302, 138, 'RULE: Copy **ONLY** the green clause — extra sentences can cost the mark!', { size: 15.5, weight: 700, fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  // 7. Register Clashes & Balanced Debate ('balance')
  const balG = ibspbCompare(d.fg,
    { title: '✗ REGISTER CLASH & RANT', col: '#FF6B6B',
      body: '• «Muy señor mío» in a teen blog\n• Casual WhatsApp slang in a newspaper editorial\n• One-sided «las redes son malas»' },
    { title: '✓ BAND 10–12 BALANCE', col: '#56D69B',
      body: '• **Por un lado…; por otro lado…**\n• **Si bien** las redes democratizan la voz ciudadana, también amplifican la desinformación.' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('bulo') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('quadrant') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('school') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('bogota') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('navarra') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('balance') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } });

  d.pop(vocabG, at('vocab') + 0.06, end('vocab') + 0.2, 780, 385);
  d.pop(buloG, at('bulo') + 0.06, end('bulo') + 0.2, 780, 385);
  d.pop(quadG, at('quadrant') + 0.06, end('quadrant') + 0.2, 780, 385);
  d.pop(schoolG, at('school') + 0.06, end('school') + 0.2, 780, 385);
  d.pop(bogG, at('bogota') + 0.06, end('bogota') + 0.2, 780, 385);
  d.pop(navG, at('navarra') + 0.06, end('navarra') + 0.2, 780, 385);
  d.pop(balG, at('balance') + 0.06, end('balance') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('vocab') && t <= end('vocab') + 0.3) {
      vTiles.forEach((g, i) => op(g, P(t, at('vocab') + 0.1 + i * 0.28, 0.35, pop)));
    }
    if (t >= at('bulo') && t <= end('bulo') + 0.3) {
      buloRows.forEach((rg, i) => op(rg, P(t, at('bulo') + 0.4 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('quadrant') && t <= end('quadrant') + 0.3) {
      qBoxes.forEach((bg, i) => op(bg, P(t, at('quadrant') + 0.25 + i * 0.5, 0.38, pop)));
    }
    if (t >= at('navarra') && t <= end('navarra') + 0.3) {
      const p = P(t, mid('navarra', 0.22), 0.85, ease);
      attr(hiRect, 'width', (616 * p).toFixed(1));
    }
  };
});
