/* Astronomía. */

asignatura({ id:'astronomia', breve:'Astro', nombre:'Astronomía', color:'#24407a', cinta:'#b4c3dc' });

leccion('astronomia', {
  n:1, titulo:'El cielo y la magia',
  cierre:'luna-nubes', adornos:['lechuza'],
  temas:[
    { t:'¿Qué estudia la astronomía?', h:`
      <div class="lado"><p>Es la ciencia que estudia el universo y los cuerpos celestes. Muggles y magos miramos el mismo cielo, aunque nos hacemos preguntas distintas.</p>${dib('telescopio', 246, 'Un telescopio en una terraza del castillo')}</div>` },
    { t:'Tipos de cuerpos celestes', h:`
      ${con('sol-peq', 82, '<p><strong>Estrella.</strong> Produce su propia luz. El Sol es la más cercana.</p>')}
      ${con('saturno', 82, '<p><strong>Planeta.</strong> Gira alrededor de una estrella y no tiene luz propia: la refleja.</p>')}
      ${con('luna-llena', 82, '<p><strong>Luna o satélite.</strong> Gira alrededor de un planeta.</p>')}
      ${con('cometa', 82, '<p><strong>Cometa.</strong> Bola de hielo y polvo. Al acercarse al Sol suelta una cola, que siempre apunta hacia el lado contrario.</p>')}
      ${con('nebulosa', 82, '<p><strong>Nebulosa.</strong> Nube de gas y polvo donde nacen estrellas.</p>')}
      ${con('galaxia', 82, '<p><strong>Galaxia.</strong> Miles de millones de estrellas juntas. La nuestra es la Vía Láctea.</p>')}
      <p>También lo son los <strong>asteroides</strong>, rocas que giran alrededor del Sol. Casi todos están entre Marte y Júpiter.</p>` },
    { t:'El sistema solar', mas:true, h:`
      <figure>${dib('sistema-solar', 440, 'El Sol y los ocho planetas en orden')}</figure>
      <table>
        <tr><th>Planeta</th><th>Distancia al Sol</th><th>Una vuelta tarda</th></tr>
        <tr><td>Mercurio</td><td>0,39 UA</td><td>88 días</td></tr>
        <tr><td>Venus</td><td>0,72 UA</td><td>225 días</td></tr>
        <tr><td>Tierra</td><td>1 UA</td><td>365 días</td></tr>
        <tr><td>Marte</td><td>1,52 UA</td><td>687 días</td></tr>
        <tr><td>Júpiter</td><td>5,2 UA</td><td>12 años</td></tr>
        <tr><td>Saturno</td><td>9,5 UA</td><td>29 años</td></tr>
        <tr><td>Urano</td><td>19,2 UA</td><td>84 años</td></tr>
        <tr><td>Neptuno</td><td>30 UA</td><td>165 años</td></tr>
      </table>
      <p>Una <strong>UA</strong>, o unidad astronómica, es la distancia de la Tierra al Sol: unos 150 millones de kilómetros. Los cuatro primeros planetas son de roca y los otros cuatro, gigantes de gas y hielo.</p>` },
    { t:'Mirar lejos es mirar al pasado', mas:true, h:`
      <p>La luz tarda en llegar. Lo que vemos en el cielo es cómo era cada astro cuando salió esa luz:</p>
      <table>
        <tr><th>Desde…</th><th>La luz tarda</th></tr>
        <tr><td>La Luna</td><td>Algo más de 1 segundo</td></tr>
        <tr><td>El Sol</td><td>Unos 8 minutos</td></tr>
        <tr><td>Próxima Centauri, la estrella más cercana después del Sol</td><td>4,2 años</td></tr>
        <tr><td>La galaxia de Andrómeda</td><td>2,5 millones de años</td></tr>
      </table>` },
    { t:'Astronomía muggle', h:`
      <p>Mediante la observación y las matemáticas, los muggles descubren cuerpos celestes y estudian cómo funciona el universo.</p>` },
    { t:'Astronomía mágica', h:`
      <div class="lado"><p>Estudiamos también la magia del universo y cómo puede influir la Luna en nuestra vida y en los hechizos que lanzamos con la varita.</p>${dib('armilar-libros', 164, 'Una esfera armilar y dos libros')}</div>` },
    { t:'La luz de Lumos', h:`
      <div class="lado"><p>Según lo que nos contaron en clase, la luz de Lumos procede de un <strong>grimorio oculto</strong>. En él brilla con intensidad una estrella, un cuerpo celeste.</p>${dib('libro-estrella', 214, 'Un grimorio con una estrella que brilla')}</div>` },
    { t:'Ciclos lunares', h:`
      <figure>${dib('fases', 420, 'Las fases de la Luna')}</figure>
      <p>La Luna no cambia de forma. Siempre está iluminada la mitad que mira al Sol, y según dónde se encuentre vemos más o menos parte de esa mitad.</p>
      <ol class="junto">
        <li><strong>Luna nueva.</strong> No se ve.</li>
        <li><strong>Creciente.</strong> Un filo de luz que aumenta.</li>
        <li><strong>Cuarto creciente.</strong> La mitad.</li>
        <li><strong>Gibosa creciente.</strong> Más de la mitad.</li>
        <li><strong>Luna llena.</strong> Entera.</li>
        <li><strong>Gibosa menguante.</strong> Empieza a perder.</li>
        <li><strong>Cuarto menguante.</strong> La otra mitad.</li>
        <li><strong>Menguante.</strong> Un filo que se apaga.</li>
      </ol>
      <p>El ciclo completo dura <strong>29 días y medio</strong>.</p>
      <p class="ojo">Truco: la Luna es mentirosa. En el hemisferio norte, con forma de D está creciendo y con forma de C está decreciendo.</p>
      <p>Pregunta pendiente: ¿cómo influye cada fase de la Luna en nuestros hechizos?</p>` },
    { t:'La Luna en la magia', mas:true, h:`
      <p>La pregunta de clase sigue abierta, pero en otras asignaturas ya aparecen pistas:</p>
      <ul>
        <li><strong>Transformaciones:</strong> los hombres lobo cambian con la luna llena, y la hoja de mandrágora del animago se lleva de luna llena a luna llena.</li>
        <li><strong>Herbología:</strong> los Mooncalf solo salen esa noche. El caldero de plata responde a las fases.</li>
        <li><strong>Pociones:</strong> hay plantas que solo sirven si se recogen con luna llena, como la <em>Descurainia sophia</em> de la poción multijugos.</li>
      </ul>` },
    { t:'Eclipses', mas:true, h:`
      <figure>${dib('eclipse', 380, 'La Luna entre el Sol y la Tierra, con su sombra')}<figcaption>Eclipse solar: la sombra de la Luna llega a la Tierra</figcaption></figure>
      <div class="lado"><ul>
        <li><strong>Eclipse lunar.</strong> La Tierra se pone entre el Sol y la Luna. Solo puede ocurrir con luna llena. La Luna se ve rojiza, porque la única luz que le llega ha atravesado nuestra atmósfera.</li>
        <li><strong>Eclipse solar.</strong> La Luna se pone entre el Sol y la Tierra. Solo puede ocurrir con luna nueva.</li>
      </ul>${dib('luna-roja', 104, 'La Luna rojiza de un eclipse')}</div>
      <p>No hay eclipses todos los meses porque la órbita de la Luna está un poco inclinada.</p>
      ${aviso('Nunca se mira al Sol directamente, ni a simple vista ni con telescopio. Ni siquiera durante un eclipse.')}` },
    { t:'Astrología', h:`
      <p>Estudia las relaciones entre las posiciones de los astros. Se confunde a menudo con la astronomía, pero no son lo mismo:</p>
      <table>
        <tr><th></th><th>Astronomía</th><th>Astrología</th></tr>
        <tr><td>Pregunta</td><td>¿Qué es y cómo se mueve?</td><td>¿Qué significa su posición?</td></tr>
        <tr><td>Herramienta</td><td>Observación y cálculo</td><td>Interpretación</td></tr>
        <tr><td>En Hogwarts</td><td>Astronomía</td><td>Adivinación</td></tr>
      </table>
      <div class="lado"><p>Los centauros llevan siglos leyendo el cielo. Rara vez dan una respuesta clara, porque saben que hasta ellos pueden equivocarse.</p>${dib('centauro', 126, 'Un centauro que mira las estrellas')}</div>` },
    { t:'Observación de las estrellas', h:`
      <div class="lado"><p>Anotamos la posición y el movimiento de los cuerpos celestes para investigar su posible relación con la magia.</p>${dib('planisferio', 176, 'Un planisferio con constelaciones')}</div>
      <p>En cada anotación debe constar:</p>
      <ul class="junto">
        <li>Fecha, hora y lugar.</li>
        <li>Fase de la Luna y si hay nubes.</li>
        <li>Astro observado, dirección y altura sobre el horizonte.</li>
        <li>Dibujo de lo que se ve, no de lo que se debería ver.</li>
        <li>Cualquier cosa rara con la magia de esa noche.</li>
      </ul>` },
    { t:'Consejos para una noche en la torre', mas:true, h:`
      <div class="lado"><ul>
        <li>Los ojos tardan unos <strong>20 minutos</strong> en acostumbrarse a la oscuridad. Un solo Lumos y hay que empezar de nuevo.</li>
        <li>La luna llena tapa las estrellas débiles. Para verlas, mejor luna nueva.</li>
        <li>Con el brazo estirado, el meñique tapa 1° de cielo y el puño, unos 10°.</li>
        <li>Las estrellas parpadean y los planetas casi nada.</li>
        <li>Abrigo, y nadie se asoma.</li>
      </ul>${dib('torre-astro', 128, 'La torre de Astronomía de noche')}</div>` },
    { t:'Constelaciones para empezar', mas:true, h:`
      ${con('osa-mayor', 150, '<p><strong>Osa Mayor.</strong> Parece un cazo. Si se prolongan cinco veces las dos estrellas del borde se llega a la <strong>Polar</strong>, que marca el norte.</p>')}
      ${con('leo', 150, '<p><strong>Leo.</strong> El león, nuestro emblema. Se ve bien en primavera. Su estrella más brillante es <strong>Régulo</strong>, que significa «pequeño rey».</p>')}
      <p>En invierno manda <strong>Orión</strong>, con tres estrellas en fila. Siguiendo esa línea hacia abajo aparece <strong>Sirio</strong>, la más brillante de todo el cielo nocturno.</p>
      <p>La familia Black ponía a sus hijos nombres de estrellas: Sirius, Regulus y Bellatrix están las tres en el cielo.</p>` },
    { t:'Más allá de nuestro planeta', h:`
      <p>La magia que estudiamos en Encantamientos, Criaturas Mágicas y Pociones también afecta a todos los seres vivos. Hasta en los fenómenos que ocurren más allá de la Tierra podemos encontrarla.</p>` },
    { t:'Repaso', h:repaso([
      ['¿Qué estudia la astronomía?', 'El universo y los cuerpos celestes.'],
      ['¿En qué se diferencian la muggle y la mágica?', 'Miran el mismo cielo, pero se hacen preguntas distintas. La mágica estudia además la magia del universo.'],
      ['¿De dónde procede la luz de Lumos, según la clase?', 'De un grimorio oculto en el que brilla una estrella.'],
      ['¿Qué estudia la astrología?', 'Las relaciones entre las posiciones de los astros.'],
      ['¿Cuánto dura el ciclo de la Luna?', '29 días y medio.'],
      ['¿Una luna con forma de C crece o mengua?', 'Mengua, en el hemisferio norte.']
    ]) }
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
    { t:'Dos tipos de telescopio', mas:true, h:`
      <div class="lado"><ul>
        <li><strong>Refractor.</strong> Recoge la luz con una lente de cristal. Es el tubo largo de toda la vida, muy bueno para la Luna y los planetas.</li>
        <li><strong>Reflector.</strong> La recoge con un espejo curvo. Puede ser mucho más grande y sirve para objetos débiles, como galaxias y nebulosas.</li>
      </ul>${dib('refractor', 168, 'Un telescopio refractor abierto para ver sus lentes')}</div>
      <p>Lo que más importa no son los aumentos, sino el <strong>diámetro</strong> de la lente o del espejo: cuanto más ancho, más luz entra. Los aumentos se calculan así:</p>
      <p class="ecuacion">aumentos = <span class="q"><span>distancia focal del telescopio</span><span>distancia focal del ocular</span></span></p>
      <p>Con un telescopio de 1000 mm y un ocular de 25 mm se ven las cosas 40 veces más grandes.</p>` },
    { t:'Cómo se usa cada uno', mas:true, h:`
      <p class="sub">Medir la altura de una estrella con el astrolabio</p>
      <ol>
        <li>Colgarlo de la anilla para que quede vertical.</li>
        <li>Mirar la estrella a través de las dos rendijas de la regla giratoria.</li>
        <li>Leer en el borde los grados que marca la regla.</li>
      </ol>
      <p>Si la estrella es la Polar, esa altura coincide con la <strong>latitud</strong> del lugar.</p>
      <p class="sub">Usar un planisferio</p>
      <ol>
        <li>Girar el disco hasta que la hora coincida con la fecha.</li>
        <li>Sostenerlo sobre la cabeza, con el norte hacia el norte.</li>
        <li>Lo que aparece en la ventana es el cielo de ese momento.</li>
      </ol>
      <p class="sub">Leer un reloj solar</p>
      <p>La sombra del gnomon señala la hora. Es la hora del sol, que no siempre coincide con la del reloj de pared, y de noche o con nubes no funciona.</p>` },
    { t:'La luz que no se ve', mas:true, h:`
      <p>Los ojos solo captan una parte pequeña de la luz. Los muggles han construido un instrumento para casi cada una de las demás:</p>
      <table>
        <tr><th>Tipo de luz</th><th>Qué enseña</th><th>Con qué</th></tr>
        <tr><td>Radio</td><td>Gas frío y galaxias lejanas</td><td>Radiotelescopio</td></tr>
        <tr><td>Infrarroja</td><td>Estrellas que nacen dentro del polvo</td><td>Telescopio Webb</td></tr>
        <tr><td>Visible</td><td>Lo que vería el ojo</td><td>Telescopio óptico, Hubble</td></tr>
        <tr><td>Rayos X</td><td>Zonas muy calientes y agujeros negros</td><td>Telescopios espaciales</td></tr>
      </table>
      <p>El <strong>espectroscopio</strong> separa la luz en colores, como un prisma. Cada elemento deja unas rayas propias. El helio se descubrió así, en la luz del Sol, antes de encontrarlo en la Tierra.</p>` },
    { t:'Fechas que conviene recordar', mas:true, h:`
      <table>
        <tr><th>Año</th><th>Qué pasó</th></tr>
        <tr><td>1609</td><td>Galileo apunta un telescopio al cielo. Pocos meses después ve cuatro lunas de Júpiter</td></tr>
        <tr><td>1668</td><td>Newton construye el primer telescopio de espejo que funciona</td></tr>
        <tr><td>1781</td><td>William Herschel descubre Urano con un telescopio hecho por él</td></tr>
        <tr><td>1846</td><td>Se encuentra Neptuno donde los cálculos decían que tenía que estar</td></tr>
        <tr><td>1990</td><td>Se lanza el Hubble, que orbita a unos 500 km de altura</td></tr>
        <tr><td>2021</td><td>Se lanza el Webb, a un millón y medio de kilómetros de la Tierra</td></tr>
      </table>` },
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
    { t:'Cada instrumento muggle y su versión mágica', h:`
      <table>
        <tr><th>Para…</th><th>Muggles</th><th>Magos</th></tr>
        <tr><td>Ver de cerca</td><td>Telescopio óptico</td><td>Telescopio encantado</td></tr>
        <tr><td>Saber qué hay en el cielo</td><td>Planisferio</td><td>Carta estelar animada</td></tr>
        <tr><td>Ver las fases de la Luna</td><td>Tablas y cálculos</td><td>Lunascopio</td></tr>
        <tr><td>Entender las órbitas</td><td>Programas informáticos</td><td>Esfera armilar, planetario mágico</td></tr>
        <tr><td>Medir la altura</td><td>Astrolabio, sextante</td><td>Astrolabio mágico</td></tr>
        <tr><td>Evitar nubes y luces</td><td>Telescopio espacial</td><td>Filtro encantado</td></tr>
      </table>
      <p class="ojo">El resultado es parecido, pero el camino no. El muggle necesita calcular y el mago puede verlo directamente. El riesgo del mago es mirar sin entender lo que ve.</p>` },
    { t:'Qué instrumento elegir', mas:true, h:`
      <ul>
        <li><strong>Quiero dibujar los cráteres de la Luna:</strong> telescopio con pocos aumentos.</li>
        <li><strong>Quiero saber qué constelación tengo encima:</strong> planisferio o carta animada.</li>
        <li><strong>Quiero preparar una poción en cuarto menguante:</strong> lunascopio.</li>
        <li><strong>Quiero saber de qué está hecha una estrella:</strong> espectroscopio.</li>
        <li><strong>Quiero medir cuánto separa a dos planetas:</strong> sextante. Hace falta para el E.M.A.</li>
      </ul>` },
    { t:'Cuidado de los instrumentos', mas:true, h:`
      <ul>
        <li>No tocar las lentes. La grasa de los dedos las estropea.</li>
        <li>Quitar el polvo con un pincel suave antes de pasar un paño. Al revés, se rayan.</li>
        <li>Sacar el telescopio un rato antes de usarlo, para que se ponga a la temperatura de fuera. Si no, la imagen tiembla.</li>
        <li>Taparlo y guardarlo seco.</li>
        <li>No encantar un instrumento prestado.</li>
        <li>Nunca apuntarlo al Sol.</li>
      </ul>` },
    { t:'Conclusión', h:`
      <p class="ojo">Mientras que los muggles han perfeccionado la física de la luz, el tiempo y las lentes mediante tecnología ingeniosa (telescopios espaciales y espectroscopia), la astronomía mágica aprovecha encantamientos de enfoque, animación en tiempo real y protección contra el entorno para desvelar los secretos del cielo nocturno.</p>` },
    { t:'Repaso', h:repaso([
      ['¿Qué instrumento mide ángulos entre astros y horizonte?', 'El sextante.'],
      ['¿Qué analiza el espectroscopio?', 'La luz estelar, para conocer composición, temperatura y movimiento.'],
      ['¿Qué ventaja tiene un telescopio espacial?', 'Observa sin la interferencia de la atmósfera.'],
      ['¿Qué parte del reloj solar da sombra?', 'El gnomon.'],
      ['¿Qué muestra el lunascopio?', 'Las fases lunares, sin tablas ni cálculos.'],
      ['¿Qué hacen los telescopios encantados de Wiseacre’s?', 'Enfocan solos y filtran las nubes y la contaminación lumínica.']
    ]) }
  ] });

