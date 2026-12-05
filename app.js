const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const svg=n=>`<svg class="ic"><use href="#i-${n}"/></svg>`,B=(s,i,x)=>{$(s).innerHTML=svg(i)+'<span>'+esc(x)+'</span>'};
const NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],S0=[40,45,50,55,59,64];
// i18n: добавьте L.uk / L.en и поменяйте lang
const L={"ru": {"title": "Универсальный тюнер", "all": "Все струны", "tn": "Тюнер", "nt": "Нота", "sm": "Подбор", "mn": "Опорная", "se": "Настройки", "nfz": "Зафиксировать", "nrs": "Продолжить", "nply": "Сыграть ноту", "nlast": "Последние ноты", "sv2": "Сохранить", "nclr": "Очистить историю", "nth": "Играйте любой звук — приложение покажет ближайшую ноту, частоту и отклонение в центах. Последние ноты сохраняются ниже, тап по ноте — прослушать.", "chrom": "Хроматический режим", "rstd": "Стандартный строй", "reset": "Сбросить", "cap": "Определить частоту", "ok": "Применить", "ivs": "Интервалы (полутоны)", "strn": "Струны (имя, Гц)", "sv": "Сохранить строй", "ln": "Режим при запуске", "lng": "Язык", "tnh": "Тапните струну — она станет целью и прозвучит. Без выбора цель определяется автоматически.", "smh": "Включите микрофон и сыграйте по одной ноте на другом инструменте. Нужно минимум 4–5 разных нот.", "mnh": "Выберите в ряду струн опорную, сыграйте её ноту на другом инструменте, нажмите «Определить».", "play": "Звук", "stop": "Стоп", "mic0": "Микрофон", "mic1": "Слушаю", "m_denied": "Доступ к микрофону запрещён. Разрешите его в настройках сайта.", "m_none": "Микрофон не найден.", "m_err": "Ошибка аудио: нужен HTTPS/localhost и поддержка браузера.", "m_on": "Играйте ноту…", "m_off": "Включите микрофон", "hz": "Гц", "hn_ok": "чистая нота", "hn_lo": "ниже ноты", "hn_hi": "выше ноты", "h_ok": "настроено", "h_lo": "ниже — подтяните", "h_hi": "выше — ослабьте", "std": "Стандартный", "tun": "Строй: {0}", "mst": "Определено: {0} Гц (≈ {1}, {2} ¢). Опорная струна: {3}", "mst0": "не выбрана", "cap_sel": "Сначала выберите опорную струну", "cap_go": "Слушаю… сыграйте ноту и держите звук", "mok_first": "Сначала определите частоту", "man": "Ручной ({0}…{1})", "sc0": "мажор", "sc1": "натуральный минор (Kurd)", "sc2": "дорийский", "sc3": "фригийский", "sc4": "лидийский", "sc5": "миксолидийский", "sc6": "гармонический минор", "sc7": "хиджаз", "sc8": "мажорная пентатоника", "sc9": "минорная пентатоника", "sl_stop": "Остановить", "sl_go": "Слушать ноты", "dev": "Инструмент в среднем {0} эталона на {1} ¢ (A4≈{2} Гц).", "dv_hi": "выше", "dv_lo": "ниже", "apa4": "Применить A4", "few": "Мало данных: нужно хотя бы 3–4 разные ноты.", "nomatch": "Ни одна известная гамма не подходит — возможно, часть нот определена ошибочно. Попробуйте «{0}» или режим «{1}».", "amb": "Вариантов несколько", "amb2": " — данных недостаточно для однозначного вывода, выберите подходящий. ", "best": "Наиболее вероятный вариант выделен. ", "modes": "Лады с одинаковым набором нот (например, D Kurd и F мажор) по звуку неотличимы — тонику определяете вы.", "ncnt": "{0}/{1} нот", "g_std": "Все интервалы стандартного строя сохранены — привычная аппликатура, вся гитара сдвинута на {0} полутонов. В гамме ({1}) {2} из 6 открытых струн.", "open": "Открытый {0}", "g_open": "Открытые струны образуют аккорд {0} (тоника, квинта, терция); все ноты принадлежат гамме — одним барре получается гармоничный аккомпанемент.", "sus": "{0} sus4 (как DADGAD)", "g_sus": "Тоника, квинта и кварта: подвешенное звучание без терции, подходит под мелодию в любой из ладовых вариаций гаммы.", "g_tail": " Макс. изменение струны: {0} полутонов{1}.", "g_th": " — возможно сильное изменение натяжения", "g_to": ", натяжение близко к обычному", "hear": "Слушать", "accept": "Принять", "reject": "Отклонить", "load": "Загрузить", "rename": "Переименовать", "del": "Удалить", "newname": "Новое название", "delq": "Удалить «{0}»?", "npf": "Сначала сыграйте звук", "ver": "Версия {0}", "upd": "Доступна новая версия — применится при выключении микрофона", "ivp_std": "Стандарт (E-A-D-G-B-E)", "ivp_4": "Квартовый", "ivp_5": "Квинтовый", "ivp_c": "Свой", "tnph": "Название", "a4h": "A4, Гц"}, "uk": {"title": "Універсальний тюнер", "all": "Усі струни", "tn": "Тюнер", "nt": "Нота", "sm": "Підбір", "mn": "Опорна", "se": "Налаштування", "nfz": "Зафіксувати", "nrs": "Продовжити", "nply": "Зіграти ноту", "nlast": "Останні ноти", "sv2": "Зберегти", "nclr": "Очистити історію", "nth": "Грайте будь-який звук — застосунок покаже найближчу ноту, частоту та відхилення в центах. Останні ноти зберігаються нижче, дотик до ноти — прослухати.", "chrom": "Хроматичний режим", "rstd": "Стандартний стрій", "reset": "Скинути", "cap": "Визначити частоту", "ok": "Застосувати", "ivs": "Інтервали (півтони)", "strn": "Струни (назва, Гц)", "sv": "Зберегти стрій", "ln": "Режим під час запуску", "lng": "Мова", "tnh": "Торкніться струни — вона стане ціллю й прозвучить. Без вибору ціль визначається автоматично.", "smh": "Увімкніть мікрофон і зіграйте по одній ноті на іншому інструменті. Потрібно щонайменше 4–5 різних нот.", "mnh": "Виберіть у ряду струн опорну, зіграйте її ноту на іншому інструменті, натисніть «Визначити».", "play": "Звук", "stop": "Стоп", "mic0": "Мікрофон", "mic1": "Слухаю", "m_denied": "Доступ до мікрофона заборонено. Дозвольте його в налаштуваннях сайту.", "m_none": "Мікрофон не знайдено.", "m_err": "Помилка аудіо: потрібен HTTPS/localhost і підтримка браузером.", "m_on": "Грайте ноту…", "m_off": "Увімкніть мікрофон", "hz": "Гц", "hn_ok": "чиста нота", "hn_lo": "нижче ноти", "hn_hi": "вище ноти", "h_ok": "налаштовано", "h_lo": "нижче — підтягніть", "h_hi": "вище — послабте", "std": "Стандартний", "tun": "Стрій: {0}", "mst": "Визначено: {0} Гц (≈ {1}, {2} ¢). Опорна струна: {3}", "mst0": "не вибрано", "cap_sel": "Спершу виберіть опорну струну", "cap_go": "Слухаю… зіграйте ноту й тримайте звук", "mok_first": "Спершу визначте частоту", "man": "Ручний ({0}…{1})", "sc0": "мажор", "sc1": "натуральний мінор (Kurd)", "sc2": "дорійський", "sc3": "фрігійський", "sc4": "лідійський", "sc5": "міксолідійський", "sc6": "гармонійний мінор", "sc7": "хіджаз", "sc8": "мажорна пентатоніка", "sc9": "мінорна пентатоніка", "sl_stop": "Зупинити", "sl_go": "Слухати ноти", "dev": "Інструмент у середньому {0} за еталон на {1} ¢ (A4≈{2} Гц).", "dv_hi": "вище", "dv_lo": "нижче", "apa4": "Застосувати A4", "few": "Замало даних: потрібно хоча б 3–4 різні ноти.", "nomatch": "Жодна відома гама не підходить — можливо, частину нот визначено помилково. Спробуйте «{0}» або режим «{1}».", "amb": "Варіантів кілька", "amb2": " — даних недостатньо для однозначного висновку, виберіть відповідний. ", "best": "Найімовірніший варіант виділено. ", "modes": "Лади з однаковим набором нот (наприклад, D Kurd і F мажор) на слух не відрізнити — тоніку визначаєте ви.", "ncnt": "{0}/{1} нот", "g_std": "Усі інтервали стандартного строю збережено — звична аплікатура, вся гітара зсунута на {0} півтонів. У гамі ({1}) {2} із 6 відкритих струн.", "open": "Відкритий {0}", "g_open": "Відкриті струни утворюють акорд {0} (тоніка, квінта, терція); усі ноти належать гамі — одним баре виходить гармонійний акомпанемент.", "sus": "{0} sus4 (як DADGAD)", "g_sus": "Тоніка, квінта й кварта: підвішене звучання без терції, підходить під мелодію в будь-якому ладовому варіанті гами.", "g_tail": " Макс. зміна струни: {0} півтонів{1}.", "g_th": " — можлива сильна зміна натягу", "g_to": ", натяг близький до звичайного", "hear": "Слухати", "accept": "Прийняти", "reject": "Відхилити", "load": "Завантажити", "rename": "Перейменувати", "del": "Видалити", "newname": "Нова назва", "delq": "Видалити «{0}»?", "npf": "Спершу зіграйте звук", "ver": "Версія {0}", "upd": "Доступна нова версія — застосується після вимкнення мікрофона", "ivp_std": "Стандарт (E-A-D-G-B-E)", "ivp_4": "Квартовий", "ivp_5": "Квінтовий", "ivp_c": "Власний", "tnph": "Назва", "a4h": "A4, Гц"}, "en": {"title": "Universal Tuner", "all": "All strings", "tn": "Tuner", "nt": "Note", "sm": "Match", "mn": "Anchor", "se": "Settings", "nfz": "Freeze", "nrs": "Resume", "nply": "Play note", "nlast": "Recent notes", "sv2": "Save", "nclr": "Clear history", "nth": "Play any sound — the app shows the nearest note, frequency and deviation in cents. Recent notes are kept below; tap a note to hear it.", "chrom": "Chromatic mode", "rstd": "Standard tuning", "reset": "Reset", "cap": "Detect frequency", "ok": "Apply", "ivs": "Intervals (semitones)", "strn": "Strings (name, Hz)", "sv": "Save tuning", "ln": "Startup mode", "lng": "Language", "tnh": "Tap a string to make it the target and hear it. With no string selected the target is detected automatically.", "smh": "Turn on the microphone and play single notes on another instrument. At least 4–5 different notes are needed.", "mnh": "Pick the anchor string in the row, play its note on another instrument, then press “Detect”.", "play": "Tone", "stop": "Stop", "mic0": "Mic", "mic1": "Listening", "m_denied": "Microphone access denied. Allow it in the site settings.", "m_none": "No microphone found.", "m_err": "Audio error: HTTPS/localhost and browser support are required.", "m_on": "Play a note…", "m_off": "Turn on the microphone", "hz": "Hz", "hn_ok": "in tune", "hn_lo": "flat", "hn_hi": "sharp", "h_ok": "in tune", "h_lo": "flat — tighten", "h_hi": "sharp — loosen", "std": "Standard", "tun": "Tuning: {0}", "mst": "Detected: {0} Hz (≈ {1}, {2} ¢). Anchor string: {3}", "mst0": "not selected", "cap_sel": "Select the anchor string first", "cap_go": "Listening… play the note and hold it", "mok_first": "Detect the frequency first", "man": "Manual ({0}…{1})", "sc0": "major", "sc1": "natural minor (Kurd)", "sc2": "Dorian", "sc3": "Phrygian", "sc4": "Lydian", "sc5": "Mixolydian", "sc6": "harmonic minor", "sc7": "Hijaz", "sc8": "major pentatonic", "sc9": "minor pentatonic", "sl_stop": "Stop", "sl_go": "Listen for notes", "dev": "The instrument is on average {1} ¢ {0} the reference (A4≈{2} Hz).", "dv_hi": "above", "dv_lo": "below", "apa4": "Apply A4", "few": "Not enough data: at least 3–4 different notes are needed.", "nomatch": "No known scale fits — some notes may have been detected wrongly. Try “{0}” or the “{1}” mode.", "amb": "Several options", "amb2": " — not enough data for a definite conclusion, pick the one that fits. ", "best": "The most likely option is highlighted. ", "modes": "Modes that share the same notes (for example D Kurd and F major) sound identical — you decide the tonic.", "ncnt": "{0}/{1} notes", "g_std": "All standard-tuning intervals are kept — familiar fingering, the whole guitar shifted by {0} semitones. {2} of 6 open strings are in the scale ({1}).", "open": "Open {0}", "g_open": "The open strings form a {0} chord (root, fifth, third); every note belongs to the scale — a single barre gives a harmonious accompaniment.", "sus": "{0} sus4 (DADGAD-style)", "g_sus": "Root, fifth and fourth: a suspended sound without a third, fitting a melody in any mode of the scale.", "g_tail": " Max string change: {0} semitones{1}.", "g_th": " — possibly a large change in tension", "g_to": ", tension close to normal", "hear": "Listen", "accept": "Accept", "reject": "Reject", "load": "Load", "rename": "Rename", "del": "Delete", "newname": "New name", "delq": "Delete “{0}”?", "npf": "Play a sound first", "ver": "Version {0}", "upd": "A new version is available — it will apply when the microphone is turned off", "ivp_std": "Standard (E-A-D-G-B-E)", "ivp_4": "Fourths", "ivp_5": "Fifths", "ivp_c": "Custom", "tnph": "Name", "a4h": "A4, Hz"}};
const VER='1.5';let lang='ru';const t=(k,...a)=>(L[lang][k]??L.ru[k]??k).replace(/\{(\d)\}/g,(_,i)=>a[i]),tn=n=>n==='@std'?t('std'):n;
// ---------- состояние ----------
let D={};try{D=JSON.parse(localStorage.getItem('gt')||'{}')||{}}catch(e){D={}}
const okT=u=>u&&typeof u.n==='string'&&Array.isArray(u.s)&&u.s.length>0&&u.s.length<=12&&u.s.every(s=>s&&typeof s.n==='string'&&Number.isFinite(s.f)&&s.f>20&&s.f<2000&&(s.m==null||Number.isFinite(s.m)));
D={a4:Number.isFinite(D.a4)&&D.a4>=400&&D.a4<=480?D.a4:440,tunings:Array.isArray(D.tunings)?D.tunings.filter(okT):[],launch:['tuner','note','smart','manual'].includes(D.launch)?D.launch:'tuner',cur:okT(D.cur)?D.cur:null,lang:['ru','uk','en'].includes(D.lang)?D.lang:null};
const st={a4:D.a4||440,tunings:D.tunings||[],launch:D.launch||'tuner',cur:D.cur||null,sel:-1,chrom:false,cand:0};
const mf=m=>st.a4*2**((m-69)/12),mn=m=>NN[((m%12)+12)%12]+(Math.floor(m/12)-1),fix=u=>u.s.forEach(s=>{if(s.m!=null)s.f=mf(s.m)});
const stdT=()=>({n:'@std',s:S0.map(m=>({n:mn(m),f:mf(m),m}))});
if(!st.cur)st.cur=stdT();if(st.cur.n==='Стандартный')st.cur.n='@std';lang=D.lang||(/^uk/i.test(navigator.language)?'uk':/^ru/i.test(navigator.language)?'ru':'en');fix(st.cur);st.tunings.forEach(fix);
const save=()=>{try{localStorage.setItem('gt',JSON.stringify({lang:lang,a4:st.a4,tunings:st.tunings,launch:st.launch,cur:st.cur}))}catch(e){}};
const toast=s=>$('#msg').textContent=s,med=a=>[...a].sort((x,y)=>x-y)[a.length>>1];
// ---------- звук-генератор ----------
let ac,mg,an,stream,buf,timer,micOn=false,hold=null;
function AC(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=+$('#vol').value;mg.connect(ac.destination)}return ac}
let vo=null,sq=[];
function stopAll(){sq.forEach(clearTimeout);sq=[];if(vo){vo.stop();vo=null}if(hold){hold.stop();hold=null;rStr()}}
function voice(f,d){const c=AC();c.resume();if(vo){vo.stop();vo=null}const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,c.currentTime);g.gain.linearRampToValueAtTime(.8,c.currentTime+.03);o.connect(g);g.connect(mg);o.start();
 let done=false;const stop=()=>{if(done)return;done=true;g.gain.cancelScheduledValues(c.currentTime);g.gain.setTargetAtTime(0,c.currentTime,.02);o.stop(c.currentTime+.15)},v={stop,o};
 if(d){vo=v;setTimeout(()=>{stop();if(vo===v)vo=null},d*1000)}return v}
