// The sheet's parts that have no footprint yet, listed and selected.
const without = sheet.parts.filter((p) => !p.footprint);
const byName = (a, b) => a.designator.localeCompare(b.designator, 'en', { numeric: true });
for (const p of [...without].sort(byName)) print(p.designator + '  ' + (p.comment || p.libRef));
print(without.length ? without.length + ' of ' + sheet.parts.length + ' selected' : 'Every part has a footprint.');
sheet.select(without);
