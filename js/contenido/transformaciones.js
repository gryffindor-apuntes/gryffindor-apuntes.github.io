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
    { t:'Qué la distingue de un encantamiento', mas:true, h:`
      <p>Un encantamiento cambia lo que un objeto <em>hace</em>. La Transfiguración cambia lo que un objeto <em>es</em>. Por eso se considera la rama más exigente: no basta con un efecto vistoso, hay que rehacer el objeto por dentro.</p>
      <table>
        <tr><th></th><th>Encanta&shy;miento</th><th>Trans&shy;figuración</th></tr>
        <tr><td>Una copa…</td><td>flota, brilla o canta</td><td>se convierte en ratón</td></tr>
        <tr><td>Estructura interna</td><td>Es la misma</td><td>Es otra</td></tr>
        <tr><td>Margen de error</td><td>Amplio</td><td>Muy pequeño</td></tr>
        <tr><td>Qué se exige</td><td>Gesto e invocación</td><td>Además, conocer a fondo el resultado</td></tr>
      </table>` },
    { t:'La estructura molecular, en claro', mas:true, h:`
      <div class="lado"><p>Todo lo que nos rodea está hecho de <strong>átomos</strong>, que se unen y forman <strong>moléculas</strong>. Lo que distingue a un material de otro es qué átomos tiene y cómo están ordenados.</p>${dib('atomo', 96, 'Un átomo')}</div>
      <ul>
        <li>El carbón y el diamante están hechos del mismo elemento, el carbono. Solo cambia el orden.</li>
        <li>En un metal los átomos están muy juntos. En un ser vivo hay miles de moléculas distintas trabajando a la vez.</li>
        <li>Por eso convertir metal en metal es más sencillo que convertir un ratón en una copa.</li>
      </ul>
      <p class="ojo">Para transformar algo bien hay que saber cómo es por fuera y también de qué está hecho.</p>` },
    { t:'Los tres pilares de la Transfiguración', h:`
      ${con('pilar-mente', 92, '<p><strong>Concentración absoluta.</strong> Mantener la mente centrada en todo momento, sin distracciones. La más mínima duda puede alterar o hacer fracasar la transformación.</p>')}
      ${con('pilar-ojo', 92, '<p><strong>Visualización exacta.</strong> Imaginar con total claridad el resultado final, comprendiendo su forma, tamaño, textura y naturaleza.</p>')}
      ${con('pilar-varita', 92, '<p><strong>Movimiento de varita limpio.</strong> Un gesto preciso, firme y fluido. Debe ser claro, determinado y sin titubeos.</p>')}
      <p class="ojo">Estos tres elementos actúan de forma conjunta. La falta de uno de ellos compromete la estabilidad de la transformación.</p>` },
    { t:'Cómo entrenar cada pilar', mas:true, h:`
      <ul>
        <li><strong>Concentración.</strong> Mirar un objeto durante un minuto entero sin pensar en nada más. Cada vez que la mente se va, volver a empezar.</li>
        <li><strong>Visualización.</strong> Observar una copa, cerrar los ojos y describirla: altura, peso, color, si está fría, cómo suena al golpearla. Lo que no se sepa describir saldrá mal.</li>
        <li><strong>Movimiento.</strong> Repetir el gesto sin invocación hasta que salga siempre igual. Primero lento y luego a velocidad normal.</li>
      </ul>` },
    { t:'La fórmula de la Transfiguración', h:`
      <div class="formula" role="img" aria-label="Poder de la varita más concentración, dividido entre vitalidad más masa, todo multiplicado por Z">
        <div class="frac">
          <div class="arriba"><span>${dib('varita-luz', 112, '')}<b>Poder de la varita</b><small>energía canalizada</small></span><i>+</i><span>${dib('busto-aura', 84, '')}<b>Concentración</b><small>absoluta</small></span></div>
          <div class="abajo"><span>${dib('atomo', 72, '')}<b>Vitalidad</b><small>o actividad atómica</small></span><i>+</i><span>${dib('cubos', 76, '')}<b>Masa</b><small>cantidad de materia</small></span></div>
        </div><span class="zeta">× Z</span>
      </div>
      <p>Donde <strong>Z</strong> representa un factor desconocido, que puede variar según la naturaleza del objeto, su complejidad y otros elementos mágicos que aún no comprendemos por completo.</p>` },
    { t:'Cómo se lee la fórmula', mas:true, h:`
      <p>La fórmula no sirve para sacar un número exacto, sino para entender <mark>qué ayuda y qué estorba</mark>:</p>
      <ul>
        <li><strong>Lo de arriba ayuda.</strong> Cuanto más poder de la varita y más concentración, más fácil es la transformación.</li>
        <li><strong>Lo de abajo estorba.</strong> Cuanta más vitalidad y más masa tiene el objetivo, más se resiste.</li>
        <li><strong>Z multiplica todo.</strong> Como es desconocida, dos intentos que parecen iguales pueden salir distintos.</li>
      </ul>
      <table>
        <tr><th>Objetivo</th><th>Vitalidad</th><th>Masa</th><th>Dificultad</th></tr>
        <tr><td>Cerilla</td><td>Ninguna</td><td>Mínima</td><td>Baja</td></tr>
        <tr><td>Silla</td><td>Ninguna</td><td>Media</td><td>Media</td></tr>
        <tr><td>Ratón</td><td>Alta</td><td>Pequeña</td><td>Media-alta</td></tr>
        <tr><td>Caballo</td><td>Alta</td><td>Grande</td><td>Muy alta</td></tr>
      </table>
      <p>Si algo no sale, lo que está en nuestra mano es la parte de arriba: concentrarse mejor o elegir un objetivo con menos masa y menos vida.</p>` },
    { t:'De lo fácil a lo difícil', mas:true, h:`
      <p>El orden en el que se aprende en Hogwarts sigue la fórmula: se empieza sin vida y con poca masa, y se termina con personas.</p>
      ${con('cerilla-aguja', 150, '<p><strong>Objeto en objeto.</strong> El primer ejercicio es convertir una cerilla en aguja. Si la aguja sale con la punta de madera, faltó visualización.</p>')}
      ${con('escarabajo-boton', 150, '<p><strong>Ser vivo pequeño en objeto.</strong> De escarabajo a botón. Es señal de fallo que el botón siga andando.</p>')}
      ${con('tetera-tortuga', 150, '<p><strong>Objeto en ser vivo.</strong> De tetera a tortuga. Si la tortuga echa vapor o conserva el dibujo de la porcelana, la transformación no es completa.</p>')}
      ${con('erizo-alfiletero', 150, '<p><strong>Animales mayores.</strong> De erizo a alfiletero. Mal hecho, el alfiletero se encoge si alguien le acerca un alfiler.</p>')}
      <p>La transformación humana queda para los últimos cursos.</p>` },
    { t:'Advertencias: efectos de una Transfiguración incorrecta', h:`
      <div class="lado"><ul class="junto">
        <li><strong>Dolor</strong></li><li><strong>Despartición</strong></li><li><strong>Desgarramientos mortales</strong></li><li><strong>Privación de la vida</strong></li>
        <li><strong>Atascamientos</strong></li><li><strong>Deformaciones</strong></li><li><strong>Inmovilización</strong></li><li><strong>Empalme</strong></li>
      </ul>${dib('garra', 116, 'Una mano que se ha quedado a medio convertir en garra')}</div>
      <div class="fila">${dib('lagarto', 250, 'Un joven que se transforma en reptil')}${dib('copa-rota', 200, 'Una copa hecha pedazos')}</div>
      ${aviso('Una Transfiguración mal ejecutada puede provocar daños graves y permanentes. Debemos practicar siempre con prudencia y bajo la supervisión del profesor.')}` },
    { t:'Qué significa cada efecto', mas:true, h:`
      <table>
        <tr><th>Efecto</th><th>En qué consiste</th></tr>
        <tr><td>Dolor</td><td>El cuerpo nota el cambio porque es demasiado lento o irregular</td></tr>
        <tr><td>Despartición</td><td>Una parte se queda atrás y el resto se transforma</td></tr>
        <tr><td>Desgarra&shy;miento</td><td>Los tejidos cambian a distinto ritmo y se rompen</td></tr>
        <tr><td>Privación de la vida</td><td>El ser vivo pasa a objeto y no puede volver</td></tr>
        <tr><td>Atascamiento</td><td>El cambio se detiene a la mitad</td></tr>
        <tr><td>Deformación</td><td>Termina, pero con la forma equivocada</td></tr>
        <tr><td>Inmovilización</td><td>Una parte queda rígida, como si aún fuera un objeto</td></tr>
        <tr><td>Empalme</td><td>Dos cuerpos u objetos quedan unidos</td></tr>
      </table>` },
    { t:'Qué hacer si sale mal', mas:true, h:`
      <ol>
        <li><strong>Parar.</strong> Bajar la varita y no lanzar otro hechizo encima para arreglarlo.</li>
        <li><strong>Avisar al profesor</strong> y decir exactamente qué se intentaba hacer.</li>
        <li><strong>No tocar ni mover</strong> al afectado. En una despartición, tampoco lo que haya quedado atrás.</li>
        <li><strong>Esperar la destransfiguración.</strong> Un cambio a medias se deshace con un contrahechizo, como Reparifarge.</li>
        <li>Si hay heridas, <strong>enfermería</strong>, aunque parezcan pequeñas.</li>
      </ol>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Primero visualizar y después mover la varita, nunca al revés.</li>
        <li>Concentración, visualización y movimiento. Si falta uno, no se lanza.</li>
        <li>Con seres vivos no se practica a solas.</li>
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
      <figure>${dib('piedra-conejo', 300, 'Una piedra que se convierte en conejo')}<figcaption>De piedra a conejo</figcaption></figure>
      <p>El ejemplo de clase es de los difíciles: la piedra no tiene vida y el conejo sí. Hay que visualizar el pelo y las orejas, pero también que respira y se mueve.</p>` },
    { t:'2. Intercambio o conmutación', menor:true, h:`
      <div class="lado"><p>Permite que dos objetos o seres intercambien sus propiedades, características o incluso sus lugares.</p>${dib('copas-cambio', 210, 'Una copa de plata y otra de oro que se intercambian')}</div>
      <ul>
        <li><strong>Interespecie:</strong> intercambio entre individuos de la misma especie. Por ejemplo, dos tazas que cambian de lugar.</li>
        <li><strong>Transespecie:</strong> intercambio entre individuos de distinta especie. Por ejemplo, cambiar la posición de un gato y un libro.</li>
      </ul>
      <figure>${dib('gato-libro', 230, 'Un gato y un libro que cambian de posición')}</figure>` },
    { t:'3. Desvanecimiento', menor:true, h:`
      <div class="lado"><p>Hace que un objeto o ser desaparezca de nuestro plano de existencia. Sus partículas se dispersan y pasan a un estado conocido como <strong>limbo</strong>, donde permanecen de forma temporal.</p>${dib('desvanecer', 220, 'Una copa que se deshace en polvo dorado')}</div>
      <p>Desvanecer no es destruir: lo desvanecido puede recuperarse después. Tampoco es volverlo invisible, porque un objeto invisible sigue estando ahí y se puede tocar.</p>` },
    { t:'4. Conjuración', menor:true, h:`
      <div class="lado"><p>Consiste en crear un objeto o ser, trayéndolo al plano material a partir de la magia. Por lo general es temporal y su duración depende del encantamiento empleado.</p>${dib('silla', 220, 'Una silla que aparece de la nada')}</div>
      <p>Conjurar no es convocar. Al convocar se atrae algo que ya existe en otro sitio. Al conjurar aparece algo que no estaba en ninguna parte.</p>` },
    { t:'5. Destransfiguración', menor:true, h:`
      <div class="lado"><p>Es el proceso inverso a la Transformación. Permite devolver a un objeto o ser a su forma original.</p>${dib('conejo-piedra', 220, 'El conejo vuelve a ser piedra')}</div>
      <p>Conviene saber qué era antes el objeto. Si no se sabe, hay que limitarse a deshacer el hechizo y no intentar adivinarlo.</p>` },
    { t:'Hechizos de cada rama', mas:true, h:`
      <table>
        <tr><th>Hechizo</th><th>Rama</th><th>Efecto</th></tr>
        <tr><td>Evanesco</td><td>Desvane&shy;cimiento</td><td>Hace desaparecer el objetivo</td></tr>
        <tr><td>Avis</td><td>Conjuración</td><td>Una bandada de pájaros</td></tr>
        <tr><td>Orchideous</td><td>Conjuración</td><td>Un ramo de flores en la punta de la varita</td></tr>
        <tr><td>Reparifarge</td><td>Destrans&shy;figuración</td><td>Deshace una transformación incompleta</td></tr>
      </table>
      <p>En desvanecimiento, los animales sin esqueleto, como un caracol, son más fáciles que los que lo tienen, como un ratón. Y en general se considera más difícil conjurar que desvanecer.</p>` },
    { t:'La Ley de Gamp de la Transformación Elemental', mas:true, h:`
      <p>Es la ley que marca hasta dónde llega la Transformación. Admite <strong>cinco excepciones principales</strong>: cosas que no se pueden crear de la nada. La más conocida es la <mark>comida</mark>.</p>
      <div class="dos">
        <div class="ficha"><h4>Con la comida se puede</h4><ul class="junto"><li>Convocarla, si se sabe dónde está</li><li>Transformarla en otra comida</li><li>Aumentar la cantidad, si ya hay algo</li></ul></div>
        <div class="ficha"><h4>No se puede</h4><ul class="junto"><li>Hacerla aparecer de la nada</li></ul></div>
      </div>
      <p>Por eso hasta el castillo necesita cocinas.</p>
      <p>Con el dinero tampoco hay atajos. El oro de los leprechauns parece auténtico, pero desaparece a las pocas horas.</p>` },
    { t:'Leyes de Gamp: las tres realidades de la transformación humana', h:`
      <p>Durante la clase, la profesora nos ha recordado que existen realidades de la Transformación aplicadas al ser humano, reguladas por las conocidas <strong>Leyes de Gamp</strong>, que establecen los límites y normas de estas prácticas.</p>` },
    { t:'Animago', menor:true, h:`
      <figure>${dib('animago', 330, 'Un joven que se transforma en lobo')}<figcaption>Transformación voluntaria, únicamente en un animal ordinario</figcaption></figure>
      <p>Mago o bruja capaz de transformarse voluntariamente en un animal concreto y común (no en criaturas mágicas). La forma del animal es siempre la misma.</p>
      <ul>
        <li>No se nace animago: se aprende, y es un proceso largo y peligroso.</li>
        <li>El animal no se elige. Refleja la personalidad de cada uno.</li>
        <li>Conserva la mente humana mientras está transformado.</li>
      </ul>` },
    { t:'Cómo se llega a ser animago', mas:true, h:`
      ${aviso('Solo como teoría. Un error puede dejar a la persona atrapada a medias para siempre, y es obligatorio inscribirse en el registro del Ministerio de Magia.')}
      <div class="lado"><ol>
        <li>Llevar una <strong>hoja de mandrágora</strong> en la boca durante un mes entero, de luna llena a luna llena, sin tragarla ni sacarla.</li>
        <li>Guardarla en un <strong>frasco de cristal</strong> que reciba la luz de la luna, con un cabello propio.</li>
        <li>Añadir <strong>rocío</strong> de un lugar sin sol ni pisadas durante siete días, y la crisálida de una <strong>esfinge de la calavera</strong>.</li>
        <li>Dejarlo a oscuras, sin mirarlo, hasta la siguiente <strong>tormenta eléctrica</strong>.</li>
        <li>Mientras tanto, recitar el conjuro cada día al amanecer y al anochecer.</li>
        <li>Con la tormenta, beber la poción y completar el primer cambio.</li>
      </ol><div class="pila">${dib('hoja-frasco', 96, 'Un frasco de cristal con una hoja de mandrágora')}${dib('polilla', 130, 'Una esfinge de la calavera y su crisálida')}</div></div>
      <p>Si hay nubes la noche de luna llena, se empieza otra vez desde el principio.</p>` },
    { t:'Metamorfomago', menor:true, h:`
      <figure>${dib('metamorfo', 310, 'Un joven moreno que se vuelve rubio')}<figcaption>Puede cambiar su aspecto (facciones, cabello, etc.) libremente</figcaption></figure>
      <p>Mago o bruja capaz de alterar su apariencia física a voluntad, modificando rasgos del rostro, el cabello y otros detalles de su aspecto.</p>
      <ul>
        <li>Es un don de nacimiento y muy raro: no se puede aprender.</li>
        <li>No necesita varita ni poción.</li>
        <li>El estado de ánimo influye. Con una pena grande puede perder el control o el color del pelo.</li>
      </ul>` },
    { t:'Hombre lobo', menor:true, h:`
      <figure>${dib('hombre-lobo', 330, 'Un joven y un hombre lobo aullando a la luna llena')}<figcaption>Transformación involuntaria ligada a la luna llena</figcaption></figure>
      <p>Persona que se transforma en lobo de forma involuntaria durante la luna llena, a causa de la licantropía, una condición que se transmite mediante una mordedura.</p>
      <ul>
        <li>Transformado, pierde la razón y no reconoce a sus amigos.</li>
        <li>Busca atacar a personas. Los animales no le interesan.</li>
        <li>El resto del mes es una persona como cualquier otra.</li>
      </ul>` },
    { t:'La poción matalobos', mas:true, h:`
      <div class="lado"><div><p>No cura la licantropía, pero permite conservar la mente humana durante la luna llena. El hombre lobo que la ha tomado puede tumbarse y esperar a que pase la noche.</p>
      <ul>
        <li>Se bebe una copa al día durante la semana anterior a la luna llena. Si se salta una, no funciona.</li>
        <li>Lleva acónito, que es muy venenoso, y es difícil de preparar.</li>
        <li>Tiene un sabor horrible y el azúcar la estropea.</li>
      </ul></div>${dib('copa-humo', 128, 'Una copa humeante de poción matalobos')}</div>` },
    { t:'Las tres realidades, comparadas', h:`
      <table>
        <tr><th></th><th>Animago</th><th>Metamorfo&shy;mago</th><th>Hombre lobo</th></tr>
        <tr><td>¿Voluntario?</td><td>${SI}</td><td>${SI}</td><td>${NO}</td></tr>
        <tr><td>Origen</td><td>Se aprende</td><td>De nacimiento</td><td>Mordedura</td></tr>
        <tr><td>En qué cambia</td><td>Un animal, siempre el mismo</td><td>Su aspecto, sin dejar de ser humano</td><td>Lobo</td></tr>
        <tr><td>Cuándo</td><td>Cuando quiere</td><td>Cuando quiere</td><td>Con luna llena</td></tr>
        <tr><td>Conserva la mente</td><td>${SI}</td><td>${SI}</td><td>${NO}</td></tr>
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
      ['¿Qué diferencia a un animago de un hombre lobo?', 'El animago cambia cuando quiere y conserva la mente. El hombre lobo no controla ninguna de las dos cosas.'],
      ['¿Qué regulan las Leyes de Gamp?', 'Los límites y las normas de la Transformación.']
    ]) }
  ] });
