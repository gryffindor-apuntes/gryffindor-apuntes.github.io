/* El pintor sin gráfica. Hay navegadores con la aceleración por gráfica apagada: ahí todo lo dibuja el procesador, y una hoja en 3D va a tirones.
   Este programa pinta la misma hoja punto por punto, en un hilo aparte: si la página está ocupada, la hoja no se entera.
   La forma y el movimiento salen de js/forma.js y las órdenes le llegan de js/hoja.js, que tiene la misma hoja por su lado (con el mismo «id»).
   El truco: el papel solo se dobla en una dirección (n). Lo que se ve en cada punto de la pantalla depende de a qué distancia está en esa
   dirección, así que por cada fotograma se calcula una tabla, y cada punto solo la consulta. */
'use strict';
importScripts('forma.js' + self.location.search); if (!self.requestAnimationFrame) throw new Error('aquí un hilo aparte no puede pintar');
var F = Forma, NP = F.NP, MASC = 0xff00ff, imul = Math.imul;
var M = null, cv = null, g = null, img = null, AN = 0, AL = 0;       /* el marco (dónde cae el libro dentro del lienzo), el lienzo y su tamaño en puntos */
var fotos = {}, hs = [], raf = 0, antes = 0, avisos = [], cuenta = { n:0, ms:0, peor:0, hueco:0 };

/* ================= La memoria =================
   Todo lo que se lee y se escribe punto a punto está en una sola memoria, la del bucle rápido. Ese bucle está escrito en WebAssembly;
   lo que hace se lee en herramientas/nucleo.py, que es quien lo pone aquí. */
var NUCLEO = 'AGFzbQEAAAABEQFgDH9/f399fX9/f39/fwF/AggBAWUBbQIAAQMCAQAHCAEEZmlsYQAACp4HAZsHFQF/AX8BfwF/AX8BewF7AXsBewF7AXsBfwF/AX8BfwF9AXsBewF7AXsBeyAAIgwgAUECdGohDSAK/QAEACETIAr9AAQQIRRBBCAJQRB0cv0RIR0CQCACQRB1Ig4gB08NACAGIA5BBXRqIhn9AAQAIhEgESAR/Q0ICQoLDA0ODwgJCgsMDQ4PIAT9E/3mAf3kASESIBIgE/1GIBIgFP1F/U79owFFDQADQCAAQQhqIA1LDQEgAiADQQF0aiIYQRB1Ig4gB08NASAEIAUgBZKSIRsgBiAOQQV0aiIa/QAEACIRIBEgEf0NCAkKCwwNDg8ICQoLDA0ODyAb/RP95gH95AEhHCAcIBP9RiAcIBT9Rf1O/aMBRQ0BIBIgEiAc/eQBQwAAAD/9E/3mAf0NAAECAwQFBgcQERITFBUWF/34ASIeQQ/9Ef1OIh8gH/2FASEfIB5BBP2sASIeIB79hQEgHf26ASEeIAggHv0bAGoiD/0CAwAiFkEE/YsBIA8gCWr9AgMAIBb9kQEgHyAf/Q0CAwIDAgMCAwIDAgMCAwID/ZUB/Y4BIRUgCCAe/RsBaiIP/QIDACIWQQT9iwEgDyAJav0CAwAgFv2RASAfIB/9DQYHBgcGBwYHBgcGBwYHBgf9lQH9jgEhICAVICD9DQABAgMEBQYHEBESExQVFhciFkEE/YsBIBUgIP0NCAkKCwwNDg8YGRobHB0eHyAW/ZEBIB8gH/0NAAEAAQABAAEEBQQFBAUEBf2VAf2OAUEB/Y0BIBn9CgMQ/YIBIhYgFv1mIRYgACAW/VsDAAAgAEEIaiEAIBghAiAbIQQgHCESIBohGQwACwsCQANAIAAgDU8NASACQRB1Ig4gB08NASAGIA5BBXRqIg79AAQAIhEgESAR/Q0ICQoLDA0ODwgJCgsMDQ4PIAT9E/3mAf3kASISIBP9RiASIBT9Rf1O/aMBRQ0BIBL9+AEiEv0bACEPIBL9GwEhECAIIBBBBHUgCWxqIA9BBHVBAnRqIhf9XQMA/YkBQRAgEEEPcSIQa/0Q/ZUBIBcgCWr9XQMA/YkBIBD9EP2VAf2OASALIA9BD3FBBHRq/QAEAP2VASIVIBUgFf0NCAkKCwwNDg8ICQoLDA0OD/2OASAO/V0DEP2+AUEQ/a0BIhYgFv2FASIWIBb9ZiEWIAAgFv0bADYCACAAQQRqIQAgAiADaiECIAQgBZIhBAwACwsgACAMa0ECdgs=';
var modulo = new WebAssembly.Module(Uint8Array.from(atob(NUCLEO), function(c){ return c.charCodeAt(0); })), mem = null, fila = null, U32, F32, U16, fin = 0, libres = {};
var PESOS = 0, LIM = 256, R = 2, NT = 0, BUF = 0, mesas = [];          /* R: entradas de la tabla por cada punto. NT: cuántas caben. BUF: el lienzo. mesas: sitio para las tablas de cada hoja */
function vistas(){ U32 = new Uint32Array(mem.buffer); F32 = new Float32Array(mem.buffer); U16 = new Uint16Array(mem.buffer); img = new ImageData(new Uint8ClampedArray(mem.buffer, BUF, AN * AL * 4), AN, AL); }
function pide(n){                               /* un trozo de memoria de n bytes */
  n = Math.ceil(n / 16) * 16; if (libres[n] && libres[n].length) return libres[n].pop();
  var p = fin; fin += n; if (fin > mem.buffer.byteLength) { mem.grow(Math.ceil((fin - mem.buffer.byteLength) / 65536) + 64); vistas(); } return p;
}
function suelta(p, n){ n = Math.ceil(n / 16) * 16; (libres[n] = libres[n] || []).push(p); }

