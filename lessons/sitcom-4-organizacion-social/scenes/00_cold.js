/* Scene 0: Cold open (no card). IB Spanish Seminar S1: Sofía presents a casual tú-filled
   letter with Anglicisms, forbidden conditional after si, and HL indicative after de ahí que ->
   Profe Gil examiner alarm -> Registro animated TÚ -> USTED Register Ladder Switch ->
   Modo Si-Clause & Subjunctive Orb Check -> Cultura Organización Social Shield ->
   Sofía panic -> ¡EN REGISTRO! Episode 4 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(27,18,36,0.95)', stroke: o.stroke || IBSPB.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibspbRoom(d.bg));
  d.add('title', ibspbTitle(d.bg, 'Episode 4: ¡De Usted, Señor Alcalde!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const cLoc = pill('IB Spanish Seminar S1 · Singapore · Theme 4: Organización social (SL / HL)', { size: 21, stroke: IBSPB.gold });

  // Sofía's formal-letter disaster card
  const cSofia = ibspbCard(d.fg,
    '«**Hola alcalde,** **te escribo** para **aplicar para** dinero\ndel voluntariado. **Si tendría** presupuesto, construiría un centro,\n¡y **de ahí que es** urgente!»',
    { w: 710, size: 22, tab: "SOFÍA'S LETTER TO THE MAYOR?", tabCol: '#B91C1C', stroke: IBSPB.accent, boldFill: '#FFE45C' });

  const stmp = ibspbStamp(d.fg, 'BAND 5 · THEME 4 ALERT', '#EF4444');

  // Showpiece: Animated Register Ladder Switch flipping TÚ -> USTED across 5 layers
  const ladG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -172, 'REGISTER LADDER SWITCH · CRITERION C', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left (TÚ) vs Right (USTED) columns
  E('rect', { x: -318, y: -134, width: 288, height: 218, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, ladG);
  T(ladG, -174, -100, '✗  INFORMAL (TÚ)', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ladG, -296, -64, '• Hola alcalde, (comma ✗)', { size: 15, weight: 700, fill: '#FEE2E2', font: FB });
  T(ladG, -296, -34, '• te escribo · tu apoyo', { size: 15, weight: 700, fill: '#FEE2E2', font: FB });
  T(ladG, -296, -4, '• ayuda · ven · no dudes', { size: 15, weight: 700, fill: '#FEE2E2', font: FB });
  T(ladG, -296, 26, '• Un abrazo, Sofía', { size: 15, weight: 700, fill: '#FEE2E2', font: FB });
  T(ladG, -296, 62, 'Fits: blog / correo a un amigo', { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });

  E('rect', { x: 30, y: -134, width: 288, height: 218, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, ladG);
  T(ladG, 174, -100, '✓  FORMAL (USTED)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ladG, 52, -64, '• **Estimado Sr. Alcalde:** (colon!)', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ladG, 52, -34, '• **le** escribo · **su** apoyo', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(ladG, 52, -4, '• **ayude · venga · no dude**', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(ladG, 52, 26, '• **Atentamente,** Sofía Tan', { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ladG, 52, 62, 'Fits: carta formal · propuesta', { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });

  // Animated slider pill in the centre track
  E('rect', { x: -318, y: 112, width: 636, height: 74, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ladG);
  const badStrip = G(ladG); tr(badStrip, 0, 149);
  T(badStrip, 0, -6, '✗  Mixing «Estimado Sr. Alcalde» with «te escribo» fails Criterion C!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(badStrip, 0, 20, 'Register in Spanish is systemic — NEVER cosmetic!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const goodStrip = G(ladG); tr(goodStrip, 0, 149);
  T(goodStrip, 0, -6, '✓  ALL 5 LAYERS FLIPPED TO USTED (S-P-V-I-C LOCKED!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(goodStrip, 0, 20, 'Saludo (:) · Pronombres · Verbos · Imperativos · Cierre', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  const arrowG = G(ladG); tr(arrowG, 0, -24);
  E('circle', { r: 24, fill: IBSPB.gold, stroke: '#0F172A', 'stroke-width': 3 }, arrowG);
  T(arrowG, 0, 8, '→', { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });

  // Modo's 2-blast grammar card
  const cModo = ibspbCard(d.fg,
    '**THEME 4 GRAMMAR ALARMS!**\n• NEVER conditional (**tendría**) or pres. subj. (**tenga**) after **si**!\n• Type 2 fix: **«Si tuviera presupuesto, construiría un centro.»**\n• **[HL]** **De ahí que** ALWAYS demands subjunctive: **sea**!',
    { w: 710, size: 21.5, tab: "MODO'S ORB CHECK", tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  // Cultura's Organización Social preview card
  const cCult = ibspbCard(d.fg,
    '**DROP «APLICAR PARA» → USE «SOLICITAR»!**\n• Civic action: **TECHO** (18 LatAm countries) · **FP Dual** (Spain)\n• **[HL]** Policy models: **Plan Ceibal** (UY) · **Medellín urbanismo social**!',
    { w: 710, size: 21.5, tab: "CULTURA'S SHIELD", tabCol: '#B45309', stroke: IBSPB.gold, boldFill: '#56D69B' });

  const cPanic = pill('EMERGENCY REWRITE · BEFORE THE MAYOR READS IT!', { size: 22, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('sofia1') - 0.05, { set: 'room', cast: { sofia: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('gil1') - 0.05, { set: 'room', cast: { profe_gil: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, sofia: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('reg1') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 430, s: 0.98, mood: 'annoyed' } } })
    .shot(at('modo1') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 430, s: 0.98, mood: 'annoyed' } } })
    .shot(at('cult1') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 430, s: 0.98, mood: 'smug' } } })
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
  d.pop(cSofia, at('sofia1') + 0.08, end('sofia1') + 0.2, 775, 345);
  d.pop(stmp, at('gil1') + 0.12, end('gil1') + 0.25, 615, 290);
  d.pop(ladG, at('reg1') + 0.06, end('reg1') + 0.2, 785, 365);
  d.pop(cModo, at('modo1') + 0.08, end('modo1') + 0.2, 785, 355);
  d.pop(cCult, at('cult1') + 0.08, end('cult1') + 0.2, 785, 355);
  d.pop(cPanic, at('sofia2') + 0.08, end('sofia2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('gil1') && t < at('reg1')) stmp.set(P(t, at('gil1') + 0.12, 0.35, linear));
    if (t >= at('reg1') && t < at('modo1')) {
      const pFlip = P(t, mid('reg1', 0.38), 0.75, ease);
      tr(arrowG, lerp(-14, 14, pFlip), -24, 1 + 0.12 * Math.sin(pFlip * Math.PI));
      op(badStrip, 1 - clamp((pFlip - 0.3) * 3));
      op(goodStrip, clamp((pFlip - 0.45) * 3));
    }
  };
});
