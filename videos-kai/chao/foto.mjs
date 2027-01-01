// foto.mjs pasta w h t1 t2 ...  -> quadros soltos para conferir
import { createRequire } from "node:module";const { chromium } = createRequire("/")("playwright"); import { writeFileSync, mkdirSync } from "node:fs";
const [pasta,w,h,...ts]=process.argv.slice(2); mkdirSync(pasta,{recursive:true}); const b=await chromium.launch(); const p=await b.newPage({viewport:{width:+w,height:+h}}); p.on("pageerror",e=>console.log("ERRO",e.message.slice(0,300)));
await p.goto(`http://127.0.0.1:4779/pagina.html?w=${w}&h=${h}`); await p.evaluate(()=>window.pronto); let ms=0;
for (const t of ts){ const t0=Date.now(); const d=await p.evaluate((t)=>{ window.quadro(t); return document.getElementById("v").toDataURL("image/jpeg",0.9) },+t); ms+=Date.now()-t0; writeFileSync(`${pasta}/q${(+t).toFixed(2).padStart(6,"0")}.jpg`,Buffer.from(d.split(",")[1],"base64")); }
console.log(ts.length,"quadros,",Math.round(ms/ts.length),"ms cada"); await b.close();
