/* Scene 3: [HL] T-E-M Analysis & C1 Verbs.
   Feature-Spotting Trap (Cand 1 vs Cand 2) -> Showpiece: Animated T-E-M Triangle ->
   Figurative Imagery Grid -> Campo Semántico & Tono Rescue Board ->
   Worked C1 Upgrade ("muros blancos / sol implacable") -> Analytical Verb Upgrade Ladder ->
   Subjunctive Interpretation Engine. */
scene('tem', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('registro'); d.who('profe_gil'); d.who('modo'); d.who('cultura'); d.who('sofia');

  // 1. Candidate 1 vs Candidate 2 Feature-Spotting Trap ('trap')
  const trapG = ibspbCompare(d.fg,
    { title: '✗ CAND 1 · BAND 5–6 TRAP', col: '#FF6B6B',
      body: '«Hay una **personificación** en la línea 2 y una **metáfora** con los dientes. **Es muy interesante.**»\n\n• Bare device list\n• Zero effect · Empty cliché' },
    { title: '✓ CAND 2 · BAND 10–12', col: '#56D69B',
      body: '«Al **personificar** el reloj (“masticaba”) y dotarlo de “dientes herrumbrosos”, **transforma** el tiempo en fuerza devoradora que **oprime** a la comunidad.»' },
    { w: 720 });

  // 2. Showpiece: Animated T-E-M Triangle ('triangle')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, triG);
  T(triG, 0, -186, 'THE T–E–M TRIANGLE · BAND 10–12 ANALYTICAL ENGINE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Glowing triangle core
  E('polygon', { points: '0,-116 -208,118 208,118', fill: 'rgba(245,183,49,0.12)', stroke: IBSPB.gold, 'stroke-width': 4 }, triG);
  T(triG, 0, 12, 'T · E · M', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(triG, 0, 44, '2–3 interwoven devices deeply', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(triG, 0, 68, 'beats listing 9 naked terms!', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Vertex 1 (Top): Técnica + Cita
  const v1 = G(triG); tr(v1, 0, -118);
  E('rect', { x: -158, y: -32, width: 316, height: 64, rx: 14, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 3 }, v1);
  T(v1, 0, -4, '1. TÉCNICA + CITA BREVE', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(v1, 0, 20, 'Name device + embed 2–6 exact words', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FEE2E2', font: FB });

  // Vertex 2 (Bottom Left): Efecto / Tono
  const v2 = G(triG); tr(v2, -196, 122);
  E('rect', { x: -136, y: -34, width: 272, height: 68, rx: 14, fill: '#0F766E', stroke: '#5EEAD4', 'stroke-width': 3 }, v2);
  T(v2, 0, -5, '2. EFECTO / TONO', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(v2, 0, 20, 'acentúa · agudiza · evoca', { size: 14, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  // Vertex 3 (Bottom Right): Mensaje / Tema
  const v3 = G(triG); tr(v3, 196, 122);
  E('rect', { x: -136, y: -34, width: 272, height: 68, rx: 14, fill: '#0369A1', stroke: '#7DD3FC', 'stroke-width': 3 }, v3);
  T(v3, 0, -5, '3. MENSAJE / TEMA', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(v3, 0, 20, 'encarna · denuncia · revela', { size: 14, weight: 700, anchor: 'middle', fill: '#E0F2FE', font: FB });

  T(triG, 0, 194, 'Formula: «Mediante [técnica + cita], el autor [verbo] + [efecto] → [mensaje]»', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. Figurative Imagery Grid ('imagery')
  const imgG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, imgG);
  T(imgG, 0, -182, 'FIGURATIVE IMAGERY & RHETORICAL TOOLKIT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const imgItems = [
    ['el símil', 'Explicit: como / igual que / parece', -166, -108, '#38BDF8'],
    ['la metáfora', 'Direct equivalence (no «como»)', 166, -108, '#FB7185'],
    ['simbolismo / leitmotiv', 'Object / recurring motif = abstract idea', -166, -14, '#F5B731'],
    ['la personificación', 'Human will/action to non-human', 166, -14, '#22C55E'],
    ['la hipérbole', 'Deliberate intense exaggeration', -166, 80, '#A78BFA'],
    ['la sinestesia', 'Blends two senses: «silencio amargo»', 166, 80, '#14B8A6'],
  ];
  const imgEls = imgItems.map(([es, en, cx, cy, col]) => {
    const ig = G(imgG); tr(ig, cx, cy);
    E('rect', { x: -156, y: -38, width: 312, height: 76, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, ig);
    T(ig, 0, -8, es, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(ig, 0, 20, en, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ig;
  });
  T(imgG, 0, 174, 'Never drop a device naked — attach a short quote & **analytical verb**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Campo Semántico & Tono Rescue Board ('semantic')
  const semG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, semG);
  T(semG, 0, -170, 'HIGH-YIELD RESCUE: EL CAMPO SEMÁNTICO & EL TONO', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(semG, 0, -134, 'Spot 4–5 mood-sharing words fast during minutes 2–7:', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const sWords = [
    ['polvo', -236, -68], ['vacía', -118, -68], ['silencio', 0, -68], ['tapiada', 118, -68], ['hundirse', 236, -68],
  ];
  const swEls = sWords.map(([w, cx, cy]) => {
    const cg = chip(semG, w, { size: 19, fill: 'rgba(20,184,166,0.22)', stroke: '#5EEAD4', sw: 2.5, color: '#FFFFFF' });
    tr(cg, cx, cy);
    return cg;
  });
  E('path', { d: 'M0,-28 L0,16', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, semG);
  E('polygon', { points: '-10,12 10,12 0,28', fill: '#FFE45C' }, semG);

  E('rect', { x: -318, y: 40, width: 636, height: 132, rx: 16, fill: 'rgba(15,23,42,0.94)', stroke: IBSPB.gold, 'stroke-width': 3 }, semG);
  T(semG, 0, 78, 'CAMPO SEMÁNTICO DEL ENCIERRO / ESTANCAMIENTO', { size: 18, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(semG, 0, 114, 'Constructs **el tono**: **opresivo** · **melancólico** · **mordaz**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(semG, 0, 148, 'Always reliable, concrete, and high-scoring on Criteria A & B1!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Worked C1 Upgrade ('worked')
  const wrkG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, wrkG);
  T(wrkG, 0, -182, 'WORKED T–E–M UPGRADE · BAND 10–12 SENTENCE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -146, width: 648, height: 84, rx: 14, fill: '#FEF3C7', stroke: '#D97706', 'stroke-width': 2.5 }, wrkG);
  T(wrkG, 0, -112, '«Bajo el **sol implacable** de agosto, los **muros blancos** de la aldea', { size: 16.5, weight: 700, anchor: 'middle', fill: '#451A03', boldFill: '#B91C1C', font: FB });
  T(wrkG, 0, -82, '**guardaban secretos** **más fríos que el mármol de una tumba**.»', { size: 16.5, weight: 700, anchor: 'middle', fill: '#451A03', boldFill: '#0F766E', font: FB });

  const wSteps = [
    ['1. TÉCNICAS', '**Personificación** + **antítesis térmica** + **símil** fúnebre', -14],
    ['2. EFECTO', 'Blinding August heat clashes with tomb-cold silence', 60],
    ['3. MENSAJE', '**Denuncia la hipocresía** behind respectable purity!', 134],
  ].map(([tag, desc, cy]) => {
    const rg = G(wrkG); tr(rg, 0, cy);
    E('rect', { x: -324, y: -26, width: 138, height: 52, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2 }, rg);
    T(rg, -255, 6, tag, { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(rg, -172, 6, desc, { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return rg;
  });

  // 6. Analytical Verb Upgrade Ladder ('verbs')
  const verbG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, verbG);
  T(verbG, 0, -182, 'KILL «MUESTRA» & «ES INTERESANTE» · C1 ANALYTICAL VERBS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -144, width: 644, height: 50, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, verbG);
  T(verbG, 0, -112, '✗  RETIRE IGCSE FILLERS:  muestra  ·  dice  ·  usa  ·  es muy interesante', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const vRows = [
    ['REVEAL', 'evidencia · desvela · pone de manifiesto · cristaliza · encarna', '#56D69B', -46],
    ['INTENSIFY', 'acentúa · agudiza · intensifica · refuerza · potencia', '#38BDF8', 24],
    ['CRITICISE', 'contrapone · subvierte · denuncia · cuestiona · desmonta', '#FB7185', 94],
    ['SUGGEST', 'insinúa · evoca · prefigura · sugiere implícitamente', '#FFE45C', 164],
  ].map(([cat, list, col, cy]) => {
    const rg = G(verbG); tr(rg, 0, cy);
    E('rect', { x: -322, y: -24, width: 122, height: 48, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -261, 6, cat, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(rg, -184, 6, list, { size: 15.5, weight: 800, fill: '#FFFFFF', font: FB });
    return rg;
  });

  // 7. Subjunctive Interpretation Engine ('subj')
  const subjG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, subjG);
  T(subjG, 0, -168, 'BAND 10–12 SUBJUNCTIVE INSIDE LITERARY ANALYSIS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const triggers = [
    ['Es revelador que + SUBJ.', '«Es revelador que el autor **opte** por…»', -78],
    ['No parece casual que + SUBJ.', '«No parece casual que la escena **transcurra**…»', 16],
    ['De ahí que + SUBJ.', '«De ahí que este motivo **cobre** mayor peso…»', 110],
  ].map(([trig, ex, cy]) => {
    const tg = G(subjG); tr(tg, 0, cy);
    E('rect', { x: -322, y: -36, width: 644, height: 72, rx: 14, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 2.5 }, tg);
    T(tg, 0, -8, trig, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(tg, 0, 20, ex, { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return tg;
  });
  T(subjG, 0, 180, 'Unlocks **Criterion A (12 marks)** AND **Criterion B1 (6 marks)** simultaneously!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('triangle') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('imagery') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 445, s: 0.96, mood: 'happy' } } })
    .shot(at('semantic') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('verbs') - 0.05, { conf: 'registro', cast: { registro: { x: 235, y: 445, s: 0.96, mood: 'smug' } } })
    .shot(at('subj') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 445, s: 0.96, mood: 'happy' } } });

  d.pop(trapG, at('trap') + 0.06, end('trap') + 0.2, 780, 385);
  d.pop(triG, at('triangle') + 0.06, end('triangle') + 0.2, 780, 385);
  d.pop(imgG, at('imagery') + 0.06, end('imagery') + 0.2, 780, 385);
  d.pop(semG, at('semantic') + 0.06, end('semantic') + 0.2, 780, 385);
  d.pop(wrkG, at('worked') + 0.06, end('worked') + 0.2, 780, 385);
  d.pop(verbG, at('verbs') + 0.06, end('verbs') + 0.2, 780, 385);
  d.pop(subjG, at('subj') + 0.06, end('subj') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('triangle') && t <= end('triangle') + 0.3) {
      op(v1, P(t, at('triangle') + 0.2, 0.35, pop));
      op(v2, P(t, mid('triangle', 0.35), 0.35, pop));
      op(v3, P(t, mid('triangle', 0.62), 0.35, pop));
    }
    if (t >= at('imagery') && t <= end('imagery') + 0.3) {
      imgEls.forEach((el, i) => op(el, P(t, at('imagery') + 0.1 + i * 0.32, 0.3, pop)));
    }
    if (t >= at('semantic') && t <= end('semantic') + 0.3) {
      swEls.forEach((cg, i) => op(cg, P(t, at('semantic') + 0.15 + i * 0.28, 0.28, pop)));
    }
    if (t >= at('worked') && t <= end('worked') + 0.3) {
      wSteps.forEach((rg, i) => op(rg, P(t, at('worked') + 0.2 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('verbs') && t <= end('verbs') + 0.3) {
      vRows.forEach((rg, i) => op(rg, P(t, at('verbs') + 0.15 + i * 0.45, 0.3, pop)));
    }
    if (t >= at('subj') && t <= end('subj') + 0.4) {
      triggers.forEach((tg, i) => op(tg, P(t, at('subj') + 0.15 + i * 0.55, 0.35, pop)));
    }
  };
});
