// Every hole on the board by its diameter: how many, whose, and whether plated.
// To hold against the drill sizes your board house stocks.
const sizes = new Map();
const count = (diameter, what) => {
  const key = diameter.toFixed(3) + '|' + what;
  sizes.set(key, (sizes.get(key) || 0) + 1);
};
for (const v of board.vias) count(v.hole, 'via');
for (const p of board.pads) if (p.hole > 0) count(p.hole, p.plated ? 'pad, plated' : 'pad, not plated');

if (!sizes.size) print('No holes on this board.');
const rows = [...sizes].map(([key, n]) => { const [d, what] = key.split('|'); return [d, what, n]; });
rows.sort((a, b) => a[0] - b[0] || (a[1] < b[1] ? -1 : 1));
for (const [d, what, n] of rows) print(d + ' mm  ' + what + '  ' + n);
if (rows.length) {
  print(new Set(rows.map((r) => r[0])).size + ' different sizes');
  output.csv(board.name + '-holes.csv', [['Hole (mm)', 'In', 'Count'], ...rows]);
}
