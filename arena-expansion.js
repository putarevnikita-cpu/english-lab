
const ARENA_NEW_FACTIONS={machine:{title:'Механика',icon:'⚙',color:'#96d7eb'},moon:{title:'Лунные',icon:'☾',color:'#c7b3ff'},flame:{title:'Искра',icon:'♨',color:'#ffc38d'}};
const ARENA_NEW_UNITS={
piston:{name:'Piston',ru:'Пистон',class:'Механик',f:'machine',tier:1,cost:2,atk:2,hp:3,skill:'Разгон',desc:'После каждой своей атаки, если выжил, получает +1 к атаке до конца боя.'},
brass:{name:'Brass',ru:'Брасс',class:'Бронник',f:'machine',tier:2,cost:3,atk:2,hp:6,skill:'Броневой заслон',desc:'Страж. Первое попадание по нему наносит на 2 урона меньше.'},
cog:{name:'Cog',ru:'Ког',class:'Инженер',f:'machine',tier:2,cost:3,atk:3,hp:4,skill:'Сборка',desc:'В начале боя даёт всем другим союзникам Механики +2 здоровья.'},
meridian:{name:'Meridian',ru:'Меридиан',class:'Кузнец времени',f:'machine',tier:3,cost:4,atk:4,hp:5,skill:'Синхронизация',desc:'В начале боя получает +1/+1 за каждого другого союзника Механики.'},
lune:{name:'Lune',ru:'Люн',class:'Лунная целительница',f:'moon',tier:1,cost:2,atk:2,hp:3,skill:'Лунный свет',desc:'Перед своей атакой восстанавливает себе до 2 здоровья.'},
sable:{name:'Sable',ru:'Сейбл',class:'Ночной охотник',f:'moon',tier:2,cost:3,atk:4,hp:3,skill:'Сильная цель',desc:'Атакует противника с наибольшей атакой, если нет стражей.'},
selene:{name:'Selene',ru:'Селена',class:'Проводник',f:'moon',tier:2,cost:3,atk:2,hp:5,skill:'Лунный луч',desc:'В начале боя даёт ближайшему союзнику справа +3 атаки.'},
orbit:{name:'Orbit',ru:'Орбит',class:'Астролог',f:'moon',tier:3,cost:4,atk:3,hp:6,skill:'Лунный круг',desc:'В начале боя все другие Лунные союзники получают +1/+1.'},
cinder:{name:'Cinder',ru:'Синдер',class:'Пламенный разведчик',f:'flame',tier:1,cost:2,atk:2,hp:2,skill:'Вспышка',desc:'Первая собственная атака наносит на 3 урона больше.'},
flare:{name:'Flare',ru:'Флэр',class:'Хранитель искр',f:'flame',tier:2,cost:3,atk:3,hp:4,skill:'Вдохновение',desc:'Когда союзник покидает поле, получает +2 атаки до конца боя.'},
phoenix:{name:'Aurelia',ru:'Аурелия',class:'Огненная птица',f:'flame',tier:3,cost:4,atk:4,hp:4,skill:'Новая искра',desc:'Один раз за бой возвращается с 2 здоровьем после поражения.'},
sol:{name:'Sol',ru:'Сол',class:'Солнечный наставник',f:'flame',tier:3,cost:4,atk:3,hp:6,skill:'Солнечный круг',desc:'В начале боя даёт другим союзникам Искры +1 атаки и +2 здоровья.'}
};
const ARENA_SPELLS={
vital:{name:'Кристалл жизни',en:'Vital Crystal',icon:'♥',kind:'word',cost:1,desc:'Выбранный герой: +4 здоровья.'},
blade:{name:'Фраза силы',en:'Phrase of Power',icon:'⚡',kind:'grammar',cost:1,desc:'Выбранный герой: +4 атаки.'},
balance:{name:'Руна равновесия',en:'Balance Rune',icon:'✦',kind:'grammar',cost:1,desc:'Выбранный герой: +2 атаки и +2 здоровья.'},
ward:{name:'Щит знания',en:'Knowledge Ward',icon:'⬡',kind:'word',cost:1,desc:'Постоянный щит: первое попадание в каждом бою −2 урона. До 2 уровней; затем +2 здоровья.'},
focus:{name:'Синтаксический импульс',en:'Syntax Pulse',icon:'➶',kind:'grammar',cost:1,desc:'Постоянно: первая собственная атака в каждом бою +2 урона. До 2 уровней; затем +2 атаки.'},
regen:{name:'Родник памяти',en:'Memory Spring',icon:'✿',kind:'word',cost:1,desc:'Постоянная регенерация: +1 здоровья перед своей атакой. До 2 уровней; затем +2 здоровья.'},
neighbor:{name:'Звенья предложения',en:'Linked Clauses',icon:'↔',kind:'grammar',cost:2,desc:'Выбранный герой и непосредственные соседи: +1/+1.'},
faction:{name:'Общий язык',en:'Common Tongue',icon:'◈',kind:'word',cost:2,desc:'Выбранный герой +1/+1; другие союзники его фракции +2 здоровья.'},
teamAtk:{name:'Хор слов',en:'Chorus of Words',icon:'♪',kind:'grammar',cost:2,desc:'Вся команда получает +1 атаки.'},
teamHp:{name:'Нить поддержки',en:'Thread of Aid',icon:'∞',kind:'word',cost:2,desc:'Вся команда получает +1 здоровья.'},
mentor:{name:'Руна наставника',en:'Mentor Rune',icon:'◇',kind:'grammar',cost:1,desc:'Выбранный герой +1/+1; союзник справа (если есть) +2 атаки.'},
fortify:{name:'Общее убежище',en:'Shared Shelter',icon:'⌂',kind:'word',cost:1,desc:'Выбранный герой +2 здоровья; другой союзник с самым низким здоровьем +2 здоровья.'},
prism:{name:'Призма знаний',en:'Prism of Knowledge',icon:'✧',kind:'mixed',cost:2,desc:'Выбранный герой +3 атаки и +3 здоровья. В случайном задании — грамматика или лексика; типы чередуются.'}
};
function arenaExpandInit(){
 Object.assign(AUTO_FACTIONS,ARENA_NEW_FACTIONS);Object.assign(AUTO_UNITS,ARENA_NEW_UNITS);
 let oldPortrait=autoPortrait;autoPortrait=function(k){if(!Object.hasOwn(ARENA_NEW_UNITS,k))return oldPortrait(k);return arenaNewPortrait(k)};
}
function arenaPerks(u){return {ward:Math.min(2,Math.max(0,Number(u.perks?.ward)||0)),focus:Math.min(2,Math.max(0,Number(u.perks?.focus)||0)),regen:Math.min(2,Math.max(0,Number(u.perks?.regen)||0))}}
function arenaPerkText(u){let p=arenaPerks(u),s=[];if(p.ward)s.push('⬡ Щит '+p.ward+' (−'+2*p.ward+' первого урона)');if(p.focus)s.push('➶ Импульс '+p.focus+' (+'+2*p.focus+' к первой атаке)');if(p.regen)s.push('✿ Реген '+p.regen+' (+'+p.regen+' HP перед атакой)');return s}
function arenaPerkBadges(u){let a=arenaPerkText(u);return a.length?`<div class="arena-perks">${a.map(x=>`<small>${ce(x)}</small>`).join('')}</div>`:''}
function arenaSpellOffers(m){
 let keys=Object.keys(ARENA_SPELLS);m.spells=courseShuffle(keys.filter(k=>ARENA_SPELLS[k].kind==='grammar')).slice(0,2).concat(courseShuffle(keys.filter(k=>ARENA_SPELLS[k].kind==='word')).slice(0,2));m.spells=courseShuffle(m.spells.concat('prism')).map(id=>({id,used:false}));m.spellRound=m.round
}
function arenaEnsureSpells(m){if(!Array.isArray(m.spells)||m.spellRound!==m.round){arenaSpellOffers(m);save()}else if(!m.spells.some(o=>o.id==='prism')){m.spells.push({id:'prism',used:false});save()}}
function arenaCanTask(m,kind){return kind==='mixed'?m.grammar.length>0||m.words.length>0:kind==='grammar'?m.grammar.length>0:m.words.length>0}
function arenaMixedKind(m){if(m.grammar.length&&m.words.length)return m.lastMixedKind==='grammar'?'word':m.lastMixedKind==='word'?'grammar':Math.random()<.5?'grammar':'word';return m.grammar.length?'grammar':m.words.length?'word':null}
function arenaSpellPanel(m){
 arenaEnsureSpells(m);let u=autoSelected(m),locked=!!m.pending||!!m.feedback;
 return `<div class="auto-panel arena-spell-panel"><div class="auto-line"><h3>✦ Магазин заклинаний</h3><span class="auto-chip">5 на раунд</span></div><p>Выбери персонажа и заклинание. Реши задание на английском: один заряд тренировки и указанная цена в монетах при успехе. Эффект сохраняется до конца кампании. При ошибке монеты не списываются, но попытка и тренировка расходуются.</p>${u?`<small>Цель: <b>${ce(AUTO_UNITS[u.key].name)}</b> · ${ce(AUTO_FACTIONS[AUTO_UNITS[u.key].f].title)}</small>`:'<small>Сначала найми героя.</small>'}<div class="arena-spell-grid">${m.spells.map(o=>{let s=ARENA_SPELLS[o.id];if(!s)return '';let can=!o.used&&u&&!locked&&m.training>0&&m.coins>=s.cost&&arenaCanTask(m,s.kind);return `<button class="arena-spell ${s.kind}" onclick="arenaCastSpell('${o.id}')" ${can?'':'disabled'}><span class="arena-spell-icon">${s.icon}</span><span class="arena-spell-meta">${s.kind==='mixed'?'СМЕШАННОЕ':s.kind==='grammar'?'ГРАММАТИКА':'СЛОВАРЬ'} · ● ${s.cost}</span><b>${ce(s.name)}</b><small>${ce(s.en)}</small><p>${ce(s.desc)}</p><small>${o.used?'✓ Попытка использована':m.coins<s.cost?'Мало монет':m.training===0?'Нет тренировок':'Активировать →'}</small></button>`}).join('')}</div></div>`
}
function arenaCastSpell(id){
 let m=autoMatch(),u=m&&autoSelected(m),s=ARENA_SPELLS[id];if(!autoCanPrep(m)||!u||!s||m.training<1||m.coins<s.cost)return;arenaEnsureSpells(m);
 if(!m.spells.some(o=>o.id===id&&!o.used))return;autoEnsureRulePool(m);let kind=s.kind==='mixed'?arenaMixedKind(m):s.kind,q=kind&&autoPick(m,kind);if(!q){autoNotice='Нет заданий этого типа в выбранном наборе.';autoRender();return}
 if(s.kind==='mixed'){m.lastMixedKind=kind;if(kind==='word'&&q.options.length)q.typed=false}m.pending={uid:u.uid,kind,q,spell:id};autoNotice='';autoPersistRender();document.getElementById('auto-task')?.scrollIntoView?.({block:'nearest',behavior:'smooth'})
}
function arenaConsumeSpell(m,p,ok){let s=ARENA_SPELLS[p.spell];if(!s)return;let o=m.spells?.find(x=>x.id===p.spell);if(o)o.used=true;if(ok){m.coins-=s.cost;m.spellsCast=(Number(m.spellsCast)||0)+1}}
function arenaApplySpell(m,u,id){
 let before={atk:u.atk,hp:u.hp},s=ARENA_SPELLS[id],i=m.team.indexOf(u),effect='';
 let buff=(v,a,h)=>{if(v){v.atk+=a;v.hp+=h}};
 if(id==='vital')buff(u,0,4);
 else if(id==='blade')buff(u,4,0);
 else if(id==='balance')buff(u,2,2);
 else if(id==='prism')buff(u,3,3);
 else if(['ward','focus','regen'].includes(id)){let p=arenaPerks(u);if(p[id]<2){p[id]++;u.perks=p;effect=arenaPerkText(u).join(' · ')}else{buff(u,id==='focus'?2:0,id==='focus'?0:2);effect='Максимальный уровень эффекта уже достигнут: применён бонус характеристик.'}}
 else if(id==='neighbor'){let list=[m.team[i-1],u,m.team[i+1]].filter(Boolean);list.forEach(v=>buff(v,1,1));effect='Усилено героев: '+list.length}
 else if(id==='faction'){buff(u,1,1);let list=m.team.filter(v=>v!==u&&AUTO_UNITS[v.key].f===AUTO_UNITS[u.key].f);list.forEach(v=>buff(v,0,2));effect='Кроме выбранного героя усилено союзников фракции: '+list.length}
 else if(id==='teamAtk'){m.team.forEach(v=>buff(v,1,0));effect='Все '+m.team.length+' героев получили +1 атаки.'}
 else if(id==='teamHp'){m.team.forEach(v=>buff(v,0,1));effect='Все '+m.team.length+' героев получили +1 здоровья.'}
 else if(id==='mentor'){buff(u,1,1);let v=m.team[i+1];if(v){buff(v,2,0);effect=AUTO_UNITS[v.key].name+' получил +2 атаки.'}}
 else if(id==='fortify'){buff(u,0,2);let v=m.team.filter(x=>x!==u).sort((a,b)=>a.hp-b.hp)[0];if(v){buff(v,0,2);effect=AUTO_UNITS[v.key].name+' получил +2 здоровья.'}}
 return {atk:u.atk-before.atk,hp:u.hp-before.hp,rank:false,effect:effect||s.desc}
}
function arenaSpellTaskTitle(p){return p.spell&&ARENA_SPELLS[p.spell]?ce(ARENA_SPELLS[p.spell].name)+' · '+ce(ARENA_SPELLS[p.spell].desc):p.kind==='grammar'?'+2 ⚡ / +1 ♥':'+1 ⚡ / +2 ♥'}
function arenaSpellFeedback(f){let s=ARENA_SPELLS[f.spell];return s?`<div class="arena-spell-result"><b>${s.icon} ${ce(s.name)}${f.ok?' активировано':' не активировано'}</b><p>${f.ok?ce(f.bonus.effect||s.desc)+' · Потрачено '+s.cost+' монет.':'Монеты сохранены; попытка использована.'}</p></div>`:''}
function arenaBattlePerks(u){let p=arenaPerks(u);return {wardLeft:p.ward*2,focusPower:p.focus*2,regenPower:p.regen,skin:u.key==='golem'||u.key==='brass'}}
function arenaStartSkill(u,arr,i,messages){
 let k=u.key,c=AUTO_UNITS[k],same=arr.filter(x=>x!==u&&AUTO_UNITS[x.key].f===c.f);
 if(k==='cog'&&same.length){same.forEach(x=>autoTempBuff(x,0,2));messages.push(c.name+' укрепляет Механику')}
 if(k==='meridian'&&same.length){autoTempBuff(u,same.length,same.length);messages.push(c.name+' синхронизируется +'+same.length+'/'+same.length)}
 if(k==='selene'&&arr[i+1]){autoTempBuff(arr[i+1],3,0);messages.push(c.name+' усиливает '+AUTO_UNITS[arr[i+1].key].name)}
 if(k==='orbit'&&same.length){same.forEach(x=>autoTempBuff(x,1,1));messages.push(c.name+' усиливает Лунных')}
 if(k==='sol'&&same.length){same.forEach(x=>autoTempBuff(x,1,2));messages.push(c.name+' усиливает Искру')}
}
function arenaReduceDamage(u,n){if(u.wardLeft>0&&n>0){n=Math.max(0,n-u.wardLeft);u.wardLeft=0}return n}
function arenaBeforeStrike(a){let heal=Math.min(a.maxHp-a.hp,(a.regenPower||0)+(a.key==='lune'?2:0));if(heal>0){a.hp+=heal;return AUTO_UNITS[a.key].name+' восстанавливает '+heal+' HP. '}return ''}
function arenaPower(a){return a.first?((a.key==='fox'?2:a.key==='cinder'?3:0)+(a.focusPower||0)):0}
function arenaAfterStrike(a){if(a.key==='piston'&&a.hp>0){a.atk++;return AUTO_UNITS[a.key].name+' разгоняется: +1 атаки. '}return ''}
function arenaNewPortrait(key){
 let c=ARENA_NEW_UNITS[key],f=ARENA_NEW_FACTIONS[c.f],parts={
 piston:'<rect x="20" y="17" width="60" height="47" rx="14" fill="#658aa5" stroke="#cef2ff"/><path d="M28 17V7h18v10M54 17V7h18v10" fill="none" stroke="#9ee8ff" stroke-width="4"/><rect x="29" y="30" width="42" height="19" rx="8" fill="#233449"/><path d="M37 40h8m10 0h8" stroke="#b9f0e4" stroke-width="4"/><path d="M20 65h60l10 20H10Z" fill="#3c617c"/>',
 brass:'<path d="M15 26 50 5 85 26 76 63 50 81 24 63Z" fill="#ac8a63" stroke="#f5d29e" stroke-width="2"/><path d="M25 30 50 15 75 30 67 58 50 69 33 58Z" fill="#415665"/><path d="M32 37h36l-5 10H37Z" fill="#c2f6ff"/><path d="M50 49v17" stroke="#e8c68c" stroke-width="3"/>',
 cog:'<path d="M18 36 24 26 24 16 38 10 46 17 54 17 62 10 76 16 76 26 82 36 76 45 78 58 65 67 50 64 35 67 22 58 24 45Z" fill="#7bb5c0" stroke="#dcf8fc" stroke-width="2"/><circle cx="50" cy="38" r="17" fill="#2d4561"/><circle cx="50" cy="38" r="9" fill="#f5d69b"/><path d="M20 72 50 62 80 72 87 86H13Z" fill="#3a667a"/>',
 meridian:'<path d="M25 80 32 54 68 54 75 80Z" fill="#4b6889"/><path d="M22 29 50 8 78 29 71 60 29 60Z" fill="#b1c5db" stroke="#effaff"/><circle cx="50" cy="36" r="17" fill="#2d4962" stroke="#9fdcf6" stroke-width="2"/><path d="M50 21v15l11 7" stroke="#fff0a7" fill="none" stroke-width="3"/><path d="m50 4 8 11-8 8-8-8Z" fill="#c9f4fa"/>',
 lune:'<path d="M20 87 28 50 72 50 80 87Z" fill="#7a639f"/><path d="M28 22Q50 0 72 22L70 52 50 65 30 52Z" fill="#baa7d9" stroke="#efe5ff"/><path d="M37 28h26L61 48 50 54 39 48Z" fill="#e7c5bc"/><path d="M40 37h6m8 0h6M46 48h8" stroke="#50425d" stroke-width="2"/><path d="M50 5A13 13 0 1 0 64 20 11 11 0 0 1 50 5Z" fill="#ffe9b9"/>',
 sable:'<path d="M14 80 32 49 68 49 86 80Z" fill="#534569"/><path d="M18 12 36 26 64 26 82 12 77 47 65 64 35 64 23 47Z" fill="#827293" stroke="#dfd2f9" stroke-width="2"/><path d="M30 39 45 44 50 55 55 44 70 39 61 58H39Z" fill="#d7c3bd"/><path d="m34 38 10 4m12 0 10-4" stroke="#f8e3b2" stroke-width="3"/><circle cx="75" cy="10" r="6" fill="#f5dfb5"/>',
 selene:'<path d="M18 87 27 50 73 50 82 87Z" fill="#6752a1"/><path d="M25 26Q50 0 75 26L67 59 33 59Z" fill="#c4b6e9" stroke="#f0e7ff"/><path d="M37 27 63 27 63 49 50 59 37 49Z" fill="#e2c2b4"/><path d="M38 37h7m10 0h7" stroke="#5d466a" stroke-width="2"/><path d="M50 6 57 19 50 30 43 19Z" fill="#eaffff"/><circle cx="80" cy="41" r="10" fill="#b1d7ff" opacity=".8"/>',
 orbit:'<path d="M15 85 30 51 70 51 85 85Z" fill="#605b9e"/><circle cx="50" cy="36" r="25" fill="#9789c9" stroke="#eaddff" stroke-width="2"/><circle cx="50" cy="36" r="15" fill="#3b345e"/><path d="M11 36q39-30 78 0-39 30-78 0Z" stroke="#cce4ff" stroke-width="2" fill="none"/><circle cx="75" cy="27" r="5" fill="#ffe7ad"/><path d="M50 24v24m-12-12h24" stroke="#e7ddff" stroke-width="2"/>',
 cinder:'<path d="M20 82 33 50 67 50 80 82Z" fill="#89556a"/><path d="M27 40 39 20 44 5 53 21 63 8 73 38 63 58 37 58Z" fill="#ec976a" stroke="#ffe3ad"/><path d="M36 34h28L61 52 50 61 39 52Z" fill="#f6d5b3"/><path d="M39 42h7m8 0h7M45 53h10" stroke="#70404a" stroke-width="2"/>',
 flare:'<path d="M14 83 27 52 73 52 86 83Z" fill="#9d5860"/><path d="M20 26 38 16 50 0 62 16 80 26 72 58 28 58Z" fill="#e9a46e" stroke="#ffecb9"/><path d="M33 28h34l-3 23-14 11-14-11Z" fill="#583a57"/><path d="M40 39h7m6 0h7" stroke="#ffe7a1" stroke-width="3"/><path d="M50 11 57 24 50 33 43 24Z" fill="#ffe6ad"/>',
 phoenix:'<path d="M7 21 31 36 28 12 45 36 55 36 72 12 69 36 93 21 83 60 60 69 50 85 40 69 17 60Z" fill="#da7974" stroke="#ffd7a6" stroke-width="2"/><path d="M34 45 50 20 66 45 61 62 50 69 39 62Z" fill="#ffca81" stroke="#ffe8b4"/><path d="M40 45h5m10 0h5" stroke="#6e3b54" stroke-width="3"/><path d="m50 47-6 9 6 5 6-5Z" fill="#a84c46"/>',
 sol:'<path d="M16 85 30 53 70 53 84 85Z" fill="#a15f6c"/><circle cx="50" cy="37" r="27" fill="#e7a46f" stroke="#fff0ba" stroke-width="2"/><path d="M50 0v12M50 62v13M13 37h10m54 0h10M25 12l8 9m34 34 8 9M75 12l-8 9M33 55l-8 9" stroke="#ffdf9a" stroke-width="3"/><path d="M35 26h30l-4 24-11 8-11-8Z" fill="#67435b"/><path d="M40 37h7m6 0h7" stroke="#ffedb5" stroke-width="3"/>'
 };
 return `<svg class="auto-portrait" viewBox="0 0 100 88" aria-hidden="true"><rect width="100" height="88" rx="10" fill="#142036"/><circle cx="50" cy="40" r="35" fill="${f.color}" opacity=".12"/><circle cx="50" cy="40" r="30" stroke="${f.color}" opacity=".27" fill="none" stroke-dasharray="2 4"/>${parts[key]}</svg>`
}

