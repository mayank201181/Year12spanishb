/* Scene 1: 3.1 Arte, cine y reseña cultural (SL).
   Showpiece 1: 5-Spoke Ingenio Humano Innovation Wheel -> Hispanic Art & Cinema Spotlight Gallery ->
   Gaudí Biomimicry Catenary-Arch Blueprint -> Draft A vs Draft B (El laberinto del fauno) ->
   F-A-V-O-R 5-Stage Reseña Bar (20% / 60% / 20%) -> Roma (2018) upgrade -> Evaluative Subjunctive. */
scene('artes', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('sofia'); d.who('modo');

  // 1. Showpiece: 5-Spoke Ingenio Humano Innovation Wheel ('wheel')
  const wheelG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, wheelG);
  T(wheelG, 0, -186, 'THEME 3: INGENIO HUMANO — 5 SUB-TOPICS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ringEl = E('circle', { cx: 0, cy: 14, r: 136, fill: 'none', stroke: 'rgba(251,113,133,0.45)', 'stroke-width': 4, 'stroke-dasharray': '10 8' }, wheelG);
  E('circle', { cx: 0, cy: 14, r: 64, fill: '#311E42', stroke: IBSPB.gold, 'stroke-width': 4 }, wheelG);
  T(wheelG, 0, 6, 'INGENIO', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(wheelG, 0, 26, 'HUMANO', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const spokes = [
    ['Entretenimiento', 'Entertainment', -90, '#FB7185', true],
    ['Expresiones artísticas', 'Artistic expression', -18, '#22C55E', true],
    ['Comunicación y medios', 'Media & networks', 54, '#38BDF8', false],
    ['Tecnología', 'Digital divide & AI', 126, '#A78BFA', false],
    ['Innovación científica', 'Science & breakthroughs', 198, '#F5B731', false],
  ].map(([es, en, deg, col, active]) => {
    const rad = deg * Math.PI / 180;
    const x = Math.cos(rad) * 194, y = 14 + Math.sin(rad) * 124;
    E('line', { x1: Math.cos(rad) * 64, y1: 14 + Math.sin(rad) * 64, x2: x * 0.72, y2: 14 + (y - 14) * 0.72, stroke: col, 'stroke-width': active ? 4 : 2.5, opacity: active ? 1 : 0.65 }, wheelG);
    const ng = G(wheelG); tr(ng, x, y);
    E('rect', { x: -112, y: -30, width: 224, height: 60, rx: 14, fill: active ? 'rgba(34,197,94,0.18)' : 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': active ? 3.5 : 2.5 }, ng);
    T(ng, 0, -4, es, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    T(ng, 0, 18, en, { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return ng;
  });
  T(wheelG, 0, 198, 'Move beyond IGCSE «me gusta el cine» → IB **Band 10–12 evaluation**', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Hispanic Art & Cinema Spotlight Gallery ('pillars')
  const pilG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, pilG);
  T(pilG, 0, -186, 'HISPANIC ART, CINEMA & MUSIC: SOCIAL CRITIQUE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tiles = [
    ['CINE ESPAÑOL Y MEXICANO', '#FB7185', 'rgba(251,113,133,0.12)', -126,
      '• **Pedro Almodóvar** (Volver, Todo sobre mi madre)',
      '• **«Tres Amigos»**: **Cuarón** (Roma), **Del Toro** (Laberinto del fauno), **Iñárritu**'],
    ['MURALISMO Y PINTURA', '#F5B731', 'rgba(245,183,49,0.12)', -6,
      '• **Diego Rivera** & **David Alfaro Siqueiros**: public-wall social art',
      '• **Frida Kahlo** (**la mexicanidad**) · **Pablo Picasso** (**Guernica**)'],
    ['MÚSICA Y STREAMING', '#38BDF8', 'rgba(56,189,248,0.12)', 114,
      '• **Rosalía, Jorge Drexler, Natalia Lafourcade, Bad Bunny**',
      '• Fuse **flamenco, bolero, son jarocho** — pride vs homogenisation'],
  ].map(([head, col, fill, cy, l1, l2]) => {
    const tg = G(pilG); tr(tg, 0, cy);
    E('rect', { x: -326, y: -48, width: 652, height: 96, rx: 14, fill, stroke: col, 'stroke-width': 2.8 }, tg);
    T(tg, -304, -19, head, { size: 17, weight: 800, fill: col });
    T(tg, -304, 10, l1, { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(tg, -304, 34, l2, { size: 14.2, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
    return tg;
  });
  T(pilG, 0, 200, 'Art across the Hispanophone world = **historical memory & cultural identity**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. Gaudí Biomimicry Catenary-Arch Blueprint ('gaudi')
  const gaudiG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, gaudiG);
  T(gaudiG, 0, -180, 'ARQUITECTURA: GAUDÍ, BIOMÍMESIS & DISEÑO 3D', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left blueprint: Hanging catenary chain inverted to arch
  E('rect', { x: -326, y: -144, width: 312, height: 248, rx: 16, fill: 'rgba(20,184,166,0.12)', stroke: '#14B8A6', 'stroke-width': 3 }, gaudiG);
  T(gaudiG, -170, -110, 'LA SAGRADA FAMÍLIA (1883)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  const archPath = E('path', { d: 'M-275,35 Q-170,-115 -65,35', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, gaudiG);
  E('path', { d: 'M-240,35 Q-170,-70 -100,35', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, gaudiG);
  E('line', { x1: -292, y1: 35, x2: -48, y2: 35, stroke: '#94A3B8', 'stroke-width': 3 }, gaudiG);
  T(gaudiG, -170, 64, '**la biomímesis** (organic forms)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gaudiG, -170, 88, '**arcos catenarios** (hanging chains)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#5EEAD4', font: FB });

  // Right card: 21st-century parametric bridge + Luis Barragán + tension
  E('rect', { x: 14, y: -144, width: 312, height: 248, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, gaudiG);
  T(gaudiG, 170, -110, '21ST-CENTURY BRIDGE', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gaudiG, 170, -68, '• **Impresión 3D** & **diseño paramétrico**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gaudiG, 170, -34, '• CNC stone milling realises Gaudí vaults', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(gaudiG, 170, 2, '• Also: **Parc Güell** & **Luis Barragán** (MX)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  E('rect', { x: 34, y: 26, width: 272, height: 62, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#F87171', 'stroke-width': 2 }, gaudiG);
  T(gaudiG, 170, 51, 'IB Tension: patrimonio arquitectónico', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(gaudiG, 170, 73, 'vs masificación turística (Barcelona)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FEE2E2', font: FB });

  T(gaudiG, 0, 168, 'Link 19th-century **biomímesis** + 21st-century **diseño paramétrico** in essays & IO!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Draft A vs Draft B on El laberinto del fauno ('drafts')
  const draftsG = ibspbCompare(d.fg,
    { title: '✗ DRAFT A · IGCSE', col: '#FF6B6B',
      body: '«Vi una película **muy buena** sobre una niña en 1944. Los efectos son **geniales** y el monstruo da miedo.»\n\n• Vague adjectives\n• Zero historical context' },
    { title: '✓ DRAFT B · BAND 10–12', col: '#56D69B',
      body: '«Estrenada en **2006** por **Guillermo del Toro**, entrelaza fantasía oscura y **alegoría de la posguerra franquista**. Aunque el ritmo resulta denso, su **dirección artística deslumbra**.»' },
    { w: 720 });

  // 5. F-A-V-O-R 5-Stage Reseña Bar ('favor')
  const favorG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, favorG);
  T(favorG, 0, -180, 'ANATOMÍA DE UNA RESEÑA: F-A-V-O-R', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Proportion bar (20% / 60% / 20%)
  E('rect', { x: -320, y: -140, width: 128, height: 34, rx: 8, fill: '#0369A1' }, favorG);
  T(favorG, -256, -118, '~20% Sinopsis', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -188, y: -140, width: 376, height: 34, rx: 8, fill: '#15803D' }, favorG);
  T(favorG, 0, -118, '~60% Análisis técnico + Matiz', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 192, y: -140, width: 128, height: 34, rx: 8, fill: '#0F766E' }, favorG);
  T(favorG, 256, -118, '~20% Veredicto', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const favRows = [
    ['F', 'Ficha técnica + titular', 'Author, year, genre + sharp headline', '#FB7185'],
    ['A', 'Argumento breve (~20%)', 'Present tense — NO destripar el final!', '#38BDF8'],
    ['V', 'Valoración técnica (~60%)', 'Guion, fotografía, banda sonora, puesta en escena', '#22C55E'],
    ['O', 'Objeción matizada', 'Balanced critique: «No obstante, peca de…»', '#F5B731'],
    ['R', 'Recomendación (~20%)', 'Verdict + specific target audience', '#14B8A6'],
  ].map(([let_, name, desc, col], i) => {
    const rg = G(favorG); tr(rg, 0, -68 + i * 58);
    E('rect', { x: -320, y: -23, width: 46, height: 46, rx: 10, fill: col }, rg);
    T(rg, -297, 8, let_, { size: 25, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -264, y: -23, width: 584, height: 46, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2 }, rg);
    T(rg, -248, -1, name, { size: 16.5, weight: 800, fill: col });
    T(rg, -248, 18, desc, { size: 14, weight: 700, fill: '#E2E8F0', font: FB });
    return rg;
  });

  // 6. Worked Upgrade: Roma (2018) ('roma')
  const romaG = ibspbCard(d.fg,
    '✗ IGCSE: «Roma es en blanco y negro… es triste pero bonita.»\n\n✓ **BAND 10–12 (Alfonso Cuarón, 2018):**\n«Rodada en un **luminoso blanco y negro**, Roma ofrece un **retrato intimista y desgarrador** de Cleo en la Ciudad de México de 1971. **Si bien su ritmo pausado exige paciencia**, la **fotografía magistral** denuncia las fracturas de clase y género.»',
    { w: 720, size: 20, tab: 'WORKED UPGRADE · ROMA (2018)', tabCol: '#0F766E', stroke: IBSPB.teal, boldFill: '#FFE45C' });

  // 7. Evaluative Spanish & Subjunctive Triggers ('evalsub')
  const evalG = ibspbSteps(d.fg, 'UPGRADING EVALUATIVE SPANISH + SUBJUNCTIVE', [
    ['NO FILLERS', 'Drop **interesante, bueno, genial**!'],
    ['ADJECTIVES', '**cautivador, conmovedor, sobrecogedor**'],
    ['CRITIQUE', 'El desenlace **peca de predecible**'],
    ['SUBJUNTIVO', '**Resulta admirable que** la directora **logre**'],
    ['SUBJUNTIVO', '**Cabe lamentar que** el guion **descuide**…'],
  ], { w: 720, stroke: IBSPB.rose });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pillars') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('gaudi') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('drafts') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('favor') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('roma') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('evalsub') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } });

  d.pop(wheelG, at('wheel') + 0.06, end('wheel') + 0.2, 780, 385);
  d.pop(pilG, at('pillars') + 0.06, end('pillars') + 0.2, 780, 385);
  d.pop(gaudiG, at('gaudi') + 0.06, end('gaudi') + 0.2, 780, 385);
  d.pop(draftsG, at('drafts') + 0.06, end('drafts') + 0.2, 780, 385);
  d.pop(favorG, at('favor') + 0.06, end('favor') + 0.2, 780, 385);
  d.pop(romaG, at('roma') + 0.06, end('roma') + 0.2, 780, 385);
  d.pop(evalG, at('evalsub') + 0.06, end('evalsub') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('wheel') && t <= end('wheel') + 0.3) {
      if (!S.reduce) attr(ringEl, 'stroke-dashoffset', (t * 22) % 36);
      spokes.forEach((ng, i) => op(ng, P(t, at('wheel') + 0.12 + i * 0.32, 0.35, pop)));
    }
    if (t >= at('pillars') && t <= end('pillars') + 0.3) {
      tiles.forEach((tg, i) => op(tg, P(t, at('pillars') + 0.1 + i * 0.6, 0.4, pop)));
    }
    if (t >= at('gaudi') && t <= end('gaudi') + 0.3) {
      const p = P(t, at('gaudi') + 0.2, 1.0, ease);
      attr(archPath, 'd', `M-275,35 Q-170,${lerp(150, -115, p).toFixed(1)} -65,35`);
    }
    if (t >= at('favor') && t <= end('favor') + 0.3) {
      favRows.forEach((rg, i) => op(rg, P(t, at('favor') + 0.15 + i * 0.5, 0.35, pop)));
    }
    if (t >= at('evalsub') && t <= end('evalsub') + 0.4) {
      evalG.step(1 + (t - at('evalsub')) / 1.3);
    }
  };
});
