/* Piezas con las que se escriben las lecciones (contenido/…). */
var CUADERNO = [], HECHIZOS = [];

function asignatura(a){ a.lecciones = []; a.corto = a.corto || a.nombre; CUADERNO.push(a); }
function leccion(id, l){ CUADERNO.find(function(a){ return a.id === id; }).lecciones.push(l); }
function hechizos(lista){ HECHIZOS = lista; }

/* Dibujo de img/dib/<nombre>.webp a un ancho en píxeles de página */
function dib(nombre, ancho, alt){
  var m = MEDIDAS[nombre] || [1, 1];
  return '<img class="dib" src="img/dib/' + nombre + '.webp" width="' + m[0] + '" height="' + m[1] + '" style="width:' + ancho + 'px" alt="' + (alt || '') + '" draggable="false">';
}
/* Dibujo a la izquierda y texto a su lado */
function con(nombre, ancho, html){ return '<div class="con"><span class="hueco" style="width:' + ancho + 'px">' + dib(nombre, ancho, '') + '</span><div>' + html + '</div></div>'; }
/* Papelito con un dato extra */
function prestado(html, nombre){ return '<aside class="prestado">' + (nombre ? dib(nombre, 78, '') : '') + '<div><b class="de">Dato extra</b><p>' + html + '</p></div></aside>'; }
/* Aviso con triángulo rojo */
function aviso(html){ return '<div class="aviso"><svg viewBox="0 0 44 40" aria-hidden="true"><path d="M22 3.500C23 3.400 41 35 41 36.400C40 37.600 4 37.800 3 36.600C2.600 35.600 20.600 4 22 3.500Z" fill="#fbe9c8" stroke="#9b1c22" stroke-width="2.600" stroke-linejoin="round"/><path d="M22 14L21.600 26" stroke="#9b1c22" stroke-width="3.400" stroke-linecap="round"/><circle cx="21.800" cy="31.500" r="2" fill="#9b1c22"/></svg><p>' + html + '</p></div>'; }
/* Punto débil de una teoría, con su sello de lacre */
function critica(html){ return '<div class="critica"><span class="lacre" aria-hidden="true">!</span><p><strong>Crítica.</strong> ' + html + '</p></div>'; }

/* Preguntas con la respuesta tapada: se destapa al tocarla. El rubí que asoma al lado suma puntos (js/puntos.js) */
function repaso(lista){ return '<p class="sub">Destapa cada respuesta. Si la sabías, toca el rubí:</p><ol class="repaso' + (lista.length > 9 ? ' largo' : '') + '">' + lista.map(function(x){ return '<li><p>' + x[0] + '</p><button type="button" class="resp" aria-expanded="false"><span>' + x[1] + '</span></button><button type="button" class="sabia" aria-label="La sabía" title="La sabía: 2 puntos para Gryffindor"></button></li>'; }).join('') + '</ol>'; }
/* Marca de los apartados que no se han dado en clase (mas:true) */
var SELLO = '<b class="sello">Ampliación</b>';

var SI = '<svg class="marca" viewBox="0 0 24 24" role="img" aria-label="Sí"><path d="M4 13L10 19L21 4" fill="none" stroke="#2f5a26" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var NO = '<svg class="marca" viewBox="0 0 24 24" role="img" aria-label="No"><path d="M5 5L19 20M19 4L5 20" fill="none" stroke="#a11d26" stroke-width="3" stroke-linecap="round"/></svg>';

function escalaPH(){
  var c = ['#a3262a','#b93a2b','#cc552c','#d97431','#e09a3a','#e2bd49','#c3bd4b','#7fa14a','#4f8d5b','#3c8174','#377a8c','#3a648f','#454f8c','#52438a','#5a3a7d'];
  return '<svg class="ph" viewBox="0 0 480 78" role="img" aria-label="Escala de pH del 0 al 14: ácido por debajo de 7, neutro en 7, alcalino por encima">' +
    c.map(function(f, i){ var x = 6 + i * 31.200; return '<rect x="' + x + '" y="22" width="31.200" height="22" fill="' + f + '" fill-opacity=".85" stroke="#2b1910" stroke-width="1.200"/><text x="' + (x + 15.600) + '" y="15"' + (i === 7 ? ' class="siete"' : '') + '>' + i + '</text>'; }).join('') +
    '<path d="M8 50Q8 55 20 55H102Q111 55 112 60Q113 55 122 55H212Q222 55 222 50M260 50Q260 55 272 55H354Q363 55 364 60Q365 55 374 55H462Q472 55 472 50M240 48V60" fill="none" stroke="#2b1910" stroke-width="1.300"/><text x="112" y="75">Ácido</text><text x="240" y="75">Neutro</text><text x="364" y="75">Alcalino</text></svg>';
}
function angulo(){
  var t = MEDIDAS['tierra'] ? 'img/dib/tierra.webp' : '', l = 'img/dib/luna-llena.webp';
  return '<figure><svg class="angulo" viewBox="0 0 460 110" role="img" aria-label="El ángulo theta con el que se ve la Luna desde la Tierra"><path d="M50 58L402 18M50 58L402 92" stroke="#2b1910" stroke-width="1.500" fill="none"/><path d="M158 45.700Q163 57 158 68.400" stroke="#9b1c22" stroke-width="2.200" fill="none"/><text x="180" y="64">θ</text><image href="' + t + '" x="12" y="22" width="72" height="72"/><image href="' + l + '" x="366" y="18" width="74" height="74"/></svg></figure>';
}
