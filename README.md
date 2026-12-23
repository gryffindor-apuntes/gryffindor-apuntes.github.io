# Cuaderno de Apuntes · Gryffindor

Apuntes de clase de Hogwarts en forma de cuaderno que pasa las hojas: Encantamientos, Transformaciones, Pociones, Herbología, Defensa contra las Artes Oscuras, Astronomía e Historia de la Magia.

**Ver el cuaderno: <https://gryffindor-apuntes.github.io/>**

Es una web estática: no hay que instalar ni compilar nada. Para verla en el ordenador, abre `index.html` con el navegador.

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

El índice, los números de página, el buscador y el reparto en hojas se hacen solos. La lista de hechizos del final está en `js/contenido/hechizos.js`.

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

Un dibujo nuevo va en `img/dib/` como `.webp` con fondo transparente, y su ancho y alto se apuntan en `js/medidas.js`.

## La entrada y la música

La página empieza a oscuras y se enciende con un Lumos Maxima al ritmo de `audio/fondo.mp3`. Todo está en `js/lumos.js`.

Si cambias la canción, ajusta los segundos del principio de ese archivo: `VOZ` (se oye el hechizo), `CHISPA` (se enciende la varita), `ESTALLA` (la luz lo llena todo) y `VUELTA` (desde dónde se repite al acabar). Para quitar la entrada, borra en `index.html` la línea que añade la clase `noche`.

## Créditos

- Idea y parte de los datos: [Libro de clases de Hogwarts](https://spoty1274-commits.github.io/libro-hogwarts/).
- Los temas con el sello «Ampliación» salen de los libros de Harry Potter y de la ciencia y la historia muggles.
- Tipografías: Fondamento y Caveat, con licencia SIL Open Font (en `fonts/`).
- Dibujos y fondos hechos con IA.
- La música y la voz del principio pertenecen a sus autores.

Página de aficionados, sin relación con Warner Bros. ni con J. K. Rowling.