// один голос за раз: новый звук мгновенно (с коротким затуханием) глушит предыдущий
function tone(f,d){stopAll();return voice(f,d)}
const seq=fs=>{stopAll();fs.forEach((f,i)=>sq.push(setTimeout(()=>voice(f,.9),i*600)))};
$('#vol').oninput=e=>{if(mg)mg.gain.value=+e.target.value};
$('#all').onclick=()=>seq(st.cur.s.map(s=>s.f));
$('#play').onclick=()=>{if(hold){hold.stop();hold=null}else{if(st.sel<0)st.sel=0;hold=tone(st.cur.s[st.sel].f)}rStr()};
// ---------- детектор высоты тона (YIN) ----------
function amp(b,fs,f){let c=0,s=0;const w=2*Math.PI*f/fs,n=b.length;for(let i=0;i<n;i+=2){const h=.5-.5*Math.cos(2*Math.PI*i/n),x=b[i]*h;c+=x*Math.cos(w*i);s+=x*Math.sin(w*i)}return Math.hypot(c,s)}
// автоопределение струны: кандидаты в узких окнах ±2.7 полутона; берём самую низкую, у которой в спектре есть реальный пик (отсекает ошибки на обертонах)
function pickStr(b,fs,T){const cs=[];for(let i=0;i<T.length;i++){const r=yin(b,fs,T[i].f/1.155,T[i].f*1.155);if(r&&r.c>.85){r.i=i;r.a=amp(b,fs,r.f);cs.push(r)}}
 const mx=Math.max(0,...cs.map(r=>r.a));return cs.find(r=>r.a>.05*mx&&r.a>2.5*Math.max(amp(b,fs,r.f*1.13),amp(b,fs,r.f*.87)))||null}