function arenaRuleQuestionHtml(m,p,q,c){
 let chosen=q.choice,canSwitch=q.gap,modeHtml=canSwitch?`<div class="course-row"><button class="${q.typed?'':'active'}" onclick="autoMode(false)">Варианты</button><button class="${q.typed?'active':''}" onclick="autoMode(true)">Клавиатура</button></div>`:'';
 let inputs=q.typed?`<label for="auto-answer">Впиши недостающее слово или выражение</label><input id="auto-answer" maxlength="160" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Ответ" value="${ce(q.input)}" oninput="autoInput(this.value)">`:`<div class="choices" role="group" aria-label="Варианты ответа">${q.options.map((opt,i)=>`<button class="${chosen===i?'active':''}" aria-pressed="${chosen===i}" onclick="autoChoice(${i})">${ce(opt)}</button>`).join('')}</div>`;
 return `<section class="card auto-question" id="auto-task"><div class="auto-question-kicker">ТРЕНИРОВКА · ${ce(c.name)} · ${arenaSpellTaskTitle(p)}</div><h2>${q.gap?'Заполни пропуск':'Выбери верный вариант'}</h2><div class="arena-rule"><span class="auto-eyebrow">ПРАВИЛО · ${ce(m.level)}</span><h3>${ce(q.title)}</h3><p>${ce(q.rule)}</p></div><div class="arena-rule-task"><span class="auto-eyebrow">ЗАДАНИЕ</span><h3>${ce(q.prompt)}</h3></div>${modeHtml}${inputs}${q.hint?`<p class="game-hint">Пример правила: ${ce(q.lessonExample||q.explain)}</p>`:''}${autoNotice?`<p class="bad" role="status">${ce(autoNotice)}</p>`:''}<div class="course-row"><button class="primary" onclick="autoSubmit()">Проверить и усилить ✦</button><button onclick="autoClear()">Сбросить</button><button onclick="autoHint()" ${q.hint?'disabled':''}>💡 Пример</button><button onclick="autoSubmit(true)">Пропустить</button></div><small>Примени показанное правило. После ответа увидишь разбор.</small></section>`
}
