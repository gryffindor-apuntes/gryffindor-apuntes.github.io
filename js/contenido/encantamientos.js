/* Encantamientos. Cómo se escribe una lección: mira el README. */

asignatura({ id:'encantamientos', breve:'Enc', nombre:'Encantamientos', color:'#8c1f2b' });

leccion('encantamientos', {
  n:1, titulo:'Introducción a la magia y al lanzamiento de hechizos',
  cierre:'pluma-vuela', adornos:['snitch'],
  temas:[
    { t:'El origen de la capacidad mágica', h:`
      <div class="lado"><ul>
        <li>Es una cualidad innata que puede transmitirse de padres a hijos.</li>
        <li>No todas las personas de una familia mágica nacen con poderes. A estos se les conoce como <strong>squibs</strong>.</li>
        <li>También existen magos y brujas nacidos de padres muggles. Su capacidad puede deberse a la presencia de magia en generaciones anteriores.</li>
      </ul>${dib('adn', 122, 'Una hélice de ADN dorada')}</div>
      <div class="ficha"><h4>Qué puede hacer un squib</h4><p>No puede realizar magia, pero sí usar algunos objetos mágicos.</p></div>` },
    { t:'Estatus de sangre', h:`
      <p>Se utiliza en el mundo mágico para distinguir a las familias:</p>
      ${con('sangre-pura', 44, '<p><strong>Sangre pura.</strong> Sin antepasados muggles.</p>')}
      ${con('sangre-mestiza', 44, '<p><strong>Mestizos.</strong> Uno de los progenitores es mágico y el otro, muggle.</p>')}
      ${con('sangre-muggle', 44, '<p><strong>Nacidos de muggles.</strong> Nacidos de padres muggles, pero con capacidades mágicas.</p>')}
      <p class="ojo">Todos los estatus son iguales. La sangre no determina lo que podemos ser.</p>` },
    { t:'La naturaleza de nuestra magia', h:`
      <p>Nuestra magia fluye por una capacidad innata que forma parte de nuestro cuerpo, aunque no siempre somos conscientes de ella.</p>
      <p>Podemos compararla con la respiración: podemos realizar algunos actos mágicos de forma inconsciente, pero con práctica aprendemos a sentirla, controlarla y dirigirla.</p>
      <figure>${dib('brazo-magia', 480, 'La magia recorre el pecho y el brazo hasta la punta de la varita')}<figcaption>La magia nace en nuestro interior, recorre el brazo y llega a la varita, donde la canalizamos.</figcaption></figure>` },
    { t:'Los cuatro componentes del lanzamiento de hechizos', h:`
      <p>Para lanzar un hechizo de forma correcta, debemos combinar cuatro componentes fundamentales:</p>
      ${con('ic-voz', 58, '<p><strong>1. Invocación o encantamiento verbal.</strong> La palabra o frase que activa el hechizo.</p>')}
      ${con('ic-gesto', 58, '<p><strong>2. Movimiento de varita.</strong> Determinados gestos o figuras en el aire que dirigen la magia.</p>')}
      ${con('ic-voluntad', 58, '<p><strong>3. Fuerza de voluntad.</strong> Impulso mental que proyecta nuestra magia. Es la capacidad de dirigir la intención hacia el resultado.</p>')}
      ${con('ic-diana', 58, '<p><strong>4. Concentración.</strong> Mente enfocada en el hechizo y en el resultado que queremos conseguir.</p>')}
      <p class="ojo">La pronunciación también es importante, aunque no tanto como los cuatro componentes anteriores.</p>` },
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
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué es un squib?', 'Una persona de familia mágica que nace sin poderes. Puede usar algunos objetos mágicos.'],
      ['¿Cuáles son los cuatro componentes de un hechizo?', 'Invocación, movimiento de varita, fuerza de voluntad y concentración.'],
      ['¿Es la pronunciación uno de los cuatro?', 'No, aunque también es importante.'],
      ['¿Qué camino sigue la magia hasta la varita?', 'Nace en nuestro interior, recorre el brazo y llega a la varita, donde la canalizamos.'],
      ['¿Con qué hechizo se mueve un baúl hasta otra sala?', 'Con Wingardium Leviosa: Levioso lo dejaría fijo en el aire.'],
      ['¿Y para dejar suspendido a un rival?', 'Levioso, porque Wingardium Leviosa no actúa directamente sobre personas.']
    ]) }
  ] });

