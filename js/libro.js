/* Motor del cuaderno: reparte cada lección en hojas y las pasa. */
(function(){
'use strict';
var AP = 600, AL = 770;                       /* tamaño de una hoja en escritorio; luego se escala entera */
var $ = function(id){ return document.getElementById(id); };
var mesa = $('mesa'), libro = $('libro'), hojas = [], pos = 0, movil = false;
/* Las demás piezas (js/*.js) no tocan el motor: escuchan estos avisos y usan window.Cuaderno.
   monta: el libro se ha rehecho · quieto: no hay ninguna hoja en el aire · vuela: despega una hoja · ocioso: rato muerto para preparar cosas */
function avisa(que, datos){ document.dispatchEvent(new CustomEvent('cuaderno-' + que, { detail:datos || {} })); }

/* ---------- Cintas de título, una por color ---------- */
function mezcla(hex, con, p){
  var a = parseInt(hex.slice(1), 16), b = parseInt(con.slice(1), 16), s = '#';
  [16, 8, 0].forEach(function(d){ var v = Math.round((a >> d & 255) * p + (b >> d & 255) * (1 - p)); s += (v < 16 ? '0' : '') + v.toString(16); });
  return s;
}
function cinta(color, claro){                   /* claro: tono propio para los colores fríos, que sobre el papel salen grises */
  var f = claro || mezcla(color, '#f5dfb4', .30), o = claro ? mezcla(color, claro, .42) : mezcla(color, '#c9a468', .42), t = '#3a2114';
  return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="60"><g stroke="' + t + '" stroke-width="1.500" stroke-linejoin="round"><path d="M34 13L3 17L14 35L2 55L34 52Z" fill="' + o + '"/><path d="M366 13L397 17L386 35L398 55L366 52Z" fill="' + o + '"/><path d="M22 46L34 52V44Z" fill="' + t + '"/><path d="M378 46L366 52V44Z" fill="' + t + '"/><path d="M22 6C90 3 150 7 200 5S330 3 378 6L379 45C320 48 250 44 200 46S80 48 21 45Z" fill="' + f + '"/></g><path d="M28 10C120 7 260 10 372 9" stroke="#fff6de" stroke-width="2" opacity=".5" fill="none"/><path d="M28 41C120 43 260 40 372 41" stroke="' + o + '" stroke-width="3" opacity=".55" fill="none"/></svg>') + '")';
}
(function(){
  var s = document.createElement('style');
  s.textContent = CUADERNO.map(function(a){ return '.a-' + a.id + '{--acc:' + a.color + ';--cinta:' + cinta(a.color, a.cinta) + '}'; }).join('') + ':root{--cinta:' + cinta('#8c1f2b') + '}';
  document.head.appendChild(s);
})();

/* ---------- Trozos de página ---------- */
function idLec(a, l){ return a.id + '-' + l.n; }
function cabecera(a, l){
  return '<header class="cab"><img class="dib esc" src="img/dib/escudo.webp" width="' + MEDIDAS.escudo[0] + '" height="' + MEDIDAS.escudo[1] + '" alt="Escudo de Gryffindor" draggable="false"><div><h2' + (a.nombre.length > 24 ? ' class="largo"' : '') + '>' + a.nombre + '</h2><p class="autor">Hogwarts · Gryffindor</p></div></header>' +
    '<p class="lec"><span>Lección ' + l.n + ' · ' + l.titulo + '</span></p>';
}
function titulo(t){ return '<h3 class="' + (t.menor ? 'menor' : '') + (t.mas ? ' con-sello' : '') + '"><span>' + t.t + '</span>' + (t.mas ? SELLO : '') + '</h3>'; }
var aparte = document.implementation.createHTMLDocument('');   /* documento inerte: leer HTML aquí no descarga los dibujos */
function hueca(h){                              /* mismas medidas, sin descargar: siluetas vacías en lugar de dibujos */
  return h.replace(/src="img\/[^"]+" width="(\d+)" height="(\d+)"/g, 'src="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27$1%27 height=%27$2%27/%3E" width="$1" height="$2"').replace(/href="img\/[^"]+"/g, '');
}
function bloques(t){                            /* parte un tema en bloques que no se cortan */
  var c = aparte.createElement('div'), r = [], aMano = !!t.mano; c.innerHTML = t.h;
  Array.prototype.forEach.call(c.children, function(e){
    if (/^(UL|OL)$/.test(e.tagName) && !e.classList.contains('junto')) {
      Array.prototype.forEach.call(e.children, function(li, i){
        r.push({ h:'<' + e.tagName + (e.className ? ' class="' + e.className + '"' : '') + (e.tagName === 'OL' ? ' start="' + (i + 1) + '" style="counter-reset:n ' + i + '"' : '') + '>' + li.outerHTML + '</' + e.tagName + '>', lista:i > 0 });
      });
    } else r.push({ h:e.outerHTML, pega:e.classList.contains('sub') || /:$/.test(e.textContent.trim()) });
  });
  r.forEach(function(b){ if (aMano) b.h = '<div class="mano">' + b.h + '</div>'; });
  return r;
}
function envuelve(b){ return '<div class="b' + (b.tit ? ' tit' : b.lista ? ' lista' : '') + '">' + b.h + '</div>'; }

/* ---------- Reparto en hojas ---------- */
var sonda = document.createElement('div'); sonda.className = 'sonda'; sonda.setAttribute('aria-hidden', 'true'); document.body.appendChild(sonda);

function reparte(a, l){
  var bs = [{ h:cabecera(a, l), tema:0, cab:true }];
  l.temas.forEach(function(t, k){
    bs.push({ h:titulo(t), tit:true, tema:k });
    bloques(t).forEach(function(b){ b.tema = k; bs.push(b); });
  });
  if (movil) {                                  /* en el móvil no se parte ningún tema: van juntos los que caben y el largo se desplaza */
    sonda.innerHTML = '<article class="hoja a-' + a.id + '" style="width:' + libro.clientWidth + 'px;height:' + libro.clientHeight + 'px"><div class="caja">' + hueca(bs.map(envuelve).join('')) + '</div><footer><b>0</b></footer></article>';
    var cm = sonda.querySelector('.caja'), cabe = cm.clientHeight - 32, r = [], lleno = Infinity;
    Array.prototype.forEach.call(cm.children, function(e, i){ bs[i].al = e.offsetHeight; });
    sonda.innerHTML = '';
    l.temas.forEach(function(t, k){
      var g = bs.filter(function(b){ return b.tema === k; }), u = g.reduce(function(s, b){ return s + b.al; }, 0);
      if (lleno + u + 12 <= cabe) { r[r.length - 1].bs = r[r.length - 1].bs.concat(g); lleno += u + 12; } else { r.push({ tema:k, bs:g }); lleno = u; }
    });
    return r;
  }
  sonda.innerHTML = '<article class="hoja a-' + a.id + '" style="width:' + AP + 'px;height:' + AL + 'px"><div class="caja">' + hueca(bs.map(envuelve).join('')) + '</div></article>';
  var caja = sonda.querySelector('.caja'), alto = caja.clientHeight, n = bs.length;
  Array.prototype.forEach.call(caja.children, function(e, i){ bs[i].al = e.offsetHeight; });
  sonda.innerHTML = '';
  /* mejor[p][j]: coste mínimo de colocar los bloques 0..j-1 en p hojas */
  var MAX = 40, mejor = [[0]], de = [[0]], hasta = [0]; bs.forEach(function(b, k){ hasta[k + 1] = hasta[k] + b.al; });
  function coste(i, j, fin){
    var u = hasta[j] - hasta[i];
    var hueco = Math.max(0, alto - u) / alto, c = fin ? hueco * hueco * 1.3 : hueco * hueco * 4;
    if (u > alto) c += .1;
    if (j < n && bs[j].lista) c += (bs[j + 1] && bs[j + 1].lista ? 0 : .14) + (bs[j - 1].lista ? 0 : .12);   /* que no quede un punto suelto a un lado */
    if (j < n && !bs[j].tit && !bs[j].lista && (!bs[j + 1] || bs[j + 1].tit)) c += .16;   /* ni el último párrafo de un tema solo en la hoja siguiente */
    if (j < n) { if (bs[j - 1].tit || bs[j - 1].cab || bs[j - 1].pega) return Infinity; if (!bs[j].tit) c += (bs[j].lista ? .12 : .07) + (bs[j - 2] && bs[j - 2].tit ? .15 : 0); }
    return c;
  }
  var elegido = 0, total = Infinity;
  for (var p = 1; p <= Math.min(MAX, n); p++) {
    mejor[p] = []; de[p] = [];
    for (var j = 1; j <= n; j++) {
      mejor[p][j] = Infinity;
      for (var i = j - 1; i >= 0; i--) {
        if (hasta[j] - hasta[i] > alto * 1.06) break;   /* si se pasa por poco, la hoja se encoge un pelín */
        if (!(mejor[p - 1][i] < Infinity)) continue;
        var c = coste(i, j, j === n); if (c === Infinity) continue;
        if (mejor[p - 1][i] + c < mejor[p][j]) { mejor[p][j] = mejor[p - 1][i] + c; de[p][j] = i; }
      }
    }
    var t = mejor[p][n] + (p % 2 ? .30 : 0) + p * .12;    /* mejor un número par: cada lección abre a la izquierda */
    if (t < total) { total = t; elegido = p; }
  }
  if (!elegido) { console.error('No cabe en una hoja:', idLec(a, l), bs.filter(function(b){ return b.al > alto; }).map(function(b){ return b.al + 'px ' + b.h.replace(/<[^>]+>/g, '').slice(0, 60); })); return [{ tema:0, bs:bs, mal:true }]; }
  var cortes = [n], q = n; for (p = elegido; p > 0; p--) { q = de[p][q]; cortes.unshift(q); }
  return cortes.slice(0, -1).map(function(i, k){
    var g = bs.slice(i, cortes[k + 1]), u = g.reduce(function(s, b){ return s + b.al; }, 0), prim = g.find(function(b){ return b.tit; });
    return { tema:g[0].cab ? 0 : prim && g[0].tit ? g[0].tema : g[0].tema, bs:g, libre:alto - u, zoom:u > alto ? Math.floor(alto / u * 1000) / 1000 : 1 };
  });
}

function compone(){                             /* todo el cuaderno: [{html, clase, id, ...}] */
  hojas = [{ tipo:'portada', id:'portada' }, { tipo:'exlibris', id:'exlibris' }, { tipo:'indice', id:'indice' }];
  CUADERNO.forEach(function(a){
    a.lecciones.forEach(function(l){
      if (!movil && hojas.length % 2 === 0) hojas.push({ tipo:'lamina', a:a, l:l, id:idLec(a, l) + '-0' });
      l.hoja = hojas.length;
      var pag = reparte(a, l), ad = movil ? [] : (l.adornos || []).slice();
      pag.forEach(function(p, k){ if (p.libre > 185 && k < pag.length - 1 && ad.length) p.adorno = ad.shift(); });   /* un dibujo en las hojas que quedan muy vacías */
      pag.forEach(function(p, k){ hojas.push({ tipo:'texto', a:a, l:l, p:p, ult:k === pag.length - 1, solo:!!(pag.length % 2), id:idLec(a, l) + (k ? '-' + (p.tema + 1) + (p.bs.some(function(b){ return b.tit && b.tema === p.tema; }) ? '' : 'b') : '') }); });
      if (!movil && pag.length % 2) hojas.push({ tipo:'cierre', a:a, l:l, id:idLec(a, l) + '-fin' });
    });
  });
  hojas.push({ tipo:'hechizos', id:'hechizos' }, { tipo:'creditos', id:'creditos' });
  var usados = {}; hojas.forEach(function(h){ while (usados[h.id]) h.id += 'b'; usados[h.id] = 1; });   /* un tema largo ocupa varias hojas: la del título lleva el enlace limpio y las que siguen, una «b» */
}

function destino(x){                            /* del título del apartado a su enlace: se pueden añadir apartados sin tocar la lista */
  var m = x[2].split('-'), l = CUADERNO.find(function(a){ return a.id === m[0]; }).lecciones.find(function(l){ return l.n === +m[1]; });
  return x[2] + '-' + (l.temas.findIndex(function(t){ return t.t === x[3]; }) + 1);
}
function interior(h){
  if (h.tipo === 'exlibris') return '<div class="caja centro ex">' + dib('castillo-luna', movil ? 236 : 356, 'El castillo de noche') + '<p class="nombre">Apuntes de clase</p><p class="p2">Colegio Hogwarts de Magia y Hechicería</p>' + dib('escudo', movil ? 90 : 104, 'Escudo de Gryffindor') + '<p class="lema">Valor · Osadía · Nobleza</p><p class="aclara">Los temas con el sello ' + SELLO + ' van más allá de lo que se ha dado en clase.</p><p class="aclara">' + (movil ? 'Desliza el dedo para pasar de hoja' : 'Coge la hoja por una esquina para pasarla') + ', toca un dibujo para verlo en grande y entra en «Examen» para ver cuánto te has aprendido.</p><p class="modo">Animaciones <button type="button" data-anima aria-pressed="' + anima + '">' + (anima ? 'encendidas' : 'apagadas') + '</button></p></div>';
  if (h.tipo === 'indice') return '<div class="caja ind"><h2>Índice</h2>' + CUADERNO.map(function(a){
    return '<section class="a-' + a.id + '"><h4><a href="#' + idLec(a, a.lecciones[0]) + '">' + a.nombre + '</a></h4><ol>' + a.lecciones.map(function(l){ return '<li><a href="#' + idLec(a, l) + '"><span class="n">' + l.n + '.</span><span class="t">' + l.titulo + '</span><i></i><span class="pg">' + l.hoja + '</span></a></li>'; }).join('') + '</ol></section>'; }).join('') + '</div>';
  if (h.tipo === 'hechizos') return '<div class="caja hech"><h2>Hechizos estudiados</h2><ul>' + HECHIZOS.map(function(x){ return '<li><a href="#' + destino(x) + '"><strong>' + x[0] + '</strong><span>' + x[1] + '</span></a></li>'; }).join('') + '</ul>' + (HECHIZOS.length < 12 ? dib('varita-chispa', 96, 'Una varita que chispea') : '') + '</div>';
  if (h.tipo === 'creditos') return '<div class="caja centro cred">' + dib('chimenea', movil ? 270 : 390, 'La chimenea de la sala común') + '<p>Sala común de Gryffindor</p><p class="peq">Parte de los datos, y los papelitos de «Dato extra», están resumidos del <a href="https://spoty1274-commits.github.io/libro-hogwarts/" target="_blank" rel="noopener">Libro de clases de Hogwarts</a>. Los temas con el sello ' + SELLO + ' salen de los libros de Harry Potter y de la ciencia y la historia muggles.</p><p class="peq">Página de aficionados, sin relación con Warner Bros. ni con J. K. Rowling. La música y la voz del principio pertenecen a sus autores.</p></div>';
  if (h.tipo === 'lamina' || h.tipo === 'cierre') return '<div class="caja centro lam">' + dib(h.l.cierre, movil ? 240 : 360, '') + '</div>';
  var bs = h.p.bs, s = h.p.libre || 0, hueco = movil ? 12 : 0, aire = 0, fin = '';
  if (!movil && s > 0) {
    var tits = bs.filter(function(b, i){ return i && b.tit; }).length, sueltos = bs.filter(function(b){ return !b.tit && !b.lista; }).length;
    if (h.ult && !h.solo && s > 190) { var al = Math.min(s - 60, 250), m = MEDIDAS[h.l.cierre], an = Math.min(al * m[0] / m[1], 420); fin = '<div class="remate">' + dib(h.l.cierre, Math.round(an), '') + '</div>'; s -= an * m[1] / m[0] + 20; }
    if (h.p.adorno) { var mo = MEDIDAS[h.p.adorno], ao = Math.min((s - 40) * mo[0] / mo[1], 210 * mo[0] / mo[1], 300); fin = '<div class="remate">' + dib(h.p.adorno, Math.round(ao), '') + '</div>'; s -= ao * mo[1] / mo[0] + 20; }
    hueco = Math.max(0, Math.min(tits ? s / (tits + .6) : 0, 34)); aire = Math.max(0, Math.min((s - hueco * tits - 14) / (sueltos + tits * .5 + 1), 13));
  }
  return '<div class="caja" style="--mas:' + hueco.toFixed(1) + 'px;--aire:' + aire.toFixed(1) + 'px">' + (h.p.zoom < 1 ? '<div style="zoom:' + h.p.zoom + '">' : '') + bs.map(envuelve).join('') + (h.p.zoom < 1 ? '</div>' : '') + fin + '</div>';
}
function pinta(i, lado){
  var h = hojas[i]; if (!h) return '';
  if (h.tipo === 'portada') return '<button type="button" class="tapa" data-ir="1" aria-label="Abrir el cuaderno"><span class="t1">Cuaderno<br>de Apuntes</span><span class="t2">Gryffindor</span><span class="t3">Hogwarts</span><span class="abre">Abrir el cuaderno</span></button>';
  var pie = h.a && (h.tipo === 'texto') ? h.a.corto + ' · Lección ' + h.l.n : '';
  return '<article class="hoja ' + lado + ' t-' + h.tipo + (h.a ? ' a-' + h.a.id : '') + '">' + interior(h) + '<footer><span>' + pie + '</span><b>' + i + '</b></footer></article>';
}

/* ---------- Montaje ---------- */
function izq(i){ return i % 2 ? i : i - 1; }      /* 0 = portada; después, pliegos (1,2) (3,4)… */
function ligero(){ return !!window.Hoja && Hoja.ligero(); }       /* navegador sin gráfica: el cuaderno va en plano, sin capas en 3D (js/hoja.js) */
var lugar = { x:0, y:0, e:1 };                    /* dónde cae el lomo del libro abierto, y a qué escala */
function mide(){
  var w = innerWidth, antes = movil; movil = w <= 820 || (w < 1000 && innerHeight > w);
  document.body.classList.toggle('movil', movil);
  if (!movil) {
    var W = mesa.clientWidth, H = mesa.clientHeight, e = Math.min((W - 30) / (AP * 2 + 118), (H - 16) / (AL + 46), 1.9), d = window.devicePixelRatio || 1, r = mesa.getBoundingClientRect();
    if (ligero()) {                             /* a puntos enteros de la pantalla: la página y su foto tienen que caer en el mismo sitio */
      e = Math.floor(AP * e * d) / (AP * d); lugar = { x:Math.round((r.left + W / 2) * d) / d, y:Math.round((r.top + (H - AL * e) / 2) * d) / d, e:e, h:(Math.round(AL * e * d) - .03) / (e * d) };
      libro.style.cssText = 'width:' + AP * 2 + 'px;height:' + lugar.h.toFixed(4) + 'px;left:0;top:0;transform-origin:0 0;transform:translate(' + (lugar.x - r.left - AP * e) + 'px,' + (lugar.y - r.top) + 'px) scale(' + e.toFixed(8) + ')';
    } else libro.style.cssText = 'width:' + AP * 2 + 'px;height:' + AL + 'px;transform:translate(-50%,-50%) scale(' + e.toFixed(4) + ')';
  } else libro.style.cssText = '';
  return antes !== movil;
}
function encaja(){ mide(); Object.keys(listas).forEach(function(k){ listas[k].raiz.remove(); delete listas[k]; }); espera(); }     /* ha cambiado la manera de pintar: se recoloca y se tira lo que hubiese preparado */
function sitio(){ if (!movil) return lugar; var r = libro.getBoundingClientRect(); return { x:r.left, y:r.top, e:1 }; }
function seccion(i){ var h = hojas[i] || {}; return h.a ? CUADERNO.indexOf(h.a) : i >= hojas.length - 2 ? CUADERNO.length : -1; }
function rotulo(a){ return '<span' + (a.corto.length > 14 ? ' class="largo"' : '') + '>' + a.corto + '</span>'; }
function monta(){                               /* lo que no cambia al pasar hojas: tapas, cantos y pestañas */
  libro.className = '';
  libro.innerHTML = movil ? '<div class="lado-d"></div>' : '<div class="cuero i"></div><div class="cuero d"></div><nav class="pestanas" aria-label="Asignaturas">' + CUADERNO.map(function(a, j){
    return '<button type="button" class="pes a-' + a.id + ' de" style="top:' + (14 + j * 107) + 'px" data-id="' + idLec(a, a.lecciones[0]) + '">' + rotulo(a) + '</button>'; }).join('') +
    '</nav><div class="canto i"></div><div class="canto d"></div><div class="lado-i"></div><div class="lado-d"></div><div class="lomo"></div><div class="cinta"></div>';
  $('pesm').innerHTML = movil ? CUADERNO.map(function(a){ return '<button type="button" class="a-' + a.id + '" data-id="' + idLec(a, a.lecciones[0]) + '" aria-label="' + a.nombre + '"><span>' + a.breve + '</span><span>' + a.corto + '</span></button>'; }).join('') : '';
}
function viste(){
  if (!movil) {
    libro.classList.toggle('cerrado', pos === 0 && !saldran.length);     /* al cerrarlo de golpe, primero vuelven las hojas y luego la tapa */
    var f = pos / hojas.length; libro.querySelector('.canto.i').style.transform = 'scaleX(' + (.31 + .69 * f).toFixed(3) + ')'; libro.querySelector('.canto.d').style.transform = 'scaleX(' + (1 - .69 * f).toFixed(3) + ')';
    var k = seccion(pos), k0 = aire.length ? seccion(aire[0].x) : k, k1 = aire.length ? ultima().y : pos; k1 = seccion(k1);
    libro.querySelectorAll('.pestanas .pes').forEach(function(p, j){
      var v = j > k0 && j <= k1, iz = v ? j <= k : j <= k0;                 /* v: esa va pegada a una hoja que está en el aire */
      p.classList.toggle('iz', iz); p.classList.toggle('de', !iz); p.classList.toggle('on', j === k); p.classList.toggle('volando', v);
      if (j === k) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current');
    });
  }
  else $('pesm').querySelectorAll('button').forEach(function(p, j){ var on = j === seccion(pos); p.classList.toggle('on', on); if (on) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current'); });
  if (!aire.length && !restos.length) libro.querySelectorAll('.pl').forEach(function(w){ var o = w.classList.contains('oculta'); if (w.inert !== o) w.inert = o; });   /* solo en reposo: cambiarlo obliga a recalcular la página entera */
  libro.classList.toggle('pasando', aire.length + restos.length > 0); libro.classList.toggle('tapado', movil && pos === 0 && !aire.length && !restos.length);
  libro.classList.toggle('abriendo', aire.concat(restos).some(function(f){ return f.x === 0; }));
  var h = hojas[pos], h2 = movil ? h : hojas[pos + 1] || h;
  $('antes').disabled = pos === 0; $('despues').disabled = pos + (movil ? 1 : 2) >= hojas.length && pos > 0;
  $('indice').disabled = h.tipo === 'indice' || h2.tipo === 'indice' && pos > 0;
  $('cuenta').textContent = pos === 0 ? 'Portada' : movil ? pos + ' / ' + (hojas.length - 1) : 'Páginas ' + pos + ' y ' + (pos + 1);
}

/* Cada página se lee una vez y después se copia. */
var moldes = {};
function pagina(i){
  var t = moldes[i];
  if (!t) { t = moldes[i] = document.createElement('template'); t.innerHTML = i < 0 || i >= hojas.length ? '' : pinta(i, movil || i % 2 === 0 ? 'der' : 'izq'); }
  return document.importNode(t.content, true);
}
function pliego(l, i, oculto){                  /* la página i en el lado l del libro */
  var c = libro.querySelector('.lado-' + l), w = c.querySelector(':scope > .pl[data-h="' + i + '"]');
  if (!w) { w = document.createElement('div'); w.className = 'pl oculta'; w.inert = true; w.dataset.h = i; w.appendChild(pagina(i)); c.insertBefore(w, c.firstChild); }
  if (oculto) return;
  if (l === 'i') c.classList.toggle('vacia', i < 0);      /* con el libro cerrado no hay nada a la izquierda */
  c.querySelectorAll(':scope > .pl').forEach(function(o){
    if (o !== w && !o.classList.contains('oculta')) { o.querySelectorAll('.resp.ver').forEach(function(r){ r.classList.remove('ver'); r.setAttribute('aria-expanded', 'false'); }); if (movil) o.querySelectorAll('.caja').forEach(function(k){ k.scrollTop = 0; }); }
    o.classList.toggle('oculta', o !== w);
  });
}
function bases(){                               /* lo que se ve debajo: a cada lado, lo que dejan al descubierto las hojas que están en el aire */
  var a = aire[0], z = ultima();
  if (movil) return pliego('d', z ? z.y : pos);
  pliego('i', (a ? a.x : pos) || -1); pliego('d', z ? z.y + 1 : pos ? pos + 1 : 0);
}
function quieta(nuevo){
  var l = aire.concat(restos); function fuera(){ l.forEach(function(f){ f.raiz.remove(); f.sombras.forEach(function(d){ d.remove(); }); }); }
  l.forEach(function(f){ f.ans.forEach(function(a){ a.onfinish = null; a.cancel(); }); }); if (nuevo || !ligero()) fuera(); else setTimeout(fuera, 90);     /* en ligero, cuando ya se vean las páginas nuevas */
  aire = []; restos = []; saldran.forEach(function(p){ clearTimeout(p.reloj); }); saldran = [];
  if (nuevo || !libro.firstChild) { listas = {}; moldes = {}; monta(); avisa('monta'); }
  bases(); viste(); espera(); avisa('quieto');
}
function aterriza(b){ pos = b; bases(); viste(); espera(); apunta(); avisa('quieto'); }   /* la hoja la ha pasado otro (js/pliegue.js): solo queda poner las páginas en su sitio */

/* ---------- Trabajo adelantado, en los ratos muertos ---------- */
var luego, turno = 0, pedidas = {}, listas = {};
var ocioso = window.requestIdleCallback ? function(f){ requestIdleCallback(f, { timeout:900 }); } : function(f){ setTimeout(f, 50); };
function espera(){ clearTimeout(luego); luego = setTimeout(prepara, 140); }
function enRatos(cola, vale){                   /* una cosa cada vez, y solo mientras no haya nada más importante que hacer */
  ocioso(function(){ if (!vale() || aire.length || restos.length || saldran.length) return; var r = cola.shift()(), mas = function(){ if (cola.length) enRatos(cola, vale); }; if (r && r.then) r.then(mas, mas); else mas(); });
}
function prepara(){
  var t = ++turno, s = movil ? 1 : 2, va = pos ? pos + s : 1, viene = pos > 1 ? pos - s : pos ? 0 : -1, cola = [], claves = {}, conFotos = papel(), tiras = !window.Hoja || Hoja.no();
  function retrata(x, y, d){ if (conFotos && x > 0 && y < hojas.length) caras(x, y, d, '').forEach(function(i){ cola.push(function(){ return Hoja.foto(i); }); }); }
  if (va < hojas.length) claves[pos + '>' + va] = 1; if (viene > -1) claves[viene + '>' + pos] = 1;
  Object.keys(listas).forEach(function(k){ if (!claves[k] || !tiras && listas[k].x) { listas[k].raiz.remove(); delete listas[k]; } });
  libro.querySelectorAll('.pl.oculta').forEach(function(w){ if (Math.abs(+w.dataset.h - pos) > 4) w.remove(); });
  if (anima) Object.keys(claves).forEach(function(k){
    var x = +k.split('>')[0], y = +k.split('>')[1];
    cola.push(function(){ if (movil) pliego('d', x === pos ? y : x, true); else { pliego('i', x === pos ? y : x || -1, true); pliego('d', x === pos ? y + 1 : x ? x + 1 : 0, true); } });
    if (tiras || !x) cola.push(function(){ if (!listas[k]) listas[k] = fabrica(x, y, ''); }); else retrata(x, y, x === pos ? 1 : -1);
  });
  cola.push(vecinas, function(){ avisa('ocioso'); });
  if (anima) { retrata(va, va + s, 1); retrata(viene - s, viene, -1); }      /* y las siguientes, por si pasa dos seguidas */
  enRatos(cola, function(){ return t === turno; });
}
function vecinas(){                             /* trae por adelantado los dibujos de las hojas de al lado */
  (movil ? [1, -1, 2] : [2, 3, 1, -1, -2, 4, 5]).forEach(function(d){
    var c = aparte.createElement('div'); c.innerHTML = pinta(pos + d, 'der');
    Array.prototype.forEach.call(c.querySelectorAll('img,image'), function(e){ var u = e.getAttribute('src') || e.getAttribute('href'); if (u && !pedidas[u]) { pedidas[u] = new Image(); pedidas[u].src = u; } });
  });
}

/* ---------- Paso de hoja ----------
   La hoja que vuela es papel de verdad (js/hoja.js). La tapa, que es dura, gira entera; y si el navegador no puede con el papel,
   la hoja se hace con varias tiras encadenadas: cada una gira un poco más que la anterior y así se curva.
   En «aire» están las que vuelan, de la primera a la última del libro. Cada una une el pliego x (su cara) con el pliego y (su dorso):
   si se pulsa deprisa se lanza otra detrás, y si uno se arrepiente la que va por el aire da la vuelta. */
var anima = true; try { anima = localStorage.getItem('cuaderno-animacion') !== 'no'; } catch (e) {}
var aire = [], restos = [], saldran = [], CURVA = [.42, .04, .3, 1];   /* saldran: las del abanico que aún no han despegado */
function ultima(){ return aire[aire.length - 1]; }
function papel(){ return !!window.Hoja && Hoja.puede(); }
function caras(x, y, s, pega, n){               /* qué fotos lleva una hoja de papel: la de la página que se ve al salir y la de detrás */
  var f = /f/.test(pega) ? Hoja.depega(true, n) : movil ? x : x + 1, d = movil ? 'blanca' : /d/.test(pega) ? Hoja.depega(false, n) : y;
  return movil || s > 0 ? [f, d] : [d, f];
}
function seguido(f){ f(); }
function trozo(clase, papa){ var d = document.createElement(clase === 'i' ? 'i' : 'div'); if (clase !== 'i') d.className = clase; papa.appendChild(d); return d; }
function hojaCurva(frente, dorso, n, ancho, tapa){
  var w = ancho / n, raiz = null, padre = null, tiras = [];
  for (var k = 0; k < n; k++) {
    var t = document.createElement('div'); t.className = 'tira' + (n === 1 ? ' plancha' : '') + (tapa ? ' dura' : ''); t.style.width = w + 'px'; if (k) t.style.left = w + 'px';
    [[frente, -k * w, 'f', 'mn'], [dorso, n === 1 ? 0 : (k + 1) * w + 1 - ancho, 'd', 'nm']].forEach(function(c){
      var cara = trozo('cara ' + c[2], t), pag = trozo('pag', cara); pag.style.width = ancho + 'px'; pag.style.left = c[1] + 'px'; pag.appendChild(c[0]());
      if (n > 1) c[3].split('').forEach(function(m){ trozo('i', cara).className = m; });
    });
    if (padre) padre.appendChild(t); else raiz = t;
    padre = t; tiras.push(t);
  }
  raiz.setAttribute('aria-hidden', 'true'); raiz.inert = true;
  return { raiz:raiz, tiras:tiras, sombras:[], ans:[] };
}
function relleno(i){                            /* página de pega para las que pasan volando: sus títulos y renglones que no da tiempo a leer */
  var t = moldes['r' + i], h = hojas[i] || {};
  if (!t) {
    t = moldes['r' + i] = document.createElement('template');
    var bs = h.p ? h.p.bs : [{ al:640 }];
    t.innerHTML = '<article class="hoja ' + (i % 2 && !movil ? 'izq' : 'der') + (h.a ? ' a-' + h.a.id : '') + '"><div class="caja">' + bs.map(function(b){ return b.tit || b.cab ? envuelve(b) : '<div class="renglon" style="height:' + Math.round(b.al) + 'px"></div>'; }).join('') + '</div></article>';
  }
  return document.importNode(t.content, true);
}
function fabrica(x, y, pega){                   /* pega: qué caras van de relleno, «f» la de delante y «d» el dorso */
  var tapa = x === 0, h, F = /f/.test(pega), D = /d/.test(pega), entera = tapa || ligero();
  if (movil) h = hojaCurva(function(){ return F ? relleno(x) : pagina(x); }, function(){ var b = document.createElement('article'); b.className = 'hoja'; return b; }, entera ? 1 : 12, libro.clientWidth, tapa);
  else {
    h = hojaCurva(function(){ return F ? relleno(x + 1) : pagina(x ? x + 1 : 0); }, function(){ var p = D ? relleno(y) : pagina(y); if (tapa) { var c = document.createElement('div'); c.className = 'cuero i'; p.insertBefore(c, p.firstChild); } return p; }, entera ? 1 : F && D ? 12 : 16, AP, tapa);
    for (var j = seccion(x) + 1; j <= Math.min(seccion(y), CUADERNO.length - 1); j++) {   /* las asignaturas que quedan atrás se van con su hoja */
      var a = CUADERNO[j], p; if (ligero()) { ['f', 'd'].forEach(function(c){ p = trozo('pes ' + (c === 'f' ? 'de' : 'iz') + ' a-' + a.id, h.raiz.querySelector('.cara.' + c)); p.style.top = 14 + j * 107 + 'px'; p.innerHTML = rotulo(a); }); continue; }
      p = trozo('pesv a-' + a.id, h.tiras[h.tiras.length - 1]); p.style.top = 14 + j * 107 + 'px'; p.innerHTML = '<div class="pes de">' + rotulo(a) + '</div><div class="pes iz">' + rotulo(a) + '</div>';
      if (j === seccion(y)) p.dataset.on = 1;
    }
  }
  h.x = x; h.y = y; h.raiz.classList.add('lista'); h.raiz.classList.add(y > pos ? 'delante' : 'detras');
  libro.insertBefore(h.raiz, libro.querySelector('.lomo'));
  return h;
}
var PASOS = 24, cuentas = {};
function cuenta(n){                             /* giros y luces de las tiras: son siempre los mismos, se calculan una vez. La forma es la del papel (js/hoja.js), enrollada en derecho */
  var clave = n + (movil ? 'm' : ''), c = cuentas[clave]; if (c) return c;
  var giro = [], luz = [], G = 180 / Math.PI, k;
  function oscuro(f){ var d = .588 * Math.sin(f) + Math.cos(f); return (.42 * (1 - Math.min(1, Math.abs(d)))).toFixed(3); }       /* la luz viene de arriba a la izquierda */
  for (k = 0; k < n; k++) { giro.push([]); luz.push([[], []]); }
  for (var j = 0; j <= PASOS; j++) {
    var p = j / PASOS, f = n > 1 && window.Hoja ? Hoja.rollo(p) : function(){ return Math.PI * p; }, antes = 0;
    for (k = 0; k < n; k++) {
      var g = f((k + .5) / n); giro[k].push(k ? { transform:'rotateY(' + ((antes - g) * G).toFixed(3) + 'deg)' } : g * G); antes = g;
      luz[k][0].push({ opacity:oscuro(f(k / n)) }); luz[k][1].push({ opacity:oscuro(f((k + 1) / n)) });          /* en el borde de dentro y en el de fuera, para que la sombra no vaya a franjas */
    }
  }
  return cuentas[clave] = { giro:giro, luz:luz };
}
function mueve(h, op){
  if (ligero()) {                               /* de una pieza y cada cara por su cuenta: es lo único que lleva perspectiva */
    ['', ' translateX(' + (movil ? libro.clientWidth : AP) + 'px) rotateY(180deg)'].forEach(function(cara, k){ var v = 'perspective(' + (movil ? 1500 : 2600) + 'px) rotateY('; h.ans.push(h.raiz.children[k].animate([{ transform:v + '0deg)' + cara }, { transform:v + '-180deg)' + cara }], op)); });
    return;
  }
  var n = h.tiras.length, c = cuenta(n), base = c.giro[0].map(function(g){ return { transform:'rotateY(' + -(h.e0 + g * (180 - h.e0 - h.e1) / 180).toFixed(3) + 'deg)' }; });
  h.tiras.forEach(function(t, k){
    h.ans.push(t.animate(k ? c.giro[k] : base, op));
    if (n > 1) t.querySelectorAll(':scope > .cara > i').forEach(function(s){ h.ans.push(s.animate(c.luz[k][s.className === 'm' ? 0 : 1], op)); });
  });
  var on = h.raiz.querySelector('.pesv[data-on]'); if (on) h.ans.push(on.animate([{ translate:'0px' }, { translate:'0px', offset:.6 }, { translate:'6px' }], op));   /* la elegida ya llega asomando */
}
function sombra(h, lado, clase, fr, op){ var d = document.createElement('div'); d.className = 'sombra ' + clase; libro.querySelector(lado).appendChild(d); h.sombras.push(d); h.ans.push(d.animate(fr, op)); }
function lanza(x, y, hacia, o){                 /* hacia: 1 a la izquierda, -1 a la derecha */
  var h = (o.fotos ? conPapel : conTiras)(x, y, hacia, o); h.hacia = hacia; h.fin = false; h.ans[0].onfinish = function(){ h.fin = true; recoge(); };
  if (hacia > 0) aire.push(h); else aire.unshift(h);
}
function conPapel(x, y, hacia, o){              /* lo hace todo js/hoja.js; aquí se maneja igual que si fuese de tiras */
  var vuelta = movil && hacia < 0, pes = []; if (!movil) for (var j = seccion(x) + 1; j <= Math.min(seccion(y), CUADERNO.length - 1); j++) pes.push(j);
  var p = Hoja.nueva({ lado:movil || hacia > 0 ? 1 : -1, cara:o.fotos[0], dorso:o.fotos[1], pes:pes, asoma:o.asoma, vuelta:vuelta });
  return { x:x, y:y, papel:p, sombras:[], raiz:{ remove:function(){ Hoja.quita(p); } }, ans:[Hoja.vuela(p, o.dura, vuelta)] };
}
function conTiras(x, y, hacia, o){
  var k = x + '>' + y, h = listas[k + o.pega] || fabrica(x, y, o.pega), z = ultima(), a = aire[0]; delete listas[k + o.pega];
  /* las que descansan juntas van separadas por una fracción de grado: así se sabe cuál tapa a cuál */
  if (hacia > 0) { h.e1 = z && z.e1 ? z.e1 + .07 : .04; h.e0 = .04 + o.bajo * .07; } else { h.e0 = a && a.e0 ? a.e0 + .07 : .04; h.e1 = .04 + o.bajo * .07; }
  var de = libro.querySelector((movil || hacia > 0 ? '.lado-d' : '.lado-i') + '>.pl:not(.oculta)'), cara = hacia > 0 ? '.f' : '.d';
  if (de && o.primera) {                        /* sale tal y como la dejó quien leía: respuestas destapadas y altura */
    var ver = Array.prototype.map.call(de.querySelectorAll('.resp'), function(r){ return r.classList.contains('ver'); }), caja = de.querySelector('.caja'), alto = movil && caja ? caja.scrollTop : 0;
    if (alto || ver.indexOf(true) > -1) h.raiz.querySelectorAll('.cara' + cara + ' .pag').forEach(function(p){
      p.querySelectorAll('.resp').forEach(function(r, i){ r.classList.toggle('ver', !!ver[i]); }); if (alto && hacia > 0) { var c = p.querySelector('.caja'); if (c) c.scrollTop = alto; } });
  }
  var op = { duration:o.dura, easing:'cubic-bezier(' + (hacia > 0 ? CURVA : [1 - CURVA[2], 1 - CURVA[3], 1 - CURVA[0], 1 - CURVA[1]]).join() + ')', direction:hacia > 0 ? 'normal' : 'reverse', fill:'both' };   /* hacia atrás, la curva espejada: sale igual de pronta y se posa igual de suave */
  h.raiz.classList.remove('lista', 'delante', 'detras', 'fuera'); h.raiz.classList.add('vuela');
  mueve(h, op);
  if (movil) { if (o.fondo) sombra(h, '.lado-d', 'd', [{ opacity:.75 }, { opacity:.5 }, { opacity:0 }], op); }
  else {
    if (o.fondo) sombra(h, '.lado-d', 'd', [{ opacity:.35 }, { opacity:.7, offset:.4 }, { opacity:0, offset:.8 }, { opacity:0 }], op);
    if (o.frente && x) sombra(h, '.lado-i', 'i', [{ opacity:0 }, { opacity:0, offset:.3 }, { opacity:.7, offset:.68 }, { opacity:.25 }], op);
  }
  return h;
}
function quita(h){ if (restos.indexOf(h) < 0) return; restos.splice(restos.indexOf(h), 1); h.raiz.remove(); h.sombras.forEach(function(d){ d.remove(); }); }
function recoge(){                              /* la que se ha posado se retira cuando la página quieta de debajo ya tiene sus dibujos listos */
  var q = []; function fuera(){ q.forEach(quita); if (!aire.length && !restos.length) { viste(); espera(); avisa('quieto'); } }
  while (aire.length && aire[0].fin && aire[0].hacia > 0) q.push(aire.shift());
  while (aire.length && ultima().fin && ultima().hacia < 0) q.push(aire.pop());
  if (!q.length) return;
  while (!aire.length && saldran.length) saldran[0].ya();
  restos = restos.concat(q); bases(); viste();
  var ims = Array.prototype.map.call(libro.querySelectorAll('.pl:not(.oculta) img'), function(i){ return i.decode ? i.decode().catch(function(){}) : 0; });
  Promise.race([Promise.all(ims), new Promise(function(r){ setTimeout(r, 250); })]).then(function(){ requestAnimationFrame(function(){ if (ligero()) setTimeout(fuera, 130); else fuera(); }); });     /* en ligero la hoja la pinta otro: se le da a la página un margen para salir */
}
function cortes(x, y, ad){                      /* un salto largo pasa varias hojas seguidas, en abanico; la primera es la que ya estaba preparada */
  var c = [x], s = movil ? 1 : 2; if (x === 0 && y > 1) { c.push(1); x = 1; }
  var n = Math.min((y - x) / s, movil || ligero() ? 3 : 4), m = [];
  for (var k = 1; k < n; k++) m.push(k === 1 && ad ? x + s : k === n - 1 && !ad ? y - s : Math.round((x + (y - x) * k / n - 1) / s) * s + 1);
  if (movil) m = m.map(function(v){ return Math.min(Math.max(v, x + 1), y - 1); });
  return c.concat(m.filter(function(v, i){ return v > x && v < y && m.indexOf(v) === i; }), y);
}
function tanda(x, y, s){                        /* las hojas de un salto, por orden de salida */
  var ad = s > 0, c = cortes(x, y, ad), n = c.length - 1, r = [];
  for (var i = 0; i < n; i++) { var j = ad ? i : n - 1 - i; var v = n < 3 || i === 0 || c[j] === 0 ? '' : i < n - 1 ? 'fd' : ad ? 'f' : 'd'; r.push({ x:c[j], y:c[j + 1], j:j, n:n, pega:j === 1 && c[0] === 0 ? v.replace('f', '') : v }); }      /* la que queda a la vista al abrir o cerrar la tapa es la de verdad */
  return r;
}
function pasa(a, b){                            /* a → b */
  while (saldran.length) saldran[0].ya();
  var ad = b > a, s = ad ? 1 : -1, x = ad ? a : b, y = ad ? b : a, otras = aire.filter(function(h){ return h.hacia === -s; }), m = ad ? otras[0] : otras[otras.length - 1];
  if (m && m.x === x && m.y === y) { m.hacia = s; m.fin = false; m.ans.forEach(function(n){ n.reverse(); }); pos = b; viste(); avisa('vuela', { orden:0, total:1, hacia:s, dura:500, tapa:x === 0 }); return; }
  if (otras.length) quieta();                   /* había hojas yendo al otro lado: se posan y se empieza de cero */
  function limpia(){ if (!ligero()) restos.slice().forEach(quita); }         /* en ligero ya se irán solas, cuando se vea la página de debajo */
  limpia(); clearTimeout(luego); turno++;
  while (aire.length > (ligero() ? 2 : 4)) { var v = ad ? aire[0] : ultima(); v.ans.forEach(function(n){ n.onfinish = null; n.finish(); }); v.fin = true; recoge(); limpia(); }
  aire.forEach(function(h){ h.ans.forEach(function(n){ n.updatePlaybackRate(1.5); }); });
  var t = tanda(x, y, s), n = t.length, tapa = x === 0, conFotos = papel(), dura = movil ? (tapa && n === 1 ? 800 : 700) : tapa && n === 1 ? 1000 : n > 1 ? 880 : 980;
  pos = b;
  saldran = t.map(function(q, i){
    var f = { fotos:conFotos && q.x ? caras(q.x, q.y, s, q.pega, i) : null, tras:tras(t[i - 1], q, dura, conFotos), ya:function(){
      saldran.splice(saldran.indexOf(f), 1); clearTimeout(f.reloj); lanza(q.x, q.y, s, { fotos:f.fotos, primera:i === 0, pega:q.pega, bajo:n - 1 - i, fondo:q.j === n - 1, frente:q.j === 0, dura:dura, asoma:seccion(y) });
      (f.fotos ? Hoja.tras : seguido)(function(){ bases(); viste(); }); avisa('vuela', { orden:i, total:n, hacia:s, dura:dura, tapa:q.x === 0, dedo:tirando }); if (saldran.length) saldran[0].reloj = setTimeout(sale, saldran[0].tras); } };
    return f;
  });
  sale();
  var tu = turno; setTimeout(function(){ if (tu === turno && aire.length) { if (movil) pliego('d', b, true); else { pliego('i', b || -1, true); pliego('d', b ? b + 1 : 0, true); } } }, 330);   /* la página de destino, a punto para cuando se pose */
}
function sale(){                                /* despega la siguiente; si aún no está su foto, espera un momento a que esté */
  var f = saldran[0]; if (!f) return; function ya(){ if (saldran[0] === f) f.ya(); }
  if (!f.fotos || Hoja.tiene(f.fotos[0])) ya(); else Promise.race([Hoja.foto(f.fotos[0]), new Promise(function(r){ setTimeout(r, 450); })]).then(ya, ya);
}
function tras(otra, q, dura, conFotos){         /* cuánto tarda en salir detrás de la anterior. El papel se pinta por encima de la tapa: no pueden cruzarse */
  if (!otra) return 0; if (conFotos && !otra.x) return dura * (movil ? .95 : hora(.62)); if (conFotos && !q.x) return dura * (movil ? 1 : 1.1 - hora(.4));
  return movil ? 80 : 100;
}
function adelanta(b){                           /* el ratón está encima de una pestaña o de un enlace: se prepara el salto por si acaso */
  if (!anima || movil || aire.length || restos.length) return; b = izq(b); if (b === pos || b < 1) return;
  var ad = b > pos, t = tanda(ad ? pos : b, ad ? b : pos, ad ? 1 : -1), u = t[t.length - 1], k = u.x + '>' + u.y + u.pega, tu = turno;
  if (papel()) {
    var cola = [function(){ pliego('d', ad ? b + 1 : pos + 1, true); if (!ad) pliego('i', b, true); }]; t.forEach(function(q, i){ if (q.x) caras(q.x, q.y, ad ? 1 : -1, q.pega, i).forEach(function(f){ cola.push(function(){ return Hoja.foto(f); }); }); });
    enRatos(cola, function(){ return tu === turno; }); return;
  }
  ocioso(function(){ if (aire.length || restos.length || listas[k]) return; Object.keys(listas).forEach(function(v){ if (listas[v].salto) { listas[v].raiz.remove(); delete listas[v]; } }); listas[k] = fabrica(u.x, u.y, u.pega); listas[k].salto = true; listas[k].raiz.classList.add('fuera'); pliego('d', ad ? b + 1 : pos + 1, true); if (!ad) pliego('i', b, true); });
}

function apunta(){ var d = '#' + hojas[pos].id; if (location.hash !== d) history.replaceState(null, '', d); }
function ir(i, seco){
  if (Cuaderno.freno) Cuaderno.freno();         /* si había una hoja cogida por la esquina, se suelta */
  i = Math.max(0, Math.min(i, hojas.length - 1)); if (!movil && i) i = izq(i);
  if (i === pos && !seco) return;
  if (anima && !seco) pasa(pos, i); else { pos = i; quieta(); }
  apunta();
}
function anda(v){ anima = v; try { localStorage.setItem('cuaderno-animacion', v ? 'si' : 'no'); } catch (x) {} document.body.classList.toggle('sin-mov', !v); quieta(true); }
function paso(d){ if (movil) ir(pos + d); else ir(pos === 0 ? (d > 0 ? 1 : 0) : pos + 2 * d < 1 ? 0 : pos + 2 * d > hojas.length - 1 ? pos : pos + 2 * d); }
function busca(id){                             /* «pociones-2» o «pociones-2-3» (tema 3) */
  if (!id) return 0;
  var i = hojas.findIndex(function(h){ return h.id === id; }); if (i > -1) return i;
  id = id.replace(/b+$/, '');
  if (/-(fin|0)$/.test(id)) { var de = id.replace(/-\w+$/, ''), suyas = hojas.filter(function(h){ return h.tipo === 'texto' && idLec(h.a, h.l) === de; }); if (suyas.length) return hojas.indexOf(suyas[/fin$/.test(id) ? suyas.length - 1 : 0]); }
  i = hojas.findIndex(function(h){ return h.id === id; }); var m = /^([a-z]+-\d+)-(\d+)$/.exec(id);
  if (m) { var k = +m[2] - 1, j = hojas.findIndex(function(h){ return h.tipo === 'texto' && idLec(h.a, h.l) === m[1] && h.p.bs.some(function(b){ return b.tit && b.tema === k; }); }); if (j > -1) return j; }
  return Math.max(0, i);
}

/* ---------- Buscar ---------- */
function llano(s){ return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
var fichas = null;
function indexa(){
  var c = aparte.createElement('div'); fichas = [];
  CUADERNO.forEach(function(a){ a.lecciones.forEach(function(l){ l.temas.forEach(function(t, k){
    c.innerHTML = t.h.replace(/<img[^>]*>/g, '').replace(/<\/(p|li|h4|td|th|b)>/g, ' $&'); var x = c.textContent.replace(/\u00ad/g, '').replace(/\s+/g, ' ').trim(); fichas.push({ a:a, l:l, t:t.t, x:x, ll:llano(t.t + ' ' + x), id:idLec(a, l) + '-' + (k + 1) }); }); }); });
}
function lista(){
  if (!fichas) indexa();
  var q = llano($('q').value.trim()), ol = $('q-lista'), r = q.length < 2 ? [] : fichas.filter(function(f){ return q.split(/\s+/).every(function(w){ return f.ll.indexOf(w) > -1; }); });
  r.sort(function(m, n){ return (llano(n.t).indexOf(q) > -1) - (llano(m.t).indexOf(q) > -1); });
  $('q-nada').textContent = q.length < 2 ? '' : r.length ? r.length + (r.length === 1 ? ' resultado' : ' resultados') : 'No tengo nada apuntado sobre eso.';
  ol.textContent = '';
  r.slice(0, 30).forEach(function(f){
    var li = document.createElement('li'), b = document.createElement('a'), p = llano(f.x).indexOf(q.split(/\s+/)[0]), i = Math.max(0, p - 40);
    b.href = '#' + f.id; b.className = 'a-' + f.a.id; b.innerHTML = '<b></b><small></small><span></span>';
    b.children[0].textContent = f.t; b.children[1].textContent = f.a.corto + ' · Lección ' + f.l.n; b.children[2].textContent = (i ? '…' : '') + f.x.slice(i, i + 130) + '…';
    li.appendChild(b); ol.appendChild(li);
  });
}

/* ---------- Manejo ---------- */
$('antes').onclick = function(){ paso(-1); }; $('despues').onclick = function(){ paso(1); };
$('indice').onclick = function(){ ir(busca('indice')); };
$('buscar').onclick = function(){ $('d-buscar').showModal(); $('q').select(); };
$('q').oninput = lista; $('q').onkeydown = function(e){ if (e.key === 'Escape') { e.preventDefault(); $('d-buscar').close(); } if (e.key === 'Enter') { e.preventDefault(); var a = $('q-lista').querySelector('a'); if (a) a.click(); } };
document.addEventListener('click', function(e){
  if (e.target.tagName === 'DIALOG') { e.target.close(); return; }
  if (e.target.closest('[data-anima]')) { anda(!anima); var bo = libro.querySelector('[data-anima]'); if (bo) bo.focus(); return; }
  var re = e.target.closest('.resp'); if (re) { re.setAttribute('aria-expanded', re.classList.toggle('ver')); return; }
  var t = e.target.closest('[data-ir],[data-id],a[href^="#"]'); if (!t) return;
  e.preventDefault(); document.querySelectorAll('dialog[open]').forEach(function(d){ d.close(); });
  ir(t.dataset.ir ? +t.dataset.ir : busca(t.dataset.id || t.getAttribute('href').slice(1)));
});
document.addEventListener('pointerover', function(e){ if (e.pointerType !== 'mouse') return; var t = e.target.closest('.pes[data-id],a[href^="#"]'); if (t) adelanta(busca(t.dataset.id || t.getAttribute('href').slice(1))); });
document.addEventListener('keydown', function(e){
  if (document.querySelector('dialog[open]') || e.repeat && (aire.length > 2 || saldran.length)) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') paso(1); else if (e.key === 'ArrowLeft' || e.key === 'PageUp') paso(-1); else if (e.key === 'Home') ir(0);
});
/* en pantallas táctiles la hoja sigue al dedo; al soltarla termina de pasar o vuelve a su sitio */
var x0 = null, y0 = 0, t0 = 0, dedo = null, tirando = false;
function hora(v){                               /* en qué momento de la animación el papel lleva recorrida la parte v */
  var a = 0, b = 1, m, f = function(t, p, q){ return 3 * (1 - t) * (1 - t) * t * p + 3 * (1 - t) * t * t * q + t * t * t; };
  for (var i = 0; i < 22; i++) { m = (a + b) / 2; if (f(m, CURVA[1], CURVA[3]) < v) a = m; else b = m; }
  return f(m, CURVA[0], CURVA[2]);
}
function lleva(t, dt){                          /* el borde de la hoja acaba debajo del dedo */
  var dx = t.clientX - x0, an = libro.clientWidth, de = dedo.s > 0 ? an : -an, x = x0 - libro.getBoundingClientRect().left, k = Math.min(1, Math.abs(dx) / (dedo.s > 0 ? 150 : 230));
  if (dx * dedo.s > 0) dx = 0; x += dx + (de - x) * (1 - k); dedo.r = Math.min(1, Math.abs(dx) / (an * .86));
  if (dedo.h.papel) { dedo.h.ans[0].lleva(x, (t.clientY - dedo.y) * .5, dt); return; }
  var p = Math.max(0, Math.min(1, dedo.h.x ? (an - x) / (2 * an) : Math.acos(Math.max(0, Math.min(1, x / an))) / Math.PI));        /* la tapa gira entera: su borde está donde el coseno */
  var m = hora(dedo.s > 0 ? p : 1 - p); dedo.h.ans.forEach(function(a){ a.currentTime = Math.min(.985, m) * dedo.dura; });
}
mesa.addEventListener('touchstart', function(e){ if (dedo) return; x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; t0 = e.timeStamp; }, { passive:true });
mesa.addEventListener('touchmove', function(e){
  if (x0 === null) return;
  var t = e.touches[0], dx = t.clientX - x0, dy = t.clientY - y0;
  if (e.touches.length > 1 && !dedo) { x0 = null; return; }
  if (!dedo) {
    if (Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
    if (Math.abs(dy) > Math.abs(dx)) { x0 = null; return; }                /* está leyendo hacia abajo */
    var s = dx < 0 ? 1 : -1, a = pos; if (!movil || !anima || aire.length || pos + s < 0 || pos + s >= hojas.length) return;
    var f = s > 0 ? pos : pos - 1; if (f && papel() && !Hoja.tiene(f) && e.timeStamp - t0 < 400) { Hoja.foto(f); return; }      /* un instante, mientras se hace su foto */
    tirando = true; ir(pos + s); while (saldran.length) saldran[0].ya(); tirando = false; var h = aire[0]; h.ans.forEach(function(n){ n.pause(); }); x0 = t.clientX;
    dedo = { h:h, s:s, de:a, dura:h.papel ? 0 : h.ans[0].effect.getTiming().duration, x:t.clientX, y:t.clientY, t:e.timeStamp, v:0 };
  }
  var dt = e.timeStamp - dedo.t; if (dt > 0) { dedo.v = dedo.v * .5 + (t.clientX - dedo.x) / dt * .5; dedo.x = t.clientX; dedo.t = e.timeStamp; }
  lleva(t, dt);
}, { passive:true });
function suelta(e){
  if (dedo) {
    var d = dedo, quieto = e.timeStamp - d.t > 90, v = quieto ? 0 : -d.v * d.s; dedo = null; x0 = null; if (quieto && d.h.papel) d.h.ans[0].para();
    if (e.type !== 'touchcancel' && (v > .25 || d.r > .32 && v > -.25)) { d.h.ans.forEach(function(n){ n.play(); }); avisa('suelta', { hacia:d.s, tapa:!d.h.x, cae:d.h.papel ? .36 : Math.max(.12, (d.dura * .8 - d.h.ans[0].currentTime) / 1000) }); }
    else ir(d.de);
    return;
  }
  if (x0 === null || e.type === 'touchcancel' || Cuaderno.cogida) { x0 = null; return; }
  var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) paso(dx < 0 ? 1 : -1);
}
mesa.addEventListener('touchend', suelta); mesa.addEventListener('touchcancel', suelta);
addEventListener('hashchange', function(){ ir(busca(location.hash.slice(1))); });
var rel; addEventListener('resize', function(){ clearTimeout(rel); rel = setTimeout(function(){
  if (!hojas.length) return;                    /* aún no ha arrancado */
  var id = hojas[pos].id, cambia = mide(); if (cambia) { compone(); pos = busca(id); if (!movil && pos) pos = izq(pos); } if (cambia || movil) quieta(true); }, 120); });

(function(){ var c = $('ascuas'), s = ''; for (var i = 0; i < 16; i++) s += '<i style="left:' + (45 + Math.random() * 55).toFixed(1) + '%;animation-duration:' + (9 + Math.random() * 12).toFixed(1) + 's;animation-delay:-' + (Math.random() * 20).toFixed(1) + 's;--dx:' + (-140 + Math.random() * 160).toFixed(0) + 'px"></i>'; c.innerHTML = s; })();

function empieza(){ document.body.classList.toggle('sin-mov', !anima); mide(); compone(); pos = busca(location.hash.slice(1)); if (!movil && pos) pos = izq(pos); quieta(true); document.body.classList.add('listo'); document.dispatchEvent(new Event('cuaderno-listo')); }
var F = ['20px Fondamento', 'italic 20px Fondamento', '500 20px Caveat', '700 20px Caveat'].map(function(f){ return document.fonts.load(f, 'aá¿'); });
Promise.race([Promise.all(F), new Promise(function(r){ setTimeout(r, 3000); })]).then(empieza, empieza);
window.Cuaderno = { AP:AP, AL:AL, mesa:mesa, libro:libro, freno:null, cogida:false, hojas:function(){ return hojas; }, pos:function(){ return pos; }, movil:function(){ return movil; }, anima:function(){ return anima; },
  quieto:function(){ return !aire.length && !restos.length && !saldran.length; }, ir:ir, paso:paso, busca:busca, pagina:pagina, prepara:espera, encaja:encaja, sitio:sitio, pliego:pliego, seccion:seccion, rotulo:rotulo, idLec:idLec, lista:function(x, y){ return listas[x + '>' + y]; }, aterriza:aterriza, anda:anda, llano:llano, avisa:avisa };
window.__libro = { hojas:function(){ return hojas; }, ir:function(i){ ir(i, true); }, pos:function(){ return pos; } };
})();