function yin(b,fs,lo,hi){lo=lo||55;hi=hi||1100;const W=b.length>>1,tmax=Math.min(W-1,Math.floor(fs/lo)),tmin=Math.max(2,Math.floor(fs/hi)),d=new Float32Array(tmax+2);
 for(let k=1;k<=tmax;k++){let s=0;for(let j=0;j<W;j+=2){const x=b[j]-b[j+k];s+=x*x}d[k]=s}
 let run=0;d[0]=1;for(let k=1;k<=tmax;k++){run+=d[k];d[k]=run?d[k]*k/run:1}
 let k=tmin;while(k<tmax){if(d[k]<.12){while(k+1<tmax&&d[k+1]<d[k])k++;break}k++}
 if(k>=tmax)return null;const a=d[k-1],c=d[k+1],m=d[k],den=a+c-2*m,sh=den?(a-c)/(2*den):0;return{f:fs/(k+sh),c:1-m}}
let frozen=false,fzF=0,nh=[],nAct=null,nPend=null,nCnt=0,lockI=-1,sm=0,curTab='tuner',hist=[],miss=0,cur={f:0,ok:false},lv=0,capt=null,listen=false,act=null,pend=null,cnt=0,notes={},pick=0,sg=[];
function tick(){an.getFloatTimeDomainData(buf);let r=0;for(let i=0;i<buf.length;i++)r+=buf[i]*buf[i];lv=Math.sqrt(r/buf.length);
 const fs=ac.sampleRate,T=st.cur.s;let y=null;
 if(lv>.006){
  if(curTab==='note')y=yin(buf,fs);
  else if(st.sel>=0){const f0=T[st.sel].f;y=yin(buf,fs,f0/1.5,f0*1.5)}
  else if(curTab!=='tuner'||st.chrom)y=yin(buf,fs);
  else if(lockI>=0){const f0=T[lockI].f;y=yin(buf,fs,f0/1.41,f0*1.41)}
  else y=pickStr(buf,fs,T);
  if(y&&y.i!=null&&y.c>.85)lockI=y.i}
 if(y&&y.c>.85){miss=0;hist.push(y.f);if(hist.length>7)hist.shift()}else if(++miss>4)hist=[];
 cur.ok=false;if(hist.length>=5){const m=med(hist);if(hist.filter(f=>Math.abs(1200*Math.log2(f/m))<25).length/hist.length>=.8){cur.f=sm&&Math.abs(1200*Math.log2(m/sm))<30?sm*Math.pow(m/sm,.4):m;sm=cur.f;cur.ok=true}}
 if(miss>8){cur.f=0;sm=0;lockI=-1}stable();if(!frozen)render()}
