import { createRequire } from "node:module";const { chromium } = createRequire("/")("playwright"); import { writeFileSync } from "node:fs";
const b=await chromium.launch(); const p=await b.newPage(); p.on("pageerror",e=>console.log("ERRO",e.message));
for (const [w,h,o] of [[1080,1920,"capa-pe.png"],[1920,1080,"capa-deitado.png"]]) { await p.goto(`http://127.0.0.1:4779/pagina.html?w=${w}&h=${h}`); await p.evaluate(()=>window.pronto);
const d=await p.evaluate(()=>{ GRUPOS=[]; numero=()=>{}; const v=H>W, cv=document.getElementById("v"), c=cv.getContext("2d"); quadro(76.45);
  const T=(s,y,tam,it)=>texto(c,s,W/2,y,{tam,peso:800,it,sombra:34});
  if(v){ T("O primeiro",320,124); T("milionário",452,124); T("da sua família",584,124); } else { T("O primeiro milionário da sua família",112,92); }
  return cv.toDataURL("image/png") }); writeFileSync(o,Buffer.from(d.split(",")[1],"base64")); }
await b.close();
