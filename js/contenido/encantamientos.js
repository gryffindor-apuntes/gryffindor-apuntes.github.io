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
      <div class="lado"><p><strong>Hechizo</strong> es un término general: engloba cualquier acción o manifestación mágica. Con un hechizo se puede cambiar un objeto, transformar un ser, actuar sobre lo que nos rodea o afectar a otra persona.</p>${dib('varita-chispa', 120, 'Una varita con un destello en la punta')}</div>
      <p class="ojo">Todo encantamiento es un hechizo, pero no todo hechizo es un encantamiento.</p>` },
    { t:'Uso responsable de la magia', h:`
      <div class="lado"><p>La magia no es buena ni mala por sí misma. Su efecto depende del hechizo y de la <strong>intención</strong> de quien lo lanza. El ejemplo clásico es el fuego: el mismo hechizo enciende una chimenea o provoca un incendio.</p>${dib('llama-mano', 116, 'Una llama que flota sobre la palma de una mano')}</div>
      <p>Por eso es importante conocer los <strong>efectos</strong> de los hechizos, sus <strong>riesgos</strong> y las <strong>normas</strong> que regulan su uso.</p>` },
    { t:'Tipos de hechizos', h:`
      <p>Hay seis categorías, según el efecto que producen:</p>
      ${con('pluma-vuela', 78, '<p><strong>Encantamientos.</strong> Modifican o añaden propiedades a un objeto o una criatura: sus capacidades, su comportamiento o sus características. Suelen tener aplicaciones prácticas y no son perjudiciales. Ejemplo: Wingardium Leviosa.</p>')}
      ${con('taza-raton', 78, '<p><strong>Transformaciones.</strong> Cambian la forma o la apariencia de un objeto modificando su estructura molecular. Ejemplo: convertir una taza en un ratón.</p>')}
      ${con('piernas-gelatina', 78, '<p><strong>Jinxes.</strong> Magia oscura leve y temporal. Provocan molestias o pequeños inconvenientes. Ejemplo: las piernas de gelatina.</p>')}
      ${con('mocos-murcielago', 78, '<p><strong>Hexes.</strong> Más dañinos y duraderos que los jinxes. Causan dolor, incomodidad o lesiones. Ejemplo: los mocos de murciélago.</p>')}
      ${con('rayo-maldicion', 78, '<p><strong>Maldiciones o curses.</strong> La forma más peligrosa de magia oscura. Provocan daños permanentes e incluso la muerte. Ejemplo: las Maldiciones Imperdonables, que son Avada Kedavra, Crucio e Imperio.</p>')}
      ${con('embrujo-objeto', 78, '<p><strong>Embrujos o enchantments.</strong> Término amplio para cualquier efecto mágico aplicado sobre un objeto o una persona. Son beneficiosos o perjudiciales según su naturaleza y su intención. Ejemplo: encantar un objeto para que haga una tarea.</p>')}
      <div class="ficha"><h4>Una palabra, dos usos</h4><p>En Defensa, «embrujo» es la traducción de <em>hex</em>. Aquí se refiere a los <em>enchantments</em>.</p></div>
      <p>Las transformaciones se estudian en <a href="#transformaciones-1-1">su propia asignatura</a>. Los jinxes, los hexes y las maldiciones, en Defensa: <a href="#defensa-1-3">Hechizos de menor a mayor gravedad</a>.</p>` },
    { t:'¿Encantamiento o transformación?', h:`
      <div class="dos">
        <div class="ficha"><h4>Encantamiento</h4><p>Modifica las <strong>propiedades</strong> de un objeto o una criatura. Lo que era, lo sigue siendo.</p></div>
        <div class="ficha"><h4>Transformación</h4><p>Modifica su <strong>forma o estructura</strong>. Lo que era, deja de serlo.</p></div>
      </div>` },
    { t:'El fallo mágico', h:`
      <p>Un fallo mágico, en inglés <em>magical backfire</em>, ocurre cuando el hechizo <strong>no produce el resultado que se espera</strong>, tiene consecuencias inesperadas o provoca el efecto contrario.</p>
      <div class="lado"><ul>
        <li>El hechizo no funciona.</li>
        <li>Produce un efecto distinto.</li>
        <li>La magia sale sola y sin control.</li>
        <li>El hechizo se vuelve contra quien lo ha lanzado.</li>
      </ul>${dib('varita-explota', 140, 'Una varita que estalla en humo morado')}</div>
      <p>Puede quedarse en nada o acabar en un accidente peligroso, como una <strong>explosión</strong>. Les pasa de vez en cuando incluso a los magos con más experiencia.</p>` },
    { t:'Por qué falla un hechizo', h:`
      <p>Casi siempre, porque uno de los <strong>cuatro componentes</strong> se ejecuta mal:</p>
      ${con('ic-voz', 58, '<p><strong>Pronunciación.</strong> Decir el encantamiento de forma incorrecta. Es la invocación de la lección 1.</p>')}
      ${con('ic-gesto', 58, '<p><strong>Movimiento de varita.</strong> Hacer un gesto equivocado o impreciso.</p>')}
      ${con('ic-voluntad', 58, '<p><strong>Fuerza de voluntad.</strong> Poner demasiada o muy poca.</p>')}
      ${con('ic-diana', 58, '<p><strong>Concentración.</strong> Perder el enfoque que necesita el hechizo.</p>')}
      <p>También influye no tener clara la intención o dejar que las emociones se metan por medio.</p>` },
    { t:'Cómo evitar un fallo', h:`
      <ol>
        <li><strong>Prepararse</strong> mental y físicamente.</li>
        <li>Tener la <strong>mente despejada</strong> y evitar las distracciones.</li>
        <li>Escoger un <strong>lugar seguro</strong> y adecuado para practicar.</li>
        <li>Seguir con cuidado las <strong>instrucciones</strong> de cada hechizo.</li>
        <li><strong>Practicar con regularidad</strong> los movimientos y la pronunciación.</li>
        <li>Pedir <strong>orientación</strong> a magos con experiencia.</li>
        <li><strong>Aprender de los errores</strong> y corregir la técnica.</li>
      </ol>
      <figure>${dib('cojines', 200, 'Unos cojines y un muñeco de prácticas')}</figure>` },
    { t:'La magia antes de las varitas', h:`
      <p>Hace miles de años la magia no estaba organizada ni se enseñaba. En las antiguas sociedades mágicas era habitual la <strong>magia accidental</strong>: manifestaciones involuntarias y sin control.</p>
      <div class="lado"><p>No les pasaba solo a los niños. Cualquier bruja o mago podía provocar accidentes antes de aprender a controlar sus habilidades.</p>${dib('magia-antigua', 200, 'Una persona de la antigüedad a la que se le escapa la magia de las manos')}</div>
      <p>Quienes tenían más afinidad con la magia llegaban a causar <strong>grandes destrozos</strong>. Algunos acabaron en las leyendas de los muggles.</p>` },
    { t:'Los primeros focos mágicos', h:`
      <p>Con el paso del tiempo se crearon herramientas para controlar y dirigir mejor los poderes:</p>
      <div class="tres">
        <figure>${dib('foco-cristal', 116, 'Una rama con un cristal morado atado')}<figcaption>Cristales, sueltos o atados a una rama</figcaption></figure>
        <figure>${dib('foco-metal', 116, 'Una varilla de bronce con una espiral grabada')}<figcaption>Varillas de metal</figcaption></figure>
        <figure>${dib('foco-plumas', 116, 'Un manojo de plumas atado a un palo')}<figcaption>Plumas de hipogrifo atadas a palos</figcaption></figure>
      </div>
      <p>También se usaron otros objetos. Todos servían de <strong>foco mágico</strong>: permitían canalizar la magia con intención, sin depender de los accidentes.</p>` },
    { t:'La familia Ollivander', h:`
      <div class="lado"><p>Después llegó uno de los focos más eficaces: la <strong>varita moderna</strong>. Concentra y dirige el poder del mago, y permite lanzar hechizos con más precisión y seguridad.</p>${dib('caja-varita', 150, 'Una varita en su caja forrada de terciopelo rojo')}</div>
      <p>Antes ya había varitas de muchos diseños, pero sin un método común para fabricarlas. Una varita rudimentaria podía fallar en un momento crucial e incluso <strong>explotar</strong>.</p>
      <div class="lado"><p>La familia <strong>Ollivander</strong> fabrica e investiga varitas desde el año <strong>382&nbsp;a.&nbsp;C.</strong> Fue una de las primeras en estudiar y perfeccionar este arte.</p>${dib('taller-varitas', 190, 'El banco de trabajo de un fabricante de varitas')}</div>
      <table>
        <tr><th></th><th>Primeros objetos</th><th>Varita actual</th></tr>
        <tr><td>Precisión</td><td>Resultados impredecibles</td><td>Más precisa</td></tr>
        <tr><td>Seguridad</td><td>Podían explotar</td><td>Más resistente y fiable</td></tr>
        <tr><td>Materiales</td><td>Cristales, varillas y plumas</td><td>Madera y núcleo mágicos</td></tr>
      </table>` },
    { t:'Las dos partes de una varita', h:`
      ${con('maderas', 104, '<p><strong>Madera mágica.</strong> Es el cuerpo de la varita. Determina parte de sus características y de sus afinidades.</p>')}
      ${con('varita-nucleo', 104, '<p><strong>Núcleo mágico.</strong> Es un material con propiedades mágicas que potencia y canaliza la magia. Los más conocidos son la pluma de fénix, el pelo de unicornio y la fibra de corazón de dragón.</p>')}
      <p>En la lección&nbsp;3 están <a href="#encantamientos-3-7">las propiedades de una varita</a> y <a href="#encantamientos-3-3">su relación con el mago</a>.</p>` },
    { t:'La separación de los dos mundos', h:`
      <p>Hace miles de años la magia se practicaba de forma abierta:</p>
      <div class="tres">
        <figure>${dib('aldea-anciano', 140, 'Un anciano remueve una poción delante de su cabaña')}<figcaption>Los ancianos de las aldeas preparaban pociones</figcaption></figure>
        <figure>${dib('chaman', 140, 'Un chamán levanta su bastón entre cintas de magia')}<figcaption>Los chamanes hacían hechizos</figcaption></figure>
        <figure>${dib('rey-vidente', 140, 'Un rey escucha a una vidente con una bola de cristal')}<figcaption>Algunos reyes contrataban videntes</figcaption></figure>
      </div>
      <p>Con el tiempo, las religiones monoteístas empezaron a condenar lo que les parecía extraño o diferente, incluida la magia. Los muggles la <strong>asociaron con el mal</strong> y empezaron a temerla.</p>
      <p>Como consecuencia, las comunidades mágicas se fueron <strong>separando</strong> poco a poco de la sociedad muggle.</p>` },
    { t:'El Consejo de Magos', h:`
      <p>Se creó alrededor del año <strong>990&nbsp;d.&nbsp;C.</strong> y gobernó hasta la llegada del Ministerio. Lo formaban magos que establecían las <strong>normas</strong> y castigaban a quien las incumplía.</p>
      <figure>${dib('consejo-magos', 300, 'Cinco magos reunidos alrededor de una mesa de piedra')}</figure>` },
    { t:'La persecución de brujas y magos', h:`
      <p>Aun con el Consejo, los conflictos con los muggles fueron a más. Durante siglos hubo capturas y ejecuciones.</p>
      <div class="lado"><p>A brujas y magos se les acusaba de provocar desgracias, como <strong>malas cosechas</strong> o <strong>tormentas</strong>. Uno de los episodios más conocidos son los <strong>juicios de Salem</strong>, de 1692.</p>${dib('cosecha-tormenta', 190, 'Un campo de trigo arrasado por una tormenta')}</div>
      <p class="sub">El encantamiento congelador de llamas</p>
      <div class="lado"><div><p>Según la historia mágica, muchas brujas escaparon de la hoguera con este hechizo, en inglés <em>Flame-Freezing Charm</em>. <strong>Elimina el calor del fuego</strong>: las llamas parecían quemar, pero no hacían daño.</p>
      <p>Otras no pudieron usarlo y fueron víctimas de la persecución.</p></div>${dib('bruja-llamas', 140, 'Una bruja se ríe entre llamas azules que no queman')}</div>
      <p>Este encantamiento se estudia en cursos posteriores.</p>` },
    { t:'El Estatuto Internacional del Secreto', h:`
      <p>Es una de las leyes más importantes del mundo mágico. Su objetivo principal es <mark>mantener oculta la magia</mark> y proteger a la comunidad mágica de los muggles.</p>
      <p>El Consejo de Magos comprendió que convivir a la vista de los muggles era cada vez más peligroso. Por eso se firmó en <strong>1689</strong>.</p>
      <p class="sub">Sus objetivos</p>
      <div class="lado"><ul>
        <li>Proteger a la comunidad mágica.</li>
        <li>Preservar su cultura y sus tradiciones.</li>
        <li>Proteger a las criaturas mágicas.</li>
        <li>Mantener a salvo los recursos mágicos.</li>
        <li>Evitar conflictos con las comunidades no mágicas.</li>
      </ul>${dib('estatuto', 150, 'Un pergamino oficial con un sello de lacre rojo')}</div>
      <p class="ojo">Se firmó en 1689, pero no lo reconocieron todos los gobiernos hasta tres años después, en 1692.</p>` },
    { t:'Qué cambió con el Estatuto', h:`
      <figure>${dib('dos-mundos', 300, 'Un muro separa un pueblo muggle de un castillo mágico')}</figure>
      <ul>
        <li>Brujas y magos tuvieron que <strong>esconder</strong> sus poderes y su existencia.</li>
        <li>Dejaron de relacionarse, en lo posible, con personas no mágicas.</li>
        <li>Se reguló el uso de la magia delante de los muggles.</li>
        <li>Cada gobierno mágico se hizo responsable de <strong>ocultar las pruebas</strong> de magia en su territorio, incluidos las plantas y los animales mágicos.</li>
      </ul>` },
    { t:'El Ministerio de Magia', h:`
      <div class="lado"><p>El Ministerio de Magia británico se funda en <strong>1707</strong> para administrar las leyes mágicas y hacerlas cumplir. El primer ministro fue <strong>Ulick Gamp</strong>.</p>${dib('ministerio', 180, 'La entrada del Ministerio, con verjas doradas y una fuente')}</div>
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
        <tr><td>1692</td><td>Todos los gobiernos reconocen el Estatuto. Juicios de Salem</td></tr>
        <tr><td>1707</td><td>Se funda el Ministerio de Magia</td></tr>
        <tr><td>1875</td><td>Se aprueba el Decreto de los menores</td></tr>
      </table>` },
    { t:'Los muggles y la magia', h:`
      <div class="lado"><p>Con el paso de los siglos, la magia se convirtió para los muggles en una <strong>leyenda</strong>. Brujas, magos, dragones, duendes y otras criaturas acabaron en sus cuentos y en sus obras de ficción.</p>${dib('cuentos-muggles', 200, 'De un libro de cuentos salen un dragón, un duende y una bruja')}</div>
      <p>Pero muchas de esas historias vienen de <strong>hechos reales</strong> que se fueron transformando con el tiempo.</p>` },
    { t:'Los Obliviadores', h:`
      <div class="lado"><div><p>Son trabajadores del Ministerio encargados de <strong>modificar o borrar los recuerdos</strong> de los muggles que han visto magia.</p>
      <p>Actúan cuando un incidente es demasiado evidente para ocultarlo. Los testigos no recuerdan lo que pasó, y el Estatuto queda a salvo.</p></div>${dib('obliviador', 170, 'Un mago saca un hilo plateado de la sien de un hombre con bombín')}</div>` },
    { t:'El Decreto de los menores', h:`
      <p>Su nombre completo es <strong>Decreto para la Restricción Razonable de la Hechicería en Menores</strong> y se establece en <strong>1875</strong>.</p>
      <p>Prohíbe que los estudiantes menores de edad usen magia <mark>fuera de las zonas autorizadas</mark>, como Hogwarts y Hogsmeade.</p>
      <p class="sub">Excepciones</p>
      <ul>
        <li><strong>Magia accidental:</strong> la de los niños muy pequeños, que todavía no van a una escuela mágica ni tienen varita.</li>
        <li><strong>Defensa:</strong> la que se usa cuando hay peligro para la vida, propia o de otra persona.</li>
      </ul>` },
    { t:'El Rastro', h:`
      <div class="lado"><p>Es el encantamiento con el que el Ministerio vigila que se cumpla el Decreto. En inglés se llama <em>The Trace</em>. Detecta la magia de brujas y magos <strong>menores de 17 años</strong>.</p>${dib('mapa-rastro', 160, 'Un mapa con un punto dorado que brilla sobre una casa')}</div>
      <div class="dos">
        <div class="ficha"><h4>Qué detecta</h4><p>El <strong>lugar</strong> donde se ha usado magia.</p></div>
        <div class="ficha"><h4>Qué no detecta</h4><p><strong>Quién</strong> la ha lanzado.</p></div>
      </div>
      <p>Lo supervisa la <strong>Oficina contra el Uso Incorrecto de la Magia</strong>, que pertenece al Ministerio e investiga las infracciones del Decreto.</p>` },
    { t:'Los límites del Rastro', h:`
      <p>Como el Rastro no sabe quién ha lanzado el hechizo, no trata igual a todos los estudiantes. Depende de quién viva en la casa:</p>
      ${con('casa-magos', 150, '<p><strong>Un adulto mágico.</strong> El Rastro puede pasar por alto la magia, porque no distingue si ha sido el adulto o el menor. El Ministerio confía en que los padres supervisen a sus hijos.</p>')}
      ${con('casa-muggle', 150, '<p><strong>Solo muggles.</strong> El Ministerio suele considerar que el responsable es el menor.</p>')}
      <p class="ojo">Puede parecer injusto, pero se considera una herramienta importante para mantener el Estatuto del Secreto.</p>` },
    { t:'Magia accidental: a quién se avisa', h:`
      <div class="lado"><p>La hacen los niños cuando son muy pequeños y todavía no tienen varita. Es una de las excepciones del Decreto. En estos casos puede intervenir el <strong>Escuadrón de Reversión de Magia Accidental</strong>.</p>${dib('jarron-flota', 160, 'Un niño ríe mientras un jarrón y sus juguetes flotan')}</div>
      <figure>${dib('escuadron', 200, 'El Escuadrón de Reversión de Magia Accidental')}</figure>` },
    { t:'Las sanciones', h:`
      <p>Dependen de la gravedad de la infracción:</p>
      <div><div class="grado g1"><h4>Advertencia oficial</h4><p>La más leve.</p></div>
      <div class="grado g2"><h4>Audiencia</h4><p>Ante el Ministerio.</p></div>
      <div class="grado g3"><h4>Expulsión de la escuela</h4><p>La más grave.</p></div></div>
      <div class="fila">${dib('carta-aviso', 130, 'Una lechuza con una carta lacrada en el pico')}${dib('audiencia', 150, 'Un mazo de juez junto a un sombrero de mago')}</div>
      <p>La magia accidental y la defensa de la vida pueden quedar libres de una sanción grave.</p>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>El encantamiento cambia propiedades; la transformación cambia lo que el objeto es.</li>
        <li>Jinx, hex y maldición: de menos a más grave.</li>
        <li>Pronunciación, movimiento, voluntad y concentración. Si uno se hace mal, el hechizo falla.</li>
        <li>La varita concentra y canaliza la magia.</li>
        <li>Ollivander, desde el 382 a.&nbsp;C.</li>
        <li>Estatuto, 1689. Decreto de los menores, 1875.</li>
        <li>El Rastro vigila a los menores de 17 años. Sabe dónde, no sabe quién.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué es un hechizo?', 'Un término general para cualquier acción o manifestación mágica.'],
      ['Una pluma que canta, ¿es encantamiento o transformación?', 'Encantamiento: tiene una propiedad nueva, pero sigue siendo una pluma.'],
      ['Ordena de menor a mayor gravedad: maldición, jinx, hex.', 'Jinx, hex y maldición.'],
      ['¿Qué cuatro componentes pueden provocar un fallo mágico?', 'La pronunciación, el movimiento de varita, la fuerza de voluntad y la concentración.'],
      ['¿Qué se usaba antes de las varitas?', 'Cristales, varillas de metal y plumas de hipogrifo atadas a palos.'],
      ['¿Desde cuándo fabrica varitas la familia Ollivander?', 'Desde el 382&nbsp;a.&nbsp;C.'],
      ['¿Por qué se separaron las comunidades mágicas de las muggles?', 'Porque los muggles empezaron a asociar la magia con el mal y a temerla.'],
      ['¿Qué hace el encantamiento congelador de llamas?', 'Elimina el calor del fuego: las llamas parecen quemar, pero no hacen daño.'],
      ['¿Cuál es el objetivo principal del Estatuto del Secreto?', 'Mantener oculta la magia y proteger a la comunidad mágica de los muggles.'],
      ['¿Qué pasó en 1689, 1692 y 1707?', 'Se firma el Estatuto, lo reconocen todos los gobiernos y se funda el Ministerio de Magia.'],
      ['¿Qué hace un Obliviador?', 'Modifica o borra los recuerdos de los muggles que han visto magia.'],
      ['¿Dónde pueden usar magia los menores?', 'En las zonas autorizadas, como Hogwarts y Hogsmeade.'],
      ['¿Qué dos excepciones tiene el Decreto?', 'La magia accidental de los niños pequeños y la defensa de la vida.'],
      ['¿A quién vigila el Rastro y qué no puede saber?', 'A los menores de 17 años. No puede saber quién ha lanzado el hechizo.'],
      ['¿Qué supone el Ministerio si salta el Rastro en una casa de muggles?', 'Que el responsable es el menor mágico que vive en ella.']
    ]) }
  ] });

