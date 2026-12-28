/* ===== 資料格式 =====
W(es, zh, pos, note, disp)  單字   disp=講義上的完整寫法(含斜線)
S(es, zh, blank, note, disp) 句子  blank=填空要挖掉的字
N(text)                      純說明卡(不出題)
G(id, cat, title, src, items) 一小段
*/
const W=(es,zh,pos,n,disp)=>({k:'w',es,zh,pos:pos||'',n:n||'',disp:disp||es});
const S=(es,zh,blank,n,disp)=>({k:'s',es,zh,blank:blank||'',n:n||'',disp:disp||es});
const N=(t)=>({k:'n',txt:t});
const CATS=[],SEGS=[];
const C=(id,lesson,name)=>CATS.push({id,lesson,name});
const G=(id,cat,title,src,items)=>SEGS.push({id,cat,title,src,items});

/* ================= L3 ================= */
C('L3-1',3,'職業、工作地點、科系');
G('L3-1a','L3-1','標題單字：職業、地點、學習','L3 講義第 1 頁（標題區）',[
 W('profesión','職業','n.f.','profesión＝trabajo','profesión/trabajo'),
 W('trabajo','工作','n.m.'),
 W('trabajar','工作（動詞）','v.'),
 W('lugar de trabajo','工作地點','n.m.','lugar 是陽性名詞'),
 W('estudios','學業、科系','n.m. pl.','常用複數'),
 W('estudiar','讀書（動詞）','v.'),
 W('estudiante','學生','n.m./f.','陽性陰性同形：el estudiante／la estudiante'),
 W('dirección','地址','n.f.','-ción 結尾的名詞是陰性'),
 W('número de teléfono','電話號碼','n.m.'),
 W('móvil','手機','n.m.'),
 W('correo electrónico','電子郵件','n.m.','(Dirección de) correo electrónico'),
 W('Correos','郵局（西班牙郵政）','n.m. pl.')
]);
G('L3-1b','L3-1','職業 ①：醫療、辦公、餐飲、商店','L3 講義第 1 頁（職業與工作地點表）',[
 W('médico/a','醫生','n.m./f.','陽 médico／陰 médica；也可說 doctor/a','médico/a/doctor/a'),
 W('hospital','醫院','n.m.'),
 W('clínica','診所','n.f.','clínica dental＝牙科診所（dental 是形容詞）'),
 W('enfermero/a','護理師','n.m./f.','學的科系：Medicina'),
 W('secretario/a','秘書','n.m./f.'),
 W('oficina','辦公室','n.f.'),
 W('dependiente','店員','n.m./f.','陽陰同形 dependiente；講義寫 dependiente'),
 W('tienda','商店','n.f.','tienda de libros／cafés／tés'),
 W('camarero/a','服務生','n.m./f.'),
 W('bar','酒吧、小餐館','n.m.'),
 W('restaurante','餐廳','n.m.'),
 W('cafetería','咖啡廳','n.f.','-ería＝店：cafetería、tetería、frutería、librería'),
 W('tetería','茶館','n.f.'),
 W('frutería','水果店','n.f.'),
 W('librería','書店','n.f.'),
 W('oficinista','上班族','n.m./f.','陽陰同形；工作地點：banco／empresa／compañía／oficina'),
 W('banco','銀行','n.m.'),
 W('empresa','公司','n.f.'),
 W('compañía','公司','n.f.')
]);
G('L3-1c','L3-1','職業 ②：媒體、教育、法律、管理','L3 講義第 1 頁（職業與工作地點表）',[
 W('periodista','記者','n.m./f.','陽陰同形；科系：Periodismo'),
 W('periódico','報紙、報社','n.m.'),
 W('televisión','電視','n.f.'),
 W('radio','廣播電台','n.f.','radio 是陰性（la radio）'),
 W('profesor/a','老師、教授','n.m./f.'),
 W('escuela','學校','n.f.'),
 W('colegio','中小學','n.m.'),
 W('universidad','大學','n.f.'),
 W('academia de lenguas','語言學校','n.f.'),
 W('abogado/a','律師','n.m./f.','科系：Derecho'),
 W('despacho de abogados','律師事務所','n.m.','despacho del jefe＝老闆的辦公室'),
 W('jefe/a','老闆、主管','n.m./f.'),
 W('director/a','經理、導演、校長','n.m./f.'),
 W('cine','電影院','n.m.'),
 W('teatro','劇院','n.m.'),
 W('departamento','部門','n.m.'),
 W('ingeniero/a','工程師','n.m./f.')
]);
G('L3-1d','L3-1','職業 ③：其他職業與退休','L3 講義第 1 頁（職業與工作地點表）',[
 W('azafata/o','空服員','n.m./f.','陰性 azafata、陽性 azafato；工作地點：avión'),
 W('avión','飛機','n.m.'),
 W('maestro/a','（中小學）老師、大師','n.m./f.','工作地點：colegio／escuela'),
 S('Picasso es un maestro de la pintura.','畢卡索是繪畫大師。','maestro'),
 W('estar jubilado/a','退休','v.＋adj.','estar jubilado/a／retirado/a；地點：en casa','estar jubilado/a, retirado/a'),
 W('comercial','業務人員','n.m./f.','陽陰同形；地點：empresa／compañía'),
 W('actor/actriz','演員','n.m./f.','陽 actor、陰 actriz（不是 actora）'),
 W('cantante','歌手','n.m./f.','陽陰同形；動詞 cantar'),
 S('La canción de Despacito','《Despacito》這首歌','canción','cantar（v.）＝唱歌；canción＝歌曲'),
 W('ama de casa','家庭主婦','n.f.','ama 是陰性，但因為 a 重音在前，冠詞用 el：el ama de casa'),
 W('casa','家','n.f.'),
 W('pintor/a','畫家','n.m./f.'),
 S('Picasso es un pintor español muy famoso.','畢卡索是非常有名的西班牙畫家。','pintor'),
 W('artista','藝術家','n.m./f.','陽陰同形')
]);
G('L3-1e','L3-1','科系（大寫開頭）與句型','L3 講義第 1 頁（Estudios）＋筆記',[
 N('規則：科系名稱第一個字母要大寫。'),
 W('Inglés','英文系（科系）','n.m.'),
 W('Medicina','醫學系','n.f.'),
 W('Periodismo','新聞系','n.m.'),
 W('Español','西班牙文系','n.m.'),
 W('Derecho','法律系','n.m.'),
 S('¿Dónde trabaja un médico?','醫生在哪裡工作？','médico'),
 S('¿Qué significa dependiente?','dependiente 是什麼意思？','significa'),
 S('¿Cómo se dice dependiente en chino?','dependiente 用中文怎麼說？','dice'),
 S('¿Dónde trabaja un camarero?','服務生在哪裡工作？','camarero'),
 S('En un bar.','在酒吧。','bar')
]);

