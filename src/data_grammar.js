/* ===== 文法小段 =====
R(title, html)                 文法說明卡（教學頁顯示，不出題）
Q(句子, 中文, 選項, 正解序號, 每個選項的說明, 唸的句子)  文法選擇題
RX(段id, 正規式)               一般題目符合這個規則時，答完會出現「相關文法」
GA(接在哪個分類後面, id, 標題, 出處, items)
*/
const R=(title,html)=>({k:'r',title,html});
const Q=(q,zh,opts,a,why,say)=>({k:'g',es:q,zh,opts,a,why,sayT:say||''});
const RXS=[];const RX=(seg,re)=>RXS.push({seg,re});
function GA(anchor,id,title,src,items){
  const ci=CATS.findIndex(c=>c.id===anchor);const les=CATS[ci].lesson;
  let j=ci+1;while(j<CATS.length&&CATS[j].gAnchor===anchor)j++;
  CATS.splice(j,0,{id:id,lesson:les,name:'文法：'+title,gAnchor:anchor});
  let k=-1;SEGS.forEach((s,i)=>{if(s.cat===anchor||s.gAnchor===anchor)k=i;});
  SEGS.splice(k+1,0,{id:id+'a',cat:id,title:title,src:src,items:items,gram:true,gAnchor:anchor});
}
const GT=(head,rows)=>'<table class="gtab"><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table>';

/* ================= L1 ================= */
GA('R1','G1-1','me／te／se ＋ 動詞（llamarse）','L1 講義：Llamarse、Apellidarse',[
 R('什麼是「代名動詞」？',`<p>字典上長得像 <b>llamar<u>se</u></b>、<b>apellidar<u>se</u></b>，原形最後有 <b>-se</b> 的動詞，叫代名動詞。</p>
<p>用的時候，<b>-se 要拿下來，換成跟主詞配對的小字，放在動詞前面</b>：</p>`+GT(['主詞','小字','llamarse','apellidarse'],[['yo','me','me llam<b>o</b>','me apellid<b>o</b>'],['tú','te','te llam<b>as</b>','te apellid<b>as</b>'],['él／ella／usted','se','se llam<b>a</b>','se apellid<b>a</b>']])+`<p><i class="wn"></i>順序一定是「小字＋動詞」：<b>me llamo</b>，不能說 llamo me。</p>`),
 R('怎麼問、怎麼答',GT(['問','答'],[['¿Cómo <b>te llamas</b>?（你叫什麼？）','<b>Me llamo</b> María.'],['¿Cómo <b>se llama</b> él?（他叫什麼？）','<b>Se llama</b> Pepe.'],['¿Cómo <b>te apellidas</b>?','<b>Me apellido</b> López.']])+`<p>小訣竅：問「你」用 te，回答「我」用 me，講別人用 se。</p>`),
 S('Me llamo María.','我叫 María。','Me'),
 S('¿Cómo te llamas?','你叫什麼名字？','te'),
 S('Él se llama Pepe.','他叫 Pepe。','se'),
 S('¿Cómo se apellida Pepe?','Pepe 姓什麼？','se'),
 Q('¿Cómo ＿＿＿ llamas?','你叫什麼名字？',['te','me','se','tu'],0,['✓ 問「你」→ te，配 llamas（tú 的形）。','me 是「我」，配 llamo。','se 是他／她／您，配 llama。','tu 是「你的」（所有格），不是動詞前的小字。']),
 Q('Yo ＿＿＿ llamo Ana.','我叫 Ana。',['me','te','se','mi'],0,['✓ yo 配 me：me llamo。','te 配 tú：te llamas。','se 配 él／ella：se llama。','mi 是「我的」，後面接名詞（mi nombre）。']),
 Q('Ella ＿＿＿ Carmen.','她叫 Carmen。',['se llama','me llamo','llama se','te llamas'],0,['✓ ella 是第三人稱：se＋llama。','me llamo 是「我叫」。','順序錯：小字要在動詞前面。','te llamas 是「你叫」。']),
 Q('¿Cómo te ＿＿＿?','你姓什麼？',['apellidas','apellido','apellida','apellidamos'],0,['✓ te 是 tú → 動詞要用 -as：apellidas。','apellido 是 yo 的形（me apellido）。','apellida 是 él／ella 的形（se apellida）。','apellidamos 是 nosotros（我們）。']),
 Q('「我叫 Pepe。」哪一句對？','',['Me llamo Pepe.','Llamo me Pepe.','Mi llamo Pepe.','Me llama Pepe.'],0,['✓ me＋llamo。','小字放錯位置。','mi 是「我的」，不是動詞前的小字。','llama 是第三人稱，要配 se。'],'Me llamo Pepe.'),
]);
RX('G1-1a',/(^|[\s¿¡])(me|te|se) [a-záéíóúñ]+(o|as|a|amos|an|es|e|en)\b/i);

GA('R1','G1-2','主詞、me／te／se、mi／tu／su','L1 講義：Sujeto／Pronombre／Posesivo 表',[
 R('三種小字不要搞混',GT(['主詞（誰）','動詞前的小字','所有格（誰的）'],[['yo 我','me','mi ＋名詞（我的）'],['tú 你','te','tu ＋名詞（你的）'],['él／ella 他／她','se','su ＋名詞（他的／她的）']])+`<p>例：<b>Yo me</b> llamo María. <b>Mi</b> nombre es María.</p><p><i class="wn"></i><b>tú</b>（有重音）＝你；<b>tu</b>（沒重音）＝你的。<b>él</b>（有重音）＝他；<b>el</b>（沒重音）＝冠詞 the。</p>`),
 R('主詞常常可以省略',`<p>西文動詞的結尾已經看得出是誰，所以主詞常常不說：</p>`+GT(['完整','常見說法'],[['Yo me llamo Ana.','Me llamo Ana.'],['Tú eres de Taiwán.','Eres de Taiwán.']])+`<p>想強調「我（不是別人）」時才把 yo 說出來：<b>¿Y tú?</b> 你呢？</p>`),
 S('Mi nombre es María.','我的名字是 María。','Mi'),
 S('¿Tu apellido es López?','你的姓是 López 嗎？','Tu'),
 S('Su nombre es Pepe.','他的名字是 Pepe。','Su'),
 Q('＿＿＿ nombre es Ana.','我的名字是 Ana。',['Mi','Me','Yo','Mí'],0,['✓ 「我的＋名詞」→ mi。','me 是動詞前的小字（me llamo），不能放在名詞前。','yo 是「我」，不是「我的」。','mí（有重音）是介系詞後面的「我」（para mí），不是所有格。']),
 Q('¿Cuál es ＿＿＿ teléfono?','你的電話是多少？',['tu','tú','te','su'],0,['✓ 「你的＋名詞」→ tu（沒重音）。','tú（有重音）是「你」這個人。','te 是動詞前的小字。','su 是「他的／她的／您的」。']),
 Q('María es de España. ＿＿＿ apellido es Ruiz.','María 是西班牙人。她的姓是 Ruiz。',['Su','Tu','Mi','Se'],0,['✓ 她的 → su。','tu 是「你的」。','mi 是「我的」。','se 是動詞前的小字（se llama）。']),
 Q('「你呢？」怎麼說？','',['¿Y tú?','¿Y tu?','¿Y te?','¿Y ti?'],0,['✓ 這裡是「你」這個人 → tú 要有重音。','沒重音的 tu 是「你的」，後面一定要接名詞。','te 只能放在動詞前。','ti 用在介系詞後面（para ti）。'],'¿Y tú?'),
]);

GA('R1','G1-3','poder ＋ 原形動詞','L1 講義：Poder(v) + inf.',[
 R('「可以、能」＝ poder',`<p>poder 後面<b>直接接原形動詞</b>（不變化的那個）：</p>`+GT(['主詞','poder','例句'],[['yo','puedo','Puedo preguntar.（我可以問。）'],['tú','puedes','¿Puedes repetir?（你可以重複嗎？）'],['él／ella','puede','Pepe puede comer chocolate.']])+`<p><i class="wn"></i>第二個動詞不要變化：Puedes <b>repetir</b>（✓），Puedes repites（✗）。</p><p><i class="wn"></i>poder 是不規則：o → <b>ue</b>（puedo, puedes, puede）。</p>`),
 S('¿Puedes repetir, por favor?','你可以再說一次嗎？','Puedes'),
 S('¿Puedes escribir tu nombre aquí?','你可以把名字寫在這裡嗎？','escribir'),
 S('Pepe puede comer chocolate.','Pepe 可以吃巧克力。','puede'),
 Q('¿＿＿＿ repetir, por favor?','你可以重複一次嗎？',['Puedes','Puedo','Puede','Podes'],0,['✓ 問「你」→ puedes。','puedo 是「我可以」。','puede 是他／她／您。','少了 ue 的變化，要寫 puedes。']),
 Q('¿Puedes ＿＿＿ tu nombre?','你可以寫你的名字嗎？',['escribir','escribes','escribe','escribo'],0,['✓ poder 後面接原形動詞。','escribes 已經變化了，poder 後面不能再變化。','escribe 是變化過的形。','escribo 是 yo 的形。']),
 Q('Yo no ＿＿＿ beber sangría.','我不能喝 sangría。',['puedo','puedes','pode','puede'],0,['✓ yo → puedo。','puedes 是「你」。','沒有這個形，要 o→ue：puedo。','puede 是他／她。']),
 Q('「Pepe 可以吃巧克力嗎？」','',['¿Pepe puede comer chocolate?','¿Pepe puede come chocolate?','¿Pepe puedes comer chocolate?','¿Pepe pode comer chocolate?'],0,['✓ Pepe＝他 → puede＋原形 comer。','第二個動詞要用原形 comer。','puedes 是「你」，Pepe 要用 puede。','poder 要 o→ue。'],'¿Pepe puede comer chocolate?'),
]);
RX('G1-3a',/\b(puedo|puedes|puede|podemos|pueden)\s+[a-záéíóú]+(ar|er|ir)\b/i);

GA('R1','G1-4','介系詞 a／con／de／en／hasta','L1 講義最後：A, Con, De, Hasta, En',[
 R('五個最常用的小介系詞',GT(['介系詞','意思','例子'],[['<b>a</b>','到、給、對（to）','pregunta <b>a</b> tu compañero（問你的同學）'],['<b>con</b>','和、加（with）','café <b>con</b> leche（咖啡加牛奶）'],['<b>de</b>','的、從（of／from）','salsa <b>de</b> tomate（番茄醬）；Soy <b>de</b> Taiwán'],['<b>en</b>','在（in）','<b>en</b> el libro（在書上）'],['<b>hasta</b>','直到（until）','<b>Hasta</b> mañana.（明天見）']])),
 R('名詞 ＋ de ＋ 名詞 ＝ 形容詞的感覺',`<p>中文說「番茄醬」，西文說「醬 <b>de</b> 番茄」，<b>主要的東西放前面</b>，de 後面說明是哪一種：</p>`+GT(['西文','中文'],[['salsa de tomate','番茄醬'],['compañero de clase','同班同學'],['bocadillo de jamón','火腿三明治']])),
 S('Café con leche, por favor.','請給我咖啡加牛奶。','con'),
 S('Hasta mañana.','明天見。','Hasta'),
 S('Habla con tu compañero.','跟你的同學講話。','con'),
 Q('Café ＿＿＿ leche','咖啡加牛奶',['con','de','en','a'],0,['✓ 「加、和」→ con。','café de leche 意思會變成「牛奶做的咖啡」。','en 是「在…裡面」。','a 是「到、給」。']),
 Q('Salsa ＿＿＿ tomate','番茄醬',['de','con','en','hasta'],0,['✓ 名詞＋de＋名詞，說明是哪一種醬。','salsa con tomate 是「醬加番茄」，不是番茄醬。','en 是「在」。','hasta 是「直到」。']),
 Q('＿＿＿ luego.','待會見。',['Hasta','A','Con','De'],0,['✓ 告別用 hasta＋時間：Hasta luego。','西文不說 A luego。','con 是「和」。','de 是「的、從」。']),
 Q('Pregunta ＿＿＿ tu compañero.','去問你的同學。',['a','en','de','con'],0,['✓ 問「某人」，人前面加 a。','en 是「在」。','de 是「的、從」。','con 是「和」。']),
]);

GA('R1','G1-5','陰陽性一致：Buenos días／Buenas tardes','L1 講義：Buenos días / Buenas tardes / Buenas noches',[
 R('形容詞要跟名詞一樣性別、一樣單複數',`<p>bueno（好的）是形容詞，要配合後面名詞：</p>`+GT(['名詞','性別','說法'],[['día','陽性 (m)','Buen<b>os</b> días'],['tarde','陰性 (f)','Buen<b>as</b> tardes'],['noche','陰性 (f)','Buen<b>as</b> noches']])+`<p><i class="wn"></i>día 雖然是 -a 結尾，卻是<b>陽性</b>！所以是 <b>Buenos días</b>，不是 Buenas días。</p>`),
 R('結尾 -o／-a 的口訣',GT(['陽性','陰性'],[['bueno','buena'],['encantado','encantada'],['un día bueno','una tarde buena']])+`<p>男生說 Encantad<b>o</b>，女生說 Encantad<b>a</b>（看「說話的人」是男生還女生）。</p>`),
 S('Buenos días.','早安。','Buenos'),
 S('Buenas tardes.','午安。','Buenas'),
 S('Buenas noches.','晚安。','Buenas'),
 Q('＿＿＿ días.','早安。',['Buenos','Buenas','Bueno','Buena'],0,['✓ día 是陽性、複數 → buenos。','buenas 是陰性，día 是陽性（特例）。','少了複數 -s。','陰性又少了 -s。']),
 Q('＿＿＿ noches.','晚安。',['Buenas','Buenos','Buena','Bueno'],0,['✓ noche 是陰性、複數 → buenas。','buenos 是陽性。','少了複數 -s。','陽性又少了 -s。']),
 Q('María 說：「很高興認識你。」','',['Encantada.','Encantado.','Encantados.','Encantadas.'],0,['✓ 說話的 María 是女生 → encantada。','encantado 是男生說的。','複數是很多男生（或男女混合）一起說。','複數是很多女生一起說。'],'Encantada.'),
 Q('哪一個是對的？','',['Buenas tardes','Buenos tardes','Buenas tarde','Buena tardes'],0,['✓ tarde 陰性＋複數。','tarde 是陰性，不能配 buenos。','打招呼時固定用複數 tardes。','形容詞也要複數 buenas。'],'Buenas tardes'),
]);

