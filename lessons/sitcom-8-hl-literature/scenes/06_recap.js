/* Scene 6: Save yourself some marks (4 HL Literature memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const banner = ibspbCard(d.fg,
    '**SAVE YOURSELF SOME MARKS · HL ONLY**\nFour HL Literature memory hooks + six IB Individual Oral examiner traps',
    { w: 720, size: 26, stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const hk1 = ibspbCard(d.fg, '**V–E–C–P:** Voz · Espacio/tiempo · Campos/recursos · Puente', { w: 720, size: 18.5, icon: 'tick', stroke: IBSPB.accent, boldFill: '#FB7185' });
  const hk2 = ibspbCard(d.fg, '**T–E–M:** Técnica + cita breve → Efecto / Tono → Mensaje / Tema', { w: 720, size: 18.5, icon: 'tick', stroke: IBSPB.emerald, boldFill: '#56D69B' });
  const hk3 = ibspbCard(d.fg, '**P–E–E–C:** Paraphrase → Evaluate (si bien) → Evidence → Connect', { w: 720, size: 18.5, icon: 'tick', stroke: IBSPB.sky, boldFill: '#38BDF8' });
  const hk4 = ibspbCard(d.fg, '**20 prep · 3–4 / 4–5 / 5–6 · 12–6–6–6** = **30 marks (25% HL)**', { w: 720, size: 18.5, icon: 'tick', stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · SET-TEXT MYTH & 20-MIN PREP', '✗  Assuming IB has prescribed set texts, or thinking HL prep is 15 min\n✓  **ZERO set texts** (2 Spanish works) · HL prep is **20 minutes** (not 15)!'],
    ['t2', 'TRAP 2 · PROSE SCRIPT & 4:00 CUTOFF', '✗  Bringing pre-written notes, writing full sentences, or passing 4:00\n✓  **≤10 brief cues** (4–8 words, zero prose) · Land conclusion at **3:30–3:50**!'],
    ['t3', 'TRAP 3 · FEATURE-SPOTTING & PLOT DUMP', '✗  Listing 8 terms («es muy interesante») or retelling the whole plot\n✓  Spend **~40%** on **2–3 T–E–M devices** + **Backward-Forward Pair** for work!'],
    ['t4', 'TRAP 4 · CALQUES & INDICATIVE DRIFT', '✗  «el carácter», «la parcela», «foreshadowamiento», or «de ahí que refleja»\n✓  **el personaje · la trama · el presagio** · **De ahí que + SUBJUNTIVO (refleje)**!'],
    ['t5', 'TRAP 5 · DRAMA & UNRELIABLE NARRATORS', '✗  Ignoring **las acotaciones** in plays or equating narrator with author\n✓  Analyse stage directions/silences · Keep **narrador protagonista** ≠ author!'],
    ['t6', 'TRAP 6 · PART 3 STALL & PASSIVE REPLIES', '✗  Staying on the novel in Part 3, 5s yes/no answers, or guessing blindly\n✓  Pivot to a **new Prescribed Theme**, run **P–E–E–C**, ask politely if unsure!'],
  ].map(([id, tab, text]) => [id, ibspbCard(d.fg, text, { w: 716, size: 21, tab, tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 245, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'sofia', cast: { sofia: { x: 245, y: 455, s: 0.98, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 196);
  d.pop(hk2, mid('hooks', 0.18), end('hooks') + 0.25, 775, 316);
  d.pop(hk3, mid('hooks', 0.36), end('hooks') + 0.25, 775, 436);
  d.pop(hk4, mid('hooks', 0.54), end('hooks') + 0.25, 775, 556);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