C('L3-2',3,'tener、冠詞、uno');
G('L3-2a','L3-2','動詞 tener（有）','L3 講義第 1 頁',[
 W('tener','有','v.','to have；不規則動詞'),
 S('Yo tengo dinero.','我有錢。','tengo'),
 S('Tú tienes dinero.','你有錢。','tienes','tener：yo tengo／tú tienes／él tiene','Tú tienes'),
 S('Él tiene dinero.','他有錢。','tiene','','Él tiene')
]);
G('L3-2b','L3-2','冠詞：un/una/unos/unas、el/la/los/las','L3 講義第 1 頁',[
 N('不定冠詞（像英文的 a／an）：un（陽單）、una（陰單）、unos（陽複）、unas（陰複）。定冠詞（像英文的 the）：el、la、los、las。'),
 W('un','一個（陽性單數）','art.','a(n)'),
 W('una','一個（陰性單數）','art.'),
 W('unos','一些（陽性複數）','art.'),
 W('unas','一些（陰性複數）','art.'),
 W('el','定冠詞 the（陽性單數，那個特定的）','art.','the'),
 W('la','定冠詞 the（陰性單數，那個特定的）','art.'),
 W('los','定冠詞 the（陽性複數，那些特定的）','art.'),
 W('las','定冠詞 the（陰性複數，那些特定的）','art.'),
 W('mesa','桌子','n.f.'),
 S('una mesa','一張桌子','una','','una(s) mesa(s)'),
 S('la mesa','那張桌子','la','','la(s) mesa(s)'),
 S('la mesa de María','瑪麗亞的桌子','mesa')
]);
G('L3-2c','L3-2','perro 句子','L3 講義第 1 頁',[
 W('perro/a','狗','n.m./f.','陽 perro、陰 perra'),
 N('información nueva＝新資訊；Nueva York＝紐約。'),
 S('Tengo un perro.','我有一隻（公）狗。','un'),
 S('El perro se llama Pepe.','那隻狗叫 Pepe。','El'),
 S('Tengo una perra.','我有一隻（母）狗。','una'),
 S('La perra se llama Pepa.','那隻母狗叫 Pepa。','La'),
 S('Tengo unos perros.','我有幾隻狗。','unos'),
 S('Los perros se llaman Pepe y Pepa.','那些狗叫 Pepe 和 Pepa。','Los','複數 llaman','Los perros se llaman Pepe y Pepa/Pepe y Pepito'),
 S('Tengo unas perras.','我有幾隻母狗。','unas'),
 S('Las perras se llaman Pepa y Pepita.','那些母狗叫 Pepa 和 Pepita。','Las'),
 S('Pepe trabaja en un bar.','Pepe 在一間酒吧工作。','trabaja')
]);
G('L3-2d','L3-2','uno 和 un 的差別','L3 講義第 1 頁',[
 N('uno ＋ 陽性名詞 → 要變成 un：un perro（不是 uno perro）。una ＋ 陰性名詞：una perra。'),
 S('un perro','一隻狗','un','uno perro 是錯的，要縮成 un perro','uno + n. masculino → un perro'),
 S('una perra','一隻母狗','una'),
 N('數數時：uno, dos, tres。'),
 S('¿Quieres pan?','你要麵包嗎？','Quieres'),
 S('Sí. Uno.','要，一個。','Uno','用 uno 代替前面已經說過的名詞（pan）','Sí. Uno (pan)'),
 S('Sí. Un pan.','要，一個麵包。','Un','pan 是陽性名詞，所以 un pan','Sí. Un pan (n.m.)')
]);

