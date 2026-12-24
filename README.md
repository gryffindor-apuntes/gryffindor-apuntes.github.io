# Cuaderno de Apuntes · Gryffindor

Apuntes de clase de Hogwarts en forma de cuaderno que pasa las hojas: Encantamientos, Transformaciones, Pociones, Herbología, Defensa contra las Artes Oscuras, Astronomía e Historia de la Magia.

**Ver el cuaderno: <https://gryffindor-apuntes.github.io/>**

Es una web estática: no hay que instalar ni compilar nada. Para verla en el ordenador, abre `index.html` con el navegador. Así, sin servidor, las hojas pasan de una forma más sencilla y sin sonido.

Además de leer, se puede:

- **Pasar las hojas a mano**, cogiéndolas por una esquina o por el borde. En el móvil, deslizando el dedo.
- **Marcar hojas** con una cinta y seguir por donde se dejó la lectura.
- **Ver un dibujo en grande** al tocarlo.
- **Apagar la luz** con el botón de la luna o escribiendo «nox». Con «lumos» vuelve.
- **Examinarse** de las lecciones que se elijan, con nota al final.
- **Descargar cada lección en PDF**, desde el menú de los tres puntos.

## Añadir una lección

Hay un archivo por asignatura en `js/contenido/`: `pociones.js`, `herbologia.js`… Copia una lección y cambia el texto:

```js
leccion('pociones', {
  n:4, titulo:'Título de la lección',
  cierre:'frascos',                      // dibujo para rellenar la última hoja
  adornos:['vela'],                      // opcional: dibujos para las hojas que queden muy vacías
  temas:[
    { t:'Título del apartado', h:`
      <p>Texto con una <strong>palabra importante</strong> y otra <mark>marcada</mark>.</p>
      <ul><li>Un punto.</li><li>Otro punto.</li></ul>
      <div class="lado"><p>Texto con un dibujo al lado.</p>${dib('frascos', 120, 'Tres frascos')}</div>` },
    { t:'Un tema que no se ha dado en clase', mas:true, h:`<p>Sale con el sello «Ampliación».</p>` },
    { t:'Para recordar', mano:true, h:`<ul><li>Esto sale escrito a mano.</li></ul>` },
    { t:'Repaso', h:repaso([
      ['¿Pregunta?', 'Respuesta, que sale tapada hasta que se toca.']
    ]) }
  ] });
```

El índice, los números de página, el buscador y el reparto en hojas se hacen solos. Quedan tres cosas a mano:

1. Las preguntas del examen, en `js/preguntas.js`. Una lección sin preguntas no sale en el examen.
2. El PDF: `python herramientas/pdf.py pociones-4`. Hay que repetirlo cada vez que cambie el texto de una lección.
3. Si trae hechizos nuevos, la lista de `js/contenido/hechizos.js`.

Cada pregunta del examen es una línea:

```js
'pociones-4': [
  ['Título del apartado', '¿Pregunta?', 'Respuesta correcta', ['Falsa', 'Falsa', 'Falsa'], 'Una frase que lo explica.'],
]
```

El título del apartado tiene que ser igual que en la lección: de ahí sale el enlace «Ver en los apuntes».

Si cambias un archivo de `js/` o `css/`, sube el número `?v=` de su línea en `index.html`. Así los navegadores no se quedan con la versión anterior.

| Pieza | Para qué sirve |
| --- | --- |
| `dib('nombre', ancho, 'descripción')` | Dibujo de `img/dib/nombre.webp` |
| `con('nombre', ancho, '<p>…</p>')` | Dibujo a la izquierda y texto a su lado |
| `aviso('…')` | Recuadro rojo con triángulo |
| `prestado('…')` | Papelito de «Dato extra» |
| `critica('…')` | Punto débil de una teoría |
| `<p class="ojo">` | Frase destacada en amarillo |
| `<div class="ficha">` | Recuadro |
| `<div class="tres">` | Tres dibujos en fila con su pie (`<figure>` y `<figcaption>`) |
| `<a href="#pociones-1-3">` | Enlace a otro tema: asignatura, lección y número de tema |
| `menor:true` en un apartado | Título subrayado, sin cinta |
| `mas:true` en un apartado | Sello «Ampliación»: no se ha dado en clase |
| `repaso([['pregunta', 'respuesta'], …])` | Preguntas con la respuesta tapada |