function stable(){if(curTab==='note')noteHist();if(!cur.ok){if(miss>8){act=null;pend=null;cnt=0}return}
 if(capt){capt.push(cur.f);if(capt.length>=8){st.cand=med(capt);capt=null;rMan()}}
 if(listen){const m=Math.round(69+12*Math.log2(cur.f/st.a4));if(m!==act){if(m===pend){if(++cnt>=6){act=m;addNote(m,1200*Math.log2(cur.f/mf(m)))}}else{pend=m;cnt=1}}}}
async function startMic(){try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw{name:'x'};AC();await ac.resume();
 stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
 const src=ac.createMediaStreamSource(stream);an=ac.createAnalyser();an.fftSize=8192;src.connect(an);buf=new Float32Array(8192);
 timer=setInterval(tick,50);micOn=true;toast(t('m_on'))}catch(e){micOn=false;toast(t(e.name==='NotAllowedError'?'m_denied':e.name==='NotFoundError'?'m_none':'m_err'))}rMic()}
function stopMic(){clearInterval(timer);stream&&stream.getTracks().forEach(x=>x.stop());stream=null;micOn=false;cur.f=0;rMic();render()}
$('#mic').onclick=()=>micOn?stopMic():startMic();
let wasOn=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){wasOn=micOn;if(micOn)stopMic();if(hold){hold.stop();hold=null;rStr()}return}ac&&ac.resume();if(wasOn){wasOn=false;startMic()}});
addEventListener('pagehide',()=>{if(micOn)stopMic()});
const rMic=()=>{B('#mic','mic',t(micOn?'mic1':'mic0'));$('#mic').className=micOn?'on':''};
// ---------- отрисовка тюнера ----------
function render(){const T=st.cur.s,f=cur.f,d=$('#disp');
 $('#qb').style.width=Math.min(100,lv*1500)+'%';$('#qb').className=cur.ok?'ok':'';
 if(!f){$('#note').textContent='–';$('#hz').textContent='– Hz';$('#hint').textContent=micOn?'':t('m_off');d.className='disp idle';$('#needle').style.left='50%';return}
 let tg;if(st.chrom||curTab==='note'){const m=Math.round(69+12*Math.log2(f/st.a4));tg={n:mn(m),f:mf(m)}}else if(st.sel>=0)tg=T[st.sel];else tg=lockI>=0&&T[lockI]?T[lockI]:T.reduce((a,b)=>Math.abs(Math.log(f/b.f))<Math.abs(Math.log(f/a.f))?b:a);
 const c=1200*Math.log2(f/tg.f),k=Math.abs(c)<=5?'g':c<0?'lo':'hi';d.className='disp '+k;
 $('#note').textContent=tg.n;$('#hz').textContent=f.toFixed(2)+' Hz → '+tg.f.toFixed(2)+' Hz';
 $('#hint').textContent=(c>0?'+':'')+c.toFixed(1)+' ¢  '+t(curTab==='note'?(k==='g'?'hn_ok':c<0?'hn_lo':'hn_hi'):(k==='g'?'h_ok':k==='lo'?'h_lo':'h_hi'));
 $('#needle').style.left=(50+Math.max(-50,Math.min(50,c)))+'%'}