C('L3-3',3,'hacer 和 ser（問職業）');
G('L3-3a','L3-3','Pág 29 對話與 hacer','L3 講義第 2 頁（Pág 29 activ. 4）',[
 S('¿Qué haces?','你做什麼工作？','haces'),
 S('¿Estudias o trabajas?','你是讀書還是工作？','Estudias'),
 S('Soy médico.','我是醫生。','Soy'),
 S('Trabajo en un hospital.','我在一家醫院工作。','Trabajo'),
 S('¿Y tú?','那你呢？','tú'),
 S('Yo soy estudiante.','我是學生。','estudiante'),
 S('¿Qué estudias?','你學什麼？','estudias'),
 S('Medicina.','醫學。','Medicina'),
 N('Preguntar la profesión de una persona（問別人的職業）：¿Qué haces?（hacer）→ Soy＋職業（ser）。'),
 W('hacer','做','v.','yo hago／tú haces／él hace'),
 S('Yo hago.','我做。','hago'),
 S('Tú haces.','你做。','haces'),
 S('Él hace.','他做。','hace'),
 S('¿Qué haces ahora?','你現在在做什麼？','ahora'),
 S('¿Qué haces (tú)?','你做什麼工作？','haces','tú 可以省略','¿Qué haces (tú)?')
]);
G('L3-3b','L3-3','ser（是）與「是什麼職業」','L3 講義第 2 頁',[
 W('ser','是','v.','yo soy／tú eres／él es'),
 S('Yo soy.','我是。','soy'),
 S('Tú eres.','你是。','eres'),
 S('Él es.','他是。','es'),
 S('¿Qué eres?','你是做什麼的？','eres'),
 S('Soy un estudiante de SHU.','我是世新大學的學生。','estudiante'),
 S('Yo soy un médico.','我是一位醫生。','médico'),
 S('¿Qué hace él?','他做什麼工作？','hace','¿Qué hace él/ella/Pepe/Pepa?','¿Qué hace él/ella/Pepe/Pepa?'),
 S('Él es profesor.','他是老師。','es','Él/ella es＋職業','Él/ella es + prof.'),
 S('Pepe es médico.','Pepe 是醫生。','médico'),
 S('Pepe es un médico.','Pepe 是一位醫生。','un'),
 S('Pepa es una médica.','Pepa 是一位女醫生。','médica'),
 S('Pepe es un médico de NTU.','Pepe 是台大的醫生。','médico'),
 Object.assign(S('¿Qué es Pepe?','Pepe 是做什麼的？','es','¿Qué hace Pepe? 也是問職業，也算對；不過 hace 也可以是「Pepe 現在在做什麼」，講義用 es，考試寫 es 最保險。'),{alt:['hace']}) /* 12/28 10:01 */
]);
G('L3-3c','L3-3','ser 的問答：是不是老師／學生','L3 講義第 2 頁',[
 S('¿Eres profesora?','你是老師嗎？','Eres'),
 S('Sí, soy profesora.','是，我是老師。','profesora'),
 S('No. Soy estudiante.','不是，我是學生。','estudiante'),
 S('¿Eres estudiante?','你是學生嗎？','estudiante'),
 S('Sí, soy estudiante.','是，我是學生。','Sí'),
 S('¿María es estudiante?','瑪麗亞是學生嗎？','es'),
 S('No. No es estudiante.','不是，她不是學生。','No','否定句：no ＋ 動詞','No. No es estudiante.'),
 N('錯誤示範：Yo hago profesora ✗。問職業要記得：hacer 用來「問」，答的時候要用 ser：Soy profesora ✓。')
]);

C('L3-4',3,'trabajar 和 estudiar');
G('L3-4a','L3-4','trabajar（工作）','L3 講義第 2 頁',[
 W('trabajar','工作','v.','yo trabajo／tú trabajas／él trabaja；mi trabajo(n.) es…'),
 S('Yo trabajo.','我工作。','trabajo'),
 S('Tú trabajas.','你工作。','trabajas'),
 S('Él trabaja.','他工作。','trabaja'),
 S('¿Estudias o trabajas?','你是讀書還是工作？','trabajas'),
 S('Trabajo.','我工作。','Trabajo','回答：Trabajo／Estudio','Trabajo/estudio'),
 S('Estudio y trabajo.','我又讀書又工作。','trabajo'),
 S('¿Trabajas?','你有在工作嗎？','Trabajas'),
 S('No. No trabajo.','不，我沒有在工作。','trabajo'),
 S('Sí. Sí trabajo.','是，我有在工作。','trabajo'),
 S('¿Trabajas hoy?','你今天工作嗎？','hoy','','¿Trabajas hoy/aquí?'),
 S('¿Trabajas aquí?','你在這裡工作嗎？','aquí'),
 S('¿Dónde trabajas?','你在哪裡工作？','Dónde'),
 S('Trabajo en un hospital.','我在一家醫院工作。','en'),
 S('¿Trabajas en un restaurante?','你在一間餐廳工作嗎？','restaurante'),
 S('Sí, trabajo en un restaurante.','是，我在一間餐廳工作。','trabajo'),
 S('¿Trabajas en el restaurante de Pepe?','你在 Pepe 的餐廳工作嗎？','restaurante'),
 S('¿María trabaja en una universidad?','瑪麗亞在一所大學工作嗎？','universidad'),
 S('¿María trabaja en la universidad de SHU?','瑪麗亞在世新大學工作嗎？','universidad'),
 S('¿En qué trabajas?','你做什麼工作？','trabajas','＝ ¿Qué haces?','¿En qué trabajas?＝¿Qué haces?')
]);
G('L3-4b','L3-4','estudiar（讀書）','L3 講義第 2 頁',[
 W('estudiar','讀書、學習','v.','yo estudio／tú estudias／él estudia'),
 S('Yo estudio.','我讀書。','estudio'),
 S('Tú estudias.','你讀書。','estudias'),
 S('Él estudia.','他讀書。','estudia'),
 S('¿Qué estudias?','你學什麼？','estudias','Estudios(n.)：Medicina／Comunicaciones／Periodismo'),
 W('Comunicaciones','傳播系','n.f. pl.'),
 S('¿Estudias español?','你學西班牙文嗎？','español'),
 S('Sí. Estudio español.','是，我學西班牙文。','Estudio'),
 S('¿Estudias aquí?','你在這裡讀書嗎？','Estudias','','¿Estudias aquí (en la universidad)?'),
 S('¿Dónde estudias español?','你在哪裡學西班牙文？','Dónde'),
 S('Estudio español en la universidad.','我在大學學西班牙文。','universidad'),
 S('Estudio español en una academia.','我在補習班學西班牙文。','academia'),
 S('Estudio español en la universidad de SHU.','我在世新大學學西班牙文。','SHU','','Estudio español en (la universidad de) SHU'),
 S('¿Dónde estudias?','你在哪裡讀書？','estudias'),
 S('Estudio en la universidad de SHU.','我在世新大學讀書。','Estudio')
]);
G('L3-4c','L3-4','問職業與工作地點：總整理','L3 講義第 2 頁（整理框）',[
 N('Profesión（職業）：¿qué eres? ／ ¿qué haces? ／ ¿en qué trabajas? ／ ¿a qué te dedicas? → Soy＋職業。'),
 N('Lugar de trabajo（工作地點）：¿dónde trabajas? ／ ¿dónde está tu trabajo／oficina?'),
 S('¿A qué te dedicas?','你從事什麼工作？','dedicas','比較正式的問法'),
 S('¿Dónde está tu trabajo?','你的工作地點在哪裡？','trabajo'),
 S('¿Dónde está tu oficina?','你的辦公室在哪裡？','oficina'),
 S('Me gusta mucho mi trabajo.','我很喜歡我的工作。','gusta')
]);