leccion('encantamientos', {
  n:3, titulo:'Propiedades y movimientos de las varitas',
  cierre:'tienda-varitas', adornos:['taller-varitas','arbol-varitas','libros-tres'],
  temas:[
    { t:'¿Qué es una varita?', h:`
      <div class="lado"><p>Es el instrumento con el que la mayoría de brujas y magos <strong>concentran y canalizan</strong> su poder. La magia nace en nuestro interior y la varita la lleva hacia el objetivo.</p>${dib('varita-luz', 118, 'Una varita con la punta encendida')}</div>
      <ul>
        <li>No funciona sola: necesita a una persona con capacidad mágica que la dirija.</li>
        <li>No sustituye a la voluntad. Lanzar un hechizo sigue pidiendo <strong>esfuerzo físico y mental</strong>.</li>
        <li>No hay dos iguales: cada varita es irrepetible.</li>
      </ul>
      <p>El camino que recorre la energía hasta la punta está en la lección&nbsp;1: <a href="#encantamientos-1-3">La naturaleza de nuestra magia</a>.</p>` },
    { t:'Magia sin varita', h:`
      <div class="lado"><p>Hay personas muy experimentadas capaces de hacer magia sin varita. Cuesta mucho más: sin un instrumento que canalice la energía, el mago tiene que <strong>proyectar su poder directamente</strong>.</p>${dib('magia-sin-varita', 190, 'Una bruja mayor lanza magia con la mano abierta')}</div>
      <p>Exige más esfuerzo y muchos años de práctica. Por eso en Hogwarts no se enseña hasta <strong>séptimo curso</strong>.</p>` },
    { t:'Una varita es semiconsciente', h:`
      <div class="lado"><p>Tiene una <strong>sensibilidad propia</strong>, pero depende de su mago. Siente más afinidad por unas personas que por otras y responde mejor a quien prefiere.</p>${dib('varita-elige', 150, 'Una mano levanta una varita rodeada de luz dorada')}</div>
      <p class="ojo">Semiconsciente no quiere decir que esté viva ni que pueda actuar por sí misma.</p>
      <div class="dos">
        <div class="ficha"><h4>Lo que hace</h4><p>Elige, se acostumbra a su dueño y aprende de él.</p></div>
        <div class="ficha"><h4>Lo que no hace</h4><p>Lanzar hechizos sin nadie que la dirija.</p></div>
      </div>
      <p>La relación va en los dos sentidos: <mark>la varita aprende del mago y, a la vez, le enseña a utilizarla</mark>.</p>` },
    { t:'El principio de Ollivander', h:`
      <p class="ojo">La varita elige al mago.</p>
      <ul>
        <li><strong>Afinidad.</strong> Rinde al máximo con su legítimo dueño. En manos de otro mago no suele funcionar igual de bien.</li>
        <li><strong>Unicidad.</strong> Cada varita es irrepetible.</li>
        <li><strong>Con el tiempo.</strong> La varita se acostumbra a su propietario y los hechizos salen con más facilidad.</li>
      </ul>
      <div class="lado"><p>Cada varita elige al mago con quien tiene más <strong>afinidad</strong>.</p>${dib('tienda-varitas', 180, 'Una tienda antigua con estantes llenos de cajas de varitas')}</div>` },
    { t:'El caso del fresno', h:`
      <div class="lado"><div><p>Es el ejemplo de clase para entender la lealtad de una varita. El fresno <strong>se aferra a un solo portador</strong> y puede no responder a nadie más.</p>
      <ul>
        <li>Destaca en los <strong>encantamientos defensivos</strong>.</li>
        <li>No conviene regalarla ni cederla, porque <strong>pierde poder</strong>.</li>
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
      <p>La mayoría mide entre <strong>23 y 36&nbsp;cm</strong>, es decir, entre 9 y 14 pulgadas.</p>
      <div class="lado"><ul>
        <li><strong>Las cortas</strong> se asocian al <strong>carácter</strong>: suelen elegir a alguien con alguna carencia o particularidad en su forma de ser.</li>
        <li><strong>Las largas</strong> se asocian a rasgos <strong>físicos</strong> poco habituales, como una estatura muy elevada o tener sangre de semigigante.</li>
      </ul>${dib('varitas-tamano', 180, 'Tres varitas de distinta longitud junto a una regla')}</div>
      <figure>${dib('varitas-largas', 250, 'Un mago bajito con una varita corta y un semigigante con una muy larga')}</figure>
      <div class="ficha"><h4>Ojo con la altura</h4><p>La longitud puede guardar relación con las características físicas del mago, pero no depende solo de su altura.</p></div>` },
    { t:'La flexibilidad', h:`
      <div class="lado"><p>Refleja la <strong>capacidad de adaptarse al cambio</strong> que tienen la varita y su mago.</p>${dib('varita-flexible', 170, 'Dos manos doblan una varita con cuidado')}</div>
      <div class="dos">
        <div class="ficha"><h4>Flexible</h4><p>Se ajusta con facilidad a magia y circunstancias nuevas.</p></div>
        <div class="ficha"><h4>Rígida</h4><p>Es firme e inflexible. Se resiste más al cambio.</p></div>
      </div>
      <p class="ojo">Ninguna es mejor que la otra. Solo refleja la personalidad de la varita y la afinidad con su dueño.</p>` },
    { t:'La madera', h:`
      <p>Es una expresión de la <strong>personalidad</strong> del mago al que elige. Cada tipo de madera tiene propiedades y afinidades diferentes.</p>
      <div class="ficha"><h4>Una creencia equivocada</h4><p>Se suele pensar que las varitas llevan varias maderas. Lo normal es que lleven <strong>una sola</strong>.</p></div>
      <div class="lado"><ul>
        <li>Mezclar maderas crea <strong>tensiones</strong> entre sus propiedades y reduce mucho la eficacia.</li>
        <li>El mango sí puede llevar otra madera, pero solo de <strong>adorno</strong>.</li>
      </ul>${dib('mango-adorno', 160, 'Una varita de madera clara con el mango adornado en madera oscura')}</div>
      <p>Según las investigaciones de <strong>Garrick Ollivander</strong>, cada varita es única porque depende del árbol del que sale y de la criatura mágica que da su núcleo.</p>` },
    { t:'No vale cualquier árbol', h:`
      <div class="lado"><p>Solo <strong>ciertos árboles</strong> tienen las propiedades mágicas que hacen falta, y se necesita experiencia para reconocerlos. Una buena pista es un <strong>bowtruckle</strong> entre las hojas, porque no viven en árboles corrientes.</p>${dib('bowtruckle', 140, 'Un bowtruckle trepa por una rama con musgo')}</div>
      <p>Hay más sobre ellos en Defensa: <a href="#defensa-2-12">Bowtruckles y varitas</a>.</p>` },
    { t:'El núcleo', h:`
      <p>Es el material mágico del interior y siempre procede de una <strong>criatura mágica</strong>. Influye en el rendimiento, la potencia y el comportamiento de la varita. Hay muchos posibles, pero para <strong>Garrick Ollivander</strong> solo tres tienen la calidad necesaria:</p>
      ${con('pelo-unicornio', 84, '<p><strong>Pelo de unicornio.</strong> Constante y leal. Produce una magia estable y es el menos propenso a desviarse hacia las Artes Oscuras.</p>')}
      ${con('nervio-dragon', 84, '<p><strong>Fibra de corazón de dragón.</strong> Permite hechizos poderosos y aprende rápido los nuevos. A cambio, tiene un temperamento difícil y es propensa a los accidentes.</p>')}
      ${con('pluma-fenix', 84, '<p><strong>Pluma de fénix.</strong> La más versátil: sirve para hechizos muy variados. Es independiente, selectiva con su dueño y a veces impredecible.</p>')}` },
    { t:'Núcleos que dan problemas', h:`
      <p>El <strong>pelo de veela</strong>, la <strong>crin de kelpie</strong>, los <strong>bigotes de kneazle</strong> y los <strong>bigotes de trol</strong> pueden quedarse cortos de potencia o tener inconvenientes importantes.</p>
      <figure>${dib('nucleos-raros', 270, 'Tres platillos con pelo de veela, crin de kelpie y un bigote de trol')}</figure>
      <div class="lado"><div><p>Las varitas con pelo de veela, por ejemplo, son <strong>temperamentales e impredecibles</strong>.</p>
      <p>Suelen aparecer cuando alguien <strong>hereda</strong> la varita de un familiar. Aun así, algunos fabricantes todavía usan núcleos alternativos.</p></div>${dib('varita-heredada', 180, 'Una varita antigua en una caja de recuerdos de familia')}</div>` },
    { t:'Un solo núcleo', h:`
      <div class="lado"><p>Una varita nunca debe tener <strong>más de un núcleo</strong>. Algunos fabricantes han probado a combinar dos para aumentar su poder, pero los núcleos entran en conflicto.</p>${dib('varita-dos-nucleos', 180, 'Una varita revienta con dos núcleos, uno rojo y otro azul')}</div>
      ${aviso('Esa incompatibilidad puede reducir la eficacia de la varita e incluso provocar una <strong>explosión</strong>.')}
      <p>El rendimiento tampoco depende solo del núcleo. También cuentan la madera, las demás características y la naturaleza del dueño.</p>` },
    { t:'Para qué sirve el movimiento', h:`
      <p>El movimiento es uno de los componentes fundamentales. La mayoría de los hechizos con varita pide un gesto concreto, que <strong>da forma a la magia</strong>, determina su <strong>efecto</strong> o indica cuál es el <strong>objetivo</strong>.</p>
      <ul>
        <li>Cada hechizo tiene el suyo, y puede combinar varios.</li>
        <li>Hay que <strong>memorizarlos</strong> hasta que salgan de forma automática.</li>
        <li>Practicarlos mejora la <strong>precisión</strong> y evita accidentes mágicos.</li>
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
        <tr><td>Golpe</td><td>Rápido y firme. Suele completar el lanzamiento. En inglés, <em>flick</em></td></tr>
        <tr><td>Estocada</td><td>Hacia delante, directa al objetivo</td></tr>
        <tr><td>Ondulación</td><td>Un vaivén de un lado a otro que puede repetirse varias veces</td></tr>
      </table>` },
    { t:'Apuntar al objetivo', h:`
      <p>En muchos hechizos, la punta de la varita tiene que terminar <mark>señalando el objetivo</mark>.</p>
      <figure>${dib('apuntar', 250, 'Una varita termina su gesto señalando una pluma sobre un taburete')}</figure>
      <p>Al principio cuesta. No basta con hacer bien el gesto delante de nosotros: también hay que acabar apuntando en la <strong>dirección correcta</strong>.</p>` },
    { t:'Mover bien la varita', h:`
      <div class="lado"><ul>
        <li>Hacer el gesto con <strong>precisión</strong>.</li>
        <li>Terminar apuntando al <strong>objetivo</strong>.</li>
        <li>Con un movimiento incorrecto, el hechizo puede no funcionar como esperamos.</li>
      </ul>${dib('agarre', 116, 'Una mano que sujeta la varita')}</div>
      <div class="dos">
        <div class="ficha"><h4>Con experiencia</h4><p>Algunos encantamientos salen con movimientos más pequeños.</p></div>
        <div class="ficha"><h4>Mientras aprendemos</h4><p>Movimientos completos, para no cometer errores.</p></div>
      </div>` },
    { t:'Menos gestos, más mente', h:`
      <p>Los magos con más experiencia llegan a <strong>dar forma a la magia mentalmente</strong>, sin depender tanto de los gestos. Requiere años de entrenamiento.</p>
      <p>La <strong>magia no verbal</strong> también se aprende en cursos superiores y exige más maestría. A cambio aporta <strong>fluidez</strong> y <strong>sorpresa</strong>.</p>` },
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
    { t:'Las limitaciones de la magia', h:`
      <p>Una de las mayores dificultades de la magia es la cantidad de <strong>detalles</strong> que hay que recordar. Según la complejidad del hechizo, son estos:</p>
      <div class="lado"><ul>
        <li>Las palabras exactas de la invocación.</li>
        <li>La pronunciación correcta.</li>
        <li>Los movimientos de la varita.</li>
        <li>El objetivo.</li>
        <li>Los pensamientos, las emociones y la intención.</li>
        <li>La cantidad de poder mágico.</li>
      </ul>${dib('estudiante-hechizos', 190, 'Un estudiante practica entre libros y notas que flotan')}</div>
      <p class="ojo">Basta con descuidar uno para que el hechizo falle, sobre todo en la magia avanzada.</p>` },
    { t:'Qué puede estropear un hechizo', h:`
      <p>Un solo descuido puede hacer que falle, aunque sepamos la fórmula:</p>
      <ul>
        <li><strong>Complejidad:</strong> los hechizos avanzados exigen más dominio y más energía.</li>
        <li><strong>Cantidad de poder:</strong> hay que ajustarla a lo que pide cada hechizo.</li>
        <li><strong>Pensamientos:</strong> la distracción y la duda rompen la coherencia.</li>
        <li><strong>Emociones:</strong> si son inestables, distorsionan o bloquean la magia.</li>
      </ul>
      <figure>${dib('mente-emociones', 340, 'La misma bruja, tranquila a un lado y alterada al otro')}<figcaption>Las emociones inestables distorsionan la magia.</figcaption></figure>
      <p>Las causas y los remedios están en la lección&nbsp;2: <a href="#encantamientos-2-6">Por qué falla un hechizo</a>.</p>` },
    { t:'Cada oficio, sus hechizos', h:`
      <p>Como hay tanto que recordar, la mayoría aprende los hechizos que <strong>más utiliza</strong>. Cada persona se especializa según sus necesidades y su oficio:</p>
      <div class="lado"><p><strong>El pocionista</strong> usa los hechizos de <strong>limpieza</strong> y los de <strong>convocación</strong>.</p>${dib('pocionista', 210, 'Una varita limpia un caldero mientras un frasco viene volando')}</div>
      <div class="lado inv"><p><strong>El sastre</strong> usa el encantamiento <strong>cortante</strong>.</p>${dib('sastre', 170, 'Una varita corta una tela roja con una línea de luz')}</div>
      <p>Quien repara cosas todos los días lanza Reparo mejor que quien apenas lo practica.</p>` },
    { t:'El encantamiento Reparo', h:`
      <p class="sub">Encantamiento reparador</p>
      <p>Recompone objetos <strong>inanimados</strong> que se han roto, fragmentado o agrietado, y los devuelve a su estado anterior.</p>
      <figure>${dib('taza-reparo', 330, 'Una taza rota y la misma taza entera después de Reparo')}</figure>
      <ul>
        <li><strong>Inventora:</strong> Orabella Nuttley.</li>
        <li><strong>Año:</strong> hacia 1754.</li>
        <li><strong>Para qué se usa:</strong> restaurar edificios, muebles y objetos de casa. Viene muy bien para los pequeños accidentes.</li>
        <li><strong>Por qué es tan importante:</strong> es clave para proteger el <a href="#encantamientos-2-15">Estatuto del Secreto</a>.</li>
      </ul>` },
    { t:'Orabella Nuttley y el Coliseo', h:`
      <div class="lado"><p><strong>Orabella Nuttley</strong> trabajaba en el Ministerio de Magia. Creó el encantamiento reparador hacia <strong>1754</strong>, y se hizo famoso en Roma.</p>${dib('nuttley', 150, 'Orabella Nuttley dibuja una espiral de luz con su varita')}</div>
      <div class="lado inv"><p>Después de un partido de quidditch, una multitud de <strong>aficionados rivales</strong> causó grandes destrozos en el <strong>Coliseo</strong>.</p>${dib('aficionados-rivales', 210, 'Dos grupos de aficionados al quidditch se enfrentan')}</div>
      <p>Nuttley lo reparó con su hechizo, que enseñó también a sus ayudantes.</p>
      <figure>${dib('coliseo', 400, 'El Coliseo se reconstruye entre cintas de magia dorada')}<figcaption>Cuando llegaron los muggles, ya estaba reparado.</figcaption></figure>` },
    { t:'Cómo se lanza Reparo', h:`
      <div class="lado"><ul>
        <li><strong>Invocación:</strong> Reparo. Se pronuncia <span class="nb">re-PÁ-ro</span>.</li>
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
      </ol>` },
    { t:'La imagen del objeto', h:`
      <p>Para lanzar Reparo hay que imaginar el objeto <strong>en perfecto estado</strong>, tal como era. Así la magia sabe qué partes tiene que reparar y cómo deben quedar.</p>
      <figure>${dib('imagina-objeto', 250, 'Una bruja imagina un jarrón entero mientras sus trozos se unen')}</figure>
      ${aviso('La imagen se mantiene de principio a fin. Si se pierde la concentración, el hechizo puede deshacerse y hay que empezar de nuevo.')}` },
    { t:'Qué no puede hacer Reparo', h:`
      <p class="ojo">Repara daños físicos en objetos no mágicos. La magia que se ha perdido no vuelve.</p>
      <ul>
        <li>No cura a los <strong>seres vivos</strong>.</li>
        <li>No recupera los <strong>encantamientos</strong> que un objeto ha perdido, ni por daños ni por el paso del tiempo.</li>
        <li>No revierte la <strong>magia oscura severa</strong>, como el Fuego Maligno.</li>
        <li>No reconstruye lo que ya no existe: una silla no vuelve de sus <strong>cenizas</strong>, ni una vela recupera la <strong>cera</strong> que se ha consumido.</li>
      </ul>
      <div class="fila">${dib('silla-cenizas', 170, 'Una varita apunta sin éxito a un montón de cenizas')}${dib('vela-consumida', 170, 'Una varita apunta sin éxito a una vela consumida')}</div>` },
    { t:'La escoba que ya no vuela', h:`
      <p>Una escoba voladora se parte en dos. Reparo une los trozos y la deja entera, pero <strong>no le devuelve el vuelo</strong>.</p>
      <figure>${dib('escoba-rota', 320, 'Una escoba partida y la misma escoba reparada, en el suelo')}</figure>
      <div class="dos">
        <div class="ficha"><h4>Lo físico</h4><p>El palo y las ramas. Reparo lo arregla.</p></div>
        <div class="ficha"><h4>Lo mágico</h4><p>La capacidad de volar. Reparo no la recupera.</p></div>
      </div>` },
    { t:'¿Y una varita rota?', h:`
      <div class="lado"><p>Reparo puede unir los trozos, pero solo <strong>mientras dura el hechizo</strong>. Cuando termina, la varita se vuelve a separar, y su magia no se restaura.</p>${dib('varita-partida', 130, 'Una varita partida en dos')}</div>
      <p>Se habla de una única excepción: la <strong>Varita de Saúco</strong>.</p>` },
    { t:'Reparaciones grandes', h:`
      <p>Cuanto mayor es el objeto o más complicado el daño, más difícil es repararlo. Exige <strong>mucha energía</strong> y puede necesitar a <strong>varios magos</strong> a la vez. Arreglar las partes importantes de una estructura suele quedar para los cursos superiores.</p>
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
        <li>Una sola madera y un solo núcleo. Con dos núcleos, peligro de explosión.</li>
        <li>Seis movimientos: giro, muñeca, barrido, golpe, estocada y ondulación. Al final, siempre apuntar al objetivo.</li>
        <li>Reparo: espiral hacia dentro, voluntad mínima y concentración alta.</li>
        <li>Orabella Nuttley, hacia 1754. El Coliseo.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué quiere decir que una varita es semiconsciente?', 'Que tiene sensibilidad propia y siente afinidad por unas personas más que por otras, pero no está viva ni actúa sola.'],
      ['¿Cuándo se enseña la magia sin varita en Hogwarts?', 'En séptimo curso, porque es mucho más difícil.'],
      ['¿Qué le pasa a una varita de fresno si se regala?', 'Pierde poder, porque se aferra a un solo portador.'],
      ['Di las cuatro propiedades de una varita.', 'Longitud, flexibilidad, madera y núcleo.'],
      ['¿Cuánto suele medir una varita?', 'Entre 23 y 36&nbsp;cm, es decir, entre 9 y 14 pulgadas.'],
      ['¿Qué refleja la flexibilidad?', 'La capacidad de la varita y de su mago para adaptarse al cambio.'],
      ['¿Con cuántas maderas se hace una varita?', 'Normalmente con una. El mango puede llevar otra, solo de adorno.'],
      ['¿Qué criatura indica que un árbol sirve para fabricar varitas?', 'El bowtruckle.'],
      ['¿Cuáles son los tres núcleos principales de Ollivander?', 'Pelo de unicornio, fibra de corazón de dragón y pluma de fénix.'],
      ['¿Qué pasa si una varita lleva dos núcleos?', 'Entran en conflicto: pierde eficacia y puede explotar.'],
      ['¿Cuáles son los seis movimientos?', 'Giro, muñeca, barrido, golpe, estocada y ondulación.'],
      ['¿Dónde tiene que acabar la punta de la varita?', 'Señalando el objetivo.'],
      ['¿Quién inventó Reparo y cuándo?', 'Orabella Nuttley, hacia 1754.'],
      ['¿Cómo se lanza Reparo?', 'Con una espiral hacia dentro, voluntad mínima y concentración alta.'],
      ['¿Qué hay que imaginar al lanzar Reparo?', 'El objeto en perfecto estado, como era antes de romperse.'],
      ['¿Vuela una escoba reparada con Reparo?', 'No. Repara la parte física, pero no devuelve la magia perdida.']
    ]) }
  ] });
