// confere.mjs vN largura altura -> passa por todos os quadros sem gravar, só para achar erro de conta
import { createRequire } from "node:module";const { chromium } = createRequire("/")("playwright");
const [v, w, h] = process.argv.slice(2); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w, height: +h } }); p.on("pageerror", (e) => console.log("ERRO", e.message));
await p.goto(`http://127.0.0.1:4778/pagina5.html?v=${v}&w=${w}&h=${h}`); const dur = await p.evaluate(() => window.pronto);
const r = await p.evaluate((dur) => { const ruins = []; let maior = 0; for (let f = 0; f < Math.round(dur * 30); f++) { try { const s = window.cena(f / 30); maior = Math.max(maior, s.length); if (/NaN|undefined|Infinity/.test(s)) ruins.push([f / 30, (s.match(/.{60}(NaN|undefined|Infinity).{40}/) || [""])[0]]); } catch (e) { ruins.push([f / 30, String(e)]); } } return { ruins: ruins.slice(0, 8), total: ruins.length, maior }; }, dur);
console.log(w + "x" + h, JSON.stringify(r)); await b.close();
