/* ================= L4 ================= */
C('L4-1',4,'介紹自己與別人（動詞變位）');
G('L4-1a','L4-1','Presentarse 與 identificarse','L4 講義第 1 頁',[
 N('Presentar a alguien（介紹別人，L4）／Presentarse（介紹自己，L1）。'),
 W('presentarse','介紹自己','v. pron.','代名動詞（verbo pronominal）'),
 S('Yo me presento.','我介紹我自己。','presento'),
 S('Soy María.','我是瑪麗亞。','Soy'),
 S('Tú te presentas.','你介紹你自己。','presentas'),
 S('Él se presenta.','他介紹他自己。','presenta','él／usted 都用 se presenta','Él/usted se presenta'),
 W('preguntar por','詢問（某人）','v.','Pepe pregunta por tu mamá'),
 Object.assign(S('Pepe pregunta por tu mamá.','Pepe 在找你媽媽。','pregunta','preguntar por＋人：在門口問人在不在＝找；問人好不好＝問候'),{ctx:'情境：Pepe 站在你家門口，問你媽媽在不在。'}),
 W('identificarse','表明身分','v. pron.'),
 S('¿Eres María?','你是瑪麗亞嗎？','Eres'),
 S('Sí, soy yo.','是，就是我。','yo'),
 W('DNI','身分證（Documento Nacional de Identidad）','n.m.'),
 S('¿Por favor, tu DNI?','請給我你的身分證？','DNI')
]);
G('L4-1b','L4-1','Presentar（介紹別人）','L4 講義第 1 頁',[
 W('presentar','介紹（別人）','v.','後面接 a＋人'),
 S('Yo presento a Pepe.','我介紹 Pepe。','presento'),
 S('Tú presentas a Pepe a Pepa.','你把 Pepe 介紹給 Pepa。','presentas'),
 S('Él presenta.','他介紹。','presenta')
]);
G('L4-1c','L4-1','Llamarse 與 llamar','L4 講義第 1 頁',[
 W('llamarse','叫做（名字）','v. pron.','me llamo／te llamas／se llama'),
 S('Yo me llamo María.','我叫瑪麗亞。','llamo'),
 S('Tú te llamas María.','你叫瑪麗亞。','llamas'),
 S('Él se llama Pepe.','他叫 Pepe。','llama'),
 W('llamar','叫、打電話給','v.','後面接 a＋人'),
 S('Yo llamo a Pepe.','我打電話給 Pepe。','llamo'),
 S('Tú llamas.','你打電話。','llamas'),
 S('Él llama.','他打電話。','llama')
]);
G('L4-1d','L4-1','Lavarse（反身動詞）與 lavar','L4 講義第 1 頁',[
 N('Lavarse 是反身動詞（verbo reflexivo）：動作回到自己身上。'),
 W('lavarse','洗（自己的…）','v. refl.'),
 S('Yo me lavo las manos.','我洗手。','lavo'),
 S('Tú te lavas.','你洗（自己）。','lavas'),
 S('Él se lava.','他洗（自己）。','lava','él／ella／usted 都用 se lava','Él/ella/usted se lava'),
 W('lavar','洗（別的東西或人）','v.'),
 S('Yo lavo a la niña.','我幫小女孩洗澡。','lavo'),
 S('Yo lavo el coche.','我洗車。','coche','原文：yo lavo a la niña／yo lavo el coche','Yo lavo a la niña/yo lavo el coche'),
 S('Tú lavas.','你洗。','lavas'),
 S('Él lava.','他洗。','lava'),
 N('其他反身動詞：comerse（吃掉）、mirarse al espejo（照鏡子）。')
]);