C('L3-5',3,'數字 20–100');
G('L3-5a','L3-5','1 到 29','L3 講義第 3 頁（Los números）',[
 W('uno','1','num.'),W('dos','2','num.'),W('tres','3','num.'),W('cuatro','4','num.'),W('cinco','5','num.'),
 W('seis','6','num.'),W('siete','7','num.'),W('ocho','8','num.'),W('nueve','9','num.'),W('diez','10','num.'),
 W('dieciséis','16','num.','diez y seis → 寫成一個字 dieciséis（有重音）','diez y seis → dieciséis'),
 W('veinte','20','num.'),
 W('veintiuno','21','num.','veinte y uno → 寫成一個字 veintiuno','veinte y uno → veintiuno'),
 W('veintidós','22','num.','21–29 都寫成一個字：veintidós…')
]);
G('L3-5b','L3-5','30 到 99','L3 講義第 3 頁',[
 N('31 到 99：十位數 ＋ y ＋ 個位數，分開寫成三個字。'),
 W('treinta','30','num.'),
 W('treinta y uno','31','num.'),
 W('cuarenta','40','num.'),
 W('cuarenta y uno','41','num.'),
 W('cincuenta','50','num.'),
 W('cincuenta y nueve','59','num.'),
 W('sesenta','60','num.'),
 W('sesenta y cinco','65','num.'),
 W('setenta','70','num.'),
 W('setenta y ocho','78','num.'),
 W('ochenta','80','num.'),
 W('ochenta y ocho','88','num.'),
 W('noventa','90','num.'),
 W('noventa y nueve','99','num.')
]);
G('L3-5c','L3-5','100 以上','L3 講義第 3 頁',[
 W('cien','100','num.','Cien＝100'),
 W('ciento uno','101','num.','101 到 199 用 ciento…；不是 cien y uno','101 = ciento uno（不是 cien y uno）'),
 W('doscientos','200','num.'),
 N('Pág 30 activ. 10a：carta＝card（卡片）。')
]);

C('L3-6',3,'地址與序數');
G('L3-6a','L3-6','街道類型與地址欄位','L3 講義第 3–4 頁（¿Cómo decir la dirección?）',[
 N('¿Cómo decir la dirección en español?（地址怎麼說？）'),
 W('calle','街、路','n.f.','縮寫 C/；例：C/ Goya','Calle: C/ Goya'),
 W('paseo','大道、步道','n.m.','縮寫 P.º'),
 W('avenida','大道','n.f.','縮寫 Avda.'),
 W('plaza','廣場','n.f.','縮寫 Pza.'),
 W('número','號碼','n.m.','縮寫 nº.'),
 W('piso','樓層、公寓','n.m.','Piso primero 1º'),
 W('puerta','門（門牌）','n.f.','Puerta: 5；4 個以上用 A, B, C, D, E…'),
 W('ciudad','城市','n.f.'),
 W('país','國家','n.m.'),
 W('capital','首都','n.f.'),
 W('provincia','省','n.f.'),
 W('código postal','郵遞區號','n.m.','縮寫 C.P.；postal 是形容詞','Código (n.) postal (adj.) C.P.'),
 W('derecha','右邊','n.f.'),
 W('izquierda','左邊','n.f.'),
 W('centro','中間、中心','n.m.'),
 S('calle Goya, nº. 1, 1º, A','Goya 街 1 號 1 樓 A 室','Goya','範例地址格式','Dirección: calle Goya, nº. 1, 1º, A'),
 N('電話區碼：Taipéi 02、Taiwán 886、EEUU +1、España 34。')
]);
G('L3-6b','L3-6','序數與樓層','L3 講義第 4 頁',[
 W('primero/a','第一','adj.','1º／1ª；primero piso','Primero/a 1º/1ª'),
 W('segundo/a','第二','adj.','2º／2ª','Segundo/a 2º/2ª'),
 W('tercero/a','第三','adj.','tercero piso 要變成 tercer piso','Tercero/a'),
 W('cuarto/a','第四','adj.'),
 W('quinto/a','第五','adj.'),
 W('bajo/a','一樓（地面層）','adj.','縮寫 B'),
 W('sótano','地下室','n.m.','縮寫 S'),
 W('ático','頂樓閣樓','n.m.'),
 N('Planta primera 1ª；Piso primero 1º。')
]);
G('L3-6c','L3-6','卡片、生日與祝福','L3 講義第 4 頁',[
 W('carta','信、卡片','n.f.','card'),
 W('tarjeta de crédito','信用卡','n.f.'),
 W('cumpleaños','生日','n.m.','單複數同形'),
 W('invitación','邀請（函）','n.f.'),
 W('transporte','交通','n.m.'),
 S('¡Feliz cumpleaños!','生日快樂！','Feliz'),
 S('Cumpleaños feliz.','祝你生日快樂。','feliz','生日歌開頭'),
 S('Te deseamos todos.','我們大家祝你。','deseamos','生日歌歌詞的一句')
]);

