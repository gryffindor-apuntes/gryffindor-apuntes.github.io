/* La hoja que pasa, como papel de verdad: se fotografía la página y la foto se dobla como una lámina de papel.
   Aquí están las fotos y quien las pinta; la forma del papel y cómo se mueve, en js/forma.js. Hay dos pintores:
   · con gráfica, WebGL: la foto se pega a una malla y la malla se enrolla;
   · sin ella, js/pincel.js, que hace lo mismo punto por punto en un hilo aparte. Hay navegadores que llevan apagada la «aceleración por hardware» y ahí
     todo lo dibuja el procesador: las capas en 3D van a tirones, así que el cuaderno entero se queda en plano (la clase «ligero» en <html>).
   Quién pasa la hoja está en js/libro.js (al pulsar o con el dedo) y en js/pliegue.js (al cogerla con el ratón).
   Si el navegador no deja hacer fotos, Hoja.no() dice que sí y js/libro.js la pasa por su cuenta, sin este archivo.
   Medidas: x va del lomo hacia fuera e y de arriba abajo, igual en las dos páginas; lado es 1 en la derecha y -1 en la izquierda. */
(function(){
'use strict';
var F = window.Forma, NP = F.NP, CON = F.CON, CAMARA = F.CAMARA, lim = F.lim, suave = F.suave, dobla = F.dobla, camino = F.camino, PI = Math.PI;
var C = null, W = 600, H = 770, VER = (/\?v=\w+/.exec(document.currentScript.src) || [''])[0], raiz = document.documentElement, ligero = false;
try { ligero = localStorage.getItem('cuaderno-ligero') === 'si'; } catch (e) {} raiz.classList.toggle('ligero', ligero);       /* como la última vez, para no recolocar nada al abrir. Se comprueba siempre, en monta() */

/* ================= Dónde está el libro ================= */
var marco = { clave:'' };
function mide(){                                /* la escala, y el lienzo del tamaño de la ventana */
  if (!C) return;
  var m = C.movil(), d = window.devicePixelRatio || 1;
  if (m) { W = C.libro.clientWidth; H = C.libro.clientHeight; } else { W = C.AP; H = ligero && C.sitio().h || C.AL; }
  F.mide(W, H, m); if (ligero) { encuadra(m, d); return; }
  d *= Math.min(1, Math.sqrt(6.2e6 / (innerWidth * innerHeight * d * d))); if (m) d = Math.min(d, 2);      /* en pantallas enormes no hace falta pintar todos los píxeles */
  var e = m ? 1 : C.libro.getBoundingClientRect().width / (2 * W);
  marco = { m:m, e:e, d:d, E:e * d, x:0, y:0, clave:[m, (e * d).toFixed(4), W, H].join() };
  if (!cv) return;
  var a = Math.round(innerWidth * d), l = Math.round(innerHeight * d); if (cv.width !== a || cv.height !== l) { cv.width = a; cv.height = l; }
  cv.style.width = a / d + 'px'; cv.style.height = l / d + 'px';
}
function encuadra(m, d){                        /* sin gráfica: el lienzo cubre el libro y lo que asoma al volar, y cada punto suyo es uno de la pantalla */
  var s = C.sitio(), k = Math.min(1, Math.sqrt(1.7e6 / ((m ? 1 : 2) * W * H * s.e * s.e * d * d))), Wd = Math.round(W * s.e * d * k), E = Wd / W, p = E / s.e;      /* k: en pantallas enormes se pinta algo más pequeño y se estira */
  var ox = m ? Math.round(s.x * p) : Wd + Math.ceil(66 * E), oy = Math.round(s.y * p), an = m ? Math.round(innerWidth * p) : 2 * ox, al = Math.round(innerHeight * p), antes = marco.lienzo;
  marco = { m:m, e:s.e, d:p, E:E, x:s.x, y:s.y, lienzo:[m, Wd, W, H, ox, oy, an, al].join() }; marco.clave = 'l' + marco.lienzo;
  if (!obrero || marco.lienzo === antes) return;
  cv.style.cssText = 'left:' + (s.x - ox / p) + 'px;top:' + (s.y - oy / p) + 'px;width:' + an / p + 'px;height:' + al / p + 'px';
  var l = hs; hs = []; manda({ q:'marco', W:W, H:H, m:m, E:E, Wd:Wd, Hd:m ? Math.round((s.y + H) * p) - oy : Math.round(H * E), ox:ox, oy:oy, an:an, al:al }); l.forEach(function(h){ if (h.fin) h.fin(); });      /* empieza de cero: las que iban por el aire se dan por posadas */
}
function sitio(){ var r = C.libro.getBoundingClientRect(); marco.x = marco.m ? r.left : r.left + r.width / 2; marco.y = r.top; if (!marco.m) marco.e = r.width / (2 * W); }    /* el lomo: al abrir y cerrar el cuaderno se mueve, y al estirar la ventana cambia la escala */

/* ================= Las fotos =================
   Un SVG puede llevar dentro HTML normal, y un SVG se puede pintar en un lienzo. Los dibujos no viajan dentro: se pintan aparte, en su sitio.
   La foto se hace al tamaño exacto de la pantalla: al cambiar la página por su foto no se nota.
   Se piden por número de página. También valen «r12» (la 12, pero de las que están siempre a mano para suplir a otra), «blanca» (el dorso, en el móvil) y «pestanas». */
var estilo = null, papel = null, fotos = {}, uso = 0, nf = 0, dibujos = {}, taller = null, base = [], pausa = 0, fallos = 0;

function base64(b){ var s = '', u = new Uint8Array(b); for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); }
function trae(f){ return fetch(f).then(function(r){ if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).then(base64); }
function espera(ms, v){ return new Promise(function(r){ setTimeout(r, ms, v); }); }
function carga(src){ var i = new Image(); i.src = src; return i.decode().then(function(){ return i; }); }
function dibujo(src){                           /* si la red va despacio no se le espera: la foto sale sin ese dibujo y luego se repite */
  var v = dibujos[src] = dibujos[src] || carga(src).catch(function(){ delete dibujos[src]; return null; });
  return Promise.race([v, espera(400)]);
}
function reglas(){                              /* la hoja de estilos, con las letras dentro: el SVG no puede pedir nada de fuera */
  return estilo = estilo || Promise.all([fetch('css/libro.css' + VER).then(function(r){ if (!r.ok) throw new Error('css'); return r.text(); }), carga('img/papel.webp')]).then(function(v){
    var t = v[0], letras = (t.match(/\.\.\/fonts\/[\w-]+\.woff2/g) || []).filter(function(x, i, a){ return a.indexOf(x) === i; }); papel = v[1];
    return Promise.all(letras.map(function(f){ return trae(f.slice(3)).then(function(b){ t = t.split(f).join('data:font/woff2;base64,' + b); }); })).then(function(){
      t = t.replace(/url\(\.\.\/img\/[^)]+\)/g, 'none').replace(/\/\*[\s\S]*?\*\//g, '') + Array.prototype.map.call(document.querySelectorAll('head>style'), function(s){ return s.textContent; }).join('');
      return encodeURIComponent('<style>' + t.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '.hoja{background:none!important;box-shadow:none!important}*,::before,::after{animation:none!important;transition:none!important}</style>');
    });
  }).then(prueba).catch(function(e){ estilo = null; throw e; });
}
function vector(css, html, w, h){               /* el SVG mide lo que la ventana, para que las reglas de pantalla estrecha se cumplan igual dentro */
  return carga('data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + innerWidth + '" height="' + innerHeight + '" viewBox="0 0 ' + innerWidth + ' ' + innerHeight + '"><foreignObject width="' + w + '" height="' + h + '"><div xmlns="http://www.w3.org/1999/xhtml" class="' + document.body.className + '" style="position:relative;width:' + w + 'px;height:' + h + 'px;font-family:var(--pluma);font-synthesis:none;color:#2b1910">') + css + encodeURIComponent(html + '</div></foreignObject></svg>')).then(function(i){ return pausa ? espera(pausa, i) : i; });
}
function prueba(css){                           /* ¿salen bien las fotos? Hay navegadores que dan el SVG por listo antes de tener las letras, o que descolocan lo de dentro */
  var c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently:true }), E = marco.E, d; c.width = 400 * E; c.height = 60 * E; g.setTransform(E, 0, 0, E, 0, 0);
  function lee(){ d = g.getImageData(0, 0, c.width, c.height).data; g.clearRect(0, 0, 400, 60); }
  function tinta(x, y){ return d[(Math.floor(y * E) * c.width + Math.floor(x * E)) * 4 + 3] > 120; }
  function largo(){ for (var x = 320; x > 0; x -= .5) for (var y = 1; y < 59; y++) if (tinta(x, y)) return x; return 0; }
  g.font = '30px Fondamento'; g.fillText('Gryffindor y Hogwarts', 4, 40); lee(); var bien = largo();
  var html = '<div style="position:relative;height:60px"><span style="position:absolute;left:4px;top:0;font:30px/60px Fondamento;white-space:nowrap">Gryffindor y Hogwarts</span><i style="position:absolute;left:340px;top:10px;width:20px;height:20px;background:#000;transform:translateY(10px)"></i></div>';
  return [0, 60, 200, 500].reduce(function(p, ms){ return p.then(function(ya){
    if (ya) return true; pausa = ms;
    return vector(css, html, 400, 60).then(function(i){ g.drawImage(i, 0, 0, innerWidth, innerHeight); lee(); return bien > 60 && Math.abs(largo() - bien) < 3 && tinta(350, 30) && !tinta(350, 14) && !tinta(367, 30); });
  }); }, Promise.resolve(false)).then(function(ya){ if (!ya) throw new Error('las fotos no salen bien'); return css; });
}
function lienzo(w, h, f){                       /* un lienzo para dibujar en medidas de hoja */
  taller = taller || document.createElement('canvas'); var E = marco.E, b = ligero ? 1 : 0;                   /* js/pincel.js quiere un punto de más todo alrededor */
  taller.width = Math.ceil(w * E - .01) + 1 + b; taller.height = Math.ceil(h * E - .01) + 1 + b; f.sx = E / taller.width; f.sy = E / taller.height;
  var g = taller.getContext('2d', { willReadFrequently:ligero }); g.setTransform(E, 0, 0, E, b, b); g.imageSmoothingQuality = 'medium'; return g;
}
function entrega(f){                            /* la foto recién hecha, al pintor */
  if (gl) { f.tex = textura(taller); return; }
  var d = taller.getContext('2d').getImageData(0, 0, taller.width, taller.height).data.buffer; f.tex = true; manda({ q:'foto', id:f.id, px:d, an:taller.width, al:taller.height }, [d]);
}
function degradado(g, x0, x1, ps){ var d = g.createLinearGradient(x0, 0, x1, 0); ps.forEach(function(p){ d.addColorStop(p[0], 'rgba(' + p[1] + ')'); }); return d; }

function pagina(i){ return typeof i === 'number' ? C.libro.querySelector('.pl[data-h="' + i + '"]>.hoja') : null; }
function firma(p){                              /* lo que cambia en una página mientras se lee: respuestas destapadas y altura */
  var s = ''; if (!p) return s;
  p.querySelectorAll('.resp').forEach(function(r, i){ if (r.classList.contains('ver')) s += i + ','; });
  if (marco.m) p.querySelectorAll('.caja').forEach(function(c){ if (c.scrollTop > 0) s += '|' + Math.round(c.scrollTop); });
  return s;
}
function vale(f, i){ return !!f && f.clave === marco.clave && f.firma === firma(pagina(i)); }
function tiene(i){ return vale(fotos[i], i) && !!fotos[i].tex; }
function foto(i){                               /* promesa de la foto, ya en manos del pintor */
  var f = fotos[i]; if (vale(f, i) && !f.falta) { f.uso = ++uso; return f.va; }
  if (f) olvida(i);
  f = fotos[i] = { id:++nf, clave:marco.clave, firma:firma(pagina(i)), uso:++uso, tex:null };
  f.va = reglas().then(function(css){ if (!hay()) throw new Error('sin pintor'); return i === 'blanca' ? blanca(f) : i === 'pestanas' ? pestanas(f, css) : retrata(i, f, css); }).then(function(){ if (fotos[i] === f) recorta(); else tira(f); return f; }, function(e){
    if (fotos[i] === f) delete fotos[i]; if (e && e.name === 'SecurityError') apaga(e); throw e; });
  f.va.catch(function(){});
  return f.va;
}
function tira(f){ if (!f.tex || !hay()) return; if (hs.some(function(h){ return h.cara === f || h.dorso === f; })) f.sobra = true; else { if (gl) gl.deleteTexture(f.tex); else manda({ q:'olvida', id:f.id }); f.tex = null; } }      /* si está en el aire, espera a que se pose */
function olvida(i){ var f = fotos[i]; if (f) { delete fotos[i]; tira(f); } }
function recorta(){                             /* solo se guardan las últimas páginas */
  Object.keys(fotos).filter(function(i){ return fotos[i].tex && !isNaN(i); }).sort(function(a, b){ return fotos[b].uso - fotos[a].uso; }).slice(Math.max(10, Math.min(20, Math.floor(1e8 / (W * H * marco.E * marco.E * 5.3))))).forEach(olvida);
}
function blanca(f){ var g = lienzo(W, H, f); g.fillStyle = '#f3e0b2'; g.fillRect(-2, -2, W + 4, H + 4); g.scale(-1, 1); g.drawImage(papel, -W, 0, W, H); entrega(f); }
function pestanas(f, css){                      /* todas juntas: arriba, como se ven en la derecha; debajo, como se ven en la izquierda */
  var html = CUADERNO.map(function(a, j){ return ['de', 'iz'].map(function(l, k){ return '<div class="pes ' + l + ' a-' + a.id + '" style="left:' + (j * 76 + 12) + 'px;right:auto;top:' + (k * 125 + 12) + 'px">' + C.rotulo(a) + '</div>'; }).join(''); }).join('');
  return vector(css, html, 76 * CUADERNO.length, 250).then(function(v){ if (!hay()) throw new Error('sin pintor'); lienzo(76 * CUADERNO.length, 250, f).drawImage(v, 0, 0, innerWidth, innerHeight); entrega(f); });
}
function retrata(i, f, css){
  var m = marco, pega = typeof i === 'string', n = pega ? +i.slice(1) : +i, iz = !m.m && n % 2 === 1, pl = pagina(i), aux = null;
  if (!pl) { aux = document.createElement('div'); aux.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;width:' + W + 'px;height:' + H + 'px'; aux.appendChild(C.pagina(n)); document.body.appendChild(aux); pl = aux.querySelector('.hoja'); }
  if (!pl) { aux.remove(); throw new Error('no hay página ' + i); }
  f.firma = aux ? '' : firma(pl);
  var o = pl.getBoundingClientRect(), k = o.width / W, cajas = pl.querySelectorAll('.caja'), ims = Array.prototype.map.call(pl.querySelectorAll('img,svg image'), function(e){       /* dónde va cada dibujo, torcido o encajado si lo está */
    var r = e.getBoundingClientRect(), s = getComputedStyle(e), en = e.tagName !== 'IMG', g = parseFloat(s.rotate) * PI / 180 || 0, a = Math.abs(g), p = +e.getAttribute('height') / +e.getAttribute('width') || r.height / r.width, w = r.width / (Math.cos(a) + p * Math.sin(a)) / k, h = g ? w * p : r.height / k;
    if (en || s.objectFit === 'contain') { w = Math.min(w, h / p); h = w * p; }
    var z = m.m && e.closest('.caja'), t = z && z.getBoundingClientRect();     /* en el móvil la caja se desplaza y corta lo que no cabe */
    return { src:e.getAttribute(en ? 'href' : 'src'), debajo:en, corte:t && [(t.left - o.left) / k, (t.top - o.top) / k, t.width / k, t.height / k], x:(r.left + r.width / 2 - o.left) / k, y:(r.top + r.height / 2 - o.top) / k, w:w, h:h, g:g };
  });
  var c = pl.cloneNode(true);
  c.querySelectorAll('.vivo,svg image').forEach(function(e){ e.remove(); });
  c.querySelectorAll('img').forEach(function(e){ e.setAttribute('src', 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + e.getAttribute('width') + '" height="' + e.getAttribute('height') + '"/>')); e.style.visibility = 'hidden'; });   /* ocupan su sitio, vacíos */
  c.querySelectorAll('.caja').forEach(function(e, j){ var s = cajas[j].scrollTop; if (m.m) e.style.overflow = 'hidden'; if (!s) return; var d = document.createElement('div'); d.style.transform = 'translateY(' + -s + 'px)'; while (e.firstChild) d.appendChild(e.firstChild); e.appendChild(d); });
  var html = new XMLSerializer().serializeToString(c); if (aux) aux.remove();
  return Promise.all([vector(css, html, W, H), Promise.all(ims.map(function(q){ return dibujo(q.src); }))]).then(function(v){
    if (!hay() || m.clave !== marco.clave) throw new Error('ha cambiado el tamaño');
    f.falta = v[1].some(function(d){ return !d; });                  /* sin algún dibujo vale para esta vez, pero se repetirá */
    var g = lienzo(W, H, f); g.fillStyle = '#f3e0b2'; g.fillRect(-2, -2, W + 4, H + 4);
    if (iz) { g.save(); g.scale(-1, 1); g.drawImage(papel, -W, 0, W, H); g.restore(); } else g.drawImage(papel, 0, 0, W, H);
    function coloca(debajo){ ims.forEach(function(q, j){ var d = v[1][j]; if (!d || q.debajo !== debajo) return; g.save(); if (q.corte) { g.beginPath(); g.rect.apply(g, q.corte); g.clip(); } g.translate(q.x, q.y); if (q.g) g.rotate(q.g); g.drawImage(d, -q.w / 2, -q.h / 2, q.w, q.h); g.restore(); }); }
    coloca(true); g.drawImage(v[0], 0, 0, innerWidth, innerHeight); coloca(false);
    if (!m.m) {                                 /* la sombra del lomo y, en la derecha, la cinta */
      g.fillStyle = iz ? degradado(g, W, W - 54, [[0, '30,10,2,.70'], [.14, '60,28,8,.32'], [.52, '74,38,12,.10'], [1, '74,38,12,0']]) : degradado(g, 0, 54, [[0, '30,10,2,.70'], [.14, '60,28,8,.28'], [.56, '74,38,12,.08'], [1, '74,38,12,0']]);
      g.fillRect(iz ? W - 54 : -2, -2, 56, H + 4);
      if (!iz) { for (var b = -22; b < H; b += 50) { g.fillStyle = '#8f1d24'; g.fillRect(4, b, 17, 34); g.fillStyle = '#d9a53c'; g.fillRect(4, b + 34, 17, 16); } g.fillStyle = degradado(g, 4, 21, [[0, '0,0,0,.35'], [.35, '0,0,0,0'], [.7, '0,0,0,0'], [1, '0,0,0,.3']]); g.fillRect(4, 0, 17, H); }
    }
    entrega(f);
  });
}
/* Lo que tiene que estar siempre a mano: unas páginas cualesquiera para las que pasan volando y no da tiempo a leer, el dorso y las pestañas. */
function surte(){
  var l = C.hojas(), v = []; [12, 60, 108].forEach(function(i){ while (l[i] && l[i].tipo !== 'texto') i += 2; if (l[i]) v.push('r' + i, 'r' + (marco.m ? i : i + 1)); }); v.push(marco.m ? 'blanca' : 'pestanas');
  base.forEach(function(i){ if (v.indexOf(i) < 0) olvida(i); }); base = v;
  return v.reduce(function(p, i){ return p.then(function(){ return foto(i); }); }, Promise.resolve()).then(function(){ fallos = 0; if (obrero) manda({ q:'ensaya', f:base.slice(0, 2).map(function(i){ return fotos[i].id; }) }); C.prepara(); }, function(e){
    if (!hay() || /tamaño/.test(e.message)) return;                              /* si ha cambiado el tamaño, ya se está repitiendo */
    if (location.protocol !== 'file:' && !/no salen/.test(e.message) && ++fallos < 3) { setTimeout(function(){ if (hay()) surte(); }, 4000 * fallos); return; }     /* la red, que ha fallado: se prueba otra vez */
    apaga(e);                                    /* al abrir el archivo directamente, sin servidor, el navegador no deja leer la hoja de estilos */
  });
}
function depega(par, n){ return base[(n || 0) % 3 * 2 + (par ? 0 : 1)]; }                                 /* una página cualquiera, para la derecha (par) o la izquierda */

/* ================= Dos cuentas que solo hacen falta con gráfica ================= */
function rollo(p){                              /* para la hoja de tiras: qué ángulo lleva el papel a cada distancia del lomo (de 0 a 1) cuando va por la parte p del camino */
  var h = { g:[W, H / 2], q:[W - 2 * W * p, H / 2], rollo:.86, perfil:new Float32Array((NP + 1) * 3) }; dobla(h);
  return function(u){ var q = lim((u * W - h.a[0]) / h.w); return h.fi * (q - CON * Math.sin(2 * PI * q) / (2 * PI)); };
}
function corta(h){                              /* de la página de verdad se deja ver solo lo que sigue plano: ahí los dibujos no dejan de moverse */
  var pol = [[0, 0], [W, 0], [W, H], [0, H]], r = [], a = h.a, n = h.n;
  function s(p){ return (p[0] - a[0]) * n[0] + (p[1] - a[1]) * n[1] - 1; }
  pol.forEach(function(p, i){ var q = pol[(i + 1) % 4], u = s(p), v = s(q); if (u <= 0) r.push(p); if (u * v < 0) { var t = u / (u - v); r.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } });
  h.dom.style.clipPath = r.length < 3 ? 'polygon(0 0,0 0,0 0)' : 'polygon(' + r.map(function(p){ return (h.lado > 0 ? p[0] : W - p[0]).toFixed(2) + 'px ' + p[1].toFixed(2) + 'px'; }).join() + ')';
}

/* ================= El pintor ================= */
var gl = null, obrero = null, hilo = null, cv = null, prog = null, malla = null, umbra = null, hs = [], raf = 0, antes = 0, aniso = null, roto = false, serie = 0;     /* gl: el de la gráfica. obrero: el del hilo aparte, cuando ya está listo */
function hay(){ return !!gl || !!obrero; }
var MX = 84, MY = 40, UX = 288, UY = 192, LEJOS = 62, CERCA = 17;     /* malla, tamaño de la sombra y cuánto se difumina la sombra de lo alto y de lo que toca */
var CAB = '#version 300 es\nprecision highp float;\n';
var VHOJA = CAB + 'in vec2 m;uniform vec4 trozo,pli,dob,cam,vista,suel,aire;uniform vec3 perfil[' + (NP + 1) + '];uniform vec2 capas;out vec2 pag,pie;out float s,alt;' +
  'void main(){vec2 p=trozo.xy+m*trozo.zw;s=dot(p-pli.xy,pli.zw);float X=s,Z=0.,f=0.;' +
  'if(s>0.){if(s<dob.x){float k=s/dob.x*' + NP + '.;int i=int(k);vec3 v=mix(perfil[i],perfil[min(i+1,' + NP + ')],k-float(i));X=v.x;Z=v.y;f=v.z;}else{vec3 v=perfil[' + NP + '];X=v.x+(s-dob.x)*cos(dob.y);Z=v.y+(s-dob.x)*sin(dob.y);f=dob.y;}}' +
  'vec2 P=p+pli.zw*(X-s);Z=max(Z,0.);Z+=aire.x*smoothstep(0.,90.,Z)*sin(p.x*aire.y+p.y*aire.z+aire.w);' +          /* aire: el papel ondea un poco */
  'vec2 B=vec2(P.x*dob.w,P.y);pag=p;pie=B;alt=Z;' +
  'if(suel.w>.5){gl_Position=vec4((B+Z*suel.xy-vista.xy)*vista.zw-1.,0.,1.);return;}' +
  'float wc=(cam.z-Z)/cam.z;vec2 S=cam.xy+(B-cam.xy)/wc;gl_Position=vec4((S*vista.xy+vista.zw)*wc,-(Z+mix(capas.x,capas.y,smoothstep(0.,3.14159,f)))/900.*wc,wc);}';     /* capas: cuál va encima cuando hay varias; solo cuenta para la profundidad */
var LUZ = 'const vec3 L=vec3(-.4457,-.4754,.7584),NEGRO=vec3(.13,.055,.015);float tapa(vec4 u){return 1.-(1.-.44*u.r)*(1.-.34*u.g)*(1.-.40*u.b);}';
var FHOJA = CAB + 'in vec2 pag,pie;in float s,alt;uniform vec4 dob,pli,uvc,uvd,luz,reg,aire,cam;uniform vec3 tam;uniform sampler2D cara,dorso,umbra;out vec4 o;' + LUZ +
  'void main(){if(luz.z>.5&&s<-2.)discard;' +
  'float q=clamp(s/dob.x,0.,1.),f=s<=0.?0.:dob.y*(q-' + CON + '*sin(6.2831853*q)/6.2831853),z=smoothstep(0.,80.,alt);vec3 N=vec3(-pli.zw*sin(f),cos(f));' +
  'N.xy-=aire.x*z*cos(pag.x*aire.y+pag.y*aire.z+aire.w)*aire.yz*1.6;N=normalize(N);N.x*=dob.w;bool fr=dot(N,vec3(cam.xy-pie,cam.z-alt))>0.;' +
  'vec4 a=texture(cara,pag*uvc.xy+uvc.zw,-.4),b=texture(dorso,pag*uvd.xy+uvd.zw,-.4),c=fr?a:b,r=fr?b:a;vec3 V=fr?N:-N;' +
  'float d=max(dot(V,L),0.)/L.z,t=max(-dot(V,L),0.)/L.z,y=.56+.44*min(d,1.2);vec3 k=vec3(y,y*(.95+.05*y),y*(.86+.14*y))+t*.27*vec3(1.,.80,.54);' +      /* t: la luz que lo atraviesa */
  'c.rgb*=mix(vec3(1.),clamp(r.rgb/vec3(.95,.87,.69),0.,1.),luz.x*z)*k;' +                                       /* al trasluz se adivina la otra cara */
  'c.rgb+=vec3(1.,.93,.78)*c.a*.10*z*luz.y*(pow(max(dot(V,normalize(L+vec3(0.,0.,1.))),0.),26.)-.19);' +
  'float e=min(min(pag.y,tam.y-pag.y),tam.x-pag.x);c.rgb+=luz.y*z*.13*c.a*(1.-smoothstep(.4,1.8,e));' +              /* el canto coge luz */
  'if(fr){float u=tapa(texture(umbra,(pie-reg.xy)*reg.zw))*(1.-smoothstep(6.,60.,alt));c.rgb=mix(c.rgb,NEGRO*c.a,u);}' +
  'if(tam.z>0.){vec2 h=abs(pag-tam.xy*.5)-tam.xy*.5+tam.z;c*=1.-smoothstep(-.6,.6,length(max(h,0.))-tam.z);if(c.a<.02)discard;}o=c;}';
var FALTO = CAB + 'in vec2 pag,pie;in float s,alt;uniform vec4 suel;out vec4 o;void main(){float c=smoothstep(2.,26.,alt);o=suel.z<.5?vec4(c,0.,0.,1.):vec4(0.,c*(1.-min(alt,420.)/560.),smoothstep(.4,5.,alt)*exp(-alt/34.),1.);}';
var VCAJA = CAB + 'in vec2 m;uniform vec4 pos;out vec2 t;void main(){t=m;gl_Position=vec4(pos.xy+m*pos.zw,0.,1.);}';
var FBORRA = CAB + 'in vec2 t;uniform sampler2D umbra;uniform vec4 ds;out vec4 o;void main(){vec3 a=vec3(0.);float n=0.;for(int i=-6;i<=6;i++){float x=float(i)/6.,w=exp(-2.6*x*x);a.rg+=w*texture(umbra,t+x*ds.xy).rg;a.b+=w*texture(umbra,t+x*ds.zw).b;n+=w;}o=vec4(a/n,1.);}';
var FCAE = CAB + 'in vec2 t;uniform sampler2D umbra;uniform vec4 libro,reg;out vec4 o;' + LUZ + 'void main(){vec2 p=reg.xy+t*reg.zw,d=max(libro.xy-p,p-libro.zw);float f=max(d.x,d.y),a=tapa(texture(umbra,t))*(1.-smoothstep(-1.,1.,f)*.72)*(1.-smoothstep(10.,46.,f));o=vec4(NEGRO*a,a);}';

function textura(c){
  var t = gl.createTexture(), T = gl.TEXTURE_2D; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(T, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(T, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(T);
  gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(T, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(T, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  if (aniso) gl.texParameterf(T, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  return t;
}
function nuevoLienzo(){ var c = document.createElement('canvas'); c.id = 'papel'; c.setAttribute('aria-hidden', 'true'); return c; }
function aligera(si){                           /* el cuaderno, en plano o como siempre */
  if (ligero === si) return; ligero = si; taller = null; raiz.classList.toggle('ligero', si); try { localStorage.setItem('cuaderno-ligero', si ? 'si' : 'no'); } catch (e) {}
  C.encaja(); mide();
}
function monta(){                               /* el pintor, una sola vez. Los programas de la gráfica se compilan por su cuenta, sin frenar la página */
  if (cv || roto) return;
  try {
    var mio = cv = nuevoLienzo();
    var g = cv.getContext('webgl2', { alpha:true, antialias:true, depth:true, premultipliedAlpha:true, failIfMajorPerformanceCaveat:true }); aligera(!g); if (!g) { contrata(); return; }
    var tarde = g.getExtension('KHR_parallel_shader_compile'), ps = [[VHOJA, FHOJA], [VHOJA, FALTO], [VCAJA, FBORRA], [VCAJA, FCAE]].map(function(x){
      var p = g.createProgram(); [g.VERTEX_SHADER, g.FRAGMENT_SHADER].forEach(function(t, i){ var s = g.createShader(t); g.shaderSource(s, x[i]); g.compileShader(s); g.attachShader(p, s); }); g.bindAttribLocation(p, 0, 'm'); g.linkProgram(p); return p; });
    cv.addEventListener('webglcontextlost', function(e){ e.preventDefault(); mio.remove(); if (cv === mio) deja(); });          /* la siguiente vez se monta de nuevo */
    document.querySelector('.app').appendChild(cv); mide();
    (function mira(){
      if (cv !== mio) return;
      if (tarde && !ps.every(function(p){ return g.getProgramParameter(p, tarde.COMPLETION_STATUS_KHR); })) { setTimeout(mira, 40); return; }
      try { remata(g, ps); ensaya(); } catch (e) { apaga(e); return; }
      surte();
    })();
  } catch (e) { apaga(e); }
}
function contrata(){                            /* sin gráfica: js/pincel.js se queda con el lienzo y lo pinta desde su hilo */
  if (!window.Worker || !cv.transferControlToOffscreen) throw new Error('no hay gráfica, ni manera de pintar en un hilo aparte');
  var mio = cv = nuevoLienzo(), l = cv.transferControlToOffscreen(); hilo = new Worker('js/pincel.js' + VER); var yo = hilo;
  hilo.onerror = function(e){ if (hilo === yo) apaga(new Error(e.message || 'el pintor no arranca')); };
  hilo.onmessage = function(e){
    var d = e.data, h; if (hilo !== yo) return;
    if (d.q === 'listo') { obrero = yo; marco.lienzo = ''; mide(); surte(); }
    else if (d.q === 'pintado') d.n.forEach(cumple);
    else if (d.q === 'posada') { h = hs.filter(function(h){ return h.id === d.id; })[0]; if (h && h.fin && h.orden === d.n) h.fin(); }
    else if (d.q === 'cuenta' && Hoja.cuenta.va) Hoja.cuenta.va(d.c);
  };
  document.querySelector('.app').appendChild(mio); hilo.postMessage({ q:'lienzo', cv:l }, [l]);
}
function manda(o, con){ obrero.postMessage(o, con || []); }
var esperan = {}, na = 0;
function cumple(n){ var f = esperan[n]; delete esperan[n]; if (f) f(); }
function tras(f){ if (!obrero) { f(); return; } esperan[++na] = f; manda({ q:'avisa', n:na }); }              /* f, cuando lo que se acaba de mandar pintar ya se vea. Con gráfica, la página y la hoja salen en el mismo fotograma */
function remata(g, ps){
  prog = ps.map(function(p){
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p) || 'no compila');
    var u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var a = g.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = g.getUniformLocation(p, a); } return { p:p, u:u }; });
  var v = [], ix = [], i, j; for (j = 0; j <= MY; j++) for (i = 0; i <= MX; i++) v.push(i / MX, j / MY);
  for (j = 0; j < MY; j++) for (i = 0; i < MX; i++) { var a = j * (MX + 1) + i, b = a + MX + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); }
  malla = { v:g.createBuffer(), i:g.createBuffer(), n:ix.length, q:g.createBuffer() };
  g.bindBuffer(g.ARRAY_BUFFER, malla.v); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.STATIC_DRAW); g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, malla.i); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), g.STATIC_DRAW);
  g.bindBuffer(g.ARRAY_BUFFER, malla.q); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0);
  umbra = [0, 1].map(function(){
    var t = g.createTexture(), f = g.createFramebuffer(), T = g.TEXTURE_2D; g.bindTexture(T, t); g.texImage2D(T, 0, g.RGBA, UX, UY, 0, g.RGBA, g.UNSIGNED_BYTE, null);
    g.texParameteri(T, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(T, g.TEXTURE_MAG_FILTER, g.LINEAR); g.texParameteri(T, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(T, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, T, t, 0); return { t:t, f:f }; });
  aniso = g.getExtension('EXT_texture_filter_anisotropic'); gl = g;
}
function ensaya(){                              /* la primera vez que se pinta algo la gráfica se prepara y da un tirón: que sea ahora, a escondidas */
  var c = document.createElement('canvas'); c.width = c.height = 4; c.getContext('2d').fillRect(0, 0, 4, 4); var f = { tex:textura(c), sx:1, sy:1 }, h = hace({ lado:1 }); h.cara = h.dorso = f; h.q = [W / 2, H * .7];
  hs = [h]; pinta(); hs = []; pinta(); gl.deleteTexture(f.tex);
}
function deja(){                                /* se ha quedado sin pintor: las que iban por el aire se dan por posadas */
  var l = hs, e = esperan; if (hilo) hilo.terminate(); gl = cv = hilo = obrero = null; fotos = {}; base = []; hs = []; esperan = {}; Object.keys(e).forEach(function(n){ e[n](); });
  l.forEach(function(h){ if (h.dom) h.dom.style.clipPath = ''; if (h.fin) h.fin(); });
}
function apaga(e){ roto = true; if (cv) cv.remove(); deja(); if (window.console) console.info('La hoja se pasa sin papel:', e.message); if (C) C.prepara(); }

function pon(p, h, trozo){ var u = p.u; gl.uniform4fv(u.trozo, trozo); gl.uniform4f(u.pli, h.a[0], h.a[1], h.n[0], h.n[1]); gl.uniform4f(u.dob, h.w, h.fi, 0, h.lado); gl.uniform3fv(u.perfil, h.perfil); gl.uniform2fv(u.capas, h.capas); gl.uniform4fv(u.aire, h.aire); gl.drawElements(gl.TRIANGLES, malla.n, gl.UNSIGNED_SHORT, 0); }
function usa(b, ix){ gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); if (ix) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, malla.i); }
function lamina(f, par){ return f.tex ? f : fotos[depega(par)] || f; }                                    /* la foto que aún no está se suple con otra: llega antes de que se vea */
function alreves(f, si){ return si ? [-f.sx, f.sy, W * f.sx, 0] : [f.sx, f.sy, 0, 0]; }
function pega(u, a, ua, b, ub){ gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.tex); gl.uniform4fv(u.uvc, ua); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b.tex); gl.uniform4fv(u.uvd, ub); }
function pinta(){
  if (!gl) return; cv.style.display = hs.length ? 'block' : 'none'; if (!hs.length) return;
  sitio(); var i, p, m = marco, reg = m.m ? [-W * .35, -60, W * 1.6, H + 120] : [-W - 150, -110, 2 * W + 300, H + 220], todo = [0, 0, W, H];
  hs.forEach(function(h){ dobla(h); if (h.dom) corta(h); });
  /* la sombra: lo que está en alto, visto desde la luz y desde arriba, y luego difuminado */
  usa(malla.v, true); gl.activeTexture(gl.TEXTURE0); gl.bindFramebuffer(gl.FRAMEBUFFER, umbra[0].f); gl.viewport(0, 0, UX, UY); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE);
  p = prog[1]; gl.useProgram(p.p); gl.uniform4f(p.u.vista, reg[0], reg[1], 2 / reg[2], 2 / reg[3]);
  for (i = 0; i < 2; i++) { gl.uniform4f(p.u.suel, i ? 0 : .42, i ? 0 : .40, i, 1); hs.forEach(function(h){ pon(p, h, todo); }); }
  gl.blendEquation(gl.FUNC_ADD); gl.disable(gl.BLEND); usa(malla.q); p = prog[2]; gl.useProgram(p.p); gl.uniform4f(p.u.pos, -1, -1, 2, 2); gl.uniform1i(p.u.umbra, 0);
  for (i = 0; i < 4; i++) {                    /* a lo ancho y a lo alto, dos veces con distinto radio: de una sola vez se ven franjas */
    var k = i < 2 ? .5 : .86, tumba = i % 2; gl.bindFramebuffer(gl.FRAMEBUFFER, umbra[1 - tumba].f); gl.bindTexture(gl.TEXTURE_2D, umbra[tumba].t);
    if (tumba) gl.uniform4f(p.u.ds, 0, k * LEJOS / reg[3], 0, k * CERCA / reg[3]); else gl.uniform4f(p.u.ds, k * LEJOS / reg[2], 0, k * CERCA / reg[2], 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  /* en pantalla: primero la sombra sobre las páginas quietas y encima las hojas */
  var an = cv.width / m.d, al = cv.height / m.d, vista = [2 * m.e / an, -2 * m.e / al, 2 * m.x / an - 1, 1 - 2 * m.y / al];
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  p = prog[3]; gl.useProgram(p.p); gl.bindTexture(gl.TEXTURE_2D, umbra[0].t); gl.uniform1i(p.u.umbra, 0); gl.uniform4fv(p.u.reg, reg); gl.uniform4f(p.u.libro, m.m ? 0 : -W, 0, W, H);
  gl.uniform4f(p.u.pos, reg[0] * vista[0] + vista[2], reg[1] * vista[1] + vista[3], reg[2] * vista[0], reg[3] * vista[1]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); usa(malla.v, true); p = prog[0]; gl.useProgram(p.p); var u = p.u;
  gl.uniform4fv(u.vista, vista); gl.uniform4f(u.cam, m.m ? W / 2 : 0, H / 2, CAMARA, 0); gl.uniform4f(u.suel, 0, 0, 0, 0); gl.uniform4f(u.reg, reg[0], reg[1], 1 / reg[2], 1 / reg[3]); gl.uniform3f(u.tam, W, H, m.m ? 5 : 0);
  gl.uniform1i(u.cara, 0); gl.uniform1i(u.dorso, 1); gl.uniform1i(u.umbra, 2); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, umbra[0].t);
  gl.disable(gl.BLEND);                         /* el papel es opaco: mezclando, la gráfica deja rayitas en las juntas de la malla */
  hs.forEach(function(h){
    var a = lamina(h.cara, m.m || h.lado > 0), b = lamina(h.dorso, !m.m && h.lado < 0);
    gl.uniform4f(u.luz, .09, 1, h.dom ? 1 : 0, 0); pega(u, a, alreves(a, h.lado < 0), b, alreves(b, h.lado > 0)); pon(p, h, todo);
  });
  /* las pestañas que van pegadas a cada hoja; la de la asignatura elegida asoma un poco cuando está a la izquierda */
  var f = fotos.pestanas; if (!f || !f.tex) return;
  gl.enable(gl.BLEND); gl.depthMask(false); gl.uniform4f(u.luz, 0, 0, 0, 0); gl.uniform3f(u.tam, 1e4, 1e4, 0);
  hs.forEach(function(h){
    h.pes.forEach(function(j){
      var y = 14 + j * 107, x = W + 1 + (j === h.asoma ? 6 * suave(.6, 1, h.lado > 0 ? h.t : 1 - h.t) : 0), de = [f.sx, f.sy, (j * 76 + 12 - x) * f.sx, (12 - y) * f.sy], iz = [-f.sx, f.sy, (j * 76 + 64 + x) * f.sx, (137 - y) * f.sy];
      pega(u, f, h.lado > 0 ? de : iz, f, h.lado > 0 ? iz : de); pon(p, h, [x, y - 10, 62, 121]);
    });
  });
  gl.depthMask(true);
}

