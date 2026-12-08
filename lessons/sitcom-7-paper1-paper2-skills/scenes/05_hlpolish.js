/* Scene 5: [HL] Proofreading Protocol & Band 10–12 Self-Calibration (450–600w, 1h 30m).
   HL Sweet-Spot Word Gauge (510–570w vs 680w bloat) + Sofía's 6-Slip Draft Audit ->
   Showpiece: Animated 5-Minute T-C-S-P-V Proofreading Sweep Checklist ->
   4-Error Surgery + 'de ahí que + SUBJUNTIVO' Alert ->
   B1 Ban & English Calque Zapper -> Band 7–9 vs Band 10–12 Comparison ->
   AI Editorial Band 8 -> Band 11–12 Upgrade Card. */
scene('hlpolish', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('sofia'); d.who('cultura');

  // 1. HL Sweet-Spot Gauge + 6-Slip Draft Audit ('hlzone')
  const hlG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, hlG);
  T(hlG, 0, -186, '[HL] WORD-COUNT SWEET SPOT & 6-SLIP DRAFT AUDIT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Word-count bar (450..600w, sweet spot 510..570w, danger 680w)
  E('rect', { x: -322, y: -154, width: 644, height: 68, rx: 14, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2 }, hlG);
  E('rect', { x: -306, y: -124, width: 112, height: 22, rx: 6, fill: '#F59E0B' }, hlG);
  E('rect', { x: -190, y: -124, width: 290, height: 22, rx: 6, fill: '#22C55E' }, hlG);
  E('rect', { x: 104, y: -124, width: 202, height: 22, rx: 6, fill: '#EF4444' }, hlG);
  T(hlG, -250, -134, '450w Min', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(hlG, -45, -134, '✓ SWEET SPOT: 510–570 WORDS', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hlG, 205, -134, '✗ 680w = ZERO EDIT TIME!', { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6 concrete accuracy slips in Sofía's 45-word draft
  E('rect', { x: -322, y: -68, width: 644, height: 266, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FB7185', 'stroke-width': 2.5 }, hlG);
  T(hlG, 0, -34, '6 CRITERION A SLIPS HIDING IN SOFÍA\'S 45-WORD DRAFT:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const slips = [
    ['1. toman', '→ tomen (subjunctive!)', -162, 10],
    ['2. seran', '→ serán (future tilde!)', 162, 10],
    ['3. grave', '→ graves (plural -s)', -162, 74],
    ['4. Ademas', '→ Además (missing tilde)', 162, 74],
    ['5. economia', '→ economía (hiatus tilde)', -162, 138],
    ['6. mas', '→ más (diacritic tilde)', 162, 138],
  ];
  slips.forEach(([bad, fix, cx, cy]) => {
    E('rect', { x: cx - 148, y: cy - 22, width: 296, height: 48, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2 }, hlG);
    T(hlG, cx - 134, cy + 7, bad, { size: 14, weight: 800, fill: '#FCA5A5', font: FB });
    T(hlG, cx - 34, cy + 7, fix, { size: 13.2, weight: 700, fill: '#56D69B', font: FB });
  });

  // 2. Showpiece: Animated 5-Minute T-C-S-P-V Proofreading Checklist ('tcspv')
  const chkG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, chkG);
  T(chkG, 0, -188, '[HL] 5-MINUTE T-C-S-P-V PROOFREADING CHECKLIST', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chkG, 0, -160, '1 focused 60-second scan per grammatical layer — beats auto-correct re-reading!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const sweepDefs = [
    ['MIN 1 · T', 'Tildes', 'será · habló · educación · más/mas · sí/si · aún/aun · ¿qué?', '#FB7185', -112],
    ['MIN 2 · C', 'Concordancia', 'Greek -ma masc.: el problema complejo · el sistema educativo', '#14B8A6', -42],
    ['MIN 3 · S', 'Subjuntivo', 'Put your PEN on every «que»! WEIRDO · ESCAPA · de ahí que', '#A78BFA', 28],
    ['MIN 4 · P', 'Por/Para & Reg.', 'por (cause) vs para (purpose) · ser/estar · zero tú/usted drift', '#F5B731', 98],
    ['MIN 5 · V', 'Variedad C1', 'Swap out muy, bueno, malo, hacer, cosa → precise C1 idioms!', '#22C55E', 168],
  ];
  const sweepChecks = sweepDefs.map(([minTag, name, detail, col, yy]) => {
    const rg = G(chkG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -28, width: 652, height: 56, rx: 12, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -314, y: -20, width: 108, height: 40, rx: 9, fill: col }, rg);
    T(rg, -260, 6, minTag, { size: 14.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -192, -3, name, { size: 16.5, weight: 800, fill: col });
    T(rg, -192, 17, detail, { size: 13.2, weight: 600, fill: '#F8FAFC', font: FB });
    // Animated check circle on far right
    E('circle', { cx: 294, cy: 0, r: 17, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 2.5 }, rg);
    const tk = tick(rg, 9, '#56D69B'); tr(tk, 294, 0);
    return { rg, tk };
  });

  // 3. 4-Error Repair + 'de ahí que + SUBJUNTIVO' ('worked')
  const wrkG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, wrkG);
  T(wrkG, 0, -180, 'LIVE T-C-S-P-V SURGERY & «DE AHÍ QUE» RULE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fixRows = [
    ['C', 'el sistema educativa', '→ **el sistema educativo** (masc. -ma!)', -120],
    ['S', 'no creo que responde', '→ **no creo que responda** (negated + subj.)', -62],
    ['T', 'invertir mas recursos', '→ **invertir más recursos** (más = more)', -4],
    ['P', 'por formar docentes', '→ **para formar docentes** (purpose = para!)', 54],
  ];
  fixRows.forEach(([pass, wrong, right, yy]) => {
    E('rect', { x: -324, y: yy - 22, width: 40, height: 42, rx: 8, fill: IBSPB.gold }, wrkG);
    T(wrkG, -304, yy + 6, pass, { size: 20, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(wrkG, -272, yy + 5, wrong, { size: 14.5, weight: 700, fill: '#FCA5A5', font: FB });
    T(wrkG, -86, yy + 5, right, { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  });

  E('rect', { x: -324, y: 102, width: 648, height: 92, rx: 14, fill: 'rgba(244,63,94,0.18)', stroke: '#FB7185', 'stroke-width': 3 }, wrkG);
  T(wrkG, 0, 134, 'CRITICAL HL TRAP:  **de ahí que + SUBJUNTIVO** (ALWAYS!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(wrkG, 0, 168, '✓ «…**de ahí que** los colegios **deban** enseñar verificación»  (NEVER deben!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 4. B1 Ban & English Calque Zapper ('calques')
  const calG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, calG);
  T(calG, 0, -180, 'MINUTE 5: B1 BAN & ENGLISH CALQUE ZAPPER', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -148, width: 648, height: 52, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2 }, calG);
  T(calG, 0, -116, 'Upgrade B1 clichés: muy → sumamente · bueno → beneficioso · cosa → desafío', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const calRows = [
    ['✗ hacer una decisión', '✓ **tomar una decisión**', -62],
    ['✗ pagar atención', '✓ **prestar atención**', -4],
    ['✗ realizar (to notice)', '✓ **darse cuenta de**', 54],
    ['✗ soportar una campaña', '✓ **apoyar / respaldar una campaña**', 112],
    ['✗ en orden de', '✓ **con el fin de**', 170],
  ];
  calRows.forEach(([bad, good, yy]) => {
    E('rect', { x: -324, y: yy - 21, width: 296, height: 42, rx: 10, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 1.5 }, calG);
    T(calG, -176, yy + 6, bad, { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    E('rect', { x: 4, y: yy - 21, width: 320, height: 42, rx: 10, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2 }, calG);
    T(calG, 164, yy + 6, good, { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  });

  // 5. Band 7–9 vs Band 10–12 Calibration ('bands')
  const bandG = ibspbCompare(d.fg,
    { title: 'BAND 7–9 · B2 SOLID', col: '#F5B731',
      body: '• Clear present/past, sporadic subjunctive\n• Predictable links (además, pero, porque)\n• Literal English calques\n• One-sided argument\n• 5–8 tilde / agreement slips remain' },
    { title: '✓ BAND 10–12 · C1 GRADE 7', col: '#56D69B',
      body: '• **3–4 accurate C1 tools** (past subj., **cuyo/a, lo cual**, nominalisation, passive **se**)\n• Idiomatic Spanish (**dar un paso adelante**)\n• Dedicated **counter-argument & synthesis**\n• Near-zero slips after **T-C-S-P-V**!' },
    { w: 720 });

  // 6. AI Editorial Band 8 -> Band 11–12 Upgrade ('aiupgrade')
  const aiG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, aiG);
  T(aiG, 0, -180, 'LIVE CALIBRATION · HL EDITORIAL ON ARTIFICIAL INTELLIGENCE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -144, width: 648, height: 112, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, aiG);
  T(aiG, -304, -112, 'BEFORE · BAND 8 (Clear B2, predictable pero):', { size: 15, weight: 800, fill: '#FDE68A' });
  T(aiG, -304, -80, '«Muchas personas tienen miedo de la inteligencia artificial porque piensan', { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
  T(aiG, -304, -56, 'que va a quitar trabajos, pero también puede ayudar mucho en los hospitales.»', { size: 15, weight: 700, fill: '#E2E8F0', font: FB });

  const upArr = arrow(aiG, 0, -24, 0, 14, { color: '#56D69B', width: 5 });

  E('rect', { x: -324, y: 22, width: 648, height: 168, rx: 16, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3 }, aiG);
  T(aiG, -304, 54, '✓ AFTER · BAND 11–12 (Concessive C1 + Nominal Polish):', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(aiG, -304, 88, '«**Si bien es cierto que** existe una inquietud creciente en torno a la IA', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(aiG, -304, 116, 'por su potencial para **desplazar determinados empleos**, **no obstante**', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(aiG, -304, 144, 'resulta innegable que puede **suponer un avance decisivo en el ámbito**', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(aiG, -304, 172, '**sanitario**.»', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tcspv') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('worked') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('calques') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bands') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('aiupgrade') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(hlG, at('hlzone') + 0.06, end('hlzone') + 0.2, 780, 385);
  d.pop(chkG, at('tcspv') + 0.06, end('tcspv') + 0.2, 780, 385);
  d.pop(wrkG, at('worked') + 0.06, end('worked') + 0.2, 785, 385);
  d.pop(calG, at('calques') + 0.06, end('calques') + 0.2, 780, 385);
  d.pop(bandG, at('bands') + 0.06, end('bands') + 0.2, 780, 385);
  d.pop(aiG, at('aiupgrade') + 0.06, end('aiupgrade') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('tcspv') && t <= end('tcspv') + 0.3) {
      sweepChecks.forEach(({ rg, tk }, i) => {
        const p = P(t, at('tcspv') + 0.25 + i * 1.1, 0.35, pop);
        op(rg, 0.28 + 0.72 * p);
        op(tk, p);
      });
    }
    if (t >= at('aiupgrade') && t <= end('aiupgrade') + 0.3) {
      upArr.set(P(t, mid('aiupgrade', 0.35), 0.45, easeOut));
    }
  };
});
