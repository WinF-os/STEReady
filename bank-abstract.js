/* STE Ready - Abstract / logical reasoning (series, patterns, logic, analogies). */
(function (B) {
  'use strict';
  var BOTH = B.LV.BOTH, PSHS = B.LV.PSHS, u = B.u;
  var ri = u.ri, pick = u.pick, shuffle = u.shuffle, mk = u.mk, gid = u.gid, nw = u.numWrongs;
  var R = [];
  function a(levels, topic, q, ans, w, exp) { R.push([levels, topic, q, ans, w, exp]); }

  /* ---- logic (hand-written) ---- */
  a(BOTH, 'Logic', 'All roses are flowers. All flowers need water. Therefore:', 'All roses need water.', ['All flowers are roses.', 'Some roses do not need water.', 'No rose is a flower.'], 'Roses are a subset of flowers, which need water.');
  a(BOTH, 'Logic', 'No fish can walk. A tilapia is a fish. Therefore:', 'A tilapia cannot walk.', ['A tilapia can walk.', 'All fish are tilapia.', 'Some fish can walk.'], 'Whatever is true of all fish applies to tilapia.');
  a(BOTH, 'Logic', 'If it rains, the game is cancelled. The game was not cancelled. What can be concluded?', 'It did not rain.', ['It rained.', 'The game was never planned.', 'It will rain tomorrow.'], 'If rain always cancels the game, no cancellation means no rain.');
  a(PSHS, 'Logic', 'Some students are athletes. All athletes train daily. Which MUST be true?', 'Some students train daily.', ['All students train daily.', 'No student trains daily.', 'All who train daily are students.'], 'The students who are athletes train daily.');
  a(BOTH, 'Logic', 'Ana is taller than Ben. Ben is taller than Carlo. Dina is shorter than Carlo. Who is the shortest?', 'Dina', ['Ana', 'Ben', 'Carlo'], 'Order: Ana > Ben > Carlo > Dina.');
  a(BOTH, 'Logic', 'Five children stand in line. Rico is ahead of Sam. Sam is ahead of Tina. Uma is ahead of Rico. Vic is behind Tina. Who is third?', 'Sam', ['Rico', 'Tina', 'Uma'], 'Line: Uma, Rico, Sam, Tina, Vic.');
  a(BOTH, 'Logic', 'Jun is twice as old as Lito. The sum of their ages is 36. How old is Lito?', '12', ['10', '14', '18'], 'Lito = x, Jun = 2x; 3x = 36, so x = 12.');
  a(BOTH, 'Logic', 'Pia is 6 years older than Rona. The sum of their ages is 30. How old is Pia?', '18', ['12', '15', '24'], 'Rona = x, Pia = x + 6; 2x + 6 = 30, x = 12; Pia = 18.');
  a(BOTH, 'Logic', 'Which of these CANNOT be true? "Ben is both taller and shorter than Lea."', 'Ben is both taller and shorter than Lea.', ['Ben is taller than Lea.', 'Ben is shorter than Lea.', 'Ben and Lea are the same height.'], 'A person cannot be taller and shorter than the same person at once.');
  a(PSHS, 'Logic', 'Among A, B, C: exactly one always tells the truth. A says "B lies." B says "C lies." C says "A and B both lie." Who tells the truth?', 'B', ['A', 'C', 'No one'], 'If B is truthful then C lies (consistent) and A, who says B lies, also lies. This fits exactly one truth-teller.');
  a(BOTH, 'Coding', 'In a code, CAT is written as DBU. How is DOG written?', 'EPH', ['ENF', 'EPI', 'CNF'], 'Each letter moves one place forward in the alphabet.');
  a(BOTH, 'Coding', 'In a code, A = 1, B = 2, C = 3, and so on. What is the value of C + A + B?', '6', ['5', '7', '9'], '3 + 1 + 2 = 6.');
  a(BOTH, 'Coding', 'If MOON is written as 13-15-15-14 (position in the alphabet), how is SUN written?', '19-21-14', ['18-20-14', '19-20-13', '20-22-15'], 'S = 19, U = 21, N = 14.');
  a(BOTH, 'Analogy', 'Doctor is to hospital as teacher is to:', 'School', ['Student', 'Book', 'Lesson'], 'The workplace of each person.');
  a(BOTH, 'Analogy', 'Pen is to write as knife is to:', 'Cut', ['Sharp', 'Kitchen', 'Steel'], 'A tool and its function.');
  a(BOTH, 'Analogy', 'Hot is to cold as ascend is to:', 'Descend', ['Climb', 'Rise', 'Mountain'], 'Opposites.');
  a(BOTH, 'Analogy', 'Page is to book as petal is to:', 'Flower', ['Leaf', 'Garden', 'Seed'], 'Part to whole.');
  a(BOTH, 'Analogy', 'Seed is to plant as egg is to:', 'Chicken', ['Nest', 'Shell', 'Yolk'], 'Origin to the grown form.');
  a(BOTH, 'Analogy', 'Eye is to see as ear is to:', 'Hear', ['Sound', 'Listen to music', 'Head'], 'A body part and its function.');
  a(PSHS, 'Analogy', 'Thermometer is to temperature as odometer is to:', 'Distance', ['Speed', 'Weight', 'Time'], 'Instrument and the quantity it measures.');
  a(BOTH, 'Odd one out', 'Which does not belong: apple, mango, carrot, banana?', 'carrot', ['apple', 'mango', 'banana'], 'The carrot is a vegetable; the rest are fruits.');
  a(BOTH, 'Odd one out', 'Which does not belong: triangle, square, circle, cube?', 'cube', ['triangle', 'square', 'circle'], 'The cube is 3-D; the others are flat shapes.');
  a(BOTH, 'Odd one out', 'Which does not belong: Luzon, Visayas, Mindanao, Pacific?', 'Pacific', ['Luzon', 'Visayas', 'Mindanao'], 'The Pacific is an ocean; the others are Philippine island groups.');
  a(BOTH, 'Odd one out', 'Which does not belong: 2, 4, 6, 9, 10?', '9', ['2', '6', '10'], 'All the others are even numbers.');
  a(BOTH, 'Odd one out', 'Which does not belong: 3, 9, 27, 30, 81?', '30', ['9', '27', '81'], 'The rest are powers of 3.');

  B.addHand('abstract', 'ab', R);

  /* ---- generators ---- */
  var SHAPES = ['▲', '●', '■', '★', '◆']; // triangle, circle, square, star, diamond
  var ARROWS = ['↑', '→', '↓', '←'];             // up, right, down, left
  var ODD = [
    [['dog', 'cat', 'horse', 'goat'], ['spoon', 'chair', 'bus', 'pencil'], 'Animals vs objects'],
    [['red', 'blue', 'green', 'yellow'], ['square', 'ten', 'chair', 'table'], 'Colors vs other words'],
    [['Manila', 'Cebu', 'Davao', 'Baguio'], ['Mayon', 'Taal', 'Luzon', 'Pacific'], 'Cities vs other places'],
    [['Monday', 'Friday', 'Sunday', 'Tuesday'], ['January', 'March', 'August', 'December'], 'Days vs months'],
    [['hammer', 'saw', 'drill', 'wrench'], ['pillow', 'sofa', 'plate', 'curtain'], 'Tools vs household items'],
    [['sparrow', 'eagle', 'parrot', 'maya'], ['bat', 'butterfly', 'bee', 'dragonfly'], 'Birds vs other flying animals'],
    [['two', 'seven', 'twelve', 'fifteen'], ['red', 'square', 'tall', 'happy'], 'Numbers vs other words'],
    [['mother', 'father', 'sister', 'uncle'], ['doctor', 'teacher', 'farmer', 'pilot'], 'Relatives vs jobs']
  ];

  B.addGen('abstract', [
    function arith() {
      var s = ri(2, 20), d = ri(2, 9), seq = [], i;
      for (i = 0; i < 5; i++) seq.push(s + d * i);
      var ans = s + d * 5;
      return mk(gid('a'), BOTH, 'abstract', 'Number series', 'What comes next? ' + seq.join(', ') + ', ___', ans, nw(ans, d), 'Add ' + d + ' each time, so the next term is ' + ans + '.');
    },
    function decr() {
      var d = ri(2, 8), s = ri(50, 90), seq = [], i;
      for (i = 0; i < 5; i++) seq.push(s - d * i);
      var ans = s - d * 5;
      return mk(gid('a'), BOTH, 'abstract', 'Number series', 'What comes next? ' + seq.join(', ') + ', ___', ans, nw(ans, d), 'Subtract ' + d + ' each time, so the next term is ' + ans + '.');
    },
    function geom() {
      var s = ri(1, 4), r = pick([2, 3]), seq = [], i;
      for (i = 0; i < 5; i++) seq.push(s * Math.pow(r, i));
      var ans = s * Math.pow(r, 5);
      return mk(gid('a'), BOTH, 'abstract', 'Number series', 'What comes next? ' + seq.join(', ') + ', ___', ans, nw(ans, ans / 4), 'Multiply by ' + r + ' each time, so the next term is ' + ans + '.');
    },
    function squares() {
      var n = ri(2, 6), seq = [], i;
      for (i = 0; i < 5; i++) seq.push((n + i) * (n + i));
      var ans = (n + 5) * (n + 5);
      return mk(gid('a'), BOTH, 'abstract', 'Number series', 'What comes next? ' + seq.join(', ') + ', ___', ans, nw(ans, 2 * n + 9), 'These are consecutive squares: the next is ' + (n + 5) + ' squared = ' + ans + '.');
    },
    function growing() {
      var s = ri(1, 5), seq = [s], inc = 2, i;
      for (i = 0; i < 4; i++) { seq.push(seq[seq.length - 1] + inc); inc += 2; }
      var ans = seq[4] + inc;
      return mk(gid('a'), BOTH, 'abstract', 'Number series', 'What comes next? ' + seq.join(', ') + ', ___', ans, nw(ans, 2), 'The differences are 2, 4, 6, 8, so the next difference is ' + inc + ' and the next term is ' + ans + '.');
    },
    function fib() {
      var x = ri(1, 4), y = ri(2, 6), seq = [x, y], i;
      for (i = 0; i < 4; i++) seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
      var ans = seq[5] + seq[4];
      return mk(gid('a'), PSHS, 'abstract', 'Number series', 'What comes next? ' + seq.join(', ') + ', ___', ans, nw(ans, 3), 'Each term is the sum of the two before it, so the next is ' + seq[4] + ' + ' + seq[5] + ' = ' + ans + '.');
    },
    function alternating() {
      var x = ri(2, 10), y = ri(40, 60), dx = ri(2, 5), dy = ri(3, 7);
      var seq = [x, y, x + dx, y - dy, x + 2 * dx, y - 2 * dy], ans = x + 3 * dx;
      return mk(gid('a'), PSHS, 'abstract', 'Number series', 'What comes next? ' + seq.join(', ') + ', ___', ans, nw(ans, dx), 'Two interleaved series: the odd terms go up by ' + dx + ', the even terms go down by ' + dy + '. The next term is in the first series: ' + ans + '.');
    },
    function mulAdd() {
      var s = ri(1, 4), m = pick([2, 3]), c = ri(1, 3), seq = [s], i;
      for (i = 0; i < 4; i++) seq.push(seq[seq.length - 1] * m + c);
      var ans = seq[4] * m + c;
      return mk(gid('a'), PSHS, 'abstract', 'Number series', 'What comes next? ' + seq.join(', ') + ', ___', ans, nw(ans, 3), 'Each term is the previous x ' + m + ' + ' + c + ', so the next is ' + seq[4] + ' x ' + m + ' + ' + c + ' = ' + ans + '.');
    },
    function letters() {
      var A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', start = ri(0, 8), step = ri(2, 3), seq = [], i;
      for (i = 0; i < 5; i++) seq.push(A[start + step * i]);
      var pos = start + step * 5, ans = A[pos % 26];
      return mk(gid('a'), BOTH, 'abstract', 'Letter series', 'What letter comes next? ' + seq.join(', ') + ', ___', ans, [A[(pos + 1) % 26], A[(pos - 1 + 26) % 26], A[(pos + 2) % 26]], 'Each letter skips ' + (step - 1) + ' letter(s) of the alphabet.');
    },
    function shapes() {
      var n = pick([2, 3, 4]), base = shuffle(SHAPES).slice(0, n), seq = [], i;
      for (i = 0; i < n * 2 + 1; i++) seq.push(base[i % n]);
      var ans = base[(n * 2 + 1) % n], w = SHAPES.filter(function (x) { return x !== ans; });
      return mk(gid('a'), BOTH, 'abstract', 'Pattern', 'Which comes next in the pattern? ' + seq.join(' ') + ' ___', ans, w, 'The pattern repeats every ' + n + ' symbols.');
    },
    function arrows() {
      var start = ri(0, 3), dir = pick([1, 3]), seq = [], i;
      for (i = 0; i < 5; i++) seq.push(ARROWS[(start + dir * i) % 4]);
      var ans = ARROWS[(start + dir * 5) % 4];
      return mk(gid('a'), BOTH, 'abstract', 'Pattern', 'The arrow turns the same way each time. What comes next? ' + seq.join(' ') + ' ___', ans, ARROWS.filter(function (x) { return x !== ans; }), 'The arrow turns ' + (dir === 1 ? 'clockwise' : 'counterclockwise') + ' by a quarter turn each time.');
    },
    function growShapes() {
      var sym = pick(SHAPES), k = ri(1, 3), seq = [], i;
      for (i = 1; i <= 4; i++) seq.push(i * k);
      var ans = 5 * k;
      return mk(gid('a'), BOTH, 'abstract', 'Pattern', 'Figure 1 has ' + seq[0] + ' ' + sym + ', Figure 2 has ' + seq[1] + ', Figure 3 has ' + seq[2] + ', Figure 4 has ' + seq[3] + '. How many ' + sym + ' will Figure 5 have?', ans, nw(ans, k), 'Each figure adds ' + k + ' more, so Figure 5 has ' + ans + '.');
    },
    function matrix() {
      var m = ri(2, 4), r1 = ri(2, 6), r2 = ri(2, 6), r3 = ri(2, 6);
      var ans = r3 * m * m;
      return mk(gid('a'), PSHS, 'abstract', 'Matrix', 'Find the missing number. Row 1: ' + r1 + ', ' + r1 * m + ', ' + r1 * m * m + '.  Row 2: ' + r2 + ', ' + r2 * m + ', ' + r2 * m * m + '.  Row 3: ' + r3 + ', ' + r3 * m + ', ___', ans, nw(ans, m), 'In every row each number is ' + m + ' times the one before it, so ' + r3 * m + ' x ' + m + ' = ' + ans + '.');
    },
    function oddOut() {
      var g = pick(ODD), good = shuffle(g[0]).slice(0, 3), odd = pick(g[1]);
      var ch = shuffle(good.concat([odd]));
      return mk(gid('a'), BOTH, 'abstract', 'Odd one out', 'Which does not belong: ' + ch.join(', ') + '?', odd, good, g[2] + ': "' + odd + '" is the odd one out.');
    },
    function codeShift() {
      var words = ['SUN', 'MOON', 'STAR', 'RAIN', 'WIND', 'LEAF', 'FISH', 'BIRD'], w = pick(words), k = ri(1, 3), A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      function enc(s, n) { return s.split('').map(function (c) { return A[(A.indexOf(c) + n) % 26]; }).join(''); }
      var ans = enc(w, k);
      return mk(gid('a'), BOTH, 'abstract', 'Coding', 'In a code, each letter moves ' + k + ' place(s) forward in the alphabet. How is "' + w + '" written?', ans, [enc(w, k + 1), enc(w, 26 - k), enc(w, k + 2)], 'Shift each letter ' + k + ' place(s): ' + w + ' becomes ' + ans + '.');
    },
    function direction() {
      var dirs = ['north', 'east', 'south', 'west'], start = ri(0, 3), turn = pick([['right', 1], ['left', 3]]), steps = ri(1, 3) ;
      var ans = dirs[(start + turn[1] * steps) % 4];
      return mk(gid('a'), BOTH, 'abstract', 'Direction', 'Kim faces ' + dirs[start] + ' and makes ' + steps + ' quarter turn' + (steps > 1 ? 's' : '') + ' to the ' + turn[0] + '. Which way does she face now?', ans, dirs.filter(function (x) { return x !== ans; }), 'Turning right goes north -> east -> south -> west; turning left is the reverse.');
    }
  ]);
})(window.STEBank);
