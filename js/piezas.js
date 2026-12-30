/* Piezas con las que se escriben las lecciones (contenido/…). */
var CUADERNO = [], HECHIZOS = [], GRACIAS = [];

function asignatura(a){ a.lecciones = []; a.corto = a.corto || a.nombre; CUADERNO.push(a); }
function leccion(id, l){ CUADERNO.find(function(a){ return a.id === id; }).lecciones.push(l); }
function hechizos(lista){ HECHIZOS = lista; }
function gracias(lista){ GRACIAS = lista; }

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

/* Preguntas con la respuesta tapada: se destapa al tocarla */
function repaso(lista){ return '<p class="sub">Toca cada respuesta para destaparla:</p><ol class="repaso' + (lista.length > 9 ? ' largo' : '') + '">' + lista.map(function(x){ return '<li><p>' + x[0] + '</p><button type="button" class="resp" aria-expanded="false"><span>' + x[1] + '</span></button></li>'; }).join('') + '</ol>'; }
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

/* Movimientos de varita. [cómo es, trazo, punto donde empieza, flechas (x, y, ángulo, tamaño), lo que se dibuja alrededor] */
var GESTOS = {
  giro:['un círculo', 'M70 12C94 12 108 27 108 48C108 70 92 84 70 84C48 84 32 69 32 48C32 31 42 19 55 14.500', [70,12], [[56,14,-24]]],
  muneca:['un gesto corto hacia arriba', 'M52 70C54 54 66 40 88 33', [52,70], [[89,32.500,-18]], 'M34 62C35 48 42 36 53 28M96 52C92 62 84 70 74 75'],
  barrido:['de un lado a otro', 'M20 56Q70 24 120 56', 0, [[18.500,57,147],[121.500,57,33]]],
  golpe:['un gesto rápido que acaba en seco', 'M34 16L80 62', [34,16], [[82,64,45]], 'M96 78L108 90M100 66L116 70M84 82L88 97M98 54L112 50M70 80L62 92'],
  estocada:['una línea recta hacia el objetivo', 'M12 48H86', [12,48], [[89,48,0]], 'M112 27A21 21 0 1 0 112.100 27M112 38A10 10 0 1 0 112.100 38'],
  ondulacion:['una onda', 'M12 54C22 24 34 24 43 48S64 78 74 50S95 22 105 46Q109 56 115 60', [12,54], [[118,62,30]]],
  espiral:['una espiral que se cierra hacia dentro', 'M31.9 72.5C30.7 69.7 25.5 61.4 24.6 55.6C23.6 49.9 24.4 43.5 26.4 38.2C28.4 32.8 32.2 27.5 36.6 23.5C41.0 19.6 47.0 16.3 52.8 14.5C58.5 12.6 65.3 11.9 71.3 12.4C77.3 12.9 83.5 14.8 88.5 17.4C93.5 20.0 98.0 23.9 101.1 28.0C104.1 32.1 106.2 37.1 106.8 41.8C107.5 46.5 106.8 51.6 105.1 55.9C103.4 60.2 100.3 64.5 96.7 67.6C93.1 70.7 88.3 73.2 83.7 74.6C79.1 76.0 73.7 76.5 69.0 76.0C64.3 75.6 59.4 74.0 55.5 71.9C51.7 69.8 48.2 66.7 45.9 63.5C43.6 60.3 42.2 56.3 41.8 52.8C41.3 49.2 42.0 45.2 43.4 42.0C44.7 38.8 47.2 35.6 50.0 33.3C52.7 31.0 56.4 29.2 59.9 28.3C63.3 27.3 67.3 27.1 70.8 27.5C74.2 27.9 77.7 29.2 80.4 30.8C83.1 32.4 85.5 34.7 87.0 37.0C88.6 39.3 89.5 42.2 89.6 44.7C89.8 47.2 89.2 49.9 88.2 52.1C87.1 54.3 85.3 56.3 83.3 57.8C81.4 59.2 78.9 60.3 76.6 60.8C74.3 61.3 71.7 61.3 69.5 60.9C67.4 60.5 65.2 59.6 63.6 58.5C62.1 57.4 60.8 55.9 60.0 54.5C59.2 53.0 58.9 51.3 59.0 49.9C59.0 48.4 59.6 46.9 60.3 45.8C61.1 44.7 62.8 43.6 63.3 43.1', [32,73], [[63.3,43.1,-42,.75]]]
};
function gesto(nombre, ancho){
  var g = GESTOS[nombre], q = 'fill="none" stroke-linecap="round" stroke-linejoin="round" ';
  return '<svg class="gesto" viewBox="0 0 140 100" width="' + ancho + '" height="' + Math.round(ancho / 1.4) + '" role="img" aria-label="Movimiento de varita: ' + g[0] + '">' +
    (g[4] ? '<path d="' + g[4] + '" ' + q + 'stroke="#8b6a45" stroke-width="1.700"/>' : '') + '<path d="' + g[1] + '" ' + q + 'stroke="#b4701a" stroke-width="3.400" stroke-dasharray="9 7"/>' +
    g[3].map(function(f){ return '<path d="M-11 -8L1 0L-11 8" transform="translate(' + f[0] + ' ' + f[1] + ') rotate(' + f[2] + ')' + (f[3] ? ' scale(' + f[3] + ')' : '') + '" ' + q + 'stroke="#9b1c22" stroke-width="3.400"/>'; }).join('') +
    (g[2] ? '<circle cx="' + g[2][0] + '" cy="' + g[2][1] + '" r="4.600" fill="#2b1910"/>' : '') + '</svg>';
}
