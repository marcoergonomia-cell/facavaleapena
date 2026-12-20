/* Pilar 5 (Dias 21 a 25): navegação por toque, copiada da prévia aprovada (versão 1797808603-f680, 20/12 20h17).
   20/12 (Marco: "às vezes eu toco e acaba voltando"): o toque em qualquer lugar da tela só avança (primeiro adianta a fala, depois passa de tela);
   deslizar para a esquerda avança; deslizar para a direita não faz nada; voltar só pela setinha pequena no alto à esquerda (.p5volta).
   20/12 (Marco: "Coloca um botão de começar"): a abertura tem o botão Começar e as telas de texto têm Continuar (em "O que aconteceu aqui?", só depois do último parágrafo); só as cenas ficam sem botão; sem o aviso "Toque para continuar".
   Depende do motor da prévia: P5, DX(), acao(). Na prévia fica logo depois de P5X; carregar antes de cenas-p5.js. */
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
