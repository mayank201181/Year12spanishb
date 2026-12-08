/* Scene 3: 2.3 Costumbres, tradiciones y ritos de paso (SL).
   Covers busting false equivalents ("Mexican Halloween"), Showpiece R-V-T Cultural Analysis Triangle
   (20% Ritual -> 40% Valor -> 40% Tensión), 5 Hispanic traditions (Día de los Muertos, La quinceañera,
   Las Fallas, Semana Santa, La sobremesa), Soler & Pasiva Refleja Grammar Console, and IO Comparison Frame. */
scene('cultura', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('cultura'); d.who('profe_gil'); d.who('sofia'); d.who('modo'); d.who('registro');

  // 1. False Equivalents Myth-Buster ('myth')
  const mythG = ibspbCompare(d.fg,
    { title: '✗ STEREOTYPES', col: '#FF6B6B',
      body: '• Calling **Día de los Muertos** «el Halloween mexicano»\n• Calling **la sobremesa** «talking after lunch»\n• Erases deep **valores culturales**!' },
    { title: '✓ CULTURAL DEPTH', col: '#56D69B',
      body: '• **Día de los Muertos**: joyful **memoria colectiva** & Mesoamerican + Catholic fusion\n• **La sobremesa**: **tiempo relacional** valuing human connection over clock speed' },
    { w: 710 });

  // 2. Showpiece: R-V-T Cultural Analysis Triangle ('triangle')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, triG);
  T(triG, 0, -176, 'THE R-V-T CULTURAL ANALYSIS TRIANGLE (IO & PAPER 1)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Connecting triangle lines
  E('line', { x1: -75, y1: -64, x2: -170, y2: 24, stroke: IBSPB.gold, 'stroke-width': 3 }, triG);
  E('line', { x1: 75, y1: -64, x2: 170, y2: 24, stroke: IBSPB.gold, 'stroke-width': 3 }, triG);
  E('line', { x1: -24, y1: 96, x2: 24, y2: 96, stroke: IBSPB.gold, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, triG);

  const l1 = G(triG); tr(l1, 0, -104);
  E('rect', { x: -206, y: -40, width: 412, height: 80, rx: 14, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3 }, l1);
  T(l1, 0, -8, '1. RITUAL (20% · Qué se hace)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(l1, 0, 22, 'Ofrendas · Ninots · Vals · Alfombras · Sobremesa', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const l2 = G(triG); tr(l2, -168, 96);
  E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(34,197,94,0.15)', stroke: '#56D69B', 'stroke-width': 3 }, l2);
  T(l2, 0, -40, '2. VALOR (40% · Por qué)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(l2, 0, -6, '• Memoria colectiva y familia', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(l2, 0, 22, '• Sátira cívica y pertenencia', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(l2, 0, 50, '• Tiempo relacional compartido', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  const l3 = G(triG); tr(l3, 168, 96);
  E('rect', { x: -158, y: -74, width: 316, height: 148, rx: 14, fill: 'rgba(239,68,68,0.15)', stroke: '#FF6B6B', 'stroke-width': 3 }, l3);
  T(l3, 0, -40, '3. TENSIÓN (40% · Debate IB)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(l3, 0, -6, '• Preservación vs **mercantilización**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(l3, 0, 22, '• Roles de género y coste', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(l3, 0, 50, '• Turismo masivo y pantallas', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(triG, 0, 194, 'Top-band IB answers connect visible ritual → deep value → contemporary tension!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Día de los Muertos & La quinceañera ('muertos')
  const muerG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, muerG);
  T(muerG, 0, -176, 'TRADICIONES Y RITOS DE PASO (1 / 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -144, width: 656, height: 152, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, muerG);
  T(muerG, -310, -110, 'DÍA DE LOS MUERTOS · 1–2 Nov · México (Oaxaca, Michoacán · UNESCO 2008)', { size: 15.5, weight: 800, fill: '#FFE45C' });
  T(muerG, -310, -78, '• **Ritual:** **ofrendas**, **cempasúchil**, **pan de muerto**, **calaveras literarias**', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(muerG, -310, -50, '• **Valor:** **memoria colectiva** & continuity (Mesoamerican + Catholic roots)', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(muerG, -310, -22, '• **Tensión:** Fame (Coco) vs **mercantilización** & intrusive photos at **veladas**', { size: 14, weight: 700, fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -328, y: 26, width: 656, height: 166, rx: 16, fill: 'rgba(251,113,133,0.12)', stroke: '#FB7185', 'stroke-width': 2.5 }, muerG);
  T(muerG, -310, 60, 'LA QUINCEAÑERA · México, Colombia, Perú, Caribe & diáspora latina', { size: 15.5, weight: 800, fill: '#FB7185' });
  T(muerG, -310, 92, '• **Ritual:** 15th-birthday **misa**, **vals**, **cambio de zapatillas**, **padrinos**', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(muerG, -310, 120, '• **Valor:** Transition to young adulthood & shared family solidarity', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(muerG, -310, 148, '• **Tensión:** Gender norms & **endeudamiento** vs modern choices (e.g. travel)', { size: 14.5, weight: 700, fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 4. Las Fallas & Semana Santa ('fallas')
  const falG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, falG);
  T(falG, 0, -176, 'TRADICIONES Y RITOS DE PASO (2 / 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -328, y: -144, width: 656, height: 156, rx: 16, fill: 'rgba(251,113,133,0.12)', stroke: '#FB7185', 'stroke-width': 2.5 }, falG);
  T(falG, -310, -110, 'LAS FALLAS · 15–19 Mar · Valencia, España (UNESCO 2016)', { size: 16, weight: 800, fill: '#FFE45C' });
  T(falG, -310, -78, '• **Ritual:** Satirical **ninots**, **mascletà** fireworks, burning in **la Cremà**', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(falG, -310, -50, '• **Valor:** **Sátira social y política**, **comisiones falleras**, renewal by fire', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(falG, -310, -22, '• **Tensión:** Urban smoke & noise sustainability vs **Patrimonio Inmaterial**', { size: 14.5, weight: 700, fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -328, y: 30, width: 656, height: 162, rx: 16, fill: 'rgba(167,139,250,0.12)', stroke: '#A78BFA', 'stroke-width': 2.5 }, falG);
  T(falG, -310, 64, 'SEMANA SANTA · Andalucía (Sevilla, Málaga), Castilla & Antigua Guatemala', { size: 14.2, weight: 800, fill: '#C4B5FD' });
  T(falG, -310, 96, '• **Ritual:** **Cofradías**, **pasos**, **nazarenos**, **saetas**, **alfombras de aserrín**', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(falG, -310, 124, '• **Valor:** Devotion, artistic craft & collective discipline in secular times', { size: 14.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(falG, -310, 152, '• **Tensión:** Cultural identity vs religious belief; tourism saturation', { size: 14.5, weight: 700, fill: '#FCA5A5', font: FB });

  // 5. La sobremesa ('sobremesa')
  const sobG = ibspbCard(d.fg,
    '**LA SOBREMESA (ESPAÑA Y AMÉRICA LATINA)**\n• **Ritual:** Lingering after a shared meal over **café**, **mate**, or **infusiones**\n• **Valor:** **Tiempo relacional** (human connection above clock efficiency) & **cohesión familiar**\n• **Tensión:** Threatened by smartphones (**pantallas**), urban work pace & restaurant turnover',
    { w: 705, size: 21.5, tab: 'EVERYDAY CUSTOM', tabCol: '#0F766E', stroke: IBSPB.teal, boldFill: '#FFE45C' });

  // 6. Showpiece: Soler & Pasiva Refleja Grammar Console ('grammar')
  const grmG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, grmG);
  T(grmG, 0, -176, 'DESCRIBING CUSTOMS · SOLER & PASIVA REFLEJA', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const solBox = G(grmG); tr(solBox, 0, -76);
  E('rect', { x: -328, y: -64, width: 656, height: 128, rx: 14, fill: 'rgba(251,113,133,0.12)', stroke: '#FB7185', 'stroke-width': 2.5 }, solBox);
  T(solBox, -306, -32, '1. DEFECTIVE VERB SOLER + INFINITIVO (USED TO)', { size: 17, weight: 800, fill: '#FFE45C' });
  T(solBox, -306, 0, '✗  «Los artesanos **solieron** construir…»  (Illegal! And NEVER use **usar**!)', { size: 15.5, weight: 700, fill: '#FCA5A5', boldFill: '#FFFFFF', font: FB });
  T(solBox, -306, 32, '✓  Present **suelo** · Imperfect **solían** construir  (Single year: **construyeron**)', { size: 16, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const pasBox = G(grmG); tr(pasBox, 0, 80);
  E('rect', { x: -328, y: -70, width: 656, height: 140, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pasBox);
  T(pasBox, -310, -38, '2. PASIVA REFLEJA (SE + VERB MATCHES NOUN NUMBER!)', { size: 16.5, weight: 800, fill: '#38BDF8' });
  T(pasBox, -310, -6, '• Singular: «**se prepara** el pan de muerto» · Impersonal: **se honra a** los difuntos', { size: 14.2, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(pasBox, -310, 26, '• Plural: «**se queman** cientos de ninots» · «**se celebran** las quinceañeras»', { size: 14.5, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(pasBox, -310, 54, '✗  NEVER «se quema cientos de ninots»!', { size: 14.5, weight: 700, fill: '#FCA5A5', font: FB });

  // 7. IO Intercultural Comparison Frame ('ioframe')
  const ioG = ibspbCard(d.fg,
    '**IO INTERCULTURAL COMPARISON FRAME:**\n«**Mientras que** el **Día de los Muertos** concibe el recuerdo como un reencuentro festivo lleno de color, el festival **Qingming** en Asia Oriental adopta un tono más solemne. **No obstante, ambas comparten** la **memoria intergeneracional** frente al ritmo urbano.»',
    { w: 710, size: 20, tab: 'INDIVIDUAL ORAL TEMPLATE', tabCol: '#5B21B6', stroke: IBSPB.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('triangle') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('muertos') - 0.05, { conf: 'cultura', cast: { cultura: { x: 235, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('fallas') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('sobremesa') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('grammar') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('ioframe') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(mythG, at('myth') + 0.06, end('myth') + 0.2, 780, 385);
  d.pop(triG, at('triangle') + 0.06, end('triangle') + 0.2, 780, 385);
  d.pop(muerG, at('muertos') + 0.06, end('muertos') + 0.2, 780, 385);
  d.pop(falG, at('fallas') + 0.06, end('fallas') + 0.2, 780, 385);
  d.pop(sobG, at('sobremesa') + 0.06, end('sobremesa') + 0.2, 780, 385);
  d.pop(grmG, at('grammar') + 0.06, end('grammar') + 0.2, 780, 385);
  d.pop(ioG, at('ioframe') + 0.06, end('ioframe') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('triangle') && t <= end('triangle') + 0.3) {
      op(l1, P(t, at('triangle') + 0.2, 0.4, pop));
      op(l2, P(t, mid('triangle', 0.32), 0.4, pop));
      op(l3, P(t, mid('triangle', 0.6), 0.4, pop));
    }
    if (t >= at('grammar') && t <= end('grammar') + 0.3) {
      op(solBox, P(t, at('grammar') + 0.2, 0.4, pop));
      op(pasBox, P(t, mid('grammar', 0.42), 0.4, pop));
    }
  };
});
