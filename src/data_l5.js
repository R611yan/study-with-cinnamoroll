/* ================= L5 ================= */
C('L5-1',5,'婚姻狀態');
G('L5-1a','L5-1','Lección 5 目標與回顧','L5 講義第 1 頁',[
 N('L1 nombre／apellido；L2 nacionalidad／lenguas／país／ciudad／capital；L3 profesión＝trabajo／lugar de trabajo／estudios／número de teléfono／móvil／dirección／correo electrónico／código postal；L5 estado civil／edad o años／sexo；Mi familia（我的家人）。'),
 W('estado civil','婚姻狀態','n.m.'),
 W('edad','年齡','n.f.','edad 結尾 -dad／-edad 是陰性'),
 W('años','歲、年','n.m. pl.'),
 W('sexo','性別','n.m.'),
 W('familia','家庭、家人（整個家）','n.f.'),
 N('目標：Pedir y dar información sobre la familia（問與答家人的資訊）／Pedir un café en un bar（在酒吧點咖啡）／sobre el estado civil（婚姻狀態）／sobre la edad（年齡）。sobre＝關於（prep.）'),
 S('Pedir un café en un bar.','在酒吧點咖啡。','Pedir')
]);
G('L5-1b','L5-1','婚姻狀態：estar＋estado civil','L5 講義第 1 頁',[
 S('¿Qué estado civil tienes?','你的婚姻狀態是什麼？','estado','','¿Qué estado civil tienes/tiene?'),
 S('Estoy soltero.','我單身。','soltero','','Estoy soltero'),
 S('¿Cuál es tu estado civil?','你的婚姻狀態是什麼？','Cuál','','¿Cuál es tu/su estado civil?'),
 S('¿Cuál es el estado civil de Pepe?','Pepe 的婚姻狀態是什麼？','estado'),
 S('¿Estás casado?','你結婚了嗎？','casado','','¿Estás casado/a?'),
 S('No. Estoy soltero.','沒有，我單身。','soltero','','No. Estoy soltero/a'),
 S('¿Estás soltero?','你單身嗎？','soltero','','¿Estás soltero/a?'),
 S('Sí. Estoy soltero.','是，我單身。','Estoy','','Sí. Estoy soltero/a'),
 S('No. No estoy casado.','不，我沒結婚。','casado','','No. No estoy casado/a'),
 S('¿Pepe está casado?','Pepe 結婚了嗎？','casado'),
 S('¿Pepe está soltero?','Pepe 單身嗎？','soltero')
]);
G('L5-1c','L5-1','婚姻狀態單字與變位','L5 講義第 1 頁',[
 N('Estar＋estado civil：用 estar（不是 ser）。'),
 W('soltero/a','單身的','adj.','也有 solo/a＝獨自的'),
 W('casado/a','已婚的','adj.','casa（家）→ casarse（結婚）'),
 W('casarse','結婚','v. pron.'),
 S('Pepe se casa hoy.','Pepe 今天結婚。','casa'),
 W('divorciado/a','離婚的','adj.','divorciarse（v.）'),
 W('viudo/a','喪偶的','adj.','enviudarse（v.）'),
 W('separado/a','分居的','adj.','separarse（v.）'),
 W('prometido/a','訂婚的','adj.','prometerse（v.）'),
 S('Yo estoy soltero.','我單身。','estoy'),
 S('Tú estás casado.','你已婚。','estás'),
 S('Él está divorciado.','他離婚了。','está'),
 S('Ella está viuda.','她喪偶。','viuda'),
 S('Usted está separado.','您分居。','está')
]);

