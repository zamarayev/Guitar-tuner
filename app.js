const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const svg=n=>`<svg class="ic"><use href="#i-${n}"/></svg>`,B=(s,i,x)=>{$(s).innerHTML=svg(i)+'<span>'+esc(x)+'</span>'};
const NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],S0=[40,45,50,55,59,64];
// i18n: добавьте L.uk / L.en и поменяйте lang
const L={ru:{title:'Универсальный тюнер',all:'Все струны',tn:'Тюнер',nt:'Нота',sm:'Подбор',mn:'Опорная',se:'Настройки',nfz:'Зафиксировать',nrs:'Продолжить',nply:'Сыграть ноту',nlast:'Последние ноты',sv2:'Сохранить',nclr:'Очистить историю',nth:'Играйте любой звук — приложение покажет ближайшую ноту, частоту и отклонение в центах. Последние ноты сохраняются ниже, тап по ноте — прослушать.',chrom:'Хроматический режим',rstd:'Стандартный строй',reset:'Сбросить',cap:'Определить частоту',ok:'Применить',ivs:'Интервалы (полутоны)',strn:'Струны (имя, Гц)',sv:'Сохранить строй',ln:'Режим при запуске',
tnh:'Тапните струну — она станет целью и прозвучит. Без выбора цель определяется автоматически.',smh:'Включите микрофон и сыграйте по одной ноте на другом инструменте. Нужно минимум 4–5 разных нот.',mnh:'Выберите в ряду струн опорную, сыграйте её ноту на другом инструменте, нажмите «Определить».',
play:'Звук',stop:'Стоп',mic0:'Микрофон',mic1:'Слушаю',m_denied:'Доступ к микрофону запрещён. Разрешите его в настройках сайта.',m_none:'Микрофон не найден.',m_err:'Ошибка аудио: нужен HTTPS/localhost и поддержка браузера.',m_on:'Играйте ноту…',m_off:'Включите микрофон'}};
const VER='1.4',lang='ru',t=k=>L[lang][k]||k;$$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
// ---------- состояние ----------
let D={};try{D=JSON.parse(localStorage.getItem('gt')||'{}')||{}}catch(e){D={}}
const okT=u=>u&&typeof u.n==='string'&&Array.isArray(u.s)&&u.s.length>0&&u.s.length<=12&&u.s.every(s=>s&&typeof s.n==='string'&&Number.isFinite(s.f)&&s.f>20&&s.f<2000&&(s.m==null||Number.isFinite(s.m)));
D={a4:Number.isFinite(D.a4)&&D.a4>=400&&D.a4<=480?D.a4:440,tunings:Array.isArray(D.tunings)?D.tunings.filter(okT):[],launch:['tuner','note','smart','manual'].includes(D.launch)?D.launch:'tuner',cur:okT(D.cur)?D.cur:null};
const st={a4:D.a4||440,tunings:D.tunings||[],launch:D.launch||'tuner',cur:D.cur||null,sel:-1,chrom:false,cand:0};
const mf=m=>st.a4*2**((m-69)/12),mn=m=>NN[((m%12)+12)%12]+(Math.floor(m/12)-1),fix=u=>u.s.forEach(s=>{if(s.m!=null)s.f=mf(s.m)});
const stdT=()=>({n:'Стандартный',s:S0.map(m=>({n:mn(m),f:mf(m),m}))});
if(!st.cur)st.cur=stdT();fix(st.cur);st.tunings.forEach(fix);
const save=()=>{try{localStorage.setItem('gt',JSON.stringify({a4:st.a4,tunings:st.tunings,launch:st.launch,cur:st.cur}))}catch(e){}};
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
 $('#hint').textContent=(c>0?'+':'')+c.toFixed(1)+' ¢  '+(curTab==='note'?(k==='g'?'чистая нота':c<0?'ниже ноты':'выше ноты'):(k==='g'?'настроено':k==='lo'?'ниже — подтяните':'выше — ослабьте'));
 $('#needle').style.left=(50+Math.max(-50,Math.min(50,c)))+'%'}
