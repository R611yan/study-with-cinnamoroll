/* ================= L1・L2 期中範圍（少量複習，但老師說會考一些）================= */
C('R1',1,'L1：打招呼、告別、名字');
G('R1a','R1','Saludos y despedidas','L1 講義',[
 S('Hola.','你好。','Hola'),
 S('Buenos días.','早安。','días','bueno＋día（n.m.）：buenos días'),
 S('Buenas tardes.','午安。','tardes','tarde（n.f.）：buenas tardes'),
 S('Buenas noches.','晚安。','noches','noche（n.f.）：buenas noches'),
 S('Adiós.','再見。','Adiós'),
 W('chao','掰掰','interj.','也寫 chau／ciao'),
 S('Hasta mañana.','明天見。','mañana'),
 S('Hasta luego.','待會見。','luego'),
 S('Hasta ahora.','等一下見。','ahora'),
 S('Hasta pronto.','很快見。','pronto','pronto＝soon'),
 S('Hasta la vista.','再見（直到再見面）。','vista'),
 S('Hasta la próxima semana.','下週見。','semana')
]);
G('R1b','R1','Llamarse 與 apellidarse','L1 講義',[
 S('¿Cómo te llamas?','你叫什麼名字？','llamas'),
 S('Me llamo María.','我叫瑪麗亞。','llamo'),
 S('¿Cómo se llama él?','他叫什麼名字？','llama'),
 S('Él se llama Pepe.','他叫 Pepe。','llama'),
 S('Mucho gusto.','很高興認識你。','gusto'),
 S('Encantado.','幸會。','Encantado','女生說 encantada'),
 W('apellidarse','姓（動詞）','v. pron.','me apellido／te apellidas／se apellida'),
 S('¿Cómo te apellidas?','你姓什麼？','apellidas'),
 S('Me apellido Kruse.','我姓 Kruse。','apellido'),
 S('Pepe se apellida Kruse.','Pepe 姓 Kruse。','apellida'),
 S('¿Cómo se escribe?','怎麼拼寫？','escribe'),
 S('¡No entiendo!','我聽不懂！','entiendo'),
 S('¿Puedes repetir, por favor?','你可以重複一次嗎？','repetir'),
 W('poder','能、可以','v.','puedo／puedes／puede')
]);

