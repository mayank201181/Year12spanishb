/* Scene 5: 2.5 [HL] Testimonio, empatía e imperfecto de subjuntivo (HL ONLY).
   Covers HL scope & la identidad híbrida ("ni de aquí ni de allá"), 3-axis testimony analysis
   (tono/postura, sesgo/perspectiva, appeals), Showpiece Media Framing & Lexical Bias Scanner,
   Showpiece 3-Step Imperfecto de Subjuntivo Factory (Ellos - ron + ra + pulsing nosotros tilde),
   sequence of tenses (concordancia temporal), irreality triggers (como si / Ojalá / aunque),
   and the HL Galician memoir worked example. */
scene('hlsub', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.add('stage', ibspbStageBg(d.bg));
  d.who('profe_gil'); d.who('cultura'); d.who('registro'); d.who('modo'); d.who('sofia');

  // 1. HL Scope & Identidad Híbrida ('hlscope')
  const hlG = ibspbCard(d.fg,
    '**[HL] HIGHER LEVEL SPOTLIGHT · PAPER 1 (450–600 WORDS), PAPER 2 & HL IO**\n• Go beyond what happened to analyse **how testimony builds memory & empathy**\n• **La identidad híbrida** & **«el tercer espacio»**: second-generation youth shift from **«ni de aquí ni de allá»** to blending languages, cuisines & loyalties across borders',
    { w: 710, size: 21, tab: 'HL EXTENSION', tabCol: '#6D28D9', stroke: IBSPB.violet, boldFill: '#FFE45C' });

  // 2. 3-Axis Testimony Analysis ('testimony')
  const tstG = ibspbSteps(d.fg, '[HL] 3-AXIS TESTIMONY & MEMOIR ANALYSIS', [
    ['1. TONO', '**Nostálgico · irónico · reivindicativo**'],
    ['2. SESGO', 'Whose voice is centred or omitted?'],
    ['3. RECURSO', '**Testimonio personal** vs **cifras oficiales**'],
  ], { w: 720, stroke: IBSPB.violet });

  // 3. Showpiece: [HL] Media Framing & Lexical Bias Scanner ('framing')
  const frmG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.accent, 'stroke-width': 4 }, frmG);
  T(frmG, 0, -176, '[HL] MEDIA FRAMING & LEXICAL BIAS SCANNER', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fLeft = G(frmG); tr(fLeft, -172, -16);
  E('rect', { x: -156, y: -124, width: 312, height: 248, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 3 }, fLeft);
  T(fLeft, 0, -90, '✗ DEHUMANISING METAPHOR', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fLeft, 0, -56, '«una **oleada** masiva que', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(fLeft, 0, -30, '**desborda** los servicios»', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(fLeft, 0, 12, '• Disaster imagery: **avalancha**', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });
  T(fLeft, 0, 42, '• Stigma label: **«ilegal»**', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#FCA5A5', font: FB });
  T(fLeft, 0, 82, 'Effect: Triggers fear & distance', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });

  const fRight = G(frmG); tr(fRight, 172, -16);
  E('rect', { x: -156, y: -124, width: 312, height: 248, rx: 16, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, fRight);
  T(fRight, 0, -90, '✓ HUMANISING AGENCY LEXIS', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fRight, 0, -56, '«**familias** desplazadas que', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(fRight, 0, -30, 'reconstruyen su **proyecto vital**»', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(fRight, 0, 12, '• Neutral noun: **flujo migratorio**', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
  T(fRight, 0, 42, '• Precise: **en situación irregular**', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
  T(fRight, 0, 82, 'Effect: Centred on dignity & empathy', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(frmG, 0, 168, 'HL Takeaway: **La selección léxica condiciona directamente la empatía del lector.**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 4. Showpiece: [HL] 3-Step Imperfecto de Subjuntivo Factory ('derive')
  const drvG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(27,18,36,0.96)', stroke: IBSPB.violet, 'stroke-width': 4 }, drvG);
  T(drvG, 0, -176, '[HL] IMPERFECTO DE SUBJUNTIVO · ELLOS − RON + RA', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const s1 = G(drvG); tr(s1, -230, -56);
  E('rect', { x: -94, y: -74, width: 188, height: 148, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 3 }, s1);
  T(s1, 0, -42, 'PASO 1', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(s1, 0, -16, 'Ellos indefinido', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(s1, 0, 18, 'tuvieron · pudieron', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(s1, 0, 44, 'hicieron · fueron', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const a1 = arrow(drvG, -130, -56, -98, -56, { color: '#FFE45C', width: 4, head: 11 });

  const s2 = G(drvG); tr(s2, 0, -56);
  E('rect', { x: -90, y: -74, width: 180, height: 148, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#FB7185', 'stroke-width': 3 }, s2);
  T(s2, 0, -42, 'PASO 2', { size: 15, weight: 800, anchor: 'middle', fill: '#FB7185' });
  T(s2, 0, -16, 'Slice off «-ron»', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(s2, 0, 18, 'tuvie- · pudie-', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(s2, 0, 44, 'hicie- · fue-', { size: 15, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const a2 = arrow(drvG, 98, -56, 130, -56, { color: '#FFE45C', width: 4, head: 11 });

  const s3 = G(drvG); tr(s3, 230, -56);
  E('rect', { x: -94, y: -74, width: 188, height: 148, rx: 14, fill: 'rgba(139,92,246,0.28)', stroke: '#A78BFA', 'stroke-width': 3.5 }, s3);
  T(s3, 0, -42, 'PASO 3', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(s3, 0, -16, '+ -ra (or -se)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(s3, 0, 18, '-ra, -ras, -ra', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(s3, 0, 44, '-´ramos, -rais, -ran', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Pulsing Nosotros Tilde Alert box
  const tildeBox = E('rect', { x: -326, y: 58, width: 652, height: 132, rx: 16, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3.5 }, drvG);
  T(drvG, 0, 96, 'ZERO EXTRA IRREGULAR STEMS — MANDATORY NOSOTROS TILDE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(drvG, 0, 134, '**habláramos · tuviéramos · pudiéramos · fuéramos**', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(drvG, 0, 168, '(Equally valid -se forms: hablásemos · tuviésemos · pudiésemos · fuésemos)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Sequence of Tenses ('triggers1')
  const tr1G = ibspbCard(d.fg,
    '**[HL] CONCORDANCIA TEMPORAL (PAST TRIGGERS):**\n• **Past emotion:** «Me sorprendió que mis padres nunca **se quejaran**…»\n• **Past evaluation:** «Era injusto que **tuvieran** que esperar años…»\n• **Past doubt:** «Nadie creía que los jóvenes **pudieran** fundar una cooperativa.»\n✗ NEVER keep present subjunctive («Me sorprendió que puedan»)!',
    { w: 710, size: 20, tab: 'SEQUENCE OF TENSES', tabCol: '#9F1239', stroke: IBSPB.rose, boldFill: '#FFE45C' });

  // 6. Irreality Triggers ('triggers2')
  const tr2G = ibspbSteps(d.fg, '[HL] THREE IRREALITY SUBJUNCTIVE TRIGGERS', [
    ['COMO SI', '«como si **viviéramos** / **hubiera partido**»'],
    ['OJALÁ', '«Ojalá **hubieran reconocido** los títulos»'],
    ['AUNQUE', '«Aunque el viaje **resultara** arduo…»'],
  ], { w: 720, stroke: IBSPB.gold });

  // 7. HL Galician Memoir Worked Example ('hlwork')
  const hwG = ibspbCard(d.fg,
    '**[HL] GALICIAN MEMOIR WORKED EXAMPLE:**\n«A mis abuelos les dolió mucho que nosotros no **pudiéramos** volver para las fiestas, aunque hablaban de su aldea como si todavía **vivieran** allí.»\n• Past emotion (**les dolió**) → **pudiéramos** (keep **é** tilde!)\n• **Como si** → **vivieran** · «Era sorprendente que **tuvieran** tanta resiliencia»',
    { w: 710, size: 19.5, tab: 'HL WORKED CHECK', tabCol: '#0F766E', stroke: IBSPB.good, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('testimony') - 0.05, { set: 'stage', cast: { cultura: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('framing') - 0.05, { conf: 'registro', cast: { registro: { x: 235, y: 445, s: 0.98, mood: 'annoyed' } } })
    .shot(at('derive') - 0.05, { set: 'stage', cast: { modo: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('triggers1') - 0.05, { conf: 'modo', cast: { modo: { x: 235, y: 445, s: 0.98, mood: 'smug' } } })
    .shot(at('triggers2') - 0.05, { set: 'stage', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hlwork') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(hlG, at('hlscope') + 0.06, end('hlscope') + 0.2, 780, 385);
  d.pop(tstG, at('testimony') + 0.06, end('testimony') + 0.2, 780, 385);
  d.pop(frmG, at('framing') + 0.06, end('framing') + 0.2, 780, 385);
  d.pop(drvG, at('derive') + 0.06, end('derive') + 0.2, 780, 385);
  d.pop(tr1G, at('triggers1') + 0.06, end('triggers1') + 0.2, 780, 385);
  d.pop(tr2G, at('triggers2') + 0.06, end('triggers2') + 0.2, 780, 385);
  d.pop(hwG, at('hlwork') + 0.06, end('hlwork') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('testimony') && t <= end('testimony') + 0.3) {
      const f = clamp((t - at('testimony')) / Math.max(0.1, end('testimony') - at('testimony')));
      tstG.step(1 + f * 3.2);
    }
    if (t >= at('framing') && t <= end('framing') + 0.3) {
      op(fLeft, P(t, at('framing') + 0.15, 0.4, pop));
      op(fRight, P(t, mid('framing', 0.42), 0.4, pop));
    }
    if (t >= at('derive') && t <= end('derive') + 0.3) {
      op(s1, P(t, at('derive') + 0.15, 0.4, pop));
      a1.set(P(t, mid('derive', 0.24), 0.4, easeOut));
      op(s2, P(t, mid('derive', 0.28), 0.4, pop));
      a2.set(P(t, mid('derive', 0.46), 0.4, easeOut));
      op(s3, P(t, mid('derive', 0.5), 0.4, pop));
      attr(tildeBox, 'stroke-width', 3 + 2.5 * wave(t, 1.0));
    }
    if (t >= at('triggers2') && t <= end('triggers2') + 0.3) {
      const f = clamp((t - at('triggers2')) / Math.max(0.1, end('triggers2') - at('triggers2')));
      tr2G.step(1 + f * 3.2);
    }
  };
});
