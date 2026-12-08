/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["una propuesta formal", "formal proposal pitching concrete action steps to an institutional authority", "es-ES"],
        ["un diario personal", "private diary; inappropriate for persuading a headteacher or public official", "es-ES"],
        ["la justificación textual", "exact minimal verbatim Spanish quote proving Verdadero or Falso", "es-ES"],
        ["sin embargo", "however; classic self-correction pivot overturning an earlier listening detail", "es-ES"],
        ["External Assessment (75%)", "Paper 1 Writing (25%), Paper 2 Reading (25%), and Paper 2 Listening (25%)"]
      ],
      qs: [
        {
          q: "What percentage of your overall IB Diploma Spanish B grade comes from External Assessment (Paper 1 + Paper 2)?",
          o: ["50% (25% Paper 1 + 25% Paper 2)", "75% (25% Paper 1 + 25% Reading + 25% Listening)", "60% (30% Paper 1 + 30% Paper 2)", "80% (40% Paper 1 + 40% Paper 2)"],
          a: 1,
          e: "External assessment accounts for 75% of IB Spanish B: Paper 1 Writing (25%), Paper 2 Reading (25%), and Paper 2 Listening (25%), alongside the 25% Individual Oral IA."
        },
        {
          q: "Sofía writes 'un diario personal' to persuade la directora on Paper 1 and copies a 3-line sentence on Paper 2 Reading. What happens to her marks?",
          o: ["Full marks if her Spanish grammar is B2–C1", "Criterion C caps at 1–2/6 and over-long Reading lifts earn 0 marks", "Criterion C stays at 5/6 and Reading awards half credit", "Only Criterion A is affected on both papers"],
          a: 1,
          e: "Picking an inappropriate text type caps Paper 1 Criterion C at 1–2/6, and copying extra irrelevant clauses on Paper 2 Reading forfeits the justification mark."
        }
      ]
    },
    writing: {
      title: "Paper 1: T-A-P-R & optimal text type",
      words: [
        ["el destinatario", "target audience determining informal tú/vosotros versus formal usted register", "es-ES"],
        ["el propósito comunicativo", "communicative purpose: persuade, inform, propose, reflect or protest", "es-ES"],
        ["una carta formal", "official letter using usted, Estimado/a Sr./Sra.: and Atentamente,", "es-ES"],
        ["un editorial", "unsigned newspaper stance written in institutional plural nosotros", "es-ES"],
        ["T-A-P-R Decoder", "Theme, Audience, Purpose, Register decoded in 4 minutes before writing"],
        ["A-C-P-M-V Pillars", "Audience, Context, Purpose, Meaning, Variation assessed in Criterion C"]
      ],
      qs: [
        {
          q: "What are the official IB Spanish B Paper 1 durations and word-count zones for SL versus HL?",
          o: ["SL: 1h, 200–300w | HL: 1h 15m, 350–500w", "SL: 1h 15m, 250–400w | HL: 1h 30m, 450–600w", "SL: 1h 30m, 250–400w | HL: 2h, 450–600w", "SL: 1h 15m, 300–450w | HL: 1h 30m, 500–700w"],
          a: 1,
          e: "Paper 1 is 30 marks (A 12 / B 12 / C 6): SL is 1h 15m for 250–400 words (sweet spot 330–380w); HL is 1h 30m for 450–600 words (sweet spot 510–570w)."
        },
        {
          q: "You must persuade la directora to launch a mandatory digital-citizenship programme. Which single text type unlocks 5–6/6 on Criterion C?",
          o: ["Un diario personal (inappropriate)", "Un artículo (acceptable only)", "Una propuesta formal (most appropriate)", "Any of the three, provided verb tenses are accurate"],
          a: 2,
          e: "Una propuesta formal matches the formal usted audience (la directora) and concrete institutional action plan, unlocking 5–6/6; un artículo caps around 3–4/6 and un diario personal at 1–2/6."
        }
      ]
    },
    reading: {
      title: "Paper 2 Reading: M-I-N-I quotes & synonyms",
      words: [
        ["Verdadero / Falso", "True or False task requiring BOTH box and exact Spanish quote", "es-ES"],
        ["la palabra equivalente", "synonym matching locked to line range and grammatical class", "es-ES"],
        ["fomentar / promover", "matching infinitive verbs meaning to promote or encourage", "es-ES"],
        ["reducir / disminuir", "matching infinitive verbs meaning to decrease or reduce", "es-ES"],
        ["M-I-N-I Quote Rule", "Minimal, Identical verbatim Spanish, No extra tail, Intact proof"]
      ],
      qs: [
        {
          q: "In the bike-lanes extract, why does copying ONLY «considera que las rutas carecen de iluminación nocturna y resultan peligrosas» earn the mark while copying the entire 20 km sentence earns 0?",
          o: ["IB forbids quotes longer than five words", "Over-long lifts include irrelevant clauses that blur whether you identified the exact proof", "You must always translate justification quotes into English", "The 20 km clause proves the statement is Falso"],
          a: 1,
          e: "Paper 2 Reading markschemes reject excessive lifting when irrelevant extra clauses obscure exact proof; copy only the minimal verbatim clause that proves Verdadero or Falso."
        },
        {
          q: "How should you budget your 1 hour on Paper 2 Reading (40 marks, 25%) and tackle synonym matching?",
          o: ["20m each text; pick any word with a similar meaning anywhere in the text", "15m Text A, 20m Text B, 25m Text C; obey the line range and match exact part of speech", "25m Text A, 20m Text B, 15m Text C; leave uncertain items blank to avoid penalties", "Read all three passages completely first before looking at any questions"],
          a: 1,
          e: "Pace ~15m Text A, ~20m Text B, ~25m Text C (densest). For synonyms, lock BOTH the stated line range and the grammatical class (e.g., infinitive ↔ infinitive), and never leave blanks."
        }
      ]
    },
    referents: {
      title: "Paper 2 Reading: referents, cohesion & tone",
      words: [
        ["el referente pronominal", "noun or whole clause that a pronoun points back to", "es-ES"],
        ["lo / esto / lo cual", "neutral pronouns typically summarising an entire preceding clause or idea", "es-ES"],
        ["actualmente", "currently or nowadays (false friend: never means actually)", "es-ES"],
        ["el éxito", "success (false friend: never means exit)", "es-ES"],
        ["soportar / asistir a", "to endure and to attend (false friends: not support or assist)", "es-ES"],
        ["escepticismo crítico", "critical scepticism; Text C tone distinguishing author stance from cited views", "es-ES"]
      ],
      qs: [
        {
          q: "In «La reforma educativa pretende reducir el abandono escolar, pero esta todavía genera debate», what does 'esta' refer to?",
          o: ["el abandono escolar (nearest noun)", "la reforma educativa (feminine singular match)", "un debate escolar (following noun)", "the entire preceding paragraph"],
          a: 1,
          e: "Never blindly pick the nearest noun: 'esta' is feminine singular, so it skips nearer masculine 'el abandono escolar' and locks onto 'la reforma educativa'."
        },
        {
          q: "Which set of English translations avoids ALL five classic Paper 2 false-friend traps?",
          o: ["actualmente = actually; éxito = exit; realizar = realise", "actualmente = currently; éxito = success; realizar = carry out; soportar = endure; asistir a = attend", "actualmente = currently; soportar = support; asistir a = assist", "éxito = success; realizar = realise; asistir a = attend"],
          a: 1,
          e: "All five are notorious false friends: actualmente (currently), éxito (success), realizar (carry out), soportar (endure), and asistir a (attend)."
        }
      ]
    },
    listening: {
      title: "Paper 2 Listening: pivots, traps & accents",
      words: [
        ["no obstante / en realidad", "listening pivot signals cancelling an earlier bait detail or assumption", "es-ES"],
        ["la distinción", "Peninsular Spanish /θ/ pronunciation of z, ce, ci versus /s/", "es-ES"],
        ["el seseo", "Latin American and Andalusian /s/ pronunciation of z, ce, ci, s", "es-ES"],
        ["el sheísmo / voseo", "Rioplatense /ʃ/ sound on ll/y plus vos verb forms (vos sabés)", "es-ES"],
        ["ordenador / computadora", "Peninsular versus Latin American words for computer (also móvil/celular)", "es-ES"],
        ["Two-Play Protocol", "4m/2m pre-read, Play 1 shadow-note arrows, Play 2 verify pivots"]
      ],
      qs: [
        {
          q: "In the Guadalajara urban garden track, speakers estimated 40 volunteers, got 18 in month one, «no obstante, hoy colaboran regularmente 35 vecinos». What is the answer for 'en la actualidad'?",
          o: ["40 (initial estimate)", "18 (first month)", "35 (true current figure after pivot 'no obstante')", "58 (40 plus 18)"],
          a: 2,
          e: "40 and 18 are past distractors; the self-correction pivot 'no obstante' paired with 'hoy' delivers the true current answer: 35."
        },
        {
          q: "Which option accurately pairs Peninsular Spanish and Latin American everyday listening vocabulary?",
          o: ["Spain: computadora, celular, carro ↔ LatAm: ordenador, móvil, coche", "Spain: ordenador, móvil, coche, zumo ↔ LatAm: computadora, celular, carro/auto, jugo", "Spain: jugo, departamento, vos ↔ LatAm: zumo, piso, vosotros", "Spain uses seseo and ustedes everywhere while LatAm uses distinción"],
          a: 1,
          e: "Spain uses ordenador, móvil, coche, zumo, piso (with distinción and vosotros), while Latin America uses computadora, celular, carro/auto, jugo, departamento (with seseo and ustedes)."
        }
      ]
    },
    hlpolish: {
      title: "[HL] Proofreading & Band 10–12 polish",
      words: [
        ["de ahí que + subjuntivo", "hence / which is why; HL C1 connector ALWAYS demanding subjunctive", "es-ES"],
        ["el sistema educativo", "Greek -ma noun is masculine, requiring masculine adjective agreement", "es-ES"],
        ["tomar una decisión", "to make a decision (avoid English calque hacer una decisión)", "es-ES"],
        ["darse cuenta de", "to realise (avoid false friend realizar, meaning to carry out)", "es-ES"],
        ["Si bien es cierto que…", "C1 concessive frame introducing a balanced counter-argument before no obstante", "es-ES"],
        ["T-C-S-P-V Sweep", "5-min HL edit: Tildes, Concordancia, Subjuntivo, Por/Para, Variedad C1"]
      ],
      qs: [
        {
          q: "[HL] Which correction fixes BOTH errors in «El sistema educativa falla; de ahí que los colegios deben reformarlo»?",
          o: ["educativa … deban", "educativo … deben", "educativo … deban", "educativos … deberían"],
          a: 2,
          e: "Greek -ma nouns like 'el sistema' are masculine ('educativo'), and the C1 consequence connector 'de ahí que' ALWAYS triggers the subjunctive ('deban')."
        },
        {
          q: "[HL] Why does a polished 530-word HL Paper 1 with T-C-S-P-V proofreading outscore a 680-word draft packed with rare dictionary words?",
          o: ["Examiners stop reading strictly at word 450", "510–570w preserves editing time for near-zero slips and rewards controlled sophistication over forced calques", "Writing over 600 words triggers automatic 0 marks on Criterion A", "Counter-arguments are forbidden above 600 words"],
          a: 1,
          e: "Exceeding the 600-word ceiling leaves zero time for the T-C-S-P-V sweep and invites fatigue slips; Band 10–12 rewards crisp 510–570w prose with 3–4 accurate C1 structures and balanced synthesis."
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
