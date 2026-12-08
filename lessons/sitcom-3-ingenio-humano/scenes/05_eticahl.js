/* Scene 5: 3.4 [HL] Ética de IA, sesgo y censura (HL).
   Algorithmic Bias & Proyecto ALIA / MarIA -> Copyright vs Support Debate ->
   Historical vs Contemporary Artistic Censorship -> Showpiece 5: [HL] Media Framing Triad ->
   T-E-S-T Bias Lens -> Worked Paper 2 «limpieza rutinaria» Dissection ->
   C1 Concessive & De ahí que + Subjunctive Engine. */
scene('eticahl', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('sofia'); d.who('modo');

  // 1. [HL] Algorithmic Bias & Proyecto ALIA / MarIA ('bias')
  const biasG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, biasG);
  T(biasG, 0, -180, '[HL] EL SESGO ALGORÍTMICO & PROYECTO ALIA / MarIA', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: English-centric bias
  E('rect', { x: -326, y: -140, width: 308, height: 244, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.8 }, biasG);
  T(biasG, -172, -104, 'ENGLISH-HEAVY CORPORA', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(biasG, -172, -62, '• Anglicisms override Hispanic varieties', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(biasG, -172, -26, '• Under-represents indigenous tongues:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(biasG, -172, 4, '**quechua · náhuatl · guaraní**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(biasG, -172, 42, '• Reinforces gender & social bias', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(biasG, -172, 76, '→ **sesgo cultural y lingüístico**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  // Right: Proyecto ALIA / MarIA solution
  E('rect', { x: 18, y: -140, width: 308, height: 244, rx: 16, fill: 'rgba(34,197,94,0.12)', stroke: '#22C55E', 'stroke-width': 2.8 }, biasG);
  T(biasG, 172, -104, 'PROYECTO ALIA / MarIA', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(biasG, 172, -62, '• Barcelona Supercomputing Center', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(biasG, 172, -30, '  + supported by the **RAE**', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(biasG, 172, 10, '• Open, audited pan-Hispanic AI:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(biasG, 172, 40, '**español · catalán · euskera · gallego**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', boldFill: '#5EEAD4' });
  T(biasG, 172, 76, '→ Protects **equidad lingüística**!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  T(biasG, 0, 168, 'HL Paper 1 (**450–600 words**) & HL IO Part 3: anchor ethics in concrete initiatives!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. [HL] Copyright & Human Creativity ('copyright')
  const copyG = ibspbCompare(d.fg,
    { title: 'AI AS SUPPORT TOOL', col: '#38BDF8',
      body: '• **Herramienta de apoyo** (not replacement)\n• Democratises prototyping\n• Aids accessibility: subtitling & audio description' },
    { title: 'ETHICAL COUNTER-CASE', col: '#FB7185',
      body: '• Unconsented scraping violates **derechos de autor / propiedad intelectual**\n• Fuels **precariedad laboral creativa**\n• Replaces **la vivencia humana** with statistical imitation' },
    { w: 720 });

  // 3. [HL] Artistic Censorship Past & Present ('censura')
  const cenG = ibspbCompare(d.fg,
    { title: 'STATE CENSORSHIP', col: '#F5B731',
      body: '• **Franco (1939–1975)** & Southern Cone dictatorships (Argentina, Chile, Uruguay)\n• Resisted via **metaphor, allegory & exile**:\n• El espíritu de la colmena · La casa de los espíritus · Del Toro' },
    { title: 'MODERN CENSORSHIP', col: '#A78BFA',
      body: '• **La moderación opaca** (shadow-banning)\n• **La autocensura** amid **la cultura de la cancelación**\n• Streaming algorithms penalising politically uncomfortable art' },
    { w: 720 });

  // 4. Showpiece 5: [HL] Media Framing Triad ('triad')
  const triadG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, triadG);
  T(triadG, 0, -188, '[HL] UN MISMO HECHO, TRES ENCUADRES (FRAMING)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top Fact Box
  E('rect', { x: -275, y: -156, width: 550, height: 48, rx: 12, fill: 'rgba(255,255,255,0.1)', stroke: '#CBD5E1', 'stroke-width': 2 }, triadG);
  T(triadG, 0, -125, 'HECHO: Una editorial sustituye a 12 traductores por IA', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 3 branching lines
  [-218, 0, 218].forEach(x => E('line', { x1: x * 0.45, y1: -108, x2: x, y2: -68, stroke: '#94A3B8', 'stroke-width': 2.5 }, triadG));

  const fCols = [
    ['1. INFORMATIVO', '«La empresa adopta IA', 'y prescinde de 12 puestos.»', 'Verbos neutros + cifra', 'Tono objetivo (Artículo)', -218, '#38BDF8', 'rgba(56,189,248,0.14)'],
    ['2. EUFEMISMO', '«Optimización innovadora', 'con reajuste de plantilla»', 'Oculta el despido y agente', 'Sesgo pro-empresa', 0, '#F5B731', 'rgba(245,183,49,0.14)'],
    ['3. IRONÍA CRÍTICA', '«¡Qué “progreso” dejar la', 'literatura a un robot gratis!»', 'Comillas + exclamación', 'Tono sarcástico / mordaz', 218, '#FB7185', 'rgba(251,113,133,0.16)'],
  ].map(([head, q1, q2, clue, tone, cx, col, fill]) => {
    const cg = G(triadG); tr(cg, cx, 44);
    E('rect', { x: -102, y: -112, width: 204, height: 224, rx: 14, fill, stroke: col, 'stroke-width': 2.8 }, cg);
    T(cg, 0, -78, head, { size: 15, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, -34, q1, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(cg, 0, -10, q2, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
    E('line', { x1: -76, y1: 18, x2: 76, y2: 18, stroke: col, 'stroke-width': 1.5, opacity: 0.6 }, cg);
    T(cg, 0, 48, clue, { size: 13, weight: 800, anchor: 'middle', fill: col, font: FB });
    T(cg, 0, 80, tone, { size: 13, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return cg;
  });
  T(triadG, 0, 198, 'Identical fact → radically different meaning via **eufemismo** or **ironía**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. [HL] T-E-S-T Bias Lens ('test')
  const testG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, testG);
  T(testG, 0, -180, '[HL] PAPER 2 BIAS DETECTOR: T-E-S-T', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tRows = [
    ['T', 'Tono & léxico connotativo', '«inversión visionaria» vs «derroche temerario»', '#38BDF8'],
    ['E', 'Eufemismos & comillas irónicas', 'un cuento «original» · supuesta «neutralidad»', '#F5B731'],
    ['S', 'Sujeto oculto (pasiva sin agente)', '«Se produjeron filtraciones» hides WHO leaked!', '#FB7185'],
    ['T', 'Titular vs datos reales', 'Does clickbait or antiphrasis exaggerate reality?', '#22C55E'],
  ].map(([let_, name, desc, col], i) => {
    const rg = G(testG); tr(rg, 0, -104 + i * 82);
    E('rect', { x: -322, y: -32, width: 52, height: 64, rx: 12, fill: col }, rg);
    T(rg, -296, 10, let_, { size: 30, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -258, y: -32, width: 580, height: 64, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.4 }, rg);
    T(rg, -240, -6, name, { size: 17, weight: 800, fill: col });
    T(rg, -240, 20, desc, { size: 14.5, weight: 700, fill: '#E2E8F0', font: FB });
    return rg;
  });

  // 6. [HL] Worked Dissection: «limpieza rutinaria» ('limpieza')
  const limpG = ibspbCard(d.fg,
    '«La plataforma calificó la supresión de cuentas críticas como una **“limpieza rutinaria”**, pero **resulta revelador que** dichas anomalías **afecten siempre** al mismo espectro político.»\n\n• **1. Comillas de distanciamiento:** expose corporate **eufemismo** hiding censorship.\n• **2. Resulta revelador que + subj. (afecten) + siempre:** implies systematic bias → tone = **escéptico, incisivo e irónico**!',
    { w: 720, size: 19.5, tab: '[HL] WORKED PAPER 2 DISSECTION', tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  // 7. [HL] C1 Concessive & Subjunctive Engine ('c1frames')
  const c1G = ibspbSteps(d.fg, '[HL] C1 REBUTTAL & SUBJUNCTIVE ENGINE', [
    ['CONCEDE', '**Si bien es cierto que** + indicativo…'],
    ['PIVOT', '**No obstante / conviene matizar que**…'],
    ['REFUTE', '**Lejos de** + infinitivo (shatters myths!)'],
    ['DE AHÍ QUE', '**De ahí que** + **SUBJUNTIVO** (**sea / resulte**)!'],
    ['AUN CUANDO', '**Aun cuando** + **SUBJUNTIVO** (**se aprueben**)!'],
  ], { w: 720, stroke: IBSPB.emerald });

  d.shot(0, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('copyright') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'neutral' } } })
    .shot(at('censura') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.95, mood: 'deadpan' } } })
    .shot(at('triad') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('test') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('limpieza') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('c1frames') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } });

  d.pop(biasG, at('bias') + 0.06, end('bias') + 0.2, 780, 385);
  d.pop(copyG, at('copyright') + 0.06, end('copyright') + 0.2, 780, 385);
  d.pop(cenG, at('censura') + 0.06, end('censura') + 0.2, 780, 385);
  d.pop(triadG, at('triad') + 0.06, end('triad') + 0.2, 780, 385);
  d.pop(testG, at('test') + 0.06, end('test') + 0.2, 780, 385);
  d.pop(limpG, at('limpieza') + 0.06, end('limpieza') + 0.2, 780, 385);
  d.pop(c1G, at('c1frames') + 0.06, end('c1frames') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('triad') && t <= end('triad') + 0.3) {
      fCols.forEach((cg, i) => op(cg, P(t, at('triad') + 0.4 + i * 1.1, 0.4, pop)));
    }
    if (t >= at('test') && t <= end('test') + 0.3) {
      tRows.forEach((rg, i) => op(rg, P(t, at('test') + 0.25 + i * 0.8, 0.38, pop)));
    }
    if (t >= at('c1frames') && t <= end('c1frames') + 0.4) {
      c1G.step(1 + (t - at('c1frames')) / 1.35);
    }
  };
});
