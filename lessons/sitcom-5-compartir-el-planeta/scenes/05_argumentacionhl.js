/* Scene 5: [HL] Contraargumentación C1 (Nuanced Global Argumentation & Counter-Argument Mastery).
   Draft A vs Draft B carbon-tax comparison (SL 250-400w vs HL 450-600w) ->
   Showpiece 1: Animated C-R-E-S 4-Stage HL Counter-Argument Engine ->
   Inviolable Rule: De ahí que ALWAYS + Subjunctive ->
   Showpiece 2: Dual-Mood Flip Switch (No es que + SUBJ., sino que + IND.) ->
   Showpiece 3: Band 7-8 -> Band 10-12 Nominalisation & Hedging Ladder ->
   HL IO Part 3 3-second thinking-time opener -> Theme 5 Tildes Guard. */
scene('argumentacionhl', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('registro'); d.who('profe_gil'); d.who('modo'); d.who('sofia');

  // 1. Carbon-Tax Draft A vs Draft B ('drafts')
  const drG = ibspbCompare(d.fg,
    { title: '✗ DRAFT A · BAND 6–7', col: '#FF6B6B',
      body: '«Los impuestos al carbono son muy importantes. Algunas personas dicen que son caros. Pero yo pienso que el planeta es más importante.»\n\n• One-sided list\n• **SL: 250–400w** · **HL: 450–600w**' },
    { title: '✓ DRAFT B · HL BAND 10–12', col: '#56D69B',
      body: '«**Si bien es cierto que** las tasas al carbono pueden encarecer el transporte, **no obstante** el coste de la inacción resultaría superior; **de ahí que sea imprescindible** diseñar ayudas…»' },
    { w: 720 });

  // 2. Showpiece: Animated 4-Stage C-R-E-S HL Engine ('cres')
  const cresG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, cresG);
  T(cresG, 0, -188, '[HL] ARQUITECTURA C1: THE C · R · E · S ENGINE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cresRows = [
    ['C', 'CONCEDO', '**Si bien es cierto que + IND.** · Aun reconociendo que · No cabe duda de que', '#38BDF8', -120],
    ['R', 'REFUTO', '**No obstante, conviene matizar que…** · Ahora bien… · Lejos de + inf.', '#F5B731', -44],
    ['E', 'EVIDENCIO', 'Anchor in real Hispanophone facts: **Doñana · Atacama · Medellín · Costa Rica**', '#14B8A6', 32],
    ['S', 'SINTETIZO', '**De ahí que + SUBJUNTIVO** (sea · resulte · deban) — balanced policy close!', '#22C55E', 108],
  ].map(([lt, name, desc, col, yy]) => {
    const sg = G(cresG); tr(sg, 0, yy);
    E('rect', { x: -326, y: -30, width: 652, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.8 }, sg);
    E('rect', { x: -316, y: -22, width: 46, height: 46, rx: 10, fill: col }, sg);
    T(sg, -293, 10, lt, { size: 25, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(sg, -256, -4, name, { size: 16.5, weight: 800, fill: col });
    T(sg, -256, 18, desc, { size: 13.8, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return sg;
  });
  T(cresG, 0, 192, 'Never double **pero** · commas around **, no obstante,** · **sin embargo** & **por consiguiente** = 2 words!', { size: 12.6, weight: 800, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 3. Inviolable HL Rule: De ahí que ALWAYS + Subjunctive ('deahique')
  const dahG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, dahG);
  T(dahG, 0, -178, '[HL] INVIOLABLE RULE: «DE AHÍ QUE» + SUBJUNTIVO', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dahG, 0, -148, 'ALWAYS takes the subjunctive — even when stating a verified fact!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  const dahRows = [
    ['WORKED EX. 1', '«…de ahí que **resulte** imperativo legislar sobre la trazabilidad.»', '#22C55E', -86],
    ['YOUR TURN', '«…de ahí que las administraciones **deban** priorizar el riego eficiente.»', '#38BDF8', -14],
    ['PAST SUBJ.', '«…de ahí que tantas ONG **hayan denunciado** / se **aprobara** la ley.»', '#A78BFA', 58],
  ].map(([tag, desc, col, yy]) => {
    const rg = G(dahG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -28, width: 138, height: 56, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -257, 6, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -178, y: -28, width: 504, height: 56, rx: 10, fill: 'rgba(15,23,42,0.86)', stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 2 }, rg);
    T(rg, -162, 5, desc, { size: 13.4, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return rg;
  });

  E('rect', { x: -326, y: 118, width: 652, height: 70, rx: 14, fill: 'rgba(239,68,68,0.20)', stroke: '#EF4444', 'stroke-width': 3 }, dahG);
  T(dahG, 0, 148, '✗ HL EXAM TRAP: «de ahí que **es** necesario / urgente» (Indicative!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });
  T(dahG, 0, 174, '✓ ALWAYS: «de ahí que **sea** necesario» · «de ahí que **resulte** urgente»!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 4. Showpiece: Dual-Mood Flip Switch: No es que + SUBJ., sino que + IND. ('noesque')
  const neqG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, neqG);
  T(neqG, 0, -186, '[HL] REFUTING FALSE CAUSES: DUAL-MOOD FLIP', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Two interlocking mood blocks
  const leftFlip = G(neqG); tr(leftFlip, -168, -76);
  E('rect', { x: -158, y: -68, width: 316, height: 138, rx: 16, fill: 'rgba(244,63,94,0.16)', stroke: '#FB7185', 'stroke-width': 3.5 }, leftFlip);
  T(leftFlip, 0, -34, 'NO ES QUE + SUBJUNTIVO', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(leftFlip, 0, -6, '(Rejects oversimplified cause)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(leftFlip, 0, 28, 'No es que los jóvenes **odien**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(leftFlip, 0, 52, 'la vida rural…  (carecer → **carezcan**)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  const rightFlip = G(neqG); tr(rightFlip, 168, -76);
  E('rect', { x: -158, y: -68, width: 316, height: 138, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3.5 }, rightFlip);
  T(rightFlip, 0, -34, 'SINO QUE + INDICATIVO', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rightFlip, 0, -6, '(Affirms the real cause!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(rightFlip, 0, 28, '…sino que **faltan** empleos', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(rightFlip, 0, 52, 'cualificados y transporte público.', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom traps & Think Deeper parallel
  E('rect', { x: -326, y: 18, width: 652, height: 76, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, neqG);
  T(neqG, 0, 48, '✗ TRAP: «No es que falten leyes, **pero** no se cumplen» (NEVER pero!)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });
  T(neqG, 0, 76, '✓ FIX: «No es que falten leyes, **sino que** no se cumplen.»', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -326, y: 112, width: 652, height: 76, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, neqG);
  T(neqG, 0, 142, 'C1 PARALLEL: **no porque + SUBJUNTIVO, sino porque + INDICATIVO**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#FFE45C', font: FB });
  T(neqG, 0, 170, 'Core Spanish mood rule: rejected cause = subjunctive · affirmed cause = indicative!', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Showpiece: Band 7-8 -> Band 10-12 Nominalisation & Hedging Ladder ('nominal')
  const nomG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, nomG);
  T(nomG, 0, -186, '[HL] NOMINALISATION & HEDGING (BAND 7–8 → BAND 10–12)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const nomRows = [
    ['✗ Porque muchas personas se van de los pueblos, las tiendas cierran.',
     '✓ **El éxodo juvenil** conlleva **el cierre progresivo** del comercio local.', -104],
    ['✗ Es obvio que toda la globalización es mala.',
     '✓ **Cabe matizar** que, si bien fomenta el intercambio, **acentúa las asimetrías**.', 10],
    ['✗ Los políticos no hacen nada.',
     '✓ **La falta de voluntad política** perpetúa la inacción institucional.', 124],
  ].map(([bad, good, yy]) => {
    const rg = G(nomG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -44, width: 652, height: 94, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#22C55E', 'stroke-width': 2.5 }, rg);
    T(rg, -308, -14, bad, { size: 14.5, weight: 700, fill: '#FCA5A5', font: FB });
    T(rg, -308, 22, good, { size: 15, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });

  // 6. HL IO Part 3 & Paper 1 Counter-Argument Paragraph ('iopart3')
  const ioG = ibspbCard(d.fg,
    '**HL PAPER 1 & INDIVIDUAL ORAL PART 3 PLAYBOOK:**\n• In **HL Paper 1 (450–600w)**, dedicate ONE full body paragraph to a **counter-argument + rebuttal** to unlock Band 10–12.\n• In **HL IO Part 3**, buy 3 natural seconds of thinking time:\n  «**Es una cuestión compleja; si bien es cierto que…, conviene no olvidar que…**»',
    { w: 716, size: 20.5, tab: '[HL] EXAM STRATEGY', tabCol: '#0F766E', stroke: IBSPB.gold, boldFill: '#56D69B' });

  // 7. Theme 5 High-Frequency Tildes Guard ('tildes')
  const tilG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, tilG);
  T(tilG, 0, -174, 'SL & HL POLISH: GUARD THESE 8 THEME 5 TILDES!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tilWords = [
    ['ecológico', -235, -80], ['hídrico', -78, -80], ['energía', 78, -80], ['deforestación', 235, -80],
    ['indígena', -235, 32], ['transición', -78, 32], ['mayoría', 78, 32], ['actuaría', 235, 32],
  ].map(([w, cx, cy]) => {
    const wg = G(tilG); tr(wg, cx, cy);
    E('rect', { x: -72, y: -38, width: 144, height: 76, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, wg);
    T(wg, 0, 8, w, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return wg;
  });
  T(tilG, 0, 146, 'Dropping orthographic accents (**tildes**) chips away at Criterion A!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('cres') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('deahique') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'annoyed' } } })
    .shot(at('noesque') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('nominal') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('iopart3') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tildes') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(drG, at('drafts') + 0.06, end('drafts') + 0.2, 780, 385);
  d.pop(cresG, at('cres') + 0.06, end('cres') + 0.2, 780, 385);
  d.pop(dahG, at('deahique') + 0.06, end('deahique') + 0.2, 780, 385);
  d.pop(neqG, at('noesque') + 0.06, end('noesque') + 0.2, 780, 385);
  d.pop(nomG, at('nominal') + 0.06, end('nominal') + 0.2, 780, 385);
  d.pop(ioG, at('iopart3') + 0.06, end('iopart3') + 0.2, 780, 385);
  d.pop(tilG, at('tildes') + 0.06, end('tildes') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('cres') && t <= end('cres') + 0.3) {
      cresRows.forEach((sg, i) => op(sg, P(t, at('cres') + 0.15 + i * 0.75, 0.38, pop)));
    }
    if (t >= at('deahique') && t <= end('deahique') + 0.3) {
      dahRows.forEach((rg, i) => op(rg, P(t, at('deahique') + 0.15 + i * 0.75, 0.38, pop)));
    }
    if (t >= at('noesque') && t <= end('noesque') + 0.3) {
      op(leftFlip, P(t, at('noesque') + 0.15, 0.4, pop));
      op(rightFlip, P(t, mid('noesque', 0.35), 0.4, pop));
    }
    if (t >= at('nominal') && t <= end('nominal') + 0.3) {
      nomRows.forEach((rg, i) => op(rg, P(t, at('nominal') + 0.2 + i * 0.9, 0.4, pop)));
    }
    if (t >= at('tildes') && t <= end('tildes') + 0.3) {
      tilWords.forEach((wg, i) => op(wg, P(t, at('tildes') + 0.1 + i * 0.32, 0.35, pop)));
    }
  };
});
