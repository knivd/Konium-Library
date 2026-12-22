// Vias on the same spot: of one net, the largest stays and the others go.
// Vias of different nets on one spot are a short: they are named, and left for you.
const near = 0.01;                 // mm: closer than this is the same spot

const left = [...board.vias].sort((a, b) => b.diameter - a.diameter);
const kept = [];
let removed = 0;
for (const v of left) {
  const under = kept.find((k) => Math.hypot(k.x - v.x, k.y - v.y) < near);
  if (!under) { kept.push(v); continue; }
  if (under.net === v.net) { v.remove(); removed++; continue; }
  print('Different nets on one spot at ' + v.x.toFixed(2) + ', ' + v.y.toFixed(2) + ': ' + (under.net || 'no net') + ' and ' + (v.net || 'no net'));
  kept.push(v);
}
print(removed ? removed + (removed === 1 ? ' via' : ' vias') + ' removed' : 'No vias of one net are stacked.');