/* ================= L2 ================= */
GA('R2','G2-1','國籍形容詞的陰陽性','L2 講義 Pág 19：Adjetivos de nacionalidad',[
 R('四種變法',GT(['結尾','陽性','陰性'],[['-o → -a','mexican<b>o</b>、chin<b>o</b>','mexican<b>a</b>、chin<b>a</b>'],['子音 → ＋a','españo<b>l</b>、alemá<b>n</b>','español<b>a</b>、aleman<b>a</b>'],['-e 不變','estadounidens<b>e</b>','estadounidens<b>e</b>'],['-í 不變','marroqu<b>í</b>','marroqu<b>í</b>']])+`<p><i class="wn"></i>-és、-án 結尾變陰性時<b>重音符號會不見</b>：inglés → <b>inglesa</b>，taiwanés → <b>taiwanesa</b>，alemán → <b>alemana</b>。</p>`),
 R('男生女生用不同的形',`<p>Pepe es <b>español</b>. María es <b>española</b>.</p><p>Él es <b>taiwanés</b>. Ella es <b>taiwanesa</b>.</p><p>也可以說國家：Soy <b>de</b> Taiwán.（男女都一樣）</p>`),
 S('Ella es mexicana.','她是墨西哥人。','mexicana'),
 S('Pepe es español.','Pepe 是西班牙人。','español'),
 S('Soy taiwanesa.','我是台灣人（女生說）。','taiwanesa'),
 Q('María es ＿＿＿.','María 是西班牙人。',['española','español','españolo','españoles'],0,['✓ 子音結尾 español → 陰性加 a：española。','español 是陽性，María 是女生。','沒有這個字，子音結尾直接加 a。','españoles 是陽性複數。']),
 Q('Ella es ＿＿＿.','她是英國人。',['inglesa','inglésa','inglés','ingles'],0,['✓ inglés → inglesa，重音符號拿掉。','變陰性後重音會落在 -le-，不用再寫重音符號。','inglés 是陽性。','陽性要有重音符號：inglés。']),
 Q('Él es ＿＿＿.','他是美國人。',['estadounidense','estadounidensa','estadounidenso','estadounidenses'],0,['✓ -e 結尾男女同形。','-e 結尾不會變成 -a。','-e 結尾沒有 -o 的形。','estadounidenses 是複數；él 只有一個人 → estadounidense。']),
 Q('Mi mamá es ＿＿＿.','我媽媽是日本人。',['japonesa','japonés','japónesa','japoneso'],0,['✓ japonés → japonesa（重音符號拿掉）。','japonés 是陽性。','重音符號位置錯，而且陰性不用寫。','沒有這個字。']),
 Q('Ellos son ＿＿＿.','他們是摩洛哥人。',['marroquíes','marroquíeses','marroquíos','marroquí'],0,['✓ -í 結尾複數加 -es：marroquíes。','多加了一次。','-í 結尾不會變 -o。','marroquí 是單數；ellos 是複數 → marroquíes。']),
]);
RX('G2-1a',/\b(español|española|mexican[oa]|chin[oa]|taiwan[eé]s[a]?|ingl[eé]s[a]?|franc[eé]s[a]?|japon[eé]s[a]?|alem[aá]n[a]?|estadounidense|marroqu[ií])\b/i);

GA('R2','G2-2','ser：Soy ＋ 國籍／Soy de ＋ 地方','L2 講義 Pág 20：Ser、¿De dónde eres?',[
 R('ser ＝ 是（身分、國籍、名字）',GT(['主詞','ser'],[['yo','soy'],['tú','eres'],['él／ella／usted','es']])+`<p>問「你從哪裡來？」：<b>¿De dónde eres?</b>（de 一定要放在 dónde 前面）</p>`),
 R('兩種回答',GT(['句型','例子'],[['Soy ＋ 國籍（形容詞）','Soy <b>taiwanesa</b>.'],['Soy <b>de</b> ＋ 國家／城市','Soy <b>de</b> Taiwán. Soy <b>de</b> Taipéi.']])+`<p><i class="wn"></i>國家名前面要 <b>de</b>；國籍形容詞前面<b>不要</b> de：Soy de española（✗）。</p>`),
 S('¿De dónde eres?','你是哪裡人？','De'),
 S('Soy de Taiwán.','我來自台灣。','de'),
 S('Él es argentino.','他是阿根廷人。','es'),
 Q('¿＿＿＿ dónde eres?','你是哪裡人？',['De','En','A','Con'],0,['✓ 「從哪裡」→ de dónde。','¿En dónde? 是「在哪裡」，問來源要用 de。','a 是「到」。','con 是「和」。']),
 Q('Yo ＿＿＿ de Taiwán.','我來自台灣。',['soy','eres','es','estoy'],0,['✓ yo → soy。','eres 是「你」。','es 是他／她。','estoy 是 estar（在／狀態），說來自哪裡用 ser。']),
 Q('Messi ＿＿＿ argentino.','Messi 是阿根廷人。',['es','eres','soy','está'],0,['✓ Messi＝他 → es。','eres 是「你」。','soy 是「我」。','國籍是身分，用 ser 不用 estar。']),
 Q('Soy ＿＿＿ España.','我來自西班牙。',['de','en','del','a'],0,['✓ Soy de＋國家。','en España 是「在西班牙」。','del＝de＋el，España 前面沒有 el。','a 是「到」。']),
 Q('「她是墨西哥人。」哪句錯？','',['Ella es de mexicana.','Ella es mexicana.','Ella es de México.','Es mexicana.'],0,['✓ 這句是錯的：國籍形容詞前面不加 de。','這句是對的（mexicana 陰性配 ella），題目要找錯的那句。','對的句子（de＋國家）。','對的句子（省略主詞）。'],'Ella es mexicana.'),
]);
RX('G2-2a',/\b(soy|eres|es)\s+(de\s+)?[A-ZÁÉÍÓÚ]/);

GA('R2','G2-3','-ar 規則動詞：hablar','L2 講義 Pág 21：Hablar',[
 R('-ar 動詞怎麼變',`<p>把 <b>-ar</b> 拿掉，剩下的叫「字根」，再加上誰的結尾：</p>`+GT(['主詞','結尾','hablar','trabajar','estudiar'],[['yo','-o','habl<b>o</b>','trabaj<b>o</b>','estudi<b>o</b>'],['tú','-as','habl<b>as</b>','trabaj<b>as</b>','estudi<b>as</b>'],['él／ella／usted','-a','habl<b>a</b>','trabaj<b>a</b>','estudi<b>a</b>']])+`<p>只要看到動詞結尾，就知道是誰在做。</p>`),
 R('語言放在 hablar 後面',`<p>¿Hablas taiwanés? — Sí, hablo taiwanés.</p><p>語言名字是陽性名詞、小寫：<b>el</b> español, <b>el</b> chino。</p><p>否定：<b>no</b> 放在動詞前面 → No <b>hablo</b> bien taiwanés.</p>`),
 S('¿Qué lenguas hablas?','你會說哪些語言？','hablas'),
 S('Hablo chino, inglés y taiwanés.','我說中文、英文和台語。','Hablo'),
 S('Pepe habla dos lenguas.','Pepe 會說兩種語言。','habla'),
 Q('¿＿＿＿ español?','你說西班牙文嗎？',['Hablas','Hablo','Habla','Hablar'],0,['✓ 問「你」→ -as：hablas。','hablo 是「我說」。','habla 是他／她／您。','hablar 是原形，句子裡要變化。']),
 Q('Yo ＿＿＿ un poco de español.','我說一點西班牙文。',['hablo','hablas','habla','hablamos'],0,['✓ yo → -o：hablo。','hablas 是「你」。','habla 是他／她。','hablamos 是「我們」。']),
 Q('María ＿＿＿ muy bien inglés.','María 英文說得很好。',['habla','hablas','hablo','hablan'],0,['✓ María＝她 → -a：habla。','hablas 是「你」。','hablo 是「我」。','hablan 是「他們」。']),
 Q('「我不會說台語。」','',['No hablo taiwanés.','Hablo no taiwanés.','No hablas taiwanés.','No habla taiwanés.'],0,['✓ no 放在動詞前面，yo → hablo。','no 要放在動詞前面。','hablas 是「你」。','habla 是他／她。'],'No hablo taiwanés.'),
]);
RX('G2-3a',/\b(hablo|hablas|habla|trabajo|trabajas|trabaja|estudio|estudias|estudia)\b/i);

GA('R2','G2-4','疑問詞：qué、cómo、dónde、cuánto','L2 講義：Cómo／Dónde／Qué、¿cuánto/cuánta/os/as?',[
 R('疑問詞一定有重音符號',GT(['疑問詞','意思','例子'],[['<b>¿Qué?</b>','什麼','¿Qué lenguas hablas?'],['<b>¿Cómo?</b>','怎麼、如何','¿Cómo te llamas?'],['<b>¿Dónde?</b>','哪裡','¿De dónde eres?'],['<b>¿Cuánto?</b>','多少','¿Cuánto es?']])+`<p>問句前面要有倒過來的 <b>¿</b>，後面是 <b>?</b>。</p>`),
 R('cuánto 要跟名詞配合',GT(['','單數','複數'],[['陽性','cuánt<b>o</b> café／dinero','cuánt<b>os</b> libros'],['陰性','cuánt<b>a</b> leche','cuánt<b>as</b> lenguas']])+`<p>先想名詞是陰性還陽性、單數還複數，再選 cuánto 的形。</p>`),
 S('¿Cuántas lenguas hablas?','你說幾種語言？','Cuántas'),
 S('¿Cuánto café quieres?','你要多少咖啡？','Cuánto'),
 S('¿Cuántos libros quieres?','你要幾本書？','Cuántos'),
 Q('¿＿＿＿ lenguas hablas?','你說幾種語言？',['Cuántas','Cuántos','Cuánta','Cuánto'],0,['✓ lenguas 是陰性複數 → cuántas。','cuántos 配陽性複數（libros）。','cuánta 配陰性單數（leche）。','cuánto 配陽性單數（café）。']),
 Q('¿＿＿＿ leche necesitas?','你需要多少牛奶？',['Cuánta','Cuánto','Cuántas','Cuántos'],0,['✓ leche 陰性單數（不可數）→ cuánta。','cuánto 配陽性單數。','複數，但 leche 是不可數單數。','cuántos 是陽性複數；leche 是陰性單數 → cuánta。']),
 Q('¿＿＿＿ te llamas?','你叫什麼名字？',['Cómo','Qué','Dónde','Cuánto'],0,['✓ 西文問名字用 cómo（你被怎麼稱呼）。','¿Qué te llamas? 是中文直翻，不對。','dónde 是「哪裡」。','cuánto 是「多少」。']),
 Q('¿De ＿＿＿ eres?','你是哪裡人？',['dónde','cómo','qué','cuánto'],0,['✓ 從哪裡 → de dónde。','de cómo 不是問句。','de qué 是「關於什麼／用什麼做的」。','de cuánto 是「多少的」。']),
 Q('¿＿＿＿ libros quieres?','你要幾本書？',['Cuántos','Cuántas','Cuánto','Cuánta'],0,['✓ libros 陽性複數 → cuántos。','cuántas 是陰性。','cuánto 是單數；libros 是複數 → cuántos。','cuánta 是陰性單數；libros 是陽性複數 → cuántos。']),
]);
RX('G2-4a',/¿\s*(cuánt[oa]s?|qué|cómo|dónde|de dónde)\b/i);

GA('R2','G2-5','poco／mucho、un poco de、con／sin','L2 講義：Un poco de + n、Poco/mucho + n、Con/Sin',[
 R('多跟少',GT(['說法','意思','例子'],[['<b>mucho</b> ＋名詞','很多','mucho dinero'],['<b>poco</b> ＋名詞','很少（不夠）','poco café'],['<b>un poco de</b> ＋名詞','一點點（有一些）','un poco de español']])+`<p><i class="wn"></i>un poco <b>de</b> 後面才接名詞；poco 直接接名詞（不要 de）。</p><p>mucho／poco 也要配合名詞：mucha leche、muchos libros、pocas lenguas。</p>`),
 R('con ＝ 有，sin ＝ 沒有',GT(['西文','中文'],[['agua con gas','氣泡水'],['agua sin gas','無氣泡水'],['café con leche','拿鐵／咖啡加牛奶']])),
 S('Hablo un poco de español.','我會說一點西班牙文。','de'),
 S('Quiero tener mucho dinero.','我想要有很多錢。','mucho'),
 S('Agua sin gas, por favor.','請給我無氣泡水。','sin'),
 Q('Hablo un poco ＿＿＿ español.','我會說一點西班牙文。',['de','con','en','a'],0,['✓ un poco de＋名詞。','con 是「和、加」。','en 是「在」。','a 是「到」。']),
 Q('Agua ＿＿＿ gas','無氣泡水',['sin','con','de','en'],0,['✓ 沒有 → sin。','con gas 是「有氣泡」。','de gas 不是這個意思。','en 是「在」。']),
 Q('Quiero ＿＿＿ dinero.','我想要很多錢。',['mucho','mucha','muchos','muy'],0,['✓ dinero 陽性單數 → mucho。','mucha 配陰性。','muchos 配複數。','muy 是「很」，只能放在形容詞／副詞前（muy bien）。']),
 Q('Tengo ＿＿＿ tiempo.','我時間很少。',['poco','un poco','poca','pocos'],0,['✓ poco＋名詞＝很少。','un poco 後面要加 de 才能接名詞，而且意思是「有一點」。','poca 配陰性。','pocos 配複數。']),
]);

