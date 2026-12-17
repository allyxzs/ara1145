import { createServer } from "node:http";
import { analyze, demo } from "./core.ts";
import { pagina } from "./pagina.ts";
export const PORT = 11450;
function json(res:any, code:number, obj:any){ res.writeHead(code,{"Content-Type":"application/json; charset=utf-8"}); res.end(JSON.stringify(obj)); }
export function criarServidor(){
  return createServer((req,res)=>{
    const url = new URL(req.url||"/","http://127.0.0.1");
    if (req.method==="GET" && url.pathname==="/"){ res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}); res.end(pagina()); }
    else if (req.method==="GET" && url.pathname==="/api/health") json(res,200,{ok:true,agente:"ara1145",porta:PORT});
    else if (req.method==="GET" && url.pathname==="/api/demo") json(res,200,demo());
    else if (req.method==="POST" && url.pathname==="/api/analyze"){
      let body=""; req.on("data",c=>body+=c); req.on("end",()=>{
        try{ const d=JSON.parse(body); json(res,200,analyze(d.entries||d)); }
        catch(e:any){ json(res,400,{ok:false,error:String(e.message||e)}); } });
    } else json(res,404,{ok:false,error:"not found"});
  });
}
