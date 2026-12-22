/* Defensa contra las Artes Oscuras. */

asignatura({ id:'defensa', nombre:'Defensa contra las Artes Oscuras', corto:'Defensa', color:'#7d5a0c' });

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