GA('R2','G2-6','querer、形容詞 vs 副詞','L2 講義：Querer、Más alto/despacio/rápido',[
 R('querer ＝ 想要／愛',GT(['主詞','querer'],[['yo','qu<b>ie</b>ro'],['tú','qu<b>ie</b>res'],['él／ella','qu<b>ie</b>re']])+GT(['後面接','例子'],[['名詞','Quiero agua.'],['原形動詞','Quiero comer chocolate.'],['<b>a</b> ＋人','Quiero <b>a</b> mi papá.（我愛我爸）']])+`<p><i class="wn"></i>querer 是 e → <b>ie</b> 的不規則動詞。人前面要加 <b>a</b>。</p>`),
 R('形容詞形容「人或東西」，副詞形容「動作」',GT(['形容詞（會變陰陽性）','副詞（不會變）'],[['Pepe es <b>rápido</b>. / María es <b>rápida</b>.','Pepe come <b>rápido</b>. / María come <b>rápido</b>.'],['Soy <b>alta</b>.','Habla más <b>alto</b>.（大聲一點）']])),
 S('Quiero comer chocolate.','我想吃巧克力。','Quiero'),
 S('Quiero a mi papá y a mi mamá.','我愛我爸爸和媽媽。','a'),
 S('Pepe come rápido.','Pepe 吃得很快。','rápido'),
 Q('Yo ＿＿＿ agua.','我想要水。',['quiero','quero','quieres','quiere'],0,['✓ yo → quiero（e→ie）。','少了 ie 的變化。','quieres 是「你」。','quiere 是他／她。']),
 Q('Quiero ＿＿＿ mi mamá.','我愛我媽媽。',['a','de','con','en'],0,['✓ querer 的對象是人 → 前面加 a。','de 是「的」。','con 是「和」。','en 是「在」。']),
 Q('María habla muy ＿＿＿.','María 講話很快。',['rápido','rápida','rápidos','rápidas'],0,['✓ 形容「講話」這個動作 → 副詞，不變化。','rápida 是形容詞，要形容 María 本人才用（María es rápida）。','複數形容詞。','陰性複數形容詞。']),
 Q('¿＿＿＿ comer pasta?','你想吃義大利麵嗎？',['Quieres','Quieren','Queres','Quiero'],0,['✓ 你 → quieres。','quieren 是「他們」。','querer 的「你」是 quieres，e 要變 ie（queres 不是字）。','quiero 是「我」。']),
]);

GA('R2','G2-7','數字 0–20','L2 講義 Pág 22：números',[
 R('11–15 是 -ce，16–19 是 dieci-',GT(['11–15','16–19'],[['on<b>ce</b> 11','<b>dieci</b>séis 16'],['do<b>ce</b> 12','<b>dieci</b>siete 17'],['tre<b>ce</b> 13','<b>dieci</b>ocho 18'],['cator<b>ce</b> 14','<b>dieci</b>nueve 19'],['quin<b>ce</b> 15','veinte 20']])+`<p>16–19 原本是 diez y seis，連成一個字變 <b>dieci</b>séis（z 變 c、y 變 i）。dieciséis 有重音符號。</p>`),
 S('Tengo once años.','我十一歲。','once'),
 Q('16 怎麼寫？','',['dieciséis','diez y seis','dieziseis','deciséis'],0,['✓ 連成一個字，有重音符號。','講義說明原本的來源，但寫的時候要連起來。','z 要變成 c，而且要有重音。','開頭是 dieci-。'],'dieciséis'),
 Q('14 怎麼寫？','',['catorce','cuatroce','catorze','cuatorce'],0,['✓ catorce。','跟 cuatro 不一樣，要背 catorce。','西文是 c 不是 z。','是 cat-，不是 cuat-。'],'catorce'),
 Q('12 怎麼寫？','',['doce','dosce','dieci dos','doze'],0,['✓ doce。','不是 dos＋ce。','11–15 有自己的字。','西文是 c 不是 z。'],'doce'),
 Q('18 怎麼寫？','',['dieciocho','diezyocho','deciocho','dieziocho'],0,['✓ dieciocho。','要寫 dieci-。','開頭是 dieci-。','dieci- 的 z 要變 c：dieciocho（dieziocho 拼錯）。'],'dieciocho'),
]);

/* ================= L3 ================= */
GA('L3-2','G3-1','不定冠詞 un／una vs 定冠詞 el／la','L3 講義：Determinantes indefinidos/definidos',[
 R('八個冠詞',GT(['','陽性單數','陰性單數','陽性複數','陰性複數'],[['不定（a／some）','<b>un</b>','<b>una</b>','<b>unos</b>','<b>unas</b>'],['定（the）','<b>el</b>','<b>la</b>','<b>los</b>','<b>las</b>']])+`<p>選冠詞的三個問題：① 第一次提到還是已經知道？② 陰性還陽性？③ 單數還複數？</p>`),
 R('第一次說用 un，再說一次用 el',GT(['第一次（新資訊）','再提到（已知）'],[['Tengo <b>un</b> perro.','<b>El</b> perro se llama Pepe.'],['Tengo <b>una</b> perra.','<b>La</b> perra se llama Pepa.'],['Tengo <b>unos</b> perros.','<b>Los</b> perros se llaman Pepe y Pepa.'],['Tengo <b>unas</b> perras.','<b>Las</b> perras se llaman Pepa y Pepita.']])+`<p><i class="wn"></i>男女混合的一群用陽性複數：<b>los</b> perros＝公狗＋母狗。</p>`),
 S('Tengo un perro.','我有一隻（公）狗。','un'),
 S('El perro se llama Pepe.','那隻狗叫 Pepe。','El'),
 S('Tengo unas perras.','我有一些母狗。','unas'),
 S('Las perras se llaman Pepa y Pepita.','那些母狗叫 Pepa 和 Pepita。','Las'),
 Q('Tengo ＿＿＿ perra.','我有一隻母狗。',['una','un','la','unas'],0,['✓ 第一次提到、陰性、單數 → una。','un 是陽性。','la 用在已經知道的那隻。','unas 是複數。']),
 Q('Tengo una perra. ＿＿＿ perra se llama Pepa.','我有一隻母狗。那隻母狗叫 Pepa。',['La','Una','El','Las'],0,['✓ 已經提過了、陰性單數 → la。','una 是第一次提到時用。','el 是陽性。','las 是複數。']),
 Q('Tengo ＿＿＿ perros.','我有一些狗。',['unos','unas','los','un'],0,['✓ 第一次、陽性複數 → unos。','unas 是陰性。','los 是已經知道的那些。','un 是單數。']),
 Q('Tengo unos perros. ＿＿＿ perros se llaman Pepe y Pepa.','我有幾隻狗。那些狗叫 Pepe 和 Pepa。',['Los','Unos','Las','El'],0,['✓ 已知、陽性複數（公母混合用陽性）→ los。','unos 是第一次提到。','las 是陰性，但 Pepe 是公的，混合要用陽性。','el 是單數。']),
 Q('Tengo ＿＿＿ perras.','我有幾隻母狗。',['unas','unos','las','una'],0,['✓ 第一次、陰性複數 → unas。','unos 是陽性。','las 是已經知道的那些。','una 是單數。']),
 Q('＿＿＿ mesa de María','María 的那張桌子',['la','una','el','los'],0,['✓ 「María 的」是特定的那一張 → la。','una mesa 是「一張桌子」，不特定。','mesa 是陰性。','los 是陽性複數。']),
]);
RX('G3-1a',/\b(un|una|unos|unas|el|la|los|las)\s+(perr[oa]s?|mesas?)\b/i);

GA('L3-2','G3-2','tener ＝ 有','L3 講義：Tener (v) to have；問個人資料 1. Tener + n.',[
 R('tener 的變化（不規則）',GT(['主詞','tener','例子'],[['yo','ten<b>g</b>o','Tengo dinero.'],['tú','t<b>ie</b>nes','¿Tienes móvil?'],['él／ella／usted','t<b>ie</b>ne','Pepe tiene un perro.']])+`<p><i class="wn"></i>yo 多一個 <b>g</b>；tú、él 是 e→<b>ie</b>。</p>`),
 R('問「你有…嗎？」',GT(['問','答'],[['¿Tienes novio?','Sí, tengo novio. ／ No, no tengo novio.'],['¿Tienes dinero?','No, no tengo dinero.'],['¿Tienes tiempo ahora?','No, no tengo nada.']])+`<p>否定時 <b>no</b> 放在 tengo 前面。</p>`),
 S('Tengo un perro.','我有一隻狗。','Tengo'),
 S('¿Tienes móvil?','你有手機嗎？','Tienes'),
 S('Pepe tiene una mesa.','Pepe 有一張桌子。','tiene'),
 Q('Yo ＿＿＿ dinero.','我有錢。',['tengo','teno','tienes','tiene'],0,['✓ yo → tengo（多一個 g）。','tener 的「我」是 tengo，中間有 g（teno 不是字）。','tienes 是「你」。','tiene 是他／她。']),
 Q('¿＿＿＿ tiempo ahora?','你現在有時間嗎？',['Tienes','Tenes','Tengo','Tiene'],0,['✓ 你 → tienes（e→ie）。','tener 的「你」是 tienes，e 要變 ie（tenes 不是字）。','tengo 是「我」。','tiene 是他／她／您。']),
 Q('María ＿＿＿ un coche.','María 有一台車。',['tiene','tienes','tengo','tene'],0,['✓ 她 → tiene。','tienes 是「你」。','tengo 是「我」。','tener 的「她」是 tiene，e 要變 ie（tene 不是字）。']),
 Q('「我沒有錢。」','',['No tengo dinero.','Tengo no dinero.','No tienes dinero.','No tiene dinero.'],0,['✓ no＋tengo。','no 要在動詞前面。','tienes 是「你」。','tiene 是他／她。'],'No tengo dinero.'),
]);
RX('G3-2a',/\b(tengo|tienes|tiene)\b/i);

GA('L3-2','G3-3','uno → un／una','L3 講義：uno + n. masculino → un perro',[
 R('數字 1 放在名詞前會縮短',GT(['單獨用（數數、代替名詞）','放在名詞前'],[['uno, dos, tres','<b>un</b> perro（✗ uno perro）'],['¿Quieres pan? — Sí, <b>uno</b>.','Sí, <b>un</b> pan.'],['una','<b>una</b> perra（陰性不變）']])+`<p>陽性名詞前面 uno 要去掉 o → <b>un</b>。後面沒有名詞時才說 <b>uno</b>。</p>`),
 S('¿Quieres pan? Sí, uno.','你要麵包嗎？要，一個。','uno'),
 S('Pepe trabaja en un bar.','Pepe 在一間酒吧工作。','un'),
 Q('Tengo ＿＿＿ perro.','我有一隻狗。',['un','uno','una','unos'],0,['✓ 陽性名詞前 → un。','uno 後面不能直接接名詞。','perro 是陽性。','unos 是複數。']),
 Q('¿Quieres pan? Sí, ＿＿＿.','你要麵包嗎？要，一個。',['uno','un','una','unos'],0,['✓ 後面沒有名詞 → uno。','un 後面一定要接名詞。','pan 是陽性。','unos 是「一些（複數）」；這裡回答要一個 → uno。']),
 Q('Tengo ＿＿＿ hermana.','我有一個姊妹。',['una','un','uno','unas'],0,['✓ 陰性 → una。','un 是陽性。','uno 是陽性而且後面不能接名詞。','unas 是複數。']),
 Q('Tengo ＿＿＿ móvil.','我有一支手機。',['un','uno','una','el'],0,['✓ móvil 陽性 → un。','名詞前要用 un。','móvil 是陽性。','第一次提到用 un。']),
]);

GA('L3-3','G3-4','Soy ＋ 職業（不用冠詞）','L3 講義：Soy + profesión、Pepe es médico',[
 R('說職業時，ser 後面直接接職業',GT(['✓ 一般說法','<i class="wn"></i>什麼時候加 un／una'],[['Soy médico.','Pepe es <b>un</b> médico <b>de NTU</b>.（後面有補充說明）'],['Pepe es profesor.','Es <b>un</b> profesor <b>muy bueno</b>.'],['¿Eres estudiante?','—']])+`<p>問職業：<b>¿Qué haces?</b>（你做什麼？）、<b>¿A qué te dedicas?</b>、<b>¿En qué trabajas?</b> → 回答 <b>Soy</b> ＋職業。</p><p>職業也有陰陽性：médic<b>o</b>／médic<b>a</b>，profesor／profesor<b>a</b>。</p>`),
 S('Soy médico. Trabajo en un hospital.','我是醫生，我在醫院工作。','Soy'),
 S('¿Qué haces?','你做什麼（工作）？','haces'),
 S('Pepe es médico.','Pepe 是醫生。','es'),
 Q('Yo ＿＿＿ estudiante.','我是學生。',['soy','soy un','estoy','tengo'],0,['✓ ser＋職業，不加冠詞。','一般說職業不加 un。','estar 是「在／狀態」，職業用 ser。','tener 是「有」。']),
 Q('María es ＿＿＿.','María 是老師。',['profesora','profesor','una profesor','la profesora'],0,['✓ 女生 → profesora，不加冠詞。','profesor 是陽性。','冠詞和名詞性別不一致，而且一般不加冠詞。','說職業不加 la。']),
 Q('Pepe es ＿＿＿ médico muy famoso.','Pepe 是一位很有名的醫生。',['un','—（不加）','el','uno'],0,['✓ 後面有形容補充（muy famoso）→ 要加 un。','有補充說明時要加冠詞。','el 指特定那位，這裡是「一位」。','名詞前不用 uno。'],'Pepe es un médico muy famoso.'),
 Q('「你做什麼工作？」','',['¿Qué haces?','¿Qué eres haces?','¿Qué hago?','¿Cómo haces?'],0,['✓ ¿Qué haces?','多了 eres。','hago 是「我做」。','cómo 是「怎麼」。'],'¿Qué haces?'),
]);
RX('G3-4a',/\b(soy|eres|es)\s+(médic[oa]|enfermer[oa]|profesora?|estudiante|abogad[oa]|camarer[oa]|periodista|secretari[oa]|dependiente|ingenier[oa]|pintora?|cantante|actor|actriz|maestr[oa]|jef[ea])\b/i);

