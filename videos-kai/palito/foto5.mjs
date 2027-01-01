// foto5.mjs vN largura altura prefixo t1 t2 ...  -> um jpg por instante
import { createRequire } from "node:module";const { chromium } = createRequire("/")("playwright");
const [v, w, h, saida, ...ts] = process.argv.slice(2);
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:+w,height:+h}}); p.on("pageerror",e=>console.log("ERRO",e.message)); p.on("console",m=>m.type()==="error"&&console.log("console",m.text()));
await p.goto(`http://127.0.0.1:4778/pagina5.html?v=${v}&w=${w}&h=${h}`); const dur=await p.evaluate(()=>window.pronto); console.log("dur",dur);
let i=0; for (const t of ts){ await p.evaluate(t=>window.quadro(t),+t); await p.screenshot({path:`${saida}-${i++}.jpg`,type:"jpeg",quality:80}); }
await b.close();
