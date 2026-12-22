/* Astronomía e Historia de la Magia. */

asignatura({ id:'astronomia', nombre:'Astronomía', color:'#24407a', cinta:'#b4c3dc' });

leccion('astronomia', {
  n:1, titulo:'El cielo y la magia',
  cierre:'luna-nubes',
  temas:[
    { t:'¿Qué estudia la astronomía?', h:`
      <div class="lado"><p>Es la ciencia que estudia el universo y los cuerpos celestes. Muggles y magos miramos el mismo cielo, aunque nos hacemos preguntas distintas.</p>${dib('telescopio', 246, 'Un telescopio en una terraza del castillo')}</div>` },
    { t:'Astronomía muggle', h:`
      <p>Mediante la observación y las matemáticas, los muggles descubren cuerpos celestes y estudian cómo funciona el universo.</p>` },
    { t:'Astronomía mágica', h:`
      <div class="lado"><p>Estudiamos también la magia del universo y cómo puede influir la Luna en nuestra vida y en los hechizos que lanzamos con la varita.</p>${dib('armilar-libros', 164, 'Una esfera armilar y dos libros')}</div>` },
    { t:'La luz de Lumos', h:`
      <div class="lado"><p>Según lo que nos contaron en clase, la luz de Lumos procede de un <strong>grimorio oculto</strong>. En él brilla con intensidad una estrella, un cuerpo celeste.</p>${dib('libro-estrella', 214, 'Un grimorio con una estrella que brilla')}</div>` },
    { t:'Ciclos lunares', h:`
      <figure>${dib('fases', 420, 'Las fases de la Luna')}</figure>
      <p>Pregunta pendiente: ¿cómo influye cada fase de la Luna en nuestros hechizos?</p>` },
    { t:'Astrología', h:`
      <p>Estudia las relaciones entre las posiciones de los astros.</p>` },
    { t:'Observación de las estrellas', h:`
      <div class="lado"><p>Anotamos la posición y el movimiento de los cuerpos celestes para investigar su posible relación con la magia.</p>${dib('planisferio', 176, 'Un planisferio con constelaciones')}</div>` },
    { t:'Más allá de nuestro planeta', h:`
      <p>La magia que estudiamos en Encantamientos, Criaturas Mágicas y Pociones también afecta a todos los seres vivos. Hasta en los fenómenos que ocurren más allá de la Tierra podemos encontrarla.</p>` }
  ] });

leccion('astronomia', {
  n:2, titulo:'Astronomía muggle e instrumentos mágicos',
  cierre:'planisferio',
  temas:[
    { t:'Instrumentos muggles', h:`
      <p>Herramientas y métodos del mundo no mágico para estudiar el cosmos:</p>
      ${con('i-telescopio', 72, '<p><strong>Telescopio óptico.</strong> Observa objetos lejanos con luz visible (Luna, planetas, nebulosas y galaxias).</p>')}
      ${con('i-astrolabio', 72, '<p><strong>Astrolabio.</strong> Instrumento metálico circular; determina posición, altura estelar y hora local.</p>')}
      ${con('i-sextante', 72, '<p><strong>Sextante.</strong> Mide ángulos entre astros y horizonte; navegación y coordenadas.</p>')}
      ${con('i-planisferio', 72, '<p><strong>Planisferio celeste.</strong> Mapa estelar circular móvil según fecha y hora.</p>')}
      <ul>
        <li><strong>Radiotelescopio:</strong> recoge ondas de radio espaciales, estudia lo invisible al ojo humano.</li>
        <li><strong>Telescopio espacial (Hubble/Webb):</strong> observa desde el espacio sin interferencia atmosférica.</li>
        <li><strong>Espectroscopio:</strong> analiza luz estelar para conocer composición, temperatura y movimiento.</li>
        <li><strong>Reloj astronómico y software:</strong> predice eventos (eclipses) y posiciones.</li>
        <li><strong>Brújula:</strong> orientación terrestre y alineación nocturna de telescopios.</li>
        <li><strong>Reloj solar:</strong> el gnomon proyecta sombra para indicar la hora.</li>
        <li><strong>Cronógrafo:</strong> mide intervalos de tiempo con precisión.</li>
      </ul>` },
    { t:'Instrumentos mágicos', h:`
      <p>Instrumental mágico en Hogwarts y el mundo mágico:</p>
      ${con('i-magico', 72, '<p><strong>Telescopio mágico.</strong> Instrumento básico del alumno; a menudo con lentes y soportes encantados.</p>')}
      ${con('i-armilar', 72, '<p><strong>Esfera armilar (globo celeste).</strong> Anillos metálicos encantados que giran solos mostrando órbitas, fases y constelaciones en tiempo real.</p>')}
      ${con('i-planetario', 72, '<p><strong>Planetario mágico.</strong> Modelos tridimensionales con astros flotantes que orbitan a escala.</p>')}
      ${con('i-mapa', 72, '<p><strong>Mapas y cartas estelares animadas.</strong> Pergaminos donde las estrellas brillan y se desplazan en tiempo real.</p>')}
      <ul>
        <li><strong>Mapas celestes encantados:</strong> representaciones mágicas que muestran la posición estelar actual.</li>
        <li><strong>Astrolabios mágicos:</strong> miden posiciones celestes y orientan al observador.</li>
        <li><strong>Cartas astronómicas protegidas:</strong> hechizadas contra desgaste, manchas y climas adversos.</li>
        <li><strong>Instrumentos de medición encantados:</strong> facilitan la lectura de ángulos y movimientos.</li>
        <li><strong>Lunascopio:</strong> muestra directamente fases lunares sin tablas ni cálculos.</li>
        <li><strong>Telescopios encantados (Wiseacre’s):</strong> enfoque automático, filtran nubes y contaminación lumínica.</li>
      </ul>` },
    { t:'Conclusión', h:`
      <p class="ojo">Mientras que los muggles han perfeccionado la física de la luz, el tiempo y las lentes mediante tecnología ingeniosa (telescopios espaciales y espectroscopia), la astronomía mágica aprovecha encantamientos de enfoque, animación en tiempo real y protección contra el entorno para desvelar los secretos del cielo nocturno.</p>` }
  ] });