function rStr(){const T=st.cur.s;$('#strs').innerHTML=T.map((s,i)=>`<button class="s ${st.sel===i?'on':''}" data-i="${i}">${esc(s.n)}<small>${T.length-i} · ${s.f.toFixed(1)}</small></button>`).join('');
 B('#play',hold?'stop':'play',t(hold?'stop':'play'));$('#chrom').className=st.chrom?'on':'';$('#a4l').textContent=$('#na4l').textContent='A4 = '+st.a4+' Гц'}
$('#strs').onclick=e=>{const b=e.target.closest('.s');if(!b)return;const i=+b.dataset.i;st.sel=st.sel===i&&!hold?-1:i;if(hold)hold.o.frequency.setTargetAtTime(st.cur.s[i].f,ac.currentTime,.01);else if(st.sel>=0)tone(st.cur.s[i].f,1.2);rStr()};
function setA4(v){if(!(v>=400&&v<=480))return;st.a4=Math.round(v*10)/10;fix(st.cur);st.tunings.forEach(fix);save();rStr();rSet()}
$('#am').onclick=()=>setA4(st.a4-.5);$('#ap').onclick=()=>setA4(st.a4+.5);$('#a4').onchange=e=>setA4(+e.target.value);
$('#chrom').onclick=()=>{st.chrom=!st.chrom;rStr()};
const setT=(u,msg)=>{st.cur=u;st.sel=-1;if(hold){hold.stop();hold=null}save();rStr();rSet();toast(msg||'Строй: '+u.n)};
$('#rstd').onclick=()=>setT(stdT());
// ---------- ручной режим ----------
function rIv(v){$('#ivs').innerHTML=v.map((x,i)=>`<input class="iv" type="number" min="1" max="12" value="${x}" style="width:100%">`).join('');$$('.iv').forEach(e=>e.oninput=()=>$('#ivt').value='')}
rIv([5,5,5,4,5]);$('#ivt').onchange=e=>{if(e.target.value)rIv(e.target.value.split(',').map(Number))};
function rMan(){$('#mst').textContent=st.cand?`Определено: ${st.cand.toFixed(2)} Гц (≈ ${mn(Math.round(69+12*Math.log2(st.cand/st.a4)))}, ${(1200*Math.log2(st.cand/mf(Math.round(69+12*Math.log2(st.cand/st.a4))))).toFixed(0)} ¢). Опорная струна: ${st.sel>=0?st.cur.s.length-st.sel:'не выбрана'}`:''}
$('#cap').onclick=()=>{if(!micOn)return toast(t('m_off'));if(st.sel<0)return toast('Сначала выберите опорную струну');capt=[];st.cand=0;$('#mst').textContent='Слушаю… сыграйте ноту и держите звук'};
$('#mok').onclick=()=>{if(!st.cand||st.sel<0)return toast('Сначала определите частоту');const iv=$$('.iv').map(x=>+x.value),off=[0];iv.forEach(v=>off.push(off[off.length-1]+v));
 const s=st.cur.s.map((_,i)=>{const f=st.cand*2**(((off[i]||0)-off[st.sel])/12);return{n:mn(Math.round(69+12*Math.log2(f/st.a4))),f}});s[st.sel].f=st.cand;setT({n:'Ручной ('+s[0].n+'…'+s[s.length-1].n+')',s})};
