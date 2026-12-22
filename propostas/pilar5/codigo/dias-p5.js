/* Pilar 5 (Dias 21 a 25): textos, telas e motor dos cinco dias, copiados da prévia aprovada (versão 1797883855-867f, 21/12),
   do 'var D21=' até antes de 'function curioMsg', sem nenhuma mudança. Não há imagem embutida neste trecho.
   Este arquivo JÁ CONTÉM a navegação por toque (p5Toque, p5Vai) e o motor das cenas (P5FC, P5FCC, p5fcMonta2 e os embrulhos _P5X e _P5X3):
   não carregue junto navegacao-p5.js nem cenas-p5.js, que são só trechos dele para consulta (carregar os dois embrulharia P5X duas vezes).
   Depende de: window.P5IMG (p5img.js, antes deste arquivo) e das imagens embutidas da prévia F2A, F2C (casa da Fase 2 no Dia 21) e F2P
   (cenas antigas usadas nas 2 cenas que ainda não têm imagem nova e em 'cena-sent-ele/ela'), que ficam no build. */
var D21=(function(){
var J={
 pal:{n:'Palavras de afirmação',t:'Palavras que constroem',d:'Você sente amor quando ouve. Um elogio sincero, um obrigado, um “eu vi o quanto você se esforçou”. Uma palavra certa enche o seu dia, e uma palavra dura pesa mais do que parece.',
  v:'Nenhuma palavra torpe saia da boca de vocês, mas apenas a que for útil para edificar os outros, conforme a necessidade, para que conceda graça aos que a ouvem.',r:'Efésios 4.29',
  c:'Paulo escreveu aos cristãos de Éfeso, uma cidade grande e cheia de divisões, ensinando como viver a vida nova em Cristo dentro de casa e na comunidade. Para ele, a palavra é material de construção: ou edifica, ou derruba.',
  p:'conte ao seu cônjuge uma frase que faz bem a você ouvir.'},
 pre:{n:'Tempo de qualidade',t:'Presença sem pressa',d:'Você sente amor quando o outro está inteiro com você. Sem celular, sem pressa, sem a cabeça em outro lugar. Para você, tempo dado é amor que se vê.',
  v:'Escolheu doze, designando-os como apóstolos, para que estivessem com ele…',r:'Marcos 3.14',
  c:'Antes de enviar os doze para qualquer tarefa, Jesus os chamou primeiro para estarem com ele. Na Galileia, ele andava, comia e conversava com eles todos os dias. A presença veio antes do trabalho.',
  p:'conte ao seu cônjuge um momento juntos que fez muito bem a você.'},
 ati:{n:'Atos de serviço',t:'Atitudes que aliviam',d:'Você sente amor quando o outro faz. Lavar a louça sem você pedir, resolver aquilo que estava pesando, dividir a carga. Para você, cuidado tem mãos.',
  v:'Filhinhos, não amemos de palavra nem de boca, mas em ação e em verdade.',r:'1João 3.18',
  c:'João já era idoso quando escreveu às igrejas da Ásia Menor. Havia gente falando bonito sobre amor e deixando o irmão sem ajuda. Ele lembra: amor de verdade aparece no que a gente faz.',
  p:'conte ao seu cônjuge qual atitude alivia o seu dia.'},
 lem:{n:'Presentes',t:'Lembranças com significado',d:'Você sente amor quando percebe que o outro pensou em você. Não é o preço: é o bilhete, o doce de que você gosta, a data lembrada. O gesto diz: você estava no meu pensamento.',
  v:'Deixem-na em paz; por que a estão perturbando? Ela praticou uma boa ação para comigo.',r:'Marcos 14.6',
  c:'Dias antes da cruz, em Betânia, uma mulher quebrou um frasco de perfume e o derramou sobre Jesus. Alguns reclamaram do gasto. Jesus a defendeu, porque ela entendeu o momento que ele estava vivendo. O gesto falou pelo que significava.',
  p:'conte ao seu cônjuge um gesto ou presente que você recebeu e nunca esqueceu.'},
 toq:{n:'Toque físico',t:'Toque que acolhe',d:'Você sente amor pelo toque. Um abraço demorado, a mão dada, um carinho no ombro no meio da correria. Para você, estar perto é estar perto de verdade.',
  v:'Cheio de compaixão, Jesus estendeu a mão, tocou nele e disse: “Quero. Seja purificado!”',r:'Marcos 1.41',
  c:'Na época, a lei mandava o leproso viver isolado, longe de todos (Levítico 13.45-46). Fazia tempo que ninguém tocava naquele homem. Jesus poderia curar só com uma palavra, mas escolheu tocar.',
  p:'conte ao seu cônjuge que tipo de carinho faz bem a você.'}
};
var Q=[
 ['Depois de um dia difícil, o que mais faria você sentir o amor do seu cônjuge?',{pal:'Ouvir: “Tenho orgulho de você e de tudo o que enfrentou hoje.”',toq:'Receber um abraço demorado, sem precisar dizer nada.',pre:'Ter seu cônjuge ao seu lado, com atenção exclusiva, sem celular ou distrações.',ati:'Perceber que seu cônjuge fez algo para aliviar suas responsabilidades.',lem:'Receber uma pequena surpresa escolhida especialmente para você.'}],
 ['O que mais faz você sentir falta de amor no relacionamento?',{pal:'Não ouvir palavras de carinho, reconhecimento ou incentivo.',toq:'Passar muito tempo sem abraços, beijos ou carinho.',pre:'Estar junto, mas perceber que o outro está sempre distraído.',ati:'Precisar de ajuda e sentir que precisa resolver tudo por conta própria.',lem:'Perceber que datas e pequenos gestos importantes são esquecidos.'}],
 ['Se vocês tivessem uma tarde livre juntos, o que mais faria você sentir amor?',{pal:'Ouvir seu cônjuge dizer o quanto você é importante.',toq:'Receber um carinho, um abraço ou ficar de mãos dadas.',pre:'Ter uma tarde inteira de atenção, conversa e companhia.',ati:'Ver seu cônjuge assumir espontaneamente uma responsabilidade sua.',lem:'Receber uma surpresa preparada especialmente para você.'}],
 ['Quando você se lembra de um momento em que sentiu muito amor, o que mais marcou aquele momento?',{pal:'Uma palavra que tocou profundamente seu coração.',toq:'Um abraço ou carinho que chegou na hora certa.',pre:'Um momento em que o outro esteve inteiramente presente.',ati:'Uma atitude concreta em que alguém cuidou de você.',lem:'Um presente ou lembrança que mostrou que alguém pensou em você.'}],
 ['Quando você quer demonstrar amor, o que faz quase naturalmente?',{pal:'Elogio, agradeço e expresso o que sinto.',toq:'Procuro abraçar, beijar ou fazer um carinho.',pre:'Reservo tempo para estar junto e conversar.',ati:'Faço algo para ajudar e facilitar o dia do outro.',lem:'Preparo ou escolho algo especial para surpreender.'}],
 ['Qual dessas frases mais parece com você?',{pal:'“Gosto de ouvir que sou importante para você.”',toq:'“Vem cá, me dá um abraço.”',pre:'“Fica aqui comigo um pouco.”',ati:'“Posso contar com você para me ajudar?”',lem:'“Você lembrou de mim! Que carinho!”'}]
];
var K=['pal','pre','ati','lem','toq'],S={};
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(z){return null}}
function emb(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function top(){var v=document.getElementById('view');if(v)v.scrollTop=0;try{window.scrollTo(0,0)}catch(z){}}
function lb(t){return '<div class="steplabel" style="color:#A9573F;margin-top:6px">'+t+'</div>'}
function tt(t){return '<h3 class="t" style="color:#A9573F">'+t+'</h3>'}
function bt(t,a,g){return '<button type="button" class="btn'+(g?' ghost':'')+'" data-jt="'+a+'" style="margin-top:10px">'+t+'</button>'}
var ICO='<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" style="flex:none;fill:none;stroke:#A9573F;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
function card(){
 var r=ls('fvp-jeito');
 var t=r?'Seu jeito de amar: '+J[r.a].n:'Qual é o seu jeito de amar?';
 var l=r?'Ver de novo ou descobrir o do seu cônjuge':'6 perguntas · 2 minutos';
 return '<button type="button" class="card jtcard" data-go="jeito" style="display:flex;gap:14px;align-items:center;width:100%;text-align:left;margin-top:12px;padding:12px 14px;cursor:pointer;font:inherit;color:inherit">'
 +'<div style="flex:1;min-width:0"><p style="font-weight:700;line-height:1.35;margin:0 0 4px">'+t+'</p><p class="small" style="margin:0">'+l+' <b style="color:#1F4E4A">›</b></p></div>'+ICO+'</button>';
}
function tela(h){var v=document.getElementById('view');v.innerHTML=h+'<i class="p5v" hidden></i>';top();
 [].forEach.call(v.querySelectorAll('[data-jt]'),function(b){b.addEventListener('click',function(){acao(b.dataset.jt)})});p5Verde(v)}
/* 18/12 · cards verdes com letra creme em todo o Pilar 5 (pedido do Marco): pinta .card e "Saiba mais" depois de cada tela; os balões das cenas (.d21l) continuam claros */
function p5Cor(c){var m=String(c).match(/[\d.]+/g);if(!m||m.length<3)return null;var r=+m[0],g=+m[1],b=+m[2],L=(.299*r+.587*g+.114*b)/255;
 if(L>=.6)return null;if(r>g+30&&b<90)return '#E8AE4C';if(g>r+25)return '#E8AE4C';if(L>.3)return '#CFC4B2';return '#FAF0E2'}
function p5Pinta(v){[].forEach.call(v.querySelectorAll('.card,details.ctx'),function(el){if(el.closest('.d21l')||el.classList.contains('mb')||el.getAttribute('data-p5v'))return;/* 18/12: o balão do Mentor (.mb) fica sem o quadro verde por trás */el.setAttribute('data-p5v','1');
 var s=el.style,bw=parseFloat(getComputedStyle(el).borderLeftWidth)||0,ln='1px solid rgba(232,174,76,.45)';
 s.setProperty('background','linear-gradient(160deg,#2F6A63,#24544F)','important');s.setProperty('border-top',ln,'important');s.setProperty('border-right',ln,'important');s.setProperty('border-bottom',ln,'important');
 s.setProperty('border-left',bw>=3?'4px solid #E8AE4C':ln,'important');s.setProperty('color','#FAF0E2','important');s.setProperty('box-shadow','none','important');
 if(el.tagName==='DETAILS'){s.setProperty('padding','10px 14px','important');s.setProperty('border-radius','14px','important')}
 [].forEach.call(el.querySelectorAll('*'),function(x){if(x.closest('svg')||p5Claro(x,el))return;var k=p5Cor(getComputedStyle(x).color);if(k)x.style.setProperty('color',k,'important')})})}
function p5Claro(x,el){for(var n=x;n&&n!==el;n=n.parentElement){var m=getComputedStyle(n).backgroundColor.match(/[\d.]+/g);if(m&&m.length>=3&&(m.length<4||+m[3]>.5)&&(.299*m[0]+.587*m[1]+.114*m[2])/255>.7)return true}return false}
function p5Verde(v){if(!v)return;p5Pinta(v);if(!p5Verde.o&&window.MutationObserver){p5Verde.o=new MutationObserver(function(){var w=document.getElementById('view');if(w&&w.querySelector('.p5v'))p5Pinta(w)});p5Verde.o.observe(v,{childList:true,subtree:true})}}
function casa(){return '<div class="f2casa"><img src="'+F2A+'" alt="A casa de vocês, à noite"><img class="on" src="'+F2C+'" alt=""></div>'}
function acende(){setTimeout(function(){var c=document.querySelector('#view .f2casa');if(c)c.classList.add('lit')},700)}
function abre(){tela('<span class="f2fase">Fase 2 · O acabamento</span>'+casa()
 +'<h3 class="t" style="font-size:1.7rem;margin-top:4px">Vinte dias.<br>A casa está de pé.</h3>'
 +'<p style="margin:8px 2px 0;line-height:1.55">Nos primeiros 20 dias, vocês firmaram o alicerce e levantaram as paredes. Agora começa o acabamento: cuidar de quem mora nela.</p>'
 +'<p style="margin:10px 2px 0;line-height:1.55">A cada pilar, a casa ganha um detalhe. Neste, ela ganha cor.</p>'
 +bt('Entrar na nova fase','in'));acende()}
function concluido(){tela('<span class="f2fase">Dia 21 concluído</span>'+casa()
 +'<h3 class="t" style="font-size:1.6rem;margin-top:4px">O acabamento começou.</h3>'
 +'<p style="margin:8px 2px 0;line-height:1.55">Você conheceu a primeira linguagem do amor e começou a perceber como o seu cônjuge precisa ser amado.</p>'
 +(typeof cartas==='function'?cartas(0,true):'')
 +'<div class="f2bar" role="img" aria-label="Dia 21 de 40"><b></b></div><p class="small" style="margin:0 2px">Dia 21 de 40 · Pilar 5 · Escolha e amor</p>'
 +bt('Voltar para Minha jornada','j'));acende();if(typeof virar==='function')virar()}
function inicio(m){S={modo:m,i:0,resp:[],ord:Q.map(function(){return emb(K)})};
 tela(lb(m==='c'?'A vez do seu cônjuge':'Dia 21 · Escolha e amor')+tt('Qual é o seu jeito de amar?')
 +'<div class="card" style="margin-top:10px"><p style="margin:0;line-height:1.55">'+(m==='c'?'Agora quem responde é o seu cônjuge. Responda pensando em você, no que faz você sentir amor.':'Segundo o conselheiro Gary Chapman, no livro <i>As 5 linguagens do amor</i>, cada pessoa percebe o amor de uma maneira. Algumas se sentem amadas quando ouvem palavras de carinho. Outras precisam de presença, ajuda, gestos de cuidado ou contato físico.')+'</p>'
 +'<p style="margin:12px 0 0;line-height:1.55">São seis perguntas rápidas. Não existe resposta certa ou errada. Escolha aquilo que mais representa você, não aquilo que parece mais bonito.</p></div>'
 +'<p class="small" style="margin:10px 2px 0;opacity:.8">O resultado fica guardado só neste celular.</p>'+bt('Começar','q'))}
function perg(){var i=S.i,q=Q[i];
 var o=S.ord[i].map(function(k){return '<button type="button" class="opt" data-k="'+k+'" aria-pressed="false" style="margin-top:8px;line-height:1.4">'+q[1][k]+'</button>'}).join('')
 +'<button type="button" class="opt" data-k="" aria-pressed="false" style="margin-top:14px;line-height:1.4;font-size:.92rem;opacity:.85">Nunca pensei nisso</button>';
 tela(lb('Pergunta '+(i+1)+' de '+Q.length)+'<div style="height:5px;border-radius:99px;background:var(--chip);overflow:hidden;margin:6px 0 10px"><b style="display:block;height:100%;width:'+Math.round((i+1)/Q.length*100)+'%;background:#1F4E4A;border-radius:99px;transition:width .3s"></b></div>'
 +'<h3 class="t" style="font-size:1.3rem">'+q[0]+'</h3><div>'+o+'</div>'+'<button type="button" class="btn" data-jt="n" disabled style="margin-top:16px;opacity:.4">Continuar</button>');
 var v=document.getElementById('view'),c=v.querySelector('[data-jt="n"]');
 [].forEach.call(v.querySelectorAll('.opt'),function(b){b.addEventListener('click',function(){
  [].forEach.call(v.querySelectorAll('.opt'),function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');S.resp[i]=b.dataset.k;c.disabled=false;c.style.opacity=1})});
}
function calc(){var p={};K.forEach(function(k){p[k]=0});S.resp.forEach(function(k){if(k)p[k]++});
 var o=K.slice().sort(function(a,b){return p[b]-p[a]});
 if(!p[o[0]])return {a:null};
 return {a:o[0],b:p[o[1]]?o[1]:null,e:p[o[0]]===p[o[1]],d:new Date().toISOString().slice(0,10)}}
function res(r){
 if(!r.a)return tela(lb('Seu jeito de amar')+tt('Ainda não deu para ver')+'<div class="card" style="margin-top:10px"><p style="margin:0;line-height:1.55">Tudo bem. Muita gente nunca parou para pensar nisso.</p><p style="margin:12px 0 0;line-height:1.55">Nos próximos dias, repare: em que momento você sentiu amor? Foi uma palavra, um tempo junto, uma ajuda, um gesto lembrado ou um abraço? Depois volte e faça o teste de novo.</p></div>'+bt('Fazer de novo','re')+bt('Voltar para Minha jornada','j',1));
 var A=J[r.a],B=r.b&&J[r.b];
 tela(lb(S.modo==='c'?'O jeito do seu cônjuge':'Seu jeito de amar')+'<h3 class="t" style="color:#A9573F;font-size:1.7rem;margin-top:8px">'+A.n+'</h3>'+'<p style="margin:-2px 0 0;font-weight:700;color:#1F4E4A">'+A.t+'</p>'
 +'<div class="card" style="margin-top:10px"><p style="margin:0;line-height:1.55">'+A.d+'</p></div>'
 +(B?'<p style="margin:12px 2px 0;line-height:1.5">'+(r.e?'Outro jeito falou igualmente forte: <b>'+B.n+'</b> ('+B.t.toLowerCase()+').':'Também fala forte com você: <b>'+B.n+'</b> ('+B.t.toLowerCase()+').')+'</p>':'')
 +bt('Continuar','v'));}
function vers(){var A=J[S.r.a];
 tela(lb('O que a Bíblia mostra')+'<p class="verse" style="font-size:1.15rem;margin-top:14px">'+A.v+'</p><p class="small" style="margin:0 0 0 15px">'+A.r+' (NVI)</p>'
 +'<details class="ctx" style="margin-top:14px"><summary style="font-weight:700;cursor:pointer">Saiba mais sobre este texto</summary><p style="margin-top:8px;line-height:1.55">'+A.c+'</p></details>'+bt('Continuar','m'));}
function mentor(){
 tela(lb('Uma palavra do Mentor')+'<div class="card mb" style="margin-top:16px"><div class="steplabel">Mentor</div>'
 +'<p style="margin:4px 0 0;line-height:1.55">Quero te contar uma coisa que eu vejo muito nos casais. A gente costuma amar do jeito que gosta de ser amado. Um espera uma palavra, o outro mostra amor lavando a louça. Os dois amam, e os dois se sentem pouco amados. Percebe?</p>'
 +'<p style="margin:10px 0 0;line-height:1.55">Por isso esse resultado não é para cobrar. É para conversar.</p>'
 +'<p style="margin:10px 0 0;line-height:1.55">Gosto muito de uma frase do Rick Warren que diz assim: “Deus quer que você ame pessoas reais, não pessoas ideais.” Amar a pessoa real é aprender o jeito dela.</p></div>'
 +'<p class="small mbfonte" style="margin:0">Rick Warren, <i>Uma vida com propósitos</i></p>'+bt('Continuar','pa'));}
function palavras(){
 tela(lb('A primeira linguagem')+'<h3 class="t" style="color:#A9573F;font-size:1.6rem;margin-top:8px">Palavras de afirmação</h3><p style="margin:-2px 0 0;font-weight:700;color:#1F4E4A">Palavras que constroem</p>'
 +'<div class="card" style="margin-top:12px"><p style="margin:0;line-height:1.55">Para quem tem essa linguagem, uma frase sincera vale mais do que um presente caro. E uma crítica dura pode pesar por dias.</p></div>'
 +'<div class="card" style="margin-top:10px"><p style="margin:0;font-weight:700">Reconhecer</p><p style="margin:2px 0 0">“Eu vi o quanto você se esforçou.”</p>'
 +'<p style="margin:12px 0 0;font-weight:700">Agradecer</p><p style="margin:2px 0 0">“Obrigado por cuidar disso.”</p>'
 +'<p style="margin:12px 0 0;font-weight:700">Encorajar</p><p style="margin:2px 0 0">“Eu acredito em você.”</p></div>'
 +'<p style="margin:12px 2px 0;line-height:1.55">Mesmo que essa não seja a sua linguagem, pode ser a do seu cônjuge.</p>'+bt('Continuar','js'));}
function jesus(){
 tela(lb('Como Jesus fez')+'<p class="verse" style="font-size:1.15rem;margin-top:14px">Então ele lhe disse: “Filha, a sua fé a curou! Vá em paz e fique livre do seu sofrimento.”</p><p class="small" style="margin:0 0 0 15px">Marcos 5.34 (NVI)</p>'
 +'<details class="ctx" style="margin-top:14px"><summary style="font-weight:700;cursor:pointer">Saiba mais sobre este texto</summary><p style="margin-top:8px;line-height:1.55">Uma mulher sofria havia doze anos com uma hemorragia. Pela lei, era considerada impura (Levítico 15.25): vivia afastada e não podia tocar ninguém. Ela tocou o manto de Jesus escondida, no meio da multidão. Jesus podia deixá-la ir embora. Ele parou, procurou por ela e, diante de todos, a chamou de “filha”.</p></details>'
 +'<div class="card" style="margin-top:14px"><p style="margin:0;line-height:1.55">Antes de qualquer coisa, Jesus usou uma palavra para devolver àquela mulher o lugar que ela tinha perdido. No casamento, uma palavra dita na hora certa também levanta quem está do nosso lado.</p></div>'+bt('Continuar','p'));}
function passo(){var A=J[S.r.a],c=S.modo==='c';
 if(c)return juntos();
 tela(lb('Passo de hoje')+'<div class="card" style="margin-top:10px;border:1.5px solid #1F4E4A"><p style="margin:0;font-family:var(--display);font-size:1.2rem;line-height:1.4">Hoje, diga ao seu cônjuge uma frase específica de reconhecimento. Não só “você é ótimo”, mas “eu vi quando você…”.</p></div>'+'<p style="margin:12px 2px 0;line-height:1.5">E conte ao seu cônjuge o seu resultado: '+A.n+'.</p>'+'<p style="margin:16px 2px 4px;font-weight:700">Quer descobrir o jeito do seu cônjuge?</p>'
 +bt('Passar o celular para o seu cônjuge','c')+bt('Enviar o teste pelo WhatsApp','w',1)+'<p class="small" style="margin:16px 2px 0;line-height:1.5">Amanhã: Tempo de qualidade.</p>'+bt('Concluir o Dia 21','fim',1));}
function fim(r){S.r=r;S.modo='eu';var c=ls('fvp-jeito-c');if(c&&c.a)return juntos();
 tela(lb('Seu jeito de amar')+'<h3 class="t" style="color:#A9573F;font-size:1.7rem;margin-top:8px">'+J[r.a].n+'</h3>'+'<p style="margin:-2px 0 0;font-weight:700;color:#1F4E4A">'+J[r.a].t+'</p>'
 +'<div class="card" style="margin-top:10px"><p style="margin:0;line-height:1.55">'+J[r.a].d+'</p></div>'
 +'<p style="margin:16px 2px 4px;font-weight:700">Quer descobrir o jeito do seu cônjuge?</p>'
 +bt('Passar o celular para o seu cônjuge','c')+bt('Enviar o teste pelo WhatsApp','w',1)+bt('Refazer o meu teste','re',1)+bt('Voltar para Minha jornada','j',1));}
function juntos(){var e=ls('fvp-jeito'),c=ls('fvp-jeito-c'),ig=e.a===c.a;
 tela(lb('Vocês dois')+tt(ig?'Vocês sentem o amor do mesmo jeito':'Agora vocês sabem por onde começar')
 +'<div class="card" style="margin-top:10px"><p class="small" style="margin:0">Seu jeito</p><p style="margin:2px 0 0;font-family:var(--display);font-size:1.2rem;color:#A9573F">'+J[e.a].n+'</p><p class="small" style="margin:0">'+J[e.a].t+'</p>'
 +'<p class="small" style="margin:12px 0 0">Jeito do seu cônjuge</p><p style="margin:2px 0 0;font-family:var(--display);font-size:1.2rem;color:#A9573F">'+J[c.a].n+'</p><p class="small" style="margin:0">'+J[c.a].t+'</p></div>'
 +'<p style="margin:12px 2px 0;line-height:1.55">'+(ig?'Isso ajuda muito, mas não dispensa a conversa: o mesmo jeito pode ter detalhes diferentes para cada um.':'Cada um tende a amar do próprio jeito. A partir de hoje, vocês podem escolher amar no jeito do outro.')+'</p>'
 +'<div class="card" style="margin-top:12px;border:1.5px solid #1F4E4A"><p class="steplabel" style="color:#A9573F;margin:0 0 4px">Passo de hoje</p><p style="margin:0;font-family:var(--display);font-size:1.15rem;line-height:1.4">Escolham, cada um, um gesto no jeito do outro para fazer ainda esta semana.</p></div>'
 +'<p class="small" style="margin:16px 2px 0;line-height:1.5">Amanhã: Tempo de qualidade.</p>'+bt('Concluir o Dia 21','fim'));}
/* Cena do D21 (texto do Marco, 16/12): "Eu só queria que você percebesse" · v3 (16/12 22h): quem usa o app é quem NÃO percebeu; o cônjuge traz a novidade (gênero por fvp-papel); a distração é escolhida pela pessoa (fvp-d21-dist) */
var CT='Eu só queria que você percebesse';
function vt(a){return '<button type="button" class="btn ghost" data-jt="'+a+'" style="border:0;margin-top:6px;width:100%;font-weight:600">‹ Voltar</button>'}
function CJ(){var p='';try{p=localStorage.getItem('fvp-papel')||''}catch(e){}
 if(p==='esposa')return{n:'seu marido',de:'do seu marido',N:'Seu marido',p:'ele',o:'o',img:F2EL,eu:F2ELA,euG:'ela',euAlt:'Você'};
 if(p==='marido')return{n:'sua esposa',de:'da sua esposa',N:'Sua esposa',p:'ela',o:'a',img:F2ELA,eu:F2EL,euG:'ele',euAlt:'Você'};
 return{n:'seu cônjuge',de:'do seu cônjuge',N:'Seu cônjuge',p:'seu cônjuge',o:'o(a)',img:F2ELA,eu:F2EL,euG:'ele',euAlt:'Você'}}
var DIST=[['cel','O celular','sem tirar os olhos do celular'],['tv','Uma série ou filme na TV','sem tirar os olhos da TV'],['jogo','Um jogo na TV','sem tirar os olhos do jogo'],['vg','O videogame','sem largar o controle do videogame'],['trab','O trabalho','sem tirar os olhos do trabalho'],['casa','As tarefas da casa','sem parar de lavar a louça']];
function distAtual(){var k='';try{k=localStorage.getItem('fvp-d21-dist')||''}catch(e){}for(var i=0;i<DIST.length;i++)if(DIST[i][0]===k)return DIST[i];return DIST[0]}
function poseEu(r){var c=CJ(),k='cena-'+c.euG+'-'+distAtual()[0]+(r?'-r':'');return (typeof F2P!=='undefined'&&F2P[k])||''}
function quadro(fCj,fEu,pose){var c=CJ(),f=fCj||fEu;return (f?'<div style="background:#fff;border:1.5px solid #1F4E4A;border-radius:14px;padding:10px 12px;font-size:.95rem;line-height:1.4;color:#1E2E2A;position:relative;margin-bottom:12px">'+f+'<span style="position:absolute;bottom:-9px;'+(fCj?'left:22%':'right:22%')+';width:16px;height:16px;background:#fff;border-right:1.5px solid #1F4E4A;border-bottom:1.5px solid #1F4E4A;transform:rotate(45deg)"></span></div>':'')
 +(pose?'<img src="'+pose+'" alt="'+c.N+' chega e conta a novidade; você, distraíd'+(c.euG==='ela'?'a':'o')+'" style="display:block;width:100%;border-radius:10px"><div style="display:flex;justify-content:space-between;font-size:.78rem;color:#6B6257;margin-top:4px;padding:0 10%"><span>'+c.N+'</span><span>Você</span></div>':'')+(pose?'':'<div style="display:flex;justify-content:space-around;align-items:flex-end">'
 +'<figure style="margin:0;text-align:center"><img src="'+c.img+'" alt="'+c.N+'" style="height:140px;width:auto"><figcaption style="font-size:.78rem;color:#6B6257;margin-top:4px">'+c.N+'</figcaption></figure>'
 +'<figure style="margin:0;text-align:center">'+(pose?'<img src="'+pose+'" alt="Você, distraíd'+(c.euG==='ela'?'a':'o')+'" style="height:150px;width:auto">':'<img src="'+c.eu+'" alt="Você" style="height:140px;width:auto;transform:scaleX(-1)">')+'<figcaption style="font-size:.78rem;color:#6B6257;margin-top:4px">Você</figcaption></figure></div>')}
function escolhe(v,jt,cb){var b=v.querySelector('[data-jt="'+jt+'"]');[].forEach.call(v.querySelectorAll('.opt'),function(o){o.addEventListener('click',function(){[].forEach.call(v.querySelectorAll('.opt'),function(x){x.setAttribute('aria-pressed','false')});o.setAttribute('aria-pressed','true');if(cb)cb(o);b.disabled=false;b.style.opacity=1})})}
function cena(n){var c=CJ();
 if(n===1){tela(lb(CT+' · Antes da cena')+'<h3 class="t" style="font-size:1.35rem">Quando '+c.n+' chega em casa, o que costuma estar roubando a sua atenção?</h3>'
  +DIST.map(function(d){return '<button type="button" class="opt" data-k="'+d[0]+'" style="margin-top:8px" aria-pressed="false">'+d[1]+'</button>'}).join('')
  +'<button type="button" class="btn" data-jt="c1r" disabled style="margin-top:14px;opacity:.4">Continuar</button>');
  var v1=document.getElementById('view');escolhe(v1,'c1r',function(o){try{localStorage.setItem('fvp-d21-dist',o.dataset.k)}catch(e){}});var sk='';try{sk=localStorage.getItem('fvp-d21-dist')||''}catch(e){}var so=sk&&v1.querySelector('.opt[data-k="'+sk+'"]');if(so)so.click();return}
 if(n===2){var d=distAtual();tela(lb(CT+' · 2 de 4')+'<h3 class="t" style="font-size:1.35rem">A reação</h3>'
  +'<div class="card" style="margin-top:8px"><p style="margin:0 0 12px;line-height:1.5">Você responde, '+d[2]+':</p>'
  +quadro('','“Que bom! Ainda bem que deu certo.”',poseEu(1))+'</div>'
  +'<p style="margin:14px 2px 6px;font-weight:700">O que você acha que '+c.p+' sentiu?</p>'
  +['Ficou feliz mesmo assim','Ficou chatead'+c.o,'Sentiu que não foi vist'+c.o,'Não sei dizer'].map(function(t){return '<button type="button" class="opt" style="margin-top:8px" aria-pressed="false">'+t+'</button>'}).join('')
  +'<button type="button" class="btn" data-jt="c2r" disabled style="margin-top:14px;opacity:.4">Continuar</button>'+vt('c1r'));
  escolhe(document.getElementById('view'),'c2r');return}
}
function rev(n){var c=CJ();
 if(n===1)return tela(lb(CT+' · 1 de 4')+'<h3 class="t" style="font-size:1.35rem">A situação</h3>'
  +'<div class="card" style="margin-top:8px"><p style="margin:0 0 12px;line-height:1.5">'+c.N+' chega em casa animad'+c.o+' porque recebeu um elogio importante no trabalho. Começa a contar como foi o dia.</p>'
  +quadro('Amor, você não vai acreditar! Hoje me elogiaram na frente de todo mundo…','',poseEu())+'</div>'+bt('Continuar','c2')+vt('in'));
 tela(lb(CT+' · 3 de 4')+'<h3 class="t" style="font-size:1.35rem">O sentimento</h3>'
  +'<div class="card" style="margin-top:8px"><p style="margin:0 0 12px;line-height:1.5">Mais tarde, durante uma conversa, '+c.n+' diz:</p>'
  +quadro('<span style="font-weight:700;font-size:1.02rem">“Eu não queria apenas contar uma novidade. Queria que você ficasse feliz comigo. Que demonstrasse orgulho de mim.”</span>','',(typeof F2P!=='undefined'&&F2P['cena-sent-'+c.euG])||'').replace(/1\.5px solid #1F4E4A/g,'2.5px solid #A9573F')+'</div>'+bt('Continuar','c4')+vt('c2'));}
function percep(){var c=CJ();
 tela(lb(CT+' · 4 de 4')+'<h3 class="t" style="font-size:1.35rem">A percepção</h3>'
  +'<div class="card" style="margin-top:8px;border-left:4px solid #A9573F!important"><p class="steplabel" style="margin:0 0 4px">O que aconteceu aqui</p><p style="margin:0;font-family:var(--display);font-size:1.12rem;line-height:1.45">Vocês dois se amam. Mas, naquele momento, '+c.n+' queria compartilhar uma conquista e você não percebeu a importância daquele momento.</p></div>'
  +bt('Continuar','preta')+vt('c2r'));}
function preta(){
 tela('<div style="background:#000;border-radius:20px;padding:56px 22px;margin-top:20px;text-align:center"><p style="margin:0;font-family:var(--display);font-size:1.6rem;line-height:1.3;color:#F6EEDF">Às vezes, não falta amor.</p><p style="margin:12px 0 0;font-family:var(--display);font-size:1.6rem;line-height:1.3;color:#E8AE4C">Falta perceber como o outro precisa recebê-lo.</p></div>'
  +bt('Continuar','pq')+vt('c4'));}
function pergunta(){
 tela(lb('Para você')+'<h3 class="t" style="font-size:1.35rem">Você tem percebido as pequenas conquistas, os esforços e as necessidades emocionais '+CJ().de+'?</h3>'
  +['Quase sempre','Às vezes','Raramente','Nunca pensei nisso'].map(function(t,i){return '<button type="button" class="opt" data-i="'+i+'" style="margin-top:8px" aria-pressed="false">'+t+'</button>'}).join('')
  +'<div id="pqr"></div><button type="button" class="btn" data-jt="v" disabled style="margin-top:14px;opacity:.4">Continuar</button>'+vt('rv'));
 var R=['Que bom. Perceber é um jeito de amar, e hoje você vai entender ainda melhor como fazer isso.','Acontece com quase todo mundo. A correria tira a nossa atenção, e hoje vamos aprender por onde começar.','Obrigado pela sinceridade. Reconhecer isso já é o primeiro passo, e hoje vamos dar o próximo juntos.','Tudo bem. Muita gente nunca parou para pensar nisso, e hoje é um bom dia para começar.'];
 var v=document.getElementById('view');escolhe(v,'v',function(o){v.querySelector('#pqr').innerHTML='<p style="margin:12px 2px 0;line-height:1.5">'+R[+o.dataset.i]+'</p>'});}

/* 16/12 23h08 (Marco): o TESTE sai do Dia 21 e vai para o fim do pilar (Dia 25). Cada dia apresenta 1 linguagem e fecha com a mesma descoberta. */
function mentor(){
 /* 17/12 fala DELE (Ok) + Chapman + Pv 16.24 NVI; Warren saiu */
 tela(lb('Uma palavra do Mentor')+'<div class="card mb" style="margin-top:16px"><div class="steplabel">Mentor</div>'
 +'<p style="margin:4px 0 0;line-height:1.55">Quero compartilhar algo pessoal com vocês.</p>'
 +'<p style="margin:10px 0 0;line-height:1.55">Minha linguagem do amor, como ensina o conselheiro Gary Chapman, é Palavras de Afirmação. E posso dizer que sei o quanto isso pode fazer diferença na vida de alguém.</p>'
 +'<p style="margin:10px 0 0;line-height:1.55">Mas também sei que existe uma dificuldade: algumas pessoas têm dificuldade de elogiar, reconhecer ou expressar admiração. Às vezes, parece que elogiar o outro é colocá-lo acima de nós, como se reconhecer suas qualidades diminuísse o nosso próprio valor.</p>'
 +'<p style="margin:10px 0 0;line-height:1.55">Mas não é disso que se trata. Salomão já dizia: “As palavras agradáveis são como um favo de mel, são doces para a alma e trazem cura para os ossos” (Provérbios 16.24).</p>'
 +'<p style="margin:10px 0 0;line-height:1.55">Quando você diz '+(CJ().o==='a'?'à sua esposa':'ao seu marido')+' que admira algo '+(CJ().o==='a'?'nela':'nele')+', que ficou feliz com uma atitude ou que reconhece seu esforço, você não está apenas fazendo um elogio. Está comunicando que percebeu, que valorizou e que aquilo foi importante para você.</p>'
 +'<p style="margin:10px 0 0;line-height:1.55">E aqui está algo fundamental: amar alguém também é aprender a compreender como essa pessoa se sente amada.</p>'
 +'<p style="margin:10px 0 0;line-height:1.55">Nem sempre aquilo que faz você se sentir amado é o mesmo que faz seu cônjuge se sentir amado. Por isso, precisamos descobrir as características, as necessidades e a linguagem do outro.</p>'
 +'<p style="margin:10px 0 0;line-height:1.55">Não se trata apenas de amar. Trata-se também de aprender a demonstrar amor de uma maneira que o outro consiga perceber.</p>'
 +'</div><p class="small mbfonte" style="margin:0">Provérbios 16.24 (NVI)</p>'
 +'<div class="card" style="margin-top:12px;border-left:4px solid #E8AE4C!important"><p style="margin:0;line-height:1.55;font-style:italic;color:#1A1A1A!important">“As palavras agradáveis são como um favo de mel, são doces para a alma e trazem cura para os ossos.”</p><p class="small" style="margin:6px 0 0;color:#6B6257!important">Provérbios 16.24</p></div>'
 +bt('Continuar','pa')+vt('pq'));}
function passo(){
 tela(lb('Passo de hoje')+'<div class="card" style="margin-top:10px;border:1.5px solid #1F4E4A"><p style="margin:0;font-family:var(--display);font-size:1.2rem;line-height:1.4">Hoje, diga a '+CJ().n+' uma frase específica de reconhecimento. Não só “você é ótim'+(CJ().o==='a'?'a':'o')+'”, mas “eu vi quando você…”.</p></div>'
 +'<div class="card" style="margin-top:12px;border-left:4px solid #A9573F!important"><p style="margin:0;font-family:var(--display);font-size:1.08rem;line-height:1.45">Às vezes, o outro não se sente amado porque essa não é a linguagem dele.</p></div>'
 +'<p style="margin:12px 2px 0;line-height:1.5">No fim deste pilar, no Dia 25, vocês vão descobrir a linguagem de cada um.</p>'
 +'<p class="small" style="margin:16px 2px 0;line-height:1.5">Amanhã: Tempo de qualidade.</p>'+bt('Concluir o Dia 21','fim')+vt('js'));}

/* 16/12 23h18 · D21 = cena DELE "Eu só queria ouvir" (Palavras de afirmação). A cena da distração foi para o Dia 22 (cena-d22-distracao.js). Definições abaixo substituem as de cima. */
/* 17/12 (dele: letras pesadas): cena do D21 em versão leve */
(function(){if(document.getElementById('d21l-css'))return;var st=document.createElement('style');st.id='d21l-css';st.textContent='.d21l div[style*="border-radius:14px"]{background:#F3E6D2!important;border:1px solid rgba(31,78,74,.35)!important;font-weight:400!important;font-size:.9rem!important;line-height:1.4!important;padding:7px 10px!important;color:#1A1A1A!important}'+'.d21l div[style*="border-radius:14px"]>span{background:#F3E6D2!important;border-color:rgba(31,78,74,.35)!important}'+'.d21l .steplabel{font-size:.68rem!important;letter-spacing:.1em!important;font-weight:600!important;opacity:.7}';document.head.appendChild(st)})();
var CT='Eu só queria ouvir';
function imgJ(r){var c=CJ();if(typeof F2P==='undefined')return '';var k='cena-jantar-'+c.euG+(r===1?'-r':r?'-'+r:'');return F2P[k+'-ia']||F2P[k]||''}
function balao(t,lado,ext){return '<div style="background:#fff;border:1.5px solid #1F4E4A;border-radius:14px;padding:10px 12px;font-size:.95rem;line-height:1.4;color:#1E2E2A;position:relative;margin-bottom:12px;'+(ext||'')+'">'+t+'<span style="position:absolute;bottom:-9px;'+(lado==='cj'?'left:22%':'right:22%')+';width:16px;height:16px;background:#fff;border-right:1.5px solid #1F4E4A;border-bottom:1.5px solid #1F4E4A;transform:rotate(45deg)"></span></div>'}
function cena(n){var c=CJ();
 if(n===3)return cena3();
 if(n===1)return tela(lb('Pilar 5 · Escolha e amor · Dia 21')+'<h3 class="t" style="font-size:1.75rem;margin-top:6px;line-height:1.15">Cada pessoa sente o amor de um jeito</h3>'
  +'<div style="margin-top:16px;background:linear-gradient(160deg,rgba(62,127,119,.34),rgba(31,78,74,.28));border:1px solid rgba(232,174,76,.75);border-radius:22px;padding:22px 18px 18px;box-shadow:0 0 14px rgba(232,174,76,.18),inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)">'
  +'<p style="margin:0;line-height:1.55;color:#FAF0E2!important;font-size:1.05rem;font-weight:600">Nos próximos cinco dias, você vai conhecer cinco maneiras de demonstrar amor.</p>'
  +'<p style="margin:16px 0 0;padding-left:14px;border-left:3px solid #E8AE4C;line-height:1.5;color:#EFE6D6!important;font-size:1.05rem;font-style:italic">Às vezes a gente ama muito, mas do jeito que o outro não percebe.</p>'
  +'<div style="display:flex;align-items:center;gap:12px;margin-top:18px;background:linear-gradient(100deg,#E8AE4C,#F3DC9A);border-radius:999px;padding:11px 16px">'
  +'<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;width:30px;height:30px" fill="none" stroke="#1F4E4A" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 9 L5 4 L20 2 L21 6 Z"/><path d="M8 3.5 L10 7.5 M13 3 L15 7"/><path d="M10.5 12.5 L14.5 15 L10.5 17.5 Z" fill="#1F4E4A"/></svg>'
  +'<p style="margin:0;color:#1F4E4A!important;font-weight:700;line-height:1.3;font-size:.98rem">Hoje começamos com uma cena. Preste atenção.</p></div></div>'
  +'<button type="button" class="btn" data-jt="c1" style="margin-top:18px">Começar</button>');
 if(n===11)return tela(lb(CT+' · 1 de 5')+'<h3 class="t" style="font-size:1.35rem">A situação</h3>'
  +'<div class="card d21l" style="margin-top:8px">'
  +quadro('“Amor, olha! Fiz aquele risoto que você adora. Quis preparar algo especial pra nós.”','',imgJ())+'</div>'+bt('Continuar','c2')+vt('in'));
 tela(lb(CT+' · 2 de 5')+'<h3 class="t" style="font-size:1.35rem">A reação</h3>'
  +'<div class="card d21l" style="margin-top:8px">'
  +quadro('','“'+(c.euG==='ela'?'Obrigada':'Obrigado')+', amor. Está bom.”',imgJ(1))+'</div>'
  +bt('Continuar','c3')+vt('c1'));}
function cena3(){var c=CJ();
 tela(lb(CT+' · 3 de 5')+'<h3 class="t" style="font-size:1.35rem">A tentativa</h3>'
  +'<div class="card d21l" style="margin-top:8px"><p class="steplabel" style="margin:0 0 8px">Um pouco depois</p>'
  +balao('“Gostou mesmo? Fiz pensando em você.”','cj','margin-right:18%')+balao('“Gostei, sim!”','eu','margin-left:30%')
  +quadro('','',imgJ('t'))+'</div>'+bt('Continuar','c2r')+vt('c2'));}
function rev(n){var c=CJ();
 tela(lb(CT+' · 4 de 5')+'<h3 class="t" style="font-size:1.35rem">O sentimento</h3>'
  +'<div class="card d21l" style="margin-top:8px"><p class="steplabel" style="margin:0 0 8px">Mais tarde</p>'
  +quadro('“Sabe, eu não precisava de um elogio enorme. Só queria ouvir que você gostou, que percebeu o carinho que coloquei nisso.”','',(typeof F2P!=='undefined'&&F2P['cena-sent-'+c.euG])||'')+'</div>'+bt('Continuar','c4')+vt('c3'));}
function percep(){
 tela(lb(CT+' · 5 de 5')+'<h3 class="t" style="font-size:1.35rem">O que aconteceu aqui?</h3>'
  +'<div class="card" style="margin-top:8px;border-left:4px solid #A9573F!important"><p style="margin:0;font-size:1.02rem;line-height:1.6;font-weight:400;color:#1A1A1A!important">Você agradeceu pelo jantar, mas não percebeu que, por trás daquele prato, havia uma demonstração de carinho. '+CJ().N+' não queria apenas saber se você gostou da comida. Queria ouvir que você percebeu o cuidado e o amor colocados naquele gesto.</p></div>'
  +bt('Continuar','preta')+vt('c2r'));}
function preta(){
 tela('<div style="background:#000;border-radius:20px;padding:56px 22px;margin-top:20px;text-align:center"><p style="margin:0;font-family:var(--display);font-size:1.6rem;line-height:1.3;color:#F6EEDF">Às vezes, não falta presença.</p><p style="margin:12px 0 0;font-family:var(--display);font-size:1.6rem;line-height:1.3;color:#E8AE4C">Falta a palavra que faz o outro perceber que seu cuidado foi notado.</p></div>'
  +bt('Continuar','rv')+vt('c4'));}

/* 23h27 (Marco): suspense na abertura; depois da tela preta, "Você percebeu qual jeito de amar faltou?" e a devolutiva revela Palavras de afirmação. */
/* Formato reaproveitável para os Dias 21-25: cena → "Qual jeito de amar faltou?" → revelação.
   As linguagens já conhecidas (fvp-p5-conhecidas) aparecem marcadas "✓ você já conheceu". */
var P5L=[['pal','Palavras de afirmação','Palavras de afirmação'],['tem','Tempo de qualidade','Tempo de qualidade'],['ati','Ajuda nas tarefas','Atos de serviço'],['pre','Um presente','Presentes'],['toq','Um abraço','Toque físico']];
function p5Conhecidas(){try{return JSON.parse(localStorage.getItem('fvp-p5-conhecidas')||'[]')}catch(e){return []}}
function revelaLing(cfg){ /* cfg: {certa, ok, erro, prox, volta} */
 var K=p5Conhecidas(),O=P5L.slice();
 for(var i=O.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=O[i];O[i]=O[j];O[j]=t}
 var nome='';P5L.forEach(function(l){if(l[0]===cfg.certa)nome=l[2]});
 tela(lb('Você percebeu?')+'<h3 class="t" style="font-size:1.35rem">'+(cfg.perg||'Você percebeu qual jeito de amar faltou nessa cena?')+'</h3>'
  +O.map(function(o){var k=K.indexOf(o[0])>=0;return '<button type="button" class="opt" data-k="'+o[0]+'" style="margin-top:8px" aria-pressed="false">'+o[1]+(k?'<span style="display:block;font-size:.78rem;color:#1F4E4A;font-weight:600;margin-top:2px">✓ você já conheceu</span>':'')+'</button>'}).join('')
  +'<div id="rvr"></div><button type="button" class="btn" data-jt="'+cfg.prox+'" disabled style="margin-top:14px;opacity:.4">Continuar</button>'+vt(cfg.volta));
 var v=document.getElementById('view');
 escolhe(v,cfg.prox,function(o){var ok=o.dataset.k===cfg.certa;
  v.querySelector('#rvr').innerHTML='<div class="card" style="margin-top:14px;border-left:4px solid #A9573F!important"><p class="steplabel" style="margin:0 0 4px">'+(ok?(cfg.okL||'Isso mesmo!'):(cfg.erroL||'Olhe de novo'))+'</p><p style="margin:0;line-height:1.55">'+(ok?cfg.ok:cfg.erro)
   +'</p>'+(ok&&cfg.semNomeOk?'':'<p style="margin:10px 0 0;font-family:var(--display);font-size:1.15rem;color:#A9573F">Essa é a linguagem de hoje: '+nome+'.</p>')+'</div>';
  var K2=p5Conhecidas();if(K2.indexOf(cfg.certa)<0){K2.push(cfg.certa);try{localStorage.setItem('fvp-p5-conhecidas',JSON.stringify(K2))}catch(e){}}
  setTimeout(function(){var r=v.querySelector('#rvr');if(r&&r.scrollIntoView)r.scrollIntoView({behavior:'smooth',block:'center'})},80)});}
function revela(){revelaLing({certa:'pal',prox:'pq',volta:'preta',perg:'Qual jeito de amar faltou nessa cena?',okL:'Isso mesmo!',erroL:'Quase!',semNomeOk:1,
 ok:'Você identificou a linguagem do amor trabalhada nesta cena: Palavras de afirmação.',
 erro:'Observe novamente a cena. O que estava faltando não era um presente ou uma atitude, mas uma palavra que demonstrasse reconhecimento e carinho.'});}

/* 23h29 (Marco: "charme"): 5 cartas viradas = 5 linguagens, como fases bloqueadas. hoje = índice do dia (0 = D21). */
function cartas(hoje,virando){var K=p5Conhecidas();
 return '<div class="p5c" role="img" aria-label="Cinco jeitos de amar; hoje você descobre o '+(hoje+1)+'º">'+P5L.map(function(l,i){
  var aberta=(i<hoje&&K.indexOf(l[0])>=0)||(virando&&i===hoje&&false);
  return '<div class="cd'+(aberta?' open':'')+(i===hoje&&!virando?' hoje':'')+(virando&&i===hoje?' vira':'')+'" style="animation-delay:'+(i*.12)+'s"><div class="fc fr">?</div><div class="fc vs">'+l[2]+'</div></div>'}).join('')+'</div>'}
function virar(){setTimeout(function(){var c=document.querySelector('#view .p5c .cd.vira');if(c)c.classList.add('open')},900)}

/* 17/12 · PILAR 5 inteiro (Dias 21-25) num motor só, com o texto do Marco (versão bruta 17/12 12h26 + revisão aprovada "Claro").
   Cada dia = lista de telas (S). Ações 'x0','x1'… = índice da tela. P5GO(n) abre o dia n (menu da prévia). */
var P5={d:21};
function g(c,m,f){return c.o==='a'?f:m}
function nomeCj(){return CJ().n}
function img(k){return (window.P5IMG&&window.P5IMG[k])||(typeof F2P!=='undefined'&&F2P[k])||''}
function marc(t){return '<div style="border:1.5px dashed rgba(31,78,74,.45);border-radius:12px;padding:26px 14px;text-align:center;color:#6B6257;font-size:.9rem;line-height:1.45;background:#F3E6D2">🖼 Imagem em breve<br><span style="font-size:.82rem">'+t+'</span></div>'}
function fig(k,ph){var c=CJ(),s=k?img(k):'';
 if(!s)return marc(ph||'')+'<div style="display:flex;justify-content:space-between;font-size:.78rem;color:#6B6257;margin-top:4px;padding:0 10%"><span>'+c.N+'</span><span>Você</span></div>';
 return quadro('','',s)}
var P5SW=['21-1','21-2','21-3','22-2','23-1',/* 18/12: '23-2-ele' saiu; a cena 2 do 23 mudou e espera imagem nova */'24-1','24-2','24-3','25-1','25-2-ele'];P5SW.push('23-3-ele'); /* 18/12: Dia 23 cena 3, versão dele: ele fala na cama (esquerda), ela responde da porta (direita) */
function bals(F,kc){var c=CJ(),sw=kc&&(P5SW.indexOf(P5.d+'-'+kc)>=0||P5SW.indexOf(P5.d+'-'+kc+'-'+c.euG)>=0);
 function esq(q){return sw?q==='eu':q==='cj'}
 if(F.length===2&&F[0][0]!=='am'){var L=esq(F[0][0])?0:1,R=1-L;
  function b(j,lado){var cur=F[j][1].length<3;return '<div class="p5b" style="animation-delay:'+P5DL(F,j)+'s;'+(cur?'flex:0 0 auto;':'flex:'+Math.max(F[j][1].length,18)+' 1 0;')+'min-width:34%;'+(j===0?'margin-bottom:26px':'')+'">'+balao(P5W(cur?F[j][1]:'“'+F[j][1]+'”',P5DL(F,j)),lado,'margin-bottom:12px')+'</div>'}
  return '<div style="display:flex;gap:8px;align-items:flex-end">'+b(L,'cj').replace('flex:1;','flex:1;'+(L===0?'':''))+b(R,'eu')+'</div>'}
 return F.map(function(f,j){return '<div class="p5b" style="animation-delay:'+P5DL(F,j)+'s">'+bal1(f,P5DL(F,j))+'</div>'}).join('');function bal1(f,d0){if(f[0]==='am')return balao('<span style="font-size:.8rem;color:#6B6257">'+(c.euG==='ela'?'Amigo':'Amiga')+'</span><br>'+P5W('“'+f[1]+'”',d0),'cj','margin-right:16%');/* 18/12: f[2]==='c' = balão centralizado, seta no meio (quem fala está no centro da imagem) */if(f[2]==='c')return balao(P5W('“'+f[1]+'”',d0),'cj','margin:0 auto 12px;width:fit-content;max-width:80%').replace('left:22%','left:calc(50% - 8px)');var e=esq(f[0]);return balao(P5W('“'+f[1]+'”',d0),e?'cj':'eu',e?'margin-right:16%':'margin-left:22%')}}
/* ordem do rodízio do Marco (17/12): cartas reveladas D21 Toque · D22 Tempo · D23 Presentes · D24 Atos · D25 Palavras; sempre nomes do Chapman */
P5L=[['toq','Toque físico','Toque físico'],['tem','Tempo de qualidade','Tempo de qualidade'],['pre','Presentes','Presentes'],['ati','Atos de serviço','Atos de serviço'],['pal','Palavras de afirmação','Palavras de afirmação']];
(function(){if(document.getElementById('p5b-css'))return;var st=document.createElement('style');st.id='p5b-css';st.textContent='.p5zw{overflow:hidden;border-radius:14px;border:1px solid rgba(232,174,76,.45);margin:12px 0 0}.p5zoom{animation:p5zoom 14s ease-in-out forwards;transform-origin:50% 45%}@keyframes p5zoom{from{transform:scale(1)}to{transform:scale(1.05)}}@media (prefers-reduced-motion:reduce){.p5zoom{animation:none!important}}.p5b{opacity:0;animation:p5bin .5s ease forwards}.p5w{opacity:0;animation:p5win .45s ease forwards}@keyframes p5win{from{opacity:0}to{opacity:1}}@keyframes p5bin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}';document.head.appendChild(st);document.addEventListener('click',function(){[].forEach.call(document.querySelectorAll('.p5b,.p5w'),function(x){x.style.animation='none';x.style.opacity='1'})},true);})();
function P5T(t){return t.split(' ').length*0.14+0.7}
function P5DL(F,j){var d=0.4;for(var i=0;i<j;i++)d+=P5T(F[i][1])+0.4;return d}
function P5W(t,d0){var w=t.split(' '),k=0;return w.map(function(x){k++;return '<span class="p5w" style="animation-delay:'+(d0+0.25+k*0.14).toFixed(2)+'s">'+x+'</span>'}).join(' ')}
function vem(i){return 'x'+i}

/* ---------- textos (17/12 14h56: eixo do DESENCONTRO, textos aprovados do Marco; D21 fora da cena = rascunho do Claude) ---------- */
function D(n){var c=CJ(),eu=c.euG==='ela',o=eu?'a':'o',art=(c.o==='a'?'a ':'o ')+c.n,ele=c.p,fe=c.o==='a'||(c.o!=='o'&&c.euG==='ele'),dele=(fe?'dela':'dele'),de=c.de,oo=(fe?'a':'o')/* 18/12: Obrigada/Obrigado e outras palavras do cônjuge seguem a versão escolhida, nunca "o(a)" */,Q='Qual jeito de amar '+c.n+' precisava receber?';
 var AB3='Às vezes a gente ama muito, mas de um jeito que o outro não consegue receber.';
 if(n===21)return{t:'O lugar vazio',q:Q,ab:['Cada pessoa sente o amor de um jeito','Nos próximos cinco dias, você vai conhecer cinco maneiras de demonstrar amor.',AB3],
  S:[['ab'],
   ['ce','A chegada','',[['cj','Hoje foi difícil. A reunião deu tudo errado.'],['eu','Eita, amor… que aconteceu?']]/* 21/12 (Marco, versão final): antes 'Hã…'. Ele presta atenção e se preocupa, mas continua na poltrona. */,function(){/* 18/12 noite: cena 1 volta a ter imagem própria (d21-1), agora a nova clara, à noite. Antes usava a da cena 2 (d21-2). */return img('cena-p5-d21-1-'+c.euG)},'Noite. Você na poltrona da sala. '+c.N+' chega cansad'+oo+', com a bolsa.'],
   ['ce','A resposta','',[['eu','Ei, amor, você é muito competente. Eu tenho orgulho de você.'],['cj','Obrigad'+oo+', amor.']],function(){return img('cena-p5-d21-2-'+c.euG)},'Você inclinad'+o+' para a frente, na poltrona, com carinho.'],
   ['ce','O convite','Um pouco depois, '+c.N+' bate de leve no lugar vazio do sofá.',[['eu','Você é incrível, viu?']]/* 21/12 17h (Marco: "Aplica assim"): ela não fala; o pedido fica no gesto. Ele não percebe e só elogia, com carinho. Antes desta: cj 'Vem ficar aqui comigo?' / eu 'Tô bem aqui, amor. Mas quero que você saiba que é incrível.' *//* 21/12 (Marco, versão final): ela pede perto, ele responde com elogio sem sair da poltrona. Antes: eu 'Sério, amor. Você é uma pessoa muito dedicada.' / cj 'Eu sei que você acredita em mim.' */,function(){return img('cena-p5-d21-3-'+c.euG)},c.N+' no sofá, sozinh'+oo+', bate de leve a mão no lugar vazio ao lado, sem dizer nada. Você, na poltrona com o celular na mão, não percebe o gesto, levanta os olhos e elogia.'],
   ['ce','O desencontro','',[],function(){return img('cena-p5-d21-4-'+c.euG)},'Você volta ao celular. '+c.N+' puxa uma almofada e a abraça no colo, olhando para você do outro lado da sala.'],
   ['pr','Você disse as palavras certas.','Mas '+ele+' só precisava sentir você perto.'],
   ['qz','toq','Isso mesmo. As suas palavras foram verdadeiras, mas naquela noite o amor precisava chegar perto.','Olhe de novo para o sofá. As palavras foram certas. O que faltou foi proximidade.'],
   ['oq',['Você percebeu que '+(fe?'sua esposa':'seu marido')+' teve um dia difícil. '+(fe?'Ela':'Ele')+' chegou desabafando, contou as frustrações do dia e deixou transparecer o quanto estava '+(fe?'cansada':'cansado')+'.','Você ouviu, reconheceu que o dia tinha sido pesado e respondeu com palavras sinceras.','Mas, naquele momento, '+(fe?'ela':'ele')+' precisava de algo além das palavras: sentar perto, receber um abraço, sentir que você estava ali com '+(fe?'ela':'ele')+'.','Você percebeu a tristeza '+(fe?'dela':'dele')+', mas não o quanto '+(fe?'ela':'ele')+' precisava de você perto. Não faltou atenção ao que '+(fe?'ela':'ele')+' disse. Faltou acolher o que '+(fe?'ela':'ele')+' sentia.']],
   ['me',['Segundo o conselheiro Gary Chapman, no livro <i>As 5 linguagens do amor</i>, cada pessoa tem uma maneira principal de perceber o amor. E existe um erro muito comum: amar o outro do jeito que nós gostaríamos de ser amados.','Muitos casamentos enfraquecem não por falta de amor, mas por tentar agradar o outro da forma errada.',
     'O toque não se resume à intimidade do casal. Ele está nos gestos do dia a dia: a mão dada, um abraço demorado, um carinho no ombro, sentar perto.',
     'Para algumas pessoas, esses gestos dizem segurança e acolhimento. Mais do que qualquer frase. Percebe?'],'','',''],/* 21/12 noite (Marco: "Essa última citação não fez sentido", "O capítulo e o versículo também não", "Só tirar as frases já está bom"): saíram a frase do Henri Nouwen e Marcos 1.41 */
   ['en','Toque físico','Toque que acolhe.',[['Chegue perto','Quando '+c.n+' estiver cansad'+oo+', sente ao lado antes de falar.'],['Abrace ao chegar e ao sair','Um abraço demorado na porta muda o clima da casa.'],['Segure a mão','No sofá, no carro, na caminhada. Gestos pequenos e frequentes.']],'O toque sempre respeita a vontade e o momento do outro.'],
   /* 18/12 (Marco: "Tira essa tela pra mim"): tela "Como Jesus fez" do Dia 21 retirada. Para voltar, descomente a linha abaixo.
   ['js','Cheio de compaixão, Jesus estendeu a mão, tocou nele e disse: “Quero. Seja purificado!”','Marcos 1.41','Na época, a lei mandava o leproso viver isolado, longe de todos (Levítico 13.45-46). Fazia tempo que ninguém tocava naquele homem. Jesus poderia curar só com uma palavra, mas escolheu tocar.',
    ['O toque de Jesus não foi só parte da cura: foi acolhimento.','O amor também se mostra pela proximidade e por gestos concretos de carinho.']],
   */
   ['pa',['Hoje, quando '+c.n+' chegar, não fique só nas palavras.','Sente perto, segure a mão ou dê um abraço demorado.','Às vezes, chegar perto diz mais do que qualquer frase.']],
   ['fim','O acabamento começou.','Primeira carta revelada: Toque físico.']]};
 if(n===22)return{t:'Só termino aqui',q:Q,ab:['Cuidar de tudo ou estar junto?','Ontem foi o toque. Hoje, mais uma das cinco maneiras de demonstrar amor.'],
  S:[['ab'],
   ['ce','Sexta-feira, fim de tarde','',[['cj','Amor, vem! O filme vai começar.'],['eu',eu?'Já vou! Só termino as plantas, amanhã o jardim fica lindo pra gente.':'Já vou! Só termino o carro, amanhã a gente sai com ele limpinho.']],function(){return img('cena-p5-d22-1-'+c.euG)},c.N+' chama da janela. Você lá fora, cuidando '+(eu?'do jardim':'do carro')+'.'],
   ['ce','Mais tarde','',[['eu','Ué, já acabou?'],['cj','Acabou.']],function(){return img('cena-p5-d22-c2-'+c.euG)},c.N+' assiste ao filme sozinh'+oo+'. Quando você entra, a TV já mostra os créditos.'],
   ['ce','No dia seguinte','Sábado à tarde',[['cj','Amor, vamos tomar aquele café juntos?'],['eu','Vamos! Só vou terminar de arrumar isso aqui rapidinho.']],function(){return img('cena-p5-d22-4-'+c.euG)},c.N+' no sofá. Você organizando coisas pela casa.'],
   ['ce','O desencontro','',[],function(){return img('cena-p5-d22-5-'+c.euG)},'A cafeteira apita. '+c.N+' serve uma xícara só e toma o café sozinh'+oo+' à mesa. Você passa carregando uma caixa.'],
   ['pr','Você cuidou de tudo.','Menos do tempo de vocês dois.'],
   ['qz','tem','Isso mesmo. O cuidado estava presente, mas o que '+c.n+' mais desejava era você ao lado.','Olhe de novo. Não faltou dedicação. Faltou o momento juntos.'],
   ['oq',['Uma pessoa estava demonstrando amor por meio do cuidado, das tarefas e das atitudes.','A outra reconhecia esse esforço, mas sentia falta de algo que também era muito importante: compartilhar momentos juntos.','Não faltava dedicação. Não faltava intenção de cuidar.','O que faltava era compreender que, para aquela pessoa, estar junto, conversar e compartilhar o tempo também era uma forma essencial de receber amor.','Às vezes, estamos tão ocupados cuidando de tudo que esquecemos de cuidar do tempo que temos um com o outro.']],
   ['me',['Vou contar algo da minha casa. A minha linguagem é tempo de qualidade. A da minha esposa é atos de serviço.',
     'Ela demonstra carinho preparando o jantar, organizando a casa, cuidando dos detalhes. E eu me sinto amado quando ela está do meu lado, conversando, vendo um filme ou batendo um papo na mesa.',
     /* 21/12: a frase da tese saiu daqui (repetia nos Dias 21, 22, 24 e 25). Antes: 'Os dois estamos demonstrando amor. O desafio é aprender a reconhecer aquilo que faz o outro se sentir amado.' */
     'Rick Warren escreveu uma frase que eu gosto muito: “A maior expressão do amor é o tempo.” Tempo é a única coisa que, quando damos a alguém, não volta. Por isso diz tanto.'],'Rick Warren, <i>Uma vida com propósitos</i>, dia 16','Escolheu doze, designando-os apóstolos, para que estivessem com ele.','Marcos 3.14 (NVI) · Antes de qualquer tarefa, Jesus chamou os doze para estarem com ele.'],
   ['en','Tempo de qualidade','Presença sem pressa.',[['Olhe nos olhos','Quando seu cônjuge quiser conversar, interrompa o que está fazendo e ofereça atenção.'],['Deixe a tarefa esperar','Quando o outro chamar, vá primeiro.'],['Tenha um tempo marcado','Reserve momentos exclusivos para vocês, sem tarefas, telas ou interrupções.']],''],
   ['js','Escolheu doze, designando-os apóstolos, para que estivessem com ele, os enviasse a pregar','Marcos 3.14','Jesus subiu a um monte e chamou os que ele quis. Entre muitos que o seguiam, escolheu doze. O primeiro propósito do chamado não era uma tarefa: era estar com ele.',
    ['Antes de enviá-los para realizar uma missão, Jesus os chamou para estar com Ele.','A presença fazia parte do relacionamento que estava construindo com seus discípulos.','Jesus nos ensina que relacionamentos também são construídos pelo tempo compartilhado e pela convivência.']],
   /* 21/12: passo trocado para tempo juntos (o anterior puxava para atenção). Antes: 'Hoje, reserve 15 minutos só para vocês dois. Sem celular, televisão ou outras distrações.','Conversem, olhem nos olhos e escutem um ao outro.','Não precisa resolver nenhum problema. Apenas estejam presentes.' */
   ['pa',['Hoje, quando '+c.n+' chamar você para alguma coisa, vá primeiro. A tarefa espera.','Se o convite não vier, faça você: chame para um café, uma caminhada ou um filme.','Não precisa ser longo. O que importa é estar junto.'],1],
   ['fim','Segunda carta revelada.','Tempo de qualidade.']]};
 /* 18/12 (Marco: "Pode trocar"): título antes era 'A caixinha' */
 if(n===23)return{t:'O presente que não veio',q:Q,ab:['O que fica nas mãos depois do abraço?','Hoje, a terceira das cinco maneiras de demonstrar amor.'],
  S:[['ab'],
   /* 18/12 (Marco aprovou o novo roteiro do Dia 23: você ama com toque, o cônjuge com presentes; cena 4 = opção 1, na cama). Cenas antigas guardadas:
   ['ce','A chegada','Domingo à noite',[['eu','Que saudade de você!'],['cj','Eu também, amor.']],function(){return img('cena-p5-d23-1-'+c.euG)},'Você volta de três dias de viagem. Na porta, um abraço forte e um beijo.'],
   ['ce','O bilhete','',[['eu','Vem cá.']],function(){return img('cena-p5-d23-2-'+c.euG)},'Na geladeira, o bilhete '+de+': “Que bom que você chegou!” Você sorri e puxa '+art+' para um abraço demorado.'],
   ['ce','O carinho','',[['eu','Melhor lugar do mundo.']],function(){return img('cena-p5-d23-3-'+c.euG)},'No sofá, você deita a cabeça no colo '+de+', que faz carinho no seu cabelo.'],
   ['ce','A caixinha de lembranças','Mais tarde',[],function(){return img('cena-p5-d23-4-'+c.euG)},'Você já dormiu. '+c.N+' abre uma caixinha de lembranças afetivas: um ingresso antigo e um bilhete seu de anos atrás. Sorri discretamente e fecha.'],
   A cena 1 usa a imagem antiga do abraço na porta até chegar a nova; as cenas 2, 3 e 4 mostram "Imagem em breve" com a descrição. */
   /* 18/12 (Marco: balão errado): seta do "Que saudade!" no centro, sobre quem chega de viagem. A imagem atual mostra ele com a mala, então só serve na versão dele; na dela fica "Imagem em breve" até a nova. */
   /* 18/12 15h (Marco escreveu o roteiro do Dia 23: quem ficou preparou um presente; quem chegou está cansado e o momento fica para depois). Versão anterior (mala / na cama) guardada:
   ['ce','A chegada','Domingo à noite',[['eu','Que saudade!','c']],function(){return c.euG==='ele'?img('cena-p5-d23-1-ele'):''},'Você chega de três dias de viagem, larga a mala na porta e abraça '+art+' forte, quase '+(fe?'a':'o')+' tirando do chão.'],
   ['ce','A mala','',[['cj','Trouxe alguma coisinha de lá?'],['eu','Trouxe eu, ué!']],function(){return ''},'A mala aberta, só com roupas. '+c.N+' olha para dentro dela. Você ri e abraça '+(fe?'ela':'ele')+' de novo.'],
   ['ce','O sorriso pequeno','',[],function(){return ''},c.N+' sorri, mas sem brilho, e guarda as suas roupas no armário.'],
   ['ce','Na cama','Mais tarde',[],function(){return ''},'Noite, no quarto. Você dorme feliz, abraçad'+o+' com '+art+'. '+(fe?'Ela':'Ele')+', de olhos abertos, olha a mala vazia no canto do quarto.'],
   */
   /* 18/12 15h30 (Marco: "Mas ela não ganhou o presente... Ela imaginava que ganharia... Frustração"). O balão mostra o presente que o cônjuge esperava ganhar. Imagens novas do Marco. Versão anterior guardada:
   ['ce','A chegada','',[],function(){return c.euG==='ele'?img('cena-p5-d23-1-ele'):''},'Você chega de viagem puxando a mala de rodinhas. '+c.N+' espera na entrada. Os dois se abraçam com carinho.'],
   ['ce','A conversa','',[['cj','Como foi a viagem, amor?'],['eu','Foi boa, mas bem puxada. Tinha muita coisa para resolver.']],function(){return ''},c.N+' olha para você, sorrindo. Você responde, cansad'+o+'.'],
   ['ce','O descanso','',[['eu','Amor, estou muito cansad'+o+'. Vou tomar um banho e descansar um pouquinho.'],['cj','Claro, amor. Vai descansar.']],function(){return ''},'Você deixa a mala no quarto e se prepara para dormir. '+c.N+' fica acordad'+oo+' mais um instante.'],
   ['ce','A surpresa','',[],function(){return ''},c.N+' se deita ao seu lado, olha para você descansando e depois para o teto, pensativ'+oo+'. Num balão de pensamento, o presente embrulhado que '+(fe?'ela':'ele')+' tinha preparado para receber você. Um pequeno sorriso: o momento vai ter que esperar.'],
   */
   ['ce','A chegada','',[],function(){return img('cena-p5-d23n-1-'+c.euG)},'Você chega de viagem puxando a mala de rodinhas. '+c.N+' espera na entrada. Os dois se abraçam com carinho.'],
   ['ce','A conversa','',[['cj','Como foi a viagem, amor?'],['eu','Foi boa, mas bem puxada. Tinha muita coisa para resolver.']],function(){return img('cena-p5-d23n-2-'+c.euG)},c.N+' olha para você, sorrindo. Você responde, cansad'+o+'.'],
   ['ce','O descanso','',[['eu','Amor, estou muito cansad'+o+'. Vou tomar um banho e descansar um pouquinho.'],['cj','Claro, amor. Vai descansar.']],function(){return img('cena-p5-d23n-3-'+c.euG)},'Você deixa a mala no quarto e se prepara para dormir. '+c.N+' fica acordad'+oo+' mais um instante.'],
   ['ce','A surpresa','',[],function(){return img('cena-p5-d23n-4-'+c.euG)},c.N+' se deita ao seu lado e olha para o teto. Num balão de pensamento, o presente embrulhado que '+(fe?'ela':'ele')+' imaginou ganhar quando você voltasse. O presente não veio. '+(fe?'Ela':'Ele')+' não diz nada, mas fica frustrad'+oo+'.'],
   /* antes: ['pr','Você voltou cheio'+(o==='a'?'a':'')+' de saudade.',(fe?'Ela':'Ele')+' esperava um sinal de que foi lembrad'+oo+'.'], */
   /* antes (presente guardado): ['pr','Você chegou cansad'+o+' e foi descansar.',(fe?'Ela':'Ele')+' tinha preparado um jeito de dizer: senti sua falta.'], */
   ['pr','Você amou com um abraço.',(fe?'Ela':'Ele')+' esperava um presente.'],
   /* antes, o erro dizia: Olhe de novo para a caixinha. O carinho foi grande. O que faltou foi um sinal de lembrança. */
   /* antes: ['qz','pre','Isso mesmo. Não era sobre ganhar alguma coisa. Era sobre saber que, longe, você pensou '+(fe?'nela':'nele')+'.','Olhe de novo para a pergunta '+(fe?'dela':'dele')+' na cena da mala. O abraço foi grande. O que faltou foi um sinal de lembrança.'], */
   /* antes (presente guardado): ['qz','pre','Isso mesmo. Para '+c.n+', um presente pensado com carinho é um jeito de dizer “senti sua falta”. A surpresa só ficou para depois.','Olhe de novo para o balão de pensamento. O que '+c.n+' tinha preparado para receber você?'], */
   ['qz','pre','Isso mesmo. Você chegou e deu um abraço, o seu jeito de amar. '+c.N+' esperava um presente, mesmo simples, que dissesse “lembrei de você”.','Olhe de novo para o balão de pensamento. O que '+c.n+' esperava receber quando você voltasse?'],
   /* antes:
   ['oq',['Você demonstrou amor com abraços, beijos e carinho. Para você, estar perto e tocar quem ama é uma maneira natural de expressar o que sente.','Não era sobre ganhar alguma coisa. Era sobre perceber que, mesmo durante a viagem, você havia pensado n'+(fe?'ela':'ele')+'.','Às vezes, um objeto simples carrega uma mensagem muito maior: “Mesmo longe, lembrei de você.”']],
   */
   /* antes (versão da mala):
   ['oq',['Você voltou de viagem cheio'+(o==='a'?'a':'')+' de saudade e demonstrou amor do jeito mais natural para você: abraço apertado, carinho, ficar perto.','Mas '+art+' perguntou se você tinha trazido alguma coisinha. Não era interesse no objeto. Era vontade de saber que, mesmo longe, você tinha pensado n'+(fe?'ela':'ele')+'.','Você respondeu com mais um abraço. Deu amor do jeito que você gosta de receber.','Às vezes, um objeto simples carrega uma mensagem muito maior: “Mesmo longe, lembrei de você.”']],
   */
   /* antes (presente guardado):
   ['oq',['Você voltou de viagem cansad'+o+'. Abraçou '+art+', contou como foi e foi descansar. Não há nada de errado nisso.','Enquanto isso, '+art+' tinha preparado um presente para receber você. Para '+(fe?'ela':'ele')+', um presente escolhido com carinho é um jeito de dizer: “Senti sua falta. Pensei em você.”',(fe?'Ela':'Ele')+' entendeu o seu cansaço e guardou a surpresa para depois.','Quando a gente conhece a linguagem do outro, percebe esses gestos e abre espaço para eles, mesmo num dia cansativo.']],
   */
   ['oq',['Você voltou de viagem e abraçou '+art+' com carinho. Para você, o abraço diz tudo: “Senti sua falta.”','Mas '+art+' esperava um presente. Não pelo valor: para '+(fe?'ela':'ele')+', uma lembrancinha da viagem diz “mesmo longe, lembrei de você”.','O presente não veio. '+(fe?'Ela':'Ele')+' não reclamou nem cobrou. Só ficou em silêncio, frustrad'+oo+'.','Vocês dois se amam. Só falaram linguagens diferentes. Você não errou por estar cansad'+o+': conhecer a linguagem do outro é o que evita esse desencontro.']],
   ['me',['Presentear não é comprar amor. Também não é medir o sentimento pelo preço de alguma coisa.',
     /* 21/12: saiu 'Um presente pode ser simples: um bilhete, uma flor encontrada pelo caminho, o doce preferido.' (repetia o passo de hoje) */
     'O que dá sentido ao gesto não é quanto custou, mas a mensagem que ele carrega: “Eu lembrei de você.”',
     /* 18/12: linha nova. Antes (presente guardado): 'Para quem ama com presentes, preparar a surpresa já é um jeito de amar. Perceber esse gesto, mesmo cansado, e abrir espaço para ele também é amor.' */'Quem ama com presentes não é interesseir'+oo+'. Quando o presente não vem, o que pesa é a sensação de não ter sido lembrad'+oo+'.',
     'O conselheiro Gary Chapman resume assim: “Um presente é algo que a pessoa pode segurar nas mãos enquanto diz: ‘Olha, ele estava pensando em mim.’”'],'Gary Chapman, <i>As 5 linguagens do amor</i>','“Deixem-na em paz”, disse Jesus. “Por que a estão perturbando? Ela praticou uma boa ação para comigo.”','Marcos 14.6 (NVI) · Jesus não olhou para o preço do perfume. Viu o amor por trás do gesto.'],
   ['en','Presentes','Lembranças com significado.',[['Lembre as datas','Aniversários, conquistas e momentos importantes merecem atenção.'],['Traga algo pequeno','Não precisa ser caro. Pode ser algo que fez você lembrar '+de+'.'],['Deixe um bilhete','Uma mensagem escrita à mão pode virar uma lembrança guardada.']],''],
   ['js','“Deixem-na em paz”, disse Jesus. “Por que a estão perturbando? Ela praticou uma boa ação para comigo.”','Marcos 14.6','Poucos dias antes da cruz, Jesus jantava em Betânia. Uma mulher quebrou um frasco de perfume muito caro e o derramou sobre a cabeça dele. Alguns reclamaram: aquilo valia quase um ano de salário (Marcos 14.5).',
    ['Jesus defendeu aquela mulher e disse que o gesto dela seria lembrado onde o evangelho fosse anunciado (Marcos 14.9).','Ele não olhou para o preço. Reconheceu o amor e a intenção por trás do gesto.']],
   ['pa',['Hoje, deixe para '+art+' um pequeno sinal de que você pensou n'+(fe?'ela':'ele')+'.','Pode ser um bilhete, uma lembrança, uma flor ou algo simples. Não precisa gastar.','O importante é que o gesto diga: “Eu lembrei de você.”'],1],
   ['fim','Terceira carta revelada.','Presentes.']]};
 if(n===24)return{t:'Segunda, 7h',q:Q,ab:['Companhia ou uma mão?','Hoje, a quarta das cinco maneiras de demonstrar amor.'],
  S:[['ab'],
   ['ce','Segunda-feira, 7h','',[['eu','Amor, senta aqui um minutinho comigo. Fiz café.'],['cj','Não dá, amor. Tô atrasad'+oo+'!']],function(){return img('cena-p5-d24-1-'+c.euG)},'Manhã corrida. '+c.N+' passa uma camisa às pressas. Você sentad'+o+' à mesa, com uma caneca, puxa a cadeira ao lado.'],
   ['ce','O plano','',[['eu','Sábado a gente podia sair, só nós dois.'],['cj','Pode ser… Você viu minha pasta?'],['eu','Não vi, amor.']],function(){return img('cena-p5-d24-2-'+c.euG)},c.N+' procura uma pasta nas gavetas, sem parar. Você continua à mesa, animad'+o+'.'],
   ['ce','A saída','',[['eu','Te amo! Bom trabalho!'],['cj','Também…']],function(){return img('cena-p5-d24-3-'+c.euG)},c.N+' com a bolsa, a pasta e a marmita nos braços.'],
   ['ce','O desencontro','',[],function(){return img('cena-p5-d24-4-'+c.euG)},'A pasta escorrega. '+c.N+' equilibra tudo sozinh'+oo+' e fecha a porta com o pé. A cadeira que você puxou continua vazia.'],
   ['pr','Você ofereceu a sua companhia.',(fe?'Ela':'Ele')+' precisava de uma mão.'],
   ['qz','ati','Isso mesmo. A presença é importante, mas naquele momento '+c.n+' precisava de uma atitude prática.','Olhe de novo para a porta. Não faltou carinho. Faltou uma mão.'],
   ['oq',['Você estava tentando criar um momento a dois. Queria conversar, compartilhar um café e planejar um programa para o fim de semana.','Mas seu cônjuge estava tentando dar conta de tantas coisas que mal conseguia parar.','Para você, estar junto era uma maneira de demonstrar amor. Para '+ele+', naquele momento, uma atitude prática teria feito toda a diferença.']],
   ['me',['Nem sempre o que parece uma oportunidade de conexão é o que o outro consegue receber naquele momento.',
     'Uma pessoa pode estar oferecendo companhia com todo o carinho, enquanto a outra está precisando de uma atitude que torne seu dia mais leve.',
     /* 21/12: saiu a frase da tese, que repetia. Antes: 'Aprender a amar também é perceber o que o outro está precisando, e não apenas oferecer aquilo que gostaríamos de receber.' */
     'Martin Luther King Jr. pregou sobre esse trecho de Marcos em 1968 e disse: “Todo mundo pode ser grande, porque todo mundo pode servir.” No casamento, grandeza é pegar o peso do outro.'],'Martin Luther King Jr., sermão <i>O instinto de tambor-mor</i>, 1968','Pois nem mesmo o Filho do homem veio para ser servido, mas para servir e dar a sua vida em resgate por muitos.','Marcos 10.45 (NVI) · Jesus respondeu assim quando os discípulos discutiam quem seria o maior.'],
   ['en','Atos de serviço','Atitudes que aliviam.',[['Na correria, pergunte','“O que eu levo?”'],['Divida as responsabilidades','Não deixe que tudo fique nas mãos de uma pessoa.'],['Cumpra o combinado','A tarefa que você assumiu precisa ser feita.']],''],
   ['js','Quando desembarcaram, viram ali uma fogueira, peixe sobre brasas, e um pouco de pão.','João 21.9','Depois da ressurreição, alguns discípulos voltaram a pescar no mar da Galileia. Passaram a noite inteira sem pegar nada. De manhã, Jesus estava na praia, com o fogo aceso e a comida pronta. “Venham comer”, disse Jesus (João 21.12).',
    ['Depois de uma noite inteira de pesca, os discípulos encontraram Jesus na praia. Ele havia preparado uma fogueira, peixe e pão.','Jesus percebeu uma necessidade concreta e tomou a iniciativa de servir.','O amor também se manifesta quando percebemos o que o outro precisa e transformamos essa percepção em atitude. “Filhinhos, não amemos de palavra nem de boca, mas em ação e em verdade” (1 João 3.18).']],
   ['pa',['Hoje, observe o que está pesando para seu cônjuge.','Escolha uma responsabilidade que você possa assumir ou uma tarefa que possa facilitar o dia '+dele+'.','Pergunte: “O que eu posso assumir hoje?” Demonstre amor por meio de uma atitude concreta.'],1],
   ['fim','Quarta carta revelada.','Atos de serviço.']]};
 if(n===25)return{t:'O cartão',q:Q,ab:['O que o presente não diz','Último dia do pilar. Hoje você conhece a quinta maneira de demonstrar amor e descobre a sua.'],
  S:[['ab'],
   ['ce','O aniversário','Sábado',[['eu','Feliz aniversário, amor! Abre!'],['cj','Ai, o que será?']],function(){return img('cena-p5-d25-1-'+c.euG)},'Aniversário '+de+'. Você entrega um pacote bem embrulhado.'],
   ['ce','A surpresa','',[['cj','Amor! O perfume que eu queria!'],['eu','Eu sei. Você comentou.'],['cj','Obrigad'+oo+', amor.']],function(){return img('cena-p5-d25-2-'+c.euG)},'É o perfume que '+ele+' havia comentado semanas atrás.'],
   ['ce','A comemoração','À noite',[['am','Você é a pessoa mais generosa que eu conheço.'],['am','Obrigad'+(c.euG==='ela'?'o':'a')+' por cuidar de todo mundo, sempre.']],function(){return img('cena-p5-d25-3-'+c.euG)},'Amigos reunidos na casa. '+(c.euG==='ela'?'Um amigo':'Uma amiga')+' lê um cartão; '+c.n+' se emociona. Você sorri de longe, servindo os convidados.'],
   ['ce','A reflexão','Mais tarde',[],function(){return img('cena-p5-d25-4-'+c.euG)},'Sozinh'+oo+' na sala, '+c.n+' relê o cartão '+(c.euG==='ela'?'do amigo':'da amiga')+' e o guarda com cuidado.'],
   ['pr','Você lembrou do que '+ele+' queria ganhar.',(fe?'Ela':'Ele')+' queria ouvir o que significa para você.'],
   ['qz','pal','Isso mesmo. O presente foi carinho, mas '+c.n+' também precisava ouvir o quanto é important'+'e para você.','Olhe de novo para o cartão. O presente foi lembrado. Faltaram as palavras.'],
   ['oq',['Você prestou atenção no desejo do seu cônjuge e escolheu um presente especial.','Foi uma demonstração de carinho e consideração.','Mas existe algo que também faz diferença para '+ele+': ouvir palavras que expressem reconhecimento, admiração e o valor que tem na sua vida.','Às vezes, a pessoa recebe um presente com alegria, mas continua esperando ouvir aquilo que mais fortalece seu coração.']],
   ['me',[/* 21/12: saiu 'Você está oferecendo amor. Mas será que está oferecendo da maneira que o outro consegue receber?' (a tese repetia) */
     'Uma pessoa pode demonstrar carinho lembrando de um presente, escolhendo algo especial e prestando atenção nos desejos do cônjuge.',
     'Mas, para outra, ouvir “eu tenho orgulho de você”, “admiro quem você é” ou “você é muito importante para mim” pode ter um significado ainda maior.',
     'Não significa que o presente não tenha valor. Significa que o outro também precisa ouvir o que representa para você.',
     'O filósofo William James escreveu aos seus alunos, depois de receber deles um gesto de carinho: “O princípio mais profundo da natureza humana é o desejo de ser apreciado.” Uma palavra sua pode ser exatamente isso para '+ele+'.'],'William James, carta aos alunos, 1896','As palavras agradáveis são como um favo de mel, são doces para a alma e trazem cura para os ossos.','Provérbios 16.24'],
   ['en','Palavras de afirmação','Palavras que fortalecem.',[['Reconheça','Diga o que você admira no seu cônjuge.'],['Agradeça','Expresse o valor que as atitudes '+dele+' têm para você.'],['Encoraje','Use palavras que transmitam confiança e apoio.']],''],
   ['js','Então ele lhe disse: “Filha, a sua fé a curou! Vá em paz e fique livre do seu sofrimento.”','Marcos 5.34','Uma mulher sofria havia doze anos com uma hemorragia. Pela lei, era considerada impura (Levítico 15.25) e vivia afastada. No meio da multidão, tocou o manto de Jesus, escondida. Jesus parou, procurou por ela e ouviu toda a sua história (Marcos 5.33).',
    ['Jesus não só curou aquela mulher: no meio da multidão, parou, ouviu e a chamou de filha.','Nossas palavras também podem fazer alguém se sentir visto e amado.']],
   ['pa',['Hoje, diga ao seu cônjuge algo que você admira '+(fe?'nela':'nele')+'.','Não faça um elogio genérico.','Diga algo específico, verdadeiro e que talvez você ainda não tenha expressado em palavras.'],2],
   /* 21/12 (Marco: "aplicar tudo"): tela das 5 linguagens juntas antes do teste; no fechamento, o áudio do Mentor (espaço reservado), a chave e "Como usar a chave"; no fim, a ponte para o Pilar 6 */
   ['cl'],['te'],['vz'],['au'],['ch'],['uc'],
   ['fim','Pilar 5 concluído!','Você conheceu as cinco linguagens do amor.','Amanhã: Pilar 6 · Intimidade. Quando um conhece o jeito de amar do outro, a intimidade fica mais profunda a cada dia.']]};
}
function DX(n){var d=D(n),e=null;d.S=d.S.filter(function(x){if(x[0]==='en'){e=x;return false}return true});d.en=e;
 /* 18/12 (Marco: "Mesma coisa"): no Dia 22 a tela "Como Jesus fez" (Marcos 3.14) não aparece; o texto continua em D(22) para a tela que vai explicar tudo no último dia */
 /* 18/12 (Marco: "Pode tira a cena de Jesus"): no Dia 23 a tela "Como Jesus fez" (Marcos 14.6) também não aparece; o texto continua em D(23). */
if(n===22||n===23||n===24)/* 21/12: Dia 24 também sem a tela "Como Jesus fez" (João 21.9 já está no Dia 9); o versículo do dia, Marcos 10.45, está no Mentor */d.S=d.S.filter(function(x){return x[0]!=='js'});return d}
var P5DEMO={21:'pal',22:'ati',23:'toq',24:'tem',25:'pre'};
function qz2(s,nx,pv){var c=CJ(),dm=P5DEMO[P5.d],ct=s[1],nm={};P5L.forEach(function(l){nm[l[0]]=l[2]});
 var O=P5L.slice();for(var i=O.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=O[i];O[i]=O[j];O[j]=t}
 function grupo(g,t){return '<p style="margin:16px 2px 6px;font-weight:700;color:#FAF0E2!important;font-size:1.05rem">'+t+'</p><div class="qg" data-g="'+g+'">'+O.map(function(o){return '<button type="button" class="opt" data-g="'+g+'" data-k="'+o[0]+'" style="margin-top:6px;padding:10px 14px" aria-pressed="false">'+o[2]+'</button>'}).join('')+'</div>'}
 tela(lb('Você percebeu?')+'<h3 class="t" style="font-size:1.3rem">Complete a cena:</h3>'+grupo('a','Você amou com…')+grupo('b',(c.euG==='ele'?'Ela':'Ele')+' precisava de…')
  +'<div id="rvr"></div><button type="button" class="btn" data-jt="'+nx+'" disabled style="margin-top:14px;opacity:.4">Continuar</button>'+vt(pv));
 var v=document.getElementById('view'),R={},b=v.querySelector('[data-jt="'+nx+'"]');
 [].forEach.call(v.querySelectorAll('.opt'),function(o){o.addEventListener('click',function(){var g=o.dataset.g;[].forEach.call(v.querySelectorAll('.opt[data-g="'+g+'"]'),function(x){x.setAttribute('aria-pressed','false')});o.setAttribute('aria-pressed','true');R[g]=o.dataset.k;
  if(g==='a'){var q=v.querySelector('.qg[data-g="b"]');if(q&&q.scrollIntoView)setTimeout(function(){q.scrollIntoView({behavior:'smooth',block:'center'})},80)}
  if(R.a&&R.b){var ok=R.a===dm&&R.b===ct;
   v.querySelector('#rvr').innerHTML='<div class="card" style="margin-top:14px;border-left:4px solid #A9573F!important"><p class="steplabel" style="margin:0 0 4px">'+(ok?'Isso mesmo!':'Quase!')+'</p><p style="margin:0;line-height:1.55;color:#1A1A1A!important">'+(ok?s[2]:s[3])+'</p><p style="margin:10px 0 0;font-family:var(--display);font-size:1.12rem;line-height:1.35;color:#A9573F!important">Você amou com '+nm[dm]+'. '+(c.euG==='ele'?'Ela':'Ele')+' precisava de '+nm[ct]+'.</p></div>';
   var K2=p5Conhecidas();if(K2.indexOf(ct)<0){K2.push(ct);try{localStorage.setItem('fvp-p5-conhecidas',JSON.stringify(K2))}catch(e){}}
   b.disabled=false;b.style.opacity=1;setTimeout(function(){var r=v.querySelector('#rvr');if(r&&r.scrollIntoView)r.scrollIntoView({behavior:'smooth',block:'center'})},80)}})})}
function idx(tp){var S=DX(P5.d).S;for(var i=0;i<S.length;i++)if(S[i][0]===tp)return i;return -1}

/* ---------- telas ---------- */
function P5X(a){var i=+a,d=DX(P5.d),s=d.S[i],c=CJ(),nx=vem(i+1),pv=i?vem(i-1):'j';
 var nC=d.S.filter(function(x){return x[0]==='ce'}).length,kC=d.S.slice(0,i+1).filter(function(x){return x[0]==='ce'}).length;
 var tp=s[0];
 if(tp==='ab')return tela(lb('Pilar 5 · Escolha e amor · Dia '+P5.d)+'<h3 class="t" style="font-size:1.75rem;margin-top:6px;line-height:1.15">'+d.ab[0]+'</h3>'
  +'<div style="margin-top:16px;background:linear-gradient(160deg,rgba(62,127,119,.34),rgba(31,78,74,.28));border:1px solid rgba(232,174,76,.75);border-radius:22px;padding:22px 18px 18px;box-shadow:0 0 14px rgba(232,174,76,.18),inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)">'
  +'<p style="margin:0;line-height:1.55;color:#FAF0E2!important;font-size:1.05rem;font-weight:600">'+d.ab[1]+'</p>'
  +(d.ab[2]?/* 21/12: a frase "a gente ama muito, mas de um jeito que o outro não consegue receber" fica só no Dia 21 */'<p style="margin:16px 0 0;padding-left:14px;border-left:3px solid #E8AE4C;line-height:1.5;color:#EFE6D6!important;font-size:1.05rem;font-style:italic">'+d.ab[2]+'</p>':'')
  +'<div style="display:flex;align-items:center;gap:12px;margin-top:18px;background:linear-gradient(100deg,#E8AE4C,#F3DC9A);border-radius:999px;padding:11px 16px">'
  +'<svg width="30" height="30" viewBox="0 0 24 24" aria-hidden="true" style="flex:none;width:30px;height:30px" fill="none" stroke="#1F4E4A" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 9 L5 4 L20 2 L21 6 Z"/><path d="M8 3.5 L10 7.5 M13 3 L15 7"/><path d="M10.5 12.5 L14.5 15 L10.5 17.5 Z" fill="#1F4E4A"/></svg>'
  +'<p style="margin:0;color:#1F4E4A!important;font-weight:700;line-height:1.3;font-size:.98rem">Hoje começamos com uma cena. Preste atenção.</p></div></div>'
  +'<button type="button" class="btn" data-jt="'+nx+'" style="margin-top:18px">Começar</button>'+(P5.d===21?vt('j'):''));
 if(tp==='di'){tela(lb(d.t+' · Antes da cena')+'<h3 class="t" style="font-size:1.35rem">Quando '+c.n+' chega em casa, o que costuma estar roubando a sua atenção?</h3>'
  +DIST.map(function(x){return '<button type="button" class="opt" data-k="'+x[0]+'" style="margin-top:8px" aria-pressed="false">'+x[1]+'</button>'}).join('')
  +'<button type="button" class="btn" data-jt="'+nx+'" disabled style="margin-top:14px;opacity:.4">Continuar</button>'+vt(pv));
  var v1=document.getElementById('view');escolhe(v1,nx,function(o){try{localStorage.setItem('fvp-d21-dist',o.dataset.k)}catch(e){}});
  var sk='';try{sk=localStorage.getItem('fvp-d21-dist')||''}catch(e){}var so=sk&&v1.querySelector('.opt[data-k="'+sk+'"]');if(so)so.click();return}
 if(tp==='ce')return tela(lb(d.t+' · '+kC+' de '+nC)+'<h3 class="t" style="font-size:1.35rem">'+s[1]+'</h3>'
  +'<div class="d21l" style="margin-top:10px">'+(s[2]?'<p class="steplabel" style="margin:0 0 8px">'+s[2]+'</p>':'')+bals(s[3],kC)+(function(){var u=s[4]();if(u)return (P5.d>=21&&P5.d<=25)?'<div class="p5zw"><img class="p5zoom" src="'+u+'" alt="" style="display:block;width:100%;height:auto"></div>':'<img src="'+u+'" alt="" style="display:block;width:100%;height:auto;margin:12px 0 0;border-radius:14px;border:1px solid rgba(232,174,76,.45)">';return u?quadro('','',u):fig(null,s[5]||'')})()+'</div>'+bt('Continuar',nx)+vt(pv));
 if(tp==='oq')return tela(lb(d.t)+'<h3 class="t" style="font-size:1.35rem">O que aconteceu aqui?</h3>'
  +'<div class="card" style="margin-top:8px;border-left:4px solid #A9573F!important">'+s[1].map(function(p,j){return '<p style="margin:'+(j?'10px':'0')+' 0 0;font-size:1.02rem;line-height:1.6;color:#1A1A1A!important">'+p+'</p>'}).join('')+'</div>'+bt('Continuar',nx)+vt(pv));
 if(tp==='pr'){/* 21/12 (Marco: "Essa tela é boa, mas o visual me incomoda", "Talvez esse visual"): no estilo da tela "Fase 2 · O acabamento". Sem a caixa verde: etiqueta dourada, a última cena do dia com brilho suave, frase grande à esquerda (creme e dourado) e Continuar logo abaixo. Texto igual. */
  var pu='';for(var pk=i-1;pk>=0;pk--){if(d.S[pk][0]==='ce'){try{pu=d.S[pk][4]()}catch(z){}break}}
  if(!document.getElementById('p5prcss'))document.head.insertAdjacentHTML('beforeend','<style id="p5prcss">.p5primg{margin:18px 0 20px;border-radius:18px;overflow:hidden;box-shadow:0 0 0 1px rgba(232,174,76,.45),0 0 46px rgba(232,174,76,.30);animation:p5prin .8s ease-out both}.p5primg img{display:block;width:100%;aspect-ratio:3/2;object-fit:cover}@keyframes p5prin{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.p5primg{animation:none}}</style>');
  return tela('<span class="f2fase">Dia '+P5.d+' · '+d.t+'</span>'+(pu?'<div class="p5primg"><img src="'+pu+'" alt=""></div>':'<div style="height:28px"></div>')
  +'<h3 class="t" style="font-size:1.75rem;line-height:1.22;margin:4px 0 0;text-align:left"><span style="color:#F6EEDF">'+s[1]+'</span><br><span style="color:#E8AE4C">'+s[2]+'</span></h3>'
  +bt('Continuar',nx)+vt(pv))}
 if(tp==='qz')return qz2(s,nx,pv);
 if(tp==='me')return tela(lb('Uma palavra do Mentor')+'<div class="card mb" style="margin-top:16px"><div class="steplabel">Mentor</div>'
  +s[1].map(function(p,j){return '<p style="margin:'+(j?'10px':'4px')+' 0 0;line-height:1.55">'+p+'</p>'}).join('')+'</div>'
  +(s[2]?'<p class="small mbfonte" style="margin:0">'+s[2]+'</p>':'')
  +(s[3]?'<div class="card" style="margin-top:12px;border-left:4px solid #E8AE4C!important"><p style="margin:0;line-height:1.55;font-style:italic;color:#1A1A1A!important">“'+s[3]+'”</p><p class="small" style="margin:6px 0 0;color:#6B6257!important">'+s[4]+'</p></div>':'')
  +bt('Continuar',nx)+vt(pv));
 if(tp==='en')return tela(lb('A linguagem de hoje')+'<h3 class="t" style="font-size:1.6rem;margin-top:8px">'+s[1]+'</h3><p style="margin:0;font-size:.85rem;font-weight:400;color:#CFC4B2!important">'+s[2]+'</p>'
  +'<div class="card" style="margin-top:12px">'+s[3].map(function(x,j){return '<p style="margin:'+(j?'14px':'0')+' 0 0;font-weight:700;color:#1F4E4A!important">'+(j+1)+'. '+x[0]+'</p><p style="margin:2px 0 0;line-height:1.5">'+x[1]+'</p>'}).join('')+'</div>'
  +(s[4]?'<p style="margin:12px 2px 0;line-height:1.55;color:#EFE6D6!important">'+s[4]+'</p>':'')+bt('Continuar',nx)+vt(pv));
 if(tp==='js')return tela(lb('Como Jesus fez')+'<p class="verse" style="font-size:1.1rem;margin-top:10px">'+s[1]+'</p><p class="small" style="margin:0 0 0 15px">'+s[2]+' (NVI)</p>'
  +'<details class="ctx" style="margin-top:14px"><summary style="font-weight:700;cursor:pointer">Saiba mais sobre este texto</summary><p style="margin-top:8px;line-height:1.55">'+s[3]+'</p></details>'
  +'<div class="card" style="margin-top:10px">'+s[4].map(function(p,j){return '<p style="margin:'+(j?'10px':'0')+' 0 0;line-height:1.55;color:#1A1A1A!important">'+p+'</p>'}).join('')+'</div>'+bt('Continuar',nx)+vt(pv));
 /* 18/12 (Marco: "podemos tirar tbm e deixar uma tela explicativa tudo para o último dia"): no Dia 21, o bloco Toque físico sai do Passo de hoje; o texto continua guardado na tela 'en' de D(21) */
 if(tp==='pa'){var so=P5.d>=21&&P5.d<=24,/* 18/12: Dia 24 também sem o bloco da linguagem (decisão do pilar); texto continua em D(24) */en=so?null:d.en;/* Dia 23 também sem o bloco da linguagem (Presentes); texto continua em D(23) *//* Dia 22 também sem o bloco da linguagem; texto em D(22) */return tela(lb(so?'Passo de hoje':'A linguagem de hoje · Passo de hoje')+(en?'<h3 class="t" style="font-size:1.5rem;margin-top:6px">'+en[1]+'</h3><p style="margin:0;font-size:.85rem;color:#CFC4B2!important">'+en[2]+'</p>'+'<div class="card" style="margin-top:10px">'+en[3].map(function(x,j){return '<p style="margin:'+(j?'10px':'0')+' 0 0;line-height:1.45;color:#1A1A1A!important"><b style="color:#1F4E4A">'+x[0]+':</b> '+x[1]+'</p>'}).join('')+(en[4]?'<p style="margin:10px 0 0;font-size:.9rem;line-height:1.45;color:#6B6257!important">'+en[4]+'</p>':'')+'</div>':'')+'<p class="steplabel" style="margin:18px 2px 0">Faça valer a pena hoje</p>'
  +'<div class="card" style="margin-top:10px">'+s[1].map(function(p,j){return '<p style="margin:'+(j?'10px':'0')+' 0 0;font-size:1.02rem;line-height:1.55;color:#1A1A1A!important">'+p+'</p>'}).join('')+'</div>'
  +(s[2]===1?'':'<div class="card" style="margin-top:12px;border-left:4px solid #A9573F!important"><p style="margin:0;line-height:1.55;color:#1A1A1A!important">Às vezes, o outro não se sente amado porque essa não é a linguagem dele.</p><p style="margin:8px 0 0;line-height:1.55;color:#1A1A1A!important">Observe como '+c.n+' recebe amor e como você pode demonstrar de um jeito que faça sentido para '+c.p+'.</p></div>'
  +(s[2]===2?'':'<p style="margin:12px 2px 0;line-height:1.5;color:#EFE6D6!important">No Dia 25, vocês vão descobrir a linguagem de cada um.</p>'))
  +bt(P5.d===25?'Continuar':'Concluir o Dia '+P5.d,nx)+vt(pv))}
 if(tp==='te'){inicio('eu');var v=document.getElementById('view');var l=v.querySelector('.steplabel');if(l)l.textContent='Dia 25 · Descubra a sua linguagem';
  var p=v.querySelector('.card p');if(p)p.innerHTML='Gary Chapman popularizou a ideia das cinco linguagens do amor: cinco maneiras pelas quais as pessoas costumam expressar e perceber o amor. Agora é hora de olhar para você.';
  var p2=v.querySelectorAll('.card p')[1];if(p2)p2.innerHTML='São seis perguntas. Responda pensando no que faz você se sentir mais amad'+(c.euG==='ela'?'a':'o')+'. Não existe resposta certa ou errada: escolha o que mais representa você.';
  v.insertAdjacentHTML('beforeend',vt(pv));[].forEach.call(v.querySelectorAll('[data-jt="'+pv+'"]'),function(b){b.addEventListener('click',function(){acao(pv)})});return}
 if(tp==='vz')return tela(lb('Dia 25 · A vez '+c.de)+'<h3 class="t" style="font-size:1.4rem">Agora é a vez '+c.de+'</h3>'
  +'<div class="card" style="margin-top:10px"><p style="margin:0;line-height:1.55;color:#1A1A1A!important">Que tal '+c.p+' descobrir também como percebe o amor? Quando os dois responderem, vocês veem as duas linguagens lado a lado.</p></div>'
  +bt('Passar o celular para '+(c.o==='a'?'a ':'o ')+c.n,'c')+bt('Enviar o teste pelo WhatsApp','w',1)+bt('Continuar',nx,1));
 if(tp==='cl')return tela(lb('Dia 25 · As cinco linguagens')+'<h3 class="t" style="font-size:1.45rem">Cinco jeitos de dizer “eu te amo”</h3>'
  +'<div class="card" style="margin-top:12px">'+[['Toque físico','chegar perto','Dia 21'],['Tempo de qualidade','estar junto','Dia 22'],['Presentes','“eu lembrei de você”','Dia 23'],['Atos de serviço','uma mão na hora certa','Dia 24'],['Palavras de afirmação','ouvir o quanto você é importante','Dia 25']].map(function(x,j){return '<p style="margin:'+(j?'12px':'0')+' 0 0;line-height:1.4"><b style="color:#1F4E4A">'+x[0]+'</b><br><span style="color:#1A1A1A!important">'+x[1]+'</span> <span class="small" style="color:#6B6257">· '+x[2]+'</span></p>'}).join('')+'</div>'
  +'<p style="margin:14px 2px 0;line-height:1.55;color:#FAF0E2!important">Todo mundo fala um pouco das cinco. Mas uma delas fala mais alto no coração de cada um. Agora você vai descobrir a sua.</p>'
  +bt('Continuar',nx)+vt(pv));
 if(tp==='au')/* 21/12: espaço do áudio "Uma palavra do Mentor" do fechamento (cerca de 1 min, na voz do Marco), como no Pilar 2. Quando o áudio existir, trocar o card por um <audio controls src="..."> */return tela(lb('Uma palavra do Mentor')+'<div class="card mb" style="text-align:center;padding:22px 16px"><div class="steplabel">Mentor</div><p style="margin:10px 0 0;font-size:2rem" aria-hidden="true">🎧</p><p style="margin:8px 0 0;line-height:1.5;color:#1A1A1A!important">Áudio do Mentor sobre o Pilar 5, cerca de 1 minuto.</p><p class="small" style="margin:6px 0 0;color:#6B6257">Em breve. O Marco grava este áudio.</p></div>'
  +bt('Continuar',nx)+vt(pv));
 if(tp==='uc')return tela(lb('Como usar a chave')+'<h3 class="t" style="font-size:1.45rem">Iniciativa é não esperar o outro começar</h3>'
  +'<div class="card" style="margin-top:12px">'+['Quando perceber que '+c.n+' está precisando de algo, não espere o pedido.','Ame primeiro no jeito '+c.de+', mesmo que não seja o seu.','Se não souber o que fazer, pergunte: “O que faria você se sentir amad'+(c.o==='a'||(c.o!=='o'&&c.euG==='ele')?'a':'o')+' hoje?”'].map(function(p,j){return '<p style="margin:'+(j?'12px':'0')+' 0 0;line-height:1.5;color:#1A1A1A!important">'+(j+1)+'. '+p+'</p>'}).join('')+'</div>'
  +bt('Continuar',nx)+vt(pv));
 if(tp==='ch')return tela('<div style="background:linear-gradient(160deg,#2F6A63,#1F4E4A);border:1px solid rgba(232,174,76,.75);box-shadow:0 0 14px rgba(232,174,76,.18);border-radius:20px;padding:40px 22px;margin-top:16px;text-align:center"><p style="margin:0;font-family:var(--display);font-size:1.4rem;line-height:1.35;color:#F6EEDF">Amar é aprender a falar uma linguagem que talvez não seja a sua,</p><p style="margin:10px 0 0;font-family:var(--display);font-size:1.4rem;line-height:1.35;color:#E8AE4C">mas que faz toda a diferença para quem está ao seu lado.</p></div>'
  +'<div class="card" style="margin-top:16px;text-align:center"><p class="steplabel" style="margin:0">Chave do Pilar 5</p><p style="margin:6px 0 0;font-size:2rem" aria-hidden="true">🔑</p><p style="margin:2px 0 0;font-family:var(--display);font-size:1.5rem;color:#1F4E4A!important">Iniciativa</p>'
  +'<p style="text-align:left;font-size:1.05rem;margin-top:12px;font-style:italic;line-height:1.5;color:#1A1A1A!important;border-left:3px solid #E8AE4C;padding-left:12px">Mas Deus demonstra seu amor por nós: Cristo morreu em nosso favor quando ainda éramos pecadores.</p><p class="small" style="margin:4px 0 0 15px;text-align:left;color:#6B6257!important">Romanos 5.8 (NVI)</p>'
  +'<p style="margin:12px 0 0;line-height:1.55;text-align:left;color:#1A1A1A!important">Deus não esperou que estivéssemos prontos para nos amar. Ele tomou a iniciativa. No casamento, quem ama também não espera o outro começar: toma a iniciativa de compreender, aprender e demonstrar amor.</p></div>'
  +bt('Continuar',nx)+vt(pv));
 if(tp==='fim'){var h=P5.d-21;
  return (tela('<span class="f2fase">Dia '+P5.d+' concluído</span>'+casa()+'<h3 class="t" style="font-size:1.6rem;margin-top:4px">'+s[1]+'</h3>'
  +'<p style="margin:8px 2px 0;line-height:1.55">'+s[2]+'</p>'+cartas(h,true)+(s[3]?/* 21/12: ponte para o próximo pilar */'<p style="margin:14px 2px 0;line-height:1.55;color:#E8AE4C!important;font-weight:600">'+s[3]+'</p>':'')
  +'<div class="f2bar" role="img" aria-label="Dia '+P5.d+' de 40"><b style="width:'+(P5.d/40*100)+'%"></b></div><p class="small" style="margin:0 2px">Dia '+P5.d+' de 40 · Pilar 5 · Escolha e amor</p>'
  +(P5.d<25?bt('Ir para o Dia '+(P5.d+1)+' (prévia)','xn'):'')+bt('Voltar para Minha jornada','j',P5.d<25?1:0)),acende(),virar())}
}
/* 18/12 (Marco: "tirar a tela de continuar... deixar no touch"): só no Dia 21, navegação por toque como nos stories. Toque à direita ou deslizar para a esquerda avança; toque à esquerda ou deslizar para a direita volta. Na pergunta (qz) e na tela final os botões continuam. */
var P5TAP=null,P5TT=0;
function p5Toque(i){P5TAP=null;if(P5.d<21||P5.d>25)return;/* 18/12: Dias 21 a 25 com a mesma navegação *//* 18/12: Dias 22 e 23 com a mesma navegação do 21 */var v=document.getElementById('view');if(!v)return;var s=DX(P5.d).S[i],tp=s&&s[0];
 if(['ab','ce','pr','oq','me','js','pa'].indexOf(tp)<0)return;
 var nx='x'+(i+1),pv=i?'x'+(i-1):'';
 /* 20/12 (Marco: "Coloca um botão de começar", "Ficou vazio"): o botão de avançar (Começar, Continuar) volta a aparecer nas telas de texto; só nas cenas ele fica escondido. Os botões de voltar continuam escondidos: voltar é pela setinha. */
 [].forEach.call(v.querySelectorAll('[data-jt]'),function(b){if((tp==='ce'&&b.dataset.jt===nx)||b.dataset.jt===(pv||'j'))b.style.display='none'});
 P5TAP={nx:nx,pv:pv};
 /* 18/12: em "O que aconteceu aqui?", os parágrafos aparecem um de cada vez, a cada toque; com movimento reduzido, tudo de uma vez */
 if(tp==='oq'&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){var ps=[].slice.call(v.querySelectorAll('.card p'));if(ps.length>1){ps.forEach(function(p,j){if(j)p.style.display='none'});P5TAP.ps=ps;P5TAP.k=1;var nb=v.querySelector('[data-jt="'+nx+'"]');if(nb){nb.style.display='none';P5TAP.btn=nb}
  if(!document.getElementById('p5revcss'))document.head.insertAdjacentHTML('beforeend','<style id="p5revcss">.p5rev{animation:p5rev .6s ease-out both}@keyframes p5rev{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}</style>')}}
 var ok='';try{ok=localStorage.getItem('fvp-d21-toque')||''}catch(e){}
 if(false&&tp==='ab'&&!ok)/* 20/12: sem o aviso "Toque para continuar", porque agora a abertura tem o botão Começar */v.insertAdjacentHTML('beforeend','<p class="p5hint" style="margin:22px 0 0;text-align:center;font-size:.85rem;color:#CFC4B2;opacity:.85;animation:p5hint 1.8s ease-in-out infinite">Toque para continuar ›</p><style>@keyframes p5hint{0%,100%{opacity:.45}50%{opacity:.95}}@media (prefers-reduced-motion:reduce){.p5hint{animation:none!important}}</style>');
 /* 18/12 (Marco: "Coloca a setinha para voltar pequenininha... Pode ser até na borda superior"): setinha bem pequena para voltar, no alto à esquerda do conteúdo, menos na primeira tela */
 if(pv){v.insertAdjacentHTML('afterbegin','<div style="margin:-6px 0 2px -8px;text-align:left;line-height:0"><button type="button" class="p5volta" aria-label="Voltar" style="display:inline-flex;align-items:center;justify-content:center;width:32px;min-width:0;height:28px;margin:0;padding:0;background:transparent;border:0;color:rgba(246,238,223,.6);cursor:pointer;box-shadow:none"><svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 L8 12 L15 19"/></svg></button></div>');
  var vb=v.querySelector('.p5volta');if(vb)vb.addEventListener('click',function(){acao(pv)})}
 if(tp==='ce')p5Cheio(v);
 if(!v.dataset.p5t){v.dataset.p5t='1';var x0=0,y0=0;
  v.addEventListener('touchstart',function(e){var t=e.changedTouches[0];x0=t.clientX;y0=t.clientY},{passive:true});
  v.addEventListener('touchend',function(e){if(!P5TAP)return;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){P5TT=Date.now();/* 20/12 (Marco: "às vezes eu toco e acaba voltando"): deslizar só avança; voltar só pela setinha */if(dx<0)p5Vai(true)}},{passive:true});
  /* 18/12: enquanto o Mentor fala, o toque mostra a próxima fala (quem cuida disso é o próprio balão); depois da última fala, o toque no balão também navega */
  v.addEventListener('click',function(e){if(!P5TAP)return;var mb=v.querySelector('.mb');P5TAP.mbBusy=!!(mb&&mb.classList.contains('mbtyping'));
   if(mb&&!P5TAP.mbBusy&&mb._mbstep&&e.target.closest&&e.target.closest('.mb')&&!e.target.closest('button,a,summary,details,input')){e.stopPropagation();if(Date.now()-P5TT<500)return;p5Vai(true)}},true);
  v.addEventListener('click',function(e){if(!P5TAP||P5TAP.mbBusy||Date.now()-P5TT<500)return;if(e.target.closest&&e.target.closest('button,a,input,textarea,select,label,summary,details,.opt'))return;
   /* 20/12: o toque em qualquer lugar da tela só avança (antes, toque no terço esquerdo voltava) */p5Vai(true)})}}
/* 18/12 (Marco: "ampliar a foto... preencher mais a tela"): nas cenas do Dia 21, imagem de borda a borda, sem cortar os personagens, e balões + imagem centralizados no espaço que sobra */
function p5Cheio(v){var w=v.querySelector('.p5zw'),b=v.querySelector('.d21l');if(!w||!b)return;
 var cs=getComputedStyle(v),pl=parseFloat(cs.paddingLeft)||0,pr=parseFloat(cs.paddingRight)||0,pb=parseFloat(cs.paddingBottom)||0;
 w.style.margin='14px -'+pr+'px 0 -'+pl+'px';w.style.borderRadius='0';w.style.borderLeft='0';w.style.borderRight='0';
 function aj(){b.style.marginTop='';var r=v.getBoundingClientRect(),fim=0;[].forEach.call(v.children,function(e){var q=e.getBoundingClientRect();if(q.height)fim=Math.max(fim,q.bottom-r.top+v.scrollTop)});
  var sp=v.clientHeight-fim-pb;if(sp>12)b.style.marginTop=(10+Math.floor(sp/2))+'px'}
 var im=w.querySelector('img');if(im&&!im.complete)im.addEventListener('load',aj);aj()}
function p5Vai(fwd){var T=P5TAP;if(!T)return;var mb=document.querySelector('#view .mb.mbtyping');if(fwd&&mb&&mb._mbstep){mb._mbstep();return}
 if(!fwd&&T.ps&&T.k>1){T.k--;T.ps[T.k].style.display='none';T.ps[T.k].classList.remove('p5rev');return}try{localStorage.setItem('fvp-d21-toque','1')}catch(e){}if(fwd&&T.ps&&T.k<T.ps.length){var p=T.ps[T.k++];p.style.display='';p.classList.add('p5rev');if(T.k>=T.ps.length&&T.btn)T.btn.style.display='';return}if(fwd)acao(T.nx);else if(T.pv)acao(T.pv)}
var _P5X=P5X;P5X=function(a){var r=_P5X(a);p5Toque(+a);return r};
/* 18/12 noite (Marco: "deixa toda a tela como se fosse a casa, tira o verde" e "aproxima o balão da boca"): nas cenas com imagem nova (*-clara.jpg), a casa ocupa a tela inteira e os balões ficam sobre a imagem, com a ponta em quem fala. P5FS: por imagem, s = faixa horizontal com todos os personagens (fração da largura), h = topo da cabeça de cada um (L esquerda, R direita, A amiga/amigo), e = lado de quem é "você". Para voltar ao layout anterior, troque P5FSON para false. */
var P5FSON=true,P5FS={"d21-1-ela":{"s":[0.17,0.81],"h":{"L":[0.237,0.48],"R":[0.733,0.333]},"e":"L"},"d21-1-ele":{"s":[0.17,0.8],"h":{"L":[0.25,0.475],"R":[0.717,0.333]},"e":"L"},"d21-2-ela":{"s":[0.17,0.8],"h":{"L":[0.238,0.475],"R":[0.72,0.312]},"e":"L"},"d21-2-ele":{"s":[0.17,0.8],"h":{"L":[0.253,0.463],"R":[0.72,0.33]},"e":"L"},"d21-3-ela":{"s":[0.17,0.84],"h":{"L":[0.237,0.475],"R":[0.707,0.45]},"e":"L"},"d21-3-ele":{"s":[0.17,0.7],"h":{"L":[0.25,0.463],"R":[0.57,0.455]},"e":"L"},"d21-4-ela":{"s":[0.17,0.84],"h":{}},"d21-4-ele":{"s":[0.17,0.7],"h":{}},"d22-1-ela":{"s":[0.14,0.84],"h":{"L":[0.208,0.4],"R":[0.708,0.645]},"e":"R"},"d22-1-ele":{"s":[0.14,0.82],"h":{"L":[0.208,0.395],"R":[0.728,0.412]},"e":"R"},"d22-4-ela":{"s":[0.25,0.86],"h":{"L":[0.328,0.5],"R":[0.75,0.345]},"e":"R"},"d22-4-ele":{"s":[0.25,0.86],"h":{"L":[0.337,0.463],"R":[0.742,0.338]},"e":"R"},"d22-5-ela":{"s":[0.15,0.86],"h":{}},"d22-5-ele":{"s":[0.16,0.85],"h":{}},"d22-c2-ela":{"s":[0.24,0.84],"h":{}},"d22-c2-ele":{"s":[0.25,0.85],"h":{}},"d23n-1-ela":{"s":[0.38,0.72],"h":{}},"d23n-1-ele":{"s":[0.37,0.72],"h":{}},"d23n-2-ela":{"s":[0.26,0.71],"h":{"L":[0.353,0.275],"R":[0.55,0.325]},"e":"R"},"d23n-2-ele":{"s":[0.26,0.71],"h":{"L":[0.353,0.325],"R":[0.553,0.282]},"e":"R"},"d23n-3-ela":{"s":[0.12,0.57],"h":{"L":[0.192,0.263],"R":[0.47,0.407]},"e":"R"},"d23n-3-ele":{"s":[0.36,0.79],"h":{"L":[0.458,0.412],"R":[0.717,0.32]},"e":"L"},"d23n-4-ela":{"s":[0.14,0.56],"h":{}},"d23n-4-ele":{"s":[0.25,0.71],"h":{}},"d24-1-ele":{"s":[0.17,0.87],"h":{"L":[0.253,0.438],"R":[0.803,0.38]},"e":"L"},"d24-2-ela":{"s":[0.17,0.8],"h":{"L":[0.247,0.438],"R":[0.642,0.395]},"e":"L"},"d24-2-ele":{"s":[0.17,0.78],"h":{"L":[0.247,0.438],"R":[0.617,0.38]},"e":"L"},"d24-3-ela":{"s":[0.17,0.87],"h":{"L":[0.247,0.438],"R":[0.8,0.345]},"e":"L"},"d24-3-ele":{"s":[0.17,0.87],"h":{"L":[0.247,0.438],"R":[0.803,0.362]},"e":"L"},"d24-4-ela":{"s":[0.17,0.88],"h":{}},"d24-4-ele":{"s":[0.17,0.85],"h":{}},"d25-1-ela":{"s":[0.3,0.72],"h":{"L":[0.367,0.338],"R":[0.617,0.3]},"e":"L"},"d25-1-ele":{"s":[0.31,0.7],"h":{"L":[0.383,0.295],"R":[0.605,0.338]},"e":"L"},"d25-2-ela":{"s":[0.17,0.72],"h":{"L":[0.228,0.412],"R":[0.622,0.33]},"e":"R"},"d25-2-ele":{"s":[0.31,0.75],"h":{"L":[0.38,0.295],"R":[0.68,0.412]},"e":"L"},"d25-3-ela":{"s":[0.09,0.86],"h":{"A":[0.395,0.325]}},"d25-3-ele":{"s":[0.07,0.83],"h":{"A":[0.383,0.312]}},"d25-4-ela":{"s":[0.42,0.92],"h":{}}};
(function(){if(document.getElementById('p5fs-css'))return;var st=document.createElement('style');st.id='p5fs-css';st.textContent=
'.p5fs{position:absolute;inset:0;z-index:0;overflow:hidden;background:#1a1a18;pointer-events:none}'
+'.p5fsbg{position:absolute;inset:-30px;background-size:cover;background-position:center;filter:blur(18px) saturate(1.05);opacity:.95}'
+'.p5fsim{position:absolute;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 8%,#000 92%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 8%,#000 92%,transparent 100%)}'
+'.p5fsim img{display:block;width:100%;height:100%}'
+'.p5fstop{position:absolute;left:0;right:0;top:0;height:40%;background:linear-gradient(to bottom,rgba(10,26,23,.88) 0,rgba(10,26,23,.62) 45%,rgba(10,26,23,0) 100%)}'
+'.p5fsbal{position:absolute;max-width:60%;width:max-content}'
+'.p5fsbal>div{margin:0!important}'
+'#screen:has(#view .p5fs) .status,#screen:has(#view .p5fs) .topbar,#screen:has(#view .p5fs) .tabs{position:relative;z-index:3}'
+'#screen:has(#view .p5fs) .status{color:#F6EEDF}'
+'#view:has(.p5fs)>*:not(.p5fs){position:relative;z-index:3}'
+'#view:has(.p5fs)>h3,#view:has(.p5fs) .p5fssub{text-shadow:0 1px 8px rgba(0,0,0,.55)}';
document.head.appendChild(st)})();
function p5fsKey(u){var m=/cena-p5-(.+)-clara\.jpg/.exec(u||'');return m&&P5FS[m[1]]?m[1]:''}
function p5fsMonta(i){if(!P5FSON||P5.d<21||P5.d>25)return;var d=DX(P5.d),s=d.S[i];if(!s||s[0]!=='ce')return;
 var u=s[4](),k=p5fsKey(u);if(!k)return;var D=P5FS[k],v=document.getElementById('view');if(!v)return;
 var blk=v.querySelector('.d21l');if(!blk)return;
 var sub=s[2]?'<p class="steplabel p5fssub" style="margin:2px 0 0">'+s[2]+'</p>':'';
 blk.insertAdjacentHTML('beforebegin',sub);blk.remove();
 var c=CJ(),F=s[3]||[],e=D.e||'L';
 function lado(r){if(r==='am')return 'A';if(r==='eu')return e;return e==='L'?'R':'L'}
 var L=document.createElement('div');L.className='p5fs';
 L.innerHTML='<div class="p5fsbg" style="background-image:url(\''+u+'\')"></div><div class="p5fsim"><img src="'+u+'" alt=""></div><div class="p5fstop"></div>'
  +F.map(function(f,j){var t=f[0]==='am'?'<span style="font-size:.78rem;color:#6B6257">'+(c.euG==='ela'?'Amigo':'Amiga')+'</span><br>'+P5W('“'+f[1]+'”',P5DL(F,j)):P5W(f[1].length<3?f[1]:'“'+f[1]+'”',P5DL(F,j));
   return '<div class="p5fsbal d21l" data-l="'+lado(f[0])+'"><div class="p5b" style="animation-delay:'+P5DL(F,j)+'s">'+balao(t,'cj','')+'</div></div>'}).join('');
 v.insertBefore(L,v.firstChild);
 var im=L.querySelector('.p5fsim img');
 function aj(){if(!L.isConnected)return;var W=L.clientWidth,H=L.clientHeight;if(!W||!H)return;
  var x0=Math.max(0,D.s[0]-.03),x1=Math.min(1,D.s[1]+.03),Dw=W/(x1-x0),Dh=Dw/1.5;
  if(Dh>H*.92){Dh=H*.92;Dw=Dh*1.5}
  var left=W/2-(x0+x1)/2*Dw;left=Math.min(0,Math.max(W-Dw,left));
  var lr=L.getBoundingClientRect(),T=0;[].forEach.call(v.children,function(ch){if(ch===L)return;var q=ch.getBoundingClientRect();if(q.height&&q.top-lr.top<H*.5)T=Math.max(T,q.bottom-lr.top)});T+=10;
  var bs=[].slice.call(L.querySelectorAll('.p5fsbal'));bs.forEach(function(b){b.style.left='0';b.style.top='0'});
  var need=0;bs.forEach(function(b){var hd=D.h[b.dataset.l];if(!hd)return;need=Math.max(need,b.offsetHeight+16-hd[1]*Dh)});
  var top=Math.max(H-Dh-H*.06,T+need);top=Math.min(top,H-Dh-8);
  var w=L.querySelector('.p5fsim');w.style.left=left+'px';w.style.top=top+'px';w.style.width=Dw+'px';w.style.height=Dh+'px';
  var R=[];bs.forEach(function(b){var hd=D.h[b.dataset.l]||[(x0+x1)/2,.3],X=left+hd[0]*Dw,Y=top+hd[1]*Dh,bw=b.offsetWidth,bh=b.offsetHeight;
   var lx=b.dataset.l==='L'?X-bw*.3:b.dataset.l==='R'?X-bw*.7:X-bw/2;lx=Math.max(10,Math.min(W-10-bw,lx));var ty=Y-12-bh;
   R.forEach(function(o){if(lx<o.x+o.w+6&&lx+bw+6>o.x&&ty<o.y+o.h+6&&ty+bh+6>o.y)ty=Math.min(ty,o.y-bh-8)});
   ty=Math.max(T-4,ty);b.style.left=lx+'px';b.style.top=ty+'px';R.push({x:lx,y:ty,w:bw,h:bh});
   var tl=b.querySelector('.p5b>div>span');if(tl){var tx=Math.max(14,Math.min(bw-22,X-lx-8));tl.style.left=tx+'px';tl.style.right='auto'}})}
 if(im.complete)aj();else im.addEventListener('load',aj);aj();setTimeout(aj,60);
 if(!window._p5fsR){window._p5fsR=1;window.addEventListener('resize',function(){var x=document.querySelector('#view .p5fs');if(x&&x._aj)x._aj()})}
 L._aj=aj}
/* 18/12 noite: a ligação do bloco P5FS (versão com desfoque) foi tirada; ele fica guardado acima. */
/* 18/12 noite (Marco: "deixa toda a tela como se fosse a casa, tira o verde", "câmera que anda", "o balão tem que sair da boca dela"): nas cenas com imagem nova (*-clara.jpg), a imagem ocupa a tela inteira na altura, nítida, sem deslizar (18/12, Marco: "a câmera correndo ficou confuso"). Depois, "preciso que os dois apareçam": a imagem se encaixa na largura do celular mostrando o casal inteiro, e o espaço em cima e embaixo é preenchido com a cor do teto e do piso da própria imagem (P5FCC). A ponta do balão sai da boca de quem fala. O toque avança fala por fala; depois da última fala, o toque passa de tela. P5FC: por imagem, s = faixa com os personagens (fração da largura), h = [x e y do topo da cabeça, x e y da boca] de cada um (L esquerda, R direita, A amiga/amigo), e = lado de quem é "você". Para desligar a câmera e voltar ao layout verde de antes, troque P5FCON para false. (O bloco P5FS logo acima é a versão anterior, com desfoque; ficou guardado e não é mais chamado.) */
var P5FCC={"d21-1-ela":["#b1a28b","#b8a287"],"d21-1-ele":["#b4a28c","#b8a288"],"d21-2-ela":["#b0a18b","#b8a387"],"d21-2-ele":["#b1a28b","#b8a387"],"d21-3-ela":["#af9f89","#b7a184"],"d21-3-ele":["#b0a28d","#bba98e"],"d21-4-ela":["#ac9e88","#b7a184"],"d21-4-ele":["#b2a48d","#bba88e"],"d22-1-ela":["#ddd0c0","#565732"],"d22-1-ele":["#dbcfbf","#6d6d47"],"d22-4-ela":["#cdc0b1","#b1987a"],"d22-4-ele":["#cec0ae","#b1997b"],"d22-5-ela":["#cebfae","#ac9577"],"d22-5-ele":["#cebfad","#ac9577"],"d22-c2-ela":["#ccbca6","#af9878"],"d22-c2-ele":["#c8b8a2","#b09a79"],"d23n-1-ela":["#b59c83","#aa8a67"],"d23n-1-ele":["#b69d83","#ab8d6a"],"d23n-2-ela":["#c2ac94","#ae9070"],"d23n-2-ele":["#c3ac93","#af9271"],"d23n-3-ela":["#c5b097","#af9476"],"d23n-3-ele":["#b99e84","#a88965"],"d23n-4-ela":["#b59c80","#a1876b"],"d23n-4-ele":["#ae9477","#9c7f5f"],"d24-1-ele":["#cfbeae","#ab9071"],"d24-2-ela":["#ccbcad","#a89073"],"d24-2-ele":["#ccbcac","#ab9274"],"d24-3-ela":["#cfbfb0","#a98f72"],"d24-3-ele":["#cfbfaf","#a98f71"],"d24-4-ela":["#cebfb0","#a88f72"],"d24-4-ele":["#cebfaf","#a98f71"],"d25-1-ela":["#cabdae","#ad9477"],"d25-1-ele":["#cabdae","#b0977a"],"d25-2-ela":["#cebfb2","#ac957a"],"d25-2-ele":["#cabbaf","#af9679"],"d25-3-ela":["#c3b2a0","#a18567"],"d25-3-ele":["#bfaf9b","#a28667"],"d25-4-ela":["#b5a28e","#977756"]};
var P5FCON=true,P5FC={"d21-1-ela":{"s":[0.17,0.81],"h":{"L":[0.237,0.48,0.2748,0.5442],"R":[0.733,0.333,0.7192,0.3972]},"e":"L"},"d21-1-ele":{"s":[0.17,0.8],"h":{"L":[0.25,0.475,0.3045,0.5358],"R":[0.717,0.333,0.7022,0.3972]},"e":"L"},"d21-2-ela":{"s":[0.17,0.8],"h":{"L":[0.238,0.475,0.2726,0.5427],"R":[0.72,0.312,0.7131,0.4108]},"e":"L"},"d21-2-ele":{"s":[0.17,0.8],"h":{"L":[0.253,0.463,0.3038,0.5445],"R":[0.72,0.33,0.7085,0.4081]},"e":"L"},"d21-3-ela":{"s":[0.17,0.84],"h":{"L":[0.237,0.475,0.2795,0.5496],"R":[0.707,0.45,0.7015,0.5385]},"e":"L"},"d21-3-ele":{"s":[0.17,0.7],"h":{"L":[0.25,0.463,0.2985,0.5445],"R":[0.57,0.455,0.5585,0.5158]},"e":"L"},"d21-4-ela":{"s":[0.17,0.84],"h":{}},"d21-4-ele":{"s":[0.17,0.7],"h":{}},"d22-1-ela":{"s":[0.14,0.84],"h":{"L":[0.208,0.4,0.2311,0.4691],"R":[0.708,0.645,0.7126,0.6331]},"e":"R"},"d22-1-ele":{"s":[0.14,0.82],"h":{"L":[0.208,0.395,0.238,0.4627],"R":[0.728,0.412,0.7234,0.4783]},"e":"R"},"d22-4-ela":{"s":[0.25,0.86],"h":{"L":[0.328,0.5,0.3372,0.4902],"R":[0.75,0.345,0.7338,0.4092]},"e":"R"},"d22-4-ele":{"s":[0.25,0.86],"h":{"L":[0.337,0.463,0.3416,0.5134],"R":[0.742,0.338,0.7374,0.3863]},"e":"R"},"d22-5-ela":{"s":[0.15,0.86],"h":{}},"d22-5-ele":{"s":[0.16,0.85],"h":{}},"d22-c2-ela":{"s":[0.24,0.84],"h":{}},"d22-c2-ele":{"s":[0.25,0.85],"h":{}},"d23n-1-ela":{"s":[0.38,0.72],"h":{}},"d23n-1-ele":{"s":[0.37,0.72],"h":{}},"d23n-2-ela":{"s":[0.26,0.71],"h":{"L":[0.353,0.275,0.3613,0.3669],"R":[0.55,0.325,0.5223,0.4204]},"e":"R"},"d23n-2-ele":{"s":[0.26,0.71],"h":{"L":[0.353,0.325,0.3645,0.4079],"R":[0.553,0.282,0.5392,0.3739]},"e":"R"},"d23n-3-ela":{"s":[0.12,0.57],"h":{"L":[0.192,0.263,0.2105,0.3653],"R":[0.47,0.407,0.4815,0.5197]},"e":"R"},"d23n-3-ele":{"s":[0.36,0.79],"h":{"L":[0.458,0.412,0.4834,0.5268],"R":[0.717,0.32,0.7124,0.4015]},"e":"L"},"d23n-4-ela":{"s":[0.14,0.56],"h":{}},"d23n-4-ele":{"s":[0.25,0.71],"h":{}},"d24-1-ele":{"s":[0.17,0.87],"h":{"L":[0.253,0.438,0.2752,0.514],"R":[0.803,0.38,0.7984,0.4512]},"e":"L"},"d24-2-ela":{"s":[0.17,0.8],"h":{"L":[0.247,0.438,0.277,0.5092],"R":[0.642,0.395,0.6558,0.4225]},"e":"L"},"d24-2-ele":{"s":[0.17,0.78],"h":{"L":[0.247,0.438,0.277,0.5126],"R":[0.617,0.38,0.6355,0.4546]},"e":"L"},"d24-3-ela":{"s":[0.17,0.87],"h":{"L":[0.247,0.438,0.2756,0.5092],"R":[0.8,0.345,0.7954,0.3954]},"e":"L"},"d24-3-ele":{"s":[0.17,0.87],"h":{"L":[0.247,0.438,0.2724,0.5092],"R":[0.803,0.362,0.8007,0.4262]},"e":"L"},"d24-4-ela":{"s":[0.17,0.88],"h":{}},"d24-4-ele":{"s":[0.17,0.85],"h":{}},"d25-1-ela":{"s":[0.3,0.72],"h":{"L":[0.367,0.338,0.4132,0.4057],"R":[0.617,0.3,0.6078,0.3746]},"e":"L"},"d25-1-ele":{"s":[0.31,0.7],"h":{"L":[0.383,0.295,0.4084,0.3779],"R":[0.605,0.338,0.5865,0.4161]},"e":"L"},"d25-2-ela":{"s":[0.17,0.72],"h":{"L":[0.228,0.412,0.2649,0.4866],"R":[0.622,0.33,0.6035,0.3977]},"e":"R"},"d25-2-ele":{"s":[0.31,0.75],"h":{"L":[0.38,0.295,0.4086,0.3613],"R":[0.68,0.412,0.6606,0.4797]},"e":"L"},"d25-3-ela":{"s":[0.09,0.86],"h":{"A":[0.395,0.325,0.4019,0.4031]}},"d25-3-ele":{"s":[0.07,0.83],"h":{"A":[0.383,0.312,0.3968,0.4108]}},"d25-4-ela":{"s":[0.42,0.92],"h":{}}};
(function(){if(document.getElementById('p5fc-css'))return;var st=document.createElement('style');st.id='p5fc-css';st.textContent=
'.p5fc{position:absolute;inset:0;z-index:0;overflow:hidden;background:#1a1a18;pointer-events:none}'
+'.p5fccam{position:absolute;left:0;top:0}'
+'.p5fccam img{display:block;width:100%;height:100%;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 7%,#000 93%,transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 7%,#000 93%,transparent 100%)}'
+'.p5fcpan{transition:transform 10s ease-in-out}'
+'.p5fctop{position:absolute;left:0;right:0;top:0;height:34%;background:linear-gradient(to bottom,rgba(10,26,23,.86) 0,rgba(10,26,23,.55) 50%,rgba(10,26,23,0) 100%)}'
+'.p5fcbal{position:absolute;max-width:42%;width:max-content;opacity:0;transition:opacity .35s ease}'+'.p5fc .p5fcbal>div[style*="border-radius:14px"]{font-size:.76rem!important;line-height:1.28!important;padding:5px 8px!important;border-radius:11px!important}'
+'.p5fcbal.on{opacity:1}'
+'.p5fcbal>div{margin:0!important}.p5fcbal>div>span:last-child{display:none!important}'
+'.p5fcbal svg{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}'
+'@media (prefers-reduced-motion:reduce){.p5fccam,.p5fcpan,.p5fcbal{transition:none!important}}'
+'#screen:has(#view .p5fc) .status,#screen:has(#view .p5fc) .topbar,#screen:has(#view .p5fc) .tabs{position:relative;z-index:3}'
+'#screen:has(#view .p5fc) .status{color:#F6EEDF}'
+'#view:has(.p5fc)>*:not(.p5fc){position:relative;z-index:3}'
+'#view:has(.p5fc)>h3,#view:has(.p5fc) .p5fcsub{text-shadow:0 1px 8px rgba(0,0,0,.55)}';
document.head.appendChild(st)})();
function p5fcKey(u){var m=/cena-p5-(.+)-clara\.jpg/.exec(u||'');return m&&P5FC[m[1]]?m[1]:''}
function p5fcMonta(i){if(!P5FCON||P5.d<21||P5.d>25)return;var d=DX(P5.d),s=d.S[i];if(!s||s[0]!=='ce')return;
 var u=s[4](),k=p5fcKey(u);if(!k)return;var D=P5FC[k],v=document.getElementById('view');if(!v)return;
 var blk=v.querySelector('.d21l');if(!blk)return;
 blk.insertAdjacentHTML('beforebegin',s[2]?'<p class="steplabel p5fcsub" style="margin:2px 0 0">'+s[2]+'</p>':'');blk.remove();
 var c=CJ(),F=s[3]||[],e=D.e||'L',RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 function lado(r){if(r==='am')return 'A';if(r==='eu')return e;return e==='L'?'R':'L'}
 var L=document.createElement('div');L.className='p5fc';
 L.innerHTML='<div class="p5fccam"><img src="'+u+'" alt=""></div><div class="p5fctop"></div><div class="p5fccam p5fcb"></div>';
 v.insertBefore(L,v.firstChild);
 var cam=L.querySelectorAll('.p5fccam'),bx=cam[1],G={j:-1,t:0};
 var mk=document.createElement('i');mk.className='mb mbtyping';mk.style.display='none';v.appendChild(mk);
 function geo(){var W=L.clientWidth,H=L.clientHeight,lr=L.getBoundingClientRect(),Hb=H,T=0;
  var tb=document.querySelector('#screen .tabs');if(tb&&tb.offsetHeight){var q=tb.getBoundingClientRect();if(q.top>lr.top+H*.5&&q.top<lr.bottom)Hb=q.top-lr.top}
  [].forEach.call(v.children,function(ch){if(ch===L||ch===mk)return;var q=ch.getBoundingClientRect();if(q.height&&q.top-lr.top<H*.5)T=Math.max(T,q.bottom-lr.top)});
  var x0=Math.max(0,D.s[0]-.03),x1=Math.min(1,D.s[1]+.03),Dw=W/(x1-x0),Dh=Dw/1.5,top=Math.max(0,Math.min(Hb-Dh,T+8+((Hb-T-8)-Dh)*.55));return {W:W,H:H,Dw:Dw,Dh:Dh,T:T+8,top:top,x0:x0,x1:x1}}
 function vai(){var g=geo(),X=Math.min(0,Math.max(g.W-g.Dw,g.W/2-(g.x0+g.x1)/2*g.Dw)),C=P5FCC[k]||['#b0a28c','#b8a387'],m=g.top+g.Dh/2;L.style.background='linear-gradient(to bottom,'+C[0]+' 0,'+C[0]+' '+m+'px,'+C[1]+' '+m+'px,'+C[1]+' 100%)';[].forEach.call(cam,function(cm){cm.style.transform='translate('+X+'px,'+g.top+'px)'});return X}
 function tam(){var g=geo();[].forEach.call(cam,function(cm){cm.style.width=g.Dw+'px';cm.style.height=g.Dh+'px'});return g}
 function balao1(j){var f=F[j],sd=lado(f[0]),hd=D.h[sd],g=tam();if(!hd)return;
  var dir=sd==='R'?-1:1,mx=hd[2]*g.Dw,my=hd[3]*g.Dh;
  var t=f[0]==='am'?'<span style="font-size:.78rem;color:#6B6257">'+(c.euG==='ela'?'Amigo':'Amiga')+'</span><br>'+P5W('“'+f[1]+'”',RM?0:.15):P5W(f[1].length<3?f[1]:'“'+f[1]+'”',RM?0:.15);
  /* 18/12 (Marco: "Cortou a fala dele"): as falas anteriores continuam na tela; só se afastam se um balão fosse ficar em cima do outro */
  var b=document.createElement('div');b.className='p5fcbal d21l';b.innerHTML=balao(t,'cj','');bx.appendChild(b);
  var bw=Math.min(b.offsetWidth,g.W*.42),bh=b.offsetHeight;b.style.width=bw+'px';bh=b.offsetHeight;
  var lx=dir>0?mx+16:mx-16-bw,ty=my-bh*.72;
  var cx=(Math.min(mx,lx)+Math.max(mx,lx+bw))/2,X=vai(cx),v0=-X,v1=-X+g.W;
  lx=Math.max(v0+8,Math.min(v1-8-bw,lx));if(ty<g.T-g.top)ty=g.T-g.top;
  G.R=G.R||[];G.R.forEach(function(o){if(lx<o.x+o.w+6&&lx+bw+6>o.x&&ty<o.y+o.h+6&&ty+bh+6>o.y){var up=o.y-bh-6;ty=up>=g.T-g.top?up:o.y+o.h+6}});G.R.push({x:lx,y:ty,w:bw,h:bh});
  b.style.left=lx+'px';b.style.top=ty+'px';
  var ax,ay,p,q2;if(my>ty+bh-4){ax=Math.max(lx+16,Math.min(lx+bw-16,mx+dir*10));ay=ty+bh;p=[ax-8,ay-2];q2=[ax+8,ay-2]}
   else if(mx<lx){ax=lx;ay=Math.max(ty+14,Math.min(ty+bh-14,my-4));p=[ax+2,ay-8];q2=[ax+2,ay+8]}
   else if(mx>lx+bw){ax=lx+bw;ay=Math.max(ty+14,Math.min(ty+bh-14,my-4));p=[ax-2,ay-8];q2=[ax-2,ay+8]}
   else{ax=Math.max(lx+16,Math.min(lx+bw-16,mx));ay=ty;p=[ax-8,ay+2];q2=[ax+8,ay+2]}
  var tip=[mx+dir*3,my],o=[lx,ty];function r(a){return (a[0]-o[0]).toFixed(1)+','+(a[1]-o[1]).toFixed(1)}
  b.insertAdjacentHTML('beforeend','<svg width="1" height="1"><polygon points="'+r(p)+' '+r(tip)+' '+r(q2)+'" fill="#F3E6D2"/><polyline points="'+r(p)+' '+r(tip)+' '+r(q2)+'" fill="none" stroke="rgba(31,78,74,.45)" stroke-width="1.2" stroke-linejoin="round"/></svg>');
  setTimeout(function(){b.classList.add('on')},RM?0:120)}
 function prox(){if(!L.isConnected)return;clearTimeout(G.t);G.j++;if(G.j>=F.length){fim();return}balao1(G.j);
  if(G.j<F.length-1){var f=F[G.j];G.t=setTimeout(prox,(RM?0:150)+Math.max(1600,P5T(f[1])*1000+900))}else fim()}
 function fim(){mk.classList.remove('mbtyping');mk._mbstep=null}
 mk._mbstep=prox;
 function ini(){if(!L.isConnected)return;var g=tam(),x0=D.s[0]*g.Dw,x1=D.s[1]*g.Dw;
  if(!F.length){fim();vai();return}
  prox()}
 var im=L.querySelector('img');if(im.complete)ini();else{im.addEventListener('load',ini);tam();vai(.5*geo().Dw)}
 if(!window._p5fcC){window._p5fcC=1;v.addEventListener('click',function(ev){var x=document.querySelector('#view .p5fc'),m=document.querySelector('#view i.mb.mbtyping');if(!x||!m||!m._mbstep)return;
  if(ev.target.closest&&ev.target.closest('button,a,input,summary,details'))return;var r=v.getBoundingClientRect();if(ev.clientX>r.left+r.width*.33)m._mbstep();else if(typeof p5Vai==='function')p5Vai(false)})}}
var _P5X3=P5X;P5X=function(a){/* 20/12 (Marco: "a passagem de cena às vezes acho brusca demais"): guarda a imagem da cena que sai, sem balões, para a nova entrar por cima dela num esmaecimento */var ov=null;try{var o=document.querySelector('#view .p5fc');if(o){ov=o.cloneNode(true);[].forEach.call(ov.querySelectorAll('.p5fcbal'),function(b){b.parentNode.removeChild(b)})}}catch(z){}var r=_P5X3(a);window._p5fcOld=ov;try{p5fcMonta2(+a)}catch(z){}window._p5fcOld=null;return r};
/* 19/12 (Marco: "Pode colocar"): Dia 22 cena 2 ganhou falas; cabeça e boca dos dois nessa imagem. */
P5FC['d22-c2-ele']={s:[0.25,0.85],h:{L:[0.332,0.45,0.339,0.515],R:[0.767,0.33,0.768,0.395]},e:'R'};
/* 21/12 noite (Marco: "Falta daquela tela do filme passando as letrinhas", imagem nova "Veja se esta é melhor?"): Dia 22 cena 2, versão dele, com a TV no centro mostrando "FIM" e os créditos; ela encolhida na poltrona, ele chegando com a toalha. T = a TV, só para o balão não cobrir a tela. */
P5FC['d22-c2b-ele']={s:[0.14,0.81],h:{L:[0.196,0.464,0.202,0.534],R:[0.734,0.346,0.734,0.42],T:[0.345,0.36,0.345,0.53]},e:'R'};P5FCC['d22-c2b-ele']=['#baa893','#957a5d'];
P5FC['d22-c2b-ela']={s:[0.14,0.81],h:{L:[0.196,0.466,0.202,0.536],R:[0.742,0.348,0.732,0.42],T:[0.345,0.36,0.345,0.53]},e:'R'};P5FCC['d22-c2b-ela']=['#baa892','#947859'];P5FC['d22-c2c-ela']=P5FC['d22-c2b-ela'];P5FCC['d22-c2c-ela']=['#baa892','#947859'];/* 21/12 noite: mesma cena da versão dela, agora sem a mochila *//* 21/12 noite: versão dela, papéis trocados (ele encolhido na poltrona, ela chegando) */P5FC['d22-c2-ela']={s:[0.24,0.84],h:{L:[0.327,0.452,0.332,0.515],R:[0.769,0.353,0.761,0.42]},e:'R'};
/* 18/12 23h30: p5fcMonta2 substitui p5fcMonta (que fica acima, sem uso). Conversa em turnos, balão sem cobrir rosto, relógio único por cena, imagem nunca maior que o espaço abaixo do título. */
function p5fcMonta2(i){if(!P5FCON||P5.d<21||P5.d>25)return;var d=DX(P5.d),s=d.S[i];if(!s||s[0]!=='ce')return;
 var u=s[4](),k=p5fcKey(u);if(!k)return;var D=P5FC[k],v=document.getElementById('view');if(!v)return;
 var blk=v.querySelector('.d21l');if(!blk)return;
 blk.insertAdjacentHTML('beforebegin',s[2]?'<p class="steplabel p5fcsub" style="margin:2px 0 0">'+s[2]+'</p>':'');blk.remove();
 var c=CJ(),F=s[3]||[],e=D.e||'L',RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 function lado(r){if(r==='am')return 'A';if(r==='eu')return e;return e==='L'?'R':'L'}
 var L=document.createElement('div');L.className='p5fc';
 L.innerHTML='<div class="p5fccam"><img src="'+u+'" alt=""></div><div class="p5fctop"></div><div class="p5fccam p5fcb"></div>';
 v.insertBefore(L,v.firstChild);
 var cam=L.querySelectorAll('.p5fccam'),bx=cam[1],G={j:-1,t:0,u:0};clearTimeout(window._p5fcT);
 /* 20/12: passagem suave. Se vem de outra cena, a imagem antiga fica por cima e some em 0,6 s; se vem de uma tela de texto, a imagem nova aparece aos poucos. A imagem não se mexe. A primeira fala espera o esmaecimento. A imagem da próxima cena já é carregada agora. */
 var OLD=window._p5fcOld;if(!RM){if(OLD){OLD.style.pointerEvents='none';OLD.style.transition='opacity .6s ease';L.parentNode.insertBefore(OLD,L.nextSibling);requestAnimationFrame(function(){requestAnimationFrame(function(){OLD.style.opacity='0'})});setTimeout(function(){if(OLD.parentNode)OLD.parentNode.removeChild(OLD)},750);G.fade=500}else{var IM0=L.querySelector('img');if(IM0&&IM0.animate)IM0.animate([{opacity:0},{opacity:1}],{duration:600,easing:'ease'});G.fade=350}}
 try{var NS=d.S[i+1];if(NS&&NS[0]==='ce'){var PI=new Image();PI.src=NS[4]()}}catch(z){}
 try{tam();vai()}catch(z){}
 /* 18/12 23h55 (Marco: "Pode fazer assim", "3 segundos não é muito?"): depois da última fala, a cena passa sozinha para a próxima, 1,5 s depois do tempo de leitura dessa fala; cena sem fala passa em 3 s. A última cena de cada dinâmica (antes da reflexão) espera o toque. O toque adianta a qualquer momento. */
 var ult=!(d.S[i+1]&&d.S[i+1][0]==='ce');
 var mk=document.createElement('i');mk.className='mb mbtyping';mk.style.display='none';v.appendChild(mk);
 function geo(){var W=L.clientWidth,H=L.clientHeight,lr=L.getBoundingClientRect(),Hb=H,T=0;
  var tb=document.querySelector('#screen .tabs');if(tb&&tb.offsetHeight){var q=tb.getBoundingClientRect();if(q.top>lr.top+H*.5&&q.top<lr.bottom)Hb=q.top-lr.top}
  /* 20/12 (Marco: "a passagem de cena não funcionou"): a imagem antiga, que some por cima, não conta como título; antes ela empurrava a cena e o balão para baixo da tela */[].forEach.call(v.children,function(ch){if(ch===L||ch===mk||(ch.classList&&ch.classList.contains('p5fc')))return;var q=ch.getBoundingClientRect();if(q.height&&q.top-lr.top<H*.5)T=Math.max(T,q.bottom-lr.top)});
  var x0=Math.max(0,D.s[0]-.03),x1=Math.min(1,D.s[1]+.03),Dw=W/(x1-x0),Dh=Dw/1.5,av=Hb-T-16;/* 18/12 23h30: imagem nunca maior que o espaço abaixo do título */if(av>120&&Dh>av){Dw=Math.max(W,av*1.5);Dh=Dw/1.5}var top=Math.max(0,Math.min(Hb-Dh,T+8+((Hb-T-8)-Dh)*.55));return {W:W,H:H,Dw:Dw,Dh:Dh,T:T+8,top:top,x0:x0,x1:x1}}
 function vai(){var g=geo(),X=Math.min(0,Math.max(g.W-g.Dw,g.W/2-(g.x0+g.x1)/2*g.Dw)),C=P5FCC[k]||['#b0a28c','#b8a387'],m=g.top+g.Dh/2;L.style.background='linear-gradient(to bottom,'+C[0]+' 0,'+C[0]+' '+m+'px,'+C[1]+' '+m+'px,'+C[1]+' 100%)';[].forEach.call(cam,function(cm){cm.style.transform='translate('+X+'px,'+g.top+'px)'});return X}
 function tam(){var g=geo();[].forEach.call(cam,function(cm){cm.style.width=g.Dw+'px';cm.style.height=g.Dh+'px'});return g}
 /* 18/12 23h30 (Marco: "Ela fala e depois ele fala", "Não deixa parado", "Tem hora que acelera as falas"): conversa em turnos. Uma fala por vez, na ordem do roteiro; quando entra a fala seguinte, a anterior sai. Cada fala fica o tempo de aparecer e ser lida (mínimo 2,5 s). O balão nunca cobre o rosto de ninguém e a ponta não atravessa outro rosto: o balão testa lugares ao lado da boca, mais acima, mais abaixo e acima da cabeça, em largura normal ou mais estreita, e fica no melhor. Um único relógio por cena, cancelado a cada toque e a cada troca de tela; dois toques em menos de 0,4 s contam como um. */
 function rostos(g){var R=[];for(var q in D.h){var h=D.h[q];if(!h||h.length<4)continue;var hx=h[0]*g.Dw,hy=h[1]*g.Dh,ux=h[2]*g.Dw,uy=h[3]*g.Dh,S=Math.max(uy-hy,.075*g.Dh),cx=(hx+ux)/2;R.push({x:cx-S*.62,y:uy-S*1.12,w:S*1.24,h:S*1.54,my:uy,S:S})}return R}
 function area(a,b){var w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);return w>0&&h>0?w*h:0}
 function ponta(b,mx,my,dir){if(my>b.y+b.h-4)return [Math.max(b.x+16,Math.min(b.x+b.w-16,mx+dir*10)),b.y+b.h];if(mx<b.x)return [b.x,Math.max(b.y+14,Math.min(b.y+b.h-14,my-4))];if(mx>b.x+b.w)return [b.x+b.w,Math.max(b.y+14,Math.min(b.y+b.h-14,my-4))];return [Math.max(b.x+16,Math.min(b.x+b.w-16,mx)),b.y]}
 function lugar(el,mx,my,dir,g,v0,v1,fc){var y0=Math.max(g.T-g.top,g.Dh*.08),y1=g.Dh-6,meu=null,best=null,bs=1e18,i,wi;
  for(i=0;i<fc.length;i++){var r=fc[i];if(mx>=r.x&&mx<=r.x+r.w&&my>=r.y&&my<=r.y+r.h)meu=r}
  var topo=meu?meu.y:my-40,WS=[g.W*.42,g.W*.32];
  for(wi=0;wi<WS.length;wi++){el.style.width='';el.style.maxWidth=WS[wi]+'px';var bw=Math.min(el.offsetWidth,WS[wi]);el.style.width=bw+'px';var bh=el.offsetHeight;
   var l1=dir>0?mx+16:mx-16-bw,l2=meu?(dir>0?Math.max(mx+16,meu.x+meu.w+6):Math.min(mx-16-bw,meu.x-6-bw)):l1;
   /* 20/12 (Marco: "manteria a seta na direção da boca, contudo subiria o balão"): primeiro tenta acima da cabeça de quem fala, na parede; a ponta desce até a boca. Ao lado do rosto só quando não cabe em cima. */
   var C=[[l2,topo-bh-14],[l2+dir*16,topo-bh-34],[mx-bw/2+dir*bw*.3,topo-bh-16],[l2+dir*30,topo-bh-60],[l2,my-bh-4],[l1,my-bh*.72],[l2,my-bh*.72],[l2,my-bh*.15]];
   for(i=0;i<C.length;i++){var b={x:Math.max(v0+8,Math.min(v1-8-bw,C[i][0])),y:Math.min(y1-bh,Math.max(y0,C[i][1])),w:bw,h:bh},s=0;
    fc.forEach(function(r){s+=3*area(b,{x:r.x-4,y:r.y-4,w:r.w+8,h:r.h+8})});
    var A=ponta(b,mx,my,dir);[.1,.25,.4,.55,.7,.85].forEach(function(t){var px=A[0]+(mx-A[0])*t,py=A[1]+(my-A[1])*t;fc.forEach(function(r){if(px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h&&(r!==meu||(py<r.my-r.S*.3&&px>=r.x+r.w*.2&&px<=r.x+r.w*.8)))s+=150})});
    var Lp=Math.sqrt((A[0]-mx)*(A[0]-mx)+(A[1]-my)*(A[1]-my));if(Lp>170)s+=(Lp-170)*4;s+=i*2+wi*30+(i>=4?80:0);
    if(s<bs){bs=s;best={x:b.x,y:b.y,w:bw,h:bh,mw:WS[wi]}}}}
  el.style.maxWidth=best.mw+'px';el.style.width=best.w+'px';return best}
 function balao1(j){var f=F[j],sd=lado(f[0]),hd=D.h[sd],g=tam();if(!hd)return;
  var dir=sd==='R'?-1:1,mx=hd[2]*g.Dw,my=hd[3]*g.Dh;
  var t=f[0]==='am'?'<span style="font-size:.78rem;color:#6B6257">'+(c.euG==='ela'?'Amigo':'Amiga')+'</span><br>'+'“'+f[1]+'”':(f[1].length<3?f[1]:'“'+f[1]+'”');/* 20/12: o balão entra já com a fala inteira, sem balão vazio esperando as palavras */
  [].forEach.call(bx.querySelectorAll('.p5fcbal'),function(o){o.classList.remove('on');setTimeout(function(){if(o.parentNode)o.parentNode.removeChild(o)},RM?0:380)});
  var b=document.createElement('div');b.className='p5fcbal d21l';b.innerHTML=balao(t,'cj','');bx.appendChild(b);
  var X=vai(),v0=-X,v1=-X+g.W,P=lugar(b,mx,my,dir,g,v0,v1,rostos(g)),lx=P.x,ty=P.y,bw=P.w,bh=b.offsetHeight;
  b.style.left=lx+'px';b.style.top=ty+'px';
  var ax,ay,p,q2;if(my>ty+bh-4){ax=Math.max(lx+16,Math.min(lx+bw-16,mx+dir*10));ay=ty+bh;p=[ax-8,ay-2];q2=[ax+8,ay-2]}
   else if(mx<lx){ax=lx;ay=Math.max(ty+14,Math.min(ty+bh-14,my-4));p=[ax+2,ay-8];q2=[ax+2,ay+8]}
   else if(mx>lx+bw){ax=lx+bw;ay=Math.max(ty+14,Math.min(ty+bh-14,my-4));p=[ax-2,ay-8];q2=[ax-2,ay+8]}
   else{ax=Math.max(lx+16,Math.min(lx+bw-16,mx));ay=ty;p=[ax-8,ay+2];q2=[ax+8,ay+2]}
  var tip=[mx+dir*3,my],o=[lx,ty];function r(a){return (a[0]-o[0]).toFixed(1)+','+(a[1]-o[1]).toFixed(1)}
  b.insertAdjacentHTML('beforeend','<svg width="1" height="1"><polygon points="'+r(p)+' '+r(tip)+' '+r(q2)+'" fill="#F3E6D2"/><polyline points="'+r(p)+' '+r(tip)+' '+r(q2)+'" fill="none" stroke="rgba(31,78,74,.45)" stroke-width="1.2" stroke-linejoin="round"/></svg>');
  setTimeout(function(){b.classList.add('on')},RM?0:120)}
 function tempo(s){var n=String(s).split(' ').length;return Math.max(2500,(RM?0:400+n*140)+Math.max(1800,n*300))}
 function prox(){if(!L.isConnected){clearTimeout(window._p5fcT);return}var now=Date.now();if(now-G.u<400)return;G.u=now;clearTimeout(window._p5fcT);G.j++;if(G.j>=F.length){fim();return}balao1(G.j);
  if(G.j<F.length-1){var f=F[G.j];window._p5fcT=setTimeout(function(){G.u=0;prox()},(RM?0:150)+tempo(f[1]))}else{fim();segue(F[G.j][1])}}
 function segue(t){if(ult)return;clearTimeout(window._p5fcT);window._p5fcT=setTimeout(function(){if(!L.isConnected||document.querySelector('#view i.mb.mbtyping'))return;if(typeof p5Vai==='function')p5Vai(true)},t?tempo(t)+1500:3000)}
 function fim(){mk._mbstep=function(){};setTimeout(function(){mk.classList.remove('mbtyping');mk._mbstep=null},RM?0:500)}
 mk._mbstep=prox;
 function ini(){if(!L.isConnected)return;var g=tam(),x0=D.s[0]*g.Dw,x1=D.s[1]*g.Dw;
  if(!F.length){fim();vai();segue('');return}
  /* 21/12 (Marco: "na passagem de tela aparece uma borra preta"): a cena nova já se posiciona e pinta o fundo da casa antes do esmaecimento; antes ela ficava sem fundo até a primeira fala e o fundo escuro do app aparecia */
  vai();if(G.fade){window._p5fcT=setTimeout(prox,G.fade)}else prox()}
 var im=L.querySelector('img');if(im.complete)ini();else{im.addEventListener('load',ini);tam();vai(.5*geo().Dw)}
 if(!window._p5fcC){window._p5fcC=1;v.addEventListener('click',function(ev){var x=document.querySelector('#view .p5fc'),m=document.querySelector('#view i.mb.mbtyping');if(!x||!m||!m._mbstep)return;
  if(ev.target.closest&&ev.target.closest('button,a,input,summary,details'))return;m._mbstep()})}}
/* cartas: na prévia, ao abrir um dia, as linguagens dos dias anteriores contam como já conhecidas */
function p5Prev(n){var K=['toq','tem','pre','ati','pal'].slice(0,n-21);try{var A=JSON.parse(localStorage.getItem('fvp-p5-conhecidas')||'[]');K.forEach(function(k){if(A.indexOf(k)<0)A.push(k)});localStorage.setItem('fvp-p5-conhecidas',JSON.stringify(A))}catch(e){}}
window.P5GO=function(n){P5.d=n;p5Prev(n);P5X('0')};
/* D21 entra pelo motor depois da entrada da Fase 2 */
cena=function(n){if(n===1){P5.d=21;return P5X('0')}};
concluido=function(){P5X(String(idx('fim')))};
/* D25: o resultado do teste segue para "a vez do cônjuge"; o resultado do cônjuge vai para "Vocês dois" e depois para a chave */
var _res=res;res=function(r){_res(r);if(P5.d!==25)return;var b=document.querySelector('#view [data-jt="v"]');if(!b)return;
 if(S.modo==='c'){b.dataset.jt='xj'}else b.dataset.jt=vem(idx('vz'))};
var _jun=juntos;juntos=function(){_jun();if(P5.d!==25)return;var b=document.querySelector('#view [data-jt="fim"]');if(b){b.textContent='Continuar';b.dataset.jt=vem(idx('au'))/* 21/12: depois de "Vocês dois", o áudio do Mentor e então a chave */}[].forEach.call(document.querySelectorAll('#view p.small'),function(p){if(/Amanhã/.test(p.textContent))p.remove()})};
function P5A(a){if(a==='xn'){P5.d++;p5Prev(P5.d);return P5X('0')}if(a==='xj')return juntos();P5X(a.slice(1))}

function acao(a){
 if(a==='q'){S.i=0;perg()}
 else if(a==='n'){if(S.i<Q.length-1){S.i++;perg()}else{S.r=calc();if(S.r.a)ls(S.modo==='c'?'fvp-jeito-c':'fvp-jeito',S.r);res(S.r)}}
 else if(a==='v')mentor();else if(a==='pa')palavras();else if(a==='js')jesus();else if(a==='m')mentor();else if(a==='p')passo();
 else if(a==='c')inicio('c');else if(a.charAt(0)==='x')P5A(a);else if(a==='in')cena(1);else if(a==='c1')cena(11);else if(a==='rv')revela();else if(a==='c1r')rev(1);else if(a==='c2')cena(2);else if(a==='c3')cena(3);else if(a==='c2r')rev(2);else if(a==='c4')percep();else if(a==='pq')pergunta();else if(a==='preta')preta();else if(a==='teste')inicio('eu');else if(a==='fim')concluido();
 else if(a==='re')inicio(S.modo==='c'?'c':'eu');
 else if(a==='rr'){try{localStorage.removeItem('fvp-jeito');localStorage.removeItem('fvp-jeito-c')}catch(z){}inicio('eu')}
 else if(a==='w'){var u=location.href.split('#')[0];window.open('https://wa.me/?text='+encodeURIComponent('Fiz um teste rápido: qual é o seu jeito de amar? Quero saber o seu. Abra o Dia 21 da jornada: '+u),'_blank')}
 else if(a==='j'){if(typeof go==='function')go('journey')}
}
return {card:card,abre:abre};
})();

