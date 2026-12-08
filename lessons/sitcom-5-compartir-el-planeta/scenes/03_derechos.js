/* Scene 3: 5.2 Derechos humanos, igualdad y paz (SL).
   Colombian youth manifesto discovery -> Pueblos originarios & consulta previa ->
   Igualdad de género + Igualdad vs Equidad -> Press Freedom & Historical Memory ->
   Showpiece 1: 4-Frame Advocacy Subjunctive Shield -> Orthographic Subjunctive Traps ->
   Showpiece 2: Summit Discurso Blueprint & Paper 2 Reading Tone. */
scene('derechos', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('modo'); d.who('sofia'); d.who('registro');

  // 1. Colombian Youth Manifesto Discovery ('manifiesto')
  const manClean = ibspbCard(d.fg,
    '«**Exigimos que** las autoridades **garanticen** la **consulta previa** a los **pueblos originarios** y que nadie **sufra** represalias por defender su territorio.»\n\n• Demand verbs (**exigir, reivindicar, pedir que**) → **WEIRDO Subjunctive**\n• **Consulta previa** (ILO Convention 169) signals genuine legal depth!',
    { w: 716, size: 20.5, tab: 'COLOMBIA YOUTH MANIFESTO', tabCol: '#0F766E', stroke: IBSPB.gold, boldFill: '#FFE45C' });

  // 2. Pillar 1: Pueblos Originarios & Defensores Ambientales ('indigenas')
  const indG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, indG);
  T(indG, 0, -174, 'PILLAR 1: PUEBLOS ORIGINARIOS Y TERRITORIO', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(indG, 0, -144, 'Perú · Ecuador · Bolivia · Colombia · Guatemala · México', { size: 15.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  const indCards = [
    ['CONSULTA PREVIA', 'Libre e informada before mining, oil or logging on ancestral lands', '#22C55E', -74],
    ['SATELLITE PROOF', 'Titled indigenous lands suffer far lower deforestation than unprotected zones', '#38BDF8', 12],
    ['URGENT TENSION', 'Latin America is deadliest for **defensores ambientales** (extractivism vs **impunidad**)', '#EF4444', 98],
  ].map(([tag, desc, col, yy]) => {
    const rg = G(indG); tr(rg, 0, yy);
    E('rect', { x: -324, y: -32, width: 648, height: 66, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -304, -5, tag, { size: 15.5, weight: 800, fill: col });
    T(rg, -304, 20, desc, { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return rg;
  });

  // 3. Pillar 2: Igualdad de Género + Igualdad vs Equidad ('genero')
  const genG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, genG);
  T(genG, 0, -178, 'PILLAR 2: IGUALDAD DE GÉNERO vs EQUIDAD', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -140, width: 648, height: 144, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: IBSPB.teal, 'stroke-width': 3 }, genG);
  T(genG, 0, -106, 'KEY VOCABULARY & HISPANOPHONE MILESTONES', { size: 16.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(genG, 0, -70, '**la brecha salarial** (pay gap) · **el techo de cristal** (glass ceiling)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(genG, 0, -40, '**la violencia de género** · **la coeducación** (cultural change)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(genG, 0, -10, 'Spain **2004 Ley Integral**  ·  Latin America **Ni Una Menos**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', boldFill: '#7DD3FC', font: FB });

  // C1 distinction boxes: Igualdad vs Equidad
  E('rect', { x: -324, y: 26, width: 310, height: 164, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, genG);
  T(genG, -169, 64, 'LA IGUALDAD', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(genG, -169, 98, 'Treating everyone', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(genG, -169, 124, 'identically under the law', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(genG, -169, 162, 'Equal rights & baseline rules', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 14, y: 26, width: 310, height: 164, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, genG);
  T(genG, 169, 64, 'LA EQUIDAD (C1)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(genG, 169, 98, 'Adjusting support so marginalised', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(genG, 169, 124, 'groups reach fair outcomes', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(genG, 169, 162, 'High-scoring conceptual nuance!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Pillars 3 & 4: Press Freedom & Peace / Historical Memory ('prensa')
  const prG = ibspbCompare(d.fg,
    { title: 'PILLAR 3 · PRENSA LIBRE', col: '#38BDF8',
      body: '• **Libertad de expresión** & independent journalism\n• Resists threats, disinformation & **autocensura** (self-censorship)\n• Protects **transparencia** & **rendición de cuentas**' },
    { title: 'PILLAR 4 · MEMORIA Y PAZ', col: '#F5B731',
      body: '• **Colombia (2016):** Acuerdo de Paz & Comisión de la Verdad (**justicia restaurativa**, **reparación**)\n• **España:** Ley de Memoria Democrática (**convivencia**)\n• **Argentina:** Abuelas de Plaza de Mayo (**Memoria, Verdad y Justicia**)' },
    { w: 720 });

  // 5. Showpiece: 4-Frame Advocacy Subjunctive Shield ('advocacy')
  const advG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, advG);
  T(advG, 0, -186, 'ADVOCACY SUBJUNCTIVE SHIELD (4 HIGH-SCORING FRAMES)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const advRows = [
    ['DEMAND', '**exigir / reivindicar / instar a que** + subj. (proteja)', '#FB7185', -116],
    ['MORAL', '**resulta inadmisible / imprescindible que** + subj. (exista)', '#F5B731', -40],
    ['NEGATED', '**no existe ningún tratado comercial que pueda** vulnerar…', '#38BDF8', 36],
    ['PURPOSE', '**para que / con el fin de que** las víctimas **sean** escuchadas', '#22C55E', 112],
  ].map(([tag, desc, col, yy]) => {
    const rg = G(advG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -28, width: 122, height: 56, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -265, 7, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -194, y: -28, width: 520, height: 56, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, rg);
    T(rg, -178, 6, desc, { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return rg;
  });
  T(advG, 0, 192, 'Formal verb upgrade: **vulnerar / conculcar derechos** (NOT everyday violar!)', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 6. Orthographic Subjunctive Traps ('ortho')
  const orthG = ibspbSteps(d.fg, 'SPELLING-CHANGE SUBJUNCTIVES IN ADVOCACY CLAUSES', [
    ['g → j', 'proteger → **proteja** · exigir → **exija** (not -ga)'],
    ['z → c', 'garantizar → **garantice** (not garantize!)'],
    ['-cir→-zc-', 'reducir → **reduzca** (not reducea!)'],
    ['o → ue', 'No existe ningún tratado que **pueda** vulnerar…'],
  ], { w: 720, stroke: IBSPB.gold });

  // 7. Showpiece: Summit Discurso Blueprint & Paper 2 Tone ('discurso')
  const discG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, discG);
  T(discG, 0, -178, 'PAPER 1 DISCURSO BLUEPRINT & PAPER 2 READING TONE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -140, width: 648, height: 174, rx: 16, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, discG);
  T(discG, 0, -106, 'FORMAL YOUTH SUMMIT SPEECH (DISCURSO)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(discG, 0, -74, '«**Estimados delegados, autoridades y jóvenes comprometidos con la justicia social:**»', { size: 13.4, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(discG, 0, -38, '• Register: **ustedes** + inclusive **nosotros** (NEVER «¡Hola chicos!»)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(discG, 0, -6, '• Rhetoric: rhetorical questions + calls to action (**exigimos que se garantice…**)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -324, y: 54, width: 648, height: 138, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, discG);
  T(discG, 0, 88, 'PAPER 2 READING · TONE & TRUE/FALSE JUSTIFICATION', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(discG, 0, 124, 'Objective (**informa, señala**)  vs  Denunciation (**denuncia, condena, reivindica**)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(discG, 0, 158, '✓ Copy ONLY the **exact minimal phrase** — never a 35-word paragraph!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('indigenas') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('genero') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('prensa') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('advocacy') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('ortho') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('discurso') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } });

  d.pop(manClean, at('manifiesto') + 0.06, end('manifiesto') + 0.2, 780, 385);
  d.pop(indG, at('indigenas') + 0.06, end('indigenas') + 0.2, 780, 385);
  d.pop(genG, at('genero') + 0.06, end('genero') + 0.2, 780, 385);
  d.pop(prG, at('prensa') + 0.06, end('prensa') + 0.2, 780, 385);
  d.pop(advG, at('advocacy') + 0.06, end('advocacy') + 0.2, 780, 385);
  d.pop(orthG, at('ortho') + 0.06, end('ortho') + 0.2, 780, 385);
  d.pop(discG, at('discurso') + 0.06, end('discurso') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('indigenas') && t <= end('indigenas') + 0.3) {
      indCards.forEach((rg, i) => op(rg, P(t, at('indigenas') + 0.2 + i * 0.8, 0.4, pop)));
    }
    if (t >= at('advocacy') && t <= end('advocacy') + 0.3) {
      advRows.forEach((rg, i) => op(rg, P(t, at('advocacy') + 0.15 + i * 0.75, 0.4, pop)));
    }
    if (t >= at('ortho') && t <= end('ortho') + 0.3) {
      orthG.step(1 + (t - at('ortho')) / 1.3);
    }
  };
});