C('R2',2,'L2：國籍、ser、hablar、數字');
G('R2a','R2','Nacionalidades 與國家','L2 講義（Adjetivos de nacionalidad）',[
 N('-o／-a：mexicano／mexicana、chino／china、suizo／suiza。子音結尾加 -a：español／española、alemán／alemana、inglés／inglesa、francés／francesa、japonés／japonesa、taiwanés／taiwanesa。-e 與 -í 陽陰同形。'),
 W('mexicano/a','墨西哥的（人）','adj.','México'),
 W('chino/a','中國的（人）','adj.','China'),
 W('suizo/a','瑞士的（人）','adj.','Suiza'),
 W('español/a','西班牙的（人）','adj.','España'),
 W('alemán/alemana','德國的（人）','adj.','Alemania'),
 W('inglés/inglesa','英國的（人）','adj.','Inglaterra'),
 W('francés/francesa','法國的（人）','adj.','Francia'),
 W('japonés/japonesa','日本的（人）','adj.','Japón'),
 W('taiwanés/taiwanesa','台灣的（人）','adj.','Taiwán'),
 W('estadounidense','美國的（人）','adj.','EEUU；陽陰同形'),
 W('canadiense','加拿大的（人）','adj.','Canadá；陽陰同形'),
 W('marroquí','摩洛哥的（人）','adj.','Marruecos；陽陰同形'),
 W('nacionalidad','國籍','n.f.','-idad／-edad 結尾是陰性：universidad、nacionalidad')
]);
G('R2b','R2','ser、hablar 與問答','L2 講義（Pág 20–21）',[
 S('¿De dónde eres?','你來自哪裡？','dónde'),
 S('Soy de España.','我來自西班牙。','de'),
 S('Soy española.','我是西班牙人（女）。','española'),
 S('Zara es una marca española.','Zara 是西班牙品牌。','marca'),
 S('Yo soy.','我是。','soy'),S('Tú eres.','你是。','eres'),S('Él es.','他是。','es'),
 S('¿De dónde es él?','他來自哪裡？','es'),
 S('Él es de Argentina.','他來自阿根廷。','Argentina'),
 S('Ella es mexicana.','她是墨西哥人。','mexicana'),
 S('¿Qué lenguas hablas?','你說哪些語言？','lenguas'),
 S('Yo hablo.','我說。','hablo'),S('Tú hablas.','你說。','hablas'),S('Él habla.','他說。','habla'),
 S('Hablo chino, inglés y un poco de español.','我說中文、英文和一點西班牙文。','poco'),
 S('¿Hablas bien taiwanés?','你台語說得好嗎？','bien'),
 S('¿Cuántas lenguas hablas?','你說幾種語言？','Cuántas')
]);
G('R2c','R2','Números 0 a 20','L2 講義（Pág 22）',[
 W('cero','0','num.'),W('uno','1','num.'),W('dos','2','num.'),W('tres','3','num.'),W('cuatro','4','num.'),W('cinco','5','num.'),
 W('seis','6','num.'),W('siete','7','num.'),W('ocho','8','num.'),W('nueve','9','num.'),W('diez','10','num.'),
 W('once','11','num.'),W('doce','12','num.'),W('trece','13','num.'),W('catorce','14','num.'),W('quince','15','num.'),
 W('dieciséis','16','num.'),W('diecisiete','17','num.'),W('dieciocho','18','num.'),W('diecinueve','19','num.'),W('veinte','20','num.')
]);
G('R2d','R2','Bebidas, comida, lugares y cortesía','L2 講義（Pág 22）',[
 W('café con leche','咖啡加牛奶','n.m.'),
 W('té con leche','奶茶','n.m.'),
 W('chocolate','巧克力','n.m.'),
 W('cerveza','啤酒','n.f.'),
 W('vino','葡萄酒','n.m.'),
 W('agua con gas','氣泡水','n.f.','el agua（ama de casa 同理，a 重音在前）'),
 W('agua mineral','礦泉水','n.f.'),
 W('sangría','水果紅酒','n.f.'),
 W('paella','西班牙燉飯','n.f.'),
 W('bocadillo','法國麵包三明治','n.m.'),
 W('churros con chocolate','吉拿棒配巧克力','n.m. pl.'),
 W('cine','電影院','n.m.'),
 W('hotel','飯店','n.m.'),
 W('aeropuerto','機場','n.m.'),
 W('chocolatería','巧克力店','n.f.'),
 S('Perdón.','對不起（打擾一下）。','Perdón'),
 S('Lo siento.','我很抱歉。','siento'),
 S('Por favor.','請。','favor'),
 S('Gracias.','謝謝。','Gracias'),
 S('De nada.','不客氣。','nada'),
 S('Quiero agua.','我要水。','Quiero','querer：quiero／quieres／quiere')
]);

