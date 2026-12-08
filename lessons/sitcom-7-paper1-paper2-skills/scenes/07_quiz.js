/* Scene 7: Quick-fire quiz + callback stinger (outro card automatically hidden by ibspbQuizScene
   before sting1; Registro certifies Sofía 75% External Exam Ready as she trims one last
   "Querido diario" / 4-line quote slip and teases Episode 8: [HL] Literature!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'IB SPANISH SEMINAR S1 · EXTERNAL EXAM DIAGNOSTIC', { size: 21, weight: 800, anchor: 'middle', fill: IBSPB.gold, ls: 1 });
  const pass = T(panel, 0, -24, '75% EXAM CRAFT READY', { size: 44, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  T-A-P-R · M-I-N-I · T-C-S-P-V', { size: 21, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 126, '«Deleting "Querido diario" — see you in Ep 8: [HL] Literature!»', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ibspbQuizScene(S, {
    accent: IBSPB.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ibspbPop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