leccion('encantamientos', {
  n:2, titulo:'Fundamentos y regulación de la práctica mágica',
  cierre:'candado-secreto', adornos:['libros-tres'],
  temas:[
    { t:'¿Qué es un hechizo?', h:`
      <div class="lado"><p><strong>Hechizo</strong> es un término general: engloba cualquier acción mágica que produce un efecto determinado. Con un hechizo se puede cambiar un objeto, transformar un ser, actuar sobre lo que nos rodea o afectar a otra persona.</p>${dib('varita-chispa', 120, 'Una varita con un destello en la punta')}</div>
      <p class="ojo">Todo encantamiento es un hechizo, pero no todo hechizo es un encantamiento.</p>` },
    { t:'Uso responsable de la magia', h:`
      <div class="lado"><p>La magia no es buena ni mala por sí misma. Su efecto depende del hechizo y de la <strong>intención</strong> de quien lo lanza. El ejemplo clásico es el fuego: el mismo hechizo enciende una chimenea o provoca un incendio.</p>${dib('llama-mano', 116, 'Una llama que flota sobre la palma de una mano')}</div>
      <p>Por eso es importante conocer los <strong>efectos</strong> de los hechizos, sus <strong>riesgos</strong> y las <strong>normas</strong> que regulan su uso.</p>` },
    { t:'Tipos de hechizos', h:`
      <p>Se clasifican según el efecto que producen. Los tres últimos son <mark>magia ofensiva y oscura</mark>, de menos a más grave.</p>
      ${con('pluma-vuela', 78, '<p><strong>Encantamientos.</strong> Modifican o añaden propiedades a un objeto o una criatura: sus capacidades, su comportamiento o sus características. Tienen aplicaciones prácticas y no suelen ser perjudiciales. Ejemplo: Wingardium Leviosa.</p>')}
      ${con('taza-raton', 78, '<p><strong>Transformaciones.</strong> Cambian la forma o la apariencia de un objeto o un ser modificando su estructura molecular. Ejemplo: convertir una taza en un ratón.</p>')}
      ${con('piernas-gelatina', 78, '<p><strong>Jinxes.</strong> La primera forma de magia oscura. Son leves y temporales, y provocan molestias. Ejemplo: las piernas de gelatina.</p>')}
      ${con('mocos-murcielago', 78, '<p><strong>Hexes.</strong> De intensidad media. Causan dolor, daño físico o dificultad para actuar. Ejemplo: los mocos de murciélago.</p>')}
      ${con('rayo-maldicion', 78, '<p><strong>Maldiciones o curses.</strong> Las más graves y peligrosas: sufrimiento extremo, control de la voluntad o muerte. Ejemplo: las Maldiciones Imperdonables, que son Avada Kedavra, Crucio e Imperio.</p>')}
      <div class="ficha"><h4>¿Cinco tipos o seis?</h4><p>La clasificación es orientativa. También se habla de un sexto tipo, los <strong>embrujos</strong>: dotan a un objeto o un ser de propiedades mágicas, para que se comporte de una manera determinada. Ejemplo: encantar un objeto para que realice una tarea.</p></div>` },
    { t:'¿Encantamiento o transformación?', h:`
      <div class="dos">
        <div class="ficha"><h4>Encantamiento</h4><p>Modifica las <strong>propiedades</strong> de un objeto o una criatura. Lo que era, lo sigue siendo.</p></div>
        <div class="ficha"><h4>Transformación</h4><p>Modifica su <strong>forma o estructura</strong>. Lo que era, deja de serlo.</p></div>
      </div>` },
    { t:'El fallo mágico', h:`
      <p>Un fallo mágico ocurre cuando el hechizo <strong>no produce el resultado que se espera</strong>. En inglés se llama <em>magical backfire</em>.</p>
      <div class="lado"><ul>
        <li>El hechizo no funciona.</li>
        <li>Produce un efecto distinto.</li>
        <li>La magia sale sola y sin control.</li>
        <li>El hechizo se vuelve contra quien lo ha lanzado.</li>
      </ul>${dib('varita-explota', 140, 'Una varita que estalla en humo morado')}</div>
      <p class="sub">Por qué se produce</p>
      <ul>
        <li>Mala <strong>pronunciación</strong>.</li>
        <li><strong>Movimiento</strong> de varita mal hecho.</li>
        <li><strong>Fuerza de voluntad</strong> excesiva o escasa.</li>
        <li>Mala <strong>concentración</strong>.</li>
        <li>No tener clara la intención.</li>
        <li>Dejar que las emociones se metan por medio.</li>
      </ul>` },
    { t:'Cómo evitar un fallo', h:`
      <ol>
        <li><strong>Prepararse</strong> mental y físicamente.</li>
        <li>Tener la <strong>mente despejada</strong>.</li>
        <li>Evitar las <strong>distracciones</strong>.</li>
        <li>Seguir las <strong>instrucciones</strong> del hechizo.</li>
        <li>Pedir <strong>orientación</strong> a magos con experiencia.</li>
        <li><strong>Aprender de los errores</strong> y mejorar.</li>
      </ol>` },
    { t:'La magia antes de las varitas', h:`
      <p>Hace miles de años la magia no estaba organizada como ahora. En las antiguas sociedades mágicas aparecía en forma de <strong>manifestaciones involuntarias</strong>, como les ocurre hoy a los niños. Solo quienes tenían más afinidad con la magia podían dirigirla un poco.</p>
      <p>Con el paso del tiempo se crearon herramientas que servían como objetos mágicos:</p>
      <div class="tres">
        <figure>${dib('foco-cristal', 116, 'Una rama con un cristal morado atado')}<figcaption>Cristales, sueltos o atados a una rama</figcaption></figure>
        <figure>${dib('foco-metal', 116, 'Una varilla de bronce con una espiral grabada')}<figcaption>Varillas de metal</figcaption></figure>
        <figure>${dib('foco-plumas', 116, 'Un manojo de plumas atado a un palo')}<figcaption>Plumas atadas a palos, por ejemplo de hipogrifo</figcaption></figure>
      </div>
      <p class="ojo">Eran poco fiables e inestables. Podían fallar en un momento crucial e incluso explotar.</p>` },
    { t:'La familia Ollivander', h:`
      <div class="lado"><p>Hoy el <strong>foco mágico</strong> más importante es la varita. Permite canalizar y dirigir la magia con mayor precisión y control.</p>${dib('caja-varita', 150, 'Una varita en su caja forrada de terciopelo rojo')}</div>
      <div class="lado"><p>La familia <strong>Ollivander</strong> fabrica varitas desde el año <strong>382&nbsp;a.&nbsp;C.</strong> Fue la primera en fabricarlas y perfeccionarlas, después de mucho experimentar.</p>${dib('taller-varitas', 190, 'El banco de trabajo de un fabricante de varitas')}</div>
      <table>
        <tr><th></th><th>Primeros objetos</th><th>Varita actual</th></tr>
        <tr><td>Precisión</td><td>Resultados impredecibles</td><td>Más precisa</td></tr>
        <tr><td>Seguridad</td><td>Podían explotar</td><td>Más resistente y fiable</td></tr>
        <tr><td>Materiales</td><td>Cristales, varillas y plumas</td><td>Madera y núcleo mágicos</td></tr>
      </table>` },
    { t:'Las dos partes de una varita', h:`
      ${con('maderas', 104, '<p><strong>Madera mágica.</strong> Determina parte de las características de la varita y de sus afinidades.</p>')}
      ${con('varita-nucleo', 104, '<p><strong>Núcleo mágico.</strong> Contiene una sustancia mágica que contribuye a su capacidad de canalización. Los más conocidos son la pluma de fénix, el pelo de unicornio y la fibra de corazón de dragón.</p>')}
      <p>El carácter de cada núcleo está en la lección&nbsp;3: <a href="#encantamientos-3-11">El núcleo</a>.</p>` },
    { t:'La persecución de brujas y magos', h:`
      <p>Durante mucho tiempo la magia se practicó de forma más abierta. Todo cambió cuando los muggles empezaron a <strong>asociarla con el mal</strong> y a temerla. Entonces comenzó la caza de brujas y magos, con capturas y ejecuciones.</p>
      <div class="lado"><p>Según la historia mágica, algunas brujas escaparon del fuego con el <strong>encantamiento congelador</strong>, que les permitía evitar las consecuencias del fuego. Otras no pudieron usarlo y fueron víctimas de la persecución.</p>${dib('bruja-llamas', 140, 'Una bruja se ríe entre llamas azules que no queman')}</div>
      <p>Uno de los episodios más conocidos son los <strong>juicios de Salem</strong>.</p>` },
    { t:'El Estatuto Internacional del Secreto', h:`
      <p>Es una de las leyes más importantes del mundo mágico. Su objetivo principal es <mark>mantener oculta la magia a los muggles</mark>, y nació como respuesta a las persecuciones.</p>
      <div class="lado"><ul>
        <li>Ocultar la existencia de la magia.</li>
        <li>Proteger a brujas y magos de nuevas persecuciones.</li>
        <li>Evitar que se descubra a los seres y criaturas mágicas.</li>
        <li>Mantener separadas la sociedad mágica y la muggle.</li>
        <li>Regular el uso de la magia delante de personas no mágicas.</li>
      </ul>${dib('estatuto', 150, 'Un pergamino oficial con un sello de lacre rojo')}</div>
      <p>Desde entonces, brujas y magos tuvieron que esconder sus poderes y dejar de relacionarse con personas no mágicas. Con el paso de los siglos, los muggles empezaron a ver la magia como algo de <strong>cuentos y leyendas</strong>.</p>
      <p class="ojo">Dos fechas que no hay que mezclar: se firmó en 1689, pero no entró en vigor hasta 1692.</p>` },
    { t:'Del Consejo de Magos al Ministerio', h:`
      <p>Antes del Ministerio gobernaba el <strong>Consejo de Magos</strong>, creado en el año 990&nbsp;d.&nbsp;C. En 1689 comprendió que vivir a la vista de los muggles era demasiado peligroso.</p>
      <div class="lado"><p>En <strong>1707</strong> se funda el actual <strong>Ministerio de Magia</strong>, la institución que gobierna y regula la sociedad mágica. El primer ministro fue <strong>Ulick Gamp</strong>.</p>${dib('ministerio', 180, 'La entrada del Ministerio, con verjas doradas y una fuente')}</div>
      <p class="sub">Funciones del Ministerio</p>
      <ul>
        <li>Establecer las leyes mágicas y hacerlas cumplir.</li>
        <li>Proteger el secreto del mundo mágico.</li>
        <li>Investigar el uso indebido de la magia.</li>
        <li>Controlar las actividades mágicas peligrosas para la sociedad.</li>
        <li>Resolver los incidentes que afecten a muggles.</li>
        <li>Mantener el orden y la seguridad.</li>
      </ul>` },
    { t:'Las fechas del tema', h:`
      <table>
        <tr><th>Año</th><th>Qué pasó</th></tr>
        <tr><td><span class="nb">382 a.&nbsp;C.</span></td><td>Los Ollivander empiezan a fabricar varitas</td></tr>
        <tr><td>990</td><td>Se crea el Consejo de Magos</td></tr>
        <tr><td>1689</td><td>Se firma el Estatuto del Secreto</td></tr>
        <tr><td>1692</td><td>El Estatuto entra en vigor, tras las persecuciones y los juicios de Salem</td></tr>
        <tr><td>1707</td><td>Se funda el Ministerio de Magia</td></tr>
        <tr><td>1875</td><td>Se aprueba el Decreto de los menores</td></tr>
      </table>` },
    { t:'Los Obliviadores', h:`
      <div class="lado"><div><p>Son trabajadores del Ministerio encargados de <strong>modificar o borrar los recuerdos</strong> de los muggles que han visto magia.</p>
      <p>Actúan cuando un incidente pone en peligro el secreto. Su objetivo es que los testigos no recuerden lo que pasó, y así protegen el Estatuto.</p></div>${dib('obliviador', 170, 'Un mago saca un hilo plateado de la sien de un hombre con bombín')}</div>` },
    { t:'El Decreto de los menores', h:`
      <p>Su nombre completo es <strong>Decreto para la Restricción Razonable de la Hechicería en Menores</strong> y se establece en <strong>1875</strong>.</p>
      <p>Prohíbe que los estudiantes menores de edad usen magia <mark>fuera de las zonas establecidas</mark>, como Hogwarts y Hogsmeade.</p>
      <p class="sub">Excepciones</p>
      <ul>
        <li><strong>Magia accidental:</strong> la de los niños muy pequeños, que todavía no tienen varita.</li>
        <li><strong>Defensa:</strong> la que se usa para salvar la vida, propia o de otra persona.</li>
      </ul>` },
    { t:'El Rastro', h:`
      <div class="lado"><p>Es el encantamiento con el que el Ministerio vigila que se cumpla el Decreto. Lo aplica la <strong>Oficina contra el Uso Incorrecto de la Magia</strong>, que pertenece al Ministerio.</p>${dib('mapa-rastro', 160, 'Un mapa con un punto dorado que brilla sobre una casa')}</div>
      <div class="dos">
        <div class="ficha"><h4>Qué detecta</h4><p>El <strong>lugar</strong> donde se ha usado magia.</p></div>
        <div class="ficha"><h4>Qué no detecta</h4><p><strong>Quién</strong> la ha lanzado.</p></div>
      </div>
      <p>La Oficina se encarga de investigar las infracciones relacionadas con el Decreto.</p>` },
    { t:'Magia accidental: a quién se avisa', h:`
      <div class="lado"><p>La hacen los niños cuando son muy pequeños y todavía no tienen varita. Es una de las excepciones del Decreto. En estos casos, el Ministerio recurre al <strong>Escuadrón de Magia Accidental</strong>.</p>${dib('jarron-flota', 160, 'Un niño ríe mientras un jarrón y sus juguetes flotan')}</div>
      <figure>${dib('escuadron', 200, 'El Escuadrón de Magia Accidental')}</figure>` },
    { t:'Las sanciones', h:`
      <p>Dependen de la gravedad de lo ocurrido:</p>
      <div><div class="grado g1"><h4>Advertencia</h4><p>La más leve.</p></div>
      <div class="grado g2"><h4>Audiencia</h4><p>Ante el Ministerio.</p></div>
      <div class="grado g3"><h4>Expulsión</h4><p>La más grave.</p></div></div>
      <div class="fila">${dib('carta-aviso', 130, 'Una lechuza con una carta lacrada en el pico')}${dib('audiencia', 150, 'Un mazo de juez junto a un sombrero de mago')}</div>
      <p>La magia accidental y la defensa de la vida pueden quedar libres de una sanción grave.</p>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>El encantamiento cambia propiedades; la transformación cambia lo que el objeto es.</li>
        <li>Jinx, hex y maldición: de menos a más grave.</li>
        <li>Un fallo se evita antes de levantar la varita: mente despejada e instrucciones claras.</li>
        <li>Estatuto: firmado en 1689, en vigor en 1692.</li>
        <li>El Rastro sabe dónde, no sabe quién.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué es un hechizo?', 'Un término general para cualquier acción mágica que produce un efecto determinado.'],
      ['Una pluma que canta, ¿es encantamiento o transformación?', 'Encantamiento: tiene una propiedad nueva, pero sigue siendo una pluma.'],
      ['Ordena de menor a mayor gravedad: maldición, jinx, hex.', 'Jinx, hex y maldición.'],
      ['Di cuatro causas de un fallo mágico.', 'Mala pronunciación, mal movimiento, voluntad excesiva o escasa y mala concentración.'],
      ['¿Qué se usaba antes de las varitas?', 'Cristales, varillas de metal y plumas atadas a palos.'],
      ['¿Desde cuándo fabrica varitas la familia Ollivander?', 'Desde el 382&nbsp;a.&nbsp;C.'],
      ['¿Cuál es el objetivo principal del Estatuto del Secreto?', 'Mantener oculta la magia a los muggles.'],
      ['¿Qué pasó en 1689, 1692 y 1707?', 'Se firma el Estatuto, entra en vigor y se funda el Ministerio de Magia.'],
      ['¿Qué hace un Obliviador?', 'Modifica o borra los recuerdos de los muggles que han visto magia.'],
      ['¿Dónde pueden usar magia los menores?', 'En las zonas establecidas, como Hogwarts y Hogsmeade.'],
      ['¿Qué dos excepciones tiene el Decreto?', 'La magia accidental de los niños pequeños y la defensa de la vida.'],
      ['¿Qué no puede detectar el Rastro?', 'Quién ha lanzado el hechizo.']
    ]) }
  ] });

leccion('encantamientos', {
  n:3, titulo:'Propiedades y movimientos de las varitas',
  cierre:'tienda-varitas', adornos:['taller-varitas','caja-varita','arbol-varitas','libros-tres'],
  temas:[
    { t:'¿Qué es una varita?', h:`
      <div class="lado"><p>Es el instrumento con el que <strong>canalizamos y dirigimos</strong> la magia. La magia nace en nuestro interior y la varita la lleva hacia el objetivo.</p>${dib('varita-luz', 118, 'Una varita con la punta encendida')}</div>
      <ul>
        <li>No funciona sola: necesita a una persona con capacidad mágica que la dirija.</li>
        <li>No sustituye a la voluntad. Lanzar un hechizo sigue pidiendo <strong>esfuerzo físico y mental</strong>.</li>
        <li>No hay dos iguales: cada varita es irrepetible.</li>
      </ul>
      <p>El camino que recorre la energía hasta la punta está en la lección&nbsp;1: <a href="#encantamientos-1-3">La naturaleza de nuestra magia</a>.</p>` },
    { t:'Una varita es semiconsciente', h:`
      <div class="lado"><p>Tiene una <strong>sensibilidad propia</strong>, pero depende de su mago. Siente más afinidad por unas personas que por otras y responde mejor a quien prefiere.</p>${dib('varita-elige', 150, 'Una mano levanta una varita rodeada de luz dorada')}</div>
      <div class="dos">
        <div class="ficha"><h4>Lo que hace</h4><p>Elige, se acostumbra a su dueño y aprende de él.</p></div>
        <div class="ficha"><h4>Lo que no hace</h4><p>Lanzar hechizos sin nadie que la dirija.</p></div>
      </div>
      <p>La relación va en los dos sentidos: <mark>el mago aprende de la varita y la varita aprende del mago</mark>.</p>` },
    { t:'El principio de Ollivander', h:`
      <p class="ojo">La varita elige al mago.</p>
      <ul>
        <li><strong>Afinidad.</strong> Rinde al máximo solo con su legítimo dueño.</li>
        <li><strong>Unicidad.</strong> Cada varita es irrepetible.</li>
        <li><strong>Con el tiempo.</strong> La varita se acostumbra a su propietario y los hechizos salen con más facilidad.</li>
      </ul>
      <div class="lado"><p>Cada varita elige al mago con quien tiene más <strong>afinidad</strong>.</p>${dib('tienda-varitas', 180, 'Una tienda antigua con estantes llenos de cajas de varitas')}</div>` },
    { t:'El caso del fresno', h:`
      <div class="lado"><div><p>Es el ejemplo de clase para entender la lealtad de una varita. El fresno <strong>se aferra a un solo portador</strong> y puede no responder a nadie más.</p>
      <ul>
        <li>Destaca en <strong>defensa</strong>.</li>
        <li>Si se regala o se cede, <strong>pierde poder</strong>.</li>
      </ul></div>${dib('fresno', 170, 'Una varita clara sobre una rama de fresno con hojas y semillas')}</div>` },
    { t:'Las varitas ineficaces', h:`
      <p>Una varita pierde eficacia cuando <strong>no tiene buena conexión</strong> con quien la usa. Hay cuatro situaciones típicas:</p>
      <table>
        <tr><th>Situación</th><th>Qué falla</th></tr>
        <tr><td>No ha desarrollado afinidad con el mago</td><td>No hay conexión entre los dos</td></tr>
        <tr><td>Es de otra persona</td><td>No reconoce a quien la lleva</td></tr>
        <tr><td>Tiene varios núcleos</td><td>Chocan entre sí</td></tr>
        <tr><td>Su dueño no la conoce bien</td><td>No sabe cómo se comporta ni qué se le da mejor</td></tr>
      </table>
      <div class="lado"><p>Una varita no es una simple herramienta. Su comportamiento también depende de la relación que tiene con su mago.</p>${dib('varita-ajena', 130, 'Una varita salta de la mano y suelta chispas torcidas')}</div>` },
    { t:'Las cuatro propiedades', h:`
      <p>Toda varita se define por cuatro características:</p>
      <table>
        <tr><th>Propiedad</th><th>Qué es</th><th>Con qué se relaciona</th></tr>
        <tr><td>Longitud</td><td>Lo que mide</td><td>Con el carácter y algunos rasgos físicos</td></tr>
        <tr><td>Flexibi&shy;lidad</td><td>Cuánto cede al doblarla</td><td>Con la capacidad de adaptarse</td></tr>
        <tr><td>Madera</td><td>El cuerpo de la varita</td><td>Con la personalidad y las afinidades</td></tr>
        <tr><td>Núcleo</td><td>El material mágico del interior</td><td>Con el rendimiento, la potencia y el comporta&shy;miento</td></tr>
      </table>
      <p class="ojo">Las cuatro, junto con la conexión que tiene con su propietario, determinan cómo se comporta la varita.</p>` },
    { t:'La longitud', h:`
      <p>Lo habitual es que mida entre <strong>23 y 36&nbsp;cm</strong>, es decir, entre 9 y 14 pulgadas.</p>
      <div class="lado"><ul>
        <li><strong>Las cortas</strong> se asocian al <strong>carácter</strong>: suelen elegir a alguien a quien le falta algo en su forma de ser.</li>
        <li><strong>Las largas</strong> se asocian a rasgos <strong>físicos</strong> que llaman la atención, como la altura o el porte.</li>
      </ul>${dib('varitas-tamano', 180, 'Tres varitas de distinta longitud junto a una regla')}</div>
      <div class="ficha"><h4>Ojo con la altura</h4><p>La longitud puede guardar relación con las características físicas del mago, pero no depende solo de su altura.</p></div>` },
    { t:'La flexibilidad', h:`
      <div class="lado"><p>Refleja la <strong>capacidad de adaptarse al cambio</strong> que tienen la varita y su mago.</p>${dib('varita-flexible', 170, 'Dos manos doblan una varita con cuidado')}</div>
      <div class="dos">
        <div class="ficha"><h4>Flexible</h4><p>Se adapta con facilidad a magia y situaciones nuevas.</p></div>
        <div class="ficha"><h4>Rígida</h4><p>Es más firme y ofrece más resistencia al cambio.</p></div>
      </div>
      <p class="ojo">Ninguna es superior a la otra.</p>` },
    { t:'La madera', h:`
      <p>Refleja la <strong>personalidad</strong> de su dueño. Cada tipo de madera tiene propiedades y afinidades diferentes.</p>
      <div class="lado"><ul>
        <li>Se usa <strong>una sola madera funcional</strong>, en un cuerpo de una sola pieza.</li>
        <li>Una segunda madera puede servir de <strong>adorno</strong>.</li>
        <li>Mezclar maderas en el cuerpo puede <strong>reducir la eficacia</strong>.</li>
      </ul>${dib('mango-adorno', 160, 'Una varita de madera clara con el mango adornado en madera oscura')}</div>` },
    { t:'No vale cualquier árbol', h:`
      <div class="lado"><p>Solo <strong>ciertos árboles</strong> tienen las propiedades mágicas que hacen falta. La mejor pista es un <strong>bowtruckle</strong>: donde vive uno, la madera es adecuada para fabricar varitas.</p>${dib('bowtruckle', 140, 'Un bowtruckle trepa por una rama con musgo')}</div>
      <p>Hay más sobre ellos en Defensa: <a href="#defensa-2-12">Bowtruckles y varitas</a>.</p>` },
    { t:'El núcleo', h:`
      <p>Es el material mágico del interior y procede de una criatura. Influye en el rendimiento, la potencia y el comportamiento de la varita. <strong>Garrick Ollivander</strong> utiliza sobre todo tres:</p>
      ${con('pelo-unicornio', 84, '<p><strong>Pelo de unicornio.</strong> Constante y leal. Produce una magia estable y es el menos propenso a desviarse hacia las Artes Oscuras.</p>')}
      ${con('nervio-dragon', 84, '<p><strong>Fibra de corazón de dragón.</strong> Permite hechizos poderosos y aprende rápido los nuevos. A cambio, tiene un temperamento difícil y es propensa a los accidentes.</p>')}
      ${con('pluma-fenix', 84, '<p><strong>Pluma de fénix.</strong> La más versátil: sirve para hechizos muy variados. Es independiente, selectiva con su dueño y a veces impredecible.</p>')}` },
    { t:'Un solo núcleo', h:`
      <div class="lado"><p>Una varita lleva <strong>un núcleo como máximo</strong> y nunca se combinan. Dos núcleos pueden entrar en conflicto.</p>${dib('varita-dos-nucleos', 180, 'Una varita revienta con dos núcleos, uno rojo y otro azul')}</div>
      ${aviso('Esa incompatibilidad puede reducir la eficacia de la varita e incluso provocar una <strong>explosión</strong>.')}
      <p>El rendimiento tampoco depende solo del núcleo. También cuentan la madera y la relación con el dueño.</p>` },
    { t:'Núcleos que dan problemas', h:`
      <p>El <strong>pelo de veela</strong>, la <strong>crin de kelpie</strong> y los <strong>bigotes de trol</strong> pueden dar problemas.</p>
      <figure>${dib('nucleos-raros', 290, 'Tres platillos con pelo de veela, crin de kelpie y un bigote de trol')}</figure>` },
    { t:'Para qué sirve el movimiento', h:`
      <p>El movimiento <strong>da forma a la magia</strong>. No basta con pronunciar la palabra: el gesto determina el <strong>efecto</strong>, la <strong>forma</strong> y el <strong>objetivo</strong> del hechizo.</p>
      <ul>
        <li>Cada hechizo tiene el suyo, y puede combinar varios.</li>
        <li>Hay que <strong>memorizarlos</strong> hasta que salgan de forma automática.</li>
        <li>Al terminar, la punta de la varita debe <mark>señalar el objetivo</mark>.</li>
      </ul>` },
    { t:'Los seis movimientos', h:`
      <div class="tres">
        <figure>${gesto('giro', 128)}<figcaption>Giro</figcaption></figure>
        <figure>${gesto('muneca', 128)}<figcaption>Muñeca</figcaption></figure>
        <figure>${gesto('barrido', 128)}<figcaption>Barrido</figcaption></figure>
        <figure>${gesto('golpe', 128)}<figcaption>Golpe</figcaption></figure>
        <figure>${gesto('estocada', 128)}<figcaption>Estocada</figcaption></figure>
        <figure>${gesto('ondulacion', 128)}<figcaption>Ondulación</figcaption></figure>
      </div>
      <table>
        <tr><th>Movimiento</th><th>Cómo se hace</th></tr>
        <tr><td>Giro</td><td>Un círculo con la punta de la varita</td></tr>
        <tr><td>Muñeca</td><td>Breve y preciso, casi sin mover el brazo</td></tr>
        <tr><td>Barrido</td><td>De un lado a otro, de forma fluida. En inglés, <em>swish</em></td></tr>
        <tr><td>Golpe</td><td>Rápido y firme. Completa el lanzamiento</td></tr>
        <tr><td>Estocada</td><td>Hacia delante, directa al objetivo</td></tr>
        <tr><td>Ondulación</td><td>Un vaivén curvo que puede repetirse</td></tr>
      </table>` },
    { t:'Mover bien la varita', h:`
      <div class="lado"><ul>
        <li>Hacer el gesto con <strong>precisión</strong>.</li>
        <li>Apuntar bien al <strong>objetivo</strong>.</li>
        <li>Con un movimiento incorrecto, el hechizo puede no funcionar como esperamos.</li>
      </ul>${dib('agarre', 116, 'Una mano que sujeta la varita')}</div>
      <div class="dos">
        <div class="ficha"><h4>Con experiencia</h4><p>Algunos encantamientos salen con movimientos más pequeños.</p></div>
        <div class="ficha"><h4>Mientras aprendemos</h4><p>Movimientos completos, para no cometer errores.</p></div>
      </div>` },
    { t:'Menos gestos, más mente', h:`
      <p>Con años de práctica se puede <strong>dar forma a la magia mentalmente</strong> y usar menos gestos.</p>
      <ul>
        <li><strong>Magia no verbal.</strong> Se aprende en cursos superiores y exige más maestría. Aporta <strong>fluidez</strong> y <strong>sorpresa</strong>.</li>
        <li><strong>Magia sin varita.</strong> Requiere muchos años de práctica.</li>
      </ul>` },
    { t:'Los cinco elementos de un hechizo', h:`
      <p>Para lanzar bien un encantamiento hay que cuidar cinco cosas:</p>
      <ol>
        <li><strong>Palabra mágica.</strong> La fórmula exacta. Si no es esa, no hay efecto.</li>
        <li><strong>Pronunciación.</strong> Un error puede desviar o arruinar el hechizo.</li>
        <li><strong>Movimiento.</strong> El gesto que corresponde a ese hechizo.</li>
        <li><strong>Intención.</strong> Tener claro qué queremos conseguir. Sin un propósito firme, la magia no se materializa.</li>
        <li><strong>Punto fijo.</strong> Dirigir la varita a un objetivo concreto.</li>
      </ol>
      <div class="ficha"><h4>¿Cuatro componentes o cinco elementos?</h4><p>Las dos listas valen. Los <a href="#encantamientos-1-4">cuatro componentes</a> de la lección&nbsp;1 son invocación, movimiento, voluntad y concentración. Aquí la palabra y su pronunciación se cuentan por separado, y se añade hacia dónde se apunta.</p></div>` },
    { t:'Qué puede estropear un hechizo', h:`
      <p>Un solo descuido puede hacer que falle, aunque sepamos la fórmula:</p>
      <ul>
        <li><strong>Complejidad:</strong> los hechizos avanzados exigen más dominio y más energía.</li>
        <li><strong>Cantidad de poder:</strong> hay que ajustarla a lo que pide cada hechizo.</li>
        <li><strong>Pensamientos:</strong> la distracción y la duda rompen la coherencia.</li>
        <li><strong>Emociones:</strong> si son inestables, distorsionan o bloquean la magia.</li>
      </ul>
      <figure>${dib('mente-emociones', 340, 'La misma bruja, tranquila a un lado y alterada al otro')}<figcaption>Las emociones inestables distorsionan la magia.</figcaption></figure>
      <p>Las causas y los remedios están en la lección&nbsp;2: <a href="#encantamientos-2-5">El fallo mágico</a>.</p>` },
    { t:'Cada oficio, sus hechizos', h:`
      <p>No todos los magos desarrollan las mismas habilidades. La especialización depende de la práctica y del oficio, y cada uno da prioridad a unos hechizos:</p>
      <div class="lado"><p><strong>El pocionista</strong> usa los hechizos de <strong>limpieza</strong> y los de <strong>convocación</strong>.</p>${dib('pocionista', 210, 'Una varita limpia un caldero mientras un frasco viene volando')}</div>
      <div class="lado inv"><p><strong>El sastre</strong> usa el encantamiento <strong>cortante</strong>.</p>${dib('sastre', 170, 'Una varita corta una tela roja con una línea de luz')}</div>
      <p>Quien repara cosas todos los días lanza Reparo mejor que quien apenas lo practica.</p>` },
    { t:'El encantamiento Reparo', h:`
      <p class="sub">Encantamiento reparador</p>
      <p>Recompone objetos <strong>inanimados</strong> que se han roto, fragmentado o agrietado, y los devuelve a su estado anterior.</p>
      <figure>${dib('taza-reparo', 330, 'Una taza rota y la misma taza entera después de Reparo')}</figure>
      <ul>
        <li><strong>Inventora:</strong> Orabella Nuttley.</li>
        <li><strong>Año:</strong> 1754.</li>
        <li><strong>Para qué se usa:</strong> restaurar edificios, muebles y objetos de casa.</li>
        <li><strong>Por qué es tan importante:</strong> es clave para proteger el <a href="#encantamientos-2-11">Estatuto del Secreto</a>.</li>
      </ul>` },
    { t:'Orabella Nuttley y el Coliseo', h:`
      <div class="lado"><div><p><strong>Orabella Nuttley</strong> trabajaba en el Ministerio de Magia. Creó el encantamiento reparador en <strong>1754</strong>, y se dio a conocer en Roma.</p>
      <p>Una carrera de escobas acabó en desastre y destrozó parte del <strong>Coliseo</strong>. Nuttley empezó a repararlo y enseñó el hechizo a sus ayudantes.</p></div>${dib('nuttley', 150, 'Orabella Nuttley dibuja una espiral de luz con su varita')}</div>
      <figure>${dib('coliseo', 400, 'El Coliseo se reconstruye entre cintas de magia dorada')}<figcaption>Entre todos lo terminaron antes de que llegaran los muggles.</figcaption></figure>` },
    { t:'Cómo se lanza Reparo', h:`
      <div class="lado"><ul>
        <li><strong>Invocación:</strong> Reparo.</li>
        <li><strong>Movimiento:</strong> espiral hacia dentro, apuntando al objeto hasta que termina la reparación.</li>
        <li><strong>Fuerza de voluntad:</strong> mínima.</li>
        <li><strong>Concentración:</strong> alta.</li>
      </ul>${gesto('espiral', 172)}</div>
      <p class="sub">Los pasos que se dieron en clase</p>
      <ol>
        <li>Pronunciar bien la palabra.</li>
        <li>Inspirar y preparar la ejecución.</li>
        <li>Imaginar el objeto <strong>antes de romperse</strong>.</li>
        <li>Continuar el movimiento de forma fluida, siempre hacia el objeto.</li>
      </ol>
      ${aviso('La imagen del objeto entero se mantiene de principio a fin. Si se pierde, el hechizo puede deshacerse.')}` },
    { t:'Qué no puede hacer Reparo', h:`
      <p class="ojo">Repara daños físicos. La magia que se ha perdido no vuelve.</p>
      <div class="lado"><ul>
        <li>No cura a los <strong>seres vivos</strong>.</li>
        <li>No recupera los <strong>encantamientos</strong> que tenía el objeto.</li>
        <li>No revierte la <strong>magia oscura severa</strong>, como el Fuego Maligno.</li>
        <li>No reconstruye lo que ya no existe: una silla no vuelve de sus <strong>cenizas</strong>.</li>
      </ul>${dib('silla-cenizas', 170, 'Una varita apunta sin éxito a un montón de cenizas')}</div>` },
    { t:'La escoba que ya no vuela', h:`
      <p>Una escoba voladora se parte en dos. Reparo une los trozos y la deja entera, pero <strong>no le devuelve el vuelo</strong>.</p>
      <figure>${dib('escoba-rota', 320, 'Una escoba partida y la misma escoba reparada, en el suelo')}</figure>
      <div class="dos">
        <div class="ficha"><h4>Lo físico</h4><p>El palo y las ramas. Reparo lo arregla.</p></div>
        <div class="ficha"><h4>Lo mágico</h4><p>La capacidad de volar. Reparo no la recupera.</p></div>
      </div>` },
    { t:'¿Y una varita rota?', h:`
      <div class="lado"><p>Reparo puede unir la madera, pero solo se mantiene <strong>mientras dura el hechizo</strong>, y la magia que contenía no se restaura.</p>${dib('varita-partida', 130, 'Una varita partida en dos')}</div>
      <p>Se habla de una única excepción: la <strong>Varita de Saúco</strong>.</p>` },
    { t:'Reparaciones grandes', h:`
      <p>Cuanto mayor es el objeto o más complicado el daño, más difícil es repararlo. Exige <strong>mucha energía</strong> y puede necesitar a <strong>varios magos</strong> a la vez.</p>
      <figure>${dib('reparacion-grupo', 400, 'Cuatro magos reconstruyen juntos un puente de piedra')}</figure>` },
    { t:'Oculus Reparo', h:`
      <div class="lado"><p>Es una variante del encantamiento reparador, específica para <strong>anteojos</strong>.</p>${dib('oculus', 180, 'Unas gafas redondas con un cristal que se recompone')}</div>` },
    { t:'Conclusión', h:`
      <p>Una varita no es solo un instrumento para realizar encantamientos. Su <strong>madera</strong>, su <strong>núcleo</strong>, su <strong>flexibilidad</strong> y su <strong>longitud</strong>, junto con la conexión que desarrolla con su propietario, determinan su comportamiento.</p>
      <p>Para ejecutar bien un hechizo también son fundamentales la pronunciación, la intención y el movimiento adecuado.</p>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>La varita elige al mago, y los dos aprenden.</li>
        <li>Cuatro propiedades: longitud, flexibilidad, madera y núcleo.</li>
        <li>Un solo núcleo. Con dos, peligro de explosión.</li>
        <li>Seis movimientos: giro, muñeca, barrido, golpe, estocada y ondulación.</li>
        <li>Reparo: espiral hacia dentro, voluntad mínima y concentración alta.</li>
        <li>Orabella Nuttley, 1754. El Coliseo.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué quiere decir que una varita es semiconsciente?', 'Que tiene sensibilidad propia y siente afinidad por unas personas más que por otras, pero necesita que alguien la dirija.'],
      ['¿Qué le pasa a una varita de fresno si se regala?', 'Pierde poder, porque se aferra a un solo portador.'],
      ['Di las cuatro propiedades de una varita.', 'Longitud, flexibilidad, madera y núcleo.'],
      ['¿Cuánto suele medir una varita?', 'Entre 23 y 36&nbsp;cm, es decir, entre 9 y 14 pulgadas.'],
      ['¿Qué refleja la flexibilidad?', 'La capacidad de la varita y de su mago para adaptarse al cambio.'],
      ['¿Qué criatura indica que un árbol sirve para fabricar varitas?', 'El bowtruckle.'],
      ['¿Cuáles son los tres núcleos favoritos de Ollivander?', 'Pelo de unicornio, fibra de corazón de dragón y pluma de fénix.'],
      ['¿Qué pasa si una varita lleva dos núcleos?', 'Entran en conflicto: pierde eficacia y puede explotar.'],
      ['¿Cuáles son los seis movimientos?', 'Giro, muñeca, barrido, golpe, estocada y ondulación.'],
      ['¿Dónde tiene que acabar la punta de la varita?', 'Señalando el objetivo.'],
      ['¿Quién inventó Reparo y cuándo?', 'Orabella Nuttley, en 1754.'],
      ['¿Cómo se lanza Reparo?', 'Con una espiral hacia dentro, voluntad mínima y concentración alta.'],
      ['¿Vuela una escoba reparada con Reparo?', 'No. Repara la parte física, pero no devuelve la magia perdida.']
    ]) }
  ] });
