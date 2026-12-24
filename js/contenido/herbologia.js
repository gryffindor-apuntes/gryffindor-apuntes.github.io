/* Herbología. */

asignatura({ id:'herbologia', breve:'Herb', nombre:'Herbología', color:'#4b5f1d' });

leccion('herbologia', {
  n:1, titulo:'Introducción a la Herbología',
  cierre:'glicinia',
  temas:[
    { t:'¿Qué es la Herbología?', h:`
      <p>La Herbología es la disciplina que estudia las plantas mágicas y no mágicas, así como sus características y propiedades.</p>
      <p>No se queda en aprenderse nombres. Un herbólogo tiene que saber reconocer una planta, cultivarla, recolectarla en su momento y decidir para qué sirve y para qué no.</p>` },
    { t:'Las cuatro categorías de la Herbología', h:`
      <div class="dos">
        <div class="ficha centro">${dib('mortero', 150, 'Mortero con hojas y un frasco')}<h4>Botánica Medicinal</h4><p>Elaborar remedios y tratar enfermedades.</p></div>
        <div class="ficha centro">${dib('enredadera', 150, 'Enredadera de espinas y un escudo')}<h4>Botánica Protectora</h4><p>Defender personas, lugares u objetos.</p></div>
      </div>
      <div class="dos">
        <div class="ficha centro">${dib('libros-lupa', 150, 'Libros de botánica y una lupa')}<h4>Botánica Educativa</h4><p>Se centra en estudiar la botánica para comprender mejor la naturaleza.</p></div>
        <div class="ficha centro">${dib('glicinia', 150, 'Glicinia y un cenador')}<h4>Botánica Ornamental</h4><p>Su principal fin es decorativo.</p></div>
      </div>
      <div class="lado"><div>${aviso('Es muy importante recordar que una planta no necesita poseer magia para resultar útil o peligrosa. Un buen ejemplo es la <strong>adelfa</strong>: no posee magia, pero es peligrosa.')}</div><figure>${dib('adelfa', 146, 'Una adelfa en flor')}<figcaption>Adelfa (Nerium oleander)</figcaption></figure></div>
      <p class="ojo">Un buen herbólogo es una persona que puede comprender sus propiedades y características, y utilizar sus conocimientos para mejorar el mundo.</p>
      ${prestado('Hay herbólogos que llaman «mundanas» a las plantas no mágicas. En clase se evita, porque <b>suena despectivo</b>.')}` },
    { t:'Ejemplos de cada categoría', mas:true, h:`
      <table>
        <tr><th>Categoría</th><th>Plantas</th><th>Para qué</th></tr>
        <tr><td>Medicinal</td><td>Díctamo, aloe vera, manzanilla</td><td>Heridas, piel, digestión</td></tr>
        <tr><td>Protectora</td><td>Sauce Boxeador, lazo del Diablo</td><td>Cerrar el paso a un lugar</td></tr>
        <tr><td>Educativa</td><td>Díctamo, malvadulce</td><td>Aprender a sembrar y a cuidar</td></tr>
        <tr><td>Ornamental</td><td>Rosa, glicinia, narciso trompetero</td><td>Decorar</td></tr>
      </table>
      <p>Una misma planta puede estar en más de una categoría. La rosa decora, pero también se usa en infusiones y perfumes.</p>
      <p class="ojo">Ornamental no quiere decir inofensiva. La adelfa se planta en jardines y es venenosa si se ingiere, y puede irritar con solo tocarla.</p>` },
    { t:'Las partes de una planta', mas:true, h:`
      <div class="lado"><p>Cada parte cumple una función y puede tener un efecto distinto. En una receta, «hoja de» y «raíz de» no son intercambiables.</p>${dib('partes-planta', 132, 'Una planta entera con raíz, tallo, hojas, flor y fruto')}</div>
      <table>
        <tr><th>Parte</th><th>Función</th><th>Ejemplo de uso</th></tr>
        <tr><td>Raíz</td><td>Sujeta la planta y absorbe agua y nutrientes</td><td>Mandrágora, asfódelo</td></tr>
        <tr><td>Tallo</td><td>Sostiene y transporta la savia</td><td>Esquejes</td></tr>
        <tr><td>Hojas</td><td>Hacen la fotosíntesis y respiran</td><td>Díctamo, malvadulce</td></tr>
        <tr><td>Flor</td><td>Sirve para la reproducción</td><td>Lavanda, manzanilla</td></tr>
        <tr><td>Fruto</td><td>Protege las semillas</td><td>Escaramujo, el fruto del rosal</td></tr>
        <tr><td>Semilla</td><td>Contiene la planta nueva</td><td>Judía soporífera</td></tr>
      </table>` },
    { t:'Cómo identificar una planta', mas:true, h:`
      <p>Antes de tocarla, se observa y se responde a estas preguntas:</p>
      <div class="lado"><ol>
        <li><strong>¿Dónde crece?</strong> Bosque, orilla, roca, sombra o sol.</li>
        <li><strong>¿Cómo son las hojas?</strong> Forma, borde y si salen de una en una o por parejas.</li>
        <li><strong>¿Cómo es el tallo?</strong> Leñoso, tierno, con pelos o con espinas.</li>
        <li><strong>¿Tiene flor o fruto?</strong> Color, número de pétalos y época.</li>
        <li><strong>¿Huele?</strong> Acercando el aire con la mano, sin meter la nariz.</li>
        <li><strong>¿Se mueve o hace ruido?</strong> Si es así, atrás y a avisar.</li>
      </ol>${dib('hojas-formas', 150, 'Cinco hojas de formas distintas')}</div>
      <p class="ojo">Con una sola pista no basta. Hay plantas curativas y venenosas con hojas casi iguales. Ante la duda, no se recolecta.</p>` },
    { t:'Ejemplo de ficha de planta', h:`
      <div class="ficha"><h4>Díctamo</h4><ul class="junto">
        <li><strong>Tipo:</strong> mágica, medicinal.</li>
        <li><strong>Luz:</strong> ninguna. Se marchita si se expone a ella.</li>
        <li><strong>Agua:</strong> dos chorros de Aguamenti.</li>
        <li><strong>Parte útil:</strong> las hojas.</li>
        <li><strong>Uso:</strong> la esencia de díctamo sirve para las heridas.</li>
        <li><strong>Precaución:</strong> no regar de más.</li>
      </ul></div>
      <p>Conviene hacer una ficha como esta de cada planta que salga en clase.</p>` },
    { t:'La Herbología en otras profesiones', h:`
      <p>Los conocimientos de Herbología no solo se aplican en esta asignatura, sino que también son fundamentales en distintas profesiones:</p>
      ${con('madera', 142, '<p><strong>Fabricación de varitas.</strong> La madera con la que se fabrican las varitas, junto con su núcleo, procede del mundo vegetal. Algunas maderas pueden demostrar mayor compatibilidad con ciertos magos.</p>')}
      ${con('caduceo', 142, '<p><strong>Sanadores.</strong> Reconocen y utilizan plantas medicinales para tratar distintas dolencias. Es importante no confundir unas plantas con otras, ya que pueden tener efectos contrarios.</p>')}
      ${con('caldero-lavanda', 142, '<p><strong>Pocionistas.</strong> Dependen en su mayoría de la Herbología para la elaboración de pócimas, ya que muchas de ellas requieren ingredientes de origen vegetal.</p>')}
      ${con('nido-setas', 142, '<p><strong>Equilibrio y sustento.</strong> Algunas plantas sirven de refugio, aportan alimento y ayudan a mantener el equilibrio de los ecosistemas.</p>')}` },
    { t:'El error más grave en cada oficio', h:`
      <ul>
        <li><strong>Fabricante de varitas:</strong> no conocer la madera. Saber sus propiedades ayuda a entender la varita, algo muy útil en un duelo.</li>
        <li><strong>Sanador:</strong> confundir dos plantas parecidas. Puede envenenar a quien intenta curar.</li>
        <li><strong>Pocionista:</strong> equivocarse en la cantidad. Un exceso puede volver tóxico el preparado.</li>
      </ul>` },
    { t:'Maderas de varita', mas:true, h:`
      <table>
        <tr><th>Madera</th><th>Lo que se dice de ella</th></tr>
        <tr><td>Acebo</td><td>Protectora. Ayuda a quien tiene que dominar su mal genio</td></tr>
        <tr><td>Roble</td><td>Fiel en lo bueno y en lo malo. Pide valor y lealtad</td></tr>
        <tr><td>Sauce</td><td>Buena para sanar. Elige a gente con más talento del que cree tener</td></tr>
        <tr><td>Tejo</td><td>Muy rara. Vinculada a la vida y a la muerte</td></tr>
        <tr><td>Avellano</td><td>Sensible: refleja el estado de ánimo de su dueño</td></tr>
        <tr><td>Fresno</td><td>De un solo dueño. Pierde fuerza si se regala</td></tr>
      </table>
      <p>De cada especie solo unos pocos árboles dan madera de varita. Se reconocen porque suelen tener <strong>bowtruckles</strong> viviendo en ellos.</p>` },
    { t:'Los invernaderos', mas:true, h:`
      <p>En Hogwarts las clases se dan en los invernaderos, que están ordenados por peligro. En el primero están las plantas tranquilas. En el tercero hay ejemplares más interesantes y mucho más peligrosos, y no se entra sin permiso.</p>
      <ul>
        <li>El cristal deja pasar la luz y guarda el calor, y así se puede cultivar todo el año.</li>
        <li>Cada zona tiene su temperatura y su humedad. Hay que cerrar siempre la puerta.</li>
        <li>Las plantas que no se llevan bien se separan: unas atacan y otras quitan el alimento a las vecinas.</li>
      </ul>` },
    { t:'Cualidades fundamentales del herbólogo', h:`
      <p>No todas las plantas se deben manipular de igual forma, por ello debemos desarrollar tres cualidades fundamentales:</p>
      <div class="lado"><ol class="junto">
        <li><strong>Morfología.</strong> Conocer que cada planta tiene una apariencia diferente.</li>
        <li><strong>Comprensión.</strong> Entender que cada planta tiene su cuidado y crecimiento particular.</li>
        <li><strong>Indicaciones.</strong> Seguir las indicaciones de cada especie para evitar ponernos en peligro.</li>
      </ol>${dib('planta-raices', 170, 'Una planta completa, con sus raíces')}</div>` },
    { t:'Repaso', h:repaso([
      ['¿Qué estudia la Herbología?', 'Las plantas mágicas y no mágicas, sus características y sus propiedades.'],
      ['¿Cuáles son las cuatro categorías?', 'Medicinal, protectora, educativa y ornamental.'],
      ['¿Es mágica la adelfa?', 'No, y aun así es peligrosa.'],
      ['¿Por qué no se dice «plantas mundanas»?', 'Porque suena despectivo.'],
      ['¿Qué tres cualidades tiene un buen herbólogo?', 'Morfología, comprensión y seguir las indicaciones.'],
      ['¿Qué relación hay entre Herbología y varitas?', 'La madera procede del mundo vegetal, y sus propiedades influyen en la varita.']
    ]) }
  ] });

