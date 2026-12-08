/* Scene 4: 2.4 Historias de vida y migración (SL).
   Covers emigración/inmigración/migración/éxodo rural, Showpiece Push-Pull Migration Bridge
   (fuga de cerebros vs circulación de talento), remesas & homologación & morriña & echar de menos,
   integración vs asimilación, Showpiece 3-Layer Flashback Time Machine (Pluscuamperfecto -> Indefinido -> Imperfecto),
   REVV MAC PHDD irregular participles & nurse worked example, and temporal connectors + register switcher. */
scene('migracion', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('modo'); d.who('sofia');

  // 1. Migration Terminology Compass ('terms')
  const trmG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, trmG);
  T(trmG, 0, -168, 'PRECISION TERMINOLOGY · MIGRACIÓN (PAPER 1 & 2)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tCards = [
    ['EMIGRACIÓN', 'Leaving one\'s homeland (salir del país de origen)', '#FB7185', -112],
    ['INMIGRACIÓN', 'Entering & settling in a host country (llegar al destino)', '#56D69B', -30],
    ['MIGRACIÓN', 'The overall human movement across borders', '#38BDF8', 52],
    ['ÉXODO RURAL', 'Internal migration from countryside villages to cities', '#F5B731', 134],
  ].map(([head, def, col, yy]) => {
    const cg = G(trmG); tr(cg, 0, yy);
    E('rect', { x: -326, y: -32, width: 652, height: 64, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, cg);
    E('rect', { x: -314, y: -22, width: 176, height: 44, rx: 10, fill: col }, cg);
    T(cg, -226, 7, head, { size: 17, weight: 800, anchor: 'middle', fill: '#1B1224' });
    T(cg, -120, 7, def, { size: 16, weight: 700, fill: '#FFFFFF', font: FB });
    return cg;
  });

  // 2. Showpiece: Migration Push-Pull Perspective Bridge ('pushpull')
  const ppG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, ppG);
  T(ppG, 0, -176, 'MIGRATION PUSH–PULL BRIDGE · HISPANIC CONTEXTS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Push
  E('rect', { x: -330, y: -140, width: 298, height: 222, rx: 16, fill: 'rgba(239,68,68,0.13)', stroke: '#FF6B6B', 'stroke-width': 3 }, ppG);
  T(ppG, -181, -108, 'FACTORES DE EXPULSIÓN (PUSH)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ppG, -181, -74, '• **Precariedad laboral** y crisis', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ppG, -181, -44, '• Inestabilidad política', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ppG, -181, -14, '• **Fuga de cerebros** (brain drain)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(ppG, -181, 24, 'Cases: Spain post-2008 youth,', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ppG, -181, 48, 'Venezuela, Central America, Andes', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const brArr = arrow(ppG, -24, -28, 24, -28, { color: '#FFE45C', width: 5, head: 14 });

  // Right: Pull
  E('rect', { x: 32, y: -140, width: 298, height: 222, rx: 16, fill: 'rgba(34,197,94,0.13)', stroke: '#56D69B', 'stroke-width': 3 }, ppG);
  T(ppG, 181, -108, 'FACTORES DE ATRACCIÓN (PULL)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ppG, 181, -74, '• **Estabilidad laboral**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(ppG, 181, -44, '• **Reagrupación familiar**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ppG, 181, -14, '• Educación superior & **afinidad**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(ppG, 181, 24, 'Hubs: Madrid, Barcelona,', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ppG, 181, 48, 'Miami, Buenos Aires', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Perspective bar at bottom
  E('rect', { x: -330, y: 102, width: 660, height: 92, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: IBSPB.violet, 'stroke-width': 2.5 }, ppG);
  T(ppG, 0, 136, 'Perspective shift: **fuga de cerebros** (origin country loss)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(ppG, 0, 168, 'vs **circulación de talento** (mutual host & origin exchange)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 3. Economic & Emotional Impact ('impact')
  const impG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, impG);
  T(impG, 0, -176, 'SOCIO-ECONOMIC & EMOTIONAL REALITIES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -144, width: 656, height: 112, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, impG);
  T(impG, -306, -110, 'LAS REMESAS (REMITTANCES)', { size: 17.5, weight: 800, fill: '#56D69B' });
  T(impG, -306, -78, '• Over **$60 billion USD / year** sent to **México** alone', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(impG, -306, -50, '• Over **20% of GDP** in **El Salvador** & **Honduras** (housing & schooling)', { size: 16, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -328, y: -14, width: 656, height: 102, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, impG);
  T(impG, -306, 20, 'LA HOMOLOGACIÓN DE TÍTULOS', { size: 17.5, weight: 800, fill: '#38BDF8' });
  T(impG, -306, 52, '• Official recognition of foreign degrees — key hurdle for skilled migrants', { size: 16, weight: 700, fill: '#FFFFFF', font: FB });

  E('rect', { x: -328, y: 106, width: 656, height: 92, rx: 14, fill: 'rgba(251,113,133,0.14)', stroke: '#FB7185', 'stroke-width': 2.5 }, impG);
  T(impG, -306, 140, 'EMOTIONAL LEXIS: **arraigo** (rooted) vs **desarraigo** · **morriña** (homesickness)', { size: 14.2, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(impG, -306, 172, 'To miss someone: **echar de menos** / **extrañar**   (✗ NEVER literal **perder**!)', { size: 15.5, weight: 800, fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 4. Asimilación vs Integración ('integ')
  const intG = ibspbCompare(d.fg,
    { title: '✗ ASIMILACIÓN', col: '#FF6B6B',
      body: '• Demands migrants **renounce language & roots**\n• One-way erasure to blend into host society\n• Loss of **memoria cultural**' },
    { title: '✓ INTEGRACIÓN', col: '#56D69B',
      body: '• **Proceso bidireccional** based on mutual respect\n• Full civic participation in host society\n• Preserves heritage, tongue & identity' },
    { w: 710 });

  // 5. Showpiece: 3-Layer Flashback Time Machine ('timeline')
  const tlG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, tlG);
  T(tlG, 0, -176, '3-LAYER FLASHBACK: PLUSCUAMPERFECTO → INDEFINIDO → IMPERFECTO', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Main timeline bar
  E('line', { x1: -315, y1: 68, x2: 295, y2: 68, stroke: '#94A3B8', 'stroke-width': 3.5 }, tlG);
  E('polygon', { points: '295,60 315,68 295,76', fill: '#94A3B8' }, tlG);

  const layer1 = G(tlG); tr(layer1, -218, -42);
  E('rect', { x: -106, y: -90, width: 212, height: 146, rx: 14, fill: 'rgba(167,139,250,0.18)', stroke: '#A78BFA', 'stroke-width': 3 }, layer1);
  T(layer1, 0, -58, '1. PLUSCUAMPERFECTO', { size: 13.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(layer1, 0, -34, 'Past before past (T − 2)', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(layer1, 0, 2, '«ya **había estudiado**', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(layer1, 0, 26, 'ingeniería en Bogotá»', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: 0, y1: 56, x2: 0, y2: 110, stroke: '#A78BFA', 'stroke-width': 3 }, layer1);
  E('circle', { cx: 0, cy: 110, r: 9, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, layer1);

  const layer2 = G(tlG); tr(layer2, 0, -42);
  E('rect', { x: -96, y: -90, width: 192, height: 146, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 3 }, layer2);
  T(layer2, 0, -58, '2. INDEFINIDO', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(layer2, 0, -34, 'Anchor milestone (T − 1)', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(layer2, 0, 2, '«Lucía **llegó** a', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(layer2, 0, 26, 'Madrid en 2021»', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: 0, y1: 56, x2: 0, y2: 110, stroke: '#FF6B6B', 'stroke-width': 3 }, layer2);
  E('circle', { cx: 0, cy: 110, r: 9, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, layer2);

  const layer3 = G(tlG); tr(layer3, 218, -42);
  E('rect', { x: -106, y: -90, width: 212, height: 146, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, layer3);
  T(layer3, 0, -58, '3. IMPERFECTO', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(layer3, 0, -34, 'Ongoing adaptation', { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(layer3, 0, 2, '«al principio **trabajaba**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(layer3, 0, 26, 'en una cafetería»', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('path', { d: 'M-72,110 Q-54,96 -36,110 T0,110 T36,110 T72,110', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, layer3);

  // Golden Never-Split Rule banner
  E('rect', { x: -326, y: 108, width: 652, height: 84, rx: 14, fill: 'rgba(245,183,49,0.15)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, tlG);
  T(tlG, 0, 140, 'GOLDEN RULE: NEVER split **había** and the participle!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFFFFF' });
  T(tlG, 0, 172, '✓  «**ya había vuelto**» / «**nunca había visto**»    ✗  «había ya vuelto»', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  // 6. REVV MAC PHDD Irregular Participles ('revv')
  const revG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, revG);
  T(revG, 0, -176, 'IRREGULAR PARTICIPLES · REVV MAC PHDD (+ RESUELTO)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const parts = [
    ['R', 'roto', 'romper'], ['E', 'escrito', 'escribir'], ['V', 'visto', 'ver'], ['V', 'vuelto', 'volver'],
    ['M', 'muerto', 'morir'], ['A', 'abierto', 'abrir'], ['C', 'cubierto', 'cubrir'], ['P', 'puesto', 'poner'],
    ['H', 'hecho', 'hacer'], ['D', 'dicho', 'decir'], ['D', 'descubierto', 'descubrir'], ['+', 'resuelto', 'resolver'],
  ];
  const pTiles = parts.map(([ltr, p_, inf], i) => {
    const colI = i % 4, rowI = Math.floor(i / 4);
    const x = -246 + colI * 164, y = -114 + rowI * 72;
    const tg = G(revG); tr(tg, x, y);
    E('rect', { x: -76, y: -28, width: 152, height: 56, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: IBSPB.gold, 'stroke-width': 2 }, tg);
    T(tg, -58, 6, ltr, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(tg, 14, -2, p_, { size: p_.length > 9 ? 13.5 : 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(tg, 14, 18, `(${inf})`, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return tg;
  });

  E('rect', { x: -326, y: 102, width: 652, height: 92, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: IBSPB.teal, 'stroke-width': 2.5 }, revG);
  T(revG, 0, 134, 'Nurse example: «ya **había hecho** todos los trámites, **había vuelto** y nunca **había visto**…»', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(revG, 0, 168, 'Grandparents check: «Antes de emigrar, mis abuelos ya **habían escrito** varias cartas.»', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 7. Temporal Connectors & Register ('connectors')
  const conG = ibspbCard(d.fg,
    '**BAND 10–12 TEMPORAL CONNECTORS & REGISTER:**\n• Immediate sequence: **nada más + infinitivo** (**nada más aterrizar**), **en cuanto + indefinido**\n• Later resolution: **al cabo de tres años**, **con el paso del tiempo**\n• **Diario personal:** 1st-person emotion («sentía una punzada de **morriña**»)\n• **Artículo / informe:** collective analysis («las cifras de **remesas** evidencian…»)',
    { w: 710, size: 20, tab: 'COHESION & REGISTER', tabCol: '#5B21B6', stroke: IBSPB.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pushpull') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('impact') - 0.05, { conf: 'cultura', cast: { cultura: { x: 235, y: 445, s: 0.98, mood: 'neutral' } } })
    .shot(at('integ') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('timeline') - 0.05, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('revv') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('connectors') - 0.05, { conf: 'registro', cast: { registro: { x: 235, y: 445, s: 0.98, mood: 'happy' } } });

  d.pop(trmG, at('terms') + 0.06, end('terms') + 0.2, 780, 385);
  d.pop(ppG, at('pushpull') + 0.06, end('pushpull') + 0.2, 780, 385);
  d.pop(impG, at('impact') + 0.06, end('impact') + 0.2, 780, 385);
  d.pop(intG, at('integ') + 0.06, end('integ') + 0.2, 780, 385);
  d.pop(tlG, at('timeline') + 0.06, end('timeline') + 0.2, 780, 385);
  d.pop(revG, at('revv') + 0.06, end('revv') + 0.2, 780, 385);
  d.pop(conG, at('connectors') + 0.06, end('connectors') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('terms') && t <= end('terms') + 0.3) {
      tCards.forEach((cg, i) => op(cg, P(t, at('terms') + 0.15 + i * 0.45, 0.35, pop)));
    }
    if (t >= at('pushpull') && t <= end('pushpull') + 0.3) {
      brArr.set(P(t, mid('pushpull', 0.25), 0.7, easeOut));
    }
    if (t >= at('timeline') && t <= end('timeline') + 0.3) {
      op(layer1, P(t, mid('timeline', 0.22), 0.4, pop));
      op(layer2, P(t, mid('timeline', 0.45), 0.4, pop));
      op(layer3, P(t, mid('timeline', 0.62), 0.4, pop));
    }
    if (t >= at('revv') && t <= end('revv') + 0.3) {
      pTiles.forEach((tg, i) => op(tg, P(t, at('revv') + 0.15 + i * 0.16, 0.3, pop)));
    }
  };
});
