/* Pociones. */

asignatura({ id:'pociones', breve:'Poc', nombre:'Pociones', color:'#5f2a66' });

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
      <p>Si alguien está en peligro y la zona sigue siendo peligrosa, no hay que correr hacia él: se pide ayuda desde un <strong>lugar seguro</strong>.</p>` },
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
      </ul><div class="pila">${dib('hielo', 138, 'Cubitos de hielo')}${dib('gotas', 72, 'Gotas de agua')}</div></div>
      <figure>${dib('estados', 200, 'Tres frascos: un sólido, un líquido y un gas')}<figcaption>Sólido, líquido y gas</figcaption></figure>` },
    { t:'Cuatro claves para preparar una poción', h:`
      <div class="lado"><ol class="junto">
        <li><strong>Ingredientes.</strong> Escoger los adecuados.</li>
        <li><strong>Orden.</strong> Añadirlos en la secuencia precisa para que reaccionen como esperamos.</li>
        <li><strong>Energía térmica.</strong> Regular el fuego para alcanzar y mantener la temperatura indicada.</li>
        <li><strong>Energía mágica.</strong> Guiar reacciones complejas que no ocurrirían por sí solas.</li>
      </ol>${dib('varita-caldero', 178, 'Una varita que guía el caldero')}</div>` },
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
      <div class="lado"><p><strong>Paso 1. Preparar los ingredientes.</strong> Comprobar que todos estén disponibles y preparar aquellos que necesiten ser cortados, triturados o medidos. Algunos deben prepararse justo antes.</p>${dib('tabla-cuchillo', 126, 'Una tabla con un cuchillo y una raíz cortada')}</div>
      <div class="lado"><p><strong>Paso 2. Calentar el caldero.</strong> Seguir las indicaciones de la receta y tener en cuenta el material del caldero.</p>${dib('caldero-lena', 104, 'Un caldero sobre la leña')}</div>
      <p><strong>Paso 3. Añadir los ingredientes.</strong> Incorporar cada ingrediente en el orden y en el momento exacto. No añadirlos todos de golpe.</p>
      <div class="lado"><p><strong>Paso 4. Remover la mezcla.</strong> Con la varita, el número de veces indicado en la receta. Lento y constante.</p>${dib('varita-fina', 96, 'Una varita')}</div>
      <p><strong>Paso 5. Controlar el tiempo.</strong> Respetar los tiempos de preparación y reposo.</p>
      <div class="dos"><div class="ficha"><p><strong>EBT:</strong> tiempo estimado de elaboración, sin contar el reposo.</p></div><div class="ficha"><p><strong>TBT:</strong> tiempo total, incluyendo el reposo.</p></div></div>` },
    { t:'Embotellado y conservación', h:`
      <div class="lado"><p>Una vez terminada la poción, se embotella en un tarro de cristal, con un embudo o un hechizo de succión. Puede ser transparente o tintado, según la necesidad. Si la receta lo requiere, dejar reposar.</p>${dib('embudo-frasco', 96, 'Un embudo sobre un frasco')}</div>` },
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
      </ul></div>${dib('frasco-leon', 112, 'Un frasco con el león de Gryffindor en la etiqueta')}</div>` },
    { t:'Repaso', h:repaso([
      ['¿Qué caldero permite corregir errores?', 'El de peltre, porque se calienta lentamente.'],
      ['¿Por qué es ilegal el de caparazón de cangrejo de fuego?', 'Porque es un animal protegido.'],
      ['¿Cuántos mililitros son cuatro medidas?', '160 ml.'],
      ['¿En qué se diferencian EBT y TBT?', 'El TBT incluye el reposo y el EBT no.'],
      ['Una poción lleva 30 minutos y reposa una hora. ¿TBT?', 'Una hora y media.'],
      ['Di cuatro datos de una etiqueta.', 'Por ejemplo: nombre, efectos, ingredientes y fecha de caducidad.']
    ]) }
  ] });
