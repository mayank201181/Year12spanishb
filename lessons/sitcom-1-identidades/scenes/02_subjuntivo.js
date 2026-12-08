/* Scene 2: Impersonal subjunctive vs indicative (SL).
   Showpiece 1: Animated Two-Gate Subjunctive Trigger Bridge (NO que -> Infinitivo | que + V-E-N ->
   Subjuntivo | que + C-O-V -> Indicativo) -> 5 B2-C1 triggers -> V-E-N vs C-O-V certainty flip ->
   Worked Example 2 (mejora vs baste) -> Showpiece 2: Live IGCSE-to-Band-11 makeover ->
   yo-stem + DISHES engine -> No que + infinitive trap card. */
scene('subjuntivo', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('modo'); d.who('profe_gil'); d.who('sofia'); d.who('registro');

  // 1. Showpiece: Two-Gate Subjunctive Trigger Bridge ('bridge')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, brG);
  T(brG, 0, -186, 'THE TWO-GATE SUBJUNCTIVE TRIGGER BRIDGE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top decision node
  E('rect', { x: -245, y: -156, width: 490, height: 64, rx: 14, fill: 'rgba(244,63,94,0.18)', stroke: IBSPB.rose, 'stroke-width': 3 }, brG);
  T(brG, 0, -126, 'Impersonal Expression (Es + adj / Conviene / Urge)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(brG, 0, -104, 'Gate 1: Does it name a specific subject with «que»?', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const arrNo = arrow(brG, -100, -92, -210, -34, { color: '#14B8A6', width: 4, head: 13 });
  const arrYes = arrow(brG, 100, -92, 130, -34, { color: '#F5B731', width: 4, head: 13 });
  T(brG, -196, -68, 'NO «que»', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(brG, 198, -68, 'YES + «que»', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: Infinitivo
  const infBox = G(brG); tr(infBox, -210, 68);
  E('rect', { x: -124, y: -96, width: 248, height: 192, rx: 16, fill: 'rgba(20,184,166,0.15)', stroke: '#14B8A6', 'stroke-width': 3 }, infBox);
  T(infBox, 0, -56, 'INFINITIVO', { size: 21, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(infBox, 0, -26, 'General universal advice', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(infBox, 0, 14, 'Es imprescindible', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(infBox, 0, 42, 'dormir bien.', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(infBox, 0, 74, '(Clean, lower range)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  // Right Gate 2 box + 2 leaves
  E('rect', { x: -58, y: -32, width: 392, height: 48, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, brG);
  T(brG, 138, -2, 'Gate 2: VALUE / DOUBT  vs  CERTAINTY?', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const subBox = G(brG); tr(subBox, 40, 108);
  E('rect', { x: -98, y: -64, width: 196, height: 144, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3.5 }, subBox);
  T(subBox, 0, -32, 'SUBJUNTIVO', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(subBox, 0, -6, 'Value / Necessity', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(subBox, 0, 22, 'Conviene que', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(subBox, 0, 46, 'cuidemos la salud.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const indBox = G(brG); tr(indBox, 240, 108);
  E('rect', { x: -94, y: -64, width: 188, height: 144, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3.5 }, indBox);
  T(indBox, 0, -32, 'INDICATIVO', { size: 18.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(indBox, 0, -6, 'Affirmative Certainty', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(indBox, 0, 22, 'Es evidente que', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(indBox, 0, 46, 'el estrés daña.', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // 2. B2-C1 Impersonal Triggers Ladder ('triggers')
  const trigG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -180, 'B2–C1 IMPERSONAL SUBJUNCTIVE TRIGGERS (+ que)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const trigRows = [
    ['Es imprescindible que', 'Es imprescindible que **reduzcamos** el azúcar.', -118],
    ['Conviene que', 'Conviene que los jóvenes **desconecten**.', -54],
    ['Urge que', 'Urge que el Gobierno **regule** la comida basura.', 10],
    ['Resulta fundamental', 'Resulta fundamental que **se normalice** la terapia.', 74],
    ['Es lamentable / Para', 'Es lamentable que **persista** · **con el fin de que** + subj.', 138],
  ].map(([tag, desc, yy]) => {
    const rg = G(trigG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -24, width: 214, height: 48, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBSPB.gold, 'stroke-width': 2 }, rg);
    T(rg, -221, 6, tag, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -98, 6, desc, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });
  trigG.step = n => trigRows.forEach((rg, i) => op(rg, clamp(n - i)));

  // 3. V-E-N vs C-O-V Memory Hook ('certainty')
  const venG = ibspbCompare(d.fg,
    { title: 'V-E-N  →  SUBJUNTIVO', col: '#56D69B',
      body: '• **V**alue: es bueno / lamentable que\n• **E**ssentiality: es imprescindible / conviene / urge que\n• **N**egated certainty: **no es cierto / no es evidente que**' },
    { title: 'C-O-V  →  INDICATIVO', col: '#38BDF8',
      body: '• **C**ertainty: es cierto que\n• **O**bviousness: es obvio / evidente que\n• **V**erifiable truth: es verdad / **es innegable que**\n(Negate C-O-V → flips to Subjunctive!)' },
    { w: 720 });

  // 4. Worked Example 2: Mejora vs Baste ('worked2')
  const w2G = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, w2G);
  T(w2G, 0, -168, 'WORKED CHECK: CERTAINTY vs NEGATED CERTAINTY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cl1 = G(w2G); tr(cl1, 0, -68);
  E('rect', { x: -322, y: -64, width: 644, height: 128, rx: 16, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, cl1);
  T(cl1, 0, -28, '1.  Es innegable que el ejercicio físico **mejora** el estado de ánimo.', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(cl1, 0, 8, 'innegable = "undeniable" = 100% AFFIRMATIVE FACT (despite in- prefix!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(cl1, 0, 38, '→  INDICATIVO: mejora', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  const cl2 = G(w2G); tr(cl2, 0, 96);
  E('rect', { x: -322, y: -64, width: 644, height: 128, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, cl2);
  T(cl2, 0, -28, '2.  No es cierto que el deporte por sí solo **baste** para curar la depresión.', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(cl2, 0, 8, 'No es cierto que = NEGATED CERTAINTY (doubt / denial)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
  T(cl2, 0, 38, '→  SUBJUNTIVO: baste', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Showpiece: Worked Example 1 Makeover ('worked1')
  const w1G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, w1G);
  T(w1G, 0, -174, 'BAND 11 MAKEOVER: UPGRADING IGCSE HEALTH ADVICE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Before box
  E('rect', { x: -324, y: -140, width: 648, height: 100, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, w1G);
  T(w1G, -300, -110, '✗  IGCSE DRAFT (mood errors + flat lexis):', { size: 16, weight: 800, fill: '#FCA5A5' });
  T(w1G, -300, -76, '«Es bueno que los colegios **tienen** comida sana y no **comen** comida basura.»', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });
  const strk = strike(w1G, -300, -82, 300, '#EF4444');

  const arrUp = arrow(w1G, 0, -34, 0, 12, { color: '#56D69B', width: 5, head: 14 });

  // After box
  const upBox = G(w1G); tr(upBox, 0, 102);
  E('rect', { x: -324, y: -82, width: 648, height: 174, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3.5 }, upBox);
  T(upBox, -300, -48, '✓  IB BAND 11 ARTÍCULO:', { size: 17, weight: 800, fill: '#56D69B' });
  T(upBox, -300, -14, '«**Resulta imprescindible que** los centros educativos **ofrezcan**', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(upBox, -300, 16, 'menús equilibrados basados en la dieta **mediterránea** y que', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(upBox, -300, 46, 'los estudiantes **eviten** los alimentos **ultraprocesados**.»', { size: 17.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(upBox, -300, 76, 'Guard accents: mediterránea (á) · centros → ofrezcan · estudiantes → eviten', { size: 14, weight: 700, fill: '#CBD5E1', font: FB });

  // 6. yo-stem + DISHES Engine ('stems')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, stG);
  T(stG, 0, -174, 'IRREGULAR PRESENT SUBJUNCTIVES: YO-STEM + DISHES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stems = [
    ['tengo', 'tenga', -222],
    ['conozco', 'conozca', 0],
    ['reduzco', 'reduzcamos', 222],
  ];
  stems.forEach(([yo, sub, cx]) => {
    E('rect', { x: cx - 102, y: -136, width: 204, height: 108, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, stG);
    T(stG, cx, -96, 'yo ' + yo, { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(stG, cx, -66, '↓  drop -o + flip', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    T(stG, cx, -40, sub, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });

  // Highlighted Your-Turn sentence
  E('rect', { x: -324, y: -8, width: 648, height: 70, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 2.5 }, stG);
  T(stG, 0, 22, '«Es urgente que **reduzcamos** el consumo de bebidas azucaradas.»', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(stG, 0, 48, '(-cer/-cir takes -zc- in yo → reduzc- + -amos = reduzcamos!)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // DISHES 6 pills
  T(stG, 0, 102, 'THE DISHES SIX (truly irregular present subjunctives):', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  const dishes = [['D', 'dé'], ['I', 'vaya'], ['S', 'sea'], ['H', 'haya'], ['E', 'esté'], ['S', 'sepa']];
  dishes.forEach(([lt, fm], i) => {
    const cx = -275 + i * 110;
    E('rect', { x: cx - 48, y: 120, width: 96, height: 68, rx: 12, fill: 'rgba(244,63,94,0.18)', stroke: IBSPB.rose, 'stroke-width': 2.5 }, stG);
    T(stG, cx, 148, lt, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(stG, cx, 174, fm, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  });

  // 7. No que + infinitive trap card ('trap')
  const trapG = ibspbCard(d.fg,
    '✗  **«Es imprescindible que reducir el estrés.»**  (BROKEN!)\n\n✓  No **que** (general): **Es imprescindible reducir el estrés.**\n✓  With **que** + subject: **Es imprescindible que reduzcamos el estrés.**',
    { w: 710, size: 23, tab: 'EXAMINER TRAP · NO QUE + INFINITIVE', tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('triggers') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('certainty') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('worked2') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('worked1') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('stems') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 240, y: 455, s: 0.98, mood: 'deadpan' } } });

  d.pop(brG, at('bridge') + 0.06, end('bridge') + 0.2, 780, 385);
  d.pop(trigG, at('triggers') + 0.06, end('triggers') + 0.2, 780, 385);
  d.pop(venG, at('certainty') + 0.06, end('certainty') + 0.2, 780, 385);
  d.pop(w2G, at('worked2') + 0.06, end('worked2') + 0.2, 780, 385);
  d.pop(w1G, at('worked1') + 0.06, end('worked1') + 0.2, 780, 385);
  d.pop(stG, at('stems') + 0.06, end('stems') + 0.2, 780, 385);
  d.pop(trapG, at('trap') + 0.06, end('trap') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('bridge') && t <= end('bridge') + 0.3) {
      arrNo.set(P(t, at('bridge') + 0.4, 0.7, easeOut));
      op(infBox, P(t, at('bridge') + 0.7, 0.4, pop));
      arrYes.set(P(t, mid('bridge', 0.36), 0.55, easeOut));
      op(subBox, P(t, mid('bridge', 0.44), 0.38, pop));
      op(indBox, P(t, mid('bridge', 0.56), 0.38, pop));
    }
    if (t >= at('triggers') && t <= end('triggers') + 0.3) {
      trigG.step(1 + (t - at('triggers')) / 1.4);
    }
    if (t >= at('worked2') && t <= end('worked2') + 0.3) {
      op(cl1, P(t, at('worked2') + 0.15, 0.4, pop));
      op(cl2, P(t, mid('worked2', 0.52), 0.4, pop));
    }
    if (t >= at('worked1') && t <= end('worked1') + 0.3) {
      strk.set(P(t, at('worked1') + 0.5, 0.7, ease));
      arrUp.set(P(t, mid('worked1', 0.28), 0.5, easeOut));
      op(upBox, P(t, mid('worked1', 0.35), 0.45, pop));
    }
  };
});