/* ================= Las tablas de cada hoja ================= */
function tabla(p, dir){ return { p:p, d:dir, s0:0, n:0, sg:1, dx:0, y0:0, y1:0, ult:null }; }          /* d: 1 si se lee de menos a más */
var alturas = [], BAJO = 60;                    /* alturas: por hoja, a qué altura va la cara que sube. Por debajo de BAJO aún le da la sombra del suelo */
var ta = 0, tb = 0; function tramo(p, nx, ny, an){                     /* a la altura p del doblez, entre qué puntos (ta y tb, a lo largo del rodillo) hay página si mide «an» de ancho */
  var u = nx * p, v = ny * p, a, b; ta = -1e9; tb = 1e9;
  if (Math.abs(ny) > 1e-6) { a = u / ny; b = (u - an) / ny; ta = Math.min(a, b); tb = Math.max(a, b); } else if (u < 0 || u > an) return false;
  if (Math.abs(nx) > 1e-6) { a = -v / nx; b = (M.Hd - v) / nx; ta = Math.max(ta, Math.min(a, b)); tb = Math.min(tb, Math.max(a, b)); }
  return tb >= ta;
}
/* De la forma a las tablas: A, la cara que sube; B, el dorso que vuelve. De paso se apunta qué hay en alto en cada sitio, para la sombra. */
function prepara(h, i){
  F.dobla(h); h.S = casillas(i);
  if (!mesas[i]) mesas[i] = pide(NT * 64); h.alto = alturas[i] = alturas[i] || new Float32Array(NT); h.A = tabla(mesas[i], 1); h.B = tabla(mesas[i] + NT * 32, -1);
  var A = h.A, B = h.B, S = h.S, E = M.E, nx = h.n[0], ny = h.n[1], tx = -ny, ty = nx, an = (nx * h.a[0] + ny * h.a[1]) * E, w = h.w * E, xw = h.xw * E, zw = h.zw * E, P = h.perfil, D = F.CAMARA * E, l = h.lado;
  var cx = M.m ? M.Wd / 2 : 0, cy = M.Hd / 2, cn = nx * cx + ny * cy, ct = tx * cx + ty * cy, ancho = M.Wd + (h.pes.length ? 62 * E : 0), L = Math.max(0, nx * ancho + Math.max(0, ny * M.Hd)) - an, cf = Math.cos(h.fi), sf = Math.sin(h.fi);
  h.an = an; h.ct = ct; h.L = L; S.n = 0; h.posada = h.t > .9999 && Math.abs(h.q[1] - h.g[1]) < .5; if (L <= 0 || h.posada) return;
  A.sg = l; A.dx = l > 0 ? 0 : M.Wd * 16; B.sg = -l; B.dx = l > 0 ? M.Wd * 16 : 0; A.y0 = B.y0 = 1e9; A.y1 = B.y1 = -1e9;           /* la foto se lee en (sg·x + dx, y) */
  var ds = (an - L) / E - 170, dn = l * .42 * nx + .40 * ny, dt = l * .42 * tx + .40 * ty; S.s0 = ds; S.n = Math.min(NS, Math.ceil((L + Math.min(L, w)) / E + 340 >> 1)); S.limpia();      /* la luz viene de arriba a la izquierda: la sombra cae (.42, .40) por cada punto de altura */
  var T = A, p = null, s = -3, ya = false, tope = -1e9, X, Z, f;       /* empieza un poco antes del doblez, aún en plano */
  while (!ya) {
    if (s >= L) { s = L; ya = true; }
    if (s <= 0) { X = s; Z = f = 0; } else if (s < w) { var kk = s / w * NP, i0 = (kk | 0) * 3, fr = kk - (kk | 0), i1 = Math.min(NP * 3, i0 + 3); X = (P[i0] + (P[i1] - P[i0]) * fr) * E; Z = Math.max(0, P[i0 + 1] + (P[i1 + 1] - P[i0 + 1]) * fr) * E; f = P[i0 + 2] + (P[i1 + 2] - P[i0 + 2]) * fr; } else { X = xw + (s - w) * cf; Z = Math.max(0, zw + (s - w) * sf); f = h.fi; }
    var wc = 1 - Z / D, Sn = cn + (an + X - cn) / wc, q = { S:Sn, pn:an + s, wc:wc, f:f, z:Z / E, r:0, g:0, b:0 };
    if (T === A && Sn < tope - .01) { T = B; punto(T, p, h, true); } if (Sn > tope) tope = Sn;
    /* de dónde a dónde llega la página a esta altura del doblez, a lo largo del rodillo */
    if (tramo(q.pn, nx, ny, ancho)) { var Ya = ny * Sn + ty * (ct + (ta - ct) / wc), Yb = ny * Sn + ty * (ct + (tb - ct) / wc); T.y0 = Math.min(T.y0, Ya, Yb); T.y1 = Math.max(T.y1, Ya, Yb); }
    if (tramo(q.pn, nx, ny, M.Wd)) {            /* las pestañas no dan sombra */
      var z = q.z, c = F.suave(2, 26, z), Bn = (an + X) / E, a = ta / E, b = tb / E, o = T === A ? S.sube : S.vuelve;
      apunta(S, o.luz, Bn + z * dn, c, 0, a + z * dt, b + z * dt); apunta(S, o.cenit, Bn, c * (1 - Math.min(z, 420) / 560), F.suave(.4, 5, z) * Math.exp(-z / 34), a, b);
    }
    punto(T, q, h, !p); p = q; if (!ya) s += s < w ? 1 : 1.9;
  }
  A.tope = B.tope = tope;
  var k = 0; while (k < A.n && h.alto[k] < BAJO) k++; h.sube = A.s0 + k / R;                    /* hasta dónde hay que mirar */
}
function punto(T, q, h, primero){               /* un punto más de la forma: se rellena la tabla desde el anterior */
  luz(q, T.d > 0, h); if (primero) { T.ult = q; T.s0 = T.d > 0 ? Math.floor(q.S) : Math.ceil(q.S) + 1; return; }
  var p = T.ult, d = T.d, a = (p.S - T.s0) * d * R, b = (q.S - T.s0) * d * R, i, z, nx = h.n[0], ny = h.n[1], ct = h.ct; T.ult = q; if (b <= a) return;
  a = T.n ? Math.max(0, Math.ceil(a)) : 0; z = Math.min(NT - 1, Math.floor(b)); var j0 = (p.S - T.s0) * d * R, ju = 1 / (b - j0);
  for (i = a; i <= z; i++) {                    /* por entrada: el punto de la hoja, (x + xt·s, y + yt·s) en dieciseisavos, y la luz */
    var k = Math.max(0, (i - j0) * ju), pn = p.pn + (q.pn - p.pn) * k, wc = 16 * (p.wc + (q.wc - p.wc) * k), o = (T.p >> 2) + i * 8, u = o * 2 + 8;
    F32[o] = (nx * pn - ny * ct) * 16 * T.sg + T.dx + 8; F32[o + 1] = (ny * pn + nx * ct) * 16 + 8; F32[o + 2] = -ny * wc * T.sg; F32[o + 3] = nx * wc;
    U16[u] = p.r + (q.r - p.r) * k; U16[u + 1] = p.g + (q.g - p.g) * k; U16[u + 2] = p.b + (q.b - p.b) * k; U16[u + 3] = 256; if (d > 0) h.alto[i] = p.z + (q.z - p.z) * k;
  }
  if (z + 1 > T.n) T.n = z + 1;
}
var LX = -.4457, LY = -.4754, LZ = .7584, MX = LX / 1.8758, MY = LY / 1.8758, MZ = (LZ + 1) / 1.8758;       /* la luz viene de arriba a la izquierda; M, a medio camino del ojo, para el brillo */
function luz(q, cara, h){                       /* cuánta luz le da: 256 es la de la página quieta */
  var s = Math.sin(q.f), c = Math.cos(q.f), l = cara ? 1 : -1, Nx = -h.n[0] * s * h.lado * l, Ny = -h.n[1] * s * l, Nz = c * l;
  var v = Nx * LX + Ny * LY + Nz * LZ, d = Math.max(v, 0) / LZ, t = Math.max(-v, 0) / LZ, y = .56 + .44 * Math.min(d, 1.2), e = .10 * F.suave(0, 80, q.z) * (Math.pow(Math.max(Nx * MX + Ny * MY + Nz * MZ, 0), 26) - .19);
  q.r = 256 * (y + .27 * t + e / .95) + .5; q.g = 256 * (y * (.95 + .05 * y) + .216 * t + e * .93 / .87) + .5; q.b = 256 * (y * (.86 + .14 * y) + .146 * t + e * .78 / .69) + .5;
}

