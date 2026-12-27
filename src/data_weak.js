/* ===== 我的弱點：類別（12/26 18:55 改版） =====
每一類：id、名字、包含哪些文法段（錯了會記到這一類）、你問過的問題（從「我問過的問題」文件整理）
弱點區跟學習段落分開：這裡的練習只算進弱點，不動學習段落進度，也不進錯題本。
*/
const WCATS=[
 {id:'qw',name:'疑問詞',rules:['G2-4a','G3-9a','G3-10a','QWT'],asked:[
  '介系詞要放在疑問詞前面：¿Con quién…?、¿De dónde…?',
  '¿A qué te dedicas? 開頭的 a 是什麼',
  '¿Qué vino vas a tomar?：qué＋名詞要黏在一起',
  '¿Cuántos años tiene Pepe? 的語序一直記不起來',
  '¿Qué edad tienes?／¿Cuál es tu edad?／¿Cuántos años tienes? 差在哪',
  '為什麼只有 cuál 可以接 es；¿Qué apellido tienes? 不用 es',
  '西文問句有沒有固定公式',
  '¿Cuántas lenguas hablas?：cuánto 要配名詞的陰陽性']},
 {id:'pos',name:'所有格與人稱小字',rules:['G1-2a','G0-3a','G4-4a'],asked:[
  '「你、我、他」和「我的、你的、他的」全部都容易搞混',
  'tu／tuyo 差在哪：tu casa、la casa es tuya',
  'Me apellido López 和 Mi apellido es López',
  '¿Dónde está tu trabajo?／¿Dónde está tu casa?：tu 是「你的」，動詞看後面的東西']},
 {id:'verb',name:'主詞和動詞變化',rules:['G2-3a','G3-5a','G5-5a','G0-1a'],asked:[
  'Tienen 是他們，那「您」是什麼（tiene）',
  '¿Dónde vive? 沒寫主詞，是「他」還是「您」',
  '¿Qué haces (tú)? 的寫法',
  '¿En qué calle estás? 為什麼是 estás',
  'haber 換人怎麼變（ha sido）']},
 {id:'ser',name:'ser 和 estar',rules:['G2-2a','G3-4a','G3-8a','G4-3a','G5-1a'],asked:[
  'está 是動詞嗎？está en Taipéi 為什麼要 en',
  '¿Vives aquí? 為什麼不用 en',
  '¿Cómo está usted? 和 ¿Qué tal está usted?',
  '¿Qué tal el día? 為什麼用 el día',
  'No, no estoy casado. 的寫法']},
 {id:'tener',name:'tener 的用法',rules:['G3-2a','G5-2a'],asked:[
  '¿Qué nacionalidad tiene Pepe? 為什麼用 tiene',
  '講義的 ¿Qué＋名詞＋tener? 是什麼意思',
  '¿Tienes hijos?：hijos 包含兒子和女兒',
  'Yo tengo uno de iPhone. 為什麼有 de']},
 {id:'inf',name:'動詞＋原形（poder、ir a、querer）',rules:['G1-3a','G4-5a','G2-6a'],asked:[
  '¿Qué vas a tomar?（ir a＋原形）',
  '¿Puedes decirme tu nombre? 的 decirme',
  'desear 和 querer 都是「想要」']},
 {id:'refl',name:'代名動詞和 le',rules:['G1-1a','G4-1a'],asked:[
  'le 和 a＋人：Le presento a…、¿Qué le pregunta a Mercedes?',
  'Mire, le presento a la señorita Molina 的 le',
  'Me presento: yo soy María. 對嗎']},
 {id:'gus',name:'gustar',rules:['G3-11a'],asked:[
  'Me gusta viajar：主詞是「旅行」，所以用第三人稱',
  'A Pepe le gustan las flores 為什麼是 le 不是 se',
  '¿Te gusta viajar? 為什麼不是 gustas',
  '為什麼不能說 Yo gusto']},
 {id:'gen',name:'陰陽性和單複數',rules:['G1-5a','G2-1a','G3-1a','G3-3a','G5-4a','G0-4a','G3-12a'],asked:[
  '到底什麼東西有陰陽性',
  'el agua fría：陰性卻用 el；變複數 las aguas frías',
  'el ama de casa 為什麼是 el',
  '形容詞放名詞後面，複數一起加 s（coches azules、hermanos mayores）',
  '日期、標題前面可以不放冠詞']},
 {id:'fam',name:'親戚',rules:['G5-3a'],asked:[
  'tíos、sobrinos 男女都包含；cuñado 是姻親兄弟',
  'hijo 和 niño 都是「孩子」，怎麼分',
  'familiar 和 familia 差在哪']},
 {id:'num',name:'數字和序數',rules:['G2-7a','G3-6a','G3-7a'],asked:[
  'el tercer piso：名詞前 tercero 要變 tercer',
  '序數什麼時候用',
  '序數也有陰陽性（primera、segunda）']},
 {id:'prep',name:'介系詞 a、de、en、del、al',rules:['G1-4a','G5-6a','G2-5a'],asked:[
  'a 是什麼意思（方向、幾點、ir a、dedicarse a）',
  'para 怎麼用',
  'el despacho del jefe 為什麼用 del',
  'la plaza de la Poesía：「什麼的廣場」要倒過來說',
  'un poco más 為什麼放一起']},
 {id:'acc',name:'重音不同，意思不同',rules:['G0-2a'],asked:[
  'tu／tú、el／él、esta／está、si／sí']},
 {id:'usd',name:'tú 和 usted、este／esta／esto',rules:['G4-2a'],asked:[
  'este、esta、esto、está 差在哪（＿＿＿ es Ana）',
  'Y esta es Ana, una compañera de trabajo. 開頭的 Y']},
 {id:'qa',name:'問答配對',rules:['QAS'],asked:[]}
];
