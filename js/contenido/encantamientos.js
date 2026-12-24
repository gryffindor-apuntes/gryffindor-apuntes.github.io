/* Encantamientos. Cómo se escribe una lección: mira el README. */

asignatura({ id:'encantamientos', breve:'Enc', nombre:'Encantamientos', color:'#8c1f2b' });

leccion('encantamientos', {
  n:1, titulo:'Introducción a la magia y al lanzamiento de hechizos',
  cierre:'pluma-vuela', adornos:['snitch'],
  temas:[
    { t:'El origen de la capacidad mágica', h:`
      <p>Nadie conoce con certeza de dónde sale la capacidad mágica. Lo que sí se sabe es cómo suele aparecer y qué excepciones hay:</p>
      <div class="lado"><ul>
        <li>Es una cualidad innata que puede transmitirse de padres a hijos.</li>
        <li>No todas las personas de una familia mágica nacen con poderes. A estos se les conoce como <strong>squibs</strong>.</li>
        <li>También existen magos y brujas nacidos de padres muggles. Su capacidad puede deberse a la presencia de magia en generaciones anteriores.</li>
      </ul>${dib('adn', 122, 'Una hélice de ADN dorada')}</div>
      <div class="ficha"><h4>Qué puede hacer un squib</h4><p>No puede realizar magia, pero no es lo mismo que un muggle: es capaz de detectar actividad mágica a su alrededor y de usar algunos objetos encantados, porque la magia ya está en el objeto y no depende de quien lo maneja.</p></div>
      <p class="ojo">Cuidado con la ortografía en el examen: squib se escribe <span class="nb">S-Q-U-I-B</span>.</p>` },
    { t:'Estatus de sangre', h:`
      <p>Es la clasificación antigua y discriminatoria con la que el mundo mágico ha ordenado a las familias. Todavía aparece en algunas conversaciones y documentos, así que conviene saber qué significa cada término:</p>
      ${con('sangre-pura', 44, '<p><strong>Sangre pura.</strong> Brujas y magos sin antepasados muggles en su árbol genealógico.</p>')}
      ${con('sangre-mestiza', 44, '<p><strong>Mestizos.</strong> Uno de los progenitores es mágico y el otro, muggle o nacido de muggles.</p>')}
      ${con('sangre-muggle', 44, '<p><strong>Nacidos de muggles.</strong> Hijos de padres muggles, pero con capacidades mágicas propias.</p>')}
      <p class="ojo">Todos los estatus son iguales. La sangre no determina ni el poder ni el valor de una bruja o un mago.</p>` },
    { t:'La naturaleza de nuestra magia', h:`
      <p>Nuestra magia fluye por una capacidad innata que forma parte de nuestro cuerpo, aunque no siempre somos conscientes de ella.</p>
      <p>Podemos compararla con la respiración: ocurre sin pensar, pero cuando le prestamos atención notamos cómo entra y sale el aire. Con la magia pasa lo mismo: con práctica aprendemos a sentirla, controlarla y dirigirla.</p>
      <figure>${dib('brazo-magia', 480, 'La magia recorre el pecho y el brazo hasta la punta de la varita')}<figcaption>La magia nace en nuestro interior, recorre el brazo y llega a la varita, donde la canalizamos.</figcaption></figure>
      <ul>
        <li>Según la lección, la energía está en las venas y circula con la sangre. La mente, la intención y la voluntad son las que la dirigen.</li>
        <li>El <strong>núcleo</strong> de la varita concentra esa energía.</li>
        <li>La <strong>madera</strong> la conduce hasta la punta, por donde sale el hechizo.</li>
      </ul>` },
    { t:'Ejercicio: sentir la energía', h:`
      <p>Antes de lanzar el primer hechizo se practica esta visualización, que ayuda a concentrarse:</p>
      <div class="lado"><ol>
        <li>Postura cómoda, varita en la mano y respiración tranquila.</li>
        <li>Imaginar una <strong>esfera de energía dorada</strong> en el centro del cuerpo. Representa el poder propio.</li>
        <li>Llevar esa energía por el pecho, el hombro y el brazo hasta la mano.</li>
        <li>Pasarla a la varita: el núcleo la concentra y la madera la conduce.</li>
        <li>Imaginar <strong>chispas de colores</strong> en la punta.</li>
      </ol><div class="pila">${dib('esfera-dorada', 140, 'Dos manos que sostienen una esfera de luz dorada')}${dib('chispas', 126, 'Una varita que suelta chispas de colores')}</div></div>
      <p>Lo normal es que al principio no salga nada. La esfera es solo una imagen para orientarse, no algo que exista dentro del cuerpo.</p>` },
    { t:'La magia accidental', h:`
      <p>Con emociones muy fuertes, como el <strong>miedo</strong> o la <strong>ira</strong>, se puede hacer magia sin varita y sin querer. Es típica de la infancia, antes de recibir formación: objetos que se rompen, cosas que cambian de color o alguien que aparece donde no estaba.</p>
      <ul>
        <li>No se elige ni el momento ni el resultado.</li>
        <li>Demuestra que la magia está en la persona y no en la varita.</li>
        <li>Con la formación se aprende a controlarla de forma natural.</li>
      </ul>` },
    { t:'Los cuatro componentes del lanzamiento de hechizos', h:`
      <p>Para lanzar un hechizo de forma correcta, debemos combinar cuatro componentes fundamentales:</p>
      ${con('ic-voz', 58, '<p><strong>1. Invocación o encantamiento verbal.</strong> La palabra o frase que activa el hechizo. Cada uno tiene la suya.</p>')}
      ${con('ic-gesto', 58, '<p><strong>2. Movimiento de varita.</strong> Gestos o figuras en el aire que dan forma y dirección a la magia. Son específicos de cada hechizo.</p>')}
      ${con('ic-voluntad', 58, '<p><strong>3. Fuerza de voluntad.</strong> Impulso mental que proyecta nuestra magia y le da energía. Es la capacidad de dirigir la intención hacia el resultado.</p>')}
      ${con('ic-diana', 58, '<p><strong>4. Concentración.</strong> Mente enfocada en el hechizo y en el resultado que queremos conseguir, imaginándolo con claridad.</p>')}
      <p class="ojo">La pronunciación también es importante, pero no cuenta como quinto componente: forma parte de la invocación.</p>
      <p>La fuerza física no equivale a poder mágico. Hay que entrenar la mente tanto como el cuerpo.</p>` },
    { t:'Qué ocurre si falla un componente', mas:true, h:`
      <table>
        <tr><th>Componente</th><th>Si falla…</th><th>Cómo se corrige</th></tr>
        <tr><td>Invocación</td><td>El hechizo no sale o provoca un accidente</td><td>Repetirla despacio, marcando la sílaba fuerte</td></tr>
        <tr><td>Movimiento</td><td>La magia sale sin forma o hacia otro lado</td><td>Ensayar el gesto sin decir la palabra</td></tr>
        <tr><td>Voluntad</td><td>Poca: el efecto se apaga. Demasiada: se descontrola</td><td>Ajustar la intensidad; cada hechizo pide una distinta</td></tr>
        <tr><td>Concentración</td><td>El efecto empieza y se corta a medias</td><td>Mirar el objetivo y no pensar en otra cosa</td></tr>
      </table>
      <p>Invocación y movimiento trabajan juntos: tienen que terminar a la vez. Unos hechizos piden concentración constante y otros, una vez lanzados, apenas la necesitan.</p>` },
    { t:'Magia no verbal y magia sin varita', h:`
      <ul>
        <li><strong>Magia no verbal.</strong> Consiste en lanzar el hechizo sin pronunciar la invocación. Exige muchos años de práctica, porque la mente tiene que hacer también el trabajo de la palabra. En un duelo es una gran ventaja: el rival no sabe qué viene.</li>
        <li><strong>Magia sin varita ni gestos.</strong> Es muy poco habitual y solo la dominan magos muy avanzados. Sin varita nada concentra la energía, y el resultado es más difícil de controlar.</li>
      </ul>` },
    { t:'La varita por dentro', mas:true, h:`
      <div class="lado"><p>Una varita es una madera con propiedades mágicas y un núcleo de una criatura mágica. No hay dos iguales, y se dice que <mark>es la varita la que elige al mago</mark>. Con una varita ajena los hechizos salen peor.</p>${dib('varita-nucleo', 190, 'Una varita con una ventana que deja ver el núcleo')}</div>
      <p>Los tres núcleos más apreciados son estos:</p>
      ${con('pelo-unicornio', 84, '<p><strong>Pelo de unicornio.</strong> Da la magia más constante y la que menos falla. Es la varita más fiel y la más difícil de usar para las Artes Oscuras. No es la más potente.</p>')}
      ${con('nervio-dragon', 84, '<p><strong>Nervio de corazón de dragón.</strong> El más poderoso y el que aprende más rápido. También es el más temperamental y propenso a los accidentes.</p>')}
      ${con('pluma-fenix', 84, '<p><strong>Pluma de fénix.</strong> El más raro y el que abarca más tipos de magia. Tarda en mostrar lo que sabe hacer y a veces actúa por su cuenta.</p>')}
      <ul>
        <li><strong>Longitud:</strong> casi todas miden entre 23 y 36 centímetros.</li>
        <li><strong>Flexibilidad:</strong> indica cuánto se adapta la varita a los cambios de su dueño. Una muy rígida es fiel a una sola manera de hacer las cosas.</li>
      </ul>` },
    { t:'Familias de hechizos', mas:true, h:`
      <p>En los libros se llama «hechizo» a casi todo, pero cada familia hace una cosa distinta:</p>
      <table>
        <tr><th>Familia</th><th>Qué hace</th><th>Ejemplo</th></tr>
        <tr><td>Encanta&shy;miento</td><td>Añade o cambia una propiedad sin cambiar lo que el objeto es</td><td>Una pluma que flota sigue siendo una pluma</td></tr>
        <tr><td>Transformación</td><td>Cambia la naturaleza del objeto</td><td>Una cerilla pasa a ser una aguja</td></tr>
        <tr><td>Contrahechizo</td><td>Anula el efecto de otro hechizo</td><td>Nox apaga Lumos</td></tr>
        <tr><td>Hechizo sanador</td><td>Mejora el estado de un ser vivo</td><td>Cerrar una herida</td></tr>
        <tr><td>Magia dañina</td><td>Molesta o hiere: maleficio, embrujo y maldición</td><td>Se estudia en Defensa</td></tr>
      </table>` },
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
    { t:'Un poco de historia', mas:true, h:`
      <p>El encantamiento levitatorio se atribuye al brujo <strong>Jarleth Hobart</strong>, que lo presentó en <strong>1544</strong>. Estaba convencido de haber descubierto cómo volar, algo que ningún mago había conseguido sin ayuda. Lo que había inventado era levantar cosas, y por eso el hechizo sigue sin servir para volar uno mismo.</p>` },
    { t:'Levioso', h:`
      <p class="sub">Encantamiento de levitación</p>
      <div class="lado"><p>Es un conjuro más antiguo, directo y más brusco. Permite elevar un objetivo y mantenerlo suspendido en un punto fijo, sin desplazarlo.</p>${dib('pluma-vuela', 128, 'Una pluma suspendida en el aire')}</div>
      <ul>
        <li><strong>Movimiento:</strong> requiere menos sutileza.</li>
        <li><strong>Objetivo:</strong> objetos y personas.</li>
        <li><strong>Control:</strong> mantiene al objetivo suspendido en un punto fijo.</li>
        <li><strong>Concentración:</strong> no muy elevada.</li>
        <li><strong>En un duelo:</strong> deja al rival en el aire, sin apoyo para moverse ni para apuntar bien.</li>
      </ul>` },
    { t:'Diferencias entre ambos', h:`
      <table>
        <tr><th>Característica</th><th>Wingardium Leviosa</th><th>Levioso</th></tr>
        <tr><td>Eleva objetos</td><td>${SI}</td><td>${SI}</td></tr>
        <tr><td>Eleva personas</td><td>${NO}</td><td>${SI}</td></tr>
        <tr><td>Permite desplazar el objetivo</td><td>${SI}</td><td>${NO}</td></tr>
        <tr><td>Tipo de levitación</td><td>Controlada y delicada</td><td>Fija y directa</td></tr>
        <tr><td>Concentración</td><td>Constante</td><td>Poca</td></tr>
        <tr><td>Utilidad principal</td><td>Manipulación de objetos</td><td>Inmovilización y duelos</td></tr>
      </table>` },
    { t:'Practicar la levitación', mas:true, h:`
      <ol>
        <li>Empezar por algo ligero, como una pluma.</li>
        <li>Mirar la pluma e imaginarla subiendo.</li>
        <li>Agitar la varita con la muñeca suelta, sin mover el brazo.</li>
        <li>Pronunciar la invocación y golpear al llegar a la O.</li>
        <li>Mantener la varita apuntando mientras el objeto está en el aire.</li>
        <li>Bajarlo despacio: si se corta la concentración, cae.</li>
      </ol>
      <p class="sub">Si algo no sale</p>
      <table>
        <tr><th>Qué pasa</th><th>Causa probable</th><th>Qué probar</th></tr>
        <tr><td>No se mueve</td><td>El acento está mal puesto</td><td>Decir solo <span class="nb">«levi-O-sa»</span> varias veces</td></tr>
        <tr><td>Tiembla y no sube</td><td>Falta voluntad</td><td>Un objeto más ligero</td></tr>
        <tr><td>Sube y cae</td><td>Se pierde la concentración</td><td>No apartar la vista</td></tr>
        <tr><td>Sale disparado</td><td>Gesto brusco o exceso de voluntad</td><td>Mover solo la muñeca</td></tr>
        <tr><td>Humo o chispas</td><td>Gesto e invocación no coinciden</td><td>Parar y ensayarlos por separado</td></tr>
      </table>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Nuestra sangre no determina lo que podemos ser.</li>
        <li>Practicar los movimientos de varita y aprender a mantener la concentración.</li>
        <li>No confundir los dos hechizos de levitación: con Levioso, la persona se queda suspendida en el aire.</li>
        <li>Que un hechizo no salga a la primera es lo normal.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué diferencia a un squib de un muggle?', 'El squib nace en una familia mágica, detecta la magia y puede usar algunos objetos encantados.'],
      ['¿Cuáles son los cuatro componentes de un hechizo?', 'Invocación, movimiento de varita, fuerza de voluntad y concentración.'],
      ['¿Es la pronunciación un componente?', 'No. Es esencial, pero va dentro de la invocación.'],
      ['¿Qué parte de la varita concentra la energía y cuál la conduce?', 'El núcleo la concentra y la madera la conduce.'],
      ['¿Cómo se llama lanzar un hechizo sin decirlo?', 'Magia no verbal.'],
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
      <p>Por eso, antes de usar un hechizo hay que conocer tres cosas:</p>
      <ol>
        <li><strong>Sus efectos:</strong> qué hace y cuánto dura.</li>
        <li><strong>Sus riesgos:</strong> qué puede salir mal y a quién puede alcanzar.</li>
        <li><strong>Las normas:</strong> si está permitido en ese lugar y a esa edad.</li>
      </ol>
      <p>Hay más ejemplos en la lección&nbsp;1 de Defensa: <a href="#defensa-1-2">El mismo hechizo, dos intenciones</a>.</p>` },
    { t:'Tipos de hechizos', h:`
      <p>Se clasifican según el efecto que producen. Los dos primeros son de uso diario; los otros tres son <mark>magia ofensiva</mark>, de menos a más grave.</p>
      ${con('pluma-vuela', 78, '<p><strong>Encantamientos.</strong> Modifican o añaden propiedades a un objeto o una criatura: sus capacidades, su comportamiento o sus características. Tienen aplicaciones prácticas y no suelen ser perjudiciales. Ejemplo: Wingardium Leviosa.</p>')}
      ${con('taza-raton', 78, '<p><strong>Transformaciones.</strong> Cambian la forma o la apariencia de un objeto o un ser modificando su estructura molecular. Ejemplo: convertir una taza en un ratón.</p>')}
      ${con('piernas-gelatina', 78, '<p><strong>Jinxes.</strong> La primera forma de magia oscura. Son leves y temporales, y provocan molestias. Ejemplo: las piernas de gelatina.</p>')}
      ${con('mocos-murcielago', 78, '<p><strong>Hexes.</strong> De intensidad media. Causan dolor, daño físico o dificultad para actuar. Ejemplo: los mocos de murciélago.</p>')}
      ${con('rayo-maldicion', 78, '<p><strong>Maldiciones o curses.</strong> Las más graves y peligrosas: sufrimiento extremo, control de la voluntad o muerte. Ejemplo: Crucio, Imperio y Avada Kedavra, las tres <a href="#defensa-1-8">imperdonables</a>.</p>')}
      <div class="ficha"><h4>Por qué se dejan en inglés</h4><p>Jinx y hex no tienen una traducción fija. En Defensa se usan maleficio para jinx y embrujo para hex. En otros apuntes, los embrujos son un sexto tipo: hechizos que dan a un objeto una función mágica propia. Con el nombre en inglés no hay confusión.</p></div>` },
    { t:'¿Encantamiento o transformación?', h:`
      <div class="dos">
        <div class="ficha"><h4>Encantamiento</h4><p>Modifica las <strong>propiedades</strong> de un objeto o una criatura. Lo que era, lo sigue siendo.</p></div>
        <div class="ficha"><h4>Transformación</h4><p>Modifica su <strong>forma o estructura</strong>. Lo que era, deja de serlo.</p></div>
      </div>
      <p class="ojo">El truco es preguntarse qué hay en la mesa después del hechizo. Si sigue siendo el mismo objeto, era un encantamiento.</p>` },
    { t:'Clasifica el hechizo', mas:true, h:`
      <table>
        <tr><th>Qué ocurre</th><th>Tipo</th><th>Por qué</th></tr>
        <tr><td>Una silla camina sola</td><td>Encanta&shy;miento</td><td>Se mueve, pero sigue siendo una silla</td></tr>
        <tr><td>Una silla pasa a ser un perro</td><td>Transfor&shy;mación</td><td>Ya no es una silla</td></tr>
        <tr><td>Una taza no se enfría nunca</td><td>Encanta&shy;miento</td><td>Solo cambia una propiedad</td></tr>
        <tr><td>Un rival tropieza un rato</td><td>Jinx</td><td>Molesta y se pasa</td></tr>
        <tr><td>El dolor impide sujetar la varita</td><td>Hex</td><td>Hace daño y dificulta actuar</td></tr>
        <tr><td>Alguien obedece en contra de su voluntad</td><td>Maldición</td><td>Controla a la persona</td></tr>
      </table>` },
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
      </ul>
      <p>Las cuatro primeras causas son los componentes de la lección&nbsp;1. Allí está la tabla para corregir cada una: <a href="#encantamientos-1-7">Qué ocurre si falla un componente</a>.</p>` },
    { t:'Cómo evitar un fallo', h:`
      <ol>
        <li><strong>Prepararse</strong> mental y físicamente. Con sueño, hambre o enfado es fácil fallar.</li>
        <li>Tener la <strong>mente despejada</strong>.</li>
        <li>Evitar las <strong>distracciones</strong>.</li>
        <li>Seguir las <strong>instrucciones</strong> del hechizo paso a paso, sin atajos.</li>
        <li>Pedir <strong>orientación</strong> a magos con experiencia.</li>
        <li><strong>Aprender de los errores</strong> y mejorar: anotar qué ha fallado y corregir una sola cosa cada vez.</li>
      </ol>` },
    { t:'Después de un fallo', mas:true, h:`
      <div class="lado"><ol>
        <li>Bajar la varita y no repetir el hechizo.</li>
        <li>Apartar a quien esté cerca.</li>
        <li>Usar un contrahechizo solo si se conoce bien.</li>
        <li>Avisar al profesor y, si hay heridos, ir a la enfermería.</li>
        <li>Revisar la varita. Si está agrietada, puede devolver el hechizo a quien lo lanza.</li>
      </ol>${dib('varita-partida', 130, 'Una varita partida en dos')}</div>
      <div class="ficha"><h4>El mago Baruffio</h4><p>Es el ejemplo que se cuenta siempre para hablar de la pronunciación. Baruffio cambió una efe por una ese y acabó en el suelo con un búfalo encima del pecho.</p></div>` },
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
      <div class="lado"><p>Hoy el <strong>foco mágico</strong> más importante es la varita. Un foco es un objeto que recoge la magia de quien lo usa y la lleva hacia un punto, igual que una lupa junta la luz del sol.</p>${dib('caja-varita', 150, 'Una varita en su caja forrada de terciopelo rojo')}</div>
      <div class="lado"><p>La familia <strong>Ollivander</strong> fabrica varitas desde el año <strong>382&nbsp;a.&nbsp;C.</strong> Fue la primera en fabricarlas y perfeccionarlas, después de mucho experimentar.</p>${dib('taller-varitas', 190, 'El banco de trabajo de un fabricante de varitas')}</div>
      <table>
        <tr><th></th><th>Primeros objetos</th><th>Varita actual</th></tr>
        <tr><td>Precisión</td><td>La magia se dispersa</td><td>Sale por la punta, hacia donde se apunta</td></tr>
        <tr><td>Seguridad</td><td>Pueden explotar</td><td>Resistente y estable</td></tr>
        <tr><td>Adaptación</td><td>El mismo objeto para todos</td><td>Una para cada mago</td></tr>
      </table>` },
    { t:'Las dos partes de una varita', h:`
      ${con('maderas', 104, '<p><strong>Madera mágica.</strong> Determina parte de las características de la varita y de sus afinidades, es decir, con quién y con qué magia se entiende mejor.</p>')}
      ${con('varita-nucleo', 104, '<p><strong>Núcleo mágico.</strong> Es una sustancia de una criatura mágica y aporta la capacidad de canalizar. Los más conocidos son la pluma de fénix, el pelo de unicornio y la fibra de corazón de dragón.</p>')}
      <p>El carácter de cada núcleo está en la lección&nbsp;1: <a href="#encantamientos-1-9">La varita por dentro</a>.</p>` },
    { t:'Maderas con carácter', mas:true, h:`
      <p>Los fabricantes de varitas cuentan que cada madera busca un tipo de mago:</p>
      <table>
        <tr><th>Madera</th><th>Qué se dice de ella</th></tr>
        <tr><td>Acebo</td><td>Protege. Va bien a quien necesita dominar su genio</td></tr>
        <tr><td>Sauce</td><td>Buena para curar. Elige a gente que vale más de lo que cree</td></tr>
        <tr><td>Fresno</td><td>Se aferra a su dueño. Si se regala o se hereda, pierde fuerza</td></tr>
        <tr><td>Roble</td><td>Leal en lo bueno y en lo malo. Pide valor, como Gryffindor</td></tr>
        <tr><td>Vid</td><td>Busca a personas con grandes metas y que sorprenden</td></tr>
        <tr><td>Saúco</td><td>La más rara y la más difícil de dominar. Tiene fama de dar mala suerte</td></tr>
      </table>` },
    { t:'La persecución de brujas y magos', h:`
      <p>Durante mucho tiempo la magia se practicó de forma más abierta. Todo cambió cuando los muggles empezaron a <strong>asociarla con el mal</strong> y a temerla. Entonces comenzó la caza de brujas y magos, con capturas y ejecuciones.</p>
      <div class="lado"><p>Según la historia mágica, algunas brujas escaparon del fuego con el <strong>encantamiento congelador</strong>, que deja las llamas sin calor. Otras no pudieron usarlo y fueron víctimas de la persecución.</p>${dib('bruja-llamas', 140, 'Una bruja se ríe entre llamas azules que no queman')}</div>
      <p>Uno de los episodios más conocidos son los <strong>juicios de Salem</strong>, en 1692.</p>` },
    { t:'Salem y las hogueras', mas:true, h:`
      <div class="lado"><p>Salem era un pueblo de la colonia inglesa de Massachusetts. Entre 1692 y 1693 se acusó a más de 200 personas y 19 murieron en la <strong>horca</strong>. Los libros de historia muggles no recogen ninguna hoguera allí: quemar a los acusados fue propio de varias zonas de Europa.</p>${dib('casa-colonial', 150, 'Una casa colonial de madera al anochecer')}</div>
      <p>Ninguna de esas personas había hecho aquello de lo que se la acusaba.</p>
      <div class="ficha"><h4>Wendelin la Hechicera</h4><p>Bruja medieval a la que le encantaba el cosquilleo de las llamas congeladas. Se dejó atrapar 47 veces, cada vez con un disfraz distinto.</p></div>` },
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
        <tr><td>1692</td><td>El Estatuto entra en vigor. Es también el año de los juicios de Salem</td></tr>
        <tr><td>1707</td><td>Se funda el Ministerio de Magia</td></tr>
        <tr><td>1875</td><td>Se aprueba el Decreto de los menores</td></tr>
      </table>` },
    { t:'Los departamentos del Ministerio', mas:true, h:`
      <table>
        <tr><th>Departamento</th><th>De qué se ocupa</th></tr>
        <tr><td>Seguridad Mágica</td><td>Leyes, delitos y uso incorrecto de la magia. Es el más grande</td></tr>
        <tr><td>Accidentes y Catástrofes</td><td>Magia accidental y Obliviadores</td></tr>
        <tr><td>Criaturas Mágicas</td><td>Bestias, seres y espíritus</td></tr>
        <tr><td>Cooperación Internacional</td><td>Acuerdos con otros países</td></tr>
        <tr><td>Transportes</td><td>Red Flu, escobas, trasladores y licencias de Aparición</td></tr>
        <tr><td>Deportes y Juegos</td><td>Quidditch y torneos</td></tr>
        <tr><td>Misterios</td><td>Nadie que trabaje allí puede contarlo</td></tr>
      </table>` },
    { t:'Los Obliviadores', h:`
      <div class="lado"><div><p>Son trabajadores del Ministerio encargados de <strong>modificar o borrar los recuerdos</strong> de los muggles que han visto magia.</p>
      <p>Actúan cuando un incidente pone en peligro el secreto. Su objetivo es que los testigos no recuerden lo que pasó, y así protegen el Estatuto.</p></div>${dib('obliviador', 170, 'Un mago saca un hilo plateado de la sien de un hombre con bombín')}</div>` },
    { t:'El encantamiento desmemorizante', mas:true, h:`
      <ul>
        <li><strong>Invocación:</strong> Obliviate. De ahí viene la palabra Obliviador.</li>
        <li><strong>Origen:</strong> se atribuye a la bruja Mnemone Radford, que vivió entre los siglos XVI y XVII.</li>
        <li><strong>Efecto:</strong> quita un recuerdo concreto o lo cambia por otro que resulte creíble.</li>
      </ul>
      ${aviso('Mal lanzado puede dañar la memoria para siempre. Es magia de profesionales y no se practica entre compañeros.')}` },
    { t:'El Decreto de los menores', h:`
      <p>Su nombre completo es <strong>Decreto para la Restricción Razonable de la Hechicería en Menores</strong> y se establece en <strong>1875</strong>.</p>
      <p>Prohíbe que los estudiantes menores de edad usen magia <mark>fuera de las zonas establecidas</mark>, como Hogwarts y Hogsmeade. La mayoría de edad mágica se alcanza a los diecisiete años.</p>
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
      <p>Por eso la Oficina tiene que investigar antes de sancionar a nadie. Si en la casa vive un mago adulto, la magia pudo ser suya.</p>` },
    { t:'Magia accidental: a quién se avisa', h:`
      <div class="lado"><p>Los niños pequeños no saben controlar lo que sienten y la magia se les escapa. No incumplen el Decreto, pero alguien tiene que arreglar el lío. El Ministerio recurre entonces al <strong>Escuadrón de Magia Accidental</strong>.</p>${dib('jarron-flota', 160, 'Un niño ríe mientras un jarrón y sus juguetes flotan')}</div>
      ${con('escuadron', 130, '<p>El escuadrón devuelve las cosas a su estado normal. Si algún muggle lo ha visto, también acuden los Obliviadores.</p>')}
      <p>Por qué ocurre está en la lección&nbsp;1: <a href="#encantamientos-1-5">La magia accidental</a>.</p>` },
    { t:'Las sanciones', h:`
      <p>Dependen de la gravedad de lo ocurrido:</p>
      <div><div class="grado g1"><h4>Advertencia</h4><p>Un aviso del Ministerio, para las faltas leves.</p></div>
      <div class="grado g2"><h4>Audiencia</h4><p>Hay que presentarse ante el Ministerio y explicar lo que pasó.</p></div>
      <div class="grado g3"><h4>Expulsión</h4><p>Se pierde la plaza en Hogwarts. Es la más grave.</p></div></div>
      <div class="fila">${dib('carta-aviso', 130, 'Una lechuza con una carta lacrada en el pico')}${dib('audiencia', 150, 'Un mazo de juez junto a un sombrero de mago')}</div>
      <p>La magia accidental y la defensa de la vida pueden quedar libres de una sanción grave.</p>` },
    { t:'¿Hay sanción o no?', mas:true, h:`
      <table>
        <tr><th>Caso</th><th>Qué pasa</th></tr>
        <tr><td>Una alumna lanza Lumos en su casa durante las vacaciones</td><td>Incumple el Decreto. Lo normal es una advertencia</td></tr>
        <tr><td>Un alumno practica Levioso en Hogsmeade</td><td>Nada: es una zona permitida</td></tr>
        <tr><td>Una madre friega con magia y su hijo está al lado</td><td>El Rastro avisa, pero el hijo no ha hecho nada</td></tr>
        <tr><td>Un menor frena un ataque con un hechizo</td><td>Es una excepción. Puede que tenga que explicarlo en una audiencia</td></tr>
        <tr><td>Un niño de cuatro años hace estallar un jarrón</td><td>Magia accidental: va el escuadrón y no hay castigo</td></tr>
      </table>` },
    { t:'Un caso de principio a fin', mas:true, h:`
      <p>Una niña de cinco años se enfada en una calle muggle y los paraguas de la gente echan a volar.</p>
      <ol>
        <li><strong>El Rastro</strong> avisa de que ha habido magia en esa calle, pero no de quién la hizo.</li>
        <li><strong>La Oficina</strong> investiga y ve que ha sido una niña sin varita.</li>
        <li><strong>El Escuadrón</strong> baja los paraguas y arregla los rotos.</li>
        <li><strong>Los Obliviadores</strong> cambian el recuerdo de los testigos: creerán que fue una ráfaga de viento.</li>
        <li><strong>Sin sanción:</strong> es magia accidental.</li>
      </ol>
      <p>Todas las piezas trabajan para lo mismo: que se cumpla el Estatuto del Secreto.</p>` },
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