leccion('herbologia', {
  n:2, titulo:'Herramientas, abonos y calderos',
  cierre:'raiz-mandragora',
  temas:[
    { t:'Herramientas de trabajo', h:`
      <div class="lado"><p><strong>Guantes de piel de dragón.</strong> Protegen frente a espinas, mordeduras y sustancias irritantes o mágicas, que pueden absorberse por la piel.</p>${dib('guantes', 118, 'Guantes de piel de dragón')}</div>
      <div class="lado"><p><strong>Orejeras protectoras.</strong> Necesarias para trabajar con plantas como las mandrágoras, que al arrancarlas lloran como un bebé. Hay que ajustarlas bien: un hueco pequeño basta para oírlas.</p>${dib('orejeras', 104, 'Orejeras protectoras')}</div>
      <p><strong>Varita.</strong> Herramienta muy útil, ya que con ella podemos evitar el contacto directo y hacer varias cosas con la planta: darle agua, luz, recortarla, etc.</p>
      <div class="lado"><p><strong>Resto de ropajes.</strong> Calzado cerrado, por si cae una maceta, delantal, traje… y la máscara protectora, que es necesaria cuando trabajamos con plantas que desprenden vapores.</p>${dib('mascara', 122, 'Máscara protectora')}${dib('delantal', 84, 'Delantal de cuero')}</div>
      <div class="lado"><p><strong>Otras herramientas para plantas no mágicas.</strong> Pala, rastrillo, regadera…</p>${dib('regadera-pala', 140, 'Una regadera y una pala de mano')}</div>` },
    { t:'Qué ponerse según la planta', mas:true, h:`
      <table>
        <tr><th>Si la planta…</th><th>Hace falta</th></tr>
        <tr><td>Tiene espinas o muerde</td><td>Guantes gruesos y manga ajustada</td></tr>
        <tr><td>Grita</td><td>Orejeras, puestas antes de empezar</td></tr>
        <tr><td>Suelta vapores o polen</td><td>Máscara y ventilación</td></tr>
        <tr><td>Escupe o segrega líquidos</td><td>Guantes, delantal y gafas</td></tr>
        <tr><td>Agarra</td><td>Varita a mano y no estar a solas</td></tr>
      </table>` },
    { t:'Seguridad en el invernadero', h:`
      <ul>
        <li><strong>Fuera capas y corbatas.</strong> Se enredan en las ramas y pueden ahogar.</li>
        <li><strong>Leer siempre las etiquetas.</strong> Una confusión puede acabar intoxicando a alguien.</li>
        <li><strong>No comer ni beber</strong> dentro, ni tocarse la cara con los guantes puestos.</li>
        <li><strong>Saber dónde está el botiquín.</strong> Hay esencia de díctamo para las heridas y antídotos contra los venenos más comunes, preparados con el profesor Draven.</li>
        <li><strong>Lavarse las manos</strong> al salir.</li>
      </ul>` },
    { t:'Cuidar las herramientas', mas:true, h:`
      <ul>
        <li>Quitar la tierra después de cada uso. La humedad oxida el metal.</li>
        <li>Limpiar la hoja de las tijeras entre planta y planta. Así no se contagian los hongos.</li>
        <li>Mantener el filo: un corte limpio cicatriza y uno machacado se pudre.</li>
        <li>Revisar los guantes a contraluz. Si se ve un agujero, no sirven.</li>
        <li>Guardar las orejeras secas y por parejas.</li>
      </ul>` },
    { t:'Tipos de abono', h:`
      <p>El abono devuelve a la tierra los nutrientes que la planta gasta. Hay dos tipos:</p>
      <div class="lado inv"><ul>
        <li><strong>Estiércol de dragón.</strong> Uno de los más potentes. Lleva ácidos que el dragón no llega a absorber, así que <mark>hay que tratarlo antes de usarlo</mark>. Puede mezclarse o usarse solo. Es muy caro y solo sirve para plantas que puedan resistirlo.</li>
        <li><strong>Estiércol de Mooncalf.</strong> Mucho más suave. Se usa para plantas más delicadas o sin tanta resistencia.</li>
      </ul>${dib('sacos', 136, 'Un saco de estiércol de dragón y otro de Mooncalf')}</div>
      <table>
        <tr><th></th><th>De dragón</th><th>De Mooncalf</th></tr>
        <tr><td>Potencia</td><td>Muy alta</td><td>Suave</td></tr>
        <tr><td>Para</td><td>Plantas resistentes</td><td>Plantas delicadas</td></tr>
        <tr><td>Riesgo</td><td>Quema las raíces si no se trata</td><td>Bajo</td></tr>
        <tr><td>Precio</td><td>Muy caro</td><td>Más asequible</td></tr>
      </table>` },
    { t:'El Mooncalf', mas:true, h:`
      <div class="lado"><div><p>Es una criatura muy tímida, de ojos enormes y piel gris, que solo sale de su madriguera en las noches de <strong>luna llena</strong>. Entonces baila sobre las patas traseras y deja dibujos en los campos de cultivo.</p>
      <p>El estiércol se recoge después del baile y <strong>antes de que salga el sol</strong>. Es cuando mejor funciona.</p></div>${dib('mooncalf', 150, 'Un Mooncalf bailando')}</div>` },
    { t:'Qué lleva un abono', mas:true, h:`
      <p>Los abonos muggles llevan tres letras en el saco, N-P-K, y valen también para entender los nuestros:</p>
      <ul>
        <li><strong>N, nitrógeno:</strong> hojas y tallos. Si falta, la planta amarillea.</li>
        <li><strong>P, fósforo:</strong> raíces y flores. Si falta, crece poco y no florece.</li>
        <li><strong>K, potasio:</strong> frutos y resistencia al frío y a las plagas.</li>
      </ul>
      <p>El <strong>compost</strong> se hace en casa con restos de verdura, hojas secas y tierra. En unos meses queda oscuro y huele a bosque. No lleva carne ni plantas enfermas.</p>
      <p class="ojo">Abonar de más también mata. Es mejor poco y a menudo que mucho de una vez.</p>` },
    { t:'Lágrimas de centauro', h:`
      <div class="lado"><div><p>No es como tal estiércol. Son sustancias mágicas muy preciadas, pero muy difíciles de conseguir. Pueden <strong>revitalizar una planta incluso al borde de la muerte</strong>.</p>
      <p>Los centauros están conectados profundamente con el bosque. Aunque el Ministerio los marque como criaturas, poseen prácticamente la misma inteligencia que nosotros.</p>
      <p>Se pueden usar en todas las plantas, <strong>excepto en las de agua salada</strong>: son incompatibles.</p></div>${dib('lagrimas', 112, 'Un frasco con lágrimas de centauro')}</div>
      <p class="ojo">Solo se pueden conseguir las lágrimas teniendo confianza con uno de los centauros. Ni obligándolos, ni haciéndolos llorar, etc. Solo si confían en ti lo suficiente.</p>` },
    { t:'Trasplantar una mandrágora, paso a paso', mas:true, h:`
      <div class="lado"><ol>
        <li>Preparar la maceta nueva, más grande, con abono en el fondo.</li>
        <li>Ponerse las orejeras y comprobar que <strong>todo el grupo</strong> las lleva.</li>
        <li>Sujetar la planta por la base de las hojas y tirar con firmeza, de una vez.</li>
        <li>Meterla en la maceta nueva sin soltarla. Patalea y puede morder.</li>
        <li>Cubrirla de tierra hasta que solo asomen las hojas.</li>
        <li>Apretar un poco la tierra y regar.</li>
        <li>Quitarse las orejeras solo cuando el profesor haga la señal.</li>
      </ol>${dib('trasplante', 150, 'Unas manos con guantes cambian una planta de maceta')}</div>` },
    { t:'Los calderos', h:`
      <p>Con ellos también hacemos fertilizantes, mezclas y otros preparados vegetales. Su material nos permite usar estas mezclas:</p>
      <figure>${dib('calderos', 430, 'Cinco calderos: peltre, latón, cobre, plata y oro')}</figure>
      <ul>
        <li><strong>Peltre.</strong> Económico, sencillo y para principiantes. Funde a baja temperatura: si se pasa, el caldero se pierde y puede explotar.</li>
        <li><strong>Latón.</strong> Resistente y duradero, aguanta unos 982&nbsp;°C. Si se quema da una llama verde azulada y suelta zinc, que estropea la mezcla. No tolera bien las plantas muy reactivas.</li>
        <li><strong>Cobre.</strong> Muy buen conductor del calor, resistente y versátil. Funde a unos 1085&nbsp;°C. Es el más universal.</li>
        <li><strong>Plata.</strong> Se usa principalmente con las fases lunares, está vinculado a plantas nocturnas.</li>
        <li><strong>Oro.</strong> Muy resistente a sustancias corrosivas y a los ácidos vegetales, pero es excesivamente caro y no siempre merece la pena.</li>
      </ul>
      ${prestado('Cuidado con los calderos de oro falsos: son de <b>pirita</b>, el «oro de los tontos», y pueden explotar en la cara.')}
      ${aviso('Lo más importante es: los ropajes de protección, la varita y los tipos de estiércol.')}` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>La elección del material del caldero puede influir directamente en el resultado del preparado.</li>
        <li>Conviene usar unos guantes de buena calidad, que no sean finos.</li>
        <li>Las lágrimas de centauro son difíciles de obtener, pero sus propiedades son excepcionales.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Para qué planta son imprescindibles las orejeras?', 'Para la mandrágora.'],
      ['¿Por qué se quitan la capa y la corbata?', 'Porque se enredan en las plantas y pueden ahogar.'],
      ['¿Qué abono es más potente?', 'El estiércol de dragón. Hay que tratarlo antes.'],
      ['¿Con qué plantas no se usan las lágrimas de centauro?', 'Con las de agua salada.'],
      ['¿Cómo se consiguen esas lágrimas?', 'Ganándose la confianza de un centauro, sin obligarlo.'],
      ['¿Qué caldero se relaciona con las plantas nocturnas?', 'El de plata.'],
      ['¿Y el más barato para empezar?', 'El de peltre.']
    ]) }
  ] });