/* ================= La sombra =================
   Un mapa pequeño del cuaderno, con un punto cada CEL medidas de hoja: lo que está en alto, visto desde la luz y desde arriba, y luego difuminado.
   Es la misma cuenta que hace js/hoja.js con la gráfica. Todo lo de aquí va en medidas de hoja, no en puntos de la pantalla. */
var CEL = 6, NS = 1200, cajas = [], mapa = null;
function tira(){ return { v:new Float32Array(NS), c:new Float32Array(NS), a:new Float32Array(NS), b:new Float32Array(NS), k:-1 }; }           /* v: cuánta sombra da; c: cuánto roza el suelo; de a a b, a lo largo del rodillo */
function casillas(i){                           /* por hoja: lo que sube y lo que vuelve por encima, cada cosa visto desde la luz y desde arriba */
  return cajas[i] = cajas[i] || { s0:0, n:0, sube:{ luz:tira(), cenit:tira() }, vuelve:{ luz:tira(), cenit:tira() }, limpia:function(){ var s = this; ['sube', 'vuelve'].forEach(function(p){ [s[p].luz, s[p].cenit].forEach(function(o){ o.k = -1; o.v.fill(0, 0, s.n); o.c.fill(0, 0, s.n); }); }); } };
}
function apunta(S, o, s, v, c, a, b){           /* en la casilla de s. Si se ha saltado alguna desde la anterior, también */
  var k = (s - S.s0) / 2 | 0, j = o.k < 0 ? k : o.k; o.k = k; if (j < k) j++; else if (j > k) j--;
  for (;; j += j < k ? 1 : -1) { if (j >= 0 && j < S.n) { if (!o.v[j] && !o.c[j] || a < o.a[j]) o.a[j] = a; if (!o.v[j] && !o.c[j] || b > o.b[j]) o.b[j] = b; if (v > o.v[j]) o.v[j] = v; if (c > o.c[j]) o.c[j] = c; } if (j === k) return; }
}
function dentro(o, k, st){ var d = Math.min(st - o.a[k], o.b[k] - st) / CEL + .5; return d <= 0 ? 0 : d < 1 ? d : 1; }
function sombrea(){                             /* el mapa, con todas las hojas que hay en el aire */
  var m = mapa, i, j, k; if (!m) { m = mapa = M.m ? { x:-M.W * .35, y:-60, an:Math.ceil(M.W * 1.6 / CEL), al:Math.ceil((M.H + 120) / CEL) } : { x:-M.W - 150, y:-110, an:Math.ceil((2 * M.W + 300) / CEL), al:Math.ceil((M.H + 220) / CEL) }; ['s', 'c', 'x1'].forEach(function(q){ m[q] = new Float32Array(m.an * m.al); }); m.suma = new Float32Array(m.an); m.i0 = new Int32Array(m.al); m.i1 = new Int32Array(m.al); m.fila = new Float32Array(m.an + 1); }
  m.s.fill(0); m.c.fill(0); m.Y = -1; var ca = m.an, cb = 0, fa = m.al, fb = 0;                         /* de qué columna a qué columna y de qué fila a qué fila hay algo */
  hs.forEach(function(h){
    var S = h.S; if (h.posada || !(h.L > 0)) return; var nx = h.n[0], ny = h.n[1], l = h.lado, s1 = S.s0 + S.n * 2, G = [S.sube.luz, S.vuelve.luz], C = [S.sube.cenit, S.vuelve.cenit];
    for (j = 0; j < m.al; j++) {
      var by = m.y + (j + .5) * CEL, a = 0, b = m.an, p, q; if (nx > 1e-4) { p = l * (S.s0 - ny * by) / nx; q = l * (s1 - ny * by) / nx; a = Math.max(0, Math.floor((Math.min(p, q) - m.x) / CEL)); b = Math.min(m.an, Math.ceil((Math.max(p, q) - m.x) / CEL)); }
      var bx = l * (m.x + (a + .5) * CEL), sn = (nx * bx + ny * by - S.s0) / 2, st = -ny * bx + nx * by, dn = nx * l * CEL / 2, dt = -ny * l * CEL, o = j * m.an + a;
      for (i = a; i < b; i++, o++, sn += dn, st += dt) {
        if (sn < 0 || (k = sn | 0) >= S.n) continue; var r = 0, u = 0, c = 0, g, w, v;
        for (g = 0; g < 2; g++) { if ((v = G[g].v[k]) > r && (w = dentro(G[g], k, st) * v) > r) r = w; if ((C[g].v[k] > u || C[g].c[k] > c) && (w = dentro(C[g], k, st)) > 0) { u = Math.max(u, C[g].v[k] * w); c = Math.max(c, C[g].c[k] * w); } }
        if (r + u + c === 0) continue; r = 1 - (1 - .44 * r) * (1 - .34 * u); if (r > m.s[o]) m.s[o] = r; if (c > m.c[o]) m.c[o] = c; if (i < ca) ca = i; if (i >= cb) cb = i + 1; if (j < fa) fa = j; fb = Math.max(fb, j + 1);
      }
    }
  });
  m.i0.fill(m.an); m.i1.fill(0); if (cb <= ca) return;
  ca = Math.max(0, ca - 11); cb = Math.min(m.an, cb + 11); fa = Math.max(0, fa - 11); fb = Math.min(m.al, fb + 11);
  for (k = 0; k < 2; k++) { ancho(m.s, m.x1, 5, ca, cb, fa, fb); alto(m.x1, m.s, 5, ca, cb, fa, fb); ancho(m.c, m.x1, 1, ca, cb, fa, fb); alto(m.x1, m.c, 1, ca, cb, fa, fb); }      /* dos pasadas de media: casi una campana */
  for (j = fa; j < fb; j++) for (i = ca, k = j * m.an + ca; i < cb; i++, k++) { var t = m.s[k] = 1 - (1 - m.s[k]) * (1 - .40 * m.c[k]); if (t > .004) { if (i < m.i0[j]) m.i0[j] = i; m.i1[j] = i + 1; } }
}
function ancho(de, a, r, ca, cb, fa, fb){ var n = mapa.an, k = 1 / (2 * r + 1); for (var j = fa; j < fb; j++) { var o = j * n, s = 0, i; for (i = ca; i < ca + r; i++) s += de[o + i]; for (i = ca; i < cb; i++) { if (i + r < cb) s += de[o + i + r]; if (i - r - 1 >= ca) s -= de[o + i - r - 1]; a[o + i] = s * k; } } }
function alto(de, a, r, ca, cb, fa, fb){ var n = mapa.an, k = 1 / (2 * r + 1), s = mapa.suma, i, j; s.fill(0); for (j = fa; j < fa + r; j++) for (i = ca; i < cb; i++) s[i] += de[j * n + i]; for (j = fa; j < fb; j++) { var o = j * n, m = o + r * n, q = o - (r + 1) * n, x = j + r < fb, y = j - r - 1 >= fa; for (i = ca; i < cb; i++) { if (x) s[i] += de[m + i]; if (y) s[i] -= de[q + i]; a[o + i] = s[i] * k; } } }
function renglon(Y){                            /* la sombra a la altura de la fila Y, lista para leerla de izquierda a derecha. Devuelve si hay algo */
  var m = mapa; if (m.Y === Y) return m.b > m.a; m.Y = Y; m.a = m.b = 0; var v = ((Y + .5 - M.oy) / M.E - m.y) / CEL - .5, j = Math.floor(v), f = v - j; if (j < 0 || j >= m.al - 1) return false;
  var a = Math.min(m.i0[j], m.i0[j + 1]), b = Math.max(m.i1[j], m.i1[j + 1]), o = j * m.an, z = m.fila; if (b <= a) return false; a = Math.max(0, a - 1); b = Math.min(m.an, b + 1);
  for (var i = a; i < b; i++) z[i] = m.s[o + i] + (m.s[o + m.an + i] - m.s[o + i]) * f; m.a = Math.ceil(M.ox + (m.x + (a + .5) * CEL) * M.E); m.b = Math.floor(M.ox + (m.x + (b - .5) * CEL) * M.E) - 2; return m.b > m.a;
}

