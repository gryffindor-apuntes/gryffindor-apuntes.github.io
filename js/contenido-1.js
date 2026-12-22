/* Encantamientos, Transformaciones y Pociones.
   Cómo se escribe una lección: mira el README. */

asignatura({ id:'encantamientos', nombre:'Encantamientos', color:'#8c1f2b' });

leccion('encantamientos', {
  n:1, titulo:'Introducción a la magia y al lanzamiento de hechizos',
  cierre:'pluma-vuela',
  temas:[
    { t:'El origen de la capacidad mágica', h:`
      <div class="lado"><ul>
        <li>La capacidad mágica es una cualidad innata que puede transmitirse de padres a hijos.</li>
        <li>No todas las personas de una familia mágica nacen con poderes. A estos se les conoce como <strong>squibs</strong>. No pueden realizar magia, pero sí usar algunos objetos mágicos.</li>
        <li>También existen magos y brujas nacidos de padres muggles. Su capacidad mágica puede deberse a la presencia de magia en generaciones anteriores.</li>
      </ul>${dib('adn', 122, 'Una hélice de ADN dorada')}</div>` },
    { t:'Estatus de sangre', h:`
      <p>Se utiliza en el mundo mágico, pero <mark>todos los estatus son iguales</mark>.</p>
      ${con('sangre-pura', 44, '<p><strong>Sangre pura.</strong> Sin antepasados muggles.</p>')}
      ${con('sangre-mestiza', 44, '<p><strong>Mestizos.</strong> Uno de los progenitores es mágico y el otro, muggle.</p>')}
      ${con('sangre-muggle', 44, '<p><strong>Nacidos de muggles.</strong> Nacidos de padres muggles, pero con capacidades mágicas.</p>')}` },
    { t:'La naturaleza de nuestra magia', h:`
      <p>Nuestra magia fluye por una capacidad innata que forma parte de nuestro cuerpo, aunque no siempre somos conscientes de ella.</p>
      <p>Podemos compararla con la respiración: podemos realizar algunos actos mágicos de forma inconsciente, pero con práctica aprendemos a sentirla, controlarla y dirigirla.</p>
      <figure>${dib('brazo-magia', 480, 'La magia recorre el pecho y el brazo hasta la punta de la varita')}<figcaption>La magia nace en nuestro interior, recorre el brazo y llega a la varita, donde la canalizamos.</figcaption></figure>
      ${prestado('Con miedo o con ira se puede hacer magia sin varita: es la <b>magia accidental</b>. En la varita, el núcleo concentra la energía y la madera la lleva hasta la punta.')}` },
    { t:'Los cuatro componentes del lanzamiento de hechizos', h:`
      <p>Para lanzar un hechizo de forma correcta, debemos combinar cuatro componentes fundamentales:</p>
      ${con('ic-voz', 58, '<p><strong>1. Invocación o encantamiento verbal.</strong> La palabra o frase que activa el hechizo.</p>')}
      ${con('ic-gesto', 58, '<p><strong>2. Movimiento de varita.</strong> Determinados gestos o figuras en el aire que dirigen la magia.</p>')}
      ${con('ic-voluntad', 58, '<p><strong>3. Fuerza de voluntad.</strong> Impulso mental que proyecta nuestra magia, capacidad de dirigir la intención hacia el resultado.</p>')}
      ${con('ic-diana', 58, '<p><strong>4. Concentración.</strong> Mente enfocada en el hechizo y en el resultado que queremos conseguir.</p>')}
      <p class="ojo">La pronunciación también es importante, aunque no tanto como los cuatro componentes anteriores.</p>
      ${prestado('Lanzar un hechizo sin decir la invocación se llama <b>magia no verbal</b> y exige muchos años de práctica.')}` },
    { t:'Wingardium Leviosa', h:`
      <p class="sub">Encantamiento levitatorio</p>
      <div class="lado"><p>Es el pilar de la asignatura y la joya de la levitación clásica. Con él no solo hacemos que un objeto desafíe la gravedad, sino que tomamos el control sobre él para desplazarlo, girarlo y guiarlo por el aire.</p>${dib('libro-vuela', 170, 'Un libro abierto que levita sobre otros dos')}</div>
      <ul>
        <li><strong>Movimiento:</strong> agitar y golpear.</li>
        <li><strong>Pronunciación:</strong> levi-O-sa, nunca levio-SA.</li>
        <li><strong>Objetivo:</strong> objetos.</li>
        <li><strong>Control:</strong> permite desplazar libremente el objeto.</li>
        <li><strong>Limitación:</strong> no funciona directamente sobre personas.</li>
      </ul>` },
    { t:'Levioso', h:`
      <p class="sub">Encantamiento de levitación</p>
      <div class="lado"><p>Es un conjuro más antiguo, directo y más brusco. Permite elevar un objetivo y mantenerlo suspendido en un punto fijo, sin desplazarlo.</p>${dib('pluma-vuela', 128, 'Una pluma suspendida en el aire')}</div>
      <ul>
        <li><strong>Movimiento:</strong> requiere menos sutileza.</li>
        <li><strong>Objetivo:</strong> objetos y personas.</li>
        <li><strong>Control:</strong> mantiene al objetivo suspendido en un punto fijo.</li>
        <li><strong>Concentración:</strong> no muy elevada.</li>
      </ul>` },
    { t:'Diferencias entre ambos', h:`
      <table>
        <tr><th>Característica</th><th>Wingardium Leviosa</th><th>Levioso</th></tr>
        <tr><td>Eleva objetos</td><td>${SI}</td><td>${SI}</td></tr>
        <tr><td>Eleva personas</td><td>${NO}</td><td>${SI}</td></tr>
        <tr><td>Permite desplazar el objetivo</td><td>${SI}</td><td>${NO}</td></tr>
        <tr><td>Tipo de levitación</td><td>Controlada y delicada</td><td>Fija y directa</td></tr>
        <tr><td>Utilidad principal</td><td>Manipulación de objetos</td><td>Inmovilización y duelos</td></tr>
      </table>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Nuestra sangre no determina lo que podemos ser.</li>
        <li>Practicar los movimientos de varita y aprender a mantener la concentración.</li>
        <li>No confundir los dos hechizos de levitación: con Levioso, la persona se queda suspendida en el aire.</li>
      </ul>` }
  ] });