/* ================= 是非題（先判斷對錯；錯的要點出哪個字錯）=================
T(句子, 對嗎, 錯的那個字(多種可用|分開), 正確寫法, 原因) */
const TF=[];
const T=(s,ok,bad,fix,why,les)=>TF.push({s,ok,bad:bad||'',fix:fix||s,why:why||'',les:les||3});
T('Yo hago profesora.',false,'hago','Yo soy profesora.','回答職業要用 ser：Soy profesora。hacer 是拿來「問」的（¿Qué haces?）。',3);
T('Soy profesora.',true,'','','正確：Soy＋職業。',3);
T('Tengo uno perro.',false,'uno','Tengo un perro.','uno 後面接陽性名詞要縮成 un。',3);
T('Tengo un perro.',true,'','','正確。',3);
T('Pepa es un médica.',false,'un','Pepa es una médica.','médica 是陰性，冠詞要用 una。',3);
T('Pepe es un médico.',true,'','','正確。',3);
T('Pepa es camarero.',false,'camarero','Pepa es camarera.','Pepa 是女生，職業用陰性 camarera。',3);
T('Pepe vive en la calle Goya.',true,'','','正確：calle 是陰性，用 la。',3);
T('Trabajo en un hospital.',true,'','','正確。',3);
T('Yo tiene un perro.',false,'tiene','Yo tengo un perro.','主詞 yo 的 tener 變位是 tengo。',3);
T('Tú tienes un perro.',true,'','','正確。',3);
T('¿Qué es tu nombre?',false,'Qué','¿Cuál es tu nombre?','問個人資料（名字、電話、地址）要用 cuál，不是 qué。',3);
T('¿Cuál es tu teléfono?',true,'','','正確。',3);
T('¿Cuánto edad tienes?',false,'Cuánto|edad','¿Cuántos años tienes?','問年齡：¿Cuántos años tienes?（años 是複數陽性）。',5);
T('¿Cuántos años tienes?',true,'','','正確。',5);
T('Yo soy veinte años.',false,'soy','Yo tengo veinte años.','年齡用 tener：tengo … años。',5);
T('Tengo veinte años.',true,'','','正確。',5);
T('Veinte y uno estudiantes.',false,'Veinte|y|uno','Veintiún estudiantes.','21 到 29 要寫成一個字：veintiuno。放在陽性名詞前面，uno 要變 ún（像 uno → un）：veintiún estudiantes。',3);
T('Cincuenta y nueve.',true,'','','正確：31 以上是「十位 y 個位」分開寫。',3);
T('Ciento y uno.',false,'y','Ciento uno.','101 到 199 用 ciento＋數字，中間不加 y。',3);
T('La nacionalidad de Pepe es taiwanés.',false,'taiwanés','La nacionalidad de Pepe es taiwanesa.','nacionalidad 是陰性，形容詞也用陰性 taiwanesa。',3);
T('Su nacionalidad es taiwanesa.',true,'','','正確。',3);
T('Hablo a el profesor.',false,'a|el','Hablo al profesor.','a＋el 要縮寫成 al。',5);
T('La profesión de el marido.',false,'de|el','La profesión del marido.','de＋el 要縮寫成 del。',5);
T('Hablo al profesor.',true,'','','正確。',5);
T('Ellos es estudiantes.',false,'es','Ellos son estudiantes.','ellos 的 ser 是 son。',5);
T('Vosotros sois estudiantes.',true,'','','正確。',5);
T('Nosotros estamos solteros.',true,'','','正確：estar＋婚姻狀態。',5);
T('Los españols son simpáticos.',false,'españols','Los españoles son simpáticos.','子音結尾的名詞（español）複數要加 -es：españoles。',5);
T('Las universidades.',true,'','','正確：universidad＋es。',5);
T('Pepe es mi hermana.',false,'hermana','Pepe es mi hermano.','Pepe 是男生，用 hermano。',5);
T('La mujer de Pablo es Ana.',true,'','','正確。',5);
T('Un amigo mi.',false,'mi','Un amigo mío.','名詞後面要用後置所有格 mío。',4);
T('Este libro es mi.',false,'mi','Este libro es mío.','省略名詞時要用 mío。',4);
T('Un amigo mío.',true,'','','正確。',4);
T('Voy a como pasta.',false,'como','Voy a comer pasta.','ir a 後面要接原形動詞：comer。',4);
T('Voy a tomar un café.',true,'','','正確。',4);
T('Buenas noches, señorita.',true,'','','正確。',4);
T('Tengo un coche nuevo.',true,'','','正確（全新的車）。',4);
T('¿Qué tal estás usted?',false,'estás','¿Qué tal está usted?','usted 要搭配第三人稱：está。',4);
T('¿Es usted Pepe?',true,'','','正確。',4);
T('Estoy casada.',true,'','','正確：女生用 casada。',5);
T('El ama de casa trabaja en casa.',true,'','','正確（ama 是陰性，但冠詞用 el）。',3);

