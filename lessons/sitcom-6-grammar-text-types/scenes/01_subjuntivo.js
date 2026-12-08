/* Scene 1: Present Subjunctive: WEIRDO & ESCAPA (SL).
   Mood vs Tense + Discovery Pair 1 -> Formation Forge (yo - o + opposite vowel, -ir nosotros shift
   durmamos, 6 DISHES irregulars) -> Showpiece: Animated 4-Channel Subjunctive Mood Switchboard
   (Ch 1 WEIRDO vs Certainty, Ch 2 6 ESCAPA adverbials, Ch 3 Time & Aunque, Ch 4 Indefinite Antecedent) ->
   Worked Example 1 live 3-row check (resuelva, terminemos, usan + durmamos). */
scene('subjuntivo', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('modo'); d.who('profe_gil'); d.who('registro'); d.who('cultura'); d.who('sofia');

  // 1. Mood vs Tense + Subject Change ('mood')
  const moodG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, moodG);
  T(moodG, 0, -180, 'SUBJUNCTIVE = MOOD (ATTITUDE), NOT A TENSE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -148, width: 306, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, moodG);
  T(moodG, -171, -116, 'INDICATIVO', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(moodG, -171, -86, 'Declares objective facts', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(moodG, -171, -56, 'and speaker certainty', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 18, y: -148, width: 306, height: 112, rx: 14, fill: 'rgba(244,63,94,0.16)', stroke: IBSPB.rose, 'stroke-width': 2.5 }, moodG);
  T(moodG, 171, -116, 'SUBJUNTIVO', { size: 19, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(moodG, 171, -86, 'Wishes, doubt, emotion,', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(moodG, 171, -56, 'uncompleted future events', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const p1A = G(moodG); tr(p1A, 0, 20);
  E('rect', { x: -324, y: -42, width: 648, height: 84, rx: 14, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.5 }, p1A);
  T(p1A, -300, -10, '1 SUBJECT (yo → yo)  →  INFINITIVO (no «que»!):', { size: 15.5, weight: 800, fill: '#5EEAD4' });
  T(p1A, -300, 22, '«Espero **terminar** el proyecto hoy.»', { size: 19.5, weight: 700, fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  const p1B = G(moodG); tr(p1B, 0, 128);
  E('rect', { x: -324, y: -44, width: 648, height: 88, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, p1B);
  T(p1B, -300, -12, 'SUBJECT CHANGE (yo → tú) + «que»  →  SUBJUNTIVO:', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(p1B, -300, 22, '«Espero que **termines** el proyecto hoy.»', { size: 19.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Present Subjunctive Formation Forge ('form')
  const formG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, formG);
  T(formG, 0, -186, 'PRESENT SUBJUNCTIVE FORGE: YO − O + OPPOSITE VOWEL', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Formula bar
  E('rect', { x: -326, y: -158, width: 652, height: 50, rx: 12, fill: 'rgba(167,139,250,0.18)', stroke: '#A78BFA', 'stroke-width': 2.5 }, formG);
  T(formG, 0, -126, '-ar → -e, -es, -e, -emos, -éis, -en   |   -er / -ir → -a, -as, -a, -amos, -áis, -an', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Three stem cards
  const cols = [
    ['-go / -zco STEMS', 'tengo → **tenga**\nhago → **haga**\nconozco → **conozca**', '#38BDF8', -222],
    ['-car / -gar / -zar', 'buscar → **busque**\nllegar → **llegue**\nempezar → **empiece**', '#F5B731', 0],
    ['-ir NOSOTROS SHIFT', 'dormir → **durmamos**\nsentir → **sintamos**\npedir → **pidamos**', '#56D69B', 222],
  ];
  cols.forEach(([hd, body, col, cx]) => {
    E('rect', { x: cx - 103, y: -90, width: 206, height: 158, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, formG);
    T(formG, cx, -60, hd, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(formG, cx, -24, body, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB, lh: 29 });
  });

  // 6 DISHES chips
  T(formG, 0, 102, 'THE 6 DISHES IRREGULARS (memorise cold!):', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const dishes = [['D', 'dar → dé'], ['I', 'ir → vaya'], ['S', 'ser → sea'], ['H', 'haber → haya'], ['E', 'estar → esté'], ['S', 'saber → sepa']];
  const dishEls = dishes.map(([lt, fm], i) => {
    const cx = -275 + i * 110, dg = G(formG); tr(dg, cx, 156);
    E('rect', { x: -50, y: -36, width: 100, height: 74, rx: 12, fill: 'rgba(244,63,94,0.2)', stroke: IBSPB.rose, 'stroke-width': 2.5 }, dg);
    T(dg, 0, -8, lt, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(dg, 0, 20, fm, { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    return dg;
  });

  // 3. Showpiece: Subjunctive Mood Switchboard Ch 1 — WEIRDO vs Certainty ('weirdo')
  const wG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, wG);
  T(wG, 0, -186, 'MOOD SWITCHBOARD · CHANNEL 1: WEIRDO + QUE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const wRows = [
    ['W', 'Wishes', 'querer, esperar que…', -132],
    ['E', 'Emotions', 'me preocupa, temo, alegra que…', -82],
    ['I', 'Impersonal', 'es imprescindible / lamentable que…', -32],
    ['R', 'Recommendations', 'recomendar, pedir, exigir que…', 18],
    ['D', 'Doubt / Denial', 'dudar, no creer, no es verdad que…', 68],
    ['O', 'Ojalá (que)', 'Ojalá que inviertan en transporte…', 118],
  ].map(([lt, nm, ex, yy]) => {
    const rg = G(wG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -20, width: 42, height: 40, rx: 9, fill: '#22C55E' }, rg);
    T(rg, -305, 8, lt, { size: 22, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -270, 7, nm + ':', { size: 15.5, weight: 800, fill: '#FFE45C' });
    T(rg, -82, 7, ex, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return rg;
  });
  wG.step = n => wRows.forEach((rg, i) => op(rg, clamp(n - i)));

  // Certainty guard strip at bottom
  const certBar = G(wG); tr(certBar, 0, 178);
  E('rect', { x: -326, y: -30, width: 652, height: 58, rx: 12, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2.5 }, certBar);
  T(certBar, 0, -2, 'CERTAINTY LOCK → INDICATIVO:  Es evidente que **invierten**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(certBar, 0, 20, 'Double negation = certainty:  No dudo que **tienes** razón  (vs Dudo que **tengas**)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });

  // 4. Switchboard Ch 2 — ESCAPA ('escapa')
  const escG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, escG);
  T(escG, 0, -186, 'MOOD SWITCHBOARD · CHANNEL 2: ESCAPA (100% SUBJ.)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const escRows = [
    ['E', 'En caso de que', 'in case'],
    ['S', 'Sin que', 'without'],
    ['C', 'Con tal de que', 'provided that'],
    ['A', 'Antes de que', 'before'],
    ['P', 'Para que', 'so that / in order that'],
    ['A', 'A menos que', 'unless'],
  ].map(([lt, sp, en], i) => {
    const col = i < 3 ? -168 : 168, row = i % 3, yy = -106 + row * 82;
    const eg = G(escG); tr(eg, col, yy);
    E('rect', { x: -154, y: -32, width: 308, height: 64, rx: 14, fill: 'rgba(244,63,94,0.16)', stroke: IBSPB.rose, 'stroke-width': 2.5 }, eg);
    E('circle', { cx: -124, cy: 0, r: 20, fill: '#FFE45C' }, eg);
    T(eg, -124, 7, lt, { size: 20, weight: 800, anchor: 'middle', fill: '#1B1224' });
    T(eg, -92, -4, sp, { size: 17.5, weight: 800, fill: '#FFFFFF' });
    T(eg, -92, 18, en, { size: 14.5, weight: 700, fill: '#FDA4AF', font: FB });
    return eg;
  });
  escG.step = n => escRows.forEach((eg, i) => op(eg, clamp(n - i)));
  E('rect', { x: -322, y: 118, width: 644, height: 86, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, escG);
  T(escG, 0, 148, '«Actuar **antes de que sea** tarde y **para que disfruten** del planeta.»', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(escG, 0, 180, 'No subject change? Drop «que» + infinitive: antes de salir · para reciclar · sin dudar', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Switchboard Ch 3 — Time & Aunque ('tiempo')
  const tG = ibspbCompare(d.fg,
    { title: 'TIME: CUANDO / HASTA QUE', col: '#FFE45C',
      body: '• **Uncompleted FUTURE → Subj.:**\n  Cuando **llegues** a Madrid, llámame.\n  (NEVER future «llegarás»!)\n\n• **Past / Habitual → Indic.:**\n  Cuando **llegué** a Madrid, llovía.' },
    { title: 'CONCESSION: AUNQUE', col: '#56D69B',
      body: '• **Known FACT → Indicativo:**\n  Aunque **llueve**, salimos.\n  ("even though it IS raining")\n\n• **Hypothetical → Subjuntivo:**\n  Aunque **llueva**, saldremos.\n  ("even if it rains")' },
    { w: 720 });

  // 6. Switchboard Ch 4 — Indefinite vs Specific Antecedent ('adj')
  const adjG = ibspbCompare(d.fg,
    { title: 'UNKNOWN / DENIED → SUBJ.', col: '#FB7185',
      body: '• Busco un piso que **tenga** balcón.\n  (any flat that might exist)\n\n• Buscamos un voluntario que **hable** quechua.\n  (anyone who qualifies; «no hay nadie que…»)' },
    { title: 'SPECIFIC KNOWN → INDIC.', col: '#38BDF8',
      body: '• Busco un piso que **tiene** balcón.\n  (you know a specific flat exists)\n\n• Conocemos a una voluntaria que **habla** quechua.\n  (definite real person)' },
    { w: 720 });

  // 7. Worked Example 1 Check ('worked')
  const wkG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, wkG);
  T(wkG, 0, -180, 'WORKED CHECK · DIAGNOSING MOOD IN 3 SECONDS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const wkRows = [
    ['(a) DOUBT (WEIRDO D)', 'No creo que la medida **resuelva** la brecha digital.', 'Subjuntivo (o→ue)', '#56D69B', -116],
    ['(b) FUTURE TIME', 'Cuando **terminemos** los exámenes, viajaremos a Oaxaca.', 'Subjuntivo (future!)', '#FFE45C', -34],
    ['(c) CERTAINTY FACT', 'Es evidente que los jóvenes **usan** las redes a diario.', 'Indicativo (fact!)', '#38BDF8', 48],
    ['★ -ir NOSOTROS', 'El médico recomienda que **durmamos** ocho horas.', 'dormir → durmamos', '#FB7185', 130],
  ].map(([tag, sent, note, col, yy]) => {
    const rg = G(wkG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -32, width: 652, height: 68, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -306, -6, tag, { size: 14, weight: 800, fill: col });
    T(rg, 306, -6, note, { size: 14, weight: 800, anchor: 'end', fill: col, font: FB });
    T(rg, -306, 22, sent, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    return rg;
  });
  wkG.step = n => wkRows.forEach((rg, i) => op(rg, clamp(n - i)));

  d.shot(0, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('form') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('weirdo') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('escapa') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('tiempo') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('adj') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(moodG, at('mood') + 0.06, end('mood') + 0.2, 780, 385);
  d.pop(formG, at('form') + 0.06, end('form') + 0.2, 780, 385);
  d.pop(wG, at('weirdo') + 0.06, end('weirdo') + 0.2, 780, 385);
  d.pop(escG, at('escapa') + 0.06, end('escapa') + 0.2, 780, 385);
  d.pop(tG, at('tiempo') + 0.06, end('tiempo') + 0.2, 780, 385);
  d.pop(adjG, at('adj') + 0.06, end('adj') + 0.2, 780, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mood') && t <= end('mood') + 0.3) {
      op(p1A, P(t, mid('mood', 0.32), 0.35, pop));
      op(p1B, P(t, mid('mood', 0.62), 0.35, pop));
    }
    if (t >= at('form') && t <= end('form') + 0.3) {
      dishEls.forEach((dg, i) => op(dg, P(t, mid('form', 0.45) + i * 0.22, 0.3, pop)));
    }
    if (t >= at('weirdo') && t <= end('weirdo') + 0.3) {
      wG.step(1 + (t - at('weirdo')) / 0.85);
      op(certBar, P(t, mid('weirdo', 0.62), 0.38, pop));
    }
    if (t >= at('escapa') && t <= end('escapa') + 0.3) {
      escG.step(1 + (t - at('escapa')) / 0.75);
    }
    if (t >= at('worked') && t <= end('worked') + 0.3) {
      wkG.step(1 + (t - at('worked')) / 1.8);
    }
  };
});
