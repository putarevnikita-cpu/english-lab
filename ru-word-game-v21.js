/* English Lab v21: Russian-to-English recall and local sentence practice. */
const ELRU_MODE_NAMES={type:'Написать слово',choice:'Выбрать блок',letters:'Собрать из букв'};
function ELRUWordNorm(s){
 return String(s??'').normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/[-‐‑–]/g,' ').trim().replace(/[.!?;:]+$/,'').replace(/\s+/g,' ').trim()
}
function ELRUVariants(en){
 return [...new Set(String(en||'').split('/').map(x=>x.trim()).filter(x=>x&&/[a-z]/i.test(x)))];
}
function ELRURuAliases(ru){
 return [...new Set(String(ru||'').toLowerCase().replace(/ё/g,'е').replace(/\([^)]*\)/g,'').split(/[,;\/]/).map(s=>s.trim().replace(/\s+/g,' ').replace(/[.!?]+$/,'')).filter(s=>/[а-я]/.test(s)))];
}
function ELRUParts(w){
 return new Set((w?.definition||[]).map(d=>String(d.pos||'').toLowerCase().replace(/\.$/,'')).filter(Boolean))
}
function ELRUShared(a,b){return a.some(x=>b.includes(x))}
function ELRUCompatible(a,b){let p=ELRUParts(a),q=ELRUParts(b);return !p.size||!q.size||[...p].some(x=>q.has(x))}
function ELRUWords(){return playWords(true).filter(w=>ELRUVariants(w.en).length&&ELRURuAliases(w.ru).length)}
function ELRUPrepare(w,dict,deck){
 const target=ELRUVariants(w.en),keys=target.map(ELRUWordNorm),aliases=ELRURuAliases(w.ru),accepted=Object.create(null),related=new Set([...(w.related||[]),...(w.learningRelated||[])].map(ELRUWordNorm));
 for(const v of target)accepted[ELRUWordNorm(v)]={en:v,head:w.en,primary:true};
 // A translation may have more than one English equivalent. Accept an explicitly matching
 // Russian dictionary gloss with a compatible part of speech; exclude such words from options.
 for(const d of dict){
  if(d.en===w.en||!ELRUCompatible(w,d)||!ELRUShared(aliases,ELRURuAliases(d.ru)))continue;
  for(const v of ELRUVariants(d.en)){let k=ELRUWordNorm(v);if(k&&!Object.hasOwn(accepted,k))accepted[k]={en:v,head:d.en,primary:false}}
 }
 let distractors=[],seen=new Set(keys);
 function addFrom(list){
  for(const d of courseShuffle(list)){
   if(distractors.length>=3)break;
   let dVariants=ELRUVariants(d.en),v=dVariants[0],k=ELRUWordNorm(v),ar=ELRURuAliases(d.ru);
   if(!v||!ar.length||dVariants.some(x=>seen.has(ELRUWordNorm(x))||Object.hasOwn(accepted,ELRUWordNorm(x))||related.has(ELRUWordNorm(x)))||ELRUShared(aliases,ar))continue;
   seen.add(k);distractors.push(v)
  }
 }
 // Prefer distractors in the selected deck and same grammatical category.
 addFrom(deck.filter(d=>ELRUCompatible(w,d)));
 addFrom(dict.filter(d=>d.level===w.level&&ELRUCompatible(w,d)));
 addFrom(deck);addFrom(dict.filter(d=>d.level===w.level));addFrom(dict);
 let answer=target[0],chars=Array.from(answer),letterOrder=courseShuffle(chars.map((_,n)=>n)),lettersSupported=chars.length>=2&&chars.length<=26&&/^[a-zA-Z0-9 '\u2019-]+$/.test(answer);
 if(letterOrder.length>1&&letterOrder.map(n=>chars[n]).join('')===answer)letterOrder.push(letterOrder.shift());
 return {...w,word:w.en,answer,source:'Словарь · RU → EN',title:w.level||'Мои слова',accepted,options:courseShuffle([answer,...distractors]),chars,letterOrder,lettersSupported,letterChosen:[],input:'',feedback:null,sentence:'',sentenceMessage:'',sentenceResult:null,sentenceCounted:false}
}
function ELRUStart(){
 // Vocabulary task: grammar selection is just the level, as in the other word games.
 if(playConfig.source==='grammar'){playConfig.source='level';playConfig.lesson='all'}
 const deck=ELRUWords();
 if(!deck.length){
  playNotice=playConfig.source==='review'&&!playWords().length?'В этой папке пока нет слов, которые пора повторить.':'В выбранном наборе нет слов с русским переводом. Выбери другой набор или добавь перевод к своим словам.';
  playDraw();return
 }
 let dict=lexAll().filter(w=>ELRUVariants(w.en).length&&ELRURuAliases(w.ru).length);
 let items=ELRUPickItems(deck,playConfig.count);
 if(!items.length){playNotice='В выбранном наборе нет подходящих слов с переводом.';playDraw();return}
 let mode=playState().ruWordMode;
 if(!Object.hasOwn(ELRU_MODE_NAMES,mode))mode='type';
 playNotice='';playSession={kind:'ruword',items,deck,dictionary:dict,reviewing:playConfig.source==='review',index:0,correct:0,checked:0,manual:0,missed:[],finished:false,wordMode:mode};
 window.scrollTo?.(0,0);playRound()
}
function ELRUCurrent(){
 let s=playSession,q=playItem();return s?.kind==='ruword'&&!s.finished&&q?{s,q}:null
}
function ELRUMode(){
 let x=ELRUCurrent();if(!x)return 'type';
 let {s,q}=x;
 if(s.wordMode==='letters'&&!q.lettersSupported)return 'type';
 if(s.wordMode==='choice'&&q.options.length<2)return 'type';
 return Object.hasOwn(ELRU_MODE_NAMES,s.wordMode)?s.wordMode:'type'
}
function ELRUSetMode(mode){
 let x=ELRUCurrent();if(!x||x.q.feedback||!Object.hasOwn(ELRU_MODE_NAMES,mode)||mode==='letters'&&!x.q.lettersSupported||mode==='choice'&&x.q.options.length<2)return;
 x.s.wordMode=mode;playState().ruWordMode=mode;save();playRound()
}
function ELRUInput(value){let x=ELRUCurrent();if(x&&!x.q.feedback)x.q.input=String(value).slice(0,140)}
function ELRULetter(n){
 let x=ELRUCurrent();if(!x||x.q.feedback||!x.q.lettersSupported||!x.q.letterOrder.includes(n)||x.q.letterChosen.includes(n))return;
 x.q.letterChosen.push(n);playRound()
}
function ELRUUndo(n){let x=ELRUCurrent();if(!x||x.q.feedback||n<0||n>=x.q.letterChosen.length)return;x.q.letterChosen.splice(n,1);playRound()}
function ELRUClear(){let x=ELRUCurrent();if(!x||x.q.feedback)return;x.q.letterChosen=[];playRound()}
function ELRUChoice(n){let x=ELRUCurrent();if(!x||x.q.feedback||ELRUMode()!=='choice'||!Number.isInteger(n)||!x.q.options[n])return;ELRUCheck(x.q.options[n])}
function ELRUCheck(value){
 let x=ELRUCurrent();if(!x||x.q.feedback)return;
 let {s,q}=x,mode=ELRUMode(),answer=typeof value==='string'?value:mode==='letters'?q.letterChosen.map(n=>q.chars[n]).join(''):q.input;
 if(!String(answer||'').trim()){
  let msg=document.getElementById('el-ruword-empty');if(msg)msg.textContent='Введи или собери ответ.';return
 }
 let k=ELRUWordNorm(answer),hit=Object.hasOwn(q.accepted,k)?q.accepted[k]:null,ok=!!hit&&(mode!=='letters'||q.letterChosen.length===q.chars.length);
 q.feedback={ok,answer:String(answer).trim(),skipped:false,accepted:ok?hit:null,mode};
 if(s.reviewing&&ok&&hit.primary)ELWordReviewAdvance(q.word);
 playRecord(true,ok,q);playRound()
}
function ELRUSkip(){
 let x=ELRUCurrent();if(!x||x.q.feedback)return;
 let {s,q}=x;q.feedback={ok:false,answer:'',skipped:true,accepted:null,mode:ELRUMode()};
 s.checked++;s.missed.push(q);playWordMiss(q);playRound()
}
function ELRUPracticeWord(q){
 let hit=q.feedback?.accepted;return hit?.primary?q.en:hit?.head||q.en
}
function ELRUSentenceInput(value){
 let x=ELRUCurrent();if(!x?.q.feedback)return;
 x.q.sentence=String(value).slice(0,1800);x.q.sentenceMessage='';x.q.sentenceResult=null;
 let msg=document.getElementById('el-ruword-sentence-msg');if(msg){msg.textContent='';msg.className=''}
}
function ELRUSentenceCheck(){
 let x=ELRUCurrent();if(!x?.q.feedback)return;
 let {s,q}=x,target=ELRUPracticeWord(q),err=ELKnownSentenceError(target,q.sentence);
 q.sentenceResult=!err;q.sentenceMessage=err||'✓ Слово или его форма найдены. Грамматика и смысл автоматически не оцениваются.';
 if(!err&&!q.sentenceCounted){q.sentenceCounted=true;s.manual++}
 let local=playState();if(!local.ruPractice||typeof local.ruPractice!=='object'||Array.isArray(local.ruPractice))local.ruPractice={};
 if(q.sentence.trim()){
  local.ruPractice['w:'+lexKey(target)]={word:target,sentence:q.sentence.trim(),containsWord:!err,updated:new Date().toISOString()};
  let entries=Object.entries(local.ruPractice);if(entries.length>500)local.ruPractice=Object.fromEntries(entries.sort((a,b)=>String(b[1]?.updated).localeCompare(String(a[1]?.updated))).slice(0,500));
  save()
 }
 let msg=document.getElementById('el-ruword-sentence-msg');if(msg){msg.textContent=q.sentenceMessage;msg.className=err?'bad':'good'}
}
function ELRUConfirmKnown(){
 const current=ELRUCurrent();
 if(!current?.q.feedback?.ok||current.s.reviewing)return;
 const {q}=current,target=ELRUPracticeWord(q);
 if(lexKnown(target))return;
 ELRUSentenceCheck();
 if(q.sentenceResult!==true){document.getElementById('el-ruword-sentence')?.focus();return}
 const key=lexKey(target);
 state.words[key]={...state.words[key],known:true,updated:new Date().toISOString()};
 ELStudyTrack(target,'learned','Русский → English · Знаю',lexEntry(target).level);
 playRound();
}
function ELRUPracticeHtml(s,q){
 let target=ELRUPracticeWord(q),w=lexEntry(target),examples=(w.examples?.length?w.examples:q.examples)||[],f=q.feedback;
 let examplesLabel=w.wnExamples?.length||w.wikExamples?.length?'Примеры из словаря':w.custom?'Примеры из моей карточки':'Учебные примеры';
 const mark=f.ok&&!s.reviewing&&!lexKnown(target);
 const status=s.reviewing?ELWordReviewBadge(q.word):ELWordReviewBadge(target);
 return '<div class="course-feedback" style="margin-top:16px"><div class="course-eyebrow">ДОПОЛНИТЕЛЬНАЯ ТРЕНИРОВКА</div><h3>Напиши предложение со словом <span lang="en">'+ce(target)+'</span></h3><p><small>Тренировка остаётся в приложении.'+(mark?' Для отметки «Знаю» составь предложение с этим словом.':'')+'</small></p><label for="el-ruword-sentence">Твоё предложение (EN)</label><textarea id="el-ruword-sentence" rows="3" maxlength="1800" lang="en" placeholder="Write your own sentence…" oninput="ELRUSentenceInput(this.value)">'+ce(q.sentence||'')+'</textarea><p class="'+(q.sentenceResult===true?'good':q.sentenceResult===false?'bad':'')+'" id="el-ruword-sentence-msg" role="status" aria-live="polite">'+ce(q.sentenceMessage||'')+'</p><div class="course-row"><button onclick="ELRUSentenceCheck()">Проверить наличие слова</button>'+(mark?'<button onclick="ELRUConfirmKnown()">Знаю · поставить в повторение</button>':'')+'</div>'+(status||'')+(examples.length?'<details style="margin-top:12px"><summary>'+examplesLabel+' · для сравнения</summary>'+examples.slice(0,3).map(e=>'<p lang="en">'+ce(e)+'</p>').join('')+'</details>':'')+'<div class="course-row" style="margin-top:14px"><button class="primary" onclick="playNext()">'+(s.index+1===s.items.length?'Результат':'Следующее слово →')+'</button></div></div>'
}
function ELRUFeedbackHtml(s,q){
 let f=q.feedback;
 const reviewMessage=s.reviewing&&f.ok&&!f.accepted?.primary?'<p><small>Интервал меняется после ответа словом из карточки.</small></p>':'';
 let label=f.skipped?'Пропущено':f.ok?(f.accepted?.primary?'✓ Верно!':'✓ Подходит по словарю'):'Не совпадает с переводом в словаре';
 return '<div class="course-feedback '+(f.ok?'game-feedback-good':'game-feedback-bad')+'"><b class="'+(f.ok?'good':'bad')+'">'+label+'</b>'+(f.answer?'<p>Твой ответ: <b lang="en">'+ce(f.answer)+'</b></p>':'')+'<p>Слово в карточке: <b lang="en">'+ce(q.en)+'</b></p>'+(f.ok&&!f.accepted?.primary?'<p><small>Твой вариант также соответствует русскому переводу в базе.</small></p>':'')+'<p><small>'+ce(q.ru)+'</small></p>'+reviewMessage+'<div class="course-row"><button onclick="ELRUSpeak()">🔊 Произнести слово</button><button onclick="playSaveTarget()">＋ В мои слова</button></div><small>Проверка по словарю. Возможны и другие правильные переводы, которых нет в базе.</small></div>'+ELRUPracticeHtml(s,q)
}
function ELRUSpeak(){let x=ELRUCurrent();if(x?.q.feedback)speak(ELRUVariants(ELRUPracticeWord(x.q))[0]||x.q.en)}
function ELRURound(s){
 let q=playItem();if(!q){playFinish();return}
 if(!q.options){
  q=ELRUPrepare(q,s.dictionary,s.deck);
  s.items[s.index]=q;
  ELRURecordShown(q.word);
 }
 let mode=ELRUMode(),f=q.feedback,part=typeof ELPosLabels==='function'?ELPosLabels(q):'',modes=Object.entries(ELRU_MODE_NAMES).map(([k,name])=>'<button class="'+(mode===k?'active':'')+'" aria-pressed="'+(mode===k)+'" onclick="ELRUSetMode(\''+k+'\')" '+(f||k==='letters'&&!q.lettersSupported||k==='choice'&&q.options.length<2?'disabled':'')+'>'+name+'</button>').join('');
 let inputs='';
 if(mode==='type')inputs='<form id="el-ruword-form" onsubmit="event.preventDefault();ELRUCheck()"><label for="el-ruword-answer">Английское слово или выражение</label><input id="el-ruword-answer" type="text" lang="en" maxlength="140" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the English word…" value="'+ce(q.input||'')+'" oninput="ELRUInput(this.value)" '+(f?'disabled':'')+'>'+(f?'':'<p><button type="submit" class="primary">Проверить слово</button></p>')+'</form>';
 if(mode==='choice')inputs='<div class="game-token-bank" aria-label="Варианты ответа">'+q.options.map((v,n)=>'<button class="game-token '+(f?(q.accepted[ELRUWordNorm(v)]?'course-correct':ELRUWordNorm(f.answer)===ELRUWordNorm(v)?'course-incorrect':''):'')+'" lang="en" onclick="ELRUChoice('+n+')" '+(f?'disabled':'')+'>'+ce(v)+'</button>').join('')+'</div>';
 if(mode==='letters')inputs='<div class="game-built" aria-label="Собранное слово">'+(q.letterChosen.length?q.letterChosen.map((n,j)=>'<button lang="en" class="game-token chosen" aria-label="'+ce(q.chars[n]===' '?'Пробел':q.chars[n])+'" onclick="ELRUUndo('+j+')" '+(f?'disabled':'')+'>'+ce(q.chars[n]===' '?'␣':q.chars[n])+'</button>').join(''):'<span class="game-placeholder">Выбирай буквы по порядку</span>')+'</div><div class="game-token-bank" aria-label="Доступные буквы">'+q.letterOrder.filter(n=>!q.letterChosen.includes(n)).map(n=>'<button class="game-token" lang="en" aria-label="'+ce(q.chars[n]===' '?'Пробел':q.chars[n])+'" onclick="ELRULetter('+n+')" '+(f?'disabled':'')+'>'+ce(q.chars[n]===' '?'␣':q.chars[n])+'</button>').join('')+'</div>'+(f?'':'<div class="course-row"><button onclick="ELRUClear()">Сбросить</button><button class="primary" onclick="ELRUCheck()">Проверить слово</button></div>');
 el(playHeader(s)+'<div class="card game-question"><div class="game-question-meta"><span class="pill">RU → EN</span><small>'+ce(q.title)+'</small></div><div class="game-prompt"><span class="course-eyebrow">ВСПОМНИ АНГЛИЙСКОЕ СЛОВО</span><h2 lang="ru">'+ce(q.ru)+'</h2>'+(part?'<p><small>'+ce(part)+'</small></p>':'')+'</div><div class="course-row" style="flex-wrap:wrap" aria-label="Способ ответа">'+modes+'</div>'+(!f?'<p class="game-help">'+(mode==='type'?'Введи словарную форму на английском.':mode==='choice'?'Выбери один английский вариант.':'Собери английское слово из доступных букв.')+'</p>':'')+inputs+(f?ELRUFeedbackHtml(s,q):'<p id="el-ruword-empty" class="bad" role="status"></p><button onclick="ELRUSkip()">Пропустить</button>')+'</div>')
}
