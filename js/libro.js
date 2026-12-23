/* Motor del cuaderno: reparte cada lección en hojas y las pasa. */
(function(){
'use strict';
var AP = 600, AL = 770;                       /* tamaño de una hoja en escritorio; luego se escala entera */
var $ = function(id){ return document.getElementById(id); };
var mesa = $('mesa'), libro = $('libro'), hojas = [], pos = 0, movil = false, vuelo = null;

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
  if (h.tipo === 'exlibris') return '<div class="caja centro ex">' + dib('castillo-luna', movil ? 270 : 400, 'El castillo de noche') + '<p class="nombre">Apuntes de clase</p><p class="p2">Colegio Hogwarts de Magia y Hechicería</p>' + dib('escudo', 116, 'Escudo de Gryffindor') + '<p class="lema">Valor · Osadía · Nobleza</p><p class="aclara">Los temas con el sello ' + SELLO + ' van más allá de lo que se ha dado en clase.</p><p class="modo">Paso de hoja <button type="button" data-anima aria-pressed="' + anima + '">' + (anima ? 'animado' : 'sin animación') + '</button></p></div>';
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
function mide(){
  var w = innerWidth, antes = movil; movil = w <= 820 || (w < 1000 && innerHeight > w);
  document.body.classList.toggle('movil', movil);
  if (!movil) {
    var W = mesa.clientWidth, H = mesa.clientHeight, e = Math.min((W - 30) / (AP * 2 + 118), (H - 16) / (AL + 46), 1.9);
    libro.style.cssText = 'width:' + AP * 2 + 'px;height:' + AL + 'px;transform:translate(-50%,-50%) scale(' + e.toFixed(4) + ')';
  } else libro.style.cssText = '';
  return antes !== movil;
}
function pestanas(i){
  var h = hojas[i] || {}, act = h.a, k = act ? CUADERNO.indexOf(act) : i >= hojas.length - 2 ? CUADERNO.length : -1;
  return CUADERNO.map(function(a, j){
    return '<button type="button" class="pes a-' + a.id + (j <= k ? ' iz' : ' de') + (j === k ? ' on' : '') + '" style="top:' + (14 + j * 107) + 'px" data-id="' + idLec(a, a.lecciones[0]) + '"' + (j === k ? ' aria-current="true"' : '') + '><span' + (a.corto.length > 14 ? ' class="largo"' : '') + '>' + a.corto + '</span></button>';
  }).join('');
}
function monta(I, D){
  if (movil) { libro.className = ''; libro.innerHTML = '<div class="lado-d">' + D + '</div>'; return; }
  libro.innerHTML = '<div class="cuero i"></div><div class="cuero d"></div><nav class="pestanas" aria-label="Asignaturas"></nav><div class="canto i"></div><div class="canto d"></div><div class="lado-i">' + I + '</div><div class="lado-d">' + D + '</div><div class="lomo"></div><div class="cinta"></div>';
}
function viste(){
  if (!movil) {
    libro.classList.toggle('cerrado', pos === 0);
    var f = pos / hojas.length; libro.style.setProperty('--ci', (5 + 11 * f).toFixed(1) + 'px'); libro.style.setProperty('--cd', (16 - 11 * f).toFixed(1) + 'px');
    libro.querySelector('.pestanas').innerHTML = pestanas(pos);
  }
  var h = hojas[pos], h2 = movil ? h : hojas[pos + 1] || h;
  $('antes').disabled = pos === 0; $('despues').disabled = pos + (movil ? 1 : 2) >= hojas.length && pos > 0;
  $('indice').disabled = h.tipo === 'indice' || h2.tipo === 'indice' && pos > 0;
  $('cuenta').textContent = pos === 0 ? 'Portada' : movil ? pos + ' / ' + (hojas.length - 1) : 'Páginas ' + pos + ' y ' + (pos + 1);
}
function quieta(){ if (movil) monta('', pinta(pos, 'der')); else monta(pos ? pinta(pos, 'izq') : '', pos ? pinta(pos + 1, 'der') : pinta(0)); viste(); clearTimeout(luego); luego = setTimeout(vecinas, 250); }
var luego, pedidas = {};
function vecinas(){                             /* trae por adelantado los dibujos de las hojas de al lado */
  (movil ? [1, -1, 2] : [2, 3, 1, -1, -2]).forEach(function(d){
    var c = aparte.createElement('div'); c.innerHTML = pinta(pos + d, 'der');
    Array.prototype.forEach.call(c.querySelectorAll('img,image'), function(e){ var u = e.getAttribute('src') || e.getAttribute('href'); if (u && !pedidas[u]) { pedidas[u] = new Image(); pedidas[u].src = u; } });
  });
}

/* ---------- Paso de hoja ----------
   La hoja son varias tiras encadenadas; cada una gira un poco más que la anterior y el papel se curva. */
var anima = true; try { anima = localStorage.getItem('cuaderno-animacion') !== 'no'; } catch (e) {}
function hojaCurva(frente, dorso, n, ancho){
  var w = ancho / n, raiz = null, padre = null, tiras = [];
  for (var k = 0; k < n; k++) {
    var t = document.createElement('div'); t.className = k ? 'tira' : 'tira vuela' + (n === 1 ? ' dura' : ''); t.style.width = w + 'px'; if (k) t.style.left = w + 'px';
    t.innerHTML = '<div class="cara f"><div class="pag" style="width:' + ancho + 'px;left:' + (-k * w) + 'px">' + frente + '</div><i class="m"></i><i class="n"></i></div><div class="cara d"><div class="pag" style="width:' + ancho + 'px;left:' + (n === 1 ? 0 : (k + 1) * w + 1 - ancho) + 'px">' + dorso + '</div><i class="n"></i><i class="m"></i></div>';
    if (padre) padre.appendChild(t); else raiz = t;
    padre = t; tiras.push(t);
  }
  raiz.setAttribute('aria-hidden', 'true');
  return { raiz:raiz, tiras:tiras };
}
function mueve(tiras, tope, curva, op){         /* tope: giro final; curva(p): grados que se dobla el papel de lomo a borde */
  var n = tiras.length, PASOS = 24, r;
  tiras.forEach(function(t, k){
    var giro = [], luz = [[], []];                /* luz en el borde de dentro y en el de fuera, para que la sombra no vaya a franjas */
    for (var j = 0; j <= PASOS; j++) {
      var p = j / PASOS, c = n > 1 ? curva(p) / (n - 1) : 0, total = tope * p + c * k;
      giro.push({ transform:'rotateY(' + (-(k ? c : tope * p)).toFixed(3) + 'deg)' + (k || n === 1 ? '' : ' skewY(' + (-2 * Math.sin(Math.PI * p)).toFixed(3) + 'deg)') });
      [total - c / 2, total + c / 2].forEach(function(g, q){ luz[q].push({ opacity:Math.max(0, .44 * Math.sin(Math.min(g, 180) * Math.PI / 180)).toFixed(3) }); });
    }
    var an = t.animate(giro, op), so = t.querySelectorAll(':scope > .cara > i'); if (!k) r = an;
    if (n > 1) [0, 1, 1, 0].forEach(function(q, m){ so[m].animate(luz[q], op); });
  });
  return r;
}
function sombra(lado, clase, fr, op){ var d = document.createElement('div'); d.className = 'sombra ' + clase; libro.querySelector(lado).appendChild(d); d.animate(fr, op); return d; }
function pasa(a, b){                            /* a → b */
  var adelante = b > a, x = adelante ? a : b, y = adelante ? b : a, tapa = x === 0, caja = libro.querySelector('.lado-d .caja'), alto = caja ? caja.scrollTop : 0;
  var op = { duration:movil ? (tapa ? 850 : 760) : tapa ? 1050 : 980, easing:movil ? 'cubic-bezier(.4,.05,.5,1)' : 'cubic-bezier(.42,.04,.3,1)', direction:adelante ? 'normal' : 'reverse', fill:'both' }, h, an, sombras, final;
  if (movil) {                                  /* una sola hoja: se va por la izquierda y deja ver la siguiente */
    monta('', pinta(y, 'der'));
    h = hojaCurva(pinta(x, 'der'), '<article class="hoja"></article>', tapa ? 1 : 8, libro.clientWidth);
    libro.appendChild(h.raiz);
    libro.querySelectorAll(adelante ? '.vuela .f .caja' : '.lado-d .caja').forEach(function(c){ c.scrollTop = alto; });
    an = mueve(h.tiras, 97, function(p){ return 44 * Math.sin(Math.PI * p); }, op);
    sombras = [sombra('.lado-d', 'd', [{ opacity:.75 }, { opacity:.5 }, { opacity:0 }], op)];
    final = function(){ libro.querySelector('.lado-d').innerHTML = pinta(b, 'der'); };
  } else {                                      /* la hoja va del pliego x (frente) al y (dorso) */
    monta(x ? pinta(x, 'izq') : '', pinta(y + 1, 'der'));
    h = hojaCurva(x ? pinta(x + 1, 'der') : pinta(0), (tapa ? '<div class="cuero i"></div>' : '') + pinta(y, 'izq'), tapa ? 1 : 12, AP);
    libro.insertBefore(h.raiz, libro.querySelector('.lomo'));
    an = mueve(h.tiras, 180, function(p){ return (p < .5 ? 46 : 54) * Math.sin(2 * Math.PI * p); }, op);
    sombras = [sombra('.lado-d', 'd', [{ opacity:.35 }, { opacity:.7, offset:.4 }, { opacity:0, offset:.8 }, { opacity:0 }], op)];
    if (x) sombras.push(sombra('.lado-i', 'i', [{ opacity:0 }, { opacity:0, offset:.3 }, { opacity:.7, offset:.68 }, { opacity:.25 }], op));
    final = function(){ if (adelante) libro.querySelector('.lado-i').innerHTML = pinta(y, 'izq'); else libro.querySelector('.lado-d').innerHTML = x ? pinta(x + 1, 'der') : pinta(0); };
  }
  libro.classList.add('pasando'); if (tapa) libro.classList.add('abriendo'); pos = b; viste(); clearTimeout(luego);
  var v = vuelo = { an:an };
  an.onfinish = function(){                     /* pone debajo la hoja quieta y, con sus dibujos listos, retira la que voló */
    if (vuelo !== v) return;
    final();
    var ims = Array.prototype.map.call(libro.querySelectorAll('.lado-i img,.lado-d img'), function(i){ return i.decode ? i.decode().catch(function(){}) : 0; });
    Promise.race([Promise.all(ims), new Promise(function(r){ setTimeout(r, 250); })]).then(function(){
      if (vuelo !== v) return;
      vuelo = null; h.raiz.remove(); sombras.forEach(function(d){ d.remove(); }); libro.classList.remove('pasando', 'abriendo'); luego = setTimeout(vecinas, 250);
    });
  };
}
function asienta(){ if (vuelo) { vuelo.an.onfinish = null; vuelo.an.cancel(); vuelo = null; libro.classList.remove('pasando', 'abriendo'); quieta(); } }

function ir(i, seco){
  asienta(); i = Math.max(0, Math.min(i, hojas.length - 1)); if (!movil && i) i = izq(i);
  if (i === pos && !seco) return;
  if (anima && !seco) pasa(pos, i); else { pos = i; quieta(); }
  var d = '#' + hojas[pos].id; if (location.hash !== d) history.replaceState(null, '', d);
}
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
  if (e.target.closest('[data-anima]')) { anima = !anima; try { localStorage.setItem('cuaderno-animacion', anima ? 'si' : 'no'); } catch (x) {} document.body.classList.toggle('sin-mov', !anima); asienta(); quieta(); var bo = libro.querySelector('[data-anima]'); if (bo) bo.focus(); return; }
  var re = e.target.closest('.resp'); if (re) { re.setAttribute('aria-expanded', re.classList.toggle('ver')); return; }
  var t = e.target.closest('[data-ir],[data-id],a[href^="#"]'); if (!t) return;
  e.preventDefault(); document.querySelectorAll('dialog[open]').forEach(function(d){ d.close(); });
  ir(t.dataset.ir ? +t.dataset.ir : busca(t.dataset.id || t.getAttribute('href').slice(1)));
});
document.addEventListener('keydown', function(e){
  if (document.querySelector('dialog[open]')) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') paso(1); else if (e.key === 'ArrowLeft' || e.key === 'PageUp') paso(-1); else if (e.key === 'Home') ir(0);
});
var x0 = null, y0 = 0;
mesa.addEventListener('touchstart', function(e){ x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive:true });
mesa.addEventListener('touchend', function(e){ if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) paso(dx < 0 ? 1 : -1); });
addEventListener('hashchange', function(){ ir(busca(location.hash.slice(1))); });
var rel; addEventListener('resize', function(){ clearTimeout(rel); rel = setTimeout(function(){
  if (!hojas.length) return;                    /* aún no ha arrancado */
  asienta(); var id = hojas[pos].id; if (mide()) { compone(); pos = busca(id); if (!movil && pos) pos = izq(pos); quieta(); } }, 120); });

(function(){ var c = $('ascuas'), s = ''; for (var i = 0; i < 16; i++) s += '<i style="left:' + (45 + Math.random() * 55).toFixed(1) + '%;animation-duration:' + (9 + Math.random() * 12).toFixed(1) + 's;animation-delay:-' + (Math.random() * 20).toFixed(1) + 's;--dx:' + (-140 + Math.random() * 160).toFixed(0) + 'px"></i>'; c.innerHTML = s; })();

function empieza(){ document.body.classList.toggle('sin-mov', !anima); mide(); compone(); pos = busca(location.hash.slice(1)); if (!movil && pos) pos = izq(pos); quieta(); document.body.classList.add('listo'); document.dispatchEvent(new Event('cuaderno-listo')); }
var F = ['20px Fondamento', 'italic 20px Fondamento', '500 20px Caveat', '700 20px Caveat'].map(function(f){ return document.fonts.load(f, 'aá¿'); });
Promise.race([Promise.all(F), new Promise(function(r){ setTimeout(r, 3000); })]).then(empieza, empieza);
window.__libro = { hojas:function(){ return hojas; }, ir:function(i){ ir(i, true); }, pos:function(){ return pos; } };
})();
