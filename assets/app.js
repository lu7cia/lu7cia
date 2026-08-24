/* THE LABEL READER */
(function () {
  'use strict';

  var ING = window.INGREDIENTS, CONCERNS = window.CONCERNS,
      FLAGS = window.FLAGS, CONFLICTS = window.CONFLICTS;

  var LABEL = { '2':'Helps', '1':'Safe', '0':'Neutral', '-1':'Caution', '-2':'Avoid' };
  var FALLBACK = {
    '2':'Actively helps with this.',
    '1':'Safe to use — no concern here.',
    '0':'Neutral. It neither helps nor hurts.',
    '-1':'Tolerated by some, a problem for others. Introduce it slowly.',
    '-2':'A known trigger. Best avoided while this is your main concern.'
  };
  var EVIDENCE = {
    strong:'Strong — supported by human clinical trials.',
    moderate:'Moderate — reasonable studies, some gaps.',
    limited:'Limited — plausible, but mostly lab or anecdotal.'
  };
  var SHORT = { acne:'ACNE', fungal:'FUNGAL', rosacea:'ROSAC', eczema:'ECZ', sensitive:'SENS', preg:'PREG' };

  /* ——— state ——— */
  var state = { q:'', mode:'search', profile:[], filter:'all' };

  var $ = function (s) { return document.querySelector(s); };
  var out = $('#output'), qEl = $('#q'), drawer = $('#drawer'), scrim = $('#scrim');
  var lastFocus = null;

  /* ——— helpers ——— */
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/\([^)]*\)/g, ' ')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c];
    });
  }
  function v(ing, c) { return (ing.v && typeof ing.v[c] === 'number') ? ing.v[c] : 0; }

  /* verdict for the current profile, or an overall read when none is set */
  function verdict(ing) {
    if (state.profile.length) {
      var worst = 2, driver = state.profile[0];
      state.profile.forEach(function (c) {
        var val = v(ing, c);
        if (val < worst) { worst = val; driver = c; }
      });
      return { val:worst, label:LABEL[worst], driver:driver };
    }
    var vals = CONCERNS.map(function (c) { return v(ing, c.id); });
    var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
    if (lo <= -2) return { val:-1, label:'Depends on skin', driver:null };
    if (lo === -1) return { val:0, label:'Mostly fine', driver:null };
    if (hi === 2) return { val:2, label:'Helps', driver:null };
    return { val:1, label:'Safe', driver:null };
  }

  /* conflict groups, resolved by name rather than stored twice in the data */
  function groups(ing) {
    var g = [];
    if (ing.cat === 'Retinoid' && ing.n !== 'Adapalene' && ing.n !== 'Retinyl Palmitate') g.push('retinoid');
    if (ing.n === 'Benzoyl Peroxide') g.push('bp');
    if (ing.n === 'Ascorbic Acid') g.push('vitc', 'vitc_myth');
    if (ing.n === 'Niacinamide') g.push('niacinamide');
    if (ing.n === 'Copper Tripeptide-1') g.push('copper');
    if (ing.cat === 'Exfoliant' && ing.irr >= 1) g.push('aha');
    return g;
  }

  /* ——— lookup index ——— */
  var INDEX = [];
  ING.forEach(function (ing, i) {
    ing._i = i;
    INDEX.push({ key:norm(ing.n), ing:ing, exact:true });
    (ing.aka || []).forEach(function (a) { INDEX.push({ key:norm(a), ing:ing, exact:false }); });
  });

  function lookup(raw) {
    var k = norm(raw);
    if (!k) return null;
    for (var i = 0; i < INDEX.length; i++) if (INDEX[i].key === k) return INDEX[i].ing;
    /* tolerate label variants: "sodium hyaluronate 1%", "aqua/water/eau" */
    for (i = 0; i < INDEX.length; i++) {
      var key = INDEX[i].key;
      if (key.length > 5 && (k.indexOf(key) === 0 || k.indexOf(' ' + key) > -1)) return INDEX[i].ing;
    }
    return null;
  }

  function search(raw) {
    var k = norm(raw);
    if (!k) return ING.slice();
    var seen = {}, hits = [];
    INDEX.forEach(function (e) {
      var score = -1;
      if (e.key === k) score = 0;
      else if (e.key.indexOf(k) === 0) score = 1;
      else if (e.key.indexOf(k) > -1) score = 2;
      if (score > -1 && (seen[e.ing._i] === undefined || seen[e.ing._i] > score)) {
        seen[e.ing._i] = score;
      }
    });
    ING.forEach(function (ing) {
      if (seen[ing._i] === undefined) {
        if (norm(ing.cat).indexOf(k) > -1) seen[ing._i] = 3;
        else if (norm(ing.does + ' ' + (ing.more || '')).indexOf(k) > -1) seen[ing._i] = 4;
      }
    });
    Object.keys(seen).forEach(function (i) { hits.push({ ing:ING[i], s:seen[i] }); });
    hits.sort(function (a, b) { return a.s - b.s || a.ing.n.localeCompare(b.ing.n); });
    return hits.map(function (h) { return h.ing; });
  }

  /* ——— label parsing ——— */
  function parseLabel(text) {
    return text
      .replace(/^\s*ingredients?\s*[:\-]/i, '')
      .split(/[,;\n•\|]+/)
      .map(function (t) { return t.replace(/\.$/, '').trim(); })
      .filter(function (t) { return t.length > 1; })
      .slice(0, 120);
  }
  function looksLikeLabel(text) {
    return /[,;\n]/.test(text) && parseLabel(text).length > 2;
  }

  /* ——— rendering pieces ——— */
  function flagRow(ing) {
    var f = (ing.f || []).filter(function (x) { return FLAGS[x]; });
    if (!f.length) return '';
    return '<div class="flagrow">' + f.map(function (x) {
      return '<span class="flag ' + FLAGS[x].tone + '">' + esc(FLAGS[x].label) + '</span>';
    }).join('') + '</div>';
  }

  /* the two most consequential flags, shown even when the profile verdict is neutral —
     fragrance on an acne-only profile still deserves to be visible */
  function rowFlags(ing) {
    var f = (ing.f || []).filter(function (x) {
      return FLAGS[x] && (FLAGS[x].tone === 'bad' || FLAGS[x].tone === 'warn');
    }).slice(0, 2);
    if (!f.length) return '';
    return '<span class="flags">' + f.map(function (x) {
      return '<span class="flag ' + FLAGS[x].tone + '">' + esc(FLAGS[x].label) + '</span>';
    }).join('') + '</span>';
  }

  function strip(ing) {
    return '<div class="strip">' + CONCERNS.map(function (c) {
      var val = v(ing, c.id), on = state.profile.indexOf(c.id) > -1;
      return '<div class="cell v' + val + (on ? ' on' : '') + '">' +
             '<span class="bar"></span>' +
             '<abbr title="' + esc(c.label) + ': ' + LABEL[val] + '">' + SHORT[c.id] + '</abbr></div>';
    }).join('') + '</div>';
  }

  function card(ing) {
    var vd = verdict(ing);
    return '<button class="card v' + vd.val + '" type="button" data-i="' + ing._i + '">' +
      '<div class="card-top"><h3>' + esc(ing.n) +
        '<span class="cat">' + esc(ing.cat) + '</span></h3>' +
        '<span class="verdict v' + vd.val + '">' + esc(vd.label) + '</span></div>' +
      '<p class="does">' + esc(ing.does) + '</p>' +
      flagRow(ing) + strip(ing) + '</button>';
  }

  function filterBar(n) {
    var opts = [['all','All'],['good','Helps'],['bad','Watch out']];
    return '<span class="meta">' + opts.map(function (o) {
      return '<button class="hint" type="button" data-filter="' + o[0] + '"' +
        (state.filter === o[0] ? ' style="border-color:#5EE9FF;color:#5EE9FF"' : '') +
        '>' + o[1] + '</button>';
    }).join(' ') + ' <span style="margin-left:.6rem">' + n + ' shown</span></span>';
  }

  function applyFilter(list) {
    if (state.filter === 'all') return list;
    return list.filter(function (ing) {
      var val = verdict(ing).val;
      return state.filter === 'good' ? val >= 2 : val <= -1;
    });
  }

  /* ——— views ——— */
  function renderBrowse() {
    var list = search(state.q);
    var heading = state.q ? 'Results for “' + esc(state.q) + '”' : 'The register';

    if (state.profile.length) {
      list = list.slice().sort(function (a, b) {
        return verdict(b).val - verdict(a).val || a.n.localeCompare(b.n);
      });
    } else if (!state.q) {
      list = list.slice().sort(function (a, b) { return a.n.localeCompare(b.n); });
    }

    var shown = applyFilter(list);
    var html = '<div class="section-head"><h2>' + heading + '</h2>' + filterBar(shown.length) + '</div>';

    if (!shown.length) {
      html += '<div class="empty"><b>Nothing matched.</b>' +
        (state.q ? 'No ingredient in the register matches “' + esc(state.q) + '”. Check the spelling against the packaging, or paste the whole list instead.'
                 : 'No ingredient fits that filter with your current skin profile.') + '</div>';
    } else {
      html += '<div class="cards">' + shown.map(card).join('') + '</div>';
    }
    out.innerHTML = html;
  }

  function renderReport() {
    var tokens = parseLabel(state.q);
    var rows = tokens.map(function (t, i) {
      var ing = lookup(t);
      return { raw:t, ing:ing, pos:i, vd:ing ? verdict(ing) : null };
    });

    var bad = 0, warn = 0, fine = 0, unknown = 0;
    rows.forEach(function (r) {
      if (!r.ing) { unknown++; return; }
      if (r.vd.val <= -2) bad++;
      else if (r.vd.val === -1) warn++;
      else fine++;
    });

    var ranked = rows.slice().sort(function (a, b) {
      var av = a.ing ? a.vd.val : 99, bv = b.ing ? b.vd.val : 99;
      return av - bv || a.pos - b.pos;
    });

    var who = state.profile.length
      ? state.profile.map(function (c) {
          return CONCERNS.filter(function (x) { return x.id === c; })[0].label.toLowerCase();
        }).join(' + ')
      : 'skin in general';

    var html = '<div class="section-head"><h2>Label read</h2>' +
      '<span class="meta">' + tokens.length + ' ingredients &middot; judged for ' + esc(who) + '</span></div>';

    html += '<div class="report"><div class="report-head">' +
      tally('bad', bad, 'Avoid') + tally('warn', warn, 'Caution') +
      tally('ok', fine, 'Fine') + tally('dim', unknown, 'Not in register') +
      '</div>' +
      '<div class="rowhead"><span class="idx">#</span>' +
      '<span class="nm">Ingredient</span><span class="why">What it is doing here</span>' +
      '<span>Verdict</span></div><div class="rows">';

    ranked.forEach(function (r) {
      if (!r.ing) {
        html += '<div class="row unknown"><span class="idx">' + (r.pos + 1) + '</span>' +
          '<span class="nm">' + esc(r.raw) + '</span>' +
          '<span class="why">Not in the register — usually a plant extract, pigment or trade name.</span>' +
          '<span class="verdict v0">Unknown</span></div>';
        return;
      }
      var why = (r.vd.driver && r.ing.note && r.ing.note[r.vd.driver]) || r.ing.does;
      html += '<button class="row" type="button" data-i="' + r.ing._i + '">' +
        '<span class="idx">' + (r.pos + 1) + '</span>' +
        '<span class="nm">' + esc(r.ing.n) + '</span>' +
        '<span class="why">' + esc(why) + '</span>' + rowFlags(r.ing) +
        '<span class="verdict v' + r.vd.val + '">' + esc(r.vd.label) + '</span></button>';
    });
    html += '</div>';

    /* layering conflicts inside this one product */
    var present = {};
    rows.forEach(function (r) {
      if (r.ing) groups(r.ing).forEach(function (g) { present[g] = true; });
    });
    CONFLICTS.forEach(function (c) {
      if (present[c.a] && present[c.b]) {
        html += '<div class="conflict' + (c.sev === 'myth' ? ' myth' : '') + '">' +
          '<h4>' + (c.sev === 'myth' ? 'Myth &mdash; ' : 'Layering &mdash; ') + esc(c.title) + '</h4>' +
          '<p>' + esc(c.body) + '</p></div>';
      }
    });

    html += '</div>';

    if (!tokens.length) {
      html = '<div class="empty"><b>Nothing to read.</b>Paste an ingredient list separated by commas.</div>';
    }
    out.innerHTML = html;
  }

  function tally(tone, n, label) {
    return '<div class="tally ' + tone + '"><span class="num">' + n + '</span>' +
           '<span class="lab">' + label + '</span></div>';
  }

  /* ——— dossier drawer ——— */
  function openDrawer(i) {
    var ing = ING[i];
    lastFocus = document.activeElement;
    $('#drawerCat').textContent = ing.cat;
    $('#drawerName').textContent = ing.n;
    $('#drawerAka').textContent = (ing.aka && ing.aka.length)
      ? 'Also listed as ' + ing.aka.join(', ') : 'No common alternative names';

    var vd = verdict(ing);
    var html = '<p class="lede">' + esc(ing.does) + '</p>';
    if (ing.more) html += '<p class="more">' + esc(ing.more) + '</p>';

    html += '<div class="block"><h4>Verdict ' + (state.profile.length ? 'for your skin' : 'overall') + '</h4>' +
      '<p><span class="verdict v' + vd.val + '">' + esc(vd.label) + '</span></p></div>';

    html += '<div class="block"><h4>By concern</h4><div class="matrix">';
    CONCERNS.forEach(function (c) {
      var val = v(ing, c.id), on = state.profile.indexOf(c.id) > -1;
      var say = (ing.note && ing.note[c.id]) || FALLBACK[val];
      html += '<div class="mrow' + (on ? ' on' : '') + '">' +
        '<span class="who">' + esc(c.label) + '<small>' + esc(c.blurb) + '</small></span>' +
        '<span class="say"><span class="verdict v' + val + '">' + LABEL[val] + '</span> ' + esc(say) + '</span>' +
        '</div>';
    });
    html += '</div></div>';

    html += '<div class="block"><h4>Numbers</h4><div class="meters">' +
      meter('Pore-clogging', ing.com, 5, ing.com === null ? 'Not applicable.'
        : ing.com === 0 ? 'No comedogenic activity reported.'
        : ing.com <= 2 ? 'Low. A problem only for skin that clogs very easily.'
        : 'High. A plausible suspect if you break out in blackheads.') +
      meter('Irritation', ing.irr, 3, ing.irr === 0 ? 'Well tolerated by nearly everyone.'
        : ing.irr === 1 ? 'Mild. Occasional stinging on compromised skin.'
        : ing.irr === 2 ? 'Moderate. Build up slowly.'
        : 'High. Expect stinging, dryness or peeling at first.') +
      '</div></div>';

    if (ing.f && ing.f.length) html += '<div class="block"><h4>Flags</h4>' + flagRow(ing) + '</div>';

    html += '<div class="block"><h4>Evidence</h4><p class="more">' +
      esc(EVIDENCE[ing.ev] || EVIDENCE.limited) + '</p></div>';

    $('#drawerBody').innerHTML = html;
    $('#drawerBody').scrollTop = 0;
    drawer.classList.add('open');
    scrim.classList.add('open');
    drawer.focus();
  }

  function meter(label, val, max, note) {
    var n = val === null ? 0 : val, pips = '';
    for (var i = 1; i <= max; i++) {
      var cls = 'pip';
      if (i <= n) cls += (n / max >= 0.7) ? ' max' : (n / max >= 0.4 ? ' hot' : ' on');
      pips += '<span class="' + cls + '"></span>';
    }
    return '<div class="meter"><span class="mlab">' + label +
      '<b>' + (val === null ? 'n/a' : val + '/' + max) + '</b></span>' +
      '<div class="pips">' + pips + '</div>' +
      '<p class="mnote">' + esc(note) + '</p></div>';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    scrim.classList.remove('open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ——— chrome ——— */
  function renderChips() {
    $('#chips').innerHTML = CONCERNS.map(function (c) {
      var on = state.profile.indexOf(c.id) > -1;
      return '<button class="chip" type="button" role="button" aria-pressed="' + on +
        '" data-c="' + c.id + '" title="' + esc(c.blurb) + '">' + esc(c.label) + '</button>';
    }).join('');
    $('#chipClear').hidden = !state.profile.length;
  }

  function setStatus() {
    var isLabel = looksLikeLabel(state.q);
    $('#modeLabel').textContent = isLabel ? 'Label scan' : 'Search';
    $('#statusLine').textContent = state.profile.length
      ? state.profile.length + ' concern' + (state.profile.length > 1 ? 's' : '') + ' active'
      : 'No skin profile set';
  }

  function render() {
    setStatus();
    if (state.mode === 'report') renderReport(); else renderBrowse();
  }

  function autosize() {
    qEl.style.height = 'auto';
    qEl.style.height = Math.min(qEl.scrollHeight, 256) + 'px';
  }

  /* ——— events ——— */
  var timer;
  qEl.addEventListener('input', function () {
    state.q = qEl.value;
    autosize();
    clearTimeout(timer);
    timer = setTimeout(function () {
      state.mode = looksLikeLabel(state.q) ? 'report' : 'search';
      render();
    }, 120);
  });

  qEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey && looksLikeLabel(state.q)) {
      e.preventDefault();
      state.mode = 'report';
      render();
    }
  });

  $('#readBtn').addEventListener('click', function () {
    state.mode = looksLikeLabel(state.q) ? 'report' : 'search';
    render();
    out.scrollIntoView({ behavior:'smooth', block:'start' });
  });

  $('#clearBtn').addEventListener('click', function () {
    state.q = ''; qEl.value = ''; state.mode = 'search'; state.filter = 'all';
    autosize(); render(); qEl.focus();
  });

  document.addEventListener('click', function (e) {
    var demo = e.target.closest('[data-demo]');
    if (demo) {
      state.q = qEl.value = demo.getAttribute('data-demo');
      state.mode = looksLikeLabel(state.q) ? 'report' : 'search';
      autosize(); render();
      return;
    }
    var chip = e.target.closest('[data-c]');
    if (chip) {
      var id = chip.getAttribute('data-c'), at = state.profile.indexOf(id);
      if (at > -1) state.profile.splice(at, 1); else state.profile.push(id);
      renderChips(); render();
      return;
    }
    if (e.target.closest('#chipClear')) {
      state.profile = []; renderChips(); render(); return;
    }
    var f = e.target.closest('[data-filter]');
    if (f) { state.filter = f.getAttribute('data-filter'); render(); return; }

    var hit = e.target.closest('[data-i]');
    if (hit) { openDrawer(+hit.getAttribute('data-i')); return; }

    if (e.target === scrim || e.target.closest('#closeBtn')) closeDrawer();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  /* ——— boot ——— */
  $('#registerCount').textContent = ING.length + ' ingredients on file';
  renderChips();
  render();
})();
