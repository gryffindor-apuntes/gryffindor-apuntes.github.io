# Cuaderno de Apuntes · Gryffindor

Apuntes de clase de Hogwarts en forma de cuaderno que pasa las hojas: Encantamientos, Transformaciones, Pociones, Herbología, Defensa contra las Artes Oscuras, Astronomía e Historia de la Magia.

**Ver el cuaderno: <https://gryffindor-apuntes.github.io/>**

Es una web estática: no hay que instalar ni compilar nada. Para verla en el ordenador, abre `index.html` con el navegador.

## Añadir una lección

Las lecciones están en `js/contenido-1.js`, `js/contenido-2.js` y `js/contenido-3.js`. Copia una y cambia el texto:

```js
leccion('pociones', {
  n:4, titulo:'Título de la lección',
  cierre:'frascos',                      // dibujo para rellenar la última hoja
  temas:[
    { t:'Título del apartado', h:`
      <p>Texto con una <strong>palabra importante</strong> y otra <mark>marcada</mark>.</p>
      <ul><li>Un punto.</li><li>Otro punto.</li></ul>
      <div class="lado"><p>Texto con un dibujo al lado.</p>${dib('frascos', 120, 'Tres frascos')}</div>` },
    { t:'Para recordar', mano:true, h:`<ul><li>Esto sale escrito a mano.</li></ul>` }
  ] });
```

El índice, los números de página, el buscador y el reparto en hojas se hacen solos.

| Pieza | Para qué sirve |
| --- | --- |
| `dib('nombre', ancho, 'descripción')` | Dibujo de `img/dib/nombre.webp` |
| `con('nombre', ancho, '<p>…</p>')` | Dibujo a la izquierda y texto a su lado |
| `aviso('…')` | Recuadro rojo con triángulo |
| `prestado('…')` | Papelito de «Dato extra» |
| `critica('…')` | Punto débil de una teoría |
| `<p class="ojo">` | Frase destacada en amarillo |
| `<div class="ficha">` | Recuadro |
| `menor:true` en un apartado | Título subrayado, sin cinta |

Un dibujo nuevo va en `img/dib/` como `.webp` con fondo transparente, y su ancho y alto se apuntan en `js/medidas.js`.

## Créditos

- Idea y datos extra: [Libro de clases de Hogwarts](https://spoty1274-commits.github.io/libro-hogwarts/).
- Tipografías: Fondamento y Caveat, con licencia SIL Open Font (en `fonts/`).
- Dibujos y fondos hechos con IA.

Página de aficionados, sin relación con Warner Bros. ni con J. K. Rowling.
