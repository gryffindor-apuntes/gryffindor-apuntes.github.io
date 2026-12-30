/* Transformaciones. */

asignatura({ id:'transformaciones', breve:'Trans', nombre:'Transformaciones', color:'#9a4312' });

leccion('transformaciones', {
  n:1, titulo:'Pilares, fórmula y peligros de la Transfiguración',
  cierre:'castillo-luna',
  temas:[
    { t:'¿Qué es la Transfiguración?', h:`
      <p>La Transfiguración es la rama de la magia que altera la <mark>estructura interna y molecular</mark> de una entidad, modificando su naturaleza para convertirla en otra distinta.</p>
      <figure><div class="fila">${dib('raton', 190, 'Un ratón')}<span class="flecha" aria-hidden="true">→</span>${dib('copa-oro', 122, 'Una copa de oro')}${dib('molecula-lupa', 104, 'Detalle de su estructura molecular')}</div>
      <figcaption>Alteración de la estructura molecular</figcaption></figure>` },
    { t:'Los tres pilares de la Transfiguración', h:`
      ${con('pilar-mente', 92, '<p><strong>Concentración absoluta.</strong> Mantener la mente centrada en todo momento, sin distracciones. La más mínima duda puede alterar o hacer fracasar la transformación.</p>')}
      ${con('pilar-ojo', 92, '<p><strong>Visualización exacta.</strong> Imaginar con total claridad el resultado final, comprendiendo su forma, tamaño, textura y naturaleza.</p>')}
      ${con('pilar-varita', 92, '<p><strong>Movimiento de varita limpio.</strong> Un gesto preciso, firme y fluido. Debe ser claro, determinado y sin titubeos.</p>')}
      <p class="ojo">Estos tres elementos actúan de forma conjunta. La falta de uno de ellos compromete la estabilidad de la transformación.</p>` },
    { t:'La fórmula de la Transfiguración', h:`
      <div class="formula" role="img" aria-label="Poder de la varita más concentración, dividido entre vitalidad más masa, todo multiplicado por Z">
        <div class="frac">
          <div class="arriba"><span>${dib('varita-luz', 112, '')}<b>Poder de la varita</b><small>energía canalizada</small></span><i>+</i><span>${dib('busto-aura', 84, '')}<b>Concentración</b><small>absoluta</small></span></div>
          <div class="abajo"><span>${dib('atomo', 72, '')}<b>Vitalidad</b><small>o actividad atómica</small></span><i>+</i><span>${dib('cubos', 76, '')}<b>Masa</b><small>cantidad de materia</small></span></div>
        </div><span class="zeta">× Z</span>
      </div>
      <p>Donde <strong>Z</strong> representa un factor desconocido, que puede variar según la naturaleza del objeto, su complejidad y otros elementos mágicos que aún no comprendemos por completo.</p>` },
    { t:'Advertencias: efectos de una Transfiguración incorrecta', h:`
      <div class="lado"><ul class="junto">
        <li><strong>Dolor</strong></li><li><strong>Despartición</strong></li><li><strong>Desgarramientos mortales</strong></li><li><strong>Privación de la vida</strong></li>
        <li><strong>Atascamientos</strong></li><li><strong>Deformaciones</strong></li><li><strong>Inmovilización</strong></li><li><strong>Empalme</strong></li>
      </ul>${dib('garra', 116, 'Una mano que se ha quedado a medio convertir en garra')}</div>
      <div class="fila">${dib('lagarto', 250, 'Un joven que se transforma en reptil')}${dib('copa-rota', 200, 'Una copa hecha pedazos')}</div>
      ${aviso('Una Transfiguración mal ejecutada puede provocar daños graves y permanentes. Debemos practicar siempre con prudencia y bajo la supervisión del profesor.')}` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Concentración, visualización y movimiento. Si falta uno, la transformación pierde estabilidad.</li>
        <li>Se practica con prudencia y bajo la supervisión del profesor.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué altera la Transfiguración?', 'La estructura interna y molecular de una entidad.'],
      ['¿Cuáles son los tres pilares?', 'Concentración absoluta, visualización exacta y movimiento de varita limpio.'],
      ['¿Qué hay en la parte de arriba de la fórmula?', 'El poder de la varita y la concentración.'],
      ['¿Y en la de abajo?', 'La vitalidad (o actividad atómica) y la masa.'],
      ['¿Qué es Z?', 'Un factor desconocido que depende del objeto, de su complejidad y de elementos que aún no se comprenden.'],
      ['Di cuatro efectos de una Transfiguración incorrecta.', 'Por ejemplo: dolor, despartición, deformaciones y empalme.']
    ]) }
  ] });