/* ================= Pintar =================
   Por cada fila se apunta de dónde a dónde se ha tocado (a, b), para borrarlo la próxima vez, y qué parte tapa ya del todo la hoja (oa, ob). */
var suc = null;
function marca(Y, a, b){ if (a < suc.a[Y]) suc.a[Y] = a; if (b > suc.b[Y]) suc.b[Y] = b; }
function tapa(Y, a, b){ if (a < suc.oa[Y]) suc.oa[Y] = a; if (b > suc.ob[Y]) suc.ob[Y] = b; }
function redondeo(y, alto){ var r = 5 * M.E, d = Math.min(y + .5, alto - y - .5); return d >= r ? 0 : Math.round(r - Math.sqrt(r * r - (r - d) * (r - d))); }       /* en el móvil las hojas tienen las esquinas redondas */
function oscurece(c, s, ex){                    /* ex: lo que se perdió del rojo al cortarlo en 255 */
  var q = 256 - s, d = 0xff000000 | (imul(c & MASC, q) >>> 8 & MASC) + (imul(0x040021, s) >>> 8 & MASC) | (imul(c >>> 8 & 255, q) + 14 * s >>> 8) << 8; if (!ex || (c & 255) < 255) return d; return (d & 255) + ex > 255 ? d | 255 : d + ex;
}
function copia(o, t, l, a, b){ if (b <= a) return; if (l > 0) U32.copyWithin(o + a, t + a, t + b); else U32.copyWithin(o - b, t + M.Wd - b, t + M.Wd - a); }
function plana(h, f, otra){                     /* lo que sigue pegado al libro: una copia tal cual, con la sombra que le caiga. otra: la hoja entera, ya posada al otro lado */
  var nx = h.n[0], ny = h.n[1], l = otra ? -h.lado : h.lado, Wd = M.Wd, alto = Math.min(f.al - 2, Math.ceil(M.Hd)), T = f.p >> 2, TW = f.an, B = BUF >> 2, X = M.ox, doblada = h.L > 0 && !otra;
  for (var y = 0; y < alto; y++) {
    var Y = M.oy + y; if (Y < 0 || Y >= AL) continue; var r = M.m ? redondeo(y, alto) : 0, n = Math.min(Wd - r, doblada ? Math.max(0, Math.ceil((h.an - ny * (y + .5)) / nx - .5)) : 1e9), t = T + (y + 1) * TW + 1, o = B + Y * AN + X; if (n <= r) continue;
    var ca = suc.ca[Y], cb = suc.cb[Y]; if (l > 0) { ca -= X; cb -= X; } else { var z = ca; ca = X - cb; cb = X - z; } if (cb <= r || ca >= n) ca = cb = n;         /* de ca a cb ya está el dorso, que va por encima */
    if (l > 0) { marca(Y, X + r, X + n); tapa(Y, X + r, X + n); } else { marca(Y, X - n, X - r); tapa(Y, X - n, X - r); }
    trozo(r, Math.min(n, ca)); trozo(cb, n);
  }
  function trozo(a, b){ if (b <= a) return; copia(o, t, l, a, b); if (doblada && renglon(Y)) { if (l > 0) apaga(h, Y, X + a, X + b); else apaga(h, Y, X - b, X - a); } }
}

