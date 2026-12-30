/* Herbología. */

asignatura({ id:'herbologia', breve:'Herb', nombre:'Herbología', color:'#4b5f1d' });

leccion('herbologia', {
  n:1, titulo:'Introducción a la Herbología',
  cierre:'glicinia',
  temas:[
    { t:'¿Qué es la Herbología?', h:`
      <p>La Herbología es la disciplina que estudia las plantas mágicas y no mágicas, así como sus características y propiedades.</p>` },
    { t:'Las cuatro categorías de la Herbología', h:`
      <div class="dos">
        <div class="ficha centro">${dib('mortero', 150, 'Mortero con hojas y un frasco')}<h4>Botánica Medicinal</h4><p>Elaborar remedios y tratar enfermedades.</p></div>
        <div class="ficha centro">${dib('enredadera', 150, 'Enredadera de espinas y un escudo')}<h4>Botánica Protectora</h4><p>Defender personas, lugares u objetos.</p></div>
      </div>
      <div class="dos">
        <div class="ficha centro">${dib('libros-lupa', 150, 'Libros de botánica y una lupa')}<h4>Botánica Educativa</h4><p>Se centra en estudiar la botánica para comprender mejor la naturaleza.</p></div>
        <div class="ficha centro">${dib('glicinia', 150, 'Glicinia y un cenador')}<h4>Botánica Ornamental</h4><p>Su principal fin es decorativo.</p></div>
      </div>
      <div class="lado"><div>${aviso('Es muy importante recordar que una planta no necesita poseer magia para resultar útil o peligrosa. Un buen ejemplo es la <strong>adelfa</strong>: no posee magia, pero es peligrosa.')}</div><figure>${dib('adelfa', 146, 'Una adelfa en flor')}<figcaption>Adelfa (Nerium oleander)</figcaption></figure></div>
      <p class="ojo">Un buen herbólogo es una persona que puede comprender sus propiedades y características, y utilizar sus conocimientos para mejorar el mundo.</p>` },
    { t:'La Herbología en otras profesiones', h:`
      <p>Los conocimientos de Herbología no solo se aplican en esta asignatura, sino que también son fundamentales en distintas profesiones:</p>
      ${con('madera', 142, '<p><strong>Fabricación de varitas.</strong> La madera con la que se fabrican las varitas, junto con su núcleo, procede del mundo vegetal. Algunas maderas pueden demostrar mayor compatibilidad con ciertos magos.</p>')}
      ${con('caduceo', 142, '<p><strong>Sanadores.</strong> Reconocen y utilizan plantas medicinales para tratar distintas dolencias. Es importante no confundir unas plantas con otras, ya que pueden tener efectos contrarios.</p>')}
      ${con('caldero-lavanda', 142, '<p><strong>Pocionistas.</strong> Dependen en su mayoría de la Herbología para la elaboración de pócimas, ya que muchas de ellas requieren ingredientes de origen vegetal.</p>')}
      ${con('nido-setas', 142, '<p><strong>Equilibrio y sustento.</strong> Algunas plantas sirven de refugio, aportan alimento y ayudan a mantener el equilibrio de los ecosistemas.</p>')}` },
    { t:'Cualidades fundamentales del herbólogo', h:`
      <p>No todas las plantas se deben manipular de igual forma, por ello debemos desarrollar tres cualidades fundamentales:</p>
      <div class="lado"><ol class="junto">
        <li><strong>Morfología.</strong> Conocer que cada planta tiene una apariencia diferente.</li>
        <li><strong>Comprensión.</strong> Entender que cada planta tiene su cuidado y crecimiento particular.</li>
        <li><strong>Indicaciones.</strong> Seguir las indicaciones de cada especie para evitar ponernos en peligro.</li>
      </ol>${dib('planta-raices', 170, 'Una planta completa, con sus raíces')}</div>` },
    { t:'Repaso', h:repaso([
      ['¿Qué estudia la Herbología?', 'Las plantas mágicas y no mágicas, sus características y sus propiedades.'],
      ['¿Cuáles son las cuatro categorías?', 'Medicinal, protectora, educativa y ornamental.'],
      ['¿Es mágica la adelfa?', 'No, y aun así es peligrosa.'],
      ['¿Qué tres cualidades tiene un buen herbólogo?', 'Morfología, comprensión y seguir las indicaciones.'],
      ['¿Qué relación hay entre Herbología y varitas?', 'La madera procede del mundo vegetal, y algunas maderas son más compatibles con ciertos magos.']
    ]) }
  ] });