C('L5-2',5,'年齡、性別與節日');
G('L5-2a','L5-2','年齡：tener＋años','L5 講義第 1 頁',[
 N('問年齡用 tener（有幾歲），不用 ser。'),
 S('¿Qué edad tienes?','你幾歲？','edad'),
 S('Tengo veinte años.','我二十歲。','Tengo','…años','Tengo … años'),
 S('¿Cuál es tu edad?','你的年齡是多少？','Cuál'),
 S('¿Cuál es la edad de Pepe?','Pepe 的年齡是多少？','edad'),
 S('¿Cuántos años tienes?','你幾歲？','años'),
 S('¿Cuántos años tiene Pepe?','Pepe 幾歲？','tiene'),
 S('Siempre tengo dieciocho años.','我永遠十八歲。','Siempre','','(Siempre) tengo 18 (años)'),
 S('La edad es un secreto para una mujer.','年齡對女人來說是個秘密。','secreto')
]);
G('L5-2b','L5-2','性別與年份、節日','L5 講義第 1 頁',[
 W('hombre','男人','n.m.'),
 W('mujer','女人、太太','n.f.'),
 W('H','男（Hombre）','abr.'),
 W('M','女（Mujer）','abr.','H&M 是服飾品牌，不是性別縮寫'),
 S('Sexo: H.','性別：男。','Sexo'),
 W('año','年','n.m.'),
 S('Feliz Año Nuevo Chino.','農曆新年快樂。','Feliz'),
 S('Feliz Navidad.','聖誕快樂。','Navidad'),
 S('Año del Conejo.','兔年。','Conejo','','Año del Conejo/Dragón'),
 S('Año del Dragón.','龍年。','Dragón'),
 S('Feliz cumpleaños.','生日快樂。','cumpleaños'),
 S('¡Cumpleaños feliz!','祝你生日快樂！','feliz'),
 S('Te deseamos todos.','我們大家祝你。','deseamos')
]);
G('L5-2c','L5-2','職業：dedicarse','L5 講義第 1 頁',[
 W('dedicarse','從事','v. pron.'),
 S('¿A qué te dedicas?','你從事什麼工作？（較正式）','dedicas'),
 S('Soy profesora.','我是老師。','Soy'),
 S('Me dedico a la enseñanza.','我從事教學工作。','dedico'),
 Object.assign(S('Me dedico a ser profesora.','我的工作是當老師。','profesora','老師：profesor／profesora 是一般的老師（中學、大學都可以），maestro／maestra 偏中小學老師。這題四個都算對；講義和考試用 profesora 最安全。'),{alt:['profesor','maestra','maestro']}), /* 12/27 14:39 */
 S('¿Qué haces?','你做什麼工作？（較口語）','haces'),
 S('¿En qué trabajas?','你做什麼工作？','trabajas'),
 S('¿Qué trabajo tienes?','你有什麼工作？','trabajo'),
 S('¿Cuál es tu trabajo?','你的工作是什麼？','trabajo'),
 S('¿Dónde trabajas?','你在哪裡工作？','Dónde'),
 S('En un hospital.','在一家醫院。','hospital'),
 S('Yo me dedico.','我從事。','dedico'),
 S('Tú te dedicas.','你從事。','dedicas'),
 S('Él se dedica.','他從事。','dedica'),
 S('Ellos se dedican.','他們從事。','dedican','複數：se dedican（＋n）','Ellos se dedican')
]);

