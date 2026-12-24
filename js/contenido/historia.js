/* Historia de la Magia. */

asignatura({ id:'historia', breve:'Hist', nombre:'Historia de la Magia', corto:'Historia', color:'#6b4427' });

leccion('historia', {
  n:1, titulo:'Teorías del origen de la magia',
  cierre:'h-relatos',
  temas:[
    { t:'El gran enigma', h:`
      <p>El origen real de la magia es desconocido; sin historiadores de la época, existen tres teorías principales para intentar explicar su desarrollo.</p>
      <p>Cada una responde bien a una parte de la pregunta y deja otra sin explicar. Por eso en clase no se da ninguna por buena: se estudia <strong>qué propone</strong>, <strong>en qué se apoya</strong> y <strong>qué se le critica</strong>.</p>` },
    { t:'1. Teoría de la magia espontánea (magia natural)', h:`
      <div class="lado"><p>Establece que la energía es algo natural en nosotros, sin necesidad de conocimiento previo. Sustentada en la magia involuntaria de niños ante choques emocionales.</p>${dib('magia-ninos', 230, 'Dos niños a los que se les escapa la magia')}</div>
      ${critica('No explica por qué los muggles no tienen magia si también son humanos.')}` },
    { t:'2. Teoría de la migración (los nómadas)', h:`
      <div class="lado"><p>Desarrollada por regiones geográficas. Las comunidades nómadas se expandieron, compartiendo técnicas, pociones, plantas y criaturas desconocidas al encontrarse.</p>${dib('nomadas', 230, 'Magos viajeros que llegan a una hoguera')}</div>
      ${critica('No hay registros escritos ni arqueológicos de esas civilizaciones tempranas.')}` },
    { t:'3. Teoría del conocimiento adquirido', h:`
      <div class="lado"><p>La magia fue aprendida mediante la observación de la naturaleza: plantas, pociones y criaturas mágicas, asimilando sus propiedades con el tiempo.</p>${dib('sabios', 230, 'Sabios que estudian una planta y una criatura')}</div>
      ${critica('No explica el origen de los encantamientos, que no podían ser observados sin conocerse antes.')}` },
    { t:'Las tres teorías, comparadas', mas:true, h:`
      <table>
        <tr><th></th><th>Espontánea</th><th>Migración</th><th>Conoci&shy;miento</th></tr>
        <tr><td>La magia…</td><td>nace con uno</td><td>viaja</td><td>se aprende</td></tr>
        <tr><td>Se apoya en</td><td>La magia de los niños</td><td>Semejanzas entre pueblos</td><td>La observación</td></tr>
        <tr><td>Explica bien</td><td>Los nacidos de muggles</td><td>Cómo se extendió</td><td>Las pociones y las plantas</td></tr>
        <tr><td>No explica</td><td>Por qué los muggles no tienen</td><td>Dónde empezó</td><td>Los encanta&shy;mientos</td></tr>
      </table>
      <p class="sub">Qué juega a favor de cada una</p>
      <ul>
        <li><strong>Espontánea:</strong> la magia accidental aparece antes de aprender ningún hechizo, y surge también en hijos de muggles que nunca han visto una varita.</li>
        <li><strong>Migración:</strong> pueblos muy alejados tienen amuletos, rituales y remedios parecidos. Un intercambio en los viajes lo explicaría.</li>
        <li><strong>Conocimiento:</strong> la Herbología y las Pociones avanzaron así, probando y anotando. Muchos remedios antiguos siguen funcionando.</li>
      </ul>` },
    { t:'¿Y si las tres tienen algo de razón?', mas:true, h:`
      <p>Las teorías no se excluyen del todo. Una explicación posible las junta: la capacidad <strong>nace</strong> con algunas personas, se <strong>aprende</strong> a usar observando y probando, y ese saber <strong>viaja</strong> con quienes se desplazan.</p>
      <p>Sigue quedando la pregunta más difícil: por qué unas personas nacen con ella y otras no.</p>
      <div class="ficha"><h4>Cómo contestar en un examen</h4><p>Nombrar la teoría, explicarla en una frase, dar una prueba a favor y terminar con su crítica. Si piden la opinión propia, elegir una y justificarla.</p></div>` },
    { t:'Fuentes de información y evidencias arqueológicas', h:`
      ${con('h-copa', 78, '<p><strong>Objetos arqueológicos.</strong> Restos de civilizaciones que permiten conectar puntos antiguos.</p>')}
      ${con('h-amuleto', 78, '<p><strong>Objetos mágicos.</strong> Hechizos preservados que indican antigüedad y técnicas.</p>')}
      ${con('h-runas', 78, '<p><strong>Runas.</strong> Idioma especial con registros y hechizos antiguos.</p>')}
      ${con('h-escritos', 78, '<p><strong>Escritos.</strong> Registros escritos de vivencias y experiencias.</p>')}
      ${con('h-relatos', 78, '<p><strong>Relatos orales.</strong> Historias, mitos y leyendas transmitidas de boca en boca.</p>')}` },
    { t:'Qué aporta y qué problema tiene cada fuente', mas:true, h:`
      <table>
        <tr><th>Fuente</th><th>Aporta</th><th>Problema</th></tr>
        <tr><td>Objetos arqueo&shy;lógicos</td><td>Cómo se vivía</td><td>No dicen para qué servían</td></tr>
        <tr><td>Objetos mágicos</td><td>Antigüedad y técnica</td><td>Pueden seguir activos y ser peligrosos</td></tr>
        <tr><td>Runas</td><td>Hechizos y registros</td><td>No siempre se sabe traducirlas</td></tr>
        <tr><td>Escritos</td><td>Vivencias con detalle</td><td>Cuentan el punto de vista de quien escribe</td></tr>
        <tr><td>Relatos orales</td><td>Mitos y creencias</td><td>Cambian cada vez que se cuentan</td></tr>
      </table>
      <p class="ojo">Un dato es fiable cuando lo confirman varias fuentes distintas.</p>` },
    { t:'Fuentes primarias y secundarias', mas:true, h:`
      <ul>
        <li><strong>Primaria:</strong> es de la época que se estudia. Una tablilla, una varita antigua o el diario de un mago de entonces.</li>
        <li><strong>Secundaria:</strong> se hizo después, a partir de las primarias. Un libro de texto o estos mismos apuntes.</li>
      </ul>
      <p>Ante cualquier fuente hay que preguntarse <strong>quién</strong> la hizo, <strong>cuándo</strong>, <strong>para quién</strong> y <strong>qué ganaba</strong> contándolo así.</p>` },
    { t:'Cómo trabaja un arqueólogo', mas:true, h:`
      <div class="lado"><ol>
        <li><strong>Localizar</strong> el yacimiento y dividirlo en cuadrículas.</li>
        <li><strong>Excavar por capas.</strong> Lo más hondo suele ser lo más antiguo.</li>
        <li><strong>Anotar y dibujar</strong> cada hallazgo antes de moverlo.</li>
        <li><strong>Limpiar</strong> con pincel, sin prisas.</li>
        <li><strong>Datar.</strong> Con restos de seres vivos se usa el carbono 14, que alcanza unos 50&nbsp;000 años.</li>
        <li><strong>Interpretar</strong> y publicar.</li>
      </ol>${dib('arqueologa', 150, 'Una arqueóloga que limpia un hallazgo con un pincel')}</div>
      <p class="ojo">Un objeto fuera de su sitio pierde la mitad de su historia. Por eso no se recoge nada sin anotar dónde estaba. Si además puede ser mágico, primero se comprueba que no esté maldito.</p>` },
    { t:'Las runas', mas:true, h:`
      <div class="lado"><div><p>Son letras hechas con trazos rectos, porque se tallaban en madera, piedra o hueso y las curvas eran difíciles de grabar.</p>
      <ul>
        <li>El alfabeto rúnico más antiguo que se conoce se llama <strong>futhark antiguo</strong> y tiene <strong>24 runas</strong>.</li>
        <li>El nombre viene de sus seis primeras letras: F, U, TH, A, R, K.</li>
        <li>Cada runa tiene un sonido y también un nombre con significado: ganado, dios, viaje, día…</li>
      </ul></div>${dib('runas-palo', 118, 'Un palo de madera con runas talladas')}</div>
      <p>En Hogwarts se estudian en Runas Antiguas, una optativa a partir de tercero.</p>` },
    { t:'Línea del tiempo', mas:true, h:`
      <table>
        <tr><th>Fecha</th><th>Hecho</th></tr>
        <tr><td>Hacia 3200 a.&nbsp;C.</td><td>Primera escritura, en Mesopo&shy;tamia</td></tr>
        <tr><td>Hacia 2600 a.&nbsp;C.</td><td>Grandes ciudades en el valle del Indo</td></tr>
        <tr><td>Siglo XVIII a.&nbsp;C.</td><td>Código de Hammurabi</td></tr>
        <tr><td>382 a.&nbsp;C.</td><td>Año que figura en la tienda de varitas Ollivander</td></tr>
        <tr><td>Hacia 990</td><td>Se funda Hogwarts</td></tr>
        <tr><td>1692</td><td>Entra en vigor el Estatuto del Secreto: los magos se ocultan</td></tr>
        <tr><td>1707</td><td>Se crea el Ministerio de Magia británico</td></tr>
      </table>
      <p>«a.&nbsp;C.» es antes de Cristo, y se cuenta hacia atrás: el 3200 a.&nbsp;C. es anterior al 382 a.&nbsp;C.</p>` },
    { t:'Repaso', h:repaso([
      ['¿Se conoce el origen de la magia?', 'No. Hay tres teorías principales.'],
      ['¿En qué se apoya la teoría espontánea?', 'En la magia involuntaria de los niños ante choques emocionales.'],
      ['¿Qué se critica a la teoría de la migración?', 'Que no hay registros escritos ni arqueológicos de esas civilizaciones.'],
      ['¿Y a la del conocimiento adquirido?', 'Que no explica el origen de los encantamientos.'],
      ['Nombra las cinco fuentes de información.', 'Objetos arqueológicos, objetos mágicos, runas, escritos y relatos orales.'],
      ['¿Cuál es la menos precisa y por qué?', 'Los relatos orales, porque cambian al pasar de boca en boca.']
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
        <tr><td>Ciudades</td><td>Uruk, Ur, Babilonia</td><td>Harappa, Mohenjo-Daro</td><td>Tiro, Sidón, Biblos</td></tr>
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
    { t:'La vida en Mesopotamia', mas:true, h:`
      <p>El nombre es griego y significa «entre ríos». Las crecidas dejaban una tierra muy fértil, y con canales de riego se cultivaba cebada y trigo.</p>
      <ul>
        <li><strong>La escritura</strong> nació hacia el 3200 a.&nbsp;C. en Uruk para llevar las cuentas de los almacenes. Se marcaba el barro blando con una caña de punta en cuña, y de ahí viene «cuneiforme».</li>
        <li><strong>El zigurat</strong> era una torre escalonada con un templo arriba. No era una tumba, como las pirámides.</li>
        <li><strong>Contaban de 60 en 60.</strong> Por eso una hora tiene 60 minutos y un círculo, 360 grados.</li>
        <li><strong>Observaban el cielo</strong> cada noche y lo anotaban. Son los primeros astrónomos de los que hay registros largos.</li>
        <li><strong>Enheduanna</strong>, sacerdotisa de Ur hacia el 2300 a.&nbsp;C., es la primera persona que firmó sus textos con su nombre.</li>
      </ul>` },
    { t:'Magos y médicos de Mesopotamia', mas:true, h:`
      <p>Ante una enfermedad se podía llamar a dos especialistas, que a menudo trabajaban juntos:</p>
      <div class="dos">
        <div class="ficha"><h4>Āšipu</h4><p>El exorcista. Averiguaba qué espíritu o qué falta había causado el mal y recitaba los encantamientos.</p></div>
        <div class="ficha"><h4>Asû</h4><p>El sanador. Preparaba vendajes, cataplasmas y bebidas con plantas y minerales.</p></div>
      </div>
      <div class="lado"><div><p>El amuleto más curioso es el de <strong>Pazuzu</strong>, un demonio con cabeza de fiera y cuatro alas. Se colgaba en casa porque ahuyentaba a <strong>Lamashtu</strong>, que atacaba a los recién nacidos. Era un mal usado para espantar a otro peor.</p></div>${dib('pazuzu', 124, 'Una figurilla de Pazuzu')}</div>` },
    { t:'Gilgamesh', menor:true, h:`
      <div class="lado"><ul>
        <li>Fue un rey legendario de la ciudad de Uruk.</li>
        <li>Es conocido por la <strong>Epopeya de Gilgamesh</strong>, uno de los relatos más antiguos de la humanidad. Trata sobre su fuerza, sus aventuras y su búsqueda de la inmortalidad.</li>
        <li>En la historia de la magia de clase se le describe como un <mark>mago extraordinario</mark> y de gran longevidad.</li>
      </ul>${dib('gilgamesh', 134, 'Gilgamesh')}</div>` },
    { t:'La epopeya, resumida', mas:true, h:`
      <div class="lado"><ol>
        <li>Gilgamesh gobierna Uruk con dureza. Los dioses crean a <strong>Enkidu</strong>, un hombre salvaje, para frenarlo.</li>
        <li>Pelean y terminan siendo amigos. Juntos vencen a <strong>Humbaba</strong>, el guardián del Bosque de los Cedros.</li>
        <li>Enkidu muere. Gilgamesh, asustado, sale a buscar la inmortalidad.</li>
        <li>Encuentra a <strong>Utnapishtim</strong>, superviviente de un gran diluvio, que le habla de una planta que devuelve la juventud.</li>
        <li>La consigue, pero mientras se baña <strong>una serpiente se la come</strong>.</li>
        <li>Vuelve a Uruk y entiende que lo que queda de uno son sus obras.</li>
      </ol>${dib('serpiente-planta', 132, 'Una serpiente que se lleva una planta')}</div>
      <p>La versión más completa ocupa <strong>12 tablillas</strong>. La serpiente que cambia de piel servía para explicar por qué ella rejuvenece y nosotros no.</p>` },
    { t:'Código de Hammurabi', menor:true, h:`
      <div class="lado"><ul>
        <li>Fue uno de los códigos legales más conocidos de la antigua Babilonia.</li>
        <li>Fue promulgado por el rey Hammurabi durante el siglo XVIII a.&nbsp;C.</li>
        <li>Establecía normas y castigos para diferentes situaciones de la sociedad.</li>
        <li>Refleja que las leyes y las sanciones dependían del estatus social y de la situación de cada persona.</li>
      </ul>${dib('hammurabi', 104, 'La estela del Código de Hammurabi')}</div>` },
    { t:'Hammurabi y la hechicería', mas:true, h:`
      <ul>
        <li>Tiene unas <strong>282 leyes</strong> grabadas en una estela de piedra negra de más de dos metros. Se encontró en Susa en 1901 y está en el museo del Louvre.</li>
        <li>Muchas siguen la ley del talión, «ojo por ojo», pero la pena bajaba si la víctima era de clase inferior.</li>
        <li>La <strong>ley 2</strong> trata de la hechicería. Si alguien era acusado y no había pruebas, debía lanzarse al río. Si se ahogaba, el acusador se quedaba con su casa. Si salía vivo, se le consideraba inocente, moría el acusador y su casa pasaba al acusado.</li>
      </ul>
      <p class="ojo">Demuestra dos cosas: que creían en la magia lo bastante como para legislar sobre ella, y que acusar en falso salía muy caro.</p>` },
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
    { t:'Las ciudades del Indo por dentro', mas:true, h:`
      <div class="lado"><div><p>Su época de esplendor fue entre el 2600 y el 1900 a.&nbsp;C. Lo que más sorprende es el orden:</p>
      <ul>
        <li>Las calles se cruzan en ángulo recto y los ladrillos guardan siempre la misma proporción.</li>
        <li>Muchas casas tenían pozo y baño, con desagües cubiertos hacia la calle.</li>
        <li>El <strong>Gran Baño</strong> de Mohenjo-Daro era una piscina de ladrillo sellada con alquitrán. Se cree que servía para baños rituales.</li>
      </ul></div>${dib('gran-bano', 176, 'El Gran Baño de Mohenjo-Daro')}</div>
      <div class="lado inv"><ul>
        <li>El animal que más se repite en los sellos parece un <strong>unicornio</strong>. Nadie sabe si es una criatura real, un símbolo o un toro de perfil.</li>
        <li>Su escritura tiene unos <strong>400 signos</strong> y los textos son muy cortos, de unos cinco. Eso la hace casi imposible de descifrar.</li>
        <li>Las <strong>pesas</strong> eran cubos de piedra, iguales en todas las ciudades. Las pequeñas doblaban siempre a la anterior: 1, 2, 4, 8…</li>
      </ul><div class="pila">${dib('sello-unicornio', 104, 'Un sello con un unicornio')}${dib('pesas', 112, 'Pesas cúbicas de piedra')}</div></div>` },
    { t:'Lo que aún no se sabe del Indo', mas:true, h:`
      <ul>
        <li><strong>Quién mandaba.</strong> No se han encontrado palacios ni tumbas de reyes. Los historiadores muggles tampoco han podido demostrar que hubiera castas: eso es de la historia de la magia de clase.</li>
        <li><strong>Por qué se acabó.</strong> Lo más aceptado es que el clima se volvió más seco y los ríos cambiaron de curso. La gente se fue marchando poco a poco.</li>
        <li><strong>Qué dicen los sellos.</strong> Falta un texto en dos idiomas, como la piedra de Rosetta, que sirvió para leer los jeroglíficos egipcios.</li>
      </ul>` },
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
      </ul></div>${dib('amuleto-fenicio', 124, 'Un amuleto fenicio')}</div>
      <p>Esto último encaja con la <strong>teoría de la migración</strong> de la lección 1: el saber viaja con quien se mueve.</p>` },
    { t:'Con qué comerciaban los fenicios', mas:true, h:`
      <div class="lado"><ul>
        <li><strong>Púrpura.</strong> Un tinte que se sacaba de un caracol marino, el múrex. Hacían falta miles para teñir una sola prenda, y por eso era color de reyes.</li>
        <li><strong>Madera de cedro.</strong> La compraban los egipcios para sus barcos y sus templos.</li>
        <li><strong>Vidrio, marfil y joyas</strong> hechos en sus talleres.</li>
        <li><strong>Papiro.</strong> Pasaba por el puerto de Biblos. De ese nombre viene la palabra griega para «libro», y de ella, «biblioteca».</li>
      </ul><div class="pila">${dib('murex', 112, 'Una caracola de múrex y tela púrpura')}${dib('mercancias', 140, 'Ánforas, telas y vidrio de un barco mercante')}</div></div>
      <p>Fundaron <strong>Cartago</strong>, según la tradición en el 814 a.&nbsp;C., y <strong>Gadir</strong>, la actual Cádiz, una de las ciudades más antiguas de Europa occidental.</p>` },
    { t:'El alfabeto y los dioses', mas:true, h:`
      <ul>
        <li>El alfabeto fenicio tenía <strong>22 letras</strong>, todas consonantes. Cada una valía por un sonido, y con tan pocas cualquiera podía aprender a escribir.</li>
        <li>Los griegos lo copiaron y añadieron las vocales. De ahí salió después el latino, que es el que usamos.</li>
        <li>La primera letra, <em>alef</em>, significaba «buey». Si se gira nuestra A, todavía se ve la cabeza con los cuernos.</li>
      </ul>
      <p>Cada ciudad tenía sus dioses. Los más repetidos son <strong>Baal</strong>, señor de la tormenta, <strong>Astarté</strong>, del amor y la fertilidad, y <strong>Melqart</strong>, protector de Tiro.</p>` },
    { t:'La magia en cada civilización', h:`
      <table>
        <tr><th></th><th>Mesopo&shy;tamia</th><th>Valle del Indo</th><th>Fenicia</th></tr>
        <tr><td>Quién la practica</td><td>Sacerdotes y especialistas rituales</td><td>Sacerdotes B’ha-rabi</td><td>Va unida a la religión y la medicina</td></tr>
        <tr><td>Objetos</td><td>Amuletos, figurillas y tablillas</td><td>Sellos y objetos encantados</td><td>Amuletos y símbolos</td></tr>
        <tr><td>Contra qué protege</td><td>Enfermedades y espíritus malignos</td><td>Vampiros Lahoo</td><td>Peligros de la ciudad y del viaje</td></tr>
        <tr><td>Nombre clave</td><td>Gilgamesh</td><td>Lahsun el Divino</td><td>Tiro, Sidón y Biblos</td></tr>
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