/* Una cara curva. Por dentro va el bucle rápido; el canto, con transparencia, se hace aquí. solo: apunta lo que tapa y deja el canto para luego. */
function curva(h, T, f, solo){
  var n = T.n; if (n < 2 || !f) return; var nx = h.n[0], ny = h.n[1], l = h.lado, ox = M.ox, oy = M.oy, ct = h.ct, a1 = M.Wd * 16 + 8, b1 = M.Hd * 16 + 8, dj = nx * l * R * T.d, ds = -ny * l, tb = T.p >> 2, antes = -1, X, u, v, k;
  F32.set([16, 16, -1e30, -1e30, M.Wd * 16, M.Hd * 16, 1e30, 1e30], LIM >> 2);
  var sa = T.d > 0 ? T.s0 : T.s0 - (n - 1) / R, sb = Math.min(T.tope, T.d > 0 ? T.s0 + (n - 1) / R : T.s0), foto = f.p, paso = f.an * 4, p0, p1;
  function borde(X){                            /* cuánto le falta a este punto para salirse de la hoja, en dieciseisavos: negativo, ya está fuera */
    var bx = l * (X + .5 - ox), s = -ny * bx + nx * by - ct; k = (nx * bx + ny * by - T.s0) * R * T.d | 0; if (k < 0 || k >= n) return -99; var o = tb + k * 8; u = F32[o] + F32[o + 2] * s; v = F32[o + 1] + F32[o + 3] * s; return Math.min(u - 8, a1 - u, v - 8, b1 - v); }
  for (var Y = Math.max(0, Math.floor(T.y0 + oy) - 1), fin = Math.min(AL, Math.ceil(T.y1 + oy) + 1); Y < fin; Y++) {
    var by = Y + .5 - oy, xa = 0, xb = AN; if (nx > 1e-4) { p0 = (sa - ny * by) / nx; p1 = (sb - ny * by) / nx; if (l > 0) { xa = Math.max(0, Math.ceil(ox + p0 - .5)); xb = Math.min(AN, Math.floor(ox + p1 - .5) + 1); } else { xa = Math.max(0, Math.ceil(ox - p1 - .5)); xb = Math.min(AN, Math.floor(ox - p0 - .5) + 1); } } if (xa >= xb) continue;
    /* dónde empieza en esta fila: cerca de donde empezaba en la anterior */
    X = antes < 0 ? xa : Math.max(xa, Math.min(xb - 1, antes)); if (borde(X) > -8) while (X > xa && borde(X - 1) > -8) X--; else { var de = X; while (X < xb && borde(X) <= -8) X++; if (X >= xb) { X = de - 1; while (X >= xa && borde(X) <= -8) X--; if (X < xa) continue; while (X > xa && borde(X - 1) > -8) X--; } }
    antes = X; var X0 = X, o0 = BUF + Y * AN * 4, ta = 0, te = 0, ca = solo ? 0 : suc.ca[Y], cb = solo ? 0 : suc.cb[Y];      /* de ca a cb ya está el dorso, que va por encima: ahí no se pinta */
    while (X < xb) {
      if (X >= ca && X < cb) { X = cb; continue; }
      var e = borde(X); if (e <= -8) break;
      if (e >= 8) { var bx = l * (X + .5 - ox), m = fila(o0 + X * 4, (X < ca ? Math.min(xb, ca) : xb) - X, (nx * bx + ny * by - T.s0) * R * T.d * 65536, dj * 65536, -ny * bx + nx * by - ct, ds, T.p, n, foto, paso, LIM, PESOS); if (m > 0) { if (!solo) { tapa(Y, X, X + m); if (T.d > 0 && renglon(Y)) apaga(h, Y, X, X + m, by); } else if (m > te - ta) { ta = X; te = X + m; } X += m; continue; } e = 8; }
      if (solo) solo.push(Y, X, k, u, v, e); else mezcla((o0 >> 2) + X, f, u / 16, v / 16, Math.min(1, (e + 8) / 16), tb * 2 + k * 16 + 8);
      X++;
    }
    marca(Y, X0, Math.min(X, xb)); if (te > ta) { tapa(Y, ta, te); suc.ca[Y] = ta; suc.cb[Y] = te; }
  }
}
function apaga(h, Y, xa, xb, by){               /* la sombra sobre lo ya pintado, de xa a xb. Con by, sobre la cara que sube: cuanto más arriba, menos */
  var m = mapa, nx = h.n[0], ny = h.n[1], l = h.lado, o = (BUF >> 2) + Y * AN, z = m.fila, sube = by !== undefined, lz = (h.A.p >> 1) + 8, s, x; if (sube && nx > 1e-4) { x = M.ox + l * (h.sube - ny * by) / nx; if (l > 0) xb = Math.min(xb, Math.ceil(x)); else xa = Math.max(xa, Math.floor(x)); }
  xa = Math.max(xa, m.a); xb = Math.min(xb, m.b); if (xa >= xb) return; var du = 2 / (M.E * CEL), u = ((xa + 1 - M.ox) / M.E - m.x) / CEL - .5, k = 0, dk = 0; if (sube) { k = (nx * l * (xa + 1 - M.ox) + ny * by - h.A.s0) * R; dk = nx * l * 2 * R; }
  for (x = xa; x < xb; x += 2, u += du, k += dk) {
    var i = u | 0; s = z[i] + (z[i + 1] - z[i]) * (u - i); if (sube) { if (k < 0 || k >= h.A.n) continue; var y = h.alto[k | 0]; if (y > 6) { if (y >= BAJO) continue; s *= 1 - F.suave(6, BAJO, y); } }
    s = s * 256 | 0; if (!s) continue; var ex = sube ? Math.max(0, .957 * U16[lz + (k | 0) * 16] - 255) * (256 - s) >> 8 : 0;      /* donde le da de lleno la luz, el rojo del papel se pasa de 255 y ya venía cortado: se le devuelve lo que le falta */
    U32[o + x] = oscurece(U32[o + x], s, ex); if (x + 1 < xb) U32[o + x + 1] = oscurece(U32[o + x + 1], s, ex);
  }
}
function cantos(l, T, f){ for (var i = 0, t = (T.p >> 1) + 8; i < l.length; i += 6) mezcla((BUF >> 2) + l[i] * AN + l[i + 1], f, l[i + 3] / 16, l[i + 4] / 16, Math.min(1, (l[i + 5] + 8) / 16), t + l[i + 2] * 16); }
function mezcla(o, f, u, v, cob, kl){           /* un punto con transparencia, sin prisa. kl: dónde está su luz; 0, tal cual */
  var iu = Math.floor(u), iv = Math.floor(v), fu = u - iu, fv = v - iv, q = (f.p >> 2) + iv * f.an + iu, r = 0, g = 0, b = 0, a = 0, i; if (iu < 0 || iv < 0 || iu >= f.an - 1 || iv >= f.al - 1) return;
  for (i = 0; i < 4; i++) { var P = U32[q + (i & 1) + (i > 1 ? f.an : 0)], w = (i & 1 ? fu : 1 - fu) * (i > 1 ? fv : 1 - fv) * (P >>> 24) / 255; a += w; r += (P & 255) * w; g += (P >>> 8 & 255) * w; b += (P >>> 16 & 255) * w; } if (a < .004) return;
  r /= a; g /= a; b /= a; if (kl) { r = Math.min(255, r * U16[kl] / 256); g = Math.min(255, g * U16[kl + 1] / 256); b = Math.min(255, b * U16[kl + 2] / 256); } a *= cob; encima(o, r, g, b, a);
}
function encima(o, r, g, b, a){ var d = U32[o], da = (d >>> 24) / 255 * (1 - a), t = a + da; U32[o] = Math.round(t * 255) << 24 | (b * a + (d >>> 16 & 255) * da) / t << 16 | (g * a + (d >>> 8 & 255) * da) / t << 8 | (r * a + (d & 255) * da) / t; }

