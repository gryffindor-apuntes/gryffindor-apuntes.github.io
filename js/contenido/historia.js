/* Historia de la Magia. */

asignatura({ id:'historia', breve:'Hist', nombre:'Historia de la Magia', corto:'Historia', color:'#6b4427' });

leccion('historia', {
  n:1, titulo:'Teorías del origen de la magia',
  cierre:'h-relatos',
  temas:[
    { t:'El gran enigma', h:`
      <p>El origen real de la magia es desconocido; sin historiadores de la época, existen tres teorías principales para intentar explicar su desarrollo.</p>` },
    { t:'1. Teoría de la magia espontánea (magia natural)', h:`
      <div class="lado"><p>Establece que la energía es algo natural en nosotros, sin necesidad de conocimiento previo. Sustentada en la magia involuntaria de niños ante choques emocionales.</p>${dib('magia-ninos', 230, 'Dos niños a los que se les escapa la magia')}</div>
      ${critica('No explica por qué los muggles no tienen magia si también son humanos.')}` },
    { t:'2. Teoría de la migración (los nómadas)', h:`
      <div class="lado"><p>Desarrollada por regiones geográficas. Las comunidades nómadas se expandieron, compartiendo técnicas, pociones, plantas y criaturas desconocidas al encontrarse.</p>${dib('nomadas', 230, 'Magos viajeros que llegan a una hoguera')}</div>
      ${critica('No hay registros escritos ni arqueológicos de esas civilizaciones tempranas.')}` },
    { t:'3. Teoría del conocimiento adquirido', h:`
      <div class="lado"><p>La magia fue aprendida mediante la observación de la naturaleza: plantas, pociones y criaturas mágicas, asimilando sus propiedades con el tiempo.</p>${dib('sabios', 230, 'Sabios que estudian una planta y una criatura')}</div>
      ${critica('No explica el origen de los encantamientos, que no podían ser observados sin conocerse antes.')}` },
    { t:'Fuentes de información y evidencias arqueológicas', h:`
      ${con('h-copa', 78, '<p><strong>Objetos arqueológicos.</strong> Restos de civilizaciones que permiten conectar puntos antiguos.</p>')}
      ${con('h-amuleto', 78, '<p><strong>Objetos mágicos.</strong> Hechizos preservados que indican antigüedad y técnicas.</p>')}
      ${con('h-runas', 78, '<p><strong>Runas.</strong> Idioma especial con registros y hechizos antiguos.</p>')}
      ${con('h-escritos', 78, '<p><strong>Escritos.</strong> Registros escritos de vivencias y experiencias.</p>')}
      ${con('h-relatos', 78, '<p><strong>Relatos orales.</strong> Historias, mitos y leyendas transmitidas de boca en boca.</p>')}` },
    { t:'Repaso', h:repaso([
      ['¿Se conoce el origen de la magia?', 'No. Hay tres teorías principales.'],
      ['¿En qué se apoya la teoría espontánea?', 'En la magia involuntaria de los niños ante choques emocionales.'],
      ['¿Qué se critica a la teoría de la migración?', 'Que no hay registros escritos ni arqueológicos de esas civilizaciones.'],
      ['¿Y a la del conocimiento adquirido?', 'Que no explica el origen de los encantamientos.'],
      ['Nombra las cinco fuentes de información.', 'Objetos arqueológicos, objetos mágicos, runas, escritos y relatos orales.']
    ]) }
  ] });

