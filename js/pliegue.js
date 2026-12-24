/* La hoja, a mano: la esquina se levanta al acercar el ratón, y se puede coger por ella o por el borde y llevarla al otro lado.
   El papel lo pinta js/hoja.js; aquí solo se decide dónde está la mano. Si el navegador no puede con él (Hoja.no), la hoja se dobla
   en plano: por la recta que queda a medio camino entre el punto agarrado y el ratón. Lo que pasa de esa recta se recorta de la hoja
   y se ve reflejado al otro lado, con el dorso hacia arriba.
   Medidas: x va del lomo hacia fuera e y de arriba abajo, igual para las dos páginas; s es 1 en la derecha y -1 en la izquierda. */
(function(){
'use strict';
var C, W, H, FUERA = 62;                        /* FUERA: lo que asoman las pestañas por el borde */
var p = null, solapas = {}, caida = null, reloj = 0, antes = 0, pulsa = null;

function puede(s){ var i = C.pos(); if (plano() && ligero()) return false; return C.anima() && !C.movil() && C.quieto() && (s > 0 ? i > 0 && i + 2 < C.hojas().length : i > 2); }
function plano(){ return !window.Hoja || Hoja.no(); }                          /* sin papel de verdad: se dobla en plano */
function ligero(){ return !!window.Hoja && Hoja.ligero(); }                    /* sin gráfica: la hoja la pinta otro hilo, y la página de debajo cambia cuando ya se ve */
function luego(ms, f){ if (ligero()) setTimeout(f, ms); else f(); }
function nodo(clase, papa){ var d = document.createElement('div'); d.className = clase; if (papa) papa.appendChild(d); return d; }

/* ---------- La hoja de detrás, pintada de antemano y guardada debajo del libro ---------- */
function guarda(d){ d.nodo.style.transform = 'translate3d(' + (d.s > 0 ? W : 0) + 'px,0,-6px)'; d.nodo.style.clipPath = ''; d.nodo.style.pointerEvents = 'none'; d.brillo.style.opacity = 0; }
function solapa(s){
  var i = C.pos() + (s > 0 ? 2 : -1), d = solapas[s];
  if (d && d.i === i && d.nodo.isConnected) return d;
  if (d) { d.nodo.remove(); solapas[s] = null; }
  if (!puede(s)) return null;
  d = solapas[s] = { i:i, s:s, nodo:nodo('solapa ' + (s > 0 ? 'izq' : 'der')) };
  d.nodo.setAttribute('aria-hidden', 'true'); d.nodo.appendChild(C.pagina(i)); if (d.nodo.firstChild) d.nodo.firstChild.inert = true;
  cruzan(s).forEach(function(j){ d.nodo.appendChild(pestana(j, s > 0 ? 'iz' : 'de')); });
  d.brillo = nodo('brillo', nodo('brillos', d.nodo)); guarda(d);
  C.libro.insertBefore(d.nodo, C.libro.querySelector('.lomo'));
  return d;
}
/* pestañas de las asignaturas que cambian de lado con esta hoja */
function cruzan(s){ var i = C.pos(), a = C.seccion(s > 0 ? i : i - 2), b = Math.min(C.seccion(s > 0 ? i + 2 : i), CUADERNO.length - 1), r = []; for (var j = a + 1; j <= b; j++) r.push(j); return r; }
function pestana(j, lado){ var a = CUADERNO[j], d = document.createElement('div'); d.className = 'pes ' + lado + ' a-' + a.id; d.style.top = 14 + j * 107 + 'px'; d.innerHTML = C.rotulo(a); return d; }

/* ---------- Geometría ---------- */
function recorta(pol, m, n, s){                 /* la parte del polígono que cae al lado s de la recta */
  var r = [];
  for (var i = 0; i < pol.length; i++) {
    var a = pol[i], b = pol[(i + 1) % pol.length], da = ((a[0] - m[0]) * n[0] + (a[1] - m[1]) * n[1]) * s, db = ((b[0] - m[0]) * n[0] + (b[1] - m[1]) * n[1]) * s;
    if (da >= 0) r.push(a);
    if (da * db < 0) { var t = da / (da - db); r.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return r;
}
function forma(pol, dx, sx){ return pol.length < 3 ? 'polygon(0 0,0 0,0 0)' : 'polygon(' + pol.map(function(q){ return (dx + sx * q[0]).toFixed(2) + 'px ' + q[1].toFixed(2) + 'px'; }).join() + ')'; }
function marco(x0, y0, x1, y1){ return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
function sujeta(q, gy){                         /* el papel no se estira ni se despega del lomo */
  for (var k = 0; k < 4; k++) [0, H].forEach(function(o){ var r = Math.hypot(W, gy - o), dx = q[0], dy = q[1] - o, d = Math.hypot(dx, dy); if (d > r) { q[0] = dx * r / d; q[1] = o + dy * r / d; } });
  return q;
}
function dobla(p){
  if (p.hoja) { var v = sujeta(p.q, p.g[1]); p.va = (W - v[0]) / (2 * W); Hoja.lleva(p.hoja, v); Hoja.pinta(); return; }
  var s = p.s, g = p.g, q = sujeta(p.q, g[1]), dx = g[0] - q[0], dy = g[1] - q[1], l = Math.max(.01, Math.hypot(dx, dy)), n = [dx / l, dy / l], m = [(g[0] + q[0]) / 2, (g[1] + q[1]) / 2];
  var hoja = marco(0, 0, W + FUERA, H), doblada = recorta(hoja, m, n, 1), va = (W - q[0]) / (2 * W);
  p.va = va; p.frente.style.clipPath = forma(recorta(hoja, m, n, -1), s > 0 ? 0 : W, s);
  /* el dorso: se calcan tres puntos de la página de detrás y de ahí sale el giro */
  function cae(u, v){ var x = s > 0 ? W - u : u, k = 2 * ((x - m[0]) * n[0] + (v - m[1]) * n[1]); return [W + s * (x - k * n[0]), v - k * n[1]]; }
  var o = cae(0, 0), a = cae(1, 0), b = cae(0, 1), giro = 'matrix(' + [a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1]].map(function(v){ return v.toFixed(5); }).join() + ',' + o[0].toFixed(2) + ',' + o[1].toFixed(2) + ')';
  var ux = s > 0 ? W : 0, us = s > 0 ? -1 : 1, hondo = Math.min(1, l / 150), fin = 1 - Math.pow(Math.max(0, Math.min(1, (va - .72) / .28)), 1.5);
  p.dorso.nodo.style.transform = 'translateZ(' + (p.z + .6) + 'px) ' + giro; p.dorso.nodo.style.clipPath = forma(doblada, ux, us);
  p.caida.style.transform = 'translateZ(' + (p.z + .3) + 'px) ' + giro; p.caida.style.clipPath = forma(recorta(marco(-50, -50, W + 50, H + 50), m, n, 1), ux, us); p.caida.style.opacity = (hondo * fin).toFixed(3);
  p.dorso.brillo.style.transform = 'translate(' + (ux + us * m[0]).toFixed(2) + 'px,' + m[1].toFixed(2) + 'px) rotate(' + Math.atan2(n[1], us * n[0]).toFixed(5) + 'rad) scaleX(' + (.12 + .88 * Math.min(1, l / 520)).toFixed(3) + ')'; p.dorso.brillo.style.opacity = (Math.min(1, l / 40) * fin).toFixed(3);
  p.sombra.firstChild.style.transform = 'translate(' + ((s > 0 ? 0 : W) + s * m[0]).toFixed(2) + 'px,' + m[1].toFixed(2) + 'px) rotate(' + Math.atan2(n[1], s * n[0]).toFixed(5) + 'rad) scaleX(' + (.1 + .9 * Math.min(1, l / 420)).toFixed(3) + ')'; p.sombra.firstChild.style.opacity = (hondo * fin).toFixed(3);
}

/* La primera vez que el navegador dibuja papel recortado e inclinado, la gráfica se prepara y da un tirón.
   Se ensaya una vez con una hoja en blanco debajo del libro, donde no se ve. */
var ensayada = false;
function ensaya(){
  if (ensayada || !C.anima() || C.movil()) return; ensayada = true;
  var hojas = [0, 1].map(function(){ var d = nodo('solapa izq'); d.innerHTML = '<article class="hoja izq"></article>'; return d; }), x = { s:1, g:[W, H], z:-8, frente:hojas[0], dorso:{ nodo:hojas[1] }, caida:nodo('caida'), sombra:nodo('hueco-p') }, k = 0;
  x.dorso.brillo = nodo('brillo', nodo('brillos', hojas[1])); nodo('', x.sombra); x.sombra.style.cssText = 'left:50%;z-index:0;transform:translateZ(-8px)'; hojas[0].style.transform = 'translate3d(' + W + 'px,0,-8px)';
  var todo = [hojas[0], x.sombra, x.caida, hojas[1]]; todo.forEach(function(d){ C.libro.insertBefore(d, C.libro.querySelector('.lomo')); });
  var puntos = [[575, 742], [540, 700], [430, 560], [100, 420], [-300, 640], [-560, 760], [-599, 770]];
  (function otro(){
    if (k === puntos.length || !hojas[0].isConnected) { todo.forEach(function(d){ d.remove(); }); return; }
    x.q = puntos[k++].slice(); dobla(x); setTimeout(function(){ requestAnimationFrame(otro); }, k < 5 ? 30 : 160);
  })();
}

/* ---------- Coger, llevar y soltar ---------- */
function coge(s, gy, modo){                     /* gy: a qué altura del borde se agarra */
  if (p || !puede(s)) return false;
  var i = C.pos(), lado = s > 0 ? 'd' : 'i', debajo = s > 0 ? i + 3 : i - 2, cara = s > 0 ? i + 1 : i, d = null;
  if (plano()) { d = solapa(s); if (!d) return false; d.nodo.style.pointerEvents = 'auto'; }
  else if (!Hoja.puede()) return false; else if (!Hoja.tiene(cara)) { Hoja.foto(cara); return false; }
  C.pliego(lado, debajo, true);
  var caja = C.libro.querySelector('.lado-' + lado), lista = C.lista(s > 0 ? i : i > 2 ? i - 2 : 0, s > 0 ? i + 2 : i), pes = cruzan(s);
  p = { s:s, g:[W, gy], q:[W, gy], v:[0, 0], a:[W, gy], modo:modo, dorso:d, frente:caja.querySelector(':scope>.pl:not(.oculta)'), debajo:caja.querySelector(':scope>.pl[data-h="' + debajo + '"]'), lista:lista && lista.raiz, copias:[], va:0, z:0 };
  if (p.lista) p.lista.style.transform = 'translateZ(-9px) rotateY(' + (s > 0 ? '.1' : '-180.1') + 'deg)';   /* la hoja preparada para volar se aparta: ahora por el hueco se ve la siguiente */
  function destapa(){                           /* deja ver la página siguiente, y esconde las pestañas que se van con la hoja */
    if (d || !ligero()) { p.debajo.style.transform = 'translateZ(0)'; p.debajo.style.zIndex = -2; } else p.debajo.style.zIndex = 3;      /* a ras de la de encima, pero detrás; en ligero, por delante, que la de encima ya la pinta la hoja */
    if (pes.length) C.libro.querySelectorAll('.pestanas .pes').forEach(function(t, j){ if (pes.indexOf(j) > -1) t.classList.add('volando'); });
  }
  C.mesa.style.cursor = 'grab';
  if (!d) { var yo = p; p.hoja = Hoja.nueva({ lado:s, cara:cara, dorso:s > 0 ? i + 2 : i - 1, g:p.g, pes:pes, asoma:C.seccion(s > 0 ? i + 2 : i), dom:p.frente }); Hoja.tras(function(){ if (p === yo) destapa(); }); return true; }
  destapa();
  pes.forEach(function(j){ var t = pestana(j, s > 0 ? 'de' : 'iz'); p.copias.push(t); p.frente.appendChild(t); });
  if (!caida) { caida = nodo('caida'); C.libro.insertBefore(caida, C.libro.querySelector('.lomo')); }
  p.caida = caida; p.sombra = caja.querySelector(':scope>.hueco-p'); if (!p.sombra) { p.sombra = nodo('hueco-p', caja); nodo('', p.sombra); }
  p.sombra.style.display = caida.style.display = '';
  return true;
}
function limpia(){                              /* todo como estaba */
  var x = p; p = null; C.cogida = false; cancelAnimationFrame(reloj); reloj = 0; if (!x) return;
  x.debajo.style.transform = x.debajo.style.zIndex = ''; if (x.lista) x.lista.style.transform = ''; if (x.hoja) x.hoja.dom = null; x.frente.style.clipPath = '';
  x.copias.forEach(function(t){ t.remove(); }); C.libro.querySelectorAll('.pestanas .volando').forEach(function(t){ t.classList.remove('volando'); });
  C.libro.classList.remove('plegando'); C.mesa.style.cursor = ''; if (x.dorso) { x.sombra.style.display = x.caida.style.display = 'none'; x.dorso.nodo.classList.remove('cogida'); }
  return x;
}
function vuelve(){ var x = limpia(); if (x && x.hoja) luego(90, function(){ Hoja.quita(x.hoja); }); else if (x) guarda(x.dorso); }
function llega(){                               /* la hoja ya está al otro lado: la de verdad ocupa su sitio debajo y la que ha volado se retira */
  var s = p.s, b = C.pos() + 2 * s, x = limpia();
  solapas[s] = null; C.aterriza(b);
  var ims = Array.prototype.map.call(C.libro.querySelectorAll('.pl:not(.oculta) img'), function(i){ return i.decode ? i.decode().catch(function(){}) : 0; });
  Promise.race([Promise.all(ims), new Promise(function(r){ setTimeout(r, 200); })]).then(function(){ requestAnimationFrame(function(){ if (x.hoja) luego(130, function(){ Hoja.quita(x.hoja); }); else x.dorso.nodo.remove(); }); });
}
function acaba(suave){                          /* sola hasta el otro lado, con un poco de vuelo */
  var arriba = p.g[1] < H / 2 ? 1 : -1, lejos = Math.hypot(p.q[0] + W, p.q[1] - p.g[1]) / (2 * W);
  p.modo = 'acaba'; p.t = 0; p.suave = suave; p.dura = .34 + .50 * lejos; p.de = p.q.slice(); p.c = [(p.q[0] - W) / 2, (p.q[1] + p.g[1]) / 2 + arriba * 170 * lejos];
  C.libro.classList.add('plegando'); C.cogida = false; C.avisa('vuela', { orden:0, total:1, hacia:p.s, dura:p.dura * 1000, toca:suave ? .8 : .65, mano:true }); anda();
}
function anda(){ if (!reloj) { antes = 0; reloj = requestAnimationFrame(cuadro); } }
function cuadro(t){
  reloj = 0; if (!p) return;
  var dt = antes ? Math.min(.034, (t - antes) / 1000) : .016; antes = t;
  if (p.modo === 'acaba') {
    p.t = Math.min(1, p.t + dt / p.dura);
    var k = p.suave ? p.t * p.t * (3 - 2 * p.t) : 1 - Math.pow(1 - p.t, 2.2), z = 1 - k;
    p.q = [0, 1].map(function(e){ return z * z * p.de[e] + 2 * z * k * p.c[e] + k * k * (e ? p.g[1] : -W); });
    dobla(p); if (p.t >= 1) { llega(); return; }
    reloj = requestAnimationFrame(cuadro); return;
  }
  var w = p.modo === 'lleva' ? 30 : p.modo === 'asoma' ? 15 : 13, e = Math.exp(-w * dt), quieta = 0;   /* muelle sin rebote: va detrás del ratón con el peso del papel */
  for (var i = 0; i < 2; i++) { var d = p.q[i] - p.a[i], u = (p.v[i] + w * d) * dt; p.q[i] = p.a[i] + (d + u) * e; p.v[i] = (p.v[i] - w * u) * e; quieta += Math.abs(p.q[i] - p.a[i]) + Math.abs(p.v[i]) * .02; }
  if (quieta < .25) { if (p.modo === 'vuelve') { vuelve(); return; } p.q = p.a.slice(); p.v = [0, 0]; dobla(p); return; }
  dobla(p); reloj = requestAnimationFrame(cuadro);
}

/* ---------- Ratón y dedo ---------- */
function sitio(e){                              /* dónde está el puntero, en medidas de hoja */
  var r = C.libro.getBoundingClientRect(), k = r.width / (2 * W), X = (e.clientX - r.left) / k - W, s = X < 0 ? -1 : 1;
  return { s:s, x:X * s, y:(e.clientY - r.top) / k };
}
function visto(m, s){ return [m.s === s ? m.x : -m.x, m.y]; }                 /* el mismo punto, medido desde el lado s */
function esquina(m){ var y = m.y < H / 2 ? 0 : H, d = Math.hypot(W - m.x, y - m.y); return m.x < W + 14 && m.y > -16 && m.y < H + 16 && d < 118 ? { y:y, d:d } : null; }
function tocable(t){ return !!(t && t.closest && t.closest('a,button,input,.pes')); }
function asoma(m, q){                           /* la punta va hacia el ratón, pero solo un poco */
  var dx = Math.max(17, W - m.x), dy = Math.max(17, Math.abs(q.y - m.y)), l = Math.hypot(dx, dy), t = Math.min(l, 56) / l;
  p.a = [W - dx * t, q.y + (q.y ? -1 : 1) * dy * t]; anda();
}
function mueve(e){
  if (!C) return;
  if (p && p.modo === 'lleva') {
    if (e.pointerId !== p.id) return;
    var v = visto(sitio(e), p.s), ds = e.timeStamp - p.ts, k = Math.min(1, Math.hypot(v[0] - p.m0[0], v[1] - p.m0[1]) / 160);
    if (ds > 0) { p.vx = (p.vx || 0) * .6 + (v[0] - p.mx) / ds * .4; p.mx = v[0]; p.ts = e.timeStamp; }
    if (!p.lejos && Math.hypot(v[0] - p.m0[0], v[1] - p.m0[1]) > 5) { p.lejos = true; C.libro.classList.add('plegando'); C.avisa('roce'); }
    p.a = [v[0] + p.resto[0] * (1 - k), v[1] + p.resto[1] * (1 - k)]; anda(); return;
  }
  if (e.pointerType === 'touch' || p && p.modo === 'acaba') return;
  var m = sitio(e), q = esquina(m), libre = !tocable(e.target) && !document.querySelector('dialog[open]');
  if (p && (!q || !libre || m.s !== p.s || q.y !== p.g[1])) { p.modo = 'vuelve'; p.a = p.g.slice(); anda(); }
  else if (q && libre) { if (p) p.modo = 'asoma'; if (p || coge(m.s, q.y, 'asoma')) asoma(m, q); }
}
function borde(m){ return m.x > W - 34 && m.x < W + 6 && m.y > 0 && m.y < H; }
function baja(e){
  if (!C || e.button || !e.isPrimary || document.querySelector('dialog[open]') || tocable(e.target) || p && p.modo === 'acaba') return;
  var m = sitio(e), q = esquina(m), cerca = q && q.d < 84 && !(e.target.closest && e.target.closest('.dib') && !borde(m));
  if (!cerca && !borde(m)) return;
  if (p && (p.s !== m.s || p.g[1] !== (q ? q.y : -1))) vuelve();
  if (!p && !coge(m.s, cerca ? q.y : Math.max(0, Math.min(H, m.y)), 'lleva')) {
    if (!plano() && Hoja.puede() && puede(m.s) && pulsa !== e) { pulsa = e; Hoja.foto(m.s > 0 ? C.pos() + 1 : C.pos()).then(function(){ if (pulsa === e) baja(e); }, function(){}); }     /* aún no está su foto: en cuanto esté */
    return;
  }
  p.modo = 'lleva'; p.id = e.pointerId; p.lejos = false; p.punta = !!cerca; p.m0 = [m.x, m.y]; p.mx = m.x; p.ts = p.t0 = e.timeStamp; p.vx = 0; p.resto = cerca ? [p.q[0] - m.x, p.q[1] - m.y] : [W - m.x, 0]; p.a = [m.x + p.resto[0], m.y + p.resto[1]];
  C.cogida = true; C.mesa.style.cursor = 'grabbing'; if (p.dorso) p.dorso.nodo.classList.add('cogida'); try { C.mesa.setPointerCapture(e.pointerId); } catch (x) {}
}
function sube(e){
  pulsa = null; if (!p || p.modo !== 'lleva' || e.pointerId !== p.id) return;
  if (e.timeStamp - p.ts > 90) p.vx = 0;          /* se paró antes de soltarla */
  var hecho = e.type === 'pointerup' && (p.lejos ? p.vx < -.7 || p.va > .3 && p.vx < .5 : e.timeStamp - p.t0 < 500), s = p.s;
  C.cogida = e.pointerType === 'touch'; setTimeout(function(){ if (!p || p.modo !== 'lleva') C.cogida = false; }, 0);
  C.mesa.style.cursor = ''; if (p.dorso) p.dorso.nodo.classList.remove('cogida');
  if (hecho && !p.lejos && !p.punta) { vuelve(); C.paso(s); return; }     /* un toque en el borde: pasa la hoja como siempre */
  if (hecho) acaba(!p.lejos); else { p.modo = 'vuelve'; p.a = p.g.slice(); anda(); }
}
function empieza(){
  if (C) return; C = window.Cuaderno; W = C.AP; H = C.AL;
  C.freno = function(){ if (p) { if (p.modo === 'acaba') llega(); else vuelve(); } };
  document.addEventListener('pointermove', mueve); C.mesa.addEventListener('pointerdown', baja); C.mesa.addEventListener('pointerup', sube); C.mesa.addEventListener('pointercancel', sube);
  C.mesa.addEventListener('mousedown', function(e){ if (p && p.modo === 'lleva') e.preventDefault(); });   /* que no se ponga a seleccionar texto */
  document.documentElement.addEventListener('pointerleave', function(){ if (p && p.modo === 'asoma') { p.modo = 'vuelve'; p.a = p.g.slice(); anda(); } });
}
var asas = [];                                 /* los bordes por donde se coge la hoja: solo sirven para que el cursor sea una mano */
document.addEventListener('cuaderno-monta', function(){
  empieza(); p = null; C.cogida = false; cancelAnimationFrame(reloj); reloj = 0; solapas = {}; caida = null;
  asas = C.movil() ? [] : ['d', 'i'].map(function(l){ return nodo('asa ' + l, C.libro); });
});
document.addEventListener('cuaderno-quieto', function(){ asas.forEach(function(a, k){ a.hidden = !puede(k ? -1 : 1); }); });
document.addEventListener('cuaderno-vuela', function(e){ if (p && !e.detail.mano) vuelve(); });
document.addEventListener('cuaderno-ocioso', function(){ if (C && !p && plano()) { ensaya(); [1, -1].forEach(solapa); } });
window.Pliegue = { estado:function(){ return p && { modo:p.modo, s:p.s, q:p.q.slice(), va:p.va }; } };
})();
