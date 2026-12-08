/* Scene 4: 4.3 Oraciones condicionales con «si» (SL & HL).
   Showpiece: Animated 3-Type Si-Clause Engine -> Red Prohibition Shield & SI-RA -> Í-A ->
   Rapid Formation Workbench (ellos preterite + irregular conditional stems) ->
   Worked Example 1 (One Reform Across All 3 Types) -> Quick Check (tuvieran) & Oración Mixta ->
   Flexible Clause Order & Como si Flair -> Individual Oral Mirror Cue. */
scene('siclause', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('modo'); d.who('profe_gil'); d.who('sofia');

  // 1. Showpiece: Animated 3-Type Si-Clause Engine ('engine')
  const engG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, engG);
  T(engG, 0, -186, 'LOS 3 TIPOS DE ORACIONES CONDICIONALES CON «SI»', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tiers = [
    ['TIPO 1 · PROBABLE', '#22C55E', 'rgba(34,197,94,0.14)', -114,
      'Si + **Presente de indicativo**  →  Futuro / Presente / Imperativo',
      '«Si **fomentamos** la mediación escolar, **disminuirá** la delincuencia.»'],
    ['TIPO 2 · HIPOTÉTICA', '#38BDF8', 'rgba(56,189,248,0.14)', 6,
      'Si + **Imperfecto de subjuntivo (-ra/-se)**  →  **Condicional simple (-ía)**',
      '«Si el Estado **invirtiera** en reinserción, **bajaría** la reincidencia.»'],
    ['TIPO 3 · PASADO [HL]', '#F5B731', 'rgba(245,183,49,0.14)', 126,
      'Si + **Pluscuamperfecto de subjuntivo**  →  **Condicional compuesto**',
      '«Si **se hubiera aprobado** la reforma, **se habría reducido** la desigualdad.»'],
  ].map(([head, col, fill, cy, formula, ex]) => {
    const tg = G(engG); tr(tg, 0, cy);
    E('rect', { x: -326, y: -48, width: 652, height: 96, rx: 14, fill, stroke: col, 'stroke-width': 3 }, tg);
    T(tg, -304, -18, head, { size: 16.5, weight: 800, fill: col });
    T(tg, -304, 10, formula, { size: 14.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    T(tg, -304, 34, ex, { size: 14, weight: 700, fill: '#E2E8F0', boldFill: col, font: FB });
    return tg;
  });

  // 2. Red Prohibition Shield + SI-RA -> Í-A ('forbid')
  const forbG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.bad, 'stroke-width': 4 }, forbG);
  T(forbG, 0, -180, 'PROHIBIDO DIRECTAMENTE TRAS «SI»!', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const ban1 = G(forbG); tr(ban1, 0, -96);
  E('rect', { x: -320, y: -40, width: 640, height: 80, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, ban1);
  T(ban1, 0, -8, '✗  NEVER PRESENT SUBJUNCTIVE AFTER «SI»!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ban1, 0, 22, '✗ «si tenga» · ✗ «si apruebe»   →   ✓ **si tiene** · **si aprueba** (Tipo 1)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const ban2 = G(forbG); tr(ban2, 0, 8);
  E('rect', { x: -320, y: -40, width: 640, height: 80, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 3 }, ban2);
  T(ban2, 0, -8, '✗  NEVER CONDITIONAL AFTER «SI»!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ban2, 0, 22, '✗ «si tendría» · ✗ «si habrían»   →   ✓ **si tuviera** · **si hubieran**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const hookBox = G(forbG); tr(hookBox, 0, 134);
  E('rect', { x: -320, y: -52, width: 640, height: 104, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3.5 }, hookBox);
  T(hookBox, 0, -14, 'MEMORY HOOK:   SI-RA  →  Í-A', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hookBox, 0, 24, '«Si invirtie**ra**, bajar**ía**» — NEVER let **-ía** sit next to **si**!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 3. Rapid Formation Workbench ('forms')
  const formG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.sky, 'stroke-width': 4 }, formG);
  T(formG, 0, -180, 'RAPID FORMATION WORKBENCH', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Imperfecto de subjuntivo
  E('rect', { x: -326, y: -144, width: 314, height: 298, rx: 16, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 3 }, formG);
  T(formG, -169, -110, 'IMPERFECTO DE SUBJ.', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(formG, -169, -80, 'From **ellos** preterite − «-ron»:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(formG, -304, -44, '• tuvieron → **tuviera / tuviese**', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(formG, -304, -14, '• hicieron → **hiciera**', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(formG, -304, 16, '• invirtieron → **invirtiera**', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(formG, -304, 46, '• pudieron → **pudiera**', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(formG, -304, 76, '• redujeron → **redujera**', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(formG, -169, 114, '★ Accent nosotros: **tuviéramos**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(formG, -169, 138, '(-ra and -se are 100% interchangeable)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Condicional simple
  E('rect', { x: 12, y: -144, width: 314, height: 298, rx: 16, fill: 'rgba(20,184,166,0.12)', stroke: '#14B8A6', 'stroke-width': 3 }, formG);
  T(formG, 169, -110, 'CONDICIONAL SIMPLE', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(formG, 169, -80, 'Infinitive / irregular stem + **-ía**:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(formG, 34, -44, '• **tendr-** (tener) · **podr-** (poder)', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(formG, 34, -14, '• **har-** (hacer) · **dir-** (decir)', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(formG, 34, 16, '• **sabr-** (saber) · **vendr-** (venir)', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(formG, 34, 46, '• **pondr-** (poner) · **habr-** (haber)', { size: 14.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(formG, 169, 92, '-ía, -ías, -ía, -íamos, -íais, -ían', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(formG, 169, 126, '★ EVERY form carries an accent on **í**!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // 4. Worked Example 1: One Reform Across All 3 Types ('transform')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, trG);
  T(trG, 0, -186, 'WORKED TRANSFORM: REINSERCIÓN SOCIAL', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trG, 0, -152, 'Subject: **el gobierno**  ·  invertir en reinserción social → bajar la reincidencia', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FFFFFF', font: FB });

  const trRows = [
    ['TIPO 1 (LIKELY)', 'Si el gobierno **invierte** en reinserción social, **bajará** la reincidencia.', '#22C55E', -84],
    ['TIPO 2 (HYPOTH.)', 'Si el gobierno **invirtiera** en reinserción social, **bajaría** la reincidencia.', '#38BDF8', 22],
    ['TIPO 3 (PAST)', 'Si el gobierno **hubiera invertido** en reinserción, **habría bajado** la reincidencia.', '#F5B731', 128],
  ].map(([tag, sent, col, cy]) => {
    const rg = G(trG); tr(rg, 0, cy);
    E('rect', { x: -326, y: -42, width: 652, height: 84, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, rg);
    T(rg, -304, -12, tag, { size: 15.5, weight: 800, fill: col });
    T(rg, -304, 18, sent, { size: 14.8, weight: 700, fill: '#FFFFFF', boldFill: col, font: FB });
    return rg;
  });
  T(trG, 0, 200, 'Double-check: ZERO **invierta** (pres. subj.) or **invertiría** (cond.) after «si»!', { size: 14.8, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 5. Quick Check & Oración Mixta ('yourturn')
  const ytG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.gold, 'stroke-width': 4 }, ytG);
  T(ytG, 0, -174, 'QUICK CHECK (TENER) + ORACIÓN MIXTA', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -134, width: 648, height: 126, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.8 }, ytG);
  T(ytG, -302, -100, '✓ TYPE 2 CHECK (ellos preterite: tuvieron → drop -ron):', { size: 14.5, weight: 800, fill: '#7DD3FC' });
  T(ytG, -302, -68, '«Si los municipios **tuvieran / tuviesen** más presupuestos', { size: 16, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(ytG, -302, -38, 'participativos, los jóvenes **confiarían** más en las instituciones.»', { size: 16, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const mixBox = G(ytG); tr(mixBox, 0, 96);
  E('rect', { x: -324, y: -74, width: 648, height: 148, rx: 14, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 3 }, mixBox);
  T(mixBox, -302, -40, '★ ORACIÓN MIXTA (PAST CAUSE → PRESENT EFFECT):', { size: 15, weight: 800, fill: '#C4B5FD' });
  T(mixBox, -302, -8, 'Si + **Pluscuamperfecto subj.**  →  **Condicional simple** (+ hoy)', { size: 14.8, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(mixBox, -302, 26, '«Si **hubieran aprobado** la ley, hoy **tendríamos** menos desigualdad.»', { size: 15.8, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mixBox, -302, 54, 'Links past political decisions directly to today’s society!', { size: 13.5, weight: 700, fill: '#CBD5E1', font: FB });

  // 6. Flexible Order & Como si Flair ('flair')
  const flG = ibspbCompare(d.fg,
    { title: 'FLEXIBLE CLAUSE ORDER', col: '#38BDF8',
      body: 'The **si**-clause can come first OR second — tense rules NEVER change:\n\n«**Bajaría** la reincidencia si se **invirtiera** más en educación.»' },
    { title: 'C1 FLAIR: COMO SI', col: '#F5B731',
      body: '**Como si** ALWAYS takes imperfect or pluperfect subjunctive:\n\n«Actúan **como si** el problema no **existiera**.»' },
    { w: 720 });

  // 7. Individual Oral Mirror Cue ('io')
  const ioG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.emerald, 'stroke-width': 4 }, ioG);
  T(ioG, 0, -170, 'INDIVIDUAL ORAL & PAPER 1 SUPERPOWER', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -130, width: 648, height: 92, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ioG);
  T(ioG, -302, -98, 'EXAMINER CUE (LISTEN FOR TYPE 2):', { size: 14.5, weight: 800, fill: '#7DD3FC' });
  T(ioG, -302, -62, '«¿Qué **harías** tú **si fueras** ministro/a de Educación?»', { size: 17.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const mirG = G(ioG); tr(mirG, 0, 26);
  E('rect', { x: -324, y: -48, width: 648, height: 96, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3 }, mirG);
  T(mirG, -302, -16, '✓ YOUR INSTANT MIRROR RESPONSE:', { size: 14.5, weight: 800, fill: '#56D69B' });
  T(mirG, -302, 18, '«**Si yo fuera** ministro/a, **promovería** la FP Dual y las becas…»', { size: 17, weight: 800, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  E('rect', { x: -324, y: 102, width: 648, height: 74, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, ioG);
  T(ioG, 0, 132, 'PAPER 1 BAND 10–12 CHECKLIST:', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ioG, 0, 158, 'Plant at least **1 Type 2** + **1 Type 3 (or mixed)** si-clause in every persuasive task!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.95, mood: 'smug' } } })
    .shot(at('forbid') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'annoyed' } } })
    .shot(at('forms') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('transform') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('yourturn') - 0.05, { set: 'stage', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('flair') - 0.05, { conf: 'modo', cast: { modo: { x: 240, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('io') - 0.05, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(engG, at('engine') + 0.06, end('engine') + 0.2, 780, 385);
  d.pop(forbG, at('forbid') + 0.06, end('forbid') + 0.2, 780, 385);
  d.pop(formG, at('forms') + 0.06, end('forms') + 0.2, 780, 385);
  d.pop(trG, at('transform') + 0.06, end('transform') + 0.2, 780, 385);
  d.pop(ytG, at('yourturn') + 0.06, end('yourturn') + 0.2, 780, 385);
  d.pop(flG, at('flair') + 0.06, end('flair') + 0.2, 780, 385);
  d.pop(ioG, at('io') + 0.06, end('io') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('engine') && t <= end('engine') + 0.3) {
      tiers.forEach((tg, i) => op(tg, P(t, at('engine') + 0.14 + i * 0.65, 0.38, pop)));
    }
    if (t >= at('forbid') && t <= end('forbid') + 0.3) {
      op(ban1, P(t, at('forbid') + 0.12, 0.35, pop));
      op(ban2, P(t, mid('forbid', 0.28), 0.35, pop));
      op(hookBox, P(t, mid('forbid', 0.56), 0.4, pop));
    }
    if (t >= at('transform') && t <= end('transform') + 0.3) {
      trRows.forEach((rg, i) => op(rg, P(t, at('transform') + 0.14 + i * 0.6, 0.38, pop)));
    }
    if (t >= at('yourturn') && t <= end('yourturn') + 0.3) {
      op(mixBox, P(t, mid('yourturn', 0.48), 0.4, pop));
    }
    if (t >= at('io') && t <= end('io') + 0.3) {
      op(mirG, P(t, mid('io', 0.34), 0.4, pop));
    }
  };
});
