/* Scene 2: 4.2 Educación y el mundo laboral (SL).
   Big 4 Post-IGCSE False Friends -> Showpiece: Animated Hispanic Education Pathways & FP Dual
   Dashboard -> Youth Labour Challenges -> Changing Workplace Compare -> Worked Informe Upgrade ->
   Worked Carta de Presentación (Barcelona) -> Gender & Preposition Lock-In. */
scene('trabajo', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('sofia'); d.who('cultura'); d.who('profe_gil'); d.who('registro');

  // 1. Big 4 Post-IGCSE False-Friend Alarm ('friends')
  const frG = ibspbSteps(d.fg, 'BIG 4 POST-IGCSE WORK & STUDY FALSE FRIENDS', [
    ['✗ COLEGIO', 'School ≠ uni → **bachillerato / FP**'],
    ['✗ APLICAR', 'Use **solicitar** (LatAm **postularse**)'],
    ['✗ REALIZAR', 'Fulfil oneself → **darse cuenta de**'],
    ['YOUTH JOBS', 'Use **el paro / desempleo juvenil**'],
    ['✗ CARRERA', 'Degree! Career = **trayectoria prof.**'],
  ], { w: 724, stroke: IBSPB.bad });

  // 2. Showpiece: Animated Hispanophone Education Pathways & Labour Market Dashboard ('pathways')
  const pathG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, pathG);
  T(pathG, 0, -186, 'ITINERARIOS EDUCATIVOS → MERCADO LABORAL', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left node: ESO / Secundaria
  E('rect', { x: -332, y: -50, width: 136, height: 104, rx: 14, fill: 'rgba(251,113,133,0.16)', stroke: '#FB7185', 'stroke-width': 3 }, pathG);
  T(pathG, -264, -14, 'Educación', { size: 16, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(pathG, -264, 8, 'Secundaria', { size: 16, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(pathG, -264, 34, 'ESO / Secundaria', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Connecting flow lines
  const flTop = E('line', { x1: -196, y1: -18, x2: -144, y2: -76, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, pathG);
  const flBot = E('line', { x1: -196, y1: 22, x2: -144, y2: 78, stroke: '#14B8A6', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, pathG);
  const flTopR = E('line', { x1: 86, y1: -76, x2: 134, y2: -22, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, pathG);
  const flBotR = E('line', { x1: 86, y1: 78, x2: 134, y2: 26, stroke: '#14B8A6', 'stroke-width': 3.5, 'stroke-dasharray': '8 6' }, pathG);

  // Upper track: Bachillerato -> Universidad
  const bachiG = G(pathG);
  E('rect', { x: -142, y: -140, width: 228, height: 126, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, bachiG);
  T(bachiG, -28, -110, 'Bachillerato / Prepa', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(bachiG, -28, -84, 'PAU/EBAU · PAES · Saber 11', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(bachiG, -28, -60, '→ **Grado universitario**', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bachiG, -28, -34, 'UNAM (MX) · UBA (AR) + **becas**', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // Lower track: FP & FP Dual
  const fpG = G(pathG);
  E('rect', { x: -142, y: 12, width: 228, height: 132, rx: 14, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 3 }, fpG);
  T(fpG, -28, 42, 'Formación Profesional', { size: 16.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(fpG, -28, 68, '**FP Dual** (aula + empresa)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fpG, -28, 94, 'Spain 2022 Law: **>1M students**', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(fpG, -28, 120, '**Prácticas remuneradas**', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#5EEAD4', font: FB });

  // Right box: Mercado Laboral
  const mktG = G(pathG);
  E('rect', { x: 134, y: -116, width: 198, height: 236, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, mktG);
  T(mktG, 233, -84, 'MERCADO LABORAL', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mktG, 148, -48, '• Inserción laboral', { size: 14, weight: 700, fill: '#FFFFFF', font: FB });
  T(mktG, 148, -18, '• Primer empleo', { size: 14, weight: 700, fill: '#FFFFFF', font: FB });
  T(mktG, 148, 12, '• Teletrabajo', { size: 14, weight: 700, fill: '#FFFFFF', font: FB });
  T(mktG, 148, 46, 'Retos:', { size: 13.5, weight: 800, fill: '#FCA5A5', font: FB });
  T(mktG, 148, 72, '• Paro juvenil', { size: 13.5, weight: 700, fill: '#FEE2E2', font: FB });
  T(mktG, 148, 98, '• Fuga de cerebros', { size: 13.5, weight: 700, fill: '#FEE2E2', font: FB });

  T(pathG, 0, 198, 'IB Key: **FP Dual** narrows the gap between study & stable employment!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Youth Labour Challenges Dashboard ('mercado')
  const riskG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, riskG);
  T(riskG, 0, -180, '4 B2–C1 YOUTH LABOUR CHALLENGES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rTiles = [
    ['EL PARO JUVENIL', 'High youth unemployment rates across Spain & parts of LatAm', '#EF4444', -164, -76],
    ['LA SOBRECUALIFICACIÓN', 'University graduates working in low-skilled positions', '#F5B731', 164, -76],
    ['LA PRECARIEDAD LABORAL', 'Short-term, unstable contratos temporales & low pay', '#FB7185', -164, 78],
    ['LA FUGA DE CEREBROS', 'Brain drain of qualified young graduates emigrating abroad', '#38BDF8', 164, 78],
  ].map(([head, desc, col, cx, cy]) => {
    const tg = G(riskG); tr(tg, cx, cy);
    E('rect', { x: -154, y: -64, width: 308, height: 128, rx: 16, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, tg);
    T(tg, 0, -24, head, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    ibspbWrap(desc, 15, 272, FB, 700).forEach((ln, k) => T(tg, 0, 12 + k * 24, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return tg;
  });
  T(riskG, 0, 196, 'Deploy authentic B2–C1 collocations instead of «no tienen trabajo»!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 4. Changing Workplace Two-Sided Compare ('tele')
  const teleG = ibspbCompare(d.fg,
    { title: 'OPPORTUNITIES', col: '#56D69B',
      body: '• **El teletrabajo** boosts **la conciliación laboral y familiar**\n• Revives rural towns (**la España vaciada**)\n• Debates on **la jornada laboral de cuatro días**' },
    { title: 'NEW TENSIONS', col: '#FB7185',
      body: '• **Derecho a la desconexión digital** vs after-hours emails\n• Workplace isolation\n• **La brecha salarial**, **el techo de cristal** & **automatización**' },
    { w: 720 });

  // 5. Worked Example 1: Informe Upgrade ('informe')
  const infG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, infG);
  T(infG, 0, -180, 'TEXT TYPE 1: INFORME (OBJECTIVE REPORT)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -144, width: 648, height: 80, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, infG);
  T(infG, -304, -114, '✗ WEAK IGCSE DRAFT:', { size: 14.5, weight: 800, fill: '#FCA5A5' });
  T(infG, -304, -84, '«Muchos jóvenes no tienen trabajo y es muy malo. Creo que el gobierno…»', { size: 15.5, weight: 700, fill: '#FEE2E2', font: FB });

  const infUp = G(infG); tr(infUp, 0, 38);
  E('rect', { x: -324, y: -88, width: 648, height: 176, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, infUp);
  T(infUp, -304, -56, '✓ BAND 10–12 INFORME (SE IMPERSONAL / PASIVA REFLEJA):', { size: 14.5, weight: 800, fill: '#56D69B' });
  T(infUp, -304, -24, '«Según los datos analizados, **se constata** que las elevadas tasas de', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(infUp, -304, 4, '**paro juvenil** responden al desajuste entre universidad y mercado laboral.', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(infUp, -304, 32, '**Por consiguiente, se recomienda** impulsar la **FP Dual** y prácticas', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(infUp, -304, 60, 'remuneradas para facilitar una **inserción laboral** estable.»', { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  T(infG, 0, 184, 'Starters: **Cabe destacar que… · Los datos revelan que… · Se recomienda…**', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 6. Worked Example 2: Carta de Presentación (Barcelona) ('carta')
  const carG = ibspbCard(d.fg,
    '**Estimada Sra. Directora de Recursos Humanos:**\n«**Me dirijo a usted** con el propósito de **solicitar** una plaza en su programa de **prácticas de verano** en arquitectura sostenible.\nComo estudiante del Bachillerato Internacional, mi formación analítica y compromiso medioambiental aportarían valor a su equipo.\n**Quedo a su disposición** para ampliar esta información en una **entrevista**.»',
    { w: 720, size: 19, tab: 'TEXT TYPE 2 · CARTA DE PRESENTACIÓN', tabCol: '#0F766E', stroke: IBSPB.teal, boldFill: '#FFE45C' });

  // 7. Gender & Preposition Lock-In ('prep')
  const prepG = ibspbSteps(d.fg, 'NOUN GENDERS & HIGH-YIELD PREPOSITIONS', [
    ['MASCULINE', '**el currículo** · **el sueldo**'],
    ['FEMININE', '**la beca · la huelga · la brecha salarial**'],
    ['NO «PARA»!', '**solicitar** + direct object (NO **para**!)'],
    ['DE / A', '**darse cuenta DE** · **acceder A**'],
    ['CON', '**conciliar** la vida laboral **CON** la familiar'],
  ], { w: 720, stroke: IBSPB.gold });

  d.shot(0, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('pathways') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('mercado') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('tele') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('informe') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('carta') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('prep') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(frG, at('friends') + 0.06, end('friends') + 0.2, 780, 385);
  d.pop(pathG, at('pathways') + 0.06, end('pathways') + 0.2, 780, 385);
  d.pop(riskG, at('mercado') + 0.06, end('mercado') + 0.2, 780, 385);
  d.pop(teleG, at('tele') + 0.06, end('tele') + 0.2, 780, 385);
  d.pop(infG, at('informe') + 0.06, end('informe') + 0.2, 780, 385);
  d.pop(carG, at('carta') + 0.06, end('carta') + 0.2, 780, 385);
  d.pop(prepG, at('prep') + 0.06, end('prep') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('friends') && t <= end('friends') + 0.3) frG.step(1 + (t - at('friends')) / 1.4);
    if (t >= at('pathways') && t <= end('pathways') + 0.3) {
      if (!S.reduce) {
        const off = -(t * 28) % 28;
        [flTop, flBot, flTopR, flBotR].forEach(el => attr(el, 'stroke-dashoffset', off));
      }
      op(bachiG, P(t, at('pathways') + 0.2, 0.4, pop));
      op(fpG, P(t, mid('pathways', 0.42), 0.4, pop));
      op(mktG, P(t, mid('pathways', 0.65), 0.4, pop));
    }
    if (t >= at('mercado') && t <= end('mercado') + 0.3) {
      rTiles.forEach((tg, i) => op(tg, P(t, at('mercado') + 0.12 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('informe') && t <= end('informe') + 0.3) op(infUp, P(t, mid('informe', 0.32), 0.45, pop));
    if (t >= at('prep') && t <= end('prep') + 0.4) prepG.step(1 + (t - at('prep')) / 1.15);
  };
});
