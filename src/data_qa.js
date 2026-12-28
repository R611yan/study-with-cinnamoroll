/* ===== 問答配對：看問句選回答、看回答選問句（題型區「問答」用；字都學過才會出） ===== */
/* [問句, 問句中文, 回答, 回答中文, [[錯的回答, 為什麼錯]×3], 組別] */
const QAPAIRS=[
 ['¿Cómo te llamas?','你叫什麼名字？','Me llamo Ana.','我叫 Ana。',[['Mi llamo Ana.','mi 是「我的」，動詞前面要用 me。'],['Soy de Ana.','soy de ＋地方是「我來自…」。'],['Tengo Ana.','tengo 是「我有」。']],'name'],
 ['¿Cuál es tu nombre?','你的名字是什麼？','Mi nombre es Ana.','我的名字是 Ana。',[['Me nombre es Ana.','名詞前面要用所有格 mi。'],['Mi nombre está Ana.','「是」名字用 ser（es），不用 estar。'],['Me llamo nombre Ana.','me llamo 後面直接接名字。']],'name'],
 ['¿Cómo se llama usted?','您叫什麼名字？','Me llamo Pedro López.','我叫 Pedro López。',[['Se llama Pedro López.','問的是「您」，回答要說「我」叫：me llamo。'],['Te llamo Pedro López.','te 是「你」，說自己要用 me。'],['Soy de Pedro López.','soy de ＋地方是「我來自…」。']],'name'],
 ['¿Cómo se llama tu madre?','你媽媽叫什麼名字？','Se llama Carmen.','她叫 Carmen。',[['Me llamo Carmen.','me llamo 是「我叫」，問的是媽媽。'],['Te llama Carmen.','說「她」要用 se llama。'],['Es de Carmen.','es de ＋地方是「她來自…」。']],'name'],
 ['¿De dónde eres?','你是哪裡人？','Soy de Taiwán.','我是台灣人。',[['Estoy en Taiwán.','estoy en 是「我在台灣」，回答「你在哪裡」。'],['Vivo de Taiwán.','住要用 vivo en。'],['Tengo Taiwán.','tengo 是「我有」。']],'origin'],
 ['¿De dónde es usted?','您是哪裡人？','Soy de España.','我是西班牙人。',[['Es de España.','問的是「您」，回答要說「我」：soy。'],['Estoy de España.','來自哪裡用 ser，不用 estar。'],['Vivo España.','住要加 en：vivo en。']],'origin'],
 ['¿Qué nacionalidad tienes?','你是哪國人？','Soy taiwanesa.','我是台灣人。',[['Tengo taiwanesa.','回答國籍用 soy＋國籍形容詞。'],['Soy de taiwanesa.','soy de 後面接地方（Taiwán），不接形容詞。'],['Estoy taiwanesa.','國籍用 ser，不用 estar。']],'origin'],
 ['¿Dónde vives?','你住在哪裡？','Vivo en Taipéi.','我住在台北。',[['Soy de Taipéi.','soy de 是「我來自」，回答「你是哪裡人」。'],['Vivo de Taipéi.','住在要用 en。'],['Estoy Taipéi.','在某地要加 en：estoy en。']],'place'],
 ['¿Dónde está tu casa?','你家在哪裡？','Está en la calle Goya.','在 Goya 街。',[['Es en la calle Goya.','東西「在」哪裡用 estar，不用 ser。'],['Vivo la calle Goya.','少了 en；而且問的是房子在哪。'],['Tengo la calle Goya.','tengo 是「我有」。']],'place'],
 ['¿En qué calle vives?','你住哪條街？','En la calle Mayor.','在 Mayor 街。',[['Es la calle Mayor.','問「在哪條街」，回答要有 en。'],['Sí, vivo en la calle.','問句有疑問詞，不能用 sí 回答。'],['La calle es Mayor.','這是在說「街是 Mayor」，沒回答住哪。']],'place'],
 ['¿Dónde trabajas?','你在哪裡工作？','Trabajo en un hospital.','我在一家醫院工作。',[['Soy en un hospital.','在哪裡工作用 trabajo en。'],['Trabajo un hospital.','地點前面要有 en。'],['Soy médico.','這是回答「你做什麼工作」，不是「在哪裡」。']],'job'],
 ['¿Qué haces?','你做什麼工作？','Soy profesora.','我是老師。',[['Soy una profesora.','說職業不加冠詞。'],['Estoy profesora.','職業用 ser，不用 estar。'],['Trabajo en una escuela.','這是回答「在哪裡工作」。']],'job'],
 ['¿A qué te dedicas?','你從事什麼工作？','Soy abogado.','我是律師。',[['Me dedico abogado.','要說 me dedico a…，或直接 Soy abogado。'],['Soy un abogado.','說職業不加冠詞。'],['Estoy abogado.','職業用 ser。']],'job'],
 ['¿Cuántos años tienes?','你幾歲？','Tengo veinte años.','我二十歲。',[['Soy veinte años.','年齡用 tener，不用 ser。'],['Tengo veinte año.','二十是複數，要用 años。'],['Estoy veinte años.','年齡用 tener，不用 estar。']],'age'],
 ['¿Cuál es tu teléfono?','你的電話是多少？','Es el 612 345 678.','是 612 345 678。',[['Tengo 612 345 678.','回答「是多少」用 es。'],['Mi teléfono está 612 345 678.','「是」號碼用 ser（es）。'],['Sí, tengo teléfono.','問的是號碼，不是有沒有。']],'data'],
 ['¿Tienes teléfono?','你有電話嗎？','Sí, tengo.','有，我有。',[['Sí, soy.','有沒有用 tener，回答也用 tengo。'],['Es el 612 345 678.','這是回答「電話是多少」。'],['Sí, tienes.','tienes 是「你有」，回答要說「我有」。']],'data',1],
 ['¿Cuál es tu correo electrónico?','你的電子郵件是什麼？','Es ana@gmail.com.','是 ana@gmail.com。',[['Tengo ana@gmail.com.','回答「是什麼」用 es。'],['Está ana@gmail.com.','「是」用 ser，不用 estar。'],['Sí, es correo.','問的是哪個信箱，不能只說 sí。']],'data'],
 ['¿Estás casado?','你結婚了嗎？','No, estoy soltero.','沒有，我單身。',[['No, estoy casado.','No（沒有）跟 estoy casado（我結婚了）意思相反。'],['No, tengo soltero.','婚姻狀態用 estar。'],['No, estás soltero.','estás 是「你」，回答說「我」：estoy。']],'family'],
 ['¿Tienes hermanos?','你有兄弟姊妹嗎？','Sí, tengo dos hermanos.','有，我有兩個兄弟姊妹。',[['Sí, soy dos hermanos.','有幾個用 tener。'],['Sí, tengo dos hermano.','兩個要用複數 hermanos。'],['Sí, tienes dos hermanos.','tienes 是「你有」，回答說「我有」。']],'family'],
 ['¿Cuántos hijos tiene?','他有幾個小孩？','Tiene tres hijos.','他有三個小孩。',[['Tengo tres hijos.','問的是「他」，回答用 tiene。'],['Es tres hijos.','有幾個用 tener。'],['Tiene tres hijo.','三個要用複數 hijos。']],'family'],
 ['¿Qué lenguas hablas?','你說哪些語言？','Hablo chino y español.','我說中文和西班牙文。',[['Hablas chino y español.','hablas 是「你說」，回答說「我說」：hablo。'],['Soy chino y español.','說語言用 hablar。'],['Hablo china y española.','語言名稱用陽性：chino、español。']],'lang'],
 ['¿Hablas inglés?','你會說英文嗎？','Sí, hablo un poco.','會，我會說一點。',[['Sí, tengo inglés.','說語言用 hablar，不用 tener。'],['Sí, hablas un poco.','hablas 是「你說」，回答說 hablo。'],['Sí, soy inglés.','這是「我是英國人」。']],'lang'],
 ['¿Cómo estás?','你好嗎？','Muy bien, gracias. ¿Y tú?','很好，謝謝。你呢？',[['Soy bien, gracias.','心情、狀態用 estar，而且回答通常省略動詞：Bien。'],['Me llamo bien.','me llamo 是「我叫」。'],['Estoy de Taiwán.','這不是回答好不好。']],'greet',1],
 ['¿Qué tal?','還好嗎？','Bien, ¿y tú?','不錯，你呢？',[['Tal bien.','回答直接說 Bien。'],['Sí, qué tal.','¿Qué tal? 不是用 sí 回答的問題。'],['Me llamo Tal.','這是在講名字。']],'greet',1],
 ['Te presento a Juan.','我跟你介紹 Juan。','¡Encantada!','很高興認識你！',[['¡Adiós!','這是「再見」。'],['¡Perdón!','這是「對不起」。'],['¡Venga!','這是「加油」。']],'greet',1],
 ['¿Te gusta el café?','你喜歡咖啡嗎？','Sí, me gusta mucho.','喜歡，我很喜歡。',[['Sí, te gusta mucho.','te 是「你」，說自己要用 me。'],['Sí, me gustan mucho.','咖啡只有一個，用 gusta。'],['Sí, gusto mucho.','gusto 是「我讓人喜歡」。']],'like',1],
 ['¿Te gustan los perros?','你喜歡狗嗎？','Sí, me gustan.','喜歡。',[['Sí, me gusta.','los perros 是複數，用 gustan。'],['Sí, te gustan.','回答說自己用 me。'],['Sí, gusto.','gusto 是「我讓人喜歡」。']],'like',1],
 ['¿Qué vas a tomar?','你要喝什麼？','Voy a tomar un café.','我要喝一杯咖啡。',[['Vas a tomar un café.','vas 是「你要」，回答說「我要」：voy。'],['Voy a un café.','voy a 後面要接動詞原形（tomar）。'],['Voy tomar un café.','中間要有 a：voy a tomar。']],'plan'],
 ['¿Tienes un momento para hablar?','你有時間說話嗎？','Sí, claro.','有，當然。',[['Sí, tienes.','tienes 是「你有」。'],['Sí, hablo.','問的是有沒有空，不是會不會說。'],['Sí, soy un momento.','有時間用 tener。']],'plan',1],
 ['¿Quién es Pepe?','Pepe 是誰？','Es mi amigo.','他是我的朋友。',[['Está mi amigo.','說身分用 ser。'],['Es me amigo.','名詞前面用所有格 mi。'],['Es en mi amigo.','中間不用 en。']],'who'],
 ['¿Quién es esta chica?','這個女生是誰？','Es mi hermana.','她是我姊妹。',[['Es mi hermano.','女生要用 hermana。'],['Este es mi hermana.','介紹女生用 esta。'],['Está mi hermana.','說身分用 ser。']],'who'],
];
const QASEG={id:'QAS',cat:'QAS',lesson:3,gram:true,title:'問答配對',src:'問答配對（L1–L5 句型整理）',items:[]};
(function(){
  const QS=QAPAIRS.concat(typeof GEN_QA!=='undefined'?GEN_QA:[]); /* 12/28：加講義裡的一問一答 */
  QS.forEach((p,pi)=>{
    const [q,qz,a,az,tr,g,noRev]=p;
    /* 看問句選回答 */
    QASEG.items.push({k:'g',head:'問答：選回答',es:q,zh:qz+'　→ 怎麼回答？',opts:[a].concat(tr.map(x=>x[0])),a:0,why:['✓ '+az].concat(tr.map(x=>x[1])),sayT:q+' '+a,qaZh:'問：'+qz+'　答：'+az});
    /* 看回答選問句：干擾選項挑別組的問句（避免兩個都對）；太通用的回答（Sí, claro）不出 */
    if(noRev)return;
    const others=QS.filter((o,oi)=>oi!==pi&&o[5]!==g);
    const pick=[];const seen=new Set();
    for(let k=0;k<others.length&&pick.length<3;k++){const o=others[(pi*7+k*5)%others.length];if(!seen.has(o[0])){seen.add(o[0]);pick.push(o);}}
    QASEG.items.push({k:'g',head:'問答：這是在回答哪一句？',es:a,zh:az+'　← 是在回答哪一句？',opts:[q].concat(pick.map(o=>o[0])),a:0,why:['✓ '+qz].concat(pick.map(o=>'這句是問「'+o[1].replace(/？$/,'')+'」')),sayT:q+' '+a,qaZh:'問：'+qz+'　答：'+az});
  });
})();
