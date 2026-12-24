(() => {
"use strict";
const D=window.LESSON_DATA;
const QZ=D.quiz;
const MINI = [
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

const TABS=[["reading","1","Чтение вслух"],["set1","2","Сет 1"],["letter","3","Вопросы к письму"],["set2","4","Сет 2"],["translation","5","Перевод"],["set3","6","Сет 3"],["photos","7","Сравнение фото"],["sets45","8","Сеты 4 и 5"],["test","9","Тест по чтению"],["mini","10","Мини-тест"]];
const NS="clases-online:dasha-2026-12-24";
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
function renderSet(i, grouped=false){
 const set=D.sets[i-1],tab=TABS.find(x=>x[0]===(grouped?"sets45":"set"+i)), anyAudio=set.audio||set.clips.some(Boolean);
 const audioFull=set.audio?`<audio controls preload="none" src="${esc(set.audio)}" aria-label="Аудиозапись сета ${i}"></audio>`:"";
 let html=grouped?`<div class="card"><h3 lang="es">Entrevista ${i}. ${esc(set.title)}</h3><p class="note">5 вопросов · до 40 секунд на каждый ответ</p></div>`:head(tab[1],`Entrevista ${i}. ${set.title}`,"5 вопросов · до 40 секунд на каждый ответ · цель — 5/5");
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
 return grouped?html:wrap("set"+i,tab[1],html);
}

function renderReading(){
 let html=head("1","Lectura en voz alta — Tarea 1","Фонетическое чтение · цифры, ударение, интонация");
 html+=`<div class="card"><p lang="es">Imagine que quiere leerle este texto a su amigo. Tiene un minuto y medio para leerlo en silencio y prepararse. Tendrá no más de un minuto y medio para leerlo en voz alta.</p><div class="reading" lang="es"><h3>${esc(D.reading.title)}</h3>${D.reading.text.split("\n").map(p=>`<p>${esc(p)}</p>`).join("")}</div><div class="tms">${timer(90,"Подготовка")}${timer(90,"Чтение вслух")}</div><details><summary>Числительные — проверь себя после чтения</summary><p lang="es">10 — diez · 200 — doscientas (palabras) · 3 — tres · 365 — trescientos sesenta y cinco · 15 — quince · 2026 — dos mil veintiséis.</p></details><div class="bar"><span class="note">Замечания по произношению</span></div>${area("readingnote","Ошибки при чтении",3,"Ошибка → исправление")}${checkBox("readingdone","Прочитала текст и разобрала ошибки")}</div>`;
 return wrap("reading","1",html);
}
function renderLetter(){
 let html=head("3","Correo electrónico — Tarea 37","8 ситуаций · по 3 вопроса · всего 24 вопроса");
 html+=`<div class="card callout"><p lang="es">Lee cada fragmento del correo de tu amigo español y formula tres preguntas sobre el tema indicado. Escribe preguntas directas, distintas entre sí y completas.</p>${accents()}<div class="bar"><span class="sc" id="lettercount">0/24</span><span class="note">Вопросов сформулировано</span></div></div>`;
 D.letters.forEach(([title,stim,topic,model],i)=>{
  html+=`<div class="card"><h3 lang="es">${i+1}. ${esc(title)}</h3><div class="tip" lang="es">…${esc(stim)}<p style="margin-top:10px"><strong>Haz tres preguntas sobre ${esc(topic)}.</strong></p></div><div class="letter-answers">${[0,1,2].map(j=>`<label class="row"><span class="i">${j+1}</span><input lang="es" type="text" data-k="letter${i+1}q${j+1}" aria-label="Ситуация ${i+1}, вопрос ${j+1}" placeholder="¿…?"></label>`).join("")}</div><details><summary>Возможные вопросы — после своей попытки</summary><ol lang="es">${model.map(m=>`<li>${esc(m)}</li>`).join("")}</ol><p class="note">Другие грамматически правильные вопросы по теме также принимаются.</p></details>${checkBox("letter"+(i+1)+"ok","Все три вопроса проверены")}</div>`;
 });
 return wrap("letter","3",html);
}
function renderTranslation(){
 let html=head("5","Traducción — Los tiempos del pasado","4 связные ситуации · pretérito indefinido, imperfecto, perfecto compuesto, pluscuamperfecto");
 html+=`<div class="card callout"><p lang="es">Traduce las siguientes situaciones al español prestando especial atención al uso de los tiempos del pasado.</p><p class="note">Переводи весь рассказ, сохраняя логику событий. Ключ — один возможный вариант, а не единственно правильный ответ.</p>${accents()}<div class="bar"><span class="sc" id="trscore">0/4</span><span class="note">Ситуаций проверено без ошибок</span></div></div>`;
 D.translation.forEach((r,i)=>{
  const k="tr"+(i+1);
  html+=`<div class="card"><h3>${i+1}. ${esc(r.title)}</h3><p>${esc(r.ru)}</p>${area(k,"Перевод ситуации "+(i+1),8,"Tu traducción…")}<details><summary>Возможный перевод — после своей попытки</summary><p lang="es">${esc(r.es)}</p></details>${checkBox(k+"ok","Перевод проверен, ошибок нет")}</div>`;
 });
 return wrap("translation","5",html);
}
function renderPhotos(){
 let html=head("7","Comparación de fotografías — Tarea 4","Три варианта · 2:30 подготовка · 3:00 ответ · 12–15 фраз");
 html+=`<div class="card"><p lang="es">Imagina que estás preparando un proyecto con tu amigo. Has encontrado dos fotografías para ilustrarlo, pero no puedes enviárselas por motivos técnicos. Deja un mensaje de voz a tu amigo en el que:</p><ol lang="es"><li>describas brevemente las fotografías y expliques por qué son adecuadas para el proyecto;</li><li>señales las diferencias entre las fotografías;</li><li>menciones las ventajas y desventajas de las dos opciones presentadas;</li><li>expreses tu opinión sobre el tema del proyecto y la justifiques.</li></ol><details><summary>Apoyo lingüístico</summary><p lang="es">He encontrado dos imágenes que podrían ilustrar nuestro proyecto.<br>En la primera imagen se puede observar…<br>Mientras que…, en cambio…<br>La diferencia fundamental radica en…<br>Una de las principales ventajas consiste en…<br>El principal inconveniente es que…<br>Personalmente, me inclinaría por…<br>Esto se debe principalmente a que…</p></details></div>`;
 D.photos.forEach((p,i)=>{
  html+=`<div class="card" id="photo-${i+1}"><h3 lang="es">Proyecto ${i+1}. ${esc(p.title)}</h3><div class="tms">${timer(150,"Подготовка · 2 мин 30 сек")}${timer(180,"Ответ · 3 мин")}</div><div class="ph2">${p.alt.map((a,j)=>`<figure><div class="photo-grid" style="background-position:${j*100}% ${i*50}%" role="img" aria-label="${esc(a)}"></div><figcaption>Foto ${j+1}</figcaption></figure>`).join("")}</div><p lang="es"><strong>${esc(p.op)}</strong></p><details><summary>План ответа</summary><ol lang="es"><li>Descripción, elección y contraste.</li><li>Una ventaja de cada opción.</li><li>Una desventaja de cada opción.</li><li>Opinión personal justificada.</li></ol></details>${area("photo"+(i+1)+"note",`Заметки к сравнению ${i+1}`,4,"Ключевые слова или работа над ошибками")}${checkBox("photo"+(i+1)+"ok","Монолог выполнен и проверен")}</div>`;
 });
 return wrap("photos","7",html);
}
function renderTest(){
 let html=head("9","Тест по чтению · B2","Формат ЕГЭ · задания 12–18 · один правильный ответ из четырёх");
 html+=`<div class="card"><p lang="es">Lee el texto y elige la opción correcta (1, 2, 3 o 4).</p><div class="reading" lang="es"><h3>${esc(D.testTitle)}</h3>${D.testText.split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("")}</div></div><div class="card"><h3>Tareas 12–18</h3><div class="quiz">${QZ.map((q,i)=>`<fieldset class="quizitem"><legend lang="es">${i+12}. ${esc(q.q)}</legend>${q.a.map((a,j)=>`<label class="quizoption" lang="es"><input type="radio" name="test${i}" data-k="test${i}" value="${j}"><span>${j+1}) ${esc(a)}</span></label>`).join("")}<div class="fb" id="testfb${i}" role="status"></div></fieldset>`).join("")}</div><div class="bar"><button class="pri" data-test="check">Проверить</button><button data-test="key">Ключ с объяснениями</button><span id="testscore" class="sc" aria-live="polite"></span></div></div><div class="card"><h3>Trabajo sobre los errores</h3>${area("reflection","Работа над ошибками",4,"Запиши, что нужно повторить…")}</div>`;
 return wrap("test","9",html);
}
function renderMini(){
 let html=head("10","Mini-test · Gramática y léxico",`${MINI.length} заданий по темам 1–2 · один правильный вариант в каждом`);
 html+=`<div class="card"><div class="tms">${timer(25*60,"Время на мини-тест")}</div><div class="quiz">${MINI.map((item,i)=>`<div class="row"><span class="i">${i+1}</span><div><label lang="es" for="mini${i}">${esc(item.q)}</label><select id="mini${i}" data-k="mini${i}" aria-label="Мини-тест, вопрос ${i+1}"><option value="">Выбери вариант</option>${item.a.map((a,j)=>`<option value="${j}">${esc(a)}</option>`).join("")}</select><div class="fb" id="minifb${i}" role="status"></div></div></div>`).join("")}</div><div class="bar"><button class="pri" data-mini="check">Проверить</button><button data-mini="key">Ключ</button><span id="miniscore" class="sc" aria-live="polite"></span></div></div>`;
 html+=`<div class="card"><h3>Итоги урока</h3><p>Запиши формы и выражения, которые нужно ещё раз повторить.</p>${area("miniReflection","Итоговая рефлексия",4,"Mi objetivo…")}</div>`;
 return wrap("mini","10",html);
}

main.innerHTML=[renderReading(),renderSet(1),renderLetter(),renderSet(2),renderTranslation(),renderSet(3),renderPhotos(),wrap("sets45","8",head("8","Entrevistas 4 y 5","10 вопросов · 40 секунд на каждый ответ")+renderSet(4,true)+renderSet(5,true)),renderTest(),renderMini()].join("");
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
  else if(el.type==='radio')el.checked=String(val(el.dataset.k))===el.value;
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
 const tr=D.translation.filter((_,i)=>st["tr"+(i+1)+"ok"]).length;$("#trscore").textContent=`${tr}/4`;
 const letterCount=D.letters.reduce((sum,_,i)=>sum+[0,1,2].filter(j=>String(val(`letter${i+1}q${j+1}`)).trim()).length,0);$("#lettercount").textContent=`${letterCount}/24`;
 const n=QZ.filter((q,i)=>val("test"+i)===String(q.ok)).length;
 $('#total').textContent=`Интервью: ${total}/25 · чтение: ${st.testChecked?n:"—"}/${QZ.length} · мини-тест: ${st.miniChecked?MINI.filter((q,i)=>val("mini"+i)===String(q.ok)).length:"—"}/${MINI.length}`;
}
function quizMark(reveal=false){
 let n=0;QZ.forEach((q,i)=>{
  const ans=val("test"+i),ok=ans===String(q.ok),f=$('#testfb'+i);if(ok)n++;
  if(reveal){f.className=ok?"fb ok":"fb al";f.textContent=`Ключ: ${q.ok+1}) ${q.a[q.ok]} — ${q.h}`;}
  else{f.className=ok?"fb ok":"fb bad";f.textContent=ok?"✓ Верно":ans===""?"Не отвечено":"✗ Неверно. Перечитай текст и попробуй ещё раз";}
 });$('#testscore').textContent=`${n}/${QZ.length}`;st.testChecked=true;save();update();
}
function clearQuizFeedback(){st.testChecked=false;$('#test .quiz .fb').forEach(el=>{el.textContent="";el.className="fb";});$('#testscore').textContent="";}
function miniMark(reveal=false){
 let n=0;MINI.forEach((q,i)=>{
  const ans=val("mini"+i),ok=ans===String(q.ok),f=$('#minifb'+i);if(ok)n++;
  if(reveal){f.className=ok?"fb ok":"fb al";f.textContent=`Ключ: ${q.a[q.ok]} — ${q.h}`;}
  else{f.className=ok?"fb ok":"fb bad";f.textContent=ok?"✓ Верно":ans===""?"Не отвечено":"✗ Проверь правило и попробуй ещё раз";}
 });$('#miniscore').textContent=`${n}/${MINI.length}`;st.miniChecked=true;save();update();
}
function clearMiniFeedback(){st.miniChecked=false;$('#mini .quiz .fb').forEach(el=>{el.textContent="";el.className="fb";});$('#miniscore').textContent="";}

document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset?.k;if(!k||el.type==='checkbox'||el.type==='radio'||el.tagName==='SELECT')return;st[k]=el.value;save();update();
});
document.addEventListener('change',e=>{
 const el=e.target,k=el.dataset?.k;if(!k)return;st[k]=el.type==='checkbox'?el.checked:el.value;
 if(/^test\d+$/.test(k))clearQuizFeedback();if(/^mini\d+$/.test(k))clearMiniFeedback();save();update();
});
document.addEventListener("focusin",e=>{if(e.target.matches("textarea:not([readonly]),input[type=text]"))lastText=e.target;});
document.addEventListener("pointerdown",e=>{if(e.target.closest("[data-accent]"))e.preventDefault();});
document.addEventListener("click",e=>{
 const a=e.target.closest("[data-accent]");if(a){
  if(!lastText||!lastText.closest(".v")?.classList.contains("on"))lastText=a.closest(".v")?.querySelector("textarea");
  if(lastText){lastText.focus();const p=lastText.selectionStart??lastText.value.length,q=lastText.selectionEnd??p;lastText.setRangeText(a.dataset.accent,p,q,"end");lastText.dispatchEvent(new Event("input",{bubbles:true}));}return;
 }
 const b=e.target.closest("[data-test]");if(b)quizMark(b.dataset.test==="key");
 const m=e.target.closest("[data-mini]");if(m)miniMark(m.dataset.mini==="key");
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
 const lines=["Даша · 24.12.2026 · ответы",""];
 function setReport(s){
  const set=D.sets[s-1],score=set.questions.filter((_,i)=>val(`s${s}q${i+1}score`)==="1").length;
  lines.push(`Сет ${s}. ${set.title} — ${score}/5`);
  set.questions.forEach((q,i)=>{const k=`s${s}q${i+1}`;lines.push(` ${i+1}) ${q.q} — балл: ${val(k+"score")||"—"}${val(k+"repeat")?"; повторено":""}${val(k+"note")?"; "+val(k+"note"):""}`);});
 }
 TABS.forEach(([id,n,title])=>{
  lines.push(n+". "+title);
  if(id==="reading")lines.push(val("readingdone")?"✓ Выполнено":"—",val("readingnote")||"");
  else if(id==="sets45"){setReport(4);setReport(5);}
  else if(id.startsWith("set"))setReport(Number(id.slice(3)));
  else if(id==="translation")D.translation.forEach((r,i)=>lines.push(`${i+1}. ${r.title}\n${val("tr"+(i+1))||"—"}${val("tr"+(i+1)+"ok")?" ✓":""}`));
  else if(id==="letter")D.letters.forEach((r,i)=>{lines.push(`${i+1}. ${r[0]}`);[1,2,3].forEach(j=>lines.push(`  ${j}) ${val(`letter${i+1}q${j}`)||"—"}`));});
  else if(id==="photos")D.photos.forEach((p,i)=>lines.push(`${i+1}. ${p.title}: ${val("photo"+(i+1)+"ok")?"✓ выполнено":"—"}\n${val("photo"+(i+1)+"note")||"—"}`));
  else if(id==="test"){
   const score=QZ.filter((q,i)=>val("test"+i)===String(q.ok)).length;
   lines.push(st.testChecked?`Результат: ${score}/${QZ.length}`:"Тест ещё не проверен");
   QZ.forEach((q,i)=>{const ans=val("test"+i);lines.push(` ${i+12}) ${ans===""?"—":`${Number(ans)+1}) ${q.a[Number(ans)]}`}${st.testChecked&&ans!==""?(ans===String(q.ok)?" ✓":" ✗"):""}`);});
   lines.push("Работа над ошибками: "+(val("reflection")||"—"));
  }else if(id==="mini"){lines.push(st.miniChecked?`Результат: ${MINI.filter((q,i)=>val("mini"+i)===String(q.ok)).length}/${MINI.length}`:"Тест ещё не проверен");MINI.forEach((q,i)=>{const a=val("mini"+i);lines.push(`${i+1}) ${q.q} — ${a===""?"—":q.a[Number(a)]}${st.miniChecked&&a!==""?(a===String(q.ok)?" ✓":" ✗"):""}`);});lines.push(val("miniReflection")||"");}lines.push("");
 });
 return lines.join("\n");
}
async function copyReport(){
 const txt=$('#sendtxt');try{await navigator.clipboard.writeText(txt.value);$('#sendmsg').textContent="Ответы скопированы. Вставь их в чат с преподавателем.";}catch{txt.focus();txt.select();$('#sendmsg').textContent="Текст выделен. Скопируй его и отправь преподавателю.";}
}
function openReport(){$('#sendbox').hidden=false;$('#sendtxt').value=report();copyReport();}
$('#sendbtn').addEventListener("click",openReport);$('#copy2').addEventListener("click",copyReport);$('#close-send').addEventListener("click",()=>$('#sendbox').hidden=true);
$('#reset').addEventListener("click",()=>{if(!confirm("Удалить все ответы только этого урока на этом устройстве?"))return;st={};save();restore();clearQuizFeedback();clearMiniFeedback();$(".tm").forEach(t=>t.resetTimer());save();update();});
restore();if(st.testChecked)quizMark(false);else update();if(st.miniChecked)miniMark(false);route();
})();
