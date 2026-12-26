const r = await fetch('https://www.hookit.fun/api/launches');
const d = await r.json();
console.log((d.pools||[]).slice(0,5).map(p=>p.ticker));