## Dibujos

Un dibujo nuevo va en `img/dib/` como `.webp` con fondo transparente, y su ancho y alto se apuntan en `js/medidas.js`. Con eso basta. Lo demás es opcional:

- **Versión grande**, para cuando se toca: `img/gran/` con el mismo nombre, y el nombre apuntado en `js/grandes.js`.
- **Que se mueva** (llamas, alas, humo, chispas): se describe en `herramientas/vida.py` y se ejecuta. El programa recorta las piezas a `img/vivo/` y escribe `js/vida.js`.

## Qué hace cada archivo

| Archivo | Qué hace |
| --- | --- |
| `js/libro.js` | El cuaderno: reparte el texto en hojas y las pasa. Los demás escuchan sus avisos (`cuaderno-quieto`, `cuaderno-vuela`…) |
| `js/hoja.js` | La hoja que pasa, como papel de verdad: fotografía la página, la enrolla y la pinta con sus sombras |
| `js/forma.js` | La forma de la hoja al doblarse y cómo se mueve |
| `js/pincel.js` | Pinta la misma hoja en los navegadores que no usan la tarjeta gráfica |
| `js/pliegue.js` | La hoja cogida a mano y la esquina que se levanta |
| `js/papel.js` | El sonido de las hojas: qué trozo de `audio/hojas.mp3` suena y cuándo |
| `js/vivo.js` | El movimiento de los dibujos |
| `js/nox.js` | La luz de la sala |
| `js/marcas.js` | Las cintas y «Seguir por donde ibas» |
| `js/lupa.js` | Los dibujos en grande |
| `js/menu.js` | El menú de los tres puntos y las notas de abajo |
| `js/examen.js` | El examen. Se descarga al abrirlo |
| `js/lumos.js` | La entrada a oscuras y la música |

Las marcas y los ajustes se guardan en el navegador de cada persona. La página no envía datos a ningún sitio.

## Navegadores sin aceleración gráfica

Hay navegadores con la aceleración por gráfica apagada, y ahí todo lo dibuja el procesador. El cuaderno lo nota solo y cambia de manera de pintar: pone la clase `ligero` en `<html>`, deja el libro en plano y encarga las hojas a `js/pincel.js`, que trabaja en un hilo aparte. Se ve prácticamente igual.

Para probarlo, abre Chrome con `--disable-gpu`. Las reglas propias de este modo están en `css/libro.css`, con `.ligero` delante. Los efectos que obligan a repintar mucha pantalla (desenfoques, transparencias grandes, giros en 3D) conviene mirarlos también así.

La parte más rápida de `js/pincel.js` está en WebAssembly. Se escribe en `herramientas/nucleo.py`, y al ejecutarlo la deja puesta en su sitio: `python herramientas/nucleo.py`.

## La entrada y la música

La página empieza a oscuras y se enciende con un Lumos Maxima al ritmo de `audio/fondo.mp3`. Todo está en `js/lumos.js`.

Si cambias la canción, ajusta los segundos del principio de ese archivo: `VOZ` (se oye el hechizo), `CHISPA` (se enciende la varita), `ESTALLA` (la luz lo llena todo) y `VUELTA` (desde dónde se repite al acabar). Para quitar la entrada, borra en `index.html` la línea que añade la clase `noche`.

## Créditos

- Idea y parte de los datos: [Libro de clases de Hogwarts](https://spoty1274-commits.github.io/libro-hogwarts/).
- Los temas con el sello «Ampliación» salen de los libros de Harry Potter y de la ciencia y la historia muggles.
- Tipografías: Fondamento y Caveat, con licencia SIL Open Font (en `fonts/`).
- Dibujos y fondos hechos con IA.
- Sonido de las hojas: [Book Flip Sounds](https://opengameart.org/content/book-flip-sounds), de Voltiment555, con licencia CC0.
- La música y la voz del principio pertenecen a sus autores.

Página de aficionados, sin relación con Warner Bros. ni con J. K. Rowling.
