/* STE Ready - question bank core.
   Content lives in bank-*.js (one file per subject) and registers itself here.
   Item shape: { id, levels:['ste','pshs'], area, topic, q, choices[], a (index), exp }
   Hand-written rows: [levels, topic, question, correct, [3 wrongs], explanation]
   Generators build endless items with guaranteed-correct answers. */
(function () {
  'use strict';

  var BOTH = ['ste', 'pshs'], STE = ['ste'], PSHS = ['pshs'];

  /* ---------- tiny helpers ---------- */
  function rnd(n) { return Math.floor(Math.random() * n); }
  function ri(a, b) { return a + rnd(b - a + 1); }
  function pick(arr) { return arr[rnd(arr.length)]; }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function uniq(arr) { return arr.filter(function (v, i) { return arr.indexOf(v) === i; }); }
  function fmt(n) {
    if (typeof n !== 'number') return String(n);
    if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
    return String(Math.round(n * 100) / 100);
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  var gcount = 0;
  function gid(p) { gcount++; return 'g-' + p + '-' + gcount + '-' + ri(100, 999); }

  /* Build a question; choices = correct + 3 wrongs, shuffled, `a` = index of correct. */
  function mk(id, levels, area, topic, q, correct, wrongs, exp) {
    var ws = uniq(wrongs.map(String)).filter(function (w) { return w !== String(correct); });
    if (ws.length < 3 && /^-?\d+(\.\d+)?$/.test(String(correct))) {   // numeric safety net
      var base = +correct, k = 1;
      while (ws.length < 3 && k < 30) {
        [base + k, base - k].forEach(function (v) { var s = fmt(v); if (ws.length < 3 && (v >= 0 || base < 0) && s !== String(correct) && ws.indexOf(s) < 0) ws.push(s); });
        k++;
      }
    }
    var ch = shuffle([String(correct)].concat(ws.slice(0, 3)));
    return { id: id, levels: levels, area: area, topic: topic, q: q, choices: ch, a: ch.indexOf(String(correct)), exp: exp || '' };
  }

  /* numeric distractors close to the right answer */
  function numWrongs(ans, step) {
    step = step || Math.max(1, Math.round(Math.abs(ans) * 0.1));
    var c = [ans + step, ans - step, ans + 2 * step, ans - 2 * step, ans + 3 * step, ans * 2, ans + 1, ans - 1, ans + 4 * step];
    c = uniq(c.map(fmt)).filter(function (v) { return v !== fmt(ans); });
    return shuffle(c).slice(0, 5);
  }

  /* Generator from a list of [key, value] pairs: asks for the value of a random key,
     using other pairs' values as distractors. */
  function pairGen(levels, area, topic, list, qFn, expFn, pool) {
    return function () {
      var i = rnd(list.length), p = list[i];
      var others = shuffle(list.filter(function (x, j) { return j !== i && x[1] !== p[1]; })).map(function (x) { return x[1]; });
      if (pool) others = others.concat(shuffle(pool.filter(function (x) { return x !== p[1]; })));
      return mk(gid(area[0]), levels, area, topic, qFn(p), p[1], others.slice(0, 8), expFn ? expFn(p) : '');
    };
  }

  /* ---------- registries filled by bank-*.js ---------- */
  var FIXED = [], gen = {};
  function addHand(area, prefix, rows) {
    rows.forEach(function (r, i) { FIXED.push(mk(prefix + '-' + (i + 1), r[0], area, r[1], r[2], r[3], r[4], r[5])); });
  }
  function addGen(area, fns) { gen[area] = (gen[area] || []).concat(fns); }

  /* Areas per level. Item counts/minutes are approximate: every school sets its own test. */
  var LEVELS = {
    ste: {
      label: 'STE (DepEd)', desc: 'Science, Technology and Engineering entrance test',
      areas: ['english', 'math', 'science', 'filipino', 'abstract'],
      mix: { english: 0.22, math: 0.26, science: 0.26, filipino: 0.14, abstract: 0.12 },
      fullItems: 100, fullMinutes: 120, target: 85
    },
    pshs: {
      label: 'PSHS-style', desc: 'Tougher Math, Science, English and reasoning (national science high school style)',
      areas: ['math', 'science', 'english', 'abstract'],
      mix: { math: 0.32, science: 0.30, english: 0.20, abstract: 0.18 },
      fullItems: 120, fullMinutes: 150, target: 85
    }
  };
  var AREAS = {
    english: { label: 'English', icon: 'E' },
    math: { label: 'Math', icon: 'M' },
    science: { label: 'Science', icon: 'S' },
    filipino: { label: 'Filipino', icon: 'F' },
    abstract: { label: 'Abstract', icon: 'A' }
  };

  function fixedFor(level, area) {
    return FIXED.filter(function (q) { return q.area === area && q.levels.indexOf(level) >= 0; });
  }

  /* Produce n questions for (level, area): mixes curated items with generated ones,
     de-duped by question text, so every session feels different. */
  function getQuestions(level, area, n) {
    var out = [], seen = {};
    var fixed = shuffle(fixedFor(level, area));
    var gens = gen[area] || [];
    function push(q) {
      if (!q || q.levels.indexOf(level) < 0) return false;
      var key = q.q + '|' + q.choices.slice().sort().join('|');
      if (seen[key]) return false;
      seen[key] = 1; out.push(q); return true;
    }
    var fixedShare = gens.length ? Math.ceil(n * 0.55) : n;
    fixed.slice(0, fixedShare).forEach(push);
    var guard = 0;
    while (out.length < n && guard++ < n * 60) {
      if (gens.length) push(pick(gens)());
      else if (fixed.length) { push(fixed[rnd(fixed.length)]); if (guard > fixed.length * 3) break; }
      else break;
    }
    // generators exhausted for this level? top up with any curated item left over
    if (out.length < n) fixed.forEach(function (q) { if (out.length < n) push(q); });
    return shuffle(out).slice(0, n);
  }

  function poolSize(level, area) {
    return fixedFor(level, area).length + ((gen[area] || []).length ? '+' : '');
  }

  window.STEBank = {
    LEVELS: LEVELS, AREAS: AREAS,
    getQuestions: getQuestions, poolSize: poolSize, fixedFor: fixedFor,
    fixedCount: function () { return FIXED.length; },
    all: function () { return FIXED; }, gens: gen,
    shuffle: shuffle, addHand: addHand, addGen: addGen,
    LV: { BOTH: BOTH, STE: STE, PSHS: PSHS },
    u: { rnd: rnd, ri: ri, pick: pick, shuffle: shuffle, uniq: uniq, fmt: fmt, gcd: gcd, lcm: lcm, mk: mk, gid: gid, numWrongs: numWrongs, pairGen: pairGen }
  };
})();
