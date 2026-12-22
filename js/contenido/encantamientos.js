/* Encantamientos. Cómo se escribe una lección: mira el README. */

asignatura({ id:'encantamientos', nombre:'Encantamientos', color:'#8c1f2b' });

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
