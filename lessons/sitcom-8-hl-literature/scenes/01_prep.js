/* Scene 1: [HL] 20-Min Prep & 4-Layer Close Read.
   HL-Only Rules -> Showpiece 1: 5-Phase 20-Minute Prep Timeline ->
   V-E-C-P 4-Layer Close Read -> Showpiece 2: San Lorenzo Close-Reading Magnifier ->
   Student A vs Student B Cue Card -> Quote-Microscopy -> Drama Swap (acotaciones). */
scene('prep', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('registro'); d.who('cultura'); d.who('sofia');

  // 1. HL-Only Core Rules ('rules')
  const rulesG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, rulesG);
  T(rulesG, 0, -176, 'HL ONLY · IB SPANISH B LITERATURE SPECS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ruleTiles = [
    ['2 SPANISH WORKS', 'Originally written in Spanish\nZERO IB set-text list!', -166, -78, '#FB7185'],
    ['20 MIN PREP (HL)', '5 min longer than SL (15 min)\nNo dictionary · No prior notes', 166, -78, '#22C55E'],
    ['2 × ~300-WORD EXTRACTS', '1 from each studied work\nPick the richest 1 to analyse', -166, 54, '#38BDF8'],
    ['≤ 10 BRIEF CUES', 'Short phrases (4–8 words)\n100% transferable toolkit', 166, 54, '#F5B731'],
  ];
  const rEls = ruleTiles.map(([hd, sub, cx, cy, col]) => {
    const tg = G(rulesG); tr(tg, cx, cy);
    E('rect', { x: -156, y: -54, width: 312, height: 108, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -22, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 8, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 21 });
    return tg;
  });
  T(rulesG, 0, 170, 'Works on **ANY** Hispanic novel, play, short-story volume, or poetry collection!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 2. Showpiece 1: Animated 5-Phase 20-Minute Prep Timeline ('timeline')
  const tlG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -180, 'THE 5-PHASE 20-MINUTE HL IO PREP PROTOCOL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -295, y1: -96, x2: 295, y2: -96, stroke: '#334155', 'stroke-width': 8, 'stroke-linecap': 'round' }, tlG);
  const progLine = E('line', { x1: -295, y1: -96, x2: -295, y2: -96, stroke: '#56D69B', 'stroke-width': 8, 'stroke-linecap': 'round' }, tlG);
  const phases = [
    ['0–2m', '1. Choose', 'Pick richest\ndevices &\ntheme link', -266, '#FB7185'],
    ['2–7m', '2. 4 Layers', 'V–E–C–P\nannotate\nthe sheet', -133, '#14B8A6'],
    ['7–13m', '3. Quotes', 'Circle 3–4\nshort quotes\n(2–6 words)', 0, '#38BDF8'],
    ['13–18m', '4. ≤10 Cues', '8–10 brief\nbullets\nZERO prose', 133, '#F5B731'],
    ['18–20m', '5. Rehearse', 'Opening 2\nsentences &\nwork pivot', 266, '#22C55E'],
  ];
  const phEls = phases.map(([tm, hd, desc, cx, col]) => {
    const pg = G(tlG); tr(pg, cx, 0);
    E('circle', { cx: 0, cy: -96, r: 12, fill: col, stroke: '#0F172A', 'stroke-width': 3 }, pg);
    T(pg, 0, -120, tm, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -60, y: -64, width: 120, height: 186, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, pg);
    T(pg, 0, -34, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(pg, 0, 2, desc, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 22 });
    return pg;
  });
  const scanDot = E('circle', { cx: -295, cy: -96, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, tlG);
  T(tlG, 0, 178, 'Annotate directly on the clean extract — turn ~300 words into a **live evidence map**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. 4-Layer Close Read: V-E-C-P ('vecp')
  const vecpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, vecpG);
  T(vecpG, 0, -180, '4-LAYER CLOSE READ (MIN 2–7) · HOOK: V–E–C–P', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const layers = [
    ['V', 'Voz narrativa y perspectiva', 'Omnisciente, equisciente, protagonista, testigo, estilo indirecto libre', '#FB7185', -112],
    ['E', 'Espacio, tiempo y tensión', 'Enclosed vs open space, analepsis, presagio, punto de inflexión', '#14B8A6', -32],
    ['C', 'Campos semánticos y recursos', 'Lexical clusters, metáfora, simbolismo, ironía, tono y registro', '#38BDF8', 48],
    ['P', 'Puente a la obra y al tema', '2 concrete whole-work links + 1 Prescribed Theme + Hispanic culture', '#22C55E', 128],
  ].map(([ltr, hd, desc, col, cy]) => {
    const lg = G(vecpG); tr(lg, 0, cy);
    E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, lg);
    E('rect', { x: -312, y: -22, width: 46, height: 44, rx: 10, fill: col }, lg);
    T(lg, -289, 8, ltr, { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(lg, -248, -6, hd, { size: 17.5, weight: 800, fill: col });
    T(lg, -248, 19, desc, { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
    return lg;
  });

  // 4. Showpiece 2: San Lorenzo Close-Reading Magnifier ('extract')
  const extG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, extG);
  T(extG, 0, -186, 'CLOSE-READING MAGNIFIER · ORIGINAL «SAN LORENZO» EXTRACT', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Parchment extract card
  E('rect', { x: -326, y: -154, width: 652, height: 194, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 3 }, extG);
  T(extG, -304, -120, '«Elena observaba cómo el polvo volvía a borrar las huellas…»', { size: 15.5, weight: 700, fill: '#451A03', font: FB });
  T(extG, -304, -90, '«dejaban siempre una **silla vacía** y un **silencio** más pesado…»', { size: 15.5, weight: 700, fill: '#451A03', boldFill: '#B91C1C', font: FB });
  T(extG, -304, -60, '«Sabía que discutir… era como golpear una **puerta tapiada**.»', { size: 15.5, weight: 700, fill: '#451A03', boldFill: '#0F766E', font: FB });
  T(extG, -304, -30, '«descansaba el **sobre azul**… **intacto**… romper la **promesa muda**»', { size: 15.5, weight: 700, fill: '#451A03', boldFill: '#1D4ED8', font: FB });
  T(extG, -304, 2, '«el tiempo giraba en círculos, **igual que el agua** por un sumidero.»', { size: 15.5, weight: 700, fill: '#451A03', boldFill: '#9333EA', font: FB });

  // Animated magnifying glass gliding over extract
  const mag = G(extG); tr(mag, -220, -60);
  E('circle', { cx: 0, cy: 0, r: 34, fill: 'rgba(56,189,248,0.18)', stroke: '#0284C7', 'stroke-width': 5 }, mag);
  E('line', { x1: 24, y1: 24, x2: 46, y2: 46, stroke: '#0F172A', 'stroke-width': 8, 'stroke-linecap': 'round' }, mag);

  // 4 extracted analytical badges below parchment
  const badges = [
    ['VOZ', 'Narrador equisciente\n(«Sabía que…»)', -242, 118, '#FB7185'],
    ['SÍMBOLOS', 'Sobre azul intacto\nSilla vacía · Puerta', -82, 118, '#38BDF8'],
    ['CAMPO SEM.', 'Polvo, vacía, silencio,\ntapiada, hundirse', 82, 118, '#F5B731'],
    ['SÍMIL + TEMA', '«igual que el agua»\nLa España vaciada', 242, 118, '#22C55E'],
  ];
  const exBadges = badges.map(([hd, sub, cx, cy, col]) => {
    const bg = G(extG); tr(bg, cx, cy);
    E('rect', { x: -75, y: -52, width: 150, height: 104, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, bg);
    T(bg, 0, -24, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, 4, sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 19 });
    return bg;
  });

  // 5. Student A vs Student B Cue Card ('cue')
  const cueG = ibspbCompare(d.fg,
    { title: '✗ 250-WORD SCRIPT', col: '#FF6B6B',
      body: 'Full prose sentences read aloud off the page.\n\n• Destroys **Criterion A** natural intonation\n• Breaks eye contact & stalls **Criterion B1**' },
    { title: '✓ ≤ 10 MICRO-CUES', col: '#56D69B',
      body: '**4–8 words per bullet · ZERO full prose!**\n\n«**Sobre azul intacto → símbolo futuro vs deber familiar**» (8 words)\n\n• Instant glance → spontaneous Band 10–12 speech!' },
    { w: 720 });

  // 6. Quote-Microscopy ('quotes')
  const qmG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, qmG);
  T(qmG, 0, -170, 'QUOTE-MICROSCOPY & TURNING POINT (PUNTO DE INFLEXIÓN)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -132, width: 644, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, qmG);
  T(qmG, 0, -96, '✗  NEVER read a 25-word full sentence aloud — wastes precious seconds!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(qmG, 0, -68, 'Reading long chunks stops your own C1 grammar from shining.', { size: 15, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  E('rect', { x: -322, y: -26, width: 644, height: 140, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, qmG);
  T(qmG, 0, 8, '✓  EMBED 3–4 RAZOR-SHARP FRAGMENTS (2–6 WORDS EACH)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(qmG, 0, 48, '«**rasgar el papel**»   ·   «**promesa muda**»   ·   «**callaba por costumbre**»', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(qmG, 0, 86, 'Embed inside C1 syntax: «La imagen de la “puerta tapiada” subraya…»', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  E('rect', { x: -322, y: 130, width: 644, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, qmG);
  T(qmG, 0, 164, '★ Star the **punto de inflexión** (turning point) → lifts Criterion B1!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 7. Drama Swap ('drama')
  const dramaG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, dramaG);
  T(dramaG, 0, -170, 'EXTRACT FROM A PLAY? THE DRAMA SUBSTITUTION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -130, width: 644, height: 54, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: IBSPB.violet, 'stroke-width': 2.5 }, dramaG);
  T(dramaG, 0, -96, 'Lorca — La casa de Bernarda Alba  **[Example work — not a set text]**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#EDE9FE', boldFill: '#FFE45C', font: FB });

  const swaps = [
    ['las acotaciones', 'Stage directions: gestures,\nlighting, doors & props', -162, 0],
    ['turnos de palabra', 'Who dominates, interrupts,\nor silences whom', 162, 0],
    ['los silencios', 'Loaded pauses carrying\nsubtext & tension', -162, 102],
    ['la puesta en escena', 'Visual staging, props &\noffstage sound', 162, 102],
  ];
  swaps.forEach(([es, en, cx, cy]) => {
    E('rect', { x: cx - 154, y: cy - 42, width: 308, height: 84, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#A78BFA', 'stroke-width': 2.5 }, dramaG);
    T(dramaG, cx, cy - 14, es, { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
    T(dramaG, cx, cy + 10, en, { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 18 });
  });
  T(dramaG, 0, 184, 'Swap **voz narrativa** → **acotaciones + turnos + silencios + puesta en escena**!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('timeline') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('vecp') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('extract') - 0.05, { conf: 'cultura', cast: { cultura: { x: 235, y: 445, s: 0.95, mood: 'happy' } } })
    .shot(at('cue') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('quotes') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('drama') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 235, y: 455, s: 0.95, mood: 'smug' } } });

  d.pop(rulesG, at('rules') + 0.06, end('rules') + 0.2, 780, 385);
  d.pop(tlG, at('timeline') + 0.06, end('timeline') + 0.2, 780, 385);
  d.pop(vecpG, at('vecp') + 0.06, end('vecp') + 0.2, 780, 385);
  d.pop(extG, at('extract') + 0.06, end('extract') + 0.2, 780, 385);
  d.pop(cueG, at('cue') + 0.06, end('cue') + 0.2, 780, 385);
  d.pop(qmG, at('quotes') + 0.06, end('quotes') + 0.2, 780, 385);
  d.pop(dramaG, at('drama') + 0.06, end('drama') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('rules') && t <= end('rules') + 0.3) {
      rEls.forEach((el, i) => op(el, P(t, at('rules') + 0.15 + i * 0.4, 0.35, pop)));
    }
    if (t >= at('timeline') && t <= end('timeline') + 0.3) {
      const pSweep = P(t, at('timeline') + 0.3, Math.max(2.5, end('timeline') - at('timeline') - 0.8), linear);
      const sx = lerp(-295, 295, pSweep);
      attr(progLine, 'x2', sx);
      attr(scanDot, 'cx', sx);
      phEls.forEach((pg, i) => op(pg, P(t, at('timeline') + 0.15 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('vecp') && t <= end('vecp') + 0.3) {
      layers.forEach((lg, i) => op(lg, P(t, at('vecp') + 0.15 + i * 0.5, 0.35, pop)));
    }
    if (t >= at('extract') && t <= end('extract') + 0.3) {
      const pm = P(t, at('extract') + 0.3, Math.max(2.5, end('extract') - at('extract') - 0.6), ease);
      tr(mag, lerp(-220, 210, pm), -60 + (S.reduce ? 0 : Math.sin(pm * TAU * 1.5) * 28));
      exBadges.forEach((bg, i) => op(bg, P(t, at('extract') + 0.4 + i * 0.65, 0.35, pop)));
    }
  };
});