leccion('astronomia', {
  n:3, titulo:'El E.M.A., Efecto Mágico Astronómico',
  cierre:'planetas',
  temas:[
    { t:'¿Qué es el E.M.A.?', h:`
      <div class="lado"><p>El E.M.A. (Efecto Mágico Astronómico) permite calcular la cantidad de influencia mágica que un cuerpo celeste ejerce sobre otro planeta, normalmente la Tierra.</p>${dib('galaxia', 150, 'Una galaxia espiral')}</div>
      <p>Los principales cuerpos celestes que se estudian son planetas, estrellas, galaxias, lunas y satélites.</p>
      <p>Cada planeta puede ejercer una influencia mágica y adivinatoria diferente. El E.M.A. permite estimar cuánta de esa influencia llega hasta nosotros y cómo puede afectarnos.</p>` },
    { t:'La influencia de cada astro', h:`
      ${con('marte', 62, '<p><strong>Marte</strong> se relaciona con la violencia y los conflictos.</p>')}
      ${con('jupiter', 62, '<p><strong>Júpiter</strong> puede aumentar la fuerza de los hechizos.</p>')}
      ${con('venus', 62, '<p><strong>Venus</strong> se relaciona con el amor.</p>')}
      ${con('luna-llena', 62, '<p><strong>La Luna</strong> tiene una influencia mágica especialmente importante.</p>')}
      ${prestado('Sale en el examen: Marte tiene un <b>7 de 10</b> de influencia mágica del Sol, y un <b>4 de 10</b> si contamos la que nos transmite a nosotros.', 'marte')}
      ${prestado('<b>Saturno</b>: reflexión, empatía e imprudencia. Invita a mirar las situaciones desde otra perspectiva y a decidir con paciencia.', 'saturno')}` },
    { t:'La fórmula del E.M.A.', h:`
      <p>El cálculo del E.M.A. se divide en cinco factores:</p>
      <p class="ecuacion">E.M.A. = <i>f</i> (D, θ, A, F, I)</p>
      <ol class="junto"><li>Distancia respecto al Sol</li><li>Tamaño angular</li><li>Albedo</li><li>Fase</li><li>Interferencia</li></ol>
      <p class="ojo">La Luna suele presentar un E.M.A. muy elevado en comparación con los planetas, debido a su cercanía y a la cantidad de magia que refleja.</p>` },
    { t:'La doctora Ayesha S. Mansour', h:`
      <div class="lado inv"><p>Desarrolló esta teoría a partir del estudio del brillo de los planetas y de sus posibles influencias mágicas sobre la Tierra. Según la teoría de clase, observó durante años la relación entre el brillo aparente de los planetas y determinados acontecimientos.</p>${dib('mansour', 138, 'La doctora Mansour mirando al cielo')}</div>
      ${prestado('Fue alumna de <b>Hufflepuff</b> y le dedicó diez años. Vio que la violencia era más frecuente cuando Marte brillaba con más intensidad. ¡Aprenderse cómo se escribe su nombre!')}` },
    { t:'1. Distancia respecto al Sol', menor:true, h:`
      <div class="lado"><div><p>Determina la cantidad de luz y energía que recibe un cuerpo celeste.</p>
      <ul>
        <li>Cuanto más cerca está del Sol, más luz recibe. Cuanto más lejos está, menos.</li>
        <li>La luz se distribuye sobre una superficie cada vez mayor a medida que se aleja de su fuente.</li>
      </ul></div>${dib('sol-ema', 122, 'El Sol')}</div>
      <p>La cantidad de luz recibida <mark>disminuye con el cuadrado de la distancia</mark>:</p>
      <p class="ecuacion">L ∝ <span class="q"><span>1</span><span>d²</span></span></p>
      <p>En la teoría mágica del E.M.A., esta cantidad de luz influye también en la magia que el cuerpo puede reflejar hacia la Tierra.</p>` },
    { t:'2. Tamaño angular', menor:true, h:`
      <p>Es el tamaño aparente que ocupa un cuerpo celeste desde nuestra perspectiva terrestre. No representa su tamaño real, sino el ángulo que ocupa en nuestro campo visual.</p>
      ${angulo()}
      <ul>
        <li>Un cuerpo más grande o más cercano suele ocupar un mayor tamaño angular.</li>
        <li>Cuanto mayor es su tamaño angular, más luz puede recibir nuestra observación desde él.</li>
        <li>En la teoría del E.M.A., también puede contribuir a que llegue más influencia mágica.</li>
        <li>Se mide mediante ángulos: grados, minutos y segundos de arco.</li>
      </ul>` },
    { t:'3. Albedo', menor:true, h:`
      <p>Es la capacidad de una superficie para reflejar la luz que recibe. Se expresa mediante un valor entre 0 y 1:</p>
      <ul>
        <li><strong>Albedo 0:</strong> la superficie no refleja prácticamente nada de luz.</li>
        <li><strong>Albedo 1:</strong> la superficie refleja toda la luz que recibe.</li>
      </ul>
      <div class="dos">
        <div class="ficha centro">${dib('nieve', 124, 'Montañas nevadas')}<p><strong>Nieve:</strong> albedo elevado, aproximadamente 0,90.</p></div>
        <div class="ficha centro">${dib('terciopelo', 104, 'Terciopelo negro')}<p><strong>Terciopelo negro:</strong> muy bajo, alrededor de 0,01–0,03.</p></div>
      </div>
      <p class="ojo">Idea clave: el albedo no indica cuánta luz recibe un cuerpo, sino cuánta refleja.</p>` },
    { t:'Albedo mágico', menor:true, h:`
      <div class="lado"><div><p>Es la proporción de magia que un cuerpo celeste refleja respecto a la magia que recibe.</p>
      <ul>
        <li>Las superficies claras suelen reflejar más magia. Las oscuras, menos.</li>
        <li>Suele parecerse al albedo de la luz, aunque existen excepciones.</li>
      </ul></div>${dib('luna-llena', 112, 'La Luna llena')}</div>
      <p>Por ejemplo, durante la Luna llena se ve una mayor parte de la superficie iluminada, por lo que, según esta teoría, refleja una mayor cantidad de magia hacia la Tierra.</p>` },
    { t:'4. Fase', menor:true, h:`
      <p>Representa la proporción de la superficie iluminada de un cuerpo celeste que podemos observar desde la Tierra. Depende de la posición del Sol, del cuerpo celeste y del observador. Se mide entre 0 y 1:</p>
      <figure>${dib('fases-num', 380, 'De la luna nueva a la luna llena')}<figcaption class="fases-n"><span><b>0</b> no vemos su parte iluminada</span><span><b>0,5</b> vemos aproximadamente la mitad</span><span><b>1</b> vemos toda su parte iluminada</span></figcaption></figure>
      <p>Cuanto mayor sea la parte iluminada y visible del cuerpo, mayor puede ser la cantidad de magia reflejada que llega hasta nosotros.</p>` },
    { t:'Bloqueo de luz y sombras', menor:true, h:`
      <p>La luz que vemos puede disminuir si otro cuerpo celeste se interpone.</p>
      <ul>
        <li><strong>Sombra:</strong> una parte de un cuerpo queda sin iluminación porque otro bloquea la luz. Por ejemplo, durante un eclipse lunar, la Tierra proyecta su sombra sobre la Luna.</li>
        <li><strong>Bloqueo:</strong> un cuerpo celeste se coloca entre la fuente de luz y el observador, impidiendo que parte de esa luz llegue hasta nosotros.</li>
      </ul>
      <p>En el cálculo mágico, estos fenómenos pueden reducir la cantidad de luz y magia visible o recibida.</p>` },
    { t:'5. Interferencia mágica', menor:true, h:`
      <p>Es el efecto que produce la magia reflejada por un cuerpo celeste sobre la magia reflejada por otros cuerpos. Es el <mark>único factor del E.M.A. que pertenece exclusivamente a la teoría mágica</mark>.</p>
      <div class="dos">
        <div class="ficha"><h4>Constructiva</h4><p>Dos o más fuentes mágicas se refuerzan entre sí y la magia reflejada se potencia. Cuanto más próximos aparecen los cuerpos en el cielo, más fuerte puede ser el refuerzo.</p></div>
        <div class="ficha"><h4>Destructiva</h4><p>Dos o más fuentes mágicas se debilitan entre sí y la magia resultante disminuye. Cuanto más separados aparecen en el cielo, más fuerte puede ser el debilitamiento.</p></div>
      </div>
      <table>
        <tr><th>Separación</th><th>Interferencia</th><th>Por ejemplo</th></tr>
        <tr><td>Menos de 90°</td><td>Constructiva</td><td>60°</td></tr>
        <tr><td>90°</td><td>No se produce</td><td>90°</td></tr>
        <tr><td>Más de 90°</td><td>Destructiva</td><td>120°</td></tr>
      </table>
      <p>La interferencia puede aumentar o reducir la magia reflejada por los cuerpos celestes, aunque no suele llegar a duplicarla por completo ni a anularla totalmente.</p>
      ${prestado('Dos nombres que apuntar: <b>conjunción</b>, dos cuerpos celestes que parecen próximos en el cielo, y <b>sicigia</b>, varios cuerpos alineados.')}` },
    { t:'Importancia del E.M.A.', h:`
      <p>Permite estimar la influencia mágica que los cuerpos celestes ejercen sobre la Tierra. Según la teoría mágica:</p>
      <ul>
        <li>La Luna tiene una influencia muy elevada.</li>
        <li>Los planetas cercanos pueden tener un efecto más notable. Los muy lejanos reflejan menos luz y su influencia puede ser menor.</li>
        <li>La interferencia entre planetas puede reforzar o debilitar sus efectos.</li>
      </ul>
      <p class="ojo">El estudio del E.M.A. puede ayudar a comprender las influencias astronómicas sobre la adivinación, los hechizos y la elaboración de pociones.</p>` }
  ] });