C('L5-3',5,'家人');
G('L5-3a','L5-3','男女成對單字 ①：孩子、情侶、夫妻','L5 講義第 1 頁（Relación familiar）',[
 N('Masculino（陽性）／Femenino（陰性）。'),
 W('niño','男孩','n.m.'),W('niña','女孩','n.f.'),
 W('chico','男生（boy）','n.m.'),W('chica','女生（girl）','n.f.'),
 W('hombre','男人','n.m.'),W('mujer','女人','n.f.'),
 W('novio','男朋友、新郎','n.m.'),W('novia','女朋友、新娘','n.f.'),
 W('marido','丈夫','n.m.','也可說 esposo','marido/esposo'),
 W('esposo','丈夫','n.m.'),
 W('mujer','妻子（也是「女人」）','n.f.','也可說 esposa','mujer/esposa'),
 W('esposa','妻子','n.f.'),
 W('bebé','嬰兒','n.m.','有重音；bebe（不加重音）是 beber 的動詞變位','bebé=baby'),
 S('¿Tienes niños?','你有孩子嗎？','niños'),
 S('¿Cuántos niños tienes?','你有幾個孩子？','niños'),
 S('No tengo niños.','我沒有孩子。','niños'),
 S('Sí. Tengo uno.','有，我有一個。','Tengo'),
 S('¿Cuántos chicos están en la clase?','班上有幾個男生？','chicos'),
 S('¿Tienes novio?','你有男朋友嗎？','novio','','¿Tienes novio/a?'),
 N('Los novios＝新郎新娘（或男女朋友）；Los esposos、el matrimonio López＝夫婦。')
]);
G('L5-3b','L5-3','男女成對單字 ②：父母、子女、兄弟姊妹','L5 講義第 1 頁',[
 W('padre','父親','n.m.','正式'),W('madre','母親','n.f.'),
 W('papá','爸爸','n.m.','口語（非正式）；注意 papá 是陽性名詞'),W('mamá','媽媽','n.f.'),
 W('hijo','兒子','n.m.'),W('hija','女兒','n.f.'),
 W('hermano','兄弟、哥哥或弟弟','n.m.'),W('hermana','姊妹','n.f.'),
 N('Los padres＝padre＋madre（父母）；mis padres＝我的父母。Los papás＝papá＋mamá。Los hijos＝hijo＋hija（子女）。Los hermanos＝兄弟姊妹。'),
 S('Mis padres.','我的父母。','padres'),
 S('Los hijos.','子女。','hijos'),
 S('¿Tienes hijos?','你有孩子嗎？','hijos','','¿Tienes hijos/as?'),
 S('¿Cuántos hijos tienes?','你有幾個孩子？','hijos'),
 S('No tengo hijos.','我沒有孩子。','hijos'),
 W('hijo/a único/a','獨生子女','n.m./f.'),
 S('¿Eres hijo único?','你是獨生子嗎？','único','','¿Eres hijo/a único/a?'),
 S('Sí. Soy hijo único.','是，我是獨生子。','único','','Sí. Soy hijo/a único/a'),
 S('No. No soy hijo único.','不是，我不是獨生子。','soy','','No. No soy hijo/a único/a'),
 S('No. Tengo hermanos.','不是，我有兄弟姊妹。','hermanos'),
 S('¿Eres el hijo mayor?','你是長子嗎？','mayor','','¿Eres el/la (hijo/a) mayor/menor?'),
 S('Sí. Soy el hijo mayor.','是，我是長子。','mayor','','Sí/No. (Yo) soy el/la (hijo/a) mayor/menor'),
 S('¿Tienes hermanos?','你有兄弟姊妹嗎？','hermanos','','¿Tienes hermanos/as?'),
 S('Sí. Tengo tres hermanos.','有，我有三個兄弟姊妹。','tres','','Sí. Tengo 3 hermanos'),
 S('Dos hermanos y una hermana.','兩個兄弟和一個姊妹。','hermana'),
 S('¿Cuántos hermanos tienes?','你有幾個兄弟姊妹？','Cuántos'),
 S('Tengo tres hermanos.','我有三個兄弟姊妹。','tres'),
 S('No tengo hermanos.','我沒有兄弟姊妹。','hermanos'),
 S('¿Cuántas hermanas tienes?','你有幾個姊妹？','hermanas'),
 S('Tengo dos hermanas mayores.','我有兩個姊姊。','mayores','','Tengo 2 hermanas mayores/menores'),
 S('¿Cuántos hermanos mayores tienes?','你有幾個哥哥或姊姊？','mayores','','¿Cuántos/as hermanos/as mayores/menores tienes?'),
 W('hermano mayor','哥哥','n.m.','hermano/a mayor／menor'),
 W('hermano menor','弟弟','n.m.'),
 S('¿Tienes hermanos mayores?','你有哥哥姊姊嗎？','mayores','','¿Tienes hermanos/as mayores/menores?'),
 S('¿Eres el hermano mayor?','你是哥哥嗎？','hermano','','¿Eres el/la hermano/a mayor/menor?'),
 S('Sí, soy el hermano mayor.','是，我是哥哥。','soy','','Sí, soy el/la (hermano/a) mayor/menor'),
 S('Yo soy la hermana mayor de mis hermanos.','我是我兄弟姊妹裡的姊姊。','mayor'),
 W('hijo/a mimado/a','被寵壞的孩子','n.m./f.')
]);
G('L5-3c','L5-3','男女成對單字 ③：親戚','L5 講義第 1–2 頁',[
 W('tío','叔叔、舅舅、姑丈、姨丈','n.m.'),W('tía','阿姨、嬸嬸、姑姑','n.f.'),
 W('sobrino','姪子、外甥','n.m.'),W('sobrina','姪女、外甥女','n.f.'),
 W('abuelo','爺爺、外公','n.m.'),W('abuela','奶奶、外婆','n.f.'),
 W('nieto','孫子','n.m.'),W('nieta','孫女','n.f.'),
 W('primo','堂表兄弟','n.m.'),W('prima','堂表姊妹','n.f.'),
 W('suegro','岳父、公公','n.m.'),W('suegra','岳母、婆婆','n.f.'),
 W('yerno','女婿','n.m.'),W('nuera','媳婦','n.f.'),
 W('cuñado','姻親兄弟','n.m.','姊夫、妹夫、小舅子、大伯都叫 cuñado（寫其中一個也算對）'),W('cuñada','姻親姊妹','n.f.','嫂子、弟媳、小姨子、大姑都叫 cuñada（寫其中一個也算對）'),
 S('¿Tienes tíos?','你有叔叔阿姨嗎？','tíos'),
 S('¿Cuántos tíos tienes?','你有幾位叔叔阿姨？','tíos'),
 N('Los tíos paternos／maternos＝父親那邊／母親那邊的叔叔阿姨。Los abuelos paternos／maternos 同理。'),
 S('¿Tienes sobrinos?','你有姪子外甥嗎？','sobrinos'),
 S('¿Cuántos sobrinos tienes?','你有幾個姪子外甥？','sobrinos'),
 S('¿Tienes abuelos?','你有祖父母嗎？','abuelos'),
 S('¿Tienes nietos?','你有孫子女嗎？','nietos'),
 S('¿Cuántos nietos tienes?','你有幾個孫子女？','nietos'),
 S('¿Tienes primos?','你有堂表兄弟姊妹嗎？','primos'),
 S('¿Cuántos primos tienes?','你有幾個堂表兄弟姊妹？','primos'),
 S('¿Tienes muchos primos?','你有很多堂表兄弟姊妹嗎？','muchos'),
 S('Sí, tengo muchos.','有，我有很多。','muchos'),
 S('No. Tengo pocos primos.','沒有，我的堂表兄弟姊妹很少。','pocos')
]);
G('L5-3d','L5-3','¿Cuántos…tienes? 與複數、親屬總整理','L5 講義第 2 頁',[
 S('¿Tienen hijos?','他們有孩子嗎？','Tienen'),
 S('Tienen tres hijos.','他們有三個孩子。','tres'),
 S('¿Cuántas hijas tienes?','你有幾個女兒？','hijas'),
 S('¿Cuántas nietas tienes?','你有幾個孫女？','nietas'),
 S('¿Tienes niños?','你有孩子嗎？','Tienes'),
 N('Familiar（n.）＝pariente（n.）＝親戚；parentesco＝親屬關係；Mi familia＝我的家人（一等親）。'),
 W('pariente','親戚','n.m./f.'),
 W('familiar','（一位）家人、親戚','n.m.'),
 N('El plural masculino en español para personas puede incluir masculino ＋ femenino（陽性複數可以包含男女）：los padres＝padre＋madre；也可以指好幾位父親（el Día de los Padres）。'),
 S('Los padres.','父母。','padres'),
 S('Las madres.','好幾位母親。','madres'),
 S('Las mamás.','好幾位媽媽。','mamás')
]);
G('L5-3e','L5-3','陽性陰性與單數複數','L5 講義第 2 頁',[
 N('Masculino／femenino：tío／tía、marido／mujer、hombre／mujer、padre／madre。'),
 N('Singular／plural：tío／tíos、hijo／hijos、mayor／mayores。'),
 W('tíos','叔叔阿姨們（複數）','n.m. pl.'),
 W('hijos','子女們（複數）','n.m. pl.'),
 W('mayores','年長的（複數）','adj. pl.','mayor 是陽陰同形，複數 mayores'),
 W('suegros','岳父母、公婆','n.m. pl.'),
 W('abuelos','祖父母','n.m. pl.'),
 W('nietos','孫子女們','n.m. pl.'),
 W('sobrinos','姪子女、外甥們','n.m. pl.')
]);