// ---------- интеллектуальный режим ----------
const SC=[['мажор',[0,2,4,5,7,9,11]],['натуральный минор (Kurd)',[0,2,3,5,7,8,10]],['дорийский',[0,2,3,5,7,9,10]],['фригийский',[0,1,3,5,7,8,10]],['лидийский',[0,2,4,6,7,9,11]],['миксолидийский',[0,2,4,5,7,9,10]],['гармонический минор',[0,2,3,5,7,8,11]],['хиджаз',[0,1,4,5,7,8,10]],['мажорная пентатоника',[0,2,4,7,9]],['минорная пентатоника',[0,3,5,7,10]]];
function addNote(m,dev){const o=notes[m]||(notes[m]={n:0,d:0});o.n++;o.d+=dev;pick=0;analyze()}
$('#sl').onclick=()=>{if(!listen&&!micOn)return toast(t('m_off'));listen=!listen;rSm()};
$('#sr').onclick=()=>{notes={};pick=0;sg=[];act=pend=null;analyze()};
const rSm=()=>B('#sl',listen?'stop':'wave',listen?'Остановить':'Слушать ноты');rSm();
function analyze(){const ks=Object.keys(notes).map(Number).sort((a,b)=>a-b),W=ks.reduce((a,k)=>a+notes[k].n,0),w=Array(12).fill(0);
 $('#chips').innerHTML=ks.map(k=>`<span class="chip">${mn(k)}×${notes[k].n}</span>`).join('');
 if(!W){$('#dev').innerHTML=$('#cands').innerHTML=$('#cards').innerHTML='';return}
 ks.forEach(k=>w[k%12]+=notes[k].n);const pcs=w.filter(x=>x).length,avg=ks.reduce((a,k)=>a+notes[k].d,0)/W;
 $('#dev').innerHTML=Math.abs(avg)>12?`<p class="why">Инструмент в среднем ${avg>0?'выше':'ниже'} эталона на ${Math.abs(avg).toFixed(0)} ¢ (A4≈${(st.a4*2**(avg/1200)).toFixed(1)} Гц). <button data-a="a4" data-v="${(st.a4*2**(avg/1200)).toFixed(1)}">Применить A4</button></p>`:'';
 if(pcs<3){$('#cands').innerHTML='<p class="why">Мало данных: нужно хотя бы 3–4 разные ноты.</p>';$('#cards').innerHTML='';return}
 const res=[];for(let r=0;r<12;r++)SC.forEach(([nm,T])=>{const cov=T.reduce((a,i)=>a+w[(r+i)%12],0)/W;if(cov<.9)return;const fill=T.filter(i=>w[(r+i)%12]).length/T.length;res.push({r,nm,T,fill,sc:cov*.5+fill*.3+w[r]/W*.2-T.length*.005})});
 res.sort((a,b)=>b.sc-a.sc);const top=res.slice(0,4);window.top_=top;
 if(!top.length){$('#cands').innerHTML='<p class="why">Ни одна известная гамма не подходит — возможно, часть нот определена ошибочно. Попробуйте «Сбросить» или режим «Опорная».</p>';$('#cards').innerHTML='';return}
 const amb=pcs<5||(top[1]&&top[0].sc-top[1].sc<.08);
 $('#cands').innerHTML=`<p class="why">${amb?'<b class="warn">Вариантов несколько</b> — данных недостаточно для однозначного вывода, выберите подходящий. ':'Наиболее вероятный вариант выделен. '}Лады с одинаковым набором нот (например, D Kurd и F мажор) по звуку неотличимы — тонику определяете вы.</p>`+top.map((x,i)=>`<button class="${i===pick?'on':''}" data-a="pk" data-k="${i}">${NN[x.r]} ${x.nm}<small> · ${x.T.filter(i=>w[(x.r+i)%12]).length}/${x.T.length} нот</small></button> `).join('');
 const x=top[pick];sg=sugg(x.r,x.T,NN[x.r]+' '+x.nm);rCards()}
