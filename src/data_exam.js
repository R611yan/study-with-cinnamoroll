/* ===== 期末考：老師說要考的（12/26 21:09 加） =====
來源：她整理的「考題」「必考」兩頁筆記、老師上課投影片（動詞變化、相對的字）、L3–L5 講義逐行對照後漏掉的。
1. Learn：L5 最後多一組「老師說必考」小段
2. Practice：三種新題型的題庫（動詞變化、寫出相對的字、個人資料）
3. 閱讀：多兩篇（家族樹、Mercedes）
*/

/* ---------- 1. 學習小段 ---------- */
C('L5-T',6,'老師說必考（期末）');  /* lesson 6＝Learn 裡自己一個方塊，跟 L3–L5 分開（id 不變，進度不跑掉） */
G('L5-T1','L5-T','講義裡還沒教到的','L3–L5 講義逐行對照後補上',[
 N('這些在講義上有出現，但前面的小段還沒教到。'),
 W('donde','（不是在問）在那裡的…，把兩句接起來','adv.','沒有重音。問「哪裡」才寫 dónde'),
 S('En el despacho de abogados donde trabaja Mercedes.','在 Mercedes 工作的那間律師事務所。','donde','不是在問，所以 donde 沒有重音'),
 S('¿Dónde trabaja Mercedes?','Mercedes 在哪裡工作？','Dónde','在問「哪裡」，dónde 要有重音'),
 Object.assign(S('¿Por quién pregunta?','他在找誰？','quién','preguntar por＋人＝找某人、問候某人'),{ctx:'情境：有人在門口按門鈴，說要找人。'}),
 Object.assign(S('Pepe pregunta por tu mamá.','Pepe 在問候你媽媽。','pregunta','同一句話，情境不同意思就不同'),{ctx:'情境：Pepe 打電話來，問你媽媽最近好不好。'}),
 S('¡Hacer pellas!','翹課！','pellas','西班牙口語；講義酒吧那格：¿Qué quieres hacer luego? ¡Hacer pellas!'),
 W('domicilio','住址','n.m.','＝dirección；資料表寫 Dirección／domicilio'),
 S('¿Qué domicilio tienes?','你的住址是什麼？','domicilio'),
 S('¡Hola, cariño!','嗨，親愛的！','cariño','對女生也說 cariño。講義上 cariña 有打星號＊，是錯的寫法'),
 S('¿Cuántas tías tienes?','你有幾個阿姨／姑姑？','tías','tía → tías，母音結尾加 s'),
 W('en cambio','相反地、然而','loc.','用來對比前面那句'),
 S('Ángel y Sara están solteros. En cambio, Carmen está casada.','Ángel 和 Sara 單身。相反地，Carmen 結婚了。','cambio'),
 W('lugar de estudio','讀書的地方','n.m.','資料表的一欄')
]);
G('L5-T2','L5-T','個人資料（考試固定題，背起來）','老師說：題目固定，可以先背好',[
 N('考試的資料題題目固定，答案用這套，整套對得起來：醫生 → 醫院 → 醫學系 → 大學。電子郵件寫你自己的學校帳號：@ 唸 arroba，點唸 punto。'),
 S('Profesión: médica.','職業：醫生（女）。','médica','女生寫 médica，é 有重音；英文 medical 是錯的'),
 S('Lugar de trabajo: un hospital.','工作地點：醫院。','hospital','h 不發音'),
 S('Estudios: Medicina.','科系：醫學。','Medicina'),
 S('Lugar de estudio: la universidad.','讀書的地方：大學。','universidad'),
 S('Dirección: calle Goya, 25, 2º A.','地址：Goya 街 25 號，二樓 A 門。','Goya','街名要寫完整的 calle，不要寫 C/；2º 的小 o 放右上角＝segundo（第二）'),
 S('Código postal: 28001.','郵遞區號：28001。','postal','西班牙是 5 個數字，馬德里 28 開頭'),
 Object.assign(S('Número de teléfono: 91 234 56 78.','電話號碼：91 234 56 78。','teléfono','西班牙 9 個數字，馬德里 91 開頭；考試寫數字'),{keepNum:true}),
 S('Estado civil: soltera.','婚姻狀況：單身（女）。','soltera','女生 -a'),
 S('Edad: 21 años.','年齡：21 歲。','años','寫數字就好'),
 S('Sexo: M.','性別：女。','Sexo','老師的表上是 H／M：H＝hombre 男，M＝mujer 女')
]);
G('L5-T3','L5-T','老師說易錯 ①：問工作、地址、年齡','老師複習課說的易錯點',[
 S('¿En qué trabajas?','你做什麼工作？','trabajas','＝¿Qué haces?。問「做什麼」，不是問「在哪裡」工作（在哪裡用 ¿Dónde trabajas?）'),
 S('¿A qué te dedicas? — Soy médica.','你從事什麼工作？——我是醫生。','dedicas','回答用 Soy＋職業'),
 S('Yo me dedico, tú te dedicas, él se dedica.','我從事、你從事、他從事。','dedica','dedicarse：me／te／se 跟著人換'),
 S('¿En qué número vives? — En el 25.','你住幾號？——25 號。','número','¿En qué＋名詞＋動詞?'),
 S('¿En qué calle vives? — En la calle Goya.','你住哪條街？——Goya 街。','calle'),
 S('¿En qué zona vives? — En la zona de Goya.','你住哪一區？——Goya 那區。','zona','zona 是陰性：en la zona（不是 en el zona）'),
 S('¿En qué metro…? — En el metro Goya.','哪個地鐵站？——Goya 站。','metro'),
 S('¿Cuál es tu edad? — Tengo 21 años.','你幾歲？——我 21 歲。','edad','問年齡兩種問法，回答都用 Tengo＋數字＋años'),
 S('¿Cuántos años tienes? — Tengo 21 años.','你幾歲？——我 21 歲。','años')
]);
G('L5-T4','L5-T','老師說易錯 ②：carta、único、mayor','老師複習課說的易錯點',[
 W('carta','信','n.f.','不是英文的 card！卡片是 tarjeta'),
 W('tarjeta','卡片','n.f.','tarjeta de crédito 信用卡、tarjeta de visita 名片'),
 W('siempre','總是','adv.'),
 S('¿Qué tal el café?','咖啡怎麼樣？','tal','¿Qué tal＋名詞?'),
 S('¿Qué tal el día?','今天過得怎麼樣？','día','也可以說 ¿Qué tal hoy?'),
 W('único/a','唯一的','adj.','hijo único 獨生子／hija única 獨生女'),
 S('Soy hija única.','我是獨生女。','única'),
 W('mayor','年紀比較大的','adj.','hermano mayor 哥哥'),
 W('menor','年紀比較小的','adj.','hermana menor 妹妹'),
 S('Tengo dos hermanos mayores.','我有兩個哥哥／姊姊。','mayores','子音結尾加 es：mayor → mayores、menor → menores')
]);

