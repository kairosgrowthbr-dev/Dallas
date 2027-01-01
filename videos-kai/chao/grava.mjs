// grava.mjs largura altura parte partes saida  -> grava um pedaço do vídeo, quadro a quadro
import { createRequire } from "node:module";const { chromium } = createRequire("/")("playwright"); import { spawn } from "node:child_process"; import { readFileSync } from "node:fs";
const [w,h,i,n,o]=process.argv.slice(2), N=Math.round(JSON.parse(readFileSync("tempo.json")).dur*30), a=Math.floor(N*i/n), z=Math.floor(N*(+i+1)/n);
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:640,height:360}}); let er=0; p.on("pageerror",e=>{er++;console.log("ERRO",e.message.slice(0,200))});
await p.goto(`http://127.0.0.1:4779/pagina.html?w=${w}&h=${h}`); await p.evaluate(()=>window.pronto);
const f=spawn("ffmpeg",["-v","error","-y","-f","image2pipe","-framerate","30","-c:v","mjpeg","-i","-","-c:v","libx264","-preset","medium","-crf","16","-pix_fmt","yuv420p","-vf","scale=out_color_matrix=bt709:out_range=tv","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-g","60","-threads","1",o],{stdio:["pipe","inherit","inherit"]});
for(let k=a;k<z;k++){ const d=await p.evaluate((t)=>{ window.quadro(t); return document.getElementById("v").toDataURL("image/jpeg",0.95) },k/30); if(!f.stdin.write(Buffer.from(d.split(",")[1],"base64"))) await new Promise(r=>f.stdin.once("drain",r)); }
f.stdin.end(); await new Promise(r=>f.on("close",r)); await b.close(); console.log("parte",i,"quadros",z-a,"erros",er);