leccion('historia', {
  n:3, titulo:'Civilizaciones y sus artes',
  cierre:'h-escritos', adornos:['cebada','estilo-barro','h-amuleto','puerta-azul','reloj-libros'],
  temas:[
    { t:'Tres civilizaciones, de un vistazo', h:`
      <table>
        <tr><th></th><th>Mesopo&shy;tamia</th><th>Valle del Indo</th><th>Fenicia</th></tr>
        <tr><td>Dónde</td><td>Entre el Tigris y el Éufrates</td><td>Junto al río Indo</td><td>Costa este del Mediterráneo</td></tr>
        <tr><td>Hoy es</td><td>Irak, sobre todo</td><td>Pakistán y noroeste de la India</td><td>Líbano y alrededores</td></tr>
        <tr><td>Ciudades</td><td>Uruk y Babilonia</td><td>Harappa y Mohenjo-Daro</td><td>Tiro, Sidón y Biblos</td></tr>
        <tr><td>Escritura</td><td>Cuneiforme</td><td>Sin descifrar</td><td>Alfabeto fonético</td></tr>
        <tr><td>Destaca por</td><td>Leyes y tablillas</td><td>Ciudades ordenadas</td><td>Navegación y comercio</td></tr>
      </table>` },
    { t:'Mesopotamia', h:`
      <div class="lado"><p>Mesopotamia fue una de las primeras grandes civilizaciones de la historia. Se desarrolló entre los ríos <mark>Tigris y Éufrates</mark>, en el territorio que actualmente corresponde principalmente a Irak.</p>${dib('zigurat', 200, 'Un zigurat')}</div>
      <ul>
        <li>Los <strong>sumerios</strong> fueron uno de los primeros pueblos en desarrollar grandes ciudades.</li>
        <li>Crearon la <strong>escritura cuneiforme</strong> y dejaron tablillas con conocimientos, leyes, rituales y relatos.</li>
        <li>La religión y la magia estaban muy relacionadas. Se realizaban rituales, encantamientos y prácticas para protegerse de enfermedades y espíritus malignos.</li>
        <li>Los sacerdotes y especialistas rituales tenían una gran importancia en la sociedad.</li>
      </ul>
      <div class="lado"><ul>
        <li>Se utilizaban amuletos, figurillas, preparados medicinales y encantamientos para proteger a las personas.</li>
        <li>Los conocimientos mágicos y religiosos podían ser considerados peligrosos si se utilizaban con malas intenciones.</li>
      </ul>${dib('tablilla', 112, 'Una tablilla cuneiforme')}</div>` },
    { t:'Gilgamesh', menor:true, h:`
      <div class="lado"><ul>
        <li>Fue un rey legendario de la ciudad de Uruk.</li>
        <li>Es conocido por la <strong>Epopeya de Gilgamesh</strong>, uno de los relatos más antiguos de la humanidad. Trata sobre su fuerza, sus aventuras y su búsqueda de la inmortalidad.</li>
        <li>En la historia de la magia de clase se le describe como un <mark>mago extraordinario</mark> y de gran longevidad.</li>
      </ul>${dib('gilgamesh', 134, 'Gilgamesh')}</div>` },
    { t:'Código de Hammurabi', menor:true, h:`
      <div class="lado"><ul>
        <li>Fue uno de los códigos legales más conocidos de la antigua Babilonia.</li>
        <li>Fue promulgado por el rey Hammurabi durante el siglo XVIII a.&nbsp;C.</li>
        <li>Establecía normas y castigos para diferentes situaciones de la sociedad.</li>
        <li>Refleja que las leyes y las sanciones dependían del estatus social y de la situación de cada persona.</li>
      </ul>${dib('hammurabi', 104, 'La estela del Código de Hammurabi')}</div>` },
    { t:'Valle del Indo', h:`
      <div class="lado"><p>La civilización del Valle del Indo se desarrolló en torno al río Indo y sus afluentes, en territorios que hoy pertenecen principalmente a <mark>Pakistán y al noroeste de la India</mark>.</p>${dib('sello-toro', 118, 'Un sello con un toro')}</div>
      <ul>
        <li>Destacaron ciudades como <strong>Harappa</strong> y <strong>Mohenjo-Daro</strong>.</li>
        <li>Sus ciudades tenían calles organizadas, edificios de ladrillo y sistemas de drenaje.</li>
        <li>Desarrollaron el comercio, la artesanía y sistemas de pesos y medidas.</li>
        <li>Utilizaban sellos con símbolos y una escritura que todavía no ha sido descifrada por completo.</li>
        <li>Se han encontrado figuras, objetos rituales, amuletos y sellos que podrían haber tenido funciones religiosas o simbólicas.</li>
      </ul>
      <figure>${dib('ruinas', 210, 'Ruinas de una ciudad del Indo')}</figure>
      <div class="ficha"><h4>En la historia de la magia de clase</h4><ul>
        <li>Se encontraron objetos considerados primitivamente encantados.</li>
        <li>La sociedad estaba organizada en castas. Los magos ocupaban una posición elevada dentro de la jerarquía.</li>
        <li>Los sacerdotes <strong>B’ha-rabi</strong> tenían una gran importancia.</li>
        <li>Su líder, <strong>Lahsun el Divino</strong>, era considerado protector de los sacerdotes frente a los ataques de los <strong>vampiros Lahoo</strong>.</li>
      </ul></div>` },
    { t:'Fenicia', h:`
      <div class="lado"><p>Fenicia fue una civilización formada por ciudades-estado situadas en la costa oriental del Mediterráneo, en la zona del actual Líbano y territorios cercanos.</p>${dib('barco', 176, 'Un barco fenicio')}</div>
      <ul>
        <li>Destacaron ciudades como <strong>Tiro, Sidón y Biblos</strong>.</li>
        <li>Los fenicios fueron grandes comerciantes y navegantes. Establecieron colonias y rutas comerciales por el Mediterráneo.</li>
        <li>Desarrollaron un <strong>alfabeto fonético</strong> que influyó en otros alfabetos posteriores.</li>
        <li>Su religión era politeísta y estaba relacionada con la naturaleza, la fertilidad y la protección de las ciudades.</li>
        <li>Utilizaban amuletos, símbolos y objetos religiosos como formas de protección y culto.</li>
      </ul>
      <div class="lado"><div class="ficha"><h4>En el contexto de la Historia de la Magia</h4><ul>
        <li>Los conocimientos mágicos podían transmitirse junto con los saberes religiosos y medicinales.</li>
        <li>Los amuletos y los rituales de protección eran importantes.</li>
        <li>El comercio y los viajes pudieron facilitar el intercambio de conocimientos entre distintos pueblos.</li>
      </ul></div>${dib('amuleto-fenicio', 124, 'Un amuleto fenicio')}</div>` },
    { t:'La magia en cada civilización', h:`
      <table>
        <tr><th></th><th>Mesopo&shy;tamia</th><th>Valle del Indo</th><th>Fenicia</th></tr>
        <tr><td>Quién la practica</td><td>Sacerdotes y especialistas rituales</td><td>Sacerdotes B’ha-rabi</td><td>Va unida a la religión y la medicina</td></tr>
        <tr><td>Objetos</td><td>Amuletos, figurillas y tablillas</td><td>Sellos y objetos encantados</td><td>Amuletos y símbolos</td></tr>
        <tr><td>Nombre clave</td><td>Gilgamesh</td><td>Lahsun el Divino</td><td>—</td></tr>
      </table>` },
    { t:'Idea general del tema', h:`
      <p class="ojo">En las civilizaciones antiguas, la magia, la religión, la medicina y los rituales estaban estrechamente relacionados. Los sacerdotes y especialistas podían tener una gran influencia social, y el uso de ciertos conocimientos se consideraba beneficioso o peligroso según su finalidad.</p>` },
    { t:'Repaso', h:repaso([
      ['¿Entre qué ríos está Mesopotamia?', 'Entre el Tigris y el Éufrates.'],
      ['¿Qué escritura crearon los sumerios?', 'La cuneiforme.'],
      ['¿Qué buscaba Gilgamesh?', 'La inmortalidad.'],
      ['¿De qué dependían los castigos de Hammurabi?', 'Del estatus social y de la situación de cada persona.'],
      ['¿Quién fue Lahsun el Divino?', 'El protector de los sacerdotes B’ha-rabi frente a los vampiros Lahoo.'],
      ['¿Qué invento fenicio influyó en los demás pueblos?', 'El alfabeto fonético.'],
      ['¿Qué tienen en común las tres civilizaciones?', 'La magia, la religión, la medicina y los rituales iban muy unidos.']
    ]) }
  ] });