C('L5-4',5,'名詞複數規則');
G('L5-4a','L5-4','複數：母音結尾 ＋s，子音結尾 ＋es','L5 講義第 2 頁（Singular / Plural）',[
 N('以母音（a, e, o）結尾 → ＋s。以子音結尾 → ＋es。'),
 W('perras','母狗（複數）','n.f. pl.','perra → perras'),
 W('estudiantes','學生們','n.m./f. pl.','estudiante → estudiantes'),
 W('perros','狗（複數）','n.m. pl.','perro → perros'),
 W('españolas','西班牙女性們','n.f. pl.','española → españolas'),
 W('españoles','西班牙人們','n.m. pl.','español → españoles；españols ✗ 是錯的'),
 W('universidades','大學們','n.f. pl.','universidad → universidades'),
 W('profesores','教授們','n.m. pl.','profesor → profesores'),
 W('televisiones','電視們','n.f. pl.','televisión → televisiones（重音符號消失）'),
 W('casas','房子們','n.f. pl.','casa → casas'),
 W('papeles','紙張','n.m. pl.','papel → papeles')
]);

C('L5-5',5,'ser、estar、tener 完整變位');
G('L5-5a','L5-5','Pág 50：職業單字（調查）','L5 講義第 3 頁',[
 W('encuestadora','（女）訪問員','n.f.','encuesta（n.）＝問卷調查'),
 W('encuesta','問卷調查','n.f.'),
 W('ingeniero/a','工程師','n.m./f.'),
 W('azafata','空服員（女）','n.f.'),
 W('enfermera','護理師（女）','n.f.'),
 W('periodista','記者','n.m./f.','periódico／Periodismo'),
 W('maestro/a','老師（中小學）','n.m./f.','escuela／colegio'),
 W('jubilado/a','退休的','adj.','estar jubilado/a／retirado/a')
]);
G('L5-5b','L5-5','ser、estar、tener：單數','L5 講義第 3 頁',[
 N('Sujeto（主詞）／Ser／Estar／Tener。'),
 S('Yo soy.','我是。','soy'),S('Yo estoy.','我在。','estoy'),S('Yo tengo.','我有。','tengo'),
 S('Tú eres.','你是。','eres'),S('Tú estás.','你在。','estás'),S('Tú tienes.','你有。','tienes'),
 S('Él es.','他是。','es','él／ella／usted 都用同一個形態','Él/ella/usted es'),
 S('Ella está.','她在。','está','','Él/ella/usted está'),
 S('Usted tiene.','您有。','tiene','','Él/ella/usted tiene')
]);
G('L5-5c','L5-5','ser、estar、tener：複數（-mos, -is, -n）','L5 講義第 3 頁',[
 N('記憶法：nosotros → -mos，vosotros → -is，ellos → -n（mos-is-n）。'),
 S('Nosotros somos.','我們是。','somos'),S('Nosotros estamos.','我們在。','estamos'),S('Nosotros tenemos.','我們有。','tenemos'),
 S('Vosotros sois.','你們是。','sois'),S('Vosotros estáis.','你們在。','estáis'),S('Vosotros tenéis.','你們有。','tenéis'),
 S('Ellos son.','他們是。','son','ellos／ellas／ustedes 都用同一個形態','Ellos/ellas/ustedes son'),
 S('Ellas están.','她們在。','están','','Ellos/ellas/ustedes están'),
 S('Ustedes tienen.','您們有。','tienen','','Ellos/ellas/ustedes tienen')
]);