function sugg(r,T,nm){const out=[],inS=m=>T.includes(((m-r)%12+12)%12);let bs=0,bc=-1;
 for(let s=-5;s<=6;s++){const c=S0.filter(m=>inS(m+s)).length;if(c>bc||(c===bc&&Math.abs(s)<Math.abs(bs))){bc=c;bs=s}}
 out.push({n:`Стандартный ${bs>0?'+':''}${bs}`,m:S0.map(m=>m+bs),why:`Все интервалы стандартного строя сохранены — привычная аппликатура, вся гитара сдвинута на ${bs} полутонов. В гамме (${nm}) ${bc} из 6 открытых струн.`});
 const f5=T.includes(7)?7:T[4%T.length],t3=T.includes(3)?3:T.includes(4)?4:T[1],f4=T.includes(5)?5:null,q=t3===3?'m':t3===4?'':'sus';
 const mk=(pat,n,why)=>{let prev=0,dv=0;const m=pat.map((iv,i)=>{const pc=(r+iv)%12;let b=null;for(let x=S0[i]-6;x<=S0[i]+6;x++)if(((x%12)+12)%12===pc&&(b===null||Math.abs(x-S0[i])<Math.abs(b-S0[i])))b=x;if(b<=prev)b+=12;prev=b;dv=Math.max(dv,Math.abs(b-S0[i]));return b});
  out.push({n,m,why:why+` Макс. изменение струны: ${dv} полутонов${dv>5?' — возможно сильное изменение натяжения':', натяжение близко к обычному'}.`})};
 mk([0,f5,0,t3,f5,0],`Открытый ${NN[r]}${q}`,`Открытые струны образуют аккорд ${NN[r]}${q} (тоника, квинта, терция); все ноты принадлежат гамме — одним барре получается гармоничный аккомпанемент.`);
 if(f4)mk([0,f5,0,f4,f5,0],`${NN[r]} sus4 (как DADGAD)`,`Тоника, квинта и кварта: подвешенное звучание без терции, подходит под мелодию в любой из ладовых вариаций гаммы.`);
 return out}
function rCards(){$('#cards').innerHTML=sg.map((u,i)=>`<div class="card"><b>${esc(u.n)}</b><div>${u.m.map(m=>mn(m)).join(' ')}</div><small>${u.m.map(m=>mf(m).toFixed(1)).join(' · ')} Гц</small><p class="why">${esc(u.why)}</p><div class="row"><button data-a="hr" data-k="${i}">${svg('play')}<span>Слушать</span></button><button class="pri" data-a="ok" data-k="${i}">${svg('check')}<span>Принять</span></button><button class="sq" data-a="no" data-k="${i}" aria-label="Отклонить">${svg('x')}</button></div></div>`).join('')}
$('#p-smart').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,k=+b.dataset.k;
 if(a==='a4')setA4(+b.dataset.v);else if(a==='pk'){pick=k;analyze()}
 else if(a==='hr')seq(sg[k].m.map(mf));else if(a==='no'){sg.splice(k,1);rCards()}
 else if(a==='ok'){const u=sg[k];setT({n:u.n,s:u.m.map(m=>({n:mn(m),f:mf(m),m}))});tab('tuner')}};
// ---------- настройки и сохранённые строи ----------
function rSet(){$('#a4').value=st.a4;$('#ln').value=st.launch;
 $('#sedit').innerHTML=st.cur.s.map((s,i)=>`<div class="row"><input data-e="n" data-i="${i}" value="${esc(s.n)}"><input data-e="f" data-i="${i}" type="number" step=".01" value="${s.f.toFixed(2)}"></div>`).join('');
 $('#saved').innerHTML=st.tunings.map((u,i)=>`<div class="row"><span>${esc(u.n)}</span><button class="sq" data-a="ld" data-k="${i}" aria-label="Загрузить">${svg('upload')}</button><button class="sq" data-a="rn" data-k="${i}" aria-label="Переименовать">${svg('edit')}</button><button class="sq" data-a="dl" data-k="${i}" aria-label="Удалить">${svg('trash')}</button></div>`).join('')}
$('#sedit').onchange=e=>{const i=+e.target.dataset.i,s=st.cur.s[i];if(e.target.dataset.e==='n')s.n=e.target.value;else{const f=+e.target.value;if(f>20&&f<2000){s.f=f;delete s.m}}save();rStr()};
$('#tsv').onclick=()=>{const n=$('#tn').value.trim()||st.cur.n;st.tunings.push(JSON.parse(JSON.stringify({n,s:st.cur.s})));$('#tn').value='';save();rSet()};
$('#saved').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k,u=st.tunings[k];
 if(b.dataset.a==='ld')setT(JSON.parse(JSON.stringify(u)));else if(b.dataset.a==='rn'){const n=prompt('Новое название',u.n);if(n){u.n=n;save();rSet()}}else if(confirm('Удалить «'+u.n+'»?')){st.tunings.splice(k,1);save();rSet()}};