/* ---------- 2. 三種新題型的題庫 ---------- */
/* 動詞變化：老師投影片上的動詞。ser／estar／tener 考六個人稱，其他考 yo／tú／él */
const XPER=[['yo','我'],['tú','你'],['él／ella／usted','他／她／您'],['nosotros／as','我們'],['vosotros／as','你們'],['ellos／ellas／ustedes','他們／她們／您們']];
const XCONJ=[
 ['ser','是',['soy','eres','es','somos','sois','son']],
 ['estar','在、處於',['estoy','estás','está','estamos','estáis','están']],
 ['tener','有',['tengo','tienes','tiene','tenemos','tenéis','tienen']],
 ['llamarse','叫做',['me llamo','te llamas','se llama']],
 ['apellidarse','姓',['me apellido','te apellidas','se apellida']],
 ['hacer','做',['hago','haces','hace']],
 ['vivir','住',['vivo','vives','vive']],
 ['estudiar','讀書',['estudio','estudias','estudia']],
 ['trabajar','工作',['trabajo','trabajas','trabaja']],
 ['dedicarse','從事',['me dedico','te dedicas','se dedica']],
 ['ir','去',['voy','vas','va']],
 /* 以下是講義裡出現的其他動詞（12/26 21:23 加），考 yo／tú／él，出題比例比必考的少 */
 ['hablar','說（語言）',['hablo','hablas','habla'],1],
 ['poder','可以、能',['puedo','puedes','puede'],1],
 ['querer','想要',['quiero','quieres','quiere'],1],
 ['tomar','喝、吃、拿',['tomo','tomas','toma'],1],
 ['beber','喝',['bebo','bebes','bebe'],1],
 ['comer','吃',['como','comes','come'],1],
 ['desear','想要（店員問 ¿Qué desea?）',['deseo','deseas','desea'],1],
 ['preguntar','問',['pregunto','preguntas','pregunta'],1],
 ['pedir','點（餐）、要求',['pido','pides','pide'],1],
 ['dar','給',['doy','das','da'],1],
 ['decir','說',['digo','dices','dice'],1],
 ['presentar','介紹（別人）',['presento','presentas','presenta'],1],
 ['presentarse','自我介紹',['me presento','te presentas','se presenta'],1],
 ['llamar','打電話、叫（別人）',['llamo','llamas','llama'],1],
 ['lavarse','洗（自己）',['me lavo','te lavas','se lava'],1],
 ['casarse','結婚',['me caso','te casas','se casa'],1],
 ['viajar','旅行',['viajo','viajas','viaja'],1],
 ['saludar','打招呼',['saludo','saludas','saluda'],1],
 ['cantar','唱歌',['canto','cantas','canta'],1],
 ['preferir','比較喜歡、偏好',['prefiero','prefieres','prefiere'],1],
 ['entender','懂',['entiendo','entiendes','entiende'],1],
 ['escribir','寫',['escribo','escribes','escribe'],1],
 ['gustar','喜歡（＋一個東西）',['me gusta','te gusta','le gusta'],1]
];
/* 寫出相對的字：[左邊, 右邊, 類型, 中文] 類型：g 男女、r 關係、n 單複數、j 職業→地點（右邊可多個答案用 | 分開） */
const XPAIR=[
 ['padre','madre','g','父親 ↔ 母親'],['marido','mujer','g','丈夫 ↔ 妻子'],['hombre','mujer','g','男人 ↔ 女人'],
 ['hijo','hija','g','兒子 ↔ 女兒'],['tío','tía','g','叔叔 ↔ 阿姨'],['sobrino','sobrina','g','姪子 ↔ 姪女'],
 ['abuelo','abuela','g','祖父 ↔ 祖母'],['nieto','nieta','g','孫子 ↔ 孫女'],['hermano','hermana','g','哥哥弟弟 ↔ 姊姊妹妹'],
 ['primo','prima','g','堂表兄弟 ↔ 堂表姊妹'],['novio','novia','g','男朋友 ↔ 女朋友'],['esposo','esposa','g','先生 ↔ 太太'],
 ['médico','médica','g','醫生（男 ↔ 女）'],['profesor','profesora','g','老師（男 ↔ 女）'],['actor','actriz','g','演員（男 ↔ 女）'],
 ['enfermero','enfermera','g','護理師（男 ↔ 女）'],['camarero','camarera','g','服務生（男 ↔ 女）'],
 ['padres','hijos','r','父母 ↔ 子女'],['hijos','padres','r','子女 ↔ 父母'],['tíos','sobrinos','r','叔叔阿姨 ↔ 姪子姪女'],
 ['sobrinos','tíos','r','姪子姪女 ↔ 叔叔阿姨'],['abuelos','nietos','r','祖父母 ↔ 孫子女'],['nietos','abuelos','r','孫子女 ↔ 祖父母'],
 ['tío','tíos','n','叔叔 → 叔叔們'],['hijo','hijos','n','兒子 → 兒子們'],['mayor','mayores','n','年長的 → 複數'],
 ['menor','menores','n','年幼的 → 複數'],['padre','padres','n','父親 → 父母'],['profesor','profesores','n','老師 → 老師們'],
 ['universidad','universidades','n','大學 → 複數'],['español','españoles','n','西班牙人 → 複數'],['tía','tías','n','阿姨 → 阿姨們'],
 ['médico','hospital|clínica','j','醫生 → 醫院'],['enfermero','hospital|clínica','j','護理師 → 醫院'],
 ['profesor','escuela|colegio|universidad|academia|academia de lenguas','j','老師 → 學校（escuela）、中小學（colegio）、大學（universidad）、語言學校（academia）'],['camarero','bar|restaurante|cafetería','j','服務生 → 酒吧、餐廳'],
 ['secretario','oficina','j','秘書 → 辦公室'],['dependiente','tienda|librería|frutería|tetería','j','店員 → 商店（書店、水果店、茶館）'],
 ['periodista','periódico|televisión|radio','j','記者 → 報社、電視台'],['abogado','despacho de abogados|despacho','j','律師 → 律師事務所'],
 ['azafata','avión','j','空服員 → 飛機'],['actor','cine|teatro|televisión','j','演員 → 電影、劇場'],
 ['ama de casa','casa','j','家庭主婦 → 家'],['oficinista','oficina|banco|empresa|compañía','j','上班族 → 辦公室'],['maestro','colegio|escuela','j','中小學老師 → 學校（escuela）、中小學（colegio）'],
 /* 12/27 23:59：對照 L3 講義第 1 頁職業與工作地點表補上的 */
 ['comercial','empresa|compañía','j','業務人員 → 公司'],['jefe','oficina|despacho|empresa|compañía','j','老闆 → 辦公室、公司'],['director','escuela|colegio|universidad|academia|academia de lenguas|oficina|despacho|empresa|compañía|cine|teatro|televisión','j','校長 → 學校；經理 → 辦公室、公司；導演 → 電影、劇院'],['jubilado','casa|en casa','j','退休的人 → 家'],
 /* 反過來：給工作地點，寫職業（同一個地點的職業、男女寫法都算對） */
 ['hospital','médico|médica|enfermero|enfermera|doctor|doctora','p','醫院 → 醫生、護理師'],
 ['clínica','médico|médica|enfermero|enfermera|doctor|doctora','p','診所 → 醫生、護理師'],
 ['oficina','secretario|secretaria|oficinista|jefe|jefa|director|directora','p','辦公室 → 秘書、上班族、老闆'],
 ['banco','oficinista','p','銀行 → 上班族'],
 ['empresa','oficinista|comercial|jefe|jefa|director|directora','p','公司 → 上班族、業務人員、老闆'],['compañía','oficinista|comercial|jefe|jefa|director|directora','p','公司 → 上班族、業務人員、老闆'],
 ['tienda','dependiente|dependienta','p','商店 → 店員'],
 ['bar','camarero|camarera','p','酒吧 → 服務生'],['restaurante','camarero|camarera','p','餐廳 → 服務生'],['cafetería','camarero|camarera','p','咖啡廳 → 服務生'],
 ['periódico','periodista','p','報社 → 記者'],['radio','periodista','p','廣播電台 → 記者'],
 ['televisión','periodista|actor|actriz|director|directora','p','電視台 → 記者、演員'],
 ['cine','actor|actriz|director|directora','p','電影 → 演員'],['teatro','actor|actriz|director|directora','p','劇院 → 演員'],
 ['escuela','profesor|profesora|maestro|maestra|director|directora','p','學校 → 老師'],['colegio','profesor|profesora|maestro|maestra|director|directora','p','中小學 → 老師'],
 ['universidad','profesor|profesora|director|directora','p','大學 → 老師、教授'],['academia','profesor|profesora|director|directora','p','語言學校 → 老師'],['academia de lenguas','profesor|profesora|director|directora','p','語言學校 → 老師'],['librería','dependiente|dependienta','p','書店 → 店員'],['frutería','dependiente|dependienta','p','水果店 → 店員'],['tetería','dependiente|dependienta|camarero|camarera','p','茶館 → 店員、服務生'],
 ['despacho de abogados','abogado|abogada','p','律師事務所 → 律師'],['despacho','jefe|jefa|abogado|abogada|director|directora','p','（個人）辦公室 → 老闆、律師'],
 ['avión','azafata|azafato','p','飛機 → 空服員'],
 ['casa','ama de casa|jubilado|jubilada','p','家 → 家庭主婦、退休的人']
];
/* 12/28 01:51：單數↔複數、男↔女 兩個方向都考（原本只有單數 → 複數、男 → 女） */
(function(){const PLB={padres:'padre|madre',hijos:'hijo|hija',tíos:'tío|tía',sobrinos:'sobrino|sobrina',abuelos:'abuelo|abuela',nietos:'nieto|nieta',hermanos:'hermano|hermana'};
  const add=[];const seen={};
  XPAIR.forEach(x=>{if(x[2]==='n'){const b=x[1];if(seen['s'+b])return;seen['s'+b]=1;add.push([b,PLB[b]||x[0],'s',x[3].replace(/(.+) → (.+)/,'$2 → $1')]);}
    if(x[2]==='g'){const b=x[1];const k='f'+b;if(seen[k]){seen[k][1]+='|'+x[0];return;}const e=[b,x[0],'f',x[3]];seen[k]=e;add.push(e);}});
  add.forEach(e=>XPAIR.push(e));})();