GA('L3-4','G3-5','規則動詞 -ar／-er／-ir 與 no','L3 講義：Trabajar、Estudiar、Hacer；Vivir',[
 R('三種動詞，三套結尾',GT(['主詞','-ar（trabajar）','-er（comer）','-ir（vivir）'],[['yo','trabaj<b>o</b>','com<b>o</b>','viv<b>o</b>'],['tú','trabaj<b>as</b>','com<b>es</b>','viv<b>es</b>'],['él／ella／usted','trabaj<b>a</b>','com<b>e</b>','viv<b>e</b>']])+`<p>yo 都是 <b>-o</b>；-ar 動詞用 a（-as, -a），-er／-ir 用 e（-es, -e）。</p>`),
 R('問句和否定',GT(['','例子'],[['問句（語調上揚即可）','¿Trabajas? ¿Estudias o trabajas?'],['肯定','Sí, trabajo.'],['否定：no ＋ 動詞','No, <b>no</b> trabajo.'],['¿Dónde ＋動詞？','¿Dónde trabajas? — Trabajo <b>en</b> un hospital.']])),
 S('¿Estudias o trabajas?','你讀書還是工作？','trabajas'),
 S('Estudio español en la universidad.','我在大學學西班牙文。','Estudio'),
 S('No, no trabajo.','不，我沒有工作。','no'),
 S('¿Dónde trabajas?','你在哪裡工作？','trabajas'),
 Q('¿Dónde ＿＿＿ (tú)?','你在哪裡讀書？',['estudias','estudio','estudia','estudies'],0,['✓ tú＋-ar → -as。','estudio 是「我」。','estudia 是他／她。','estudies 是別的時態（虛擬式），現在不用。']),
 Q('Yo ＿＿＿ en Taipéi.','我住在台北。',['vivo','vives','vive','viva'],0,['✓ yo → -o：vivo。','vives 是「你」。','vive 是他／她。','viva 是別的用法（萬歲／虛擬式）。']),
 Q('¿Dónde ＿＿＿ Pepe?','Pepe 住在哪裡？',['vive','viva','vives','vivo'],0,['✓ Pepe＝他，-ir 動詞 → -e：vive。','-ir 動詞第三人稱是 -e，不是 -a。','vives 是「你」。','vivo 是「我」。']),
 Q('María no ＿＿＿.','María 沒有工作。',['trabaja','trabajas','trabajo','trabaje'],0,['✓ 她＋-ar → -a。','trabajas 是「你」。','trabajo 是「我」。','-ar 動詞第三人稱是 -a。']),
 Q('「我不在醫院工作。」','',['No trabajo en un hospital.','Trabajo no en un hospital.','No trabajas en un hospital.','No trabajo un hospital.'],0,['✓ no＋動詞，地點前面加 en。','no 要在動詞前。','trabajas 是「你」。','少了 en（在）。'],'No trabajo en un hospital.'),
]);
RX('G3-5a',/\b(vivo|vives|vive|como|comes|come|trabajo|trabajas|trabaja|estudio|estudias|estudia)\b/i);

GA('L3-5','G3-6','數字 20–200','L3 講義 Pág 30：Los números del 20 al 100',[
 R('21–29 連成一個字，31 以後用 y',GT(['範圍','規則','例子'],[['21–29','veinti＋數字（一個字）','veintiuno, veintidós, veintitrés'],['31–99','十位 <b>y</b> 個位（分開寫）','treinta y uno, cuarenta y cinco'],['100','剛好 100 → cien','cien'],['101–199','ciento ＋…','ciento uno, ciento veinte'],['200','doscientos','doscientos']])+`<p><i class="wn"></i>101 是 <b>ciento uno</b>，不是 cien y uno。veintidós、veintitrés、veintiséis 有重音符號。</p>`),
 R('十位數',GT(['30','40','50','60','70','80','90'],[['treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa']])),
 S('Tengo veintidós años.','我二十二歲。','veintidós'),
 S('Vivo en el número treinta y cinco.','我住在 35 號。','y'),
 Q('22 怎麼寫？','',['veintidós','veinte y dos','veintedós','veintidos'],0,['✓ 21–29 連成一個字，dós 有重音。','21–29 要連成一個字。','中間是 i 不是 e。','少了重音符號。'],'veintidós'),
 Q('45 怎麼寫？','',['cuarenta y cinco','cuarentaycinco','cuarentiocinco','cuatrenta y cinco'],0,['✓ 31 以後：十位 y 個位，分開寫。','31 以後要分開寫。','只有 21–29 才連起來。','40 是 cuarenta。'],'cuarenta y cinco'),
 Q('100 怎麼寫？','',['cien','ciento','cientos','cento'],0,['✓ 剛好 100 → cien。','ciento 用在 101–199（ciento uno）。','cientos 是「好幾百」。','cento 拼錯，少了 i；剛好 100 是 cien。'],'cien'),
 Q('101 怎麼寫？','',['ciento uno','cien y uno','cien uno','ciento y uno'],0,['✓ ciento＋uno。','講義特別標出這是錯的。','要用 ciento。','百和個位中間不加 y。'],'ciento uno'),
 Q('70 怎麼寫？','',['setenta','sietenta','sesenta','setienta'],0,['✓ setenta。','不是 siete＋nta。','sesenta 是 60。','70 是 setenta，中間沒有 i（setienta 拼錯）。'],'setenta'),
]);

GA('L3-6','G3-7','序數 primero、segundo…','L3 講義：Primero/a 1º/1ª、Piso、Planta',[
 R('第幾（樓）',GT(['第','陽性','陰性','縮寫'],[['1','primero','primera','1º／1ª'],['2','segundo','segunda','2º／2ª'],['3','tercero','tercera','3º／3ª'],['4','cuarto','cuarta','4º／4ª'],['5','quinto','quinta','5º／5ª']])+`<p>要跟名詞配合：piso（m）→ piso <b>primero</b>；planta（f）→ planta <b>primera</b>。</p><p><i class="wn"></i>放在陽性單數名詞<b>前面</b>時 primero、tercero 會去掉 o：el <b>primer</b> piso, el <b>tercer</b> piso。放後面最簡單：piso primero。</p>`),
 S('Vivo en el piso tercero.','我住在三樓。','tercero'),
 S('La planta primera.','一樓。','primera'),
 Q('planta ＿＿＿','二樓（planta 是陰性）',['segunda','segundo','dos','segunde'],0,['✓ planta 陰性 → segunda。','segundo 配陽性（piso）。','dos 是基數「二」，不是「第二」。','沒有這個字。']),
 Q('piso ＿＿＿','一樓（piso 是陽性）',['primero','primera','uno','primer'],0,['✓ 放在名詞後面、陽性 → primero。','primera 配陰性。','uno 是「一」，不是「第一」。','primer 只用在名詞前面（el primer piso）。']),
 Q('el ＿＿＿ piso','三樓',['tercer','tercero','tercera','tres'],0,['✓ 陽性單數名詞前面 → tercer。','放在名詞前要去掉 o。','tercera 是陰性。','tres 是「三」。']),
 Q('「4º」怎麼唸？','',['cuarto','cuatro','cuarta','cuatroº'],0,['✓ 陽性的「第四」是 cuarto。','cuatro 是 4（基數）。','º 是陽性，cuarta 是 4ª。','不是這樣寫。'],'cuarto'),
]);

GA('L3-7','G3-8','vivir en／estar en、ser vs estar','L3 講義：Vivir(v) en + lugar、Estar (v) en + lugar',[
 R('estar 的變化',GT(['主詞','estar'],[['yo','est<b>oy</b>'],['tú','est<b>á</b>s'],['él／ella／usted','est<b>á</b>']])+`<p><i class="wn"></i>estás、está 有重音符號。</p>`),
 R('ser 還是 estar？',GT(['ser（是）','estar（在、處於）'],[['身分、名字：Soy María.','位置：<b>Estoy en</b> la universidad.'],['國籍：Es española.','狀態：Estoy cansada.（L4）'],['職業：Soy profesora.','婚姻狀態：Estoy casado.（L5）']])+`<p>口訣：<b>「在哪裡」一定用 estar</b>。住在哪裡用 <b>vivir en</b>：Vivo en Taipéi.</p>`),
 S('¿Dónde estás?','你在哪裡？','estás'),
 S('Estoy en la universidad.','我在大學裡。','Estoy'),
 S('Vivo en la calle Goya.','我住在 Goya 街。','Vivo'),
 S('¿Dónde está Pepe?','Pepe 在哪裡？','está'),
 Q('¿Dónde ＿＿＿ (tú)?','你在哪裡？',['estás','eres','estas','está'],0,['✓ 問位置用 estar；tú → estás（有重音）。','ser 不能問位置。','少了重音符號（estas 是「這些」）。','está 是他／她。']),
 Q('Yo ＿＿＿ en casa.','我在家。',['estoy','soy','esto','está'],0,['✓ 位置 → estar：estoy。','soy 是 ser，不能說位置。','esto 是「這個」。','está 是他／她。']),
 Q('Pepe ＿＿＿ médico.','Pepe 是醫生。',['es','está','esta','estoy'],0,['✓ 職業是身分 → ser：es。','estar 不能說職業。','esta 是「這個（陰性）」。','estoy 是「我在」。']),
 Q('¿Dónde ＿＿＿ el Instituto Catalán?','加泰隆尼亞學院在哪裡？',['está','es','estás','vive'],0,['✓ 東西的位置 → está。','ser 不能問位置。','estás 是「你」。','vivir 是人住在哪裡，建築物不說 vive。']),
 Q('María ＿＿＿ en España.','María 住在西班牙。',['vive','viva','vives','está viva'],0,['✓ 她住 → vive。','-ir 動詞第三人稱是 -e。','vives 是「你」。','está viva 是「她活著」。']),
]);
RX('G3-8a',/\b(estoy|estás|está|vivo|vives|vive)\s+en\b/i);

GA('L3-9','G3-9','qué vs cuál：問個人資料','L3 講義：¿qué + n. + tener?、¿Cuál es el + n?',[
 R('三種問法',GT(['句型','例子'],[['¿Tienes ＋名詞?','¿Tienes móvil?'],['¿Qué ＋名詞＋tener?','¿Qué nombre tienes? ¿Qué coche tienes?'],['¿Cuál es ＋ el／tu／su ＋名詞?','¿Cuál es tu nombre? ¿Cuál es el teléfono de Javier?']])),
 R('「…是什麼？」用 cuál，不用 qué',`<p>英文說 What is your name?，西文要說 <b>¿Cuál es tu nombre?</b>（從很多名字裡「是哪一個」）。</p>`+GT(['¿Qué es…?','¿Cuál es…?'],[['問「定義、是什麼東西」：¿Qué es esto?（這是什麼？）','問「資料是哪個」：¿Cuál es tu teléfono?']])+`<p><i class="wn"></i>¿Qué es tu nombre?（✗）。qué 後面直接接名詞可以：¿Qué nombre tienes?（✓）</p>`),
 S('¿Cuál es tu nombre?','你的名字是什麼？','Cuál'),
 S('¿Qué coche tienes?','你有什麼車？','Qué'),
 S('¿Cuál es el teléfono de Javier?','Javier 的電話是多少？','Cuál'),
 S('¿Qué es esto?','這是什麼？','Qué'),
 Q('¿＿＿＿ es tu teléfono?','你的電話是多少？',['Cuál','Qué','Cómo','Cuánto'],0,['✓ 「…是什麼（哪一個）」→ cuál es。','¿Qué es tu teléfono? 是問「電話是什麼東西」。','cómo 是「怎麼」。','cuánto 是「多少（錢、數量）」。']),
 Q('¿＿＿＿ nacionalidad tienes?','你是什麼國籍？',['Qué','Cuál','Cómo','Dónde'],0,['✓ qué＋名詞＋tener。','cuál 後面不直接接名詞（西班牙用法），要說 ¿Cuál es tu nacionalidad?','cómo 是「怎麼」。','dónde 是「哪裡」。']),
 Q('¿＿＿＿ es esto?','這是什麼？',['Qué','Cuál','Quién','Cómo'],0,['✓ 問東西是什麼（定義）→ qué。','cuál 是在選項中選「哪一個」。','quién 是問人。','cómo 是「怎麼」。']),
 Q('¿Cuál es ＿＿＿ apellido?','你的姓是什麼？',['tu','tú','te','el tu'],0,['✓ cuál es＋所有格＋名詞。','tú 是「你」這個人。','te 是動詞前的小字。','西文不說 el tu。']),
 Q('「你的地址是什麼？」','',['¿Cuál es tu dirección?','¿Qué es tu dirección?','¿Cuál tu dirección es?','¿Qué es dirección?'],0,['✓ 問資料用 cuál es。','講義特別標出：問資料不用 qué es。','順序錯：cuál es 放前面。','少了 tu，而且要用 cuál。'],'¿Cuál es tu dirección?'),
]);
RX('G3-9a',/¿\s*(cuál es|qué [a-záéíóúñ]+ tienes?)/i);

GA('L3-10','G3-10','疑問詞＋介系詞、quién、gustar','L3 講義：¿Cómo? ¿Dónde? ¿Qué? ¿Cuánto? ¿Quién? ¿Cuál?；Me gusta',[
 R('介系詞放在疑問詞前面',GT(['西文','中文'],[['¿<b>De</b> dónde eres?','你從哪裡來？'],['¿<b>En</b> qué calle vives?','你住在哪條街？'],['¿<b>En</b> qué trabajas?','你做什麼工作？'],['¿<b>Con</b> quién está casada?','她跟誰結婚？（L5）']])+`<p>中文介系詞常放後面，西文要放<b>最前面</b>。</p>`),
 R('quién／cuál 也有複數；gustar',GT(['單數','複數'],[['¿Quién es Pepe?','¿Quiénes son las hermanas de Carlos?'],['¿Cuál prefieres?','¿Cuáles…?']])+`<p><b>Me gusta</b> ＋原形動詞／單數名詞：Me gusta viajar. Me gusta mucho mi trabajo.</p><p><i class="wn"></i>「我喜歡」不說 Yo gusto，要說 <b>Me gusta</b>（字面上是「…讓我喜歡」）。</p>`),
 S('¿En qué calle vives?','你住在哪條街？','En'),
 S('¿Quién es Pepe?','Pepe 是誰？','Quién'),
 S('Me gusta viajar.','我喜歡旅行。','gusta'),
 S('¿Cuántos años tienes?','你幾歲？','Cuántos'),
 Q('¿＿＿＿ qué calle vives?','你住在哪條街？',['En','De','A','Con'],0,['✓ 住「在」哪條街 → en qué calle。','de 是「從」。','a 是「到」。','con 是「和」。']),
 Q('¿＿＿＿ es María?','María 是誰？',['Quién','Qué','Cuál','Cómo'],0,['✓ 問人 → quién。','qué 問東西。','cuál 是「哪一個」。','¿Cómo es María? 是問「María 長怎樣／個性如何」。']),
 Q('¿＿＿＿ son tus profesores?','你的老師們是誰？',['Quiénes','Quién','Qué','Cuáles'],0,['✓ 問很多人 → quiénes。','son 是複數，要用 quiénes。','qué 問東西。','cuáles 是「哪些」，問人是誰用 quiénes。']),
 Q('＿＿＿ viajar.','我喜歡旅行。',['Me gusta','Yo gusto','Me gustas','Mi gusta'],0,['✓ Me gusta＋原形。','西文不說 yo gusto。','me gustas 是「我喜歡你」。','mi 是「我的」。']),
 Q('¿＿＿＿ hijos tienes?','你有幾個小孩？',['Cuántos','Cuántas','Cuánto','Qué'],0,['✓ hijos 陽性複數 → cuántos。','cuántas 是陰性。','cuánto 是單數；hijos 是複數 → cuántos。','問數量用 cuántos。']),
]);
RX('G3-10a',/¿\s*(en|de|con|a)\s+(qué|quién|dónde)\b|\bme gusta\b/i);

