(() => {
"use strict";
const D=window.LESSON_DATA;
const QZ=D.quiz;
const TABS=[["reading","1","Чтение вслух"],["set1","2","Сет 1"],["letter","3","Вопросы к письму"],["set2","4","Сет 2"],["translation","5","Перевод"],["set3","6","Сет 3"],["photos","7","Сравнение фото"],["sets45","8","Сеты 4 и 5"],["test","9","Мини-тест"]];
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
 let html=head("9","Comprensión lectora · B2","Формат ЕГЭ · задания 12–18 · один правильный ответ из четырёх");
 html+=`<div class="card"><p lang="es">Lee el texto y elige la opción correcta (1, 2, 3 o 4).</p><div class="reading" lang="es"><h3>${esc(D.testTitle)}</h3>${D.testText.split("\n\n").map(p=>`<p>${esc(p)}</p>`).join("")}</div></div><div class="card"><h3>Tareas 12–18</h3><div class="quiz">${QZ.map((q,i)=>`<fieldset class="quizitem"><legend lang="es">${i+12}. ${esc(q.q)}</legend>${q.a.map((a,j)=>`<label class="quizoption" lang="es"><input type="radio" name="test${i}" data-k="test${i}" value="${j}"><span>${j+1}) ${esc(a)}</span></label>`).join("")}<div class="fb" id="testfb${i}" role="status"></div></fieldset>`).join("")}</div><div class="bar"><button class="pri" data-test="check">Проверить</button><button data-test="key">Ключ с объяснениями</button><span id="testscore" class="sc" aria-live="polite"></span></div></div><div class="card"><h3>Trabajo sobre los errores</h3>${area("reflection","Работа над ошибками",4,"Запиши, что нужно повторить…")}</div>`;
 return wrap("test","9",html);
}
main.innerHTML=[renderReading(),renderSet(1),renderLetter(),renderSet(2),renderTranslation(),renderSet(3),renderPhotos(),wrap("sets45","8",head("8","Entrevistas 4 y 5","10 вопросов · 40 секунд на каждый ответ")+renderSet(4,true)+renderSet(5,true)),renderTest()].join("");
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
 $('#total').textContent=`Интервью: ${total}/25 · тест: ${st.testChecked?n:"—"}/${QZ.length}`;
}
function quizMark(reveal=false){
 let n=0;QZ.forEach((q,i)=>{
  const ans=val("test"+i),ok=ans===String(q.ok),f=$('#testfb'+i);if(ok)n++;
  if(reveal){f.className=ok?"fb ok":"fb al";f.textContent=`Ключ: ${q.ok+1}) ${q.a[q.ok]} — ${q.h}`;}
  else{f.className=ok?"fb ok":"fb bad";f.textContent=ok?"✓ Верно":ans===""?"Не отвечено":"✗ Неверно. Перечитай текст и попробуй ещё раз";}
 });$('#testscore').textContent=`${n}/${QZ.length}`;st.testChecked=true;save();update();
}
function clearQuizFeedback(){st.testChecked=false;$$('.quiz .fb').forEach(el=>{el.textContent="";el.className="fb";});$('#testscore').textContent="";}
document.addEventListener('input',e=>{
 const el=e.target,k=el.dataset?.k;if(!k||el.type==='checkbox'||el.type==='radio'||el.tagName==='SELECT')return;st[k]=el.value;save();update();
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
