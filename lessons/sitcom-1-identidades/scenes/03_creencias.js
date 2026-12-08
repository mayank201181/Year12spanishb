/* Scene 3: Creencias, valores y subculturas (SL).
   Newspaper paradox (>80% civil weddings vs Semana Santa / Día de los Muertos) ->
   Showpiece 1: Concentric Identity Rings -> Evolving family structures (Spain 2005, Argentina 2010) ->
   Secularism vs Religious Syncretism -> Tribus urbanas & reclaimed huipiles/polleras ->
   Showpiece 2: Aunque Dual-Mood Toggle Switch + Lejos de -> Opinion polarity (destruya). */
scene('creencias', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('cultura'); d.who('profe_gil'); d.who('sofia'); d.who('modo');

  // 1. Newspaper Paradox ('paradox')
  const parG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, parG);
  T(parG, 0, -180, 'BELIEF vs CULTURAL IDENTITY — NOT A CONTRADICTION!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Headline 1
  E('rect', { x: -324, y: -144, width: 304, height: 170, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, parG);
  T(parG, -172, -110, 'HEADLINE 1 · SPAIN', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(parG, -172, -60, '>80%', { size: 46, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(parG, -172, -22, 'of weddings are now **civil**', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(parG, -172, 8, '→ Declining institucional practice', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Headline 2
  E('rect', { x: 20, y: -144, width: 304, height: 170, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBSPB.gold, 'stroke-width': 3 }, parG);
  T(parG, 172, -110, 'HEADLINE 2 · YOUTH RITUALS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(parG, 172, -68, 'Semana Santa (Sevilla)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(parG, 172, -36, 'Día de los Muertos (Oaxaca)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(parG, 172, 6, '→ Vibrant cultural belonging!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  // Bottom IB takeaway
  E('rect', { x: -324, y: 52, width: 648, height: 132, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, parG);
  T(parG, 0, 92, 'KEY IB DISTINCTION:', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(parG, 0, 126, '**la práctica religiosa institucional** (declining Mass / church weddings)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(parG, 0, 156, '≠  **el patrimonio cultural y comunitario** (festivals & shared solidarity)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. Showpiece: Concentric Identity Rings ('rings')
  const ringsG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, ringsG);
  T(ringsG, 0, -182, 'CAPAS DE LA IDENTIDAD: HEREDADO vs ELEGIDO', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rOuter = G(ringsG); tr(rOuter, 0, 14);
  E('ellipse', { cx: 0, cy: 0, rx: 318, ry: 168, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3.5 }, rOuter);
  T(rOuter, 0, -132, 'SUBCULTURAS Y SOCIEDAD', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rOuter, 0, 140, 'Tribus urbanas · Música · Moda', { size: 15, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  const rMid = G(ringsG); tr(rMid, 0, 14);
  E('ellipse', { cx: 0, cy: 0, rx: 224, ry: 108, fill: 'rgba(20,184,166,0.18)', stroke: '#14B8A6', 'stroke-width': 3.5 }, rMid);
  T(rMid, 0, -76, 'FAMILIA Y CREENCIAS', { size: 16, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(rMid, 0, 82, 'Familismo · Sincretismo · Laicismo', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CCFBF1', font: FB });

  const rIn = G(ringsG); tr(rIn, 0, 14);
  E('ellipse', { cx: 0, cy: 0, rx: 108, ry: 48, fill: '#311E42', stroke: '#A78BFA', 'stroke-width': 4 }, rIn);
  T(rIn, 0, -4, 'YO / INDIVIDUO', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rIn, 0, 18, 'Ética y autoexpresión', { size: 13.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });

  // 3. Evolving Families & Familismo ('familia')
  const famG = ibspbCompare(d.fg,
    { title: 'FAMILIAS DIVERSAS', col: '#38BDF8',
      body: '• **Monoparentales** & **reconstituidas**\n• **Homoparentales** (Equal marriage: **Spain 2005**, **Argentina 2010**)\n• **Familias elegidas** across Spain & Latin America' },
    { title: 'EL FAMILISMO ENDURES', col: '#FFE45C',
      body: '• Strong intergenerational solidarity (**los abuelos** providing childcare)\n• **La emancipación tardía** in Spain due to **encarecimiento de la vivienda** & **paro juvenil**' },
    { w: 720 });

  // 4. Secularism vs Syncretism Regional Contrast ('sincretismo')
  const sinG = ibspbCompare(d.fg,
    { title: 'LAICISMO / SECULARIZACIÓN', col: '#7DD3FC',
      body: '• Prominent in **Uruguay** (secular >1 century) & **Spain**\n• Fewer youth attend weekly Mass (**la misa**)\n• Cultural festivals (**Reyes Magos, Semana Santa**) still unite communities' },
    { title: 'EL SINCRETISMO RELIGIOSO', col: '#56D69B',
      body: '• Fusion of Catholic, indigenous & Afro-descendant traditions:\n• **Día de los Muertos** (Mexico) · **La Pachamama** (Andes) · **La santería** (Cuba)\n• + Growing **evangelical Protestantism**' },
    { w: 720 });

  // 5. Tribus Urbanas & Reclaimed Textiles ('tribus')
  const tribG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, tribG);
  T(tribG, 0, -174, 'LAS TRIBUS URBANAS, MÚSICA Y MODA', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tRows = [
    ['1980s SPAIN', 'La Movida Madrileña — post-Franco artistic liberation', '#FB7185', -106],
    ['URBAN MUSIC', 'Reguetón · Trap latino · Rap consciente · Indie español', '#38BDF8', -30],
    ['ETHICAL STYLE', 'Veganismo · Moda sostenible / ropa vintage vs moda rápida', '#56D69B', 46],
    ['RECLAIMED HERITAGE', 'Huipiles (MX/GT) & Polleras (BO) vs apropiación cultural', '#F5B731', 122],
  ].map(([tag, desc, col, yy]) => {
    const rg = G(tribG); tr(rg, 0, yy);
    E('rect', { x: -326, y: -28, width: 652, height: 58, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -316, y: -19, width: 174, height: 40, rx: 9, fill: col }, rg);
    T(rg, -229, 7, tag, { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(rg, -126, 6, desc, { size: 14.8, weight: 700, fill: '#FFFFFF', font: FB });
    return rg;
  });

  // 6. Showpiece: Aunque Dual-Mood Toggle Switch + Lejos de ('aunque')
  const aunG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, aunG);
  T(aunG, 0, -180, 'AUNQUE DUAL-MOOD SWITCH + STEREOTYPE BUSTER', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated Toggle Pill
  E('rect', { x: -130, y: -150, width: 260, height: 48, rx: 24, fill: '#0F172A', stroke: IBSPB.gold, 'stroke-width': 3 }, aunG);
  const knob = E('rect', { x: -124, y: -144, width: 124, height: 36, rx: 18, fill: '#38BDF8' }, aunG);
  T(aunG, -62, -120, 'FACT (Ind.)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(aunG, 62, -120, 'EVEN IF (Subj.)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const aunInd = G(aunG); tr(aunInd, -166, -12);
  E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, aunInd);
  T(aunInd, 0, -42, 'AUNQUE + INDICATIVO', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(aunInd, 0, -14, 'Known real fact ("although")', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(aunInd, 0, 18, '«Aunque **existen** brechas', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(aunInd, 0, 44, 'estéticas entre padres e hijos…»', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const aunSub = G(aunG); tr(aunSub, 166, -12);
  E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 3 }, aunSub);
  T(aunSub, 0, -42, 'AUNQUE + SUBJUNTIVO', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(aunSub, 0, -14, 'Hypothetical ("even if")', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(aunSub, 0, 18, '«Aunque una familia **no comprenda**', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(aunSub, 0, 44, 'plenamente una tribu urbana…»', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Lejos de C1 frame
  E('rect', { x: -324, y: 88, width: 648, height: 96, rx: 16, fill: 'rgba(245,183,49,0.14)', stroke: IBSPB.gold, 'stroke-width': 3 }, aunG);
  T(aunG, 0, 122, 'C1 STEREOTYPE BUSTER:  **Lejos de + infinitivo**', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(aunG, 0, 156, '«Lejos de destruir la familia, las subculturas suelen ofrecer pertenencia.»', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  // 7. Opinion Polarity (creer / destruir -> destruya) ('creer')
  const crG = ibspbCard(d.fg,
    '**OPINION POLARITY (Creer / Considerar / Pensar)**\n• Affirmative → **Indicativo**: Creo que la familia **evoluciona**.\n• Negated → **Subjuntivo**: «No creo que la secularización **destruya** la solidaridad comunitaria.»\n• Rule: **-uir** verbs add **-y-** in present stem (**destruyo → destruya**)!',
    { w: 716, size: 22, tab: 'WORKED CHECK · -UIR SUBJUNCTIVE', tabCol: '#0F766E', stroke: IBSPB.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('rings') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('familia') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('sincretismo') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('tribus') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('aunque') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('creer') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(parG, at('paradox') + 0.06, end('paradox') + 0.2, 780, 385);
  d.pop(ringsG, at('rings') + 0.06, end('rings') + 0.2, 780, 385);
  d.pop(famG, at('familia') + 0.06, end('familia') + 0.2, 780, 385);
  d.pop(sinG, at('sincretismo') + 0.06, end('sincretismo') + 0.2, 780, 385);
  d.pop(tribG, at('tribus') + 0.06, end('tribus') + 0.2, 780, 385);
  d.pop(aunG, at('aunque') + 0.06, end('aunque') + 0.2, 780, 385);
  d.pop(crG, at('creer') + 0.06, end('creer') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('rings') && t <= end('rings') + 0.3) {
      const p1 = P(t, at('rings') + 0.15, 0.45, pop);
      const p2 = P(t, at('rings') + 0.65, 0.45, pop);
      const p3 = P(t, at('rings') + 1.15, 0.45, pop);
      tr(rIn, 0, 14, Math.max(0.01, 0.7 + 0.3 * p1));
      op(rMid, p2); tr(rMid, 0, 14, Math.max(0.01, 0.8 + 0.2 * p2));
      op(rOuter, p3); tr(rOuter, 0, 14, Math.max(0.01, 0.85 + 0.15 * p3));
    }
    if (t >= at('tribus') && t <= end('tribus') + 0.3) {
      tRows.forEach((rg, i) => op(rg, P(t, at('tribus') + 0.2 + i * 0.65, 0.4, pop)));
    }
    if (t >= at('aunque') && t <= end('aunque') + 0.3) {
      const sw = P(t, mid('aunque', 0.42), 0.55, ease);
      attr(knob, 'x', lerp(-124, 0, sw));
      knob.setAttribute('fill', sw < 0.5 ? '#38BDF8' : '#22C55E');
      op(aunInd, 0.55 + 0.45 * (1 - sw));
      op(aunSub, 0.55 + 0.45 * sw);
    }
  };
});