C('L3-7',3,'vivir 和 estar');
G('L3-7a','L3-7','vivir（住）','L3 講義第 5 頁',[
 W('vivir','住、生活','v.','vivir en＋地點'),
 S('Yo vivo.','我住。','vivo'),
 S('Tú vives.','你住。','vives'),
 S('Él vive.','他住。','vive'),
 S('¿Dónde vives?','你住在哪裡？','vives'),
 S('Yo vivo en la calle Goya.','我住在 Goya 街。','vivo','','Yo vivo en la calle Poesía/Laurel/Goya'),
 S('¿Dónde vive Pepe?','Pepe 住在哪裡？','vive','','¿Dónde vive él/ella/Pepe/Pepa?'),
 S('Pepe vive en la calle Goya.','Pepe 住在 Goya 街。','vive','','Él/ella/Pepe vive en…'),
 S('¿En qué número vives?','你住幾號？','número'),
 S('En el número 25.','25 號。','número','','En el (número) 25'),
 S('¿En qué calle vives?','你住哪一條街？','calle'),
 S('En la calle Goya.','在 Goya 街。','calle'),
 S('¿Vives aquí?','你住在這裡嗎？','Vives'),
 S('No. No vivo aquí.','不，我不住這裡。','vivo'),
 S('Sí. Vivo aquí.','是，我住在這裡。','Vivo'),
 S('¿Vives en Taipéi?','你住在台北嗎？','Taipéi','','¿Vives en Taipéi/Taiwán?'),
 S('¿María vive ahora en España?','瑪麗亞現在住在西班牙嗎？','ahora')
]);
G('L3-7b','L3-7','estar（在）','L3 講義第 5 頁',[
 W('estar','在、處於','v.','be：ser（是）／estar（在）','Estar (v) en + lugar；be'),
 S('Yo estoy.','我在。','estoy'),
 S('Tú estás.','你在。','estás'),
 S('Él está.','他在。','está'),
 S('¿Estás solo/a?','你是一個人嗎？','solo','','¿Estás solo/a?'),
 S('¿Dónde estás?','你在哪裡？','estás'),
 S('Estoy aquí.','我在這裡。','Estoy'),
 S('Estoy en la clase.','我在教室（上課）。','clase','','Estoy en la clase CB05/R901'),
 W('casa','家','n.f.'),
 W('universidad','大學','n.f.'),
 W('oficina','辦公室','n.f.'),
 W('dormitorio','寢室、臥室','n.m.','la residencia (universitaria)＝學生宿舍','el dormitorio/la residencia (universitaria)'),
 S('¿Dónde está Pepe?','Pepe 在哪裡？','está'),
 S('Pepe está en el Mos Burger.','Pepe 在摩斯漢堡。','está'),
 S('No sé.','我不知道。','sé','','Pepe está en el Mos Burger/no sé'),
 S('¿Estás en clase?','你在上課嗎？','clase'),
 S('¿Estás en casa?','你在家嗎？','casa'),
 S('No. Estoy en la universidad.','不，我在大學。','universidad'),
 S('¿Estás en la universidad?','你在大學嗎？','universidad'),
 S('Sí. Estoy en la uni.','是，我在大學。','Estoy','uni＝universidad 的口語縮寫','Sí. Estoy en la “uni”'),
 S('¿Está aquí Pepe?','Pepe 在這裡嗎？','aquí')
]);
G('L3-7c','L3-7','¿Dónde está…? 與 ¿En qué…?','L3 講義第 5 頁',[
 S('¿Dónde está el Instituto Catalán?','加泰隆尼亞學院在哪裡？','Instituto'),
 S('En el campus de la universidad.','在大學校園裡。','campus','','¿Dónde está el Mos? En el campus de la universidad'),
 S('¿Dónde está tu casa?','你家在哪裡？','casa'),
 S('Mi casa está en la zona de Taipéi.','我家在台北一帶。','zona','原文：Mi casa está en la zona de…','Mi casa está en la zona de …'),
 S('Está en la plaza de la Poesía.','在 Poesía 廣場。','plaza'),
 S('¿En qué piso estás?','你在幾樓？','piso'),
 S('En el cuarto.','在四樓。','cuarto','','En el (piso) sótano/cuarto'),
 S('¿Estás en casa?','你在家嗎？','Estás'),
 S('No. Estoy en el Mos.','不，我在摩斯。','Estoy'),
 S('Sí. Estoy en casa.','是，我在家。','casa'),
 S('¿En qué calle estás?','你在哪一條街？','calle'),
 S('En la calle Goya.','在 Goya 街。','Goya'),
 S('¿En qué restaurante estás?','你在哪一間餐廳？','restaurante'),
 S('Estoy en el Mos.','我在摩斯漢堡。','Estoy'),
 S('¿En qué universidad estudias?','你在哪一所大學讀書？','universidad'),
 S('Estudio en la universidad de SHU.','我在世新大學讀書。','Estudio'),
 N('Ir a＋地點（去某地）；irse（離開）。')
]);