leccion('astronomia', {
  n:3, titulo:'El E.M.A., Efecto Mágico Astronómico',
  cierre:'planetas',
  temas:[
    { t:'¿Qué es el E.M.A.?', h:`
      <div class="lado"><p>El E.M.A. (Efecto Mágico Astronómico) permite calcular la cantidad de influencia mágica que un cuerpo celeste ejerce sobre otro planeta, normalmente la Tierra.</p>${dib('galaxia', 150, 'Una galaxia espiral')}</div>
      <p>Los principales cuerpos celestes que se estudian son planetas, estrellas, galaxias, lunas y satélites.</p>
      <p>Cada planeta puede ejercer una influencia mágica y adivinatoria diferente. El E.M.A. permite estimar cuánta de esa influencia llega hasta nosotros y cómo puede afectarnos.</p>
      <p class="ojo">El E.M.A. dice cuánto llega, no qué efecto produce. Dos astros con el mismo valor pueden influir de forma muy distinta.</p>
      <div class="ficha"><h4>Cuerpo celeste, para el examen</h4><p>Es, <strong>principalmente</strong>, algo que orbita sobre sí mismo o sobre otro cuerpo. Si la pregunta dice «principalmente», se refiere a esto.</p></div>` },
    { t:'La influencia de cada astro', h:`
      ${con('marte', 62, '<p><strong>Marte</strong> se relaciona con la violencia y los conflictos. Simboliza el peligro y la sangre, pero también la fuerza de voluntad y la obstinación.</p>')}
      ${con('jupiter', 62, '<p><strong>Júpiter</strong> puede aumentar la fuerza de los hechizos. Representa lo inevitable: los ciclos de la vida y los sucesos de gran magnitud, como las epidemias.</p>')}
      ${con('venus', 62, '<p><strong>Venus</strong> se relaciona con el amor.</p>')}
      ${con('saturno', 62, '<p><strong>Saturno</strong> habla de reflexión, empatía e imprudencia. Contiene un caos que prefiere guardarse, aunque le haga daño.</p>')}
      ${con('luna-llena', 62, '<p><strong>La Luna</strong> tiene una influencia mágica especialmente importante.</p>')}
      <p><strong>Mercurio</strong>, muy cerca del Sol, absorbe buena parte de su energía mágica y dirige una parte hacia la Tierra. <strong>Neptuno</strong> está en el extremo contrario.</p>` },
    { t:'El caso de Marte', h:`
      <p>Es el ejemplo que sale en el examen. Hay que distinguir dos valores:</p>
      <div class="dos">
        <div class="ficha centro">${dib('sol-ema', 92, 'El Sol')}<h4>7 de 10</h4><p>La influencia mágica que Marte recibe del Sol.</p></div>
        <div class="ficha centro">${dib('marte', 92, 'Marte')}<h4>4 de 10</h4><p>El valor al contar también la que nos transmite a nosotros. <strong>Es el que hay que tener en cuenta.</strong></p></div>
      </div>` },
    { t:'La fórmula del E.M.A.', h:`
      <p>El cálculo del E.M.A. se divide en cinco factores:</p>
      <p class="ecuacion">E.M.A. = <i>f</i> (D, θ, A, F, I)</p>
      <table>
        <tr><th></th><th>Factor</th><th>Pregunta que responde</th><th>Se mide en</th></tr>
        <tr><td>D</td><td>Distancia respecto al Sol</td><td>¿Cuánto recibe?</td><td>UA</td></tr>
        <tr><td>θ</td><td>Tamaño angular</td><td>¿Qué tamaño aparenta?</td><td>Grados</td></tr>
        <tr><td>A</td><td>Albedo</td><td>¿Cuánto refleja?</td><td>De 0 a 1</td></tr>
        <tr><td>F</td><td>Fase</td><td>¿Cuánta parte iluminada vemos?</td><td>De 0 a 1</td></tr>
        <tr><td>I</td><td>Interferencia</td><td>¿Le ayudan o le estorban otros?</td><td>Según el ángulo</td></tr>
      </table>
      <p>La <i>f</i> significa «depende de». La fórmula dice qué factores intervienen, no cómo se combinan.</p>
      <p class="ojo">La Luna suele presentar un E.M.A. muy elevado en comparación con los planetas, debido a su cercanía y a la cantidad de magia que refleja.</p>` },
    { t:'La doctora Ayesha S. Mansour', h:`
      <div class="lado inv"><p>Desarrolló esta teoría a partir del estudio del brillo de los planetas y de sus posibles influencias mágicas sobre la Tierra. Según la teoría de clase, observó durante años la relación entre el brillo aparente de los planetas y determinados acontecimientos.</p>${dib('mansour', 138, 'La doctora Mansour mirando al cielo')}</div>
      <ul>
        <li>Fue alumna de <strong>Hufflepuff</strong>.</li>
        <li>Dedicó <strong>10 años</strong> a esta investigación.</li>
        <li>Vio que la violencia era más frecuente cuando <strong>Marte</strong> brillaba con más intensidad, aunque no siempre coincidía con su brillo máximo.</li>
        <li>Defendía que conocer estas influencias ayuda a tomar mejores decisiones.</li>
      </ul>
      <p class="ojo">Se escribe <span class="nb">A-Y-E-S-H-A S.</span> <span class="nb">M-A-N-S-O-U-R</span>. Saldrá en el examen.</p>` },
    { t:'1. Distancia respecto al Sol', menor:true, h:`
      <div class="lado"><div><p>Determina la cantidad de luz y energía que recibe un cuerpo celeste.</p>
      <ul>
        <li>Cuanto más cerca está del Sol, más luz recibe. Cuanto más lejos está, menos.</li>
        <li>La luz se distribuye sobre una superficie cada vez mayor a medida que se aleja de su fuente.</li>
      </ul></div>${dib('sol-ema', 122, 'El Sol')}</div>
      <p>La cantidad de luz recibida <mark>disminuye con el cuadrado de la distancia</mark>:</p>
      <p class="ecuacion">L ∝ <span class="q"><span>1</span><span>d²</span></span></p>
      <p>En la teoría mágica del E.M.A., esta cantidad de luz influye también en la magia que el cuerpo puede reflejar hacia la Tierra.</p>` },
    { t:'Ejemplos con la distancia', mas:true, h:`
      <p>«Con el cuadrado» quiere decir que se multiplica la distancia por sí misma. Al doble de distancia no llega la mitad de luz, sino <strong>la cuarta parte</strong> (2 × 2 = 4). Al triple, la novena parte.</p>
      <table>
        <tr><th>Planeta</th><th>Distancia</th><th>Luz que recibe, si la Tierra recibe 1</th></tr>
        <tr><td>Mercurio</td><td>0,39 UA</td><td>6,6</td></tr>
        <tr><td>Venus</td><td>0,72 UA</td><td>1,9</td></tr>
        <tr><td>Tierra</td><td>1 UA</td><td>1</td></tr>
        <tr><td>Marte</td><td>1,52 UA</td><td>0,43</td></tr>
        <tr><td>Júpiter</td><td>5,2 UA</td><td>0,037 (1/27)</td></tr>
        <tr><td>Neptuno</td><td>30 UA</td><td>0,001 (1/900)</td></tr>
      </table>
      <p>La cuenta de Júpiter: 5,2 × 5,2 = 27. Recibe 27 veces menos luz que nosotros.</p>` },
    { t:'2. Tamaño angular', menor:true, h:`
      <p>Es el tamaño aparente que ocupa un cuerpo celeste desde nuestra perspectiva terrestre. No representa su tamaño real, sino el ángulo que ocupa en nuestro campo visual.</p>
      ${angulo()}
      <ul>
        <li>Un cuerpo más grande o más cercano suele ocupar un mayor tamaño angular.</li>
        <li>Cuanto mayor es su tamaño angular, más luz puede recibir nuestra observación desde él.</li>
        <li>En la teoría del E.M.A., también puede contribuir a que llegue más influencia mágica.</li>
        <li>Se mide mediante ángulos: grados, minutos y segundos de arco.</li>
      </ul>` },
    { t:'Tamaños angulares en el cielo', mas:true, h:`
      <p>Un grado tiene 60 minutos de arco (′) y un minuto tiene 60 segundos de arco (″).</p>
      <table>
        <tr><th>Astro</th><th>Tamaño angular</th></tr>
        <tr><td>Sol</td><td>Medio grado, unos 30′</td></tr>
        <tr><td>Luna</td><td>Medio grado, unos 30′</td></tr>
        <tr><td>Venus, en su mejor momento</td><td>1′</td></tr>
        <tr><td>Júpiter</td><td>Unos 45″</td></tr>
        <tr><td>Marte, en su mejor momento</td><td>25″</td></tr>
      </table>
      <p>El Sol es 400 veces más grande que la Luna, pero también está 400 veces más lejos. Por eso se ven iguales y la Luna puede taparlo entero en un eclipse.</p>` },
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
    { t:'El albedo de algunos astros', mas:true, h:`
      <table>
        <tr><th>Astro</th><th>Albedo aproximado</th><th>Por qué</th></tr>
        <tr><td>Venus</td><td>0,76</td><td>Está cubierto de nubes blancas</td></tr>
        <tr><td>Júpiter</td><td>0,50</td><td>Bandas de nubes claras</td></tr>
        <tr><td>Tierra</td><td>0,30</td><td>Mezcla de mar, nubes y hielo</td></tr>
        <tr><td>Marte</td><td>0,25</td><td>Polvo rojizo</td></tr>
        <tr><td>Luna</td><td>0,12</td><td>Roca gris oscura</td></tr>
      </table>
      <p>La Luna refleja poco, casi como el asfalto gastado. Si brilla tanto es porque está muy cerca: es un buen ejemplo de que ningún factor manda por sí solo.</p>` },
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
      <p>La interferencia puede aumentar o reducir la magia reflejada por los cuerpos celestes, aunque no suele llegar a duplicarla por completo ni a anularla totalmente.</p>` },
    { t:'Conjunción y sicigia', h:`
      <p>De todas las combinaciones de astros, estas dos son las más importantes:</p>
      <div class="dos">
        <div class="ficha"><h4>Conjunción</h4><p>Dos cuerpos celestes parecen encontrarse próximos en nuestro cielo.</p></div>
        <div class="ficha"><h4>Sicigia</h4><p>Varios cuerpos celestes están alineados.</p></div>
      </div>
      <p>En una conjunción la separación es muy pequeña, así que la interferencia es constructiva. La luna llena y la luna nueva son sicigias: Sol, Tierra y Luna quedan en línea.</p>` },
    { t:'Cómo estimar el E.M.A. de un astro', mas:true, h:`
      <ol>
        <li><strong>Distancia.</strong> ¿Está cerca del Sol o lejos?</li>
        <li><strong>Tamaño angular.</strong> ¿Se ve como un disco o como un punto?</li>
        <li><strong>Albedo.</strong> ¿Su superficie es clara u oscura?</li>
        <li><strong>Fase.</strong> ¿Qué parte iluminada vemos?</li>
        <li><strong>Interferencia.</strong> ¿Qué otros astros hay y a cuántos grados?</li>
        <li><strong>Conclusión.</strong> Alto, medio o bajo, y explicar por qué.</li>
      </ol>
      <div class="ficha"><h4>Ejemplo: la Luna llena</h4><p>Está a la misma distancia del Sol que nosotros. Su tamaño angular es enorme, medio grado. Refleja poco, pero la fase es 1 porque se ve entera. Si no hay nada cerca, no hay interferencia que contar. Resultado: <strong>muy alto</strong>.</p></div>
      <div class="ficha"><h4>Ejemplo: Neptuno</h4><p>Está 30 veces más lejos del Sol que nosotros y a simple vista ni se ve. Resultado: <strong>muy bajo</strong>, aunque tenga una superficie clara.</p></div>` },
    { t:'Importancia del E.M.A.', h:`
      <p>Permite estimar la influencia mágica que los cuerpos celestes ejercen sobre la Tierra. Según la teoría mágica:</p>
      <ul>
        <li>La Luna tiene una influencia muy elevada.</li>
        <li>Los planetas cercanos pueden tener un efecto más notable. Los muy lejanos reflejan menos luz y su influencia puede ser menor.</li>
        <li>La interferencia entre planetas puede reforzar o debilitar sus efectos.</li>
        <li>También influyen <strong>factores locales</strong>, que pueden aumentar, disminuir o cambiar el efecto.</li>
      </ul>
      <p class="sub">Para qué se usa</p>
      <ul>
        <li>Elegir momentos favorables para un hechizo o una poción.</li>
        <li>Entender las <strong>mareas</strong>, y con ellas a los seres vivos del mar y de la costa.</li>
        <li>Prever cambios en las <strong>plantas</strong> y los ingredientes.</li>
        <li>Saber si algunas <strong>criaturas</strong> estarán más tranquilas o más agresivas.</li>
        <li>Estudiar las maldiciones ligadas a la Luna, como la de los <strong>hombres lobo</strong>.</li>
      </ul>
      <p class="ojo">El estudio del E.M.A. puede ayudar a comprender las influencias astronómicas sobre la adivinación, los hechizos y la elaboración de pociones.</p>` },
    { t:'Por qué suben y bajan las mareas', mas:true, h:`
      <div class="lado"><div><p>La gravedad de la Luna tira del agua del mar. Hay dos mareas altas y dos bajas cada día, más o menos.</p>
      <p>Cuando el Sol y la Luna están alineados, en luna nueva y luna llena, sus fuerzas se suman y las mareas son mayores: son las <strong>mareas vivas</strong>. En los cuartos son más suaves: las <strong>mareas muertas</strong>.</p></div>${dib('marea', 168, 'El mar iluminado por la Luna')}</div>` },
    { t:'Repaso', h:repaso([
      ['¿Qué significan las siglas E.M.A.?', 'Efecto Mágico Astronómico.'],
      ['¿Cuáles son los cinco factores?', 'Distancia respecto al Sol, tamaño angular, albedo, fase e interferencia.'],
      ['¿Quién desarrolló la teoría y de qué casa era?', 'La doctora Ayesha S. Mansour, de Hufflepuff.'],
      ['¿Qué dos valores tiene Marte?', '7 de 10 por el Sol y 4 de 10 contando lo que nos transmite.'],
      ['¿Qué indica un albedo de 1?', 'Que la superficie refleja toda la luz que recibe.'],
      ['Dos astros separados 120°, ¿qué interferencia tienen?', 'Destructiva.'],
      ['¿Qué factor existe solo en la teoría mágica?', 'La interferencia.']
    ]) }
  ] });