function rStr(){const T=st.cur.s;$('#strs').innerHTML=T.map((s,i)=>`<button class="s ${st.sel===i?'on':''}" data-i="${i}">${esc(s.n)}<small>${T.length-i} · ${s.f.toFixed(1)}</small></button>`).join('');
 B('#play',hold?'stop':'play',t(hold?'stop':'play'));$('#chrom').className=st.chrom?'on':'';$('#a4l').textContent=$('#na4l').textContent='A4 = '+st.a4+' '+t('hz')}
$('#strs').onclick=e=>{const b=e.target.closest('.s');if(!b)return;const i=+b.dataset.i;st.sel=st.sel===i&&!hold?-1:i;if(hold)hold.o.frequency.setTargetAtTime(st.cur.s[i].f,ac.currentTime,.01);else if(st.sel>=0)tone(st.cur.s[i].f,1.2);rStr()};
function setA4(v){if(!(v>=400&&v<=480))return;st.a4=Math.round(v*10)/10;fix(st.cur);st.tunings.forEach(fix);save();rStr();rSet()}
$('#am').onclick=()=>setA4(st.a4-.5);$('#ap').onclick=()=>setA4(st.a4+.5);$('#a4').onchange=e=>setA4(+e.target.value);
$('#chrom').onclick=()=>{st.chrom=!st.chrom;rStr()};
const setT=(u,msg)=>{st.cur=u;st.sel=-1;if(hold){hold.stop();hold=null}save();rStr();rSet();toast(msg||t('tun',tn(u.n)))};
$('#rstd').onclick=()=>setT(stdT());
// ---------- ручной режим ----------
function rIv(v){$('#ivs').innerHTML=v.map((x,i)=>`<input class="iv" type="number" min="1" max="12" value="${x}" style="width:100%">`).join('');$$('.iv').forEach(e=>e.oninput=()=>$('#ivt').value='')}
rIv([5,5,5,4,5]);$('#ivt').onchange=e=>{if(e.target.value)rIv(e.target.value.split(',').map(Number))};
function rMan(){if(!st.cand){$('#mst').textContent='';return}const m=Math.round(69+12*Math.log2(st.cand/st.a4));$('#mst').textContent=t('mst',st.cand.toFixed(2),mn(m),(1200*Math.log2(st.cand/mf(m))).toFixed(0),st.sel>=0?st.cur.s.length-st.sel:t('mst0'))}
$('#cap').onclick=()=>{if(!micOn)return toast(t('m_off'));if(st.sel<0)return toast(t('cap_sel'));capt=[];st.cand=0;$('#mst').textContent=t('cap_go')};
$('#mok').onclick=()=>{if(!st.cand||st.sel<0)return toast(t('mok_first'));const iv=$$('.iv').map(x=>+x.value),off=[0];iv.forEach(v=>off.push(off[off.length-1]+v));
 const s=st.cur.s.map((_,i)=>{const f=st.cand*2**(((off[i]||0)-off[st.sel])/12);return{n:mn(Math.round(69+12*Math.log2(f/st.a4))),f}});s[st.sel].f=st.cand;setT({n:t('man',s[0].n,s[s.length-1].n),s})};
