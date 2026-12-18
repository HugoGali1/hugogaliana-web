/* Frasco de Top Note del hero (spec 005, D13, RF-42 a RF-55).
   WebGL a mano, sin bibliotecas: un frasco de cristal tallado que refracta las
   letras del H1 y enlaza a /topnote. El H1 real sigue en el HTML; el lienzo
   solo pinta el frasco y su sombra. Colores: solo los cuatro tokens de la
   paleta y sus mezclas, leidos de las variables CSS. Sin WebGL, sin JS o con
   el contexto perdido queda el frasco SVG que ya esta en el HTML (RF-52). */

const VERT = 'attribute vec2 aPos;uniform vec2 uSize;varying vec2 vPx;void main(){vPx=vec2(aPos.x,1.-aPos.y)*uSize;gl_Position=vec4(aPos*2.-1.,0.,1.);}';

const HEAD = (c) => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vPx;
uniform vec2 uSize,uC,uOrigin,uHero,uShadow;
uniform float uS,uAng,uYaw,uDpr,uLift;
uniform sampler2D uBg,uLabel;
const vec3 INK=vec3(${c.ink}),ACC=vec3(${c.accent}),PAP=vec3(${c.paper});
#define LIQ (ACC/ACC.r)
float rbox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
`;

const DESIGN = `
#define LQC vec2(0.,78.)
#define LVL 14.
#define LHW 76.
#define LENS 15.
#define CAPY (-98.)
#define BASEY 150.
#define LBL vec4(0.,88.,112.,88.)
#define LYAW 20.
#define LFADE vec2(66.,88.)
#define CAUS vec3(76.,44.,24.)
float dOut(vec2 p){return smin(rbox(p-vec2(0.,70.),vec2(106.,118.),3.),rbox(p-vec2(0.,-56.),vec2(34.,34.),2.),12.);}
float dCav(vec2 p){return rbox(p-vec2(0.,72.),vec2(76.,76.),3.);}
float dCap(vec2 p){return rbox(p-vec2(0.,-148.),vec2(52.,50.),4.);}
float profO(float t){return min(t,11.)*2.2+clamp(t-11.,0.,24.)*.7;}
float profC(float t){return min(t,9.)*1.6;}
float refl(vec2 pw,float sx){
  return(1.-smoothstep(-2.,5.,rbox(pw-vec2(-66.+sx,82.),vec2(5.,92.),4.)))*.26
    +(1.-smoothstep(-1.,3.,rbox(pw-vec2(-40.+sx,-30.),vec2(3.,22.),3.)))*.5
    +(1.-smoothstep(-1.,4.,rbox(pw-vec2(80.+sx*.6,120.),vec2(3.,50.),3.)))*.22;
}
vec3 capCol(vec2 p){
  vec2 q=p-vec2(0.,-148.);
  float bx=52.-abs(q.x),by=50.-abs(q.y);
  vec3 cc=INK*.95+.05*(1.-smoothstep(-100.,60.,q.x-q.y));
  float bev=1.-smoothstep(5.,6.5,min(bx,by));
  float lit=(bx<by)?(q.x<0.?.46:-.04):(q.y<0.?.62:-.05);
  cc+=lit*bev*mix(INK,PAP,.55);
  cc+=.12*(1.-smoothstep(0.,9.,q.y+50.))*step(by,14.);
  return cc;
}
`;

const BODY = `
float FO(vec2 p){return profO(max(-dOut(p),0.));}
float FC(vec2 p){return profC(max(-dCav(p),0.));}
vec2 gradO(vec2 p){float e=.8;return vec2(FO(p+vec2(e,0.))-FO(p-vec2(e,0.)),FO(p+vec2(0.,e))-FO(p-vec2(0.,e)))/(2.*e);}
vec2 gradC(vec2 p){float e=.8;return vec2(FC(p+vec2(e,0.))-FC(p-vec2(e,0.)),FC(p+vec2(0.,e))-FC(p-vec2(0.,e)))/(2.*e);}
vec2 rotW(vec2 v,float c,float s){return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
vec2 rotB(vec2 v,float c,float s){return vec2(c*v.x+s*v.y,-s*v.x+c*v.y);}
vec3 spectrum(float t){return vec3(max(1.-t*2.,0.)+.2,max(1.-abs(t-.5)*2.,0.)+.2,max(t*2.-1.,0.)+.2);}
void main(){
  float c=cos(uAng),s=sin(uAng);
  vec2 pw=(vPx-uC)/uS;
  vec2 p=rotB(pw,c,s);
  float aa=1./(uS*uDpr);
  vec2 ps=rotB(pw-uShadow,c,s);
  float sd=min(dOut(ps),dCap(ps));
  float sa=(1.-smoothstep(-6.,9.+uLift*9.,sd))*(.15-uLift*.04);
  vec2 pc=rotB(pw-uShadow*1.05-vec2(0.,4.),c,s);
  float cd=length((pc-vec2(0.,CAUS.x))/CAUS.yz)-1.;
  float ca=(1.-smoothstep(-.6,1.1,cd))*.13;
  vec3 shRgb=INK*sa;
  float shA=sa;
  shRgb=mix(ACC,PAP,.2)*ca+shRgb*(1.-ca);
  shA=ca+shA*(1.-ca);
  float dO=dOut(p),dC=dCav(p),dK=dCap(p);
  float m=1.-smoothstep(-aa,aa,min(dO,dK));
  if(m<=.001){gl_FragColor=vec4(shRgb,shA);return;}
  vec2 gF=rotW(gradO(p),c,s);
  vec2 gC=rotW(gradC(p),c,s);
  float lvl=LVL-3.5*pow(clamp(abs(p.x)/LHW,0.,1.),3.);
  float inCav=1.-smoothstep(-1.5,1.5,dC);
  float lm=smoothstep(lvl-1.2,lvl+1.2,p.y);
  float inLiq=inCav*lm;
  float inGlass=1.-inCav;
  float gm=length(gF);
  vec2 disp=-gF*LENS;
  disp+=gC*9.*inCav*mix(.4,1.,lm);
  disp+=-rotW(p-LQC,c,s)*.30*inLiq;
  disp+=vec2(0.,-(p.y-BASEY))*.55*smoothstep(BASEY,BASEY+10.,p.y)*inGlass;
  disp*=uS;
  vec3 col=vec3(0.),wsum=vec3(0.);
  for(int i=0;i<7;i++){
    float t=float(i)/6.;
    vec2 q=(uOrigin+vPx+disp*(1.+(t-.5)*.42))/uHero;
    vec3 w=spectrum(t);
    col+=texture2D(uBg,q).rgb*w;wsum+=w;
  }
  col/=wsum;
  vec3 liq=LIQ*mix(1.,.78,smoothstep(30.,150.,p.y));
  col=mix(col,col*liq,inLiq);
  col+=ACC*.07*inLiq;
  col*=mix(vec3(1.),mix(PAP,INK,.35),smoothstep(0.,1.6,gm)*.9*inGlass+.06);
  col*=1.-.52*smoothstep(1.4,2.9,gm);
  col*=1.-.35*(1.-smoothstep(-6.,0.,dC))*inLiq*smoothstep(-6.,0.,dC+5.);
  float su=p.y-lvl;
  col=mix(col,mix(PAP,ACC,.2),(1.-smoothstep(0.,5.,su))*step(-1.5,su)*inCav*.30);
  col*=1.-.30*(1.-smoothstep(0.,1.5,abs(su)))*inCav;
  vec2 lc=vec2(p.x-uYaw*LYAW-LBL.x,p.y-LBL.y);
  vec2 lu=vec2(lc.x/LBL.z+.5,lc.y/LBL.w+.5);
  if(lu.x>0.&&lu.x<1.&&lu.y>0.&&lu.y<1.){
    vec4 L=texture2D(uLabel,lu);
    float edge=smoothstep(0.,.02,lu.x)*smoothstep(0.,.02,1.-lu.x)*smoothstep(0.,.03,lu.y)*smoothstep(0.,.03,1.-lu.y);
    float fade=1.-smoothstep(LFADE.x,LFADE.y,abs(p.x));
    float sh=1.-.22*pow(abs(lc.x)/(LBL.z*.5),2.);
    col=mix(col,L.rgb*sh,L.a*edge*.97*fade);
  }
  vec3 n=normalize(vec3(-gF*.55,1.));
  vec3 H1=normalize(normalize(vec3(-.55,-.65,.62))+vec3(0.,0.,1.));
  vec3 H2=normalize(normalize(vec3(.62,.7,.5))+vec3(0.,0.,1.));
  float sp=pow(max(dot(n,H1),0.),70.)*1.5+pow(max(dot(n,H2),0.),50.)*.55;
  float fl=dot(gF/max(gm,.001),normalize(vec2(-.55,-.8)));
  float fac=smoothstep(.3,.9,gm)*inGlass;
  col*=1.+fac*(fl*.42-.24);
  float kink=1.-smoothstep(0.,1.1,abs(-dO-11.));
  col+=PAP*kink*fac*(.25+.5*max(fl,0.));
  col=mix(col,PAP,clamp(pow(1.-n.z,2.2)*.3,0.,.4));
  vec2 r=n.xy*2.;
  float w1=1.-smoothstep(-.02,.06,rbox(r-vec2(-.62,-.15),vec2(.10,.55),.06));
  float w2=1.-smoothstep(-.02,.06,rbox(r-vec2(.66,.2),vec2(.05,.40),.04));
  col+=PAP*(w1*.4+w2*.2)*smoothstep(.12,.6,gm);
  col+=PAP*sp*smoothstep(.05,.5,gm);
  float inside=1.-smoothstep(-aa,aa,dO);
  col=mix(col,PAP,clamp(refl(pw,uYaw*34.)*inside,0.,.9));
  col*=1.-.45*(1.-smoothstep(0.,16.,p.y-CAPY))*step(CAPY,p.y);
  float capM=1.-smoothstep(-aa,aa,dK);
  if(capM>0.)col=mix(col,capCol(p),capM);
  gl_FragColor=vec4(col*m+shRgb*(1.-m),m+shA*(1.-m));
}`;

const BW = 220, BH = 390;                              /* caja del frasco, en unidades */
const BOX = { x0: -230, x1: 300, y0: -280, y1: 360 };  /* caja del lienzo, en unidades */
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

function init(hero) {
  const stage = hero.querySelector('.stage');
  const h1 = hero.querySelector('h1');
  const aside = hero.querySelector('.aside');
  const portrait = aside && aside.querySelector('.portrait');
  const sub = aside && aside.querySelector('.sub');
  const tag = hero.querySelector('.frasco .tag');
  const canvas = hero.querySelector('.frasco-gl');
  const link = hero.querySelector('.frasco');
  if (!stage || !h1 || !aside || !canvas || !link || !portrait || !sub || !tag) return;

  const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mqSmall = matchMedia('(max-width: 720px)');
  const coarse = matchMedia('(pointer: coarse)').matches;
  let reduce = mqReduce.matches;
  let gl, prog, bgTex, labelTex, tok, U = {};
  let ready = false, running = false, visible = true, failed = false;
  let raf = 0, dirty = true, redraw = false, lastT = 0, simT = 0;
  let texKey = '', fontEpoch = 0, sizeKey = '', lines = [];
  let lastIW = 0, lastDpr = 0, dpr = 1;
  let S0 = 1, lw = 44, lh = 44, restX = 0, restY = 0, W = null, R = null, amp = null;
  const st = { x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, yaw: 0, hover: 0, lift: 1, started: false };
  let pointer = null, pointerAt = -1e9, tilt = null, tiltAt = -1e9;
  let touched = false, settled = false, hovering = false, scrollAcc = 0, lastScroll = scrollY;

  /* ---------- colores: los tokens de la paleta ---------- */
  const root = getComputedStyle(document.documentElement);
  const hex = (n) => root.getPropertyValue(n).trim();
  const rgb = (n) => [1, 3, 5].map((i) => (parseInt(hex(n).slice(i, i + 2), 16) / 255).toFixed(4)).join(',');

  /* RF-52: SVG de reserva, el lienzo fuera y el bucle parado */
  function fail() {
    failed = true; ready = running = false;
    cancelAnimationFrame(raf); raf = 0;
    hero.classList.remove('gl-ok'); hero.classList.add('gl-fail');
    link.removeAttribute('style'); canvas.removeAttribute('style');
  }

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
  }
  function makeTex(unit) {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function upload(unit, tex, c) {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  }

  /* ---------- texturas ---------- */
  function drawLabel() {
    const w = 560, h = 440, c = document.createElement('canvas');
    c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.fillStyle = hex('--paper'); x.fillRect(0, 0, w, h);
    x.strokeStyle = hex('--ink'); x.lineWidth = 5; x.strokeRect(12, 12, w - 24, h - 24);
    x.fillStyle = hex('--accent'); x.fillRect(12, 12, w - 24, 34);
    x.fillStyle = hex('--ink'); x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = '900 188px ' + root.getPropertyValue('--font-display');
    x.fillText('TOP', w / 2, 224); x.fillText('NOTE', w / 2, 400);
    upload(1, labelTex, c);
  }

  /* Las letras del H1 como textura: solo la caja del H1, no la del hero, para
     que un cambio de alto de la pagina (barra de direcciones) no la toque */
  function drawBg(hb, d) {
    const sc = Math.min(d, gl.getParameter(gl.MAX_TEXTURE_SIZE) / Math.max(hb.width, hb.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(hb.width * sc)); c.height = Math.max(1, Math.round(hb.height * sc));
    const x = c.getContext('2d');
    x.fillStyle = hex('--bg'); x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = hex('--ink'); x.textBaseline = 'alphabetic';
    lines = [...h1.querySelectorAll('.ln')].map((ln) => {
      const sp = ln.firstElementChild, s = getComputedStyle(sp), r = ln.getBoundingClientRect();
      x.font = `${s.fontWeight} ${parseFloat(s.fontSize) * sc}px ${s.fontFamily}`;
      x.letterSpacing = (parseFloat(s.letterSpacing) || 0) * sc + 'px';
      const txt = sp.textContent.toUpperCase(), mt = x.measureText(txt);
      const asc = mt.fontBoundingBoxAscent ?? parseFloat(s.fontSize) * sc * .9, desc = mt.fontBoundingBoxDescent ?? 0;
      x.fillText(txt, (r.left - hb.left) * sc, (r.top - hb.top) * sc + (r.height * sc - asc - desc) / 2 + asc);
      return { x: r.left - hb.left, y: r.top - hb.top, w: mt.width / sc, h: r.height };
    });
    upload(0, bgTex, c);
    gl.uniform2f(U.uHero, hb.width, hb.height);
    gl.uniform1f(U.uDpr, d);
  }

  /* ---------- geometria: zona de reposo y deriva ----------
     Todo en coordenadas de .stage. El frasco (su caja inclinada hasta 0,2 rad)
     solo deriva en la esquina baja derecha del H1, a la derecha de la linea
     mas larga que toque su altura: nunca roza una letra. A 720 px o menos es
     tan alto como el H1 y su zona es el hueco a la derecha del retrato, entre
     el H1 y el subtitulo, con la etiqueta dentro (RF-47). */
  function geometry(hb, sr) {
    const sm = mqSmall.matches;
    const hl = hb.left - sr.left, ht = hb.top - sr.top, hw = hb.width, hh = hb.height;
    const tw = lines.reduce((m, l) => Math.max(m, l.x + l.w), 0);
    let bh, ax, ay, g, J, bottom, xmax, xmin, Ay, ok;
    /* en pequeno, si a ese alto no cabe junto a las lineas del H1, baja un escalon */
    for (const q of sm ? [1, .9, .8, .7] : [1]) {
      bh = Math.min(sm ? Math.min(hh * 1.08, 150 + hh / 2.68 * .75) * q : hh * .56, 380);
      S0 = bh / BH;
      lw = Math.max(BW * S0, 44); lh = Math.max(BH * S0, 44);
      ax = (lw * .98 + lh * .2) / 2; ay = (lh * .98 + lw * .2) / 2;
      g = Math.max(4, 14 * S0); J = 4 * S0;
      bottom = ht + hh + clamp((aside.getBoundingClientRect().top - hb.bottom) / 2, 0, ay * .15);
      let xb = 0;
      xmax = hl + hw - ax;
      if (sm) {
        /* la etiqueta (pegada a la derecha del frasco) cae en el hueco, y todo a la derecha del retrato */
        bottom = sub.getBoundingClientRect().top - sr.top - 12 - tag.offsetHeight;
        xb = portrait.getBoundingClientRect().right - sr.left + g + Math.max(ax, tag.offsetWidth - lw / 2 + 10);
      }
      xmin = xmax;
      for (const f of [.07, .035, 0]) {
        Ay = f * bh;
        const top = bottom - 2 * (ay + Ay + J);
        xmin = Math.max(xb, lines.reduce((m, l) => (ht + l.y + l.h > top ? Math.max(m, hl + l.x + l.w) : m), hl) + g + ax);
        if ((ok = xmax - xmin >= (sm ? 16 : 24))) break;
      }
      if (ok) break;
    }
    const Ax = Math.max(0, Math.min(.12 * tw, (xmax - xmin) / 2));
    restX = clamp(sm ? (xmin + xmax) / 2 : hl + .86 * tw, xmin + Ax, Math.max(xmin + Ax, xmax - Ax));
    restY = bottom - ay - Ay - J;
    W = { x0: restX - Ax, x1: restX + Ax, y0: restY - Ay - J, y1: restY + Ay + J };
    amp = { Ax, Ay, J };
    /* zona alcanzable con el dedo; en pequeno, nunca a la izquierda ni debajo de la de reposo (retrato, subtitulo) */
    R = sm ? {
      x0: W.x0, x1: Math.max(xmax, W.x1),
      y0: Math.min(ht + ay, W.y0), y1: W.y1,
    } : {
      x0: Math.min(hl + lw * .4, W.x0), x1: Math.max(hl + tw - lw * .1, W.x1),
      y0: Math.min(ht + bh * .42, W.y0), y1: Math.max(ht + hh - bh * .42, W.y1),
    };
    /* lienzo y enlace: solo se tocan si cambia su tamano */
    const cw = (BOX.x1 - BOX.x0) * S0, ch = (BOX.y1 - BOX.y0) * S0;
    const k = [cw, ch, lw, lh, dpr].map((v) => Math.round(v * 100)).join();
    if (k !== sizeKey) {
      sizeKey = k;
      canvas.width = Math.ceil(cw * dpr); canvas.height = Math.ceil(ch * dpr);
      canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.uSize, cw, ch);
      Object.assign(link.style, { left: '0', top: '0', right: 'auto', width: lw + 'px', height: lh + 'px' });
    }
    return { hl, ht };
  }

  /* RF-54: un solo recalculo por fotograma, y la textura solo si cambia el H1
     (ancho, alto, DPR, fuentes); si solo cambia el alto de la ventana no hay
     trabajo */
  let origin = { hl: 0, ht: 0 };
  function relayout() {
    dirty = false; lastIW = innerWidth; lastDpr = devicePixelRatio;
    const d = Math.min(devicePixelRatio || 1, 2);
    const hb = h1.getBoundingClientRect(), sr = stage.getBoundingClientRect();
    const k = [hb.width, hb.height, d, fontEpoch].map((v) => Math.round(v * 10)).join();
    if (k !== texKey) { texKey = k; dpr = d; drawBg(hb, d); sizeKey = ''; }
    const keepX = st.x - restX, keepY = st.y - restY;
    origin = geometry(hb, sr);
    if (reduce || !st.started) setRest();
    else { st.x = clamp(restX + keepX, R.x0, R.x1); st.y = clamp(restY + keepY, R.y0, R.y1); }
    redraw = true;
  }
  function setRest() { Object.assign(st, { x: restX, y: restY, vx: 0, vy: 0, a: .06, va: 0, yaw: 0, hover: 0, lift: 1 }); }

  /* ---------- dibujo y movimiento ---------- */
  function render() {
    const sc = S0 * (1 + st.hover * .045);
    const cx = st.x, cy = st.y - 5 * S0;
    const ox = Math.round((cx + BOX.x0 * S0) * dpr) / dpr, oy = Math.round((cy + BOX.y0 * S0) * dpr) / dpr;
    canvas.style.transform = `translate(${ox}px,${oy}px)`;
    gl.uniform2f(U.uC, cx - ox, cy - oy);
    gl.uniform2f(U.uOrigin, ox - origin.hl, oy - origin.ht);
    gl.uniform1f(U.uS, sc);
    gl.uniform1f(U.uAng, st.a);
    gl.uniform1f(U.uYaw, st.yaw);
    gl.uniform1f(U.uLift, st.lift);
    const sh = 20 + st.lift * 4;
    gl.uniform2f(U.uShadow, sh + st.vx * .012, sh * 1.2 + st.vy * .012);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    link.style.transform = `translate(${cx - lw / 2}px,${st.y - lh / 2}px) rotate(${st.a}rad)`;
  }

  function step(dt, now) {
    simT += dt;
    if (!st.started) {
      if (simT < .45) return;
      /* entrada desde la derecha, girando, con resorte */
      Object.assign(st, { started: true, x: R.x1 + 420 * S0, y: restY - 40 * S0, vx: -150, vy: 0, a: 1.25, va: -1.5 });
      canvas.style.visibility = link.style.visibility = '';
    }
    const te = simT - .45;
    settled = te > 1.6;
    const live = now - pointerAt < 2200 || (tilt && now - tiltAt < 2200);
    let tx, ty;
    if (live && pointer) {
      const sr = stage.getBoundingClientRect();
      tx = pointer.x - sr.left; ty = pointer.y - sr.top;
    } else if (live && tilt) {
      tx = restX + clamp(tilt.g / 28, -1, 1) * (R.x1 - R.x0) * .5;
      ty = restY + clamp(tilt.b / 28, -1, 1) * (R.y1 - R.y0) * .5;
    } else {
      /* deriva: vaiven lento alrededor del reposo, sin parada (RF-48) */
      tx = restX + amp.Ax * Math.sin(te * .42);
      ty = restY + amp.Ay * Math.sin(te * .57 + 1.2) + Math.sin(te * 1.3) * amp.J;
    }
    tx = clamp(tx, R.x0, R.x1); ty = clamp(ty, R.y0, R.y1);
    if (settled && scrollAcc) {
      st.vy += clamp(-scrollAcc, -60, 60) * 9; st.vx += clamp(scrollAcc, -60, 60) * 3;
    }
    scrollAcc = 0;
    const k = 26, c = 7.2;
    st.vx += (k * (tx - st.x) - c * st.vx) * dt;
    st.vy += (k * (ty - st.y) - c * st.vy) * dt;
    st.x += st.vx * dt; st.y += st.vy * dt;
    /* solo el puntero o el dedo sacan al frasco de su zona (RF-47) */
    if (live) touched = true;
    else if (touched && st.x > W.x0 - 12 && st.x < W.x1 + 12 && st.y > W.y0 - 12 && st.y < W.y1 + 12) touched = false;
    if (settled) {
      const B = touched ? R : W, f = Math.min(1, dt * 20);
      const cx = clamp(st.x, B.x0, B.x1), cy = clamp(st.y, B.y0, B.y1);
      if (cx !== st.x) { st.x += (cx - st.x) * f; if ((cx - st.x) * st.vx < 0) st.vx *= .5; }
      if (cy !== st.y) { st.y += (cy - st.y) * f; if ((cy - st.y) * st.vy < 0) st.vy *= .5; }
    }
    const aT = clamp(st.vx * .0011, -.5, .5) + .07 * Math.sin(te * .8) + (live ? 0 : .05 * Math.sin(te * .42));
    st.va += (60 * (aT - st.a) - 8 * st.va) * dt;
    st.a += st.va * dt;
    st.yaw += (clamp(st.vx / 700, -1, 1) - st.yaw) * Math.min(1, dt * 6);
    st.lift += ((1 + Math.sin(te * 1.1) * .35) - st.lift) * Math.min(1, dt * 3);
    st.hover += ((hovering ? 1 : 0) - st.hover) * Math.min(1, dt * 10);
    render();
  }

  /* RF-53: el bucle solo existe con el hero a la vista, la pestana visible y
     movimiento permitido; si no, ni una llamada a requestAnimationFrame */
  function loop(now) {
    raf = 0;
    if (!ready || !visible || document.hidden) return;
    if (dirty) relayout();
    const dt = Math.max(0, Math.min(.034, (now - lastT) / 1000)); lastT = now;
    if (running) step(dt, now);
    else if (redraw) render();
    redraw = false;
    if (running) raf = requestAnimationFrame(loop);
  }
  function wake() {
    if (ready && visible && !document.hidden && !raf && (running || dirty || redraw)) {
      lastT = performance.now(); raf = requestAnimationFrame(loop);
    }
  }
  const invalidate = () => { dirty = true; wake(); };

  /* ---------- entradas ---------- */
  hero.addEventListener('pointermove', (e) => {
    if (reduce || e.pointerType === 'touch') return;
    pointer = { x: e.clientX, y: e.clientY }; pointerAt = performance.now(); tilt = null;
  });
  hero.addEventListener('pointerleave', () => { pointerAt = -1e9; });
  hero.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    if (reduce || !t) return;
    pointer = { x: t.clientX, y: t.clientY }; pointerAt = performance.now(); tilt = null;
  }, { passive: true });
  link.addEventListener('pointerenter', () => { hovering = true; });
  link.addEventListener('pointerleave', () => { hovering = false; });
  link.addEventListener('focus', () => { hovering = true; });
  link.addEventListener('blur', () => { hovering = false; });
  /* RF-49: la inclinacion solo donde el navegador la da sin permiso; en iOS
     existe requestPermission y no se llama nunca */
  if (coarse && 'DeviceOrientationEvent' in window && typeof DeviceOrientationEvent.requestPermission !== 'function') {
    addEventListener('deviceorientation', (e) => {
      if (reduce || e.gamma == null) return;
      const t = { g: e.gamma, b: (e.beta || 45) - 45 };
      if (!tilt || Math.abs(t.g - tilt.g) + Math.abs(t.b - tilt.b) > 3) { tilt = t; tiltAt = performance.now(); pointer = null; }
    });
  }
  /* RF-50: el desplazamiento empuja el frasco; sin listener activo fuera de vista */
  addEventListener('scroll', () => {
    const d = scrollY - lastScroll; lastScroll = scrollY;
    if (running && visible) scrollAcc += d;
  }, { passive: true });

  new IntersectionObserver((es) => { visible = es[0].isIntersecting; wake(); }).observe(hero);
  document.addEventListener('visibilitychange', wake);
  const ro = new ResizeObserver(() => { if (ready) invalidate(); });
  ro.observe(h1); ro.observe(aside);
  addEventListener('resize', () => {
    if (ready && (innerWidth !== lastIW || devicePixelRatio !== lastDpr)) invalidate();
  });
  mqSmall.addEventListener('change', () => ready && invalidate());
  document.fonts?.addEventListener('loadingdone', () => { fontEpoch++; if (ready) invalidate(); });

  /* RF-51: el cambio de preferencia se atiende en vivo */
  mqReduce.addEventListener('change', (e) => {
    reduce = e.matches;
    if (!ready) return;
    if (reduce) {
      running = false; cancelAnimationFrame(raf); raf = 0;
      canvas.style.visibility = link.style.visibility = '';
      pointerAt = tiltAt = -1e9; hovering = false;
      setRest(); redraw = true;
    } else {
      running = true; st.started = true; simT = Math.max(simT, 2.1); settled = true;
    }
    wake();
  });

  /* ---------- arranque (RF-46): tras load y con el navegador libre ---------- */
  async function boot() {
    try {
      await Promise.all([
        document.fonts.load('900 100px "Big Shoulders Display"'),
        document.fonts.load('700 20px "Hanken Grotesk"'),
        document.fonts.ready,
      ]);
    } catch (_) { /* seguimos con lo que haya */ }
    try { gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false }); } catch (_) { gl = null; }
    if (!gl) return fail();
    canvas.addEventListener('webglcontextlost', fail);
    const c = { ink: rgb('--ink'), accent: rgb('--accent'), paper: rgb('--paper') };
    const vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, HEAD(c) + DESIGN + BODY);
    if (!vs || !fs) return fail();
    prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return fail();
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['uSize', 'uC', 'uOrigin', 'uHero', 'uShadow', 'uS', 'uAng', 'uYaw', 'uDpr', 'uLift', 'uBg', 'uLabel']
      .forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });
    gl.uniform1i(U.uBg, 0); gl.uniform1i(U.uLabel, 1);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    bgTex = makeTex(0); labelTex = makeTex(1);
    drawLabel();
    if (failed) return;
    if (!reduce) canvas.style.visibility = link.style.visibility = 'hidden';
    hero.classList.add('gl-ok');
    ready = true; running = !reduce;
    relayout();
    if (reduce) render();
    redraw = false; simT = 0;
    wake();
  }
  const go = () => (self.requestIdleCallback ? requestIdleCallback(boot, { timeout: 1500 }) : setTimeout(boot, 200));
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
}

const hero = document.querySelector('.hero');
if (hero) init(hero);
