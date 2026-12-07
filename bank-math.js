/* STE Ready - Math (Grade 6 to 7). Mostly generators with guaranteed-correct answers. */
(function (B) {
  'use strict';
  var BOTH = B.LV.BOTH, PSHS = B.LV.PSHS, u = B.u;
  var ri = u.ri, pick = u.pick, mk = u.mk, fmt = u.fmt, gid = u.gid, nw = u.numWrongs, gcd = u.gcd, lcm = u.lcm, shuffle = u.shuffle;
  function P(n) { return 'P' + fmt(n); }
  function frac(n, d) { var k = gcd(Math.abs(n), d); n /= k; d /= k; return d === 1 ? String(n) : n + '/' + d; }
  function mix(n, d) { var k = gcd(n, d); n /= k; d /= k; var w = Math.floor(n / d), r = n % d; return r === 0 ? String(w) : (w ? w + ' ' : '') + r + '/' + d; }
  function M(topic, levels, q, ans, wr, exp) { return mk(gid('m'), levels, 'math', topic, q, ans, wr, exp); }
  function fmap(arr, f) { return arr.map(f); }
  function fpad(list) { return list.concat([frac(ri(1, 5), ri(6, 9)), frac(ri(2, 7), ri(8, 11)), frac(ri(1, 4), ri(5, 7)), frac(ri(3, 9), ri(10, 13))]); }

  B.addGen('math', [
    /* ---- whole numbers and decimals ---- */
    function addsub() {
      var a = ri(120, 980), b = ri(120, 980), c = ri(10, 99), ans = a + b - c;
      return M('Operations', BOTH, 'Compute: ' + a + ' + ' + b + ' - ' + c, ans, nw(ans, 10), a + ' + ' + b + ' = ' + (a + b) + '; ' + (a + b) + ' - ' + c + ' = ' + ans + '.');
    },
    function multi() {
      var a = ri(12, 49), b = ri(6, 19), ans = a * b;
      return M('Operations', BOTH, 'What is ' + a + ' x ' + b + '?', ans, nw(ans, b), a + ' x ' + b + ' = ' + ans + '.');
    },
    function divide() {
      var b = ri(6, 19), q = ri(12, 60), ans = q, a = b * q;
      return M('Operations', BOTH, 'What is ' + a + ' divided by ' + b + '?', ans, nw(ans, 2), b + ' x ' + q + ' = ' + a + ', so ' + a + ' / ' + b + ' = ' + q + '.');
    },
    function order() {
      var a = ri(3, 9), b = ri(2, 9), c = ri(2, 9), d = ri(2, 6), ans = a + b * c - d;
      return M('Order of operations', BOTH, 'Evaluate: ' + a + ' + ' + b + ' x ' + c + ' - ' + d, ans, [(a + b) * c - d, a + b * (c - d), a + b * c + d, ans + b, ans + c, ans - 1], 'Multiply first: ' + b + ' x ' + c + ' = ' + b * c + '; then add and subtract left to right = ' + ans + '.');
    },
    function orderPow() {
      var a = ri(2, 5), b = ri(2, 4), c = ri(2, 8), ans = Math.pow(a, 2) + b * c;
      return M('Order of operations', PSHS, 'Evaluate: ' + a + '^2 + ' + b + ' x ' + c, ans, [Math.pow(a + b * c, 2), a * 2 + b * c, ans + a, ans - b], 'Exponent first: ' + a * a + '; then multiply: ' + b * c + '; then add = ' + ans + '.');
    },
    function decAdd() {
      var a = ri(11, 99) / 10, b = ri(11, 99) / 10, ans = Math.round((a + b) * 10) / 10;
      return M('Decimals', BOTH, 'Add: ' + a + ' + ' + b, fmt(ans), nw(ans, 0.5).concat([fmt(ans + 1)]), a + ' + ' + b + ' = ' + fmt(ans) + '.');
    },
    function decMul() {
      var a = ri(12, 95) / 10, b = ri(2, 9), ans = Math.round(a * b * 10) / 10;
      return M('Decimals', BOTH, 'What is ' + a + ' x ' + b + '?', fmt(ans), nw(ans, 1).concat([fmt(ans * 10)]), a + ' x ' + b + ' = ' + fmt(ans) + '.');
    },
    function round() {
      var n = ri(1000, 99999), pl = pick([10, 100, 1000]);
      if (n % pl === 0) n += ri(1, pl - 1);
      var ans = Math.round(n / pl) * pl;
      return M('Rounding', BOTH, 'Round ' + n + ' to the nearest ' + pl + '.', ans, [ans + pl, ans - pl, Math.floor(n / pl) * pl + (Math.floor(n / pl) * pl === ans ? 2 * pl : 0), n], 'Look at the digit to the right of the ' + pl + 's place to decide whether to round up or down.');
    },
    function placeValue() {
      var d = ri(2, 9), pos = pick([[1000, 'thousands'], [100, 'hundreds'], [10, 'tens']]), n = ri(1, 9) * 10000 + d * pos[0] + ri(0, pos[0] - 1);
      while (String(n).split(String(d)).length !== 2) n = ri(1, 9) * 10000 + d * pos[0] + ri(0, pos[0] - 1);
      var ans = d * pos[0];
      return M('Place value', BOTH, 'What is the value of the digit ' + d + ' in ' + n + '?', ans, [d, d * pos[0] * 10, d * Math.max(1, pos[0] / 10), d * pos[0] * 100], 'The ' + d + ' is in the ' + pos[1] + ' place.');
    },

    /* ---- fractions ---- */
    function fracAdd() {
      var d1 = pick([2, 3, 4, 5, 6]), d2 = pick([3, 4, 5, 6, 8]), n1 = ri(1, d1 - 1), n2 = ri(1, d2 - 1);
      var num = n1 * d2 + n2 * d1, den = d1 * d2, ans = mix(num, den);
      return M('Fractions', BOTH, 'Add: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2, ans, [mix(n1 + n2, d1 + d2), mix(num + 1, den), mix(num, den + 1), mix(num + 2, den)], 'Use denominator ' + den + ': (' + n1 + 'x' + d2 + ' + ' + n2 + 'x' + d1 + ')/' + den + ' = ' + num + '/' + den + ' = ' + ans + '.');
    },
    function fracSub() {
      var d = pick([4, 6, 8, 10, 12]), n1 = ri(Math.floor(d / 2) + 1, d - 1), n2 = ri(1, n1 - 1), num = n1 - n2, ans = frac(num, d);
      return M('Fractions', BOTH, 'Subtract: ' + n1 + '/' + d + ' - ' + n2 + '/' + d, ans, [frac(n1 + n2, d), frac(num, d + 1) , frac(num + 1, d), frac(num, d * 2)], 'Same denominator: subtract the numerators, ' + n1 + ' - ' + n2 + ' = ' + num + ', so ' + num + '/' + d + ' = ' + ans + '.');
    },
    function fracMul() {
      var n1 = ri(1, 5), d1 = ri(n1 + 1, 8), n2 = ri(1, 5), d2 = ri(n2 + 1, 8), ans = frac(n1 * n2, d1 * d2);
      if (n1 * d2 === n2 * d1) return M('Fractions', BOTH, 'What is 1/2 of 1/3?', '1/6', ['1/5', '2/5', '1/3', '1/4'], 'Multiply: 1/2 x 1/3 = 1/6.');
      return M('Fractions', BOTH, 'Multiply: ' + n1 + '/' + d1 + ' x ' + n2 + '/' + d2, ans, fpad([frac(n1 + n2, d1 + d2), frac(n1 * n2, d1 + d2), frac(n1 * d2, d1 * n2), frac(n1 * n2 + 1, d1 * d2)]), 'Multiply the numerators and the denominators, then simplify: ' + n1 * n2 + '/' + d1 * d2 + ' = ' + ans + '.');
    },
    function fracDiv() {
      var n1 = ri(1, 5), d1 = ri(n1 + 1, 8), n2 = ri(1, 5), d2 = ri(n2 + 1, 8);
      if (n1 * d2 === n2 * d1) { n1 = 1; d1 = 2; n2 = 1; d2 = 4; }
      var ans = frac(n1 * d2, d1 * n2);
      return M('Fractions', BOTH, 'Divide: ' + n1 + '/' + d1 + ' / ' + n2 + '/' + d2, mixSafe(n1 * d2, d1 * n2), fpad([frac(n1 * n2, d1 * d2), frac(d1 * n2, n1 * d2), frac(n1 * d2 + 1, d1 * n2), frac(n1 + n2, d1 * d2)]), 'Keep, change, flip: ' + n1 + '/' + d1 + ' x ' + d2 + '/' + n2 + ' = ' + ans + '.');
      function mixSafe(n, d) { return frac(n, d); }
    },
    function improper() {
      var w = ri(1, 6), d = pick([3, 4, 5, 6, 8]), n = ri(1, d - 1), num = w * d + n;
      return M('Fractions', BOTH, 'Change ' + w + ' ' + n + '/' + d + ' to an improper fraction.', num + '/' + d, [(w + n) + '/' + d, (num + 1) + '/' + d, num + '/' + (d + 1), (w * n + d) + '/' + d], 'Multiply the whole number by the denominator and add the numerator: ' + w + ' x ' + d + ' + ' + n + ' = ' + num + '.');
    },
    function fracOf() {
      var d = pick([3, 4, 5, 6, 8]), n = ri(1, d - 1), k = ri(3, 12), total = d * k, ans = n * k;
      return M('Fractions', BOTH, 'What is ' + n + '/' + d + ' of ' + total + '?', ans, nw(ans, k), total + ' / ' + d + ' = ' + k + '; ' + k + ' x ' + n + ' = ' + ans + '.');
    },
    function fracWord() {
      var total = pick([24, 30, 36, 40, 48, 60]), fa = pick([[1, 4], [1, 3], [1, 2], [2, 5]]);
      if (total % fa[1] !== 0) total = fa[1] * 12;
      var used = total / fa[1] * fa[0], left = total - used;
      return M('Fractions', BOTH, 'Mang Ben had ' + total + ' mangoes. He sold ' + fa[0] + '/' + fa[1] + ' of them. How many mangoes are left?', left, nw(left, 3).concat([used]), total + ' x ' + fa[0] + '/' + fa[1] + ' = ' + used + ' sold; ' + total + ' - ' + used + ' = ' + left + '.');
    },
    function compareFrac() {
      var d = [pick([3, 4, 5, 7]), pick([6, 8, 9, 11])], n = [ri(1, d[0] - 1), ri(1, d[1] - 1)];
      if (n[0] * d[1] === n[1] * d[0]) n[1] = Math.min(d[1] - 1, n[1] + 1);
      var v0 = n[0] / d[0], v1 = n[1] / d[1];
      if (v0 === v1) return compareFrac();
      var big = v0 > v1 ? n[0] + '/' + d[0] : n[1] + '/' + d[1], small = v0 > v1 ? n[1] + '/' + d[1] : n[0] + '/' + d[0];
      return M('Fractions', BOTH, 'Which fraction is greater: ' + n[0] + '/' + d[0] + ' or ' + n[1] + '/' + d[1] + '?', big, [small, 'They are equal', 'Cannot be compared'], 'Compare as decimals: ' + (Math.round(v0 * 1000) / 1000) + ' and ' + (Math.round(v1 * 1000) / 1000) + '.');
    },

    /* ---- percent, ratio, proportion ---- */
    function percentOf() {
      var p = pick([5, 10, 12, 15, 20, 25, 30, 40, 60, 75]), n = pick([40, 60, 80, 120, 150, 200, 240, 360, 500, 800]), ans = p * n / 100;
      return M('Percent', BOTH, 'What is ' + p + '% of ' + n + '?', fmt(ans), nw(ans), p + '% of ' + n + ' = ' + p + '/100 x ' + n + ' = ' + fmt(ans) + '.');
    },
    function discount() {
      var price = pick([400, 500, 800, 1200, 1500, 2000, 2500, 4000]), d = pick([10, 15, 20, 25, 30, 40]), off = price * d / 100, ans = price - off;
      return M('Percent', BOTH, 'A pair of shoes costs ' + P(price) + '. It is sold at a ' + d + '% discount. What is the selling price?', P(ans), [P(off), P(ans + off / 2), P(price + off), P(ans - off / 2)], 'Discount = ' + d + '% of ' + price + ' = ' + P(off) + '; ' + price + ' - ' + off + ' = ' + P(ans) + '.');
    },
    function whatPercent() {
      var tot = pick([20, 25, 40, 50, 80, 200]), part = tot * pick([10, 20, 25, 30, 40, 50, 60, 75]) / 100, ans = part / tot * 100;
      return M('Percent', BOTH, 'What percent of ' + tot + ' is ' + fmt(part) + '?', fmt(ans) + '%', nw(ans, 5).map(function (x) { return x + '%'; }), fmt(part) + ' / ' + tot + ' x 100 = ' + fmt(ans) + '%.');
    },
    function test() {
      var tot = pick([20, 25, 40, 50]), pct = pick([60, 70, 80, 90]), ans = tot * pct / 100;
      return M('Percent', BOTH, 'Ben scored ' + pct + '% on a ' + tot + '-item test. How many items did he answer correctly?', ans, nw(ans, 2), pct + '% of ' + tot + ' = ' + ans + '.');
    },
    function ratio() {
      var a = ri(2, 5), b = ri(2, 7); if (a === b) b++;
      var k = ri(3, 12), total = (a + b) * k, ans = a * k;
      return M('Ratio and proportion', BOTH, P(total) + ' is shared by two persons in the ratio ' + a + ':' + b + '. How much does the first person get?', P(ans), fmap(nw(ans, k), P), 'Total parts = ' + (a + b) + '; one part = ' + k + '; first share = ' + a + ' x ' + k + ' = ' + ans + '.');
    },
    function proportion() {
      var a = ri(2, 9), k = ri(2, 6), b = a * k, c = ri(2, 12), ans = c * k;
      return M('Ratio and proportion', BOTH, 'If ' + a + ' : ' + b + ' = ' + c + ' : n, what is n?', ans, nw(ans, k), 'The second term is ' + k + ' times the first, so n = ' + c + ' x ' + k + ' = ' + ans + '.');
    },
    function recipe() {
      var cups = ri(2, 5), flour = ri(2, 4), mult = ri(2, 5), ans = flour * mult, sugar = cups * mult;
      return M('Ratio and proportion', BOTH, 'A recipe uses ' + flour + ' cups of flour for ' + cups + ' cups of sugar. How many cups of flour are needed for ' + sugar + ' cups of sugar?', ans, nw(ans, 1), 'Multiply both by ' + mult + ': ' + flour + ' x ' + mult + ' = ' + ans + '.');
    },
    function pctIncrease() {
      var base = pick([200, 250, 400, 500, 800]), p = pick([10, 20, 25, 50]), ans = base * (100 + p) / 100;
      return M('Percent', BOTH, 'The price of rice rose from ' + P(base) + ' (per sack) by ' + p + '%. What is the new price?', P(ans), [P(base * p / 100), P(ans + base / 10), P(base - base * p / 100), P(ans - base / 10)], 'Increase = ' + p + '% of ' + base + ' = ' + fmt(base * p / 100) + '; ' + base + ' + ' + fmt(base * p / 100) + ' = ' + ans + '.');
    },
    function profit() {
      var cost = pick([200, 300, 400, 500, 800]), sell = cost + pick([40, 50, 60, 80, 100, 120]) , ans = sell - cost;
      return M('Percent', BOTH, 'A vendor buys a bag for ' + P(cost) + ' and sells it for ' + P(sell) + '. What is the profit?', P(ans), fmap(nw(ans, 10), P), 'Profit = selling price - cost = ' + sell + ' - ' + cost + ' = ' + ans + '.');
    },

    /* ---- number theory ---- */
    function lcmQ() {
      var a = pick([4, 6, 8, 9, 10, 12]), b = pick([5, 6, 8, 10, 14, 15]); if (a === b) b += 3;
      var ans = lcm(a, b);
      return M('LCM and GCF', BOTH, 'What is the least common multiple (LCM) of ' + a + ' and ' + b + '?', ans, [a * b, ans + a, ans + b, Math.max(a, b), ans * 2, ans + a + b].filter(function (x) { return x !== ans; }), 'Multiples of the larger number until both divide it: LCM = ' + ans + '.');
    },
    function gcfQ() {
      var g = pick([2, 3, 4, 5, 6, 8]), x = ri(2, 6), y = ri(2, 6); while (gcd(x, y) !== 1 || x === y) { x = ri(2, 7); y = ri(2, 7); }
      var a = g * x, b = g * y;
      return M('LCM and GCF', BOTH, 'What is the greatest common factor (GCF) of ' + a + ' and ' + b + '?', g, [g * 2, g + 1, 1, a < b ? a : b], 'The largest number that divides both ' + a + ' and ' + b + ' is ' + g + '.');
    },
    function primeQ() {
      var primes = [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], comps = [21, 27, 33, 39, 45, 49, 51, 57, 63, 77, 91];
      var ans = pick(primes), w = shuffle(comps).slice(0, 3);
      return M('Number theory', BOTH, 'Which of these numbers is prime?', ans, w, 'A prime number has exactly two factors: 1 and itself. The others have more factors.');
    },
    function divRule() {
      var n = pick([138, 246, 372, 504, 618, 735, 891, 1236, 2145]), tests = [[3, 'the sum of the digits is divisible by 3'], [9, 'the sum of the digits is divisible by 9'], [2, 'the last digit is even'], [5, 'the last digit is 0 or 5'], [4, 'the last two digits form a number divisible by 4']];
      var t = pick(tests), isDiv = n % t[0] === 0;
      return M('Number theory', BOTH, 'Is ' + n + ' divisible by ' + t[0] + '?', isDiv ? 'Yes' : 'No', [isDiv ? 'No' : 'Yes', 'Only if it is even', 'Cannot be determined'], n + ' / ' + t[0] + (isDiv ? ' is a whole number' : ' leaves a remainder') + ' (rule: ' + t[1] + ').');
    },
    function evenOdd() {
      var n = ri(2, 12), sq = n * n;
      return M('Powers and roots', BOTH, 'What is the square root of ' + sq + '?', n, nw(n, 1), n + ' x ' + n + ' = ' + sq + '.');
    },
    function exponent() {
      var b = ri(2, 5), e = ri(2, 4), ans = Math.pow(b, e);
      return M('Powers and roots', BOTH, 'What is ' + b + '^' + e + '?', ans, [b * e, ans + b, ans - b, Math.pow(b, e - 1) * (b + 1)], b + '^' + e + ' means ' + b + ' multiplied by itself ' + e + ' times = ' + ans + '.');
    },

    /* ---- integers ---- */
    function integers() {
      var a = ri(-20, 20), b = ri(-20, 20), op = pick(['+', '-']);
      if (a === 0 || b === 0) return integers();
      var ans = op === '+' ? a + b : a - b;
      var sb = b < 0 ? '(' + b + ')' : '' + b;
      return M('Integers', BOTH, 'Compute: ' + a + ' ' + op + ' ' + sb, ans, [-ans, ans + 2, ans - 2, a + b === ans ? a - b : a + b].filter(function (x) { return x !== ans; }), (op === '-' && b < 0 ? 'Subtracting a negative is the same as adding. ' : 'Mind the signs. ') + a + ' ' + op + ' ' + sb + ' = ' + ans + '.');
    },
    function intMul() {
      var a = ri(2, 12), b = ri(2, 12), sa = pick([1, -1]), sb2 = pick([1, -1]), ans = sa * a * sb2 * b;
      return M('Integers', BOTH, 'What is (' + sa * a + ') x (' + sb2 * b + ')?', ans, [-ans, ans + a, ans - b, a + b], 'Same signs give a positive product; different signs give a negative product.');
    },
    function temp() {
      var a = ri(-8, 5), d = ri(6, 15), ans = a - d;
      return M('Integers', BOTH, 'The temperature on a mountain was ' + a + ' degrees Celsius at noon. By midnight it dropped by ' + d + ' degrees. What was the midnight temperature?', ans + ' degrees', [(a + d) + ' degrees', (d - a) + ' degrees', (ans + 2) + ' degrees', (ans - 2) + ' degrees', (ans + 4) + ' degrees'], a + ' - ' + d + ' = ' + ans + '.');
    },

    /* ---- measurement and geometry ---- */
    function convLen() {
      var km = ri(2, 15), ans = km * 1000;
      return M('Measurement', BOTH, 'How many meters are in ' + km + ' kilometers?', ans, [km * 100, km * 10, km * 10000], '1 km = 1,000 m, so ' + km + ' km = ' + ans + ' m.');
    },
    function convMass() {
      var kg = ri(2, 9), g = pick([250, 500, 750]), ans = kg * 1000 + g;
      return M('Measurement', BOTH, 'How many grams are in ' + kg + ' kg ' + g + ' g?', ans + ' g', [(kg * 100 + g) + ' g', (kg * 10 + g) + ' g', (ans + 500) + ' g'], '1 kg = 1,000 g; ' + kg + ' x 1000 + ' + g + ' = ' + ans + '.');
    },
    function convVol() {
      var l = ri(2, 9), ml = pick([250, 500]), ans = l * 1000 + ml;
      return M('Measurement', BOTH, 'How many milliliters are in ' + l + ' L ' + ml + ' mL?', ans + ' mL', [(l * 100 + ml) + ' mL', (l * 10 + ml) + ' mL', (ans + 500) + ' mL'], '1 L = 1,000 mL; ' + l + ' x 1000 + ' + ml + ' = ' + ans + '.');
    },
    function timeElapsed() {
      var h = ri(6, 10), m = pick([0, 15, 30, 45]), dh = ri(2, 5), dm = pick([15, 30, 45]);
      var tot = h * 60 + m + dh * 60 + dm, rh = Math.floor(tot / 60), rm = tot % 60;
      function t(H, Mi) { return H + ':' + ('0' + Mi).slice(-2) + (H >= 12 ? ' PM' : ' AM'); }
      var ans = t(rh > 12 ? rh - 12 : rh, rm).replace(/ AM| PM/, rh >= 12 ? ' PM' : ' AM');
      var wrongs = [t(rh > 12 ? rh - 12 : rh, (rm + 15) % 60), t(rh - 1 > 12 ? rh - 13 : rh - 1, rm), t(rh + 1 > 12 ? rh - 11 : rh + 1, rm)];
      wrongs = wrongs.map(function (x) { return x.replace(/ AM| PM/, rh >= 12 ? ' PM' : ' AM'); });
      return M('Time', BOTH, 'A seminar starts at ' + h + ':' + ('0' + m).slice(-2) + ' AM and lasts ' + dh + ' hours and ' + dm + ' minutes. When does it end?', ans, wrongs, 'Add ' + dh + ' h ' + dm + ' min to ' + h + ':' + ('0' + m).slice(-2) + ' AM.');
    },
    function area() {
      var l = ri(5, 25), w = ri(3, 15), ans = l * w;
      return M('Geometry', BOTH, 'A rectangular garden is ' + l + ' m long and ' + w + ' m wide. What is its area?', ans + ' sq m', fmap(nw(ans, w), function (x) { return x + ' sq m'; }).concat([2 * (l + w) + ' sq m']), 'Area = length x width = ' + l + ' x ' + w + ' = ' + ans + ' sq m.');
    },
    function perimeter() {
      var l = ri(5, 25), w = ri(3, 15), ans = 2 * (l + w);
      return M('Geometry', BOTH, 'What is the perimeter of a rectangle that is ' + l + ' cm long and ' + w + ' cm wide?', ans + ' cm', [l * w + ' cm', (l + w) + ' cm', (ans + 4) + ' cm', (ans - 4) + ' cm'], 'Perimeter = 2 x (length + width) = 2 x ' + (l + w) + ' = ' + ans + ' cm.');
    },
    function triArea() {
      var b = ri(4, 20), h = ri(2, 14); if ((b * h) % 2) b++;
      var ans = b * h / 2;
      return M('Geometry', BOTH, 'What is the area of a triangle with base ' + b + ' cm and height ' + h + ' cm?', ans + ' sq cm', [b * h + ' sq cm', (b + h) + ' sq cm', (ans + h) + ' sq cm', (ans - h) + ' sq cm'], 'Area = 1/2 x base x height = ' + ans + ' sq cm.');
    },
    function circle() {
      var r = pick([7, 10, 14, 21]), ca = Math.random() < 0.5;
      if (ca) { var a = Math.round(3.14 * r * r * 100) / 100; return M('Geometry', BOTH, 'Use 3.14 for pi. What is the area of a circle with radius ' + r + ' cm?', fmt(a) + ' sq cm', [fmt(Math.round(2 * 3.14 * r * 100) / 100) + ' sq cm', fmt(Math.round(3.14 * r * 2 * r * 100) / 100) + ' sq cm', fmt(Math.round(3.14 * r * 100) / 100) + ' sq cm', fmt(a + 10) + ' sq cm'], 'Area = pi x r x r = 3.14 x ' + r + ' x ' + r + ' = ' + fmt(a) + '.'); }
      var c = Math.round(2 * 3.14 * r * 100) / 100;
      return M('Geometry', BOTH, 'Use 3.14 for pi. What is the circumference of a circle with radius ' + r + ' cm?', fmt(c) + ' cm', [fmt(Math.round(3.14 * r * r * 100) / 100) + ' cm', fmt(Math.round(3.14 * r * 100) / 100) + ' cm', fmt(c + 6) + ' cm', fmt(c - 6) + ' cm'], 'Circumference = 2 x pi x r = 2 x 3.14 x ' + r + ' = ' + fmt(c) + ' cm.');
    },
    function volume() {
      var l = ri(3, 12), w = ri(2, 9), h = ri(2, 8), ans = l * w * h;
      return M('Geometry', BOTH, 'What is the volume of a box that is ' + l + ' cm long, ' + w + ' cm wide and ' + h + ' cm high?', ans + ' cubic cm', [(l * w + h) + ' cubic cm', (2 * (l * w + w * h + l * h)) + ' cubic cm', (ans + l) + ' cubic cm', (ans - w) + ' cubic cm'], 'Volume = l x w x h = ' + ans + ' cubic cm.');
    },
    function triAngle() {
      var a = ri(30, 80), b = ri(30, 80), ans = 180 - a - b;
      if (ans < 15) return triAngle();
      return M('Geometry', BOTH, 'Two angles of a triangle measure ' + a + ' and ' + b + ' degrees. What is the third angle?', ans + ' degrees', [(ans + 10) + ' degrees', (ans - 10) + ' degrees', (360 - a - b) + ' degrees', (90 - a) + ' degrees'], 'The angles of a triangle add up to 180: 180 - ' + a + ' - ' + b + ' = ' + ans + '.');
    },
    function suppl() {
      var a = ri(20, 160), ans = 180 - a;
      return M('Geometry', BOTH, 'What is the supplement of a ' + a + '-degree angle?', ans + ' degrees', [(90 - a > 0 ? 90 - a : a + 20) + ' degrees', (ans + 10) + ' degrees', (360 - a) + ' degrees'], 'Supplementary angles add up to 180 degrees.');
    },
    function polyAngle() {
      var n = pick([5, 6, 8]), names = { 5: 'pentagon', 6: 'hexagon', 8: 'octagon' }, ans = (n - 2) * 180;
      return M('Geometry', PSHS, 'What is the sum of the interior angles of ' + (n === 8 ? 'an ' : 'a ') + names[n] + '?', ans + ' degrees', [(n * 180) + ' degrees', ((n - 1) * 180) + ' degrees', (360) + ' degrees'], 'Sum = (n - 2) x 180 = ' + ans + ' degrees.');
    },
    function pythag() {
      var t = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
      return M('Geometry', PSHS, 'A right triangle has legs ' + t[0] + ' cm and ' + t[1] + ' cm. How long is the hypotenuse?', t[2] + ' cm', [(t[0] + t[1]) + ' cm', (t[2] + 1) + ' cm', (t[2] - 1) + ' cm', (t[1] - t[0]) + ' cm'], 'c squared = ' + t[0] + ' squared + ' + t[1] + ' squared = ' + (t[2] * t[2]) + ', so c = ' + t[2] + '.');
    },

    /* ---- data, average, probability ---- */
    function average() {
      var n = ri(4, 6), nums = [], sum = 0, i;
      for (i = 0; i < n; i++) { var x = ri(60, 100); nums.push(x); sum += x; }
      while (sum % n) { nums[0]++; sum++; }
      var ans = sum / n;
      return M('Average', BOTH, 'Find the average of: ' + nums.join(', '), ans, nw(ans, 2), 'Sum = ' + sum + '; ' + sum + ' / ' + n + ' = ' + ans + '.');
    },
    function missingScore() {
      var avg = ri(80, 92), n = pick([3, 4]), given = [], s = 0, i;
      for (i = 0; i < n - 1; i++) { var x = ri(75, 99); given.push(x); s += x; }
      var ans = avg * n - s;
      if (ans < 50 || ans > 100) return missingScore();
      return M('Average', BOTH, 'Lea\'s scores in ' + (n - 1) + ' quizzes are ' + given.join(', ') + '. What score does she need on the next quiz to have an average of ' + avg + '?', ans, nw(ans, 3), 'Total needed = ' + avg + ' x ' + n + ' = ' + avg * n + '; minus ' + s + ' = ' + ans + '.');
    },
    function medianQ() {
      var arr = [], i; for (i = 0; i < 5; i++) arr.push(ri(2, 40));
      arr = arr.filter(function (v, idx) { return arr.indexOf(v) === idx; }); if (arr.length < 5) return medianQ();
      var sorted = arr.slice().sort(function (a, b) { return a - b; }), ans = sorted[2];
      return M('Statistics', BOTH, 'What is the median of ' + arr.join(', ') + '?', ans, [sorted[1], sorted[3], Math.round(arr.reduce(function (a, b) { return a + b; }, 0) / 5) === ans ? ans + 1 : Math.round(arr.reduce(function (a, b) { return a + b; }, 0) / 5), sorted[0]], 'Arrange in order: ' + sorted.join(', ') + '. The middle value is ' + ans + '.');
    },
    function modeQ() {
      var m = ri(3, 9), others = u.uniq([ri(10, 20), ri(21, 30), ri(31, 40), ri(41, 50)]);
      var arr = shuffle([m, m, m].concat(others));
      return M('Statistics', BOTH, 'What is the mode of ' + arr.join(', ') + '?', m, others.slice(0, 3), 'The mode is the value that appears most often.');
    },
    function probQ() {
      var r = ri(2, 8), b = ri(2, 8), g = ri(2, 6); if (r === b) b++;
      var tot = r + b + g, ans = frac(r, tot);
      return M('Probability', BOTH, 'A bag has ' + r + ' red, ' + b + ' blue and ' + g + ' green marbles. What is the probability of picking a red marble?', ans, fpad([frac(b, tot), frac(r, r + b), frac(tot - r, tot), frac(r + 1, tot)]), 'Probability = favorable / total = ' + r + '/' + tot + ' = ' + ans + '.');
    },
    function speed() {
      var s = pick([40, 45, 50, 60, 72, 80]), t = pick([2, 3, 4, 5, 1.5, 2.5]), ans = s * t;
      return M('Word problems', BOTH, 'A bus travels at ' + s + ' km/h for ' + t + ' hours. How far does it travel?', fmt(ans) + ' km', fmap(nw(ans, 10), function (x) { return x + ' km'; }), 'Distance = speed x time = ' + s + ' x ' + t + ' = ' + fmt(ans) + ' km.');
    },
    function speedTime() {
      var s = pick([30, 40, 50, 60]), t = ri(2, 6), d = s * t;
      return M('Word problems', BOTH, 'A jeepney covers ' + d + ' km at a constant speed of ' + s + ' km/h. How long does the trip take?', t + ' hours', [(t + 1) + ' hours', (t - 1) + ' hours', (t * 2) + ' hours'], 'Time = distance / speed = ' + d + ' / ' + s + ' = ' + t + ' hours.');
    },
    function money() {
      var p1 = ri(12, 35), q1 = ri(3, 9), pay = Math.ceil(p1 * q1 / 100) * 100, ans = pay - p1 * q1;
      if (ans === 0) return money();
      return M('Word problems', BOTH, 'Ana bought ' + q1 + ' notebooks at ' + P(p1) + ' each and paid ' + P(pay) + '. How much change did she receive?', P(ans), fmap(nw(ans, 5).filter(function (x) { return +x >= 0; }).concat([ans + 6, ans + 8]), P), 'Cost = ' + q1 + ' x ' + p1 + ' = ' + p1 * q1 + '; change = ' + pay + ' - ' + p1 * q1 + ' = ' + ans + '.');
    },
    function consecutive() {
      var n = ri(5, 40), ans = n + (n + 1) + (n + 2);
      return M('Algebra', PSHS, 'The sum of three consecutive whole numbers is ' + ans + '. What is the smallest of the three?', n, nw(n, 1), 'The middle number is ' + ans + ' / 3 = ' + (n + 1) + ', so the smallest is ' + n + '.');
    },

    /* ---- pre-algebra ---- */
    function equation() {
      var x = ri(2, 15), a = ri(2, 9), b = ri(1, 20), c = a * x + b;
      return M('Algebra', BOTH, 'Solve for x: ' + a + 'x + ' + b + ' = ' + c, x, nw(x, 1), a + 'x = ' + c + ' - ' + b + ' = ' + (c - b) + '; x = ' + x + '.');
    },
    function evalExpr() {
      var x = ri(2, 9), a = ri(2, 7), b = ri(1, 15), ans = a * x - b;
      return M('Algebra', BOTH, 'Evaluate ' + a + 'x - ' + b + ' when x = ' + x + '.', ans, nw(ans, 2), 'Substitute x: ' + a + ' x ' + x + ' - ' + b + ' = ' + ans + '.');
    },
    function ageQ() {
      var x = ri(5, 14), k = pick([2, 3]), yrs = ri(2, 6), tot = (k + 1) * x + 2 * yrs;
      return M('Algebra', PSHS, 'A mother is ' + k + ' times as old as her son. In ' + yrs + ' years, the sum of their ages will be ' + tot + '. How old is the son now?', x, nw(x, 1), 'Let son = x; mother = ' + k + 'x. (x + ' + yrs + ') + (' + k + 'x + ' + yrs + ') = ' + tot + ', so ' + (k + 1) + 'x = ' + (tot - 2 * yrs) + ' and x = ' + x + '.');
    },
    function sequenceNth() {
      var a = ri(2, 9), d = ri(2, 7), n = ri(8, 15), ans = a + d * (n - 1);
      return M('Patterns', PSHS, 'In the pattern ' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', ' + (a + 3 * d) + ', ... what is the ' + n + 'th term?', ans, nw(ans, d), 'nth term = first + (n - 1) x difference = ' + a + ' + ' + (n - 1) + ' x ' + d + ' = ' + ans + '.');
    }
  ]);
})(window.STEBank);
