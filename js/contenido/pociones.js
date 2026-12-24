/* Pociones. */

asignatura({ id:'pociones', breve:'Poc', nombre:'Pociones', color:'#5f2a66' });

leccion('pociones', {
  n:1, titulo:'El arte de preparar pociones',
  cierre:'campanillas',
  temas:[
    { t:'¿Qué es una poción?', h:`
      <div class="lado"><p>Una mezcla de ingredientes mágicos y no mágicos que produce un efecto determinado. Hay que entender <mark>qué aporta cada ingrediente</mark>: una receta aprendida de memoria no sirve de nada si algo se tuerce.</p>${dib('caldero-fuego', 230, 'Un caldero de cobre humeante sobre el fuego')}</div>
      <p>Toda poción tiene tres partes:</p>
      <ul>
        <li><strong>Base.</strong> El líquido donde se mezcla todo, casi siempre agua.</li>
        <li><strong>Ingredientes activos.</strong> Los que producen el efecto.</li>
        <li><strong>Ingredientes de apoyo.</strong> Espesan, conservan, suavizan el sabor o evitan que los activos reaccionen demasiado deprisa.</li>
      </ul>` },
    { t:'¿Podría prepararla un muggle?', mas:true, h:`
      <p>No. Aunque tuviera la receta y todos los ingredientes, le saldría una sopa repugnante. En algún momento hay que usar la varita, y es la <strong>energía mágica</strong> la que convierte la mezcla en poción.</p>` },
    { t:'Al caldero', h:`
      <div class="lado inv"><p>Según la receta, la preparación puede durar desde 20 minutos hasta más de un día y exigir hasta <strong>tres cambios de temperatura</strong>. Respetar los tiempos y dejar enfriar antes de embotellar.</p>${dib('frascos', 122, 'Tres frascos de colores')}</div>
      <p>Los cambios de temperatura no son un capricho. Cada uno tiene su motivo:</p>
      <ul>
        <li><strong>Subir el fuego</strong> disuelve lo que en frío no se disuelve y acelera las reacciones.</li>
        <li><strong>Bajarlo</strong> protege los ingredientes delicados, como las hojas y las flores, que se estropean si hierven.</li>
        <li><strong>Retirarlo</strong> frena la reacción antes de que vaya demasiado lejos.</li>
      </ul>` },
    { t:'¿Qué hay que saber?', h:`
      ${con('ic-hoja', 66, '<p><strong>Herbología.</strong> Reconocer las plantas, sus propiedades y cómo recolectarlas.</p>')}
      ${con('ic-pata', 66, '<p><strong>Cuidado de Criaturas Mágicas.</strong> Conocer el origen de ingredientes como el bezoar.</p>')}
      ${con('ic-matraz', 66, '<p><strong>Química.</strong> Estudiar proporciones, reacciones y cambios.</p>')}` },
    { t:'Los tres reinos de ingredientes', mas:true, h:`
      ${con('ing-plantas', 128, '<p><strong>Vegetales.</strong> Hojas, raíces, flores y semillas. Ajenjo, ortiga seca, asfódelo, lavanda, díctamo. Son los más usados y los que antes se estropean.</p>')}
      ${con('ing-animales', 128, '<p><strong>Animales.</strong> Púas de puercoespín, colmillos de serpiente, babosas cornudas, bezoar. Muchos se trituran o se cuecen antes de usarlos.</p>')}
      ${con('ing-minerales', 128, '<p><strong>Minerales.</strong> Piedra lunar, azufre, cristales. Se muelen muy finos, duran casi para siempre y tardan más en disolverse.</p>')}
      <p class="ojo">El bezoar es una piedra que se forma en el estómago de la cabra. Es antídoto contra la mayoría de los venenos, aunque no contra todos.</p>` },
    { t:'Posibles efectos', h:`
      <p>Aliviar dolores, aumentar la energía, cambiar el aspecto, causar hinchazón, favorecer el sueño o alterar el ánimo. Un error puede <strong>provocar una intoxicación</strong>.</p>
      <p>El efecto depende de cuatro cosas: la <strong>receta</strong>, la <strong>cantidad</strong> que se toma, el <strong>estado</strong> de la poción (recién hecha o pasada) y la <strong>persona</strong> que la bebe.</p>
      <p class="ojo">La dosis hace el veneno: una poción curativa en exceso también intoxica.</p>` },
    { t:'Pociones que conviene conocer', mas:true, h:`
      <table>
        <tr><th>Poción</th><th>Para qué sirve</th><th>Cómo reconocerla</th></tr>
        <tr><td>Cura para forúnculos</td><td>Quita granos y forúnculos</td><td>De las primeras que se aprenden</td></tr>
        <tr><td>Pimentónica</td><td>Resfriados</td><td>Sale humo por las orejas</td></tr>
        <tr><td>Crecehuesos</td><td>Regenera huesos</td><td>Quema al bajar y tarda una noche</td></tr>
        <tr><td>Filtro de Paz</td><td>Calma la ansiedad</td><td>Vapor plateado</td></tr>
        <tr><td>Filtro de Muertos en Vida</td><td>Sueño profundísimo</td><td>Lleva asfódelo y ajenjo</td></tr>
        <tr><td>Multijugos</td><td>Tomar el aspecto de otra persona durante una hora</td><td>Tarda un mes en hacerse</td></tr>
        <tr><td>Veritaserum</td><td>Obliga a decir la verdad</td><td>Sin color ni olor. Bastan tres gotas</td></tr>
        <tr><td>Felix Felicis</td><td>Suerte durante unas horas</td><td>Dorada. Seis meses de preparación</td></tr>
        <tr><td>Amortentia</td><td>Provoca obsesión, no amor</td><td>Brillo de nácar. A cada uno le huele a lo que más le gusta</td></tr>
      </table>` },
    { t:'Seguridad en el aula', h:`
      <p class="sub">Antes de tocar los ingredientes</p>
      <div class="lado"><ul>
        <li>Esperar <strong>todas las instrucciones</strong> de la profesora, aunque ya se conozca la receta. Cada práctica tiene sus riesgos.</li>
        <li>Cubrir la piel, llevar gafas y zapatos cerrados. Recoger el pelo, quitarse los accesorios y evitar las mangas sueltas.</li>
      </ul>${dib('gafas', 176, 'Gafas protectoras de latón y cuero')}</div>
      <p class="sub">Durante la práctica</p>
      <ul>
        <li>No inclinarse sobre el caldero. Para oler, acercar el vapor con la mano.</li>
        <li>No probar nada, ni siquiera algo que parezca inofensivo.</li>
        <li>No dejar el fuego solo ni un momento.</li>
        <li>No devolver al bote lo que sobra: puede haberse contaminado.</li>
        <li>Lavarse las manos al terminar, aunque se hayan llevado guantes.</li>
      </ul>` },
    { t:'Regla de oro', h:`
      <div class="lado"><p><strong>¡Nada de improvisar!</strong> Medir cada ingrediente, controlar el fuego y contar las vueltas en el sentido indicado. Un fallo puede estropear la poción o provocar una explosión.</p>${dib('reloj-arena', 84, 'Un reloj de arena')}</div>` },
    { t:'Un ejemplo de por qué importa el orden', mas:true, h:`
      <p>La cura para forúnculos lleva ortigas secas, colmillos de serpiente triturados, babosas cornudas cocidas y púas de puercoespín. Las púas se añaden <mark>después de retirar el caldero del fuego</mark>.</p>
      <p>Si se echan antes, la mezcla se vuelve corrosiva, funde el caldero y levanta forúnculos en la piel de quien esté cerca. Mismos ingredientes, mismas cantidades y resultado contrario.</p>` },
    { t:'En caso de accidente', h:`
      <div class="lado"><p>Conservar la calma, alejarse del peligro y explicar a la profesora lo ocurrido. Seguir sus indicaciones y acudir a la enfermería si hace falta.</p>${dib('bezoar', 206, 'Un bezoar en su cofre de terciopelo')}</div>` },
    { t:'Primeros pasos según el accidente', mas:true, h:`
      <table>
        <tr><th>Qué ha pasado</th><th>Qué hacer primero</th></tr>
        <tr><td>Salpicadura en la piel</td><td>Agua fría abundante y quitar la ropa manchada</td></tr>
        <tr><td>Salpicadura en los ojos</td><td>Agua sin frotar y enfermería enseguida</td></tr>
        <tr><td>Vapores</td><td>Salir a un sitio ventilado y cubrir el caldero solo si es seguro</td></tr>
        <tr><td>Alguien la ha bebido</td><td>No provocar el vómito. Guardar el frasco para saber qué era</td></tr>
        <tr><td>El caldero se derrite</td><td>Apartarse y subir los pies del suelo</td></tr>
        <tr><td>Fuego fuera del caldero</td><td>Alejarse y avisar. Con aceites, nunca agua</td></tr>
      </table>
      <p>Lo más útil para quien cure es saber <strong>qué poción era, cuánto hace y qué cantidad</strong>.</p>` },
    { t:'Los muggles', h:`
      <p>Las reacciones van de leves a mortales. Según una teoría, la larga separación entre ambos mundos redujo su <strong>tolerancia a la magia</strong>.</p>
      <p>Por eso nunca se da una poción a un muggle, aunque sea de las suaves y con buena intención. No se puede saber cómo va a reaccionar.</p>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Si alguien está en peligro y la zona sigue siendo peligrosa, no hay que correr hacia él: se pide ayuda desde un lugar seguro.</li>
        <li>Leer la receta entera antes de encender el fuego.</li>
        <li>Frasco sin etiqueta, frasco que no se toca.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué es una poción?', 'Una mezcla de ingredientes mágicos y no mágicos que produce un efecto determinado.'],
      ['¿Qué tres materias ayudan en Pociones?', 'Herbología, Cuidado de Criaturas Mágicas y Química.'],
      ['¿Cuántos cambios de temperatura puede llevar una receta?', 'Hasta tres.'],
      ['¿Cuál es la regla de oro?', 'Nada de improvisar.'],
      ['¿Qué se hace antes de embotellar?', 'Dejar enfriar.'],
      ['¿Por qué los muggles toleran peor las pociones?', 'Según una teoría, por la larga separación entre ambos mundos.']
    ]) }
  ] });

leccion('pociones', {
  n:2, titulo:'La materia en el caldero',
  cierre:'lavanda', adornos:['caldero-vapor'],
  temas:[
    { t:'De qué está hecho todo', mas:true, h:`
      <div class="lado"><p>Para entender qué pasa dentro del caldero hay que empezar por lo más pequeño:</p>${dib('molecula-lupa', 104, 'Una molécula vista con lupa')}</div>
      <ul>
        <li><strong>Átomo.</strong> La pieza más pequeña de un elemento, como el oxígeno o el oro.</li>
        <li><strong>Molécula.</strong> Varios átomos unidos.</li>
        <li><strong>Elemento.</strong> Sustancia con un solo tipo de átomo. El azufre y la plata son elementos.</li>
        <li><strong>Compuesto.</strong> Sustancia con átomos distintos unidos entre sí. El agua lo es.</li>
        <li><strong>Mezcla.</strong> Varias sustancias juntas, pero no unidas. Casi todo lo que hay en un caldero es una mezcla.</li>
      </ul>` },
    { t:'Mezclas', h:`
      <div class="lado"><div><p>Al combinar dos o más sustancias, sus componentes conservan sus propiedades químicas si no reaccionan entre sí.</p>
      <ul>
        <li><strong>Heterogénea.</strong> Se distinguen sus componentes, como en una mezcla de frutas.</li>
        <li><strong>Homogénea.</strong> A simple vista no se distingue la sal disuelta en agua, pero sigue ahí.</li>
      </ul></div>${dib('copa-capas', 150, 'Una copa con capas de colores y frutas')}</div>
      <p>Al dejar reposar una poción, se pueden ver partículas o capas de distinto color según los ingredientes y su densidad.</p>` },
    { t:'Cómo separar una mezcla', mas:true, h:`
      <p>Como los componentes de una mezcla no están unidos, se pueden volver a separar. El método depende de en qué se diferencian:</p>
      <div class="lado"><ul>
        <li><strong>Decantar.</strong> Dejar reposar y verter la capa de arriba. Sirve para aceite y agua.</li>
        <li><strong>Filtrar.</strong> Pasar por papel o tela para quedarse con los restos sólidos, como las hojas de una infusión.</li>
        <li><strong>Evaporar.</strong> Calentar hasta que se va el líquido y queda el sólido. Así se recupera la sal del agua.</li>
        <li><strong>Destilar.</strong> Hervir, recoger el vapor y enfriarlo. Se obtiene el líquido puro.</li>
      </ul><div class="pila">${dib('filtro', 104, 'Un embudo con papel de filtro')}${dib('alambique', 140, 'Un alambique de cobre')}</div></div>` },
    { t:'Densidad: por qué se forman capas', mas:true, h:`
      <div class="lado"><div><p>La densidad dice cuánta masa cabe en un mismo espacio. Lo menos denso flota y lo más denso se hunde.</p>
      <p class="ecuacion">densidad = <span class="q"><span>masa</span><span>volumen</span></span></p></div>${dib('aceite-agua', 112, 'Un vaso con una capa de aceite sobre el agua')}</div>
      <table>
        <tr><th>Sustancia</th><th>Densidad (g/ml)</th><th>En agua…</th></tr>
        <tr><td>Alcohol</td><td>0,79</td><td>Se mezcla con ella</td></tr>
        <tr><td>Aceite</td><td>0,92</td><td>Flota</td></tr>
        <tr><td>Agua</td><td>1,00</td><td>Es la referencia</td></tr>
        <tr><td>Miel</td><td>1,40</td><td>Se va al fondo</td></tr>
        <tr><td>Mercurio</td><td>13,50</td><td>Se hunde de golpe</td></tr>
      </table>
      <p>Si una poción que debía ser uniforme se separa en capas, falta remover o se ha saltado un ingrediente que las une.</p>` },
    { t:'Compuestos', h:`
      <div class="lado"><p>Dos o más elementos unidos por enlaces químicos en proporciones definidas. El agua (H<sub>2</sub>O) es un compuesto.</p>${dib('jarra', 176, 'Una jarra de agua con hielo')}</div>
      <p>H<sub>2</sub>O quiere decir dos átomos de hidrógeno por cada uno de oxígeno, siempre. Si cambia la proporción, es otra sustancia: con un oxígeno más, H<sub>2</sub>O<sub>2</sub>, ya no es agua sino agua oxigenada.</p>
      <table>
        <tr><th></th><th>Mezcla</th><th>Compuesto</th></tr>
        <tr><td>Proporción</td><td>La que se quiera</td><td>Fija</td></tr>
        <tr><td>Propiedades</td><td>Cada parte conserva las suyas</td><td>Tiene las suyas propias</td></tr>
        <tr><td>Para separarlo</td><td>Filtrar, decantar, destilar</td><td>Hace falta una reacción</td></tr>
      </table>` },
    { t:'Disoluciones', h:`
      <div class="lado"><div><p>Son mezclas homogéneas. También pueden ser gaseosas.</p>
      <ul>
        <li><strong>Soluto.</strong> Sustancia que se disuelve. Suele estar en menor cantidad. En nuestro ejemplo, la sal.</li>
        <li><strong>Disolvente.</strong> Disuelve el soluto y suele estar en mayor cantidad. En la poción suele ser la base líquida. En el ejemplo, el agua.</li>
      </ul></div>${dib('vaso-gota', 124, 'Un vaso donde se disuelve la sal')}</div>` },
    { t:'Cómo disolver mejor', mas:true, h:`
      <p>Hay un límite de soluto que cabe en el disolvente. Según lo cerca que se esté de él, la disolución es:</p>
      <ul>
        <li><strong>Diluida:</strong> lleva poco soluto.</li>
        <li><strong>Concentrada:</strong> lleva mucho.</li>
        <li><strong>Saturada:</strong> ya no admite más. Lo que se añada se queda en el fondo.</li>
      </ul>
      <p>Para que un ingrediente se disuelva antes:</p>
      <ul>
        <li><strong>Triturarlo</strong> con el mortero: los trozos pequeños se disuelven más deprisa.</li>
        <li><strong>Remover</strong>, para que llegue disolvente nuevo a cada grano.</li>
        <li><strong>Calentar</strong>, porque el agua caliente suele admitir más sólido. Con los gases pasa lo contrario.</li>
      </ul>` },
    { t:'Los tres estados de la materia', mas:true, h:`
      <figure>${dib('estados', 330, 'Tres frascos: partículas apretadas, sueltas y muy separadas')}<figcaption>Sólido, líquido y gas, vistos por dentro</figcaption></figure>
      <table>
        <tr><th>Estado</th><th>Partículas</th><th>Forma</th><th>Volumen</th></tr>
        <tr><td>Sólido</td><td>Juntas y ordenadas</td><td>Fija</td><td>Fijo</td></tr>
        <tr><td>Líquido</td><td>Juntas pero sueltas</td><td>La del recipiente</td><td>Fijo</td></tr>
        <tr><td>Gas</td><td>Muy separadas</td><td>La del recipiente</td><td>Ocupa todo el que haya</td></tr>
      </table>` },
    { t:'Cambios de estado', h:`
      <div class="lado"><ul>
        <li><strong>Fusión.</strong> De sólido a líquido. El hielo se derrite.</li>
        <li><strong>Solidificación.</strong> De líquido a sólido. El agua se congela.</li>
        <li><strong>Vaporización.</strong> De líquido a gas, por evaporación o ebullición.</li>
        <li><strong>Condensación.</strong> De gas a líquido. El vapor forma gotas.</li>
        <li><strong>Sublimación.</strong> De sólido a gas sin pasar por líquido.</li>
        <li><strong>Deposición.</strong> De gas a sólido sin pasar por líquido.</li>
      </ul><div class="pila">${dib('hielo', 138, 'Cubitos de hielo')}${dib('gotas', 72, 'Gotas de agua')}</div></div>` },
    { t:'Temperaturas que hay que saberse', mas:true, h:`
      <div class="lado"><ul>
        <li>El agua se congela a <strong>0&nbsp;°C</strong> y hierve a <strong>100&nbsp;°C</strong>, al nivel del mar. En una montaña hierve antes.</li>
        <li><strong>Evaporación:</strong> solo en la superficie y a cualquier temperatura.</li>
        <li><strong>Ebullición:</strong> en todo el líquido, con burbujas y a una temperatura concreta.</li>
        <li>Mientras algo cambia de estado, <mark>su temperatura no sube</mark>, por mucho fuego que se le dé. El calor se gasta en el cambio.</li>
      </ul>${dib('termometro', 118, 'Un termómetro apoyado en un cazo de cobre')}</div>
      <p>Por eso avivar el fuego de una poción que ya hierve no la calienta más: solo hace que se evapore antes y quede demasiado concentrada.</p>` },
    { t:'Reacciones químicas', mas:true, h:`
      <div class="lado"><div><p>Hay reacción cuando unas sustancias se convierten en otras distintas. Derretir hielo no lo es, porque sigue siendo agua. Quemar madera sí. Se nota por estas señales:</p>
      <ul>
        <li>Cambia el color o el olor.</li>
        <li>Salen burbujas sin que hierva.</li>
        <li>Se calienta o se enfría sola.</li>
        <li>Aparece un sólido en el fondo, llamado <strong>precipitado</strong>.</li>
      </ul></div>${dib('reaccion', 130, 'Un matraz donde burbujea una reacción')}</div>
      <ul>
        <li><strong>Exotérmica:</strong> desprende calor. Son las peligrosas si se echa todo de golpe.</li>
        <li><strong>Endotérmica:</strong> absorbe calor y enfría el caldero.</li>
        <li><strong>Catalizador:</strong> acelera la reacción y no se gasta.</li>
      </ul>
      <p class="ojo">La masa no se crea ni se destruye: lo que falta en el caldero se ha ido en forma de vapor.</p>` },
    { t:'Cuatro claves para preparar una poción', h:`
      <div class="lado"><ol class="junto">
        <li><strong>Ingredientes.</strong> Escoger los adecuados.</li>
        <li><strong>Orden.</strong> Añadirlos en la secuencia precisa para que reaccionen como esperamos.</li>
        <li><strong>Energía térmica.</strong> Regular el fuego para alcanzar y mantener la temperatura indicada.</li>
        <li><strong>Energía mágica.</strong> Guiar reacciones complejas que no ocurrirían por sí solas.</li>
      </ol>${dib('varita-caldero', 178, 'Una varita que guía el caldero')}</div>
      <p>Las tres primeras valen para cualquier cocina o laboratorio muggle. La cuarta es la que convierte la mezcla en una poción.</p>` },
    { t:'Repaso', h:repaso([
      ['¿En qué se diferencian una mezcla heterogénea y una homogénea?', 'En la heterogénea se distinguen los componentes y en la homogénea no.'],
      ['¿Es el agua una mezcla o un compuesto?', 'Un compuesto: H₂O, siempre en la misma proporción.'],
      ['En agua con sal, ¿cuál es el soluto?', 'La sal. El agua es el disolvente.'],
      ['¿Cómo se llama pasar de sólido a gas sin ser líquido?', 'Sublimación. Lo contrario es la deposición.'],
      ['¿Y de gas a líquido?', 'Condensación.'],
      ['¿Cuáles son las cuatro claves de una poción?', 'Ingredientes, orden, energía térmica y energía mágica.']
    ]) }
  ] });

leccion('pociones', {
  n:3, titulo:'Herramientas y elaboración de pociones',
  cierre:'varita-caldero', adornos:['tarro'],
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
    { t:'Cómo elegir caldero', mas:true, h:`
      <table>
        <tr><th>Material</th><th>Aguanta hasta</th><th>Lo mejor</th><th>Cuidado con…</th></tr>
        <tr><td>Peltre</td><td>Unos 200&nbsp;°C</td><td>Barato y lento: da tiempo a corregir</td><td>Funde pronto</td></tr>
        <tr><td>Latón</td><td>982&nbsp;°C</td><td>Rápido y duradero</td><td>Quemado suelta zinc</td></tr>
        <tr><td>Cobre</td><td>1085&nbsp;°C</td><td>Reparte muy bien el calor</td><td>Hay que limpiarlo a fondo</td></tr>
        <tr><td>Plata</td><td>962&nbsp;°C</td><td>Plantas nocturnas</td><td>Depende de la fase lunar</td></tr>
        <tr><td>Oro</td><td>1064&nbsp;°C</td><td>Resiste los ácidos</td><td>El precio</td></tr>
      </table>
      <ul>
        <li><strong>Para aprender,</strong> peltre del n.º 2, que es el que se pide en Hogwarts.</li>
        <li><strong>Si solo se puede tener uno más,</strong> cobre: es el más versátil.</li>
        <li><strong>Señal de alarma:</strong> una llama verde azulada bajo un caldero de latón. Se está quemando y el zinc estropea la mezcla.</li>
      </ul>` },
    { t:'Herramientas y materiales necesarios', h:`
      <div class="lado"><ul>
        <li><strong>Balanza:</strong> para pesar los ingredientes.</li>
        <li><strong>Vaso medidor:</strong> para calcular cantidades.</li>
        <li><strong>Regla:</strong> para medir raíces y tallos.</li>
        <li><strong>Cuchillo y tabla:</strong> para preparar ingredientes.</li>
        <li><strong>Mortero:</strong> para triturar.</li>
        <li><strong>Cuchara de madera:</strong> para mezclar.</li>
        <li><strong>Varita:</strong> para realizar ciertas acciones.</li>
        <li><strong>Reloj:</strong> para controlar el tiempo. Con la práctica, a ojo.</li>
      </ul><div class="pila">${dib('balanza', 142, 'Una balanza')}${dib('mortero-gris', 116, 'Un mortero')}</div></div>
      <div class="lado"><p>También es imprescindible el uso de <strong>guantes de piel de dragón</strong> y <strong>gafas protectoras</strong>.</p>${dib('gafas-guantes', 200, 'Gafas y guantes')}</div>` },
    { t:'Preparar los ingredientes', mas:true, h:`
      <div class="lado"><p>La forma de cortar cambia la poción: cuanto más pequeño es el trozo, más rápido suelta lo que lleva dentro.</p>${dib('tabla-cuchillo', 168, 'Una tabla con un cuchillo y raíces cortadas')}</div>
      <table>
        <tr><th>Técnica</th><th>Cómo</th><th>Para qué</th></tr>
        <tr><td>Picar</td><td>Trozos pequeños e irregulares</td><td>Hojas y tallos</td></tr>
        <tr><td>Laminar</td><td>Rodajas finas e iguales</td><td>Raíces</td></tr>
        <tr><td>Triturar</td><td>Con mortero, hasta hacer polvo</td><td>Semillas, minerales, colmillos</td></tr>
        <tr><td>Machacar</td><td>Aplastar con el lado del cuchillo</td><td>Sacar más jugo que cortando</td></tr>
        <tr><td>Exprimir</td><td>Con la mano o en un paño</td><td>Zumos y mucosidades</td></tr>
        <tr><td>Cocer aparte</td><td>En otro recipiente</td><td>Babosas y otras partes duras</td></tr>
      </table>
      <p>Lo que se oxida al aire, como muchas raíces, se corta justo antes de usarlo.</p>` },
    { t:'Medidas y cantidades', h:`
      <div class="lado"><div><p>Las recetas indican las cantidades exactas. Ejemplo: una medida de mucosidad = 40 ml.</p>
      <ul class="junto"><li>1 medida = 40 ml</li><li>2 medidas = 80 ml</li><li>3 medidas = 120 ml</li></ul>
      <p>Para calcular cualquier otra, <strong>medidas × 40</strong>. Media medida son 20 ml y cinco medidas, 200 ml.</p></div>${dib('vaso-medidor', 104, 'Un vaso medidor')}</div>
      <p class="ojo">Es importante respetar las cantidades, ya que un exceso o una falta puede alterar el resultado.</p>` },
    { t:'Cómo medir sin equivocarse', mas:true, h:`
      <ul>
        <li><strong>Líquidos.</strong> Vaso en la mesa y ojos a la altura de la marca. La superficie se curva hacia abajo junto al cristal: se lee en la parte más baja de esa curva.</li>
        <li><strong>Sólidos.</strong> Pesar primero el plato vacío y descontarlo. Los polvos nunca van directamente sobre la balanza.</li>
        <li><strong>Gotas.</strong> Con cuentagotas en vertical, contando en voz alta.</li>
        <li><strong>Si se duplica la receta,</strong> se duplican todos los ingredientes, pero no el tiempo de cocción.</li>
      </ul>` },
    { t:'Elaboración de una poción', h:`
      <div class="lado"><p><strong>Paso 1. Preparar los ingredientes.</strong> Comprobar que todos estén disponibles y preparar aquellos que necesiten ser cortados, triturados o medidos. Algunos deben prepararse justo antes.</p>${dib('caldero-lena', 126, 'Un caldero sobre la leña')}</div>
      <p><strong>Paso 2. Calentar el caldero.</strong> Seguir las indicaciones de la receta y tener en cuenta el material del caldero.</p>
      <p><strong>Paso 3. Añadir los ingredientes.</strong> Incorporar cada ingrediente en el orden y en el momento exacto. No añadirlos todos de golpe.</p>
      <div class="lado"><p><strong>Paso 4. Remover la mezcla.</strong> Con la varita, el número de veces indicado en la receta. Lento y constante.</p>${dib('varita-fina', 96, 'Una varita')}</div>
      <p><strong>Paso 5. Controlar el tiempo.</strong> Respetar los tiempos de preparación y reposo.</p>
      <div class="dos"><div class="ficha"><p><strong>EBT:</strong> tiempo estimado de elaboración, sin contar el reposo.</p></div><div class="ficha"><p><strong>TBT:</strong> tiempo total, incluyendo el reposo.</p></div></div>
      <p class="ojo">Ejemplo: 45 minutos al fuego y 2 horas de reposo. EBT = 45 minutos. TBT = 2 horas y 45 minutos.</p>` },
    { t:'El arte de remover', mas:true, h:`
      <ul>
        <li><strong>Sentido horario:</strong> el de las agujas del reloj. Es el habitual si la receta no dice nada.</li>
        <li><strong>Sentido antihorario:</strong> al contrario. Muchas recetas lo piden en un momento concreto, y saltárselo cambia el resultado.</li>
        <li>Una vuelta se cuenta al pasar otra vez por el punto de partida.</li>
        <li>Si se pierde la cuenta, <strong>no se inventa</strong>: se pregunta.</li>
        <li>Remover deprisa mete aire y hace espuma. También puede salpicar.</li>
      </ul>` },
    { t:'Cómo va la poción', mas:true, h:`
      <table>
        <tr><th>Lo que se ve</th><th>Lo que suele significar</th></tr>
        <tr><td>Color distinto al de la receta</td><td>Falta un ingrediente o va fuera de orden</td></tr>
        <tr><td>Grumos</td><td>Se añadió de golpe o sin triturar</td></tr>
        <tr><td>Se pega al fondo</td><td>Demasiado fuego o poco remover</td></tr>
        <tr><td>Demasiado espesa</td><td>Se ha evaporado agua</td></tr>
        <tr><td>Demasiado líquida</td><td>Falta tiempo</td></tr>
        <tr><td>Olor a quemado o burbujas violentas</td><td>Retirar del fuego y avisar</td></tr>
      </table>` },
    { t:'Embotellado y conservación', h:`
      <div class="lado"><p>Una vez terminada la poción, se embotella en un tarro de cristal, con un embudo o un hechizo de succión. Puede ser transparente o tintado, según la necesidad. Si la receta lo requiere, dejar reposar.</p>${dib('embudo-frasco', 96, 'Un embudo sobre un frasco')}</div>
      <ul>
        <li><strong>Cristal tintado</strong> para las que se estropean con la luz.</li>
        <li><strong>Frasco limpio y seco.</strong> Una gota de otra poción basta para echarla a perder.</li>
        <li><strong>Nunca en caliente:</strong> el cristal puede estallar y el tapón saltar.</li>
        <li><strong>Dejar un dedo de aire</strong> bajo el tapón.</li>
        <li><strong>Guardar</strong> en un sitio fresco, seco y oscuro, lejos del fuego.</li>
      </ul>
      <p>Una poción pasada suele cambiar de color, formar posos o soltar gas al abrirla. En ese caso no se prueba: se tira como indique la profesora.</p>` },
    { t:'Limpieza y organización', h:`
      <div class="lado"><div><p>Después de cada elaboración:</p><ul class="junto">
        <li>Limpiar el caldero con un producto especial.</li>
        <li>Lavar y guardar las herramientas.</li>
        <li>Ordenar la mesa y los ingredientes.</li>
        <li>Mantener separados los que puedan reaccionar.</li>
        <li>Comprobar que no queden restos.</li>
      </ul></div>${dib('trapo', 128, 'Un paño de limpieza')}</div>
      <p>Los restos no se mezclan ni se tiran por el desagüe: dos sobrantes inofensivos pueden dejar de serlo al juntarse.</p>` },
    { t:'Etiquetado de las pociones', h:`
      <div class="lado"><div><p>Todas las pociones deben etiquetarse con:</p><ul class="junto">
        <li>Nombre de la poción</li><li>Efectos y propiedades</li><li>Ingredientes</li><li>Fecha de elaboración</li><li>Fecha de caducidad</li><li>Cómo se usa</li><li>Alergias o advertencias</li>
      </ul></div>${dib('frasco-leon', 112, 'Un frasco con el león de Gryffindor en la etiqueta')}</div>
      <div class="ficha"><h4>Ejemplo de etiqueta</h4><p><strong>Cura para forúnculos.</strong> Elimina granos y forúnculos. Ortiga seca, colmillo de serpiente, babosa cornuda y púa de puercoespín. Hecha el 3 de octubre, caduca el 3 de abril. Dos gotas sobre la zona, una vez al día. Solo para la piel: no beber.</p></div>` },
    { t:'Lista antes de empezar', mas:true, mano:true, h:`
      <ul>
        <li>Receta leída entera, dos veces.</li>
        <li>Guantes, gafas y pelo recogido.</li>
        <li>Caldero limpio y del material adecuado.</li>
        <li>Ingredientes medidos y en fila, por orden de uso.</li>
        <li>Reloj a la vista.</li>
        <li>Frasco y etiqueta preparados.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué caldero se usa para empezar y por qué?', 'El de peltre: se calienta despacio y permite corregir errores.'],
      ['¿Por qué es ilegal el de caparazón de cangrejo de fuego?', 'Porque es un animal protegido.'],
      ['¿Cuántos mililitros son cuatro medidas?', '160 ml.'],
      ['¿En qué se diferencian EBT y TBT?', 'El TBT incluye el reposo y el EBT no.'],
      ['Una poción lleva 30 minutos y reposa una hora. ¿TBT?', 'Una hora y media.'],
      ['Di cuatro datos de una etiqueta.', 'Por ejemplo: nombre, efectos, ingredientes y fecha de caducidad.']
    ]) }
  ] });
