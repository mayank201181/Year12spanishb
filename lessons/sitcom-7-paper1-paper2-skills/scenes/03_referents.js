/* Scene 3: Paper 2 Reading — Pronoun Referents, Gap-Fill Cohesion, Inference & False Friends.
   Showpiece: Animated Pronoun Referent Radar (Gender × Number × Clause Logic) skipping nearer masculine noun ->
   Las becas de movilidad + Neutral lo/esto/lo cual ->
   Gap-Fill 3-Lock Cohesion Triad -> Text C Author Stance vs Cited Counter-Argument ->
   5-Row Paper 2 False-Friend Alarm. */
scene('referents', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('modo'); d.who('sofia'); d.who('registro'); d.who('profe_gil'); d.who('cultura');

  // 1. Showpiece: Pronoun Referent Radar ('radar')
  const radG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, radG);
  T(radG, 0, -188, 'PRONOUN REFERENT RADAR · GENDER × NUMBER × CLAUSE LOGIC', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Formula pill
  E('rect', { x: -322, y: -156, width: 644, height: 46, rx: 12, fill: 'rgba(244,63,94,0.16)', stroke: '#FB7185', 'stroke-width': 2 }, radG);
  T(radG, 0, -127, 'NEVER blindly pick the nearest noun! Match: **Gender × Number × Logic**', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Sentence display box with visual arc from 'esta' jumping over 'el abandono escolar' to 'La reforma educativa'
  E('rect', { x: -322, y: -88, width: 644, height: 228, rx: 16, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2.5 }, radG);

  // Highlighted candidate boxes inside the sentence canvas
  E('rect', { x: -298, y: 12, width: 204, height: 44, rx: 10, fill: 'rgba(34,197,94,0.22)', stroke: '#22C55E', 'stroke-width': 3 }, radG);
  T(radG, -196, 40, 'La reforma educativa', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(radG, -196, 78, 'FEM. SING. ✓', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -74, y: 12, width: 208, height: 44, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, radG);
  T(radG, 30, 40, 'el abandono escolar', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const xNearest = T(radG, 30, 78, '✗ MASC. SING. (TRAP!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#EF4444' });
  const strikeTrap = strike(radG, -64, 34, 124, '#EF4444');

  E('rect', { x: 168, y: 12, width: 132, height: 44, rx: 10, fill: 'rgba(245,183,49,0.24)', stroke: IBSPB.gold, 'stroke-width': 3 }, radG);
  T(radG, 234, 40, 'pero esta…', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(radG, 234, 78, 'TARGET (FEM. SG.)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated curved arrow leaping from 'esta' OVER 'el abandono escolar' to 'La reforma educativa'
  const jumpArc = arrow(radG, 234, 6, -196, 6, { color: '#56D69B', width: 5, bend: 72 });

  T(radG, 0, 118, '«La reforma educativa pretende reducir el abandono escolar, pero **esta** todavía genera debate.»', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });
  T(radG, 0, 178, 'Targets: **lo, la, los, las, le, les, su/sus, estos/as, aquellos/as, cuyo/a, lo cual, donde**', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#7DD3FC', font: FB });

  // 2. Las becas de movilidad + Neutral Clause Box ('becas')
  const becG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, becG);
  T(becG, 0, -180, 'REFERENT FILTER & NEUTRAL CLAUSE SUMMARY', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top: Las becas worked example
  E('rect', { x: -324, y: -146, width: 648, height: 162, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, becG);
  T(becG, -304, -114, 'FEMININE PLURAL CHECK (estas):', { size: 16, weight: 800, fill: '#56D69B' });
  T(becG, -304, -84, '«**Las becas de movilidad** ofrecidas por la universidad permiten a los', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(becG, -304, -60, 'estudiantes cursar un semestre en México, pero **estas** exigen idiomas.»', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(becG, -304, -26, 'Eliminate: México (m.sg), semestre (m.sg), estudiantes (m.pl), universidad (f.sg)', { size: 14, weight: 600, fill: '#FCA5A5', font: FB });
  T(becG, -304, 0, '✓ LOCK: **estas** (fem. pl.) = **las becas de movilidad**!', { size: 16.5, weight: 800, fill: '#56D69B' });

  // Bottom: Neutral lo / esto / lo cual
  E('rect', { x: -324, y: 36, width: 648, height: 152, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, becG);
  T(becG, 0, 72, 'NEUTRAL CLAUSE POINTERS:  **lo  ·  esto  ·  lo cual**', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(becG, 0, 110, 'Do NOT hunt for a single noun! Neutral **lo / esto / lo cual** usually', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#C4B5FD', font: FB });
  T(becG, 0, 138, 'summarises an **ENTIRE PRECEDING CLAUSE OR IDEA**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(becG, 0, 168, 'e.g., «…reducir el gasto escolar; **esto** ha impulsado a otros barrios»', { size: 14.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 3. Gap-Fill 3-Lock Cohesion Triad ('gapfill')
  const gapG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, gapG);
  T(gapG, 0, -176, 'GAP-FILL COHESION · MATCH 3 CLUES AT ONCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gapDefs = [
    ['1. MEANING & LOGIC', 'Does the gap signal contrast, cause, or addition?', '#FB7185', -96],
    ['2. SYNTAX & MOOD', 'Does it need a subjunctive trigger, verb, or noun phrase?', '#38BDF8', 4],
    ['3. COHESIVE POINTERS', 'sin embargo · por consiguiente · dicho proyecto · ese cambio', '#22C55E', 104],
  ];
  const gapRows = gapDefs.map(([hdr, desc, col, yy]) => {
    const g = G(gapG); tr(g, 0, yy);
    E('rect', { x: -322, y: -38, width: 644, height: 76, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, g);
    T(g, -298, -8, hdr, { size: 18, weight: 800, fill: col });
    T(g, -298, 20, desc, { size: 16, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  // 4. Text C & HL Inference, Purpose & Tone ('tone')
  const toneG = ibspbCompare(d.fg,
    { title: '✗ CITED COUNTER-VIEW', col: '#F59E0B',
      body: 'Distancing verbs signal **someone else\'s view**, NOT the author!\n\n• «Algunos afirman que…»\n• «Se suele pensar que…»\n• «Aparentemente…»' },
    { title: '✓ AUTHOR\'S REAL STANCE', col: '#56D69B',
      body: 'Pivot markers reveal the **author\'s true judgement**:\n\n• «No obstante…»\n• «Resulta irónico que…»\n• Tones: **ironía**, **optimismo moderado**, **escepticismo crítico**' },
    { w: 720 });

  // 5. Paper 2 False-Friend Alarm ('falsefriends')
  const ffG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.bad, 'stroke-width': 4 }, ffG);
  T(ffG, 0, -180, 'PAPER 2 FALSE-FRIEND ALARM (DON\'T TRANSLATE LITERALLY!)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ffRows = [
    ['actualmente', '**currently / nowadays**  (NOT actually!)', -116],
    ['éxito', '**success**  (NOT exit!)', -52],
    ['realizar', '**to carry out / achieve**  (NOT realise!)', 12],
    ['soportar', '**to endure / put up with**  (NOT support!)', 76],
    ['asistir a', '**to attend**  (NOT assist!)', 140],
  ].map(([word, desc, yy]) => {
    const rg = G(ffG); tr(rg, 0, yy);
    E('rect', { x: -324, y: -24, width: 176, height: 48, rx: 10, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 2 }, rg);
    T(rg, -236, 7, word, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -128, 7, desc, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });

  d.shot(0, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('becas') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gapfill') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('tone') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('falsefriends') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'annoyed' } } });

  d.pop(radG, at('radar') + 0.06, end('radar') + 0.2, 780, 385);
  d.pop(becG, at('becas') + 0.06, end('becas') + 0.2, 780, 385);
  d.pop(gapG, at('gapfill') + 0.06, end('gapfill') + 0.2, 785, 385);
  d.pop(toneG, at('tone') + 0.06, end('tone') + 0.2, 780, 385);
  d.pop(ffG, at('falsefriends') + 0.06, end('falsefriends') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('radar') && t <= end('radar') + 0.3) {
      const pStrike = P(t, mid('radar', 0.42), 0.35, easeOut);
      strikeTrap.set(pStrike);
      op(xNearest, pStrike);
      jumpArc.set(P(t, mid('radar', 0.56), 0.65, easeOut));
    }
    if (t >= at('gapfill') && t <= end('gapfill') + 0.3) {
      gapRows.forEach((g, i) => op(g, P(t, at('gapfill') + 0.2 + i * 0.6, 0.35, pop)));
    }
    if (t >= at('falsefriends') && t <= end('falsefriends') + 0.3) {
      ffRows.forEach((rg, i) => op(rg, P(t, at('falsefriends') + 0.2 + i * 0.9, 0.35, pop)));
    }
  };
});
