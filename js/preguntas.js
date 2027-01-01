/* Banco de preguntas del examen (lo usa js/examen.js). Una por línea:
   ['título exacto del tema', '¿pregunta?', 'respuesta correcta', ['tres', 'respuestas', 'incorrectas'], 'explicación breve'] */
var PREGUNTAS = {

'encantamientos-1':[
  ['El origen de la capacidad mágica', '¿Qué es un squib?', 'Alguien de familia mágica que nace sin poderes', ['Alguien de familia muggle que nace con poderes', 'Un mago que ha perdido su varita', 'Un muggle que ha visto hacer magia'], 'No puede hacer magia, pero sí usar algunos objetos mágicos.'],
  ['El origen de la capacidad mágica', '¿Puede un squib usar objetos mágicos?', 'Sí, algunos', ['No, ninguno', 'Solo si un mago los sujeta a la vez', 'Solo en las noches de luna llena'], 'No puede realizar magia, pero sí usar algunos objetos mágicos.'],
  ['Estatus de sangre', '¿Cómo se llama a quien tiene un progenitor mágico y otro muggle?', 'Mestizo', ['Sangre pura', 'Squib', 'Nacido de muggles'], 'Todos los estatus son iguales: la sangre no determina lo que podemos ser.'],
  ['La naturaleza de nuestra magia', '¿Con qué podemos comparar nuestra magia?', 'Con la respiración', ['Con el latido del corazón', 'Con el sueño', 'Con una vela encendida'], 'Hay actos mágicos inconscientes, pero con práctica aprendemos a controlarla.'],
  ['Los cuatro componentes del lanzamiento de hechizos', '¿Cuál de estos NO cuenta como componente de un hechizo?', 'La pronunciación', ['El movimiento de varita', 'La fuerza de voluntad', 'La concentración'], 'También es importante, aunque no tanto como los cuatro componentes.'],
  ['Los cuatro componentes del lanzamiento de hechizos', '¿Qué componente dirige la magia con gestos en el aire?', 'El movimiento de varita', ['La invocación', 'La fuerza de voluntad', 'La concentración'], 'Son determinados gestos o figuras.'],
  ['Wingardium Leviosa', '¿Cómo se pronuncia bien?', 'levi-O-sa', ['levio-SA', 'LE-viosa', 'le-VI-osa'], 'El golpe de voz va en la O.'],
  ['Wingardium Leviosa', '¿Sobre qué no funciona directamente Wingardium Leviosa?', 'Sobre personas', ['Sobre plumas', 'Sobre libros', 'Sobre muebles'], 'Es un hechizo para objetos. Con personas se usa Levioso.'],
  ['Levioso', '¿Qué hace Levioso con su objetivo?', 'Lo deja suspendido en un punto fijo', ['Lo lleva flotando adonde se quiera', 'Lo empuja con fuerza hacia atrás', 'Le quita peso para poder cargarlo'], 'Eleva objetos y personas, pero no los desplaza.'],
  ['Diferencias entre ambos', '¿Cuál de los dos sirve para inmovilizar y para los duelos?', 'Levioso', ['Wingardium Leviosa', 'Los dos', 'Ninguno'], 'Su levitación es fija y directa. La de Wingardium Leviosa es controlada y delicada.']
],

'encantamientos-2':[
  ['¿Qué es un hechizo?', '¿Cuál de estas frases es cierta?', 'Todo encantamiento es un hechizo', ['Todo hechizo es un encantamiento', 'Ningún encantamiento es un hechizo', 'Hechizo y encantamiento son sinónimos'], 'Hechizo es el término general y encantamiento, uno de sus tipos.'],
  ['Uso responsable de la magia', 'Antes de usar un hechizo hay que conocer sus efectos, las normas y…', 'sus riesgos', ['su inventor', 'su fecha de creación', 'su nombre en latín'], 'La magia no es buena ni mala por sí misma: depende de la intención.'],
  ['Tipos de hechizos', '¿Cuál es el orden correcto, de menos a más grave?', 'Jinx, hex y maldición', ['Hex, jinx y maldición', 'Maldición, hex y jinx', 'Jinx, maldición y hex'], 'Los jinxes molestan, los hexes hacen daño y las maldiciones son las más peligrosas.'],
  ['Tipos de hechizos', 'Las piernas de gelatina son un ejemplo de…', 'jinx', ['hex', 'maldición', 'transformación'], 'Es leve, temporal y solo molesta.'],
  ['Tipos de hechizos', '¿En qué se diferencian los hexes de los jinxes?', 'En que hacen más daño y duran más', ['En que solo funcionan con objetos', 'En que no son magia oscura', 'En que no necesitan varita'], 'Los hexes pueden causar dolor, incomodidad o lesiones.'],
  ['Tipos de hechizos', '¿Qué son los embrujos o enchantments?', 'Cualquier efecto mágico aplicado a un objeto o una persona', ['Hechizos que solo sirven para causar la muerte', 'Transformaciones que no se pueden deshacer', 'Fallos mágicos que se repiten con el tiempo'], 'Pueden ser beneficiosos o perjudiciales, según su naturaleza y su intención.'],
  ['¿Encantamiento o transformación?', '¿Qué modifica una transformación?', 'La forma o la estructura del objeto', ['Solo las propiedades del objeto, no lo que es', 'La memoria de quien mira el objeto', 'El lugar en el que está el objeto'], 'El encantamiento, en cambio, modifica las propiedades.'],
  ['El fallo mágico', '¿A quién le puede pasar un fallo mágico?', 'A cualquiera, incluso a magos con experiencia', ['Solo a los estudiantes de primer curso', 'Solo a quienes usan la varita de otra persona', 'Solo a los niños que todavía no tienen varita'], 'Puede ser que el hechizo no funcione o un accidente peligroso, como una explosión.'],
  ['Por qué falla un hechizo', '¿Cuál de estas NO es una causa de fallo mágico?', 'Lanzar el hechizo de noche', ['Mover mal la varita', 'Pronunciar mal el encantamiento', 'Poner demasiada fuerza de voluntad'], 'Los cuatro componentes son pronunciación, movimiento, fuerza de voluntad y concentración.'],
  ['Cómo evitar un fallo', '¿Cuál de estas cosas ayuda a evitar un fallo?', 'Escoger un lugar seguro para practicar', ['Repetir el hechizo cada vez más deprisa', 'Lanzarlo cuando estamos enfadados', 'Saltarse las instrucciones más largas'], 'También tener la mente despejada, practicar con regularidad y pedir orientación.'],
  ['La magia antes de las varitas', '¿Cómo aparecía la magia en las antiguas sociedades mágicas?', 'De forma involuntaria y sin control', ['Solo en los niños de familias muggles', 'Con varitas más largas que las de ahora', 'Solo durante las noches de luna llena'], 'Quienes tenían más afinidad podían causar grandes destrozos.'],
  ['Los primeros focos mágicos', '¿Qué se usaba antes de las varitas?', 'Cristales, varillas de metal y plumas atadas a palos', ['Calderos, espejos y velas de colores', 'Anillos, coronas y capas de piel', 'Campanas, monedas y huesos tallados'], 'Servían de foco: permitían canalizar la magia con intención.'],
  ['La familia Ollivander', '¿Desde cuándo fabrica varitas la familia Ollivander?', 'Desde el 382 a. C.', ['Desde el año 990', 'Desde 1692', 'Desde 1707'], 'Fue una de las primeras familias en estudiar y perfeccionar este arte.'],
  ['Las dos partes de una varita', '¿Qué hace el núcleo de la varita?', 'Potencia y canaliza la magia', ['Da longitud a la varita', 'Protege la madera de los golpes', 'Da color a los hechizos'], 'La madera es el cuerpo de la varita.'],
  ['La separación de los dos mundos', '¿Por qué se separaron las comunidades mágicas de las muggles?', 'Porque los muggles empezaron a temer la magia', ['Porque los magos perdieron sus poderes', 'Porque se acabaron los ingredientes', 'Porque lo pidió la familia Ollivander'], 'La asociaron con el mal. Antes se practicaba de forma abierta.'],
  ['El Consejo de Magos', '¿Cuándo se creó el Consejo de Magos?', 'Alrededor del año 990', ['Alrededor del año 382 a. C.', 'En 1689', 'En 1875'], 'Establecía las normas y castigaba a quien las incumplía.'],
  ['La persecución de brujas y magos', '¿De qué se acusaba a brujas y magos?', 'De causar malas cosechas y tormentas', ['De vender varitas a los muggles', 'De robar en las iglesias', 'De esconder a criaturas mágicas'], 'Uno de los episodios más conocidos son los juicios de Salem, de 1692.'],
  ['La persecución de brujas y magos', '¿Qué hace el encantamiento congelador de llamas?', 'Elimina el calor del fuego', ['Apaga el fuego de golpe', 'Convierte las llamas en hielo', 'Hace invisible a la bruja'], 'Las llamas parecían quemar a la víctima, pero no le hacían daño.'],
  ['El Estatuto Internacional del Secreto', '¿En qué año se firmó el Estatuto del Secreto?', 'En 1689', ['En 1692', 'En 1707', 'En 1875'], 'Se firmó en 1689, pero no lo reconocieron todos los gobiernos hasta 1692.'],
  ['El Estatuto Internacional del Secreto', '¿Cuál de estos es un objetivo del Estatuto?', 'Preservar la cultura y las tradiciones mágicas', ['Regular el precio de las varitas y de los calderos', 'Repartir a los estudiantes en las cuatro casas', 'Enseñar magia a los muggles que lo pidan'], 'El principal es mantener oculta la magia y proteger a la comunidad mágica.'],
  ['Qué cambió con el Estatuto', '¿Quién debe ocultar las pruebas de magia en cada territorio?', 'Su gobierno mágico', ['La familia Ollivander', 'Los directores de las escuelas', 'Los vecinos muggles'], 'También tiene que ocultar las plantas y los animales mágicos.'],
  ['El Ministerio de Magia', '¿Quién fue el primer ministro de Magia?', 'Ulick Gamp', ['Grogan Stump', 'Garrick Ollivander', 'Orabella Nuttley'], 'El Ministerio se fundó en 1707.'],
  ['Los muggles y la magia', '¿De dónde vienen muchos cuentos muggles sobre magia?', 'De hechos reales que cambiaron con el tiempo', ['De libros escritos por el Ministerio', 'De sueños provocados por pociones', 'De clases abiertas de Hogwarts'], 'Con los siglos, la magia se convirtió en una leyenda.'],
  ['Los Obliviadores', '¿A quién borran recuerdos los Obliviadores?', 'A los muggles que han visto magia', ['A los alumnos expulsados', 'A los magos condenados', 'A los testigos de un duelo'], 'Actúan cuando un incidente es demasiado evidente para ocultarlo.'],
  ['El Decreto de los menores', '¿En qué año se establece el Decreto de los menores?', 'En 1875', ['En 1689', 'En 1707', 'En 1811'], 'Prohíbe que los menores usen magia fuera de zonas como Hogwarts y Hogsmeade.'],
  ['El Rastro', '¿A quién vigila el Rastro?', 'A los menores de 17 años', ['A los menores de 11 años', 'A todos los magos adultos', 'A los magos expulsados'], 'Lo supervisa la Oficina contra el Uso Incorrecto de la Magia.'],
  ['El Rastro', 'El Rastro salta en una casa. ¿Qué sabe entonces el Ministerio?', 'Dónde se ha usado magia, pero no quién ha sido', ['Quién ha sido, pero no en qué lugar', 'Quién ha sido y con qué varita', 'Qué hechizo ha sido y quién lo ha lanzado'], 'Detecta el lugar, no a la persona.'],
  ['Los límites del Rastro', 'El Rastro detecta magia en una casa donde solo viven muggles. ¿Qué suele pensar el Ministerio?', 'Que ha sido el menor mágico', ['Que el Rastro se ha equivocado', 'Que ha entrado un Obliviador', 'Que ha sido uno de los padres'], 'Si vive un adulto mágico, el Rastro puede pasarlo por alto.'],
  ['Magia accidental: a quién se avisa', 'Un niño muy pequeño hace magia sin querer. ¿Quién puede intervenir?', 'El Escuadrón de Reversión de Magia Accidental', ['El Consejo de Magos del año 990', 'La familia Ollivander y sus ayudantes', 'Los fabricantes de escobas voladoras'], 'La magia accidental es una de las excepciones del Decreto.'],
  ['Las sanciones', '¿Cuál es la sanción más grave?', 'La expulsión', ['La audiencia', 'La advertencia', 'La multa'], 'De menos a más: advertencia, audiencia y expulsión.'],
],

'encantamientos-3':[
  ['¿Qué es una varita?', '¿Qué hace una varita?', 'Canaliza y dirige la magia del mago', ['Fabrica la magia que le falta al mago', 'Guarda los hechizos que se han aprendido', 'Sustituye a la fuerza de voluntad'], 'Es un instrumento: no sustituye a la voluntad del mago.'],
  ['Magia sin varita', '¿Cuándo se enseña la magia sin varita en Hogwarts?', 'En séptimo curso', ['En primer curso', 'En tercer curso', 'En quinto curso'], 'Exige mucho más esfuerzo y tiempo de aprendizaje.'],
  ['Magia sin varita', '¿Por qué cuesta más hacer magia sin varita?', 'Porque hay que proyectar el poder directamente', ['Porque solo funciona en las noches de luna llena', 'Porque gasta la magia para siempre', 'Porque el Ministerio la prohíbe a los adultos'], 'Falta el instrumento que canaliza la energía.'],
  ['Una varita es semiconsciente', '¿Qué quiere decir que una varita es semiconsciente?', 'Que siente afinidad, pero necesita que la dirijan', ['Que lanza hechizos cuando su dueño duerme', 'Que solo obedece si se le habla', 'Que puede cambiar de forma por su cuenta'], 'No está viva ni actúa por sí misma: depende de su mago.'],
  ['El principio de Ollivander', '¿Quién elige a quién?', 'La varita elige al mago', ['El mago elige la varita', 'El fabricante elige por los dos', 'La familia elige la varita'], 'Elige a aquel con quien tiene más afinidad.'],
  ['El caso del fresno', '¿Qué le pasa a una varita de fresno si se regala?', 'Pierde poder', ['Cambia de núcleo', 'Se vuelve más flexible', 'Explota al primer hechizo'], 'Es muy leal a su propietario, así que no conviene entregarla a otra persona.'],
  ['El caso del fresno', '¿En qué destaca el fresno?', 'En defensa', ['En pociones', 'En sanación', 'En adivinación'], 'También es el ejemplo de clase para entender la lealtad de una varita.'],
  ['Las varitas ineficaces', '¿Cuál de estas NO es una causa de que una varita sea ineficaz?', 'Que sea corta', ['Que sea de otra persona', 'Que tenga varios núcleos', 'Que su dueño no la conozca bien'], 'Lo que cuenta es la conexión con quien la usa.'],
  ['Las cuatro propiedades', '¿Cuáles son las cuatro propiedades de una varita?', 'Longitud, flexibilidad, madera y núcleo', ['Longitud, color, madera y peso', 'Peso, flexibilidad, brillo y núcleo', 'Madera, núcleo, edad y precio'], 'Junto con la conexión con su propietario, determinan su comportamiento.'],
  ['La longitud', '¿Cuánto suele medir una varita?', 'Entre 23 y 36 cm', ['Entre 9 y 14 cm', 'Entre 15 y 20 cm', 'Entre 40 y 55 cm'], 'Son de 9 a 14 pulgadas.'],
  ['La longitud', '¿A quién suelen elegir las varitas cortas?', 'A alguien con alguna carencia en su carácter', ['A alguien de muy poca estatura', 'A alguien que todavía es menor de edad', 'A alguien que lanza hechizos muy deprisa'], 'Las cortas se asocian al carácter y las largas, a rasgos físicos.'],
  ['La longitud', '¿Con qué se relacionan las varitas más largas?', 'Con rasgos físicos como una gran estatura', ['Con tener muchos años de experiencia', 'Con pertenecer a una familia muy antigua', 'Con ser mejor en los duelos que los demás'], 'También con tener sangre de semigigante.'],
  ['La flexibilidad', '¿Qué refleja la flexibilidad de una varita?', 'La capacidad de adaptarse al cambio', ['La potencia de los hechizos', 'La edad del árbol', 'La lealtad del núcleo'], 'Ni las flexibles ni las rígidas son mejores.'],
  ['La madera', '¿Para qué puede servir una segunda madera en la varita?', 'Solo de adorno', ['Para doblar la potencia', 'Para alojar un segundo núcleo', 'Para que dure más años'], 'El cuerpo lleva una sola madera funcional. Mezclarlas puede reducir la eficacia.'],
  ['La madera', '¿Con cuántas maderas se fabrica normalmente una varita?', 'Con una sola', ['Con dos, una por cada mitad', 'Con tres, una por cada núcleo', 'Con todas las que pida el mago'], 'Mezclarlas crea tensiones entre sus propiedades.'],
  ['No vale cualquier árbol', '¿Qué criatura indica que un árbol sirve para fabricar varitas?', 'El bowtruckle', ['El escarbato', 'El kneazle', 'El hada'], 'Estas criaturas no viven en árboles corrientes.'],
  ['El núcleo', '¿Qué núcleo da la magia más estable y es el menos propenso a las Artes Oscuras?', 'El pelo de unicornio', ['La pluma de fénix', 'La fibra de corazón de dragón', 'La crin de kelpie'], 'Destaca por su constancia y su lealtad.'],
  ['El núcleo', '¿Qué núcleo es versátil, independiente y selectivo con su dueño?', 'La pluma de fénix', ['El pelo de unicornio', 'La fibra de corazón de dragón', 'El pelo de veela'], 'Sirve para hechizos muy variados, pero a veces es impredecible.'],
  ['El núcleo', '¿De dónde procede siempre el núcleo de una varita?', 'De una criatura mágica', ['Del árbol que da la madera', 'De un metal encantado', 'De la sangre del mago'], 'Ollivander usa pelo de unicornio, fibra de corazón de dragón y pluma de fénix.'],
  ['Un solo núcleo', '¿Qué puede pasar si una varita lleva dos núcleos?', 'Que entren en conflicto y explote', ['Que tenga el doble de potencia', 'Que sirva para dos magos a la vez', 'Que dure el doble de años'], 'Una varita lleva un núcleo como máximo.'],
  ['Núcleos que dan problemas', '¿Cuál de estos núcleos puede dar problemas?', 'El bigote de trol', ['El pelo de unicornio', 'La pluma de fénix', 'La fibra de corazón de dragón'], 'También el pelo de veela, la crin de kelpie y los bigotes de kneazle.'],
  ['Núcleos que dan problemas', '¿Cómo son las varitas con núcleo de pelo de veela?', 'Temperamentales e impredecibles', ['Constantes y muy leales', 'Lentas, pero muy seguras', 'Resistentes al fuego'], 'Suelen aparecer cuando alguien hereda la varita de un familiar.'],
  ['Para qué sirve el movimiento', '¿Para qué sirven los movimientos de varita?', 'Para dar forma a la magia y dirigirla', ['Para calentar la madera de la varita', 'Para que el rival no oiga el hechizo', 'Para elegir el núcleo más adecuado'], 'Practicarlos mejora la precisión y evita accidentes.'],
  ['Los seis movimientos', '¿Cómo es el barrido?', 'Un gesto fluido de un lado a otro', ['Un círculo con la punta de la varita', 'Un gesto directo hacia delante', 'Un golpe rápido y firme'], 'En inglés se llama swish. El golpe final es el flick.'],
  ['Los seis movimientos', '¿Qué movimiento va hacia delante, directo al objetivo?', 'La estocada', ['El giro', 'La ondulación', 'El barrido'], 'Los seis son giro, muñeca, barrido, golpe, estocada y ondulación.'],
  ['Apuntar al objetivo', 'Al terminar el movimiento, ¿dónde debe quedar la punta de la varita?', 'Señalando el objetivo', ['Apuntando al suelo', 'Hacia arriba', 'Junto al pecho'], 'No basta con hacer bien el gesto: hay que acabar en la dirección correcta.'],
  ['Mover bien la varita', '¿Por qué hacemos los movimientos completos mientras aprendemos?', 'Para no cometer errores', ['Para impresionar al rival', 'Para gastar menos energía', 'Para que la varita no se enfríe'], 'Con experiencia, algunos encantamientos salen con gestos más pequeños.'],
  ['Menos gestos, más mente', '¿Qué aporta la magia no verbal?', 'Fluidez y sorpresa', ['Más luz en la varita', 'Una varita más larga', 'Menos necesidad de práctica'], 'A cambio exige más maestría: se aprende en cursos superiores.'],
  ['Los cinco elementos de un hechizo', 'Los cinco elementos son palabra mágica, pronunciación, movimiento, intención y…', 'punto fijo', ['fuerza física', 'silencio', 'velocidad'], 'El punto fijo es el objetivo concreto al que se dirige la varita.'],
  ['Las limitaciones de la magia', '¿Cuántos detalles de un hechizo hay que descuidar para que falle?', 'Basta con uno', ['Al menos dos', 'La mitad', 'Todos'], 'Sobre todo en la magia avanzada.'],
  ['Qué puede estropear un hechizo', '¿Qué hacen las emociones inestables?', 'Distorsionan o bloquean la magia', ['Dan más precisión al hechizo', 'Alargan su duración', 'No influyen en nada'], 'La distracción y la duda también lo estropean.'],
  ['Cada oficio, sus hechizos', '¿Qué encantamiento usa sobre todo un sastre?', 'El cortante', ['El de convocación', 'El levitatorio', 'El desmemorizante'], 'El pocionista, en cambio, da prioridad a los de limpieza y convocación.'],
  ['El encantamiento Reparo', '¿Qué hace Reparo?', 'Recompone objetos inanimados rotos', ['Cura heridas y huesos rotos', 'Convierte un objeto en otro', 'Hace copias de un objeto'], 'Los devuelve a su estado anterior.'],
  ['Orabella Nuttley y el Coliseo', '¿Quién creó el encantamiento reparador?', 'Orabella Nuttley', ['Ayesha S. Mansour', 'Grogan Stump', 'Garrick Ollivander'], 'Fue hacia 1754 y trabajaba en el Ministerio de Magia.'],
  ['Orabella Nuttley y el Coliseo', '¿Qué edificio se reparó con el hechizo de Nuttley?', 'El Coliseo de Roma', ['El Ministerio de Magia', 'La torre de Astronomía', 'El Partenón de Atenas'], 'Lo habían destrozado aficionados rivales al quidditch después de un partido.'],
  ['Cómo se lanza Reparo', '¿Qué movimiento lleva Reparo?', 'Una espiral hacia dentro', ['Una espiral hacia fuera', 'Una estocada', 'Dos barridos en diagonal'], 'Se mantiene apuntando al objeto hasta que termina la reparación.'],
  ['Cómo se lanza Reparo', '¿Cuánta voluntad y cuánta concentración pide Reparo?', 'Voluntad mínima y concentración alta', ['Voluntad alta y concentración mínima', 'Las dos, altas', 'Las dos, mínimas'], 'Si se pierde la concentración, hay que empezar de nuevo.'],
  ['La imagen del objeto', '¿Qué hay que imaginar al lanzar Reparo?', 'El objeto en perfecto estado', ['El objeto hecho pedazos', 'El momento en que se rompió', 'Un objeto mejor que el original'], 'Así la magia sabe qué partes reparar y cómo deben quedar.'],
  ['Qué no puede hacer Reparo', '¿Cuál de estas cosas sí arregla Reparo?', 'Una silla con una pata partida', ['Una silla convertida en cenizas', 'Un brazo roto', 'Algo destruido con Fuego Maligno'], 'Repara daños físicos en objetos no mágicos, siempre que sigan existiendo.'],
  ['La escoba que ya no vuela', 'Se repara una escoba voladora con Reparo. ¿Qué pasa?', 'Queda entera, pero no vuela', ['Vuela, pero más despacio', 'Vuela igual que antes', 'Vuelve a romperse al día siguiente'], 'Reparo arregla lo físico, no la magia perdida.'],
  ['¿Y una varita rota?', '¿Qué pasa si se usa Reparo con una varita partida?', 'Se une y se vuelve a separar', ['Queda mejor que antes', 'Cambia de dueño', 'Explota en el acto'], 'Los trozos solo se mantienen juntos mientras dura el hechizo.'],
  ['Reparaciones grandes', '¿Qué hace falta para reparar algo muy grande?', 'Mucha energía y, a veces, varios magos', ['Una varita con dos núcleos', 'Decir la palabra más alto', 'Esperar a la luna llena'], 'Cuanto mayor es el objeto o más complicado el daño, más difícil es.'],
  ['Oculus Reparo', '¿Para qué sirve Oculus Reparo?', 'Para arreglar anteojos', ['Para ver en la oscuridad', 'Para curar la vista', 'Para reparar telescopios'], 'Es una variante específica del encantamiento reparador.']
],

'transformaciones-1':[
  ['¿Qué es la Transfiguración?', '¿Qué altera la Transfiguración?', 'La estructura interna y molecular', ['Solo el color y el brillo', 'El lugar en el que está el objeto', 'La memoria de quien lo mira'], 'Modifica la naturaleza de una entidad para convertirla en otra.'],
  ['Los tres pilares de la Transfiguración', '¿Cuál de estos NO es uno de los tres pilares?', 'Voz potente', ['Visualización exacta', 'Concentración absoluta', 'Movimiento de varita limpio'], 'Los pilares son concentración, visualización y movimiento.'],
  ['Los tres pilares de la Transfiguración', '¿Qué pasa si falta uno de los tres pilares?', 'La transformación pierde estabilidad', ['Los otros dos lo compensan', 'La transformación dura el doble', 'No se nota ninguna diferencia'], 'Los tres actúan de forma conjunta.'],
  ['La fórmula de la Transfiguración', '¿Qué hay en la parte de arriba de la fórmula?', 'Poder de la varita y concentración', ['Vitalidad y masa', 'Masa y concentración', 'Poder de la varita y vitalidad'], 'Abajo van la vitalidad y la masa.'],
  ['La fórmula de la Transfiguración', '¿Qué es la Z de la fórmula?', 'Un factor desconocido', ['El número de intentos', 'El peso de la varita', 'La edad de quien lanza el hechizo'], 'Depende del objeto y de elementos mágicos que aún no se comprenden.'],
  ['Los tres pilares de la Transfiguración', '¿En qué consiste la visualización exacta?', 'En imaginar con claridad el resultado final', ['En mirar fijamente la punta de la varita', 'En dibujar el objeto antes de empezar', 'En cerrar los ojos durante el hechizo'], 'Hay que comprender su forma, su tamaño, su textura y su naturaleza.'],
  ['La fórmula de la Transfiguración', '¿Qué hay en la parte de abajo de la fórmula?', 'Vitalidad y masa', ['Concentración y masa', 'Poder de la varita y vitalidad', 'Distancia y tiempo'], 'La vitalidad también se llama actividad atómica.'],
  ['Advertencias: efectos de una Transfiguración incorrecta', '¿Cuál de estos es un efecto de una Transfiguración incorrecta?', 'La despartición', ['La invisibilidad', 'La levitación', 'La inmortalidad'], 'También hay dolor, atascamientos, deformaciones, inmovilización y empalme.'],
  ['Advertencias: efectos de una Transfiguración incorrecta', '¿Cómo se debe practicar siempre?', 'Con prudencia y bajo la supervisión del profesor', ['A solas, para no distraerse con los compañeros', 'Muy deprisa, para que el efecto dure más', 'Con la varita de otra persona, por si se rompe'], 'Una Transfiguración mal ejecutada puede provocar daños permanentes.']
],

'transformaciones-2':[
  ['Las ramas de la Transformación', '¿Qué rama parte de dos cosas y termina con las mismas dos, cambiadas?', 'El intercambio', ['La conjuración', 'El desvanecimiento', 'La destransfiguración'], 'También se llama conmutación.'],
  ['2. Intercambio o conmutación', 'Se cambia la posición de un gato y un libro. ¿Qué tipo de intercambio es?', 'Transespecie', ['Interespecie', 'Conjuración', 'Destransfiguración'], 'Interespecie sería, por ejemplo, entre dos tazas.'],
  ['3. Desvanecimiento', '¿Adónde va lo que se desvanece?', 'Al limbo', ['A la habitación de al lado', 'Al interior de la varita', 'A ninguna parte: se destruye'], 'Allí permanece de forma temporal y puede recuperarse.'],
  ['3. Desvanecimiento', '¿Se puede recuperar lo que se desvanece?', 'Sí, desde el limbo', ['No, queda destruido', 'Solo si era un ser vivo', 'Solo con la varita de otro mago'], 'Sus partículas se dispersan y permanecen allí de forma temporal.'],
  ['4. Conjuración', '¿Qué hace la conjuración?', 'Crea un objeto o un ser a partir de la magia', ['Cambia dos objetos de lugar entre sí', 'Devuelve un objeto a su forma original', 'Convierte un objeto en otro distinto'], 'Por lo general es temporal.'],
  ['5. Destransfiguración', '¿Qué rama devuelve algo a su forma original?', 'La destransfiguración', ['La conjuración', 'El intercambio', 'El desvanecimiento'], 'Es el proceso inverso a la Transformación.'],
  ['Animago', '¿En qué se puede transformar un animago?', 'En un animal común, siempre el mismo', ['En cualquier animal que elija cada vez', 'En una criatura mágica pequeña', 'En otra persona de su familia'], 'Nunca en una criatura mágica.'],
  ['Metamorfomago', '¿Qué puede hacer un metamorfomago?', 'Cambiar su aspecto a voluntad', ['Convertirse en un animal común', 'Convertirse en lobo con la luna llena', 'Desaparecer de nuestro plano'], 'Modifica rasgos del rostro, el cabello y otros detalles.'],
  ['Hombre lobo', '¿Cómo se transmite la licantropía?', 'Por una mordedura', ['De padres a hijos', 'Por un hechizo fallido', 'Al mirar la luna llena'], 'La transformación es involuntaria y ocurre con la luna llena.'],
  ['Las tres realidades, comparadas', '¿Quién NO controla su transformación?', 'El hombre lobo', ['El animago', 'El metamorfomago', 'Los tres la controlan'], 'Es involuntaria y está ligada a la luna llena.'],
  ['Apuntes y aclaraciones importantes', '¿Qué suele pasarle a un objeto conjurado?', 'Que acaba desapareciendo', ['Que crece un poco cada día', 'Que se convierte en piedra', 'Que ya no se puede mover'], 'La conjuración suele ser temporal.']
],

'pociones-1':[
  ['¿Qué es una poción?', '¿Qué hay que entender de cada ingrediente?', 'Qué aporta a la poción', ['Cuánto cuesta en la tienda', 'De qué color deja el caldero', 'Quién lo recolectó'], 'Una poción mezcla ingredientes mágicos y no mágicos para producir un efecto.'],
  ['Al caldero', '¿Cuántos cambios de temperatura puede llevar una receta?', 'Hasta tres', ['Solo uno', 'Hasta siete', 'Ninguno'], 'Y la preparación puede durar desde 20 minutos hasta más de un día.'],
  ['Al caldero', '¿Qué hay que hacer antes de embotellar?', 'Dejar enfriar la poción', ['Subir el fuego al máximo', 'Añadir más agua', 'Probar un sorbo'], 'Y respetar siempre los tiempos de la receta.'],
  ['Posibles efectos', '¿Qué puede provocar un error al preparar una poción?', 'Una intoxicación', ['Una luna llena', 'Un eclipse', 'Una transformación en muggle'], 'Los efectos van de aliviar dolores a alterar el ánimo.'],
  ['Seguridad en el aula', '¿Qué hay que esperar antes de tocar los ingredientes?', 'Todas las instrucciones de la profesora', ['Que el caldero esté al rojo vivo', 'Que otro compañero lo haga primero', 'Que se apague el fuego'], 'Aunque ya se conozca la receta. Cada práctica tiene sus riesgos.'],
  ['Regla de oro', '¿Cuál es la regla de oro?', 'Nada de improvisar', ['Cuanto más fuego, mejor', 'Terminar siempre el primero', 'Probar antes de embotellar'], 'Medir, controlar el fuego y contar las vueltas.'],
  ['Los muggles', 'Según una teoría, ¿por qué toleran los muggles peor la magia?', 'Por la larga separación entre ambos mundos', ['Porque no comen ingredientes de origen vegetal', 'Porque nunca se les ha enseñado química', 'Porque duermen menos horas que los magos'], 'Las reacciones van de leves a mortales.'],
  ['¿Qué hay que saber?', '¿Qué materia enseña el origen de ingredientes como el bezoar?', 'Cuidado de Criaturas Mágicas', ['Herbología', 'Química', 'Astronomía'], 'Herbología enseña las plantas y Química, las proporciones y reacciones.'],
  ['Seguridad en el aula', '¿Qué hay que evitar en clase de Pociones?', 'Las mangas sueltas', ['Las gafas', 'Los zapatos cerrados', 'El pelo recogido'], 'También se cubre la piel y se quitan los accesorios.'],
  ['En caso de accidente', '¿Qué es lo primero en caso de accidente?', 'Conservar la calma y alejarse del peligro', ['Limpiar el caldero antes de que lo vean', 'Echar más ingredientes para arreglarlo', 'Correr hacia el caldero para apagarlo'], 'Después se explica a la profesora lo ocurrido.']
],

'pociones-2':[
  ['Mezclas', 'La sal disuelta en agua es una mezcla…', 'homogénea', ['heterogénea', 'saturada', 'exotérmica'], 'A simple vista no se distingue la sal, pero sigue ahí.'],
  ['Compuestos', '¿Qué es el agua, H₂O?', 'Un compuesto', ['Una mezcla heterogénea', 'Una mezcla homogénea', 'Un soluto'], 'Son elementos unidos por enlaces químicos en proporciones definidas.'],
  ['Disoluciones', 'En el agua con sal, ¿qué es la sal?', 'El soluto', ['El disolvente', 'El precipitado', 'El catalizador'], 'El soluto es lo que se disuelve. El agua es el disolvente.'],
  ['Cambios de estado', '¿Cómo se llama pasar de sólido a gas sin ser líquido?', 'Sublimación', ['Deposición', 'Condensación', 'Fusión'], 'Lo contrario, de gas a sólido, es la deposición.'],
  ['Cambios de estado', 'El vapor forma gotas en la tapa. ¿Qué cambio de estado es?', 'Condensación', ['Vaporización', 'Solidificación', 'Sublimación'], 'Es el paso de gas a líquido.'],
  ['Cuatro claves para preparar una poción', '¿Para qué sirve la energía mágica en una poción?', 'Para guiar reacciones que no ocurrirían por sí solas', ['Para mantener el caldero a la temperatura indicada', 'Para escoger los ingredientes más adecuados', 'Para que la poción pese menos al embotellarla'], 'Las otras claves son los ingredientes, el orden y la energía térmica.'],
  ['Mezclas', '¿Qué se ve al dejar reposar una poción?', 'Partículas o capas de distinto color', ['Chispas verdes en la superficie', 'Una luz que se enciende y se apaga', 'Siempre un único color'], 'Depende de los ingredientes y de su densidad.'],
  ['Disoluciones', '¿Qué suele ser el disolvente en una poción?', 'La base líquida', ['El ingrediente más caro', 'La espuma', 'El caldero'], 'Disuelve el soluto y suele estar en mayor cantidad.'],
  ['Cambios de estado', 'El agua se congela. ¿Qué cambio de estado es?', 'Solidificación', ['Fusión', 'Condensación', 'Deposición'], 'Es el paso de líquido a sólido.'],
  ['Cuatro claves para preparar una poción', '¿Qué es la energía térmica?', 'Regular el fuego para tener la temperatura indicada', ['Añadir los ingredientes en la secuencia precisa', 'Escoger bien cada uno de los ingredientes', 'Lanzar un hechizo sobre la mezcla'], 'Hay que alcanzar esa temperatura y también mantenerla.']
],

'pociones-3':[
  ['El caldero', '¿Qué caldero permite corregir errores?', 'El de peltre', ['El de oro', 'El de plata', 'El de latón'], 'Porque se calienta lentamente.'],
  ['El caldero', '¿Por qué es ilegal el caldero de caparazón de cangrejo de fuego?', 'Porque es un animal protegido', ['Porque explota al calentarse', 'Porque estropea las pociones', 'Porque no conserva el calor'], 'Mantiene muy bien el calor, pero está prohibido.'],
  ['Herramientas y materiales necesarios', '¿Para qué se usa el mortero?', 'Para triturar', ['Para pesar', 'Para mezclar', 'Para medir'], 'Se pesa con la balanza y se mezcla con la cuchara de madera.'],
  ['Medidas y cantidades', '¿Cuántos mililitros son cinco medidas?', '200 ml', ['120 ml', '160 ml', '400 ml'], 'Una medida son 40 ml: 5 × 40 = 200.'],
  ['Medidas y cantidades', 'La receta pide 60 ml de mucosidad. ¿Cuántas medidas son?', 'Una y media', ['Dos', 'Tres', 'Media'], '40 ml de una medida más 20 ml de media.'],
  ['Elaboración de una poción', 'Una poción pasa 45 minutos al fuego y reposa 2 horas. ¿Cuál es su TBT?', '2 horas y 45 minutos', ['45 minutos', '2 horas', '1 hora y 15 minutos'], 'El TBT incluye el reposo. El EBT serían 45 minutos.'],
  ['Embotellado y conservación', '¿Dónde se embotella una poción terminada?', 'En un tarro de cristal', ['En un cuenco de madera', 'En una bolsa de piel', 'En un caldero pequeño'], 'Con un embudo o con un hechizo de succión.'],
  ['Limpieza y organización', '¿Con qué se limpia el caldero?', 'Con un producto especial', ['Con agua salada', 'Con arena', 'Con la poción que sobra'], 'Después se comprueba que no queden restos.'],
  ['Etiquetado de las pociones', '¿Cuál de estos datos NO va en la etiqueta?', 'El material del caldero', ['La fecha de caducidad', 'Las alergias o advertencias', 'Los ingredientes'], 'Sí van el nombre, los efectos, las fechas y cómo se usa.'],
  ['Elaboración de una poción', '¿Cómo se remueve la mezcla?', 'De forma lenta y constante', ['Muy deprisa y a golpes', 'Solo una vez, al final', 'Cambiando de sentido sin parar'], 'Con la varita, el número de veces que indica la receta.']
],

'herbologia-1':[
  ['Las cuatro categorías de la Herbología', '¿Qué categoría se ocupa de defender personas, lugares u objetos?', 'Botánica Protectora', ['Botánica Medicinal', 'Botánica Educativa', 'Botánica Ornamental'], 'Las otras son la medicinal, la educativa y la ornamental.'],
  ['Las cuatro categorías de la Herbología', '¿Qué demuestra la adelfa?', 'Que una planta sin magia puede ser peligrosa', ['Que todas las plantas mágicas son venenosas', 'Que las plantas de jardín son siempre seguras', 'Que el veneno procede de la magia'], 'No posee magia, pero es peligrosa.'],
  ['La Herbología en otras profesiones', '¿Qué oficio depende de la Herbología por la madera?', 'El de fabricante de varitas', ['El de sanador', 'El de pocionista', 'El de astrónomo'], 'La madera de las varitas procede del mundo vegetal.'],
  ['Cualidades fundamentales del herbólogo', '¿Cuál de estas NO es una de las tres cualidades del herbólogo?', 'Fuerza', ['Morfología', 'Comprensión', 'Indicaciones'], 'Se trata de reconocer, entender y seguir las indicaciones.'],
  ['¿Qué es la Herbología?', '¿Qué estudia la Herbología?', 'Las plantas mágicas y las no mágicas', ['Solo las plantas mágicas', 'Solo las plantas que curan', 'Los animales que viven en el bosque'], 'También sus características y sus propiedades.'],
  ['Las cuatro categorías de la Herbología', '¿Cuál es el fin de la Botánica Ornamental?', 'Decorar', ['Curar enfermedades', 'Defender lugares', 'Estudiar la naturaleza'], 'La glicinia de un cenador es un ejemplo.'],
  ['La Herbología en otras profesiones', '¿Por qué no debe confundir dos plantas un sanador?', 'Porque pueden tener efectos contrarios', ['Porque todas cuestan lo mismo', 'Porque huelen igual', 'Porque perdería su varita'], 'Usan plantas medicinales para tratar distintas dolencias.'],
  ['La Herbología en otras profesiones', '¿Por qué dependen los pocionistas de la Herbología?', 'Porque muchas pócimas llevan ingredientes vegetales', ['Porque los calderos se fabrican con madera', 'Porque las plantas mantienen vivo el fuego', 'Porque todas las pociones son de color verde'], 'Por eso conviene conocer bien las plantas.'],
  ['Cualidades fundamentales del herbólogo', '¿Qué es la morfología?', 'Saber que cada planta tiene una apariencia diferente', ['Saber cuánta agua necesita cada una de las plantas', 'Seguir las indicaciones para no ponernos en peligro', 'Conocer el nombre de quien descubrió cada planta'], 'Las otras cualidades son comprensión e indicaciones.']
],

'herbologia-2':[
  ['Herramientas de trabajo', '¿Para qué planta son imprescindibles las orejeras?', 'La mandrágora', ['El díctamo', 'La adelfa', 'La malvadulce'], 'Para las espinas y las mordeduras están los guantes de piel de dragón.'],
  ['Tipos de abono', '¿Para qué plantas sirve el estiércol de dragón?', 'Para las que puedan resistirlo', ['Para las más delicadas', 'Para las de agua salada', 'Para las que aún son semillas'], 'Es muy potente. Puede mezclarse o usarse solo.'],
  ['Tipos de abono', '¿Qué abono conviene a una planta delicada?', 'Estiércol de Mooncalf', ['Estiércol de dragón', 'Ceniza de fénix', 'Polvo de bezoar'], 'Es mucho más suave que el de dragón.'],
  ['Lágrimas de centauro', '¿En qué plantas no se usan las lágrimas de centauro?', 'En las de agua salada', ['En las carnívoras', 'En las nocturnas', 'En las medicinales'], 'En todas las demás se pueden usar.'],
  ['Lágrimas de centauro', '¿Cómo se consiguen las lágrimas de centauro?', 'Ganándose su confianza', ['Haciéndolo llorar', 'Con un hechizo convocador', 'Comprándolas al Ministerio'], 'Nunca obligándolo.'],
  ['Los calderos', '¿Qué caldero se relaciona con la Luna y las plantas nocturnas?', 'El de plata', ['El de oro', 'El de cobre', 'El de peltre'], 'Se usa sobre todo según las fases lunares.'],
  ['Los calderos', '¿Qué caldero es económico y para principiantes?', 'El de peltre', ['El de plata', 'El de cobre', 'El de oro'], 'El de oro, en cambio, es excesivamente caro.'],
  ['Herramientas de trabajo', '¿Cuándo es necesaria la máscara protectora?', 'Con plantas que desprenden vapores', ['Con plantas que tienen espinas', 'Con plantas que hacen ruido', 'Con plantas que viven en el agua'], 'Forma parte de los ropajes, con el calzado, el delantal y el traje.'],
  ['Herramientas de trabajo', '¿Qué permite hacer la varita con las plantas?', 'Evitar el contacto directo con ellas', ['Hacer que no necesiten tierra', 'Convertirlas en criaturas', 'Saber su edad exacta'], 'Con ella podemos darles agua, luz o recortarlas.'],
  ['Los calderos', '¿Qué caldero no tolera bien las plantas muy reactivas?', 'El de latón', ['El de cobre', 'El de oro', 'El de peltre'], 'Aun así, es resistente y duradero.']
],

'herbologia-3':[
  ['Necesidades de una planta', '¿Cuáles son las cuatro necesidades básicas de una planta?', 'Luz, agua, tierra y pH', ['Luz, agua, viento y calor', 'Agua, tierra, abono y magia', 'Tierra, maceta, abono y luz'], 'Y además, las necesidades propias de cada especie.'],
  ['La luz', '¿Qué le pasa al díctamo si le da la luz?', 'Que se marchita', ['Que crece el doble', 'Que florece antes', 'Que cambia de color'], 'El díctamo no necesita luz.'],
  ['La luz y la magia: Lumos Solem', '¿Cuánto dura la luz de Lumos Solem?', '20 minutos', ['5 minutos', '2 horas', 'Un día entero'], 'Genera una inmensa luz solar.'],
  ['El agua: Aguamenti', '¿Cuántos chorros de Aguamenti necesita el díctamo?', 'Dos', ['Uno', 'Cinco', 'Ninguno'], 'Hay plantas que necesitan más agua y otras menos.'],
  ['El agua: Aguamenti', '¿Qué permite el agua a la planta?', 'Transportar nutrientes y mantener los tejidos', ['Cambiar de color según la estación del año', 'Vivir sin tierra y sin ninguna luz', 'Defenderse de quien se acerca a ella'], 'También favorece su desarrollo.'],
  ['La tierra', '¿Qué aporta la tierra a la planta?', 'Nutrientes', ['Luz', 'Calor', 'Magia'], 'No todos los tipos de tierra son adecuados para todas las especies.'],
  ['El pH de la tierra', 'La tierra tiene un pH de 5. ¿Cómo es?', 'Ácida', ['Neutra', 'Alcalina', 'Arcillosa'], 'Por debajo de 7 es ácida; por encima, alcalina.'],
  ['El ciclo de vida de una planta', '¿Cuál es el orden correcto del ciclo de vida?', 'Germinación, crecimiento, maduración y recolección', ['Crecimiento, germinación, maduración y recolección', 'Germinación, maduración, crecimiento y recolección', 'Maduración, germinación, crecimiento y recolección'], 'Son cuatro etapas.'],
  ['La luz', '¿Qué es la fotosíntesis?', 'Transformar la energía luminosa en energía química', ['Transformar el agua en luz para las otras plantas', 'Absorber los nutrientes que hay en la tierra', 'Cambiar el pH del terreno en el que se vive'], 'Es necesaria para el desarrollo de la planta.'],
  ['El pH de la tierra', '¿Con qué se mide el pH de la tierra?', 'Con un detector de pH', ['Con una regla', 'Con un termómetro', 'Con Aguamenti'], 'La escala va del 0 al 14.']
],

'herbologia-4':[
  ['Habilidades de las plantas mágicas', '¿Qué permiten las branquialgas?', 'Respirar bajo el agua durante un tiempo', ['Volar sin escoba durante unos minutos', 'Hablar con las criaturas del bosque', 'Ver en la oscuridad sin usar Lumos'], 'Es una respiración subacuática temporal.'],
  ['¿Tienen conciencia las plantas?', '¿Qué dice la teoría de la supervivencia?', 'Que las plantas reaccionan para defenderse, sin conciencia', ['Que las plantas perciben su entorno y toman decisiones', 'Que solo sobreviven las plantas que tienen magia', 'Que las plantas sienten miedo igual que las personas'], 'La otra es la teoría de la consciencia.'],
  ['Mandrágora', '¿Qué cura la poción de mandrágora?', 'La petrificación', ['La licantropía', 'Los forúnculos', 'El resfriado'], 'Tiene propiedades restauradoras.'],
  ['Sauce Boxeador', '¿Para qué se plantó el Sauce Boxeador en Hogwarts?', 'Para proteger la entrada de un pasadizo secreto', ['Para dar sombra a los invernaderos', 'Para sacar madera de varita', 'Para entrenar a los alumnos en duelo'], 'Cumple una función de protección.'],
  ['Lazo del Diablo', '¿Qué hace que se aleje el lazo del Diablo?', 'La luz y el calor', ['La oscuridad', 'La humedad', 'Los movimientos bruscos'], 'Cuanto más se lucha contra él, más puede apretar.'],
  ['La malvadulce', '¿Para qué se usan las hojas de malvadulce?', 'Para las Pruebas de Merlín', ['Para abrir cerraduras', 'Para fabricar varitas', 'Para teñir tejidos'], 'Por eso es importante conocer su cultivo.'],
  ['Díctamo y malvadulce, comparados', '¿En qué se diferencian el díctamo y la malvadulce?', 'En la luz: solo la malvadulce la necesita', ['En el riego: la malvadulce pide el doble', 'En la magia: el díctamo no es mágico', 'En el uso: la malvadulce cura heridas'], 'A los dos les van bien dos chorros de Aguamenti.'],
  ['Plantas no mágicas', '¿Para qué se usan la manzanilla y la menta?', 'Para la digestión', ['Para la piel', 'Para hacer perfumes', 'Para alejar a los muggles'], 'La lavanda es relajante y el aloe vera se usa para la piel.'],
  ['Plantas no mágicas', '¿Qué ventaja tienen las plantas no mágicas?', 'Son más predecibles', ['Crecen a gran velocidad', 'No necesitan agua', 'Pueden producir fuego'], 'No suelen provocar reacciones mágicas inesperadas.'],
  ['Tentácula venenosa', '¿Qué tiene la tentácula venenosa?', 'Zarcillos móviles y una mordedura tóxica', ['Una raíz con aspecto de bebé que grita', 'Hojas que activan las Pruebas de Merlín', 'Ramas enormes que golpean los objetos'], 'También tiene espinas venenosas.']
],

'defensa-1':[
  ['Pregunta del día', 'Según la clase, ¿dónde reside la oscuridad de un hechizo?', 'En la intención de quien lo lanza', ['En la madera de la varita', 'En las palabras de la invocación', 'En la hora a la que se lanza'], 'La luz y la oscuridad existen en equilibrio.'],
  ['Las cinco categorías del Ministerio de Magia', '¿Cuál de estas NO es una de las cinco categorías del Ministerio?', 'Lugares oscuros', ['Pociones oscuras', 'Prácticas oscuras', 'Artefactos u objetos oscuros'], 'Las otras dos son los hechizos y las criaturas.'],
  ['Hechizos de menor a mayor gravedad', '¿Cómo se llama en inglés el nivel más leve?', 'Jinx', ['Hex', 'Curse', 'Charm'], 'Jinx es maleficio, hex es embrujo y curse es maldición.'],
  ['Hechizo estudiado: Lumos', 'Además de iluminar y repeler criaturas, ¿para qué sirve Lumos?', 'Para revelar puertas y mensajes ocultos', ['Para abrir cerraduras oxidadas', 'Para calentar una habitación', 'Para detener una caída'], 'Son sus tres usos: iluminar, revelar y repeler.'],
  ['Hechizo estudiado: Nox', '¿Qué es Nox?', 'El contraencantamiento de Lumos', ['Un maleficio que ciega al rival', 'Un escudo contra la oscuridad', 'Una versión más fuerte de Lumos'], 'Apaga la luz de la punta de la varita.'],
  ['Pregunta del día', '¿Cómo existen la luz y la oscuridad?', 'En equilibrio', ['Siempre en guerra', 'Cada una en un mundo', 'Solo de noche'], 'Lo que cuenta es el uso que hacemos de nuestros hechizos.'],
  ['Las cinco categorías del Ministerio de Magia', '¿Qué buscan los hechizos oscuros?', 'Dañar o someter a otros', ['Iluminar un pasadizo', 'Reparar un objeto', 'Elevar un objeto en el aire'], 'Es una de las cinco categorías del Ministerio.'],
  ['Hechizos de menor a mayor gravedad', '¿Qué puede provocar una maldición?', 'Daños permanentes e incluso la muerte', ['Solo una molestia que pasa enseguida', 'Un destello de chispas de color verde', 'Que un objeto quede suspendido en el aire'], 'En inglés se llama curse y es el nivel más grave.']
],

'defensa-2':[
  ['Bestias, seres y espíritus', '¿En qué grupo están las brujas y los magos?', 'En el de los seres', ['En el de las bestias', 'En el de los espíritus', 'En ninguno de los tres'], 'Piensan, razonan y comprenden las leyes mágicas.'],
  ['Bestias, seres y espíritus', '¿De qué año es la clasificación en bestias, seres y espíritus?', 'De 1811', ['De 1689', 'De 1717', 'De 1875'], 'El ministro de Magia era Grogan Stump.'],
  ['Centauros y gente del agua', '¿Por qué figuran los centauros como bestias?', 'Porque no quisieron que se los reconociera como seres', ['Porque se mueven por instinto y no razonan', 'Porque no hablan ningún idioma', 'Porque atacan a los magos sin motivo'], 'Por orgullo histórico y para conservar su independencia y sus territorios.'],
  ['La escala de peligrosidad', '¿Qué indica el nivel XXXXX?', 'Que es un peligro incluso para profesionales', ['Que solo reacciona si se la molesta', 'Que puede causar daños y exige precaución', 'Que está protegida por el Ministerio'], 'Es el nivel más alto: extremadamente peligrosa.'],
  ['Ejemplos vistos en clase', '¿Cuál de estas criaturas lleva cuatro equis?', 'El graphorn', ['El imp', 'El kneazle', 'El basilisco'], 'También el fénix y el demiguise.'],
  ['Los diablillos', '¿Cuándo son difíciles de controlar los diablillos?', 'Cuando van muchos juntos', ['Cuando están solos', 'Cuando acaban de comer', 'Cuando es de noche'], 'Uno solo se controla con facilidad.'],
  ['El diablillo de Cornualles', '¿De qué color es el diablillo de Cornualles?', 'Azul eléctrico', ['Verde musgo', 'Marrón oscuro', 'Rojo fuego'], 'Mide entre 15 y 20 cm.'],
  ['Los bowtruckles', '¿Qué protege un bowtruckle?', 'El árbol en el que vive', ['Un tesoro enterrado', 'La entrada de un pasadizo', 'Los huevos de su nido'], 'Ataca los ojos o las manos de quien amenaza su árbol.'],
  ['Cómo ganarse su confianza', '¿Qué se le puede ofrecer a un bowtruckle?', 'Cochinillas y huevos de hada', ['Hojas de díctamo y miel', 'Ranas de chocolate', 'Setas y bellotas'], 'Si se gana su confianza, puede ser un buen compañero.'],
  ['¿Atacar o defenderse?', '¿Qué es lo primero que hay que hacer ante una criatura?', 'Observar cómo se comporta', ['Elegir el hechizo más fuerte', 'Gritar para asustarla', 'Correr hacia ella'], 'Puede que solo reaccione por miedo.'],
  ['Hechizo estudiado: Flipendo', '¿De qué color es la luz de Flipendo?', 'Azul', ['Verde', 'Roja', 'Dorada'], 'Empuja al objetivo y lo desestabiliza.'],
  ['Cómo se lanza Flipendo', '¿Cómo es el movimiento de Flipendo?', 'En diagonal hacia la izquierda y después hacia la derecha', ['Un círculo completo en el sentido de las agujas del reloj', 'Una línea recta de arriba abajo, sin mover la muñeca', 'Agitar y golpear, moviendo solo la muñeca'], 'Dibuja una uve.'],
  ['Hechizo estudiado: Arresto Momentum', 'Alguien cae por la escalera. ¿Qué hechizo conviene?', 'Arresto Momentum', ['Flipendo', 'Verdimillius', 'Nox'], 'Frena la inercia, las caídas y las embestidas.'],
  ['Hechizo estudiado: Verdimillius', '¿Qué clase de hechizo es Verdimillius?', 'De apoyo y detección', ['De ataque', 'De curación', 'De transformación'], 'Produce un destello de chispas verdes.']
],

'astronomia-1':[
  ['La luz de Lumos', 'Según la clase, ¿de dónde procede la luz de Lumos?', 'De un grimorio oculto en el que brilla una estrella', ['De la luz que refleja la Luna cuando está llena', 'Del núcleo que lleva dentro la varita', 'De una vela encantada de Hogwarts'], 'Una estrella es un cuerpo celeste.'],
  ['Astrología', '¿Qué estudia la astrología?', 'Las relaciones entre las posiciones de los astros', ['De qué están hechas las estrellas', 'Cómo se fabrican los telescopios', 'Las criaturas que viven de noche'], 'La astronomía estudia el universo y los cuerpos celestes.'],
  ['Observación de las estrellas', '¿Para qué anotamos la posición y el movimiento de los astros?', 'Para investigar su posible relación con la magia', ['Para saber qué tiempo va a hacer al día siguiente', 'Para poner nombre a las estrellas más nuevas', 'Para calcular cuánto pesa cada uno de ellos'], 'Es la parte de observación de las estrellas.'],
  ['¿Qué estudia la astronomía?', '¿Qué estudia la astronomía?', 'El universo y los cuerpos celestes', ['Las plantas mágicas y sus propiedades', 'Las runas y los escritos', 'Los sueños y su significado'], 'Muggles y magos miramos el mismo cielo.'],
  ['Astronomía muggle', '¿Cómo estudian los muggles el universo?', 'Con la observación y las matemáticas', ['Con encantamientos de enfoque automático', 'Con las hojas de té', 'Con ayuda de los centauros'], 'Así descubren cuerpos celestes.'],
  ['Astronomía mágica', '¿Qué estudia además la astronomía mágica?', 'La influencia de la Luna en nuestra vida y en los hechizos', ['La manera de fabricar telescopios más grandes y baratos', 'El número exacto de estrellas que hay en el cielo', 'La forma de viajar volando hasta otros planetas'], 'Y también la magia del universo.'],
  ['Más allá de nuestro planeta', '¿Dónde podemos encontrar magia?', 'También más allá de la Tierra', ['Solo dentro de Hogwarts', 'Solo en los objetos encantados', 'Solo donde hay magos'], 'Afecta a todos los seres vivos.']
],

'astronomia-2':[
  ['Instrumentos muggles', '¿Qué instrumento mide ángulos entre los astros y el horizonte?', 'El sextante', ['El espectroscopio', 'El cronógrafo', 'El planisferio'], 'Sirve para la navegación y las coordenadas.'],
  ['Instrumentos muggles', '¿Qué analiza el espectroscopio?', 'La luz de las estrellas', ['Las ondas de radio', 'La sombra del Sol', 'Los movimientos del mar'], 'Así se conocen su composición, temperatura y movimiento.'],
  ['Instrumentos muggles', '¿Qué ventaja tiene un telescopio espacial?', 'No le estorba la atmósfera', ['No necesita ninguna luz', 'Está mucho más cerca de las estrellas', 'Puede verlo todo a la vez'], 'El Hubble y el Webb son dos ejemplos.'],
  ['Instrumentos muggles', '¿Qué parte del reloj solar da sombra?', 'El gnomon', ['El ocular', 'La anilla', 'El planisferio'], 'La sombra señala la hora.'],
  ['Instrumentos mágicos', '¿Qué muestra el lunascopio?', 'Las fases de la Luna, sin cálculos', ['La cara oculta de la Luna', 'Los eclipses del pasado', 'La distancia a la Luna'], 'Ahorra las tablas.'],
  ['Instrumentos mágicos', '¿Qué hacen los telescopios de Wiseacre’s?', 'Enfocan solos y filtran las nubes', ['Muestran el cielo del futuro', 'Acercan los astros de verdad', 'Hablan con quien los usa'], 'También quitan la contaminación lumínica.'],
  ['Cada instrumento muggle y su versión mágica', '¿Cuál es la versión mágica del planisferio?', 'La carta estelar animada', ['La esfera armilar', 'El lunascopio', 'El filtro encantado'], 'Sus estrellas se desplazan en tiempo real.'],
],

'astronomia-3':[
  ['¿Qué es el E.M.A.?', '¿Qué significan las siglas E.M.A.?', 'Efecto Mágico Astronómico', ['Energía Mágica Astral', 'Escala Mágica de los Astros', 'Estudio de Mapas Astrales'], 'Estima la influencia mágica de un cuerpo celeste sobre otro planeta.'],
  ['La influencia de cada astro', '¿Con qué se relaciona Marte?', 'Con la violencia y los conflictos', ['Con el amor', 'Con los sueños y el descanso', 'Con la buena suerte'], 'Cada planeta tiene una influencia propia.'],
  ['La influencia de cada astro', '¿Qué planeta puede aumentar la fuerza de los hechizos?', 'Júpiter', ['Venus', 'Saturno', 'Neptuno'], 'Venus se relaciona con el amor y Marte, con los conflictos.'],
  ['La fórmula del E.M.A.', '¿Cuál de estos NO es un factor del E.M.A.?', 'La temperatura', ['El albedo', 'La fase', 'El tamaño angular'], 'Son distancia, tamaño angular, albedo, fase e interferencia.'],
  ['La doctora Ayesha S. Mansour', '¿Quién desarrolló la teoría del E.M.A.?', 'La doctora Ayesha S. Mansour', ['La bruja Orabella Nuttley', 'El ministro Grogan Stump', 'El fabricante Garrick Ollivander'], 'Observó durante años el brillo aparente de los planetas.'],
  ['3. Albedo', '¿Qué indica un albedo de 1?', 'Que refleja toda la luz que recibe', ['Que no refleja nada de luz', 'Que recibe muchísima luz', 'Que tiene luz propia'], 'El albedo dice cuánta luz se refleja, no cuánta se recibe.'],
  ['4. Fase', 'Un astro tiene fase 0,5. ¿Qué vemos?', 'Más o menos la mitad de su parte iluminada', ['Toda su parte iluminada', 'Nada de su parte iluminada', 'Solo su sombra sobre otro astro'], 'Va de 0, nada, a 1, toda.'],
  ['Bloqueo de luz y sombras', '¿Qué ocurre en un eclipse lunar?', 'La Tierra proyecta su sombra sobre la Luna', ['La Luna proyecta su sombra sobre la Tierra', 'El Sol se coloca detrás de la Luna', 'Otro planeta tapa la Luna'], 'Reduce la luz y la magia que se reciben.'],
  ['5. Interferencia mágica', 'Dos astros están separados 120°. ¿Qué interferencia hay?', 'Destructiva', ['Constructiva', 'Ninguna', 'Depende de la fase'], 'Menos de 90° refuerza, 90° no hace nada y más de 90° debilita.'],
  ['5. Interferencia mágica', '¿Qué factor del E.M.A. existe solo en la teoría mágica?', 'La interferencia', ['El albedo', 'La fase', 'La distancia'], 'Los otros cuatro son distancia, tamaño angular, albedo y fase.'],
],

'historia-1':[
  ['El gran enigma', '¿Qué se sabe del origen de la magia?', 'No se conoce: hay tres teorías principales', ['Empezó el mismo año en que se fundó Hogwarts', 'La trajeron los centauros que vivían en el bosque', 'La inventaron los sacerdotes sumerios'], 'No había historiadores de la época.'],
  ['1. Teoría de la magia espontánea (magia natural)', '¿En qué se apoya la teoría de la magia espontánea?', 'En la magia involuntaria de los niños', ['En los diarios que dejaron los nómadas', 'En la observación de las plantas', 'En las runas más antiguas'], 'Aparece con choques emocionales, sin conocimiento previo.'],
  ['1. Teoría de la magia espontánea (magia natural)', '¿Qué se le critica a la teoría espontánea?', 'No explica por qué los muggles no tienen magia', ['No hay registros arqueológicos que la apoyen', 'No explica el origen de los encantamientos', 'No tiene en cuenta a los niños'], 'Los muggles también son humanos.'],
  ['2. Teoría de la migración (los nómadas)', '¿Qué propone la teoría de la migración?', 'Que el saber mágico se extendió con los pueblos nómadas', ['Que la magia nace con cada persona sin aprenderla', 'Que la magia se aprendió observando la naturaleza', 'Que la magia llegó a la Tierra desde las estrellas'], 'Compartían técnicas, pociones, plantas y criaturas al encontrarse.'],
  ['3. Teoría del conocimiento adquirido', '¿Qué no explica la teoría del conocimiento adquirido?', 'El origen de los encantamientos', ['El uso de las plantas', 'El origen de las primeras pociones', 'El trato con las criaturas'], 'No podían observarse sin conocerse antes.'],
  ['Fuentes de información y evidencias arqueológicas', '¿Cuál de estas es una fuente oral?', 'Una leyenda contada de boca en boca', ['Una tablilla grabada hace siglos', 'Un amuleto con un hechizo preservado', 'Una runa tallada en una piedra'], 'Las otras fuentes son objetos arqueológicos, objetos mágicos, runas y escritos.'],
  ['2. Teoría de la migración (los nómadas)', '¿Qué se le critica a la teoría de la migración?', 'Que no hay registros de esas civilizaciones', ['Que los nómadas todavía no tenían varitas', 'Que no explica la magia de los niños', 'Que las criaturas no viajan con las personas'], 'No los hay escritos ni arqueológicos.'],
  ['3. Teoría del conocimiento adquirido', 'Según esta teoría, ¿cómo se aprendió la magia?', 'Observando la naturaleza', ['Leyendo tablillas', 'Durmiendo bajo la luna llena', 'Heredando varitas antiguas'], 'Plantas, pociones y criaturas mágicas.'],
  ['Fuentes de información y evidencias arqueológicas', '¿Qué son las runas?', 'Un idioma especial con hechizos antiguos', ['Unas joyas que daban buena suerte', 'Los mapas de los pueblos nómadas', 'Unas copas para beber pociones'], 'También guardan registros.']
],

'historia-3':[
  ['Mesopotamia', '¿Entre qué ríos se desarrolló Mesopotamia?', 'El Tigris y el Éufrates', ['El Nilo y el Jordán', 'El Indo y el Ganges', 'El Tigris y el Nilo'], 'Corresponde sobre todo al actual Irak.'],
  ['Mesopotamia', '¿Qué escritura crearon los sumerios?', 'La cuneiforme', ['La rúnica', 'La jeroglífica', 'La alfabética'], 'Dejaron tablillas con conocimientos, leyes, rituales y relatos.'],
  ['Gilgamesh', '¿Qué buscaba Gilgamesh?', 'La inmortalidad', ['El alfabeto', 'Un tesoro enterrado', 'La primera varita'], 'Fue un rey legendario de Uruk.'],
  ['Código de Hammurabi', '¿De qué dependían los castigos del Código de Hammurabi?', 'Del estatus social y de la situación de cada uno', ['De la ciudad y de la época del año', 'De la edad y del número de hijos', 'Del número de testigos y de la fase de la Luna'], 'Se promulgó en el siglo XVIII a. C.'],
  ['Valle del Indo', '¿De quién protegía Lahsun el Divino a los sacerdotes B’ha-rabi?', 'De los vampiros Lahoo', ['De los dragones', 'De los hombres lobo', 'De los diablillos'], 'Pertenece a la historia de la magia de clase.'],
  ['Valle del Indo', '¿Qué pasa con la escritura del Indo?', 'Que todavía no se ha descifrado del todo', ['Que se lee igual que la cuneiforme', 'Que la inventaron los griegos', 'Que solo tenía cinco letras'], 'Aparece en sus sellos, junto a símbolos.'],
  ['Fenicia', '¿Qué invento fenicio influyó en otros pueblos?', 'El alfabeto fonético', ['El zigurat', 'La escritura cuneiforme', 'El reloj solar'], 'Fueron grandes comerciantes y navegantes.'],
  ['Idea general del tema', '¿Qué tenían en común las tres civilizaciones?', 'La magia, la religión y la medicina iban unidas', ['Las tres hablaban el mismo idioma', 'Las tres tuvieron el mismo rey', 'Las tres prohibieron los amuletos'], 'Los sacerdotes y especialistas podían tener una gran influencia.'],
  ['Valle del Indo', '¿Qué ciudades destacaron en el Valle del Indo?', 'Harappa y Mohenjo-Daro', ['Tiro y Sidón', 'Uruk y Babilonia', 'Biblos y Uruk'], 'Tenían calles organizadas y sistemas de drenaje.'],
  ['Fenicia', '¿Dónde estaba Fenicia?', 'En la costa oriental del Mediterráneo', ['Entre los ríos Tigris y Éufrates', 'Junto al río Indo y sus afluentes', 'En el centro del desierto'], 'En la zona del actual Líbano.']
]
};
