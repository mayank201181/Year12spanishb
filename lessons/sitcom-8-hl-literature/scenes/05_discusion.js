/* Scene 5: [HL] 30-Mark Rubric & P-E-E-C Discussion.
   Showpiece 1: Complete 12-15 Min HL IO Stopwatch & 30-Mark FA2029 Rubric Bar ->
   Candidate A vs Candidate B -> Showpiece 2: 4-Step P-E-E-C Conversational Loop ->
   Worked Part 2 Grandmother Challenge + 2nd Studied Work Contrast ->
   Part 2 -> Part 3 Pivot to New Prescribed Theme & Cultural Anchors ->
   Interactive Shield (Polite Clarification & Calm Self-Repair). */
scene('discusion', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('sofia'); d.who('cultura');

  // 1. Showpiece 1: Complete 12-15 Min HL IO Structure & 30-Mark Rubric Bar ('rubric')
  const rubG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, rubG);
  T(rubG, 0, -188, 'HL INDIVIDUAL ORAL · 12–15 MIN · 30 MARKS (25% OF HL)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 Parts row
  const parts = [
    ['PART 1 · PRESENTATION', '3–4 min', 'Extract → Work → Theme', 'B1: 6 marks', -220, 200, '#FB7185'],
    ['PART 2 · FOLLOW-UP', '4–5 min', 'Deep literary Q&A', 'B2: 6 marks', 0, 204, '#14B8A6'],
    ['PART 3 · GENERAL DISC.', '5–6 min', 'New IB Theme + culture', '(Parts 2 & 3)', 220, 200, '#38BDF8'],
  ];
  const pEls = parts.map(([hd, tm, sub, mk, cx, bw, col]) => {
    const pg = G(rubG); tr(pg, cx, -88);
    E('rect', { x: -bw / 2, y: -64, width: bw, height: 128, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, pg);
    T(pg, 0, -38, hd, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(pg, 0, -12, tm, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(pg, 0, 14, sub, { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(pg, 0, 44, mk, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return pg;
  });

  // Holistic Bars: Criterion A (12/30 = 40%!) and Criterion C (6/30)
  const barA = G(rubG); tr(barA, 0, 32);
  E('rect', { x: -322, y: -26, width: 644, height: 52, rx: 12, fill: 'rgba(245,183,49,0.2)', stroke: IBSPB.gold, 'stroke-width': 3 }, barA);
  T(barA, 0, 6, '**CRITERION A · LANGUAGE = 12 / 30 (40% OF IO!)** · Holistic across all 3 parts', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const barC = G(rubG); tr(barC, 0, 102);
  E('rect', { x: -322, y: -26, width: 644, height: 52, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2.5 }, barC);
  T(barC, 0, 6, '**CRITERION C · INTERACTIVE SKILLS = 6 / 30** · Spontaneous flow & reciprocity', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  T(rubG, 0, 174, 'A (12) + B1 (6) + B2 (6) + C (6) = **30 marks** · Provisional FA2029 brief (guide due Feb 2027)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 2. Candidate A vs Candidate B ('cands')
  const candG = ibspbCompare(d.fg,
    { title: '✗ CANDIDATE A · PASSIVE', col: '#FF6B6B',
      body: '«Sí, actúa por necesidad porque su familia es muy estricta…»\n\n• Stops after **11 seconds**\n• Binary yes/no · Waits passively\n• Caps **B2 & C** under FA2029!' },
    { title: '✓ CANDIDATE B · BAND 5–6', col: '#56D69B',
      body: '«Es una disyuntiva fascinante; **si bien** parece egoísta, conviene recordar que intentó dialogar… **¿no cree?**»\n\n• Nuance + textual proof + reciprocity!' },
    { w: 720 });

  // 3. Showpiece 2: 4-Step P-E-E-C Conversational Loop ('peec')
  const peecG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, peecG);
  T(peecG, 0, -186, 'THE P–E–E–C STRATEGY · 25–40 SECOND CONVERSATIONAL TURNS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const peecSteps = [
    ['P', 'Paraphrase & Buy Time', '«Es una pregunta muy sugerente, porque ahí reside la ambigüedad…»', '#FB7185', -114],
    ['E', 'Evaluate with Concession', '«**Si bien** es cierto que [+ ind.], **no obstante** conviene recordar…»', '#F5B731', -34],
    ['E', 'Evidence (Text / Culture)', 'Part 2: concrete scene/quote · Part 3: specific Hispanophone reality', '#38BDF8', 46],
    ['C', 'Connect Back Naturally', '«¿No le parece que hoy ese dilema sigue igual de vigente?»', '#22C55E', 126],
  ].map(([ltr, hd, desc, col, cy]) => {
    const sg = G(peecG); tr(sg, 0, cy);
    E('rect', { x: -324, y: -32, width: 648, height: 64, rx: 14, fill: 'rgba(15,23,42,0.94)', stroke: col, 'stroke-width': 2.5 }, sg);
    E('rect', { x: -312, y: -22, width: 46, height: 44, rx: 10, fill: col }, sg);
    T(sg, -289, 8, ltr, { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(sg, -248, -6, hd, { size: 17, weight: 800, fill: col });
    T(sg, -248, 19, desc, { size: 14, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return sg;
  });
  T(peecG, 0, 194, 'Genuine 2-way dialogue — never 5s yes/no, never a 2-minute second monologue!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Worked Part 2 Grandmother Challenge ('abuela')
  const abuG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, abuG);
  T(abuG, 0, -176, 'WORKED PART 2 CHALLENGE · DEFENDING THE GRANDMOTHER', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -140, width: 644, height: 54, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, abuG);
  T(abuG, 0, -106, 'Teacher: «¿No juzgas con dureza a la abuela? Ella también es víctima.»', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const aRows = [
    ['P · Acknowledge', '«Tiene toda la razón en matizarlo; me alegra plantearlo así.»', -48],
    ['E · Concede', '«**Si bien** asfixia a Elena, **no obstante** ella arrastra dolor…»', 16],
    ['E · Quote Proof', '«**apretando la tela contra el regazo**» · «**remendar los años perdidos**»', 80],
    ['C + 2nd Work', 'Invite teacher back + optional contrast with **2nd studied work**!', 144],
  ].map(([tag, desc, cy]) => {
    const rg = G(abuG); tr(rg, 0, cy);
    E('rect', { x: -326, y: -24, width: 138, height: 48, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2 }, rg);
    T(rg, -257, 6, tag, { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(rg, -176, 6, desc, { size: 13.2, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return rg;
  });

  // 5. Part 2 -> Part 3 Pivot & Cultural Anchors ('part3')
  const p3G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, p3G);
  T(p3G, 0, -176, 'PART 2 → PART 3 PIVOT (5–6 MIN) · NEW PRESCRIBED THEME', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -138, width: 644, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, p3G);
  T(p3G, 0, -104, 'Move AWAY from the novel → **at least 1 additional IB Prescribed Theme**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const p3Anchors = [
    ['La España vaciada', 'Rural depopulation & youth mobility', -164, -22, '#FB7185'],
    ['Bilingüismo', 'Catalonia & Paraguay (guaraní)', 164, -22, '#14B8A6'],
    ['Movimientos juveniles', 'Latin American urban youth activism', -164, 68, '#38BDF8'],
    ['Turismo ético', 'Galápagos & Barcelona sustainability', 164, 68, '#22C55E'],
  ];
  p3Anchors.forEach(([hd, sub, cx, cy, col]) => {
    E('rect', { x: cx - 154, y: cy - 34, width: 308, height: 68, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, p3G);
    T(p3G, cx, cy - 5, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(p3G, cx, cy + 19, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });
  E('rect', { x: -322, y: 126, width: 644, height: 58, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, p3G);
  T(p3G, 0, 161, 'Compare thoughtfully with **Singapore** / your own context — **ZERO stereotypes**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });

  // 6. Interactive Shield ('shield')
  const shG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, shG);
  T(shG, 0, -168, 'THE INTERACTIVE SHIELD · PROTECT CRITERIA A & C', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -124, width: 644, height: 118, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, shG);
  T(shG, 0, -88, '✓  POLITE CLARIFICATION BOOSTS CRITERION C!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(shG, 0, -54, '«Disculpe, ¿se refiere usted al aspecto simbólico o al contexto histórico?»', { size: 14.8, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(shG, 0, -24, 'Authentic real-time comprehension — far better than guessing blindly!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -322, y: 20, width: 644, height: 118, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBSPB.gold, 'stroke-width': 3 }, shG);
  T(shG, 0, 56, '✓  CALM SELF-REPAIR PROTECTS CRITERION A!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(shG, 0, 90, '«Perdón, quiero decir que hubiera preferido…»  /  «Es decir, que tenga…»', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(shG, 0, 120, 'Keep consistent polite register (usted / classroom register) across Parts 1–3!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(shG, 0, 178, 'Self-monitoring signals real **Band 10–12** control!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cands') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'annoyed' } } })
    .shot(at('peec') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 445, s: 0.96, mood: 'happy' } } })
    .shot(at('abuela') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('part3') - 0.05, { conf: 'cultura', cast: { cultura: { x: 235, y: 445, s: 0.96, mood: 'smug' } } })
    .shot(at('shield') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(rubG, at('rubric') + 0.06, end('rubric') + 0.2, 780, 385);
  d.pop(candG, at('cands') + 0.06, end('cands') + 0.2, 780, 385);
  d.pop(peecG, at('peec') + 0.06, end('peec') + 0.2, 780, 385);
  d.pop(abuG, at('abuela') + 0.06, end('abuela') + 0.2, 780, 385);
  d.pop(p3G, at('part3') + 0.06, end('part3') + 0.2, 780, 385);
  d.pop(shG, at('shield') + 0.06, end('shield') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('rubric') && t <= end('rubric') + 0.3) {
      pEls.forEach((pg, i) => op(pg, P(t, at('rubric') + 0.15 + i * 0.45, 0.35, pop)));
      op(barA, P(t, mid('rubric', 0.45), 0.35, pop));
      op(barC, P(t, mid('rubric', 0.60), 0.35, pop));
    }
    if (t >= at('peec') && t <= end('peec') + 0.3) {
      peecSteps.forEach((sg, i) => op(sg, P(t, at('peec') + 0.15 + i * 0.55, 0.35, pop)));
    }
    if (t >= at('abuela') && t <= end('abuela') + 0.3) {
      aRows.forEach((rg, i) => op(rg, P(t, at('abuela') + 0.15 + i * 0.5, 0.35, pop)));
    }
  };
});