/* ================= 閱讀測驗 =================
P(標題, 西文短文, 中文翻譯, [[問題, [選項], 正確選項索引]], 課) */
const READ=[];
const P=(title,es,zh,qs,les)=>READ.push({title,es,zh,qs,les});
P('Pepe y Pepa','Me llamo Pepe. Soy estudiante y estudio Medicina. Estudio en la universidad. Pepa es camarera. Pepa trabaja en un bar. Pepa vive en la calle Goya, número 25. Yo vivo en el número 12.',
 '我叫 Pepe。我是學生，讀醫學。我在大學讀書。Pepa 是服務生。Pepa 在一間酒吧工作。Pepa 住在 Goya 街 25 號。我住在 12 號。',
 [['¿Qué estudia Pepe?',['Periodismo','Medicina','Derecho'],1],
  ['¿Qué es Pepa?',['Médica','Profesora','Camarera'],2],
  ['¿Dónde trabaja Pepa?',['En un bar','En un hospital','En una universidad'],0]],3);
P('Datos de María','Mi nombre es María. Mi apellido es López. Mi país es Taiwán y mi ciudad es Taipéi. Tengo móvil. Mi móvil es un Iphone. No tengo coche. Mi correo electrónico es maria@hispanica.es.',
 '我的名字是瑪麗亞。我姓 López。我的國家是台灣，我的城市是台北。我有手機。我的手機是 iPhone。我沒有車。我的電子郵件是 maria@hispanica.es。',
 [['¿Cuál es el país de María?',['España','Taiwán','México'],1],
  ['¿Qué móvil tiene María?',['Un Gogoro','Un Mercedes Benz','Un Iphone'],2],
  ['¿Tiene coche María?',['Sí, tiene coche','No, no tiene coche','No sé'],1]],3);
P('Luis, el enfermero','Me llamo Luis. Soy enfermero y trabajo en un hospital. Mi amiga Ana es abogada. Ana trabaja en una oficina en Madrid. Yo vivo en Taipéi, en la calle Goya, número 8. No tengo coche, pero tengo una moto.',
 '我叫 Luis。我是護理師，在醫院工作。我的朋友 Ana 是律師。Ana 在馬德里的一間辦公室工作。我住在台北，Goya 街 8 號。我沒有車，可是有一台機車。',
 [['¿Dónde trabaja Luis?',['En un banco','En un hospital','En una tienda'],1],
  ['¿Qué es Ana?',['Abogada','Enfermera','Camarera'],0],
  ['¿Qué tiene Luis?',['Un coche','Una moto','Un perro'],1]],3);
P('Marta y su perro','Marta es dependiente. Trabaja en una tienda en la plaza de la Poesía. Marta es taiwanesa, pero vive en España. Tiene un perro. Su perro se llama Toby. Marta no tiene coche.',
 'Marta 是店員。她在 Poesía 廣場的一間店工作。Marta 是台灣人，可是住在西班牙。她有一隻狗。她的狗叫 Toby。Marta 沒有車。',
 [['¿Dónde trabaja Marta?',['En un bar','En una tienda','En un colegio'],1],
  ['¿Qué nacionalidad tiene Marta?',['Española','Taiwanesa','Mexicana'],1],
  ['¿Cómo se llama el perro de Marta?',['Pepe','Toby','Goya'],1]],3);
P('Datos de Juan','Mi nombre es Juan. Mi apellido es García. Soy periodista. Mi número de teléfono es el 669 20 78 35. Mi correo electrónico es juan@hispanica.es. Tengo móvil, es un Iphone.',
 '我的名字是 Juan。我姓 García。我是記者。我的電話號碼是 669 20 78 35。我的電子郵件是 juan@hispanica.es。我有手機，是一支 iPhone。',
 [['¿Qué apellido tiene Juan?',['López','García','Goya'],1],
  ['¿Qué es Juan?',['Periodista','Ingeniero','Secretario'],0],
  ['¿Cuál es el teléfono de Juan?',['El 669 20 78 35','El 669 25 12 08','El 912 20 78 35'],0]],3);