asignatura({ id:'historia', nombre:'Historia de la Magia', corto:'Historia', color:'#6b4427' });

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
      ${con('h-relatos', 78, '<p><strong>Relatos orales.</strong> Historias, mitos y leyendas transmitidas de boca en boca.</p>')}` }
  ] });

leccion('historia', {
  n:3, titulo:'Civilizaciones y sus artes',
  cierre:'h-escritos',
  temas:[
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
        <li>Fue promulgado por el rey Hammurabi durante el siglo XVIII a. C.</li>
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
    { t:'Idea general del tema', h:`
      <p class="ojo">En las civilizaciones antiguas, la magia, la religión, la medicina y los rituales estaban estrechamente relacionados. Los sacerdotes y especialistas podían tener una gran influencia social, y el uso de ciertos conocimientos se consideraba beneficioso o peligroso según su finalidad.</p>` }
  ] });

/* ---- Última hoja: resumen de hechizos ---- */
hechizos([
  ['Wingardium Leviosa','Eleva objetos y permite desplazarlos','encantamientos-1-5'],
  ['Levioso','Suspende objetos y personas en un punto fijo','encantamientos-1-6'],
  ['Lumos','Enciende una luz en la punta de la varita','defensa-1-4'],
  ['Nox','Apaga la luz de Lumos','defensa-1-5'],
  ['Lumos Solem','Da luz solar a las plantas','herbologia-3-3'],
  ['Aguamenti','Hidrata las plantas','herbologia-3-4'],
  ['Severing Charm','Corta plantas de forma limpia (lo veremos más adelante)','herbologia-3-7']
]);
