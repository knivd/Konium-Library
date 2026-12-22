// Finds the tracks and arcs thinner than this, lists them by net and selects them.
const least = 0.2;                 // mm; or mil(8)

const thin = [...board.tracks, ...board.arcs].filter((t) => t.net && !t.component && t.width < least - 0.0005);
const nets = new Map();
for (const t of thin) {
  const had = nets.get(t.net) || { pieces: 0, thinnest: Infinity };
  nets.set(t.net, { pieces: had.pieces + 1, thinnest: Math.min(had.thinnest, t.width) });
}
for (const [net, n] of [...nets].sort((a, b) => a[1].thinnest - b[1].thinnest)) {
  print(net + ': ' + n.pieces + (n.pieces === 1 ? ' piece' : ' pieces') + ', the thinnest ' + n.thinnest.toFixed(3) + ' mm');
}
print(thin.length ? thin.length + ' selected' : 'Nothing on a net is thinner than ' + least + ' mm.');
board.select(thin);
