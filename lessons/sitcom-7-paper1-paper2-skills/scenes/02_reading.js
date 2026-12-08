/* Scene 2: Paper 2 Reading — M-I-N-I Quotes & Synonyms (SL & HL).
   Paper 2 Reading Spec & Pacing Dashboard (1h, 40m, 25%, 15/20/25m) ->
   M-I-N-I Quote Rule & Zero Negative Marking ->
   Showpiece: Paper 2 V/F con Justificación Surgical Highlighter (Bike Lanes: Too Short 0m vs Over-Long 0m vs Exact Phrase 1m) ->
   La España vaciada (Teruel & Soria) + Extreme Qualifier Alarm ->
   Synonym Double-Lock Vault (Line Range + Part of Speech) -> Bogotá 'reducir' drill. */
scene('reading', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('registro'); d.who('sofia'); d.who('cultura'); d.who('modo');

  // 1. Paper 2 Reading Spec & Pacing Dashboard ('specs')
  const specG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, specG);
  T(specG, 0, -180, 'PAPER 2 READING · 1 HOUR · 40 MARKS · 25% OF GRADE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3 pacing blocks
  const paceDefs = [
    ['TEXT A', '15 MIN', 'Warm-up · Accessible', '#22C55E', -216],
    ['TEXT B', '20 MIN', 'Mid-density · Detail', '#38BDF8', 0],
    ['TEXT C', '25 MIN', 'Densest · Inference & Tone', '#FB7185', 216],
  ];
  const paceCards = paceDefs.map(([tx, mins, sub, col, cx]) => {
    const cg = G(specG); tr(cg, cx, -64);
    E('rect', { x: -98, y: -74, width: 196, height: 148, rx: 16, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -34, tx, { size: 20, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 12, mins, { size: 34, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(cg, 0, 48, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return cg;
  });

  // Authentic press strip
  E('rect', { x: -322, y: 42, width: 644, height: 144, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, specG);
  T(specG, 0, 76, 'AUTHENTIC HISPANIC PRESS SOURCES:', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(specG, 0, 114, '**El País** (ES)  ·  **BBC Mundo**  ·  **El Tiempo** (CO)  ·  **La Nación** (AR)  ·  **Proceso** (MX)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(specG, 0, 154, 'HL texts carry higher lexical density, irony & complex cohesion!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. M-I-N-I Quote Rule ('vfrule')
  const miniG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, miniG);
  T(miniG, 0, -180, 'VERDADERO / FALSO + JUSTIFICACIÓN · THE M-I-N-I RULE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -148, width: 648, height: 56, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, miniG);
  T(miniG, 0, -114, '1 MARK = Correct Box (V / F)  +  Exact Minimal Spanish Quote  (0m if either fails!)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const miniTiles = [
    ['M', 'Minimal length', 'Shortest proving clause only', '#FB7185', -168, -22],
    ['I', 'Identical Spanish', 'Verbatim copy — NEVER paraphrase!', '#38BDF8', 168, -22],
    ['N', 'No extra tail', 'Cut irrelevant surrounding clauses', '#F5B731', -168, 76],
    ['I', 'Intact proof', 'Keep verb + negation so it stands alone', '#22C55E', 168, 76],
  ];
  const mCards = miniTiles.map(([ltr, head, desc, col, cx, cy]) => {
    const g = G(miniG); tr(g, cx, cy);
    E('rect', { x: -156, y: -38, width: 312, height: 76, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    E('rect', { x: -144, y: -26, width: 46, height: 52, rx: 10, fill: col }, g);
    T(g, -121, 9, ltr, { size: 26, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -86, -6, head, { size: 17, weight: 800, fill: col });
    T(g, -86, 18, desc, { size: 13.5, weight: 600, fill: '#E2E8F0', font: FB });
    return g;
  });

  T(miniG, 0, 172, 'Read **questions first** · Scan chronologically · **ZERO negative marking** (no blanks!)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 3. Showpiece: Paper 2 V/F Surgical Highlighter ('bikelane')
  const surgG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, surgG);
  T(surgG, 0, -188, 'SURGICAL QUOTE HIGHLIGHTER · CARRIL BICI EXTRACT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(surgG, 0, -158, 'Claim: «Los residentes desconfían de los carriles bici por falta de luz nocturna.» → **VERDADERO**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // Printed passage box with animated surgical highlight behind exact clause
  E('rect', { x: -326, y: -134, width: 652, height: 120, rx: 14, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2.5 }, surgG);
  const hlBar1 = E('rect', { x: -312, y: -56, width: 0, height: 28, rx: 6, fill: 'rgba(34,197,94,0.34)', stroke: '#22C55E', 'stroke-width': 2 }, surgG);
  T(surgG, -308, -104, '«Aunque el ayuntamiento inauguró 20 km de carril bici el año pasado,', { size: 14.5, weight: 600, fill: '#94A3B8', font: FB });
  T(surgG, -308, -72, 'la mayoría de los vecinos sigue utilizando el coche particular porque', { size: 14.5, weight: 600, fill: '#CBD5E1', font: FB });
  T(surgG, -308, -37, 'considera que las rutas carecen de iluminación nocturna y resultan peligrosas.»', { size: 14.2, weight: 800, fill: '#56D69B', font: FB });

  // 3 verdict cards below (Too Short / Over-Long / Exact Minimal)
  const vDefs = [
    ['✗ TOO SHORT · 0 MARKS', '«sigue utilizando el coche particular»', 'Mentions cars — omits lighting/distrust!', '#EF4444', 'rgba(239,68,68,0.16)', 28],
    ['✗ OVER-LONG · 0 MARKS!', 'Copies entire 20 km sentence', 'Irrelevant 20 km detail invalidates proof!', '#F59E0B', 'rgba(245,158,11,0.16)', 104],
    ['✓ EXACT MINIMAL · 1 MARK!', '«considera que las rutas carecen de iluminación nocturna y resultan peligrosas»', 'Surgical verbatim proof · zero extra tail!', '#22C55E', 'rgba(34,197,94,0.20)', 180],
  ];
  const vCards = vDefs.map(([hdr, q, note, col, bg, yy]) => {
    const g = G(surgG); tr(g, 0, yy);
    E('rect', { x: -326, y: -32, width: 652, height: 64, rx: 12, fill: bg, stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -308, -8, hdr, { size: 14.5, weight: 800, fill: col });
    T(g, 308, -8, note, { size: 13.5, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    T(g, -308, 18, q, { size: 12.8, weight: 700, fill: '#FFFFFF', font: FB });
    return g;
  });

  // 4. La España vaciada (Teruel & Soria) + Extreme Qualifiers ('teruel')
  const terG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, terG);
  T(terG, 0, -180, 'WORKED SURGERY · LA ESPAÑA VACIADA (TERUEL & SORIA)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -146, width: 648, height: 84, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, terG);
  T(terG, -304, -114, 'CLAIM: «La mejora de los servicios sanitarios rurales ha animado a familias a mudarse.»', { size: 13.2, weight: 700, fill: '#FCA5A5', font: FB });
  T(terG, -304, -82, 'VERDICT: **FALSO**  (Drop sentence 1 about remote designers!)', { size: 17, weight: 800, fill: '#FFFFFF', boldFill: '#EF4444' });

  E('rect', { x: -324, y: -44, width: 648, height: 96, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, terG);
  T(terG, -304, -14, '✓ EXACT MINIMAL JUSTIFICATION QUOTE (1 MARK):', { size: 15, weight: 800, fill: '#56D69B' });
  T(terG, -304, 16, '«el cierre de consultorios médicos locales sigue frenando', { size: 16.5, weight: 800, fill: '#FFFFFF', font: FB });
  T(terG, -304, 40, 'la llegada de familias con niños pequeños»', { size: 16.5, weight: 800, fill: '#FFFFFF', font: FB });

  E('rect', { x: -324, y: 74, width: 648, height: 112, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, terG);
  T(terG, 0, 108, 'EXTREME QUALIFIER ALARM (OFTEN FLIPS STATEMENTS TO FALSO!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(terG, 0, 146, '**siempre**  ·  **nunca**  ·  **todos**  ·  **únicamente**  ·  **exclusivamente**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FB7185' });

  // 5. Synonym Double-Lock Vault ('synonyms')
  const synG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, synG);
  T(synG, 0, -176, 'SYNONYM MATCHING (PALABRA EQUIVALENTE) · 2 LOCKS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -136, width: 648, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, synG);
  T(synG, -300, -98, 'LOCK 1 · LINE-RANGE FENCE', { size: 18, weight: 800, fill: '#7DD3FC' });
  T(synG, -300, -64, 'Look STRICTLY inside the stated paragraph / lines (e.g., líneas 12–20).', { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(synG, -300, -38, 'A perfect synonym from the wrong paragraph earns 0 marks!', { size: 15, weight: 700, fill: '#FCA5A5', font: FB });

  E('rect', { x: -324, y: -4, width: 648, height: 188, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, synG);
  T(synG, -300, 32, 'LOCK 2 · PART-OF-SPEECH LOCK (GRAMMATICAL CLASS)', { size: 18, weight: 800, fill: '#56D69B' });
  const posRows = [
    ['Infinitive verb', 'fomentar  ↔  promover', 74],
    ['Plural fem. noun', 'desigualdades  ↔  plural noun phrase', 112],
    ['Adjective', 'Check gender & number agreement!', 150],
  ];
  posRows.forEach(([cls, ex, yy]) => {
    E('rect', { x: -300, y: yy - 20, width: 178, height: 32, rx: 8, fill: 'rgba(245,183,49,0.2)' }, synG);
    T(synG, -211, yy + 2, cls, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(synG, -104, yy + 2, ex, { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
  });

  // 6. Bogotá Book-Exchange Quick Drill ('bogota')
  const bogG = ibspbCard(d.fg,
    '**BOGOTÁ BOOK-EXCHANGE SYNONYM DRILL:**\nExtract: «…ha logrado **reducir** el gasto escolar de cientos de familias; esto ha impulsado a otros barrios a **replicar** la iniciativa.»\n\nTarget: Infinitive synonym for **«disminuir»**\n→ Only 2 infinitives exist (**reducir / replicar**) → **reducir ✓**!',
    { w: 710, size: 21, tab: 'PART-OF-SPEECH LOCK IN ACTION', tabCol: '#0F766E', stroke: IBSPB.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vfrule') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('bikelane') - 0.05, { set: 'stage', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('teruel') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'neutral' } } })
    .shot(at('synonyms') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('bogota') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(specG, at('specs') + 0.06, end('specs') + 0.2, 780, 385);
  d.pop(miniG, at('vfrule') + 0.06, end('vfrule') + 0.2, 780, 385);
  d.pop(surgG, at('bikelane') + 0.06, end('bikelane') + 0.2, 780, 385);
  d.pop(terG, at('teruel') + 0.06, end('teruel') + 0.2, 785, 385);
  d.pop(synG, at('synonyms') + 0.06, end('synonyms') + 0.2, 785, 385);
  d.pop(bogG, at('bogota') + 0.06, end('bogota') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('specs') && t <= end('specs') + 0.3) {
      paceCards.forEach((cg, i) => op(cg, P(t, at('specs') + 0.2 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('vfrule') && t <= end('vfrule') + 0.3) {
      mCards.forEach((g, i) => op(g, P(t, at('vfrule') + 0.3 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('bikelane') && t <= end('bikelane') + 0.3) {
      op(vCards[0], P(t, mid('bikelane', 0.22), 0.35, pop));
      op(vCards[1], P(t, mid('bikelane', 0.44), 0.35, pop));
      const pWin = P(t, mid('bikelane', 0.64), 0.5, easeOut);
      op(vCards[2], pWin);
      attr(hlBar1, 'width', 612 * pWin);
    }
  };
});