/* ================= L4 ================= */
GA('L4-1','G4-1','代名動詞 vs 一般動詞（presentarse／presentar a）','L4 講義：Presentarse／Presentar、Llamarse／llamar、Lavarse／lavar',[
 R('有 se ＝ 對自己做；沒有 se ＝ 對別人做',GT(['代名動詞（對自己）','一般動詞（對別人）'],[['Yo <b>me presento</b>: soy María.（我自我介紹）','Yo presento <b>a</b> Pepe.（我介紹 Pepe）'],['Yo <b>me llamo</b> María.（我叫 María）','Yo llamo <b>a</b> Pepe.（我打電話給 Pepe）'],['Yo <b>me lavo</b> las manos.（我洗自己的手）','Yo lavo <b>a</b> la niña.／Yo lavo el coche.']])+`<p><i class="wn"></i>動作的對象是「人」時，前面要加 <b>a</b>：presento <b>a</b> Pepe。是東西就不用：lavo el coche。</p>`),
 R('變化',GT(['主詞','presentarse','presentar'],[['yo','me present<b>o</b>','present<b>o</b> a…'],['tú','te present<b>as</b>','present<b>as</b> a…'],['él／ella／usted','se present<b>a</b>','present<b>a</b> a…']])),
 S('Yo me presento: soy María.','我自我介紹：我是 María。','me'),
 S('Yo presento a Pepe.','我介紹 Pepe。','a'),
 S('Yo me lavo las manos.','我洗手。','me'),
 S('Yo lavo el coche.','我洗車。','lavo'),
 Q('Yo ＿＿＿: soy Ana.','我自我介紹：我是 Ana。',['me presento','presento','te presentas','presento a'],0,['✓ 介紹自己 → 代名動詞 me presento。','沒有 me 就變成「我介紹（別人）」。','te presentas 是「你介紹自己」。','presento a 後面要接別人。']),
 Q('Yo presento ＿＿＿ Pepe.','我介紹 Pepe。',['a','—（不加）','me','de'],0,['✓ 對象是人 → 加 a。','人前面一定要加 a。','me 是對自己。','de 是「的、從」。'],'Yo presento a Pepe.'),
 Q('Ella ＿＿＿ las manos.','她洗手。',['se lava','lava','me lavo','se lavan'],0,['✓ 洗自己的手 → se lava。','沒有 se 會變成洗別人的手。','me lavo 是「我」。','se lavan 是「他們」。']),
 Q('Yo lavo ＿＿＿ coche.','我洗車。',['el','a el','al','me'],0,['✓ 對象是東西，不加 a：lavo el coche。','東西前面不用 a。','al＝a＋el，用在人身上。','me 是對自己。']),
 Q('Mañana yo ＿＿＿ a Pepe.','明天我打電話給 Pepe。',['llamo','me llamo','se llama','llamas'],0,['✓ 打給別人 → llamar（沒有 me）。','me llamo 是「我叫…（名字）」。','se llama 是「他叫…」。','llamas 是「你」。']),
]);
RX('G4-1a',/\b(present[oa]s?|lav[oa]s?|llam[oa]s?)\s+a\b|\b(me|te|se)\s+(present|lav)/i);

GA('L4-2','G4-2','tú vs usted、este／esta／esto','L4 講義 Pág 41：La diferencia entre tú y usted；Este/esta/esto',[
 R('usted 用「第三人稱」的動詞',GT(['tú（熟人，非正式）','usted（正式、長輩）'],[['¿Cómo <b>te llamas</b>?','¿Cómo <b>se llama</b> (usted)?'],['¿Dónde <b>vives</b>?','¿Dónde <b>vive</b>?'],['¿<b>Tienes</b> teléfono?','¿<b>Tiene</b> teléfono?'],['¿<b>Eres</b> Pepe?','¿<b>Es</b> usted Pepe?'],['¿Qué tal <b>estás</b>?','¿Qué tal <b>está</b>?']])+`<p>usted 雖然是「您」（跟你講話），動詞卻跟 él／ella 一樣。</p>`),
 R('介紹人：este／esta',GT(['陽性','陰性','不知道是什麼（中性）'],[['<b>este</b> es Alberto','<b>esta</b> es Ana','¿Qué es <b>esto</b>?']])+`<p>介紹男生用 este，介紹女生用 esta；問不知道的東西用 esto。</p>`),
 S('¿Cómo se llama usted?','您叫什麼名字？','se'),
 S('Mira, este es Alberto, un amigo mío.','你看，這是 Alberto，我的一個朋友。','este'),
 S('Y esta es Ana, una compañera de trabajo.','還有，這是 Ana，一位同事。','esta'),
 Q('¿Dónde ＿＿＿ usted?','您住在哪裡？',['vive','vives','vivo','viven'],0,['✓ usted 用第三人稱 → vive。','vives 是對 tú 說的。','vivo 是「我」。','viven 是 ustedes（各位）。']),
 Q('¿Cómo ＿＿＿ (tú)?','你叫什麼？',['te llamas','se llama','me llamo','te llama'],0,['✓ tú → te llamas。','se llama 是對 usted 說的（或講第三人）。','me llamo 是「我」。','te 要配 llamas。']),
 Q('Mira, ＿＿＿ es Ana.','你看，這是 Ana。',['esta','este','esto','está'],0,['✓ Ana 是女生 → esta。','este 介紹男生。','esto 用在不知道是什麼的東西。','está 有重音，是 estar（在）。']),
 Q('¿Qué es ＿＿＿?','這是什麼？',['esto','este','esta','está'],0,['✓ 不知道是什麼 → 中性 esto。','este 已經知道是陽性的東西。','esta 已經知道是陰性的東西。','está 是動詞。']),
 Q('（對老闆說）¿＿＿＿ un momento?','您有空一下嗎？',['Tiene','Tienes','Tengo','Tienen'],0,['✓ 正式 → usted → tiene。','tienes 是對熟人說。','tengo 是「我」。','tienen 是「各位」。']),
]);
RX('G4-2a',/\busted\b|\b(este|esta|esto)\s+es\b/i);

GA('L4-3','G4-3','¿Qué tal…?、estar ＋ 心情、形容詞位置','L4 講義：¿Qué tal (estás)?、Tengo un coche nuevo',[
 R('兩種 ¿Qué tal?',GT(['問人','問事情'],[['¿Qué tal <b>estás</b>?（你好嗎？）','¿Qué tal <b>el</b> café?（咖啡怎麼樣？）'],['— Estoy bien／cansado／cansada.','¿Qué tal <b>las</b> clases?']])+`<p>心情、狀態用 <b>estar</b>：Estoy cansad<b>o</b>（男生）／cansad<b>a</b>（女生）。形容詞要跟「人」配合。</p><p>不會變的：bien, mal, así así, más o menos, fatal, normal, feliz。</p>`),
 R('形容詞通常放在名詞後面',GT(['✓','說明'],[['un coche <b>nuevo</b>','一般位置：名詞後面'],['un <b>nuevo</b> coche','放前面也可以，比較強調／文學'],['<b>Nueva</b> York','固定名稱']])),
 S('¿Qué tal estás?','你好嗎？','estás'),
 S('Estoy cansada.','我很累（女生說）。','cansada'),
 S('¿Qué tal el café?','咖啡怎麼樣？','el'),
 S('Tengo un coche nuevo.','我有一台新車。','nuevo'),
 Q('Pepe ＿＿＿ cansado.','Pepe 很累。',['está','es','esta','estás'],0,['✓ 狀態、心情 → estar：está。','ser 是身分，累是暫時的狀態。','esta 沒有重音，是「這個（陰性）」。','estás 是「你」。']),
 Q('María está muy ＿＿＿.','María 很忙。',['ocupada','ocupado','ocupadas','ocupados'],0,['✓ María 是女生、單數 → ocupada。','ocupado 是陽性。','ocupadas 是複數。','ocupados 是陽性複數。']),
 Q('¿Qué tal ＿＿＿ clases?','課怎麼樣？',['las','los','la','el'],0,['✓ clases 是陰性複數 → las。','los 是陽性複數。','la 是單數。','el 是陽性單數。']),
 Q('Tengo una casa ＿＿＿.','我有一間新房子。',['nueva','nuevo','nuevas','nueve'],0,['✓ casa 陰性單數 → nueva。','nuevo 是陽性。','nuevas 是複數。','nueve 是 9。']),
 Q('「我很好，謝謝。你呢？」','',['Muy bien, gracias. ¿Y tú?','Muy buena, gracias. ¿Y tú?','Soy bien, gracias. ¿Y tú?','Muy bien, gracias. ¿Y tu?'],0,['✓ bien 是副詞，不用變化。','buena 是形容詞，不用在「我很好」。','ser 不用在狀態。','tú 要有重音（你）。'],'Muy bien, gracias. ¿Y tú?'),
]);
RX('G4-3a',/\b(estoy|estás|está)\s+(muy\s+)?(cansad|ocupad|bien|mal|feliz|fatal)|¿\s*qué tal\b/i);

GA('L4-4','G4-4','所有格：mi／tu／su 和 mío／tuyo／suyo','L4 講義：Posesivos antepuesto／pospuesto',[
 R('兩種所有格',GT(['放名詞前（短）','放名詞後（長）'],[['<b>mi</b>(s) libro(s)','un amigo <b>mío</b>／una amiga <b>mía</b>'],['<b>tu</b>(s)','<b>tuyo</b>／<b>tuya</b>'],['<b>su</b>(s)','<b>suyo</b>／<b>suya</b>']])+`<p>短的只看「單複數」：mi libro → <b>mis</b> libros。</p><p>長的要看「陰陽性＋單複數」：amigo mí<b>o</b>, amiga mí<b>a</b>。</p>`),
 R('什麼時候用長的',GT(['用法','例子'],[['「…之一」','Pepe es <b>un amigo mío</b>.（我的一個朋友）'],['單獨當代名詞（是我的）','Este es mi libro, es <b>mío</b>.'],['感嘆句','¡Dios <b>mío</b>! ¡Madre <b>mía</b>!']])+`<p>比較：<b>Mi amigo</b>（我那位朋友，特定）／<b>un amigo mío</b>（我其中一個朋友）。</p>`),
 S('Este es mi libro, es mío.','這是我的書，是我的。','mío'),
 S('Pepe es un amigo mío.','Pepe 是我的一個朋友。','mío'),
 S('Pepa es una amiga mía.','Pepa 是我的一個朋友（女）。','mía'),
 S('Mis libros.','我的書（複數）。','Mis'),
 Q('Pepa es una amiga ＿＿＿.','Pepa 是我的一個朋友。',['mía','mío','mi','mis'],0,['✓ amiga 陰性 → mía。','mío 配陽性。','mi 只能放在名詞前面。','mis 放名詞前、複數。']),
 Q('＿＿＿ libros','我的書（複數）',['Mis','Mi','Míos','Mías'],0,['✓ 放名詞前、複數 → mis。','mi 是單數；libros 是複數 → mis。','míos 要放在名詞後面。','陰性複數而且放後面。']),
 Q('Este libro es ＿＿＿.','這本書是我的。',['mío','mi','mía','me'],0,['✓ 單獨當代名詞 → 長的 mío（libro 陽性）。','mi 後面一定要接名詞。','libro 是陽性。','me 是動詞前的小字。']),
 Q('¡Dios ＿＿＿!','我的天啊！',['mío','mi','mía','tuyo'],0,['✓ 固定說法 ¡Dios mío!','感嘆句要用長的放在後面。','Dios 是陽性。','是「我的」不是「你的」。']),
 Q('María y ＿＿＿ hermanos','María 和她的兄弟們',['sus','su','suyos','tus'],0,['✓ 她的＋複數名詞 → sus。','少了複數 -s。','suyos 要放在名詞後面。','tus 是「你的」。']),
]);
RX('G4-4a',/\b(mío|mía|míos|mías|tuyo|tuya|suyo|suya|mis|tus|sus)\b/i);

GA('L4-6','G4-5','ir a ＋ 原形（要去做）、querer ＋ 原形','L4 講義 Pág 42：Ir a + inf.、querer + infinitivo',[
 R('ir ＝ 去（不規則）',GT(['主詞','ir','ir a ＋原形（打算做）'],[['yo','voy','<b>Voy a</b> tomar un café.'],['tú','vas','¿Qué <b>vas a</b> tomar?'],['él／ella／usted','va','Pepe <b>va a</b> comer.']])+`<p>「ir a ＋原形」＝等一下／打算要做（像英文 going to）。</p><p><i class="wn"></i>a 不能省略：Voy tomar（✗）→ Voy <b>a</b> tomar（✓）。</p>`),
 R('querer ＋ 原形 ＝ 想做',GT(['例子','中文'],[['¿Qué <b>quieres</b> tomar?','你想喝什麼？'],['Quiero comer pasta italiana.','我想吃義大利麵。']])),
 S('¿Qué vas a tomar?','你要喝什麼？','vas'),
 S('Voy a tomar un café con leche.','我要喝一杯拿鐵。','a'),
 S('¿Qué quieres tomar?','你想喝什麼？','quieres'),
 Q('¿Qué ＿＿＿ a tomar?','你要喝什麼？',['vas','va','voy','ves'],0,['✓ tú → vas。','va 是他／她／您。','voy 是「我」。','ves 是 ver（看）。']),
 Q('Yo voy ＿＿＿ comer.','我要去吃。',['a','—（不加）','de','en'],0,['✓ ir a＋原形，a 不能少。','少了 a 是錯的。','「要去做某事」是 ir a＋原形，用 a 不用 de：voy a comer。','「要去做某事」是 ir a＋原形，用 a 不用 en：voy a comer。'],'Yo voy a comer.'),
 Q('Pepe va a ＿＿＿ un café.','Pepe 要喝一杯咖啡。',['tomar','toma','tomas','tomo'],0,['✓ a 後面接原形動詞。','已經變化過了，不能用。','已經變化過了。','已經變化過了。']),
 Q('Yo ＿＿＿ a casa.','我要回家。',['voy','vo','va','vas'],0,['✓ yo → voy。','沒有這個字。','va 是他／她。','vas 是「你」。']),
 Q('¿Qué ＿＿＿ hacer ahora?','你現在想做什麼？',['quieres','quieres a','vas','quiero'],0,['✓ querer＋原形，不加 a。','querer 後面接原形不用 a（a 是用在人身上）。','vas 後面要有 a：vas a hacer。','quiero 是「我」。']),
]);
RX('G4-5a',/\b(voy|vas|va)\s+a\s+[a-záéíóú]+(ar|er|ir)\b/i);

