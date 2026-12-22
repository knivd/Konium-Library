// The values of R, C and L parts written one way: 4K7 -> 4.7k, 0.1uF -> 100nF, 10 k -> 10k.
// What it cannot read as a value it leaves as it is. One Undo takes it all back.
const kinds = { R: '', C: 'F', L: 'H' };
const powers = { p: 1e-12, n: 1e-9, u: 1e-6, '\u00b5': 1e-6, '\u03bc': 1e-6, m: 1e-3, '': 1, k: 1e3, K: 1e3, M: 1e6, G: 1e9 };
const steps = { R: [['M', 1e6], ['k', 1e3], ['', 1], ['m', 1e-3]], C: [['uF', 1e-6], ['nF', 1e-9], ['pF', 1e-12]], L: [['H', 1], ['mH', 1e-3], ['uH', 1e-6], ['nH', 1e-9]] };

function written(kind, text) {
  let s = text.trim().replace(/\s+(?=[pnu\u00b5\u03bcmkKMGRrFHh\u03a9\u2126]|ohm)/, '').replace(/(ohms?|\u03a9|\u2126)$/i, '');
  if (kinds[kind]) s = s.replace(new RegExp(kinds[kind] + '$', 'i'), '');
  // 4k7, 4R7, 2u2: the letter stands where the point would
  const inside = /^(\d+)([pnu\u00b5\u03bcmkKMGRr])(\d+)$/.exec(s), plain = /^(\d+(?:\.\d+)?|\.\d+)([pnu\u00b5\u03bcmkKMGRr]?)$/.exec(s);
  const m = inside ? [inside[1] + '.' + inside[3], inside[2]] : plain ? [plain[1], plain[2]] : null;
  if (!m) return null;
  const letter = /[Rr]/.test(m[1]) ? '' : m[1];
  if (kind !== 'R' && letter === '') return null;       // a bare 100 on a capacitor could be pF or a code
  const value = Number(m[0]) * powers[letter];
  if (!(value > 0)) return null;
  const [unit, size] = steps[kind].find(([, z]) => value >= z * 0.9999999) || steps[kind][steps[kind].length - 1];
  return Number((value / size).toPrecision(6)) + unit;
}

let changed = 0;
for (const p of sheet.parts) {
  const kind = /^([RCL])\d/.exec(p.designator);
  if (!kind || !p.comment) continue;
  // (what follows the value, as in "100nF 16V", stays as it is)
  const [, head, tail] = /^(\S+(?:\s+[pnu\u00b5\u03bcmkKMG]?(?:F|H|ohms?|\u03a9|\u2126|[kKMG])(?=\s|$))?)(.*)$/.exec(p.comment.trim()) || [null, p.comment, ''];
  const now = written(kind[1], head);
  if (!now || now + tail === p.comment) continue;
  print(p.designator + ': ' + p.comment + ' -> ' + now + tail);
  p.setComment(now + tail);
  changed++;
}
print(changed ? changed + ' changed' : 'Nothing to change.');