leccion('transformaciones', {
  n:2, titulo:'Ramas de la Transformación y Leyes de Gamp',
  cierre:'libros-tres', adornos:['castillo-risco'],
  temas:[
    { t:'Las ramas de la Transformación', h:`
      <p>La Transformación es una de las disciplinas más amplias de la magia, y se divide en varios procesos, cada uno con un propósito y unas reglas propias.</p>
      <table>
        <tr><th>Rama</th><th>Punto de partida</th><th>Resultado</th></tr>
        <tr><td>Transformación</td><td>Una cosa</td><td>Otra cosa distinta</td></tr>
        <tr><td>Intercambio</td><td>Dos cosas</td><td>Las mismas dos, cambiadas</td></tr>
        <tr><td>Desvane&shy;cimiento</td><td>Una cosa</td><td>Nada a la vista: está en el limbo</td></tr>
        <tr><td>Conjuración</td><td>Nada a la vista</td><td>Una cosa, por un tiempo</td></tr>
        <tr><td>Destrans&shy;figuración</td><td>Algo ya transformado</td><td>Su forma original</td></tr>
      </table>` },
    { t:'1. Transformación', menor:true, h:`
      <p>Consiste en cambiar la forma, naturaleza o apariencia de un objeto o ser, convirtiéndolo en otro distinto.</p>
      <figure>${dib('piedra-conejo', 300, 'Una piedra que se convierte en conejo')}<figcaption>De piedra a conejo</figcaption></figure>` },
    { t:'2. Intercambio o conmutación', menor:true, h:`
      <div class="lado"><p>Permite que dos objetos o seres intercambien sus propiedades, características o incluso sus lugares.</p>${dib('copas-cambio', 210, 'Una copa de plata y otra de oro que se intercambian')}</div>
      <ul>
        <li><strong>Interespecie:</strong> intercambio entre individuos de la misma especie. Por ejemplo, dos tazas que cambian de lugar.</li>
        <li><strong>Transespecie:</strong> intercambio entre individuos de distinta especie. Por ejemplo, cambiar la posición de un gato y un libro.</li>
      </ul>
      <figure>${dib('gato-libro', 230, 'Un gato y un libro que cambian de posición')}</figure>` },
    { t:'3. Desvanecimiento', menor:true, h:`
      <div class="lado"><p>Hace que un objeto o ser desaparezca de nuestro plano de existencia. Sus partículas se dispersan y pasan a un estado conocido como <strong>limbo</strong>, donde permanecen de forma temporal.</p>${dib('desvanecer', 220, 'Una copa que se deshace en polvo dorado')}</div>` },
    { t:'4. Conjuración', menor:true, h:`
      <div class="lado"><p>Consiste en crear un objeto o ser, trayéndolo al plano material a partir de la magia. Por lo general es temporal y su duración depende del encantamiento empleado.</p>${dib('silla', 220, 'Una silla que aparece de la nada')}</div>` },
    { t:'5. Destransfiguración', menor:true, h:`
      <div class="lado"><p>Es el proceso inverso a la Transformación. Permite devolver a un objeto o ser a su forma original.</p>${dib('conejo-piedra', 220, 'El conejo vuelve a ser piedra')}</div>` },
    { t:'Leyes de Gamp: las tres realidades de la transformación humana', h:`
      <p>Durante la clase, la profesora nos ha recordado que existen realidades de la Transformación aplicadas al ser humano, reguladas por las conocidas <strong>Leyes de Gamp</strong>, que establecen los límites y normas de estas prácticas.</p>` },
    { t:'Animago', menor:true, h:`
      <figure>${dib('animago', 330, 'Un joven que se transforma en lobo')}<figcaption>Transformación voluntaria, únicamente en un animal ordinario</figcaption></figure>
      <p>Mago o bruja capaz de transformarse voluntariamente en un animal concreto y común (no en criaturas mágicas). La forma del animal es siempre la misma.</p>` },
    { t:'Metamorfomago', menor:true, h:`
      <figure>${dib('metamorfo', 310, 'Un joven moreno que se vuelve rubio')}<figcaption>Puede cambiar su aspecto (facciones, cabello, etc.) libremente</figcaption></figure>
      <p>Mago o bruja capaz de alterar su apariencia física a voluntad, modificando rasgos del rostro, el cabello y otros detalles de su aspecto.</p>` },
    { t:'Hombre lobo', menor:true, h:`
      <figure>${dib('hombre-lobo', 330, 'Un joven y un hombre lobo aullando a la luna llena')}<figcaption>Transformación involuntaria ligada a la luna llena</figcaption></figure>
      <p>Persona que se transforma en lobo de forma involuntaria durante la luna llena, a causa de la licantropía, una condición que se transmite mediante una mordedura.</p>` },
    { t:'Las tres realidades, comparadas', h:`
      <table>
        <tr><th></th><th>Animago</th><th>Metamorfo&shy;mago</th><th>Hombre lobo</th></tr>
        <tr><td>¿Voluntario?</td><td>${SI}</td><td>${SI}</td><td>${NO}</td></tr>
        <tr><td>En qué cambia</td><td>Un animal, siempre el mismo</td><td>Su aspecto, sin dejar de ser humano</td><td>Lobo</td></tr>
        <tr><td>Cuándo</td><td>Cuando quiere</td><td>Cuando quiere</td><td>Con luna llena</td></tr>
      </table>` },
    { t:'Apuntes y aclaraciones importantes', h:`
      <ul>
        <li>En el <strong>intercambio</strong> o conmutación, los objetos pueden intercambiar sus lugares, características o propiedades.</li>
        <li>En el <strong>desvanecimiento</strong>, las partículas del objeto se dispersan y pasan al limbo, desde donde pueden ser recuperadas posteriormente.</li>
        <li>La <strong>conjuración</strong> suele ser temporal, por lo que el objeto creado acabará desapareciendo.</li>
        <li>La <strong>destransfiguración</strong> devuelve un objeto o ser a su forma original, revirtiendo el hechizo.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Cuáles son las cinco ramas?', 'Transformación, intercambio, desvanecimiento, conjuración y destransfiguración.'],
      ['¿Adónde van las partículas de lo que se desvanece?', 'Al limbo, donde permanecen de forma temporal.'],
      ['¿Es permanente un objeto conjurado?', 'Por lo general no: dura lo que dure el encantamiento.'],
      ['¿Puede un animago convertirse en fénix?', 'No. Solo en un animal ordinario, nunca en una criatura mágica.'],
      ['¿Qué diferencia a un animago de un hombre lobo?', 'El animago cambia cuando quiere. El hombre lobo, sin querer y con la luna llena.'],
      ['¿Qué regulan las Leyes de Gamp?', 'Los límites y las normas de la Transformación.']
    ]) }
  ] });