C('L4-2',4,'正式與非正式打招呼');
G('L4-2a','L4-2','正式場合：usted','L4 講義第 1 頁',[
 N('En una presentación formal usted（正式介紹，用 usted）。'),
 S('Buenos días, señor.','早安，先生。','señor'),
 S('Buenas tardes, señora López.','午安，López 太太。','señora','señora＋姓氏','Buenas tardes + señora + apellido'),
 S('Buenas noches, señorita.','晚安，小姐。','noches'),
 S('¿Qué tal está usted?','您好嗎？','está','','¿Qué tal está (usted)?'),
 S('Muy bien, gracias. ¿Y usted?','很好，謝謝。您呢？','usted'),
 S('¿Cómo está usted?','您好嗎？','está','','¿Cómo está (usted)?'),
 S('Bien también.','我也很好。','también'),
 S('Yo también, bien.','我也很好。','también'),
 S('Mire, le presento a la señorita Molina, la nueva secretaria.','您看，我跟您介紹 Molina 小姐，新來的秘書。','presento'),
 S('La señora López.','López 太太。','señora'),
 S('Encantado.','幸會（男生說）。','Encantado','女生說 encantada','Encantado/a'),
 S('Mucho gusto.','很高興認識您。','gusto'),
 S('¿Cómo se saluda en una presentación formal?','正式介紹的時候怎麼打招呼？','saluda')
]);
G('L4-2b','L4-2','非正式場合：tú','L4 講義第 1 頁',[
 N('En una presentación informal tú（非正式介紹，用 tú）。'),
 S('Hola, Pepe.','嗨，Pepe。','Hola','Hola, + nombre'),
 S('¿Qué tal estás?','你好嗎？','estás','','¿Qué tal (estás)? ¿Qué tal?'),
 S('¿Qué tal estás tú?','你好嗎？','tú','','¿Qué tal estás (tú)?'),
 S('Muy bien, gracias. ¿Y tú?','很好，謝謝。你呢？','tú'),
 S('¿Cómo estás?','你好嗎？','estás','','¿Cómo estás (tú)?'),
 S('Mira, este es Alberto, un amigo mío.','你看，這位是 Alberto，我的一個朋友。','amigo'),
 S('Y esta es Ana, una compañera de trabajo.','還有，這位是 Ana，一位同事。','compañera'),
 S('¡Hola! ¿Qué tal?','嗨！你好嗎？','tal'),
 S('¡Hola!','嗨！','Hola')
]);
G('L4-2c','L4-2','este / esta / esto 與 nuevo 的位置','L4 講義第 1 頁',[
 W('este','這個（陽性）','pron.','m.'),
 W('esta','這個（陰性）','pron.','f.'),
 W('esto','這個（中性、不特定的東西）','pron.','neutro'),
 S('¿Qué es esto?','這是什麼？','esto'),
 S('¿Qué es eso?','那是什麼？','eso'),
 S('Nueva York.','紐約。','Nueva','Nueva York（nuevo 在名稱裡放前面）'),
 S('Tengo un nuevo coche.','我有一台新（換的）車。','nuevo','nuevo 放名詞前＝新換的、新的一個'),
 S('Tengo un coche nuevo.','我有一台全新的車。','nuevo','nuevo 放名詞後＝全新的（新品）')
]);

C('L4-3',4,'¿Qué tal? 與心情');
G('L4-3a','L4-3','¿Qué tal (estás)?：問人','L4 講義第 1–2 頁',[
 S('¿Qué tal estás?','你好嗎？','tal','Preguntar por la persona（問人）'),
 W('cansado/a','累的','adj.','estoy cansado/a'),
 W('descanso','休息','n.m.'),
 W('cansarse','感到累','v. pron.'),
 S('Me canso en la clase de María.','我在瑪麗亞的課上會累。','canso'),
 W('bien','好','adv.'),
 W('mal','不好','adv.'),
 W('así, así','普通','loc.'),
 W('más o menos','還好、差不多','loc.'),
 W('normal','正常','adj.'),
 W('feliz','快樂的','adj.'),
 W('fatal','糟透了','adj.'),
 W('ocupado/a','忙碌的','adj.'),
 S('¡Muy ocupado!','非常忙！','ocupado','','¡Muy ocupado/a!')
]);
G('L4-3b','L4-3','¿Qué tal＋事物？：問事情','L4 講義第 1–2 頁',[
 N('Preguntar por una cosa（問事情怎麼樣）：¿Qué tal＋名詞？'),
 S('¿Qué tal el café?','咖啡怎麼樣？','café'),
 S('¿Qué tal las clases?','課怎麼樣？','clases'),
 S('¿Qué tal las vacaciones?','假期怎麼樣？','vacaciones'),
 S('¿Qué tal el año nuevo chino?','農曆新年怎麼樣？','año'),
 S('¿Qué tal todo?','一切都好嗎？','todo'),
 S('¿Qué tal el tráfico hoy?','今天交通怎麼樣？','tráfico'),
 S('Fatal.','糟透了。','Fatal'),
 S('¿Qué tal el día?','今天過得怎麼樣？','día','','¿Qué tal el día/hoy?'),
 S('¿Cómo es el café de Vietnam?','越南的咖啡怎麼樣？','Cómo'),
 S('Es bueno.','很好喝。','bueno'),
 S('¿Qué tal el perro de Pepe?','Pepe 的狗怎麼樣？','perro')
]);

