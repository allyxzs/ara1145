export const I18N = {
 "en": {
  "title": "Oral Health Companion",
  "subtitle": "Tracks your brushing, flossing and quadrant balance — locally, in two calm minutes a day.",
  "heroTitle": "The two-minute smile",
  "heroText": "Brush each quadrant for 30 seconds. The arch lights up as you move around your mouth.",
  "start": "Start timer",
  "pause": "Pause",
  "reset": "Reset",
  "ready": "Ready when you are",
  "done": "Done — nice smile!",
  "phase": "Now brushing",
  "quadTitle": "Four quadrants",
  "quadText": "Upper right, upper left, lower left, lower right. Even time keeps every corner honest.",
  "q1": "Upper right",
  "q2": "Upper left",
  "q3": "Lower left",
  "q4": "Lower right",
  "stat1": "Average score",
  "stat2": "Streak (days ≥70)",
  "stat3": "Floss days",
  "stat4": "Weakest quadrant",
  "tryTitle": "Analyze a week",
  "tryText": "Paste daily entries as JSON: brushings, floss, mouthwash, quadrantSeconds, optional pain/swelling flags.",
  "analyze": "Analyze routine",
  "runDemo": "Run demo",
  "result": "Result",
  "disclaimer": "Not medical advice. Pain, swelling, fever or bleeding that does not stop: see a dentist promptly.",
  "footer": "ARA 1145 · Local & private · 127.0.0.1:11450 · No account, no telemetry, no cloud."
 },
 "pt": {
  "title": "Companheiro de Saúde Bucal",
  "subtitle": "Acompanha escovação, fio dental e equilíbrio dos quadrantes — localmente, em dois minutos calmos por dia.",
  "heroTitle": "O sorriso de dois minutos",
  "heroText": "Escove cada quadrante por 30 segundos. A arcada acende conforme você percorre a boca.",
  "start": "Iniciar timer",
  "pause": "Pausar",
  "reset": "Reiniciar",
  "ready": "Quando estiver pronto",
  "done": "Pronto — belo sorriso!",
  "phase": "Escovando agora",
  "quadTitle": "Quatro quadrantes",
  "quadText": "Superior direito, superior esquerdo, inferior esquerdo, inferior direito. Tempo igual mantém cada canto honesto.",
  "q1": "Superior direito",
  "q2": "Superior esquerdo",
  "q3": "Inferior esquerdo",
  "q4": "Inferior direito",
  "stat1": "Pontuação média",
  "stat2": "Sequência (dias ≥70)",
  "stat3": "Dias com fio dental",
  "stat4": "Quadrante mais fraco",
  "tryTitle": "Analise uma semana",
  "tryText": "Cole registros diários em JSON: brushings, floss, mouthwash, quadrantSeconds e flags opcionais pain/swelling.",
  "analyze": "Analisar rotina",
  "runDemo": "Rodar demo",
  "result": "Resultado",
  "disclaimer": "Não é aconselhamento médico. Dor, inchaço, febre ou sangramento que não para: procure um dentista prontamente.",
  "footer": "ARA 1145 · Local e privado · 127.0.0.1:11450 · Sem conta, sem telemetria, sem nuvem."
 },
 "es": {
  "title": "Compañero de Salud Bucal",
  "subtitle": "Sigue tu cepillado, hilo dental y equilibrio de cuadrantes — localmente, en dos minutos tranquilos al día.",
  "heroTitle": "La sonrisa de dos minutos",
  "heroText": "Cepilla cada cuadrante durante 30 segundos. La arcada se ilumina al recorrer tu boca.",
  "start": "Iniciar temporizador",
  "pause": "Pausar",
  "reset": "Reiniciar",
  "ready": "Cuando estés listo",
  "done": "Listo — ¡bonita sonrisa!",
  "phase": "Cepillando ahora",
  "quadTitle": "Cuatro cuadrantes",
  "quadText": "Superior derecho, superior izquierdo, inferior izquierdo, inferior derecho. Tiempo parejo mantiene honesto cada rincón.",
  "q1": "Superior derecho",
  "q2": "Superior izquierdo",
  "q3": "Inferior izquierdo",
  "q4": "Inferior derecho",
  "stat1": "Puntuación media",
  "stat2": "Racha (días ≥70)",
  "stat3": "Días con hilo dental",
  "stat4": "Cuadrante más débil",
  "tryTitle": "Analiza una semana",
  "tryText": "Pega registros diarios en JSON: brushings, floss, mouthwash, quadrantSeconds y banderas opcionales pain/swelling.",
  "analyze": "Analizar rutina",
  "runDemo": "Ejecutar demo",
  "result": "Resultado",
  "disclaimer": "No es consejo médico. Dolor, hinchazón, fiebre o sangrado que no se detiene: acude pronto a un dentista.",
  "footer": "ARA 1145 · Local y privado · 127.0.0.1:11450 · Sin cuenta, sin telemetría, sin nube."
 }
};
export function pagina(): string { return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1145 · Oral Health Companion</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:radial-gradient(900px 500px at 85% -10%,#0d3b4a,#07161d 60%);color:#eef6f5;min-height:100vh}
.wrap{max-width:1120px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start;justify-content:space-between}
h1{font-size:clamp(28px,5vw,46px);margin:4px 0;line-height:1.05}h1 .n{color:#3fe0c0}
.sub{color:#b9cdc9;max-width:640px;line-height:1.5;margin:6px 0}
.langs{display:flex;gap:6px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);padding:5px;border-radius:999px;backdrop-filter:blur(8px)}
.langs button{border:0;background:transparent;color:#cfe3df;padding:7px 14px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#3fe0c0;color:#06231f}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:18px}
.card{background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.13);border-radius:22px;padding:20px;box-shadow:0 18px 40px rgba(0,0,0,.35)}
.big{font-size:44px;font-weight:800;color:#3fe0c0;line-height:1}
.lbl{color:#a9c2bd;font-size:13px;text-transform:uppercase;letter-spacing:.08em;margin-top:6px}
button.act{background:linear-gradient(90deg,#3fe0c0,#38b6ff);color:#052723;border:0;border-radius:999px;padding:12px 22px;font-weight:800;cursor:pointer;font-size:15px}
button.ghost{background:rgba(255,255,255,.08);color:#eef6f5;border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:11px 18px;font-weight:700;cursor:pointer}
textarea{width:100%;min-height:170px;background:rgba(0,0,0,.35);color:#dff3ef;border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:12px;font-family:ui-monospace,monospace;font-size:13px}
pre{white-space:pre-wrap;word-break:break-word;background:rgba(0,0,0,.35);border-radius:14px;padding:14px;font-size:13px;max-height:380px;overflow:auto}
.warn{border-left:4px solid #ffb454;background:rgba(255,180,84,.1);padding:12px 16px;border-radius:12px;line-height:1.5}
.pill{display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.16);margin:3px;font-size:13px}
footer{color:#8fa8a3;font-size:13px;margin-top:26px;line-height:1.6}
.smile{display:grid;grid-template-columns:1.2fr .8fr;gap:16px;margin-top:18px}@media(max-width:760px){.smile{grid-template-columns:1fr}}
.arch{border-radius:180px 180px 26px 26px;text-align:center;padding:34px 20px 22px}
.teeth{display:flex;justify-content:center;gap:5px;flex-wrap:wrap;margin:14px 0}
.tooth{width:34px;height:46px;background:linear-gradient(#ffffff,#cfeee8);border-radius:12px 12px 16px 16px;opacity:.92}
.tooth.hot{background:linear-gradient(#3fe0c0,#38b6ff)}
.quad{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.q{border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:14px;text-align:center}
.q.on{border-color:#3fe0c0;background:rgba(63,224,192,.14)}
.timer{font-size:64px;font-weight:800;color:#3fe0c0;line-height:1}
</style></head><body><div class="wrap">
<header><div><div class="pill">ARA 1145 · 11xx · 127.0.0.1:11450</div>
<h1><span class="n">1145</span> <span data-i="title"></span></h1>
<p class="sub" data-i="subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<section class="smile"><div class="card arch"><h2 data-i="heroTitle"></h2><p class="sub" style="margin:auto" data-i="heroText"></p>
<div class="teeth" id="teeth"></div><div class="timer" id="clock">2:00</div><p class="sub" id="phase"></p>
<p><button class="act" id="tStart" data-i="start"></button> <button class="ghost" id="tReset" data-i="reset"></button></p></div>
<div class="card"><h2 data-i="quadTitle"></h2><div class="quad" id="quads"></div><p class="sub" data-i="quadText"></p></div></section>
<section class="grid">
<div class="card"><div class="big" id="s1">—</div><div class="lbl" data-i="stat1"></div></div>
<div class="card"><div class="big" id="s2">—</div><div class="lbl" data-i="stat2"></div></div>
<div class="card"><div class="big" id="s3">—</div><div class="lbl" data-i="stat3"></div></div>
<div class="card"><div class="big" id="s4">—</div><div class="lbl" data-i="stat4"></div></div>
</section>
<section class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
<div class="card"><h2 data-i="tryTitle"></h2><p class="sub" data-i="tryText"></p>
<textarea id="input" aria-label="JSON"></textarea>
<p><button class="act" id="run" data-i="analyze"></button> <button class="ghost" id="demoBtn" data-i="runDemo"></button></p></div>
<div class="card"><h2 data-i="result"></h2><pre id="out">…</pre></div>
</section>
<p class="warn" data-i="disclaimer"></p>
<footer data-i="footer"></footer>
</div>
<script>
const I18N={"en": {"title": "Oral Health Companion", "subtitle": "Tracks your brushing, flossing and quadrant balance — locally, in two calm minutes a day.", "heroTitle": "The two-minute smile", "heroText": "Brush each quadrant for 30 seconds. The arch lights up as you move around your mouth.", "start": "Start timer", "pause": "Pause", "reset": "Reset", "ready": "Ready when you are", "done": "Done — nice smile!", "phase": "Now brushing", "quadTitle": "Four quadrants", "quadText": "Upper right, upper left, lower left, lower right. Even time keeps every corner honest.", "q1": "Upper right", "q2": "Upper left", "q3": "Lower left", "q4": "Lower right", "stat1": "Average score", "stat2": "Streak (days ≥70)", "stat3": "Floss days", "stat4": "Weakest quadrant", "tryTitle": "Analyze a week", "tryText": "Paste daily entries as JSON: brushings, floss, mouthwash, quadrantSeconds, optional pain/swelling flags.", "analyze": "Analyze routine", "runDemo": "Run demo", "result": "Result", "disclaimer": "Not medical advice. Pain, swelling, fever or bleeding that does not stop: see a dentist promptly.", "footer": "ARA 1145 · Local & private · 127.0.0.1:11450 · No account, no telemetry, no cloud."}, "pt": {"title": "Companheiro de Saúde Bucal", "subtitle": "Acompanha escovação, fio dental e equilíbrio dos quadrantes — localmente, em dois minutos calmos por dia.", "heroTitle": "O sorriso de dois minutos", "heroText": "Escove cada quadrante por 30 segundos. A arcada acende conforme você percorre a boca.", "start": "Iniciar timer", "pause": "Pausar", "reset": "Reiniciar", "ready": "Quando estiver pronto", "done": "Pronto — belo sorriso!", "phase": "Escovando agora", "quadTitle": "Quatro quadrantes", "quadText": "Superior direito, superior esquerdo, inferior esquerdo, inferior direito. Tempo igual mantém cada canto honesto.", "q1": "Superior direito", "q2": "Superior esquerdo", "q3": "Inferior esquerdo", "q4": "Inferior direito", "stat1": "Pontuação média", "stat2": "Sequência (dias ≥70)", "stat3": "Dias com fio dental", "stat4": "Quadrante mais fraco", "tryTitle": "Analise uma semana", "tryText": "Cole registros diários em JSON: brushings, floss, mouthwash, quadrantSeconds e flags opcionais pain/swelling.", "analyze": "Analisar rotina", "runDemo": "Rodar demo", "result": "Resultado", "disclaimer": "Não é aconselhamento médico. Dor, inchaço, febre ou sangramento que não para: procure um dentista prontamente.", "footer": "ARA 1145 · Local e privado · 127.0.0.1:11450 · Sem conta, sem telemetria, sem nuvem."}, "es": {"title": "Compañero de Salud Bucal", "subtitle": "Sigue tu cepillado, hilo dental y equilibrio de cuadrantes — localmente, en dos minutos tranquilos al día.", "heroTitle": "La sonrisa de dos minutos", "heroText": "Cepilla cada cuadrante durante 30 segundos. La arcada se ilumina al recorrer tu boca.", "start": "Iniciar temporizador", "pause": "Pausar", "reset": "Reiniciar", "ready": "Cuando estés listo", "done": "Listo — ¡bonita sonrisa!", "phase": "Cepillando ahora", "quadTitle": "Cuatro cuadrantes", "quadText": "Superior derecho, superior izquierdo, inferior izquierdo, inferior derecho. Tiempo parejo mantiene honesto cada rincón.", "q1": "Superior derecho", "q2": "Superior izquierdo", "q3": "Inferior izquierdo", "q4": "Inferior derecho", "stat1": "Puntuación media", "stat2": "Racha (días ≥70)", "stat3": "Días con hilo dental", "stat4": "Cuadrante más débil", "tryTitle": "Analiza una semana", "tryText": "Pega registros diarios en JSON: brushings, floss, mouthwash, quadrantSeconds y banderas opcionales pain/swelling.", "analyze": "Analizar rutina", "runDemo": "Ejecutar demo", "result": "Resultado", "disclaimer": "No es consejo médico. Dolor, hinchazón, fiebre o sangrado que no se detiene: acude pronto a un dentista.", "footer": "ARA 1145 · Local y privado · 127.0.0.1:11450 · Sin cuenta, sin telemetría, sin nube."}};
const EXAMPLE={
  "entries": [
    {
      "date": "2026-12-11",
      "brushings": 2,
      "floss": true,
      "mouthwash": false,
      "quadrantSeconds": [
        30,
        30,
        28,
        30
      ]
    },
    {
      "date": "2026-12-12",
      "brushings": 2,
      "floss": true,
      "mouthwash": true,
      "quadrantSeconds": [
        30,
        29,
        30,
        30
      ]
    },
    {
      "date": "2026-12-13",
      "brushings": 1,
      "floss": false,
      "mouthwash": false,
      "quadrantSeconds": [
        25,
        20,
        15,
        22
      ]
    },
    {
      "date": "2026-12-14",
      "brushings": 2,
      "floss": true,
      "mouthwash": false,
      "quadrantSeconds": [
        30,
        30,
        26,
        30
      ]
    },
    {
      "date": "2026-12-15",
      "brushings": 2,
      "floss": true,
      "mouthwash": true,
      "quadrantSeconds": [
        30,
        30,
        30,
        30
      ]
    },
    {
      "date": "2026-12-16",
      "brushings": 2,
      "floss": false,
      "mouthwash": false,
      "quadrantSeconds": [
        30,
        28,
        24,
        30
      ]
    },
    {
      "date": "2026-12-17",
      "brushings": 2,
      "floss": true,
      "mouthwash": false,
      "quadrantSeconds": [
        30,
        30,
        29,
        30
      ]
    }
  ]
};
let lang=localStorage.getItem("ara1145-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k}
function apply(){
 document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(window.onLang)window.onLang();
}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1145-lang",lang);apply();});
document.getElementById("input").value=JSON.stringify(EXAMPLE,null,2);
async function show(url,opts){
 const r=await fetch(url,opts);const d=await r.json();
 document.getElementById("out").textContent=JSON.stringify(d,null,2);
 const s=d.summary||d;
 ["s1","s2","s3","s4"].forEach((id,i)=>{const v=s["stat"+(i+1)];if(v!==undefined)document.getElementById(id).textContent=v;});
 return d;
}
document.getElementById("run").onclick=()=>show("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
document.getElementById("demoBtn").onclick=()=>show("/api/demo");
const teeth=document.getElementById("teeth");for(let i=0;i<14;i++){const d=document.createElement("div");d.className="tooth";teeth.appendChild(d)}
const qnames=["Q1","Q2","Q3","Q4"];const quads=document.getElementById("quads");
qnames.forEach(q=>{const d=document.createElement("div");d.className="q";d.id="q"+q;d.innerHTML="<b>"+q+"</b><div class='sub' data-q='"+q+"'></div>";quads.appendChild(d)});
let left=120,timer=null;
function paint(){const m=Math.floor(left/60),s=String(left%60).padStart(2,"0");document.getElementById("clock").textContent=m+":"+s;
 const qi=Math.min(3,Math.floor((120-left)/30));
 qnames.forEach((q,i)=>document.getElementById("q"+q).classList.toggle("on",left<120&&i===qi));
 [...teeth.children].forEach((el,i)=>el.classList.toggle("hot",left<120&&Math.floor(i/3.5)===qi));
 document.getElementById("phase").textContent=left===120?t("ready"):left===0?t("done"):t("phase")+" "+qnames[qi];}
window.onLang=()=>{document.querySelectorAll("[data-q]").forEach(e=>e.textContent=t(e.dataset.q.toLowerCase()));paint()};
document.getElementById("tStart").onclick=e=>{if(timer){clearInterval(timer);timer=null;e.target.textContent=t("start");return}
 e.target.textContent=t("pause");timer=setInterval(()=>{if(left>0){left--;paint()}else{clearInterval(timer);timer=null;document.getElementById("tStart").textContent=t("start");paint()}},1000)};
document.getElementById("tReset").onclick=()=>{clearInterval(timer);timer=null;left=120;document.getElementById("tStart").textContent=t("start");paint()};
apply();show("/api/demo");
</script></body></html>
`; }
