/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["de ahí que refleje", "hence it reflects; C1 trigger always requiring subjunctive", "es-ES"],
        ["HL Individual Oral", "30-mark oral exam worth 25% of IB Spanish B HL"],
        ["Zero IB set texts", "teachers freely select 2 works originally written in Spanish"],
        ["20-minute prep", "HL prep window with 2 ~300-word extracts and no dictionary"],
        ["≤10 micro-bullets", "brief 4–8 word cue phrases; never full prose sentences"]
      ],
      qs: [
        {
          q: "Sofía walks into her HL Individual Oral prep room with pre-written notes and assumes she gets 15 minutes prep on an IB set novel. Which statement is 100% accurate?",
          o: [
            "HL prep is 15 minutes and IB publishes a mandatory reading list.",
            "HL prep is 20 minutes, pre-written notes are forbidden, and IB has zero prescribed set texts.",
            "HL prep is 20 minutes and students may bring one bilingual dictionary.",
            "HL prep is 15 minutes on a visual stimulus plus 5 minutes on a poem."
          ],
          a: 1,
          e: "Spanish B HL has zero prescribed set texts (teachers choose 2 works originally written in Spanish), gives 20 minutes prep (vs SL's 15), and bans pre-written notes and dictionaries."
        },
        {
          q: "Which correction fixes the verb mood in Sofía's sentence 'De ahí que refleja el tema'?",
          o: [
            "De ahí que reflejar el tema",
            "De ahí que reflejaba el tema",
            "De ahí que refleje el tema",
            "De ahí que reflejó el tema"
          ],
          a: 2,
          e: "'De ahí que' always triggers the subjunctive mood, so the present-subjunctive form of 'reflejar' is 'refleje'."
        }
      ]
    },
    prep: {
      title: "[HL] 20-Min Prep & 4-Layer Read",
      words: [
        ["el narrador equisciente", "limited third-person narrator focalised through one character's mind", "es-ES"],
        ["el punto de inflexión", "turning point where mood, tension, or power shifts", "es-ES"],
        ["las acotaciones", "italicised stage directions showing gestures, props, lighting, or silence", "es-ES"],
        ["la puesta en escena", "theatrical staging, spatial layout, props, and offstage sound", "es-ES"],
        ["V–E–C–P", "4-layer close read: Voz, Espacio/tiempo, Campos/recursos, Puente"]
      ],
      qs: [
        {
          q: "During minutes 13–18 of HL IO prep, why does Student B's 8-word cue ('Sobre azul intacto → símbolo futuro vs deber familiar') outscore Student A's 250-word full script?",
          o: [
            "IB requires every bullet point to be written in English.",
            "Short cues protect spontaneous fluency and natural intonation (Criterion A) while preventing rehearsed plot summary.",
            "Examiners subtract 6 marks if a student uses fewer than 10 bullets.",
            "Full sentences are only permitted when analysing drama extracts."
          ],
          a: 1,
          e: "Reading full sentences aloud damages Criterion A natural intonation and eye contact; up to 10 brief 4–8 word cues keep delivery spontaneous and grounded in the extract."
        },
        {
          q: "If your ~300-word HL extract comes from a play (such as Lorca's 'La casa de Bernarda Alba' [Example work — not a set text]), what should replace 'voz narrativa' in Layer 1?",
          o: [
            "Chapter titles and page numbers only",
            "A biography of the playwright's childhood",
            "Las acotaciones, turnos de palabra, silencios, and puesta en escena",
            "Memorised reviews from Spanish newspapers"
          ],
          a: 2,
          e: "In theatrical extracts, stage directions ('las acotaciones'), dialogue interruptions ('turnos de palabra'), silences, and staging ('puesta en escena') are primary literary evidence."
        }
      ]
    },
    voces: {
      title: "[HL] Voice, Time & Hispanic Craft",
      words: [
        ["el estilo indirecto libre", "3rd-person prose absorbing inner thoughts without quotes or reporting verbs", "es-ES"],
        ["la analepsis", "narrative flashback revealing earlier causes or past trauma", "es-ES"],
        ["el presagio", "foreshadowing clue hinting at an approaching crisis or ending", "es-ES"],
        ["el realismo mágico", "extraordinary or supernatural elements narrated calmly as everyday reality", "es-ES"],
        ["el personaje", "a literary character (never false friend el carácter)", "es-ES"],
        ["la trama", "the plot of a literary work (also el argumento)", "es-ES"]
      ],
      qs: [
        {
          q: "A third-person narrator writes without quotation marks or 'pensó que': '¿Y si jamás regresaba? Nadie en la plaza la perdonaría.' Which Spanish term names this technique?",
          o: [
            "la prolepsis",
            "el estilo indirecto libre",
            "la acotación dramática",
            "la ironía verbal"
          ],
          a: 1,
          e: "'El estilo indirecto libre' (free indirect discourse) blends third-person verbs with a character's raw questions and idioms, narrowing psychological distance."
        },
        {
          q: "Which trio of Spanish literary terms avoids ALL common English calque mistakes?",
          o: [
            "el carácter (character), la parcela (plot), el foreshadowamiento (foreshadowing)",
            "el personaje (character), la trama (plot), el presagio (foreshadowing)",
            "el carácter (character), el argumento (plot), el presagio (foreshadowing)",
            "el personaje (character), la parcela (plot), el desenlace (foreshadowing)"
          ],
          a: 1,
          e: "Use 'el personaje' (not 'el carácter'), 'la trama' or 'el argumento' (not 'la parcela'), and 'el presagio' (never invented Spanglish)."
        }
      ]
    },
    tem: {
      title: "[HL] T–E–M Analysis & C1 Verbs",
      words: [
        ["el símil", "explicit comparison using como, igual que, or parece", "es-ES"],
        ["la sinestesia", "blending two different senses, such as silencio amargo", "es-ES"],
        ["el campo semántico", "cluster of words sharing an emotional meaning area", "es-ES"],
        ["evidencia / encarna", "Band 10–12 analytical verbs upgrading flat muestra or dice", "es-ES"],
        ["T–E–M triangle", "Técnica + short quote → Efecto/Tono → Mensaje/Tema"]
      ],
      qs: [
        {
          q: "In the 'San Lorenzo' extract, village time 'giraba en círculos estrechos, igual que el agua al hundirse por un sumidero'. Which literary device is signalled by 'igual que'?",
          o: [
            "la hipérbole",
            "el símil (or comparación)",
            "la sinestesia",
            "el monólogo interior"
          ],
          a: 1,
          e: "Explicit comparative connectors like 'igual que' or 'como' signal 'el símil' (simile), here intensifying the claustrophobic sense of stagnation."
        },
        {
          q: "Why does Candidate 2 score Band 10–12 while Candidate 1 stays in Band 5–6 after spotting the exact same personification?",
          o: [
            "Candidate 2 names at least nine separate literary devices in three minutes.",
            "Candidate 2 links the device and short quote to its tonal effect and wider thematic message (T–E–M).",
            "Candidate 2 avoids quoting any Spanish words from the extract.",
            "Candidate 2 repeats 'es muy interesante' after every point."
          ],
          a: 1,
          e: "Bare feature-spotting scores poorly; deeply analysing 2–3 interwoven devices through Técnica + cita → Efecto → Mensaje with C1 verbs unlocks top bands."
        }
      ]
    },
    puente: {
      title: "[HL] The 4-Block Presentation Bridge",
      words: [
        ["el desenlace", "the ending or resolution of a literary work", "es-ES"],
        ["la España vaciada", "rural depopulation and youth urban migration in contemporary Spain", "es-ES"],
        ["más allá del plano individual", "beyond the individual level; C1 bridge to cultural context", "es-ES"],
        ["queda abierta la pregunta de si", "the question remains open whether; plants a Part 2 seed", "es-ES"],
        ["Backward–Forward Pair", "1 cause before extract + 1 evolution after; zero plot dump"]
      ],
      qs: [
        {
          q: "In the 4-Block HL IO presentation blueprint (target 3:30–3:50, hard cutoff 4:00), roughly how much time should be devoted to Block 2 (close analysis of the extract)?",
          o: [
            "About 10% (~20 seconds), after a full chapter-by-chapter plot summary",
            "About 40% (~90 seconds), making close extract analysis the core engine",
            "About 85%, leaving no time for cultural context or Prescribed Themes",
            "Exactly 5 minutes before the teacher interrupts"
          ],
          a: 1,
          e: "Allocating ~40% (~90 seconds) to close extract analysis proves Criterion B1 depth before bridging outward to the whole work (~27%) and theme/reflection (~15%)."
        },
        {
          q: "How should Block 3 prove mastery of the whole literary work without falling into a plot-summary trap?",
          o: [
            "Retell every chapter from Chapter 1 to the epilogue in chronological order.",
            "Use the Backward–Forward Pair: 1 cause before the extract and 1 evolution toward el desenlace.",
            "Avoid mentioning anything outside the 300-word extract.",
            "Recite general stereotypes such as 'en España la familia siempre es importante'."
          ],
          a: 1,
          e: "Citing one backward cause and one forward evolution proves whole-work understanding in ~35 seconds, leaving room for specific Hispanic socio-historical context."
        }
      ]
    },
    discusion: {
      title: "[HL] 30-Mark Rubric & P–E–E–C",
      words: [
        ["si bien… no obstante…", "although… nevertheless…; concessive frame for balanced critical nuance", "es-ES"],
        ["Disculpe, ¿se refiere usted a…?", "polite clarification request that demonstrates strong Criterion C skills", "es-ES"],
        ["es decir, que tenga…", "calm self-repair phrase protecting Criterion A grammatical control", "es-ES"],
        ["Criterion A (12/30)", "Language mark assessed holistically across all 3 parts (40% of IO)"],
        ["P–E–E–C strategy", "Paraphrase → Evaluate → Evidence → Connect back (25–40s turns)"]
      ],
      qs: [
        {
          q: "What is the exact 30-mark breakdown and total recording duration of the IB Spanish B HL Individual Oral?",
          o: [
            "A (10) + B1 (10) + B2 (5) + C (5) = 30 marks over 8–10 minutes",
            "A (12) + B1 (6) + B2 (6) + C (6) = 30 marks over 12–15 minutes",
            "A (15) + B1 (5) + B2 (5) + C (5) = 30 marks over 15–20 minutes",
            "A (12) + B1 (12) + C (6) = 30 marks over 10–12 minutes"
          ],
          a: 1,
          e: "The HL IO lasts 12–15 minutes (Part 1: 3–4m, Part 2: 4–5m, Part 3: 5–6m) and totals 30 marks (25% of HL): A (12) + B1 (6) + B2 (6) + C (6)."
        },
        {
          q: "What MUST happen when the teacher transitions from Part 2 (Follow-Up) to Part 3 (General Discussion, 5–6 minutes)?",
          o: [
            "You keep analysing the same 300-word literary extract line by line.",
            "You deliver a second 4-minute uninterrupted monologue from your cue card.",
            "The conversation pivots away from the book to at least one additional IB Prescribed Theme across Hispanophone cultures.",
            "You stop asking for clarification because asking questions lowers Criterion C."
          ],
          a: 2,
          e: "Part 3 broadens into a general discussion on at least one different Prescribed Theme using specific Hispanic cultural anchors and thoughtful intercultural comparison."
        }
      ]
    }
  };
  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