C('L5-6',5,'家族樹問答（Pág 48–49）');
G('L5-6a','L5-6','Pág 48–49 activ. 3：問答 ①','L5 講義第 3 頁',[
 N('El árbol familiar de la familia Chicote（Chicote 家的家族樹）。'),
 S('¿Quién es la mujer de Pablo?','誰是 Pablo 的太太？','mujer'),
 S('La mujer de Pablo es Ana.','Pablo 的太太是 Ana。','mujer'),
 S('¿Quién es el hijo de Ana?','誰是 Ana 的兒子？','hijo'),
 S('Es Carlos.','是 Carlos。','Es','','(Es) Carlos'),
 S('¿Quién es el hijo mayor de Antonio y Lucía?','誰是 Antonio 和 Lucía 的長子？','mayor'),
 S('El hijo mayor de Antonio y Lucía es Ángel.','Antonio 和 Lucía 的長子是 Ángel。','mayor'),
 S('¿Quiénes son las hermanas de Carlos?','誰是 Carlos 的姊妹？','Quiénes','Quiénes：問複數的人'),
 S('Marta y Gloria son las hermanas de Carlos.','Marta 和 Gloria 是 Carlos 的姊妹。','son'),
 S('¿Quiénes son los sobrinos de Ángel y Sara?','誰是 Ángel 和 Sara 的姪子外甥？','sobrinos'),
 S('Son Javier y Julia.','是 Javier 和 Julia。（回答上一句：Ángel 和 Sara 的姪子是 Javier 和 Julia）','Son'),
 S('¿Quiénes son los tíos de Javier y Julia?','誰是 Javier 和 Julia 的叔叔阿姨？','tíos')
]);
G('L5-6b','L5-6','Pág 48–49 activ. 3：問答 ②','L5 講義第 3 頁',[
 S('¿Cómo se llama la mujer de Pablo?','Pablo 的太太叫什麼名字？','llama'),
 S('¿Cómo se llama el hijo de Ana?','Ana 的兒子叫什麼名字？','llama'),
 S('¿Cuántas hermanas tiene Carlos?','Carlos 有幾個姊妹？','hermanas'),
 S('¿Cuántos hermanos tiene Carlos?','Carlos 有幾個兄弟？','hermanos'),
 S('No tiene hermanos.','他沒有兄弟。','tiene'),
 S('¿Cuántos hijos tienen Ana y Pablo?','Ana 和 Pablo 有幾個孩子？','hijos'),
 S('¿Ana y Pablo tienen nietos? ¿Cuántos?','Ana 和 Pablo 有孫子嗎？有幾個？','nietos'),
 S('¿Qué estado civil tienen Ángel y Sara?','Ángel 和 Sara 的婚姻狀態是什麼？','estado'),
 S('Están solteros.','他們單身。','solteros'),
 S('Ángel y Sara, ¿están solteros?','Ángel 和 Sara，他們單身嗎？','solteros'),
 S('Sí. Están solteros.','是，他們單身。','Están'),
 S('Carmen, ¿está casada?','Carmen，她結婚了嗎？','casada'),
 S('Sí. Está casada.','是，她結婚了。','casada'),
 S('¿Con quién está casada Carmen?','Carmen 嫁給誰？','quién'),
 S('Carmen está casada con Diego.','Carmen 嫁給 Diego。','con','','(Carmen está casada) con Diego')
]);