/* ================= L5 ================= */
GA('L5-1','G5-1','estar ＋ 婚姻狀態','L5 講義：Estar + estado civil',[
 R('婚姻狀態用 estar，形容詞要配合',GT(['主詞','estar','男生','女生'],[['yo','estoy','solter<b>o</b>','solter<b>a</b>'],['tú','estás','casad<b>o</b>','casad<b>a</b>'],['él／ella／usted','está','divorciad<b>o</b>','divorciad<b>a</b>'],['ellos／ellas','están','viud<b>os</b>','viud<b>as</b>']])+`<p>還有 separado/a（分居）、prometido/a（訂婚）。</p><p>問：<b>¿Estás casado/a?</b> — No, estoy soltero/a.</p><p>動詞版：casarse（結婚）→ Pepe <b>se casa</b> hoy. 跟誰結婚：casado/a <b>con</b>…</p>`),
 S('¿Estás casada?','你結婚了嗎？（問女生）','casada'),
 S('No. Estoy soltero.','沒有，我單身。','Estoy'),
 S('Carmen está casada con Diego.','Carmen 跟 Diego 結婚了。','con'),
 S('Pepe se casa hoy.','Pepe 今天結婚。','se'),
 Q('María ＿＿＿ casada.','María 結婚了。',['está','es','esta','están'],0,['✓ 婚姻狀態 → estar：está。','講義用 estar＋estado civil。','少了重音符號。','están 是複數。']),
 Q('Ana está ＿＿＿.','Ana 離婚了。',['divorciada','divorciado','divorciadas','divorcia'],0,['✓ Ana 女生單數 → divorciada。','divorciado 是陽性。','divorciadas 是陰性複數；Ana 只有一個人 → divorciada。','divorcia 是動詞（她離婚中）。']),
 Q('Ángel y Sara ＿＿＿ solteros.','Ángel 和 Sara 都單身。',['están','está','son','estamos'],0,['✓ 兩個人＝ellos → están。','está 是單數。','講義用 estar。','estamos 是「我們」。']),
 Q('Ángel y Sara están ＿＿＿.','Ángel 和 Sara 都單身。',['solteros','solteras','soltero','soltera'],0,['✓ 一男一女 → 陽性複數 solteros。','男女混合要用陽性。','soltero 是單數；Ángel y Sara 是兩個人 → solteros。','soltera 是陰性單數；一男一女要用陽性複數 → solteros。']),
 Q('Carmen está casada ＿＿＿ Diego.','Carmen 跟 Diego 結婚了。',['con','a','de','y'],0,['✓ 跟某人結婚 → casada con。','西文說 con，不說 a。','跟某人結婚用 con，不用 de：casada con Diego。','y 是「和」連接詞，不能放這裡。']),
]);
RX('G5-1a',/\b(estoy|estás|está|están)\s+(solter|casad|divorciad|viud|separad|prometid)/i);

GA('L5-2','G5-2','tener ＋ 年齡、dedicarse a','L5 講義：Edad／años、Dedicarse',[
 R('幾歲用 tener（有幾年）',GT(['問','答'],[['¿Cuántos años tienes?','Tengo dieciocho años.'],['¿Qué edad tienes?','Tengo 20 (años).'],['¿Cuántos años tiene Pepe?','Pepe tiene treinta años.']])+`<p><i class="wn"></i>中文說「我是 18 歲」，西文<b>不能</b>用 ser：Soy 18 años（✗）→ <b>Tengo</b> 18 años（✓）。</p><p>問 años 用 <b>cuántos</b>（años 陽性複數）。</p>`),
 R('dedicarse a ＝ 從事（比較正式）',GT(['主詞','dedicarse'],[['yo','me dedico'],['tú','te dedicas'],['él／ella','se dedica'],['ellos','se dedican']])+`<p>¿<b>A</b> qué te dedicas? — Me dedico <b>a</b> la enseñanza.</p>`),
 S('¿Cuántos años tienes?','你幾歲？','tienes'),
 S('Tengo dieciocho años.','我十八歲。','Tengo'),
 S('¿A qué te dedicas?','你從事什麼工作？','dedicas'),
 Q('Yo ＿＿＿ veinte años.','我二十歲。',['tengo','soy','estoy','tiene'],0,['✓ 年齡用 tener。','西文不用 ser 說年齡。','estar 不能說年齡。','tiene 是他／她。']),
 Q('¿＿＿＿ años tienes?','你幾歲？',['Cuántos','Cuántas','Cuánto','Qué'],0,['✓ años 陽性複數 → cuántos。','años 是陽性。','cuánto 是單數；años 是陽性複數 → cuántos。','¿Qué edad tienes? 才用 qué＋edad。']),
 Q('¿A qué te ＿＿＿?','你從事什麼？',['dedicas','dedico','dedica','dedicar'],0,['✓ te → tú → dedicas。','dedico 是「我」。','dedica 是他／她。','原形不能直接用。']),
 Q('Pepe ＿＿＿ treinta años.','Pepe 三十歲。',['tiene','es','tienes','está'],0,['✓ 他＋年齡 → tiene。','不用 ser。','tienes 是「你」。','不用 estar。']),
]);
RX('G5-2a',/\b(tengo|tienes|tiene)\b.*\baños\b|\bdedic/i);

GA('L5-3','G5-3','家人：陽性複數包含男女、mayor／menor','L5 講義：Los padres (padre + madre)、hermano/a mayor/menor',[
 R('陽性複數＝全部男生 或 男女混合',GT(['西文','可以是'],[['los padres','爸爸＋媽媽（父母）'],['los hermanos','兄弟＋姊妹'],['los hijos','兒子＋女兒'],['los tíos','叔叔＋阿姨'],['las hermanas','只有姊妹（全部女生）']])+`<p>問「你有兄弟姊妹嗎？」→ <b>¿Tienes hermanos?</b>（陽性複數就包含姊妹）。</p>`),
 R('mayor／menor、único',GT(['西文','中文'],[['hermano mayor','哥哥'],['hermano menor','弟弟'],['hermana mayor','姊姊'],['hermana menor','妹妹'],['hijo único／hija única','獨生子／獨生女']])+`<p>mayor、menor 男女同形，複數加 -es：hermanas <b>mayores</b>。</p>`),
 S('¿Tienes hermanos?','你有兄弟姊妹嗎？','hermanos'),
 S('Tengo dos hermanas mayores.','我有兩個姊姊。','mayores'),
 S('Soy hija única.','我是獨生女。','única'),
 S('Mis padres viven en Taipéi.','我爸媽住在台北。','padres'),
 Q('¿Tienes ＿＿＿?','你有兄弟姊妹嗎？（不分男女）',['hermanos','hermanas','hermano','hermanes'],0,['✓ 陽性複數包含男女。','hermanas 只問姊妹。','單數只問一個哥哥／弟弟。','沒有這個字。']),
 Q('Mis ＿＿＿ se llaman Juan y Lucía.','我的父母叫 Juan 和 Lucía。',['padres','madres','padre','pádres'],0,['✓ 爸爸＋媽媽 → los padres。','madres 是很多媽媽。','padre 是單數；mis 和兩個人（Juan y Lucía）都是複數 → padres（爸媽）。','padres 沒有重音符號。']),
 Q('Tengo dos hermanas ＿＿＿.','我有兩個妹妹。',['menores','menor','menoras','menos'],0,['✓ 複數 → menores。','menor 是單數；dos hermanas 是複數 → menores。','mayor／menor 沒有陰性 -a。','menos 是「比較少」。']),
 Q('Soy hija ＿＿＿.','我是獨生女。',['única','único','únicas','unica'],0,['✓ hija 陰性 → única。','único 配 hijo。','únicas 是陰性複數；我只有一個人 → única。','少了重音符號。']),
 Q('「哥哥」怎麼說？','',['hermano mayor','hermano menor','hermana mayor','hermanos mayor'],0,['✓ 年紀大的兄弟 → hermano mayor。','menor 是弟弟。','hermana 是姊姊。','單複數不一致。'],'hermano mayor'),
]);
RX('G5-3a',/\b(los padres|hermanos|mayor(es)?|menor(es)?|únic[oa])\b/i);

GA('L5-4','G5-4','名詞複數：加 -s 還是 -es','L5 講義：Singular／Plural',[
 R('兩條規則',GT(['結尾','怎麼變','例子'],[['母音 a, e, o','＋<b>s</b>','perra → perra<b>s</b>、estudiante → estudiante<b>s</b>'],['子音','＋<b>es</b>','español → español<b>es</b>、profesor → profesor<b>es</b>、universidad → universidad<b>es</b>、papel → papel<b>es</b>']])+`<p><i class="wn"></i>-ión 結尾加 es 後<b>重音符號拿掉</b>：televisión → <b>televisiones</b>、dirección → direcciones。</p><p><i class="wn"></i>españols（✗）→ españoles（✓）。</p>`),
 S('Tengo dos perras.','我有兩隻母狗。','perras'),
 S('Los profesores son españoles.','老師們是西班牙人。','españoles'),
 Q('profesor → ?','老師（複數）',['profesores','profesors','profesoras','profesoreses'],0,['✓ 子音結尾 → ＋es。','子音結尾不能只加 s。','profesoras 是女老師們。','多加了一次。'],'profesores'),
 Q('televisión → ?','電視（複數）',['televisiones','televisiónes','televisions','televisión'],0,['✓ ＋es，重音符號拿掉。','加 es 後不需要重音符號。','子音結尾要 ＋es。','這是單數沒變；子音 n 結尾加 es，重音符號拿掉 → televisiones。'],'televisiones'),
 Q('estudiante → ?','學生（複數）',['estudiantes','estudiantees','estudiantos','estudiante'],0,['✓ 母音 e 結尾 → ＋s。','母音結尾只加 s。','沒有這個字。','這是單數沒變；母音 e 結尾加 s → estudiantes。'],'estudiantes'),
 Q('universidad → ?','大學（複數）',['universidades','universidads','universidaes','universidadas'],0,['✓ 子音 d 結尾 → ＋es。','子音結尾要 ＋es。','不能拿掉 d。','不是加 as。'],'universidades'),
 Q('español → ?','西班牙人（陽性複數）',['españoles','españols','españolas','españoleses'],0,['✓ 子音 l → ＋es。','講義特別標出這是錯的。','españolas 是陰性複數。','es 加了兩次；español 只加一次 es → españoles。'],'españoles'),
 /* 12/28 01:51：反過來，複數 → 單數 */
 Q('profesores → ?','老師（單數，男老師）',['profesor','profesore','profesors','profesora'],0,['✓ 去掉 es → profesor。','只去掉 s 不對：子音結尾的複數是加 es，要整個 es 拿掉。','沒有這個字。','profesora 是女老師；題目要男老師。'],'profesor'),
 Q('televisiones → ?','電視（單數）',['televisión','televisione','television','televisiónes'],0,['✓ 去掉 es，重音符號要加回來 → televisión。','只去掉 s 不對：要整個 es 拿掉。','變回單數重音符號要加回來（-ión）。','這還是複數。'],'televisión'),
 Q('estudiantes → ?','學生（單數）',['estudiante','estudiant','estudiantes','estudianta'],0,['✓ 母音 e 結尾的複數只加了 s，去掉 s → estudiante。','e 不能拿掉，複數只加了 s。','這還是複數。','estudiante 男女同形，沒有 estudianta。'],'estudiante'),
 Q('universidades → ?','大學（單數）',['universidad','universidade','universida','universidads'],0,['✓ 去掉 es → universidad。','只去掉 s 不對：要整個 es 拿掉。','d 不能拿掉。','沒有這個字。'],'universidad'),
 Q('españoles → ?','西班牙人（陽性單數）',['español','españole','española','españols'],0,['✓ 去掉 es → español。','只去掉 s 不對：子音 l 結尾的複數是加 es，要整個 es 拿掉。','española 是陰性單數。','沒有這個字（還多了 s）。'],'español'),
]);