/* ================= El movimiento ================= */
function anda(){ if (!raf && gl) { antes = 0; raf = requestAnimationFrame(cuadro); } }
function cuadro(t){
  raf = 0; var dt = antes ? Math.min(.05, (t - antes) / 1000) : .016; antes = t;
  hs.slice().forEach(function(h){ h.aire[3] += dt * 7; if (h.paso) h.paso(dt); });
  pinta(); if (hs.some(function(h){ return h.paso; })) raf = raf || requestAnimationFrame(cuadro);
}
function hace(o){
  var h = F.hace({ lado:o.lado, g:o.g || [W, H], rollo:.62 + Math.random() * .05, tuerce:.60 + Math.random() * .13 });
  h.pes = o.pes || []; h.asoma = o.asoma; h.dom = !ligero && o.dom || null; h.capas = [-serie * .5, serie * .5]; h.aire = [4 * W / 600, .0075, .0105, serie * 2 + Math.random() * 3]; h.fin = null; return h;
}
var nh = 0;
function nueva(o){                              /* una hoja: lado, cara y dorso (qué fotos), g (por dónde se coge), pes (sus pestañas), dom (la página de verdad, si se sigue viendo) */
  if (!hs.length) serie = 0;
  var h = hace(o); if (o.vuelta) h.capas.reverse(); [o.cara, o.dorso].forEach(function(i){ if (!tiene(i)) foto(i); }); h.cara = fotos[o.cara]; h.dorso = fotos[o.dorso]; serie++; hs.push(h);
  function id(i){ var f = fotos[i]; return f ? f.id : 0; }
  if (obrero) { h.id = ++nh; h.orden = 0; manda({ q:'nueva', id:h.id, lado:h.lado, g:h.g, rollo:h.rollo, tuerce:h.tuerce, cara:h.cara.id, dorso:h.dorso.id, supl:[id(depega(marco.m || h.lado > 0)), id(depega(!marco.m && h.lado < 0))], pes:h.pes, asoma:h.asoma, capas:h.capas, atlas:id('pestanas') }); }
  anda(); return h;
}
function quita(h){
  var i = hs.indexOf(h); if (i < 0) return; hs.splice(i, 1); if (h.dom) h.dom.style.clipPath = ''; if (obrero) manda({ q:'quita', id:h.id });
  [h.cara, h.dorso].forEach(function(f){ if (f.sobra) { f.sobra = false; tira(f); } }); if (hs.length) anda(); else pinta();
}
function lleva(h, v){                           /* la mano está en v, tal y como se ve: el papel en alto se ve más grande y hay que descontarlo */
  var c = marco.m ? W / 2 : 0; for (var i = 0; i < 2; i++) { var k = 1 - (h.zg || 0) / CAMARA; h.q = [Math.min(h.g[0] - .01, c + (v[0] - c) * k), H / 2 + (v[1] - H / 2) * k]; if (!i) dobla(h); }
  if (obrero) { dobla(h); manda({ q:'pon', id:h.id, p:h.q }); }
}
function vuela(h, dura, vuelta){                /* el mando de una hoja que pasa sola: lo que dice js/forma.js. Sin gráfica, quien la mueve es el pintor y aquí solo se le pasan las órdenes */
  if (!obrero) return F.vuela(h, dura, vuelta, anda);
  var m = { onfinish:null }; h.fin = function(){ h.fin = null; if (m.onfinish) m.onfinish(); }; var fin = h.fin;
  ['play', 'pause', 'cancel', 'reverse', 'updatePlaybackRate', 'finish', 'lleva', 'para'].forEach(function(f){ m[f] = function(){ h.fin = fin; if (obrero) manda({ q:'orden', id:h.id, n:++h.orden, f:f, a:Array.prototype.slice.call(arguments) }); }; });
  manda({ q:'vuela', id:h.id, dura:dura, vuelta:!!vuelta }); return m;
}