C('L4-4',4,'所有格：mi／tu／su 與 mío／tuyo／suyo');
G('L4-4a','L4-4','放在名詞前：mi, tu, su','L4 講義第 2 頁（Posesivos antepuestos）',[
 W('mi(s)','我的','adj. pos.','放在名詞前；複數名詞用 mis'),
 W('tu(s)','你的','adj. pos.'),
 W('su(s)','他／她／您的','adj. pos.'),
 S('Mi nombre.','我的名字。','Mi'),
 S('Mi libro.','我的書。','libro'),
 S('Mis libros.','我的書（複數）。','Mis'),
 S('Tus ojos.','你的眼睛。','Tus'),
]);
G('L4-4b','L4-4','放在名詞後：mío/a, tuyo/a, suyo/a','L4 講義第 2 頁（Posesivos pospuestos）',[
 N('後置所有格：名詞＋mío／mía、tuyo／tuya、suyo／suya。省略名詞時＝代名詞。'),
 W('mío/a','我的（後置）','adj. pos.'),
 W('tuyo/a','你的（後置）','adj. pos.'),
 W('suyo/a','他的（後置）','adj. pos.'),
 S('Este es mi libro, es mío.','這是我的書，是我的。','mío'),
 S('Pepe es un amigo mío.','Pepe 是我的一位朋友。','mío','un amigo mío＝我眾多朋友之一'),
 S('Pepa es una amiga mía.','Pepa 是我的一位女性朋友。','mía'),
 S('Un compañero mío.','我的一位男同學／同事。','mío','','compañero mío'),
 S('Una compañera mía.','我的一位女同學／同事。','mía','','compañera mía'),
 S('Pepe es mi amigo.','Pepe 是我的朋友。','mi'),
 S('Un amigo mío.','我的一個朋友（其中之一）。','mío'),
 S('Muy amigo mío.','我的好朋友。','amigo')
]);
G('L4-4c','L4-4','感嘆稱呼：¡Dios mío!','L4 講義第 2 頁',[
 S('¡Dios mío!','我的天啊！','Dios','Dios＝God，mi Señor'),
 S('¡Madre mía!','我的天啊！','Madre'),
 S('¡Hijo mío!','我的兒子啊！','Hijo'),
 S('¡Hija mía!','我的女兒啊！','Hija'),
 S('¡Tesoro mío!','我的寶貝！','Tesoro'),
 S('¡Cariño mío!','我的親愛的！','Cariño'),
 S('Querida María:','親愛的瑪麗亞：','Querida','書信開頭'),
 S('Querido Pepe:','親愛的 Pepe：','Querido','書信開頭'),
 S('¡Princesa mía!','我的公主！','Princesa'),
 S('¡Amigo mío!','我的朋友啊！','Amigo','','¡Amigo/a mío/a!'),
 S('Mi amigo.','我的朋友。','Mi','','Mi amigo/un amigo mío')
]);

