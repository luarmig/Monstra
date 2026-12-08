/* BASE: memoria del visitatore, catalogo e passaggio da una sezione all'altra. Da toccare il meno possibile. */
const M={sezioni:{},SLOT:{testa:'Testa',imb:'Imbottitura',maglia:'Maglia',busto:'Busto',braccia:'Braccia',gambe:'Gambe',sopra:'Sopravveste',manto:'Mantello',scudo:'Scudo',arma:'Arma'}};
M.esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
M.euro=n=>new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:+n%1?2:0}).format(+n||0);
M.st={carrello:{},cuori:[],build:[],attuale:null,mod:{}};
try{Object.assign(M.st,JSON.parse(localStorage.getItem('monstra1'))||{})}catch(e){}
M.salva=()=>{let ok=true;try{localStorage.setItem('monstra1',JSON.stringify(M.st))}catch(e){ok=false}M.menu();return ok};
// catalogo = prodotti.js + le tue modifiche non ancora pubblicate
M.catalogo=()=>{const m=new Map(PRODOTTI.map(p=>[p.id,p]));for(const[i,p]of Object.entries(M.st.mod))p?m.set(i,p):m.delete(i);return[...m.values()]};
M.AREE={ovest:'Francia, Inghilterra e Normandia',impero:'Impero e centro Europa',italia:'Italia',iberia:'Spagna e Portogallo',nord:'Nord Europa',est:'Europa orientale',terrasanta:'Terrasanta crociata'};
// filtro storico: {nome,anno,area}. Si imposta dalla mappa o da una build; M.st.solo lo accende e lo spegne
M.giusto=p=>{const f=M.st.filtro;return !f||M.st.solo===false||(p.da<=f.anno+10&&p.a>=f.anno-10&&(!p.area||!p.area.length||p.area.includes(f.area)))};
M.spunta=()=>M.st.filtro?`<label class="spu"><input type="checkbox" data-solo ${M.st.solo===false?'':'checked'}> Solo ${M.esc(M.st.filtro.nome)}, ${M.st.filtro.anno}</label>`:'';
M.prod=id=>M.catalogo().find(p=>p.id===id);
M.avviso=(t,annulla)=>{const a=document.getElementById('avviso');a.textContent=t;if(annulla){const b=document.createElement('button');b.textContent='Annulla';b.onclick=()=>{annulla();a.classList.remove('su')};a.append(b)}a.classList.add('su');clearTimeout(M.tm);M.tm=setTimeout(()=>a.classList.remove('su'),annulla?5000:2400)};
M.metti=ids=>{ids=ids.filter(M.prod);ids.forEach(i=>M.st.carrello[i]=(M.st.carrello[i]||0)+1);M.salva();M.avviso(ids.length==1?'Aggiunto al carrello':ids.length+' pezzi nel carrello')};
M.pezzi=eq=>Object.values(eq).map(M.prod).filter(Boolean);
// i pezzi sono esistiti nello stesso momento?
M.epoca=eq=>{const u=M.pezzi(eq).filter(p=>p.da&&p.a);if(!u.length)return null;const a=u.reduce((m,x)=>+x.da>+m.da?x:m),b=u.reduce((m,x)=>+x.a<+m.a?x:m);return{da:+a.da,a:+b.a,salto:a.da-b.a,nuovo:a,vecchio:b}};
// foto: elenco di foto vere (caricate, o link https). Se manca o non si apre, compare il disegno
M.fotos=p=>(Array.isArray(p.foto)?p.foto:[p.foto]).filter(u=>typeof u=='string'&&/^(data:image\/[\w+.-]+;base64,[\w+/=]+|https:\/\/[^\s"'<>]+|img\/[\w.-]+)$/.test(u));
M.foto=p=>{const u=M.fotos(p)[0];return u?`<img src="${M.esc(u)}" alt="" loading="lazy" data-riserva="${M.esc(p.slot+'|'+p.forma)}">`:M.disegno(p.slot,p.forma)};
addEventListener('error',x=>{const i=x.target;if(i.tagName!='IMG')return;if(i.dataset.riserva)i.outerHTML=M.disegno(...i.dataset.riserva.split('|'));else if(i.closest('.fon,.stu'))i.outerHTML='<span class="nof">La foto del museo si vede sul sito pubblicato</span>';else if(i.closest('.mini'))i.closest('button').hidden=true},true);
M.cuore=id=>`<button class="cu ${M.st.cuori.includes(id)?'on':''}" data-cuore="${M.esc(id)}" aria-label="Salva nei preferiti" aria-pressed="${M.st.cuori.includes(id)}"><svg viewBox="0 0 24 24"><path d="M12 20C4 14 3 10 3 8a4.500 4.500 0 0 1 9-1a4.500 4.500 0 0 1 9 1c0 2-1 6-9 12z"/></svg></button>`;
M.carta=p=>`<article class="pd"><a href="#p-${M.esc(p.id)}"><span class="ft">${M.foto(p)}</span><div class="tx"><b>${M.esc(p.nome)}</b><span class="s">${M.esc(p.da)}-${M.esc(p.a)}${p.peso?', '+String(p.peso).replace('.',',')+' kg':''}</span></div></a><div class="gi"><strong>${M.euro(p.prezzo)}</strong><button data-metti="${M.esc(p.id)}">Aggiungi</button></div>${M.cuore(p.id)}</article>`;
M.tempo=(da,a)=>{const x=v=>Math.max(0,Math.min(100,(v-900)/6));return `<div class="tempo"><i style="left:${x(+da)}%;width:${Math.max(2,x(+a)-x(+da))}%"></i></div><div class="secoli"><span>900</span><span>1100</span><span>1300</span><span>1500</span></div>`};
M.sezione=(id,mostra)=>{M.sezioni[id]=mostra};
M.vai=h=>{if(location.hash=='#'+h)M.mostra();else location.hash=h};
document.addEventListener('change',e=>{if(e.target.matches('[data-solo]')){M.st.solo=e.target.checked;M.salva();M.ridisegna?.()}});
const VOCI=[['negozio','Negozio','M4 11L12 4L20 11V20H14V14H10V20H4Z'],['armeria','Vesti','M12 3A4 4 0 1 1 12 11A4 4 0 1 1 12 3M4 21Q4 14 12 14Q20 14 20 21Z'],['mappa','Mappa','M3 6L9 4L15 6L21 4V18L15 20L9 18L3 20ZM9 4V18M15 6V20'],['stemma','Stemmi','M4 3H20V10Q19 18 12 21Q5 18 4 10ZM12 3V21M4 10H20'],['ricerca','Ricerca','M4 4H11Q12 4 12 6V20Q12 18 10 18H4ZM20 4H13Q12 4 12 6V20Q12 18 14 18H20Z'],['salvati','Salvati','M12 20C4 14 3 10 3 8a4.500 4.500 0 0 1 9-1a4.500 4.500 0 0 1 9 1c0 2-1 6-9 12z'],['carrello','Carrello','M3 4H6L8 15H18L20 7H7M9 20H9.1M17 20H17.1']];
M.menu=()=>{const n=Object.values(M.st.carrello).reduce((a,b)=>a+b,0);document.getElementById('menu').innerHTML=VOCI.map(([i,t,d])=>`<a class="m-${i}" href="#${i}" ${M.ora==i?'aria-current="page"':''}><svg viewBox="0 0 24 24"><path d="${d}"/></svg>${t}${i=='carrello'&&n?`<i>${n}</i>`:''}</a>`).join('');document.body.dataset.s=M.ora||'';const c=document.getElementById('nc');c.textContent=n;c.hidden=!n;document.querySelectorAll('#ic a').forEach(a=>a.toggleAttribute('aria-current',a.className=='i-'+M.ora))};
M.stelle=v=>{v=Math.max(0,Math.min(5,Math.round(v||0)));return `<span class="st" role="img" aria-label="Fedeltà storica ${v} su 5">${'★'.repeat(v)}<i>${'★'.repeat(5-v)}</i></span>`};M.fede=eq=>{const l=M.pezzi(eq).filter(p=>+p.voto);return l.length?l.reduce((a,p)=>a+ +p.voto,0)/l.length:0};
M.mostra=()=>{let[,id,arg]=(location.hash.slice(1)||'negozio').match(/^([a-z]+)-?(.*)$/)||[0,'negozio',''];if(!M.sezioni[id])id='negozio';M.ora=id;
 for(const e of document.getElementById('sezioni').children)e.hidden=true;
 let el=document.getElementById('s-'+id);if(!el){el=document.createElement('main');el.id='s-'+id;document.getElementById('sezioni').append(el)}el.hidden=false;
 try{M.sezioni[id](el,arg)}catch(e){console.error(e);el.innerHTML='<div class="w"><div class="vuoto"><h2>Questa sezione ha un problema</h2><p>Il resto del sito funziona. Ricarica il file della sezione «'+id+'».</p></div></div>'}
 M.menu();scrollTo(0,0)};
M.avvia=()=>{addEventListener('hashchange',M.mostra);M.mostra()};
document.addEventListener('click',e=>{const a=e.target.closest('[data-metti]'),c=e.target.closest('[data-cuore]'),t=e.target.closest('[data-tutti]');
 if(a)M.metti([a.dataset.metti]);if(t)M.metti(Object.values(BUILD.find(b=>b.id==t.dataset.tutti).eq));
 if(c){const i=c.dataset.cuore,s=M.st.cuori,k=s.indexOf(i);k<0?s.push(i):s.splice(k,1);M.salva();document.querySelectorAll('[data-cuore]').forEach(b=>{if(b.dataset.cuore==i){b.classList.toggle('on',k<0);b.setAttribute('aria-pressed',k<0)}});if(M.ora=='salvati')M.mostra()}});