function sombra(){                              /* sobre las páginas quietas: solo un tono oscuro que deja ver lo de debajo. También un poco por fuera, sobre las tapas */
  var E = M.E, f = Math.ceil(46 * E), X0 = M.m ? M.ox : M.ox - M.Wd, X1 = M.ox + M.Wd, alto = Math.round(M.Hd);
  for (var Y = Math.max(0, M.oy - f), fin = Math.min(AL, M.oy + alto + f); Y < fin; Y++) {
    if (!renglon(Y)) continue; var by = Y + .5 - M.oy, fy = Math.max(-by, by - M.Hd) / E, a = Math.max(0, mapa.a, X0 - f), b = Math.min(AN, mapa.b, X1 + f), oa = suc.oa[Y], ob = suc.ob[Y]; if (hs.length > 1 || ob <= oa) oa = ob = b;
    tramos(Y, a, Math.min(b, oa), fy); tramos(Y, Math.max(a, ob), b, fy);
  }
  function tramos(Y, a, b, fy){ if (b <= a) return; if (fy > -1) { tono(Y, a, b, fy); return; } tono(Y, a, Math.min(b, X0 + 2), fy); tono(Y, Math.max(a, X0 + 2), Math.min(b, X1 - 2)); tono(Y, Math.max(a, X1 - 2), b, fy); }
  function tono(Y, xa, xb, fy){                 /* cambia tan poco que basta con calcularlo un punto sí y otro no. Con fy: cerca del borde de la página o por fuera */
    if (xa >= xb) return; var z = mapa.fila, B = (BUF >> 2) + Y * AN, u = ((xa + 1 - M.ox) / E - mapa.x) / CEL - .5, du = 2 / (E * CEL), pri = -1, ult = -1;
    for (var x = xa; x < xb; x += 2, u += du) {
      var o = B + x, dos = x + 1 < xb; if (U32[o] >>> 24 === 255 && (!dos || U32[o + 1] >>> 24 === 255)) continue; var i = u | 0, s = z[i] + (z[i + 1] - z[i]) * (u - i);
      if (fy !== undefined) { var d = Math.max(fy, (X0 - x - 1) / E, (x + 1 - X1) / E); s *= (1 - .72 * F.suave(-1, 1, d)) * (1 - F.suave(10, 46, d)); } if (s < .004) continue; if (pri < 0) pri = x; ult = x + 2;
      for (var q = o + (dos ? 2 : 1); o < q; o++) { var c = U32[o], op = c >>> 24; if (!op) U32[o] = s * 255 << 24 | 0x040e21; else if (op < 255) { var a = op / 255, t = s * (1 - a), v = a + t; U32[o] = Math.round(v * 255) << 24 | ((c >>> 16 & 255) * a + 4 * t) / v << 16 | ((c >>> 8 & 255) * a + 14 * t) / v << 8 | ((c & 255) * a + 33 * t) / v; } }
    }
    if (pri >= 0) marca(Y, pri, Math.min(xb, ult));
  }
}
function pestanas(h, T, cara){                  /* las que van pegadas a esta hoja. En su lámina van todas: arriba como se ven en la derecha, debajo como en la izquierda */
  var f = fotos[h.atlas]; if (!f) return; var E = M.E, de = cara === (h.lado > 0), nx = h.n[0], ny = h.n[1], l = h.lado, sube = !!T && T.n > 1, tb = T ? T.p >> 2 : 0;
  h.pes.forEach(function(j){
    var y0 = 14 + j * 107, x0 = M.W + 1 + (j === h.asoma ? 6 * F.suave(.6, 1, l > 0 ? h.t : 1 - h.t) : 0), a0 = x0 * E, a1 = (x0 + 62) * E, b0 = (y0 - 10) * E, b1 = (y0 + 111) * E, sx = de ? 1 : -1, dx = (de ? j * 76 + 12 - x0 : j * 76 + 64 + x0) * E, dy = ((de ? 12 : 137) - y0) * E, X, Y;
    if (h.posada) { lisa(-l, 1e9); return; } if (cara) lisa(l, sube ? T.s0 : 1e9); if (!sube) return;
    /* por dónde anda en la pantalla: se mira en unas cuantas entradas de la tabla */
    var xi = 1e9, xf = -1e9, yi = 1e9, yf = -1e9, i, c; for (i = 0; i < T.n; i += 6) { var s = T.s0 + T.d * i / R, o = tb + i * 8; for (c = 0; c < 2; c++) { var py = c ? b1 : b0, st = nx ? (py - (F32[o + 1] - 8) / 16) / (F32[o + 3] / 16) : 0, px = ((F32[o] - 8 - T.dx) * T.sg + F32[o + 2] * T.sg * st) / 16; if (px < a0 - 9 || px > a1 + 9) continue; var t = st + h.ct, Xp = M.ox + l * (nx * s - ny * t), Yp = M.oy + ny * s + nx * t; xi = Math.min(xi, Xp); xf = Math.max(xf, Xp); yi = Math.min(yi, Yp); yf = Math.max(yf, Yp); } }
    for (Y = Math.max(0, Math.floor(yi) - 4); Y < Math.min(AL, yf + 4); Y++) { var pri = -1, ult = 0; for (X = Math.max(0, Math.floor(xi) - 6); X < Math.min(AN, xf + 6); X++) {
      if (cara && X >= suc.ca[Y] && X < suc.cb[Y]) continue;
      var bx = l * (X + .5 - M.ox), by = Y + .5 - M.oy, S = nx * bx + ny * by, k = (S - T.s0) * R * T.d | 0; if (S > T.tope || cara && S < T.s0 || k < 0 || k >= T.n) continue; var e = -ny * bx + nx * by - h.ct, q = tb + k * 8, hx = ((F32[q] - 8 - T.dx) + F32[q + 2] * e) * T.sg / 16, hy = (F32[q + 1] - 8 + F32[q + 3] * e) / 16; if (hx < a0 || hx > a1 || hy < b0 || hy > b1) continue;
      mezcla((BUF >> 2) + Y * AN + X, f, sx * hx + dx + .5, hy + dy + .5, 1, q * 2 + 8); if (pri < 0) pri = X; ult = X + 1; } if (pri >= 0) marca(Y, pri, ult); }
    function lisa(la, hasta){                   /* en plano, en el lado «la»: toda, o lo que aún no ha llegado al doblez */
      for (var Y = Math.max(0, Math.ceil(M.oy + b0 - .5)); Y < Math.min(AL, M.oy + b1 - .5); Y++) {
        var by = Y + .5 - M.oy, co = AN, fi = 0; for (var b = Math.ceil(a0 - .5); b < a1 - .5; b++) { if (nx * (b + .5) + ny * by >= hasta) continue; var X = la > 0 ? M.ox + b : M.ox - 1 - b; if (X < 0 || X >= AN || cara && X >= suc.ca[Y] && X < suc.cb[Y]) continue; mezcla((BUF >> 2) + Y * AN + X, f, sx * (b + .5) + dx + .5, by + dy + .5, 1, 0); if (X < co) co = X; if (X >= fi) fi = X + 1; }
        if (fi > co) marca(Y, co, fi);
      }
    }
  });
}
function foto(id, supl){ return fotos[id] || fotos[supl] || null; }
function pinta(seco){                           /* seco: solo de ensayo, sin que se vea */
  if (!mem) return; var t0 = performance.now(), Y, B = BUF >> 2, s = suc, x = s.pa; s.pa = s.a; s.a = x; x = s.pb; s.pb = s.b; s.b = x;
  for (Y = 0; Y < AL; Y++) if (s.pb[Y] > s.pa[Y]) U32.fill(0, B + Y * AN + s.pa[Y], B + Y * AN + s.pb[Y]);
  s.a.fill(AN); s.b.fill(0); s.oa.fill(AN); s.ob.fill(0); s.ca.fill(0); s.cb.fill(0);
  hs.forEach(prepara); sombrea();
  if (hs.length === 1) {                        /* una sola: primero lo de encima, y lo que tapa ya no se pinta */
    var h = hs[0], c = foto(h.cara, h.supl[0]), d = foto(h.dorso, h.supl[1]), l = [];
    if (h.posada) { if (d) plana(h, d, true); if (h.pes.length) pestanas(h, null, false); } else { curva(h, h.B, d, l); if (c) { plana(h, c); curva(h, h.A, c); } if (h.pes.length) pestanas(h, h.A, true); if (d) cantos(l, h.B, d); if (h.pes.length) pestanas(h, h.B, false); }
  } else {                                      /* varias: de abajo arriba. Primero lo plano y lo que sube; luego los dorsos, que van por encima */
    hs.slice().sort(function(a, b){ return a.capas[0] - b.capas[0]; }).forEach(function(h){ var f = foto(h.cara, h.supl[0]); if (h.posada || !f) return; plana(h, f); curva(h, h.A, f); if (h.pes.length) pestanas(h, h.A, true); });
    hs.slice().sort(function(a, b){ return a.capas[1] - b.capas[1]; }).forEach(function(h){ var f = foto(h.dorso, h.supl[1]); if (!f) return; if (h.posada) plana(h, f, true); else curva(h, h.B, f); if (h.pes.length) pestanas(h, h.B, false); });
  }
  sombra();
  var a = AN, b = 0, y0 = AL, y1 = 0; for (Y = 0; Y < AL; Y++) { var p = Math.min(s.a[Y], s.pa[Y]), q = Math.max(s.b[Y], s.pb[Y]); if (q <= p) continue; if (p < a) a = p; if (q > b) b = q; if (Y < y0) y0 = Y; y1 = Y + 1; }
  a = Math.max(0, a); b = Math.min(AN, b); if (seco) return; if (b > a) g.putImageData(img, 0, 0, a, y0, b - a, y1 - y0);
  var ms = performance.now() - t0; cuenta.n++; cuenta.ms += ms; if (ms > cuenta.peor) cuenta.peor = ms;
}

