/* Scene 0: Cold open (no card). IB Spanish Seminar S1: Sofía's IGCSE WhatsApp draft ->
   Profe Gil Examiner Alert stamp -> Registro animated Register Switcher (WhatsApp -> Paper 1 Artículo) ->
   Modo 3-tense narrative bar -> Cultura Theme 2 Experiencias 6-spoke Passport Wheel ->
   Sofía panic -> ¡EN REGISTRO! Episode 2 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(27,18,36,0.95)', stroke: o.stroke || IBSPB.gold, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibspbRoom(d.bg));
  d.add('title', ibspbTitle(d.bg, 'Episode 2: Viaje sin Tilde'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const cLoc = pill('IB Spanish Seminar S1 · Theme 2: Experiencias (SL & HL)', { stroke: IBSPB.accent });

  const cSofia = ibspbCard(d.fg,
    '1. «Fui a Barcelona y **comí paella**.» (IGCSE holiday chat!)\n2. «**Vivía cinco años** allí» (bounded stay!)\n3. «**había ya vuelto**» (split compound tense!)\n4. «**Día de los Muertos** = Halloween mexicano»',
    { w: 700, size: 22.5, tab: "SOFÍA'S PAPER 1 DRAFT", tabCol: '#0F766E', stroke: IBSPB.accent, boldFill: '#FFE45C' });

  const stmp = ibspbStamp(d.fg, 'BAND 1–3  EXAMINER ALERT', '#EF4444');

  // Showpiece 1: Registro's Animated Register Switcher (WhatsApp -> Paper 1 Artículo)
  const regG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, regG);
  T(regG, 0, -162, 'TEXT-TYPE & REGISTER SWITCHER · PAPER 1', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left card: WhatsApp chat
  const leftBox = G(regG); tr(leftBox, -172, -12);
  E('rect', { x: -152, y: -116, width: 304, height: 232, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 3 }, leftBox);
  T(leftBox, 0, -82, '✗ INFORMAL WHATSAPP', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(leftBox, 0, -44, '«Fui a Barcelona y', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(leftBox, 0, -18, 'comí paella, ¡qué guay!»', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(leftBox, 0, 28, '• Coloquial (tú / chat)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(leftBox, 0, 56, '• Sin titular ni tesis', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(leftBox, 0, 84, '• Nivel IGCSE (A2/B1)', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const swArr = arrow(regG, -12, -12, 16, -12, { color: '#FFE45C', width: 5, head: 14 });

  // Right card: Formal IB Artículo
  const rightBox = G(regG); tr(rightBox, 174, -12);
  E('rect', { x: -152, y: -116, width: 304, height: 232, rx: 16, fill: 'rgba(34,197,94,0.15)', stroke: '#56D69B', 'stroke-width': 3.5 }, rightBox);
  T(rightBox, 0, -82, '✓ PAPER 1 ARTÍCULO', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rightBox, 0, -44, '«Turismo sostenible:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rightBox, 0, -18, '¿motor o masificación?»', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(rightBox, 0, 28, '• Registro semiformal/formal', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rightBox, 0, 56, '• Titular, subtítulos, tesis', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rightBox, 0, 84, '• Léxico IB (B2–C1)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  T(regG, 0, 162, 'Criterion C: Match **audience, purpose, register** & **text-type conventions**!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // Modo's Narrative Past Fixes card
  const cModo = ibspbCard(d.fg,
    '**MODO\'S TWO INSTANT PAST-TENSE FIXES:**\n• Bounded 5 years → **indefinido**: «**Vivió** cinco años» (NOT **vivía**!)\n• Never split **había** + participle → «**ya había vuelto**» (NOT **había ya vuelto**!)',
    { w: 705, size: 22.5, tab: "MODO'S TENSE CHECK", tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  // Showpiece 2: Cultura's Theme 2 Experiencias 6-Spoke Passport Wheel
  const cultG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, cultG);
  T(cultG, 0, -172, 'THEME 2: EXPERIENCIAS — 6 IB SUB-TOPICS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Center passport medallion
  E('circle', { cx: 0, cy: 14, r: 70, fill: ball('#F59E0B', '#B45309'), stroke: '#FFE45C', 'stroke-width': 3.5 }, cultG);
  T(cultG, 0, 6, 'THEME 2', { size: 18, weight: 800, anchor: 'middle', fill: '#1B1224' });
  T(cultG, 0, 30, 'EXPERIENCIAS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFF7E8' });

  const spokes = [
    ['Actividades de ocio', -215, -96, '#38BDF8'],
    ['Vacaciones y viajes', 215, -96, '#22C55E'],
    ['Historias de vida', -235, 14, '#A78BFA'],
    ['Ritos de paso', 235, 14, '#FB7185'],
    ['Costumbres y tradiciones', -210, 124, '#F5B731'],
    ['Migración', 210, 124, '#14B8A6'],
  ].map(([lbl, sx, sy, col]) => {
    const sg = G(cultG);
    E('line', { x1: sx * 0.42, y1: 14 + (sy - 14) * 0.42, x2: sx * 0.72, y2: 14 + (sy - 14) * 0.72, stroke: col, 'stroke-width': 3, opacity: 0.75 }, sg);
    const bW = Math.max(198, textWidth(lbl, 16.5, FD, 800) + 34);
    E('rect', { x: sx - bW / 2, y: sy - 24, width: bW, height: 48, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, sg);
    T(sg, sx, sy + 6, lbl, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    return sg;
  });

  T(cultG, 0, 192, 'Día de los Muertos ≠ Halloween · Every custom encodes deep **valores culturales**!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  const cPanic = pill('HOLD THE RED PEN · INDIVIDUAL ORAL INCOMING!', { size: 22.5, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('sofia1') - 0.05, { set: 'room', cast: { sofia: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('gil1') - 0.05, { set: 'room', cast: { profe_gil: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, sofia: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('reg1') - 0.05, { conf: 'registro', cast: { registro: { x: 235, y: 435, s: 0.98, mood: 'annoyed' } } })
    .shot(at('modo1') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 435, s: 0.98, mood: 'annoyed' } } })
    .shot(at('cult1') - 0.05, { conf: 'cultura', cast: { cultura: { x: 235, y: 435, s: 0.98, mood: 'smug' } } })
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
  d.lower('registro', at('reg1') + 0.1, 2.7);
  d.lower('modo', at('modo1') + 0.1, 2.7);
  d.lower('cultura', at('cult1') + 0.1, 2.7);
  d.shake(at('gil1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cSofia, at('sofia1') + 0.08, end('sofia1') + 0.2, 775, 355);
  d.pop(stmp, at('gil1') + 0.12, end('gil1') + 0.25, 615, 290);
  d.pop(regG, at('reg1') + 0.06, end('reg1') + 0.2, 785, 370);
  d.pop(cModo, at('modo1') + 0.08, end('modo1') + 0.2, 785, 365);
  d.pop(cultG, at('cult1') + 0.06, end('cult1') + 0.2, 785, 370);
  d.pop(cPanic, at('sofia2') + 0.08, end('sofia2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('gil1') && t < at('reg1')) stmp.set(P(t, at('gil1') + 0.12, 0.35, linear));
    if (t >= at('reg1') && t < at('modo1')) {
      swArr.set(P(t, mid('reg1', 0.25), 0.7, easeOut));
      op(rightBox, 0.35 + 0.65 * P(t, mid('reg1', 0.35), 0.5, pop));
    }
    if (t >= at('cult1') && t < at('sofia2')) {
      spokes.forEach((sg, i) => op(sg, P(t, at('cult1') + 0.18 + i * 0.25, 0.35, pop)));
    }
  };
});