GA('L5-5','G5-5','六個人稱：nosotros／vosotros／ellos','L5 講義：Sujeto／Ser／Estar／Tener、mos-is-n',[
 R('ser、estar、tener 全部人稱',GT(['主詞','ser','estar','tener'],[['yo','soy','estoy','tengo'],['tú','eres','estás','tienes'],['él／ella／usted','es','está','tiene'],['nosotros/as（我們）','<b>somos</b>','esta<b>mos</b>','tene<b>mos</b>'],['vosotros/as（你們）','<b>sois</b>','estáis','tenéis'],['ellos／ellas／ustedes（他們）','<b>son</b>','están','tienen']])),
 R('口訣：-mos、-is、-n',`<p>我們 → <b>-mos</b>；你們 → <b>-is</b>；他們 → <b>-n</b>。規則動詞也一樣：</p>`+GT(['主詞','hablar','comer','vivir'],[['nosotros','habla<b>mos</b>','come<b>mos</b>','vivi<b>mos</b>'],['vosotros','habl<b>áis</b>','com<b>éis</b>','viv<b>ís</b>'],['ellos','habla<b>n</b>','come<b>n</b>','vive<b>n</b>']])+`<p><i class="wn"></i>tener 的 nosotros／vosotros 沒有 ie：tenemos、tenéis（不是 tienemos）。</p>`),
 S('Nosotros somos estudiantes.','我們是學生。','somos'),
 S('Ellos están en casa.','他們在家。','están'),
 S('¿Tienen hijos? Tienen tres hijos.','他們有小孩嗎？他們有三個小孩。','Tienen'),
 S('Vosotros sois de España.','你們來自西班牙。','sois'),
 Q('Nosotros ＿＿＿ estudiantes.','我們是學生。',['somos','son','sois','estamos'],0,['✓ 我們＋ser → somos。','son 是「他們」。','sois 是「你們」。','職業用 ser，不用 estar。']),
 Q('Ellos ＿＿＿ en la clase.','他們在教室裡。',['están','son','estamos','está'],0,['✓ 他們＋位置 → están。','位置用 estar。','estamos 是「我們」。','está 是單數。']),
 Q('Nosotros ＿＿＿ dos perros.','我們有兩隻狗。',['tenemos','tienemos','tienen','tenéis'],0,['✓ nosotros → tenemos（沒有 ie）。','nosotros 不變 ie。','tienen 是「他們」。','tenéis 是「你們」。']),
 Q('Vosotros ＿＿＿ de Taiwán.','你們來自台灣。',['sois','son','somos','eres'],0,['✓ 你們＋ser → sois。','son 是「他們」或 ustedes。','somos 是「我們」。','eres 是「你」（單數）。']),
 Q('Ana y Pablo ＿＿＿ tres hijos.','Ana 和 Pablo 有三個小孩。',['tienen','tiene','tenemos','tienes'],0,['✓ 兩個人＝ellos → tienen。','tiene 是單數。','tenemos 是「我們」。','tienes 是「你」。']),
 Q('Nosotros ＿＿＿ español.','我們說西班牙文。',['hablamos','hablan','habláis','hablemos'],0,['✓ 我們 → -mos：hablamos。','hablan 是「他們」。','habláis 是「你們」。','hablemos 是「我們來說吧」（別的用法）。']),
]);
RX('G5-5a',/\b(somos|sois|son|estamos|estáis|están|tenemos|tenéis|tienen)\b/i);

GA('L5-7','G5-6','del ＝ de ＋ el、al ＝ a ＋ el','L5 講義 Pág 51：De+el= del、A+el= al',[
 R('兩個一定要合併的',GT(['分開（✗）','合併（✓）','例子'],[['de el','<b>del</b>','la profesión <b>del</b> marido'],['a el','<b>al</b>','hablar <b>al</b> profesor']])+`<p>只有遇到 <b>el</b>（陽性單數冠詞）才合併。la、los、las 都不合併：de la, a la, de los, a los。</p><p><i class="wn"></i>大寫的人稱代名詞 él（他）不合併：de él。</p>`),
 S('La profesión del marido.','丈夫的職業。','del'),
 S('Hablo al profesor.','我跟老師說話。','al'),
 S('Fecha de la boda.','婚禮的日期。','de'),
 Q('la profesión ＿＿＿ marido','丈夫的職業',['del','de el','de la','al'],0,['✓ de＋el 一定合併成 del。','de el 要合併。','marido 是陽性，不用 la。','al 是 a＋el（到、給）。']),
 Q('Hablo ＿＿＿ profesor.','我跟老師說話。',['al','a el','a la','del'],0,['✓ a＋el → al。','要合併成 al。','profesor 是陽性。','del 是「的、從」。']),
 Q('la casa ＿＿＿ profesora','老師（女）的家',['de la','del','de el','al'],0,['✓ la 不合併：de la。','del 只配陽性 el。','profesora 陰性，用 la。','al 是 a＋el。']),
 Q('el teléfono ＿＿＿ jefe','老闆的電話',['del','de el','de','al'],0,['✓ de＋el jefe → del jefe。','de 跟 el 碰在一起一定要合併成 del，不能分開寫。','少了冠詞（特定的老闆）。','al 是 a＋el。']),
]);
RX('G5-6a',/\b(del|al)\b/i);

/* ===== 針對弱點加的文法（來自她問過的問題） ===== */
GA('R1','G0-1','看懂一句話：動詞、名詞、主詞','她問過：está 是動詞嗎？tu trabajo 為什麼是 trabajo？',[
 R('每句話先找動詞',`<p>西文每一句幾乎都有一個<b>變化過的動詞</b>，先找到它，句子就懂一半。動詞的結尾會告訴你「誰」在做：</p>`+GT(['結尾','誰','例子'],[['-o','我 yo','trabaj<b>o</b>、vivo'],['-as／-es','你 tú','trabaj<b>as</b>、vives'],['-a／-e','他／她／它／您','trabaj<b>a</b>、viv<b>e</b>、est<b>á</b>']])+`<p>例：¿Dónde <b>está</b> tu trabajo? → 動詞是 <b>está</b>（estar「在」），結尾 -á ＝「它」。</p>`),
 R('前面有 el／la／un／mi／tu／su 的，是名詞',`<p>同一個字可能是動詞，也可能是名詞。看<b>前面的小字</b>就知道：</p>`+GT(['句子','trabajo 是什麼'],[['Yo <b>trabajo</b> en un bar.','動詞：我工作（主詞 yo）'],['¿Dónde está <b>tu</b> trabajo?','名詞：你的工作（前面有 tu）'],['Me gusta <b>mi</b> trabajo.','名詞：我的工作（前面有 mi）'],['<b>El</b> trabajo es difícil.','名詞：這份工作']])+`<p><i class="wn"></i>tu（沒重音）＝「你的」，後面一定是名詞；它不是主詞「你」。</p>`),
 R('問句：疑問詞＋動詞＋主詞',`<p>西文問句常把動詞放在主詞前面：</p>`+GT(['疑問詞','動詞','主詞','中文'],[['¿Dónde','está','tu oficina?','你的辦公室在哪？'],['¿Cómo','se llama','tu madre?','你媽媽叫什麼？'],['¿Qué','significa','“dependiente”?','dependiente 是什麼意思？']])+`<p>主詞（tu oficina、tu madre）是「它／她」→ 動詞用第三人稱 -a／-e。</p>`),
 S('¿Dónde está tu trabajo?','你的工作地點在哪裡？','está'),
 S('Yo trabajo en un hospital.','我在醫院工作。','trabajo'),
 S('Me gusta mucho mi trabajo.','我很喜歡我的工作。','trabajo'),
 S('¿Cómo se llama tu madre?','你媽媽叫什麼名字？','llama'),
 Q('¿Dónde está tu trabajo? 這句的動詞是哪個？','',['está','dónde','tu','trabajo'],0,['✓ está 是 estar（在）變化過的動詞。','dónde 是疑問詞「哪裡」。','tu 是所有格「你的」。','這裡 trabajo 前面有 tu，是名詞「工作」。'],'¿Dónde está tu trabajo?'),
 Q('¿Dónde está tu trabajo? 這句的主詞是哪個？','',['tu trabajo','tú','yo','está'],0,['✓ 主詞是「你的工作」，所以動詞用 está（它）。','句子裡沒有 tú（有重音的「你」）；tu 是「你的」。','句子裡沒有「我」。','está 是動詞，不是主詞。'],'¿Dónde está tu trabajo?'),
 Q('Yo trabajo en un bar. 這裡的 trabajo 是？','',['動詞（我工作）','名詞（工作）','形容詞','所有格'],0,['✓ 主詞是 yo，trabajo 是 trabajar 的 yo 形。','前面沒有 el／mi／tu，這裡不是名詞。','trabajo 不是形容詞。','所有格是 mi／tu／su。'],'Yo trabajo en un bar.'),
 Q('Me gusta mi trabajo. 這裡的 trabajo 是？','',['名詞（工作）','動詞（我工作）','動詞（你工作）','形容詞'],0,['✓ 前面有 mi（我的）→ 名詞。','mi 後面接名詞，不接動詞。','「你工作」是 trabajas。','trabajo 不是形容詞。'],'Me gusta mi trabajo.'),
 Q('¿Dónde ＿＿＿ tu oficina?','你的辦公室在哪裡？',['está','estás','estoy','es'],0,['✓ 主詞 tu oficina＝它 → está。','estás 是「你在」，但主詞是辦公室。','estoy 是「我在」。','位置要用 estar，不用 ser。']),
 Q('¿Cómo ＿＿＿ tu madre?','你媽媽叫什麼名字？',['se llama','te llamas','me llamo','se llaman'],0,['✓ 主詞 tu madre＝她 → se llama。','te llamas 是問「你」叫什麼。','me llamo 是「我叫」。','se llaman 是「他們叫」。']),
]);

GA('R1','G0-2','重音不同，意思不同','她問過：está／esta、tu／tú 的差別',[
 R('長得一樣，差一個重音就是不同的字',GT(['有重音','意思','沒重音','意思'],[['<b>tú</b>','你','<b>tu</b>','你的（＋名詞）'],['<b>él</b>','他','<b>el</b>','冠詞 the'],['<b>está</b>','在（estar）','<b>esta</b>','這個（陰性）'],['<b>sí</b>','是、對','<b>si</b>','如果'],['<b>mí</b>','我（介系詞後）','<b>mi</b>','我的（＋名詞）'],['<b>qué</b>','什麼（疑問）','<b>que</b>','（連接詞）'],['<b>sé</b>','我知道（saber）','<b>se</b>','動詞前小字']])+`<p>考試寫錯重音＝錯字。判斷方法：後面接名詞的通常<b>沒有</b>重音（tu casa、el libro、mi nombre）。</p>`),
 S('Tú eres de Taiwán y tu casa está en Taipéi.','你是台灣人，你的家在台北。','tu'),
 S('Él es el profesor.','他是那位老師。','el'),
 S('Esta es Ana. Ana está en casa.','這是 Ana。Ana 在家。','está'),
 Q('＿＿＿ eres de Taiwán.','你是台灣人。',['Tú','Tu','Te','Ti'],0,['✓ 主詞「你」→ tú（有重音）。','tu 是「你的」，後面要接名詞。','te 是動詞前小字。','ti 用在介系詞後。']),
 Q('¿Dónde está ＿＿＿ casa?','你的家在哪裡？',['tu','tú','te','tus'],0,['✓ 「你的＋名詞」→ tu（沒重音）。','tú 是「你」這個人。','te 是動詞前小字。','casa 是單數，用 tu。']),
 Q('＿＿＿ es Ana.','這是 Ana。',['Esta','Está','Este','Esto'],0,['✓ 介紹女生 → esta（沒重音）。','está 是「在」。','este 介紹男生。','esto 用在不知道是什麼的東西。']),
 Q('Ana ＿＿＿ en casa.','Ana 在家。',['está','esta','es','este'],0,['✓ 位置 → estar：está（有重音）。','沒重音的 esta 是「這個」。','ser 不能說位置。','este 是「這個」。']),
 Q('＿＿＿ es el profesor.','他是那位老師。',['Él','El','Ella','Le'],0,['✓ 主詞「他」→ él（有重音）。','el 是冠詞 the。','ella 是「她」。','le 是別的代名詞（給他）。']),
 Q('¿Es tu libro? — ＿＿＿, es mi libro.','是你的書嗎？——是，是我的書。',['Sí','Si','Se','Sé'],0,['✓ 回答「是」→ sí（有重音）。','si 是「如果」。','se 是動詞前小字。','sé 是「我知道」。']),
]);

GA('L3-10','G3-11','gustar：Me gusta／Me gustan','她問過：gusta 是什麼意思？為什麼不能說 Yo gusto？',[
 R('gustar ＝「讓…喜歡」',`<p>gustar 的主詞是<b>被喜歡的東西</b>，喜歡的人用 me／te／le 放前面：</p>`+GT(['誰喜歡','小字','一個東西／做某事','很多東西'],[['我','me','Me <b>gusta</b> el café.','Me <b>gustan</b> los perros.'],['你','te','¿Te <b>gusta</b> viajar?','¿Te <b>gustan</b> los gatos?'],['他／她／您','le','Le <b>gusta</b> su trabajo.','Le <b>gustan</b> las flores.']])+`<p><i class="wn"></i>Yo gusto ＝「我讓人喜歡」，不是「我喜歡」。</p>`),
 R('gusta 還是 gustan？看東西',`<p>只看<b>被喜歡的東西</b>是一個還是很多個：</p>`+GT(['東西','動詞'],[['el café（一個）','gusta'],['viajar（做某件事）','gusta'],['los perros（很多）','gustan']])+`<p>人（me／te／le）不會影響 gusta／gustan。</p>`),
 S('Me gusta el café.','我喜歡咖啡。','gusta'),
 S('Me gustan los perros.','我喜歡狗。','gustan'),
 S('¿Te gusta viajar?','你喜歡旅行嗎？','Te'),
 Q('Me ＿＿＿ los perros.','我喜歡狗。',['gustan','gusta','gusto','gustas'],0,['✓ los perros 是複數 → gustan。','gusta 用在一個東西。','gusto 是「我讓人喜歡」。','gustas 是「你讓人喜歡」。']),
 Q('Me ＿＿＿ viajar.','我喜歡旅行。',['gusta','gustan','gusto','gustamos'],0,['✓ 做某件事（原形）→ gusta。','原形動詞當成單數，用 gusta。','gusto 是「我讓人喜歡」。','gustamos 是「我們讓人喜歡」。']),
 Q('¿＿＿＿ gusta el chocolate?','你喜歡巧克力嗎？',['Te','Tú','Me','Tu'],0,['✓ 「你」喜歡 → te gusta。','tú 是主詞，gustar 前面要用 te。','me 是「我」。','tu 是「你的」。']),
 Q('「我喜歡我的工作。」','',['Me gusta mi trabajo.','Yo gusto mi trabajo.','Me gusto mi trabajo.','Mi gusta mi trabajo.'],0,['✓ 工作讓我喜歡 → Me gusta。','Yo gusto 是「我讓人喜歡」。','gusto 是 yo 形，主詞是工作要用 gusta。','mi 是「我的」，要用 me。'],'Me gusta mi trabajo.'),
 Q('A Pepe ＿＿＿ gustan las flores.','Pepe 喜歡花。',['le','se','te','me'],0,['✓ le＝讓他／讓她。A Pepe（對 Pepe 來說）→ 花讓「他」喜歡 → le。','se＝他「自己」，像 Se llama Pepe（他叫自己 Pepe）。這句是花讓他喜歡，不是他對自己做事 → 用 le。','te＝讓「你」。這句講的是 Pepe，不是你。','me＝讓「我」。這句講的是 Pepe，不是我。']),
]);