C('L5-7',5,'Pág 51：資料表、del 與 al');
G('L5-7a','L5-7','Pág 51：Ficha médica','L5 講義第 3 頁',[
 N('Ficha médica（醫療資料表）：del estudiante（學生的）／de encuesta（問卷的）。'),
 W('ficha','資料表、卡片','n.f.'),
 W('fecha de nacimiento','出生日期','n.f.'),
 W('fecha de cumpleaños','生日日期','n.f.'),
 W('boda','婚禮','n.f.','la boda'),
 W('examen','考試','n.m.','del examen'),
 W('lugar de nacimiento','出生地','n.m.','ciudad／país de nacimiento','Lugar de nacimiento: ciudad/país de nacimiento'),
 W('firma','簽名','n.f.','Fecha y firma（日期與簽名）')
]);
G('L5-7b','L5-7','del 和 al：縮寫規則','L5 講義第 3 頁',[
 N('de ＋ el ＝ del；a ＋ el ＝ al。'),
 S('la profesión del marido','先生的職業','del','de el → del ✓','profesión de el marido → profesión del marido'),
 S('Hablo al profesor.','我跟老師說話。','al','a el → al ✓','hablar a el profesor → hablar al profesor'),
 S('Hablo al profesor de español.','我跟西班牙文老師說話。','al'),
 W('maestro/a de colegio','中小學老師','n.m./f.','Maestro/a de colegio／escuela'),
 S('Picasso es un maestro de la pintura.','畢卡索是繪畫大師。','maestro'),
 S('Pepe es mi maestro de Konfú.','Pepe 是我的功夫老師。','maestro','講義拼法：Konfú'),
 W('máster universitario','碩士學位','n.m.','Máster universitario')
]);
G('L5-7c','L5-7','退休與失業：estar＋狀態','L5 講義第 3 頁',[
 W('jubilado/a','退休的','adj.','estar jubilado/a'),
 W('retirado/a','退休的','adj.','estar retirado/a'),
 W('parado/a','失業的','adj.','estar parado/a'),
 W('en paro','失業中','loc.','estar en paro'),
 S('Estoy jubilado.','我退休了。','jubilado','','Estar jubilado/a'),
 S('Está retirada.','她退休了。','retirada','','Estar retirado/a'),
 S('Estoy parado.','我失業。','parado','','Estar parado/a'),
 S('Estoy en paro.','我在失業中。','paro','','Estar en paro')
]);

C('L5-V',5,'L5 動詞總整理');
G('L5-V1','L5-V','L5 講義裡的其他動詞','L5 講義（各頁出現的動詞）',[
 N('這裡是 L5 講義有出現、但前面還沒單獨教的動詞。每個都要打原形和 6 個變化。'),
 W('pedir','要、請求、點（餐）','v.','e→i：yo pido；Pedir y dar información／Pedir un café en un bar'),
 W('dar','給','v.','不規則：yo doy；Pedir y dar información sobre la familia'),
 W('separarse','分居、分開','v. pron.','separado/a（分居的）'),
 W('divorciarse','離婚','v. pron.','está divorciado/a（離婚了）'),
 W('prometerse','訂婚','v. pron.','prometido/a（未婚夫／妻）'),
 W('enviudarse','喪偶、成為寡婦／鰥夫','v. pron.','講義寫 enviudarse；viudo/a（寡婦／鰥夫）'),
 W('incluir','包括','v.','不規則：yo incluyo；El plural masculino puede incluir masculino＋femenino')
]);
