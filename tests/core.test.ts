import { test } from "node:test"; import assert from "node:assert/strict";
import { analyze, dayScore, demo } from "../src/core.ts";
test("perfect day scores 100",()=>{ assert.equal(dayScore({date:"2026-12-17",brushings:2,floss:true,mouthwash:true,quadrantSeconds:[30,30,30,30]}),100); });
test("empty day scores low",()=>{ assert.ok(dayScore({date:"x",brushings:0,floss:false})<10); });
test("demo week summary",()=>{ const s=demo().summary; assert.equal(s.days,7); assert.equal(s.flossDays,5); assert.equal(s.weakestQuadrant,"Q3"); assert.ok(s.averageScore>70); });
test("streak counts from the end",()=>{ const r=analyze([{date:"a",brushings:0,floss:false},{date:"b",brushings:2,floss:true},{date:"c",brushings:2,floss:true}]); assert.equal(r.summary.streak,2); });
test("pain raises dentist recommendation",()=>{ const r=analyze([{date:"a",brushings:2,floss:true,pain:true}]); assert.ok(r.summary.recommendations.includes("see_dentist_promptly")); });
test("rejects empty entries",()=>{ assert.throws(()=>analyze([])); });