C('L4-5',4,'Pág 39–44：稱謂、tú vs usted、拉丁美洲');
G('L4-5a','L4-5','Pág 39–40：稱謂與縮寫','L4 講義第 2 頁',[
 S('¿Por qué no?','為什麼不？','Por'),
 S('¿Qué es eso?','那是什麼？','eso'),
 S('El señor Cortés.','Cortés 先生。','señor','señor＋姓氏；對話中直接稱呼時不用 el','El señor Cortés/señor Cortés'),
 W('Señor','先生','n.m.','縮寫 Sr.'),
 W('Señora','女士、太太','n.f.','縮寫 Sra.'),
 W('Señorita','小姐','n.f.','縮寫 Srta.'),
 W('Sr.','先生（縮寫）','abr.'),
 W('Sra.','女士（縮寫）','abr.'),
 W('Srta.','小姐（縮寫）','abr.'),
 W('caballero','紳士、先生','n.m.'),
 S('¡Damas y caballeros!','各位女士先生！','caballeros'),
 W('dama','淑女','n.f.'),
 S('¡Señoras y señores!','各位女士先生！','señores'),
 W('señorito','少爺（帶點調侃）','n.m.'),
 S('¡Pepe es un señorito!','Pepe 是個少爺！','señorito')
]);
G('L4-5b','L4-5','Pág 41：tú 與 usted 的差別','L4 講義第 2 頁',[
 N('Tú ＝ 第二人稱（2ª persona）；Usted ＝ 第三人稱動詞形態（3ª persona）。'),
 S('¿Cómo te llamas?','你叫什麼名字？（tú）','llamas'),
 S('¿Cómo se llama usted?','您叫什麼名字？（usted）','llama','','¿Cómo se llama (usted)? Soy…'),
 S('¿Dónde vives?','你住在哪裡？（tú）','vives'),
 S('¿Dónde vive?','您住在哪裡？（usted）','vive'),
 S('¿Tienes teléfono?','你有電話嗎？（tú）','Tienes'),
 S('¿Tiene teléfono?','您有電話嗎？（usted）','Tiene'),
 S('¿Eres Pepe?','你是 Pepe 嗎？（tú）','Eres'),
 S('¿Es usted Pepe?','您是 Pepe 嗎？（usted）','usted'),
 S('No. Soy Pepito.','不是，我是 Pepito。','Soy'),
 S('¿Hablamos de tú o de usted?','我們用 tú 還是 usted 稱呼？','tú','','¿Hablamos/usamos de tú o de usted?')
]);
G('L4-5c','L4-5','Pág 44：Latinoamérica 與 Hispanoamérica','L4 講義第 2 頁',[
 W('Latinoamérica','拉丁美洲','n.f.','形容詞／人：latinoamericano/a'),
 W('latinoamericano/a','拉丁美洲的（人）','adj./n.'),
 W('Sudamérica','南美洲','n.f.','也可寫 Sur América／Suramérica','Sur América / Suramérica'),
 W('suramericano/a','南美洲的（人）','adj./n.'),
 W('Centroamérica','中美洲','n.f.','Centro América'),
 W('Hispanoamérica','西語美洲','n.f.','Hispania＝羅馬時代對西班牙的稱呼'),
 W('hispanohablante','說西班牙語的（人）','n.m./f.'),
 N('1.000 euros（一千歐元，千位用句點）；1,69（一點六九，小數用逗號）。')
]);
C('L4-6',4,'Pág 42：Mercedes 的六個情境');
G('L4-6a','L4-6','Pág 42：計程車、商店、律師事務所','L4 講義第 3 頁',[
 N('Seis dibujos、seis situaciones、seis lugares（六張圖、六個情境、六個地點）。主角是 Mercedes（暱稱 Merche）；José＝Pepe。Señores＝señor＋señora＋姓氏。'),
 S('¿Dónde está Mercedes?','Mercedes 在哪裡？','está'),
 S('Mercedes está en una tienda de ropa.','Mercedes 在一間服飾店。','tienda'),
 W('parada de autobús','公車站','n.f.'),
 W('estación','車站','n.f.','estación de autobuses／trenes／metro','estación de autobuses/trenes/metro'),
 W('despacho de abogados','律師事務所','n.m.'),
 W('parar','停下來','v.'),
 S('¡Para, para!','停！停！','Para'),
 S('¡Para aquí, por favor!','請在這裡停！','aquí','en un taxi（在計程車裡）','¡Para, (un momento) aquí, por favor!'),
 W('dónde','在哪裡（疑問）','adv.','donde（沒有重音）＝在…的地方（關係副詞）'),
 S('El jefe de Mercedes habla con ella.','Mercedes 的老闆在跟她說話。','jefe','','El jefe de Mercedes habla con ella/pregunta a ella algo'),
 S('¿Qué dice Mercedes?','Mercedes 說什麼？','dice'),
 S('¿Tiene un momento para hablar de un caso?','您有時間談一個案子嗎？','momento'),
 S('¿Qué responde la señora?','那位女士回答什麼？','responde'),
 S('Buenos días, señora Irene.','早安，Irene 太太。','señora','señor／señora／señorita＋名字或姓氏','Buenos días señora Irene'),
 S('¿Tienes un momento para hablar?','你有時間說話嗎？','momento'),
 S('¿Tienes un momento para tomar un café?','你有時間喝杯咖啡嗎？','café'),
 S('¿Tienes un momento para algo?','你有時間做點事嗎？','algo'),
 W('casa','家','n.f.'),W('caso','案子、情況','n.m.'),W('cosa','東西、事情','n.f.'),
 S('Sí, claro.','好，當然。','claro','claro/a（adj.）＝清楚的、淺的（color claro）'),
 S('Sí, por supuesto.','好，當然。','supuesto')
]);
G('L4-6b','L4-6','Pág 42：服飾店與酒吧（ir a ＋ 原形）','L4 講義第 3 頁',[
 S('Buenas tardes, ¿qué desea?','午安，您想要什麼？','desea'),
 S('Unos pantalones.','一條褲子。','pantalones'),
 W('dependiente/a','店員','n.m./f.'),
 W('cliente','顧客','n.m./f.'),
 S('¿Cómo saluda el dependiente?','店員怎麼打招呼？','saluda'),
 S('¿Qué le pregunta a Mercedes?','他問 Mercedes 什麼？','pregunta'),
 W('desear','希望、想要','v.','deseo(n.)＝願望'),
 S('Merche está con una amiga en un bar.','Merche 跟一位朋友在酒吧。','amiga','','Merche está con su/una amiga en un bar'),
 S('¿Qué vas a tomar?','你要喝什麼？','vas'),
 S('¿Qué vas a beber?','你要喝什麼？','beber'),
 S('¿Qué vino vas a tomar?','你要喝哪種酒？','vino'),
 S('Un café con leche.','一杯咖啡加牛奶（拿鐵）。','leche'),
 W('ir','去','v.','voy／vas／va；Ir＝go','Ir (v) = go'),
 S('Yo voy.','我去。','voy'),
 S('Tú vas.','你去。','vas'),
 S('Él va.','他去。','va'),
 S('Voy a tomar un café.','我要喝一杯咖啡。','tomar','ir a ＋ 原形動詞＝要去做…（going to＋inf.）','Ir a + inf.'),
 S('¿Qué vas a comer?','你要吃什麼？','comer'),
 W('querer','想要','v.','querer＋原形動詞'),
 S('¿Qué quieres tomar?','你想喝什麼？','quieres'),
 S('¿Qué quieres hacer ahora?','你現在想做什麼？','hacer'),
 S('¿Qué quieres hacer luego?','你等一下想做什麼？','luego'),
 S('¡A casa!','回家！','casa'),
 S('¿Qué quieres comer luego?','你等一下想吃什麼？','comer'),
 S('Pasta italiana.','義大利麵。','italiana')
]);
G('L4-6c','L4-6','Pág 42：健身房與家裡','L4 講義第 3 頁',[
 W('gimnasio','健身房','n.m.'),
 S('¿Qué hace Merche?','Merche 在做什麼？','hace'),
 S('Hace ejercicios.','她在做運動。','ejercicios'),
 S('¡Venga, Merche, un poco más!','加油，Merche，再多一點！','Venga'),
 S('¡Ánimo!','加油！','Ánimo'),
 S('¡Vamos!','走吧！加油！','Vamos'),
 N('En su casa está su marido（她的先生在家）。'),
 S('¡Hola, cariño!','嗨，親愛的！','cariño'),
 S('¡Hola, Merche!','嗨，Merche！','Hola'),
 S('¿Qué tal el día?','今天過得怎麼樣？','día'),
 S('¿Qué tal tu trabajo?','你的工作怎麼樣？','trabajo','','¿Qué tal tu/el trabajo?'),
 S('¿Qué tal las clases?','課怎麼樣？','clases'),
 S('¿Qué tal las vacaciones?','假期怎麼樣？','vacaciones'),
 S('¿Cómo ha sido tu día?','你今天過得如何？','día','','¿Cómo es/ha sido tu día?'),
 N('地名：San Francisco、San Diego、San José、Los Ángeles（Ángel m.／Ángela f.）。'),
 S('¿Qué pasa?','發生什麼事？','pasa'),
 S('¿Qué vas a tomar?','你要喝什麼？','tomar')
]);

C('L4-V',4,'L4 動詞總整理');
G('L4-V1','L4-V','L4 講義裡的其他動詞','L4 講義（各頁出現的動詞）',[
 N('這裡是 L4 講義有出現、但前面還沒單獨教的動詞。每個都要打原形和 6 個變化。'),
 W('tomar','喝、吃、點（飲料）','v.','¿Qué vas a tomar?／¿Tienes un momento para tomar un café?'),
 W('beber','喝','v.','¿Qué vas a beber?'),
 W('comer','吃','v.','Ir a＋inf.：¿Vas a comer?'),
 W('comerse','吃掉','v. pron.','其他反身動詞：comerse'),
 W('mirar','看','v.','mira／mire'),
 W('mirarse','看自己','v. pron.','mirarse al espejo（照鏡子）'),
 W('saludar','打招呼','v.','¿Cómo se saluda en una presentación formal?'),
 W('buscar','找','v.','Preguntar por una persona＝buscar／saludar'),
 W('pasar','發生、經過','v.','¿Qué pasa?（怎麼了？）'),
 W('responder','回答','v.','¿Qué responde la señora?')
]);
