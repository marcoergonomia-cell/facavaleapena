/* Pilar 5 (Dias 21 a 25): motor das cenas como está na prévia aprovada (versão 1797808391-7475, 20/12). Na prévia a função se chama p5fcMonta2 e é chamada pelo embrulho _P5X3 no fim deste arquivo. 20/12: o toque só avança. Inclui os dados de cabeça/boca do Dia 22 cena 2 (aplicados na prévia em 19/12). Ver propostas/pilar5/LEIA-ME.md. */
/* 18/12 noite (Marco: "deixa toda a tela como se fosse a casa, tira o verde", "câmera que anda", "o balão tem que sair da boca dela"): nas cenas com imagem nova (*-clara.jpg), a imagem ocupa a tela inteira na altura, nítida, e a câmera desliza até quem fala a cada fala. A ponta do balão sai da boca de quem fala. O toque avança fala por fala; depois da última fala, o toque passa de tela. P5FC: por imagem, s = faixa com os personagens (fração da largura), h = [x e y do topo da cabeça, x e y da boca] de cada um (L esquerda, R direita, A amiga/amigo), e = lado de quem é "você". Para desligar a câmera e voltar ao layout verde de antes, troque P5FCON para false. (O bloco P5FS logo acima é a versão anterior, com desfoque; ficou guardado e não é mais chamado.) */
var P5FCC={"d21-1-ela":["#b1a28b","#b8a287"],"d21-1-ele":["#b4a28c","#b8a288"],"d21-2-ela":["#b0a18b","#b8a387"],"d21-2-ele":["#b1a28b","#b8a387"],"d21-3-ela":["#af9f89","#b7a184"],"d21-3-ele":["#b0a28d","#bba98e"],"d21-4-ela":["#ac9e88","#b7a184"],"d21-4-ele":["#b2a48d","#bba88e"],"d22-1-ela":["#ddd0c0","#565732"],"d22-1-ele":["#dbcfbf","#6d6d47"],"d22-4-ela":["#cdc0b1","#b1987a"],"d22-4-ele":["#cec0ae","#b1997b"],"d22-5-ela":["#cebfae","#ac9577"],"d22-5-ele":["#cebfad","#ac9577"],"d22-c2-ela":["#ccbca6","#af9878"],"d22-c2-ele":["#c8b8a2","#b09a79"],"d23n-1-ela":["#b59c83","#aa8a67"],"d23n-1-ele":["#b69d83","#ab8d6a"],"d23n-2-ela":["#c2ac94","#ae9070"],"d23n-2-ele":["#c3ac93","#af9271"],"d23n-3-ela":["#c5b097","#af9476"],"d23n-3-ele":["#b99e84","#a88965"],"d23n-4-ela":["#b59c80","#a1876b"],"d23n-4-ele":["#ae9477","#9c7f5f"],"d24-1-ele":["#cfbeae","#ab9071"],"d24-2-ela":["#ccbcad","#a89073"],"d24-2-ele":["#ccbcac","#ab9274"],"d24-3-ela":["#cfbfb0","#a98f72"],"d24-3-ele":["#cfbfaf","#a98f71"],"d24-4-ela":["#cebfb0","#a88f72"],"d24-4-ele":["#cebfaf","#a98f71"],"d25-1-ela":["#cabdae","#ad9477"],"d25-1-ele":["#cabdae","#b0977a"],"d25-2-ela":["#cebfb2","#ac957a"],"d25-2-ele":["#cabbaf","#af9679"],"d25-3-ela":["#c3b2a0","#a18567"],"d25-3-ele":["#bfaf9b","#a28667"],"d25-4-ela":["#b5a28e","#977756"]};
var P5FCON=true,P5FC={"d21-1-ela":{"s":[0.17,0.81],"h":{"L":[0.237,0.48,0.2748,0.5442],"R":[0.733,0.333,0.7192,0.3972]},"e":"L"},"d21-1-ele":{"s":[0.17,0.8],"h":{"L":[0.25,0.475,0.3045,0.5358],"R":[0.717,0.333,0.7022,0.3972]},"e":"L"},"d21-2-ela":{"s":[0.17,0.8],"h":{"L":[0.238,0.475,0.2726,0.5427],"R":[0.72,0.312,0.7131,0.4108]},"e":"L"},"d21-2-ele":{"s":[0.17,0.8],"h":{"L":[0.253,0.463,0.3038,0.5445],"R":[0.72,0.33,0.7085,0.4081]},"e":"L"},"d21-3-ela":{"s":[0.17,0.84],"h":{"L":[0.237,0.475,0.2795,0.5496],"R":[0.707,0.45,0.7015,0.5385]},"e":"L"},"d21-3-ele":{"s":[0.17,0.7],"h":{"L":[0.25,0.463,0.2985,0.5445],"R":[0.57,0.455,0.5585,0.5158]},"e":"L"},"d21-4-ela":{"s":[0.17,0.84],"h":{}},"d21-4-ele":{"s":[0.17,0.7],"h":{}},"d22-1-ela":{"s":[0.14,0.84],"h":{"L":[0.208,0.4,0.2311,0.4691],"R":[0.708,0.645,0.7126,0.6331]},"e":"R"},"d22-1-ele":{"s":[0.14,0.82],"h":{"L":[0.208,0.395,0.238,0.4627],"R":[0.728,0.412,0.7234,0.4783]},"e":"R"},"d22-4-ela":{"s":[0.25,0.86],"h":{"L":[0.328,0.5,0.3372,0.4902],"R":[0.75,0.345,0.7338,0.4092]},"e":"R"},"d22-4-ele":{"s":[0.25,0.86],"h":{"L":[0.337,0.463,0.3416,0.5134],"R":[0.742,0.338,0.7374,0.3863]},"e":"R"},"d22-5-ela":{"s":[0.15,0.86],"h":{}},"d22-5-ele":{"s":[0.16,0.85],"h":{}},"d22-c2-ela":{"s":[0.24,0.84],"h":{"L":[0.327,0.452,0.332,0.515],"R":[0.769,0.353,0.761,0.42]},"c":["#ccbca6","#af9878"],"e":"R"},"d22-c2-ele":{"s":[0.25,0.85],"h":{"L":[0.332,0.45,0.339,0.515],"R":[0.767,0.33,0.768,0.395]},"c":["#c8b8a2","#b09a79"],"e":"R"},"d23n-1-ela":{"s":[0.38,0.72],"h":{}},"d23n-1-ele":{"s":[0.37,0.72],"h":{}},"d23n-2-ela":{"s":[0.26,0.71],"h":{"L":[0.353,0.275,0.3613,0.3669],"R":[0.55,0.325,0.5223,0.4204]},"e":"R"},"d23n-2-ele":{"s":[0.26,0.71],"h":{"L":[0.353,0.325,0.3645,0.4079],"R":[0.553,0.282,0.5392,0.3739]},"e":"R"},"d23n-3-ela":{"s":[0.12,0.57],"h":{"L":[0.192,0.263,0.2105,0.3653],"R":[0.47,0.407,0.4815,0.5197]},"e":"R"},"d23n-3-ele":{"s":[0.36,0.79],"h":{"L":[0.458,0.412,0.4834,0.5268],"R":[0.717,0.32,0.7124,0.4015]},"e":"L"},"d23n-4-ela":{"s":[0.14,0.56],"h":{}},"d23n-4-ele":{"s":[0.25,0.71],"h":{}},"d24-1-ele":{"s":[0.17,0.87],"h":{"L":[0.253,0.438,0.2752,0.514],"R":[0.803,0.38,0.7984,0.4512]},"e":"L"},"d24-2-ela":{"s":[0.17,0.8],"h":{"L":[0.247,0.438,0.277,0.5092],"R":[0.642,0.395,0.6558,0.4225]},"e":"L"},"d24-2-ele":{"s":[0.17,0.78],"h":{"L":[0.247,0.438,0.277,0.5126],"R":[0.617,0.38,0.6355,0.4546]},"e":"L"},"d24-3-ela":{"s":[0.17,0.87],"h":{"L":[0.247,0.438,0.2756,0.5092],"R":[0.8,0.345,0.7954,0.3954]},"e":"L"},"d24-3-ele":{"s":[0.17,0.87],"h":{"L":[0.247,0.438,0.2724,0.5092],"R":[0.803,0.362,0.8007,0.4262]},"e":"L"},"d24-4-ela":{"s":[0.17,0.88],"h":{}},"d24-4-ele":{"s":[0.17,0.85],"h":{}},"d25-1-ela":{"s":[0.3,0.72],"h":{"L":[0.367,0.338,0.4132,0.4057],"R":[0.617,0.3,0.6078,0.3746]},"e":"L"},"d25-1-ele":{"s":[0.31,0.7],"h":{"L":[0.383,0.295,0.4084,0.3779],"R":[0.605,0.338,0.5865,0.4161]},"e":"L"},"d25-2-ela":{"s":[0.17,0.72],"h":{"L":[0.228,0.412,0.2649,0.4866],"R":[0.622,0.33,0.6035,0.3977]},"e":"R"},"d25-2-ele":{"s":[0.31,0.75],"h":{"L":[0.38,0.295,0.4086,0.3613],"R":[0.68,0.412,0.6606,0.4797]},"e":"L"},"d25-3-ela":{"s":[0.09,0.86],"h":{"A":[0.395,0.325,0.4019,0.4031]}},"d25-3-ele":{"s":[0.07,0.83],"h":{"A":[0.383,0.312,0.3968,0.4108]}},"d25-4-ela":{"s":[0.42,0.92],"h":{}}};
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
 var ult=!(d.S[i+1]&&d.S[i+1][0]==='ce');
 var mk=document.createElement('i');mk.className='mb mbtyping';mk.style.display='none';v.appendChild(mk);
 function geo(){var W=L.clientWidth,H=L.clientHeight,lr=L.getBoundingClientRect(),Hb=H,T=0;
  var tb=document.querySelector('#screen .tabs');if(tb&&tb.offsetHeight){var q=tb.getBoundingClientRect();if(q.top>lr.top+H*.5&&q.top<lr.bottom)Hb=q.top-lr.top}
  [].forEach.call(v.children,function(ch){if(ch===L||ch===mk)return;var q=ch.getBoundingClientRect();if(q.height&&q.top-lr.top<H*.5)T=Math.max(T,q.bottom-lr.top)});
  var x0=Math.max(0,D.s[0]-.03),x1=Math.min(1,D.s[1]+.03),Dw=W/(x1-x0),Dh=Dw/1.5,av=Hb-T-16;/* 18/12 23h30: imagem nunca maior que o espaço abaixo do título */if(av>120&&Dh>av){Dw=Math.max(W,av*1.5);Dh=Dw/1.5}var top=Math.max(0,Math.min(Hb-Dh,T+8+((Hb-T-8)-Dh)*.55));return {W:W,H:H,Dw:Dw,Dh:Dh,T:T+8,top:top,x0:x0,x1:x1}}
 function vai(){var g=geo(),X=Math.min(0,Math.max(g.W-g.Dw,g.W/2-(g.x0+g.x1)/2*g.Dw)),C=P5FCC[k]||['#b0a28c','#b8a387'],m=g.top+g.Dh/2;L.style.background='linear-gradient(to bottom,'+C[0]+' 0,'+C[0]+' '+m+'px,'+C[1]+' '+m+'px,'+C[1]+' 100%)';[].forEach.call(cam,function(cm){cm.style.transform='translate('+X+'px,'+g.top+'px)'});return X}
 function tam(){var g=geo();[].forEach.call(cam,function(cm){cm.style.width=g.Dw+'px';cm.style.height=g.Dh+'px'});return g}
 /* 18/12 23h30 (Marco: "Ela fala e depois ele fala", "Não deixa parado", "Tem hora que acelera as falas"): conversa em turnos. Uma fala por vez, na ordem do roteiro; quando entra a fala seguinte, a anterior sai. Cada fala fica o tempo de aparecer e ser lida (mínimo 2,5 s). O balão nunca cobre o rosto de ninguém e a ponta não atravessa outro rosto: o balão testa lugares ao lado da boca, mais acima, mais abaixo e acima da cabeça, em largura normal ou mais estreita, e fica no melhor. Um único relógio por cena, cancelado a cada toque e a cada troca de tela; dois toques em menos de 0,4 s contam como um. */
 function rostos(g){var R=[];for(var q in D.h){var h=D.h[q];if(!h||h.length<4)continue;var hx=h[0]*g.Dw,hy=h[1]*g.Dh,ux=h[2]*g.Dw,uy=h[3]*g.Dh,S=Math.max(uy-hy,.075*g.Dh),cx=(hx+ux)/2;R.push({x:cx-S*.62,y:uy-S*1.12,w:S*1.24,h:S*1.54,my:uy,S:S})}return R}
 function area(a,b){var w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);return w>0&&h>0?w*h:0}
 function ponta(b,mx,my,dir){if(my>b.y+b.h-4)return [Math.max(b.x+16,Math.min(b.x+b.w-16,mx+dir*10)),b.y+b.h];if(mx<b.x)return [b.x,Math.max(b.y+14,Math.min(b.y+b.h-14,my-4))];if(mx>b.x+b.w)return [b.x+b.w,Math.max(b.y+14,Math.min(b.y+b.h-14,my-4))];return [Math.max(b.x+16,Math.min(b.x+b.w-16,mx)),b.y]}
 function lugar(el,mx,my,dir,g,v0,v1,fc){var y0=g.T-g.top,y1=g.Dh-6,meu=null,best=null,bs=1e18,i,wi;
  for(i=0;i<fc.length;i++){var r=fc[i];if(mx>=r.x&&mx<=r.x+r.w&&my>=r.y&&my<=r.y+r.h)meu=r}
  var topo=meu?meu.y:my-40,WS=[g.W*.42,g.W*.32];
  for(wi=0;wi<WS.length;wi++){el.style.width='';el.style.maxWidth=WS[wi]+'px';var bw=Math.min(el.offsetWidth,WS[wi]);el.style.width=bw+'px';var bh=el.offsetHeight;
   var l1=dir>0?mx+16:mx-16-bw,l2=meu?(dir>0?Math.max(mx+16,meu.x+meu.w+6):Math.min(mx-16-bw,meu.x-6-bw)):l1;
   var C=[[l1,my-bh*.72],[l2,my-bh*.72],[l2,my-bh-4],[l1,my-bh-4],[l2+dir*14,my-bh*.6],[l2,topo-bh-6],[l2,my-bh*.15],[l2+dir*28,my-bh*.4],[mx-bw/2+dir*bw*.2,topo-bh-8]];
   for(i=0;i<C.length;i++){var b={x:Math.max(v0+8,Math.min(v1-8-bw,C[i][0])),y:Math.max(y0,Math.min(y1-bh,C[i][1])),w:bw,h:bh},s=0;
    fc.forEach(function(r){s+=3*area(b,{x:r.x-4,y:r.y-4,w:r.w+8,h:r.h+8})});
    var A=ponta(b,mx,my,dir);[.1,.25,.4,.55,.7,.85].forEach(function(t){var px=A[0]+(mx-A[0])*t,py=A[1]+(my-A[1])*t;fc.forEach(function(r){if(px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h&&(r!==meu||py<r.my-r.S*.3))s+=150})});
    var Lp=Math.sqrt((A[0]-mx)*(A[0]-mx)+(A[1]-my)*(A[1]-my));if(Lp>60)s+=(Lp-60)*4;s+=i*2+wi*30;
    if(s<bs){bs=s;best={x:b.x,y:b.y,w:bw,h:bh,mw:WS[wi]}}}}
  el.style.maxWidth=best.mw+'px';el.style.width=best.w+'px';return best}
 function balao1(j){var f=F[j],sd=lado(f[0]),hd=D.h[sd],g=tam();if(!hd)return;
  var dir=sd==='R'?-1:1,mx=hd[2]*g.Dw,my=hd[3]*g.Dh;
  var t=f[0]==='am'?'<span style="font-size:.78rem;color:#6B6257">'+(c.euG==='ela'?'Amigo':'Amiga')+'</span><br>'+P5W('“'+f[1]+'”',RM?0:.15):P5W(f[1].length<3?f[1]:'“'+f[1]+'”',RM?0:.15);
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
  prox()}
 var im=L.querySelector('img');if(im.complete)ini();else{im.addEventListener('load',ini);tam();vai(.5*geo().Dw)}
 if(!window._p5fcC){window._p5fcC=1;v.addEventListener('click',function(ev){var x=document.querySelector('#view .p5fc'),m=document.querySelector('#view i.mb.mbtyping');if(!x||!m||!m._mbstep)return;
  if(ev.target.closest&&ev.target.closest('button,a,input,summary,details'))return;/* 20/12: o toque em qualquer lugar só avança a fala (antes, toque no terço esquerdo voltava de tela) */m._mbstep()})}}
var _P5X3=P5X;P5X=function(a){var r=_P5X3(a);try{p5fcMonta2(+a)}catch(z){}return r};