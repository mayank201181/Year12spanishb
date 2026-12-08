/* Scene 4: Paper 2 Listening — Pivots, Distractor Traps & Accent Variation (SL & HL).
   Listening Spec Dashboard (25m, 25%, 3 tracks × 2 plays, provisional FA2029 timing) ->
   Two-Play Protocol Timeline (4m/2m pre-read -> Play 1 -> Play 2) ->
   Showpiece: Animated 2-Play Audio Waveform with 'sin embargo' Pivot Radar (jueves 16 -> viernes 17) ->
   Multi-Pivot Shadow-Notes (Guadalajara 40->18->35 & Buenos Aires 2h->3h) ->
   Negated MCQ, Speaker Swap & Implied Attitude -> Hispanophone Phonology Radar -> Spain ↔ LatAm Lexis. */
scene('listening', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('sofia'); d.who('cultura');

  // 1. Listening Spec Dashboard ('specs')
  const specG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, specG);
  T(specG, 0, -180, 'PAPER 2 LISTENING · 25 MARKS · 25% OF GRADE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const statTiles = [
    ['25 MARKS', '25% of IB Grade\n(P2 Total = 65m / 50%)', '#22C55E', -216],
    ['3 TRACKS × 2', 'Played TWICE each\nRadio · Podcast · Debate', '#38BDF8', 0],
    ['FA2029 TIMING', '~45m SL · ~45m–1h HL\n(Confirmed Feb 2027)', '#A78BFA', 216],
  ];
  statTiles.forEach(([big, sub, col, cx]) => {
    E('rect', { x: cx - 98, y: -144, width: 196, height: 152, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, specG);
    T(specG, cx, -96, big, { size: 19, weight: 800, anchor: 'middle', fill: col });
    sub.split('\n').forEach((ln, k) => T(specG, cx, -54 + k * 28, ln, { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });

  E('rect', { x: -322, y: 34, width: 644, height: 148, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 2.5 }, specG);
  T(specG, 0, 72, 'EXAMINER REASSURANCE ON SPELLING:', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(specG, 0, 108, 'Minor spelling slips are tolerated **as long as meaning is unmistakable**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(specG, 0, 144, 'Capture the exact factual idea — never freeze over one letter while audio rolls!', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Two-Play Protocol Timeline ('twoplay')
  const tpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, tpG);
  T(tpG, 0, -180, 'THE TWO-PLAY PROTOCOL · ZERO PANIC LISTENING', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tpSteps = [
    ['PRE-READ', '4 min (Track A) · 2 min (B & C)', 'Predict type (date, %, attitude) & underline antes/ahora + names', '#38BDF8', -100],
    ['PLAY 1', 'Macro + Anchor', 'Listen through each full turn before locking! Arrows: mar → mié', '#F5B731', 4],
    ['PLAY 2', 'Verify + Kill Distractors', 'Catch missed pivots & check gap-fill grammar (las → fem. pl.!)', '#22C55E', 108],
  ];
  const tpCards = tpSteps.map(([tag, sub, desc, col, yy]) => {
    const g = G(tpG); tr(g, 0, yy);
    E('rect', { x: -324, y: -42, width: 648, height: 84, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 3 }, g);
    E('rect', { x: -308, y: -28, width: 120, height: 56, rx: 10, fill: col }, g);
    T(g, -248, 8, tag, { size: 17.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(g, -172, -10, sub, { size: 17, weight: 800, fill: col });
    T(g, -172, 18, desc, { size: 13.5, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  // 3. Showpiece: Animated 2-Play Audio Waveform with 'sin embargo' Pivot Radar ('waveform')
  const wavG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, wavG);
  T(wavG, 0, -188, 'AUDIO WAVEFORM & «SIN EMBARGO» PIVOT RADAR', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Waveform box
  E('rect', { x: -324, y: -156, width: 648, height: 144, rx: 16, fill: '#0F172A', stroke: '#475569', 'stroke-width': 2.5 }, wavG);
  // 3 zone tint backdrops inside waveform box
  E('rect', { x: -320, y: -152, width: 212, height: 136, rx: 12, fill: 'rgba(239,68,68,0.12)' }, wavG);
  E('rect', { x: -106, y: -152, width: 212, height: 136, rx: 4, fill: 'rgba(245,158,11,0.14)' }, wavG);
  E('rect', { x: 108, y: -152, width: 212, height: 136, rx: 12, fill: 'rgba(34,197,94,0.14)' }, wavG);

  // 36 animated equalizer bars
  const rSeed = rng(707);
  const wBars = [];
  for (let i = 0; i < 36; i++) {
    const bx = -304 + i * 17.2;
    const col = i < 12 ? '#EF4444' : (i < 24 ? '#F5B731' : '#22C55E');
    const baseH = 22 + rSeed() * 64;
    const bar = E('rect', { x: bx, y: -84 - baseH / 2, width: 9, height: baseH, rx: 4, fill: col }, wavG);
    wBars.push({ bar, baseH, ph: i * 0.45 });
  }
  // Sweeping playhead line
  const playhead = E('line', { x1: -308, y1: -148, x2: -308, y2: -20, stroke: '#FFFFFF', 'stroke-width': 3.5 }, wavG);

  // 3 anatomy cards below waveform (Bait -> Pivot -> True Final Answer)
  const zoneDefs = [
    ['1. BAIT (DISTRACTOR)', '«jueves dieciséis»', 'Initial reservation — TRAP!', '#EF4444', 'rgba(239,68,68,0.16)', -216],
    ['2. PIVOT SIGNAL!', 'sin embargo · en realidad', 'no obstante · al final · más bien', '#F5B731', 'rgba(245,158,11,0.18)', 0],
    ['3. TRUE ANSWER ✓', 'el viernes diecisiete', 'Postponed fair → moved to Fri 17!', '#22C55E', 'rgba(34,197,94,0.20)', 216],
  ];
  const zoneCards = zoneDefs.map(([hdr, big, sub, col, bg, cx]) => {
    const cg = G(wavG); tr(cg, cx, 78);
    E('rect', { x: -102, y: -62, width: 204, height: 124, rx: 14, fill: bg, stroke: col, 'stroke-width': 3 }, cg);
    T(cg, 0, -32, hdr, { size: 13.5, weight: 800, anchor: 'middle', fill: col });
    T(cg, 0, 4, big, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(cg, 0, 38, sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return cg;
  });
  T(wavG, 0, 182, 'Rule: Hold off locking ANY fact until the speaker finishes past every pivot!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. Multi-Pivot Shadow-Note Numbers ('numbers')
  const numG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, numG);
  T(numG, 0, -180, 'SHADOW-NOTE ARROWS · DEFEATING MULTI-PIVOT NUMBERS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Guadalajara box
  E('rect', { x: -324, y: -144, width: 648, height: 150, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, numG);
  T(numG, -304, -110, 'GUADALAJARA URBAN GARDEN (¿Cuántos colaboran en la actualidad?)', { size: 15, weight: 800, fill: '#7DD3FC' });
  T(numG, -226, -54, '40', { size: 36, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(numG, -226, -24, 'Forecast (bait)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const st40 = strike(numG, -264, -66, -188, '#EF4444');
  T(numG, -124, -56, '→', { size: 30, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(numG, -28, -54, '18', { size: 36, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(numG, -28, -24, 'Month 1 (bait)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const st18 = strike(numG, -66, -66, 10, '#EF4444');
  T(numG, 88, -56, 'no obstante →', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 168, y: -96, width: 132, height: 84, rx: 12, fill: 'rgba(34,197,94,0.24)', stroke: '#22C55E', 'stroke-width': 3 }, numG);
  T(numG, 234, -48, '35 ✓', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(numG, 234, -22, 'Hoy (actualidad)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Buenos Aires box
  E('rect', { x: -324, y: 28, width: 648, height: 154, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: IBSPB.gold, 'stroke-width': 2.5 }, numG);
  T(numG, -304, 62, 'BUENOS AIRES FILETEADO PORTEÑO (Actual workshop length?)', { size: 15, weight: 800, fill: '#FFE45C' });
  T(numG, -172, 118, '2 horas / $20', { size: 24, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(numG, -172, 148, '«Muchos turistas creen…»', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const st2h = strike(numG, -264, 110, -80, '#EF4444');
  T(numG, 8, 118, 'en realidad →', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 96, y: 78, width: 204, height: 84, rx: 12, fill: 'rgba(34,197,94,0.24)', stroke: '#22C55E', 'stroke-width': 3 }, numG);
  T(numG, 198, 118, '3 HORAS ✓', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(numG, 198, 148, 'Gratuita (FREE!)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 5. Negated MCQs, Speaker Swaps & Implied Attitude ('mcqswap')
  const mcqG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, mcqG);
  T(mcqG, 0, -180, '3 MORE LISTENING TRAPS: MCQs · SPEAKERS · ATTITUDE', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mcqRows = [
    ['NEGATED MCQs', 'Every option may be spoken aloud, yet REJECTED!\n«Muchos creen que el precio… pero me preocupa la calidad.»', '#FB7185', -100],
    ['SPEAKER SWAPS', 'Verify WHO holds the opinion asked in the question stem:\n¿Qué opina la entrevistadora?  vs  ¿Qué propone el científico?', '#38BDF8', 8],
    ['IMPLIED ATTITUDE (Track C)', 'Intonation & hedges invert literal positive adjectives!\n«Sobre el papel suena estupendo, pero ya veremos…» → escéptica / irónica', '#F5B731', 116],
  ];
  mcqRows.forEach(([hdr, body, col, yy]) => {
    E('rect', { x: -324, y: yy - 44, width: 648, height: 88, rx: 14, fill: 'rgba(255,255,255,0.07)', stroke: col, 'stroke-width': 2.5 }, mcqG);
    T(mcqG, -304, yy - 16, hdr, { size: 16, weight: 800, fill: col });
    body.split('\n').forEach((ln, k) => T(mcqG, -304, yy + 10 + k * 22, ln, { size: 13.5, weight: 700, fill: '#F8FAFC', font: FB }));
  });

  // 6. Hispanophone Phonology Radar ('accents')
  const accG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, accG);
  T(accG, 0, -180, 'HISPANOPHONE ACCENT & PHONOLOGY RADAR', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const accTiles = [
    ['SPAIN (PENINSULAR)', 'Distinción /θ/ on z, ce, ci\n(gracias, zapato like th)\n2nd pl.: vosotros (habláis)', '#FB7185', -168, -56],
    ['LATIN AMERICA (GENERAL)', 'Seseo /s/: cazar = casar\n2nd pl.: ustedes (hablan)\nClear pan-Hispanic standard', '#22C55E', 168, -56],
    ['RÍO DE LA PLATA (AR / UY)', 'Sheísmo /ʃ/: calle ≈ "cashe",\nyo ≈ "sho" + Voseo:\nvos sabés · vení', '#38BDF8', -168, 108],
    ['CARIBBEAN & COASTAL CHILE', 'Final -s often aspirated /\nsoftened in natural speech:\nmás o menos → "mah o menoh"', '#F5B731', 168, 108],
  ];
  accTiles.forEach(([hdr, body, col, cx, cy]) => {
    E('rect', { x: cx - 156, y: cy - 68, width: 312, height: 138, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, accG);
    T(accG, cx, cy - 38, hdr, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    body.split('\n').forEach((ln, k) => T(accG, cx, cy - 6 + k * 25, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });

  // 7. Spain ↔ LatAm Lexical Pairs ('lexis')
  const lexG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.teal, 'stroke-width': 4 }, lexG);
  T(lexG, 0, -180, 'SPAIN ↔ LATIN AMERICA EVERYDAY LEXICAL PAIRS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pairs = [
    ['ordenador', 'computadora / computador', -122],
    ['móvil', 'celular', -76],
    ['coche', 'carro / auto', -30],
    ['zumo', 'jugo', 16],
    ['piso', 'departamento / apartamento', 62],
    ['coger', 'tomar / agarrar', 108],
  ];
  T(lexG, -162, -148, 'SPAIN (PENINSULAR)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(lexG, 162, -148, 'LATIN AMERICA', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  pairs.forEach(([es, la, yy]) => {
    E('rect', { x: -322, y: yy - 18, width: 292, height: 36, rx: 8, fill: 'rgba(251,113,133,0.14)', stroke: '#FB7185', 'stroke-width': 1.5 }, lexG);
    T(lexG, -176, yy + 6, es, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(lexG, 0, yy + 6, '↔', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    E('rect', { x: 30, y: yy - 18, width: 292, height: 36, rx: 8, fill: 'rgba(34,197,94,0.14)', stroke: '#22C55E', 'stroke-width': 1.5 }, lexG);
    T(lexG, 176, yy + 6, la, { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  });
  E('rect', { x: -322, y: 146, width: 644, height: 50, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBSPB.gold, 'stroke-width': 2 }, lexG);
  T(lexG, 0, 177, 'Weekly Ear Training (1.0x speed): **Radio Ambulante** (LatAm) + **RNE / Hoy por Hoy** (ES)', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('twoplay') - 0.05, { set: 'stage', cast: { registro: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('waveform') - 0.05, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.95, mood: 'happy' } } })
    .shot(at('numbers') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('mcqswap') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('accents') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'happy' } } })
    .shot(at('lexis') - 0.05, { conf: 'cultura', cast: { cultura: { x: 240, y: 445, s: 0.98, mood: 'smug' } } });

  d.pop(specG, at('specs') + 0.06, end('specs') + 0.2, 780, 385);
  d.pop(tpG, at('twoplay') + 0.06, end('twoplay') + 0.2, 780, 385);
  d.pop(wavG, at('waveform') + 0.06, end('waveform') + 0.2, 780, 385);
  d.pop(numG, at('numbers') + 0.06, end('numbers') + 0.2, 780, 385);
  d.pop(mcqG, at('mcqswap') + 0.06, end('mcqswap') + 0.2, 780, 385);
  d.pop(accG, at('accents') + 0.06, end('accents') + 0.2, 785, 385);
  d.pop(lexG, at('lexis') + 0.06, end('lexis') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('twoplay') && t <= end('twoplay') + 0.3) {
      tpCards.forEach((g, i) => op(g, P(t, at('twoplay') + 0.2 + i * 1.1, 0.35, pop)));
    }
    if (t >= at('waveform') && t <= end('waveform') + 0.3) {
      const pSweep = P(t, at('waveform') + 0.3, Math.max(1.5, end('waveform') - at('waveform') - 0.8), linear);
      const px = lerp(-308, 308, pSweep);
      attr(playhead, 'x1', px); attr(playhead, 'x2', px);
      if (!S.reduce) {
        wBars.forEach(({ bar, baseH, ph }) => {
          const h = baseH * (0.45 + 0.55 * wave(t, 0.65, ph));
          attr(bar, 'y', -84 - h / 2);
          attr(bar, 'height', h);
        });
      }
      op(zoneCards[0], P(t, at('waveform') + 0.2, 0.35, pop));
      op(zoneCards[1], P(t, mid('waveform', 0.38), 0.35, pop));
      op(zoneCards[2], P(t, mid('waveform', 0.68), 0.35, pop));
    }
    if (t >= at('numbers') && t <= end('numbers') + 0.3) {
      st40.set(P(t, mid('numbers', 0.22), 0.3, easeOut));
      st18.set(P(t, mid('numbers', 0.38), 0.3, easeOut));
      st2h.set(P(t, mid('numbers', 0.72), 0.3, easeOut));
    }
  };
});
