/* ARMERIA: il soldato al centro, i posti intorno, i pezzi sempre in vista. Un tocco sul posto, un tocco sul pezzo. */
{
const e=M.esc,$=i=>document.getElementById(i),SX=['testa','imb','maglia','busto','sopra'],DX=['braccia','gambe','manto','scudo','arma'];let fs='testa',segni=false,giro=0;
const copia=q=>({nome:q.nome,eq:{...q.eq},stemma:{...M.comeStemma(q.stemma||q.col||{})},manto:{...(q.manto||{c:'nero',f:'',fc:'argento'})}}),primo=()=>{const b=BUILD.find(q=>q.id=='normanno');return copia({...b,nome:'Il mio soldato'})};
const A=M.attuale=()=>{const a=M.st.attuale||(M.st.attuale=primo());if(!a.stemma)a.stemma=M.comeStemma(a.col||{});delete a.col;a.manto=a.manto||{c:'nero',f:'',fc:'argento'};return a};
const op=(l,v)=>l.map(([k,t])=>`<option value="${k}" ${k==v?'selected':''}>${t}</option>`).join('');
const posto=s=>{const p=M.prod(A().eq[s]);return `<button data-slot="${s}" class="po ${s==fs?'on':''} ${p?'':'vu'}" aria-pressed="${s==fs}" aria-label="${M.SLOT[s]}: ${p?e(p.nome):'vuoto'}"><span class="ft">${p?M.foto(p):''}</span><span class="no"><small>${M.SLOT[s]}</small><b>${p?e(p.nome):'Vuoto'}</b></span></button>`};
// cambia il disegno solo quando le immagini sono pronte, così non lampeggia
const visti=new Set;
const figura=()=>{const a=A(),h=M.avatar(a.eq,a.stemma,a.manto,1),g=++giro,u=[...h.matchAll(/href="(img\/[^"]+)"/g)].map(m=>m[1]).filter(x=>!visti.has(x)),metti=()=>{if(g==giro&&$('fig'))$('fig').innerHTML=h};
 u.length?Promise.all([...new Set(u)].map(x=>{const i=new Image;i.src=x;return i.decode().catch(()=>{}).then(()=>visti.add(x))})).then(metti):metti()};
const lati=()=>{const a=A(),l=M.pezzi(a.eq),ep=M.epoca(a.eq),no=ep&&ep.salto>0;$('sx').innerHTML=SX.map(posto).join('');$('dx').innerHTML=DX.map(posto).join('');
 $('dati').innerHTML=`<span>${l.reduce((s,p)=>s+(+p.peso||0),0).toFixed(1).replace('.',',')} kg</span><span class="${no?'no':''}">${!ep?'Nessun pezzo':no?`Epoche diverse: ${ep.salto} anni di scarto`:ep.da+'-'+ep.a}</span>`;$('tot').textContent=M.euro(l.reduce((s,p)=>s+ +p.prezzo,0));$('ten').innerHTML=[0,1,2].map(i=>`<button data-ten="${i}" class="${i==(M.st.ten||0)?'on':''}" aria-label="Tenuta ${i+1}">${['I','II','III'][i]}</button>`).join('')};
const pezzi=()=>{const a=A(),l=M.catalogo().filter(p=>p.slot==fs&&(M.giusto(p)||a.eq[fs]==p.id)),n=M.catalogo().filter(p=>p.slot==fs).length;
 $('inv').innerHTML=`<div id="ti"><h2>${M.SLOT[fs]}</h2>${M.spunta()}</div><div id="str">${l.map(p=>{const on=a.eq[fs]==p.id;return `<button data-ind="${e(p.id)}" class="pz ${on?'on':''}" aria-pressed="${on}"><span class="ft">${M.foto(p)}</span><b>${e(p.nome)}</b><span class="s">${M.euro(p.prezzo)}</span></button>`}).join('')||`<p class="s">Nessun pezzo per questo luogo e anno${n?'. Togli la spunta per vederne '+n:''}.</p>`}</div>`};
const pann=()=>{const a=A();$('segni').hidden=!segni;if(segni)$('segni').innerHTML=`<h2>Stemma</h2><div id="scst">${[a.stemma,...M.st.stemmi].map((q,i)=>`<button data-st="${i}" class="${i?'':'on'}" aria-label="${e(q.nome)}">${M.piatto(q)}</button>`).join('')}</div><a class="bt pr" href="#stemma">Disegna uno stemma</a>${a.eq.manto?`<label>Mantello<select id="m-c">${op(Object.keys(M.TINTE).map(k=>[k,k]),a.manto.c)}</select></label><label>Segno sul mantello<select id="m-f">${op([['','nessuno'],['crossFormee','croce'],['crossTemplar','croce patente'],['crossMaltese','otto punte'],['fleurDeLis','giglio']],a.manto.f)}</select></label>`:''}<button data-segni>Chiudi</button>`};
const tutto=()=>{lati();pezzi();pann();figura()};
const scegli=s=>{if(s!=fs){fs=s;$('str').scrollLeft=0}lati();pezzi();const o=document.querySelector('#str .on'),t=$('str');if(o){t.scrollLeft=o.offsetLeft-t.offsetLeft-12-t.clientWidth*.2;t.scrollTop=o.offsetTop-t.offsetTop-12}else t.scrollTo(0,0)};
// tocco sul corpo: trova la parte
const parte=(x,y)=>{const q=A().eq;if(q.scudo&&x>490&&y>540&&y<930)return'scudo';if(q.arma&&x<215&&y>700)return'arma';if(y<290)return'testa';if(y>800)return'gambe';if(x<185||x>535)return'braccia';const l=['sopra','busto','maglia','imb'].filter(s=>q[s]);return l.length?l[(l.indexOf(fs)+1)%l.length]:'imb'};
M.sezione('armeria',el=>{A();
 if(!$('sala'))el.innerHTML=`<div id="sala"><header id="cap"><input id="nomeb" aria-label="Nome del soldato" maxlength="40"><div id="ten" role="group" aria-label="Tenute"></div></header><div id="sx"></div><div id="av"><div id="fig"></div><div id="dati"></div></div><div id="dx"></div><div id="sotto"><button data-segni>Stemma</button><button id="vuota">Spoglia</button><button id="salvab">Salva</button><button class="pr" id="compra">Compra <span id="tot"></span></button></div><section id="inv"></section><section id="segni" hidden></section></div>`;
 $('nomeb').value=A().nome;tutto();scegli(fs);M.ridisegna=()=>M.ora=='armeria'?tutto():M.mostra();
 el.onclick=x=>{const f=x.target.closest('#fig');if(f){const s=f.querySelector('svg'),p=s.createSVGPoint();p.x=x.clientX;p.y=x.clientY;const q=p.matrixTransform(s.getScreenCTM().inverse());return scegli(parte(q.x,q.y))}
  const b=x.target.closest('button');if(!b)return;const d=b.dataset,a=A();
  if(d.slot)return scegli(d.slot);
  if(d.ind){a.eq[fs]==d.ind?delete a.eq[fs]:a.eq[fs]=d.ind;M.salva();lati();document.querySelectorAll('#str .pz').forEach(c=>{const on=a.eq[fs]==c.dataset.ind;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});return figura()}
  if('segni'in d){segni=!segni;return pann()}
  if(d.st){if(+d.st)a.stemma={...M.comeStemma(M.st.stemmi[d.st-1])};M.salva();pann();return figura()}
  if(d.ten){const i=+d.ten;M.st.tenute=M.st.tenute||[];M.st.tenute[M.st.ten||0]=a;M.st.ten=i;M.st.attuale=M.st.tenute[i]||{nome:'Tenuta '+['I','II','III'][i],eq:{},stemma:{...a.stemma}};$('nomeb').value=A().nome;M.salva();return tutto()}
  if(b.id=='vuota'){const v={...a.eq};a.eq={};M.salva();tutto();return Object.keys(v).length&&M.avviso('Spogliato',()=>{A().eq=v;M.salva();tutto()})}
  if(b.id=='compra')return M.pezzi(a.eq).length?M.metti(Object.values(a.eq)):M.avviso('Prima scegli un pezzo');
  if(b.id=='salvab'){const n=a.nome.trim()||'Senza nome',i=M.st.build.findIndex(q=>q.nome==n),c=copia({...a,nome:n});i<0?M.st.build.push(c):M.st.build[i]=c;M.avviso(M.salva()?`«${n}» è in Salvati`:'Memoria del browser piena: non salvato')}};
 el.oninput=x=>{if(x.target.id=='nomeb'){A().nome=x.target.value;M.salva()}};
 el.onchange=x=>{const m=x.target.id.match(/^m-(\w+)$/);if(m){A().manto[m[1]]=x.target.value;M.salva();figura()}}});
M.indossa=p=>{A().eq[p.slot]=p.id;fs=p.slot;M.salva()};
document.addEventListener('click',x=>{const i=x.target.closest('[data-indossa]'),b=x.target.closest('[data-prova]'),m=x.target.closest('[data-mia]');
 if(i){M.indossa(M.prod(i.dataset.indossa));M.vai('armeria')}
 if(b){const q=BUILD.find(k=>k.id==b.dataset.prova);M.st.attuale=copia({...q,nome:q.nome+' '+q.anno});M.st.filtro={nome:q.luogo,anno:q.anno,area:q.area};M.salva();M.vai('armeria')}
 if(m){M.st.attuale=copia(M.st.build[m.dataset.mia]);M.salva();M.vai('armeria')}});
}