C('L3-8',3,'Pág 31–32：地址、電話、信箱');
G('L3-8a','L3-8','Pág 31 activ. 10b：對錯題的說法','L3 講義第 6 頁',[
 S('La dirección de Silvia es paseo de Ruiseñores y no es calle Ruiseñores.','Silvia 的地址是 Ruiseñores 大道，不是 Ruiseñores 街。','paseo'),
 S('Falso, porque Fernando vive en el número 97 de la calle de Goya.','錯，因為 Fernando 住在 Goya 街 97 號。','97'),
 S('Falso, porque Fernando vive en la calle de Goya.','錯，因為 Fernando 住在 Goya 街。','calle'),
 S('Falso, porque Fernando vive en una calle y no en una avenida.','錯，因為 Fernando 住在街上，不是大道。','calle'),
 S('Falso, porque Fernando no vive en una avenida, vive en una calle.','錯，因為 Fernando 不住在大道，他住在街上。','avenida'),
 S('Falso, es calle, no es avenida.','錯，是街，不是大道。','calle'),
 S('Falso, es paseo, no es calle.','錯，是大道，不是街。','paseo','原文漏了逗號：Falso es paseo, no es calle'),
 W('verdadero','真的、對的','adj.'),
 W('falso','假的、錯的','adj.')
]);
G('L3-8b','L3-8','Pág 31 activ. 12a：電話號碼','L3 講義第 6 頁',[
 N('¿Cómo decir el número de teléfono en España?（西班牙電話號碼怎麼說？）'),
 W('teléfono fijo','市話','n.m.','＝ el teléfono de casa（家裡的電話）'),
 W('teléfono móvil','手機','n.m.'),
 S('El teléfono fijo: 91 411-25-45.','市話：91 411-25-45。','fijo'),
 S('Móvil: 619 24 45 72.','手機：619 24 45 72。','Móvil'),
 W('impar','奇數','adj.','número impar：1, 3, 5, 7'),
 W('par','偶數','adj.','número par：2, 4, 6, 8')
]);
G('L3-8c','L3-8','Pág 32 activ. 13：緊急與服務單字','L3 講義第 7 頁',[
 W('bomberos','消防隊員（複數）','n.m. pl.','單數 bombero/a（職業）'),
 W('bombero/a','消防員','n.m./f.'),
 W('policía','警察','n.m./f.','un/una/el/la policía'),
 S('Iberia es una compañía aérea.','Iberia 是一家航空公司。','aérea','','Iberia es una compañía aérea/una aerolínea española'),
 S('Iberia es una aerolínea española.','Iberia 是西班牙的航空公司。','aerolínea'),
 W('RENFE AVE','西班牙高速鐵路（AVE）','n.m.','Tren de Alta Velocidad Española，1992 年'),
 W('Cruz Roja','紅十字會','n.f.'),
 W('ambulancias','救護車（複數）','n.f. pl.'),
 W('ayuda en carretera','道路救援','n.f.','carretera／calle'),
 W('taxis','計程車（複數）','n.m. pl.')
]);
G('L3-8d','L3-8','Pág 32 activ. 14：名片與電子郵件','L3 講義第 7 頁',[
 W('tarjeta personal','名片','n.f.','也可說 tarjeta de presentación／tarjeta de visita','Tarjeta personal/de presentación/de visita'),
 W('tarjeta de crédito','信用卡','n.f.','carta（卡片）≠ tarjeta de crédito'),
 W('correo electrónico','電子郵件','n.m.','Dirección del correo electrónico'),
 W('arroba','@（小老鼠符號）','n.f.'),
 W('punto','點（.）','n.m.','punto turístico＝景點；turista＝觀光客'),
 W('guión','連字號（-）','n.m.'),
 W('guión bajo','底線（_）','n.m.'),
 S('yenlin_ching','（範例信箱帳號）','','底線讀 guión bajo'),
 S('jmolina@hispanica.es','（範例信箱）','','讀法：jmolina arroba hispanica punto es'),
 S('elsol@entelchile.net','（範例信箱）','','讀法：elsol arroba entelchile punto net'),
 W('agencia de viajes','旅行社','n.f.'),
 W('viaje','旅行','n.m.'),
 W('viajar','旅行（動詞）','v.'),
 S('¿Te gusta viajar?','你喜歡旅行嗎？','gusta'),
 S('Sí. Me gusta viajar, pero no tengo dinero ni tiempo.','喜歡，可是我沒有錢也沒有時間。','pero'),
 S('Mañana viajo a Madrid.','明天我去馬德里旅行。','Mañana'),
 S('Es un viaje largo.','這是一趟很長的旅程。','largo'),
 S('Feliz año nuevo 2023.','2023 新年快樂。','Feliz')
]);