/* ================= Con el resto del cuaderno ================= */
document.addEventListener('cuaderno-monta', function(){
  var primera = !C; C = window.Cuaderno; mide(); if (hs.length) { if (obrero) hs.forEach(function(h){ manda({ q:'quita', id:h.id }); }); hs = []; pinta(); }
  Object.keys(fotos).forEach(function(i){ if (!isNaN(i)) olvida(i); });
  if (primera) (window.requestIdleCallback || setTimeout)(monta); else if (hay()) surte();
});
var rel; addEventListener('resize', function(){ clearTimeout(rel); rel = setTimeout(function(){ if (!C) return; var k = marco.clave; mide(); if (hay() && marco.clave !== k) surte(); }, 200); });
/* si la página cambia mientras se lee (una respuesta destapada, el desplazamiento en el móvil) su foto se repite en cuanto hay un rato muerto */
var luego; function cambia(){ if (!hay()) return; clearTimeout(luego); luego = setTimeout(function(){ if (C.quieto()) C.prepara(); }, 200); }
document.addEventListener('scroll', cambia, { capture:true, passive:true });
document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('.resp')) cambia(); });

window.Hoja = { no:function(){ return roto; }, ligero:function(){ return ligero; }, tras:tras, puede:function(){ if (!cv && !roto && C) monta(); return hay() && base.length > 0 && base.every(function(i){ return fotos[i] && fotos[i].tex; }); }, foto:foto, tiene:tiene, olvida:olvida, depega:depega, nueva:nueva, quita:quita, lleva:lleva, vuela:vuela, camino:camino, rollo:rollo, anda:anda, pinta:pinta, mide:mide, hojas:function(){ return hs; }, marco:function(){ return marco; }, fotos:function(){ return fotos; }, cuenta:function(){ return new Promise(function(r){ if (!obrero) { r(null); return; } Hoja.cuenta.va = r; manda({ q:'cuenta' }); }); } };
})();
