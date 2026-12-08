/* Scene 0: Cold open (no card). IB Spanish Seminar S1: Sofía walks in waving a 250-word pre-written
   script for her HL Individual Oral -> Profe Gil slams examiner stamp -> Registro animated Cue-Card
   Scanner converting dense prose into <=10 crisp micro-bullets -> Modo subjunctive fix (de ahí que refleje) ->
   Cultura ZERO IB SET TEXTS shield -> Sofía drops script -> ¡EN REGISTRO! Ep 8 title card with all 5 cast. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(27,18,36,0.95)', stroke: o.stroke || IBSPB.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibspbRoom(d.bg));
  d.add('title', ibspbTitle(d.bg, 'Episode 8: HL Literature & Extract Analysis (HL Only)'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const cLoc = pill('IB Spanish Seminar S1 · 100% HL ONLY · Individual Oral', { stroke: IBSPB.gold });

  // Sofía's illegal 250-word HL IO script card
  const cSofia = ibspbCard(d.fg,
    '«**250-word script** · **15 min prep** · **IB set novel** · Full plot!\n**Hay una metáfora, es muy interesante, de ahí que refleja el tema.**»',
    { w: 700, size: 22.5, tab: "SOFÍA'S HL INDIVIDUAL ORAL?!", tabCol: '#B91C1C', stroke: IBSPB.accent, boldFill: '#FFE45C' });

  const stmp = ibspbStamp(d.fg, 'HL IO · 4 ALARMS!', '#EF4444');

  // Showpiece: Animated HL IO Cue-Card Scanner (250-word full script -> <=10 crisp micro-bullets)
  const scanG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, scanG);
  T(scanG, 0, -168, 'HL IO PREP ROOM SCANNER · 20 MIN · NO DICTIONARY', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: forbidden 250-word prose script
  E('rect', { x: -322, y: -132, width: 294, height: 242, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, scanG);
  T(scanG, -175, -100, '✗  FORBIDDEN SCRIPT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  for (let i = 0; i < 7; i++) {
    E('rect', { x: -302, y: -76 + i * 24, width: 254 - (i % 3) * 18, height: 11, rx: 5, fill: 'rgba(248,113,113,0.42)' }, scanG);
  }
  T(scanG, -175, 96, 'Pre-written notes = rule breach!', { size: 14, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  // Scanning laser bar across the middle
  const arrowG = G(scanG); tr(arrowG, 0, -12);
  E('path', { d: 'M-20,0 L16,0', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, arrowG);
  E('polygon', { points: '12,-10 28,0 12,10', fill: '#FFE45C' }, arrowG);

  // Right box: legal <=10 micro-bullets
  const rightCard = G(scanG);
  E('rect', { x: 28, y: -132, width: 294, height: 242, rx: 14, fill: 'rgba(34,197,94,0.15)', stroke: '#22C55E', 'stroke-width': 3 }, rightCard);
  T(rightCard, 175, -100, '✓  ≤ 10 MICRO-BULLETS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bullets = [
    '• Voz: narrador equisciente',
    '• «Sobre azul» → futuro vs deber',
    '• Símil: agua por sumidero',
    '• Obra: antes → desenlace',
    '• Tema: Identidades / cultura',
  ];
  const bEls = bullets.map((b, i) => {
    const tEl = T(rightCard, 48, -64 + i * 32, b, { size: 15, weight: 700, fill: '#F8FAFC', font: FB });
    return tEl;
  });
  T(rightCard, 175, 96, '4–8 words each · ZERO full prose!', { size: 14, weight: 800, anchor: 'middle', fill: '#86EFAC', font: FB });
  scanG.appendChild(rightCard);

  E('rect', { x: -322, y: 126, width: 644, height: 58, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, scanG);
  T(scanG, 0, 161, 'HL Prep: **20 min** · **2 ~300-word extracts (choose 1)** · **≤10 cues**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Modo's subjunctive fix card
  const cModo = ibspbCard(d.fg,
    '**BAN CLICHÉS & LOCK THE SUBJUNCTIVE!**\n✗  «Es muy interesante, de ahí que **refleja**…» (Indicative trap!)\n✓  **De ahí que refleje** + precise C1 verbs (**evidencia, encarna**)!',
    { w: 700, size: 22.5, tab: "MODO'S ORB CHECK", tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  // Cultura's zero-set-texts card
  const cCultura = ibspbCard(d.fg,
    '**ZERO IB PRESCRIBED SET TEXTS IN SPANISH B HL!**\n• Study **2 literary works** originally written in Spanish (teacher' + "'" + 's choice)\n• Bridge **Extract → Whole work → Hispanic culture → IB Theme**!',
    { w: 700, size: 22.5, tab: "CULTURA'S SHIELD", tabCol: '#B45309', stroke: IBSPB.gold, boldFill: '#56D69B' });

  const cPanic = pill('BIN THE SCRIPT · 20-MINUTE PREP PROTOCOL STARTS NOW!', { size: 22, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('sofia1') - 0.05, { set: 'room', cast: { sofia: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('gil1') - 0.05, { set: 'room', cast: { profe_gil: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, sofia: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('registro1') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 430, s: 0.96, mood: 'annoyed' } } })
    .shot(at('modo1') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 430, s: 0.96, mood: 'annoyed' } } })
    .shot(at('cultura1') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 430, s: 0.96, mood: 'smug' } } })
    .shot(at('sofia2') - 0.05, { set: 'room', cast: { sofia: { x: 240, y: 495, s: 0.95, mood: 'shock', sweat: 1 } } })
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
  d.pop(cSofia, at('sofia1') + 0.08, end('sofia1') + 0.2, 775, 340);
  d.pop(stmp, at('gil1') + 0.12, end('gil1') + 0.25, 615, 290);
  d.pop(scanG, at('registro1') + 0.06, end('registro1') + 0.2, 785, 345);
  d.pop(cModo, at('modo1') + 0.08, end('modo1') + 0.2, 785, 345);
  d.pop(cCultura, at('cultura1') + 0.08, end('cultura1') + 0.2, 785, 345);
  d.pop(cPanic, at('sofia2') + 0.08, end('sofia2') + 0.2, 760, 355);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('gil1') && t < at('registro1')) stmp.set(P(t, at('gil1') + 0.12, 0.35, linear));
    if (t >= at('registro1') && t < at('modo1')) {
      bEls.forEach((el, i) => op(el, P(t, at('registro1') + 0.5 + i * 0.4, 0.3, linear)));
    }
  };
});
