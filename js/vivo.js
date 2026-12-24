/* Dibujos con algo de vida: velas que parpadean, diablillos que aletean, chispas en las varitas.
   Encima del dibujo quieto se pone una capa con sus piezas sueltas (js/vida.js dice cuáles y dónde) y las mueve el CSS.
   Solo en las hojas que se están leyendo y con el libro en reposo; las hojas que vuelan llevan el dibujo normal. */
(function(){
'use strict';
var C, puestos = [], reloj, turno = 0;
function pieza(clase, x, y, w, h, extra){ var d = document.createElement('i'); d.className = clase; d.style.cssText = 'left:' + x + '%;top:' + y + '%;width:' + w + '%;' + (h === null ? 'aspect-ratio:1;' : 'height:' + h + '%;') + (extra || ''); return d; }
function lamina(d, n, c){ d.style.backgroundImage = 'url(img/' + (c === 1 ? 'dib/' : 'vivo/') + n + '.webp)'; if (c !== 1) { d.style.backgroundSize = c[0] + '% ' + c[1] + '%'; d.style.backgroundPosition = c[2] + '% ' + c[3] + '%'; } return d; }
function ritmo(o){ return '--d:' + (o.d || 2) + 's;--r:' + (o.r ? -o.r : 0) + 's;'; }
function azar(a, b){ return a + Math.random() * (b - a); }

function viva(n, W, H){                         /* la capa entera de un dibujo de W x H píxeles */
  var v = VIDA[n], capa = document.createElement('div'), todo = capa; capa.className = 'vivo'; capa.setAttribute('aria-hidden', 'true');
  (v.p || []).forEach(function(p){ if (p[0] === 'todo') { todo = pieza('v-' + p[1], 0, 0, 100, 100, '--d:' + p[3] + 's;--a:' + p[2] + ';'); capa.appendChild(todo); } });
  if (v.b) todo.appendChild(lamina(pieza('v-base', 0, 0, 100, 100), n, v.b));
  (v.p || []).forEach(function(p){
    var t = p[0], c = p[1], o = p[2] || {}, i, e;
    if (t === 'todo') return;
    if (t === 'res' || t === 'estrella') { todo.appendChild(pieza('v-' + t, c[0], c[1], c[2] * (t === 'res' ? 2 : 1), null, ritmo(o))); return; }
    if (t === 'arena') { todo.appendChild(pieza('v-arena', c[0], c[1], c[2], c[3])); return; }
    if (t === 'onda') { todo.appendChild(pieza('v-onda', c[0] - c[2], c[1] - c[3], c[2] * 2, c[3] * 2, ritmo(o) + (o.c ? 'color:' + o.c : ''))); return; }
    if (t === 'pavesa' || t === 'burbujas') {   /* chispas del fuego y burbujas: suben desde el fondo de su zona */
      for (i = 0; i < o.n; i++) { var s = t === 'pavesa' ? azar(1, 2) : azar(1.6, 4.4), dura = t === 'pavesa' ? azar(1.6, 3.4) : o.d * azar(.8, 1.5); todo.appendChild(pieza('v-' + t, t === 'pavesa' ? c[0] - c[2] / 2 + azar(0, c[2]) : c[0] + azar(0, c[2]), t === 'pavesa' ? c[1] + c[3] / 2 : c[1], s, null, '--d:' + dura.toFixed(2) + 's;--r:-' + azar(0, 4).toFixed(2) + 's;--x:' + azar(-9, 9).toFixed(1) + 'px;--y:' + (-(c[3] / 100 * H) * azar(.8, 1)).toFixed(1) + 'px')); }
      return;
    }
    o = p[4]; var caja = p[2], eje = p[3], est = ritmo(o) + 'transform-origin:' + eje[0] + '% ' + eje[1] + '%;';
    if (o.a !== undefined) est += t === 'cae' ? '--x:' + (o.a[0] / 100 * W).toFixed(1) + 'px;--y:' + (o.a[1] / 100 * H).toFixed(1) + 'px;' : t === 'gotea' ? '--y:' + (o.a / 100 * H).toFixed(1) + 'px;' : t === 'revolotea' ? '' : '--a:' + o.a + ';';
    if (t === 'revolotea') est += '--a:' + ((o.a || 1.4) / 100 * W).toFixed(2) + 'px;'; if (o.g) est += '--g:' + o.g + 'deg;'; if (o.e) est += '--e:' + o.e + ';';
    for (i = 0; i < (t === 'humo' || t === 'cae' ? 2 : 1); i++) {             /* humo y agua: dos copias que se turnan */
      e = lamina(pieza('v-' + t, caja[0], caja[1], caja[2], caja[3], est + (i ? '--r:' + -o.d / 2 + 's;' : '')), n, c);
      if (o.v) { var fuera = pieza('v-vaga', caja[0], caja[1], caja[2], caja[3], '--d:' + o.v[1] + 's;--a:' + (o.v[0] / 100 * W).toFixed(1) + 'px;'); e.style.cssText += 'left:0;top:0;width:100%;height:100%'; fuera.appendChild(e); e = fuera; }
      todo.appendChild(e);
    }
  });
  (v.e || []).forEach(function(s){ todo.appendChild(pieza('v-chispa', s[0], s[1], s[2] * 1.7, null, '--d:' + azar(3, 6.5).toFixed(2) + 's;--r:-' + azar(0, 6).toFixed(2) + 's;')); });
  return capa;
}
function nombre(img){ var m = /dib\/([\w-]+)\.webp/.exec(img.getAttribute('src') || ''); return m && window.VIDA && VIDA[m[1]] ? m[1] : null; }
function anima(img, caja){                      /* la capa va dentro de la caja de la hoja, justo encima del dibujo */
  var n = nombre(img); if (!n || img.dataset.vivo) return;
  var c = caja.getBoundingClientRect(), k = c.width / caja.offsetWidth || 1, r = img.getBoundingClientRect(), m = MEDIDAS[n], w = r.width / k, h = r.height / k, e = Math.min(w / m[0], h / m[1]), W = m[0] * e, H = m[1] * e; if (W < 20) return;
  var capa = viva(n, W, H), x = (r.left - c.left) / k - caja.clientLeft + caja.scrollLeft + (w - W) / 2, y = (r.top - c.top) / k - caja.clientTop + caja.scrollTop + (h - H) / 2, z = { img:img, capa:capa, n:n }, v = VIDA[n];
  capa.style.cssText = 'left:' + x.toFixed(2) + 'px;top:' + y.toFixed(2) + 'px;width:' + W.toFixed(2) + 'px;height:' + H.toFixed(2) + 'px'; img.dataset.vivo = 1; puestos.push(z);
  function pon(){ if (puestos.indexOf(z) < 0) return; caja.appendChild(capa); if (v.b) z.reloj = setTimeout(function(){ img.style.opacity = 0; }, 420); }   /* aparece poco a poco y entonces se esconde el quieto */
  if (v.s) { var i = new Image(); i.src = 'img/vivo/' + n + '.webp'; (i.decode ? i.decode() : Promise.resolve()).then(pon, function(){ quita(z); }); } else pon();
}
function quita(z){ clearTimeout(z.reloj); z.capa.remove(); z.img.style.opacity = ''; delete z.img.dataset.vivo; var i = puestos.indexOf(z); if (i > -1) puestos.splice(i, 1); }
function repasa(){                              /* fuera las de hojas que ya no se ven; dentro las de las que sí */
  if (!C || !C.quieto()) return;
  puestos.slice().forEach(function(z){ if (!z.img.isConnected || z.img.closest('.oculta')) quita(z); });
  if (!C.anima()) return;
  var t = ++turno, cola = Array.prototype.slice.call(C.libro.querySelectorAll('.pl:not(.oculta) .caja img.dib')); (function sigue(){ if (t !== turno || !C.quieto()) return; var i = cola.shift(); if (!i) return; if (i.isConnected) anima(i, i.closest('.caja')); setTimeout(sigue, 16); })();
}
document.addEventListener('cuaderno-monta', function(){ C = window.Cuaderno; puestos.slice().forEach(quita); });
document.addEventListener('cuaderno-quieto', function(){ clearTimeout(reloj); reloj = setTimeout(repasa, 160); });
document.addEventListener('cuaderno-vuela', function(){ clearTimeout(reloj); turno++; });
window.Vivo = { capa:viva, cuantos:function(){ return puestos.length; } };
})();