$('#ln').onchange=e=>{st.launch=e.target.value;save()};
const TABS=['tuner','note','smart','manual','set'];
function tab(n){const di=TABS.indexOf(n)-TABS.indexOf(curTab);curTab=n;if(di)scrollTo(0,0);frozen=false;if(hold&&n==='note'){hold.stop();hold=null;rStr()}$('#strs').style.display=n==='note'?'none':'';$('#trow').style.display=n==='note'?'none':'';rNote();$$('.pan').forEach(p=>{const on=p.id==='p-'+n;p.classList.toggle('on',on);p.classList.toggle('fromR',on&&di>0);p.classList.toggle('fromL',on&&di<0)});$$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===n));if(n==='manual')rMan()}
$('#tabs').onclick=e=>{const b=e.target.closest('button');b&&tab(b.dataset.t)};
function noteHist(){if(!cur.ok){if(miss>8){nAct=null;nPend=null;nCnt=0}return}const m=Math.round(69+12*Math.log2(cur.f/st.a4));
 if(m!==nAct){if(m===nPend){if(++nCnt>=6){nAct=m;nh.unshift({m,f:cur.f,c:Math.round(1200*Math.log2(cur.f/mf(m)))});nh.length=Math.min(nh.length,8);rNote()}}else{nPend=m;nCnt=1}}}
function rNote(){B('#nfz',frozen?'play':'pause',t(frozen?'nrs':'nfz'));$('#nfz').className=frozen?'on':'';$('#nhist').innerHTML=nh.map(x=>`<button data-f="${x.f}">${mn(x.m)}<small> ${x.f.toFixed(1)} Гц · ${x.c>0?'+':''}${x.c}¢</small></button>`).join(' ')}
$('#nfz').onclick=()=>{frozen=!frozen;fzF=cur.f;if(!frozen)render();rNote()};
$('#nply').onclick=()=>{const f=frozen&&fzF?fzF:cur.f;if(!f)return toast('Сначала сыграйте звук');tone(mf(Math.round(69+12*Math.log2(f/st.a4))),1.5)};
$('#nclr').onclick=()=>{nh=[];rNote()};
$('#nhist').onclick=e=>{const b=e.target.closest('button');b&&tone(+b.dataset.f,1.2)};
$('#nam').onclick=()=>setA4(st.a4-.5);$('#nap').onclick=()=>setA4(st.a4+.5);
$('#ver').textContent='Версия '+VER;
// свайп влево/вправо — переключение режимов (не срабатывает, если палец начал движение на ползунке громкости)
let swX=0,swY=0,swT=0,swOk=false;
addEventListener('touchstart',e=>{const p=e.touches[0];swX=p.clientX;swY=p.clientY;swT=Date.now();const el=e.target.nodeType===1?e.target:e.target.parentElement;swOk=e.touches.length===1&&!(el&&el.closest('input[type=range]'))},{passive:true});
addEventListener('touchcancel',()=>{swOk=false},{passive:true});
addEventListener('touchend',e=>{if(!swOk)return;swOk=false;const p=e.changedTouches[0],dx=p.clientX-swX,ax=Math.abs(dx),ay=Math.abs(p.clientY-swY);
 if((ax>56||(ax>40&&Date.now()-swT<250))&&ax>ay*1.1){const i=TABS.indexOf(curTab)+(dx<0?1:-1);if(i>=0&&i<TABS.length)tab(TABS[i])}},{passive:true});
rMic();rStr();rSet();render();tab(st.launch);
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let upd=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||upd)return;upd=true;if(!micOn)location.reload();else toast('Доступна новая версия — применится при выключении микрофона');
  const w=setInterval(()=>{if(!micOn){clearInterval(w);location.reload()}},2000)});
 navigator.serviceWorker.register('sw.js').then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{})}
