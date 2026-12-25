// grava5.mjs vN largura altura saida.mp4 [inicio fim]  -> grava quadro a quadro (30 por segundo) com o som de vN.wav
import { createRequire } from "node:module";const { chromium } = createRequire("/")("playwright");
import { spawn } from "node:child_process";
const [v, w, h, saida, ini = "0", fim = ""] = process.argv.slice(2); const FPS = 30;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h } }); let erros = 0; p.on("pageerror", (e) => { erros++; console.log("ERRO", e.message); });
await p.goto(`http://127.0.0.1:4778/pagina5.html?v=${v}&w=${w}&h=${h}`); const dur = await p.evaluate(() => window.pronto); const t1 = fim ? +fim : dur;
const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-ss", ini, "-t", String(t1 - ini), "-i", `${v}.wav`, "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-af", "loudnorm=I=-15:TP=-1.5:LRA=11", "-ar", "48000", "-shortest", "-movflags", "+faststart", saida], { stdio: ["pipe", "inherit", "inherit"] });
const t0 = Date.now(); let n = 0;
for (let f = Math.round(ini * FPS); f < Math.round(t1 * FPS); f++) { await p.evaluate((t) => window.quadro(t), f / FPS); const img = await p.screenshot({ type: "jpeg", quality: 93 }); if (!ff.stdin.write(img)) await new Promise((r) => ff.stdin.once("drain", r)); n++; }
ff.stdin.end(); await new Promise((r) => ff.on("close", r)); await b.close();
console.log(saida, n, "quadros em", ((Date.now() - t0) / 1000).toFixed(0), "s, erros:", erros);
