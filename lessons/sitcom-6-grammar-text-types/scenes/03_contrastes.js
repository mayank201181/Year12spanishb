/* Scene 3: Por/Para, Ser/Estar, Past & Perífrasis (SL).
   Showpiece: Animated POR <- vs PARA -> Directional Compass -> Discovery pair & worked 3-error debug ->
   Ser vs Estar 7-Adjective Meaning-Flip Grid -> Event=SER vs Building=ESTAR & Action Passive vs State ->
   Narrative Past Trio + 4 Preterite Meaning Shifts -> Perífrasis verbales -> Pasiva refleja vs Se impersonal. */
scene('contrastes', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('sofia'); d.who('registro'); d.who('modo');

  // 1. Showpiece: POR <- vs PARA -> Directional Compass ('porpara')
  const ppG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, ppG);
  T(ppG, 0, -186, 'DIRECTIONAL COMPASS: POR ←  vs  PARA →', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated compass arrows at top
  const arrL = arrow(ppG, -24, -142, -290, -142, { color: '#FB923C', width: 6, head: 15 });
  const arrR = arrow(ppG, 24, -142, 290, -142, { color: '#14B8A6', width: 6, head: 15 });
  E('circle', { cx: 0, cy: -142, r: 22, fill: '#1E293B', stroke: IBSPB.gold, 'stroke-width': 3 }, ppG);
  T(ppG, 0, -135, 'FOR', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // POR column
  E('rect', { x: -328, y: -108, width: 316, height: 308, rx: 16, fill: 'rgba(251,146,60,0.14)', stroke: '#FB923C', 'stroke-width': 3 }, ppG);
  T(ppG, -170, -76, 'POR ← CAUSE / THROUGH', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDBA74' });
  const porItems = [
    '• **Cause:** por la contaminación',
    '• **Price / Exchange:** por 20 €',
    '• **Duration:** por dos años / la noche',
    '• **Through:** por el casco antiguo',
    '• **Means / Agent:** por correo · por Lorca',
  ];
  porItems.forEach((ln, i) => T(ppG, -310, -34 + i * 44, ln, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FDBA74', font: FB }));

  // PARA column
  E('rect', { x: 12, y: -108, width: 316, height: 308, rx: 16, fill: 'rgba(20,184,166,0.14)', stroke: '#14B8A6', 'stroke-width': 3 }, ppG);
  T(ppG, 170, -76, 'PARA → GOAL / TARGET', { size: 17.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  const paraItems = [
    '• **Purpose (+inf.):** para reducir residuos',
    '• **Recipient:** para el alcalde',
    '• **Deadline:** para el viernes',
    '• **Destination:** sale para Sevilla',
    '• **Opinion / Job:** para mí · para una ONG',
  ];
  paraItems.forEach((ln, i) => T(ppG, 30, -34 + i * 44, ln, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#5EEAD4', font: FB }));

  // 2. Discovery Pair + 3-Error Debug ('poridioms')
  const dbgG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, dbgG);
  T(dbgG, 0, -180, 'POR / PARA MEANING FLIP & LIVE DRAFT DEBUG', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Discovery pair bar
  E('rect', { x: -326, y: -150, width: 652, height: 74, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2.5 }, dbgG);
  T(dbgG, 0, -118, 'Compré el libro **por** mi hermana (on her behalf)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FDBA74', font: FB });
  T(dbgG, 0, -90, 'vs  Compré el libro **para** mi hermana (a gift for her!)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#5EEAD4', font: FB });

  // Wrong draft + strike
  E('rect', { x: -326, y: -56, width: 652, height: 82, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, dbgG);
  T(dbgG, -304, -26, '✗  3 ERRORS:', { size: 15, weight: 800, fill: '#FCA5A5' });
  T(dbgG, -304, 8, '«La conferencia **está** en el auditorio; entregar **por** el lunes **para** la causa.»', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FF6B6B', font: FB });
  const strk = strike(dbgG, -304, 2, 290, '#EF4444');

  // Fixed draft
  const fixBox = G(dbgG); tr(fixBox, 0, 108);
  E('rect', { x: -326, y: -62, width: 652, height: 148, rx: 16, fill: 'rgba(34,197,94,0.16)', stroke: '#22C55E', 'stroke-width': 3 }, fixBox);
  T(fixBox, -304, -30, '✓  BAND 11 FIX:', { size: 16, weight: 800, fill: '#56D69B' });
  T(fixBox, -304, 2, '«La conferencia **es** en el auditorio (event = ser); entregar la propuesta', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(fixBox, -304, 30, '**para** el lunes (deadline!) **por** el bien del medio ambiente (motive!).»', { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fixBox, -304, 66, 'Idioms: **por lo tanto** · **por supuesto** · **por si acaso** · **para colmo**', { size: 15, weight: 700, fill: '#CBD5E1', boldFill: '#5EEAD4', font: FB });

  // 3. Ser vs Estar 7-Adjective Meaning-Flip Grid ('serestar')
  const seG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, seG);
  T(seG, 0, -186, 'SER vs ESTAR · 7 MEANING-SHIFTING ADJECTIVES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(seG, -225, -150, 'ADJECTIVE', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(seG, -10, -150, 'SER (Inherent)', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(seG, 215, -150, 'ESTAR (State / Cond.)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const adjs = [
    ['listo/a', 'clever, sharp', 'ready (¿estás listo?)'],
    ['aburrido/a', 'boring (charla)', 'bored (alumnos)'],
    ['rico/a', 'wealthy', 'delicious (paella)'],
    ['seguro/a', 'safe (barrio)', 'certain (estoy seguro)'],
    ['verde', 'green in colour', 'unripe / inexperienced'],
    ['malo / bueno', 'evil / kind person', 'ill / tasty or recovered'],
    ['orgulloso/a', 'arrogant, conceited', 'proud of (mi comunidad)'],
  ].map(([adj, ser, est], i) => {
    const yy = -114 + i * 48, rg = G(seG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -20, width: 656, height: 42, rx: 9, fill: i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(167,139,250,0.10)' }, rg);
    T(rg, -225, 6, adj, { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -10, 6, ser, { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    T(rg, 215, 6, est, { size: 15.5, weight: 700, anchor: 'middle', fill: '#BBF7D0', font: FB });
    return rg;
  });
  seG.step = n => adjs.forEach((rg, i) => op(rg, clamp(n - i)));

  // 4. Events vs Physical Location + Passive vs State ('events')
  const evG = ibspbCompare(d.fg,
    { title: 'SER · EVENTS & PASSIVE', col: '#38BDF8',
      body: '• **Where/when an EVENT happens:**\n  La ceremonia **es** en el salón de actos a las siete.\n\n• **Action Passive (process):**\n  La ley **fue aprobada** por el parlamento.' },
    { title: 'ESTAR · PLACES & STATE', col: '#56D69B',
      body: '• **Physical building location:**\n  El Museo del Prado **está** en Madrid.\n\n• **Resultant State (outcome):**\n  La ley ya **está aprobada**.' },
    { w: 724 });

  // 5. Narrative Past Trio + Preterite Meaning Shifts ('past')
  const pastG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, pastG);
  T(pastG, 0, -180, 'NARRATIVE PAST TENSES & PRETERITE MEANING SHIFTS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const trio = [
    ['PRETERITE', 'Completed plot events\nLlegué, presenté, ganamos', '#FB7185', -222],
    ['IMPERFECTO', 'Ongoing backdrop / habit\nMientras caminábamos…', '#38BDF8', 0],
    ['PLUSCUAMP.', 'Past before the past\nEl tren ya había salido', '#56D69B', 222],
  ];
  trio.forEach(([hd, desc, col, cx]) => {
    E('rect', { x: cx - 103, y: -146, width: 206, height: 118, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, pastG);
    T(pastG, cx, -114, hd, { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(pastG, cx, -82, desc, { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB, lh: 24 });
  });

  T(pastG, 0, 8, '4 VERBS THAT SHIFT MEANING IN THE PRETERITE:', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const shRows = [
    ['supe', 'I found out (vs sabía = knew)', -164, 58],
    ['conocí', 'I met (vs conocía = knew)', 164, 58],
    ['pude / no pude', 'managed / failed to', -164, 134],
    ['quise / no quise', 'tried / refused to', 164, 134],
  ].map(([vb, en, cx, yy]) => {
    const sg = G(pastG); tr(sg, cx, yy);
    E('rect', { x: -154, y: -28, width: 308, height: 58, rx: 12, fill: 'rgba(244,63,94,0.16)', stroke: IBSPB.rose, 'stroke-width': 2 }, sg);
    T(sg, 0, -4, vb, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(sg, 0, 19, en, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    return sg;
  });

  // 6. Perífrasis verbales ('perifrasis')
  const periG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, periG);
  T(periG, 0, -174, 'BAND 10–12 PERÍFRASIS VERBALES (NO CALQUES!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const periRows = [
    ['llevar + ger.', '**Llevamos** cuatro años **organizando** este festival.', -108],
    ['acabar de', '**Acabamos de publicar** los resultados. (just did)', -24],
    ['volver a', 'No debemos **volver a cometer** el error. (again)', 60],
    ['dejar de', 'Muchos han **dejado de leer** prensa. (stopped)', 144],
  ].map(([tag, desc, yy]) => {
    const rg = G(periG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -26, width: 148, height: 52, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBSPB.gold, 'stroke-width': 2 }, rg);
    T(rg, -254, 6, tag, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -162, 6, desc, { size: 17, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });
  periG.step = n => periRows.forEach((rg, i) => op(rg, clamp(n - i)));

  // 7. Pasiva Refleja vs Se Impersonal ('seconst')
  const se2G = ibspbCompare(d.fg,
    { title: 'PASIVA REFLEJA (AGREES!)', col: '#56D69B',
      body: 'Verb matches **plural patient noun**:\n\n• **Se venden** productos ecológicos.\n• **Se necesitan** voluntarios.\n\n(Plural noun → plural 3rd-person verb!)' },
    { title: 'SE IMPERSONAL (SINGULAR!)', col: '#FFE45C',
      body: 'Always **3rd-person singular** ("one / people"):\n\n• **Se vive** bien en esta ciudad.\n• **Se prohíbe** fumar.\n• **Se respeta** a los mayores.' },
    { w: 724 });

  d.shot(0, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('poridioms') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('serestar') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('events') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 240, y: 455, s: 0.98, mood: 'happy' } } })
    .shot(at('past') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('perifrasis') - 0.05, { conf: 'registro', cast: { registro: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('seconst') - 0.05, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.96, mood: 'smug' } } });

  d.pop(ppG, at('porpara') + 0.06, end('porpara') + 0.2, 780, 385);
  d.pop(dbgG, at('poridioms') + 0.06, end('poridioms') + 0.2, 780, 385);
  d.pop(seG, at('serestar') + 0.06, end('serestar') + 0.2, 780, 385);
  d.pop(evG, at('events') + 0.06, end('events') + 0.2, 780, 385);
  d.pop(pastG, at('past') + 0.06, end('past') + 0.2, 780, 385);
  d.pop(periG, at('perifrasis') + 0.06, end('perifrasis') + 0.2, 780, 385);
  d.pop(se2G, at('seconst') + 0.06, end('seconst') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('porpara') && t <= end('porpara') + 0.3) {
      arrL.set(P(t, at('porpara') + 0.3, 0.55, easeOut));
      arrR.set(P(t, mid('porpara', 0.42), 0.55, easeOut));
    }
    if (t >= at('poridioms') && t <= end('poridioms') + 0.3) {
      strk.set(P(t, mid('poridioms', 0.25), 0.55, ease));
      op(fixBox, P(t, mid('poridioms', 0.36), 0.42, pop));
    }
    if (t >= at('serestar') && t <= end('serestar') + 0.3) {
      seG.step(1 + (t - at('serestar')) / 0.85);
    }
    if (t >= at('past') && t <= end('past') + 0.3) {
      shRows.forEach((sg, i) => op(sg, P(t, mid('past', 0.48) + i * 0.28, 0.3, pop)));
    }
    if (t >= at('perifrasis') && t <= end('perifrasis') + 0.3) {
      periG.step(1 + (t - at('perifrasis')) / 1.4);
    }
  };
});
