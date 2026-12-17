import { test } from "node:test"; import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
test("health, demo and analyze endpoints", async ()=>{
  const srv=criarServidor(); await new Promise<void>(r=>srv.listen(0,"127.0.0.1",r));
  const port=(srv.address() as any).port, base=`http://127.0.0.1:${port}`;
  try{
    const h=await (await fetch(base+"/api/health")).json();
    assert.deepEqual(h,{ok:true,agente:"ara1145",porta:11450});
    const d=await (await fetch(base+"/api/demo")).json(); assert.equal(d.summary.days,7);
    const p=await (await fetch(base+"/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({entries:[{date:"2026-12-17",brushings:2,floss:true}]})})).json();
    assert.ok(p.summary.averageScore>=80);
    const page=await (await fetch(base+"/")).text(); assert.ok(page.includes("ARA 1145")||page.includes("1145"));
  } finally { srv.close(); }
});