asignatura({ id:'transformaciones', nombre:'Transformaciones', color:'#9a4312' });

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
      ${aviso('Una Transfiguración mal ejecutada puede provocar daños graves y permanentes. Debemos practicar siempre con prudencia y bajo la supervisión del profesor.')}` }
  ] });

leccion('transformaciones', {
  n:2, titulo:'Ramas de la Transformación y Leyes de Gamp',
  cierre:'libros-tres',
  temas:[
    { t:'Las ramas de la Transformación', h:`
      <p>La Transformación es una de las disciplinas más amplias de la magia, y se divide en varios procesos, cada uno con un propósito y unas reglas propias.</p>` },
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
    { t:'Apuntes y aclaraciones importantes', h:`
      <ul>
        <li>En el <strong>intercambio</strong> o conmutación, los objetos pueden intercambiar sus lugares, características o propiedades.</li>
        <li>En el <strong>desvanecimiento</strong>, las partículas del objeto se dispersan y pasan al limbo, desde donde pueden ser recuperadas posteriormente.</li>
        <li>La <strong>conjuración</strong> suele ser temporal, por lo que el objeto creado acabará desapareciendo.</li>
        <li>La <strong>destransfiguración</strong> devuelve un objeto o ser a su forma original, revirtiendo el hechizo.</li>
      </ul>` }
  ] });

asignatura({ id:'pociones', nombre:'Pociones', color:'#5f2a66' });

leccion('pociones', {
  n:1, titulo:'El arte de preparar pociones',
  cierre:'campanillas',
  temas:[
    { t:'¿Qué es una poción?', h:`
      <div class="lado"><p>Una mezcla de ingredientes mágicos y no mágicos que produce un efecto determinado. Hay que entender <mark>qué aporta cada ingrediente</mark>.</p>${dib('caldero-fuego', 230, 'Un caldero de cobre humeante sobre el fuego')}</div>` },
    { t:'Al caldero', h:`
      <div class="lado inv"><p>Según la receta, la preparación puede durar desde 20 minutos hasta más de un día y exigir hasta <strong>tres cambios de temperatura</strong>. Respetar los tiempos y dejar enfriar antes de embotellar.</p>${dib('frascos', 122, 'Tres frascos de colores')}</div>` },
    { t:'¿Qué hay que saber?', h:`
      ${con('ic-hoja', 66, '<p><strong>Herbología.</strong> Reconocer las plantas, sus propiedades y cómo recolectarlas.</p>')}
      ${con('ic-pata', 66, '<p><strong>Cuidado de Criaturas Mágicas.</strong> Conocer el origen de ingredientes como el bezoar.</p>')}
      ${con('ic-matraz', 66, '<p><strong>Química.</strong> Estudiar proporciones, reacciones y cambios.</p>')}` },
    { t:'Posibles efectos', h:`
      <p>Aliviar dolores, aumentar la energía, cambiar el aspecto, causar hinchazón, favorecer el sueño o alterar el ánimo. Un error puede <strong>provocar una intoxicación</strong>.</p>` },
    { t:'Seguridad en el aula', h:`
      <p class="sub">Antes de tocar los ingredientes</p>
      <div class="lado"><ul>
        <li>Esperar <strong>todas las instrucciones</strong> de la profesora, aunque ya se conozca la receta. Cada práctica tiene sus riesgos.</li>
        <li>Cubrir la piel, llevar gafas y zapatos cerrados. Recoger el pelo, quitarse los accesorios y evitar las mangas sueltas.</li>
      </ul>${dib('gafas', 176, 'Gafas protectoras de latón y cuero')}</div>` },
    { t:'Regla de oro', h:`
      <div class="lado"><p><strong>¡Nada de improvisar!</strong> Medir cada ingrediente, controlar el fuego y contar las vueltas en el sentido indicado. Un fallo puede estropear la poción o provocar una explosión.</p>${dib('reloj-arena', 84, 'Un reloj de arena')}</div>` },
    { t:'En caso de accidente', h:`
      <div class="lado"><p>Conservar la calma, alejarse del peligro y explicar a la profesora lo ocurrido. Seguir sus indicaciones y acudir a la enfermería si hace falta.</p>${dib('bezoar', 206, 'Un bezoar en su cofre de terciopelo')}</div>` },
    { t:'Los muggles', h:`
      <p>Las reacciones van de leves a mortales. Según una teoría, la larga separación entre ambos mundos redujo su <strong>tolerancia a la magia</strong>.</p>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Si alguien está en peligro y la zona sigue siendo peligrosa, no hay que correr hacia él: se pide ayuda desde un lugar seguro.</li>
      </ul>` }
  ] });

leccion('pociones', {
  n:2, titulo:'La materia en el caldero',
  cierre:'lavanda',
  temas:[
    { t:'Mezclas', h:`
      <div class="lado"><div><p>Al combinar dos o más sustancias, sus componentes conservan sus propiedades químicas si no reaccionan entre sí.</p>
      <ul>
        <li><strong>Heterogénea.</strong> Se distinguen sus componentes, como en una mezcla de frutas.</li>
        <li><strong>Homogénea.</strong> A simple vista no se distingue la sal disuelta en agua, pero sigue ahí.</li>
      </ul></div>${dib('copa-capas', 150, 'Una copa con capas de colores y frutas')}</div>
      <p>Al dejar reposar una poción, se pueden ver partículas o capas de distinto color según los ingredientes y su densidad.</p>` },
    { t:'Compuestos', h:`
      <div class="lado"><p>Dos o más elementos unidos por enlaces químicos en proporciones definidas. El agua (H<sub>2</sub>O) es un compuesto.</p>${dib('jarra', 176, 'Una jarra de agua con hielo')}</div>` },
    { t:'Disoluciones', h:`
      <div class="lado"><div><p>Son mezclas homogéneas. También pueden ser gaseosas.</p>
      <ul>
        <li><strong>Soluto.</strong> Sustancia que se disuelve. Suele estar en menor cantidad. En nuestro ejemplo, la sal.</li>
        <li><strong>Disolvente.</strong> Disuelve el soluto y suele estar en mayor cantidad. En la poción suele ser la base líquida. En el ejemplo, el agua.</li>
      </ul></div>${dib('vaso-gota', 124, 'Un vaso donde se disuelve la sal')}</div>` },
    { t:'Cambios de estado', h:`
      <div class="lado"><ul>
        <li><strong>Fusión.</strong> De sólido a líquido. El hielo se derrite.</li>
        <li><strong>Solidificación.</strong> De líquido a sólido. El agua se congela.</li>
        <li><strong>Vaporización.</strong> De líquido a gas, por evaporación o ebullición.</li>
        <li><strong>Condensación.</strong> De gas a líquido. El vapor forma gotas.</li>
        <li><strong>Sublimación.</strong> De sólido a gas sin pasar por líquido.</li>
        <li><strong>Deposición.</strong> De gas a sólido sin pasar por líquido.</li>
      </ul><div class="pila">${dib('hielo', 138, 'Cubitos de hielo')}${dib('gotas', 72, 'Gotas de agua')}</div></div>` },
    { t:'Cuatro claves para preparar una poción', h:`
      <div class="lado"><ol class="junto">
        <li><strong>Ingredientes.</strong> Escoger los adecuados.</li>
        <li><strong>Orden.</strong> Añadirlos en la secuencia precisa para que reaccionen como esperamos.</li>
        <li><strong>Energía térmica.</strong> Regular el fuego para alcanzar y mantener la temperatura indicada.</li>
        <li><strong>Energía mágica.</strong> Guiar reacciones complejas que no ocurrirían por sí solas.</li>
      </ol>${dib('varita-caldero', 178, 'Una varita que guía el caldero')}</div>` }
  ] });

leccion('pociones', {
  n:3, titulo:'Herramientas y elaboración de pociones',
  cierre:'varita-caldero',
  temas:[
    { t:'El caldero', h:`
      <div class="lado"><div><p>El caldero es una herramienta fundamental en la elaboración de pociones. Es necesario tratarlo adecuadamente, conocer sus propiedades y aprender a utilizarlo correctamente.</p>
      <p>Existen calderos de diferentes tamaños, desde pequeños hasta muy grandes.</p></div>${dib('caldero-hierro', 150, 'Un caldero de hierro')}</div>
      <div class="ficha"><h4>Materiales de los calderos</h4><ul>
        <li><strong>Peltre:</strong> se calienta lentamente y permite corregir errores. Tamaño n.º 2.</li>
        <li><strong>Latón y zinc:</strong> se calientan rápido.</li>
        <li><strong>Cobre:</strong> transmite bien el calor.</li>
        <li><strong>Plata:</strong> conserva más el calor y puede requerir fase lunar adecuada.</li>
        <li><strong>Oro:</strong> innecesario.</li>
        <li><strong>Caparazón de cangrejo de fuego:</strong> mantiene muy bien el calor, pero es ilegal (animal protegido).</li>
      </ul></div>` },
    { t:'Herramientas y materiales necesarios', h:`
      <div class="lado"><ul>
        <li><strong>Balanza:</strong> para pesar los ingredientes.</li>
        <li><strong>Vaso medidor:</strong> para calcular cantidades.</li>
        <li><strong>Regla:</strong> para medir.</li>
        <li><strong>Cuchillo y tabla:</strong> para preparar ingredientes.</li>
        <li><strong>Mortero:</strong> para triturar.</li>
        <li><strong>Cuchara de madera:</strong> para mezclar.</li>
        <li><strong>Varita:</strong> para realizar ciertas acciones.</li>
        <li><strong>Reloj:</strong> para controlar el tiempo. Con la práctica, a ojo.</li>
      </ul><div class="pila">${dib('balanza', 142, 'Una balanza')}${dib('mortero-gris', 116, 'Un mortero')}</div></div>
      <div class="lado"><p>También es imprescindible el uso de <strong>guantes de piel de dragón</strong> y <strong>gafas protectoras</strong>.</p>${dib('gafas-guantes', 200, 'Gafas y guantes')}</div>` },
    { t:'Medidas y cantidades', h:`
      <div class="lado"><div><p>Las recetas indican las cantidades exactas. Ejemplo: una medida de mucosidad = 40 ml.</p>
      <ul class="junto"><li>1 medida = 40 ml</li><li>2 medidas = 80 ml</li><li>3 medidas = 120 ml</li></ul></div>${dib('vaso-medidor', 104, 'Un vaso medidor')}</div>
      <p class="ojo">Es importante respetar las cantidades, ya que un exceso o una falta puede alterar el resultado.</p>` },
    { t:'Elaboración de una poción', h:`
      <div class="lado"><p><strong>Paso 1. Preparar los ingredientes.</strong> Comprobar que todos estén disponibles y preparar aquellos que necesiten ser cortados, triturados o medidos. Algunos deben prepararse justo antes.</p>${dib('caldero-lena', 126, 'Un caldero sobre la leña')}</div>
      <p><strong>Paso 2. Calentar el caldero.</strong> Seguir las indicaciones de la receta y tener en cuenta el material del caldero.</p>
      <p><strong>Paso 3. Añadir los ingredientes.</strong> Incorporar cada ingrediente en el orden y en el momento exacto. No añadirlos todos de golpe.</p>
      <div class="lado"><p><strong>Paso 4. Remover la mezcla.</strong> Con la varita, el número de veces indicado en la receta. Lento y constante.</p>${dib('varita-fina', 96, 'Una varita')}</div>
      <p><strong>Paso 5. Controlar el tiempo.</strong> Respetar los tiempos de preparación y reposo.</p>
      <div class="dos"><div class="ficha"><p><strong>EBT:</strong> tiempo estimado de elaboración, sin contar el reposo.</p></div><div class="ficha"><p><strong>TBT:</strong> tiempo total, incluyendo el reposo.</p></div></div>` },
    { t:'Embotellado y conservación', h:`
      <div class="lado"><p>Una vez terminada la poción, se embotella en un tarro de cristal, con un embudo o un hechizo de succión. Puede ser transparente o tintado, según la necesidad. Si la receta lo requiere, dejar reposar.</p>${dib('tarro', 92, 'Una poción morada embotellada')}</div>` },
    { t:'Limpieza y organización', h:`
      <div class="lado"><div><p>Después de cada elaboración:</p><ul class="junto">
        <li>Limpiar el caldero con un producto especial.</li>
        <li>Lavar y guardar las herramientas.</li>
        <li>Ordenar la mesa y los ingredientes.</li>
        <li>Mantener separados los que puedan reaccionar.</li>
        <li>Comprobar que no queden restos.</li>
      </ul></div>${dib('trapo', 128, 'Un paño de limpieza')}</div>` },
    { t:'Etiquetado de las pociones', h:`
      <div class="lado"><div><p>Todas las pociones deben etiquetarse con:</p><ul class="junto">
        <li>Nombre de la poción</li><li>Efectos y propiedades</li><li>Ingredientes</li><li>Fecha de elaboración</li><li>Fecha de caducidad</li><li>Cómo se usa</li><li>Alergias o advertencias</li>
      </ul></div>${dib('frasco-leon', 112, 'Un frasco con el león de Gryffindor en la etiqueta')}</div>` }
  ] });
