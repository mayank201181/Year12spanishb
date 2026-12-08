/* Scene 0: Cold open (no card). IB Spanish Seminar S1: Sofía reads an informal tú WhatsApp draft
   full of IGCSE traps for a Paper 1 editorial -> Profe Gil examiner stamp -> Registro animated
   Register Dial (tú <-> usted) -> Modo Subjunctive Orb dual-mood fix -> Cultura Hispanophone Shield ->
   Sofía IO panic -> ¡EN REGISTRO! Episode 1 title card with all 5 cast puppets. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(27,18,36,0.95)', stroke: o.stroke || IBSPB.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibspbRoom(d.bg));
  d.add('title', ibspbTitle(d.bg, 'Episode 1: Identidades — Tú or Usted?'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const cLoc = pill('IB Spanish Seminar S1 · Singapore · IB DP Spanish B (SL / HL)', { stroke: IBSPB.gold });

  // Sofía's WhatsApp-in-an-editorial draft card
  const cSofia = ibspbCard(d.fg,
    '«**Oye tío**, **es bueno que** los colegios **tienen** comida sana,\n**es innegable que** el estrés **afecte**, y en América Latina\ntodos son católicos y hablan mal con **vos tienes**.»',
    { w: 700, size: 23, tab: "SOFÍA'S PAPER 1 EDITORIAL?", tabCol: '#B91C1C', stroke: IBSPB.accent, boldFill: '#FFE45C' });

  const stmp = ibspbStamp(d.fg, 'BAND 5 · REGISTER ALERT', '#EF4444');

  // Showpiece: Animated Register Dial (tú <-> usted) flipping informal WhatsApp into formal editorial prose
  const dialG = G(d.fg);
  E('rect', { x: -350, y: -215, width: 700, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, dialG);
  T(dialG, 0, -172, 'REGISTER DIAL · CRITERION C (AUDIENCE & TEXT TYPE)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Dial arc gauge (compact radius so TÚ & USTED/FORMAL have generous margins)
  E('path', { d: 'M-142,20 A142,142 0 0 1 142,20', fill: 'none', stroke: '#334155', 'stroke-width': 20, 'stroke-linecap': 'round' }, dialG);
  E('path', { d: 'M-142,20 A142,142 0 0 1 -18,-120', fill: 'none', stroke: '#EF4444', 'stroke-width': 16, 'stroke-linecap': 'round' }, dialG);
  E('path', { d: 'M18,-120 A142,142 0 0 1 142,20', fill: 'none', stroke: '#22C55E', 'stroke-width': 16, 'stroke-linecap': 'round' }, dialG);
  T(dialG, -162, -46, 'TÚ', { size: 24, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(dialG, -162, -20, 'WhatsApp / Blog', { size: 14, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(dialG, 162, -46, 'USTED / FORMAL', { size: 20, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(dialG, 162, -20, 'Editorial / Carta formal', { size: 13.5, weight: 700, anchor: 'start', fill: '#CBD5E1', font: FB });

  // Rotating needle
  const needle = G(dialG); tr(needle, 0, 20);
  E('polygon', { points: '-7,0 0,-112 7,0', fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, needle);
  E('circle', { r: 15, fill: IBSPB.gold, stroke: '#0F172A', 'stroke-width': 3 }, needle);

  // Before / After live text strip at bottom of Dial
  const badStrip = G(dialG); tr(badStrip, 0, 108);
  E('rect', { x: -312, y: -34, width: 624, height: 68, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, badStrip);
  T(badStrip, 0, -4, '✗  «Oye tío, es bueno que los colegios tienen comida sana…»', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(badStrip, 0, 22, 'Informal slang in an editorial → damages Criterion C immediately!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const goodStrip = G(dialG); tr(goodStrip, 0, 108);
  E('rect', { x: -312, y: -34, width: 624, height: 68, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3 }, goodStrip);
  T(goodStrip, 0, -4, '✓  «Resulta imprescindible que los centros educativos ofrezcan…»', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(goodStrip, 0, 22, 'Impersonal editorial register · Zero tú/usted drift · Band 10–12!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Modo's dual mood fix card
  const cModoClean = ibspbCard(d.fg,
    '**DUAL MOOD FLIP — BOTH BACKWARDS!**\n• Value judgment + **que**: Es bueno que → **tengan** (Subjuntivo!)\n• Affirmative certainty: Es innegable que → **afecta** (Indicativo!)',
    { w: 700, size: 23, tab: "MODO'S ORB CHECK", tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  // Cultura's Hispanophone shield card
  const cCultura = ibspbCard(d.fg,
    '**PLURICENTRIC HISPANOPHONE REALITY:**\n• Never stereotype all of Latin America as identical\n• Rioplatense **voseo** (**vos tenés**) is **100% standard educated Spanish**!',
    { w: 700, size: 23, tab: "CULTURA'S SHIELD", tabCol: '#B45309', stroke: IBSPB.gold, boldFill: '#56D69B' });

  const cPanic = pill('EMERGENCY REWRITE · BEFORE INDIVIDUAL ORAL!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('sofia1') - 0.05, { set: 'room', cast: { sofia: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('gil1') - 0.05, { set: 'room', cast: { profe_gil: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, sofia: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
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
  d.pop(cSofia, at('sofia1') + 0.08, end('sofia1') + 0.2, 775, 345);
  d.pop(stmp, at('gil1') + 0.12, end('gil1') + 0.25, 615, 290);
  d.pop(dialG, at('registro1') + 0.06, end('registro1') + 0.2, 785, 365);
  d.pop(cModoClean, at('modo1') + 0.08, end('modo1') + 0.2, 785, 355);
  d.pop(cCultura, at('cultura1') + 0.08, end('cultura1') + 0.2, 785, 355);
  d.pop(cPanic, at('sofia2') + 0.08, end('sofia2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('gil1') && t < at('registro1')) stmp.set(P(t, at('gil1') + 0.12, 0.35, linear));
    if (t >= at('registro1') && t < at('modo1')) {
      const pFlip = P(t, mid('registro1', 0.38), 0.9, ease);
      const deg = lerp(-62, 62, pFlip);
      tr(needle, 0, 20, 1, deg);
      op(badStrip, 1 - clamp((pFlip - 0.35) * 3));
      op(goodStrip, clamp((pFlip - 0.45) * 3));
    }
  };
});