/* ================= Las órdenes ================= */
function anda(){ if (!raf) { antes = 0; raf = requestAnimationFrame(cuadro); } }
function cuadro(t){
  raf = 0; var dt = antes ? Math.min(.05, (t - antes) / 1000) : .016; if (antes && t - antes > cuenta.hueco) cuenta.hueco = t - antes; antes = t;
  hs.forEach(function(h){ if (h.paso) h.paso(dt); }); pinta();
  if (avisos.length) { var v = avisos; avisos = []; requestAnimationFrame(function(){ postMessage({ q:'pintado', n:v }); }); }      /* en el fotograma siguiente, este ya está en pantalla */
  if (hs.some(function(h){ return h.paso; })) raf = raf || requestAnimationFrame(cuadro);
}
function busca(id){ return hs.filter(function(h){ return h.id === id; })[0]; }
var ORDENES = {
  lienzo:function(d){ cv = d.cv; g = cv.getContext('2d', { willReadFrequently:true }); },
  marco:function(d){                            /* al empezar y cada vez que cambia el tamaño: memoria nueva, y vuelta a empezar */
    M = d; F.mide(d.W, d.H, d.m); AN = d.an; AL = d.al; cv.width = AN; cv.height = AL; fotos = {}; hs = []; mesas = []; libres = {}; mapa = null;
    NT = Math.ceil((Math.hypot(d.Wd + 62 * d.E, d.Hd) + 60) * R); alturas = []; BUF = 512; fin = BUF + Math.ceil(AN * AL / 4) * 16;
    mem = new WebAssembly.Memory({ initial:Math.ceil((fin + NT * 128 + d.Wd * d.Hd * 48) / 65536) }); fila = new WebAssembly.Instance(modulo, { e:{ m:mem } }).exports.fila; vistas();
    for (var k = 0; k < 16; k++) for (var l = 0; l < 8; l++) U16[(PESOS >> 1) + k * 8 + l] = l < 4 ? 16 - k : k;
    suc = {}; ['a', 'b', 'pa', 'pb', 'oa', 'ob', 'ca', 'cb'].forEach(function(k){ suc[k] = new Int32Array(AL); });
  },
  foto:function(d){ ORDENES.olvida(d); var n = d.an * d.al * 4, p = pide(n); U32.set(new Uint32Array(d.px), p >> 2); fotos[d.id] = { p:p, n:n, an:d.an, al:d.al }; if (hs.length) anda(); },
  olvida:function(d){ var f = fotos[d.id]; if (f) { suelta(f.p, f.n); delete fotos[d.id]; } },
  nueva:function(d){ var h = F.hace(d); ['id', 'cara', 'dorso', 'supl', 'pes', 'asoma', 'capas', 'atlas'].forEach(function(k){ h[k] = d[k]; }); h.n0 = 0; hs.push(h); anda(); },
  quita:function(d){ hs = hs.filter(function(h){ return h.id !== d.id; }); anda(); },
  vuela:function(d){ var h = busca(d.id); if (!h) return; h.mando = F.vuela(h, d.dura, d.vuelta, anda); h.mando.onfinish = function(){ postMessage({ q:'posada', id:h.id, n:h.n0 }); }; },
  orden:function(d){ var h = busca(d.id); if (h && h.mando) { h.n0 = d.n; h.mando[d.f].apply(null, d.a); } },      /* n: qué orden es. Vuelve con «posada»: si entretanto se ha mandado otra, ya no cuenta */
  pon:function(d){ var h = busca(d.id); if (h) { h.q = d.p; anda(); } },
  avisa:function(d){ avisos.push(d.n); anda(); },
  ensaya:function(d){                           /* unos cuantos vuelos a escondidas, en un rato muerto: el navegador solo traduce el bucle a código rápido después de verlo trabajar */
    var n = 0, m = M; (function sigue(){
      if (hs.length || M !== m || n > 40) return; var h = F.hace({ lado:n % 2 ? 1 : -1, g:[m.W, m.H] }); h.cara = d.f[0]; h.dorso = d.f[1]; h.supl = d.f; h.pes = []; h.capas = [0, 0]; F.camino(h, (n % 14 + 1) / 16); n++;
      hs = [h]; try { pinta(true); } finally { hs = []; } setTimeout(sigue, 3); })();
  },
  cuenta:function(){ postMessage({ q:'cuenta', c:cuenta }); cuenta = { n:0, ms:0, peor:0, hueco:0 }; }
};
onmessage = function(e){ ORDENES[e.data.q](e.data); };
postMessage({ q:'listo' });
