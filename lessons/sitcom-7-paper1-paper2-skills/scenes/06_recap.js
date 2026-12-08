/* Scene 6: Save yourself some marks (4 exam-craft memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibspbDirector(S);

  d.add('room', ibspbRoom(d.bg));
  d.who('sofia'); d.who('profe_gil'); d.who('registro'); d.who('modo'); d.who('cultura');

  const banner = ibspbCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour exam-craft memory hooks + six high-yield Paper 1 & Paper 2 traps',
    { w: 720, size: 26, stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const hk1 = ibspbCard(d.fg, '**T-A-P-R:** Theme · Audience · Purpose · Register (4-min P1 decode!)', { w: 720, size: 18, icon: 'tick', stroke: IBSPB.emerald, boldFill: '#56D69B' });
  const hk2 = ibspbCard(d.fg, '**A-C-P-M-V:** Audience · Context · Purpose · Meaning · Variation (Crit C)', { w: 720, size: 18, icon: 'tick', stroke: IBSPB.sky, boldFill: '#38BDF8' });
  const hk3 = ibspbCard(d.fg, '**M-I-N-I:** Minimal · Identical Spanish · No extra tail · Intact proof', { w: 720, size: 18, icon: 'tick', stroke: IBSPB.accent, boldFill: '#FB7185' });
  const hk4 = ibspbCard(d.fg, '**[HL] T-C-S-P-V:** Tildes · Concordancia · Subjuntivo · Por/Para · Variedad C1', { w: 720, size: 17.5, icon: 'tick', stroke: IBSPB.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · TEXT-TYPE CAP & REGISTER DRIFT', '✗  Assuming any of the 3 text types gets 6/6, or mixing **tú** & **usted**\n✓  Only the **Most Appropriate** option unlocks **5–6/6** · Stay 100% consistent!'],
    ['t2', 'TRAP 2 · OVER-LONG OR PARAPHRASED QUOTES', '✗  Copying a whole 3-line paragraph or paraphrasing on V/F + Justificación\n✓  Over-long lifts earn **0 marks** — lift ONLY the **exact minimal Spanish clause**!'],
    ['t3', 'TRAP 3 · NEAREST NOUN & WRONG WORD CLASS', '✗  Picking the closest noun for a referent or wrong part of speech for a synonym\n✓  Filter **Gender × Number × Logic** · Lock **verb ↔ verb** inside the line range!'],
    ['t4', 'TRAP 4 · STOPPING EARLY ON LISTENING', '✗  Locking in the first date or number heard (jueves 16, 40 volunteers)\n✓  Keep listening past **sin embargo, no obstante, en realidad,** and **al final**!'],
    ['t5', 'TRAP 5 · FALSE FRIENDS & BLANK BOXES', '✗  Actualmente ≠ actually · Éxito ≠ exit · Soportar ≠ support · Leaving blanks\n✓  **Currently · Success · Endure** · **Zero negative marking** — answer EVERY box!'],
    ['t6', 'TRAP 6 · [HL] 680w BLOAT & DE AHÍ QUE', '✗  Writing 680w with zero T-C-S-P-V, English calques, or «de ahí que es»\n✓  Hit **510–570w** · **Tomar una decisión** · **De ahí que** ALWAYS takes **subjunctive**!'],
  ].map(([id, tab, text]) => [id, ibspbCard(d.fg, text, { w: 716, size: 21, tab, tabCol: '#B91C1C', stroke: IBSPB.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { profe_gil: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { sofia: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'registro', cast: { registro: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'profe_gil', cast: { profe_gil: { x: 245, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'modo', cast: { modo: { x: 245, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'cultura', cast: { cultura: { x: 245, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'sofia', cast: { sofia: { x: 245, y: 455, s: 0.98, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 194);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 775, 300);
  d.pop(hk3, mid('hooks', 0.38), end('hooks') + 0.25, 775, 406);
  d.pop(hk4, mid('hooks', 0.56), end('hooks') + 0.25, 775, 512);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
