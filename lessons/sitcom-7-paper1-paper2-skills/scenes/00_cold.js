/* Scene 0: Cold open (no card). IB Spanish Seminar S1: Sofía hands in an External Assessment mock
   disaster -> Profe Gil examiner stamp + shake -> Registro Criterion C & Reading 0-mark alert ->
   Modo Listening pivot + HL unedited slips -> Cultura 75% External Assessment Spec Dashboard ->
   Sofía panic -> ¡EN REGISTRO! Episode 7 title card with all 5 cast puppets. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(27,18,36,0.95)', stroke: o.stroke || IBSPB.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibspbRoom(d.bg));
  d.add('title', ibspbTitle(d.bg, 'Episode 7: Paper 1 & Paper 2 — Exam Craft!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const cLoc = pill('IB Spanish Seminar S1 · Paper 1 (25%) + Paper 2 (50%) = 75% External', { size: 22, stroke: IBSPB.gold });

  // Sofía's 4-blunder mock exam submission card
  const cSofia = ibspbCard(d.fg,
    '1. Paper 1: Wrote **un diario personal** to persuade **la directora**\n2. P2 Reading: Copied a **3-line paragraph** quote "just to be safe"\n3. P2 Listening: Wrote **jueves dieciséis** & stopped listening!\n4. HL Proofreading: Skipped! Left **toman, seran, muy grave**',
    { w: 710, size: 21.5, tab: "SOFÍA'S EXTERNAL EXAM MOCK", tabCol: '#B91C1C', stroke: IBSPB.accent, boldFill: '#FFE45C' });

  const stmp = ibspbStamp(d.fg, '4 EXAMINER ALARMS!', '#EF4444');

  // Registro confessional card: Criterion C cap + Reading 0 marks
  const cReg = ibspbCard(d.fg,
    '**TWO INSTANT MARK CAPS:**\n• **Diario personal** for **la directora** → Criterion C capped at **1–2 / 6**!\n• **Over-long Reading quote** → **0 marks** even if T/F box is right!',
    { w: 700, size: 22.5, tab: "REGISTRO'S RUBRIC ALARM", tabCol: '#5B21B6', stroke: IBSPB.violet, boldFill: '#FFE45C' });

  // Modo confessional card: Listening sin embargo + HL unedited slips
  const cModo = ibspbCard(d.fg,
    '**TWO HIDDEN TRAPS:**\n• Listening **sin embargo** flipped **jueves 16** → **viernes 17**!\n• HL draft slips: **toman → tomen**, **seran → serán**, **grave → graves**!',
    { w: 700, size: 22.5, tab: "MODO'S TRAP RADAR", tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#56D69B' });

  // Showpiece: 75% External Assessment Spec Dashboard (Cultura confessional)
  const dashG = G(d.fg);
  E('rect', { x: -350, y: -200, width: 700, height: 400, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, dashG);
  T(dashG, 0, -156, 'IB DP SPANISH B · EXTERNAL ASSESSMENT = 75%', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const barDefs = [
    ['PAPER 1 · WRITING', '25% · 30 marks · SL 1h15 / HL 1h30', '#FB7185', -94, 420],
    ['PAPER 2 · READING', '25% · 40 marks · 1h (3 texts)', '#38BDF8', -10, 420],
    ['PAPER 2 · LISTENING', '25% · 25 marks · 3 tracks × 2 plays', '#22C55E', 74, 420],
  ];
  const barFills = barDefs.map(([label, sub, col, yy, maxW]) => {
    T(dashG, -312, yy - 14, label, { size: 17, weight: 800, fill: col });
    T(dashG, 312, yy - 14, sub, { size: 15, weight: 700, anchor: 'end', fill: '#E2E8F0', font: FB });
    E('rect', { x: -312, y: yy - 2, width: 624, height: 24, rx: 8, fill: '#1E293B', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 1.5 }, dashG);
    const fill = E('rect', { x: -312, y: yy - 2, width: 10, height: 24, rx: 8, fill: col }, dashG);
    return { fill, target: maxW };
  });

  E('rect', { x: -312, y: 122, width: 624, height: 50, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, dashG);
  T(dashG, 0, 153, '75% EXTERNAL  (+ 25% Individual Oral IA)  ·  MAKE EXAM CRAFT AUTOMATIC!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cPanic = pill('MOCK-WEEK EMERGENCY REBUILD · CAMERAS ROLLING!', { size: 22, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('sofia1') - 0.05, { set: 'room', cast: { sofia: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('gil1') - 0.05, { set: 'room', cast: { profe_gil: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, sofia: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('registro1') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 430, s: 0.98, mood: 'annoyed' } } })
    .shot(at('modo1') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 430, s: 0.98, mood: 'annoyed' } } })
    .shot(at('cultura1') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 430, s: 0.98, mood: 'happy' } } })
    .shot(at('sofia2') - 0.05, { set: 'room', cast: { sofia: { x: 245, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      sofia: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      profe_gil: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      registro: { x: 600, y: 635, s: 0.44, mood: 'happy' },
      modo: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      cultura: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('sofia', at('sofia1') + 0.1, 2.7);
  d.lower('profe_gil', at('gil1') + 0.1, 2.7);
  d.lower('registro', at('registro1') + 0.1, 2.7);
  d.lower('modo', at('modo1') + 0.1, 2.7);
  d.lower('cultura', at('cultura1') + 0.1, 2.7);
  d.shake(at('gil1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cSofia, at('sofia1') + 0.08, end('sofia1') + 0.2, 775, 335);
  d.pop(stmp, at('gil1') + 0.12, end('gil1') + 0.25, 615, 290);
  d.pop(cReg, at('registro1') + 0.08, end('registro1') + 0.2, 785, 345);
  d.pop(cModo, at('modo1') + 0.08, end('modo1') + 0.2, 785, 345);
  d.pop(dashG, at('cultura1') + 0.06, end('cultura1') + 0.2, 785, 355);
  d.pop(cPanic, at('sofia2') + 0.08, end('sofia2') + 0.2, 760, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('gil1') && t < at('registro1')) stmp.set(P(t, at('gil1') + 0.12, 0.35, linear));
    if (t >= at('cultura1') && t <= end('cultura1') + 0.3) {
      barFills.forEach((b, i) => {
        const p = P(t, at('cultura1') + 0.25 + i * 0.45, 0.75, easeOut);
        attr(b.fill, 'width', Math.max(10, 624 * p));
      });
    }
  };
});
