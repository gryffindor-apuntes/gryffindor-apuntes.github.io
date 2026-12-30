/* Astronomía. */

asignatura({ id:'astronomia', breve:'Astro', nombre:'Astronomía', color:'#24407a', cinta:'#b4c3dc' });

leccion('astronomia', {
  n:1, titulo:'El cielo y la magia',
  cierre:'luna-nubes', adornos:['lechuza'],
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
      <p>Pregunta pendiente para clase: ¿cómo influye cada fase de la Luna en nuestros hechizos?</p>` },
    { t:'Astrología', h:`
      <p>Estudia las relaciones entre las posiciones de los astros.</p>` },
    { t:'Observación de las estrellas', h:`
      <div class="lado"><p>Anotamos la posición y el movimiento de los cuerpos celestes para investigar su posible relación con la magia.</p>${dib('planisferio', 176, 'Un planisferio con constelaciones')}</div>` },
    { t:'Más allá de nuestro planeta', h:`
      <p>La magia que estudiamos en Encantamientos, Criaturas Mágicas y Pociones también afecta a todos los seres vivos. Hasta en los fenómenos que ocurren más allá de la Tierra podemos encontrarla.</p>` },
    { t:'Repaso', h:repaso([
      ['¿Qué estudia la astronomía?', 'El universo y los cuerpos celestes.'],
      ['¿En qué se diferencian la muggle y la mágica?', 'Miran el mismo cielo, pero se hacen preguntas distintas. La mágica estudia además la magia del universo.'],
      ['¿De dónde procede la luz de Lumos, según la clase?', 'De un grimorio oculto en el que brilla una estrella.'],
      ['¿Qué estudia la astrología?', 'Las relaciones entre las posiciones de los astros.'],
      ['¿Para qué anotamos la posición de los astros?', 'Para investigar su posible relación con la magia.']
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
        <tr><td>Conocer las posiciones</td><td>Reloj astronómico y software</td><td>Esfera armilar y planetario mágico</td></tr>
        <tr><td>Medir la altura</td><td>Astrolabio, sextante</td><td>Astrolabio mágico</td></tr>
        <tr><td>Evitar nubes y luces</td><td>Telescopio espacial</td><td>Filtro encantado</td></tr>
      </table>` },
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
      <p>Cada planeta puede ejercer una influencia mágica y adivinatoria diferente. El E.M.A. permite estimar cuánta de esa influencia llega hasta nosotros y cómo puede afectarnos.</p>` },
    { t:'La influencia de cada astro', h:`
      ${con('marte', 62, '<p><strong>Marte</strong> se relaciona con la violencia y los conflictos.</p>')}
      ${con('jupiter', 62, '<p><strong>Júpiter</strong> puede aumentar la fuerza de los hechizos.</p>')}
      ${con('venus', 62, '<p><strong>Venus</strong> se relaciona con el amor.</p>')}
      ${con('luna-llena', 62, '<p><strong>La Luna</strong> tiene una influencia mágica especialmente importante.</p>')}` },
    { t:'La fórmula del E.M.A.', h:`
      <p>El cálculo del E.M.A. se divide en cinco factores:</p>
      <p class="ecuacion">E.M.A. = <i>f</i> (D, θ, A, F, I)</p>
      <table>
        <tr><th></th><th>Factor</th><th>Pregunta que responde</th></tr>
        <tr><td>D</td><td>Distancia respecto al Sol</td><td>¿Cuánta luz recibe?</td></tr>
        <tr><td>θ</td><td>Tamaño angular</td><td>¿Qué tamaño aparenta?</td></tr>
        <tr><td>A</td><td>Albedo</td><td>¿Cuánta refleja?</td></tr>
        <tr><td>F</td><td>Fase</td><td>¿Cuánta parte iluminada vemos?</td></tr>
        <tr><td>I</td><td>Interferencia</td><td>¿Lo refuerzan o lo debilitan otros?</td></tr>
      </table>
      <p class="ojo">La Luna suele presentar un E.M.A. muy elevado en comparación con los planetas, debido a su cercanía y a la cantidad de magia que refleja.</p>` },
    { t:'La doctora Ayesha S. Mansour', h:`
      <div class="lado inv"><p>Desarrolló esta teoría a partir del estudio del brillo de los planetas y de sus posibles influencias mágicas sobre la Tierra. Según la teoría de clase, observó durante años la relación entre el brillo aparente de los planetas y determinados acontecimientos.</p>${dib('mansour', 138, 'La doctora Mansour mirando al cielo')}</div>` },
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
        <li>Cuanto más alto es el albedo, más luz refleja el cuerpo celeste.</li>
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
      <figure>${dib('eclipse', 330, 'La Luna entre el Sol y la Tierra')}<figcaption>Bloqueo: un cuerpo se pone entre la luz y el observador</figcaption></figure>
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
    { t:'Importancia del E.M.A.', h:`
      <p>Permite estimar la influencia mágica que los cuerpos celestes ejercen sobre la Tierra. Según la teoría mágica:</p>
      <ul>
        <li>La Luna tiene una influencia muy elevada.</li>
        <li>Los planetas cercanos pueden tener un efecto más notable. Los muy lejanos reflejan menos luz y su influencia puede ser menor.</li>
        <li>La interferencia entre planetas puede reforzar o debilitar sus efectos.</li>
      </ul>
      <p class="ojo">El estudio del E.M.A. puede ayudar a comprender las influencias astronómicas sobre la adivinación, los hechizos y la elaboración de pociones.</p>` },
    { t:'Repaso', h:repaso([
      ['¿Qué significan las siglas E.M.A.?', 'Efecto Mágico Astronómico.'],
      ['¿Cuáles son los cinco factores?', 'Distancia respecto al Sol, tamaño angular, albedo, fase e interferencia.'],
      ['¿Quién desarrolló la teoría?', 'La doctora Ayesha S. Mansour.'],
      ['¿Qué indica un albedo de 1?', 'Que la superficie refleja toda la luz que recibe.'],
      ['Dos astros separados 120°, ¿qué interferencia tienen?', 'Destructiva.'],
      ['¿Qué factor existe solo en la teoría mágica?', 'La interferencia.']
    ]) }
  ] });