P('Pablo y Lucía','Pablo es ingeniero. Trabaja en una oficina en el piso segundo. Pablo tiene un Gogoro. Su amiga Lucía es secretaria. Lucía trabaja en un banco. Lucía es española, de Madrid.',
 'Pablo 是工程師。他在二樓的一間辦公室工作。Pablo 有一台 Gogoro。他的朋友 Lucía 是秘書。Lucía 在銀行工作。Lucía 是西班牙人，從馬德里來的。',
 [['¿Qué es Pablo?',['Ingeniero','Abogado','Médico'],0],
  ['¿Dónde trabaja Lucía?',['En un colegio','En un banco','En un bar'],1],
  ['¿De dónde es Lucía?',['De Taipéi','De Madrid','De la calle Goya'],1]],3);
P('Elena y Tomás','Elena es profesora. Trabaja en un colegio. Elena es española. Su amigo Tomás es estudiante. Tomás estudia Derecho en la universidad. Tomás vive en la calle Goya, número 3, piso segundo.',
 'Elena 是老師。她在一所中小學工作。Elena 是西班牙人。她的朋友 Tomás 是學生。Tomás 在大學讀法律。Tomás 住在 Goya 街 3 號 2 樓。',
 [['¿Dónde trabaja Elena?',['En un colegio','En un hospital','En una oficina'],0],
  ['¿Qué estudia Tomás?',['Medicina','Derecho','Periodismo'],1],
  ['¿En qué piso vive Tomás?',['En el piso primero','En el piso segundo','En el piso tercero'],1]],3);
P('El doctor Daniel','Me llamo Daniel y soy médico. Trabajo en un hospital en la calle Goya. Mi amiga Sara es camarera. Sara trabaja en un restaurante. Tengo dos perros. No tengo moto, tengo coche.',
 '我叫 Daniel，我是醫生。我在 Goya 街的一間醫院工作。我的朋友 Sara 是服務生。Sara 在一間餐廳工作。我有兩隻狗。我沒有機車，我有車。',
 [['¿Qué es Daniel?',['Enfermero','Médico','Camarero'],1],
  ['¿Dónde trabaja Sara?',['En un restaurante','En un hospital','En un banco'],0],
  ['¿Cuántos perros tiene Daniel?',['Uno','Dos','Tres'],1]],3);
P('Merche en el bar','Merche está en un bar con una amiga. Merche pregunta: ¿Qué tal estás? La amiga responde: Fatal, estoy muy ocupada. Merche dice: ¿Qué vas a tomar? La amiga va a tomar un café con leche. Merche quiere comer pasta italiana.',
 'Merche 跟一位朋友在酒吧。Merche 問：你好嗎？朋友回答：糟透了，我很忙。Merche 說：你要喝什麼？朋友要喝一杯咖啡加牛奶。Merche 想吃義大利麵。',
 [['¿Dónde están Merche y su amiga?',['En un bar','En un gimnasio','En una tienda'],0],
  ['¿Cómo está la amiga?',['Muy bien','Fatal y muy ocupada','Cansada'],1],
  ['¿Qué va a tomar la amiga?',['Un vino','Un té','Un café con leche'],2]],4);
P('La familia de Carlos','Me llamo Carlos. Mi madre se llama Ana y mi padre se llama Pablo. No tengo hermanos, pero tengo dos hermanas: Marta y Gloria. Mis abuelos están jubilados.',
 '我叫 Carlos。我媽媽叫 Ana，爸爸叫 Pablo。我沒有兄弟，可是有兩個姊妹：Marta 和 Gloria。我的祖父母退休了。',
 [['¿Cómo se llama la madre de Carlos?',['Marta','Ana','Gloria'],1],
  ['¿Cuántas hermanas tiene Carlos?',['Una','Dos','Tres'],1],
  ['¿Tiene hermanos Carlos?',['No, no tiene hermanos','Sí, tiene dos hermanos','Sí, tiene un hermano'],0]],5);
