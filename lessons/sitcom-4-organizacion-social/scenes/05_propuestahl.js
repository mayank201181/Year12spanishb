/* Scene 5: 4.4 [HL] Desigualdad y propuesta formal (HL).
   [HL] Structural Mobility Lexicon Grid -> Hispanophone Policy Case-Study Dashboard
   (Uruguay Plan Ceibal & Medellín Urbanismo Social) -> Showpiece: 5-Part HL Propuesta
   Architecture (E-D-M-V-C, 450–600w) -> De haber(se) + participio Transformer & Irregulars ->
   Worked Rural-Equity Upgrade (2018) -> Diplomatic Counter-Argument Ladder ->
   Band 7 vs Band 11–12 Finale (De ahí que + SUBJUNTIVO). */
scene('propuestahl', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('modo'); d.who('sofia');

  // 1. [HL] Structural Mobility & Inequality Lexicon Grid ('lexhl')
  const lexG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, lexG);
  T(lexG, 0, -186, '[HL] C1 STRUCTURAL MOBILITY & INEQUALITY LEXICON', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const hlCards = [
    ['EL ASCENSOR SOCIAL', 'Upward social mobility across generations', '#22C55E', -164, -96],
    ['DESIGUALDAD ESTRUCTURAL', 'Entrenched gaps in funding, brecha digital & wealth', '#38BDF8', 164, -96],
    ['EL CAPITAL CULTURAL', 'Family resources & tutoring behind meritocracia debate', '#A78BFA', -164, 14],
    ['LA MERITOCRACIA', 'Mito frente a realidad — effort vs privilege', '#F5B731', 164, 14],
    ['EMANCIPACIÓN TARDÍA', 'Leaving home past age 30 in Spain (alquileres altos)', '#FB7185', -164, 124],
    ['ECONOMÍA SUMERGIDA', 'Informal work: 40–50% of jobs in parts of LatAm', '#14B8A6', 164, 124],
  ].map(([head, desc, col, cx, cy]) => {
    const cg = G(lexG); tr(cg, cx, cy);
    E('rect', { x: -154, y: -44, width: 308, height: 88, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, cg);
    T(cg, 0, -14, head, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    ibspbWrap(desc, 13.5, 276, FB, 700).forEach((ln, k) => T(cg, 0, 12 + k * 20, ln, { size: 13.2, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return cg;
  });
  T(lexG, 0, 200, 'HL Paper 1 target: **450–600 words** of authoritative, culturally grounded Spanish!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. [HL] Hispanophone Policy Case-Study Dashboard ('models')
  const modG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, modG);
  T(modG, 0, -180, '[HL] REAL HISPANOPHONE POLICY BENCHMARKS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mLeft = G(modG);
  E('rect', { x: -326, y: -140, width: 312, height: 292, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, mLeft);
  T(mLeft, -170, -104, 'URUGUAY · PLAN CEIBAL', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mLeft, -170, -74, 'Launched **2007** (World First!)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mLeft, -304, -36, '• Free laptop or tablet + internet', { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(mLeft, -304, -8, '• Every public primary & secondary', { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(mLeft, -304, 18, '  student nationwide', { size: 14.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(mLeft, -304, 58, 'Impact: narrows the rural-urban', { size: 14, weight: 700, fill: '#CBD5E1', font: FB });
  T(mLeft, -304, 84, '**brecha digital** & boosts equity!', { size: 14.5, weight: 800, fill: '#56D69B', boldFill: '#56D69B', font: FB });

  const mRight = G(modG);
  E('rect', { x: 14, y: -140, width: 312, height: 292, rx: 16, fill: 'rgba(20,184,166,0.12)', stroke: '#14B8A6', 'stroke-width': 3 }, mRight);
  T(mRight, 170, -104, 'MEDELLÍN · URBANISMO SOCIAL', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(mRight, 170, -74, 'Colombia · Prevention & Inclusion', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mRight, 36, -36, '• **Metrocable** transit connecting', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mRight, 36, -10, '  hillside **comunas** to jobs', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mRight, 36, 22, '• **Parques Biblioteca** & youth hubs', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mRight, 36, 62, 'Impact: benchmark model linking', { size: 14, weight: 700, fill: '#CBD5E1', font: FB });
  T(mRight, 36, 88, 'urban design to **movilidad social**!', { size: 14.5, weight: 800, fill: '#56D69B', boldFill: '#56D69B', font: FB });

  T(modG, 0, 186, 'Cite concrete Hispanic policies — never stay vague or generic!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // 3. Showpiece: [HL] 5-Part Propuesta Architecture (E-D-M-V-C) ('edmvc')
  const edG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, edG);
  T(edG, 0, -190, '[HL] PROPUESTA ARCHITECTURE: E-D-M-V-C (450–600w)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const edRows = [
    ['E', '1. Encabezado (~40w)', 'Destinatario · Remitente · Fecha · Asunto preciso', '#FB7185'],
    ['D', '2. Diagnóstico (~110w)', 'Data, structural gap + «De haber… / Si hubiera…»', '#38BDF8'],
    ['M', '3. Medidas (~220w)', 'Numbered headings · «Convendría… / Sería oportuno…»', '#14B8A6'],
    ['V', '4. Viabilidad (~110w)', 'Counter-argument: «Si bien es cierto…, no obstante…»', '#F5B731'],
    ['C', '5. Cierre (~50w)', 'Meeting availability + «Atentamente, [Cargo]»', '#22C55E'],
  ].map(([let_, head, desc, col], i) => {
    const rg = G(edG); tr(rg, 0, -134 + i * 66);
    E('rect', { x: -326, y: -25, width: 44, height: 50, rx: 10, fill: col }, rg);
    T(rg, -304, 8, let_, { size: 24, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -272, y: -25, width: 598, height: 50, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.2 }, rg);
    T(rg, -256, -2, head, { size: 15.5, weight: 800, fill: col });
    T(rg, -256, 18, desc, { size: 13.8, weight: 700, fill: '#E2E8F0', font: FB });
    return rg;
  });

  E('rect', { x: -326, y: 170, width: 652, height: 42, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2 }, edG);
  T(edG, 0, 196, '90m Pace: **10m** plan → **65m** draft (~520w) → **15m** sweep · Nominalise (**la mejora educativa**)!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. [HL] De haber(se) + participio Transformer & Irregulars ('dehaber')
  const dhG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, dhG);
  T(dhG, 0, -180, '[HL] C1 CONDENSED CONDITIONAL: DE HABER + PARTICIPIO', { size: 18.8, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -144, width: 648, height: 68, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#94A3B8', 'stroke-width': 2 }, dhG);
  T(dhG, -304, -116, 'SL TYPE 3: «Si el municipio hubiera regulado los alquileres turísticos…»', { size: 14.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(dhG, -304, -90, 'C1 CONDENSED: **«De haber regulado** los alquileres, **habrían podido** quedarse.»', { size: 14.8, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -324, y: -60, width: 648, height: 96, rx: 12, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 2.8 }, dhG);
  T(dhG, -304, -30, 'PASSIVE SE EVALUATION + YOUR TURN:', { size: 14.5, weight: 800, fill: '#5EEAD4' });
  T(dhG, -304, -2, '• «**De haberse invertido** en becas transporte, **se habría reducido** el abandono.»', { size: 13.8, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(dhG, -304, 24, '• «De haber dialogado, el ministerio **habría resuelto** el conflicto laboral.»', { size: 13.8, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const irBox = G(dhG); tr(irBox, 0, 122);
  E('rect', { x: -324, y: -62, width: 648, height: 124, rx: 14, fill: 'rgba(244,63,94,0.14)', stroke: '#FB7185', 'stroke-width': 2.8 }, irBox);
  T(irBox, 0, -28, 'GUARD 10 IRREGULAR PAST PARTICIPLES!', { size: 16, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(irBox, 0, 6, '**abierto · cubierto · dicho · escrito · hecho**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(irBox, 0, 38, '**muerto · puesto · resuelto · roto · vuelto**', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. [HL] Worked Example 1: Rural Digital Equity Upgrade (2018) ('upgrade')
  const upG = ibspbCard(d.fg,
    '✗ SL: «Si el gobierno hubiera dado ordenadores gratis en 2018… Por eso es necesario invertir ahora.»\n\n✓ **BAND 11–12 HL PROPUESTA:**\n«**De haberse proporcionado** equipos informáticos subvencionados a las zonas rurales desfavorecidas en 2018, **se habría frenado** de forma notable el abandono escolar temprano. **De ahí que resulte** imprescindible aprobar de inmediato un plan de equidad digital.»',
    { w: 720, size: 18.8, tab: '[HL] WORKED UPGRADE · RURAL EQUITY', tabCol: '#0F766E', stroke: IBSPB.teal, boldFill: '#FFE45C' });

  // 6. [HL] Worked Example 2: Diplomatic Counter-Argument Ladder ('counter')
  const cntG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, cntG);
  T(cntG, 0, -180, '[HL] 3-STEP DIPLOMATIC COUNTER-ARGUMENT LADDER', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cntG, 0, -148, 'Case: Subsidized youth public transport in a formal **carta formal**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFFFFF', font: FB });

  const rungs = [
    ['1. CONCEDE POLITELY', '#38BDF8', -78,
      '«**Si bien es cierto que** la gratuidad parcial **supondría** un desembolso inicial para las arcas municipales…»'],
    ['2. PIVOT WITH AUTHORITY', '#F5B731', 26,
      '«…**no obstante**, dicha inversión **estimularía** el acceso a la formación y **reduciría** las emisiones urbanas.»'],
    ['3. INSTITUTIONAL CALL (+ SUBJ.)', '#22C55E', 130,
      '«**Por consiguiente, instamos al consistorio a que valore** la puesta en marcha de un programa piloto.»'],
  ].map(([head, col, cy, body]) => {
    const rg = G(cntG); tr(rg, 0, cy);
    E('rect', { x: -324, y: -42, width: 648, height: 84, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, rg);
    T(rg, -304, -14, head, { size: 15.5, weight: 800, fill: col });
    ibspbWrap(body, 14.2, 608, FB, 700).forEach((ln, k) => T(rg, -304, 12 + k * 21, ln, { size: 14, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB }));
    return rg;
  });

  // 7. [HL] Band 7 vs Band 11–12 Finale (De ahí que + SUBJUNTIVO) ('deahi')
  const daG = ibspbCompare(d.fg,
    { title: '✗ BAND 7 · GENERIC', col: '#FF6B6B',
      body: '«Creo que el gobierno debe dar más dinero a los estudiantes pobres. **De ahí que es** urgente.»\n\n• Blunt **creo que / debe**\n• Indicative after **de ahí que** ✗' },
    { title: '✓ BAND 11–12 · C1 VOICE', col: '#56D69B',
      body: '«**Habida cuenta de que** el **ascensor social** se ha ralentizado, **instamos** al Ministerio **a que refuerce** las becas salario. **De ahí que sea / resulte** imprescindible…»' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('models') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('edmvc') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('dehaber') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('upgrade') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('counter') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('deahi') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(lexG, at('lexhl') + 0.06, end('lexhl') + 0.2, 780, 385);
  d.pop(modG, at('models') + 0.06, end('models') + 0.2, 780, 385);
  d.pop(edG, at('edmvc') + 0.06, end('edmvc') + 0.2, 780, 385);
  d.pop(dhG, at('dehaber') + 0.06, end('dehaber') + 0.2, 780, 385);
  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.2, 780, 385);
  d.pop(cntG, at('counter') + 0.06, end('counter') + 0.2, 780, 385);
  d.pop(daG, at('deahi') + 0.06, end('deahi') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('lexhl') && t <= end('lexhl') + 0.3) {
      hlCards.forEach((cg, i) => op(cg, P(t, at('lexhl') + 0.1 + i * 0.32, 0.35, pop)));
    }
    if (t >= at('models') && t <= end('models') + 0.3) {
      op(mLeft, P(t, at('models') + 0.12, 0.38, pop));
      op(mRight, P(t, mid('models', 0.48), 0.38, pop));
    }
    if (t >= at('edmvc') && t <= end('edmvc') + 0.3) {
      edRows.forEach((rg, i) => op(rg, P(t, at('edmvc') + 0.12 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('dehaber') && t <= end('dehaber') + 0.3) {
      op(irBox, P(t, mid('dehaber', 0.52), 0.4, pop));
    }
    if (t >= at('counter') && t <= end('counter') + 0.3) {
      rungs.forEach((rg, i) => op(rg, P(t, at('counter') + 0.14 + i * 0.62, 0.38, pop)));
    }
  };
});
