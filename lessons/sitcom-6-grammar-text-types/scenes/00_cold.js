/* Scene 0: Cold open (no card). IB Spanish Seminar S1: Sofía reads a casual tú WhatsApp draft
   full of si-clause, por/para, ser/estar & colon traps for a Paper 1 proposal to the mayor ->
   Profe Gil Paper 1 30-mark alert stamp -> Registro Animated Register Dial (tú <-> usted + colon) ->
   Modo Subjunctive Orb dual-alarm -> Cultura Hispanic press & civic conventions -> Sofía mock panic ->
   ¡EN REGISTRO! Episode 6 title card with all 5 cast puppets. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(27,18,36,0.95)', stroke: o.stroke || IBSPB.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibspbRoom(d.bg));
  d.add('title', ibspbTitle(d.bg, 'Ep 6: IB Grammar Mastery & Text-Type Conventions'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const cLoc = pill('IB Spanish Seminar S1 · Singapore · IB DP Spanish B (SL & HL)', { stroke: IBSPB.gold });

  // Sofía's chaotic proposal draft card
  const cSofia = ibspbCard(d.fg,
    '«**Hola alcalde,** **si tendría** dinero compraría libros **para 30 €**;\nla reunión **está** en el centro, **de ahí que es** guay.\n**¡Un abrazo!**»',
    { w: 700, size: 23, tab: "SOFÍA'S PAPER 1 PROPUESTA?", tabCol: '#B91C1C', stroke: IBSPB.accent, boldFill: '#FFE45C' });

  // Paper 1 30-mark breakdown card + stamp
  const p1G = G(d.fg);
  E('rect', { x: -345, y: -155, width: 690, height: 310, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, p1G);
  T(p1G, 0, -110, 'IB PAPER 1 MARKING GRID (30 MARKS TOTAL)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const crits = [
    ['CRITERION A', '12m', 'Language & Complex Grammar', '#FB7185', -222],
    ['CRITERION B', '12m', 'Message & Development', '#38BDF8', 0],
    ['CRITERION C', '6m', 'Conceptual Understanding', '#56D69B', 222],
  ];
  crits.forEach(([lbl, pts, desc, col, cx]) => {
    E('rect', { x: cx - 102, y: -74, width: 204, height: 148, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, p1G);
    T(p1G, cx, -42, lbl, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(p1G, cx, 8, pts, { size: 38, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(p1G, cx, 46, desc, { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  });
  T(p1G, 0, 114, '5 errors in ONE sentence → caps Criterion A & C immediately!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const stmp = ibspbStamp(d.fg, 'BAND 5 · PAPER 1 ALERT', '#EF4444');

  // Showpiece: Animated Register Transformer Dial (tú <-> usted + Spanish colon)
  const dialG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, dialG);
  T(dialG, 0, -172, 'REGISTER DIAL · CRITERION C (TÚ vs USTED + COLON)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('path', { d: 'M-142,20 A142,142 0 0 1 142,20', fill: 'none', stroke: '#334155', 'stroke-width': 20, 'stroke-linecap': 'round' }, dialG);
  E('path', { d: 'M-142,20 A142,142 0 0 1 -18,-120', fill: 'none', stroke: '#EF4444', 'stroke-width': 16, 'stroke-linecap': 'round' }, dialG);
  E('path', { d: 'M18,-120 A142,142 0 0 1 142,20', fill: 'none', stroke: '#22C55E', 'stroke-width': 16, 'stroke-linecap': 'round' }, dialG);
  T(dialG, -162, -46, 'TÚ', { size: 24, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(dialG, -162, -20, 'WhatsApp / Diario', { size: 14, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(dialG, 162, -46, 'USTED / FORMAL', { size: 20, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(dialG, 162, -20, 'Propuesta / Carta formal', { size: 13.5, weight: 700, anchor: 'start', fill: '#CBD5E1', font: FB });

  const needle = G(dialG); tr(needle, 0, 20);
  E('polygon', { points: '-7,0 0,-112 7,0', fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, needle);
  E('circle', { r: 15, fill: IBSPB.gold, stroke: '#0F172A', 'stroke-width': 3 }, needle);

  const badStrip = G(dialG); tr(badStrip, 0, 108);
  E('rect', { x: -316, y: -36, width: 632, height: 72, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, badStrip);
  T(badStrip, 0, -4, '✗  «Hola alcalde, te escribo… ¡Un abrazo!»', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(badStrip, 0, 24, 'Informal tú + English comma → fails official audience!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const goodStrip = G(dialG); tr(goodStrip, 0, 108);
  E('rect', { x: -316, y: -36, width: 632, height: 72, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3 }, goodStrip);
  T(goodStrip, 0, -4, '✓  «Estimado Sr. Alcalde: Me dirijo a usted… Atentamente,»', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(goodStrip, 0, 24, 'Formal usted + mandatory Spanish colon (:) · Band 6/6 Criterion C!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  const cModo = ibspbCard(d.fg,
    '**TWO GRAMMAR KILLERS SPOTTED!**\n• NEVER conditional after **si**: «si tendría» → **si tuviera**!\n• **De ahí que** ALWAYS demands subjunctive: «de ahí que es» → **sea**!',
    { w: 700, size: 22.5, tab: "MODO'S ORB ALARM", tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  const cCultura = ibspbCard(d.fg,
    '**REAL HISPANOPHONE GENRE DISCIPLINE:**\n• Civic **propuestas ciudadanas** in Madrid & Bogotá → formal **usted**\n• **El País** & **La Nación** editorials → institutional **nosotros** voice!',
    { w: 700, size: 22.5, tab: "CULTURA'S SHIELD", tabCol: '#B45309', stroke: IBSPB.gold, boldFill: '#56D69B' });

  const cPanic = pill('FULL GRAMMAR & TEXT-TYPE OVERHAUL · BEFORE MOCK PAPER 1!', { size: 22, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('sofia1') - 0.05, { set: 'room', cast: { sofia: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('gil1') - 0.05, { set: 'room', cast: { profe_gil: { x: 210, y: 495, s: 0.94, mood: 'deadpan' } } })
    .shot(at('registro1') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 430, s: 0.98, mood: 'annoyed' } } })
    .shot(at('modo1') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 430, s: 0.98, mood: 'annoyed' } } })
    .shot(at('cultura1') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 430, s: 0.98, mood: 'smug' } } })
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
  d.pop(cSofia, at('sofia1') + 0.08, end('sofia1') + 0.2, 775, 355);
  d.pop(p1G, at('gil1') + 0.06, end('gil1') + 0.2, 775, 425);
  d.pop(stmp, at('gil1') + 0.12, end('gil1') + 0.2, 775, 195, 0.74);
  d.pop(dialG, at('registro1') + 0.06, end('registro1') + 0.2, 785, 365);
  d.pop(cModo, at('modo1') + 0.08, end('modo1') + 0.2, 785, 365);
  d.pop(cCultura, at('cultura1') + 0.08, end('cultura1') + 0.2, 785, 365);
  d.pop(cPanic, at('sofia2') + 0.08, end('sofia2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('gil1') && t < at('registro1')) stmp.set(P(t, at('gil1') + 0.12, 0.35, linear));
    if (t >= at('registro1') && t < at('modo1')) {
      const pFlip = P(t, mid('registro1', 0.35), 0.9, ease);
      tr(needle, 0, 20, 1, lerp(-62, 62, pFlip));
      op(badStrip, 1 - clamp((pFlip - 0.35) * 3));
      op(goodStrip, clamp((pFlip - 0.45) * 3));
    }
  };
});
