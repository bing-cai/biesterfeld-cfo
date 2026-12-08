/* #why and #board: two parts taken over from demandmatch.io on 2026-12-07 (its gap.js, hf-why.js, board.js and the texts
   why*, gp_*, bd_* of its site.js), drawn in this page's look (story.css).
   #why: three lines set word by word, the revenue word struck; the answer; the picture of it (three requests and three
   lots wait, then each request is matched through Demand Match to its stock, one pair at a time).
   #board: the target cascade with its switch; the day runs through it each time it comes into view.
   Everything is drawn again on a language switch; what the old drawing had running is stopped first (off). */
(() => {
  const why = document.getElementById('why'), board = document.getElementById('board');
  if (!why || !board || !window.UI) return;
  const TXT = {
    en: {
      why: ['Requests wait in the inbox.', 'Stock waits in the warehouse.', 'In between, sales are lost.'], loss: 'sales', why4: 'Demand Match brings them together.',
      gp_in: ['Inbox', 'requests waiting', 'answered'], gp_wh: ['Warehouse', 'stock waiting', 'moving'], gp_lost: 'Sales lost',
      gp_req: [['Hanse Closures', 'needs 24 t PP', 'unanswered 3 days', 'offer ready'], ['Medplast', 'needs 6 t PA66 GF30', 'unanswered 26 hours', 'offer ready'], ['Weser Getränketechnik', 'needs 18 t HDPE', 'unanswered 5 days', 'offer ready']],
      gp_stock: [['18 t HDPE', 'Hamburg, bay 14', '210 days in stock', 'matched to Weser'], ['24 t PP 7032E3', 'Rotterdam', '48 days in stock', 'matched to Hanse'], ['6 t PA66 GF30', 'Hamburg, bay 3', '95 days in stock', 'matched to Medplast']],
      gp_alt: 'Example: three requests wait in the inbox and three lots wait in the warehouse. Demand Match matches each request to the stock that fits.',
      sample: 'Sample data', note: 'Note',
      bd_h: 'The board sets the number.<br><span class="mute">Every offer follows it.</span>',
      bd_p: 'Demand Match operationalizes the target: every morning each person in sales knows who to call, what to offer and at what price.',
      bd_ex_s: 'An example: polymer prices fall',
      bd_ex: 'Polymer prices fall. Revenue falls with them, but at the same euros per tonne gross profit holds. Steering by revenue would send the team the wrong way. Nobody can rework that for every customer by hand; the engine does it.',
      bd_pts: [['Operationalized', 'The target is in every suggestion, not in a slide deck.'], ['The whole team', 'Everyone in sales works towards the same number on the same day.'], ['Like a CFO', 'Account executives act as finance would, without the finance background.']],
      bd_t: ['Gross profit', 'Gross profit per person', 'Cash tied up in stock'], bd_stage: ['Board target · once a year', 'Demand Match', '07:00', 'Done today'],
      bd_engine: 'Matching engine', bd_engine_s: 'stock · demand · prices · margin',
      bd_people: [['Lena', 'Inside sales'], ['Jonas', 'Account executive'], ['Aylin', 'Field sales'], ['Marc', 'Inside sales']],
      bd_cases: [{ goal: '€144m → €160m', now: '€146.7m so far', end: '€160m', pct: 17, acts: [['Call Hanse Closures: 24 t PP at €1,480/t', '+€3,500'], ['Offer Medplast 6 t PA66 from Hamburg stock', '+€3,100'], ['Raise the tier price at Nordpack by €25/t', '+€1,900'], ['Move 18 t HDPE overstock to Weser', '+€1,400']], done: '+€9,900 gross profit', done_s: '4 of 4 approved by a person and sent' },
        { goal: '€360,000 → €400,000', now: '€366,800 so far', end: '€400,000', pct: 17, acts: [['Approve three prepared offers before 09:00', '+€4,800'], ['Call Hanse Closures: 24 t PP at €1,480/t', '+€3,500'], ['Send Nordpack the prepared price list instead of a visit', '+€1,900'], ['Answer six document requests with one approval', '2 h saved']], done: '+€10,200 gross profit', done_s: 'with the same team, 5 hours of searching saved' },
        { goal: '€150m → €130m', now: '€146.2m today', end: '€130m', pct: 19, acts: [['Offer Hanse Closures 12 t PP from aged stock first', '−€17,800'], ['Place the inbound PA66 with Medplast before it lands', '−€20,400'], ['Clear 9 t ABS, 240 days in stock, at Nordpack', '−€13,300'], ['Move 18 t HDPE overstock to Weser', '−€22,500']], done: '€74,000 less tied up in stock', done_s: '4 of 4 approved by a person and sent' }],
      bd_back: 'Counted back against the target',
    },
    de: {
      why: ['Anfragen warten im Postfach.', 'Bestand wartet im Lager.', 'Dazwischen geht Umsatz verloren.'], loss: 'Umsatz', why4: 'Demand Match bringt beides zusammen.',
      gp_in: ['Postfach', 'Anfragen warten', 'beantwortet'], gp_wh: ['Lager', 'Bestand wartet', 'in Bewegung'], gp_lost: 'Umsatz verloren',
      gp_req: [['Hanse Closures', 'braucht 24 t PP', 'seit 3 Tagen offen', 'Angebot bereit'], ['Medplast', 'braucht 6 t PA66 GF30', 'seit 26 Stunden offen', 'Angebot bereit'], ['Weser Getränketechnik', 'braucht 18 t HDPE', 'seit 5 Tagen offen', 'Angebot bereit']],
      gp_stock: [['18 t HDPE', 'Hamburg, Halle 14', '210 Tage im Lager', 'passt zu Weser'], ['24 t PP 7032E3', 'Rotterdam', '48 Tage im Lager', 'passt zu Hanse'], ['6 t PA66 GF30', 'Hamburg, Halle 3', '95 Tage im Lager', 'passt zu Medplast']],
      gp_alt: 'Beispiel: Drei Anfragen warten im Postfach, drei Posten warten im Lager. Demand Match ordnet jeder Anfrage den passenden Bestand zu.',
      sample: 'Beispieldaten', note: 'Hinweis',
      bd_h: 'Die Geschäftsführung gibt die Zahl vor.<br><span class="mute">Jedes Angebot folgt ihr.</span>',
      bd_p: 'Demand Match operationalisiert das Ziel: Jeden Morgen weiß jede Person im Vertrieb, wen sie anruft, was sie anbietet und zu welchem Preis.',
      bd_ex_s: 'Ein Beispiel: Die Polymerpreise fallen',
      bd_ex: 'Die Polymerpreise fallen. Der Umsatz fällt mit, aber bei gleichen Euro pro Tonne bleibt der Rohertrag stabil. Wer nach Umsatz steuert, schickt das Team in die falsche Richtung. Das kann niemand von Hand für jeden Kunden nachrechnen; die Engine tut es.',
      bd_pts: [['Operationalisiert', 'Das Ziel steckt in jedem Vorschlag, nicht in einer Präsentation.'], ['Das ganze Team', 'Alle im Vertrieb arbeiten am selben Tag auf dieselbe Zahl hin.'], ['Wie ein CFO', 'Der Vertrieb handelt, wie Finance es würde, ohne Finanzhintergrund.']],
      bd_t: ['Rohertrag', 'Rohertrag pro Person', 'Liquidität im Bestand'], bd_stage: ['Ziel der Geschäftsführung · einmal im Jahr', 'Demand Match', '07:00', 'Heute erledigt'],
      bd_engine: 'Matching-Engine', bd_engine_s: 'Bestand · Bedarf · Preise · Marge',
      bd_people: [['Lena', 'Innendienst'], ['Jonas', 'Account Executive'], ['Aylin', 'Außendienst'], ['Marc', 'Innendienst']],
      bd_cases: [{ goal: '144 Mio. € → 160 Mio. €', now: '146,7 Mio. € bisher', end: '160 Mio. €', pct: 17, acts: [['Hanse Closures anrufen: 24 t PP zu 1.480 €/t', '+3.500 €'], ['Medplast 6 t PA66 aus dem Lager Hamburg anbieten', '+3.100 €'], ['Staffelpreis bei Nordpack um 25 €/t anheben', '+1.900 €'], ['18 t HDPE Überbestand an Weser verkaufen', '+1.400 €']], done: '+9.900 € Rohertrag', done_s: '4 von 4 von einem Menschen freigegeben und versendet' },
        { goal: '360.000 € → 400.000 €', now: '366.800 € bisher', end: '400.000 €', pct: 17, acts: [['Drei vorbereitete Angebote vor 9 Uhr freigeben', '+4.800 €'], ['Hanse Closures anrufen: 24 t PP zu 1.480 €/t', '+3.500 €'], ['Nordpack die vorbereitete Preisliste schicken statt hinzufahren', '+1.900 €'], ['Sechs Dokumentenanfragen mit einer Freigabe beantworten', '2 Std. gespart']], done: '+10.200 € Rohertrag', done_s: 'mit demselben Team, 5 Stunden Suchen gespart' },
        { goal: '150 Mio. € → 130 Mio. €', now: '146,2 Mio. € heute', end: '130 Mio. €', pct: 19, acts: [['Hanse Closures zuerst 12 t PP aus Altbestand anbieten', '−17.800 €'], ['PA66 im Zulauf bei Medplast platzieren, bevor es ankommt', '−20.400 €'], ['9 t ABS, 240 Tage im Lager, bei Nordpack abbauen', '−13.300 €'], ['18 t HDPE Überbestand an Weser verkaufen', '−22.500 €']], done: '74.000 € weniger im Bestand gebunden', done_s: '4 von 4 von einem Menschen freigegeben und versendet' }],
      bd_back: 'Wird auf das Ziel angerechnet',
    },
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const DESK = matchMedia('(min-width: 1000px)');
  let off = [], target = 0; // what the current drawing has running; the board target chosen (kept over a language switch)
  const stopAll = () => { off.forEach(fn => { try { fn(); } catch (e) {} }); off = []; };
  const watch = (el, fn, opt) => { const io = new IntersectionObserver(fn, opt); io.observe(el); off.push(() => io.disconnect()); return io; };
  const MARK = '<svg viewBox="0 0 64 64" fill="currentColor"><path class="arc-d" d="M8.0835 30A24 24 0 0 1 55.9165 30H47.8745A16 16 0 0 0 16.1255 30Z"/><path class="arc-s" d="M55.9165 34A24 24 0 0 1 8.0835 34H16.1255A16 16 0 0 0 47.8745 34Z"/></svg>';

  // ------------------------------------------------------------------------------------------------ draw
  function draw(t) {
    const words = (line, l, loss) => line.split(/\s+/).map((w, i) =>
      `<span class="pw${loss && w.replace(/[.,]/g, '') === loss ? ' loss' : ''}" style="--i:${i}"><span>${esc(w)}</span></span>`).join(' ');
    const card = (c, side, r) => `<div class="gp-c gp-${side}" style="--r:${r}"><b>${esc(c[0])}</b><span>${esc(c[1])}</span><em class="w">${esc(c[2])}</em><em class="d">${esc(c[3])}</em></div>`;
    const head = (h, side) => `<p class="gp-h gp-${side}"><i></i><span>${esc(h[0])}</span><em class="w">${esc(h[1])}</em><em class="d">${esc(h[2])}</em></p>`;
    why.innerHTML = `<div class="wrap">
      <h2 class="say say-a">${t.why.map((x, l) => `<span class="ln" style="--l:${l}">${words(x, l, l === 2 ? t.loss : '')}</span>`).join(' ')}</h2>
      <h2 class="say say-end"><span class="ln ln-end">${words(t.why4, 0, '')}</span></h2>
      <div class="gp" data-gap role="img" aria-label="${esc(t.gp_alt)}">
        ${head(t.gp_in, 'a')}${head(t.gp_wh, 'b')}
        ${t.gp_req.map((c, r) => card(c, 'a', r)).join('')}${t.gp_stock.map((c, r) => card(c, 'b', r)).join('')}
        <div class="gp-mid"><p class="gp-lost"><span>${esc(t.gp_lost)}</span></p><p class="gp-hub"><span class="gp-mk">${MARK}</span><b>${esc(t.bd_stage[1])}</b></p></div>
        <p class="gp-s">${esc(t.sample)}</p>
      </div></div>`;
    const c = t.bd_cases[target];
    const note = (n, extra = '') => `<span class="bd-note"><button type="button" aria-expanded="false" aria-controls="bd-n${n}" aria-label="${esc(t.note)} ${n}: ${esc(t.bd_pts[n - 1][0])}">${n}</button><span class="bd-tip" id="bd-n${n}" role="note"><b>${esc(t.bd_pts[n - 1][0])}</b>${esc(t.bd_pts[n - 1][1])}</span></span>`;
    board.innerHTML = `<div class="wrap">
      <div class="bd-txt">
        <h2 class="bd-hd">${t.bd_h}</h2>
        <p class="bd-p">${esc(t.bd_p)}</p>
        <details class="bd-ex"><summary>${esc(t.bd_ex_s)}</summary><p>${esc(t.bd_ex)}</p></details>
      </div>
      <div class="bd-flow" data-board>
        <div class="bd-s bd-goal-c"><p class="bd-k" id="bd-k"><i aria-hidden="true"></i>${esc(t.bd_stage[0])}<em>${esc(t.sample)}</em></p>
          <div class="bd-seg" role="radiogroup" aria-labelledby="bd-k">${t.bd_t.map((x, i) => `<button type="button" role="radio" aria-checked="${i === target}" tabindex="${i === target ? 0 : -1}" data-target="${i}">${esc(x)}</button>`).join('')}</div>
          <div aria-live="polite"><p class="bd-goal">${esc(c.goal)}</p>
          <div class="bd-prog" aria-hidden="true"><i style="width:${c.pct}%"></i></div><p class="bd-progl"><span>${esc(c.now)}</span><span>${esc(c.end)}</span></p></div></div>
        <div class="bd-s bd-eng">${note(1)}<p class="bd-k"><i aria-hidden="true"></i>${esc(t.bd_stage[1])}</p><p class="bd-eng-t">${esc(t.bd_engine)}</p><p class="bd-eng-s">${esc(t.bd_engine_s)}</p><i class="bd-read" aria-hidden="true"></i></div>
        <ol class="bd-people">${t.bd_people.map((p, i) => `<li style="--i:${i}">${i ? '' : note(2)}<p class="bd-k"><span class="bd-time">${esc(t.bd_stage[2])}</span><span class="bd-role">${esc(p[1])}</span></p><b>${esc(p[0])}</b><span>${esc(c.acts[i][0])}</span><em>${esc(c.acts[i][1])}</em></li>`).join('')}</ol>
        <div class="bd-s bd-done">${note(3)}<div><p class="bd-k"><i aria-hidden="true"></i>${esc(t.bd_stage[3])}</p><p class="bd-done-s">${esc(c.done_s)}</p></div><p class="bd-total">${esc(c.done)}</p></div>
        <div class="bd-ret" aria-hidden="true"><span>${esc(t.bd_back)}</span></div>
      </div></div>`;
  }

  // ------------------------------------------------------------------------------------------------ the lines
  // each block of lines plays when it is well inside the screen and is set back once it has left, so it plays again
  function lines() {
    why.querySelectorAll('.say').forEach(h => {
      if (reduce.matches) { h.classList.add('here'); return; }
      watch(h, es => es.forEach(e => { if (e.intersectionRatio >= .6) h.classList.add('here'); else if (!e.isIntersecting) h.classList.remove('here'); }),
        { rootMargin: '-72px 0px -8% 0px', threshold: [0, .6] });
    });
  }

  // ------------------------------------------------------------------------------------------------ the picture
  function gap(gp) {
    const req = [...gp.querySelectorAll('.gp-c.gp-a')], stock = [...gp.querySelectorAll('.gp-c.gp-b')], hub = gp.querySelector('.gp-hub');
    // request i takes stock PAIR[i] (from the texts: Hanse -> 24 t PP, Medplast -> PA66 GF30, Weser -> HDPE)
    const PAIR = [1, 2, 0], PAINT = ['--navy', '--racing', '--bordeaux'];
    const NS = 'http://www.w3.org/2000/svg', el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
    const css = getComputedStyle(gp), paint = PAINT.map(v => css.getPropertyValue(v).trim() || '#1e2830');
    const svg = el('svg', { class: 'gp-wire', 'aria-hidden': 'true', focusable: 'false' });
    const wires = paint.map(c => svg.appendChild(el('path', { stroke: c })));
    const tag = () => paint.map(c => ({ pu: svg.appendChild(el('rect', { class: 'pu', color: c })), pt: svg.appendChild(el('rect', { class: 'pt', fill: c })) }));
    const tagA = tag(), tagB = tag();
    gp.append(svg); gp.classList.add('gp-js');

    let len = [0, 0, 0];
    const drawWires = () => {
      const g = gp.getBoundingClientRect(), ox = g.left + gp.clientLeft, oy = g.top + gp.clientTop, W = gp.clientWidth, H = gp.clientHeight;
      if (!W || !H) return;
      svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const h = hub.getBoundingClientRect(), hy = h.top + h.height / 2 - oy, st = Math.min(10, h.height / 5);
      const small = W < 560, s = small ? 9 : 12;
      req.forEach((a, i) => {
        const ra = a.getBoundingClientRect(), rb = stock[PAIR[i]].getBoundingClientRect();
        const x0 = ra.right - ox - 1, y0 = ra.top + ra.height / 2 - oy, x1 = rb.left - ox + 1, y1 = rb.top + rb.height / 2 - oy;
        const hx0 = h.left - ox + 2, hx1 = h.right - ox - 2, yi = hy + (i - 1) * st, yo = hy + (PAIR[i] - 1) * st;
        const c0 = (hx0 - x0) * .55, c1 = (x1 - hx1) * .55;
        const p = wires[i]; p.setAttribute('d', `M${x0} ${y0}C${x0 + c0} ${y0} ${hx0 - c0} ${yi} ${hx0} ${yi}L${hx1} ${yo}C${hx1 + c1} ${yo} ${x1 - c1} ${y1} ${x1} ${y1}`);
        len[i] = Math.ceil(p.getTotalLength()) + 2; p.style.strokeDasharray = len[i];
        if (!p.getAnimations().length) p.style.strokeDashoffset = gp.classList.contains('wait') && !p.classList.contains('on') ? len[i] : 0;
        [[tagA[i], x0, y0], [tagB[i], x1, y1]].forEach(([tg, x, y]) => [tg.pu, tg.pt].forEach(r => {
          r.setAttribute('x', x - s / 2); r.setAttribute('y', y - s / 2); r.setAttribute('width', s); r.setAttribute('height', s); }));
      });
    };

    // the state, on .gp: .run (Demand Match in the middle), .wait (until all three have landed); per card .on (matched)
    let step = 0, timers = [], played = false;
    const done = [false, false, false];
    const later = (ms, fn) => timers.push(setTimeout(fn, ms));
    const ease = 'cubic-bezier(0.23, 1, 0.32, 1)';
    const stamp = (tg, card, anim) => {
      tg.pt.classList.add('on'); card.classList.add('on');
      if (!anim) return;
      tg.pt.animate([{ transform: 'scale(1.9)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260, easing: ease });
      tg.pu.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(3.4)', opacity: 0 }], { duration: 700, easing: ease });
      card.classList.remove('hit'); void card.offsetWidth; card.classList.add('hit');
    };
    const land = i => {
      done[i] = true; wires[i].classList.add('on'); wires[i].style.strokeDashoffset = 0;
      tagA[i].pt.classList.add('on'); tagB[i].pt.classList.add('on'); req[i].classList.add('on'); stock[PAIR[i]].classList.add('on');
    };
    const unland = i => {
      done[i] = false; [wires[i], tagA[i].pt, tagA[i].pu, tagB[i].pt, tagB[i].pu].forEach(n => n.getAnimations().forEach(a => a.cancel()));
      wires[i].classList.remove('on'); wires[i].style.strokeDashoffset = len[i];
      tagA[i].pt.classList.remove('on'); tagB[i].pt.classList.remove('on'); [req[i], stock[PAIR[i]]].forEach(c => c.classList.remove('on', 'hit'));
    };
    const HOLD = 1300, LEAD = 450, GAP = 760, RUN = 980;
    const run = (i, at) => { // pair i: the request's tag stamps, the line runs through Demand Match, the stock's tag stamps, both labels turn
      const p = wires[i];
      later(at, () => {
        p.classList.add('on'); tagA[i].pt.classList.add('on');
        tagA[i].pt.animate([{ transform: 'scale(1.9)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260, easing: ease });
        req[i].classList.remove('hit'); void req[i].offsetWidth; req[i].classList.add('hit');
        p.animate([{ strokeDashoffset: len[i] }, { strokeDashoffset: 0 }], { duration: RUN, easing: 'cubic-bezier(0.55, 0, 0.25, 1)', fill: 'forwards' })
          .finished.then(() => { p.style.strokeDashoffset = 0; }, () => {});
      });
      later(at + RUN * .42, () => hub.style.setProperty('--hc', paint[i]));
      later(at + RUN * .42 + 300, () => hub.style.removeProperty('--hc'));
      later(at + RUN - 40, () => { done[i] = true; stamp(tagA[i], req[i], false); stamp(tagB[i], stock[PAIR[i]], true); req[i].classList.add('on'); });
    };
    const set = (n, anim = !reduce.matches) => {
      timers.forEach(clearTimeout); timers = []; hub.style.removeProperty('--hc');
      done.forEach((d, i) => { if (i < step && i < n && !d) land(i); });
      for (let i = n; i < 3; i++) unland(i);
      const from = Math.min(step, n); step = n; gp.dataset.step = n;
      gp.classList.toggle('run', n > 0); if (n < 3 || anim) gp.classList.add('wait');
      if (!anim) { for (let i = 0; i < n; i++) land(i); if (n === 3) gp.classList.remove('wait', 'run'); return; }
      const lead = from === 0 && n > 0 ? LEAD : 0;
      for (let i = from; i < n; i++) if (!done[i]) run(i, lead + (i - from) * GAP);
      if (n === 3) later(lead + (2 - from) * GAP + RUN + 250, () => gp.classList.remove('wait', 'run'));
    };
    // when the picture comes into view: a beat of waiting, then all three; it waits again once it has left
    const play = () => { if (played) return; played = true; if (reduce.matches) set(3, false); else later(HOLD, () => set(3)); };

    set(0, false); drawWires();
    if (reduce.matches) set(3, false);
    watch(gp, es => es.forEach(e => {
      if (e.intersectionRatio >= .55) play();
      else if (!e.isIntersecting && !reduce.matches) { played = false; set(0, false); }
    }), { rootMargin: '-64px 0px 0px 0px', threshold: [0, .55, .8] });
    const ro = new ResizeObserver(drawWires); ro.observe(gp);
    document.fonts?.ready.then(drawWires);
    off.push(() => { ro.disconnect(); timers.forEach(clearTimeout); });
  }

  // ------------------------------------------------------------------------------------------------ the cascade
  function cascade(flow, t, de) {
    const cases = t.bd_cases, q = s => flow.querySelector(s), btns = [...flow.querySelectorAll('[data-target]')], people = [...flow.querySelectorAll('.bd-people li')];
    const ac = new AbortController(), sig = { signal: ac.signal };
    let timers = [], frames = [];
    const orig = new Map();
    // the return line runs from the middle of "done today" up to the progress bar
    const place = () => {
      const f = flow.getBoundingClientRect(), a = q('.bd-prog').getBoundingClientRect(), b = q('.bd-done').getBoundingClientRect();
      const ret = q('.bd-ret'); ret.style.top = `${a.top + a.height / 2 - f.top}px`; ret.style.bottom = `${f.bottom - (b.top + b.height / 2)}px`;
    };
    const write = n => {
      const c = cases[n];
      q('.bd-goal').textContent = c.goal; q('.bd-prog i').style.width = `${c.pct}%`;
      const [now, end] = flow.querySelectorAll('.bd-progl span'); now.textContent = c.now; end.textContent = c.end;
      people.forEach((li, i) => { li.querySelector(':scope > span:not(.bd-note)').textContent = c.acts[i][0]; li.querySelector(':scope > em').textContent = c.acts[i][1]; });
      q('.bd-total').textContent = c.done; q('.bd-done-s').textContent = c.done_s;
      place();
    };
    // a number counts up in the page language's own format
    const count = (el, at, dur) => {
      const txt = el.textContent, m = txt.match(/\d[\d.,]*\d|\d/); if (!m) return;
      const raw = m[0], dec = de ? ',' : '.', grp = de ? '.' : ',';
      const parts = raw.split(dec), places = parts.length > 1 && parts[1].length <= 2 ? parts[1].length : 0;
      const val = parseFloat((places ? raw : raw.split(dec).join('')).split(grp).join('').replace(dec, '.'));
      if (!isFinite(val) || val === 0) return;
      const fmt = v => { const f = v.toFixed(places).split('.'); f[0] = f[0].replace(/\B(?=(\d{3})+(?!\d))/g, grp); return f.join(dec); };
      const pre = txt.slice(0, m.index), post = txt.slice(m.index + raw.length);
      el.textContent = pre + fmt(0) + post;
      timers.push(setTimeout(() => {
        const t0 = performance.now();
        const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = pre + fmt(val * e) + post; if (k < 1) frames.push(requestAnimationFrame(step)); else el.textContent = txt; };
        frames.push(requestAnimationFrame(step));
      }, at));
    };
    // stop: any count still running is cut off and its number set back, so a switch writes over clean text
    const stop = () => { timers.forEach(clearTimeout); frames.forEach(cancelAnimationFrame); timers = []; frames = []; orig.forEach((x, el) => { el.textContent = x; }); orig.clear(); };
    const run = () => {
      stop();
      if (reduce.matches) return;
      if (!DESK.matches) { flow.classList.remove('run'); void flow.offsetWidth; flow.classList.add('run'); return; }
      flow.classList.remove('play', 'run'); void flow.offsetWidth; flow.classList.add('play');
      people.forEach((li, i) => { const em = li.querySelector(':scope > em'); orig.set(em, em.textContent); count(em, 1900 + i * 160, 700); });
      const tot = q('.bd-total'); orig.set(tot, tot.textContent); count(tot, 2950, 900);
    };
    const set = (n, focus) => {
      target = n; btns.forEach((b, i) => { b.setAttribute('aria-checked', String(i === n)); b.tabIndex = i === n ? 0 : -1; });
      if (focus) btns[n].focus();
      if (reduce.matches) return write(n);
      flow.classList.add('swap');
      timers.push(setTimeout(() => { stop(); write(n); flow.classList.remove('swap'); run(); }, 180));
    };
    btns.forEach((b, i) => b.addEventListener('click', () => set(i)));
    q('.bd-seg').addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return;
      e.preventDefault(); set((target + step + 3) % 3, true);
    });
    // the notes: a tap pins one open (and closes the others); Escape or a tap elsewhere closes it; hover and focus show it
    const notes = [...flow.querySelectorAll('.bd-note button')];
    const pin = b => notes.forEach(n => n.setAttribute('aria-expanded', String(n === b && n.getAttribute('aria-expanded') !== 'true')));
    notes.forEach(b => b.addEventListener('click', e => { e.stopPropagation(); pin(b); }));
    // the example: a tap elsewhere or Escape closes it
    const ex = board.querySelector('.bd-ex');
    document.addEventListener('click', e => { pin(null); if (ex.open && !ex.contains(e.target)) ex.open = false; }, sig);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { pin(null); ex.open = false; } }, sig);
    place(); addEventListener('resize', place, sig);
    const ro = new ResizeObserver(place); ro.observe(flow);
    document.fonts?.ready.then(place);
    // the day runs each time the cascade comes into view
    let seen = false;
    watch(flow, es => es.forEach(e => {
      if (e.intersectionRatio >= .35 && !seen) { seen = true; run(); }
      else if (!e.isIntersecting) seen = false;
    }), { threshold: [0, .35] });
    off.push(() => { ac.abort(); ro.disconnect(); stop(); });
  }

  function mount() {
    stopAll();
    const de = (window.UI.lang || 'de') === 'de', t = de ? TXT.de : TXT.en;
    draw(t); lines(); gap(why.querySelector('[data-gap]')); cascade(board.querySelector('[data-board]'), t, de);
  }
  mount();
  window.UI.onLang(mount);
})();
