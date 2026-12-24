/* Defensa contra las Artes Oscuras. */

asignatura({ id:'defensa', breve:'Def', nombre:'Defensa contra las Artes Oscuras', corto:'Defensa', color:'#7d5a0c' });

leccion('defensa', {
  n:1, titulo:'Introducción a las Artes Oscuras',
  cierre:'tintero-dcao', adornos:['libros-dcao','vela','hipogrifo','varitas-cruzadas','farol'],
  temas:[
    { t:'Pregunta del día', h:`
      <p class="pregunta">¿Qué hace oscuro a un hechizo, el propio hechizo o quien lo lanza?</p>
      <div class="lado"><p>El profesor nos ha explicado que la oscuridad reside en la <strong>intención</strong> de quien usa la magia. La luz y la oscuridad existen en equilibrio. Lo que cuenta es el uso que hacemos de nuestros hechizos.</p>${dib('balanza-sol', 178, 'Una balanza que pesa el sol y la luna')}</div>` },
    { t:'El mismo hechizo, dos intenciones', mas:true, h:`
      <table>
        <tr><th>Hechizo</th><th>Para proteger</th><th>Para dañar</th></tr>
        <tr><td>Levioso</td><td>Sujetar en el aire a alguien que se cae</td><td>Dejar a alguien colgado para reírse de él</td></tr>
        <tr><td>Lumos</td><td>Iluminar el camino</td><td>Deslumbrar a quien va a cruzar un puente</td></tr>
        <tr><td>Severing Charm</td><td>Podar una planta o cortar una cuerda</td><td>Herir</td></tr>
      </table>
      <p>También hay quien defiende la postura contraria: que ciertos hechizos son oscuros en sí mismos, porque solo sirven para hacer daño y hay que querer hacerlo para que funcionen. Las maldiciones imperdonables son el ejemplo que siempre se pone.</p>` },
    { t:'Las cinco categorías del Ministerio de Magia', h:`
      <div class="lado"><ul>
        <li><strong>Hechizos oscuros.</strong> Buscan dañar o someter a otros.</li>
        <li><strong>Pociones oscuras.</strong> Preparados con fines perjudiciales.</li>
        <li><strong>Criaturas oscuras.</strong> Seres vinculados a la oscuridad o que representan un peligro.</li>
        <li><strong>Artefactos u objetos oscuros.</strong> Contienen magia oscura.</li>
        <li><strong>Prácticas oscuras.</strong> Procedimientos y rituales de las Artes Oscuras.</li>
      </ul>${dib('calavera', 138, 'Una calavera con lirios amarillos')}</div>` },
    { t:'Un ejemplo de cada categoría', mas:true, h:`
      <ul>
        <li><strong>Hechizo:</strong> la maldición Imperius, que controla la voluntad de otra persona.</li>
        <li><strong>Poción:</strong> un veneno, o una poción normal dada a escondidas para someter a alguien.</li>
      </ul>
      ${con('dementor', 112, '<p><strong>Criatura: el dementor.</strong> Se alimenta de la felicidad y deja frío y desesperanza a su paso.</p>')}
      ${con('boggart', 112, '<p><strong>Criatura: el boggart.</strong> Vive en sitios cerrados y oscuros y adopta la forma de lo que más miedo da a quien tiene delante.</p>')}
      ${con('mano-gloria', 112, '<p><strong>Objeto: la mano de la gloria.</strong> Sostiene una vela cuya luz solo ve quien la lleva.</p>')}
      ${con('collar-maldito', 112, '<p><strong>Objeto: un collar maldito.</strong> Basta con tocarlo. Es la razón por la que no se cogen joyas desconocidas del suelo.</p>')}
      <ul><li><strong>Práctica:</strong> un ritual que exige hacer daño a un ser vivo.</li></ul>` },
    { t:'Cómo clasifica el Ministerio a las criaturas', mas:true, h:`
      <p>Cada criatura lleva entre una y cinco equis, según lo peligrosa que sea:</p>
      <table>
        <tr><th>Nivel</th><th>Significado</th><th>Ejemplo</th></tr>
        <tr><td>X</td><td>Aburrida</td><td>Gusarajo</td></tr>
        <tr><td>XX</td><td>Inofensiva, se puede domesticar</td><td>Mooncalf, bowtruckle</td></tr>
        <tr><td>XXX</td><td>Un mago competente puede con ella</td><td>Hipogrifo</td></tr>
        <tr><td>XXXX</td><td>Peligrosa, pide conoci&shy;mientos de experto</td><td>Esfinge</td></tr>
        <tr><td>XXXXX</td><td>Mata magos, imposible de domesticar</td><td>Dragón, acromántula</td></tr>
      </table>
      <p>Los centauros y los unicornios llevan cuatro equis, pero no por malvados: es una forma de decir que hay que tratarlos con mucho respeto.</p>` },
    { t:'Hechizos de menor a mayor gravedad', h:`
      <div><div class="grado g1"><h4>Jinx · Maleficio · Leve</h4><p>Provoca molestias o perjuicios menores.</p></div>
      <div class="grado g2"><h4>Hex · Embrujo · Moderado</h4><p>Puede causar daños físicos o alteraciones.</p></div>
      <div class="grado g3"><h4>Curse · Maldición · Grave</h4><p>Puede provocar sufrimiento, daños permanentes e incluso la muerte.</p></div></div>` },
    { t:'Ejemplos de cada nivel', mas:true, h:`
      <table>
        <tr><th>Hechizo</th><th>Nivel</th><th>Efecto</th></tr>
        <tr><td>Levicorpus</td><td>Maleficio (jinx)</td><td>Cuelga a la víctima por un tobillo</td></tr>
        <tr><td>Impedimenta</td><td>Maleficio (jinx)</td><td>Frena o derriba a quien ataca</td></tr>
        <tr><td>Moco&shy;murciélago</td><td>Embrujo (hex)</td><td>Los mocos se convierten en murciélagos</td></tr>
        <tr><td>Embrujo punzante</td><td>Embrujo (hex)</td><td>Hincha y escuece la zona</td></tr>
        <tr><td>Confringo</td><td>Maldición (curse)</td><td>Hace estallar el objetivo</td></tr>
        <tr><td>Las imperdo&shy;nables</td><td>Maldición (curse)</td><td>Están en el tema siguiente</td></tr>
      </table>
      <p class="ojo">Las traducciones de jinx, hex y curse cambian de un libro a otro. En el examen valen las de clase: maleficio, embrujo y maldición.</p>` },
    { t:'Las maldiciones imperdonables', mas:true, h:`
      <p>Son tres, y el Ministerio las clasificó así en 1717. Usar cualquiera de ellas contra otra persona se castiga con cadena perpetua en <strong>Azkaban</strong>:</p>
      <ul>
        <li><strong>Imperius:</strong> somete la voluntad de la víctima. Con mucha fuerza mental se puede resistir.</li>
        <li><strong>Cruciatus:</strong> provoca un dolor insoportable.</li>
        <li><strong>Maldición asesina:</strong> mata al instante. No hay contrahechizo.</li>
      </ul>
      ${aviso('Se estudian para reconocerlas y saber que existen. No se practican nunca.')}` },
    { t:'Cuatro preguntas antes de sacar la varita', mas:true, h:`
      <ol>
        <li><strong>¿Hay peligro de verdad?</strong> Un susto o una broma no lo son.</li>
        <li><strong>¿Puedo irme?</strong> Retirarse a tiempo también es defenderse.</li>
        <li><strong>¿A quién puedo dar sin querer?</strong> Mirar quién hay detrás y a los lados.</li>
        <li><strong>¿Quiero proteger o quiero vengarme?</strong> Si es lo segundo, la varita se queda guardada.</li>
      </ol>
      <div class="lado"><p>Aquí es donde se nota la valentía de Gryffindor: en pararse a pensar cuando todo empuja a hacer lo contrario.</p>${dib('tintero-leon', 130, 'Un tintero con un león')}</div>` },
    { t:'Hechizo estudiado: Lumos', h:`
      <p class="sub">Encantamiento de iluminación</p>
      <div class="lado"><div><p>Enciende una luz en la punta de la varita. Tiene tres usos:</p>
      <ul>
        <li>Iluminar pasadizos, bosques y habitaciones oscuras.</li>
        <li>Revelar puertas, entradas o mensajes ocultos.</li>
        <li>Repeler a ciertas criaturas sensibles a la luz.</li>
      </ul></div>${dib('lumos', 214, 'Un pasillo del castillo iluminado con Lumos')}</div>
      <div class="ficha"><h4>Consejos de uso</h4><ul class="junto">
        <li>Varita un poco adelantada y a un lado, para no deslumbrarse.</li>
        <li>Para buscar una puerta oculta, luz rasante: pegada a la pared marca las rendijas.</li>
        <li>No apuntar a los ojos de nadie.</li>
        <li>En un duelo, la luz también dice dónde estás.</li>
      </ul></div>` },
    { t:'La familia de Lumos', mas:true, h:`
      <table>
        <tr><th>Hechizo</th><th>Efecto</th></tr>
        <tr><td>Lumos</td><td>Luz en la punta de la varita</td></tr>
        <tr><td>Lumos Máxima</td><td>Una luz mucho más intensa, para salas grandes</td></tr>
        <tr><td>Lumos Solem</td><td>Luz solar. Se estudia en Herbología</td></tr>
        <tr><td>Nox</td><td>Apaga la luz</td></tr>
      </table>
      <p>Lo inventó <strong>Levina Monkstanley</strong> en 1772. Trabajaba en el Departamento de Misterios y lo enseñó por primera vez cuando buscaba una pluma que se le había caído.</p>` },
    { t:'Hechizo estudiado: Nox', h:`
      <p class="sub">Contraencantamiento de Lumos</p>
      <div class="lado"><p>Apaga la luz que hemos encendido en la punta de la varita con Lumos.</p>${dib('nox', 214, 'El mismo pasillo a oscuras')}</div>
      <p>Parece poca cosa, pero tiene su utilidad: quedarse a oscuras a propósito para no ser visto, no asustar a una criatura nocturna o ver si hay otra luz más adelante.</p>
      <p>Es el primer <strong>contrahechizo</strong> que se aprende. Sirve de ejemplo para una idea que se repite todo el curso: quien aprende un hechizo tiene que aprender también a deshacerlo.</p>` },
    { t:'Principios de la defensa', mas:true, h:`
      <div class="lado"><ol>
        <li><strong>Evitar.</strong> El mejor duelo es el que no llega a empezar.</li>
        <li><strong>Protegerse.</strong> Primero el escudo y después el contraataque.</li>
        <li><strong>Desarmar.</strong> Sin varita, casi todos los rivales dejan de ser un peligro.</li>
        <li><strong>Avisar.</strong> Chispas rojas al aire y pedir ayuda a un profesor.</li>
      </ol>${dib('escudo-magico', 142, 'Un escudo de luz que sale de una varita')}</div>
      <div class="lado"><p>Los hechizos con los que se suele empezar, <strong>que aún no hemos dado</strong>, son estos:</p>${dib('desarme', 150, 'Una varita que salta por los aires')}</div>
      <table>
        <tr><th>Hechizo</th><th>Para qué sirve</th></tr>
        <tr><td>Protego</td><td>Levanta un escudo que devuelve los hechizos leves</td></tr>
        <tr><td>Expelliarmus</td><td>Quita la varita al rival</td></tr>
        <tr><td>Finite Incantatem</td><td>Termina los efectos de muchos hechizos</td></tr>
        <tr><td>Riddikulus</td><td>Contra el boggart: lo vuelve ridículo</td></tr>
        <tr><td>Expecto Patronum</td><td>Contra los dementores. Muy avanzado</td></tr>
      </table>` },
    { t:'Si encuentras un objeto sospechoso', mas:true, h:`
      <div class="lado"><ol>
        <li>No tocarlo, ni con guantes.</li>
        <li>Apartar a los demás.</li>
        <li>No lanzarle hechizos «a ver qué pasa».</li>
        <li>Recordar dónde está y avisar a un profesor.</li>
      </ol>${dib('libro-cadena', 140, 'Un libro cerrado con cadenas')}</div>
      <p>Un objeto oscuro puede parecer de lo más normal: un libro, un peine o una joya bonita.</p>` },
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
      <p>Las Artes Oscuras se dividen en cinco categorías: encantamientos, pociones, artefactos, <mark>criaturas</mark> y prácticas. Esta lección trata de las criaturas. El resumen de las cinco está en <a href="#defensa-1-3">la lección&nbsp;1</a>.</p>
      <p class="ojo">Que una criatura se estudie en Defensa no significa que sea malvada. Muchas solo atacan cuando sienten que su casa o su vida corren peligro.</p>` },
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
      </ul>${dib('sirena', 104, 'Una criatura del agua con una lanza')}</div>
      <p class="ojo">Estar en la lista de las bestias no los convierte en animales. Con un centauro se habla, y con mucho respeto.</p>` },
    { t:'Tres intentos de definir a un ser', mas:true, h:`
      <table>
        <tr><th>Quién</th><th>Es un ser quien…</th><th>Qué pasó</th></tr>
        <tr><td>Burdock Muldoon, siglo XIV</td><td>Camina sobre dos piernas</td><td>La reunión se llenó de criaturas de dos patas que no entendían nada</td></tr>
        <tr><td>Elfrida Clagg, poco después</td><td>Habla el idioma humano</td><td>Entraron trols que sabían cuatro frases y se quedó fuera la gente del agua</td></tr>
        <tr><td>Grogan Stump, 1811</td><td>Comprende las leyes mágicas y se hace responsable de ellas</td><td>Funcionó, y es la que se usa</td></tr>
      </table>
      <p>La gente del agua solo puede hablar su idioma, el sirenio, cuando está en la superficie. Los centauros se negaron a ir a la segunda reunión en protesta por esa exclusión.</p>` },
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
        <tr><td>XX</td><td>Imp y bowtruckle</td></tr>
        <tr><td>XXX</td><td>Escarbato, kneazle y diablillo de Cornualles</td></tr>
        <tr><td>XXXX</td><td>Fénix, demiguise y graphorn</td></tr>
        <tr><td>XXXXX</td><td>Basilisco y dragón</td></tr>
      </table>${dib('dragon', 140, 'La cabeza de un dragón que echa humo')}</div>
      ${aviso('El peligro no depende solo de las equis. También cuentan la situación y cómo nos comportemos ante la criatura.')}` },
    { t:'Las equis no miden la maldad', mas:true, h:`
      <div class="lado"><p>El <strong>fénix</strong> lleva cuatro equis y es pacífico. Las tiene porque muy pocos magos han conseguido ganarse su confianza.</p>${dib('fenix', 124, 'Un fénix con las alas abiertas')}</div>
      <p>El <strong>demiguise</strong> puede ser agresivo, pero suele ser tranquilo. Lo difícil es encontrarlo: se vuelve invisible.</p>
      <p>Las equis dicen <mark>cuánta preparación hace falta</mark>, nada más.</p>` },
    { t:'Fichas de criaturas', mas:true, h:`
      ${con('escarbato', 100, '<p><strong>Escarbato.</strong> Pequeño, negro y de hocico largo. Es cariñoso, pero le pierde todo lo que brilla y destroza una casa para conseguirlo.</p>')}
      ${con('kneazle', 100, '<p><strong>Kneazle.</strong> Parecido a un gato, con orejas enormes y cola de león. Muy listo: reconoce a la gente de la que no hay que fiarse.</p>')}
      ${con('demiguise', 100, '<p><strong>Demiguise.</strong> Un simio de pelo plateado y sedoso. Con ese pelo se tejen capas de invisibilidad.</p>')}
      ${con('graphorn', 100, '<p><strong>Graphorn.</strong> Vive en las montañas, tiene dos cuernos largos y muy mal genio. Su piel rechaza los hechizos.</p>')}
      ${con('basilisco', 100, '<p><strong>Basilisco.</strong> Serpiente gigante. Mata con la mirada y con el veneno, y huye del canto del gallo.</p>')}` },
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
    { t:'¿Diablillo, imp o hada?', mas:true, h:`
      ${con('diablillo-azul', 92, '<p><strong>Diablillo de Cornualles (XXX).</strong> Azul y chillón. Vuela, y tiene fuerza para levantar a una persona por las orejas.</p>')}
      ${con('imp', 92, '<p><strong>Imp (XX).</strong> De un tamaño parecido, pero marrón oscuro o negro. No vuela. Vive en orillas húmedas y se divierte con empujones y zancadillas.</p>')}
      ${con('hada', 92, '<p><strong>Hada (XX).</strong> Más pequeña, con alas de insecto. Tiene poca magia y es muy presumida: le encanta que la usen de adorno.</p>')}
      <p class="ojo">«Diablillo» se usa para el imp y para el de Cornualles, y no llevan las mismas equis. En el test de clase, «diablillos» a secas era XX.</p>` },
    { t:'Cómo actuar ante un diablillo', h:`
      <ol>
        <li><strong>Mantener la calma</strong> y no dejarse sorprender.</li>
        <li><strong>Ver cuántos hay.</strong> No es lo mismo uno que un enjambre.</li>
        <li><strong>Guardar</strong> lo que se pueda llevar: la varita, las gafas o los pergaminos.</li>
        <li>Si molesta o ataca, usar un hechizo para <strong>apartarlo o detenerlo</strong>.</li>
      </ol>
      <div class="dos">
        <div class="ficha"><h4>Flipendo</h4><p>Lo empuja y puede aturdirlo un momento.</p></div>
        <div class="ficha"><h4>Arresto Momentum</h4><p>Reduce o detiene su movimiento.</p></div>
      </div>
      <div class="lado"><p>La elección depende de la situación y de lo grave que sea el peligro.</p>${dib('jaula-abierta', 104, 'Dos diablillos azules escapan riéndose de una jaula abierta')}</div>` },
    { t:'Los bowtruckles', h:`
      <div class="lado"><p>Son criaturas pequeñas, de 20&nbsp;cm como mucho, y de aspecto adorable. Viven en los árboles y son sus <strong>guardianes</strong>. Con su cuerpo de corteza y ramitas cuesta mucho verlos.</p>${dib('bowtruckle', 170, 'Un bowtruckle trepa por una rama con musgo')}</div>
      <ul>
        <li>Suelen quedarse cerca de su árbol.</li>
        <li>Son <strong>defensivos</strong>: atacan si alguien amenaza el árbol donde viven.</li>
        <li>Usan los dedos para atacar los <strong>ojos</strong> o las <strong>manos</strong> de quien los molesta.</li>
        <li>Con esos dedos, finos y hábiles, también abren <strong>cerraduras</strong>.</li>
        <li>Si confían en alguien, son buenos compañeros.</li>
      </ul>` },
    { t:'Cómo ganarse su confianza', h:`
      <p>Se les puede ofrecer comida. Lo que más les gusta son las <strong>cochinillas</strong> y los <strong>huevos de hada</strong>.</p>
      <div class="lado"><ol>
        <li>Acercarse despacio y con las manos a la vista.</li>
        <li>No tocar el árbol ni arrancar nada.</li>
        <li>Dejar la comida cerca y apartarse.</li>
        <li>Esperar a que se acerque él.</li>
      </ol>${dib('cochinillas', 140, 'Un cuenco con cochinillas y unos huevos diminutos')}</div>
      <div class="lado inv"><p>No todos reaccionan igual. Unos son muy desconfiados y otros llegan a aceptar la compañía de una persona. Depende de su carácter y de <strong>cómo se los trate</strong>: nunca con violencia.</p>${dib('bowtruckle-mano', 140, 'Un bowtruckle sentado en la palma de una mano')}</div>` },
    { t:'Bowtruckles y varitas', h:`
      <div class="lado"><p>Los bowtruckles cuidan los árboles, y de los árboles sale la madera de las varitas. Por eso son <strong>clave para los fabricantes</strong>, como los Ollivander: para conseguir la madera hay que contar con su guardián.</p>${dib('arbol-varitas', 170, 'Un árbol muy viejo con luz dorada entre las ramas')}</div>
      <p>La naturaleza del árbol y las características de su madera influyen en las propiedades de la varita. En Encantamientos hay una lista de <a href="#encantamientos-2-12">maderas con carácter</a>.</p>` },
    { t:'Diablillos y bowtruckles, comparados', h:`
      <table>
        <tr><th></th><th>Diablillos</th><th>Bowtruckles</th></tr>
        <tr><td>Qué buscan</td><td>Gastar bromas</td><td>Proteger su árbol</td></tr>
        <tr><td>Carácter</td><td>Travieso y provocador</td><td>Defensivo</td></tr>
        <tr><td>Problema</td><td>Roban objetos personales</td><td>Atacan si se amenaza su hogar</td></tr>
        <tr><td>Con el trato</td><td>Sorprenden si van en grupo</td><td>Pueden ser buenos compañeros</td></tr>
      </table>
      <p class="ojo">El diablillo provoca; el bowtruckle se defiende. A uno se le aparta y al otro se le deja en paz.</p>` },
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
      <p class="sub">Maleficio de rechazo, en inglés Knockback Jinx</p>
      <div class="lado"><div><p>Empuja al objetivo y lo desestabiliza. De la punta de la varita sale una <strong>luz azul</strong>.</p>
      <ul>
        <li>Lo empuja hacia atrás.</li>
        <li>Puede hacerle perder el equilibrio.</li>
        <li>Puede aturdirlo un instante.</li>
        <li>Nos da <strong>distancia</strong> para protegernos.</li>
      </ul></div>${dib('flipendo', 210, 'Una varita lanza anillos de luz azul contra un muñeco')}</div>
      <p>Es un <strong>jinx</strong> o maleficio, <a href="#defensa-1-6">el nivel más leve</a>: el efecto pasa enseguida. Sirve contra algunas criaturas, no contra todas.</p>` },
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
    { t:'Practicar sin accidentes', mas:true, h:`
      <div class="lado"><ol>
        <li>Empezar con un muñeco o un cojín, no con un compañero.</li>
        <li>Mirar qué hay <strong>detrás</strong> del objetivo: lo que se empuja va a parar allí.</li>
        <li>Apuntar al cuerpo, nunca a la cara.</li>
        <li>No practicar cerca de escaleras, ventanas o fuego.</li>
        <li>Avisar en voz alta antes de lanzar.</li>
      </ol>${dib('cojines', 170, 'Un muñeco de prácticas junto a un montón de cojines')}</div>
      <table>
        <tr><th>Qué pasa</th><th>Qué probar</th></tr>
        <tr><td>El muñeco no se mueve</td><td>Imaginar el empujón antes de hablar</td></tr>
        <tr><td>Sale torcido</td><td>Terminar el gesto apuntando al centro</td></tr>
        <tr><td>El empujón nos echa hacia atrás</td><td>Un pie más adelantado que el otro</td></tr>
      </table>` },
    { t:'Hechizo estudiado: Arresto Momentum', h:`
      <div class="lado"><div><p>Frena la <strong>inercia</strong>: reduce o detiene el movimiento del objetivo. Sirve para:</p>
      <ul>
        <li>Amortiguar una caída.</li>
        <li>Parar una embestida.</li>
        <li>Frenar un objeto que viene hacia nosotros.</li>
      </ul></div>${dib('arresto', 170, 'Unos libros que caen despacio dentro de anillos dorados')}</div>
      <p>No empuja ni hiere, solo quita velocidad. Es la opción más segura si lo que se mueve es una persona.</p>
      <div class="ficha"><h4>La misma idea en el quidditch</h4><p>En 1711 la bruja Daisy Pennifold hechizó la quaffle para que cayera despacio, como si se hundiera en el agua. Así los cazadores podían recuperarla en el aire.</p></div>` },
    { t:'Hechizo estudiado: Verdimillius', h:`
      <div class="lado"><div><p>Produce un destello de <strong>chispas verdes</strong>. Es un hechizo de apoyo y de <strong>detección</strong>, no de ataque.</p>
      <ul>
        <li>Ilumina un momento lo que hay alrededor.</li>
        <li>Ayuda a descubrir algo escondido.</li>
        <li>Marca nuestra posición.</li>
      </ul></div>${dib('verdimillius', 170, 'Una varita que lanza chispas verdes')}</div>
      <p>No sustituye a <a href="#defensa-1-10">Lumos</a>: aquel mantiene la luz encendida y este dura lo que duran las chispas.</p>` },
    { t:'Los tres hechizos, de un vistazo', h:`
      <table>
        <tr><th>Hechizo</th><th>Qué hace</th><th>Cuándo usarlo</th></tr>
        <tr><td>Flipendo</td><td>Aparta y desesta&shy;biliza</td><td>Para ganar distancia</td></tr>
        <tr><td>Arresto Momentum</td><td>Frena</td><td>En caídas y embestidas</td></tr>
        <tr><td>Verdi&shy;millius</td><td>Suelta chispas verdes</td><td>Como apoyo y para detectar</td></tr>
      </table>` },
    { t:'¿Qué harías tú?', mas:true, h:`
      <table>
        <tr><th>Situación</th><th>Respuesta</th></tr>
        <tr><td>Un diablillo te quita la pluma y se ríe</td><td>Calma. Si no la suelta, un Flipendo flojo</td></tr>
        <tr><td>Un enjambre viene volando hacia ti</td><td>Arresto Momentum para frenarlo, y salir de allí</td></tr>
        <tr><td>Un compañero cae por la escalera</td><td>Arresto Momentum. Flipendo lo empeoraría</td></tr>
        <tr><td>Un bowtruckle te enseña los dedos</td><td>Protegerse los ojos y alejarse del árbol</td></tr>
        <tr><td>Algo se mueve entre los arbustos</td><td>Verdimillius, desde lejos</td></tr>
        <tr><td>Aparece una criatura de cinco equis</td><td>Ningún hechizo de esta lección. Irse y avisar</td></tr>
      </table>` },
    { t:'Un caso paso a paso', mas:true, h:`
      <div class="lado"><p>Una alumna busca ramas en el lindero del bosque. Al tocar un árbol, un bowtruckle le salta a la manga.</p>${dib('sendero', 190, 'Un sendero del bosque de noche, con ojos que brillan entre los árboles')}</div>
      <ol>
        <li><strong>Observar:</strong> enseña los dedos, pero no la sigue cuando se aparta.</li>
        <li><strong>Identificar:</strong> no está atacando, protege su árbol.</li>
        <li><strong>Valorar:</strong> basta con alejarse.</li>
        <li><strong>Elegir:</strong> ningún hechizo. Flipendo le haría daño y confirmaría que ella es una amenaza.</li>
        <li><strong>Concentrarse:</strong> movimientos lentos y la cara lejos de sus dedos.</li>
      </ol>
      <p>Deja unas cochinillas al pie del árbol, espera y se lleva una rama que ya estaba en el suelo.</p>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Bestias, seres y espíritus. Tres grupos, desde 1811.</li>
        <li>Las equis dicen cuánta preparación hace falta.</li>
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