// ---------- интеллектуальный режим ----------
const SC=[['sc0',[0,2,4,5,7,9,11]],['sc1',[0,2,3,5,7,8,10]],['sc2',[0,2,3,5,7,9,10]],['sc3',[0,1,3,5,7,8,10]],['sc4',[0,2,4,6,7,9,11]],['sc5',[0,2,4,5,7,9,10]],['sc6',[0,2,3,5,7,8,11]],['sc7',[0,1,4,5,7,8,10]],['sc8',[0,2,4,7,9]],['sc9',[0,3,5,7,10]]];
function addNote(m,dev){const o=notes[m]||(notes[m]={n:0,d:0});o.n++;o.d+=dev;pick=0;analyze()}
$('#sl').onclick=()=>{if(!listen&&!micOn)return toast(t('m_off'));listen=!listen;rSm()};
$('#sr').onclick=()=>{notes={};pick=0;sg=[];act=pend=null;analyze()};
const rSm=()=>B('#sl',listen?'stop':'wave',t(listen?'sl_stop':'sl_go'));rSm();
function analyze(){const ks=Object.keys(notes).map(Number).sort((a,b)=>a-b),W=ks.reduce((a,k)=>a+notes[k].n,0),w=Array(12).fill(0);
 $('#chips').innerHTML=ks.map(k=>`<span class="chip">${mn(k)}×${notes[k].n}</span>`).join('');
 if(!W){$('#dev').innerHTML=$('#cands').innerHTML=$('#cards').innerHTML='';return}
 ks.forEach(k=>w[k%12]+=notes[k].n);const pcs=w.filter(x=>x).length,avg=ks.reduce((a,k)=>a+notes[k].d,0)/W;
 $('#dev').innerHTML=Math.abs(avg)>12?`<p class="why">${t('dev',t(avg>0?'dv_hi':'dv_lo'),Math.abs(avg).toFixed(0),(st.a4*2**(avg/1200)).toFixed(1))} <button data-a="a4" data-v="${(st.a4*2**(avg/1200)).toFixed(1)}">${t('apa4')}</button></p>`:'';
 if(pcs<3){$('#cands').innerHTML='<p class="why">'+t('few')+'</p>';$('#cards').innerHTML='';return}
 const res=[];for(let r=0;r<12;r++)SC.forEach(([nm,T])=>{const cov=T.reduce((a,i)=>a+w[(r+i)%12],0)/W;if(cov<.9)return;const fill=T.filter(i=>w[(r+i)%12]).length/T.length;res.push({r,nm:t(nm),T,fill,sc:cov*.5+fill*.3+w[r]/W*.2-T.length*.005})});
 res.sort((a,b)=>b.sc-a.sc);const top=res.slice(0,4);window.top_=top;
 if(!top.length){$('#cands').innerHTML='<p class="why">'+t('nomatch',t('reset'),t('mn'))+'</p>';$('#cards').innerHTML='';return}
 const amb=pcs<5||(top[1]&&top[0].sc-top[1].sc<.08);
 $('#cands').innerHTML=`<p class="why">${amb?'<b class="warn">'+t('amb')+'</b>'+t('amb2'):t('best')}${t('modes')}</p>`+top.map((x,i)=>`<button class="${i===pick?'on':''}" data-a="pk" data-k="${i}">${NN[x.r]} ${x.nm}<small> · ${t('ncnt',x.T.filter(i=>w[(x.r+i)%12]).length,x.T.length)}</small></button> `).join('');
 const x=top[pick];sg=sugg(x.r,x.T,NN[x.r]+' '+x.nm);rCards()}
