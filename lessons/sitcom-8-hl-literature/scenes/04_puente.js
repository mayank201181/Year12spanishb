/* Scene 4: [HL] The 4-Block Presentation Bridge.
   Plan X (Plot Summary) vs Plan Y -> Showpiece 1: 4 Concentric Rings (Micro -> Meso -> Macro -> Theme) ->
   Showpiece 2: 4-Block 3-4 Min Presentation Stopwatch (Sweet spot 3:30-3:50, cutoff 4:00) ->
   Backward-Forward Pair -> Stereotype vs Specific Cultural Anchor ->
   C1 Bridging Connectors & San Lorenzo Worked Bridge (de ahí que refleje) -> 2 Conversation Seeds. */
scene('puente', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('sofia'); d.who('modo');

  // 1. Plan X vs Plan Y ('plans')
  const planG = ibspbCompare(d.fg,
    { title: '✗ PLAN X · PLOT SUMMARY', col: '#FF6B6B',
      body: '**0:00–2:30** Full plot summary (Ch. 1 to ending!)\n**2:30–3:15** Quick mention of extract\n**3:15–3:45** «Links to Identidades»\n\n• Wastes 65% of clock → caps **Criterion B1**!' },
    { title: '✓ PLAN Y · BAND 5–6 B1', col: '#56D69B',
      body: '**0:00–0:40** Context & thesis\n**0:40–2:10** **Close extract analysis (~40%)**\n**2:10–3:10** Whole work + Hispanic culture\n**3:10–3:45** Prescribed Theme + reflection!' },
    { w: 720 });

  // 2. Showpiece 1: 4 Concentric Rings ('rings')
  const ringG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, ringG);
  T(ringG, 0, -186, '4 CONCENTRIC RINGS · MICRO TO MACRO BRIDGE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rDefs = [
    [156, '#22C55E', 'rgba(34,197,94,0.12)', '4. IB PRESCRIBED THEME', -142],
    [118, '#38BDF8', 'rgba(56,189,248,0.14)', '3. HISPANIC CULTURE (Macro)', -104],
    [82, '#F5B731', 'rgba(245,183,49,0.16)', '2. WHOLE WORK (Meso)', -68],
    [46, '#FB7185', 'rgba(251,113,133,0.28)', '1. EXTRACT', -6],
  ];
  const rEls = rDefs.map(([rad, stroke, fill, lbl, ly], idx) => {
    const cg = G(ringG);
    E('circle', { cx: -146, cy: 14, r: rad, fill, stroke, 'stroke-width': 3 }, cg);
    if (idx === 3) {
      T(cg, -146, 10, 'EXTRACT', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
      T(cg, -146, 27, '(Micro)', { size: 12, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
    }
    return cg;
  });
  // Right-side legend matching the 4 rings cleanly (no cramped curved text)
  const legDefs = [
    ['1. Micro · Extract', '2–3 devices + 3–4 short quotes', '#FB7185', -96],
    ['2. Meso · Whole Work', 'Targeted echoes across arc', '#F5B731', -26],
    ['3. Macro · Culture', 'Specific Hispanic social reality', '#38BDF8', 44],
    ['4. Conceptual · Theme', '1 of 5 IB Prescribed Themes', '#22C55E', 114],
  ].map(([hd, sub, col, cy]) => {
    const lg = G(ringG); tr(lg, 174, cy);
    E('rect', { x: -146, y: -28, width: 292, height: 56, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, lg);
    T(lg, 0, -4, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(lg, 0, 18, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return lg;
  });
  T(ringG, 0, 194, '5 Themes: **Identidades · Experiencias · Ingenio humano · Organización social · Compartir el planeta**', { size: 12.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 3. Showpiece 2: 4-Block 3-4 Minute Presentation Stopwatch ('blocks')
  const blkG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, blkG);
  T(blkG, 0, -186, 'PART 1 BLUEPRINT · TARGET 3:30–3:50 (HARD CUTOFF 4:00)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bDefs = [
    ['0:00–0:40', '1. Contexto\ny Tesis', '~18%\nAuthor, moment,\nthesis', -244, 152, '#FB7185'],
    ['0:40–2:10', '2. Análisis\ndel Extracto', '~40% CORE\n2–3 T–E–M +\n3–4 quotes', -78, 164, '#14B8A6'],
    ['2:10–3:10', '3. Obra y\nCultura', '~27%\nBefore/after +\nHispanic lens', 92, 152, '#38BDF8'],
    ['3:10–3:45', '4. Tema y\nReflexión', '~15%\nPrimary theme\n+ 2 seeds', 252, 146, '#22C55E'],
  ];
  const bCards = bDefs.map(([tm, hd, desc, cx, bw, col]) => {
    const cg = G(blkG); tr(cg, cx, -18);
    E('rect', { x: -bw / 2, y: -120, width: bw, height: 214, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -90, tm, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -56, hd, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 21 });
    T(cg, 0, 12, desc, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 21 });
    return cg;
  });

  // Animated progress bar at bottom with 3:30-3:50 green sweet spot and 4:00 red cutoff wall
  E('rect', { x: -316, y: 118, width: 632, height: 30, rx: 10, fill: '#1E293B', stroke: '#475569', 'stroke-width': 2 }, blkG);
  E('rect', { x: 236, y: 120, width: 54, height: 26, rx: 6, fill: 'rgba(34,197,94,0.45)' }, blkG);
  E('line', { x1: 316, y1: 110, x2: 316, y2: 156, stroke: '#EF4444', 'stroke-width': 5 }, blkG);
  const swFill = E('rect', { x: -314, y: 121, width: 10, height: 24, rx: 8, fill: '#14B8A6' }, blkG);
  const swTime = T(blkG, 0, 186, 'Target sweet spot: **3:30–3:50** · Teacher interrupts at **4:00**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 4. Backward-Forward Pair ('backfwd')
  const bfG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, bfG);
  T(bfG, 0, -170, 'BLOCK 3 SECRET: THE BACKWARD–FORWARD PAIR', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bfG, 0, -138, 'Prove whole-work mastery in ~35 seconds — ZERO plot-dumping!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const bfLeft = G(bfG); tr(bfLeft, -222, -6);
  E('rect', { x: -100, y: -78, width: 200, height: 156, rx: 14, fill: 'rgba(251,113,133,0.15)', stroke: '#FB7185', 'stroke-width': 3 }, bfLeft);
  T(bfLeft, 0, -40, '← 1 BEFORE', { size: 18, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(bfLeft, 0, -6, 'What caused\nthis crisis\nearlier in book?', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });

  const bfMid = G(bfG); tr(bfMid, 0, -6);
  E('rect', { x: -94, y: -62, width: 188, height: 124, rx: 14, fill: 'rgba(245,183,49,0.2)', stroke: IBSPB.gold, 'stroke-width': 3.5 }, bfMid);
  T(bfMid, 0, -14, 'THIS EXTRACT', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(bfMid, 0, 18, '(~300 words)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const bfRight = G(bfG); tr(bfRight, 222, -6);
  E('rect', { x: -100, y: -78, width: 200, height: 156, rx: 14, fill: 'rgba(34,197,94,0.15)', stroke: '#22C55E', 'stroke-width': 3 }, bfRight);
  T(bfRight, 0, -40, '1 AFTER →', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bfRight, 0, -6, 'How does motif\nevolve toward\nel desenlace?', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 22 });

  E('rect', { x: -322, y: 102, width: 644, height: 74, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, bfG);
  T(bfG, 0, 132, '«**Mientras que en este fragmento** el protagonista aún…,', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bfG, 0, 158, '**más adelante en la obra presenciamos cómo…**»', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Stereotype vs Specific Cultural Anchor ('culture')
  const culG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, culG);
  T(culG, 0, -176, 'HISPANIC CULTURAL CONTEXT · ZERO STEREOTYPES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -138, width: 644, height: 56, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, culG);
  T(culG, 0, -104, '✗  Vague cliché: «En España la familia siempre es muy importante»', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const anchors = [
    ['la España vaciada', 'Rural depopulation & youth migration', -164, -22],
    ['silencio de posguerra', 'Post-Civil War silence & censorship', 164, -22],
    ['códigos patriarcales', 'Patriarchal honour & family norms', -164, 68],
    ['memoria revolucionaria', 'Mexican revolutionary memory & history', 164, 68],
    ['herencia indígena', 'Indigenous identity & mestizaje', -164, 154],
    ['cambio generacional', 'Urban-rural & generational tension', 164, 154],
  ];
  anchors.forEach(([es, en, cx, cy]) => {
    E('rect', { x: cx - 154, y: cy - 34, width: 308, height: 68, rx: 12, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2 }, culG);
    T(culG, cx, cy - 5, es, { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(culG, cx, cy + 19, en, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // 6. C1 Bridging Connectors & Worked San Lorenzo Bridge ('bridge')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, brG);
  T(brG, 0, -182, 'C1 BRIDGING CONNECTORS (CONECTORES PUENTE)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bLines = [
    ['EXTRACT → WORK', '«Este instante no es un episodio aislado; por el contrario, anticipa…»', -104, '#38BDF8'],
    ['WORK → CULTURE', '«Más allá del plano individual, refleja el fenómeno de la España vaciada…»', -18, '#22C55E'],
    ['WORK → THEME (+ SUBJ!)', '«**De ahí que** el simbolismo de la casa **refleje** las tensiones de clase.»', 68, '#FB7185'],
  ].map(([tag, txt, cy, col]) => {
    const lg = G(brG); tr(lg, 0, cy);
    E('rect', { x: -324, y: -34, width: 648, height: 68, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, lg);
    T(lg, 0, -8, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    T(lg, 0, 18, txt, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return lg;
  });
  E('rect', { x: -324, y: 126, width: 648, height: 60, rx: 12, fill: 'rgba(244,63,94,0.2)', stroke: '#FB7185', 'stroke-width': 3 }, brG);
  T(brG, 0, 162, 'MODO ALERT: **De ahí que** ALWAYS takes **SUBJUNTIVO** → **refleje** (never refleja)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 7. Planting 2 Conversation Seeds ('seeds')
  const seedG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, seedG);
  T(seedG, 0, -166, 'BLOCK 4 FINISHER · PLANT 2 «CONVERSATION SEEDS»', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -320, y: -124, width: 640, height: 112, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, seedG);
  T(seedG, 0, -84, '«Personalmente, lo más conmovedor de este fragmento es que…»', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(seedG, 0, -44, '«**Queda abierta la pregunta de si** elegir el futuro propio exige traicionar raíces.»', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -320, y: 16, width: 306, height: 146, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, seedG);
  T(seedG, -167, 54, '1 PRIMARY THEME', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(seedG, -167, 88, 'Keep Part 1 laser-focused\non ONE primary theme\n(e.g. Identidades).', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });

  E('rect', { x: 14, y: 16, width: 306, height: 146, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, seedG);
  T(seedG, 167, 54, 'PART 2 HOOK READY', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(seedG, 167, 88, 'Teachers love picking up\nyour closing tension to\nopen Part 2 smoothly!', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 22 });

  d.shot(0, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('rings') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('blocks') - 0.05, { conf: 'registro', cast: { registro: { x: 235, y: 445, s: 0.96, mood: 'smug' } } })
    .shot(at('backfwd') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('culture') - 0.05, { conf: 'cultura', cast: { cultura: { x: 235, y: 445, s: 0.96, mood: 'annoyed' } } })
    .shot(at('bridge') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 445, s: 0.96, mood: 'happy' } } })
    .shot(at('seeds') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(planG, at('plans') + 0.06, end('plans') + 0.2, 780, 385);
  d.pop(ringG, at('rings') + 0.06, end('rings') + 0.2, 780, 385);
  d.pop(blkG, at('blocks') + 0.06, end('blocks') + 0.2, 780, 385);
  d.pop(bfG, at('backfwd') + 0.06, end('backfwd') + 0.2, 780, 385);
  d.pop(culG, at('culture') + 0.06, end('culture') + 0.2, 780, 385);
  d.pop(brG, at('bridge') + 0.06, end('bridge') + 0.2, 780, 385);
  d.pop(seedG, at('seeds') + 0.06, end('seeds') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('rings') && t <= end('rings') + 0.3) {
      // Inner-to-outer reveal (index 3 -> 0)
      [3, 2, 1, 0].forEach((idx, order) => {
        const p = P(t, at('rings') + 0.15 + order * 0.48, 0.35, pop);
        op(rEls[idx], p);
        op(legDefs[order], p);
      });
    }
    if (t >= at('blocks') && t <= end('blocks') + 0.3) {
      bCards.forEach((cg, i) => op(cg, P(t, at('blocks') + 0.15 + i * 0.65, 0.35, pop)));
      const pw = P(t, at('blocks') + 0.3, Math.max(3, end('blocks') - at('blocks') - 0.8), ease);
      attr(swFill, 'width', lerp(12, 588, pw)); // stops right in 3:45 green zone before 4:00 wall!
    }
    if (t >= at('backfwd') && t <= end('backfwd') + 0.3) {
      op(bfLeft, P(t, at('backfwd') + 0.35, 0.35, pop));
      op(bfRight, P(t, mid('backfwd', 0.45), 0.35, pop));
    }
    if (t >= at('bridge') && t <= end('bridge') + 0.3) {
      bLines.forEach((lg, i) => op(lg, P(t, at('bridge') + 0.15 + i * 0.6, 0.35, pop)));
    }
  };
});
