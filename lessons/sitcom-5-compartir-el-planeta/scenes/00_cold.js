/* Scene 0: Cold open (no card). IB Spanish Seminar S1: Sofía rehearses a casual climate summit
   speech packed with Theme 5 traps -> Profe Gil false-friend & IGCSE stamp -> Registro animated
   Discurso Register Dial -> Modo triple grammar diffuser -> Cultura Hispanophone case shield ->
   Sofía mic panic -> ¡EN REGISTRO! Episode 5 title card with all 5 cast puppets. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(27,18,36,0.95)', stroke: o.stroke || IBSPB.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibspbRoom(d.bg));
  d.add('title', ibspbTitle(d.bg, 'Episode 5: Aunque Llueva — Planeta en Juego'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const cLoc = pill('IB Spanish Seminar S1 · Singapore · Theme 5: Compartir el planeta', { stroke: IBSPB.gold });

  // Sofía's summit speech draft card
  const cSofia = ibspbCard(d.fg,
    '«**¡Hola chicos!** Hay que **apagar las luces**, usar más **preservativos** para la naturaleza, y **pese a tenemos** sequía, **no es que faltan** leyes, **pero** **de ahí que es** urgente reciclar.»',
    { w: 710, size: 22, tab: "SOFÍA'S SUMMIT DISCURSO?", tabCol: '#B91C1C', stroke: IBSPB.accent, boldFill: '#FFE45C' });

  const stmp = ibspbStamp(d.fg, 'BAND 5 · FALSE FRIEND ALERT', '#EF4444');

  // Showpiece: Animated Summit Speech (Discurso) Register Dial
  const dialG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, dialG);
  T(dialG, 0, -172, 'DISCURSO REGISTER DIAL · CRITERION C (AUDIENCE)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('path', { d: 'M-142,20 A142,142 0 0 1 142,20', fill: 'none', stroke: '#334155', 'stroke-width': 20, 'stroke-linecap': 'round' }, dialG);
  E('path', { d: 'M-142,20 A142,142 0 0 1 -18,-120', fill: 'none', stroke: '#EF4444', 'stroke-width': 16, 'stroke-linecap': 'round' }, dialG);
  E('path', { d: 'M18,-120 A142,142 0 0 1 142,20', fill: 'none', stroke: '#22C55E', 'stroke-width': 16, 'stroke-linecap': 'round' }, dialG);
  T(dialG, -162, -46, 'CASUAL', { size: 22, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(dialG, -162, -20, '«¡Hola chicos!»', { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(dialG, 162, -46, 'FORMAL SUMMIT', { size: 19, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(dialG, 162, -20, 'Ustedes + Nosotros', { size: 14.5, weight: 700, anchor: 'start', fill: '#CBD5E1', font: FB });

  const needle = G(dialG); tr(needle, 0, 20);
  E('polygon', { points: '-7,0 0,-112 7,0', fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, needle);
  E('circle', { r: 15, fill: IBSPB.gold, stroke: '#0F172A', 'stroke-width': 3 }, needle);

  const badStrip = G(dialG); tr(badStrip, 0, 108);
  E('rect', { x: -320, y: -36, width: 640, height: 72, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, badStrip);
  T(badStrip, 0, -5, '✗  «¡Hola chicos! Hay que apagar las luces y reciclar…»', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(badStrip, 0, 22, 'Casual greeting + IGCSE clichés clash with a regional youth summit!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const goodStrip = G(dialG); tr(goodStrip, 0, 108);
  E('rect', { x: -320, y: -36, width: 640, height: 72, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3 }, goodStrip);
  T(goodStrip, 0, -5, '✓  «Estimados delegados, autoridades y jóvenes comprometidos…»', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(goodStrip, 0, 22, 'Formal salutation · Ustedes + inclusive nosotros · Band 10–12!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Modo's Triple Grammar Bomb Diffuser
  const cModo = ibspbCard(d.fg,
    '**THREE THEME 5 MOOD BLASTS FIXED:**\n• Bare **pese a** + noun: **pese a la sequía** (NEVER «pese a tenemos»)\n• **No es que** + subj. + **sino que**: **falten** leyes, **sino que**…\n• **[HL] De ahí que** ALWAYS + subjunctive: **de ahí que sea**!',
    { w: 710, size: 21.5, tab: "MODO'S ORB CHECK", tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  // Cultura's Theme 5 Hispanophone Case Shield
  const cCultura = ibspbCard(d.fg,
    '**REAL HISPANOPHONE CASE BANK (THEME 5):**\n• Ecology: **la Amazonia · Doñana · Costa Rica (98% renovables)**\n• Ethics & Territory: **Atacama · la España vaciada · Medellín**\n• Rights & Peace: **Consulta previa · Acuerdo de Paz (Colombia)**',
    { w: 710, size: 21, tab: "CULTURA'S CASE SHIELD", tabCol: '#B45309', stroke: IBSPB.gold, boldFill: '#56D69B' });

  const cPanic = pill('EMERGENCY REBUILD · PAPER 1 & INDIVIDUAL ORAL!', { size: 23, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('sofia1') - 0.05, { set: 'room', cast: { sofia: { x: 210, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('gil1') - 0.05, { set: 'room', cast: { profe_gil: { x: 210, y: 490, s: 0.95, mood: 'deadpan' }, sofia: { x: 1015, y: 500, s: 0.88, mood: 'shock', sweat: 1 } } })
    .shot(at('reg1') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 435, s: 0.98, mood: 'annoyed' } } })
    .shot(at('modo1') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 435, s: 0.98, mood: 'annoyed' } } })
    .shot(at('cult1') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 435, s: 0.98, mood: 'smug' } } })
    .shot(at('sofia2') - 0.05, { set: 'room', cast: { sofia: { x: 240, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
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
  d.pop(dialG, at('reg1') + 0.06, end('reg1') + 0.2, 780, 365);
  d.pop(cModo, at('modo1') + 0.08, end('modo1') + 0.2, 780, 355);
  d.pop(cCultura, at('cult1') + 0.08, end('cult1') + 0.2, 780, 355);
  d.pop(cPanic, at('sofia2') + 0.08, end('sofia2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('gil1') && t < at('reg1')) stmp.set(P(t, at('gil1') + 0.12, 0.35, linear));
    if (t >= at('reg1') && t < at('modo1')) {
      const pFlip = P(t, mid('reg1', 0.38), 0.9, ease);
      tr(needle, 0, 20, 1, lerp(-62, 62, pFlip));
      op(badStrip, 1 - clamp((pFlip - 0.35) * 3));
      op(goodStrip, clamp((pFlip - 0.45) * 3));
    }
  };
});