function sugg(r,T,nm){const out=[],inS=m=>T.includes(((m-r)%12+12)%12);let bs=0,bc=-1;
 for(let s=-5;s<=6;s++){const c=S0.filter(m=>inS(m+s)).length;if(c>bc||(c===bc&&Math.abs(s)<Math.abs(bs))){bc=c;bs=s}}
 out.push({n:`${t('std')} ${bs>0?'+':''}${bs}`,m:S0.map(m=>m+bs),why:t('g_std',bs,nm,bc)});
 const f5=T.includes(7)?7:T[4%T.length],t3=T.includes(3)?3:T.includes(4)?4:T[1],f4=T.includes(5)?5:null,q=t3===3?'m':t3===4?'':'sus';
 const mk=(pat,n,why)=>{let prev=0,dv=0;const m=pat.map((iv,i)=>{const pc=(r+iv)%12;let b=null;for(let x=S0[i]-6;x<=S0[i]+6;x++)if(((x%12)+12)%12===pc&&(b===null||Math.abs(x-S0[i])<Math.abs(b-S0[i])))b=x;if(b<=prev)b+=12;prev=b;dv=Math.max(dv,Math.abs(b-S0[i]));return b});
  out.push({n,m,why:why+t('g_tail',dv,t(dv>5?'g_th':'g_to'))})};
 mk([0,f5,0,t3,f5,0],t('open',NN[r]+q),t('g_open',NN[r]+q));
 if(f4)mk([0,f5,0,f4,f5,0],t('sus',NN[r]),t('g_sus'));
 return out}
function rCards(){$('#cards').innerHTML=sg.map((u,i)=>`<div class="card"><b>${esc(u.n)}</b><div>${u.m.map(m=>mn(m)).join(' ')}</div><small>${u.m.map(m=>mf(m).toFixed(1)).join(' · ')} ${t('hz')}</small><p class="why">${esc(u.why)}</p><div class="row"><button data-a="hr" data-k="${i}">${svg('play')}<span>${t('hear')}</span></button><button class="pri" data-a="ok" data-k="${i}">${svg('check')}<span>${t('accept')}</span></button><button class="sq" data-a="no" data-k="${i}" aria-label="${t('reject')}">${svg('x')}</button></div></div>`).join('')}
$('#p-smart').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,k=+b.dataset.k;
 if(a==='a4')setA4(+b.dataset.v);else if(a==='pk'){pick=k;analyze()}
 else if(a==='hr')seq(sg[k].m.map(mf));else if(a==='no'){sg.splice(k,1);rCards()}
 else if(a==='ok'){const u=sg[k];setT({n:u.n,s:u.m.map(m=>({n:mn(m),f:mf(m),m}))});tab('tuner')}};
// ---------- настройки и сохранённые строи ----------
function rSet(){$('#a4').value=st.a4;$('#ln').value=st.launch;
 $('#sedit').innerHTML=st.cur.s.map((s,i)=>`<div class="row"><input data-e="n" data-i="${i}" value="${esc(s.n)}"><input data-e="f" data-i="${i}" type="number" step=".01" value="${s.f.toFixed(2)}"></div>`).join('');
 $('#saved').innerHTML=st.tunings.map((u,i)=>`<div class="row"><span>${esc(tn(u.n))}</span><button class="sq" data-a="ld" data-k="${i}" aria-label="${t('load')}">${svg('upload')}</button><button class="sq" data-a="rn" data-k="${i}" aria-label="${t('rename')}">${svg('edit')}</button><button class="sq" data-a="dl" data-k="${i}" aria-label="${t('del')}">${svg('trash')}</button></div>`).join('')}