P('El tío Pepe','Mi tío Pepe está casado. Su mujer se llama Pepa. Tienen tres hijos y una nieta. Pepe y Pepa están jubilados. No trabajan.',
 '我的叔叔 Pepe 結婚了。他的太太叫 Pepa。他們有三個孩子和一個孫女。Pepe 和 Pepa 退休了。他們不工作。',
 [['¿Quién es Pepe?',['Mi tío','Mi padre','Mi hermano'],0],
  ['¿Con quién está casado Pepe?',['Con Ana','Con Pepa','Con Marta'],1],
  ['¿Cuántos hijos tienen?',['Dos','Tres','Cuatro'],1]],5);

C('R-V',2,'L1・L2 動詞總整理');
G('R-V1','R-V','L1 講義的動詞','L1 講義',[
 N('L1 講義裡出現的動詞。每個都要打原形和 6 個變化。'),
 W('repasar','複習','v.','repaso（複習 n.）'),
 W('saludar','打招呼','v.','saludo（招呼 n.）'),
 W('responder','回答','v.','responder a una despedida'),
 W('presentarse','自我介紹','v. pron.','presentación（介紹 n.）'),
 W('preguntar','問','v.','pregunta a tu compañero'),
 W('decir','說','v.','¿Puedes decirme tu nombre?'),
 W('despedirse','道別','v. pron.','e→i：me despido；despedida（告別 n.）'),
 W('llamarse','叫做（名字）','v. pron.','¿Cómo te llamas?'),
 W('escribir','寫','v.','¿Cómo se escribe tu apellido?'),
 W('entender','懂','v.','¿Entiendes español? Sí, entiendo.'),
 W('leer','讀','v.','lee, por favor'),
 W('escuchar','聽','v.','escucha a la profesora'),
 W('marcar','標記、做記號','v.','marca aquí tu nombre'),
 W('mirar','看','v.','mira la página trece'),
 W('hablar','說、講話','v.','habla con tu compañero'),
 W('recordar','記得、提醒','v.','o→ue：yo recuerdo；¡Recuérdame!')
]);
G('R-V2','R-V','L2 講義的動詞','L2 講義',[
 N('L2 講義裡出現的動詞。每個都要打原形和 6 個變化。'),
 W('ser','是','v.','¿De dónde eres? Soy de Taiwán.'),
 W('proceder','來自','v.','procedencia（來源 n.）'),
 W('comer','吃','v.','Pepe come rápido.'),
 W('beber','喝','v.','bebida（飲料 n.）'),
 W('querer','想要、愛','v.','Te quiero.／Quiero mucho dinero.'),
 W('necesitar','需要','v.','Necesito ayuda.'),
 W('ayudar','幫忙','v.','¿Puedes ayudarme, por favor?'),
 W('repetir','重複','v.','e→i：yo repito；¿Puedes repetir, por favor?'),
 W('sentir','感覺','v.','e→ie：yo siento；Lo siento（對不起）'),
 W('amar','愛','v.','Te amo.'),
 W('tener','有','v.','Quiero tener poco dinero.'),
 W('respirar','呼吸','v.','respirar aire puro')
]);
T('¿Qué apellido tienes?',true,'','','正確：¿Qué＋名詞＋tener?（你姓什麼？）',3);
T('Mi apellido es López.',true,'','','正確：mi＋名詞＋es。',3);
T('¿Dónde estás tu casa?',false,'estás','¿Dónde está tu casa?','主詞是 tu casa（你的家，它）→ está。',3);
T('¿Dónde está tu casa?',true,'','','正確：tu casa 是「它」→ está。',3);
T('Vivo en aquí.',false,'en','Vivo aquí.','aquí 本身就是「在這裡」，不用加 en。',3);
T('Mi oficina está en el tercero piso.',false,'tercero','Mi oficina está en el tercer piso.','tercero 放在陽性名詞前面要去掉 o：tercer piso。',3);
T('Mi oficina está en la planta primera.',true,'','','正確：planta 是陰性 → primera。',3);
T('Tengo uno de Iphone.',true,'','','正確：uno 代替 móvil（un móvil de Iphone）。',3);
T('Yo tengo una Gogoro.',false,'una','Yo tengo un Gogoro.','Gogoro 當成機車品牌，用陽性 un。',3);
T('¿Cuál es tu dirección?',true,'','','正確：問個人資料用 cuál es。',3);
T('¿Puedes decirme tu nombre?',true,'','','正確：小字 me 黏在原形動詞 decir 後面。',3);
T('Tú eres estudiante.',true,'','','正確：tú → eres。',3);
T('Tu eres estudiante.',false,'Tu','Tú eres estudiante.','當主詞「你」要有重音：tú。沒重音的 tu 是「你的」。',3);
/* 是非題的中文意思（照「正確寫法」翻） */
const TFZH={'¿Qué apellido tienes?':'你姓什麼？','¿Qué nacionalidad tiene Pepe?':'Pepe 是哪國人？','Mi apellido es López.':'我姓 López。','¿Dónde está tu casa?':'你的家在哪裡？','Está en Taipéi.':'在台北。','Vivo aquí.':'我住在這裡。','Mi oficina está en el tercer piso.':'我的辦公室在三樓。','Mi oficina está en la planta primera.':'我的辦公室在一樓。','Tengo uno de Iphone.':'我有一支 iPhone。','Yo tengo un Gogoro.':'我有一台 Gogoro。','¿Cuál es tu dirección?':'你的地址是什麼？','¿Puedes decirme tu nombre?':'你可以告訴我你的名字嗎？','Tú eres estudiante.':'你是學生。','Yo soy profesora.':'我是老師。','Soy profesora.':'我是老師。','Tengo un perro.':'我有一隻狗。','Pepa es una médica.':'Pepa 是一位醫生。','Pepe es un médico.':'Pepe 是一位醫生。','Pepa es camarera.':'Pepa 是服務生。','Pepe vive en la calle Goya.':'Pepe 住在 Goya 街。','Trabajo en un hospital.':'我在醫院工作。','Yo tengo un perro.':'我有一隻狗。','Tú tienes un perro.':'你有一隻狗。','¿Cuál es tu nombre?':'你的名字是什麼？','¿Cuál es tu teléfono?':'你的電話是幾號？','¿Cuántos años tienes?':'你幾歲？','Yo tengo veinte años.':'我二十歲。','Tengo veinte años.':'我二十歲。','Veintiún estudiantes.':'二十一個學生。','Veintiuno estudiantes.':'二十一個學生。','Cincuenta y nueve.':'五十九。','Ciento uno.':'一百零一。','La nacionalidad de Pepe es taiwanesa.':'Pepe 的國籍是台灣。','Su nacionalidad es taiwanesa.':'他的國籍是台灣。','Hablo al profesor.':'我跟老師說話。','La profesión del marido.':'丈夫的職業。','Ellos son estudiantes.':'他們是學生。','Vosotros sois estudiantes.':'你們是學生。','Nosotros estamos solteros.':'我們是單身。','Los españoles son simpáticos.':'西班牙人很親切。','Las universidades.':'那些大學。','Pepe es mi hermano.':'Pepe 是我的兄弟。','La mujer de Pablo es Ana.':'Pablo 的太太是 Ana。','Un amigo mío.':'我的一個朋友。','Este libro es mío.':'這本書是我的。','Voy a comer pasta.':'我要吃義大利麵。','Voy a tomar un café.':'我要喝一杯咖啡。','Buenas noches, señorita.':'晚安，小姐。','Tengo un coche nuevo.':'我有一台新車。','¿Qué tal está usted?':'您好嗎？','¿Es usted Pepe?':'您是 Pepe 嗎？','Estoy casada.':'我結婚了。','El ama de casa trabaja en casa.':'家庭主婦在家工作。'};
TF.forEach(t=>{t.zh=TFZH[t.fix]||'';});
