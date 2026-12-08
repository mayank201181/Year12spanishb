/* Scene 0: Cold open (no card). IB Spanish Seminar S1: Sofía submits a casual spoiler-filled
   draft with broken passives & HL indicative for a Paper 1 editorial -> Profe Gil examiner alarm ->
   Registro animated Register & Text-Type Dial -> Modo Passive & Subjunctive Orb Check ->
   Cultura Ingenio Humano Shield -> Sofía panic -> ¡EN REGISTRO! Episode 3 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(27,18,36,0.95)', stroke: o.stroke || IBSPB.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibspbRoom(d.bg));
  d.add('title', ibspbTitle(d.bg, 'Episode 3: Ingenio sin Bulos'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const cLoc = pill('IB Spanish Seminar S1 · Singapore · Theme 3: Ingenio humano (SL / HL)', { size: 22, stroke: IBSPB.gold });

  // Sofía's Paper 1 editorial disaster card
  const cSofia = ibspbCard(d.fg,
    '«**¡Hola seguidores!** Me gusta el cine y les cuento **el final**\nde El laberinto del fauno. El mural fue pintado **para** Diego Rivera,\n**se invitaron a** doscientas científicas, y **de ahí que es** necesario…»',
    { w: 710, size: 22, tab: "SOFÍA'S PAPER 1 EDITORIAL?", tabCol: '#B91C1C', stroke: IBSPB.accent, boldFill: '#FFE45C' });

  const stmp = ibspbStamp(d.fg, 'BAND 5 · THEME 3 ALERT', '#EF4444');

  // Showpiece: Animated Register & Text-Type Dial flipping casual Blog -> unsigned Editorial + Spoiler-free Reseña
  const dialG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, dialG);
  T(dialG, 0, -172, 'TEXT-TYPE & REGISTER DIAL · CRITERION C', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('path', { d: 'M-175,20 A175,175 0 0 1 175,20', fill: 'none', stroke: '#334155', 'stroke-width': 22, 'stroke-linecap': 'round' }, dialG);
  E('path', { d: 'M-175,20 A175,175 0 0 1 -20,-153', fill: 'none', stroke: '#EF4444', 'stroke-width': 18, 'stroke-linecap': 'round' }, dialG);
  E('path', { d: 'M20,-153 A175,175 0 0 1 175,20', fill: 'none', stroke: '#22C55E', 'stroke-width': 18, 'stroke-linecap': 'round' }, dialG);
  T(dialG, -195, -52, 'BLOG (YO)', { size: 23, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(dialG, -195, -24, '¡Hola seguidores!', { size: 14.5, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(dialG, 195, -52, 'EDITORIAL', { size: 23, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(dialG, 195, -24, 'Nosotros · Sin firma', { size: 14.5, weight: 700, anchor: 'start', fill: '#CBD5E1', font: FB });

  const needle = G(dialG); tr(needle, 0, 20);
  E('polygon', { points: '-8,0 0,-138 8,0', fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, needle);
  E('circle', { r: 16, fill: IBSPB.gold, stroke: '#0F172A', 'stroke-width': 3 }, needle);

  const badStrip = G(dialG); tr(badStrip, 0, 108);
  E('rect', { x: -316, y: -36, width: 632, height: 72, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, badStrip);
  T(badStrip, 0, -6, '✗  «¡Hola seguidores! Les cuento todo el final…»', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(badStrip, 0, 22, 'Casual blog greeting in an editorial + plot spoilers in a reseña!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const goodStrip = G(dialG); tr(goodStrip, 0, 108);
  E('rect', { x: -316, y: -36, width: 632, height: 72, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3 }, goodStrip);
  T(goodStrip, 0, -6, '✓  Editorial: «Desde esta redacción consideramos…» (sin firma)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(goodStrip, 0, 22, 'Reseña: no destripar el final · Band 10–12 Criterion C!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Modo's 3-blast grammar card
  const cModo = ibspbCard(d.fg,
    '**THREE THEME 3 GRAMMAR BLASTS!**\n• Passive agent ALWAYS takes **por**: pintado **por** Diego Rivera\n• Personal **a** → singular **se impersonal**: **se invitó a** científicas\n• **[HL]** **De ahí que** ALWAYS demands subjunctive: **sea**!',
    { w: 710, size: 22, tab: "MODO'S ORB CHECK", tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  // Cultura's Ingenio Humano preview card
  const cCult = ibspbCard(d.fg,
    '**BEYOND IGCSE «ME GUSTA EL CINE»:**\n• Cinema & Art: **Almodóvar**, **Cuarón**, **Del Toro**, **Kahlo**, **Picasso**\n• Innovation & Ethics: **Gaudí**, **Margarita Salas**, **Proyecto ALIA**!',
    { w: 710, size: 22, tab: "CULTURA'S SHIELD", tabCol: '#B45309', stroke: IBSPB.gold, boldFill: '#56D69B' });

  const cPanic = pill('EMERGENCY REWRITE · BEFORE PAPER 1 MOCK!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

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
  d.pop(dialG, at('reg1') + 0.06, end('reg1') + 0.2, 785, 365);
  d.pop(cModo, at('modo1') + 0.08, end('modo1') + 0.2, 785, 355);
  d.pop(cCult, at('cult1') + 0.08, end('cult1') + 0.2, 785, 355);
  d.pop(cPanic, at('sofia2') + 0.08, end('sofia2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('gil1') && t < at('reg1')) stmp.set(P(t, at('gil1') + 0.12, 0.35, linear));
    if (t >= at('reg1') && t < at('modo1')) {
      const pFlip = P(t, mid('reg1', 0.36), 0.9, ease);
      tr(needle, 0, 20, 1, lerp(-62, 62, pFlip));
      op(badStrip, 1 - clamp((pFlip - 0.35) * 3));
      op(goodStrip, clamp((pFlip - 0.45) * 3));
    }
  };
});
