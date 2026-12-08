/* Scene 5: [HL] C1 Relatives, Connectors & Style (HL).
   Showpiece: HL Band 7-8 -> Band 11-12 Upgrade Architecture (AI regulation draft upgraded via 4 C1
   gears) -> Cuyo/a/os/as Agreement Lock (animated arrow to following possessed noun!) -> Lo cual /
   lo que / mediante la cual / quienes -> HL Connectors & Mood Matrix (de ahí que + subj. restrinja/sea) ->
   Nominalisation Compressor (el teletrabajo -> el aislamiento laboral) -> El País / El Tiempo
   Register Check for Modismos. */
scene('estilohl', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('modo'); d.who('registro'); d.who('cultura');

  // 1. Showpiece: HL Band 7 -> Band 12 Upgrade Architecture ('upgrade')
  const upG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, upG);
  T(upG, 0, -186, '[HL] BAND 7–8 → BAND 11–12 UPGRADE ARCHITECTURE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Choppy draft
  E('rect', { x: -326, y: -158, width: 652, height: 70, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, upG);
  T(upG, -306, -130, 'BAND 7–8 (CHOPPY B1–B2):', { size: 14, weight: 800, fill: '#FCA5A5' });
  T(upG, -306, -102, '«La IA es útil pero tiene peligros. Sus efectos son graves. Por eso debemos legislar.»', { size: 13.8, weight: 700, fill: '#FFFFFF', font: FB });

  // 4 C1 gears row
  const gears = [
    ['1. Si bien', 'Concession', '#A78BFA', -246],
    ['2. cuya', 'Poss. Relative', '#F5B731', -82],
    ['3. lo cual', 'Clause Link', '#38BDF8', 82],
    ['4. de ahí que', '+ Subj. (sea)', '#56D69B', 246],
  ].map(([hd, sub, col, cx]) => {
    const gg = G(upG); tr(gg, cx, -26);
    E('rect', { x: -76, y: -42, width: 152, height: 84, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, gg);
    T(gg, 0, -8, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(gg, 0, 22, sub, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return gg;
  });

  const upArr = arrow(upG, 0, 22, 0, 56, { color: '#56D69B', width: 5, head: 13 });

  // Band 11-12 output
  const outBox = G(upG); tr(outBox, 0, 134);
  E('rect', { x: -326, y: -74, width: 652, height: 152, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3.5 }, outBox);
  T(outBox, -304, -44, '✓  BAND 11–12 COHESIVE HL C1 (450–600w Paper 1 & 15-min IO):', { size: 15, weight: 800, fill: '#56D69B' });
  T(outBox, -304, -12, '«**Si bien** la inteligencia artificial ofrece avances sin precedentes,', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#C4B5FD', font: FB });
  T(outBox, -304, 16, 'conlleva riesgos éticos **cuya** magnitud alarma, **lo cual** evidencia', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(outBox, -304, 44, 'la urgencia de su regulación; **de ahí que sea** imprescindible legislar.»', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 2. Cuyo/a/os/as Agreement Lock ('cuyo')
  const cuyG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, cuyG);
  T(cuyG, 0, -180, '[HL] CUYO / CUYA / CUYOS / CUYAS AGREEMENT LOCK', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -146, width: 652, height: 68, rx: 12, fill: 'rgba(244,63,94,0.18)', stroke: IBSPB.rose, 'stroke-width': 2.5 }, cuyG);
  T(cuyG, 0, -116, 'RULE: Agrees ONLY with the POSSESSED NOUN IMMEDIATELY AFTER IT!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cuyG, 0, -90, 'NEVER agree with the owner · NEVER add el / la after cuyo!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  const cRows = [
    ['una cineasta (fem.)', 'cuyo', 'estilo (masc. sg.) deslumbra', -24],
    ['una novela (fem. sg.)', 'cuyos', 'personajes (masc. pl.) desafían', 54],
    ['un proyecto (masc. sg.)', 'cuyas', 'iniciativas (fem. pl.) benefician', 132],
  ].map(([own, cw, poss, yy]) => {
    const rg = G(cuyG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -28, width: 652, height: 60, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#334155', 'stroke-width': 2 }, rg);
    T(rg, -306, 8, own, { size: 15.5, weight: 700, fill: '#94A3B8', font: FB });
    E('rect', { x: -82, y: -20, width: 88, height: 42, rx: 10, fill: '#22C55E' }, rg);
    T(rg, -38, 8, cw, { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
    const ar = arrow(rg, 10, 0, 50, 0, { color: '#FFE45C', width: 4, head: 10 });
    T(rg, 62, 8, poss, { size: 16, weight: 800, fill: '#FFE45C', font: FB });
    return { rg, ar };
  });

  // 3. Lo cual / el cual / quienes ('relatives')
  const relG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, relG);
  T(relG, 0, -174, '[HL] C1 RELATIVE PRONOUNS (NO CHOPPY «ESTO…»)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const relRows = [
    ['lo cual', 'El turismo sube alquileres, **lo cual** expulsa vecinos.', -108],
    ['lo que', '**Lo que** más preocupa es la desigualdad. (starts clause)', -24],
    ['el/la cual', 'La reforma **mediante la cual** se garantiza igualdad.', 60],
    ['quienes', 'Las comunidades **con quienes** colaboramos. (people)', 144],
  ].map(([tag, desc, yy]) => {
    const rg = G(relG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -26, width: 136, height: 52, rx: 10, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2 }, rg);
    T(rg, -260, 6, tag, { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(rg, -174, 6, desc, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });
  relG.step = n => relRows.forEach((rg, i) => op(rg, clamp(n - i)));

  // 4. HL Connectors & Mood Matrix ('connectors')
  const conG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, conG);
  T(conG, 0, -186, '[HL] HIGH-BAND CONNECTORS & MOOD LOCKS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cList = [
    ['DE AHÍ QUE', 'ALWAYS SUBJUNCTIVE!', 'de ahí que **restrinja** (g→j) / **sea** vital', '#56D69B', -124],
    ['SI BIEN', 'INDICATIVE (concession)', 'Si bien **ahorra** tiempo, no obstante…', '#38BDF8', -56],
    ['POR MÁS QUE', 'SUBJUNCTIVE (even if)', 'Por mucho que **intentemos** evitarlo…', '#FB7185', 12],
    ['CABE DESTACAR', 'INDICATIVE (authority)', 'No cabe duda de que **existe** el problema', '#FFE45C', 80],
    ['EL HECHO DE QUE', 'SUBJ. (when evaluating)', 'El hecho de que **persista** la brecha…', '#C4B5FD', 148],
  ].map(([tag, rule, ex, col, yy]) => {
    const rg = G(conG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -26, width: 176, height: 52, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -240, 6, tag, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(rg, -134, -4, rule, { size: 14, weight: 800, fill: col });
    T(rg, -134, 18, ex, { size: 15.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return rg;
  });
  conG.step = n => cList.forEach((rg, i) => op(rg, clamp(n - i)));

  // 5. Nominalisation Compressor ('nominal')
  const nomG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, nomG);
  T(nomG, 0, -180, '[HL] NOMINALISATION COMPRESSOR (VERB → NOUN)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const nPairs = [
    ['que aumente la desigualdad', 'el auge / incremento de la desigualdad', -118],
    ['cuando la población envejece', 'el envejecimiento demográfico', -62],
    ['si prohibimos los plásticos', 'la prohibición de los plásticos', -6],
    ['porque falta financiación', 'la escasez de financiación', 50],
  ].map(([b1, c1, yy]) => {
    const rg = G(nomG); tr(rg, 0, yy);
    T(rg, -318, 6, b1, { size: 15.5, weight: 700, fill: '#FCA5A5', font: FB });
    T(rg, -46, 6, '→', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -20, 6, c1, { size: 16, weight: 800, fill: '#56D69B', font: FB });
    return rg;
  });
  nomG.step = n => nPairs.forEach((rg, i) => op(rg, clamp(n - i)));

  E('rect', { x: -326, y: 100, width: 652, height: 102, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, nomG);
  T(nomG, 0, 128, 'WORKED COUNTER-ARGUMENT:', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(nomG, 0, 156, '«**Si bien el teletrabajo** ahorra tiempo,', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(nomG, 0, 184, '**no obstante** fomenta **el aislamiento laboral**.»', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 6. El País / El Tiempo Register Check for Modismos ('modismos')
  const modG = ibspbCompare(d.fg,
    { title: 'FORMAL / SEMI-FORMAL ✓', col: '#56D69B',
      body: 'Safe in **El País**, editorial, discurso, IO:\n\n• **ser un arma de doble filo**\n• **brillar por su ausencia**\n• **marcar un antes y un después**\n• **hacer oídos sordos** · **dar en el clavo**' },
    { title: 'INFORMAL / PERSONAL ONLY', col: '#FB923C',
      body: 'Keep to **blog, carta informal, diario**:\n\n• **costar un ojo de la cara**\n• **no tener pelos en la lengua**\n• **ponerse las pilas**\n• **tomar el pelo** (NEVER in an informe!)' },
    { w: 724 });

  d.shot(0, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cuyo') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('relatives') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('connectors') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('nominal') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('modismos') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(upG, at('upgrade') + 0.06, end('upgrade') + 0.2, 780, 385);
  d.pop(cuyG, at('cuyo') + 0.06, end('cuyo') + 0.2, 780, 385);
  d.pop(relG, at('relatives') + 0.06, end('relatives') + 0.2, 780, 385);
  d.pop(conG, at('connectors') + 0.06, end('connectors') + 0.2, 780, 385);
  d.pop(nomG, at('nominal') + 0.06, end('nominal') + 0.2, 780, 385);
  d.pop(modG, at('modismos') + 0.06, end('modismos') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('upgrade') && t <= end('upgrade') + 0.3) {
      gears.forEach((gg, i) => op(gg, P(t, at('upgrade') + 0.35 + i * 0.45, 0.35, pop)));
      upArr.set(P(t, mid('upgrade', 0.48), 0.4, easeOut));
      op(outBox, P(t, mid('upgrade', 0.56), 0.42, pop));
    }
    if (t >= at('cuyo') && t <= end('cuyo') + 0.3) {
      cRows.forEach(({ rg, ar }, i) => {
        op(rg, P(t, mid('cuyo', 0.35) + i * 0.9, 0.35, pop));
        ar.set(P(t, mid('cuyo', 0.42) + i * 0.9, 0.4, easeOut));
      });
    }
    if (t >= at('relatives') && t <= end('relatives') + 0.3) {
      relG.step(1 + (t - at('relatives')) / 1.6);
    }
    if (t >= at('connectors') && t <= end('connectors') + 0.3) {
      conG.step(1 + (t - at('connectors')) / 1.3);
    }
    if (t >= at('nominal') && t <= end('nominal') + 0.3) {
      nomG.step(1 + (t - at('nominal')) / 1.2);
    }
  };
});
