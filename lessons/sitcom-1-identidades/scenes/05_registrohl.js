/* Scene 5: [HL] Critical perspectives on cultural identity & register precision.
   Showpiece 1: Animated Band-Upgrade Expression Ladder (Band 5-6 -> Band 8-9 -> Band 10-12 HL C1,
   450-600 words, Criterion A 12 marks) -> RAE (1713) & ASALE 23 academies -> Anglicisms & FundéuRAE ->
   Lenguaje inclusivo & epicene nouns -> Diaspora & identidad híbrida -> Showpiece 2: S · N · D C1
   Paragraph Engine (de ahí que + subjunctive) -> 4-Word IGCSE Ban & natural idioms. */
scene('registrohl', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('registro'); d.who('cultura'); d.who('profe_gil'); d.who('modo'); d.who('sofia');

  // 1. Showpiece: Animated Band-Upgrade Expression Ladder ('ladder')
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -188, '[HL] ESCALERA DE REGISTRO: IGCSE (B1) → BAND 10–12 (C1)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ladG, 0, -160, 'HL Paper 1 (450–600 words) · Criterion A (12 marks)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const r1 = G(ladG); tr(r1, 0, -94);
  E('rect', { x: -326, y: -44, width: 652, height: 88, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, r1);
  T(r1, -306, -14, 'BAND 5–6  (IGCSE B1 — Generic & Repetitive)', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  T(r1, -306, 16, '«Creo que hablar dos lenguas es muy bueno porque ayuda a la gente…»', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });

  const r2 = G(ladG); tr(r2, 0, 14);
  E('rect', { x: -326, y: -44, width: 652, height: 88, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2.5 }, r2);
  T(r2, -306, -14, 'BAND 8–9  (Solid IB SL B2 — Accurate & Clear)', { size: 15.5, weight: 800, fill: '#FFE45C' });
  T(r2, -306, 16, '«Considero que el bilingüismo aporta grandes ventajas, ya que fomenta empatía.»', { size: 15, weight: 700, fill: '#FFFFFF', font: FB });

  const r3 = G(ladG); tr(r3, 0, 134);
  E('rect', { x: -326, y: -56, width: 652, height: 118, rx: 16, fill: 'rgba(34,197,94,0.20)', stroke: '#22C55E', 'stroke-width': 3.5 }, r3);
  T(r3, -306, -24, 'BAND 10–12  (HL C1 — Nominalisation, Idiom & Subjunctive Connector)', { size: 15.5, weight: 800, fill: '#56D69B' });
  T(r3, -306, 8, '«**Lejos de** diluir las raíces, el bilingüismo ensancha el horizonte cultural;', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(r3, -306, 36, '**de ahí que resulte imprescindible** que el sistema respalde las lenguas minoritarias.»', { size: 14.2, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 2. RAE (1713) & ASALE Pan-Hispanic Policy ('rae')
  const raeG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, raeG);
  T(raeG, 0, -168, '[HL] PRESCRIPTIVISM vs POLÍTICA PANHISPÁNICA', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -130, width: 300, height: 224, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: IBSPB.gold, 'stroke-width': 3 }, raeG);
  T(raeG, -174, -92, 'RAE (1713)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(raeG, -174, -56, 'Real Academia Española', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(raeG, -174, -18, '«Limpia, fija y da esplendor»', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(raeG, -174, 24, 'Historical Madrid purism →', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(raeG, -174, 54, 'now co-equal partner!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const arrR = arrow(raeG, -14, -18, 18, -18, { color: '#56D69B', width: 5, head: 13 });

  E('rect', { x: 24, y: -130, width: 300, height: 224, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, raeG);
  T(raeG, 174, -92, 'ASALE (23 ACADEMIES)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(raeG, 174, -56, 'RAE + 22 sister academies', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(raeG, 174, -22, 'Latin America · US · Philippines', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(raeG, 174, 6, '& Equatorial Guinea', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(raeG, 174, 52, 'Política panhispánica', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(raeG, 0, 152, 'Key HL Verdict: **No single country owns Spanish!**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  // 3. Anglicisms & FundéuRAE Swaps ('anglicisms')
  const angG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, angG);
  T(angG, 0, -174, '[HL] ANGLICISMOS: ADAPTED LOANS vs FUNDÉURAE SWAPS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const angRows = [
    ['Historic', 'Arabic (**almohada, ojalá**) · Náhuatl · Adapted (**fútbol, estrés**)', -98],
    ['el bullying', 'FundéuRAE crisp Spanish swap → **el acoso escolar**', -24],
    ['el feedback', 'FundéuRAE crisp Spanish swap → **la retroalimentación**', 50],
    ['el spoiler', 'FundéuRAE crisp Spanish swap → **el destripe**', 124],
  ].map(([tag, desc, yy]) => {
    const rg = G(angG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -26, width: 142, height: 52, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: IBSPB.sky, 'stroke-width': 2 }, rg);
    T(rg, -255, 7, tag, { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(rg, -166, 6, desc, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });
  angG.step = n => angRows.forEach((rg, i) => op(rg, clamp(n - i)));

  // 4. Lenguaje Inclusivo & Epicene Nouns ('inclusive')
  const incG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, incG);
  T(incG, 0, -174, '[HL] EL LENGUAJE INCLUSIVO & EPICENE NOUNS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -138, width: 306, height: 148, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, incG);
  T(incG, -171, -106, 'THE DEBATE (EVALUATE BOTH)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(incG, -171, -72, '• Generic masculine: todos', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(incG, -171, -44, '• Doublets: todos y todas', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(incG, -171, -16, '• Non-binary -e: todes / elle', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: 18, y: -138, width: 306, height: 148, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2.5 }, incG);
  T(incG, 171, -106, 'HL ANALYTICAL LENS', { size: 16, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(incG, 171, -68, 'Grammatical economy (RAE)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(incG, 171, -40, 'vs', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(incG, 171, -14, 'Social visibility (sociolinguists)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Epicene collective nouns bar
  E('rect', { x: -324, y: 34, width: 648, height: 146, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3.5 }, incG);
  T(incG, 0, 70, '✓ SLEEK HL SOLUTION: SUSTANTIVOS EPICENOS / COLECTIVOS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(incG, 0, 108, '**el alumnado**  ·  **la ciudadanía**  ·  **el profesorado**', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(incG, 0, 144, '**la juventud**  ·  **quienes participan**   (Zero clunky los/as slashes!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 5. Diaspora & Hybrid Identity ('hybrid')
  const hybG = ibspbCard(d.fg,
    '**DIASPORA & LA IDENTIDAD HÍBRIDA**\n«Ni de aquí ni de allá» (neither fully from here nor there)\n\n• ✗ Old deficit lens: **una carencia** (loss or lack of roots)\n• ✓ Contemporary HL lens: **una identidad híbrida / transcultural** that enriches creative perspective!',
    { w: 716, size: 22, tab: '[HL] DIASPORA PERSPECTIVE', tabCol: '#B45309', stroke: IBSPB.gold, boldFill: '#56D69B' });

  // 6. Showpiece: The HL S · N · D C1 Paragraph Engine ('snd')
  const sndG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, sndG);
  T(sndG, 0, -180, '[HL] THE S · N · D PARAGRAPH ENGINE (C1 ARCHITECTURE)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sndSteps = [
    ['S', 'Si bien + INDICATIVO', 'Fair concession acknowledging the counter-view', '#38BDF8', -106],
    ['N', 'No obstante, conviene matizar que…', 'Balanced HL pivot to your sharper argument', '#F5B731', -18],
    ['D', 'De ahí que + SUBJUNTIVO', 'C1 consequence: «de ahí que **sea / resulte** necesario»!', '#22C55E', 70],
  ].map(([lt, form, note, col, yy]) => {
    const sg = G(sndG); tr(sg, 0, yy);
    E('rect', { x: -326, y: -34, width: 652, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, sg);
    E('rect', { x: -314, y: -24, width: 52, height: 52, rx: 12, fill: col }, sg);
    T(sg, -288, 12, lt, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(sg, -244, -4, form, { size: 19, weight: 800, fill: col });
    T(sg, -244, 22, note, { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return sg;
  });

  E('rect', { x: -326, y: 132, width: 652, height: 64, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2.5 }, sndG);
  T(sndG, 0, 170, 'TRAP: NEVER write «de ahí que **es**» (indicative) — ALWAYS **sea / resulte**!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#56D69B', font: FB });

  // 7. 4-Word IGCSE Ban & Natural Idioms ('ban')
  const banG = ibspbCompare(d.fg,
    { title: '✗ 4-WORD IGCSE BAN', col: '#FF6B6B',
      body: '• muy bueno → **beneficioso / enriquecedor**\n• muy malo → **perjudicial / nocivo**\n• hay muchos problemas → **surgen múltiples desafíos**\n• cosas → **factores / aspectos**' },
    { title: '✓ NOMINALISATION & IDIOMS', col: '#56D69B',
      body: '• **La proliferación** de anglicismos **incide en** la identidad\n• Verbs: **menoscabar, salvaguardar, matizar**\n• 2–3 natural idioms: **poner de relieve, hacer hincapié en, arma de doble filo**' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('rae') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('anglicisms') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('inclusive') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('hybrid') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('snd') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('ban') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(ladG, at('ladder') + 0.06, end('ladder') + 0.2, 780, 385);
  d.pop(raeG, at('rae') + 0.06, end('rae') + 0.2, 780, 385);
  d.pop(angG, at('anglicisms') + 0.06, end('anglicisms') + 0.2, 780, 385);
  d.pop(incG, at('inclusive') + 0.06, end('inclusive') + 0.2, 780, 385);
  d.pop(hybG, at('hybrid') + 0.06, end('hybrid') + 0.2, 780, 385);
  d.pop(sndG, at('snd') + 0.06, end('snd') + 0.2, 780, 385);
  d.pop(banG, at('ban') + 0.06, end('ban') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ladder') && t <= end('ladder') + 0.3) {
      op(r1, P(t, at('ladder') + 0.2, 0.4, pop));
      op(r2, P(t, mid('ladder', 0.38), 0.4, pop));
      op(r3, P(t, mid('ladder', 0.62), 0.45, pop));
    }
    if (t >= at('rae') && t <= end('rae') + 0.3) {
      arrR.set(P(t, mid('rae', 0.3), 0.6, easeOut));
    }
    if (t >= at('anglicisms') && t <= end('anglicisms') + 0.3) {
      angG.step(1 + (t - at('anglicisms')) / 1.5);
    }
    if (t >= at('snd') && t <= end('snd') + 0.3) {
      sndSteps.forEach((sg, i) => op(sg, P(t, at('snd') + 0.2 + i * 0.85, 0.4, pop)));
    }
  };
});