$('#sedit').onchange=e=>{const i=+e.target.dataset.i,s=st.cur.s[i];if(e.target.dataset.e==='n')s.n=e.target.value;else{const f=+e.target.value;if(f>20&&f<2000){s.f=f;delete s.m}}save();rStr()};
$('#tsv').onclick=()=>{const n=$('#tn').value.trim()||tn(st.cur.n);st.tunings.push(JSON.parse(JSON.stringify({n,s:st.cur.s})));$('#tn').value='';save();rSet()};
$('#saved').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k,u=st.tunings[k];
 if(b.dataset.a==='ld')setT(JSON.parse(JSON.stringify(u)));else if(b.dataset.a==='rn'){const n=prompt(t('newname'),tn(u.n));if(n){u.n=n;save();rSet()}}else if(confirm(t('delq',tn(u.n)))){st.tunings.splice(k,1);save();rSet()}};
$('#ln').onchange=e=>{st.launch=e.target.value;save()};
const TABS=['tuner','note','smart','manual','set'];
function tab(n){const di=TABS.indexOf(n)-TABS.indexOf(curTab);curTab=n;if(di)scrollTo(0,0);frozen=false;if(hold&&n==='note'){hold.stop();hold=null;rStr()}$('#strs').style.display=n==='note'?'none':'';$('#trow').style.display=n==='note'?'none':'';rNote();$$('.pan').forEach(p=>{const on=p.id==='p-'+n;p.classList.toggle('on',on);p.classList.toggle('fromR',on&&di>0);p.classList.toggle('fromL',on&&di<0)});$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===n));if(n==='manual')rMan()}
$('#tabs').onclick=e=>{const b=e.target.closest('button');b&&tab(b.dataset.t)};
function noteHist(){if(!cur.ok){if(miss>8){nAct=null;nPend=null;nCnt=0}return}const m=Math.round(69+12*Math.log2(cur.f/st.a4));
 if(m!==nAct){if(m===nPend){if(++nCnt>=6){nAct=m;nh.unshift({m,f:cur.f,c:Math.round(1200*Math.log2(cur.f/mf(m)))});nh.length=Math.min(nh.length,8);rNote()}}else{nPend=m;nCnt=1}}}
function rNote(){B('#nfz',frozen?'play':'pause',t(frozen?'nrs':'nfz'));$('#nfz').className=frozen?'on':'';$('#nhist').innerHTML=nh.map(x=>`<button data-f="${x.f}">${mn(x.m)}<small> ${x.f.toFixed(1)} ${t('hz')} · ${x.c>0?'+':''}${x.c}¢</small></button>`).join(' ')}
$('#nfz').onclick=()=>{frozen=!frozen;fzF=cur.f;if(!frozen)render();rNote()};
$('#nply').onclick=()=>{const f=frozen&&fzF?fzF:cur.f;if(!f)return toast(t('npf'));tone(mf(Math.round(69+12*Math.log2(f/st.a4))),1.5)};
$('#nclr').onclick=()=>{nh=[];rNote()};
$('#nhist').onclick=e=>{const b=e.target.closest('button');b&&tone(+b.dataset.f,1.2)};
$('#nam').onclick=()=>setA4(st.a4-.5);$('#nap').onclick=()=>setA4(st.a4+.5);
// свайп влево/вправо — переключение режимов (не срабатывает, если палец начал движение на ползунке громкости)
let swX=0,swY=0,swT=0,swOk=false;
addEventListener('touchstart',e=>{const p=e.touches[0];swX=p.clientX;swY=p.clientY;swT=Date.now();const el=e.target.nodeType===1?e.target:e.target.parentElement;swOk=e.touches.length===1&&!(el&&el.closest('input[type=range]'))},{passive:true});
addEventListener('touchcancel',()=>{swOk=false},{passive:true});
addEventListener('touchend',e=>{if(!swOk)return;swOk=false;const p=e.changedTouches[0],dx=p.clientX-swX,ax=Math.abs(dx),ay=Math.abs(p.clientY-swY);
 if((ax>56||(ax>40&&Date.now()-swT<250))&&ax>ay*1.1){const i=TABS.indexOf(curTab)+(dx<0?1:-1);if(i>=0&&i<TABS.length)tab(TABS[i])}},{passive:true});
function applyLang(){document.documentElement.lang=lang;document.title=t('title');
 $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$$('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
 $('#lng').value=lang;$('#ver').textContent=t('ver',VER);rMic();rStr();rSm();rNote();rSet();rMan();analyze();render()}
$('#lng').onchange=e=>{lang=e.target.value;save();applyLang()};
applyLang();tab(st.launch);
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let upd=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||upd)return;upd=true;if(!micOn)location.reload();else toast(t('upd'));
  const w=setInterval(()=>{if(!micOn){clearInterval(w);location.reload()}},2000)});
 navigator.serviceWorker.register('sw.js').then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{})}