C('L3-9',3,'問個人資料：tener＋名詞、qué、cuál');
G('L3-9a','L3-9','Datos personales ①：Tener＋名詞','L3 講義第 8 頁',[
 N('¿Cómo preguntar por los datos personales de una persona?（怎麼問個人資料？）１. Tener＋名詞'),
 S('¿Tienes móvil?','你有手機嗎？','móvil'),
 S('Sí, el número 669 20 78 35.','有，號碼是 669 20 78 35。','número','','Sí, el (número) 669 20 78 35'),
 S('¿Tienes teléfono de casa?','你有家用電話嗎？','teléfono'),
 S('¿Tienes Line?','你有 Line 嗎？','Line','','¿Tienes Line/FB?'),
 S('¿Tienes correo electrónico?','你有電子郵件嗎？','correo'),
 N('En la vida normal（日常生活）：Tener＋名詞。'),
 S('¿Tienes dinero?','你有錢嗎？','dinero'),
 S('No. No tengo dinero.','沒有，我沒有錢。','tengo','','No. (Yo) no tengo dinero'),
 S('¿Tienes novio?','你有男朋友嗎？','novio','','¿Tienes novio/a?'),
 S('¿Tienes casa?','你有房子嗎？','casa'),
 S('¿Tienes café ahora?','你現在有咖啡嗎？','café'),
 S('¿Tienes perro?','你有狗嗎？','perro'),
 S('¿Tienes tiempo ahora?','你現在有時間嗎？','tiempo'),
 S('¿Tienes coche?','你有車嗎？','coche','','¿Tienes coche/moto/bicicleta?'),
 S('No. No tengo nada.','沒有，我什麼都沒有。','nada')
]);
G('L3-9b','L3-9','Datos personales ②：¿Qué＋名詞＋tener?','L3 講義第 8 頁',[
 S('¿Qué nombre tienes?','你的名字是什麼？','nombre'),
 S('Me llamo María.','我叫瑪麗亞。','llamo','','Me llamo …/Mi nombre es …'),
 S('Mi nombre es María.','我的名字是瑪麗亞。','nombre'),
 S('¿Qué apellido tienes?','你的姓是什麼？','apellido'),
 S('Me apellido López.','我姓 López。','apellido','','Me apellido…/Mi apellido es…'),
 S('Mi apellido es López.','我的姓是 López。','apellido'),
 S('¿Qué nacionalidad tienes?','你是哪國人？','nacionalidad'),
 S('Soy de Taiwán.','我來自台灣。','Taiwán','','Soy de Taiwán/Soy taiwanés'),
 S('Soy taiwanés.','我是台灣人（男）。','taiwanés'),
 S('¿Qué dirección tienes?','你的地址是什麼？','dirección'),
 S('¿Qué nacionalidad tiene Pepe?','Pepe 是哪國人？','tiene'),
 S('Pepe es taiwanés.','Pepe 是台灣人。','taiwanés'),
 S('Su nacionalidad es taiwanesa.','他的國籍是台灣。','taiwanesa'),
 N('En la vida normal：¿Qué＋名詞＋tener?'),
 S('¿Qué coche tienes?','你有什麼車？','coche'),
 S('Tengo un Mercedes Benz.','我有一台賓士。','Tengo'),
 S('¿Qué móvil tienes?','你有什麼手機？','móvil'),
 S('Yo tengo un Iphone.','我有一支 iPhone。','tengo'),
 S('¿Qué moto tienes?','你有什麼機車？','moto'),
 S('Yo tengo un Gogoro.','我有一台 Gogoro。','tengo'),
 S('Yo tengo uno de Iphone.','我有一支 iPhone 的（那種）。','uno','uno＝代替 móvil','Yo tengo uno (móvil de) Iphone')
]);
G('L3-9c','L3-9','Datos personales ③：¿Cuál es…?','L3 講義第 8–9 頁',[
 N('Cuál＝which（哪一個）。問「你的名字是什麼」要用 ¿Cuál es tu nombre?，不要用 ¿Qué es tu nombre?（What is your name? 的直譯是錯的）。'),
 S('¿Cuál es tu nombre?','你的名字是什麼？','Cuál'),
 S('Mi nombre es María.','我的名字是瑪麗亞。','Mi','','(Mi nombre) es María'),
 S('¿Cuál es tu teléfono?','你的電話是什麼？','teléfono'),
 S('¿Cuál es el teléfono de Javier?','Javier 的電話是什麼？','Cuál'),
 S('El teléfono de Javier es el 0987.','Javier 的電話是 0987…。','es','原文：(El teléfono de Javier) es el 0987...'),
 S('¿Cuál es la nacionalidad de Pepe?','Pepe 的國籍是什麼？','nacionalidad'),
 S('La nacionalidad de Pepe es española.','Pepe 的國籍是西班牙。','española'),
 S('¿Cuál es tu país?','你的國家是哪裡？','país'),
 S('Mi país es Taiwán.','我的國家是台灣。','país'),
 S('¿Cuál es tu ciudad?','你的城市是哪裡？','ciudad'),
 S('Mi ciudad es Taipéi.','我的城市是台北。','ciudad'),
 S('¿Cuál es su apellido?','他的姓是什麼？','apellido'),
 S('Su apellido es López.','他的姓是 López。','Su'),
 S('¿Cuál es el apellido de Pepe?','Pepe 的姓是什麼？','apellido'),
 S('¿Cuál es tu correo electrónico?','你的電子郵件是什麼？','correo'),
 S('¿Qué es esto?','這是什麼？','esto'),
 S('¿Qué es eso?','那是什麼？','eso'),
 N('選擇時用 cuál：¿Cuál quieres?（紅色還是藍色？）¿Cuál te gusta?（你喜歡哪一個？）¿Cuál prefieres?（你比較喜歡哪一個？）'),
 S('¿Cuál quieres? ¿Rojo o azul?','你要哪一個？紅色還是藍色？','Cuál'),
 S('¿Cuál te gusta?','你喜歡哪一個？','gusta'),
 S('¿Cuál prefieres?','你偏好哪一個？','prefieres')
]);
G('L3-9d','L3-9','Escribe las preguntas：同一件事的不同問法','L3 講義第 9 頁',[
 N('Nombre（名字）可以這樣問：'),
 S('¿Cómo te llamas?','你叫什麼名字？','Cómo'),
 S('¿Qué nombre tienes?','你的名字是什麼？','Qué'),
 S('¿Cuál es tu nombre?','你的名字是什麼？','Cuál'),
 S('¿Tu nombre, por favor?','請問你的名字？','favor','','¿Tu nombre, por favor?'),
 S('¿Puedes decirme tu nombre?','你可以告訴我你的名字嗎？','decirme'),
 W('apellido paterno','父姓（第一個姓）','n.m.','Primer apellido＝apellido paterno'),
 W('apellido materno','母姓（第二個姓）','n.m.','Segundo apellido＝apellido materno'),
 W('lengua materna','母語','n.f.','también：idioma materno'),
 N('Dirección（地址）可以這樣問：'),
 S('¿Dónde vives?','你住在哪裡？','Dónde'),
 S('¿Qué dirección tienes?','你的地址是什麼？','dirección'),
 S('¿Cuál es tu dirección?','你的地址是什麼？','dirección')
]);

