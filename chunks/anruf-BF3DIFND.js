import{a as ne,d as W,t as U,v as O}from"./chunk-65M5SL7I.js";import{r as E}from"./chunk-LGVOBZL7.js";import{b as C}from"./chunk-6DHFEWGX.js";var l=C(ne(),1);var S=t=>Number.isFinite(t)?Math.min(1,Math.max(0,t)):0;function X(t,r,e){let a=S(r);if(t==="spricht")return{ein:S(.42+a*.3),aus:S(.4+a*.6)};if(t==="denkt"){let s=e*2;return{ein:S(.38+.07*Math.sin(s*.7)+.05*Math.sin(s*2.1)*Math.sin(s*.37+1.2)),aus:S(.48+.12*Math.sin(s*1.05+.6))}}return{ein:S(.2+.04*Math.sin(e*1.3)+a*.76),aus:.4+a*.15}}var V=()=>({zeit:0,fluss:.1,tempo:.1,dreh:0,ein:0,aus:.3,deck:0}),z=(t,r)=>1-Math.exp(-t*r);function Z(t,r,e,a){let s=Math.min(.1,Math.max(0,e)),v=t.ein+(r.ein-t.ein)*z(12,s),o=t.aus+(r.aus-t.aus)*z(12,s),f=t.tempo+(.1+(1-(o-1)**2)*.9-t.tempo)*z(7,s);return{zeit:t.zeit+s*.5,fluss:t.fluss+s*f,tempo:f,dreh:t.dreh+s*(a==="denkt"?.55:.09+o*.22),ein:v,aus:o,deck:Math.min(1,t.deck+s*2)}}var _=256;function re(t=_){let r=7,e=()=>{r=r+1831565813>>>0;let n=r;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296},a=new Float32Array(t*t),s=n=>n*n*n*(n*(n*6-15)+10);for(let[n,i]of[[16,.82],[32,.18]]){let p=new Float32Array(n*n),I=new Float32Array(n*n);for(let d=0;d<p.length;d++){let x=e()*Math.PI*2;p[d]=Math.cos(x),I[d]=Math.sin(x)}let w=(d,x,A,T)=>{let h=x%n*n+d%n;return p[h]*A+I[h]*T};for(let d=0;d<t;d++){let x=d/t*n,A=Math.floor(x),T=x-A;for(let h=0;h<t;h++){let y=h/t*n,u=Math.floor(y),m=y-u,c=s(m),P=w(u,A,m,T)+(w(u+1,A,m-1,T)-w(u,A,m,T))*c,D=w(u,A+1,m,T-1)+(w(u+1,A+1,m-1,T-1)-w(u,A+1,m,T-1))*c;a[d*t+h]=a[d*t+h]+(P+(D-P)*s(T))*i}}}let v=0;for(let n of a)v+=n;v/=a.length;let o=0;for(let n of a)o+=(n-v)**2;o=Math.sqrt(o/a.length)||1;let f=new Uint8Array(t*t);for(let n=0;n<f.length;n++)f[n]=Math.round(S(.5+(a[n]-v)/o*.105)*255);return f}var ae=`#version 300 es
in vec2 p;
out vec2 v;
void main() {
  v = p * .5 + .5;
  gl_Position = vec4(p, 0., 1.);
}`,H={tiefe:[.02,.5,.53],flaeche:[.3,.8,.52],ton:[.9,.985,.945]},B=t=>"vec3("+t.join(",")+")",ie=`#version 300 es
/*
Fragment shader derived from the Orb component of "ElevenLabs UI" (github.com/elevenlabs/ui), via Automati Estate.
MIT License - Copyright (c) 2025 Eleven Labs Inc.
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation
files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy,
modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the
Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice
shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY
OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR
THE USE OR OTHER DEALINGS IN THE SOFTWARE.
*/
precision highp float;
uniform float uT, uA, uD, uE, uS, uO, uP;
uniform float uV[7];
uniform sampler2D uR;
in vec2 v;
out vec4 o;
const float PI = 3.141592653589793;

vec2 h2(vec2 p) {
  return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453);
}
float n2(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return .5 + .5 * mix(
    mix(dot(h2(i), f), dot(h2(i + vec2(1., 0.)), f - vec2(1., 0.)), u.x),
    mix(dot(h2(i + vec2(0., 1.)), f - vec2(0., 1.)), dot(h2(i + vec2(1.)), f - vec2(1.)), u.x), u.y);
}
void main() {
  vec2 uv = v * 2. - 1.;
  float r = length(uv), th = atan(uv.y, uv.x);
  if (th < 0.) th += 2. * PI;
  // Winkel nahtlos zerlegt: zwei um 180 Grad versetzte Abtastungen, weich gemischt
  vec3 d = vec3(th / (2. * PI), mod(th / (2. * PI) + .5, 1.) + 1., abs(th / PI - 1.));
  // Strömung: Rauschen verbiegt den Winkel - stärker, je mehr die Stimme spricht
  float x = r * .03 - uA * .2;
  th += (mix(texture(uR, vec2(x, d.x / 2.)).r, texture(uR, vec2(x, d.y / 2.)).r, d.z) - .5) * mix(.08, .25, uS);
  vec3 c = vec3(1.);
  for (int i = 0; i < 7; i++) {
    // sieben weiche Farbflächen kreisen im Glas, jede pendelt dazu für sich
    float m = mod(float(i) * PI / 2. + uD + .5 * sin(uT / 20. + uV[i]), 2. * PI);
    float n = texture(uR, vec2(mod(m + uT * .05, 1.), .5)).r;
    float a = .62 + n * .3, b = n * mix(3.5, 2.5, uE);
    float w = min(abs(th - m), min(abs(th + 2. * PI - m), abs(th - 2. * PI - m)));
    float k = smoothstep(1., .1, (w * w) / (a * a) + (r * r) / (b * b));
    float g = (w / a + 1.) / 2.;
    if (mod(float(i), 2.) > .5) g = 1. - g;
    c = mix(c, vec3(mix(.5, g, .1)), .85 * k);
  }
  // ruhiger Kern: die Flächen laufen zur Mitte in einen weichen Ton über
  c = mix(c, vec3(.6), (1. - smoothstep(0., .46, r)) * .8);
  // zwei verrauschte Ringe, die mit dem Mikrofon-Pegel nach innen wachsen
  float r1 = 1. + (mix(n2(vec2(d.x, uT * .1) * 5.), n2(vec2(d.y, uT * .1) * 5.), d.z) - .5) * 1.125;
  float r2 = .9 + (mix(n2(vec2(d.x, uT * .1) * 6.), n2(vec2(d.y, uT * .1) * 6.), d.z) - .5);
  float a1 = (r + uE * .15 >= r1) ? mix(.2, .6, uE) : 0.;
  float a2 = smoothstep(r2 - .05, r2 + .05, r + uE * .2) * mix(.15, .45, uE);
  c = 1. - (1. - c) * (1. - max(a1, a2));
  // Farbrampe: Schwarz - Tiefe - Fläche - Weiß
  float l = c.r;
  vec3 f1 = ${B(H.tiefe)}, f2 = ${B(H.flaeche)};
  vec3 rgb = (l < .33 ? mix(vec3(0.), f1, l * 3.) : l < .66 ? mix(f1, f2, (l - .33) * 3.) : mix(f2, vec3(1.), (l - .66) * 3.)) * ${B(H.ton)};
  // Tiefe wie bei einer Glaskugel - nur innen: Licht von oben links, unten rechts satter, außen ein heller Saum
  float li = dot(uv, vec2(-.55, .62));
  rgb *= 1. + .05 * li;
  rgb = mix(rgb, rgb * rgb, smoothstep(.55, 1., r) * smoothstep(-.2, -.9, li) * .35);
  rgb = mix(rgb, vec3(1.), smoothstep(.93, 1., r) * .35);
  // geglätteter Kreisrand, vormultiplizierte Deckkraft
  float al = clamp(uO * (1. - smoothstep(1. - uP * 1.5, 1., r)), 0., 1.);
  o = vec4(clamp(rgb, 0., 1.) * al, al);
}`,Y=t=>Math.min(Number.isFinite(t)&&t>0?t:1,2);function oe(){let t=11;return Float32Array.from({length:7},()=>{t=t+2654435769|0;let r=t^t>>>16;return r=Math.imul(r,569420461),r^=r>>>15,r=Math.imul(r,1935289751),((r^r>>>15)>>>0)/4294967296*Math.PI*2})}function J(t){let r=null;try{r=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"})}catch{r=null}if(!r||r.isContextLost())return null;let e=r,a=(u,m)=>{let c=e.createShader(u);return c?(e.shaderSource(c,m),e.compileShader(c),c):null},s=a(e.VERTEX_SHADER,ae),v=a(e.FRAGMENT_SHADER,ie),o=e.createProgram();if(!s||!v||!o)return null;if(e.attachShader(o,s),e.attachShader(o,v),e.bindAttribLocation(o,0,"p"),e.linkProgram(o),e.deleteShader(s),e.deleteShader(v),e.getProgramParameter(o,e.LINK_STATUS)!==!0)return e.deleteProgram(o),null;e.useProgram(o);let f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.texImage2D(e.TEXTURE_2D,0,e.R8,_,_,0,e.RED,e.UNSIGNED_BYTE,re()),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);let i=u=>e.getUniformLocation(o,u),[p,I,w,d,x,A,T]=["uT","uA","uD","uE","uS","uO","uP"].map(i);e.uniform1fv(i("uV"),oe()),e.uniform1i(i("uR"),0),e.disable(e.DEPTH_TEST),e.disable(e.BLEND),e.clearColor(0,0,0,0);let h=.01,y=!1;return{groesse(u,m){if(y)return;let c=Math.max(1,Math.round(u*m));(t.width!==c||t.height!==c)&&(t.width=c,t.height=c),e.viewport(0,0,c,c),h=2/c},zeichne(u){y||e.isContextLost()||(e.uniform1f(p??null,u.zeit),e.uniform1f(I??null,u.fluss),e.uniform1f(w??null,u.dreh),e.uniform1f(d??null,u.ein),e.uniform1f(x??null,u.aus),e.uniform1f(A??null,u.deck),e.uniform1f(T??null,h),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_STRIP,0,4))},ende(){y||(y=!0,e.isContextLost()||(e.deleteTexture(n),e.deleteBuffer(f),e.deleteProgram(o)),e.getExtension("WEBGL_lose_context")?.loseContext())}}}var R=C(W(),1),N={out:[.16,1,.3,1],in:[.4,0,1,1]},se=56,j={desktop:240,handy:200};function q(t,r,e=!1){let a=e?j.handy:j.desktop;return!(t>0)||!(r>0)?a:Math.floor(Math.min(a,Math.max(128,Math.min(t-48,(r-250)*.9)))/2)*2}function ue(t){let r=Math.max(0,Math.sin(t*9.1)*.5+Math.sin(t*5.3+1.1)*.35+.3),e=Math.max(0,Math.sin(t*1.25))**.6;return Math.min(1,r*e)}var k=[["hoert",4.6],["denkt",2.8],["spricht",5]];function le({size:t,zustand:r,pegel:e}){let a=(0,l.useRef)(null),s=U()===!0,[v,o]=(0,l.useState)(s),f=(0,l.useRef)({size:t,zustand:r,pegel:e});return f.current={size:t,zustand:r,pegel:e},(0,l.useEffect)(()=>{let n=a.current;if(s||!n)return o(!0);let i=document.createElement("canvas");i.className="P C7";let p=J(i);if(!p)return o(!0);o(!1),n.appendChild(i);let I=V(),w=0,d=0,x=performance.now(),A=n;A.bilder=0;let T=y=>{let u=d?(y-d)/1e3:.016666666666666666;d=y;let m=f.current;p.groesse(m.size,Y(window.devicePixelRatio)),I=Z(I,X(m.zustand,m.pegel(),(y-x)/1e3),u,m.zustand),p.zeichne(I),A.bilder=(A.bilder??0)+1,w=requestAnimationFrame(T)};w=requestAnimationFrame(T);let h=y=>{y.preventDefault(),cancelAnimationFrame(w),o(!0)};return i.addEventListener("webglcontextlost",h),()=>{cancelAnimationFrame(w),i.removeEventListener("webglcontextlost",h),p.ende(),i.remove()}},[s]),(0,R.jsx)("span",{ref:a,"data-orb":v?"still":"gl","data-zustand-kugel":r,className:"P AO J PI"+(v?" Os":""),style:{width:t,height:t}})}function ce({ende:t,zeichen:r,stimme:e=null}){let a=U()===!0,s=(0,l.useRef)(null),v=(0,l.useRef)(null),o=()=>typeof matchMedia=="function"&&!matchMedia("(min-width: 768px)").matches,[f,n]=(0,l.useState)(()=>q(0,0,o()));(0,l.useLayoutEffect)(()=>{let g=s.current;if(!g)return;let b=()=>n(q(g.clientWidth,g.clientHeight,o()));if(b(),typeof ResizeObserver>"u")return;let M=new ResizeObserver(b);return M.observe(g),()=>M.disconnect()},[]),(0,l.useEffect)(()=>{v.current?.focus({preventScroll:!0});let g=b=>{b.key==="Escape"&&(b.preventDefault(),b.stopImmediatePropagation(),t())};return window.addEventListener("keydown",g,!0),()=>window.removeEventListener("keydown",g,!0)},[t]);let[i,p]=(0,l.useState)(e?"bereit":"hoert"),[I,w]=(0,l.useState)(!1),[d,x]=(0,l.useState)(""),[A,T]=(0,l.useState)(""),h=(0,l.useRef)(()=>0),y=(0,l.useRef)(performance.now());e||(h.current=()=>i==="denkt"?0:ue((performance.now()-y.current)/1e3)),(0,l.useEffect)(()=>{if(e||I||a)return;let g=k.findIndex(([M])=>M===i),b=setTimeout(()=>p(k[(g+1)%k.length][0]),k[Math.max(0,g)][1]*1e3);return()=>clearTimeout(b)},[e,I,a,i]);let u=(0,l.useRef)(null),m=(0,l.useRef)(null),c=(0,l.useRef)(!0);(0,l.useEffect)(()=>()=>{c.current=!1,m.current?.halt()},[]);let P=()=>{h.current=()=>0,m.current=null};async function D(){if(!e||i!=="bereit")return;x(""),T("");let b=await(await e.lade()).nimmAuf();if(!c.current)return b?.abbruch();if(!b)return x(E("assistent.stimme.keinMikro"));h.current=b.pegel,m.current={halt:b.abbruch},u.current=b,p("hoert")}async function Q(){let g=u.current;if(!e||!g||i!=="hoert")return;u.current=null,P(),p("denkt");let b=await e.lade(),M=await g.stopp(),F=M?await b.diktiere(e.draht,M):null;if(!c.current)return;if(!F)return x(E("assistent.stimme.fehler")),p("bereit");T(F);let te=await e.frage(F)||E("assistent.stimme.karte");if(!c.current)return;let G=await b.sprich(e.draht,te),L=G&&c.current?await b.spiele(G):null;if(!c.current)return L?.stopp();if(!L)return x(E("assistent.stimme.fehler")),p("bereit");h.current=L.pegel,m.current={halt:L.stopp},p("spricht"),await L.fertig,c.current&&(P(),p("bereit"))}let K=se/f,$={duration:.34,ease:N.in},ee=i==="bereit"?"hoert":i;return(0,R.jsxs)(O.div,{ref:s,"data-assistent":"anruf","data-anruf-lage":i,role:"group","aria-label":E(e?"assistent.stimme.titel":"assistent.anrufTitel"),initial:{opacity:0},animate:{opacity:1,transition:{duration:.18,ease:N.out}},exit:{opacity:0,transition:{duration:.2,ease:N.in,delay:a?0:.2}},className:"Ao Bd Em A Ac D Bh Ak Cd BM Bn",children:[(0,R.jsxs)("div",{className:"V G",style:{width:f,height:f+32},children:[(0,R.jsx)(O.div,{"aria-hidden":"true",className:"Ao Ch B4",initial:a?!1:{scale:K,opacity:0},animate:{scale:1,opacity:1,transition:{duration:.62,ease:N.out,delay:.08}},exit:a?void 0:{scale:K,opacity:0,transition:$},children:(0,R.jsx)(le,{size:f,zustand:ee,pegel:()=>h.current()})}),!a&&(0,R.jsx)(O.span,{"aria-hidden":"true",className:"BX Ao Ch B4 O Ai",style:{width:f,height:f},initial:{opacity:1,scale:1},animate:{opacity:0,scale:1.5,transition:{duration:.42,ease:N.out,delay:.12}},exit:{opacity:[0,1,0],scale:[1.6,1,1],transition:{duration:.46,times:[0,.55,1],ease:N.in}},children:r}),(0,R.jsx)(O.button,{ref:v,type:"button","data-assistent":"auflegen","aria-label":E(629),title:E(629)+" (Esc)",onClick:t,initial:a?!1:{scale:.6,opacity:0},animate:{scale:1,opacity:1,transition:{duration:.36,ease:N.out,delay:.34}},exit:a?void 0:{scale:.8,opacity:0,transition:{duration:.16,ease:N.in}},className:"Ao Mt O PQ X Ai J Db Bo PB G8 Hd AQ Aa Gs U K2 W",style:{top:f-32},children:(0,R.jsx)("svg",{viewBox:"0 0 24 24",className:"CN",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,R.jsx)("path",{d:"M3.5 13.5c5-4.6 12-4.6 17 0l-1.7 2.6-3.6-1.3-.4-2.4a9 9 0 0 0-5.6 0l-.4 2.4-3.6 1.3z"})})})]}),(0,R.jsx)("p",{role:"status",className:"Ah C1 QK EP K Ax H Nk",children:e?E("assistent.kugel."+i):E("assistent.anrufTitel")}),(0,R.jsx)("p",{className:"Ah AA N0 Nn DA Mn I Nj",children:e?d||(i==="hoert"?E("assistent.stimme.hoert"):A||E("assistent.stimme."+(i==="bereit"?"bereit":"laeuft"))):E(630)+" "+E("assistent.kugel.vorschau")}),e?(0,R.jsx)("button",{type:"button","data-assistent":"sprechen",disabled:i==="denkt"||i==="spricht",onClick:()=>{i==="hoert"?Q():D()},className:"AH AJ",children:i==="hoert"?E("assistent.stimme.fertig"):E("assistent.stimme.sprechen")}):(0,R.jsx)("div",{role:"group","aria-label":E("assistent.kugel.zustaende"),className:"AJ A T Bh Ag",children:k.map(([g])=>(0,R.jsx)("button",{type:"button","data-assistent":"kugel-zustand","aria-pressed":i===g,onClick:()=>(w(!0),p(g)),className:"CE",children:E("assistent.kugel."+g)},g))})]})}export{j as KUGEL,k as VORSCHAU,ce as default,q as orbGroesse,ue as vorschauPegel};
