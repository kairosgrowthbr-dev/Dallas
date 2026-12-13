import{_ as e,c as t,d as n,g as r,h as i,i as a,n as o,o as ee,r as s,s as te,t as ne,u as re,v as c}from"./three.module-CO0jAzrI.js";var l=(e,t,n)=>{let r=(e.x-t[0])/n[0],i=(e.y-t[1])/n[1],a=(e.z-t[2])/n[2];return(Math.hypot(r,i,a)-1)*Math.min(n[0],n[1],n[2])},u=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25};function d(e){let t=l(e,[-.05,.4,0],[.86,.94,.74]);t=u(t,l(e,[.3,-.25,0],[.58,.66,.5]),.35),t=u(t,l(e,[.97,.02,0],[.2,.3,.15]),.18),t=u(t,l(e,[.66,-.72,0],[.24,.22,.24]),.2);let n=Math.max(Math.hypot(e.x+.2,e.z)-.36,Math.max(e.y+.35,-1.5-e.y));return t=u(t,n,.25),t=u(t,l(e,[-.2,-1.62,0],[1.15,.42,.62]),.3),t}var ie=`
uniform float uTime;
uniform float uPR;
uniform float uSize;
attribute float aSeed;
attribute vec3 aN;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  // contorno aceso, como um holograma: pontos de lado brilham mais
  float rim = pow(1.0 - abs(dot(normalize(normalMatrix * aN), normalize(-mv.xyz))), 1.4);
  // os ombros somem para baixo, sem corte seco
  float fadeB = smoothstep(-2.0, -1.2, position.y);
  // uma faixa de luz sobe pelo busto, como o pensamento passando
  float band = fract(uTime * 0.16) * 3.8 - 1.9;
  float scan = smoothstep(0.32, 0.0, abs(position.y - band));
  float tw = 0.65 + 0.35 * sin(uTime * 2.0 + aSeed * 40.0);
  float k = clamp((position.y + 1.8) / 3.2, 0.0, 1.0);
  vec3 gold = vec3(0.96, 0.82, 0.5);
  vec3 green = vec3(0.45, 0.9, 0.62);
  vColor = mix(green, gold, k) + vec3(0.5) * scan;
  vAlpha = (0.5 + 0.5 * tw) * (0.3 + rim * 0.95 + scan * 0.9) * fadeB;
  gl_PointSize = uSize * uPR * (0.55 + aSeed * 0.7 + scan * 0.8 + rim * 0.5) * (0.4 + 0.6 * fadeB) / -mv.z;
}`,ae=`
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor * (0.7 + a), a * a * vAlpha);
}`,oe=`
uniform float uTime;
uniform float uPR;
uniform float uSize;
attribute float aSeed;
varying float vP;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  vP = 0.45 + 0.55 * sin(uTime * 2.4 + aSeed * 30.0);
  gl_PointSize = uSize * uPR * (0.7 + vP * 0.7) / -mv.z;
}`,se=`
varying float vP;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.14, 0.0, d);
  float halo = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vec3(1.0, 0.92, 0.7) * (core * 1.6 + halo * 0.5), (core + halo * halo * 0.75) * vP);
}`,ce=`
varying vec3 vN;
varying vec3 vV;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`,le=`
uniform float uAlpha;
uniform vec3 uColA;
uniform vec3 uColB;
varying vec3 vN;
varying vec3 vV;
void main() {
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
  vec3 col = mix(uColA, uColB, f);
  gl_FragColor = vec4(col * (0.5 + f * 1.3), (0.1 + f * 0.62) * uAlpha);
}`;function ue(e){return()=>((e=e*16807%2147483647)-1)/2147483646}function f({stage:l,canvas:u,text:f,reduceMotion:de=!1,lowPower:p=!1}){let m;try{m=new ne({canvas:u,antialias:!0,alpha:!0,powerPreference:`high-performance`})}catch{return null}let fe=Math.min(window.devicePixelRatio||1,p?1.25:1.75);m.setPixelRatio(fe),m.setClearColor(0,0);let pe=new i,h=new re(32,1.6,.1,60),g=new a;pe.add(g);let _=ue(1313),v=new a;v.position.set(-1.45,-.55,0),v.scale.setScalar(1.15),g.add(v);let y=p?3600:7600,b=[],me=[],x=new c,S=new c,C=.01;for(let e=0;b.length<y*3&&e<12e5;e++)x.set(-1.3+_()*2.7,-2.1+_()*3.6,-.85+_()*1.7),Math.abs(d(x))<.014&&(b.push(x.x,x.y,x.z),S.set(d(x.clone().add(new c(C,0,0)))-d(x.clone().add(new c(-.01,0,0))),d(x.clone().add(new c(0,C,0)))-d(x.clone().add(new c(0,-.01,0))),d(x.clone().add(new c(0,0,C)))-d(x.clone().add(new c(0,0,-.01)))).normalize(),me.push(S.x,S.y,S.z));let w=new Float32Array(b.slice(0,y*3)),he=new Float32Array(w.length/3).map(()=>_()),T=new o;T.setAttribute(`aN`,new s(me.slice(0,y*3),3)),T.setAttribute(`position`,new s(w,3)),T.setAttribute(`aSeed`,new s(he,1));let E={uTime:{value:0},uPR:{value:fe},uSize:{value:p?34:30}},ge=new n(T,new r({uniforms:E,vertexShader:ie,fragmentShader:ae,transparent:!0,depthWrite:!1,blending:2}));ge.frustumCulled=!1,v.add(ge);let D=[];for(;D.length<24;){let e=new c((_()*2-1)*.62,(_()*2-1)*.62,(_()*2-1)*.5);e.x*e.x/.38+e.y*e.y/.38+e.z*e.z/.25<1&&e.x+e.y*.2<.55&&D.push(e.add(new c(-.05,.4,0)))}let O=[];D.forEach((e,t)=>{D.map((t,n)=>[e.distanceTo(t),n]).filter(([,e])=>e!==t).sort((e,t)=>e[0]-t[0]).slice(0,2).forEach(([,e])=>{O.some(([n,r])=>n===t&&r===e||n===e&&r===t)||O.push([t,e])})});let k=[];O.forEach(([e,t])=>k.push(D[e].x,D[e].y,D[e].z,D[t].x,D[t].y,D[t].z));let A=new o;A.setAttribute(`position`,new s(k,3));let j=new te(A,new ee({color:15850662,transparent:!0,opacity:.45,blending:2,depthWrite:!1}));v.add(j);let M=new r({uniforms:{uTime:E.uTime,uPR:E.uPR,uSize:{value:p?150:130}},vertexShader:oe,fragmentShader:se,transparent:!0,depthWrite:!1,blending:2}),N=new o;N.setAttribute(`position`,new s(D.flatMap(e=>[e.x,e.y,e.z]),3)),N.setAttribute(`aSeed`,new s(D.map(()=>_()),1));let P=new n(N,M);P.frustumCulled=!1,v.add(P);let F=Array.from({length:14},()=>({e:Math.floor(_()*O.length),t:_(),v:.5+_()*.7,dir:_()<.5?1:-1})),I=new Float32Array(42),L=new o;L.setAttribute(`position`,new s(I,3)),L.setAttribute(`aSeed`,new s(F.map(()=>_()),1));let R=new n(L,M);R.frustumCulled=!1,v.add(R);let z=(e,t,n)=>new r({uniforms:{uAlpha:{value:n},uColA:{value:new c(...e)},uColB:{value:new c(...t)}},vertexShader:ce,fragmentShader:le,transparent:!0,depthWrite:!1,blending:2}),B=new e(1,40,28),_e=[{x:-.05,y:.7,z:.3,r:.13},{x:.6,y:1.2,z:.4,r:.22},{x:1.3,y:1.75,z:.5,r:.34}].map(e=>{let n=new t(B,z([.95,.85,.55],[.55,1,.7],1));return n.position.set(e.x,e.y,e.z),n.userData={...e},n.scale.setScalar(e.r),g.add(n),n}),V=new a;V.position.set(3,2.3,.5),V.scale.setScalar(1.25),g.add(V);let ve=[[0,0,0,.88],[-.8,-.1,.1,.58],[.82,-.05,0,.62],[-.35,.52,.1,.52],[.42,.52,0,.56],[0,-.48,.1,.52],[1.3,-.22,0,.42],[-1.3,-.22,0,.4]].map(([e,n,r,i],a)=>{let o=new t(B,z([.5,.95,.65],[1,.9,.55],.95));return o.position.set(e,n,r),o.scale.setScalar(i),o.userData={r:i,ph:a*.8},V.add(o),o}),H=1,U=1,W=new c(.95,.55,0);function ye(){H=l.clientWidth||600,U=l.clientHeight||360,m.setSize(H,U,!1),h.aspect=H/U;let e=Math.tan(h.fov*Math.PI/360),t=6.9/(2*e),n=8.8/(2*e*h.aspect);h.position.set(W.x,W.y,Math.max(t,n)),h.lookAt(W),h.updateProjectionMatrix()}ye();let be=new ResizeObserver(ye);be.observe(l);let G=new c,K=new c;function xe(){if(!f)return;V.getWorldPosition(G),K.copy(G).add(new c(1.6,0,0)),G.project(h),K.project(h);let e=(G.x*.5+.5)*H,t=(-G.y*.5+.5)*U,n=Math.abs((K.x-G.x)*.5*H);f.style.width=`${Math.round(n*1.55)}px`,f.style.transform=`translate(${e.toFixed(1)}px, ${t.toFixed(1)}px) translate(-50%, -50%)`}let q={x:0,y:0,tx:0,ty:0},Se=e=>{let t=l.getBoundingClientRect();q.tx=Math.max(-1,Math.min(1,((e.clientX-t.left)/t.width-.5)*2)),q.ty=Math.max(-1,Math.min(1,((e.clientY-t.top)/t.height-.5)*2))};!de&&window.matchMedia(`(hover: hover) and (pointer: fine)`).matches&&(window.addEventListener(`pointermove`,Se,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{q.tx=0,q.ty=0}));let J=0,Y=!1,X=performance.now(),Z=0,Q=new c,Ce=new c;function $(e){J=0;let t=Math.min((e-X)/1e3,.05);X=e,Z+=t,E.uTime.value=Z,q.x+=(q.tx-q.x)*.06,q.y+=(q.ty-q.y)*.06,v.rotation.y=-.12+Math.sin(Z*.45)*.2+q.x*.5,v.rotation.x=Math.sin(Z*.6)*.03+q.y*.12,v.position.y=-.55+Math.sin(Z*.9)*.04,g.rotation.y=q.x*.12,g.rotation.x=q.y*.06;for(let e=0;e<14;e++){let n=F[e];n.t+=t*n.v*n.dir,(n.t>1||n.t<0)&&(n.e=Math.floor(_()*O.length),n.dir=_()<.5?1:-1,n.t=n.dir>0?0:1);let[r,i]=O[n.e];Q.copy(D[r]),Ce.copy(D[i]),Q.lerp(Ce,n.t),I[e*3]=Q.x,I[e*3+1]=Q.y,I[e*3+2]=Q.z}L.attributes.position.needsUpdate=!0,j.material.opacity=.32+.2*Math.sin(Z*2.2),_e.forEach((e,t)=>{let n=.78+.22*Math.sin(Z*2.2-t*.9);e.scale.setScalar(e.userData.r*n),e.position.y=e.userData.y+Math.sin(Z*1.3+t)*.05}),V.position.y=2.3+Math.sin(Z*1.1)*.09,V.rotation.z=Math.sin(Z*.5)*.02,ve.forEach(e=>e.scale.setScalar(e.userData.r*(1+.035*Math.sin(Z*1.6+e.userData.ph)))),g.updateMatrixWorld(!0),xe(),m.render(pe,h),Y&&!de&&(J=requestAnimationFrame($))}return{start(){Y=!0,X=performance.now(),J||(J=requestAnimationFrame($))},stop(){Y=!1},destroy(){Y=!1,be.disconnect(),window.removeEventListener(`pointermove`,Se),m.dispose()},frameOnce(){$(performance.now())}}}export{f as initThink3d};