/* Casa 3D dos 40 dias (prévia 27/11). Requer three.js r128. */
(function(){
const T=THREE;let R=null,scene,cam,root,parts=[],mats,glows=[],plights=[],built=false,cur=-1,az=-0.6,el=0.52,dist=21,raf=0,anims=[];
const C={base:0x5A4334,baseTop:0x6B5140,earth:0x8F8A7C,brick:0xC9B394,plaster:0xF3EFE7,wood:0x8A6446,door:0x3E6B55,glass:0x2F4A45,roof:0x74645A,roof2:0x5A4B42,shut:0x5E8C6A,leaf:0x5E8C6A,leaf2:0x739F7C,trunk:0x6E4C34,stone:0xCDBFA0,warm:0xF2D59A,trim:0xEDE4D0};
function M(c,o){return new T.MeshStandardMaterial(Object.assign({color:c,roughness:.85,metalness:0},o||{}))}
function box(w,h,d,m,x,y,z){const g=new T.Mesh(new T.BoxGeometry(w,h,d),m);g.position.set(x,y,z);g.castShadow=true;g.receiveShadow=true;return g}
function part(day,until){const g=new T.Group();g.userData={day,until:until||99};root.add(g);parts.push(g);return g}
function label(){const c=document.createElement('canvas');c.width=1024;c.height=64;const x=c.getContext('2d');x.fillStyle='#5A4334';x.fillRect(0,0,1024,64);x.fillStyle='#F3EAD6';x.font='700 30px Manrope, Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('ALICERCE: CRISTO · 1Co 3.11',512,34);const t=new T.CanvasTexture(c);t.anisotropy=4;return t}
function stoneTex(){const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');x.fillStyle='#A39684';x.fillRect(0,0,256,256);let s=7;const r=()=>(s=(s*9301+49297)%233280)/233280;const tones=['#CBBDA5','#BFAF95','#D8CCB6','#B3A48C','#C9B99C','#DDD3C0'];for(let y=0;y<256;y+=18){let xx=-r()*30;while(xx<256){const w=22+r()*30,h=14+r()*5;x.fillStyle=tones[Math.floor(r()*tones.length)];x.beginPath();x.ellipse(xx+w/2,y+9,w/2-1.5,h/2-1,0,0,Math.PI*2);x.fill();xx+=w}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,1.4);return t}
function build(){
 scene=new T.Scene();root=new T.Group();scene.add(root);
 scene.add(new T.HemisphereLight(0xF7F1E3,0x31574A,.62));
 const sun=new T.DirectionalLight(0xFFF1DC,1.05);sun.position.set(-8,14,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const s=sun.shadow.camera;s.left=-8;s.right=8;s.top=9;s.bottom=-8;s.near=1;s.far=45;sun.shadow.bias=-.0008;scene.add(sun);
 mats={wall:M(0xBDB8AE),glass:[],stone:M(0xFFFFFF,{map:stoneTex(),roughness:.95})};
 const lt=label();const sideM=M(C.base);const frontM=new T.MeshStandardMaterial({map:lt,roughness:.9});
 const b=new T.Mesh(new T.BoxGeometry(10,.6,8),[sideM,sideM,M(C.baseTop),sideM,frontM,sideM]);b.position.y=.3;b.receiveShadow=true;root.add(b);
 const y0=.68,yb=y0+.15,G=2.3,ST=.25,U=2.1,yG=yb+G,yu=yG+ST,yU=yu+U,t=.2;
 const W=mats.wall,dark=M(0x2B2F2D,{roughness:.6}),white=M(0xF4F2EE),frameM=M(0x2E302E,{roughness:.5});
 const glass=(w,h,x,y,z,ry)=>{const m=new T.MeshStandardMaterial({color:0x33433F,roughness:.2,metalness:.2,emissive:0,transparent:true,opacity:.92});mats.glass.push(m);const p=new T.Mesh(new T.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.y=ry||0;return [p,m]};
 // P1
 let g=part(1);g.add(box(9.4,.08,7.4,M(C.earth),0,.64,0));
 g=part(2,10);const stk=M(C.trim);[[-3.3,-2.2],[3.5,-2.2],[3.5,2.2],[-3.3,2.2]].forEach(([x,z])=>g.add(box(.08,.7,.08,stk,x,y0+.35,z)));
 const lineM=new T.LineBasicMaterial({color:0xF3EAD6,transparent:true,opacity:.85});
 const ln=(pts,gr)=>{gr.add(new T.Line(new T.BufferGeometry().setFromPoints(pts.map(p=>new T.Vector3(p[0],p[1],p[2]))),lineM))};
 g=part(3,10);ln([[-3,y0+.02,-1.9],[2.6,y0+.02,-1.9],[2.6,y0+.02,1.9],[-3,y0+.02,1.9],[-3,y0+.02,-1.9]],g);ln([[-3.3,y0+.6,-2.2],[3.5,y0+.6,-2.2],[3.5,y0+.6,2.2],[-3.3,y0+.6,2.2],[-3.3,y0+.6,-2.2]],g);
 g=part(4,10);ln([[-.4,y0+.02,-1.9],[-.4,y0+.02,1.9]],g);ln([[-.4,y0+.02,0],[2.6,y0+.02,0]],g);ln([[-3,y0+.02,2.6],[1.5,y0+.02,2.6]],g);
 g=part(5);g.add(box(6,.15,4.2,M(0xBEB8AB),-.2,y0+.075,0));
 // P2 colunas (estrutura)
 [[-2.4,1.6],[2.6,1.6],[2.6,-1.9],[-2.4,-1.9],[.1,-1.9]].forEach(([x,z],i)=>part(6+i).add(box(.26,yU-yb,.26,white,x,(yb+yU)/2,z)));
 // P3 paredes e laje do 2º andar
 g=part(11);g.add(box(2.1,G,t,mats.stone,1.55,yb+G/2,1.9),box(t,G,3.8,mats.stone,2.6,yb+G/2,0));
 g=part(12);g.add(box(5.6,G,t,W,-.2,yb+G/2,-1.9),box(t,G,1.2,W,-3,yb+G/2,-1.3),box(t,G,1.4,W,-3,yb+G/2,1.2),box(t,.7,1.2,W,-3,yb+.35,-.1),box(t,.4,1.2,W,-3,yG-.2,-.1));
 g=part(13);g.add(box(6.7,ST,4.6,white,.05,yG+ST/2,.1));
 g=part(14);g.add(box(5.6,U,t,W,.4,yu+U/2,-2),box(t,U,3.6,W,-2.4,yu+U/2,-.2),box(t,U,1.6,W,3.2,yu+U/2,-1.2),box(t,U,1,W,3.2,yu+U/2,1.1),box(t,.7,1,W,3.2,yu+.35,.1),box(t,.35,1,W,3.2,yU-.175,.1));
 g=part(15);g.add(box(1.6,U,t,dark,2.4,yu+U/2,1.6));
 // P4 portas e janelas
 g=part(16);g.add(box(.9,2.1,.08,M(0x7A5A40,{roughness:.6}),.05,yb+1.05,1.93),box(.05,.5,.05,M(0xD8D2C4),.38,yb+1.05,1.99));
 let gl;g=part(17);gl=glass(2.6,G-.1,-1.7,yb+G/2,1.9);g.add(gl[0]);mats.g17=[gl[1]];
 g=part(18);gl=glass(4,U-.1,-.4,yu+U/2,1.6);g.add(gl[0]);mats.g18=[gl[1]];
 g=part(19);const a=glass(1.2,1.2,-3.01,yb+1.3,-.1,-Math.PI/2),c2=glass(1,1.05,3.21,yu+1.225,.1,Math.PI/2);g.add(a[0],c2[0]);mats.g19=[a[1],c2[1]];
 g=part(20);const rg=new T.Mesh(new T.PlaneGeometry(4.6,.9),new T.MeshStandardMaterial({color:0x3A4442,transparent:true,opacity:.45,roughness:.2,side:T.DoubleSide}));rg.position.set(-.9,yu+.45,2.38);g.add(rg,box(4.6,.05,.06,frameM,-.9,yu+.9,2.38),box(.05,.9,.05,frameM,-3.2,yu+.45,2.38),box(.05,.9,.05,frameM,1.4,yu+.45,2.38));
 // P5 laje e cobertura
 g=part(21);g.add(box(6.4,.12,.18,white,.4,yU+.06,1.75),box(6.4,.12,.18,white,.4,yU+.06,-2.15),box(.18,.12,3.9,white,-2.75,yU+.06,-.2),box(.18,.12,3.9,white,3.55,yU+.06,-.2));
 g=part(22);g.add(box(6.6,.3,4.5,white,.4,yU+.15,-.2));
 g=part(23);g.add(box(3.4,.22,.35,white,-.6,yU+.41,1.8),box(.35,.22,3,white,-2.15,yU+.41,.45),box(3.4,.22,.35,white,-.6,yU+.41,-.9));
 g=part(24);g.add(box(6.62,.1,4.52,M(0xE4E0D8),.4,yU+.35,-.2));
 g=part(25);g.add(box(1.8,.12,1.1,white,.05,yb+2.45,2.4));
 // P6 luzes
 const lamp1=new T.PointLight(0xF2C97E,0,8,2);lamp1.position.set(-1,yb+1.3,.5);scene.add(lamp1);plights.push([29,lamp1,.8]);
 const lamp2=new T.PointLight(0xF2C97E,0,8,2);lamp2.position.set(0,yu+1.2,.3);scene.add(lamp2);plights.push([29,lamp2,.7]);
 g=part(29);g.add(box(.12,.3,.08,M(0xFFF1D0,{emissive:C.warm,emissiveIntensity:1}),.75,yb+1.7,2.02));
 g=part(30);for(let i=0;i<4;i++){const d=new T.Mesh(new T.CircleGeometry(.07,16),M(0xFFF1D0,{emissive:C.warm,emissiveIntensity:1}));d.rotation.x=Math.PI/2;d.position.set(-2.6+i*1.1,yG-.01,2.1);g.add(d)}
 mats.glow={26:mats.g17,27:mats.g18,28:mats.g19};
 // P7 acabamento
 g=part(32);for(let i=0;i<9;i++)g.add(box(.08,U-.1,.06,M(0x8A6446,{roughness:.7}),1.75+i*.16,yu+U/2,1.74));
 g=part(33);g.add(box(.06,G-.1,.07,frameM,-.4,yb+G/2,1.94),box(.06,G-.1,.07,frameM,-1.7,yb+G/2,1.94),box(2.7,.06,.07,frameM,-1.7,yb+.04,1.94),box(.06,U-.1,.07,frameM,-.4,yu+U/2,1.64),box(.06,U-.1,.07,frameM,1.3,yu+U/2,1.64),box(.06,U-.1,.07,frameM,-1.4,yu+U/2,1.64));
 g=part(34);g.add(box(3.4,.06,1.9,M(0xC9C0AE),1.9,.71,2.9),box(2.2,.06,4,M(0xC9C0AE),3.75,.71,0));
 g=part(35);g.add(box(1.4,.12,.5,M(0xD8D2C4),.05,.77,2.25),box(.5,.45,.5,M(0x5B5F5C),1.15,.95,2.4));const pl=new T.Mesh(new T.IcosahedronGeometry(.3,1),M(C.leaf));pl.position.set(1.15,1.35,2.4);g.add(pl);
 // P8 jardim
 g=part(36);g.add(box(4.3,.05,1.9,M(0x557F5C),-2.6,.705,2.9));
 const stM=M(0xCFC6B4);g=part(37);for(let i=0;i<4;i++)g.add(box(.8,.05,.32,stM,.05,.74,2.75+i*.42));
 const lf=M(C.leaf),lf2=M(C.leaf2);g=part(38);for(let i=0;i<7;i++){const s=new T.Mesh(new T.IcosahedronGeometry(.32,1),i%2?lf2:lf);s.position.set(-4.4+i*.62,.98,2.05);s.castShadow=true;g.add(s)}
 g=part(39);g.add(box(.16,1.5,.16,M(C.trunk),-4.1,1.43,-1.2));[[0,2.5,0,.85],[.35,2.2,.3,.55],[-.35,2.3,-.2,.6]].forEach(([dx,dy,dz,r],i)=>{const s=new T.Mesh(new T.IcosahedronGeometry(r,1),i?lf2:lf);s.position.set(-4.1+dx,dy,-1.2+dz);s.castShadow=true;g.add(s)});
 g=part(40);[[-4.5,3.7],[-1.8,3.7],[1,3.7],[4.6,3.7],[4.6,-2.5]].forEach(([x,z])=>{g.add(box(.08,.35,.08,M(0x2B2F2D),x,.86,z));const l=new T.Mesh(new T.SphereGeometry(.07,10,8),M(0xFFF1D0,{emissive:C.warm,emissiveIntensity:1}));l.position.set(x,1.07,z);g.add(l)});
 built=true;
}
function apply(n,anim){
 parts.forEach(p=>{p.visible=p.userData.day<=n&&n<p.userData.until+1;});
 mats.wall.color.setHex(n>=31?0xF4F2EE:0xBDB8AE);
 [26,27,28].forEach(d=>(mats.glow[d]||[]).forEach(m=>{const on=n>=d;m.emissive.setHex(on?C.warm:0);m.emissiveIntensity=on?.55:0;m.color.setHex(on?0xE2B877:0x33433F)}));
 plights.forEach(([d,l,i])=>l.intensity=n>=d?i:0);
 anims=[];if(anim){const g=parts.find(p=>p.userData.day===n);if(g){anims.push({g,t0:performance.now()})}}
 cur=n;
}
function size(el){const w=el.clientWidth||320,h=Math.round(w*.8);R.setSize(w,h,false);R.domElement.style.width=w+'px';R.domElement.style.height=h+'px';const A=w/h,F=6.2;cam.left=-F*A;cam.right=F*A;cam.top=F;cam.bottom=-F;cam.updateProjectionMatrix()}
function place(){cam.position.set(dist*Math.cos(el)*Math.sin(az),dist*Math.sin(el)+1.2,dist*Math.cos(el)*Math.cos(az));cam.lookAt(0,2.4,0)}
function frame(){raf=0;const now=performance.now();let more=false;anims.forEach(a=>{const k=Math.min(1,(now-a.t0-250)/900);const e=k<0?0:1-Math.pow(1-k,3);a.g.position.y=(1-e)*3;a.g.visible=k>=0||a.g.position.y<3;if(k<1)more=true});if(!more)anims=[];place();R.render(scene,cam);if(more)raf=requestAnimationFrame(frame)}
function req(){if(!raf)raf=requestAnimationFrame(frame)}
function init(){if(R)return true;try{R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});}catch(e){return false}R.setPixelRatio(Math.min(2,window.devicePixelRatio||1));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setClearColor(0x000000,0);cam=new T.OrthographicCamera(-7,7,5.6,-5.6,.1,100);build();
 const cv=R.domElement;cv.style.touchAction='pan-y';cv.style.display='block';cv.style.cursor='grab';let px=null,py=null;
 cv.addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(px===null)return;const dx=e.clientX-px,dy=e.clientY-py;if(Math.abs(dx)>Math.abs(dy)||e.pointerType==='mouse'){az-=dx*.01;el=Math.max(.18,Math.min(1.1,el+dy*.004*(e.pointerType==='mouse'?1:0)));px=e.clientX;py=e.clientY;req()}});
 const up=()=>{px=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 window.addEventListener('resize',()=>{if(cv.parentNode){size(cv.parentNode);req()}});return true}
window.Casa3D={
 mount(el,n,anim){if(!init()){el.innerHTML='';return false}apply(n,anim);el.innerHTML='';el.appendChild(R.domElement);size(el);req();return true},
 snap(n){if(!init())return '';const prevN=cur,cv=R.domElement,pw=cv.width,ph=cv.height,pa=cam.aspect;const sv=[cam.left,cam.right,cam.top,cam.bottom];R.setSize(240,192,false);cam.left=-7.8;cam.right=7.8;cam.top=6.25;cam.bottom=-6.25;cam.updateProjectionMatrix();apply(n,false);place();R.render(scene,cam);const u=cv.toDataURL('image/png');if(prevN>=0)apply(prevN,false);R.setSize(pw/R.getPixelRatio(),ph/R.getPixelRatio(),false);[cam.left,cam.right,cam.top,cam.bottom]=sv;cam.updateProjectionMatrix();if(cv.parentNode)req();return u}
};
})();