GA('L3-2','G3-12','el agua、el ama：陰性卻用 el','她問過：為什麼是 el ama de casa？',[
 R('開頭是重音 a 的陰性字，單數用 el',`<p>la ＋ 重音 a 念起來卡住，所以改成 el。<b>字本身還是陰性</b>：</p>`+GT(['單數','複數','形容詞'],[['<b>el</b> agua','<b>las</b> aguas','el agua fr<b>ía</b>（陰性）'],['<b>el</b> ama de casa','<b>las</b> amas de casa','el ama de casa español<b>a</b>'],['<b>el</b> aula','<b>las</b> aulas','el aula nuev<b>a</b>']])+`<p>重音不在開頭的照常用 la：<b>la</b> amiga、<b>la</b> abuela。</p>`),
 S('El ama de casa.','家庭主婦。','El'),
 S('El agua mineral.','礦泉水。','El'),
 Q('＿＿＿ agua','水',['el','la','los','un'],0,['✓ 開頭重音 a 的陰性字，單數用 el。','la agua 念起來卡，所以改 el。','los 是複數。','第一次提到才用 un（也是因為重音 a）。']),
 Q('＿＿＿ amas de casa','家庭主婦們',['las','los','el','la'],0,['✓ 複數就恢復陰性 las。','ama 是陰性，不用 los。','el 是單數。','la 是單數。']),
 Q('＿＿＿ amiga','（女）朋友',['la','el','lo','los'],0,['✓ a-MI-ga 重音不在開頭 → 照常 la。','只有開頭是重音 a 才換 el。','lo 不是冠詞。','los 是陽性複數。']),
 Q('el agua ＿＿＿','冷水',['fría','frío','fríos','frías'],0,['✓ agua 是陰性 → fría。','雖然用 el，agua 還是陰性。','fríos 是陽性複數，錯兩個地方；agua 是陰性單數 → fría。','agua 是單數。']),
]);
RX('G0-1a',/¿\s*dónde está\b|\b(tu|mi|su) trabajo\b/i);
RX('G0-2a',/\b(tú|él|está|sí)\b/i);
RX('G3-11a',/\bgustan?\b/i);
RX('G3-12a',/\b(el agua|el ama|el aula)\b/i);

/* ===== 她說：你我他、我的你的他的都是弱點 ===== */
GA('R1','G0-3','人稱總整理：我／我的／me','她說：你、我、他和我的、你的、他的都是弱點',[
 R('一張表看完：誰、誰的、動詞前小字',GT(['中文','主詞（誰）','所有格（誰的＋名詞）','動詞前小字'],[['我','yo','mi／mis','me'],['你','<b>tú</b>（有重音）','<b>tu</b>／tus（沒重音）','te'],['他／她／您','él／ella／usted','su／sus','se'],['我們','nosotros／nosotras','nuestro／nuestra（-s）','nos'],['你們','vosotros／vosotras','vuestro／vuestra（-s）','os'],['他們／她們／各位','ellos／ellas／ustedes','su／sus','se']])+`<p>先問自己：這個字是在說「誰」，還是「誰的東西」？</p><p>「誰」→ 主詞那欄；「誰的＋東西」→ 所有格那欄。</p>`),
 R('所有格跟著「東西」變，不是跟著人',`<p>mi／tu／su 只看東西是一個還是很多個：</p>`+GT(['一個東西','很多東西'],[['<b>mi</b> libro（我的書）','<b>mis</b> libros（我的書們）'],['<b>tu</b> casa（你的家）','<b>tus</b> casas'],['<b>su</b> perro（他的狗）','<b>sus</b> perros']])+`<p>nuestro／vuestro 還要看東西的陰陽性：nuestr<b>o</b> padre、nuestr<b>a</b> madre、nuestr<b>os</b> padres。</p><p><i class="wn"></i>su 可以是「他的、她的、您的、他們的」，看上下文判斷。</p>`),
 R('主詞看「後面有沒有名詞」',GT(['句子','這個字是','為什麼'],[['<b>Tú</b> eres de Taiwán.','你（主詞）','後面直接接動詞 eres'],['¿Dónde está <b>tu</b> casa?','你的','後面接名詞 casa'],['<b>Él</b> se llama Pepe.','他（主詞）','後面接 se llama'],['<b>El</b> perro se llama Pepe.','冠詞 the','後面接名詞 perro'],['<b>Mi</b> nombre es Ana.','我的','後面接名詞 nombre'],['<b>Me</b> llamo Ana.','動詞前小字','後面接動詞 llamo']])+`<p>口訣：<b>後面是名詞 → 「的」；後面是動詞 → 「誰」或小字。</b></p>`),
 S('Yo soy Ana y mi casa está en Taipéi.','我是 Ana，我的家在台北。','mi'),
 S('Tú eres de Taiwán y tu casa está en Taipéi.','你是台灣人，你的家在台北。','tu'),
 S('Él se llama Pepe. Su perro se llama Toby.','他叫 Pepe。他的狗叫 Toby。','Su'),
 S('Nosotros vivimos en Madrid con nuestros padres.','我們跟我們的父母住在馬德里。','nuestros'),
 S('Ellos tienen dos hijos. Sus hijos son estudiantes.','他們有兩個小孩。他們的小孩是學生。','Sus'),
 Q('「我的家」','',['mi casa','me casa','yo casa','mí casa'],0,['✓ 我的＋名詞 → mi。','me 是動詞前小字（me llamo）。','yo 是「我」（主詞），不是「我的」。','mí 有重音，用在介系詞後（para mí）。'],'mi casa'),
 Q('「你的名字」','',['tu nombre','tú nombre','te nombre','su nombre'],0,['✓ 你的＋名詞 → tu（沒重音）。','tú 有重音是「你」，後面不接名詞。','te 是動詞前小字。','su 是「他的／她的／您的」。'],'tu nombre'),
 Q('「她的狗」','',['su perro','ella perro','se perro','sus perro'],0,['✓ 她的 → su。','ella 是「她」（主詞），不是「她的」。','se 是動詞前小字。','perro 只有一隻，用 su。'],'su perro'),
 Q('「我的書（很多本）」','',['mis libros','mi libros','me libros','mios libros'],0,['✓ 東西是複數 → mis。','東西有很多個，mi 要加 s。','me 是動詞前小字。','mío 放在名詞後面（libros míos）。'],'mis libros'),
 Q('「我們的媽媽」','',['nuestra madre','nuestro madre','nosotros madre','nos madre'],0,['✓ madre 是陰性 → nuestra。','nuestro 配陽性名詞。','nosotros 是「我們」（主詞）。','nos 是動詞前小字。'],'nuestra madre'),
 Q('「他們的小孩（很多個）」','',['sus hijos','su hijos','ellos hijos','se hijos'],0,['✓ 他們的＋複數 → sus。','hijos 是複數，要用 sus。','ellos 是「他們」（主詞）。','se 是動詞前小字。'],'sus hijos'),
 Q('＿＿＿ eres estudiante.','你是學生。',['Tú','Tu','Te','Tus'],0,['✓ 後面接動詞 eres → 主詞「你」tú。','tu 後面要接名詞。','te 後面接的是 llamas 那種代名動詞。','tus 是「你的（複數）」。']),
 Q('＿＿＿ llamo Ana.','我叫 Ana。',['Me','Mi','Yo','Mí'],0,['✓ llamarse 的小字 → me。','mi 是「我的」，後面接名詞。','Yo llamo Ana 少了 me。','mí 用在介系詞後。']),
 Q('Pepe y María viven con ＿＿＿ padres.','Pepe 和 María 跟他們的父母住。',['sus','su','ellos','se'],0,['✓ 他們的＋複數名詞 → sus。','padres 是複數，要加 s。','ellos 是主詞「他們」。','se 是動詞前小字。']),
 Q('「他叫 Pepe。」','',['Él se llama Pepe.','Su se llama Pepe.','El se llama Pepe.','Él su llama Pepe.'],0,['✓ 主詞 él（有重音）＋ se llama。','su 是「他的」，不能當主詞。','沒重音的 el 是冠詞 the。','動詞前的小字是 se，不是 su。'],'Él se llama Pepe.'),
 R('他那一格：se 還是 le？',GT(['小字','意思','例句'],[['<b>se</b>','他自己（動作做到自己身上）','Él <b>se</b> llama Pepe.（他叫自己 Pepe）'],['<b>le</b>','給他、讓他（動作給別人）','<b>Le</b> gusta el café.（咖啡讓他喜歡）'],['<b>le</b>','給您（正式）','<b>Le</b> presento a Ana.（我把 Ana 介紹給您）']])+`<p>me、te 兩種用法都長一樣（Me llamo／Me gusta），只有他那一格要分 se 和 le。</p>`),
 Q('Pepe ＿＿＿ llama Pepe.','他叫 Pepe。',['se','le','su','él'],0,['✓ 叫「自己」→ se。','le 是「給他、讓他」，不是自己。','su 是「他的」，後面接名詞。','él 是主詞，已經有 Pepe 了，動詞前還要小字 se。']),
 Q('A María ＿＿＿ gusta el té.','María 喜歡茶。',['le','se','su','la'],0,['✓ 茶讓「她」喜歡 → le。','se 是她「自己」，gustar 不用 se。','su 是「她的」，後面接名詞。','la 是冠詞「the」。']),
 Q('Mire, ＿＿＿ presento a la señorita Molina.','您看，我跟您介紹 Molina 小姐。',['le','se','me','su'],0,['✓ 介紹「給您」→ le。','se 是「自己」，這裡是介紹給別人。','me presento 是「我介紹我自己」。','su 是「您的」，後面要接名詞。']),
 Q('Nosotros ＿＿＿ llamamos Ana y Pepe.','我們叫 Ana 和 Pepe。',['nos','nuestro','se','me'],0,['✓ 我們的小字 → nos。','nuestro 是「我們的」，後面接名詞。','se 是他／他們。','me 是「我」。']),
]);
RX('G0-3a',/\b(mi|mis|tu|tus|su|sus|nuestr[oa]s?|vuestr[oa]s?)\s+[a-záéíóúñ]+/i);

/* ===== 她問過的：fría、cuántas、esta es Ana、el día ===== */
GA('R1','G0-4','要配名詞：陰陽性、單複數','她問過：el agua fría、cuántas lenguas、esta es Ana、el día',[
 R('跟著名詞變的字',`<p>冠詞、形容詞、cuánto、este、mi 這些字，都要跟後面的<b>名詞</b>一樣：男生字或女生字、一個或很多個。</p>`+GT(['名詞','冠詞','形容詞','cuánto','este'],[['libro（陽單）','el','nuevo','cuánto','este'],['casa（陰單）','la','nueva','cuánta','esta'],['libros（陽複）','los','nuevos','cuántos','estos'],['casas（陰複）','las','nuevas','cuántas','estas']])),
 R('怎麼知道名詞是男生字還是女生字',GT(['看什麼','通常是','例子'],[['-o 結尾','陽性','libro、perro'],['-a 結尾','陰性','casa、lengua'],['-ción／-dad','陰性','dirección、universidad'],['有 -s','複數','libros、lenguas']])+`<p>例外要直接記：<b>el día</b>、el problema、el mapa（-a 卻是陽性）；<b>el agua</b>、el ama（陰性，單數卻用 el，形容詞還是陰性：el agua fría）。</p>`),
 S('La nueva secretaria.','新來的秘書。','nueva'),
 S('¿Cuántas lenguas hablas?','你說幾種語言？','Cuántas'),
 S('Esta es Ana.','這是 Ana。','Esta'),
 Q('¿＿＿＿ lenguas hablas?','你說幾種語言？',['Cuántas','Cuántos','Cuánta','Cuánto'],0,['✓ lenguas：-a 陰性、有 -s 複數 → cuántas。','cuántos 配陽性複數。','cuánta 配陰性單數。','cuánto 配陽性單數。']),
 Q('¿＿＿＿ libros tienes?','你有幾本書？',['Cuántos','Cuántas','Cuánto','Cuánta'],0,['✓ libros：-o 陽性、有 -s 複數 → cuántos。','cuántas 配陰性複數。','cuánto 配陽性單數。','cuánta 配陰性單數。']),
 Q('el agua ＿＿＿','冷水',['fría','frío','frías','fríos'],0,['✓ agua 是陰性 → fría。','雖然用 el，agua 還是陰性。','agua 只有一個，不加 s。','agua 是陰性單數。']),
 Q('las aguas ＿＿＿','冷水（很多杯）',['frías','fría','fríos','frío'],0,['✓ 陰性複數 → frías。','複數要加 s。','agua 是陰性，不用 -os。','複數要加 s，而且要陰性。']),
 Q('＿＿＿ es Ana.','這是 Ana。',['Esta','Este','Esto','Está'],0,['✓ Ana 是女生 → esta。','este 介紹男生。','esto 用在不知道是什麼的東西。','está 是動詞「在」。']),
 Q('＿＿＿ es Alberto.','這是 Alberto。',['Este','Esta','Esto','Está'],0,['✓ Alberto 是男生 → este。','esta 介紹女生。','esto 用在不知道是什麼的東西。','está 是動詞「在」。']),
 Q('la ＿＿＿ secretaria','新來的秘書',['nueva','nuevo','nuevas','nuevos'],0,['✓ secretaria 是陰性單數 → nueva。','nuevo 配陽性。','secretaria 只有一個。','nuevos 是陽性複數；secretaria 是陰性單數 → nueva。']),
 Q('¿Qué tal ＿＿＿ día?','今天過得怎麼樣？',['el','la','los','las'],0,['✓ día 雖然是 -a 結尾，卻是陽性 → el día。','día 是例外，不用 la。','día 是單數。','día 是陽性單數。']),
 Q('Mis hermanas son ＿＿＿.','我的姊妹們是學生。',['estudiantes','estudiante','estudiantas','estudiantos'],0,['✓ 很多人 → 加 s：estudiantes（-nte 男女同形）。','主詞是複數，要加 s。','estudiante 男女同一個字，沒有 -a 形。','沒有這個字。']),
]);
RX('G0-4a',/\b(cuánt[oa]s|fría|frías)\b/i);
