/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [
        ["Compartir el planeta", "Theme 5: ecological survival, human rights, ethical globalisation and territorial balance", "es-ES"],
        ["la conservación", "environmental conservation (never false friend preservativos, which means condoms)", "es-ES"],
        ["el discurso", "formal public speech using ustedes and inclusive nosotros for summits", "es-ES"],
        ["pese a", "despite; without que it takes a noun or infinitive only", "es-ES"],
        ["de ahí que", "HL C1 consecutive connector that ALWAYS takes the subjunctive", "es-ES"]
      ],
      qs: [
        {
          q: "In Sofía's draft summit speech, she asks delegates to use more 'preservativos' for nature. Why does Profe Gil sound the false-friend alarm?",
          o: ["Preservativos means pesticides", "Preservativos means condoms; environmental preservation is la conservación", "Preservativos only refers to solar panels", "Preservativos must take the subjunctive"],
          a: 1,
          e: "Preservativos means condoms in Spanish; use 'la conservación' for environmental preservation (or 'los conservantes' for food preservatives)."
        },
        {
          q: "Which fix corrects BOTH grammar errors in 'pese a tenemos sequía, de ahí que es urgente'?",
          o: ["pese a tenemos sequía … de ahí que sea urgente", "pese a la sequía … de ahí que sea urgente", "pese a la sequía … de ahí que es urgente", "pese a que la sequía … de ahí que sea urgente"],
          a: 1,
          e: "Bare 'pese a' (without 'que') takes a noun or infinitive ('pese a la sequía'), and HL 'de ahí que' ALWAYS demands the subjunctive ('sea')."
        }
      ]
    },
    planeta: {
      title: "5.1 Medio ambiente y crisis climática",
      words: [
        ["el sumidero de carbono", "carbon sink; vital global role played by the Amazon rainforest", "es-ES"],
        ["el estrés hídrico", "chronic water stress affecting Andalusia, Murcia, Almería and northern Mexico", "es-ES"],
        ["la economía circular", "model prioritising the 4Rs: reducir, reparar, reutilizar y reciclar", "es-ES"],
        ["la obsolescencia programada", "designing consumer goods to fail early under linear use-and-throw", "es-ES"],
        ["la huella de carbono", "carbon footprint; B2–C1 upgrade over generic IGCSE pollution phrases", "es-ES"],
        ["las fuentes renovables", "renewable energy sources generating over 98% of Costa Rica's electricity", "es-ES"]
      ],
      qs: [
        {
          q: "Which real Hispanophone policy helped Costa Rica expand forest cover from roughly a quarter in the 1980s to over half today?",
          o: ["Spain's Ley de Memoria Democrática", "Costa Rica's 1996 Pago por Servicios Ambientales (PES) law", "Bogotá's weekly Ciclovía initiative", "Chile's Iquique free-trade textile zone"],
          a: 1,
          e: "Costa Rica's 1996 Pago por Servicios Ambientales (PES) law reversed severe deforestation while the country generates over 98% of electricity from renewables."
        },
        {
          q: "Why is Parque Nacional de Doñana in Andalusia a flagship IB Spanish B case study?",
          o: ["It is Latin America's largest informal mining zone", "Groundwater over-extraction for strawberry farms pits rural livelihoods against wetland survival", "It produces 98% of Spain's geothermal electricity", "It is a desert graveyard for discarded fast-fashion garments"],
          a: 1,
          e: "Multi-year drought and illegal boreholes serving intensive strawberry agriculture around Doñana vividly illustrate the clash between rural livelihoods and ecosystem preservation."
        }
      ]
    },
    concesivas: {
      title: "5.1 Aunque, a pesar de y pese a",
      words: [
        ["aunque + indicativo", "even though; states a verified, known fact in the present or past", "es-ES"],
        ["aunque + subjuntivo", "even if; expresses an uncertain, hypothetical, future or dismissed concession", "es-ES"],
        ["a pesar de / pese a", "despite + noun or infinitive; add que ONLY before a conjugated verb", "es-ES"],
        ["por mucho que", "no matter how much; emphatic concession taking the subjunctive", "es-ES"],
        ["F-I / I-S rule", "Fact takes Indicative (even though); If takes Subjunctive (even if)"]
      ],
      qs: [
        {
          q: "Choose the correct verb forms: (1) 'Aunque _____ (llover) menos cada año en el sur de España, se despilfarra agua.' (2) 'Aunque _____ (aumentar) el precio de los paneles el próximo año, será rentable.'",
          o: ["llueva … aumenta", "llueve … aumente", "llueva … aumente", "llueve … aumenta"],
          a: 1,
          e: "Sentence 1 states a known, observed climate trend (indicative: 'llueve'); sentence 2 refers to an uncertain future ('el próximo año', subjunctive: 'aumente')."
        },
        {
          q: "Which sentence uses 'pese a' accurately with concise B2–C1 nominalisation?",
          o: ["Pese a hay mucha sequía en Murcia, se exporta fruta.", "Pese a tenemos leyes forestales, continúa la tala ilegal.", "Pese a la grave sequía en Murcia, el sector agrícola mantiene sus exportaciones.", "Pese a que la grave sequía en Murcia, el sector agrícola mantiene sus exportaciones."],
          a: 2,
          e: "'Pese a' without 'que' takes a noun phrase ('la grave sequía') or infinitive; adding 'que' requires a conjugated verb."
        }
      ]
    },
    derechos: {
      title: "5.2 Derechos humanos, igualdad y paz",
      words: [
        ["la consulta previa", "free, prior and informed consent owed to pueblos originarios under ILO 169", "es-ES"],
        ["la brecha salarial", "gender pay gap; key vocabulary alongside el techo de cristal", "es-ES"],
        ["la equidad", "adjusting support so historically marginalised groups achieve fair outcomes", "es-ES"],
        ["la justicia restaurativa", "restorative justice central to Colombia's 2016 Acuerdo de Paz", "es-ES"],
        ["vulnerar derechos", "to violate human rights (more formal than everyday verb violar)", "es-ES"],
        ["proteja / garantice", "spelling-change present subjunctives (g→j, z→c) in advocacy clauses", "es-ES"]
      ],
      qs: [
        {
          q: "Complete BOTH advocacy subjunctive blanks accurately: (1) 'Instamos al Estado a que _____ (proteger) a los defensores ambientales.' (2) 'No existe ningún tratado que _____ (poder) vulnerar derechos.'",
          o: ["protega … puede", "proteja … pueda", "proteja … puede", "protega … pueda"],
          a: 1,
          e: "Advocacy verbs ('instar a que') and negated antecedents ('no existe ningún… que') both trigger subjunctive; 'proteger' shifts g→j ('proteja') and 'poder' shifts o→ue ('pueda')."
        },
        {
          q: "Paper 1 asks for a speech (discurso) to delegates and civic leaders at a regional youth summit. Which opening and register fit Criterion C?",
          o: ["'¡Hola chicos!' with casual tú throughout", "'Estimados delegados, autoridades y jóvenes comprometidos…' with ustedes and inclusive nosotros", "A bulleted personal blog post with emojis", "A newspaper headline followed by third-person Q&A"],
          a: 1,
          e: "A regional summit speech is a formal public context requiring a formal vocative, plural 'ustedes', inclusive 'nosotros', rhetorical questions and clear calls to action."
        }
      ]
    },
    globalizacion: {
      title: "5.3 Globalización, ética y territorio",
      words: [
        ["el éxodo rural", "rural-to-urban migration linking la España vaciada and Latin American megacities", "es-ES"],
        ["el comercio justo", "fair trade ensuring minimum prices, dignified conditions and trazabilidad", "es-ES"],
        ["el ecoblanqueo", "greenwashing; projecting a green image while fuelling fast-fashion overconsumption", "es-ES"],
        ["la España vaciada", "depopulated inland Spanish provinces like Soria, Teruel, Cuenca and Zamora", "es-ES"],
        ["el urbanismo social", "Medellín's equitable urban design uniting hillside comunas via Metrocable", "es-ES"],
        ["la propuesta", "formal Paper 1 text type with structured headings addressed to authorities", "es-ES"]
      ],
      qs: [
        {
          q: "Which Chilean desert has become an international symbol of discarded fast-fashion garments imported via Iquique?",
          o: ["El desierto de Sonora", "El desierto de Atacama", "La Patagonia", "El Parque Nacional de Doñana"],
          a: 1,
          e: "Northern Chile's Atacama Desert accumulates tens of thousands of tonnes of unsold and discarded fast-fashion clothing each year via Iquique's free-trade zone."
        },
        {
          q: "You must pitch a concrete rural broadband and youth-housing plan to the mayor (el alcalde) of a depopulated Spanish town. Which text type and agreement are correct?",
          o: ["Un blog personal; 'la gente exigen fibra óptica'", "Una propuesta (formal usted); 'la gente exige fibra óptica'", "Una entrevista; 'las personas exige fibra óptica'", "Un folleto informal; 'la gente son jóvenes'"],
          a: 1,
          e: "'Una propuesta' matches an institutional audience ('el alcalde') and policy purpose on Criterion C, and 'la gente' is grammatically singular ('exige')."
        }
      ]
    },
    argumentacionhl: {
      title: "[HL] Contraargumentación C1",
      words: [
        ["si bien es cierto que", "while it is true that (+ indicative); respectful HL concession opener", "es-ES"],
        ["no obstante", "nevertheless; high-register rebuttal pivot always framed by commas", "es-ES"],
        ["de ahí que + subjuntivo", "hence / that is why; ALWAYS takes subjunctive even for facts", "es-ES"],
        ["no es que … sino que", "it is not that (+ subjunctive), but rather that (+ indicative)", "es-ES"],
        ["carezcan", "present subjunctive of carecer (-cer→-zc-) after no es que", "es-ES"],
        ["C-R-E-S Blueprint", "Concedo → Refuto → Evidencio → Sintetizo for Band 10–12 HL paragraphs"]
      ],
      qs: [
        {
          q: "[HL] Complete the Band 12 sentence accurately: 'El agua dulce es finita; de ahí que las administraciones _____ (deber) priorizar el riego eficiente.'",
          o: ["deben", "deban", "debían", "deberán"],
          a: 1,
          e: "Standard academic Spanish ALWAYS requires the subjunctive after 'de ahí que' ('deban', 'sea', 'resulte'), even when stating an objective consequence."
        },
        {
          q: "[HL] Which sentence correctly fixes the false-dichotomy trap about la España vaciada?",
          o: ["No es que los jóvenes odian la vida rural, pero faltan empleos.", "No es que los jóvenes odien la vida rural, sino que falten empleos.", "No es que los jóvenes odien la vida rural, sino que faltan empleos cualificados.", "No es que los jóvenes odian la vida rural, sino que faltan empleos."],
          a: 2,
          e: "'No es que' negates a cause and triggers subjunctive ('odien'), while 'sino que' (never 'pero') affirms the real cause in the indicative ('faltan')."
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