/* 個人資料：[欄位, 中文, 正確答案(| 分開的都算對)] */
const XINFO=[
 ['Profesión / trabajo','職業','médica'],
 ['Lugar de trabajo','工作地點','un hospital|hospital|el hospital|en un hospital'],
 ['Estudios','科系','Medicina'],
 ['Lugar de estudio','讀書的地方','la universidad|universidad|una universidad|en la universidad'],
 ['Dirección / domicilio','地址','calle Goya, 25, 2º A|calle Goya 25 2º A|calle Goya, número 25, 2º A|calle Goya, 25, 2° A|calle Goya, nº 25, 2º A'],
 ['Código postal','郵遞區號','28001'],
 ['Número de teléfono','電話號碼','91 234 56 78|912345678|91 234 5678'],
 ['Estado civil','婚姻狀況','soltera'],
 ['Edad / años','年齡','21 años|21|tengo 21 años'],
 ['Sexo','性別（H／M）','M']
];

/* ---------- 3. 閱讀測驗：多兩篇 ---------- */
P('La familia de Antonio','Antonio y Lucía tienen un hijo, Ángel, que es el mayor, y dos hijas, Carmen y Sara. Ángel y Sara están solteros. En cambio, Carmen está casada con Diego y tienen un hijo, Javier, y una hija, Julia, que son sobrinos de Ángel y Sara.','Antonio 和 Lucía 有一個兒子 Ángel，他是老大，還有兩個女兒 Carmen 和 Sara。Ángel 和 Sara 單身。相反地，Carmen 跟 Diego 結婚了，他們有一個兒子 Javier 和一個女兒 Julia，是 Ángel 和 Sara 的姪子姪女。',[
 ['¿Cuántos hijos tienen Antonio y Lucía?',['Tres.','Dos.','Cuatro.'],0],
 ['¿Con quién está casada Carmen?',['Con Diego.','Con Ángel.','Con Javier.'],0],
 ['¿Quién es el mayor?',['Ángel.','Carmen.','Sara.'],0]
],5);
P('Carmen y sus hijos','Carmen está casada con Diego. Tienen dos hijos: Javier y Julia. Javier es el mayor. Los padres de Carmen se llaman Antonio y Lucía. Carmen tiene un hermano, Ángel, y una hermana, Sara.','Carmen 跟 Diego 結婚了。他們有兩個孩子：Javier 和 Julia。Javier 是老大。Carmen 的父母叫 Antonio 和 Lucía。Carmen 有一個哥哥 Ángel 和一個姊妹 Sara。',[
 ['¿Cuántos hijos tienen Carmen y Diego?',['Dos.','Uno.','Tres.'],0],
 ['¿Cómo se llaman los padres de Carmen?',['Antonio y Lucía.','Diego y Sara.','Ángel y Julia.'],0],
 ['¿Quién es el hermano de Carmen?',['Ángel.','Javier.','Diego.'],0]
],5);
P('Mercedes y su día','Mercedes es abogada. Trabaja en un despacho de abogados. Por la tarde está en una tienda de ropa y compra unos pantalones. Luego está en un bar con una amiga. Merche toma un café con leche. Por la noche, en su casa, su marido pregunta: ¿Qué tal el día?','Mercedes 是律師。她在律師事務所工作。下午她在服飾店買了一件褲子。之後她跟朋友在酒吧。Merche 點了一杯拿鐵。晚上在家，她先生問：今天過得怎麼樣？',[
 ['¿Qué es Mercedes?',['Es abogada.','Es dependienta.','Es camarera.'],0],
 ['¿Dónde está Merche con una amiga?',['En un bar.','En el gimnasio.','En la parada de autobús.'],0],
 ['¿Qué pregunta su marido?',['¿Qué tal el día?','¿Qué vas a tomar?','¿Qué desea?'],0]
],5);

/* ---------- 4. 補充，不一定考（12/27 12:54） ----------
講義沒教、但題目裡當成正確答案的，題目上方會標「補充，不一定考」。不刪題，只標記。 */
const EXTRA_RX=[/^Me ＿＿＿ los perros/,/^A Pepe ＿＿＿ gustan/,/我們的媽媽/,/^Nosotros ＿＿＿ llamamos/,/^¿Te gustan los perros\?/,/^Sí, me gustan\./];
SEGS.concat([QASEG]).forEach(sg=>sg.items.forEach(it=>{if(it.k==='g'&&EXTRA_RX.some(r=>r.test(it.es||'')||r.test(it.zh||'')))it.extra=true;}));
READ.forEach(p=>{if(p.title==='El tío Pepe')p.extra=true;});
