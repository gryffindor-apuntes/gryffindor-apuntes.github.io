/* Defensa contra las Artes Oscuras. */

asignatura({ id:'defensa', breve:'Def', nombre:'Defensa contra las Artes Oscuras', corto:'Defensa', color:'#7d5a0c' });

leccion('defensa', {
  n:1, titulo:'Introducción a las Artes Oscuras',
  cierre:'tintero-dcao', adornos:['libros-dcao','vela','hipogrifo','varitas-cruzadas','farol'],
  temas:[
    { t:'Pregunta del día', h:`
      <p class="pregunta">¿Qué hace oscuro a un hechizo, el propio hechizo o quien lo lanza?</p>
      <div class="lado"><p>El profesor nos ha explicado que la oscuridad reside en la <strong>intención</strong> de quien usa la magia. La luz y la oscuridad existen en equilibrio. Lo que cuenta es el uso que hacemos de nuestros hechizos.</p>${dib('balanza-sol', 178, 'Una balanza que pesa el sol y la luna')}</div>` },
    { t:'Las cinco categorías del Ministerio de Magia', h:`
      <div class="lado"><ul>
        <li><strong>Hechizos oscuros.</strong> Buscan dañar o someter a otros.</li>
        <li><strong>Pociones oscuras.</strong> Preparados con fines perjudiciales.</li>
        <li><strong>Criaturas oscuras.</strong> Seres vinculados a la oscuridad o que representan un peligro.</li>
        <li><strong>Artefactos u objetos oscuros.</strong> Contienen magia oscura.</li>
        <li><strong>Prácticas oscuras.</strong> Procedimientos y rituales de las Artes Oscuras.</li>
      </ul>${dib('calavera', 138, 'Una calavera con lirios amarillos')}</div>` },
    { t:'Hechizos de menor a mayor gravedad', h:`
      <div><div class="grado g1"><h4>Jinx · Maleficio · Leve</h4><p>Provoca molestias o perjuicios menores.</p></div>
      <div class="grado g2"><h4>Hex · Embrujo · Moderado</h4><p>Puede causar daños físicos o alteraciones.</p></div>
      <div class="grado g3"><h4>Curse · Maldición · Grave</h4><p>Puede provocar sufrimiento, daños permanentes e incluso la muerte.</p></div></div>` },
    { t:'Hechizo estudiado: Lumos', h:`
      <p class="sub">Encantamiento de iluminación</p>
      <div class="lado"><div><p>Enciende una luz en la punta de la varita. Tiene tres usos:</p>
      <ul>
        <li>Iluminar pasadizos, bosques y habitaciones oscuras.</li>
        <li>Revelar puertas, entradas o mensajes ocultos.</li>
        <li>Repeler a ciertas criaturas sensibles a la luz.</li>
      </ul></div>${dib('lumos', 214, 'Un pasillo del castillo iluminado con Lumos')}</div>` },
    { t:'Hechizo estudiado: Nox', h:`
      <p class="sub">Contraencantamiento de Lumos</p>
      <div class="lado"><p>Apaga la luz que hemos encendido en la punta de la varita con Lumos.</p>${dib('nox', 214, 'El mismo pasillo a oscuras')}</div>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Antes de sacar la varita, hay que pararse a pensar.</li>
        <li>No es lo mismo proteger a alguien que dejarse llevar por la rabia.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Dónde reside la oscuridad de un hechizo?', 'En la intención de quien usa la magia.'],
      ['¿Cuáles son las cinco categorías del Ministerio?', 'Hechizos, pociones, criaturas, artefactos u objetos y prácticas.'],
      ['Ordena de menor a mayor: hex, curse, jinx.', 'Jinx (leve), hex (moderado) y curse (grave).'],
      ['¿Qué tres usos tiene Lumos?', 'Iluminar, revelar cosas ocultas y repeler criaturas sensibles a la luz.'],
      ['¿Qué es Nox?', 'El contraencantamiento de Lumos.'],
      ['¿Qué hay que hacer antes de sacar la varita?', 'Pararse a pensar.']
    ]) }
  ] });

leccion('defensa', {
  n:2, titulo:'Diablillos, bowtruckles y el maleficio de rechazo',
  cierre:'farol', adornos:['escudo-magico','varitas-cruzadas'],
  temas:[
    { t:'Dónde encaja esta lección', h:`
      <p>Las Artes Oscuras se dividen en cinco categorías: encantamientos, pociones, artefactos, <mark>criaturas</mark> y prácticas. Esta lección trata de las criaturas. El resumen de las cinco está en <a href="#defensa-1-2">la lección&nbsp;1</a>.</p>` },
    { t:'Bestias, seres y espíritus', h:`
      <p>Las criaturas mágicas se reparten en tres grandes grupos. La clasificación es de <strong>1811</strong>, cuando el ministro de Magia era <strong>Grogan Stump</strong>.</p>
      ${con('graphorn', 104, '<p><strong>Bestias.</strong> No pueden razonar ni comprender las normas de la sociedad mágica como lo haría una persona. Se mueven por instinto y pueden ser agresivas si se sienten amenazadas.</p>')}
      ${con('sabios', 104, '<p><strong>Seres.</strong> Piensan, razonan y son capaces de comprender las leyes mágicas. Las brujas y los magos estamos en este grupo.</p>')}
      ${con('fantasma', 104, '<p><strong>Espíritus.</strong> Son entidades incorpóreas, de naturaleza distinta a las otras dos. Pueden manifestarse e interactuar con los vivos. Son curiosos y a veces buscan hacerse notar.</p>')}` },
    { t:'Centauros y gente del agua', h:`
      <div class="lado"><p>Piensan y razonan, pero <strong>no han querido que se los reconozca como seres</strong>. Por eso figuran como bestias.</p>${dib('centauro', 104, 'Un centauro')}</div>
      <div class="lado"><ul>
        <li>Por <strong>orgullo histórico</strong>.</li>
        <li>Para conservar su <strong>independencia</strong>.</li>
        <li>Para proteger sus <strong>territorios</strong>.</li>
      </ul>${dib('sirena', 104, 'Una criatura del agua con una lanza')}</div>` },
    { t:'La escala de peligrosidad', h:`
      <p>El Ministerio de Magia marca cada criatura con entre una y cinco equis:</p>
      <table>
        <tr><th>Nivel</th><th>Peligrosidad</th><th>Descripción</th></tr>
        <tr><td>X</td><td>Inofensiva</td><td>No representa un peligro importante</td></tr>
        <tr><td>XX</td><td>Poco peligrosa</td><td>Suele ser inofensiva, pero puede reaccionar si se la molesta</td></tr>
        <tr><td>XXX</td><td>Peligrosa</td><td>Puede causar daños y exige precaución</td></tr>
        <tr><td>XXXX</td><td>Muy peligrosa</td><td>Puede provocar heridas graves. Hacen falta conoci&shy;mientos para tratarla</td></tr>
        <tr><td>XXXXX</td><td>Extremada&shy;mente peligrosa</td><td>Es un peligro incluso para magos y brujas profesionales</td></tr>
      </table>` },
    { t:'Ejemplos vistos en clase', h:`
      <div class="lado"><table>
        <tr><th>Nivel</th><th>Criaturas</th></tr>
        <tr><td>XX</td><td>Imp</td></tr>
        <tr><td>XXX</td><td>Escarbato, kneazle y diablillo de Cornualles</td></tr>
        <tr><td>XXXX</td><td>Fénix, demiguise y graphorn</td></tr>
        <tr><td>XXXXX</td><td>Basilisco y dragón</td></tr>
      </table>${dib('dragon', 140, 'La cabeza de un dragón que echa humo')}</div>
      <div class="fila">${dib('escarbato', 92, 'Un escarbato abrazado a un reloj')}${dib('kneazle', 84, 'Un kneazle')}${dib('demiguise', 98, 'Un demiguise')}${dib('basilisco', 98, 'Un basilisco')}</div>
      ${aviso('El peligro no depende solo de las equis. También cuentan la situación y cómo nos comportemos ante la criatura.')}` },
    { t:'El control de las criaturas', h:`
      <p>El Ministerio tiene departamentos que estudian, registran y regulan las criaturas mágicas. Se encargan de:</p>
      <div class="lado"><ul>
        <li>Mantener un <strong>registro</strong> de las especies conocidas.</li>
        <li>Conocer sus características y su comportamiento.</li>
        <li>Controlar su peligrosidad y evitar accidentes.</li>
        <li>Proteger a las personas y también a las propias criaturas.</li>
        <li>Regular su convivencia con la comunidad mágica.</li>
      </ul>${dib('registro-criaturas', 160, 'Un registro abierto con dibujos de criaturas y una lupa')}</div>
      <p>Para eso sirve la escala: para saber qué precauciones hay que tomar <strong>antes</strong> de acercarse.</p>` },
    { t:'Los diablillos', h:`
      <p>Son criaturas traviesas a las que les gusta gastar bromas y molestar a quien tengan cerca.</p>
      <div class="lado"><ul>
        <li>Disfrutan causando pequeños problemas.</li>
        <li>Pueden <strong>robar</strong> objetos personales.</li>
        <li>Son molestos y provocadores.</li>
        <li>Uno solo se controla con facilidad.</li>
        <li>Muchos juntos pueden sorprendernos y son difíciles de controlar.</li>
      </ul>${dib('enjambre', 180, 'Un enjambre de diablillos azules destroza un libro')}</div>` },
    { t:'El diablillo de Cornualles', h:`
      <div class="lado"><ul>
        <li><strong>Nombre en inglés:</strong> Cornish pixie.</li>
        <li><strong>Tamaño:</strong> entre 15 y 20&nbsp;cm.</li>
        <li><strong>Color:</strong> azul eléctrico.</li>
        <li><strong>Nivel:</strong> XXX.</li>
        <li><strong>A solas:</strong> bromas leves.</li>
        <li><strong>En enjambre:</strong> un peligro real.</li>
      </ul>${dib('diablillo-azul', 180, 'Un diablillo de Cornualles con una pluma robada')}</div>
      <p>Se confunde a menudo con las hadas y con el imp, que son otras criaturas.</p>` },
    { t:'Cómo actuar ante un diablillo', h:`
      <ol>
        <li><strong>Mantener la calma</strong> y no dejarse sorprender.</li>
        <li>Si molesta o ataca, usar un hechizo para <strong>apartarlo o detenerlo</strong>.</li>
      </ol>
      <div class="dos">
        <div class="ficha"><h4>Flipendo</h4><p>Lo empuja y puede aturdirlo un momento.</p></div>
        <div class="ficha"><h4>Arresto Momentum</h4><p>Reduce o detiene su movimiento.</p></div>
      </div>
      <div class="lado"><p>La elección depende de la situación y de lo grave que sea el peligro.</p>${dib('jaula-abierta', 104, 'Dos diablillos azules escapan riéndose de una jaula abierta')}</div>` },
    { t:'Los bowtruckles', h:`
      <div class="lado"><p>Son criaturas pequeñas, de 20&nbsp;cm como mucho, y de aspecto adorable. Viven en los árboles y son sus <strong>guardianes</strong>.</p>${dib('bowtruckle', 170, 'Un bowtruckle trepa por una rama con musgo')}</div>
      <ul>
        <li>Suelen quedarse cerca de su árbol.</li>
        <li>Son <strong>defensivos</strong>: atacan si alguien amenaza el árbol donde viven.</li>
        <li>Usan los dedos para atacar los <strong>ojos</strong> o las <strong>manos</strong> de quien los molesta.</li>
        <li>Con esos dedos, finos y hábiles, también abren <strong>cerraduras</strong>.</li>
        <li>Si confían en alguien, son buenos compañeros.</li>
      </ul>` },
    { t:'Cómo ganarse su confianza', h:`
      <div class="lado"><p>Se les puede ofrecer comida, como <strong>cochinillas</strong> y <strong>huevos de hada</strong>. Si se gana su confianza, pueden ser buenos compañeros.</p>${dib('cochinillas', 140, 'Un cuenco con cochinillas y unos huevos diminutos')}</div>
      <div class="lado inv"><p>No todos reaccionan igual. Unos son muy desconfiados y otros llegan a aceptar la compañía de una persona. Depende de su carácter y de <strong>cómo se los trate</strong>: nunca con violencia.</p>${dib('bowtruckle-mano', 140, 'Un bowtruckle sentado en la palma de una mano')}</div>` },
    { t:'Bowtruckles y varitas', h:`
      <div class="lado"><p>Los bowtruckles protegen los árboles, y de los árboles sale la madera de las varitas. Por eso tienen una relación importante con los <strong>fabricantes</strong>, como Ollivander, que trabajan con diferentes tipos de madera.</p>${dib('arbol-varitas', 170, 'Un árbol muy viejo con luz dorada entre las ramas')}</div>
      <p>Cada madera puede aportar propiedades mágicas distintas. Influyen la naturaleza del árbol y las características de su madera.</p>` },
    { t:'Diablillos y bowtruckles, comparados', h:`
      <table>
        <tr><th></th><th>Diablillos</th><th>Bowtruckles</th></tr>
        <tr><td>Qué buscan</td><td>Gastar bromas</td><td>Proteger su árbol</td></tr>
        <tr><td>Carácter</td><td>Travieso y provocador</td><td>Defensivo</td></tr>
        <tr><td>Problema</td><td>Roban objetos personales</td><td>Atacan si se amenaza su hogar</td></tr>
        <tr><td>Con el trato</td><td>Sorprenden si van en grupo</td><td>Pueden ser buenos compañeros</td></tr>
      </table>
      <p class="ojo">El diablillo busca molestar y gastar bromas. El bowtruckle normalmente no ataca si no se amenaza su árbol o su integridad.</p>` },
    { t:'¿Atacar o defenderse?', h:`
      <p>Depende de la situación, del comportamiento de la criatura y del peligro que represente. Antes de lanzar un hechizo hay que:</p>
      <ol>
        <li><strong>Observar</strong> cómo se comporta.</li>
        <li><strong>Identificar</strong> si está atacando o si reacciona por miedo.</li>
        <li><strong>Valorar</strong> si hace falta defenderse.</li>
        <li><strong>Elegir</strong> el hechizo adecuado.</li>
        <li><strong>Mantener la concentración</strong> y controlar hacia dónde va el hechizo.</li>
      </ol>
      <p>No todas las criaturas son enemigas. Algunas solo se defienden cuando creen que su territorio o su seguridad están en peligro.</p>` },
    { t:'Hechizo estudiado: Flipendo', h:`
      <p class="sub">Maleficio de rechazo</p>
      <div class="lado"><div><p>Empuja al objetivo y lo desestabiliza. De la punta de la varita sale una <strong>luz azul</strong>.</p>
      <ul>
        <li>Lo empuja hacia atrás.</li>
        <li>Puede hacerle perder el equilibrio.</li>
        <li>Puede aturdirlo un instante.</li>
        <li>Nos da <strong>distancia</strong> para protegernos.</li>
      </ul></div>${dib('flipendo', 210, 'Una varita lanza anillos de luz azul contra un muñeco')}</div>
      <p>Puede utilizarse contra determinadas criaturas mágicas para apartarlas.</p>` },
    { t:'Cómo se lanza Flipendo', h:`
      <p class="sub">Movimiento de varita</p>
      <div class="lado"><p>Un desplazamiento en diagonal hacia la <strong>izquierda</strong> y después hacia la <strong>derecha</strong>.</p><svg class="gesto" viewBox="0 0 230 112" width="210" role="img" aria-label="Movimiento en forma de uve: primero a la izquierda y después a la derecha"><g fill="none" stroke="#2f6f9f" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M115 96L34 33M115 96L196 33" stroke-dasharray="9 7"/><path d="M50 33L32 31L38 48M180 33L198 31L192 48"/></g><circle cx="115" cy="96" r="5" fill="#2b1910"/><text x="58" y="78">1</text><text x="172" y="78" text-anchor="end">2</text></svg></div>
      <p class="sub">Concentración</p>
      <ul>
        <li>Fijar la atención en el adversario.</li>
        <li>Concentrarse en el objetivo.</li>
        <li>Visualizar cómo queremos empujarlo.</li>
        <li>Mantener la intención hasta que sale el hechizo.</li>
      </ul>` },
    { t:'Hechizo estudiado: Arresto Momentum', h:`
      <div class="lado"><div><p>Frena la <strong>inercia</strong>: reduce o detiene el movimiento del objetivo. Sirve para:</p>
      <ul>
        <li>Amortiguar una caída.</li>
        <li>Parar una embestida.</li>
      </ul></div>${dib('arresto', 170, 'Unos libros que caen despacio dentro de anillos dorados')}</div>` },
    { t:'Hechizo estudiado: Verdimillius', h:`
      <div class="lado"><div><p>Produce un destello de <strong>chispas verdes</strong>. Es un hechizo de apoyo y de <strong>detección</strong>.</p></div>${dib('verdimillius', 170, 'Una varita que lanza chispas verdes')}</div>` },
    { t:'Los tres hechizos, de un vistazo', h:`
      <table>
        <tr><th>Hechizo</th><th>Qué hace</th><th>Cuándo usarlo</th></tr>
        <tr><td>Flipendo</td><td>Aparta y desesta&shy;biliza</td><td>Para ganar distancia</td></tr>
        <tr><td>Arresto Momentum</td><td>Frena</td><td>En caídas y embestidas</td></tr>
        <tr><td>Verdi&shy;millius</td><td>Suelta chispas verdes</td><td>Como apoyo y para detectar</td></tr>
      </table>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Bestias, seres y espíritus. Tres grupos, desde 1811.</li>
        <li>Las equis dicen qué precauciones hay que tomar.</li>
        <li>Un diablillo es una broma; un enjambre, un problema.</li>
        <li>Al bowtruckle, cochinillas y paciencia.</li>
        <li>Flipendo: izquierda, derecha y luz azul.</li>
        <li>Primero observar. La varita, después.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿En qué tres grupos se dividen las criaturas mágicas?', 'Bestias, seres y espíritus.'],
      ['¿Quién era el ministro en 1811?', 'Grogan Stump.'],
      ['¿Por qué los centauros figuran como bestias?', 'Porque no quisieron ser reconocidos como seres, por orgullo e independencia.'],
      ['¿Qué significa XXXXX?', 'Extremadamente peligrosa, incluso para profesionales.'],
      ['Di dos criaturas de nivel XXXX.', 'Dos de estas: fénix, demiguise y graphorn.'],
      ['¿Cómo es un diablillo de Cornualles?', 'Azul eléctrico y de entre 15 y 20&nbsp;cm.'],
      ['¿Cuándo son peligrosos de verdad los diablillos?', 'Cuando van en enjambre.'],
      ['¿Qué protege un bowtruckle?', 'El árbol en el que vive.'],
      ['¿Qué comida se le puede ofrecer?', 'Cochinillas y huevos de hada.'],
      ['¿Qué hace Flipendo y de qué color es su luz?', 'Empuja y desestabiliza al objetivo. Su luz es azul.'],
      ['¿Qué hechizo frena una caída?', 'Arresto Momentum.'],
      ['¿Qué es lo primero que hay que hacer ante una criatura?', 'Observar cómo se comporta.']
    ]) }
  ] });