leccion('herbologia', {
  n:3, titulo:'Necesidades de las plantas',
  cierre:'malva-flor', adornos:['maceta-corte'],
  temas:[
    { t:'Necesidades de una planta', h:`
      <div class="lado"><p>Cada especie tiene unas necesidades particulares. Según el ejemplar, tenemos que conocer las necesidades básicas para que pueda desarrollarse: <strong>luz, agua, tierra y pH</strong>.</p>${dib('planta-morada', 158, 'Una planta de flores moradas')}</div>
      <p>Si una de las cuatro falla, las otras no la compensan. Una planta sin luz no mejora por regarla más.</p>` },
    { t:'La luz', h:`
      <div class="lado"><p>La luz es uno de los elementos principales para el crecimiento de las plantas. A través de ella, las plantas realizan la <mark>fotosíntesis</mark>, proceso por el que transforman la energía luminosa en energía química, necesaria para su desarrollo.</p>${dib('sol-peq', 104, 'Un sol')}</div>
      <div class="ficha"><h4>Tipos de exposición</h4><ul>
        <li><strong>Luz directa:</strong> algunas necesitan estar expuestas directamente a la luz.</li>
        <li><strong>Mucha luz (no directa):</strong> requieren gran cantidad de luz, pero de forma indirecta.</li>
        <li><strong>Oscuridad o sombra:</strong> se desarrollan mejor en ausencia de luz directa.</li>
      </ul></div>
      <div class="lado"><p class="ojo">Ejemplo: el díctamo no necesita luz, se marchita si se expone a ella.</p>${dib('dictamo', 124, 'Una planta de díctamo')}</div>
      ${aviso('Una exposición inadecuada puede debilitar la planta.')}` },
    { t:'Más sobre la exposición', h:`
      <ul>
        <li>La gran mayoría de las plantas mágicas necesita luz solar, pero no todas.</li>
        <li>Una planta delicada puede preferir la luz suave del <strong>atardecer</strong> a la del mediodía.</li>
        <li>El <strong>aloe vera</strong>, muy conocido entre los muggles, se quema al sol de mediodía en pleno verano. Prefiere algo de sombra y un riego suave.</li>
      </ul>
      <table>
        <tr><th>Exposición</th><th>Plantas</th></tr>
        <tr><td>Luz directa</td><td>Rosa, lavanda, malvadulce</td></tr>
        <tr><td>Mucha luz, no directa</td><td>Aloe vera</td></tr>
        <tr><td>Oscuridad o sombra</td><td>Díctamo, lazo del Diablo</td></tr>
      </table>` },
    { t:'La fotosíntesis', mas:true, h:`
      <p>La planta fabrica su propio alimento en las hojas. Toma dióxido de carbono del aire y agua de las raíces y, con la energía de la luz, produce azúcar y oxígeno:</p>
      <p class="ecuacion">6 CO<sub>2</sub> + 6 H<sub>2</sub>O + luz → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></p>
      <ul>
        <li>La <strong>clorofila</strong> es la sustancia que capta la luz. También es la que da el color verde.</li>
        <li>El aire entra por unos poros diminutos, los <strong>estomas</strong>, casi todos en la cara de abajo de la hoja.</li>
        <li>Si una planta amarillea, ha perdido clorofila y fabrica menos alimento.</li>
        <li>De noche no hay luz y no hay fotosíntesis, pero la planta sigue respirando.</li>
      </ul>` },
    { t:'La luz y la magia: Lumos Solem', h:`
      <p>En un espacio cerrado, donde no llega el sol, podemos obtener la luz necesaria mediante encantamientos.</p>
      <div class="lado"><p><strong>Lumos Solem</strong> genera una inmensa luz solar: crea un punto de luz que ilumina toda la maceta. Es útil para iluminar zonas oscuras o para plantas mágicas, como el lazo del Diablo.</p>${dib('solem', 128, 'Una varita con un sol en la punta')}</div>
      <div class="ficha"><h4>Cómo realizarlo</h4><ol class="junto">
        <li>Postura firme y segura.</li>
        <li>Concentrar la energía mágica como si imagináramos una fuente de luz en nosotros.</li>
        <li>Dirigir la punta de la varita hacia el ejemplar botánico que queremos iluminar.</li>
      </ol></div>
      <p class="ojo">Otorga luz solar durante 20 minutos.</p>
      <p>Si una planta necesita más tiempo, se lanza otra vez cuando la primera luz empieza a debilitarse. Dos a la vez no duran el doble.</p>` },
    { t:'El agua: Aguamenti', h:`
      <p>El agua es otro elemento importante. Permite transportar nutrientes, mantener los tejidos y favorecer el desarrollo de la planta. Debemos tener cuidado con la cantidad, ya que hay plantas que la necesitan y otras no.</p>
      <div class="lado"><div><p><strong>Aguamenti</strong> es el hechizo que sirve para hidratar la planta. Hace brotar un chorrito de agua limpia. Es para las plantas: no se recomienda beberla.</p><p class="ojo">Ejemplo: el díctamo necesita 2 chorros de Aguamenti.</p></div>${dib('regadera', 142, 'Una regadera')}</div>
      <ul>
        <li><strong>Regar de más es tan malo como no regar.</strong> Las raíces se pudren y la planta se ahoga.</li>
        <li><strong>Suculentas y cactus</strong> guardan agua y aguantan mucho tiempo sin riego.</li>
        <li><strong>Macetas con agujeros:</strong> dejan salir el agua que sobra.</li>
        <li><strong>Truco del dedo:</strong> meterlo en la tierra (con guante) hasta la raíz. Si sale húmedo, no se riega.</li>
      </ul>` },
    { t:'La tierra', h:`
      <div class="lado"><p>La tierra es muy importante, ya que aporta nutrientes. No todos los tipos de tierra son adecuados para todas las especies.</p>${dib('tierra-pala', 152, 'Un montón de tierra con una pala')}</div>
      <table>
        <tr><th>Suelo</th><th>Con el agua</th><th>Le va bien a…</th></tr>
        <tr><td>Arenoso</td><td>La deja pasar muy rápido</td><td>Cactus, lavanda</td></tr>
        <tr><td>Arcilloso</td><td>Apenas la filtra y se encharca</td><td>Plantas de mucha agua</td></tr>
        <tr><td>Mezcla de arena, limo y arcilla</td><td>Guarda la justa y aprovecha los nutrientes</td><td>Muchísimos cultivos</td></tr>
      </table>
      <p class="ojo">Prueba rápida: apretar un puñado de tierra húmeda. Si se deshace, tiene mucha arena. Si queda como plastilina, mucha arcilla.</p>` },
    { t:'El pH de la tierra', h:`
      <p>Otro aspecto importante es el pH del terreno, que determina su acidez o alcalinidad. Se mide en una escala del 0 al 14.</p>
      ${escalaPH()}
      <div class="lado"><ul class="junto">
        <li><strong>Inferior a 7:</strong> terreno ácido.</li>
        <li><strong>Igual a 7:</strong> terreno neutro.</li>
        <li><strong>Superior a 7:</strong> terreno alcalino.</li>
      </ul>${dib('medidor-ph', 82, 'Un detector de pH clavado en la tierra')}</div>
      <p>Podemos conocer el pH de la tierra con un <mark>detector de pH</mark>.</p>
      <p>La mayoría de las plantas prefiere un suelo <strong>ligeramente ácido o neutro</strong>. Por eso les sienta bien un fertilizante con ácidos, siempre que no se abuse.</p>
      <p class="ojo">Cuidar una planta no consiste en regarla durante un rato. Debemos tener en cuenta la luz, el agua, la tierra y el pH, además de las necesidades propias de cada especie.</p>` },
    { t:'El pH a simple vista: las hortensias', mas:true, h:`
      <div class="lado"><div><p>La hortensia cambia de color según la tierra. En suelo <strong>ácido</strong> da flores azules y en suelo <strong>alcalino</strong>, rosas. Entre medias salen moradas.</p>
      <p>Para hacerse una idea de la escala: el limón ronda el 2, el vinagre el 3, el agua pura el 7, el agua de mar el 8 y el jabón el 9 o el 10.</p></div>${dib('hortensias', 150, 'Una hortensia azul y otra rosa')}</div>` },
    { t:'El ciclo de vida de una planta', h:`
      <p>El desarrollo de una planta se divide en cuatro etapas principales:</p>
      ${con('brote', 92, '<p><strong>1. Germinación.</strong> Cuando la semilla se desarrolla y aparecen las primeras raíces.</p>')}
      ${con('crece', 92, '<p><strong>2. Crecimiento.</strong> La planta desarrolla tallos, hojas y su estructura vegetal. Revisar periódicamente hojas y raíces: si la maceta es pequeña, hay que trasplantarla a una más grande; de lo contrario, podría producir malformaciones o interrumpir su crecimiento.</p>')}
      ${con('madura', 92, '<p><strong>3. Maduración.</strong> La planta alcanza un desarrollo suficiente, produciendo flores y frutos.</p>')}
      ${con('frutos', 92, '<p><strong>4. Recolección.</strong> Cuando corresponde, recogemos los frutos o las partes de la planta en el momento adecuado y con las herramientas apropiadas.</p>')}
      <p>No es recomendable arrancar partes sin conocer su función y propiedades. Para realizar cortes de forma correcta se emplea el <mark>Severing Charm</mark>, que veremos más adelante.</p>` },
    { t:'El trasplante', h:`
      <p>Se empieza en una maceta pequeña y se cambia según crece la planta. Toca hacerlo cuando las raíces llenan la maceta o asoman por los agujeros.</p>
      <ol>
        <li>Regar un poco el día antes, para que la tierra salga entera.</li>
        <li>Elegir una maceta solo algo más grande, con agujeros.</li>
        <li>Sacar la planta sujetándola por la base, sin tirar del tallo.</li>
        <li>Colocarla a la misma altura que tenía y rellenar con tierra.</li>
        <li>Regar y dejarla unos días tranquila.</li>
      </ol>
      <p class="ojo">Después de un trasplante pueden cambiar sus necesidades. Algunas carnívoras piden el doble de alimento, y otras plantas hasta dos tercios menos.</p>` },
    { t:'Cómo recolectar', h:`
      <p>Se recoge una parte, como una flor o una hoja, sin arrancar la planta entera:</p>
      <div class="lado"><ul>
        <li><strong>Hojas:</strong> pocas de cada vez, empezando por las más viejas.</li>
        <li><strong>Raíz:</strong> se hace un pequeño hueco a un lado y se corta un trozo, sin matar la planta.</li>
        <li><strong>Tallo:</strong> puesto en agua echa raíces en unos días. Así se saca una planta nueva, que se llama <strong>esqueje</strong>.</li>
        <li><strong>Tentácula:</strong> suele sacarse entera y con cuidado. Antes conviene guardar alguna semilla.</li>
      </ul>${dib('esqueje', 112, 'Un esqueje echando raíces en un vaso de agua')}</div>` },
    { t:'¿Qué le pasa a mi planta?', mas:true, h:`
      <div class="lado"><p>Los síntomas se parecen mucho entre sí. Hay que mirar la tierra y las raíces antes de decidir:</p>${dib('planta-enferma', 116, 'Una planta mustia con hojas amarillas')}</div>
      <table>
        <tr><th>Síntoma</th><th>Causa probable</th><th>Qué hacer</th></tr>
        <tr><td>Hojas amarillas y tierra mojada</td><td>Exceso de riego</td><td>Dejar secar y revisar las raíces</td></tr>
        <tr><td>Puntas marrones y secas</td><td>Falta de agua</td><td>Regar poco a poco</td></tr>
        <tr><td>Tallos largos y pálidos</td><td>Falta de luz</td><td>Acercarla a la luz o Lumos Solem</td></tr>
        <tr><td>Manchas como quemaduras</td><td>Sol directo</td><td>Pasarla a la sombra</td></tr>
        <tr><td>Polvo blanco en las hojas</td><td>Hongos</td><td>Quitar las hojas y ventilar</td></tr>
        <tr><td>Deja de crecer</td><td>Maceta pequeña o sin abono</td><td>Trasplantar</td></tr>
      </table>` },
    { t:'Paciencia y cariño', h:`
      <p>Si una planta está marchita, no hay que echarle más agua sin saber qué le pasa. Si tiene remedio, se trata. Si además es muy importante, se puede recurrir a las lágrimas de centauro.</p>
      <p><em>¿Sirve de algo cantarles?</em> Muchos herbólogos creen que sí: las rosas prefieren canciones románticas y los árboles, himnos o sinfonías. Lo que de verdad cuenta es ser constante.</p>` },
    { t:'Para recordar', mano:true, h:`
      <ul>
        <li>Cuidar una planta requiere conocer bien sus necesidades.</li>
        <li>El díctamo no necesita luz y requiere 2 chorros de Aguamenti.</li>
        <li>La paciencia y la observación son fundamentales en Herbología.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Qué es la fotosíntesis?', 'El proceso por el que la planta transforma la energía luminosa en energía química.'],
      ['¿Cuánto dura Lumos Solem?', '20 minutos.'],
      ['¿Qué necesita el díctamo?', 'Dos chorros de Aguamenti y nada de luz.'],
      ['¿Qué suelo se encharca?', 'El arcilloso.'],
      ['Un pH de 5, ¿es ácido o alcalino?', 'Ácido, porque es inferior a 7.'],
      ['¿Cuáles son las cuatro etapas del ciclo de vida?', 'Germinación, crecimiento, maduración y recolección.'],
      ['¿Con qué hechizo se corta una planta?', 'Con el Severing Charm, que veremos más adelante.']
    ]) }
  ] });

leccion('herbologia', {
  n:4, titulo:'Plantas mágicas y no mágicas',
  cierre:'malvadulce', adornos:['dedalera'],
  temas:[
    { t:'Qué hace mágica a una planta', h:`
      <p>Una planta no es mágica solo porque se use en pociones o tenga propiedades medicinales. Para considerarla un ejemplar mágico debe cumplir <mark>al menos una</mark> de estas dos condiciones:</p>
      <div class="dos">
        <div class="ficha"><h4>Comportamiento extraño</h4><p>Se mueve de forma poco natural, crece rapidísimo, se alimenta de algo poco común o actúa como si percibiera su entorno.</p></div>
        <div class="ficha"><h4>Habilidades únicas</h4><p>Nos las concede a nosotros, como respirar bajo el agua o cambiar de apariencia, o son suyas, como emitir sonidos o desafiar la gravedad.</p></div>
      </div>
      <p class="ojo">Medicinal no significa mágica. La manzanilla alivia el dolor de tripa y no tiene nada de magia.</p>` },
    { t:'Plantas mágicas', h:`
      <div class="lado"><p>Las plantas mágicas tienen propiedades extraordinarias que se aprovechan en pociones, remedios y defensa.</p>${dib('carnivora', 118, 'Una planta carnívora')}</div>
      <ul>
        <li><strong>Comportamientos casi humanos:</strong> algunas plantas reaccionan ante las personas, pueden defenderse, atacar o atrapar a quienes se acercan.</li>
        <li><strong>Habilidades especiales:</strong> pueden otorgar capacidades al utilizarlas, como permitir bucear, respirar bajo el agua o resistir determinadas condiciones.</li>
        <li><strong>Desarrollo extraño:</strong> algunas crecen a gran velocidad, presentan formas inusuales o desarrollan características extraordinarias, como producir fuego.</li>
        <li><strong>Propiedades mágicas:</strong> pueden utilizarse en pociones, remedios, rituales y otros procedimientos mágicos.</li>
        <li><strong>Reacciones propias:</strong> algunas responden a estímulos externos, como el contacto, la luz, el calor o la presencia de depredadores.</li>
      </ul>
      ${aviso('Las plantas mágicas no siempre son inofensivas. Es importante conocer sus propiedades, sus necesidades y sus mecanismos de defensa antes de manipularlas.')}
      ${prestado('El <b>narciso trompetero</b> suena como una trompeta. No sirve para pociones: es ornamental, pero mágico por su sonido.', 'narciso')}` },
    { t:'Plantas no mágicas', h:`
      <div class="lado"><p>También son importantes en el mundo mágico. Aunque los muggles las utilizan habitualmente, los magos también pueden aprovechar sus propiedades.</p>${dib('margaritas', 104, 'Unas margaritas')}</div>
      <ul>
        <li>Sus propiedades y comportamientos suelen ser más conocidos y predecibles.</li>
        <li>Son más fiables para determinados usos y no suelen provocar reacciones mágicas inesperadas.</li>
        <li>Pueden utilizarse como ingredientes en pociones y preparaciones.</li>
        <li>Pueden combinarse con plantas mágicas para aprovechar las propiedades de ambas.</li>
      </ul>
      <div class="lado"><div class="ficha"><h4>Para qué se usan</h4><p><strong>Rosas:</strong> perfumería e infusión. <strong>Manzanilla y menta:</strong> digestivas. <strong>Aloe vera:</strong> para la piel. <strong>Lavanda:</strong> relajante.</p></div>${dib('manzanilla', 112, 'Manzanilla y lavanda')}</div>
      <p class="ojo">¡No necesitan ser mágicas para ser de gran utilidad! Pueden servir como ingredientes, complementos o bases para diferentes preparaciones.</p>` },
    { t:'Comparación', h:`
      <table>
        <tr><th></th><th>Mágicas</th><th>No mágicas</th></tr>
        <tr><td>Carácter</td><td>Impredecibles</td><td>Más estables</td></tr>
        <tr><td>En una poción</td><td>Posibles explosiones o cambios bruscos de temperatura</td><td>Menos reacciones inesperadas</td></tr>
        <tr><td>Cuándo se usan</td><td>Hay pociones que las exigen</td><td>Como alternativa, si cumplen la misma función</td></tr>
        <tr><td>Ejemplos</td><td>Díctamo, mandrágora, malvadulce, hiedra reptante</td><td>Rosa, lechuga, tomillo</td></tr>
      </table>
      <p class="ojo">Con una combinación nueva de plantas mágicas no se sabe qué va a suceder, a no ser que alguien la haya probado antes.</p>` },
    { t:'La rosa', h:`
      <div class="lado"><p>Es uno de los mejores ejemplos de planta no mágica con mucha utilidad. Es un arbusto, así que hay que contar con su anchura y con el espacio que necesita.</p>${dib('rosa', 100, 'Una rosa roja')}</div>
      <ul>
        <li><strong>Variedades:</strong> hay muchísimos colores y aromas. Algunas interactúan bien con la magia, pero siguen siendo no mágicas.</li>
        <li><strong>Usos:</strong> perfumes, aceites esenciales, agua de rosas, tinta y colorante.</li>
        <li><strong>Salud:</strong> alivia un poco la tos, y se dice que ayuda a regular el intestino.</li>
        <li><strong>Cada parte cuenta:</strong> el efecto cambia si se usa la flor, el tallo o las espinas, y también según con qué se mezcle.</li>
        <li><strong>Precaución:</strong> guantes de piel de dragón para las espinas.</li>
      </ul>` },
    { t:'¿Tienen conciencia las plantas?', h:`
      <p>Algunas plantas mágicas presentan comportamientos que pueden hacernos pensar que poseen consciencia. Son capaces de reaccionar ante el contacto, defenderse, atrapar a otros seres vivos o responder a determinados estímulos. Es un gran debate en Herbología:</p>
      <div class="dos">
        <div class="ficha"><h4>Teoría de la consciencia</h4><p>Determinadas plantas poseen una forma de consciencia que les permite percibir su entorno y reaccionar ante él.</p></div>
        <div class="ficha"><h4>Teoría de la supervivencia</h4><p>Estas respuestas son mecanismos de defensa y supervivencia, sin que exista una consciencia real.</p></div>
      </div>
      <p class="ojo">Una planta puede reaccionar ante un estímulo sin ser necesariamente consciente. Hay que diferenciar reacción, percepción, conciencia e inteligencia.</p>` },
    { t:'Cuatro palabras que no son lo mismo', mas:true, h:`
      <table>
        <tr><th>Palabra</th><th>Qué quiere decir</th><th>Ejemplo</th></tr>
        <tr><td>Reacción</td><td>Responde a un estímulo, sin más</td><td>Un girasol joven sigue al sol</td></tr>
        <tr><td>Percepción</td><td>Nota lo que tiene alrededor</td><td>El lazo del Diablo detecta la luz</td></tr>
        <tr><td>Conciencia</td><td>Se da cuenta de lo que le pasa</td><td>¿La mandrágora siente miedo? Es lo que se discute</td></tr>
        <tr><td>Inteligencia</td><td>Aprende y resuelve problemas</td><td>No se ha demostrado en ninguna planta</td></tr>
      </table>
      <p>La Herbología no niega ninguna de las dos teorías, y ambas conviven.</p>` },
    { t:'Mandrágora', h:`
      <div class="lado"><div><p>Planta mágica cuya raíz tiene aspecto humanoide, parecido al de un bebé.</p>
      <ul>
        <li>Cuando se extrae de la tierra, grita. El chillido es tan fuerte que puede provocarnos un <strong>desmayo</strong>.</li>
        <li>Durante su crecimiento presenta comportamientos parecidos a los humanos. Al madurar, similares a los de un adolescente.</li>
        <li>Se utiliza en pociones con propiedades restauradoras, como la que cura la petrificación.</li>
      </ul></div>${dib('mandragora', 150, 'Una mandrágora que chilla')}</div>
      <p><em>¿Por qué parece tener consciencia?</em> Su grito al ser extraída podría interpretarse como una reacción al daño o como un mecanismo de defensa. Además, su comportamiento durante el crecimiento recuerda al de los seres humanos.</p>
      <p><em>¿Planta o criatura?</em> Es el eterno debate. El Ministerio siempre la ha catalogado como ejemplar botánico.</p>` },
    { t:'El grito, según la edad', mas:true, h:`
      <p>Con una mandrágora joven, quien la oye sin protección pierde el conocimiento durante horas. El grito de una <strong>adulta es mortal</strong>. Por eso en clase solo se trabaja con plantones, y siempre con orejeras.</p>
      <p>Se sabe que han madurado cuando empiezan a intentar meterse en la maceta de las demás.</p>` },
    { t:'Sauce Boxeador', h:`
      <div class="lado"><div><p>Árbol mágico extremadamente agresivo que ataca mediante sus ramas.</p>
      <ul>
        <li>Reacciona violentamente ante quienes se acercan. Puede golpear y destruir objetos.</li>
        <li>Fue plantado en Hogwarts para proteger el acceso a un pasadizo secreto.</li>
      </ul></div>${dib('sauce', 172, 'El Sauce Boxeador')}</div>
      <p><em>¿Por qué parece tener consciencia?</em> No se limita a reaccionar como una planta normal, sino que cumple una función de protección. Su capacidad para defender un lugar sugiere cierto grado de percepción o comportamiento consciente.</p>` },
    { t:'Tentácula venenosa', h:`
      <div class="lado"><div><p>Planta mágica peligrosa que posee zarcillos móviles, espinas venenosas y una mordedura tóxica.</p>
      <ul>
        <li>Puede intentar atrapar o estrangular a quienes se acercan.</li>
        <li>Posee mecanismos de ataque y defensa.</li>
        <li>Es utilizada en las clases de Herbología de Hogwarts.</li>
      </ul></div>${dib('tentacula', 164, 'Una tentácula venenosa')}</div>
      <p><em>¿Por qué parece tener consciencia?</em> Mover los zarcillos hacia seres vivos y atraparlos puede parecer una conducta intencionada. Sin embargo, también podría tratarse de una reacción instintiva de captura o defensa.</p>` },
    { t:'Lazo del Diablo', h:`
      <div class="lado"><div><p>Planta formada por numerosos tallos y zarcillos que pueden atrapar a sus víctimas.</p>
      <ul>
        <li>Se enrolla alrededor de las personas y puede inmovilizar brazos y piernas. Cuanto más se lucha contra ella, más puede apretar.</li>
        <li>Prefiere los ambientes oscuros y húmedos. Reacciona ante la luz y el calor, alejándose de ellos.</li>
      </ul></div>${dib('lazo', 164, 'El Lazo del Diablo')}</div>
      <p><em>¿Por qué parece tener consciencia?</em> Atrapar a una persona y reaccionar a sus movimientos da la impresión de que percibe lo que sucede a su alrededor, pero no se confirma que tenga consciencia humana.</p>
      <div class="ficha"><h4>Cómo escapar</h4><ol class="junto">
        <li>Dejar de moverse y relajar el cuerpo.</li>
        <li>Sacar la varita sin tirones.</li>
        <li>Lanzar Lumos Solem hacia los tallos.</li>
        <li>Alejarse en cuanto afloje, hacia una zona con luz.</li>
      </ol></div>` },
    { t:'La col china mordedora', h:`
      <div class="lado"><p>Se pone junto al Sauce Boxeador como ejemplo de planta que podría tener conciencia, porque percibe a quien se acerca y reacciona. Es una col con dientes: se le da de comer con pinzas y nunca de frente.</p>${dib('col', 132, 'Una col china mordedora')}</div>` },
    { t:'Otros ejemplares mágicos', mas:true, h:`
      ${con('branquialga', 118, '<p><strong>Branquialga.</strong> Parece un puñado de colas de rata viscosas. Al comerla salen branquias y membranas en las manos, y se puede respirar bajo el agua durante una hora, más o menos.</p>')}
      ${con('bubotuberculo', 118, '<p><strong>Bubotubérculo.</strong> Una especie de babosa negra que crece de pie y está llena de bultos. Su pus quema la piel si se toca puro. Diluido, quita el acné.</p>')}
      ${con('mimbulus', 118, '<p><strong>Mimbulus mimbletonia.</strong> Parecida a un cactus gris con forúnculos en lugar de espinas. Si se la toca, lanza un líquido verde que huele fatal, aunque no es venenoso.</p>')}
      ${con('geranio', 118, '<p><strong>Geranio colmilludo.</strong> Un geranio con dientes. Muerde a quien acerca la mano.</p>')}` },
    { t:'La malvadulce', h:`
      <div class="lado"><div><p>Es un arbusto mágico y aromático que se encuentra por el bosque. Se utiliza en Herbología por sus propiedades y por su utilidad en determinadas preparaciones mágicas. Sus hojas activan las <strong>Pruebas de Merlín</strong>, por lo que es importante conocer su cultivo y mantenimiento.</p>
      <ul>
        <li><strong>Luz:</strong> mantener iluminación constante con Lumos Solem. Necesita luz para desarrollarse, a diferencia del díctamo.</li>
        <li><strong>Sustrato:</strong> necesita un buen sustrato para enraizar y crecer, con buen drenaje.</li>
        <li><strong>Riego:</strong> dos Aguamenti, sin encharcar. El exceso de humedad puede perjudicarla.</li>
        <li><strong>Mantenimiento:</strong> vigilar su estado y evitar tanto la falta como el exceso de agua.</li>
      </ul></div>${dib('malvadulce', 124, 'Una malvadulce en flor')}</div>
      <p>También puede usarse en pociones, aunque no es lo habitual. Es un buen ejemplo de habilidad única: su utilidad está en esa propiedad, no en su aspecto.</p>
      ${prestado('Hacen falta dos Lumos Solem, pero <b>no a la vez</b>: el segundo, cuando la luz del primero empieza a debilitarse.')}` },
    { t:'Díctamo y malvadulce, comparados', h:`
      <table>
        <tr><th></th><th>Díctamo</th><th>Malvadulce</th></tr>
        <tr><td>Luz</td><td>Ninguna</td><td>Constante, con dos Lumos Solem</td></tr>
        <tr><td>Agua</td><td>2 Aguamenti</td><td>2 Aguamenti</td></tr>
        <tr><td>Crecimiento</td><td>Más rápido</td><td>Más lento</td></tr>
        <tr><td>Uso</td><td>Curar heridas</td><td>Activar las Pruebas de Merlín</td></tr>
      </table>` },
    { t:'Las Pruebas de Merlín', h:`
      <div class="lado"><div><p>Son una serie de pruebas que miden la <strong>inteligencia</strong>, la <strong>habilidad</strong> y el <strong>ingenio</strong> de magos y brujas. Reúnen elementos de la naturaleza y distintos aspectos de la magia.</p>
      <p>Las hojas de malvadulce activan los mecanismos de las runas antiguas. Al superar cada prueba se revela un secreto.</p></div>${dib('runa', 112, 'Una piedra con una runa')}</div>` },
    { t:'Ideas clave para estudiar', h:`
      <ul>
        <li>Para ser mágica, una planta debe tener un comportamiento extraño o una habilidad única.</li>
        <li>Las plantas mágicas pueden poseer habilidades sobrenaturales y mecanismos de defensa.</li>
        <li>Las plantas no mágicas también son útiles y pueden combinarse con las mágicas.</li>
        <li>Una reacción ante un estímulo no demuestra necesariamente consciencia.</li>
        <li>Algunas plantas presentan comportamientos complejos, como la mandrágora o el Sauce Boxeador.</li>
        <li>La malvadulce necesita un buen sustrato, luz con Lumos Solem y riego moderado.</li>
      </ul>` },
    { t:'Repaso', h:repaso([
      ['¿Es mágica una planta por ser medicinal?', 'No. Cuenta cómo se comporta o qué habilidad tiene.'],
      ['¿Qué dos teorías hay sobre la conciencia?', 'La de la consciencia y la de la supervivencia.'],
      ['¿Qué cura la poción de mandrágora?', 'La petrificación.'],
      ['¿Para qué se plantó el Sauce Boxeador en Hogwarts?', 'Para proteger el acceso a un pasadizo secreto.'],
      ['¿Qué ahuyenta al lazo del Diablo?', 'La luz y el calor.'],
      ['¿Qué activan las hojas de malvadulce?', 'Las Pruebas de Merlín.'],
      ['¿Qué permite la branquialga?', 'Respirar bajo el agua durante un tiempo.']
    ]) }
  ] });
