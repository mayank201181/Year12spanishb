/* Scene 2: 5.1 Aunque, a pesar de y pese a (Concessive mastery).
   Discovery Andalusia pair -> Showpiece 1: Animated F-I / I-S Concessive Decision Flowchart ->
   Worked Example 1 (aumente / sea) -> Showpiece 2: Sin QUE vs Con QUE Gate Switcher ->
   Worked Example 2 (Pese a la grave sequía en Murcia) -> Por mucho que + subj. ->
   C1 Rhetorical Dismissal (Aunque cueste más ahora). */
scene('concesivas', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('modo'); d.who('sofia'); d.who('registro');

  // 1. Andalusia Drought Editorial Discovery Pair ('andalucia')
  const andG = ibspbCompare(d.fg,
    { title: '1. INDICATIVO (Known Fact)', col: '#56D69B',
      body: '«Aunque **llueve** menos cada año en el sur de España, todavía se despilfarra agua en cultivos intensivos.»\n\n• Real, verified trend\n• Means **although / even though**' },
    { title: '2. SUBJUNTIVO (Hypothetical)', col: '#38BDF8',
      body: '«Aunque **llueva** este invierno, los acuíferos de Doñana tardarán años en recuperarse.»\n\n• Uncertain future event\n• Means **even if**' },
    { w: 720 });

  // 2. Showpiece: Animated F-I / I-S Concessive Decision Tree ('tree')
  const treeG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, treeG);
  T(treeG, 0, -188, 'ÁRBOL DE DECISIÓN: «AUNQUE» (HOOK: F-I / I-S)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top decision gate
  E('rect', { x: -215, y: -156, width: 430, height: 52, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: IBSPB.gold, 'stroke-width': 3 }, treeG);
  T(treeG, 0, -123, 'Does the speaker present the event as REAL?', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const arrL = arrow(treeG, -70, -102, -168, -42, { color: '#56D69B', width: 4.5, head: 12 });
  const arrR = arrow(treeG, 70, -102, 168, -42, { color: '#38BDF8', width: 4.5, head: 12 });
  T(treeG, -172, -80, 'SÍ · FACT', { size: 14.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(treeG, 172, -80, 'NO · IF / FUTURE', { size: 14.5, weight: 800, anchor: 'start', fill: '#38BDF8' });

  // Left card: FACT = INDICATIVE
  const indBox = G(treeG); tr(indBox, -168, 72);
  E('rect', { x: -158, y: -108, width: 316, height: 224, rx: 16, fill: 'rgba(34,197,94,0.15)', stroke: '#22C55E', 'stroke-width': 3.5 }, indBox);
  T(indBox, 0, -72, 'FACT = INDICATIVE (F-I)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(indBox, 0, -44, '«even though» (verified reality)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(indBox, 0, -8, '«Aunque **existe** una ley forestal,', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(indBox, 0, 14, 'la tala ilegal continúa.»', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(indBox, 0, 50, '«Aunque la Amazonia **absorbe** CO₂…»', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(indBox, 0, 88, 'llueve · existe · absorbe · sube', { size: 14.5, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // Right card: IF = SUBJUNCTIVE
  const subBox = G(treeG); tr(subBox, 168, 72);
  E('rect', { x: -158, y: -108, width: 316, height: 224, rx: 16, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 3.5 }, subBox);
  T(subBox, 0, -72, 'IF = SUBJUNCTIVE (I-S)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(subBox, 0, -44, '«even if» (hypothetical / future)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(subBox, 0, -8, '«Aunque **aprobemos** nuevas leyes,', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(subBox, 0, 14, 'sin vigilancia no bastará.»', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(subBox, 0, 50, '«Aunque **reduzcamos** el plástico hoy…»', { size: 13.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#7DD3FC', font: FB });
  T(subBox, 0, 88, 'llueva · aprobemos · reduzcamos', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // 3. Worked Example 1 ('worked1')
  const wk1Clean = ibspbSteps(d.fg, 'WORKED EXAMPLE 1: AUNQUE + FUTURE MARKERS', [
    ['CLUES', '**el próximo año** + **seguirá siendo** rentable'],
    ['MOOD', 'Future («even if») → **Present Subjunctive**!'],
    ['ANSWER', 'aumentar (yo aument- + -e) → **aumente**'],
    ['YOUR TURN', 'Aunque la transición **sea** costosa en el futuro…'],
  ], { w: 720, stroke: IBSPB.sky });

  // 4. Showpiece: Sin QUE vs Con QUE Gate Switcher ('pesea')
  const gateG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, gateG);
  T(gateG, 0, -178, 'PESE A / A PESAR DE: SIN «QUE» vs CON «QUE»', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const gLeft = G(gateG); tr(gLeft, -168, -28);
  E('rect', { x: -158, y: -102, width: 316, height: 208, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, gLeft);
  T(gLeft, 0, -68, 'SIN «QUE»', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gLeft, 0, -38, 'pese a  /  a pesar de', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gLeft, 0, -4, '→ **SUSTANTIVO** o **INFINITIVO**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(gLeft, 0, 32, '• Pese a **la escasez** de agua…', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(gLeft, 0, 62, '• A pesar de **reciclar**…', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(gLeft, 0, 90, '(Sleek C1 nominalisation!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });

  const gRight = G(gateG); tr(gRight, 168, -28);
  E('rect', { x: -158, y: -102, width: 316, height: 208, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, gRight);
  T(gRight, 0, -68, 'CON «QUE»', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gRight, 0, -38, 'pese a que  /  a pesar de que', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gRight, 0, -4, '→ **VERBO CONJUGADO**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(gRight, 0, 32, '• A pesar de que **aumenta** la solar…', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(gRight, 0, 62, '• Pese a que **llueva** mañana…', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(gRight, 0, 90, '(Same F-I / I-S reality rule!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  E('rect', { x: -324, y: 106, width: 648, height: 82, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, gateG);
  T(gateG, 0, 138, '✗ TRAP: «Pese a tenemos leyes» / «A pesar de llueve mucho»', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(gateG, 0, 168, '✓ FIX: «Pese a **tener** leyes» OR «Pese a **que tenemos** leyes»!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 5. Worked Example 2: Nominalisation Upgrade ('worked2')
  const wk2 = ibspbCompare(d.fg,
    { title: '✗ B1 CLAUSE-HEAVY', col: '#FF6B6B',
      body: '«Hay mucha sequía en Murcia, pero la agricultura sigue exportando fruta.»\n\n• Repetitive **hay + pero**\n• Misses C1 concision' },
    { title: '✓ B2–C1 PESE A + NOUN', col: '#56D69B',
      body: '«**Pese a la grave sequía** en Murcia, el sector agrícola mantiene sus exportaciones.»\n\n• Your turn: «**Pese a** las advertencias científicas, la deforestación prosigue.»' },
    { w: 720 });

  // 6. Por mucho que / Por más que + Subjunctive ('pormucho')
  const pmG = ibspbCard(d.fg,
    '**EMPHATIC CONCESSION («NO MATTER HOW MUCH»):**\n**Por mucho que** / **Por más que** + **SUBJUNTIVO**\n\n«**Por mucho que reciclemos**, las multinacionales deben reducir emisiones.»\n\n• Connects individual effort with corporate accountability!',
    { w: 714, size: 21.5, tab: 'STRONG CONCESSION', tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  // 7. C1 Rhetorical Dismissal ('dismissal')
  const disG = ibspbCard(d.fg,
    '**C1 THINK DEEPER · RHETORICAL DISMISSAL:**\nCan **aunque + subjuntivo** refer to a fact BOTH speakers already know?\n\n✓ YES! «**Aunque cueste más ahora** (and I know it does!), debemos invertir en renovables.»\n\n• Subjunctive **downplays** a known objection as irrelevant — Band 12 HL nuance!',
    { w: 714, size: 21, tab: 'C1 MASTERSTROKE', tabCol: '#0F766E', stroke: IBSPB.emerald, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tree') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pesea') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('worked2') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('pormucho') - 0.05, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('dismissal') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 240, y: 455, s: 0.98, mood: 'smug' } } });

  d.pop(andG, at('andalucia') + 0.06, end('andalucia') + 0.2, 780, 385);
  d.pop(treeG, at('tree') + 0.06, end('tree') + 0.2, 780, 385);
  d.pop(wk1Clean, at('worked1') + 0.06, end('worked1') + 0.2, 780, 385);
  d.pop(gateG, at('pesea') + 0.06, end('pesea') + 0.2, 780, 385);
  d.pop(wk2, at('worked2') + 0.06, end('worked2') + 0.2, 780, 385);
  d.pop(pmG, at('pormucho') + 0.06, end('pormucho') + 0.2, 780, 385);
  d.pop(disG, at('dismissal') + 0.06, end('dismissal') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('tree') && t <= end('tree') + 0.3) {
      arrL.set(P(t, at('tree') + 0.2, 0.5, easeOut));
      arrR.set(P(t, mid('tree', 0.42), 0.5, easeOut));
      op(indBox, P(t, at('tree') + 0.35, 0.4, pop));
      op(subBox, P(t, mid('tree', 0.48), 0.4, pop));
    }
    if (t >= at('worked1') && t <= end('worked1') + 0.3) {
      wk1Clean.step(1 + (t - at('worked1')) / 1.4);
    }
    if (t >= at('pesea') && t <= end('pesea') + 0.3) {
      op(gLeft, P(t, at('pesea') + 0.15, 0.4, pop));
      op(gRight, P(t, mid('pesea', 0.38), 0.4, pop));
    }
  };
});
