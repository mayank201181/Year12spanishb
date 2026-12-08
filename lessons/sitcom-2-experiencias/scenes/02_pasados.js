/* Scene 2: 2.2 Imperfecto vs Indefinido en narración (SL).
   Showpiece: Animated Past-Tense Theatre Stage (blue dashed imperfecto wave pierced by red vertical
   indefinido camera-shutter spikes), B-A-W-H vs C-I-S Camera Test, bounded duration & preterite tilde trap,
   5 Meaning-Shift Flippers (saber, conocer, poder, querer, tener), Mallorca worked example, and Aspect summary. */
scene('pasados', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('modo'); d.who('profe_gil'); d.who('sofia');

  // 1. Showpiece: Animated Past-Tense Narrative Stage ('stage')
  const stgG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, stgG);
  T(stgG, 0, -176, 'EL ESCENARIO NARRATIVO · IMPERFECTO vs INDEFINIDO', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Horizontal time axis
  E('line', { x1: -310, y1: 72, x2: 295, y2: 72, stroke: '#94A3B8', 'stroke-width': 3 }, stgG);
  E('polygon', { points: '295,64 314,72 295,80', fill: '#94A3B8' }, stgG);
  T(stgG, -295, 102, 'PASADO', { size: 15, weight: 800, fill: '#94A3B8' });
  T(stgG, 295, 102, 'PRESENTE', { size: 15, weight: 800, anchor: 'end', fill: '#94A3B8' });

  // Wavy blue dashed imperfecto backdrop line
  const impWave = E('path', {
    d: 'M-290,-8 Q-250,-36 -210,-8 T-130,-8 T-50,-8 T30,-8 T110,-8 T190,-8 T270,-8',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 5, 'stroke-dasharray': '12 7', 'stroke-linecap': 'round',
  }, stgG);

  // Imperfecto callout box
  E('rect', { x: -322, y: -142, width: 326, height: 84, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, stgG);
  T(stgG, -159, -112, 'IMPERFECTO (Fondo / Proceso)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(stgG, -159, -82, '«Mientras **caminábamos**, **sacaban** fotos', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(stgG, -159, -64, 'y el calor **era** sofocante…»', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // Indefinido callout box + 2 vertical shutter spikes
  const indBox = G(stgG);
  E('rect', { x: 24, y: -142, width: 298, height: 84, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, indBox);
  T(indBox, 173, -112, 'INDEFINIDO (Evento puntual)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(indBox, 173, -82, '«De repente, **vimos** una manifestación', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(indBox, 173, -64, 'y **conocimos** a un guía local.»', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const pin1 = G(stgG);
  E('line', { x1: -65, y1: -8, x2: -65, y2: 72, stroke: '#FF6B6B', 'stroke-width': 4 }, pin1);
  E('circle', { cx: -65, cy: 72, r: 9, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, pin1);
  T(pin1, -65, 130, '1. vimos', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pin1, -65, 150, '(interrupción súbita)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const pin2 = G(stgG);
  E('line', { x1: 145, y1: -8, x2: 145, y2: 72, stroke: '#FF6B6B', 'stroke-width': 4 }, pin2);
  E('circle', { cx: 145, cy: 72, r: 9, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, pin2);
  T(pin2, 145, 130, '2. conocimos', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(pin2, 145, 150, '(encuentro puntual)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(stgG, 0, 192, 'Formula: **Mientras + imperfecto, pretérito indefinido**', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 2. B-A-W-H vs C-I-S Camera Test ('bawh')
  const bawhG = ibspbCompare(d.fg,
    { title: 'IMPERFECTO · B-A-W-H', col: '#38BDF8',
      body: '• **B**ackdrop & descriptions\n• **A**ge & clock time\n• **W**eather, mood & ongoing states\n• **H**abits (**solía** + infinitivo)' },
    { title: 'INDEFINIDO · C-I-S', col: '#FB7185',
      body: '• **C**ompleted bounded events\n• **I**nterruptions in a scene\n• **S**equenced plot chain:\n  **primero…, luego…, finalmente…**' },
    { w: 710 });

  // 3. Bounded Duration & Preterite Tilde Traps ('bounded')
  const bndG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.bad, 'stroke-width': 4 }, bndG);
  T(bndG, 0, -168, 'TWO DEADLY PAST-TENSE EXAM TRAPS', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  E('rect', { x: -326, y: -132, width: 652, height: 136, rx: 16, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, bndG);
  T(bndG, -308, -96, 'TRAP A · BOUNDED DURATION (EVEN 5 YEARS!)', { size: 17.5, weight: 800, fill: '#FFE45C' });
  T(bndG, -308, -60, '✗  «Vivía cinco años en Perú.»  (Wrong — closed time span!)', { size: 15.2, weight: 700, fill: '#FCA5A5', font: FB });
  T(bndG, -308, -26, '✓  «**Vivió** cinco años en Perú.»  (Bounded block → **indefinido**!)', { size: 15.8, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -326, y: 26, width: 652, height: 152, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, bndG);
  T(bndG, -304, 62, 'TRAP B · DROPPING PRETERITE TILDES (1st & 3rd SING.)', { size: 18, weight: 800, fill: '#FFE45C' });
  T(bndG, -304, 98, '**hablo** (present: I speak)   ≠   **habló** (preterite: he/she spoke)!', { size: 18, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(bndG, -304, 136, 'Guard every accent: **llegué · viajó · nació · vivió · escribió**', { size: 17.5, weight: 800, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });

  // 4. Showpiece: Meaning-Shift Flippers 1: saber & conocer ('shifts1')
  const sh1G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, sh1G);
  T(sh1G, 0, -174, 'MEANING SHIFTS IN THE PRETERITE (1 / 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const drawShiftRow = (parent, verb, imp, impDef, ind, indDef, yy, col) => {
    const rg = G(parent); tr(rg, 0, yy);
    E('rect', { x: -328, y: -46, width: 656, height: 92, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, rg);
    E('rect', { x: -316, y: -32, width: 112, height: 64, rx: 10, fill: col }, rg);
    T(rg, -260, 8, verb, { size: 18, weight: 800, anchor: 'middle', fill: '#1B1224' });
    T(rg, -184, -8, `Imperfecto: **${imp}**`, { size: 17, weight: 800, fill: '#7DD3FC', boldFill: '#FFFFFF', font: FB });
    T(rg, -184, 22, impDef, { size: 15, weight: 700, fill: '#CBD5E1', font: FB });
    T(rg, 74, -8, `Indefinido: **${ind}**`, { size: 17, weight: 800, fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
    T(rg, 74, 22, indDef, { size: 15, weight: 700, fill: '#56D69B', font: FB });
    return rg;
  };
  const rSab = drawShiftRow(sh1G, 'SABER', 'sabía', 'knew (ongoing knowledge)', 'supo', 'found out / realised!', -82, '#38BDF8');
  const rCon = drawShiftRow(sh1G, 'CONOCER', 'conocía', 'knew / was familiar with', 'conoció', 'met for the first time!', 32, '#F5B731');

  E('rect', { x: -328, y: 102, width: 656, height: 92, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: IBSPB.accent, 'stroke-width': 2 }, sh1G);
  T(sh1G, 0, 134, '«Cuando viví en Mallorca, **supe** que el turismo masivo transformaba los barrios;', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sh1G, 0, 166, 'antes no **conocía** a ningún residente, pero aquel verano **conocí** a tres familias.»', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Meaning-Shift Flippers 2: poder, querer, tener ('shifts2')
  const sh2G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.rose, 'stroke-width': 4 }, sh2G);
  T(sh2G, 0, -176, 'MEANING SHIFTS IN THE PRETERITE (2 / 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rPod = drawShiftRow(sh2G, 'PODER', 'podía', 'was able (general ability)', 'pudo / no pudo', 'managed to / failed to!', -96, '#56D69B');
  const rQue = drawShiftRow(sh2G, 'QUERER', 'quería', 'wanted to (desire)', 'quiso / no quiso', 'tried to / refused to!', 14, '#FB7185');
  const rTen = drawShiftRow(sh2G, 'TENER', 'tenía', 'had / possessed', 'tuvo', 'received / experienced!', 124, '#A78BFA');

  // 6. Worked Example: Mallorca Travel Blog ('worked')
  const wkG = ibspbSteps(d.fg, 'WORKED EXAMPLE · MALLORCA TRAVEL BLOG', [
    ['1. llegar', 'Bounded arrival → **llegamos** (indef.)'],
    ['2. estar', 'Ongoing scene → **estaban** (imperf.)'],
    ['3. querer', 'Active refusal → **no quiso** (indef.)'],
    ['4. saber', '«La alcaldesa **supo**» → found out!'],
  ], { w: 720, stroke: IBSPB.gold });

  // 7. Aspect summary ('why')
  const whyG = ibspbCard(d.fg,
    '**WHY SPANISH PAST TENSES WORK:**\nPast tenses encode **aspect**, not just distance in time:\n• **Imperfecto** = open, ongoing interior (stage & mood)\n• **Indefinido** = closed, completed whole (plot & turning points)',
    { w: 700, size: 23.5, tab: 'GRAMMAR PRINCIPLE', tabCol: '#0F766E', stroke: IBSPB.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('bawh') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bounded') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 445, s: 0.98, mood: 'annoyed' } } })
    .shot(at('shifts1') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('shifts2') - 0.05, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('worked') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('why') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(stgG, at('stage') + 0.06, end('stage') + 0.2, 780, 385);
  d.pop(bawhG, at('bawh') + 0.06, end('bawh') + 0.2, 780, 385);
  d.pop(bndG, at('bounded') + 0.06, end('bounded') + 0.2, 780, 385);
  d.pop(sh1G, at('shifts1') + 0.06, end('shifts1') + 0.2, 780, 385);
  d.pop(sh2G, at('shifts2') + 0.06, end('shifts2') + 0.2, 780, 385);
  d.pop(wkG, at('worked') + 0.06, end('worked') + 0.2, 780, 385);
  d.pop(whyG, at('why') + 0.06, end('why') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('stage') && t <= end('stage') + 0.3) {
      attr(impWave, 'stroke-dashoffset', -(t * 28) % 38);
      const p1 = P(t, mid('stage', 0.48), 0.45, pop);
      const p2 = P(t, mid('stage', 0.68), 0.45, pop);
      op(indBox, P(t, mid('stage', 0.42), 0.4, pop));
      op(pin1, clamp(p1 * 2));
      op(pin2, clamp(p2 * 2));
    }
    if (t >= at('shifts1') && t <= end('shifts1') + 0.3) {
      op(rSab, P(t, at('shifts1') + 0.25, 0.4, pop));
      op(rCon, P(t, mid('shifts1', 0.35), 0.4, pop));
    }
    if (t >= at('shifts2') && t <= end('shifts2') + 0.3) {
      op(rPod, P(t, at('shifts2') + 0.2, 0.4, pop));
      op(rQue, P(t, mid('shifts2', 0.34), 0.4, pop));
      op(rTen, P(t, mid('shifts2', 0.64), 0.4, pop));
    }
    if (t >= at('worked') && t <= end('worked') + 0.3) {
      const f = clamp((t - at('worked')) / Math.max(0.1, end('worked') - at('worked')));
      wkG.step(1 + f * 4.2);
    }
  };
});