C('L3-10',3,'疑問詞總整理');
G('L3-10a','L3-10','¿Cómo? ¿Dónde?','L3 講義第 9 頁（疑問詞表）',[
 S('¿Cómo?','什麼？（沒聽清楚）','Cómo'),
 S('¡No entiendo!','我聽不懂！','entiendo'),
 S('¿Cómo te llamas?','你叫什麼名字？','Cómo'),
 S('¿Cómo se escribe?','怎麼拼寫？','escribe'),
 S('¿Cómo se dice nice en español?','nice 用西班牙文怎麼說？','dice'),
 S('¿Cómo se dice esto?','這個怎麼說？','esto'),
 S('¿De dónde eres?','你來自哪裡？','dónde'),
 S('¿Dónde estudias?','你在哪裡讀書？','Dónde'),
 S('Yo estudio en SHU.','我在世新讀書。','estudio'),
 S('¿Dónde trabajas?','你在哪裡工作？','Dónde'),
 S('Trabajo en un hospital.','我在醫院工作。','Trabajo','原文：Trabajo en…','Trabajo en…'),
 S('¿Dónde vives?','你住在哪裡？','vives'),
 S('Vivo en Taipéi.','我住在台北。','Vivo','原文：Vivo en…','Vivo en…'),
 S('¿Dónde estás?','你在哪裡？','estás'),
 S('Estoy en casa.','我在家。','Estoy','原文：Estoy en…','Estoy en…')
]);
G('L3-10b','L3-10','¿Qué? ¿Quién?','L3 講義第 9 頁',[
 S('¿Qué es esto?','這是什麼？','Qué'),
 S('¿Qué lenguas hablas?','你說哪些語言？','lenguas'),
 S('¿Qué haces?','你做什麼工作？','Qué'),
 S('¿Qué estudias?','你學什麼？','Qué'),
 S('¿En qué trabajas?','你做什麼工作？','qué'),
 S('¿En qué calle vives?','你住哪條街？','calle'),
 S('¿En qué calle estás?','你在哪條街？','estás'),
 S('¿En qué restaurante estás?','你在哪間餐廳？','restaurante'),
 S('¿Quién es Pepe?','Pepe 是誰？','Quién'),
 S('¿Quién es María?','瑪麗亞是誰？','es'),
 S('María es mi profesora de español.','瑪麗亞是我的西班牙文老師。','profesora'),
 S('¿Quién está aquí?','誰在這裡？','está')
]);
G('L3-10c','L3-10','¿Cuánto? ¿Cuál?','L3 講義第 9 頁',[
 N('cuánto 要跟名詞的性別與數量一致：cuánto／cuánta／cuántos／cuántas。'),
 S('¿Cuánto es?','多少錢？','Cuánto','','¿Cuánto (dinero) es?'),
 S('¿Cuánto tiempo tienes?','你有多少時間？','tiempo'),
 S('Cinco minutos.','五分鐘。','minutos','原文：5 min.'),
 S('¿Cuántos años tienes?','你幾歲？','años'),
 S('¿Cuántos hijos tienes?','你有幾個孩子？','hijos'),
 S('¿Cuántos hermanos tienes?','你有幾個兄弟姊妹？','hermanos'),
 S('¿Cuántas hijas tiene Pepe?','Pepe 有幾個女兒？','hijas'),
 S('¿Cuántas hermanas tienes?','你有幾個姊妹？','hermanas'),
 S('¿Cuál es tu nombre?','你的名字是什麼？','Cuál','Datos personales（個人資料）用 cuál'),
 S('¿Cuál prefieres? ¿Rojo o azul?','你偏好哪一個？紅色還是藍色？','prefieres','Vida normal: elección（日常生活的選擇）')
]);

C('L3-V',3,'L3 動詞總整理');
G('L3-V1','L3-V','L3 講義裡的其他動詞','L3 講義（各頁出現的動詞）',[
 N('這裡是 L3 講義有出現、但前面還沒單獨教的動詞。每個都要打原形和 6 個變化。'),
 W('hablar','說（語言）、講話','v.','¿Qué lenguas hablas?'),
 W('decir','說','v.','不規則：yo digo；¿Cómo decir la dirección en español?／¿Cómo se dice…?'),
 W('entender','懂、理解','v.','e→ie：yo entiendo；¡No entiendo!'),
 W('escribir','寫','v.','¿Cómo se escribe?'),
 W('significar','意思是','v.','¿Qué significa dependiente?'),
 W('preferir','比較喜歡、偏好','v.','e→ie：yo prefiero；¿Cuál prefieres? ¿Rojo o azul?'),
 W('saber','知道','v.','不規則：yo sé；No sé（我不知道）'),
 W('cantar','唱歌','v.','cantante（歌手）、canción（歌曲）'),
 W('gustar','喜歡（讓人喜歡）','v.（特殊）','用法特殊：Me gusta＋單數／Me gustan＋複數；Me gusta mucho mi trabajo.')
]);
