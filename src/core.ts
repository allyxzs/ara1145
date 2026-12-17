// ARA 1145 core: oral-care routine scoring (pure, testable).
export interface Entry { date: string; brushings: number; floss: boolean; mouthwash?: boolean;
  quadrantSeconds?: number[]; pain?: boolean; swelling?: boolean; bleeding?: boolean }
export function dayScore(e: Entry): number {
  let s = Math.min(Math.max(e.brushings,0),2)/2*55 + (e.floss?25:0) + (e.mouthwash?10:0);
  const q = e.quadrantSeconds;
  if (q && q.length===4 && q.some(v=>v>0)) {
    const mean=q.reduce((x,y)=>x+y,0)/4;
    const spread=Math.max(...q)-Math.min(...q);
    s += Math.max(0, 10 - spread/3) * Math.min(1, mean/30);
  } else if (e.brushings>=2) s += 5;
  return Math.round(s*10)/10;
}
export function analyze(entries: Entry[]) {
  if (!Array.isArray(entries) || entries.length===0) throw new Error("entries must be a non-empty array");
  const days = entries.map(e=>({date:e.date, score:dayScore(e), brushings:e.brushings, floss:!!e.floss}));
  const avg = Math.round(days.reduce((x,d)=>x+d.score,0)/days.length*10)/10;
  let streak=0; for (let i=days.length-1;i>=0;i--){ if(days[i].score>=70) streak++; else break; }
  const flossDays=entries.filter(e=>e.floss).length;
  const mouthwashDays=entries.filter(e=>e.mouthwash).length;
  const quadTotals=[0,0,0,0];
  for (const e of entries) (e.quadrantSeconds||[]).forEach((v,i)=>{ if(i<4) quadTotals[i]+=v; });
  const weakest = quadTotals.indexOf(Math.min(...quadTotals));
  const redFlags = entries.filter(e=>e.pain||e.swelling).map(e=>e.date);
  const bleedingDays = entries.filter(e=>e.bleeding).length;
  const recs: string[] = [];
  if (redFlags.length) recs.push("see_dentist_promptly");
  if (bleedingDays>=3) recs.push("bleeding_persists_see_dentist");
  if (flossDays < entries.length*0.7) recs.push("floss_more_often");
  if (quadTotals.some(v=>v>0) && Math.max(...quadTotals)-Math.min(...quadTotals) > 20*entries.length/7) recs.push("balance_quadrants");
  if (avg>=85 && !redFlags.length) recs.push("keep_it_up");
  if (!recs.length) recs.push("keep_flossing");
  const best=days.reduce((x,d)=>d.score>x.score?d:x), worst=days.reduce((x,d)=>d.score<x.score?d:x);
  return { days, summary:{ stat1:avg, stat2:streak, stat3:`${flossDays}/${entries.length}`, stat4:`Q${weakest+1}`,
    days:entries.length, averageScore:avg, streak, flossDays, mouthwashDays, quadTotals,
    weakestQuadrant:`Q${weakest+1}`, bestDay:best, worstDay:worst, redFlagDates:redFlags, bleedingDays,
    recommendations:recs,
    disclaimer:"Not medical advice. Pain, swelling, fever or bleeding that does not stop: see a dentist promptly." } };
}
export const DEMO_ENTRIES: Entry[] = [{"date": "2026-12-11", "brushings": 2, "floss": true, "mouthwash": false, "quadrantSeconds": [30, 30, 28, 30]}, {"date": "2026-12-12", "brushings": 2, "floss": true, "mouthwash": true, "quadrantSeconds": [30, 29, 30, 30]}, {"date": "2026-12-13", "brushings": 1, "floss": false, "mouthwash": false, "quadrantSeconds": [25, 20, 15, 22]}, {"date": "2026-12-14", "brushings": 2, "floss": true, "mouthwash": false, "quadrantSeconds": [30, 30, 26, 30]}, {"date": "2026-12-15", "brushings": 2, "floss": true, "mouthwash": true, "quadrantSeconds": [30, 30, 30, 30]}, {"date": "2026-12-16", "brushings": 2, "floss": false, "mouthwash": true, "quadrantSeconds": [30, 30, 28, 30]}, {"date": "2026-12-17", "brushings": 2, "floss": true, "mouthwash": false, "quadrantSeconds": [30, 30, 29, 30]}];
export function demo(){ return analyze(DEMO_ENTRIES); }
