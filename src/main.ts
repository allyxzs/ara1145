import { readFileSync } from "node:fs";
import { analyze, demo } from "./core.ts";
import { grafico } from "./grafico.ts";
import { criarServidor, PORT } from "./servidor.ts";
const [cmd, arg] = process.argv.slice(2);
if (cmd==="--version"||cmd==="version") console.log("ara1145 1.0.0");
else if (cmd==="demo"){
  const d=demo(), s=d.summary;
  console.log("ARA 1145 Oral Health Companion — demo (fictional week, 2026-12-17)");
  console.log(`Days: ${s.days} · Average score: ${s.averageScore}/100 · Streak >=70: ${s.streak} days`);
  console.log(`Floss: ${s.flossDays}/${s.days} days · Mouthwash: ${s.mouthwashDays}/${s.days} · Weakest quadrant: ${s.weakestQuadrant}`);
  console.log("Recommendations: "+s.recommendations.join(", "));
  console.log(s.disclaimer);
} else if (cmd==="analyze"){
  const d=JSON.parse(readFileSync(arg,"utf-8"));
  console.log(JSON.stringify(analyze(d.entries||d),null,2));
} else if (cmd==="grafico") process.stdout.write(grafico());
else if (cmd==="serve"){ criarServidor().listen(PORT,"127.0.0.1",()=>console.log(`ARA 1145 at http://127.0.0.1:${PORT}`)); }
else { console.log("Usage: ara1145 demo|analyze <file.json>|grafico|serve|--version"); process.exit(cmd?2:0); }