leccion('herbologia', {
  n:2, titulo:'Herramientas, abonos y calderos',
  cierre:'raiz-mandragora',
  temas:[
    { t:'Herramientas de trabajo', h:`
      <div class="lado"><p><strong>Guantes de piel de dragón.</strong> Protegen frente a espinas, mordeduras y sustancias mágicas.</p>${dib('guantes', 118, 'Guantes de piel de dragón')}</div>
      <div class="lado"><p><strong>Orejeras protectoras.</strong> Necesarias para trabajar con plantas como, por ejemplo, las mandrágoras.</p>${dib('orejeras', 104, 'Orejeras protectoras')}</div>
      <p><strong>Varita.</strong> Herramienta muy útil, ya que con ella podemos evitar el contacto directo y hacer varias cosas con la planta: darle agua, luz, recortarla, etc.</p>
      <div class="lado"><p><strong>Resto de ropajes.</strong> Calzado, delantal, traje… y la máscara protectora, que es necesaria cuando trabajamos con plantas que desprenden vapores.</p>${dib('mascara', 122, 'Máscara protectora')}${dib('delantal', 84, 'Delantal de cuero')}</div>
      <div class="lado"><p><strong>Otras herramientas para plantas no mágicas.</strong> Pala, rastrillo, regadera…</p>${dib('regadera-pala', 140, 'Una regadera y una pala de mano')}</div>` },
    { t:'Tipos de abono', h:`
      <p>Hay dos tipos:</p>
      <div class="lado inv"><ul>
        <li><strong>Estiércol de dragón.</strong> <mark>Muy potente</mark>, para plantas que puedan resistirlo. Puede mezclarse o usarse solo.</li>
        <li><strong>Estiércol de Mooncalf.</strong> Mucho más suave. Se usa para plantas más delicadas o sin tanta resistencia.</li>
      </ul>${dib('sacos', 136, 'Un saco de estiércol de dragón y otro de Mooncalf')}</div>` },
    { t:'Lágrimas de centauro', h:`
      <div class="lado"><div><p>No es como tal estiércol. Son sustancias mágicas muy preciadas, pero muy difíciles de conseguir.</p>
      <p>Los centauros están conectados profundamente con el bosque. Aunque el Ministerio los marque como criaturas, poseen prácticamente la misma inteligencia que nosotros.</p>
      <p>Se pueden usar en todas las plantas, <strong>excepto en las de agua salada</strong>.</p></div>${dib('lagrimas', 112, 'Un frasco con lágrimas de centauro')}</div>
      <p class="ojo">Solo se pueden conseguir las lágrimas teniendo confianza con uno de los centauros. Ni obligándolos, ni haciéndolos llorar, etc. Solo si confían en ti lo suficiente.</p>` },
    { t:'Los calderos', h:`
      <p>Con ellos también hacemos fertilizantes, mezclas y otros preparados vegetales. Su material nos permite usar estas mezclas:</p>
      <figure>${dib('calderos', 430, 'Cinco calderos: peltre, latón, cobre, plata y oro')}</figure>
      <ul>
        <li><strong>Peltre.</strong> Económico, sencillo y para principiantes.</li>
        <li><strong>Latón.</strong> Resistente y duradero. No tolera bien las plantas muy reactivas.</li>
        <li><strong>Cobre.</strong> Muy buen conductor del calor, resistente y versátil.</li>
        <li><strong>Plata.</strong> Se usa principalmente con las fases lunares, está vinculado a plantas nocturnas.</li>
        <li><strong>Oro.</strong> Muy resistente a sustancias corrosivas, pero excesivamente caro.</li>
      </ul>
      ${aviso('Lo más importante es: los ropajes de protección, la varita y los tipos de estiércol.')}` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>La elección del material del caldero puede influir directamente en el resultado del preparado.</li>
        <li>Conviene usar unos guantes de buena calidad, que no sean finos.</li>
        <li>Las lágrimas de centauro son difíciles de obtener, pero sus propiedades son excepcionales.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Para qué planta son imprescindibles las orejeras?', 'Para la mandrágora.'],
      ['¿Qué abono es más potente?', 'El estiércol de dragón.'],
      ['¿Con qué plantas no se usan las lágrimas de centauro?', 'Con las de agua salada.'],
      ['¿Cómo se consiguen esas lágrimas?', 'Ganándose la confianza de un centauro, sin obligarlo.'],
      ['¿Qué caldero se relaciona con las plantas nocturnas?', 'El de plata.'],
      ['¿Y el más barato para empezar?', 'El de peltre.']
    ]) }
  ] });

