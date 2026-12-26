import { createRequire } from "node:module";const { chromium } = createRequire("/")("playwright");
const [v, saida, ...ts] = process.argv.slice(2);
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}}); p.on("pageerror",e=>console.log("ERRO",e.message)); p.on("console",m=>m.type()==="error"&&console.log("console",m.text()));
await p.goto(`http://127.0.0.1:4777/pagina.html?v=${v}`); const dur=await p.evaluate(()=>window.pronto); console.log("dur",dur);
let i=0; for (const t of ts){ await p.evaluate(t=>window.quadro(t),+t); await p.screenshot({path:`${saida}-${i++}.jpg`,type:"jpeg",quality:80}); }
await b.close();
