(() => {
"use strict";
const D = window.LESSON_DATA;
const TABS = [
 ["set1","1","Сет 1"],["translation","2","Перевод"],["set2","3","Сет 2"],["letter","4","Письмо 37"],["set3","5","Сет 3"],["photos","6","Сравнение фото"],["set4","7","Сет 4"],["set5","8","Сет 5"],["test","9","Мини-тест"]
];
const QZ = [
 {q:"Mi hermana y yo nos ___ muy bien.",a:["lleva","llevamos","llevo"],ok:1,h:"llevarse bien con alguien; sujeto nosotros"},
 {q:"De pequeña solía ___ tiempo con mis abuelos.",a:["pasaba","paso","pasar"],ok:2,h:"soler + infinitivo"},
 {q:"Ayer mi hermano y yo ___ las paces después de discutir.",a:["hicimos","hicieron","hizo"],ok:0,h:"hacer: nosotros, pretérito indefinido"},
 {q:"Es importante que todos ___ con respeto.",a:["hablan","hablen","hablar"],ok:1,h:"es importante que + subjuntivo"},
 {q:"Mañana, cuando ___ mi amiga, hablaremos.",a:["llegará","llegar","llegue"],ok:2,h:"cuando + presente de subjuntivo (futuro)"},
 {q:"Si tuviera más tiempo, ___ el problema con calma.",a:["resolvería","resolviera","resolvió"],ok:0,h:"si + imperfecto de subjuntivo → condicional"},
 {q:"Confío ___ ella porque es sincera.",a:["a","con","en"],ok:2,h:"confiar en alguien"},
 {q:"Intento ponerme ___ su lugar.",a:["en","a","con"],ok:0,h:"ponerse en el lugar de alguien"},
 {q:"Mi amiga y yo tenemos mucho ___ común.",a:["de","en","a"],ok:1,h:"tener mucho en común"},
 {q:"Después de una discusión, es bueno hacer las ___.",a:["peleas","paces","culpas"],ok:1,h:"hacer las paces"},
 {q:"El protagonista se enfrenta a una situación difícil sin miedo. Es ___ (смелый).",a:["terco","tímido","valiente"],ok:2,h:"valiente = смелый"},
 {q:"Cumple sus promesas y no revela tus secretos. Es una persona ___.",a:["fiable","egoísta","maleducada"],ok:0,h:"fiable = надёжный"},
 {"q":"Cuando era niña, mis primos y yo ___ en casa de mis abuelos todos los domingos.","a":["jugaremos","jugábamos","jugaríamos"],"ok":1,"h":"imperfecto para hábitos del pasado"},
 {"q":"El sábado pasado mi padre y yo ___ la comida para toda la familia.","a":["prepararemos","preparamos","preparemos"],"ok":1,"h":"pretérito indefinido para una acción terminada"},
 {"q":"Cuando llegué a casa, mis padres ya ___ la cena.","a":["habían preparado","prepararían","habrán preparado"],"ok":0,"h":"pluscuamperfecto: acción anterior a otra acción pasada"},
 {"q":"Todavía no he ___ con mi amiga sobre el malentendido.","a":["hablé","hablar","hablado"],"ok":2,"h":"pretérito perfecto: haber + participio"},
 {"q":"Mañana le ___ perdón a mi hermano.","a":["pediré","pedí","pidiera"],"ok":0,"h":"futuro simple de pedir"},
 {"q":"Si mañana surge un conflicto, ___ con calma para resolverlo.","a":["hablé","hablaré","hablara"],"ok":1,"h":"si + presente de indicativo, futuro en la principal"},
 {"q":"Te aconsejo que ___ a la otra persona antes de responder.","a":["escucharás","escuches","escuchas"],"ok":1,"h":"aconsejar que + subjuntivo"},
 {"q":"Antes de que ___ la reunión, vamos a hablar con nuestros compañeros.","a":["empiece","empieza","empezará"],"ok":0,"h":"antes de que + subjuntivo"},
 {"q":"Espero que pronto ___ las paces con tu amiga.","a":["harás","hiciste","hagas"],"ok":2,"h":"esperar que + subjuntivo"},
 {"q":"Me alegro de que ya ___ el malentendido.","a":["resolverás","hayas resuelto","resolviste"],"ok":1,"h":"alegrarse de que + subjuntivo"},
 {"q":"Me gustaría ___ más tiempo con mis familiares.","a":["paso","pase","pasar"],"ok":2,"h":"gustaría + infinitivo"},
 {"q":"A mis compañeros ___ cuento mis novedades.","a":["les","le","las"],"ok":0,"h":"pronombre de complemento indirecto plural"},
 {"q":"¿Has visto a tu hermano? Sí, ___ he visto esta mañana.","a":["los","lo","la"],"ok":1,"h":"complemento directo masculino singular"},
 {"q":"¿Dónde están tus amigos? No ___ dónde están.","a":["sí","se","sé"],"ok":2,"h":"sé: primera persona del verbo saber"},
 {"q":"Mi hermana y yo ___ muy distintas de carácter.","a":["es","somos","son"],"ok":1,"h":"ser: primera persona del plural"},
 {"q":"Hoy mi amiga ___ preocupada porque tiene un problema.","a":["está","hay","son"],"ok":0,"h":"estar + estado de ánimo"},
 {"q":"Mi primo es ___ paciente como mi abuelo.","a":["tanto","tanta","tan"],"ok":2,"h":"tan + adjetivo + como"},
 {"q":"Mis amigas son muy ___ y siempre dicen la verdad.","a":["sincera","sinceras","sincero"],"ok":1,"h":"concordancia de género y número"},
 {"q":"No estoy de acuerdo ___ esa opinión.","a":["con","en","a"],"ok":0,"h":"estar de acuerdo con"},
 {"q":"Cuando reconozco que me he equivocado, suelo pedir ___.","a":["perdón","contacto","opinión"],"ok":0,"h":"pedir perdón"},
 {"q":"Después de hablar tranquilamente, conseguimos llegar ___ un acuerdo.","a":["a","en","de"],"ok":0,"h":"llegar a un acuerdo"},
 {"q":"Es importante escuchar a los demás y ponerse en su ___.","a":["acuerdo","promesa","lugar"],"ok":2,"h":"ponerse en el lugar de otra persona"},
 {"q":"Aunque vive lejos, intento mantener el ___ con mi prima.","a":["carácter","conflicto","contacto"],"ok":2,"h":"mantener el contacto"},
 {"q":"En casa repartimos las ___ domésticas entre todos.","a":["tareas","cualidades","opiniones"],"ok":0,"h":"repartir las tareas domésticas"},
 {"q":"Las diferencias de opiniones entre jóvenes y mayores se pueden relacionar con la brecha ___.","a":["literaria","doméstica","generacional"],"ok":2,"h":"la brecha generacional"},
 {"q":"Cuando tenemos opiniones opuestas, intentamos buscar un término ___.","a":["fiable","medio","mutuo"],"ok":1,"h":"buscar un término medio"},
 {"q":"Mi compañero siempre cuenta chistes y tiene mucho sentido del ___.","a":["humor","respeto","perdón"],"ok":0,"h":"tener sentido del humor"},
 {"q":"La paciencia y la generosidad son ___ de carácter.","a":["rasgos","paces","tareas"],"ok":0,"h":"rasgos de carácter"},
 {"q":"María dice lo que realmente piensa y nunca miente. Es ___.","a":["sincera","egoísta","tímida"],"ok":0,"h":"sincera: искренняя"},
 {"q":"A Julia le cuesta hablar con personas desconocidas porque es muy ___.","a":["egoísta","tímida","orgullosa"],"ok":1,"h":"tímida: застенчивая"},
 {"q":"Aunque sabe que se equivoca, nunca cambia de opinión. Es muy ___.","a":["amable","terco","fiable"],"ok":1,"h":"terco: упрямый"},
 {"q":"Reconoce sus limitaciones y no presume de sus éxitos. Es ___.","a":["orgulloso","maleducado","humilde"],"ok":2,"h":"humilde: скромный"},
 {"q":"Solo piensa en sus propios intereses y no se preocupa por los demás. Es ___.","a":["generoso","egoísta","solidario"],"ok":1,"h":"egoísta: эгоист"},
 {"q":"Le gusta imaginar mundos ideales y vive lleno de sueños. Es un ___.","a":["malentendido","soñador","pariente"],"ok":1,"h":"soñador: мечтатель"},
 {"q":"Sabe esperar sin ponerse nerviosa. Es una persona ___.","a":["impaciente","paciente","terca"],"ok":1,"h":"paciente: терпеливая"},
 {"q":"A lo largo de la novela, el carácter del protagonista cambia: el protagonista ___.","a":["evoluciona","reconcilia","reparte"],"ok":0,"h":"evolucionar: развиваться, меняться"},
 {"q":"¿Con ___ sueles hablar cuando tienes un problema?","a":["quién","cuándo","quien"],"ok":0,"h":"quién: interrogativo con tilde"},
 {"q":"¿Con ___ frecuencia visitas a tus abuelos?","a":["qué","que","quién"],"ok":0,"h":"qué: interrogativo con tilde"}
];
const PH = [
 {id:"A",title:"Resolver los conflictos cara a cara o por mensajes",img:["a1","a2"],alt:["Два подростка обсуждают ситуацию за столом","Подросток пишет сообщение в телефоне"],
  parts:[
   ["Elección y contraste","Опиши обе фотографии, назови различие и объясни, как изображения связаны с темой.","He elegido estas imágenes porque… / En la primera… / En la segunda… / La diferencia principal es que…","En la primera imagen dos amigos hablan cara a cara. En la segunda una persona parece estar escribiendo un mensaje. Las imágenes ilustran dos maneras de resolver un conflicto: el diálogo directo frente a la comunicación escrita."],
   ["Ventajas","Назови по одному преимуществу каждого способа.","En cuanto a las ventajas,… / Por su parte,…","Hablar en persona permite entender mejor las emociones del otro. Por su parte, escribir un mensaje da tiempo para pensar antes de responder."],
   ["Desventajas","Назови по одному недостатку каждого способа.","Sin embargo,… / Un inconveniente de… es que…","Si hablamos en persona, a veces es difícil mantener la calma. Por mensajes, en cambio, pueden surgir malentendidos."],
   ["Opinión","Выбери способ и аргументируй своё мнение.","Personalmente, prefiero… porque…","Personalmente, prefiero hablar cara a cara porque es más fácil llegar a un acuerdo."]
  ]},
 {id:"B",title:"Conocer el carácter de una persona trabajando en equipo o hablando a solas",img:["b1","b2"],alt:["Одноклассники работают в группе над проектом","Двое подростков беседуют на скамейке"],
  parts:[
   ["Elección y contraste","Опиши обе фотографии, назови различие и объясни, как изображения связаны с темой.","He seleccionado… / La primera imagen muestra… / En cambio…","En la primera imagen varios compañeros colaboran en un proyecto. En la segunda dos personas conversan en un banco. Las imágenes muestran dos maneras de conocer mejor a los demás: en grupo o individualmente."],
   ["Ventajas","Назови по одному преимуществу каждого способа.","Una ventaja de… es que… / Por su parte,…","Trabajar en equipo permite saber si alguien es fiable. Hablar a solas ayuda a descubrir intereses comunes."],
   ["Desventajas","Назови по одному недостатку каждого способа.","Sin embargo,… / Por otro lado,…","En un grupo, las personas tímidas pueden participar menos. Una conversación individual no siempre permite saber cómo actúa alguien en equipo."],
   ["Opinión","Выбери способ и аргументируй своё мнение.","Desde mi punto de vista,… / Prefiero… porque…","Prefiero trabajar en equipo porque puedo observar cómo se comporta cada persona con sus compañeros."]
  ]}
];
const LETTER_CHECK = ["Ответила на все три вопроса, в первом объяснила почему","Задала три вопроса именно о Луисе","Есть приветствие, благодарность и реакция на новость","Абзацы, связки, дальнейший контакт, прощание и подпись","Проверила времена, согласование, предлоги, ударения и знаки ¿? ¡!"];
const ORAL_CHECK = ["Есть обращение к другу и заключительная фраза","Описала обе фотографии, указала существенное различие и связь с темой","Назвала плюсы обеих форм деятельности","Назвала минусы обеих форм деятельности","Выразила и обосновала мнение","12–15 фраз; проверила грамматику, лексику и произношение"];
const NS="clases-online:lera-2026-12-23";
let st={};try { const raw=JSON.parse(localStorage.getItem(NS)||"{}"); if(raw&&typeof raw==="object"&&!Array.isArray(raw))st=raw; }catch{}
const save = () => {try{localStorage.setItem(NS,JSON.stringify(st));}catch{}};
const $ = s=>document.querySelector(s), $$ = s=>Array.from(document.querySelectorAll(s));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const val=k=>st[k]??"";
const checkBox=(k,label)=>`<label class="cb"><input type="checkbox" data-k="${esc(k)}"> ${esc(label)}</label>`;
const area=(key,label,rows=2,placeholder="")=>`<textarea lang="es" data-k="${key}" rows="${rows}" aria-label="${esc(label)}" placeholder="${esc(placeholder)}"></textarea>`;
const head=(n,title,desc)=>`<div class="sh"><div class="num">${n}</div><div><h2>${esc(title)}</h2><p>${esc(desc)}</p></div></div>`;
const timer=(sec,label)=>`<div class="tm" data-sec="${sec}"><span class="tl">${esc(label)}</span><span class="tc">${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")}</span><progress max="${sec}" value="${sec}" aria-label="Осталось времени"></progress><button class="pri tgo">Старт</button><button class="trs">Сброс</button><span class="tstatus" aria-live="polite"></span></div>`;
const accents=()=>`<div class="accents" aria-label="Испанские символы">${[..."áéíóúñü¿¡"].map(c=>`<button type="button" data-accent="${c}" title="Вставить ${c}">${c}</button>`).join("")}</div>`;
const scoreOptions=()=>'<option value="">Не оценено</option><option value="1">1 — зачтено</option><option value="0">0 — повторить</option>';
const nav=$('#nav'), main=$('#main');
nav.innerHTML=TABS.map(([id,n,title])=>`<a href="#${id}"><span class="n">${n}</span> ${esc(title)}</a>`).join("");
function wrap(id,n,html){
 const index=TABS.findIndex(t=>t[0]===id),prev=TABS[index-1],next=TABS[index+1];
 return `<section class="v" id="${id}">${html}<div class="fnav">${prev?`<a href="#${prev[0]}">← ${esc(prev[2])}</a>`:'<a href="../">← Все уроки</a>'}${next?`<a class="next" href="#${next[0]}">${esc(next[2])} →</a>`:'<button class="pri" data-export>Отправить ответы преподавателю</button>'}</div></section>`;
}
function renderSet(i){
 const set=D.sets[i-1],tab=TABS.find(x=>x[0]==="set"+i), anyAudio=set.audio||set.clips.some(Boolean);
 const audioFull=set.audio?`<audio controls preload="none" src="${esc(set.audio)}" aria-label="Аудиозапись сета ${i}"></audio>`:"";
 let html=head(tab[1],`Entrevista ${i}. ${set.title}`,"5 вопросов · до 40 секунд на каждый ответ · цель — 5/5");
 html+=`<div class="card callout"><h3>Режим интервью</h3><p>Ответь на слух двумя или тремя полными фразами. Сначала ответь самостоятельно, затем открой текст и сравни с возможным ответом. За каждый зачтённый ответ — 1 балл.</p>${audioFull}${anyAudio?'<p class="note">Слушай запись; для отдельного ответа используй таймер 40 секунд.</p>':'<p class="note">Озвучка ожидается. Пока вопросы читает преподаватель; текст можно открыть для самостоятельной тренировки.</p>'}<div class="bar"><strong>Результат сета: <span class="sc" id="setscore${i}">0/5</span></strong><span class="note" id="setcount${i}"></span></div></div>`;
 set.questions.forEach((row,j)=>{
  const k=`s${i}q${j+1}`,clip=set.clips[j];
  html+=`<div class="card"><div class="qtop"><h3>Pregunta ${j+1}</h3><label class="qscore">Балл <select aria-label="Сет ${i}, вопрос ${j+1}: балл" data-k="${k}score">${scoreOptions()}</select></label></div><div class="question"><div>
  ${clip?`<audio class="question-audio" controls preload="none" src="${esc(clip)}" aria-label="Сет ${i}, вопрос ${j+1}"></audio>`:'<p class="audio-status">Вопрос на слух или открой текст после попытки.</p>'}
  <details><summary>Текст вопроса</summary><p class="q" lang="es">${esc(row.q)}</p></details>
  <details><summary>Возможный ответ</summary><p lang="es">${esc(row.model)}</p><p class="note">Другие полные и правильные ответы тоже принимаются.</p></details>
  </div>${timer(40,"Время ответа")}</div>
  <div class="bar"><span class="note">После проверки: запиши только ошибку и правильную фразу (при необходимости).</span></div>${area(k+"note",`Исправление, сет ${i}, вопрос ${j+1}`,2,"Ошибка → исправление")}
  ${checkBox(k+"repeat","Повторила ответ без ошибок")}</div>`;
 });
 html+=`<div class="tip"><b>Самопроверка</b>Ответ соответствует вопросу, раскрыты обе части запроса, есть минимум две содержательные фразы. Проверены время глагола, согласование и управление.</div>`;
 return wrap("set"+i,tab[1],html);
}
function renderTranslation(){
 let html=head("2","Traducción activa","14 предложений · лексика тем 1 и 2 · устно, затем записать трудные варианты");
 html+=`<div class="card"><h3>Переведи на испанский</h3><p class="note">Ключ — пример корректного перевода, а не единственно возможный ответ. Отметь результат после проверки преподавателем.</p>${accents()}`;
 D.translation.forEach((r,i)=>{
  if(i===10)html+='<h3 style="margin:20px 0 6px">Preguntas directas</h3><p class="note">Сформулируй полные прямые вопросы, без косвенных конструкций.</p>';
  const k="tr"+(i+1);
  html+=`<div class="row"><span class="i">${i+1}</span><div><label for="${k}">${esc(r.ru)}</label><textarea class="answer" lang="es" id="${k}" data-k="${k}" rows="2" placeholder="Tu traducción"></textarea><details><summary>Ключ — после попытки</summary><p lang="es">${esc(r.es)}</p></details>${checkBox(k+"ok","Перевод проверен, ошибок нет")}</div></div>`;
 });
 html+=`<div class="bar"><span class="sc" id="trscore">0/14</span><span class="note">Отмечено без ошибок</span></div></div>`;
 return wrap("translation","2",html);
}
function renderLetter(){
 let html=head("4","Correo electrónico — Tarea 37","100–140 слов · три ответа и три вопроса · проверка по критериям");
 html+=`<div class="card"><h3>Escribe un correo electrónico</h3><p lang="es">Contesta a las preguntas de Elena y hazle tres preguntas sobre Luis. Escribe entre 100 y 140 palabras.</p><div class="tip" lang="es"><b>De: Elena · Asunto: ¡Buenas noticias!</b>${esc(D.letter.stimulus).replace(/\n/g,"<br>")}</div><div class="grid" style="margin-top:12px"><div class="tip"><b>К1 · содержание</b>Полные ответы, три вопроса по теме, неофициальный стиль.</div><div class="tip"><b>К2 · организация</b>Абзацы, связки, обращение, контакт, завершающая фраза и подпись.</div><div class="tip"><b>К3 · язык</b>Лексика, грамматика, орфография и пунктуация.</div></div></div>`;
 html+=`<div class="card"><h3>Tu correo</h3>${accents()}${area("letter","Письмо на испанском",12,"¡Hola, Elena!")}<p id="wordcount" class="word-count" aria-live="polite">Слов: 0 · 100–140</p><div class="tms">${timer(17*60,"Время на письмо")}</div><details><summary>Образец письма — после своей попытки</summary><p lang="es" style="white-space:pre-wrap">${esc(D.letter.model)}</p></details></div>`;
 html+=`<div class="card"><h3>Самопроверка</h3>${LETTER_CHECK.map((x,j)=>checkBox("lettercheck"+j,x)).join("")}<div class="grid" style="margin-top:12px">${["К1","К2","К3"].map((x,j)=>`<label class="tip"><b>${x} (учитель)</b><select aria-label="${x} балл" data-k="lettergrade${j}"><option value="">Не оценено</option><option value="0">0</option><option value="1">1</option><option value="2">2</option></select></label>`).join("")}</div></div>`;
 return wrap("letter","4",html);
}
function renderPhotos(){
 let html=head("6","Proyecto escolar — Tarea 4","Тренируем каждый аспект отдельно, затем собираем сообщение из 12–15 фраз");
 html+=`<div class="card"><h3>Таймер устного ответа</h3><div class="tms">${timer(150,"Подготовка · 2 мин 30 сек")}${timer(180,"Ответ · 3 мин")}</div></div>`;
 html+=`<div class="grid"><div class="tip"><b>К1 · 4 балла</b>Выбор фото, различие, преимущества, недостатки и обоснованное мнение.</div><div class="tip"><b>К2 · 3 балла</b>Обращение к другу, завершение, логика, связки.</div><div class="tip"><b>К3 · 3 балла</b>Точность лексики, грамматики и произношения.</div></div>`;
 PH.forEach(pair=>{
  html+=`<div class="card"><h3 lang="es">Proyecto ${pair.id}. ${esc(pair.title)}</h3>${pair.id==="B"?`<div class="tms" style="margin-bottom:12px">${timer(150,"Подготовка · 2 мин 30 сек")}${timer(180,"Ответ · 3 мин")}</div>`:""}<div class="ph2">${pair.img.map((img,j)=>`<figure><div class="photo ${img}" role="img" aria-label="${esc(pair.alt[j])}"></div></figure>`).join("")}</div><div class="aspects">`;
  pair.parts.forEach((part,j)=>{
   const k="photo"+pair.id+j;
   html+=`<div class="aspect"><h4 lang="es">${j+1}. ${esc(part[0])}</h4><p>${esc(part[1])}</p><p class="note" lang="es">${esc(part[2])}</p>${area(k,`Проект ${pair.id}, аспект ${j+1}`,2,"Ключевые слова или фразы")}${checkBox(k+"ok","Аспект раскрыт полностью")}<details><summary>Возможный вариант</summary><p lang="es">${esc(part[3])}</p></details></div>`;
  });
  html+='</div></div>';
 });
 html+=`<div class="card"><h3>Полный ответ — выбери проект A или B</h3><p class="note">12–15 фраз: обращение (1), выбор и контраст (4), преимущества (2), недостатки (2), мнение (2), завершение (1).</p><label>Мой проект <select data-k="photopair" aria-label="Выбранный проект"><option value="">Выбери</option><option value="A">A — Conflictos</option><option value="B">B — Carácter</option></select></label><div class="bar"><span class="note">Проверь после устного ответа:</span></div>${ORAL_CHECK.map((x,j)=>checkBox("finalphoto"+j,x)).join("")}${area("photonote","Ошибки в монологе",3,"Что нужно исправить?")}<div class="grid" style="margin-top:10px">${[4,3,3].map((m,j)=>`<label class="tip"><b>К${j+1} / ${m} (учитель)</b><select data-k="photograde${j}" aria-label="К${j+1} балл за проект"><option value="">Не оценено</option>${Array.from({length:m+1},(_,n)=>`<option value="${n}">${n}</option>`).join("")}</select></label>`).join("")}</div></div>`;
 return wrap("photos","6",html);
}
function renderTest(){
 let html=head("9","Mini-test · Gramática y léxico",`${QZ.length} заданий по темам 1–2 · один правильный вариант в каждом`);
 html+=`<div class="card"><div class="tms">${timer(25*60,"Время на мини-тест")}</div><div class="quiz">${QZ.map((item,i)=>`<div class="row"><span class="i">${i+1}</span><div><label lang="es" for="test${i}">${esc(item.q)}</label><select id="test${i}" data-k="test${i}" aria-label="Мини-тест, вопрос ${i+1}"><option value="">Выбери вариант</option>${item.a.map((a,j)=>`<option value="${j}">${esc(a)}</option>`).join("")}</select><div class="fb" id="testfb${i}" role="status"></div></div></div>`).join("")}</div><div class="bar"><button class="pri" data-test="check">Проверить</button><button data-test="key">Ключ</button><span id="testscore" class="sc" aria-live="polite"></span></div></div>`;
 html+=`<div class="card"><h3>Итоги урока</h3><p>Запиши формы и выражения, которые нужно ещё раз повторить.</p>${area("reflection","Итоговая рефлексия",4,"Mi objetivo…")}</div>`;
 return wrap("test","9",html);
}
main.innerHTML=[renderSet(1),renderTranslation(),renderSet(2),renderLetter(),renderSet(3),renderPhotos(),renderSet(4),renderSet(5),renderTest()].join("");

let active="",lastText=null;
function route(){
 const candidate=location.hash.slice(1),ok=TABS.some(t=>t[0]===candidate)?candidate:TABS[0][0];
 if(active&&active!==ok){const old=document.getElementById(active); old.querySelectorAll('audio').forEach(a=>a.pause());old.querySelectorAll('.tm').forEach(t=>t.pauseTimer?.());}
 const changed=active!==ok;active=ok;
 $$('#main section.v').forEach(s=>s.classList.toggle('on',s.id===ok));
 $$('#nav a').forEach(a=>{const on=a.getAttribute('href')==='#'+ok;if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const current=nav.querySelector('[aria-current=page]');
 if(current){const l=current.offsetLeft-nav.offsetLeft, end=l+current.offsetWidth; if(l<nav.scrollLeft||end>nav.scrollLeft+nav.clientWidth)nav.scrollLeft=Math.max(0,l-12);}
 if(changed)window.scrollTo({top:0,behavior:"instant"});
}
window.addEventListener("hashchange",route);
function restore(){
 $$('[data-k]').forEach(el=>{
  if(el.type==='checkbox')el.checked=!!st[el.dataset.k];
  else el.value=val(el.dataset.k);
 });
}
function words(s){return String(s).trim()?String(s).trim().split(/\s+/).length:0;}
function update(){
 let total=0;
 for(let i=1;i<=5;i++){
  const marks=Array.from({length:5},(_,j)=>val(`s${i}q${j+1}score`));
  const points=marks.filter(x=>x==="1").length,done=marks.filter(x=>x==="0"||x==="1").length;total+=points;
  $('#setscore'+i).textContent=points+'/5';$('#setcount'+i).textContent=`Оценено: ${done}/5`;
 }
 const tr=D.translation.filter((_,i)=>st["tr"+(i+1)+"ok"]).length;$('#trscore').textContent=`${tr}/14`;
 const wc=words(val("letter"));$('#wordcount').textContent=`Слов: ${wc} · 100–140`;$('#wordcount').classList.toggle("ok",wc>=100&&wc<=140);
 const n=QZ.filter((q,i)=>val("test"+i)===String(q.ok)).length;
 $('#total').textContent=`Интервью: ${total}/25 · тест: ${st.testChecked?n:"—"}/${QZ.length}`;
}
function quizMark(reveal=false){
 let n=0;QZ.forEach((q,i)=>{
  const ans=val("test"+i),ok=ans===String(q.ok),f=$('#testfb'+i);if(ok)n++;
  if(reveal){f.className=ok?"fb ok":"fb al";f.textContent=`Ключ: ${q.a[q.ok]} — ${q.h}`;}
  else{f.className=ok?"fb ok":"fb bad";f.textContent=ok?"✓ Верно":ans===""?"Не отвечено":"✗ Проверь правило и попробуй ещё раз";}
 });$('#testscore').textContent=`${n}/${QZ.length}`;st.testChecked=true;save();update();
}
function clearQuizFeedback(){st.testChecked=false;$$('.quiz .fb').forEach(el=>{el.textContent="";el.className="fb";});$('#testscore').textContent="";}
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset?.k;if(!k||el.type==='checkbox'||el.tagName==='SELECT')return;st[k]=el.value;save();update();
});
document.addEventListener('change',e=>{
 const el=e.target,k=el.dataset?.k;if(!k)return;st[k]=el.type==='checkbox'?el.checked:el.value;
 if(/^test\d+$/.test(k))clearQuizFeedback();save();update();
});
document.addEventListener("focusin",e=>{if(e.target.matches("textarea:not([readonly]),input[type=text]"))lastText=e.target;});
document.addEventListener("pointerdown",e=>{if(e.target.closest("[data-accent]"))e.preventDefault();});
document.addEventListener("click",e=>{
 const a=e.target.closest("[data-accent]");if(a){
  if(!lastText||!lastText.closest(".v")?.classList.contains("on"))lastText=a.closest(".v")?.querySelector("textarea");
  if(lastText){lastText.focus();const p=lastText.selectionStart??lastText.value.length,q=lastText.selectionEnd??p;lastText.setRangeText(a.dataset.accent,p,q,"end");lastText.dispatchEvent(new Event("input",{bubbles:true}));}return;
 }
 const b=e.target.closest("[data-test]");if(b)quizMark(b.dataset.test==="key");
 if(e.target.closest("[data-export]"))openReport();
});
$$(".tm").forEach(box=>{
 const max=Number(box.dataset.sec),tc=box.querySelector(".tc"),pr=box.querySelector("progress"),go=box.querySelector(".tgo"),status=box.querySelector(".tstatus");
 let remaining=max,interval=null,deadline=0;
 function show(){tc.textContent=Math.floor(remaining/60)+":"+String(remaining%60).padStart(2,"0");tc.classList.toggle("low",remaining<=10);pr.value=remaining;}
 function stop(){if(interval!==null)clearInterval(interval);interval=null;}
 function tick(){remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));show();if(!remaining){stop();go.textContent="Заново";status.textContent="Время вышло.";}}
 function start(reset=false){stop();if(reset||remaining<=0)remaining=max;deadline=Date.now()+remaining*1000;status.textContent="";go.textContent="Пауза";interval=setInterval(tick,150);show();}
 function pause(){if(interval!==null){tick();stop();if(remaining>0){go.textContent="Продолжить";status.textContent="Пауза";}}}
 function reset(){stop();remaining=max;go.textContent="Старт";status.textContent="";show();}
 box.pauseTimer=pause;box.startTimer=()=>start(true);box.resetTimer=reset;
 go.addEventListener("click",()=>interval!==null?pause():start());box.querySelector(".trs").addEventListener("click",reset);show();
});
$$("audio").forEach(audio=>{
 audio.addEventListener("play",()=>$$("audio").filter(a=>a!==audio).forEach(a=>a.pause()));
 audio.addEventListener("ended",()=>{if(audio.classList.contains("question-audio"))audio.closest(".question")?.querySelector(".tm")?.startTimer();});
 audio.addEventListener("error",()=>{let p=audio.nextElementSibling;if(!p||!p.classList.contains("audio-error")){p=document.createElement("p");p.className="note audio-error";audio.after(p);}p.textContent="Запись не загрузилась. Обратись к преподавателю.";});
});
function report(){
 const lines=["Лера · 23 декабря 2026 · ответы",""];
 TABS.forEach(([id,n,title])=>{
  lines.push(n+". "+title);
  if(id.startsWith("set")){
   const s=Number(id.slice(3)),score=D.sets[s-1].questions.filter((_,i)=>val(`s${s}q${i+1}score`)==="1").length;
   lines.push(D.sets[s-1].title+` — ${score}/5`);
   D.sets[s-1].questions.forEach((_,i)=>{const k=`s${s}q${i+1}`;lines.push(` ${i+1}) балл: ${val(k+"score")||"—"}${val(k+"repeat")?"; повторено":""}${val(k+"note")?"; "+val(k+"note"):""}`);});
  } else if(id==="translation"){
   D.translation.forEach((r,i)=>{const k="tr"+(i+1);lines.push(` ${i+1}) ${r.ru}\n   ${val(k)||"—"}${st[k+"ok"]?" ✓":""}`);});
  } else if(id==="letter"){
   lines.push(`Слов: ${words(val("letter"))}`,val("letter")||"—",LETTER_CHECK.map((x,i)=>(val("lettercheck"+i)?"✓ ":"☐ ")+x).join("\n"),"Баллы К1–К3: "+[0,1,2].map(i=>val("lettergrade"+i)||"—").join(" / "));
  } else if(id==="photos"){
   PH.forEach(pair=>{lines.push(pair.id+". "+pair.title);pair.parts.forEach((part,j)=>{const k="photo"+pair.id+j;lines.push(` ${part[0]}: ${val(k)||"—"}${val(k+"ok")?" ✓":""}`);});});
   lines.push("Проект: "+(val("photopair")||"—"),ORAL_CHECK.map((x,j)=>(val("finalphoto"+j)?"✓ ":"☐ ")+x).join("\n"),"Замечания: "+(val("photonote")||"—"),"Баллы К1–К3: "+[0,1,2].map(i=>val("photograde"+i)||"—").join(" / "));
  } else if(id==="test"){
   const score=QZ.filter((q,i)=>val("test"+i)===String(q.ok)).length;lines.push(st.testChecked?`Результат: ${score}/${QZ.length}`:"Тест ещё не проверен");
   QZ.forEach((q,i)=>{const ans=val("test"+i);lines.push(` ${i+1}) ${ans===""?"—":q.a[Number(ans)]}${st.testChecked&&ans!==""?(ans===String(q.ok)?" ✓":" ✗"):""}`);});
   lines.push("Итоги: "+(val("reflection")||"—"));
  }lines.push("");
 });
 return lines.join("\n");
}
async function copyReport(){
 const txt=$('#sendtxt');try{await navigator.clipboard.writeText(txt.value);$('#sendmsg').textContent="Ответы скопированы. Вставь их в чат с преподавателем.";}catch{txt.focus();txt.select();$('#sendmsg').textContent="Текст выделен. Скопируй его и отправь преподавателю.";}
}
function openReport(){$('#sendbox').hidden=false;$('#sendtxt').value=report();copyReport();}
$('#sendbtn').addEventListener("click",openReport);$('#copy2').addEventListener("click",copyReport);$('#close-send').addEventListener("click",()=>$('#sendbox').hidden=true);
$('#reset').addEventListener("click",()=>{if(!confirm("Удалить все ответы только этого урока на этом устройстве?"))return;st={};save();restore();clearQuizFeedback();$$(".tm").forEach(t=>t.resetTimer());save();update();});
restore();if(st.testChecked)quizMark(false);else update();route();
})();