leccion('herbologia', {
  n:3, titulo:'Necesidades de las plantas',
  cierre:'malva-flor', adornos:['maceta-corte'],
  temas:[
    { t:'Necesidades de una planta', h:`
      <div class="lado"><p>Cada especie tiene unas necesidades particulares. Según el ejemplar, tenemos que conocer las necesidades básicas para que pueda desarrollarse: <strong>luz, agua, tierra y pH</strong>.</p>${dib('planta-morada', 158, 'Una planta de flores moradas')}</div>` },
    { t:'La luz', h:`
      <div class="lado"><p>La luz es uno de los elementos principales para el crecimiento de las plantas. A través de ella, las plantas realizan la <mark>fotosíntesis</mark>, proceso por el que transforman la energía luminosa en energía química, necesaria para su desarrollo.</p>${dib('sol-peq', 104, 'Un sol')}</div>
      <div class="ficha"><h4>Tipos de exposición</h4><ul>
        <li><strong>Luz directa:</strong> algunas necesitan estar expuestas directamente a la luz.</li>
        <li><strong>Mucha luz (no directa):</strong> requieren gran cantidad de luz, pero de forma indirecta.</li>
        <li><strong>Oscuridad o sombra:</strong> se desarrollan mejor en ausencia de luz directa.</li>
      </ul></div>
      <div class="lado"><p class="ojo">Ejemplo: el díctamo no necesita luz, se marchita si se expone a ella.</p>${dib('dictamo', 124, 'Una planta de díctamo')}</div>
      ${aviso('Una exposición inadecuada puede debilitar la planta.')}` },
    { t:'La luz y la magia: Lumos Solem', h:`
      <p>Podemos obtener la luz necesaria mediante encantamientos.</p>
      <div class="lado"><p><strong>Lumos Solem</strong> genera una inmensa luz solar. Es útil para iluminar zonas oscuras o para plantas mágicas, como el lazo del Diablo.</p>${dib('solem', 128, 'Una varita con un sol en la punta')}</div>
      <div class="ficha"><h4>Cómo realizarlo</h4><ol class="junto">
        <li>Postura firme y segura.</li>
        <li>Concentrar la energía mágica como si imagináramos una fuente de luz en nosotros.</li>
        <li>Dirigir la punta de la varita hacia el ejemplar botánico que queremos iluminar.</li>
      </ol></div>
      <p class="ojo">Otorga luz solar durante 20 minutos.</p>` },
    { t:'El agua: Aguamenti', h:`
      <p>El agua es otro elemento importante. Permite transportar nutrientes, mantener los tejidos y favorecer el desarrollo de la planta. Debemos tener cuidado con la cantidad, ya que hay plantas que la necesitan y otras no.</p>
      <div class="lado"><div><p><strong>Aguamenti</strong> es el hechizo que sirve para hidratar la planta.</p><p class="ojo">Ejemplo: el díctamo necesita 2 chorros de Aguamenti.</p></div>${dib('regadera', 142, 'Una regadera')}</div>` },
    { t:'La tierra', h:`
      <div class="lado"><p>La tierra es muy importante, ya que aporta nutrientes. No todos los tipos de tierra son adecuados para todas las especies.</p>${dib('tierra-pala', 152, 'Un montón de tierra con una pala')}</div>` },
    { t:'El pH de la tierra', h:`
      <p>Otro aspecto importante es el pH del terreno, que determina su acidez o alcalinidad. Se mide en una escala del 0 al 14.</p>
      ${escalaPH()}
      <div class="lado"><ul class="junto">
        <li><strong>Inferior a 7:</strong> terreno ácido.</li>
        <li><strong>Igual a 7:</strong> terreno neutro.</li>
        <li><strong>Superior a 7:</strong> terreno alcalino.</li>
      </ul>${dib('medidor-ph', 82, 'Un detector de pH clavado en la tierra')}</div>
      <p>Podemos conocer el pH de la tierra con un <mark>detector de pH</mark>.</p>
      <p class="ojo">Cuidar una planta no consiste en regarla durante un rato. Debemos tener en cuenta la luz, el agua, la tierra y el pH, además de las necesidades propias de cada especie.</p>` },
    { t:'El ciclo de vida de una planta', h:`
      <p>El desarrollo de una planta se divide en cuatro etapas principales:</p>
      ${con('brote', 92, '<p><strong>1. Germinación.</strong> Cuando la semilla se desarrolla y aparecen las primeras raíces.</p>')}
      ${con('crece', 92, '<p><strong>2. Crecimiento.</strong> La planta desarrolla tallos, hojas y su estructura vegetal. Revisar periódicamente hojas y raíces: si la maceta es pequeña, hay que trasplantarla a una más grande; de lo contrario, podría producir malformaciones o interrumpir su crecimiento.</p>')}
      ${con('madura', 92, '<p><strong>3. Maduración.</strong> La planta alcanza un desarrollo suficiente, produciendo flores y frutos.</p>')}
      ${con('frutos', 92, '<p><strong>4. Recolección.</strong> Cuando corresponde, recogemos los frutos o las partes de la planta en el momento adecuado y con las herramientas apropiadas.</p>')}
      <p>No es recomendable arrancar partes sin conocer su función y propiedades. Para realizar cortes de forma correcta se emplea el <mark>Severing Charm</mark>, que veremos más adelante.</p>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Cuidar una planta requiere conocer bien sus necesidades.</li>
        <li>El díctamo no necesita luz y requiere 2 chorros de Aguamenti.</li>
        <li>La paciencia y la observación son fundamentales en Herbología.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué es la fotosíntesis?', 'El proceso por el que la planta transforma la energía luminosa en energía química.'],
      ['¿Cuánto dura Lumos Solem?', '20 minutos.'],
      ['¿Qué necesita el díctamo?', 'Dos chorros de Aguamenti y nada de luz.'],
      ['Un pH de 5, ¿es ácido o alcalino?', 'Ácido, porque es inferior a 7.'],
      ['¿Cuáles son las cuatro etapas del ciclo de vida?', 'Germinación, crecimiento, maduración y recolección.'],
      ['¿Con qué hechizo se corta una planta?', 'Con el Severing Charm, que veremos más adelante.']
    ]) }
  ] });

leccion('herbologia', {
  n:4, titulo:'Plantas mágicas y no mágicas',
  cierre:'malvadulce', adornos:['dedalera'],
  temas:[
    { t:'Plantas mágicas', h:`
      <div class="lado"><p>Las plantas mágicas tienen propiedades extraordinarias que se aprovechan en pociones, remedios y defensa.</p>${dib('carnivora', 118, 'Una planta carnívora')}</div>
      <ul>
        <li><strong>Comportamientos casi humanos:</strong> algunas plantas reaccionan ante las personas, pueden defenderse, atacar o atrapar a quienes se acercan.</li>
        <li><strong>Habilidades especiales:</strong> pueden otorgar capacidades al utilizarlas, como permitir bucear, respirar bajo el agua o resistir determinadas condiciones.</li>
        <li><strong>Desarrollo extraño:</strong> algunas crecen a gran velocidad, presentan formas inusuales o desarrollan características extraordinarias, como producir fuego.</li>
        <li><strong>Propiedades mágicas:</strong> pueden utilizarse en pociones, remedios, rituales y otros procedimientos mágicos.</li>
        <li><strong>Reacciones propias:</strong> algunas responden a estímulos externos, como el contacto, la luz, el calor o la presencia de depredadores.</li>
      </ul>
      ${aviso('Las plantas mágicas no siempre son inofensivas. Es importante conocer sus propiedades, sus necesidades y sus mecanismos de defensa antes de manipularlas.')}` },
    { t:'Habilidades de las plantas mágicas', h:`
      <div class="lado"><ul>
        <li><strong>Branquialgas:</strong> respiración subacuática temporal.</li>
        <li><strong>Mandrágora:</strong> revierte petrificaciones y efectos mágicos.</li>
        <li><strong>Lazo del Diablo:</strong> atrapa al contacto y teme a la luz.</li>
        <li><strong>Sauce Boxeador:</strong> reacciona violentamente al movimiento.</li>
        <li><strong>Tentácula venenosa:</strong> defensa activa y toxinas peligrosas.</li>
      </ul>${dib('branquialga', 118, 'Un puñado de branquialgas')}</div>` },
    { t:'Plantas no mágicas', h:`
      <div class="lado"><p>También son importantes en el mundo mágico. Aunque los muggles las utilizan habitualmente, los magos también pueden aprovechar sus propiedades.</p>${dib('margaritas', 104, 'Unas margaritas')}</div>
      <ul>
        <li>Sus propiedades y comportamientos suelen ser más conocidos y predecibles.</li>
        <li>Son más fiables para determinados usos y no suelen provocar reacciones mágicas inesperadas.</li>
        <li>Pueden utilizarse como ingredientes en pociones y preparaciones.</li>
        <li>Pueden combinarse con plantas mágicas para aprovechar las propiedades de ambas.</li>
      </ul>
      <div class="lado"><div class="ficha"><h4>Para qué se usan</h4><p><strong>Rosas:</strong> perfumería e infusión. <strong>Manzanilla y menta:</strong> digestivas. <strong>Aloe vera:</strong> para la piel. <strong>Lavanda:</strong> relajante.</p></div>${dib('manzanilla', 112, 'Manzanilla y lavanda')}</div>
      <p class="ojo">¡No necesitan ser mágicas para ser de gran utilidad! Pueden servir como ingredientes, complementos o bases para diferentes preparaciones.</p>` },
    { t:'¿Tienen conciencia las plantas?', h:`
      <p>Algunas plantas mágicas presentan comportamientos que pueden hacernos pensar que poseen consciencia. Son capaces de reaccionar ante el contacto, defenderse, atrapar a otros seres vivos o responder a determinados estímulos. Es un gran debate en Herbología:</p>
      <div class="dos">
        <div class="ficha"><h4>Teoría de la consciencia</h4><p>Determinadas plantas poseen una forma de consciencia que les permite percibir su entorno y reaccionar ante él.</p></div>
        <div class="ficha"><h4>Teoría de la supervivencia</h4><p>Estas respuestas son mecanismos de defensa y supervivencia, sin que exista una consciencia real.</p></div>
      </div>
      <p class="ojo">Una planta puede reaccionar ante un estímulo sin ser necesariamente consciente. Hay que diferenciar reacción, percepción, conciencia e inteligencia.</p>` },
    { t:'Mandrágora', h:`
      <div class="lado"><div><p>Planta mágica cuya raíz tiene aspecto humanoide, parecido al de un bebé.</p>
      <ul>
        <li>Cuando se extrae de la tierra, <strong>grita</strong>. Su grito puede resultar peligroso para quienes lo escuchan.</li>
        <li>Durante su crecimiento presenta comportamientos parecidos a los humanos. Al madurar, similares a los de un adolescente.</li>
        <li>Se utiliza en pociones con propiedades restauradoras, como la que cura la petrificación.</li>
      </ul></div>${dib('mandragora', 150, 'Una mandrágora que chilla')}</div>
      <p><em>¿Por qué parece tener consciencia?</em> Su grito al ser extraída podría interpretarse como una reacción al daño o como un mecanismo de defensa. Además, su comportamiento durante el crecimiento recuerda al de los seres humanos.</p>` },
    { t:'Sauce Boxeador', h:`
      <div class="lado"><div><p>Árbol mágico extremadamente agresivo que ataca mediante sus ramas.</p>
      <ul>
        <li>Reacciona violentamente ante quienes se acercan. Puede golpear y destruir objetos.</li>
        <li>Fue plantado en Hogwarts para proteger el acceso a un pasadizo secreto.</li>
      </ul></div>${dib('sauce', 172, 'El Sauce Boxeador')}</div>
      <p><em>¿Por qué parece tener consciencia?</em> No se limita a reaccionar como una planta normal, sino que cumple una función de protección. Su capacidad para defender un lugar sugiere cierto grado de percepción o comportamiento consciente.</p>` },
    { t:'Tentácula venenosa', h:`
      <div class="lado"><div><p>Planta mágica peligrosa que posee zarcillos móviles, espinas venenosas y una mordedura tóxica.</p>
      <ul>
        <li>Puede intentar atrapar o estrangular a quienes se acercan.</li>
        <li>Posee mecanismos de ataque y defensa.</li>
        <li>Es utilizada en las clases de Herbología de Hogwarts.</li>
      </ul></div>${dib('tentacula', 164, 'Una tentácula venenosa')}</div>
      <p><em>¿Por qué parece tener consciencia?</em> Mover los zarcillos hacia seres vivos y atraparlos puede parecer una conducta intencionada. Sin embargo, también podría tratarse de una reacción instintiva de captura o defensa.</p>` },
    { t:'Lazo del Diablo', h:`
      <div class="lado"><div><p>Planta formada por numerosos tallos y zarcillos que pueden atrapar a sus víctimas.</p>
      <ul>
        <li>Se enrolla alrededor de las personas y puede inmovilizar brazos y piernas. Cuanto más se lucha contra ella, más puede apretar.</li>
        <li>Prefiere los ambientes oscuros y húmedos. Reacciona ante la luz y el calor, alejándose de ellos.</li>
      </ul></div>${dib('lazo', 164, 'El Lazo del Diablo')}</div>
      <p><em>¿Por qué parece tener consciencia?</em> Atrapar a una persona y reaccionar a sus movimientos da la impresión de que percibe lo que sucede a su alrededor, pero no se confirma que tenga consciencia humana.</p>` },
    { t:'La malvadulce', h:`
      <div class="lado"><div><p>Es una planta que se utiliza en Herbología por sus propiedades y por su utilidad en determinadas preparaciones mágicas. Sus hojas activan las <strong>Pruebas de Merlín</strong>, por lo que es importante conocer su cultivo y mantenimiento.</p>
      <ul>
        <li><strong>Luz:</strong> mantener iluminación constante con Lumos Solem. Necesita luz para desarrollarse, a diferencia del díctamo.</li>
        <li><strong>Sustrato:</strong> necesita un buen sustrato para enraizar y crecer.</li>
        <li><strong>Riego:</strong> dos Aguamenti, sin encharcar. El exceso de humedad puede perjudicarla.</li>
        <li><strong>Mantenimiento:</strong> vigilar su estado y evitar tanto la falta como el exceso de agua.</li>
      </ul></div>${dib('malvadulce', 124, 'Una malvadulce en flor')}</div>` },
    { t:'Díctamo y malvadulce, comparados', h:`
      <table>
        <tr><th></th><th>Díctamo</th><th>Malvadulce</th></tr>
        <tr><td>Luz</td><td>Ninguna</td><td>Constante, con Lumos Solem</td></tr>
        <tr><td>Agua</td><td>2 Aguamenti</td><td>2 Aguamenti</td></tr>
      </table>` },
    { t:'Conclusión', h:`
      <ul>
        <li>Las plantas mágicas y las no mágicas son fundamentales en el mundo mágico. Las dos se usan en preparaciones por sus propiedades.</li>
        <li>Algunas plantas mágicas parecen tener consciencia, aunque también es posible que sus respuestas sean mecanismos de supervivencia.</li>
        <li>La Herbología requiere conocer las características de cada planta, sus necesidades de cultivo, sus propiedades y sus posibles peligros.</li>
      </ul>` },
    { t:'Ideas clave para estudiar', h:`
      <ul>
        <li>Las plantas mágicas pueden poseer habilidades sobrenaturales y mecanismos de defensa.</li>
        <li>Las plantas no mágicas también son útiles y pueden combinarse con las mágicas.</li>
        <li>Una reacción ante un estímulo no demuestra necesariamente consciencia.</li>
        <li>Algunas plantas presentan comportamientos complejos, como la mandrágora o el Sauce Boxeador.</li>
        <li>La malvadulce necesita un buen sustrato, luz con Lumos Solem y riego moderado.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué dos teorías hay sobre la conciencia?', 'La de la consciencia y la de la supervivencia.'],
      ['¿Qué cura la poción de mandrágora?', 'La petrificación.'],
      ['¿Para qué se plantó el Sauce Boxeador en Hogwarts?', 'Para proteger el acceso a un pasadizo secreto.'],
      ['¿Qué ahuyenta al lazo del Diablo?', 'La luz y el calor.'],
      ['¿Qué activan las hojas de malvadulce?', 'Las Pruebas de Merlín.'],
      ['¿Qué permite la branquialga?', 'Respirar bajo el agua durante un tiempo.']
    ]) }
  ] });
