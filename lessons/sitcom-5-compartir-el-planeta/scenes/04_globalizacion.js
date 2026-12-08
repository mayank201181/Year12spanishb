/* Scene 4: 5.3 Globalización, ética y territorio (SL).
   Showpiece 1: Animated Mirror Territorial Imbalance (La España vaciada <- Éxodo rural -> Megaciudades) ->
   Comercio justo vs Cadenas de suministro -> Moda rápida, Atacama & Ecoblanqueo upgrade ->
   La España vaciada remedies & rural gentrification -> Megaciudades & Medellín urbanismo social ->
   Showpiece 2: Paper 1 Criterion C Text Type Selector (Propuesta wins for el alcalde) ->
   La gente singular vs Las personas plural & consumer-vs-system balance. */
scene('globalizacion', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('sofia'); d.who('registro');

  // 1. Showpiece: Animated Mirror Territorial Imbalance ('mirror')
  const mirG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, mirG);
  T(mirG, 0, -186, 'DOS CARAS DEL DESEQUILIBRIO TERRITORIAL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Spain
  E('rect', { x: -328, y: -146, width: 274, height: 274, rx: 16, fill: 'rgba(245,183,49,0.13)', stroke: IBSPB.gold, 'stroke-width': 3 }, mirG);
  T(mirG, -191, -110, 'LA ESPAÑA VACIADA', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mirG, -191, -68, '70% in 15%', { size: 32, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mirG, -191, -40, 'of the territory!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mirG, -191, -2, '• Soria & Teruel villages', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mirG, -191, 26, '• School & clinic closures', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mirG, -191, 54, '• Ageing & depopulation', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mirG, -191, 96, 'Despoblación rural', { size: 15, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Centre arrow: Éxodo rural
  const exArr = arrow(mirG, -46, -12, 46, -12, { color: '#FB7185', width: 5.5, head: 14 });
  T(mirG, 0, -34, 'ÉXODO', { size: 15, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(mirG, 0, 18, 'RURAL', { size: 15, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(mirG, 0, 46, 'Jobs & Uni', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Latin America megacities
  E('rect', { x: 54, y: -146, width: 274, height: 274, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: IBSPB.teal, 'stroke-width': 3 }, mirG);
  T(mirG, 191, -110, 'MEGACIUDADES LATAM', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(mirG, 191, -68, '>21 MILLION', { size: 28, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mirG, 191, -40, 'in Valle de México!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mirG, 191, -2, '• Chronic traffic & smog', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mirG, 191, 26, '• Water shortages', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mirG, 191, 54, '• Urban sprawl & inequality', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mirG, 191, 96, 'Sobrepoblación urbana', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4' });

  T(mirG, 0, 174, 'One single driver (**el éxodo rural**) demands fairer territorial investment!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Comercio Justo vs Cadenas de Suministro ('comercio')
  const comG = ibspbCompare(d.fg,
    { title: '✗ CONVENTIONAL CHAINS', col: '#FF6B6B',
      body: '**Cadenas de suministro** globales:\n• Squeeze smallholder farmers of **coffee, cocoa & quinoa**\n• Low opaque wages & weak environmental accountability' },
    { title: '✓ EL COMERCIO JUSTO', col: '#56D69B',
      body: 'Cooperatives in **Colombia, Perú, Guatemala & Bolivia**:\n• **precio mínimo justo**\n• **condiciones laborales dignas**\n• **trazabilidad** (traceability) & community investment' },
    { w: 720 });

  // 3. Moda Rápida, Desierto de Atacama & Ecoblanqueo ('atacama')
  const ataG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, ataG);
  T(ataG, 0, -178, 'MODA RÁPIDA, ATACAMA & ECOBLANQUEO (GREENWASHING)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -140, width: 648, height: 122, rx: 16, fill: 'rgba(251,113,133,0.14)', stroke: IBSPB.accent, 'stroke-width': 3 }, ataG);
  T(ataG, 0, -106, 'EL DESIERTO DE ATACAMA (CHILE · PORT OF IQUIQUE)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(ataG, 0, -70, 'Tens of thousands of tonnes of unsold & discarded garments in open-air dumps', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ataG, 0, -40, 'Stark Hispanophone symbol of **hiperconsumo** and **moda rápida**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // Worked Example 2 Upgrade strip
  E('rect', { x: -324, y: 4, width: 648, height: 68, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2 }, ataG);
  T(ataG, 0, 32, '✗ B1: «Muchas tiendas dicen que son verdes, pero producen demasiada ropa barata.»', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(ataG, 0, 56, '(Generic calque — misses C1 ethical-consumption precision)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -324, y: 88, width: 648, height: 102, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3 }, ataG);
  T(ataG, 0, 118, '✓ BAND 11 UPGRADE (WORKED EXAMPLE 2):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ataG, 0, 146, '«Numerosas marcas **recurren al ecoblanqueo** para proyectar una imagen sostenible,', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ataG, 0, 172, '**al tiempo que fomentan el hiperconsumo de moda rápida**.»', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 4. La España Vaciada Remedies & Nuance ('vaciada')
  const vacG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, vacG);
  T(vacG, 0, -178, 'LA ESPAÑA VACIADA: CRISIS Y SOLUCIONES', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vacG, 0, -148, 'Soria · Teruel · Cuenca · Zamora  |  Teruel Existe · Soria ¡Ya!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FDE68A', font: FB });

  E('rect', { x: -324, y: -120, width: 306, height: 204, rx: 14, fill: 'rgba(239,68,68,0.13)', stroke: '#F87171', 'stroke-width': 2.5 }, vacG);
  T(vacG, -171, -86, 'VICIOUS CYCLE', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(vacG, -171, -50, '• Youth leave for cities/coast', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(vacG, -171, -20, '• Closure of **consultorios**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(vacG, -171, 10, '  (rural clinics), buses & schools', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(vacG, -171, 44, '• Farm abandonment → **wildfires**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FCA5A5', font: FB });

  E('rect', { x: 18, y: -120, width: 306, height: 204, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, vacG);
  T(vacG, 171, -86, 'DEBATED REMEDIES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(vacG, 171, -50, '• **Fibra óptica rural** (broadband)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(vacG, 171, -20, '• **Teletrabajo** (remote work)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(vacG, 171, 10, '• **Incentivos fiscales**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(vacG, 171, 44, '• **Relevo generacional agrario**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -324, y: 106, width: 648, height: 84, rx: 14, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2.5 }, vacG);
  T(vacG, 0, 138, 'C1 THINK DEEPER: Could **teletrabajo** trigger rural gentrification,', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#FFE45C', font: FB });
  T(vacG, 0, 166, 'pushing housing costs above local agricultural workers?', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Megaciudades Latinoamericanas & Urbanismo Social ('megaciudades')
  const megG = ibspbCompare(d.fg,
    { title: 'MEGACIUDADES (>80% URBAN)', col: '#FB7185',
      body: '**CDMX, Buenos Aires, Bogotá, Lima**:\n• **Asentamientos informales**\n• **Gentrificación** (displacing locals)\n• Smog, long commutes & water stress' },
    { title: '✓ INNOVACIÓN URBANA', col: '#56D69B',
      body: '• **Medellín (urbanismo social):** **Metrocable** & **parques biblioteca** integrating steep hillside **comunas**\n• **Bogotá:** weekly **Ciclovía** & **TransMilenio** transit corridors' },
    { w: 720 });

  // 6. Showpiece: Paper 1 Criterion C Text Type Selector ('texttypes')
  const ttG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, ttG);
  T(ttG, 0, -186, 'PAPER 1 CRITERION C (6 MARKS): OPTIMAL TEXT TYPE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ttRows = [
    ['PROPUESTA ✓', 'Formal **usted** to **el alcalde**: title, Dirigida a, Objetivos/Medidas', '#22C55E', true, -112],
    ['ARTÍCULO', 'Semi-formal **artículo de opinión** — fast fashion vs ethical buying', '#38BDF8', false, -34],
    ['FOLLETO', 'Direct persuasive **folleto informativo** — local fair-trade campaign', '#F5B731', false, 44],
    ['CARTA', 'Formal **carta al director** (Estimado/a director/a) — critique news', '#A78BFA', false, 122],
  ];
  const ttEls = ttRows.map(([tag, desc, col, winRow, yy]) => {
    const rg = G(ttG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -30, width: 152, height: 60, rx: 10, fill: winRow ? 'rgba(34,197,94,0.28)' : 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': winRow ? 3.5 : 2 }, rg);
    T(rg, -250, 7, tag, { size: 16, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -164, y: -30, width: 490, height: 60, rx: 10, fill: winRow ? 'rgba(34,197,94,0.14)' : 'rgba(15,23,42,0.85)', stroke: winRow ? '#22C55E' : 'rgba(255,255,255,0.15)', 'stroke-width': winRow ? 3 : 2 }, rg);
    T(rg, -148, 5, desc, { size: 13.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return rg;
  });
  T(ttG, 0, 194, 'Worked Ex. 1: Rural plan to **el alcalde** → **UNA PROPUESTA** beats blog & entrevista!', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 7. La Gente Agreement & Consumer-vs-System Balance ('gente')
  const genCheck = ibspbCompare(d.fg,
    { title: 'GRAMMAR AGREEMENT GUARD', col: '#FFE45C',
      body: '• **La gente** = **SINGULAR**!\n  ✓ **La gente consume / exige**\n  ✗ Never «la gente son / exigen»\n• **Las personas** = **PLURAL**!\n  ✓ **Las personas exigen**' },
    { title: 'BALANCED IB ARGUMENT', col: '#56D69B',
      body: 'Pair BOTH levels:\n• Personal agency (**consumo responsable**, segunda mano)\n• Systemic policy (**trazabilidad**, **impuestos ambientales**)' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('comercio') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('atacama') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vaciada') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'neutral' } } })
    .shot(at('megaciudades') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('texttypes') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('gente') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(mirG, at('mirror') + 0.06, end('mirror') + 0.2, 780, 385);
  d.pop(comG, at('comercio') + 0.06, end('comercio') + 0.2, 780, 385);
  d.pop(ataG, at('atacama') + 0.06, end('atacama') + 0.2, 780, 385);
  d.pop(vacG, at('vaciada') + 0.06, end('vaciada') + 0.2, 780, 385);
  d.pop(megG, at('megaciudades') + 0.06, end('megaciudades') + 0.2, 780, 385);
  d.pop(ttG, at('texttypes') + 0.06, end('texttypes') + 0.2, 780, 385);
  d.pop(genCheck, at('gente') + 0.06, end('gente') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mirror') && t <= end('mirror') + 0.3) {
      exArr.set(P(t, mid('mirror', 0.35), 0.7, easeOut));
    }
    if (t >= at('texttypes') && t <= end('texttypes') + 0.3) {
      ttEls.forEach((rg, i) => op(rg, P(t, at('texttypes') + 0.15 + i * 0.65, 0.38, pop)));
    }
  };
});
