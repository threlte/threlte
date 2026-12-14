import{t as Ud}from"./rolldown-runtime.BKSLKJxA.js";import{Ft as K,Gn as _t,It as mt,X as Ot,Yt as Pt,Zt as fr,bn as qe,ct as hr,gn as Fs,i as Ld,it as Q,rn as De,st as Id,x as Ke,xn as Fd,yn as Ye}from"./shared.D_978q6f.js";import"./disclose-version.BxeJT8TC.js";import{H as Ha,K as Rd,P as oi,Y as pt,et as Xe,i as wt,n as I,nt as ir,o as ar,r as dt,s as zt,tt as Et}from"./client.D3-AfC3B.js";import{t as ja}from"./index-client.diArm5lk.js";import{$r as Rt,An as Oi,Br as tn,C as an,Do as Wa,Et as ft,Fa as Od,Fi as rn,Fo as Vd,Ga as Nd,Go as Ta,Ha as zd,Hn as Bd,Hr as ui,I as Rs,Ia as Bt,Ii as qo,Io as Tt,It as Os,Jn as ba,L as Gd,Ln as Hd,Lo as it,Lr as $r,Mn as jd,Mo as ni,N as gt,Na as Vs,Oo as Yo,P as Wd,Pi as zi,Ro as si,Sa as Kd,Ta as Ka,To as $,Ur as hi,Vn as Ns,Vr as Ur,Wn as zs,Wr as Bi,Yt as Tn,_ as bt,_i as Bs,a as xt,an as Xd,bn as Zo,br as Jo,bt as Qo,c as qd,dt as Yd,fi as Zd,fo as Gs,fr as _a,ga as Hs,gt as $o,ha as Jd,l as Ue,li as Xa,lt as qa,mr as wa,mt as Tr,n as Qd,o as es,oi as Ya,pi as fi,po as js,pt as st,qa as $d,s as lt,t as Gi,to as eu,un as xa,vi as tu,wr as ru,wt as Ws,x as nu,xa as iu,xn as nr,y as au,zr as ou}from"./lib.DaCj7Ksm.js";import{C as su,D as lu,E as cu,J as du,N as uu,P as Ks,S as hu,T as fu,X as pu,Y as vu,Z as mu,b as gu,lt as Xs,st as bu,w as _u,x as wu,y as xu}from"./bvh.svelte.C7ZeVhNw.js";import{i as yu}from"./GLTFLoader.Bff2bDF3.js";var Cu=new Set(["$$slots","$$events","$$legacy","sheet","textureUrl","dataUrl","animation","loop","autoplay","fps","filter","alphaTest","delay","transparent","flipX","startFrame","endFrame","rows","columns","totalFrames","is","visible","ref","onload","onstart","onend","onloop"]),Su=ir("<!> <!>",1);function wv(i,t){qe(t,!0);const l=()=>zt(F,"$parent",p),[p,a]=ar();let r=I(t,"dataUrl",3,""),s=I(t,"animation",3,""),d=I(t,"loop",3,!0),h=I(t,"autoplay",3,!0),c=I(t,"fps",3,10),f=I(t,"filter",3,"nearest"),m=I(t,"alphaTest",3,.1),v=I(t,"delay",3,0),g=I(t,"transparent",3,!0),_=I(t,"flipX",3,!1),w=I(t,"startFrame",3,0),C=I(t,"endFrame",3,void 0),x=I(t,"rows",3,1),k=I(t,"columns",3,void 0),P=I(t,"totalFrames",3,0),y=I(t,"visible",3,!0),S=I(t,"ref",15),M=dt(t,Cu);const{colorSpace:A,invalidate:L}=lt(),F=an(),U=De(()=>l()!==void 0&&bt(l(),"Mesh")),ee=De(()=>t.is??(Q(U)?new ui:new eu));let T=fr(void 0);const R=(N,Y)=>{if(!Q(T))return;const{rects:z}=N,W=Y*4,ne=z[W+2];Q(T).matrix.setUvTransform(_()?z[W]+ne:z[W],z[W+1],_()?-ne:ne,z[W+3],0,0,0)},O=bu({get sheet(){return t.sheet},get source(){return t.textureUrl?{textureUrl:t.textureUrl,dataUrl:r(),rows:x(),columns:k(),totalFrames:P()}:void 0},get animation(){return s()},get startFrame(){return w()},get endFrame(){return C()},get autoplay(){return h()},get loop(){return d()},get fps(){return c()},get delay(){return v()},get onload(){return t.onload},get onstart(){return t.onstart},get onend(){return t.onend},get onloop(){return t.onloop}},R);K(()=>{const N=O.sheet,Y=f();if(!N){Pt(T,void 0);return}const z=N.acquireTexture(Y).clone();return z.colorSpace=A.current,z.matrixAutoUpdate=!1,z.needsUpdate=!0,Pt(T,z),()=>{Pt(T,void 0),z.dispose(),N.releaseTexture(Y)}});const Z=De(()=>Q(T)!==void 0&&O.frame>=0);let G=fr(void 0);const re=De(()=>Q(T)!==void 0);K(()=>{Q(re),Q(ee).needsUpdate=!0,Q(G)&&(Q(G).needsUpdate=!0)}),K(()=>{Q(T)&&O.sheet&&O.frame>=0&&(R(O.sheet,O.frame),L())});var X={play:O.play,pause:O.pause},V=Et(),D=Ke(V),B=N=>{var Y=Su(),z=Ke(Y);{let ne=De(()=>Q(T)??null),fe=De(()=>y()&&Q(Z));Ue(z,wt({get is(){return Q(ee)},get map(){return Q(ne)},toneMapped:!1,get side(){return 2},get shadowSide(){return 2},get transparent(){return g()},get alphaTest(){return m()}},()=>M,{get visible(){return Q(fe)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/AnimatedSpriteMaterial/AnimatedSpriteMaterial.svelte",index:0},get ref(){return S()},set ref(le){S(le)}}))}var W=Ot(z,2);{let ne=De(()=>Q(T)??null);oi(W,()=>Ue.MeshDepthMaterial,(fe,le)=>{le(fe,{attach:"customDepthMaterial",get depthPacking(){return zi},get map(){return Q(ne)},get alphaTest(){return m()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/AnimatedSpriteMaterial/AnimatedSpriteMaterial.svelte",index:1},get ref(){return Q(G)},set ref(J){Pt(G,J)}})})}Xe(N,Y)},q=N=>{{let Y=De(()=>Q(T)??null),z=De(()=>y()&&Q(Z));Ue(N,wt({get is(){return Q(ee)},get map(){return Q(Y)},toneMapped:!1,get transparent(){return g()},get alphaTest(){return m()}},()=>M,{get visible(){return Q(z)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/AnimatedSpriteMaterial/AnimatedSpriteMaterial.svelte",index:2},get ref(){return S()},set ref(W){S(W)}}))}};Ha(D,N=>{Q(U)?N(B):N(q,-1)}),Xe(i,V);var j=Ye(X);return a(),j}var Pu=class{constructor(i,t=" .:-=+*#%@",l={}){const p=l.resolution||.15,a=l.scale||1,r=l.color||!1,s=l.alpha||!1,d=l.block||!1,h=l.invert||!1,c=l.strResolution||"low";let f,m;const v=document.createElement("div");v.style.cursor="default";const g=document.createElement("table");v.appendChild(g);let _,w,C;this.setSize=function(O,Z){f=O,m=Z,i.setSize(O,Z),x()},this.render=function(O,Z){i.render(O,Z),R(g)},this.domElement=v;function x(){_=Math.floor(f*p),w=Math.floor(m*p),A.width=_,A.height=w,C=i.domElement,C.style.backgroundColor&&(g.rows[0].cells[0].style.backgroundColor=C.style.backgroundColor,g.rows[0].cells[0].style.color=C.style.color),g.cellSpacing="0",g.cellPadding="0";const O=g.style;O.whiteSpace="pre",O.margin="0px",O.padding="0px",O.letterSpacing=T+"px",O.fontFamily=S,O.fontSize=U+"px",O.lineHeight=ee+"px",O.textAlign="left",O.textDecoration="none"}const k={"&":"&amp;","<":"&lt;",">":"&gt;"},P=/[&<>]/g;function y(O){return O.replace(P,Z=>k[Z])}const S="courier new, monospace",M=i.domElement,A=document.createElement("canvas");if(!A.getContext)return;const L=A.getContext("2d");if(!L.getImageData)return;let F;if(t)F=t.split("").map(y);else{const O=" .,:;i1tfLCG08@".split(""),Z=" CGO08@".split("");F=r?Z:O}const U=2/p*a,ee=2/p*a;let T=0;if(c=="low")switch(a){case 1:T=-1;break;case 2:case 3:T=-2.1;break;case 4:T=-3.1;break;case 5:T=-4.15}if(c=="medium")switch(a){case 1:T=0;break;case 2:T=-1;break;case 3:T=-1.04;break;case 4:case 5:T=-2.1}if(c=="high")switch(a){case 1:case 2:T=0;break;case 3:case 4:case 5:T=-1}function R(O){L.clearRect(0,0,_,w),L.drawImage(M,0,0,_,w);const Z=L.getImageData(0,0,_,w).data;let G="";const re=F.length-1;for(let X=0;X<w;X+=2){for(let V=0;V<_;V++){const D=(X*_+V)*4,B=Z[D],q=Z[D+1],j=Z[D+2],N=Z[D+3];let Y=(.3*B+.59*q+.11*j)/255;N==0&&(Y=1);let z=Math.round((1-Y)*re);h&&(z=re-z);let W=F[z];(W===void 0||W==" ")&&(W="&nbsp;"),r?G+="<span style='color:rgb("+B+","+q+","+j+");"+(d?"background-color:rgb("+B+","+q+","+j+");":"")+(s?"opacity:"+N/255+";":"")+"'>"+W+"</span>":G+=W}G+="<br/>"}O.innerHTML=`<tr><td style="display:block;width:${f}px;height:${m}px;overflow:hidden">${G}</td></tr>`}}};function xv(i,t){qe(t,!0);const l=" .:-+*=%@#";let p=I(t,"autoRender",3,!0),a=I(t,"bgColor",3,"#000000"),r=I(t,"characters",3,l),s=I(t,"fgColor",3,"#ffffff"),d=I(t,"options",19,()=>({}));const{autoRender:h,camera:c,renderStage:f,renderer:m,canvas:v,dom:g,scene:_,size:w}=lt(),C=De(()=>r()||l),x=De(()=>{const U=new Pu(m,Q(C),d());return U.domElement.style.position="absolute",U.domElement.style.top="0px",U.domElement.style.left="0px",U.domElement.style.pointerEvents="none",U}),k=()=>Q(x),P=ja(w);K(()=>{Q(x).setSize(P.current.width,P.current.height)}),K(()=>{Q(x).domElement.style.color=s()}),K(()=>{Q(x).domElement.style.backgroundColor=a()}),K(()=>{v.style.opacity="0";const U=Q(x).domElement;return g.appendChild(U),()=>{v.style.opacity="1",g.removeChild(U)}});let y=fr(!1);xt(()=>{Q(x).render(t.scene??_,t.camera??c.current)},{autoInvalidate:!1,stage:f,running:()=>Q(y)});const S=()=>{Pt(y,!0),t.onstart?.()},M=()=>{Pt(y,!1),t.onstop?.()};K(()=>{if(p())return S(),()=>{M()}}),K(()=>{const U=h.current;return h.set(!p()),()=>{h.set(U)}});var A={getEffect:k,start:S,stop:M},L=Et(),F=Ke(L);return pt(F,()=>t.children??_t,()=>({asciiEffect:Q(x)})),Xe(i,L),Ye(A)}var ku=new Set(["$$slots","$$events","$$legacy","controls","renderTask","ref","onstart","onchange","onend","placement","size","offset","id","className","animated","speed"]);function yv(i,t){qe(t,!0);const l=()=>zt(g,"$parent",r),p=()=>zt(_,"$camera",r),a=()=>zt(P,"$canvasSize",r),[r,s]=ar();let d=I(t,"ref",15),h=I(t,"placement",3,"bottom-left"),c=I(t,"size",3,86),f=I(t,"animated",3,!0),m=I(t,"speed",3,1),v=dt(t,ku);const g=an(),{camera:_,renderer:w,dom:C,autoRenderTask:x,shouldRender:k,size:P,invalidate:y}=lt(),S=new mu(_.current,w,hr(()=>({container:C,placement:h(),size:c(),offset:t.offset,id:t.id,className:t.className,animated:f(),speed:m(),...v})));d(S);let M=!1;K(()=>{const R={...v};if(!M){M=!0;return}hr(()=>{S.set({container:C,placement:h(),size:c(),offset:t.offset,id:t.id,className:t.className,animated:f(),speed:m(),...R}),y()})}),K(()=>{S.animated=f(),S.speed=m(),S.setLayout({placement:h(),size:c(),offset:t.offset}),t.id!==void 0&&(S.domElement.id=t.id),t.className!==void 0&&(S.domElement.className=t.className),y()}),K(()=>()=>S.dispose());const A=new si,L=De(()=>t.controls??l()),F=hr(()=>t.renderTask);xt(F?.key??Symbol("threlte-extras-gizmo-render"),()=>{if(k()){const R=w.toneMapping;w.getViewport(A),w.toneMapping=0,S.render(),w.setViewport(A),w.toneMapping=R}},{autoInvalidate:!1,...F??{after:x}}),K(()=>{S.camera=p()}),K(()=>{if(Q(L))if(Q(L)instanceof pu||Q(L)instanceof vu){S.target=Q(L).target;const R=()=>{S.update(!1)};return Q(L).addEventListener("change",R),()=>Q(L).removeEventListener("change",R)}else{const R=()=>{"getTarget"in Q(L)&&typeof Q(L).getTarget=="function"&&(Q(L).getTarget(S.target),S.update())},O=()=>{Q(L).setPosition(..._.current.position.toArray())};return S.addEventListener("change",O),Q(L).addEventListener("update",R),()=>{S.removeEventListener("change",O),Q(L).removeEventListener("update",R)}}});const U=R=>{Q(L).enabled=!1,t.onstart?.(R)},ee=R=>{y(),t.onchange?.(R)},T=R=>{Q(L).enabled=!0,t.onend?.(R)};K(()=>(S.addEventListener("start",U),S.addEventListener("change",ee),S.addEventListener("end",T),()=>{S.removeEventListener("start",U),S.removeEventListener("change",ee),S.removeEventListener("end",T)})),K(()=>{a()&&(S.update(),y())}),Ye(),s()}var Mu={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`},Eu={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

			gl_FragColor = sum;

		}`},Du=new Set(["$$slots","$$events","$$legacy","opacity","width","height","blur","far","smooth","resolution","frames","scale","color","depthWrite","ref","children"]),Au=ir("<!> <!> <!>",1);function Cv(i,t){qe(t,!0);const l=()=>zt(y,"$colorSpace",p),[p,a]=ar();let r=I(t,"opacity",3,1),s=I(t,"width",3,1),d=I(t,"height",3,1),h=I(t,"blur",3,1),c=I(t,"far",3,10),f=I(t,"smooth",3,!0),m=I(t,"resolution",3,512),v=I(t,"frames",3,1/0),g=I(t,"scale",3,10),_=I(t,"color",3,"#000000"),w=I(t,"depthWrite",3,!1),C=I(t,"ref",15),x=dt(t,Du);const{scene:k,renderer:P,colorSpace:y}=lt(),S=new Oi,M=De(()=>s()*(Array.isArray(g())?g()[0]:g()||1)),A=De(()=>d()*(Array.isArray(g())?g()[1]:g()||1)),L=hr(()=>m()),F=new Ta(L,L);F.texture.generateMipmaps=!1,K(()=>{F.texture.colorSpace=l()});const U=new Ta(L,L);U.texture.generateMipmaps=!1,K(()=>{F.setSize(m(),m()),U.setSize(m(),m())});const ee=De(()=>new fi(Q(M),Q(A)).rotateX(Math.PI/2)),T=new Ur;K(()=>{T.geometry=Q(ee)});const R=De(()=>{const Y=_(),z=new hi({depthTest:!1,depthWrite:!1});return z.onBeforeCompile=W=>{W.uniforms={...W.uniforms,uColor:{value:new ft(Y).convertSRGBToLinear()}},W.fragmentShader=`uniform vec3 uColor;
${W.fragmentShader}`,W.fragmentShader=W.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( uColor, ( 1.0 - fragCoordZ ) * 1.0 );"),W.fragmentShader=W.fragmentShader.replace("vec4(vec3(1.0-fragCoordZ),opacity);","vec4(uColor,(1.0-fragCoordZ)*1.0);")},z}),O=new Bt({...Mu,depthTest:!1}),Z=new Bt({...Eu,depthTest:!1}),G=De(()=>new Xa(-Q(M)/2,Q(M)/2,Q(A)/2,-Q(A)/2,0,c()));K(()=>{Q(G).updateProjectionMatrix()});const re=De(()=>new ui({map:F.texture,transparent:!0,opacity:r(),depthWrite:w()})),X=Y=>{T.visible=!0,T.material=O,O.uniforms.tDiffuse.value=F.texture,O.uniforms.h.value=Y*1/256,P.setRenderTarget(U),P.render(T,Q(G)),T.material=Z,Z.uniforms.tDiffuse.value=U.texture,Z.uniforms.v.value=Y*1/256,P.setRenderTarget(F),P.render(T,Q(G)),T.visible=!1},V=()=>{const Y=k.background;k.background=null;const z=k.overrideMaterial;k.overrideMaterial=Q(R);const W=P.getClearAlpha();P.setClearAlpha(0),P.setRenderTarget(F),P.render(k,Q(G)),k.overrideMaterial=z,X(h()),f()&&X(h()*.4),P.setRenderTarget(null),k.background=Y,P.setClearAlpha(W)},D=()=>{V()},B=De(()=>v()===Number.POSITIVE_INFINITY);xt(V,{running:()=>Q(B)});let q=0;xt(()=>{V(),q+=1},{running:()=>!Q(B)&&q<v()}),Rd(()=>{F.dispose(),U.dispose(),Q(ee).dispose(),Q(R).dispose(),O.dispose(),Z.dispose(),Q(re).dispose()});var j={refresh:D};Ue(i,wt({get is(){return S}},()=>x,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:0},get ref(){return C()},set ref(Y){C(Y)},children:(Y,z)=>{var W=Et(),ne=Ke(W);oi(ne,()=>Ue.Group,(fe,le)=>{le(fe,{"rotation.x":Math.PI/2,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:1},children:(J,_e)=>{var xe=Au(),oe=Ke(xe);oi(oe,()=>Ue.Mesh,(te,de)=>{de(te,{"scale.y":-1,"rotation.x":-Math.PI/2,get material(){return Q(re)},get geometry(){return Q(ee)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:2}})});var pe=Ot(oe,2);Ue(pe,{get is(){return Q(G)},manual:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:3}});var ue=Ot(pe,2);pt(ue,()=>t.children??_t,()=>({ref:S})),Xe(J,xe)},$$slots:{default:!0}})}),Xe(Y,W)},$$slots:{default:!0}}));var N=Ye(j);return a(),N}var qs=(i,t,l)=>{const p=De(()=>i()??.1),a=De(()=>t()??1e3),r=De(()=>l()??256),s=new Rs(hr(()=>Q(r))),d=new Os(hr(()=>Q(p)),hr(()=>Q(a)),s);return K(()=>{s.setSize(Q(r),Q(r))}),K(()=>{for(const h of d.children)bt(h,"PerspectiveCamera")&&(h.near=Q(p),h.far=Q(a),h.updateProjectionMatrix())}),K(()=>()=>{s.dispose()}),{camera:d,renderTarget:s}},Tu=ir("<!> <!>",1);function Sv(i,t){qe(t,!0);const l=lt();let p=I(t,"far",3,1e3),a=I(t,"frames",3,1/0),r=I(t,"isBackground",3,!1),s=I(t,"isEnvironment",3,!0),d=I(t,"near",3,.1),h=I(t,"resolution",3,256),c=I(t,"scene",19,()=>l.scene);const{scene:f}=au(),{camera:m,renderTarget:v}=qs(()=>d(),()=>p(),()=>h());du(()=>c(),()=>v.texture,()=>r(),()=>s());const g=()=>{m.update(l.renderer,f)};let _=fr(!1),w=0;xt(()=>{w<a()?(g(),w+=1):(Pt(_,!1),t.onupdatestop?.())},{running:()=>Q(_)});const C=()=>{Q(_)&&t.onupdatestop?.(),w=0,Pt(_,!0),t.onupdatestart?.()};Gi(()=>[p(),d(),a(),h()],C);var x={camera:m,renderTarget:v,update:g,restart:C};{let k=De(()=>t.visible?void 0:!1);Ue(i,{get is(){return f},get attach(){return Q(k)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/environment/VirtualEnvironment/VirtualEnvironment.svelte",index:0},children:(P,y)=>{var S=Tu(),M=Ke(S);Ue(M,{get is(){return m},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/environment/VirtualEnvironment/VirtualEnvironment.svelte",index:1}});var A=Ot(M,2);pt(A,()=>t.children??_t,()=>({camera:m,renderTarget:v,restart:C,update:g})),Xe(P,S)},$$slots:{default:!0}})}return Ye(x)}var Ys=i=>{const t=i;return typeof t?.width=="number"&&typeof t.height=="number"?t:void 0},Uu=`
varying vec2 vUv;
varying vec2 vPos;
void main () {
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  vUv = uv;
  vPos = position.xy;
}
`,Lu=`
// Majority from https://gist.github.com/statico/df64c5d167362ecf7b34fca0b1459a44
varying vec2 vUv;
varying vec2 vPos;
uniform vec2 scale;
uniform vec2 imageBounds;
uniform float resolution;
uniform vec3 color;
uniform sampler2D map;
uniform sampler2D colorProccessingTexture;
uniform float radius;
uniform float zoom;
uniform float alphaThreshold;
uniform float alphaSmoothing;
uniform float brightness;
uniform float contrast;
uniform float monochromeStrength;
uniform vec3 monochromeColor;
uniform float negative;
uniform vec3 hsl;
uniform float grayscale;
uniform float opacity;
uniform int colorProcessingEnabled;
uniform int colorProcessingTextureOverride;

#define PI 3.14159265;

vec2 aspect(vec2 size) {
  return size / min(size.x, size.y);
}

// from https://iquilezles.org/articles/distfunctions
float udRoundBox(vec2 p, vec2 b, float r) {
  return length(max(abs(p) - b + r, 0.0)) - r;
}

float hueToRgb(float p, float q, float t) {
  if (t < 0.0f)
    t += 1.0f;
  if (t > 1.0f)
    t -= 1.0f;
  if (t < 1.0f / 6.0f)
    return p + (q - p) * 6.0f * t;
  if (t < 1.0f / 2.0f)
    return q;
  if (t < 2.0f / 3.0f)
    return p + (q - p) * (2.0f / 3.0f - t) * 6.0f;
  return p;
}

vec3 rgbToHsl(vec3 color) {
  float max = max(max(color.r, color.g), color.b);
  float min = min(min(color.r, color.g), color.b);
  float h, s, l = (max + min) / 2.0f;

  if (max == min) {
    h = s = 0.0f;
  } else {
    float d = max - min;
    s = l > 0.5f ? d / (2.0f - max - min) : d / (max + min);
    if (max == color.r) {
      h = (color.g - color.b) / d + (color.g < color.b ? 6.0f : 0.0f);
    } else if (max == color.g) {
      h = (color.b - color.r) / d + 2.0f;
    } else if (max == color.b) {
      h = (color.r - color.g) / d + 4.0f;
    }
    h /= 6.0f;
  }

  return vec3(h, s, l);
}

vec3 hslToRgb(vec3 hsl) {
  float h = hsl.x;
  float s = hsl.y;
  float l = hsl.z;

  float r, g, b;

  if (s == 0.0f) {
    r = g = b = l;
  } else {
    float q = l < 0.5f ? l * (1.0f + s) : l + s - l * s;
    float p = 2.0f * l - q;
    r = hueToRgb(p, q, h + 1.0f / 3.0f);
    g = hueToRgb(p, q, h);
    b = hueToRgb(p, q, h - 1.0f / 3.0f);
  }

  return vec3(r, g, b);
}

vec3 monochrome(float x, vec3 col) {
  return col * exp(4.0 * x - 1.0);
}

void processColors (inout vec4 colors) {
	vec4 strength = vec4(1.0);

	if (colorProcessingTextureOverride == 1) {
		strength = texture2D(colorProccessingTexture, vUv);

		float smoothedAlpha = smoothstep(1.0 - alphaThreshold - alphaSmoothing, 1.0 - alphaThreshold, strength.a + 0.0001);
		colors.a *= smoothedAlpha;

		if (gl_FragColor.a == 0.0) {
			discard;
			return;
		}
	}

	// BRIGHTNESS
	colors.rgb = max(colors.rgb + brightness, 0.0);

	// CONTRAST
  colors.rgb = max(((colors.rgb - 0.5) * max(contrast + 1.0, 0.0)) + 0.5, 0.0);

	// HSL
	vec3 hslColor = rgbToHsl(colors.rgb);
	hslColor.x = mod(hslColor.x + hsl.x * strength.r ,1.0);
	hslColor.y *= (1.0 + hsl.y * strength.g);
	hslColor.z += hsl.z * strength.b;
	colors.rgb = max(hslToRgb(hslColor), vec3(0.0));

	// MONOCHROME
	colors.rgb = mix(colors.rgb, monochrome(hslColor.z, monochromeColor), monochromeStrength);
}

void main() {
  vec2 s = aspect(scale);
  vec2 i = aspect(imageBounds);
  float rs = s.x / s.y;
  float ri = i.x / i.y;
  vec2 new = rs < ri ? vec2(i.x * s.y / i.y, s.y) : vec2(s.x, i.y * s.x / i.x);
  vec2 offset = (rs < ri ? vec2((new.x - s.x) / 2.0, 0.0) : vec2(0.0, (new.y - s.y) / 2.0)) / new;
  vec2 uv = vUv * s / new + offset;
  vec2 zUv = (uv - vec2(0.5, 0.5)) / zoom + vec2(0.5, 0.5);

  vec2 res = vec2(scale * resolution);
  vec2 halfRes = 0.5 * res;
  float b = udRoundBox(vUv.xy * res - halfRes, halfRes, resolution * radius);
  vec3 a = mix(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 0.0), smoothstep(0.0, 1.0, b));

	gl_FragColor = texture2D(map, zUv) * vec4(color, opacity * a);

	if (colorProcessingEnabled == 1) {
	  processColors(gl_FragColor);
	}

	if (gl_FragColor.a == 0.0) {
	  discard;
	}

  #include <tonemapping_fragment>
  #include <colorspace_fragment>
	gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0) - gl_FragColor.rgb, negative);
}
`,Iu=new Set(["$$slots","$$events","$$legacy","color","zoom","radius","alphaThreshold","alphaSmoothing","brightness","contrast","hue","saturation","lightness","negative","opacity","toneMapped","transparent","texture","monochromeColor","monochromeStrength","colorProcessingTexture","side","url","ref","children"]);function Pv(i,t){qe(t,!0);const l=()=>zt(A,"$size",p),[p,a]=ar();let r=I(t,"color",3,"white"),s=I(t,"zoom",3,1),d=I(t,"radius",3,0),h=I(t,"alphaThreshold",3,0),c=I(t,"alphaSmoothing",3,.1),f=I(t,"brightness",3,0),m=I(t,"contrast",3,0),v=I(t,"hue",3,0),g=I(t,"saturation",3,0),_=I(t,"lightness",3,0),w=I(t,"negative",3,!1),C=I(t,"opacity",3,1),x=I(t,"toneMapped",3,!0),k=I(t,"transparent",3,!1),P=I(t,"ref",15),y=dt(t,Iu);const{invalidate:S,renderer:M,size:A}=lt(),L=Xs(),F=Qd(js);let U=fr(void 0),ee=0;K(()=>{const Z=t.url,G=t.texture,re=++ee;if(!Z){Pt(U,G,!0);return}const X=F.load(Z,{transform:V=>(V.colorSpace=M.outputColorSpace,V.needsUpdate=!0,V)}).catch(V=>{if(re===ee)throw V});L(X).then(V=>{re===ee&&Pt(U,V,!0)},()=>{re===ee&&Pt(U,void 0)})});const T=an(),R={color:new $(new ft),scale:new $(new Tt),imageBounds:new $(new Tt(1,1)),resolution:new $(1024),map:new $(null),zoom:new $(1),radius:new $(0),alphaThreshold:new $(0),alphaSmoothing:new $(.1),brightness:new $(0),contrast:new $(0),monochromeColor:new $(new ft),monochromeStrength:new $(0),negative:new $(0),opacity:new $(1),hsl:new $(new it),colorProccessingTexture:new $(null),colorProcessingTextureOverride:new $(0),colorProcessingEnabled:new $(1)},O=new Bt({uniforms:R,vertexShader:Uu,fragmentShader:Lu});K(()=>{t.side&&(O.side=t.side,S())}),K(()=>{R.color.value.set(r()),S()}),K(()=>{const Z=Ys(Q(U)?.image);R.imageBounds.value.set(Z?.width??0,Z?.height??0),S()}),K(()=>{R.resolution.value=Math.max(l().width,l().height),S()}),K(()=>{R.zoom.value=s(),S()}),K(()=>{R.radius.value=d(),S()}),K(()=>{R.opacity.value=C(),S()}),K(()=>{R.alphaThreshold.value=h(),S()}),K(()=>{R.alphaSmoothing.value=c(),S()}),K(()=>{R.brightness.value=f(),S()}),K(()=>{R.contrast.value=m(),S()}),K(()=>{R.hsl.value.x=v(),S()}),K(()=>{R.hsl.value.y=g(),S()}),K(()=>{R.hsl.value.z=_(),S()}),K(()=>{R.negative.value=w()?1:0,S()}),K(()=>{R.map.value=Q(U)??null,S()}),K(()=>{R.colorProccessingTexture.value=t.colorProcessingTexture??null,S()}),K(()=>{R.colorProcessingTextureOverride.value=t.colorProcessingTexture?1:0,S()}),K(()=>{t.monochromeColor!==void 0?(R.monochromeColor.value.set(t.monochromeColor),R.monochromeStrength.value=t.monochromeStrength??1):R.monochromeStrength.value=0,S()}),K(()=>{let Z=0;const G=(t.monochromeColor?1:0)*(t.monochromeStrength===void 0?1:t.monochromeStrength);for(const re of[f(),m(),v(),g(),_(),G,t.colorProcessingTexture?1:0])if(re!==0){Z=1;break}R.colorProcessingEnabled.value=Z,S()}),xt(()=>{const Z=T.current;if(!bt(Z,"Mesh"))return;R.scale.value.set(Z.scale.x,Z.scale.y);const G=Z.geometry;if(G!==void 0&&"parameters"in G){const{width:re,height:X}=G.parameters;R.scale.value.set(R.scale.value.x*re,R.scale.value.y*X)}},{autoInvalidate:!1}),Ue(i,wt({get is(){return O},get toneMapped(){return x()},get transparent(){return k()}},()=>y,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ImageMaterial/ImageMaterial.svelte",index:0},get ref(){return P()},set ref(Z){P(Z)},children:(Z,G)=>{var re=Et(),X=Ke(re);pt(X,()=>t.children??_t,()=>({ref:O})),Xe(Z,re)},$$slots:{default:!0}})),Ye(),a()}var Fu=`
  varying vec3 localPosition;
  varying vec4 worldPosition;

  uniform vec3 worldCamProjPosition;
	uniform vec3 worldPlanePosition;
	uniform float fadeDistance;
	uniform bool infiniteGrid;
	uniform bool followCamera;

	uniform int coord0;
	uniform int coord1;
	uniform int coord2;

	void main() {
		localPosition = vec3(
		  position[coord0],
			position[coord1],
			position[coord2]
		);

		if (infiniteGrid) {
		  localPosition *= 1.0 + fadeDistance;
		}

		worldPosition = modelMatrix * vec4(localPosition, 1.0);
		if (followCamera) {
		  worldPosition.xyz += (worldCamProjPosition - worldPlanePosition);
      localPosition = (inverse(modelMatrix) * worldPosition).xyz;
		}

		gl_Position = projectionMatrix * viewMatrix * worldPosition;
	}
`,Ru=`
  #define PI 3.141592653589793

	varying vec3 localPosition;
	varying vec4 worldPosition;

	uniform vec3 worldCamProjPosition;
	uniform float cellSize;
	uniform float sectionSize;
	uniform vec3 cellColor;
	uniform vec3 sectionColor;
	uniform float fadeDistance;
	uniform float fadeStrength;
	uniform vec3 fadeOrigin;
	uniform float cellThickness;
	uniform float sectionThickness;
	uniform vec3 backgroundColor;
	uniform float backgroundOpacity;

	uniform bool infiniteGrid;

	uniform int coord0;
	uniform int coord1;
	uniform int coord2;

	// 0 - default; 1 - lines; 2 - circles; 3 - polar
	uniform int gridType;

  // lineGrid coord for lines
	uniform int lineGridCoord;

	// circlegrid max radius
	uniform float circleGridMaxRadius;

	// polar grid dividers
	uniform float polarCellDividers;
	uniform float polarSectionDividers;

	float getSquareGrid(float size, float thickness, vec3 localPos) {
		vec2 coord = localPos.xy / size;

		vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
		float line = min(grid.x, grid.y) + 1.0 - thickness;

		return 1.0 - min(line, 1.0);
	}

	float getLinesGrid(float size, float thickness, vec3 localPos) {
		float coord = localPos[lineGridCoord] / size;
		float line = abs(fract(coord - 0.5) - 0.5) / fwidth(coord) - thickness * 0.2;

		return 1.0 - min(line, 1.0);
	}

	float getRadiusMask(float radius) {
		if (infiniteGrid || circleGridMaxRadius <= 0.0) {
			return 1.0;
		}

		float width = max(fwidth(radius), 0.0001);
		return 1.0 - smoothstep(circleGridMaxRadius, circleGridMaxRadius + width, radius);
	}

	float getPolarDividerMask(float radius) {
		if (infiniteGrid || circleGridMaxRadius <= 0.0) {
			return 1.0;
		}

		float width = max(fwidth(radius), 0.0001);
		return 1.0 - smoothstep(circleGridMaxRadius - width, circleGridMaxRadius, radius);
	}

	float getCirclesGrid(float size, float thickness, float radius) {
		float coord = radius / size;
		float line = abs(fract(coord - 0.5) - 0.5) / fwidth(coord) - thickness * 0.2;

		return 1.0 - min(line, 1.0);
	}

	float getPolarGrid(float size, float thickness, float polarDividers, vec3 localPos, float radius) {
		if (polarDividers <= 0.0) {
			return getCirclesGrid(size, thickness, radius);
		}

		float rad = radius / size;
		vec2 coord = vec2(rad, atan(localPos.x, localPos.y) * polarDividers / PI) ;

		vec2 wrapped = vec2(coord.x, fract(coord.y / (2.0 * polarDividers)) * (2.0 * polarDividers));
		vec2 coordWidth = fwidth(coord);
		vec2 wrappedWidth = fwidth(wrapped);
		vec2 width = (coord.y < -polarDividers * 0.5 || coord.y > polarDividers * 0.5 ? wrappedWidth : coordWidth) * (1.+thickness*0.25);

		// Compute anti-aliased world-space grid lines
		vec2 grid = abs(fract(coord - 0.5) - 0.5) / width;
		float circle = 1.0 - min(grid.x, 1.0);
		float divider = 1.0 - min(grid.y, 1.0);

		return max(circle, divider * getPolarDividerMask(radius));
	}

	void main() {
		float g1 = 0.0;
		float g2 = 0.0;

		vec3 localPos = vec3(localPosition[coord0], localPosition[coord1], localPosition[coord2]);
		float radiusMask = 1.0;

		if (gridType == 0) {
			g1 = getSquareGrid(cellSize, cellThickness, localPos);
			g2 = getSquareGrid(sectionSize, sectionThickness, localPos);

		} else if (gridType == 1) {
			g1 = getLinesGrid(cellSize, cellThickness, localPos);
			g2 = getLinesGrid(sectionSize, sectionThickness, localPos);

		} else if (gridType == 2) {
			float radius = length(localPos.xy);
			g1 = getCirclesGrid(cellSize, cellThickness, radius);
			g2 = getCirclesGrid(sectionSize, sectionThickness, radius);
			radiusMask = getRadiusMask(radius);

		} else if (gridType == 3) {
			float radius = length(localPos.xy);
			g1 = getPolarGrid(cellSize, cellThickness, polarCellDividers, localPos, radius);
			g2 = getPolarGrid(sectionSize, sectionThickness, polarSectionDividers, localPos, radius);
			radiusMask = getRadiusMask(radius);
		}

		float dist = distance(fadeOrigin, worldPosition.xyz);
		float d = 1.0 - min(dist / fadeDistance, 1.0);
		float fadeFactor = pow(d, fadeStrength) * 0.95;

		vec3 color = mix(cellColor, sectionColor, min(1.0, sectionThickness * g2));

		if (backgroundOpacity > 0.0) {
			float linesAlpha = clamp((g1 + g2) * fadeFactor, 0.0,1.0);
			vec3 finalColor = mix(backgroundColor, color, linesAlpha);
			float blendedAlpha = max(linesAlpha, backgroundOpacity * fadeFactor);
			gl_FragColor = vec4(finalColor, blendedAlpha);

		} else {
			gl_FragColor = vec4(color, (g1 + g2) * pow(d, fadeStrength));
			gl_FragColor.a = mix(0.75 * gl_FragColor.a, gl_FragColor.a, g2);
		}

		gl_FragColor.a *= radiusMask;

		if (gl_FragColor.a <= 0.0) {
		  discard;
		}

		#include <tonemapping_fragment>
		#include <colorspace_fragment>
	}
`,Ou=new Set(["$$slots","$$events","$$legacy","cellSize","sectionSize","cellColor","sectionColor","backgroundColor","backgroundOpacity","fadeDistance","fadeStrength","cellThickness","sectionThickness","plane","gridSize","followCamera","infiniteGrid","fadeOrigin","side","depthWrite","type","axis","maxRadius","cellDividers","sectionDividers","ref","children"]),Vu=ir("<!> <!>",1);function kv(i,t){qe(t,!0);let l=I(t,"cellSize",3,1),p=I(t,"sectionSize",3,10),a=I(t,"cellColor",3,"#000000"),r=I(t,"sectionColor",3,"#0000ee"),s=I(t,"backgroundColor",3,"#dadada"),d=I(t,"backgroundOpacity",3,0),h=I(t,"fadeDistance",3,100),c=I(t,"fadeStrength",3,1),f=I(t,"cellThickness",3,1),m=I(t,"sectionThickness",3,2),v=I(t,"plane",3,"xz"),g=I(t,"gridSize",19,()=>[20,20]),_=I(t,"followCamera",3,!1),w=I(t,"infiniteGrid",3,!1),C=I(t,"side",3,2),x=I(t,"depthWrite",3,!1),k=I(t,"type",3,"grid"),P=I(t,"axis",3,"x"),y=I(t,"maxRadius",3,0),S=I(t,"cellDividers",3,6),M=I(t,"sectionDividers",3,2),A=I(t,"ref",15),L=dt(t,Ou);const F=new Ur,{invalidate:U,camera:ee}=lt(),T=new Zd,R=new it(0,1,0),O=new it(0,0,0),Z=new it,G={x:0,y:1,z:2},re={xz:{axes:"xzy",normal:[0,1,0]},xy:{axes:"xyz",normal:[0,0,1]},zy:{axes:"zyx",normal:[1,0,0]}},X={grid:0,lines:1,circular:2,polar:3},V={cellSize:new $(1),sectionSize:new $(10),cellColor:new $(new ft("#000000")),sectionColor:new $(new ft("#0000ee")),backgroundColor:new $(new ft("#dadada")),backgroundOpacity:new $(0),fadeDistance:new $(100),fadeStrength:new $(1),fadeOrigin:new $(new it),cellThickness:new $(1),sectionThickness:new $(2),infiniteGrid:new $(!1),followCamera:new $(!1),coord0:new $(0),coord1:new $(2),coord2:new $(1),gridType:new $(X.grid),lineGridCoord:new $(G.x),circleGridMaxRadius:new $(0),polarCellDividers:new $(6),polarSectionDividers:new $(2),worldCamProjPosition:new $(new it),worldPlanePosition:new $(new it)};K(()=>{const{axes:D,normal:B}=re[v()],q=D.charAt(0),j=D.charAt(1),N=D.charAt(2);V.coord0.value=G[q],V.coord1.value=G[j],V.coord2.value=G[N],R.set(B[0],B[1],B[2]),U()}),K(()=>{V.cellSize.value=l(),U()}),K(()=>{V.sectionSize.value=p(),U()}),K(()=>{V.cellColor.value.set(a()),U()}),K(()=>{V.sectionColor.value.set(r()),U()}),K(()=>{V.backgroundColor.value.set(s()),U()}),K(()=>{V.backgroundOpacity.value=d(),U()}),K(()=>{V.fadeDistance.value=h(),U()}),K(()=>{V.fadeStrength.value=c(),U()}),K(()=>{t.fadeOrigin&&(bt(t.fadeOrigin,"Vector3")?V.fadeOrigin.value.copy(t.fadeOrigin):V.fadeOrigin.value.fromArray(t.fadeOrigin)),U()}),K(()=>{V.cellThickness.value=f(),U()}),K(()=>{V.sectionThickness.value=m(),U()}),K(()=>{V.followCamera.value=_(),U()}),K(()=>{V.infiniteGrid.value=w(),U()}),K(()=>{V.gridType.value=X[k()],V.lineGridCoord.value=G[P()],V.circleGridMaxRadius.value=y(),V.polarCellDividers.value=S(),V.polarSectionDividers.value=M(),U()}),xt(()=>{T.setFromNormalAndCoplanarPoint(R,O).applyMatrix4(F.matrixWorld);const D=F.material,B=D.uniforms.worldCamProjPosition,q=D.uniforms.worldPlanePosition,j=D.uniforms.fadeOrigin,N=T.projectPoint(ee.current.getWorldPosition(Z),B.value);t.fadeOrigin||j.value.copy(N),_()&&q.value.set(0,0,0).applyMatrix4(F.matrixWorld)},{autoInvalidate:!1,running:()=>_()||!t.fadeOrigin}),Ue(i,wt({get is(){return F},frustumCulled:!1},()=>L,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Grid/Grid.svelte",index:0},get ref(){return A()},set ref(D){A(D)},children:(D,B)=>{var q=Vu(),j=Ke(q);oi(j,()=>Ue.ShaderMaterial,(W,ne)=>{ne(W,{get fragmentShader(){return Ru},get vertexShader(){return Fu},get uniforms(){return V},transparent:!0,get depthWrite(){return x()},polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,get side(){return C()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Grid/Grid.svelte",index:1}})});var N=Ot(j,2),Y=W=>{var ne=Et(),fe=Ke(ne);pt(fe,()=>t.children,()=>({ref:F})),Xe(W,ne)},z=W=>{var ne=Et(),fe=Ke(ne);{let le=De(()=>typeof g()=="number"?[g(),g()]:g());oi(fe,()=>Ue.PlaneGeometry,(J,_e)=>{_e(J,{get args(){return Q(le)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Grid/Grid.svelte",index:2}})})}Xe(W,ne)};Ha(N,W=>{t.children?W(Y):W(z,-1)}),Xe(D,q)},$$slots:{default:!0}})),Ye()}var Ua=gt.shadowmap_pars_fragment,Vi=Ua.includes("unpackRGBAToDepth"),ts=Vi?"unpackRGBAToDepth(texture2D(shadowMap, ":"texture2D(shadowMap, ",rs=Vi?"))":").r";function Mv(i,t){qe(t,!0);const{renderer:l,scene:p}=lt();let a=I(t,"size",3,25),r=I(t,"focus",3,0),s=I(t,"samples",3,10);const d=De(()=>a()*1.25),h=De(()=>(1/s()).toFixed(8));let c=De(()=>`
		// Hash from a single dot+fract; same statistical quality as the
		// 10-tap RGB high-pass it replaces, ~30x cheaper.
		float pcssNoise(vec2 position) {
			return fract(52.9829189 * fract(dot(position, vec2(0.06711056, 0.00583715))));
		}

		// Note: three.js's #pragma unroll_loop only substitutes "[ i ]"
		// subscripts and the UNROLLED_LOOP_INDEX token; bare i references
		// stay literal and won't compile. Use UNROLLED_LOOP_INDEX everywhere
		// the iteration index appears outside an array subscript, and hoist
		// any per-iteration declarations out of the loop body to avoid
		// "redefinition" errors after unrolling.

		vec2 vogelDiskSample(int sampleIndex, float angle) {
			const float goldenAngle = 2.399963f;
			float r = sqrt(float(sampleIndex) + 0.5) / sqrt(float(${s()}));
			float theta = float(sampleIndex) * goldenAngle + angle;
			return vec2(cos(theta), sin(theta)) * r;
		}

		float PCSS (sampler2D shadowMap, vec4 coords) {
			vec2 uv = coords.xy;
			float zReceiver = coords.z;
			float texelSize = 1.0 / float(textureSize(shadowMap, 0).x);

			float angle = pcssNoise(gl_FragCoord.xy) * PI2;

			// The blocker search and the penumbra filter both want N Vogel
			// samples around the same angle — only their scale differs. Compute
			// the unscaled offsets once instead of recomputing sin/cos per loop.
			vec2 offsets[${s()}];
			#pragma unroll_loop_start
			for (int i = 0; i < ${s()}; i++) {
				offsets[ i ] = vogelDiskSample(UNROLLED_LOOP_INDEX, angle) * texelSize;
			}
			#pragma unroll_loop_end

			// Blocker search.
			float blockerDepthSum = float(${r()});
			float blockers = 0.0;
			float blockerSearchScale = 2.0 * float(${a()});
			vec2 offset;
			float depth;
			float isBlocker;
			#pragma unroll_loop_start
			for (int i = 0; i < ${s()}; i++) {
				offset = offsets[ i ] * blockerSearchScale;
				depth = ${ts}uv + offset${rs};
				// Branchless: 1 when depth < zReceiver (blocker), 0 otherwise.
				isBlocker = 1.0 - step(zReceiver, depth);
				blockerDepthSum += depth * isBlocker;
				blockers += isBlocker;
			}
			#pragma unroll_loop_end

			if (blockers == 0.0) return 1.0;

			float avgBlockerDepth = blockerDepthSum / blockers;
			float penumbraRatio = (zReceiver - avgBlockerDepth) / avgBlockerDepth;
			float filterMult = 1.0 + penumbraRatio * float(${Q(d)});

			float shadow = 0.0;
			#pragma unroll_loop_start
			for (int i = 0; i < ${s()}; i++) {
				offset = offsets[ i ] * filterMult;
				shadow += step(zReceiver, ${ts}uv + offset${rs});
			}
			#pragma unroll_loop_end

			return shadow * float(${Q(h)});
	}`);const f=v=>{l.properties.remove(v),v.needsUpdate=!0},m=()=>{p.traverse(v=>{const g=v.material;if(Array.isArray(g))for(const _ of g)bt(_,"Material")&&f(_);else bt(g,"Material")&&f(g)}),l.info.programs!==null&&(l.info.programs.length=0)};K(()=>{let v=null;return Vi||(v=l.shadowMap.type,l.shadowMap.type=0),()=>{v!==null&&(l.shadowMap.type=v)}}),K(()=>{let v=Ua.replace("#ifdef USE_SHADOWMAP",`#ifdef USE_SHADOWMAP
${Q(c)}`);return Vi?v=v.replace("#if defined( SHADOWMAP_TYPE_PCF )",`
return PCSS(shadowMap, shadowCoord);
#if defined( SHADOWMAP_TYPE_PCF )`):v=v.replace("float depth = texture2D( shadowMap, shadowCoord.xy ).r;",`return PCSS( shadowMap, shadowCoord );
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;`),gt.shadowmap_pars_fragment=v,m(),()=>{gt.shadowmap_pars_fragment=Ua,m()}}),Ye()}var Nu=`
varying vec3 vColor;
varying float vOpacity;

void main() {
  float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
  float strength = 0.03 / distanceToCenter - 0.1;
  float opacity = min(strength * vOpacity, 1.0);

  if (opacity < 0.1) {
    discard;
  }

  gl_FragColor = vec4(vColor, opacity);
}`,zu=`
uniform float pixelRatio;
uniform float time;

attribute float size;
attribute float speed;
attribute float opacity;
attribute vec3 noise;
attribute vec3 color;

varying vec3 vColor;
varying float vOpacity;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);

  modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
  modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
  modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectionPosition = projectionMatrix * viewPosition;

  gl_Position = projectionPosition;

  float dist = max(-viewPosition.z, 0.0001);
  gl_PointSize = size * 25.0 * pixelRatio;
  gl_PointSize *= 1.0 / dist;

  vColor = color;
  vOpacity = opacity;
}`,Bu=new Set(["$$slots","$$events","$$legacy","count","speed","opacity","color","size","scale","noise","children"]),Gu=ir("<!> <!> <!>",1);function Ev(i,t){qe(t,!0);const l=()=>zt(h,"$dpr",p),[p,a]=ar();let r=I(t,"count",3,100),s=I(t,"size",19,()=>Math.random()),d=dt(t,Bu);const{dpr:h}=lt(),c=new it,f=new ft,m=x=>x!=null&&x.constructor===Float32Array,v=new Tr;K(()=>{Array.isArray(t.scale)?c.fromArray(t.scale):c.setScalar(t.scale??1);const x=new Float32Array(r()*3);for(let k=0,P=r()*3;k<P;k+=3)x[k+0]=$r.randFloatSpread(c.x),x[k+1]=$r.randFloatSpread(c.y),x[k+2]=$r.randFloatSpread(c.z);v.setAttribute("position",new st(x,3))}),K(()=>{const x=typeof s()=="number"?new Float32Array(r()).fill(s()):s()===void 0?Float32Array.from({length:r()},()=>Math.random()):s();v.setAttribute("size",new st(x,1))}),K(()=>{const x=typeof t.speed=="number"?new Float32Array(r()).fill(t.speed):t.speed===void 0?Float32Array.from({length:r()},()=>Math.random()):t.speed;v.setAttribute("speed",new st(x,1))}),K(()=>{const x=typeof t.opacity=="number"?new Float32Array(r()).fill(t.opacity):t.opacity===void 0?Float32Array.from({length:r()},()=>Math.random()):t.opacity;v.setAttribute("opacity",new st(x,1))}),K(()=>{const x=typeof t.noise=="number"?new Float32Array(r()*3).fill(t.noise):t.noise===void 0?Float32Array.from({length:r()*3},()=>Math.random()):Array.isArray(t.noise)?Float32Array.from({length:r()*3},(k,P)=>t.noise[P%3]):t.noise;v.setAttribute("noise",new st(x,3))}),K(()=>{if(m(t.color))v.setAttribute("color",new st(t.color,3));else{f.set(t.color??"white");const x=f.toArray(),k=Float32Array.from({length:r()*3},(P,y)=>x[y%3]);v.setAttribute("color",new st(k,3))}});const g={time:new $(0),pixelRatio:new $(1)},_=new Bt({uniforms:g,vertexShader:zu,fragmentShader:Nu,transparent:!0,depthWrite:!1});K(()=>{g.pixelRatio.value=l()});let w=0;xt(x=>{w+=x,g.time.value=w});const C=new Bs;Ue(i,wt({get is(){return C}},()=>d,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sparkles/Sparkles.svelte",index:0},children:(x,k)=>{var P=Gu(),y=Ke(P);Ue(y,{get is(){return _},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sparkles/Sparkles.svelte",index:1}});var S=Ot(y,2);Ue(S,{get is(){return v},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sparkles/Sparkles.svelte",index:2}});var M=Ot(S,2);pt(M,()=>t.children??_t,()=>({ref:C})),Xe(x,P)},$$slots:{default:!0}})),Ye(),a()}var Hu=`
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>

uniform float useDash;
uniform float dashArray;
uniform float dashOffset;
uniform float dashRatio;
uniform sampler2D alphaMap;
uniform float useAlphaMap;

varying vec2 vUV;
varying vec4 vColor;
varying float vCounters;

void main()	{
	#include <logdepthbuf_fragment>

	vec4 c = vColor;

	if( useAlphaMap == 1. ) c.a *= texture2D( alphaMap, vUV ).r;

	if( useDash == 1. ){
		c.a *= ceil(mod(vCounters + dashOffset, dashArray) - (dashArray * dashRatio));
	}

	gl_FragColor = c;

	#include <colorspace_fragment>
	#include <fog_fragment>
}
`,ju=`
    #include <common>
    ${gt.logdepthbuf_pars_vertex}
    ${gt.fog_pars_vertex}

    attribute vec3 previous;
    attribute vec3 next;
    attribute float side;
    attribute float width;
    attribute float counters;

    uniform vec2 resolution;
    uniform float lineWidth;
    uniform vec3 color;
    uniform float opacity;
    uniform float sizeAttenuation;
    uniform float scaleDown;

    varying vec2 vUV;
    varying vec4 vColor;
    varying float vCounters;

    vec2 intoScreen(vec4 i) {
        return resolution * (0.5 * i.xy / i.w + 0.5);
    }

    void main() {
        float aspect = resolution.y / resolution.x;

        mat4 m = projectionMatrix * modelViewMatrix;

        vec4 currentClip = m * vec4( position, 1.0 );
        vec4 prevClip = m * vec4( previous, 1.0 );
        vec4 nextClip = m * vec4( next, 1.0 );

        vec4 currentNormed = currentClip / currentClip.w;
        vec4 prevNormed = prevClip / prevClip.w;
        vec4 nextNormed = nextClip / nextClip.w;

        vec2 currentScreen = intoScreen(currentNormed);
        vec2 prevScreen = intoScreen(prevNormed);
        vec2 nextScreen = intoScreen(nextNormed);

        float actualWidth = lineWidth * width;

        vec2 dir;
        if(nextScreen == currentScreen) {
            dir = normalize( currentScreen - prevScreen );
        } else if(prevScreen == currentScreen) {
            dir = normalize( nextScreen - currentScreen );
        } else {
            vec2 inDir = currentScreen - prevScreen;
            vec2 outDir = nextScreen - currentScreen;
            vec2 fullDir = nextScreen - prevScreen;

            if(length(fullDir) > 0.0) {
                dir = normalize(fullDir);
            } else if(length(inDir) > 0.0){
                dir = normalize(inDir);
            } else {
                dir = normalize(outDir);
            }
        }

        vec2 normal = vec2(-dir.y, dir.x);

        if(sizeAttenuation != 0.0) {
            normal /= currentClip.w;
            normal *= min(resolution.x, resolution.y);
        }

        if (scaleDown > 0.0) {
            float dist = length(nextNormed - prevNormed);
            normal *= smoothstep(0.0, scaleDown, dist);
        }

        vec2 offsetInScreen = actualWidth * normal * side * 0.5;

        vec2 withOffsetScreen = currentScreen + offsetInScreen;
        vec3 withOffsetNormed = vec3((2.0 * withOffsetScreen/resolution - 1.0), currentNormed.z);

        vCounters = counters;
        vColor = vec4( color, opacity );
        vUV = uv;

        gl_Position = currentClip.w * vec4(withOffsetNormed, 1.0);

        ${gt.logdepthbuf_vertex}
        ${gt.fog_vertex}
    }
`,Wu=new Set(["$$slots","$$events","$$legacy","opacity","color","dashOffset","dashArray","dashRatio","attenuate","width","scaleDown","alphaMap","ref","children"]);function Dv(i,t){qe(t,!0);const l=()=>zt(C,"$size",p),[p,a]=ar();let r=I(t,"opacity",3,1),s=I(t,"color",3,"#ffffff"),d=I(t,"dashOffset",3,0),h=I(t,"dashArray",3,0),c=I(t,"dashRatio",3,0),f=I(t,"attenuate",3,!0),m=I(t,"width",3,1),v=I(t,"scaleDown",3,0),g=I(t,"ref",15),_=dt(t,Wu),{invalidate:w,size:C}=lt();const x={lineWidth:new $(1),color:new $(new ft("#ffffff")),opacity:new $(1),resolution:new $(new Tt(1,1)),sizeAttenuation:new $(1),dashArray:new $(0),useDash:new $(0),dashOffset:new $(0),dashRatio:new $(0),scaleDown:new $(0),alphaMap:new $(void 0),useAlphaMap:new $(0)},k=new Bt({uniforms:x});K(()=>{x.lineWidth.value=m(),w()}),K(()=>{x.opacity.value=r(),w()}),K(()=>{x.resolution.value.set(l().width,l().height),w()}),K(()=>{x.sizeAttenuation.value=f()?1:0,w()}),K(()=>{x.dashArray.value=h(),x.useDash.value=h()>0?1:0,w()}),K(()=>{x.dashOffset.value=d(),w()}),K(()=>{x.dashRatio.value=c(),w()}),K(()=>{x.scaleDown.value=v()/10,w()}),K(()=>{x.alphaMap.value=t.alphaMap,x.useAlphaMap.value=t.alphaMap?1:0,w()}),K(()=>{x.color.value.set(s()),w()});var P={material:k};Ue(i,wt({get is(){return k},get fragmentShader(){return Hu},get vertexShader(){return ju}},()=>_,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshLine/MeshLineMaterial.svelte",index:0},get ref(){return g()},set ref(S){g(S)},children:(S,M)=>{var A=Et(),L=Ke(A);pt(L,()=>t.children??_t,()=>({ref:k})),Xe(S,A)},$$slots:{default:!0}}));var y=Ye(P);return a(),y}var Ku=`
    #include <opaque_fragment>
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
	    if (r > 1.0) discard;
	    float delta = fwidth(r);     
	    float mask = 1.0 - smoothstep(1.0 - delta, 1.0 + delta, r);
	    gl_FragColor.a = mask * gl_FragColor.a;
	  `,Xu=class extends tu{constructor(){super(),this.alphaToCoverage=!0,this.onBeforeCompile=(i,t)=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",Ku)}}},qu=new Set(["$$slots","$$events","$$legacy","children","ref"]);function Av(i,t){qe(t,!0);let l=I(t,"ref",15),p=dt(t,qu);Ue(i,wt({get is(){return Xu}},()=>p,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/PointsMaterial/PointsMaterial.svelte",index:0},get ref(){return l()},set ref(a){l(a)},children:(a,r)=>{var s=Et(),d=Ke(s);pt(d,()=>t.children??_t),Xe(a,s)},$$slots:{default:!0}})),Ye()}var Zs=class Js extends Ur{constructor(){const t=Js.SkyShader,l=new Bt({name:t.name,uniforms:Wa.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new Yd(1,1,1),l),this.isSky=!0}};Zs.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new it},up:{value:new it(0,1,0)},cloudScale:{value:2e-4},cloudSpeed:{value:1e-4},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// Cloud noise functions
		float hash( vec2 p ) {
			return fract( sin( dot( p, vec2( 127.1, 311.7 ) ) ) * 43758.5453123 );
		}

		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			f = f * f * ( 3.0 - 2.0 * f );
			float a = hash( i );
			float b = hash( i + vec2( 1.0, 0.0 ) );
			float c = hash( i + vec2( 0.0, 1.0 ) );
			float d = hash( i + vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, f.x ), mix( c, d, f.x ), f.y );
		}

		float fbm( vec2 p ) {
			float value = 0.0;
			float amplitude = 0.5;
			for ( int i = 0; i < 5; i ++ ) {
				value += amplitude * noise( p );
				p *= 2.0;
				amplitude *= 0.5;
			}
			return value;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta ) * showSunDisc;
			L0 += ( vSunE * 19000.0 * Fex ) * sundisc;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Multi-octave noise for fluffy clouds
				float cloudNoise = fbm( cloudUV * 1000.0 );
				cloudNoise += 0.5 * fbm( cloudUV * 2000.0 + 3.7 );
				cloudNoise = cloudNoise * 0.5 + 0.5;

				// Apply coverage threshold
				float cloudMask = smoothstep( 1.0 - cloudCoverage, 1.0 - cloudCoverage + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.1 + 0.2 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting based on sun position
				float sunInfluence = dot( direction, vSunDirection ) * 0.5 + 0.5;
				float daylight = max( 0.0, vSunDirection.y * 2.0 );

				// Base cloud color affected by atmosphere
				vec3 atmosphereColor = Lin * 0.04;
				vec3 cloudColor = mix( vec3( 0.3 ), vec3( 1.0 ), daylight );
				cloudColor = mix( cloudColor, atmosphereColor + vec3( 1.0 ), sunInfluence * 0.5 );
				cloudColor *= vSunE * 0.00002;

				// Blend clouds with sky
				texColor = mix( texColor, cloudColor, cloudMask * cloudDensity );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Yu=new Set(["$$slots","$$events","$$legacy","scale","turbidity","rayleigh","mieCoefficient","mieDirectionalG","elevation","azimuth","setEnvironment","cubeMapSize","webGLRenderTargetOptions","ref","children"]);function Tv(i,t){qe(t,!0);let l=I(t,"scale",3,1e3),p=I(t,"turbidity",3,10),a=I(t,"rayleigh",3,3),r=I(t,"mieCoefficient",3,.005),s=I(t,"mieDirectionalG",3,.7),d=I(t,"elevation",3,2),h=I(t,"azimuth",3,180),c=I(t,"setEnvironment",3,!0),f=I(t,"cubeMapSize",3,128),m=I(t,"webGLRenderTargetOptions",19,()=>({})),v=I(t,"ref",15),g=dt(t,Yu);const _=new Zs,w=new it,{uniforms:C}=_.material,{renderer:x,scene:k,invalidate:P}=lt();let y=fr(void 0),S;const M=()=>{Pt(y,new Rs(f(),{type:jd,generateMipmaps:!0,minFilter:ru,...m()})),S=new Os(1,1.1,Q(y))},A=k.environment;K(()=>{c()&&Q(y)?(k.environment=Q(y).texture,P()):c()||(k.environment=A,P())});let L=fr(!1);xt(()=>{_.scale.setScalar(l()),C.turbidity.value=p(),C.rayleigh.value=a(),C.mieCoefficient.value=r(),C.mieDirectionalG.value=s();const F=$r.degToRad(90-d()),U=$r.degToRad(h());w.setFromSphericalCoords(1,F,U),C.sunPosition.value.copy(w),c()&&((!Q(y)||!S)&&M(),S?.update(x,_)),P(),Pt(L,!1)},{autoInvalidate:!1,running:()=>Q(L)}),Gi.pre(()=>[l(),p(),a(),r(),s(),d(),h()],()=>{Pt(L,!0)}),K(()=>()=>{_.material.dispose(),k.environment=A;try{Q(y)?.dispose()}catch(F){console.warn("Could not dispose renderTarget:",F)}}),Ue(i,wt({get is(){return _}},()=>g,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sky/Sky.svelte",index:0},get ref(){return v()},set ref(F){v(F)},children:(F,U)=>{var ee=Et(),T=Ke(ee);pt(T,()=>t.children??_t,()=>({ref:_,sunPosition:w,renderTarget:Q(y)})),Xe(F,ee)},$$slots:{default:!0}})),Ye()}var ns={lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

vec3 geometryClearcoatNormal = vec3( 0.0 );

#ifdef USE_CLEARCOAT

	geometryClearcoatNormal = clearcoatNormal;

#endif

#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		// Iridescence F0 approximation
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif

IncidentLight directLight;

#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

		pointLight = pointLights[ i ];

		getPointLightInfo( pointLight, geometryPosition, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;

		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

	SpotLight spotLight;
 	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;

	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

		spotLight = spotLights[ i ];

		getSpotLightInfo( spotLight, geometryPosition, directLight );

  		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;

		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_CSM ) && defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	float linearDepth = (vViewPosition.z) / (shadowFar - cameraNear);
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )
		vec2 cascade;
		float cascadeCenter;
		float closestEdge;
		float margin;
		float csmx;
		float csmy;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
				// NOTE: Depth gets larger away from the camera.
				// cascade.x is closer, cascade.y is further
				cascade = CSM_cascades[ i ];
				cascadeCenter = ( cascade.x + cascade.y ) / 2.0;
				closestEdge = linearDepth < cascadeCenter ? cascade.x : cascade.y;
				margin = 0.25 * pow( closestEdge, 2.0 );
				csmx = cascade.x - margin / 2.0;
				csmy = cascade.y + margin / 2.0;
				if( linearDepth >= csmx && ( linearDepth < csmy || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 ) ) {

					float dist = min( linearDepth - csmx, csmy - linearDepth );
					float ratio = clamp( dist / margin, 0.0, 1.0 );

					vec3 prevColor = directLight.color;
					directionalLightShadow = directionalLightShadows[ i ];
					directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

					bool shouldFadeLastCascade = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth > cascadeCenter;
					directLight.color = mix( prevColor, directLight.color, shouldFadeLastCascade ? ratio : 1.0 );

					ReflectedLight prevLight = reflectedLight;
					RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

					bool shouldBlend = UNROLLED_LOOP_INDEX != CSM_CASCADES - 1 || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth < cascadeCenter;
					float blendRatio = shouldBlend ? ratio : 1.0;

					reflectedLight.directDiffuse = mix( prevLight.directDiffuse, reflectedLight.directDiffuse, blendRatio );
					reflectedLight.directSpecular = mix( prevLight.directSpecular, reflectedLight.directSpecular, blendRatio );
					reflectedLight.indirectDiffuse = mix( prevLight.indirectDiffuse, reflectedLight.indirectDiffuse, blendRatio );
					reflectedLight.indirectSpecular = mix( prevLight.indirectSpecular, reflectedLight.indirectSpecular, blendRatio );

				}
			#endif

		}
		#pragma unroll_loop_end
	#elif defined (USE_SHADOWMAP)

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

				directionalLightShadow = directionalLightShadows[ i ];
				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y) directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && (linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1)) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

			#endif

		}
		#pragma unroll_loop_end

	#elif ( NUM_DIR_LIGHT_SHADOWS > 0 )
		// note: no loop here - all CSM lights are in fact one light only
		getDirectionalLightInfo( directionalLights[0], directLight );
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	#endif

	#if ( NUM_DIR_LIGHTS > NUM_DIR_LIGHT_SHADOWS)
		// compute the lights not casting shadows (if any)

		#pragma unroll_loop_start
		for ( int i = NUM_DIR_LIGHT_SHADOWS; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];

			getDirectionalLightInfo( directionalLight, directLight );

			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

		}
		#pragma unroll_loop_end

	#endif

#endif


#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( USE_CSM ) && !defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

		directionalLight = directionalLights[ i ];

		getDirectionalLightInfo( directionalLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif

		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

	RectAreaLight rectAreaLight;

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	}
	#pragma unroll_loop_end

#endif

#if defined( RE_IndirectDiffuse )

	vec3 iblIrradiance = vec3( 0.0 );

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if defined( USE_LIGHT_PROBES )

		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );

	#endif

	#if ( NUM_HEMI_LIGHTS > 0 )

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );

		}
		#pragma unroll_loop_end

	#endif

#endif

#if defined( RE_IndirectSpecular )

	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );

#endif
`,lights_pars_begin:`
#if defined( USE_CSM ) && defined( CSM_CASCADES )
uniform vec2 CSM_cascades[CSM_CASCADES];
uniform float cameraNear;
uniform float shadowFar;
#endif
	`+gt.lights_pars_begin},is=new tn,ya=new Ks({webGL:!0}),ur=new it,Zu=new it,ei=new qa,Ca=[],Sa=[],Pa=new tn,as=new tn,Ju=new it(0,1,0),Qu=class{constructor(i){this.camera=i.camera,this.parent=i.parent,this.cascades=i.cascades||3,this.maxFar=i.maxFar||1e5,this.mode=i.mode||"practical",this.shadowMapSize=i.shadowMapSize||2048,this.shadowBias=i.shadowBias||1e-6,this.lightDirection=i.lightDirection||new it(1,-1,1).normalize(),this.lightIntensity=i.lightIntensity||3,this.lightNear=i.lightNear||1,this.lightFar=i.lightFar||2e3,this.lightMargin=i.lightMargin||200,this.customSplitsCallback=i.customSplitsCallback,this.fade=!1,this.mainFrustum=new Ks({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let i=0;i<this.cascades;i++){const t=new Xd(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}_initCascades(){const i=this.camera;i.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(i.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){const i=this.frustums;for(let t=0;t<i.length;t++){const l=this.lights[t].shadow.camera,p=this.frustums[t],a=p.vertices.near,r=p.vertices.far,s=r[0];let d;s.distanceTo(r[2])>s.distanceTo(a[2])?d=r[2]:d=a[2];let h=s.distanceTo(d);if(this.fade){const c=this.camera,f=Math.max(c.far,this.maxFar),m=p.vertices.far[0].z/(f-c.near),v=.25*Math.pow(m,2)*(f-c.near);h+=v}l.left=-h/2,l.right=h/2,l.top=h/2,l.bottom=-h/2,l.updateProjectionMatrix()}}_getBreaks(){const i=this.camera,t=Math.min(i.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":l(this.cascades,i.near,t,this.breaks);break;case"logarithmic":p(this.cascades,i.near,t,this.breaks);break;case"practical":a(this.cascades,i.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,i.near,t,this.breaks)}function l(r,s,d,h){for(let c=1;c<r;c++)h.push((s+(d-s)*c/r)/d);h.push(1)}function p(r,s,d,h){for(let c=1;c<r;c++)h.push(s*(d/s)**(c/r)/d);h.push(1)}function a(r,s,d,h,c){Ca.length=0,Sa.length=0,p(r,s,d,Sa),l(r,s,d,Ca);for(let f=1;f<r;f++)c.push($r.lerp(Ca[f-1],Sa[f-1],h));c.push(1)}}update(){const i=this.camera,t=this.frustums;Pa.lookAt(Zu,this.lightDirection,Ju),as.copy(Pa).invert();for(let l=0;l<t.length;l++){const p=this.lights[l],a=p.shadow.camera,r=(a.right-a.left)/this.shadowMapSize,s=(a.top-a.bottom)/this.shadowMapSize;is.multiplyMatrices(as,i.matrixWorld),t[l].toSpace(is,ya);const d=ya.vertices.near,h=ya.vertices.far;ei.makeEmpty();for(let c=0;c<4;c++)ei.expandByPoint(d[c]),ei.expandByPoint(h[c]);ei.getCenter(ur),ur.z=ei.max.z+this.lightMargin,ur.x=Math.floor(ur.x/r)*r,ur.y=Math.floor(ur.y/s)*s,ur.applyMatrix4(Pa),p.position.copy(ur),p.target.position.copy(ur),p.target.position.x+=this.lightDirection.x,p.target.position.y+=this.lightDirection.y,p.target.position.z+=this.lightDirection.z}}_injectInclude(){gt.lights_fragment_begin=ns.lights_fragment_begin,gt.lights_pars_begin=ns.lights_pars_begin}setupMaterial(i){i.defines=i.defines||{},i.defines.USE_CSM=1,i.defines.CSM_CASCADES=this.cascades,this.fade&&(i.defines.CSM_FADE="");const t=[],l=this,p=this.shaders;i.onBeforeCompile=function(a){const r=Math.min(l.camera.far,l.maxFar);l._getExtendedBreaks(t),a.uniforms.CSM_cascades={value:t},a.uniforms.cameraNear={value:l.camera.near},a.uniforms.shadowFar={value:r},p.set(i,a)},p.set(i,null)}_updateUniforms(){const i=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(t,l){if(t!==null){const p=t.uniforms;this._getExtendedBreaks(p.CSM_cascades.value),p.cameraNear.value=this.camera.near,p.shadowFar.value=i}!this.fade&&"CSM_FADE"in l.defines?(delete l.defines.CSM_FADE,l.needsUpdate=!0):this.fade&&!("CSM_FADE"in l.defines)&&(l.defines.CSM_FADE="",l.needsUpdate=!0)},this)}_getExtendedBreaks(i){for(;i.length<this.breaks.length;)i.push(new Tt);i.length=this.breaks.length;for(let t=0;t<this.cascades;t++){const l=this.breaks[t],p=this.breaks[t-1]||0;i[t].x=p,i[t].y=l}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let i=0;i<this.lights.length;i++)this.parent.remove(this.lights[i].target),this.parent.remove(this.lights[i])}dispose(){const i=this.shaders;i.forEach(function(t,l){delete l.onBeforeCompile,delete l.defines.USE_CSM,delete l.defines.CSM_CASCADES,delete l.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),l.needsUpdate=!0}),i.clear()}},$u=()=>{let i;const t=new Set,l=s=>bt(s,"MeshStandardMaterial")||bt(s,"MeshPhongMaterial"),p=s=>{t.has(s)||(t.add(s),i?.(s))},a=s=>{l(s)?p(s):bt(s,"Mesh")&&(Array.isArray(s.material)?s.material.forEach(d=>{l(d)&&p(d)}):l(s.material)&&p(s.material))},r=s=>{i=s};return qd("csm",s=>{K(()=>{a(s.ref)})}),K(()=>()=>i=void 0),{onNewMaterial:r,allMaterials:t}},eh=ir("<!> <!>",1);function Uv(i,t){qe(t,!0);const l=()=>zt(x,"$size",a),p=()=>zt(_,"$defaultCamera",a),[a,r]=ar();let s=I(t,"enabled",3,!0),d=I(t,"lightDirection",19,()=>[1,-1,1]),h=I(t,"shadowNormalBias",3,0),c=I(t,"shadowIntensity",3,1),f=I(t,"shadowRadius",3,1),m=I(t,"shadowBlurSamples",3,8),v=I(t,"csm",15),g=I(t,"args",19,()=>({}));const{camera:_,invalidate:w,scene:C,size:x}=lt(),k=De(()=>t.cascades??g().cascades??3),P=De(()=>t.maxFar??g().maxFar??1e5),y=De(()=>t.lightMargin??g().lightMargin??200),S=De(()=>t.shadowMapSize??g().shadowMapSize??2048),M=De(()=>t.shadowBias??g().shadowBias??1e-6),A=De(()=>t.shadowNear??g().lightNear??1),L=De(()=>t.shadowFar??g().lightFar??2e3),{onNewMaterial:F,allMaterials:U}=$u(),ee=G=>{if(t.mode===void 0)G.mode=g().mode??"practical",g().customSplitsCallback!==void 0&&(G.customSplitsCallback=g().customSplitsCallback);else if(typeof t.mode=="function"){const re=t.mode;G.mode="custom",G.customSplitsCallback=(X,V,D,B)=>{B.push(...re(X,V,D))}}else G.mode=t.mode};K(()=>{if(!s())return;const G=Q(k);return hr(()=>{const re=new Qu({...g(),camera:t.camera??g().camera??_.current,parent:g().parent??C,cascades:G,maxFar:Q(P),lightMargin:Q(y),shadowMapSize:Q(S),shadowBias:Q(M),lightNear:Q(A),lightFar:Q(L)});ee(re),t.configure?.(re);const X=V=>{re.setupMaterial(V),V.needsUpdate=!0};for(const V of U)X(V);return F(X),v(re),w(),()=>{F(void 0),v(void 0),re.remove(),re.dispose()}})}),xt(()=>v()?.update(),{autoInvalidate:!1}),K(()=>{v()!==void 0&&(l(),v(v().camera=t.camera??p(),!0),v(v().maxFar=Q(P),!0),t.fade!==void 0&&v(v().fade=t.fade,!0),ee(v()),v().updateFrustums(),w())}),K(()=>{if(v()===void 0)return;v(v().shadowMapSize=Q(S),!0);const G=v().lights.map(X=>X.shadow),re=uu(G.length,Q(M));for(const[X,V]of G.entries())V.mapSize.width!==Q(S)&&(V.mapSize.setScalar(Q(S)),V.map?.dispose(),V.map=null,V.mapPass?.dispose(),V.mapPass=null),V.bias=re[X],V.normalBias=h(),V.intensity=c(),V.radius=f(),V.blurSamples=m(),V.camera.near=Q(A),V.camera.far=Q(L),V.camera.updateProjectionMatrix();w()}),K(()=>{v()!==void 0&&(v(v().lightMargin=Q(y),!0),w())}),K(()=>{v()!==void 0&&(v().lightDirection.set(...d()).normalize(),w())}),K(()=>{if(v()!==void 0){for(const G of v().lights)t.intensity!==void 0?G.intensity=t.intensity:t.lightIntensity!==void 0&&(G.intensity=t.lightIntensity/Math.PI),t.color!==void 0?G.color.set(t.color):t.lightColor!==void 0&&G.color.set(t.lightColor);w()}});var T=eh(),R=Ke(T);pt(R,()=>t.children??_t);var O=Ot(R,2),Z=G=>{var re=Et(),X=Ke(re);pt(X,()=>t.fallback??_t),Xe(G,re)};Ha(O,G=>{s()||G(Z)}),Xe(i,T),Ye(),r()}var th=`
uniform vec3 glowColor;
uniform float falloffAmount;
uniform float glowSharpness;
uniform float glowInternalRadius;

varying vec3 vPosition;
varying vec3 vNormal;

void main()
{
	// Normal
	vec3 normal = normalize(vNormal);
	if(!gl_FrontFacing)
			normal *= - 1.0;
	vec3 viewDirection = normalize(cameraPosition - vPosition);
	float fresnel = dot(viewDirection, normal);
	fresnel = pow(fresnel, glowInternalRadius + 0.1);
	float falloff = smoothstep(0., max(falloffAmount, 1e-5), fresnel);
	float fakeGlow = fresnel;
	fakeGlow += fresnel * glowSharpness;
	fakeGlow *= falloff;
	gl_FragColor = vec4(clamp(glowColor * fresnel, 0., 1.0), clamp(fakeGlow, 0., 1.0));

	${gt.tonemapping_fragment}
	${gt.colorspace_fragment}
}`,rh=`varying vec3 vPosition;
varying vec3 vNormal;

void main() {
	vec4 modelPosition = modelMatrix * vec4(position, 1.0);
	gl_Position = projectionMatrix * viewMatrix * modelPosition;
	vec4 modelNormal = modelMatrix * vec4(normal, 0.0);
	vPosition = modelPosition.xyz;
	vNormal = modelNormal.xyz;
}`,nh=new Set(["$$slots","$$events","$$legacy","falloff","glowInternalRadius","glowColor","glowSharpness","ref","children"]);function Lv(i,t){qe(t,!0);let l=I(t,"falloff",3,.1),p=I(t,"glowInternalRadius",3,6),a=I(t,"glowColor",3,"green"),r=I(t,"glowSharpness",3,1),s=I(t,"ref",15),d=dt(t,nh);const h={falloffAmount:new $(.1),glowInternalRadius:new $(6),glowColor:new $(new ft("white")),glowSharpness:new $(1)},c=new Bt({uniforms:h,fragmentShader:th,vertexShader:rh,transparent:!0,blending:2,depthTest:!1}),{invalidate:f}=lt();K(()=>{c.uniforms.falloffAmount.value=l(),f()}),K(()=>{c.uniforms.glowInternalRadius.value=p(),f()}),K(()=>{c.uniforms.glowColor.value.set(a()),f()}),K(()=>{c.uniforms.glowSharpness.value=r(),f()}),Ue(i,wt({get is(){return c}},()=>d,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/FakeGlowMaterial/FakeGlowMaterial.svelte",index:0},get ref(){return s()},set ref(m){s(m)},children:(m,v)=>{var g=Et(),_=Ke(g);pt(_,()=>t.children??_t,()=>({ref:c})),Xe(m,g)},$$slots:{default:!0}})),Ye()}var ih=`
    float bayerDither2x2(vec2 v) {
      return mod(3.0 * v.y + 2.0 * v.x, 4.0);
    }
    float bayerDither4x4(vec2 v) {
      vec2 P1 = mod(v, 2.0);
      vec2 P2 = mod(floor(0.5 * v), 2.0);
      return 4.0 * bayerDither2x2(P1) + bayerDither2x2(P2);
    }
  `,os=(i,t)=>{i.onBeforeCompile=l=>{l.uniforms.uShadowOpacity=t.uShadowOpacity,l.uniforms.uAlphaMap=t.uAlphaMap,l.uniforms.uHasAlphaMap=t.uHasAlphaMap,l.fragmentShader=l.fragmentShader.replace("void main() {",`
          uniform float uShadowOpacity;
          uniform sampler2D uAlphaMap;
          uniform bool uHasAlphaMap;
          ${ih}
          void main() {
        `),l.fragmentShader=l.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          float shadowAlpha = uShadowOpacity;
          #ifdef USE_UV
            if (uHasAlphaMap) shadowAlpha *= texture(uAlphaMap, vUv).x;
          #endif
          if ((bayerDither4x4(floor(mod(gl_FragCoord.xy, 4.0)))) / 16.0 >= shadowAlpha) discard;
        `)}},ah=new Set(["$$slots","$$events","$$legacy"]),oh=ir("<!> <!>",1);function Iv(i,t){qe(t,!0),dt(t,ah);const l={uShadowOpacity:new $(1),uAlphaMap:new $(null),uHasAlphaMap:new $(!1)},p=new hi({depthPacking:zi}),a=new Bi;os(p,l),os(a,l);const r=ja(nu());xt(()=>{const c=r.current;if(!bt(c,"Mesh"))return;const f=c.material;if(!f)return;const m=t.opacity??f.opacity??1,v=t.alphaMap===!1?null:t.alphaMap??f.alphaMap??null;l.uShadowOpacity.value=m,l.uAlphaMap.value=v,l.uHasAlphaMap.value=v!==null});var s=oh(),d=Ke(s);Ue(d,{get is(){return p},attach:"customDepthMaterial",threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ShadowAlpha/ShadowAlpha.svelte",index:0}});var h=Ot(d,2);Ue(h,{get is(){return a},attach:"customDistanceMaterial",threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ShadowAlpha/ShadowAlpha.svelte",index:1}}),Xe(i,s),Ye()}var sh=`
uniform sampler2D pointTexture;
uniform float fade;
uniform float opacity;
uniform float rounded;

varying vec3 vColor;
void main() {
	float d = distance(gl_PointCoord, vec2(0.5, 0.5));
	float pointOpacity = 1.0;
	if (fade == 1.0) {
		pointOpacity = 1.0 / (1.0 + exp(16.0 * (d - 0.25)));
	}
	if (rounded == 1.0) {
		pointOpacity *= 1.0 - smoothstep(0.3, 0.5, d);
	}
	gl_FragColor = vec4(vColor, pointOpacity * opacity);

	${gt.tonemapping_fragment}
	${gt.colorspace_fragment}
}`,lh=`
uniform float time;
attribute float size;
attribute float phase;
varying vec3 vColor;

void main() {
	vColor = color;
	vec4 mvPosition = modelViewMatrix * vec4(position, 0.5);
	float t = time * (0.5 + phase) + phase * 6.2831;
	float twinkle = 0.5 * sin(t) + 0.5 * sin(t * 2.31);
	gl_PointSize = size * (30.0 / -mvPosition.z) * (3.0 + twinkle);
	gl_Position = projectionMatrix * mvPosition;
}`,ch=new Set(["$$slots","$$events","$$legacy","count","radius","depth","factor","saturation","lightness","speed","fade","opacity","rounded","ref","children"]),dh=ir("<!> <!> <!>",1);function Fv(i,t){qe(t,!0);let l=I(t,"count",3,5e3),p=I(t,"radius",3,50),a=I(t,"depth",3,50),r=I(t,"factor",3,6),s=I(t,"saturation",3,1),d=I(t,"lightness",3,.8),h=I(t,"speed",3,0),c=I(t,"fade",3,!0),f=I(t,"opacity",3,1),m=I(t,"rounded",3,!1),v=I(t,"ref",15),g=dt(t,ch);const{invalidate:_}=lt(),w=new Bs,C=new it,x=new ft,k=new Tr,P=De(()=>new st(new Float32Array(l()*3),3)),y=De(()=>new st(new Float32Array(l()*3),3)),S=De(()=>new st(new Float32Array(l()),1)),M=De(()=>new st(new Float32Array(l()),1));K(()=>{k.setAttribute("position",Q(P)),k.setAttribute("color",Q(y)),k.setAttribute("size",Q(S)),k.setAttribute("phase",Q(M))}),K(()=>{for(let F=0;F<l();F+=1)Q(M).setX(F,Math.random());Q(M).needsUpdate=!0,_()}),K(()=>{const F=a()/l();let U=p()+a();for(let ee=0;ee<l();ee+=1){U-=F*Math.random();const T=C.randomDirection().multiplyScalar(U);Q(P).setXYZ(ee,T.x,T.y,T.z)}Q(P).needsUpdate=!0,_()}),K(()=>{for(let F=0;F<l();F+=1)Q(S).setX(F,(.5+.5*Math.random())*r());Q(S).needsUpdate=!0,_()}),K(()=>{for(let F=0;F<l();F+=1)x.setHSL(F/l(),s(),d()),Q(y).setXYZ(F,x.r,x.g,x.b);Q(y).needsUpdate=!0,_()});const A={time:new $(0),fade:new $(1),opacity:new $(1),rounded:new $(0)},L=new Bt({uniforms:A,vertexShader:lh,fragmentShader:sh});xt(F=>{A.time.value+=F*h(),_()},{running:()=>h()>0,autoInvalidate:!1}),K(()=>{A.fade.value=c()?1:0,_()}),K(()=>{A.opacity.value=f(),_()}),K(()=>{A.rounded.value=m()?1:0,_()}),Ue(i,wt({get is(){return w}},()=>g,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Stars/Stars.svelte",index:0},get ref(){return v()},set ref(F){v(F)},children:(F,U)=>{var ee=dh(),T=Ke(ee);Ue(T,{get is(){return k},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Stars/Stars.svelte",index:1}});var R=Ot(T,2);{let Z=De(()=>m()||f()<1);Ue(R,{get is(){return L},get blending(){return 2},depthWrite:!1,get transparent(){return Q(Z)},vertexColors:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Stars/Stars.svelte",index:2}})}var O=Ot(R,2);pt(O,()=>t.children??_t,()=>({ref:w})),Xe(F,ee)},$$slots:{default:!0}})),Ye()}function uh(i){switch(i){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function hh(i){switch(i){case 1:return iu;case 2:return Jd;case 3:return rn;case 4:return rn}}function ss(i){switch(i){case 1:return Kd;case 2:return Hs;case 3:return qo;case 4:return qo}}var Qs=class extends Tn{constructor(){super(),this.minFilter=Rt,this.magFilter=Rt,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(i){const t=this.overrideItemSize,l=i.itemSize,p=i.count;if(t!==null){if(l*p%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");i.itemSize=t,i.count=p*l/t}const a=i.itemSize,r=i.count,s=i.normalized,d=i.array.constructor,h=d.BYTES_PER_ELEMENT;let c=this._forcedType,f=a;if(c===null)switch(d){case Float32Array:c=nr;break;case Uint8Array:case Uint16Array:case Uint32Array:c=ni;break;case Int8Array:case Int16Array:case Int32Array:c=ba}let m,v,g,_,w=uh(a);switch(c){case nr:g=1,v=hh(a),s&&h===1?(_=d,w+="8",d===Uint8Array?m=Yo:(m=$o,w+="_SNORM")):(_=Float32Array,w+="32F",m=nr);break;case ba:w+=h*8+"I",g=s?Math.pow(2,d.BYTES_PER_ELEMENT*8-1):1,v=ss(a),h===1?(_=Int8Array,m=$o):h===2?(_=Int16Array,m=zd):(_=Int32Array,m=ba);break;case ni:w+=h*8+"UI",g=s?Math.pow(2,d.BYTES_PER_ELEMENT*8-1):1,v=ss(a),h===1?(_=Uint8Array,m=Yo):h===2?(_=Uint16Array,m=Vd):(_=Uint32Array,m=ni)}f===3&&(v===1023||v===1033)&&(f=4);const C=Math.ceil(Math.sqrt(r))||1,x=f*C*C,k=new _(x),P=i.normalized;i.normalized=!1;for(let y=0;y<r;y++){const S=f*y;k[S]=i.getX(y)/g,a>=2&&(k[S+1]=i.getY(y)/g),a>=3&&(k[S+2]=i.getZ(y)/g,f===4&&(k[S+3]=1)),a>=4&&(k[S+3]=i.getW(y)/g)}i.normalized=P,this.internalFormat=w,this.format=v,this.type=m,this.image.width=C,this.image.height=C,this.image.data=k,this.needsUpdate=!0,this.dispose(),i.itemSize=l,i.count=p}},fh=class extends Qs{constructor(){super(),this._forcedType=ni}},ph=class extends Qs{constructor(){super(),this._forcedType=nr}},ls=class{constructor(){this.index=new fh,this.position=new ph,this.bvhBounds=new Tn,this.bvhContents=new Tn,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(i){const{geometry:t}=i;if(mh(i,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),i.indirect){const l=i._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==l.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{const p=cu(lu(t));this._cachedIndexAttr=new st(p,1,!1)}vh(t,l,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){const{index:i,position:t,bvhBounds:l,bvhContents:p}=this;i&&i.dispose(),t&&t.dispose(),l&&l.dispose(),p&&p.dispose()}};function vh(i,t,l){const p=l.array,a=i.index?i.index.array:null;for(let r=0,s=t.length;r<s;r++){const d=3*r,h=3*t[r];for(let c=0;c<3;c++)p[d+c]=a?a[h+c]:h+c}}function mh(i,t,l){const p=i._roots;if(p.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");const a=p[0],r=new Uint16Array(a),s=new Uint32Array(a),d=new Float32Array(a),h=a.byteLength/32,c=2*Math.ceil(Math.sqrt(h/2)),f=new Float32Array(4*c*c),m=Math.ceil(Math.sqrt(h)),v=new Uint32Array(2*m*m);for(let g=0;g<h;g++){const _=g*32/4,w=_*2,C=gu(_);for(let x=0;x<3;x++)f[8*g+0+x]=d[C+0+x],f[8*g+4+x]=d[C+3+x];if(hu(w,r)){const x=wu(w,r),k=su(_,s),P=4294901760|x;v[g*2+0]=P,v[g*2+1]=k}else{const x=4*_u(_,s)/32,k=fu(_,s);v[g*2+0]=k,v[g*2+1]=x}}t.image.data=f,t.image.width=c,t.image.height=c,t.format=rn,t.type=nr,t.internalFormat="RGBA32F",t.minFilter=Rt,t.magFilter=Rt,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),l.image.data=v,l.image.width=m,l.image.height=m,l.format=Hs,l.type=ni,l.internalFormat="RG32UI",l.minFilter=Rt,l.magFilter=Rt,l.generateMipmaps=!1,l.needsUpdate=!0,l.dispose()}var gh=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`,bh=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`,_h=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`,wh=_h,xh=`
	${gh}
	${bh}
`,yh=`#define ENVMAP_TYPE_CUBE_UV
precision highp isampler2D;
precision highp usampler2D;
varying vec3 vWorldPosition;
varying vec3 vNormal;
varying mat4 vModelMatrixInverse;

#ifdef USE_INSTANCING_COLOR
	varying vec3 vInstanceColor;
#endif

#ifdef ENVMAP_TYPE_CUBEM
	uniform samplerCube envMap;
#else
	uniform sampler2D envMap;
#endif

uniform float bounces;
${wh}
${xh}
uniform BVH bvh;
uniform float ior;
uniform bool correctMips;
uniform vec2 resolution;
uniform float fresnel;
uniform mat4 modelMatrix;
uniform mat4 projectionMatrixInverse;
uniform mat4 viewMatrixInverse;
uniform float aberrationStrength;
uniform vec3 color;

float fresnelFunc(vec3 viewDirection, vec3 worldNormal) {
	return pow( 1.0 + dot( viewDirection, worldNormal), 10.0 );
}

vec3 totalInternalReflection(vec3 ro, vec3 rd, vec3 normal, float ior, mat4 modelMatrixInverse) {
	vec3 rayOrigin = ro;
	vec3 rayDirection = rd;
	rayDirection = refract(rayDirection, normal, 1.0 / ior);
	rayOrigin = vWorldPosition + rayDirection * 0.001;
	rayOrigin = (modelMatrixInverse * vec4(rayOrigin, 1.0)).xyz;
	rayDirection = normalize((modelMatrixInverse * vec4(rayDirection, 0.0)).xyz);
	for(float i = 0.0; i < bounces; i++) {
		uvec4 faceIndices = uvec4( 0u );
		vec3 faceNormal = vec3( 0.0, 0.0, 1.0 );
		vec3 barycoord = vec3( 0.0 );
		float side = 1.0;
		float dist = 0.0;
		bvhIntersectFirstHit( bvh, rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist );
		vec3 hitPos = rayOrigin + rayDirection * max(dist - 0.001, 0.0);
		vec3 tempDir = refract(rayDirection, faceNormal, ior);
		if (length(tempDir) != 0.0) {
			rayDirection = tempDir;
			break;
		}
		rayDirection = reflect(rayDirection, faceNormal);
		rayOrigin = hitPos + rayDirection * 0.01;
	}
	rayDirection = normalize((modelMatrix * vec4(rayDirection, 0.0)).xyz);
	return rayDirection;
}

#include <common>
#include <cube_uv_reflection_fragment>

#ifdef ENVMAP_TYPE_CUBEM
	vec4 textureGradient(samplerCube envMap, vec3 rayDirection, vec3 directionCamPerfect) {
		return textureGrad(envMap, rayDirection, dFdx(correctMips ? directionCamPerfect: rayDirection), dFdy(correctMips ? directionCamPerfect: rayDirection));
	}
#else
	vec4 textureGradient(sampler2D envMap, vec3 rayDirection, vec3 directionCamPerfect) {
		vec2 uvv = equirectUv( rayDirection );
		vec2 smoothUv = equirectUv( directionCamPerfect );
		return textureGrad(envMap, uvv, dFdx(correctMips ? smoothUv : uvv), dFdy(correctMips ? smoothUv : uvv));
	}
#endif

void main() {
	vec2 uv = gl_FragCoord.xy / resolution;
	vec3 directionCamPerfect = (projectionMatrixInverse * vec4(uv * 2.0 - 1.0, 0.0, 1.0)).xyz;
	directionCamPerfect = (viewMatrixInverse * vec4(directionCamPerfect, 0.0)).xyz;
	directionCamPerfect = normalize(directionCamPerfect);
	vec3 normal = vNormal;
	vec3 rayOrigin = cameraPosition;
	vec3 rayDirection = normalize(vWorldPosition - cameraPosition);
	vec3 finalColor;
	#ifdef CHROMATIC_ABERRATIONS
		vec3 rayDirectionG = totalInternalReflection(rayOrigin, rayDirection, normal, max(ior, 1.0), vModelMatrixInverse);
		#ifdef FAST_CHROMA
			vec3 rayDirectionR = normalize(rayDirectionG + 1.0 * vec3(aberrationStrength / 2.0));
			vec3 rayDirectionB = normalize(rayDirectionG - 1.0 * vec3(aberrationStrength / 2.0));
		#else
			vec3 rayDirectionR = totalInternalReflection(rayOrigin, rayDirection, normal, max(ior * (1.0 - aberrationStrength), 1.0), vModelMatrixInverse);
			vec3 rayDirectionB = totalInternalReflection(rayOrigin, rayDirection, normal, max(ior * (1.0 + aberrationStrength), 1.0), vModelMatrixInverse);
		#endif
		float finalColorR = textureGradient(envMap, rayDirectionR, directionCamPerfect).r;
		float finalColorG = textureGradient(envMap, rayDirectionG, directionCamPerfect).g;
		float finalColorB = textureGradient(envMap, rayDirectionB, directionCamPerfect).b;
		finalColor = vec3(finalColorR, finalColorG, finalColorB);
	#else
		rayDirection = totalInternalReflection(rayOrigin, rayDirection, normal, max(ior, 1.0), vModelMatrixInverse);
		finalColor = textureGradient(envMap, rayDirection, directionCamPerfect).rgb;
	#endif

	finalColor *= color;
	#ifdef USE_INSTANCING_COLOR
		finalColor *= vInstanceColor;
	#endif

	vec3 viewDirection = normalize(vWorldPosition - cameraPosition);
	float nFresnel = fresnelFunc(viewDirection, normal) * fresnel;
	gl_FragColor = vec4(mix(finalColor, vec3(1.0), nFresnel), 1.0);
	${gt.tonemapping_fragment}
	${gt.colorspace_fragment}
}`,Ch=`uniform mat4 viewMatrixInverse;

varying vec3 vWorldPosition;
varying vec3 vNormal;
varying mat4 vModelMatrixInverse;

#ifdef USE_INSTANCING_COLOR
	varying vec3 vInstanceColor;
#endif

void main() {
	vec4 transformedNormal = vec4(normal, 0.0);
	vec4 transformedPosition = vec4(position, 1.0);
	#ifdef USE_INSTANCING
		transformedNormal = instanceMatrix * transformedNormal;
		transformedPosition = instanceMatrix * transformedPosition;
	#endif

	#ifdef USE_INSTANCING
		vModelMatrixInverse = inverse(modelMatrix * instanceMatrix);
	#else
		vModelMatrixInverse = inverse(modelMatrix);
	#endif

	#ifdef USE_INSTANCING_COLOR
		vInstanceColor = instanceColor.rgb;
	#endif

	vWorldPosition = (modelMatrix * transformedPosition).xyz;
	vNormal = normalize((viewMatrixInverse * vec4(normalMatrix * transformedNormal.xyz, 0.0)).xyz);
	gl_Position = projectionMatrix * viewMatrix * modelMatrix * transformedPosition;
}`,Sh=new Set(["$$slots","$$events","$$legacy","envMap","bounces","ior","fresnel","aberrationStrength","color","fastChroma","ref"]);function Rv(i,t){qe(t,!0);const l=()=>zt(C,"$parent",p),[p,a]=ar();let r=I(t,"bounces",3,2),s=I(t,"ior",3,2.4),d=I(t,"fresnel",3,0),h=I(t,"aberrationStrength",3,0),c=I(t,"color",3,"white"),f=I(t,"fastChroma",3,!0),m=I(t,"ref",15),v=dt(t,Sh);const{size:g,invalidate:_,camera:w}=lt(),C=an(),x={envMap:new $(void 0),bounces:new $(2),ior:new $(2.4),aberrationStrength:new $(0),fresnel:new $(0),correctMips:new $(!0),bvh:new $(new ls),color:new $(new ft("white")),resolution:new $(new Tt),viewMatrixInverse:new $(new tn),projectionMatrixInverse:new $(new tn)},k=new Bt({fragmentShader:yh,vertexShader:Ch,uniforms:x,defines:{}}),P=y=>{const S=k.defines??{},M=Object.keys(S),A=Object.keys(y);(M.length!==A.length||A.some(L=>S[L]!==y[L]))&&(k.defines=y,k.needsUpdate=!0,_())};K(()=>{const y=bt(t.envMap,"CubeTexture"),S=(Ys(y?t.envMap.image[0]:t.envMap?.image)?.width??1024)/4,M=Math.floor(Math.log2(S)),A=Math.pow(2,M),L=3*Math.max(A,112),F=4*A,U={CUBEUV_TEXEL_WIDTH:`${1/L}`,CUBEUV_TEXEL_HEIGHT:`${1/F}`,CUBEUV_MAX_MIP:`${M}.0`};y&&(U.ENVMAP_TYPE_CUBEM=""),h()>0&&(U.CHROMATIC_ABERRATIONS=""),f()&&(U.FAST_CHROMA=""),P(U)}),K(()=>{bt(l(),"Mesh")&&(x.bvh.value=new ls,x.bvh.value.updateFrom(new xu(l().geometry.clone().toNonIndexed(),{strategy:2})))}),K(()=>{x.envMap.value=t.envMap,_()}),K(()=>{x.bounces.value=r(),_()}),K(()=>{x.ior.value=s(),_()}),K(()=>{x.fresnel.value=d(),_()}),K(()=>{x.aberrationStrength.value=h(),_()}),K(()=>{x.color.value.set(c()),_()}),K(()=>{x.resolution.value.set(g.current.width,g.current.height),_()}),xt(()=>{x.viewMatrixInverse.value=w.current.matrixWorld,x.projectionMatrixInverse.value=w.current.projectionMatrixInverse},{autoInvalidate:!1}),Ue(i,wt({get is(){return k}},()=>v,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshRefractionMaterial/MeshRefractionMaterial.svelte",index:0},get ref(){return m()},set ref(y){m(y)}})),Ye(),a()}var Ph=`
    vec3 wobbleMod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 wobbleMod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 wobblePermute(vec4 x) { return wobbleMod289(((x * 34.0) + 10.0) * x); }
    vec4 wobbleTaylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float wobbleSnoise(vec3 v) {
      const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = wobbleMod289(i);
      vec4 p = wobblePermute(wobblePermute(wobblePermute(
                 i.z + vec4(0.0, i1.z, i2.z, 1.0))
               + i.y + vec4(0.0, i1.y, i2.y, 1.0))
               + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0) * 2.0 + 1.0;
      vec4 s1 = floor(b1) * 2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = wobbleTaylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;
      vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
    }

    // Fractal Brownian motion: 4 octaves of simplex noise at doubling
    // frequencies and halving amplitudes. The standard recipe for organic,
    // wind-like motion. Normalized so the result stays roughly in [-1, 1].
    float wobbleFbm(vec3 v) {
      float sum = 0.0;
      float amp = 1.0;
      float freq = 1.0;
      for (int i = 0; i < 4; i++) {
        sum += amp * wobbleSnoise(v * freq);
        amp *= 0.5;
        freq *= 2.0;
      }
      return sum / 1.875;
    }

    // Rodrigues' rotation formula: rotate v around unit-vector k by angle.
    vec3 wobbleRotate(vec3 v, vec3 k, float angle) {
      float c = cos(angle);
      float s = sin(angle);
      return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
    }
  `,kh="__wobble_v2",La=(i,t,{withNormals:l})=>{i.uniforms.time=t.time,i.uniforms.factor=t.factor,i.uniforms.frequency=t.frequency,i.uniforms.noise=t.noise,i.uniforms.pulse=t.pulse,i.uniforms.drift=t.drift,i.uniforms.bendiness=t.bendiness,i.uniforms.axis=t.axis,i.uniforms.across1=t.across1,i.uniforms.across2=t.across2,i.uniforms.anchor=t.anchor,i.uniforms.hasAnchor=t.hasAnchor,i.uniforms.forceDirection=t.forceDirection,i.uniforms.hasForceDirection=t.hasForceDirection,i.vertexShader=`
      uniform float time;
      uniform float factor;
      uniform float frequency;
      uniform float noise;
      uniform float pulse;
      uniform float drift;
      uniform float bendiness;
      uniform vec3 axis;
      uniform vec3 across1;
      uniform vec3 across2;
      uniform float anchor;
      uniform bool hasAnchor;
      uniform vec3 forceDirection;
      uniform bool hasForceDirection;
      ${Ph}
      ${i.vertexShader}
    `,i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`float along = dot(position, axis);
       vec2 acrossPos = vec2(dot(position, across1), dot(position, across2));

       // For InstancedMesh / BatchedMesh, fold each instance's "across"
       // translation into the noise sample so instances wobble out of phase.
       vec2 instanceOffset = vec2(0.0);
       #ifdef USE_INSTANCING
         vec3 instTrans = vec3(instanceMatrix[3].x, instanceMatrix[3].y, instanceMatrix[3].z);
         instanceOffset = vec2(dot(instTrans, across1), dot(instTrans, across2));
       #endif
       #ifdef USE_BATCHING
         vec3 batchTrans = vec3(batchingMatrix[3].x, batchingMatrix[3].y, batchingMatrix[3].z);
         instanceOffset = vec2(dot(batchTrans, across1), dot(batchTrans, across2));
       #endif

       float weight = hasAnchor ? abs(along - anchor) : 1.0;
       vec2 spatialSample = (acrossPos + instanceOffset) * frequency;

       float wobble = sin(1.0 + time + along * frequency + instanceOffset.x);
       if (noise > 0.0) {
         wobble = mix(wobble, wobbleFbm(vec3(spatialSample * 0.6, time * 0.5)), noise);
       }

       float gust = 1.0;
       if (pulse > 0.0) {
         // Two sines stacked, offset per-instance so neighbours pulse out of
         // sync. Maps roughly to [0, 1].
         float pulseSum =
           0.6 * sin(time * 0.3 + instanceOffset.x * 0.3) +
           0.4 * sin(time * 0.71 + instanceOffset.y * 0.3 + 1.3);
         float pulseNoise = pulseSum * 0.5 + 0.5;
         gust = mix(1.0, 0.1 + 1.4 * pulseNoise, pulse);
       }

       float theta = wobble * gust / 2.0 * factor * weight;

       vec3 transformed = position;
       ${l?"vec3 normalAcc = vNormal;":""}

       // Twist around the wobble axis. Skipped entirely when bendiness == 1
       // because the bend path fully replaces the position.
       if (bendiness < 1.0) {
         transformed = wobbleRotate(position, axis, theta);
         ${l?"normalAcc = wobbleRotate(vNormal, axis, theta);":""}
       }

       // Bend: tilt in the across-plane toward forceDirection. Skipped when
       // bendiness == 0; otherwise blended with the twist above.
       if (bendiness > 0.0) {
         float pivotAlong = hasAnchor ? anchor : 0.0;
         vec3 anchorPoint = axis * pivotAlong;

         vec3 forceDir;
         if (hasForceDirection) {
           vec3 fd = forceDirection - dot(forceDirection, axis) * axis;
           float fdLen = length(fd);
           forceDir = fdLen > 0.0001 ? fd / fdLen : across1;
         } else if (drift > 0.0) {
           // Two sines stacked; gives a slow non-repeating angle.
           float driftSum =
             0.6 * sin(time * 0.08) +
             0.4 * sin(time * 0.19 + 2.1);
           float driftAngle = driftSum * 3.14159 * drift;
           forceDir = across1 * cos(driftAngle) + across2 * sin(driftAngle);
         } else {
           forceDir = across1;
         }
         vec3 bendAxisVec = cross(axis, forceDir);

         // Bend uses its own slow oscillation; macroscopic sway is much
         // slower than the per-vertex twist flutter.
         float bendUniform = sin(time * 0.25 + instanceOffset.x * 0.2);
         float bendWobble = bendUniform;
         if (noise > 0.0) {
           float bendPerVertex = wobbleFbm(vec3(spatialSample * 0.3, time * 0.15));
           bendWobble = mix(bendUniform, bendPerVertex, noise);
         }
         float bendTheta = bendWobble * gust * factor * weight / 2.0;

         vec3 bent = wobbleRotate(position - anchorPoint, bendAxisVec, bendTheta) + anchorPoint;
         transformed = mix(transformed, bent, bendiness);
         ${l?"normalAcc = mix(normalAcc, wobbleRotate(vNormal, bendAxisVec, bendTheta), bendiness);":""}
       }

       ${l?"vNormal = normalAcc;":""}`)},Mh=(i,t)=>{const l=i.onBeforeCompile,p=i.customProgramCacheKey;return i.onBeforeCompile=function(a,r){l.call(this,a,r),La(a,t,{withNormals:!0})},i.customProgramCacheKey=function(){return`${p.call(this)}|${kh}`},i.needsUpdate=!0,()=>{i.onBeforeCompile=l,i.customProgramCacheKey=p,i.needsUpdate=!0}},Eh=(i,t)=>{const l=i.customDepthMaterial,p=i.customDistanceMaterial,a=new hi({depthPacking:zi});a.onBeforeCompile=s=>La(s,t,{withNormals:!1});const r=new Bi;return r.onBeforeCompile=s=>La(s,t,{withNormals:!1}),i.customDepthMaterial=a,i.customDistanceMaterial=r,()=>{i.customDepthMaterial=l,i.customDistanceMaterial=p,a.dispose(),r.dispose()}};function Ov(i,t){qe(t,!0);const l=()=>zt(w,"$parent",p),[p,a]=ar(),{invalidate:r}=lt();let s=I(t,"speed",3,1),d=I(t,"factor",3,1),h=I(t,"frequency",3,1),c=I(t,"noise",3,0),f=I(t,"pulse",3,0),m=I(t,"drift",3,0),v=I(t,"bendiness",3,0),g=I(t,"axis",19,()=>[0,1,0]),_=I(t,"shadow",3,!0);const w=an(),C={time:new $(0),factor:new $(1),frequency:new $(1),noise:new $(0),pulse:new $(0),drift:new $(0),bendiness:new $(0),axis:new $(new it(0,1,0)),across1:new $(new it(1,0,0)),across2:new $(new it(0,0,1)),anchor:new $(0),hasAnchor:new $(!1),forceDirection:new $(new it),hasForceDirection:new $(!1)},x=new it;K(()=>{C.factor.value=d(),r()}),K(()=>{C.frequency.value=h(),r()}),K(()=>{C.noise.value=c(),r()}),K(()=>{C.pulse.value=f(),r()}),K(()=>{C.drift.value=m(),r()}),K(()=>{C.bendiness.value=v(),r()}),K(()=>{const k=C.axis.value.set(g()[0],g()[1],g()[2]).normalize();x.set(0,1,0),Math.abs(k.y)>=.9&&x.set(1,0,0),C.across1.value.crossVectors(k,x).normalize(),C.across2.value.crossVectors(k,C.across1.value),r()}),K(()=>{t.anchor===void 0?C.hasAnchor.value=!1:(C.anchor.value=t.anchor,C.hasAnchor.value=!0),r()}),K(()=>{t.forceDirection===void 0?C.hasForceDirection.value=!1:(C.forceDirection.value.set(t.forceDirection[0],t.forceDirection[1],t.forceDirection[2]),C.hasForceDirection.value=!0),r()}),K(()=>{t.time!==void 0&&(C.time.value=t.time,r())}),K(()=>{const k=l();if(!bt(k,"Mesh")){console.error("<Wobble> must be placed inside a <T.Mesh>.");return}const P=t.material??k.material;if(!P)return;const y=(Array.isArray(P)?P:[P]).map(M=>Mh(M,C)),S=_()?Eh(k,C):void 0;return()=>{y.forEach(M=>M()),S?.()}}),xt(k=>{C.time.value+=k*s()},{running:()=>t.time===void 0&&s()!==0}),Ye(),a()}var Dh=Ud(((i,t,l)=>{var p;(function(a,r){typeof i=="object"&&typeof t<"u"?r(i):typeof p=="function"&&p.amd?p(["exports"],r):(a=typeof globalThis<"u"?globalThis:a||self,r(a.Tweakpane={}))})(l,(function(a){"use strict";class r{constructor(e){const[n,u]=e.split("-"),b=n.split(".");this.major=parseInt(b[0],10),this.minor=parseInt(b[1],10),this.patch=parseInt(b[2],10),this.prerelease=u??null}toString(){const e=[this.major,this.minor,this.patch].join(".");return this.prerelease!==null?[e,this.prerelease].join("-"):e}}class s{constructor(e){this.controller_=e}get element(){return this.controller_.view.element}get disabled(){return this.controller_.viewProps.get("disabled")}set disabled(e){this.controller_.viewProps.set("disabled",e)}get hidden(){return this.controller_.viewProps.get("hidden")}set hidden(e){this.controller_.viewProps.set("hidden",e)}dispose(){this.controller_.viewProps.set("disposed",!0)}}class d{constructor(e){this.target=e}}class h extends d{constructor(e,n,u,b){super(e),this.value=n,this.presetKey=u,this.last=b??!0}}class c extends d{constructor(e,n,u){super(e),this.value=n,this.presetKey=u}}class f extends d{constructor(e,n){super(e),this.expanded=n}}class m extends d{constructor(e,n){super(e),this.index=n}}function v(o){return o}function g(o){return o==null}function _(o,e){if(o.length!==e.length)return!1;for(let n=0;n<o.length;n++)if(o[n]!==e[n])return!1;return!0}function w(o,e){let n=o;do{const u=Object.getOwnPropertyDescriptor(n,e);if(u&&(u.set!==void 0||u.writable===!0))return!0;n=Object.getPrototypeOf(n)}while(n!==null);return!1}const C={alreadydisposed:()=>"View has been already disposed",invalidparams:o=>`Invalid parameters for '${o.name}'`,nomatchingcontroller:o=>`No matching controller for '${o.key}'`,nomatchingview:o=>`No matching view for '${JSON.stringify(o.params)}'`,notbindable:()=>"Value is not bindable",propertynotfound:o=>`Property '${o.name}' not found`,shouldneverhappen:()=>"This error should never happen"};class x{static alreadyDisposed(){return new x({type:"alreadydisposed"})}static notBindable(){return new x({type:"notbindable"})}static propertyNotFound(e){return new x({type:"propertynotfound",context:{name:e}})}static shouldNeverHappen(){return new x({type:"shouldneverhappen"})}constructor(e){var n;this.message=(n=C[e.type](e.context))!==null&&n!==void 0?n:"Unexpected error",this.name=this.constructor.name,this.stack=new Error(this.message).stack,this.type=e.type}}class k{constructor(e,n,u){this.obj_=e,this.key_=n,this.presetKey_=u??n}static isBindable(e){return!(e===null||typeof e!="object"&&typeof e!="function")}get key(){return this.key_}get presetKey(){return this.presetKey_}read(){return this.obj_[this.key_]}write(e){this.obj_[this.key_]=e}writeProperty(e,n){const u=this.read();if(!k.isBindable(u))throw x.notBindable();if(!(e in u))throw x.propertyNotFound(e);u[e]=n}}class P extends s{get label(){return this.controller_.props.get("label")}set label(e){this.controller_.props.set("label",e)}get title(){var e;return(e=this.controller_.valueController.props.get("title"))!==null&&e!==void 0?e:""}set title(e){this.controller_.valueController.props.set("title",e)}on(e,n){const u=n.bind(this);return this.controller_.valueController.emitter.on(e,()=>{u(new d(this))}),this}}class y{constructor(){this.observers_={}}on(e,n){let u=this.observers_[e];return u||(u=this.observers_[e]=[]),u.push({handler:n}),this}off(e,n){const u=this.observers_[e];return u&&(this.observers_[e]=u.filter(b=>b.handler!==n)),this}emit(e,n){const u=this.observers_[e];u&&u.forEach(b=>{b.handler(n)})}}const S="tp";function M(o){return(n,u)=>[S,"-",o,"v",n?`_${n}`:"",u?`-${u}`:""].join("")}function A(o,e){return n=>e(o(n))}function L(o){return o.rawValue}function F(o,e){o.emitter.on("change",A(L,e)),e(o.rawValue)}function U(o,e,n){F(o.value(e),n)}function ee(o,e,n){n?o.classList.add(e):o.classList.remove(e)}function T(o,e){return n=>{ee(o,e,n)}}function R(o,e){F(o,n=>{e.textContent=n??""})}const O=M("btn");class Z{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add(O()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("button");u.classList.add(O("b")),n.viewProps.bindDisabled(u),this.element.appendChild(u),this.buttonElement=u;const b=e.createElement("div");b.classList.add(O("t")),R(n.props.value("title"),b),this.buttonElement.appendChild(b)}}class G{constructor(e,n){this.emitter=new y,this.onClick_=this.onClick_.bind(this),this.props=n.props,this.viewProps=n.viewProps,this.view=new Z(e,{props:this.props,viewProps:this.viewProps}),this.view.buttonElement.addEventListener("click",this.onClick_)}onClick_(){this.emitter.emit("click",{sender:this})}}class re{constructor(e,n){var u;this.constraint_=n?.constraint,this.equals_=(u=n?.equals)!==null&&u!==void 0?u:((b,E)=>b===E),this.emitter=new y,this.rawValue_=e}get constraint(){return this.constraint_}get rawValue(){return this.rawValue_}set rawValue(e){this.setRawValue(e,{forceEmit:!1,last:!0})}setRawValue(e,n){const u=n??{forceEmit:!1,last:!0},b=this.constraint_?this.constraint_.constrain(e):e,E=this.rawValue_;this.equals_(E,b)&&!u.forceEmit||(this.emitter.emit("beforechange",{sender:this}),this.rawValue_=b,this.emitter.emit("change",{options:u,previousRawValue:E,rawValue:b,sender:this}))}}class X{constructor(e){this.emitter=new y,this.value_=e}get rawValue(){return this.value_}set rawValue(e){this.setRawValue(e,{forceEmit:!1,last:!0})}setRawValue(e,n){const u=n??{forceEmit:!1,last:!0},b=this.value_;b===e&&!u.forceEmit||(this.emitter.emit("beforechange",{sender:this}),this.value_=e,this.emitter.emit("change",{options:u,previousRawValue:b,rawValue:this.value_,sender:this}))}}function V(o,e){const n=e?.constraint,u=e?.equals;return!n&&!u?new X(o):new re(o,e)}class D{constructor(e){this.emitter=new y,this.valMap_=e;for(const n in this.valMap_)this.valMap_[n].emitter.on("change",()=>{this.emitter.emit("change",{key:n,sender:this})})}static createCore(e){return Object.keys(e).reduce((n,u)=>Object.assign(n,{[u]:V(e[u])}),{})}static fromObject(e){const n=this.createCore(e);return new D(n)}get(e){return this.valMap_[e].rawValue}set(e,n){this.valMap_[e].rawValue=n}value(e){return this.valMap_[e]}}function B(o,e){return Object.keys(e).reduce((n,u)=>{if(n===void 0)return;const b=(0,e[u])(o[u]);return b.succeeded?Object.assign(Object.assign({},n),{[u]:b.value}):void 0},{})}function q(o,e){return o.reduce((n,u)=>{if(n===void 0)return;const b=e(u);if(!(!b.succeeded||b.value===void 0))return[...n,b.value]},[])}function j(o){return o===null?!1:typeof o=="object"}function N(o){return e=>n=>{if(!e&&n===void 0)return{succeeded:!1,value:void 0};if(e&&n===void 0)return{succeeded:!0,value:void 0};const u=o(n);return u!==void 0?{succeeded:!0,value:u}:{succeeded:!1,value:void 0}}}function Y(o){return{custom:e=>N(e)(o),boolean:N(e=>typeof e=="boolean"?e:void 0)(o),number:N(e=>typeof e=="number"?e:void 0)(o),string:N(e=>typeof e=="string"?e:void 0)(o),function:N(e=>typeof e=="function"?e:void 0)(o),constant:e=>N(n=>n===e?e:void 0)(o),raw:N(e=>e)(o),object:e=>N(n=>{if(j(n))return B(n,e)})(o),array:e=>N(n=>{if(Array.isArray(n))return q(n,e)})(o)}}const z={optional:Y(!0),required:Y(!1)};function W(o,e){const n=z.required.object(e)(o);return n.succeeded?n.value:void 0}function ne(o){console.warn([`Missing '${o.key}' of ${o.target} in ${o.place}.`,"Please rebuild plugins with the latest core package."].join(" "))}function fe(o){return o&&o.parentElement&&o.parentElement.removeChild(o),null}class le{constructor(e){this.value_=e}static create(e){return[new le(e),(n,u)=>{e.setRawValue(n,u)}]}get emitter(){return this.value_.emitter}get rawValue(){return this.value_.rawValue}}const J=M("");function _e(o,e){return T(o,J(void 0,e))}class xe extends D{constructor(e){var n;super(e),this.onDisabledChange_=this.onDisabledChange_.bind(this),this.onParentChange_=this.onParentChange_.bind(this),this.onParentGlobalDisabledChange_=this.onParentGlobalDisabledChange_.bind(this),[this.globalDisabled_,this.setGlobalDisabled_]=le.create(V(this.getGlobalDisabled_())),this.value("disabled").emitter.on("change",this.onDisabledChange_),this.value("parent").emitter.on("change",this.onParentChange_),(n=this.get("parent"))===null||n===void 0||n.globalDisabled.emitter.on("change",this.onParentGlobalDisabledChange_)}static create(e){var n,u,b;const E=e??{};return new xe(D.createCore({disabled:(n=E.disabled)!==null&&n!==void 0?n:!1,disposed:!1,hidden:(u=E.hidden)!==null&&u!==void 0?u:!1,parent:(b=E.parent)!==null&&b!==void 0?b:null}))}get globalDisabled(){return this.globalDisabled_}bindClassModifiers(e){F(this.globalDisabled_,_e(e,"disabled")),U(this,"hidden",_e(e,"hidden"))}bindDisabled(e){F(this.globalDisabled_,n=>{e.disabled=n})}bindTabIndex(e){F(this.globalDisabled_,n=>{e.tabIndex=n?-1:0})}handleDispose(e){this.value("disposed").emitter.on("change",n=>{n&&e()})}getGlobalDisabled_(){const e=this.get("parent");return(e?e.globalDisabled.rawValue:!1)||this.get("disabled")}updateGlobalDisabled_(){this.setGlobalDisabled_(this.getGlobalDisabled_())}onDisabledChange_(){this.updateGlobalDisabled_()}onParentGlobalDisabledChange_(){this.updateGlobalDisabled_()}onParentChange_(e){var n;const u=e.previousRawValue;u?.globalDisabled.emitter.off("change",this.onParentGlobalDisabledChange_),(n=this.get("parent"))===null||n===void 0||n.globalDisabled.emitter.on("change",this.onParentGlobalDisabledChange_),this.updateGlobalDisabled_()}}function oe(){return["veryfirst","first","last","verylast"]}const pe=M(""),ue={veryfirst:"vfst",first:"fst",last:"lst",verylast:"vlst"};class te{constructor(e){this.parent_=null,this.blade=e.blade,this.view=e.view,this.viewProps=e.viewProps;const n=this.view.element;this.blade.value("positions").emitter.on("change",()=>{oe().forEach(u=>{n.classList.remove(pe(void 0,ue[u]))}),this.blade.get("positions").forEach(u=>{n.classList.add(pe(void 0,ue[u]))})}),this.viewProps.handleDispose(()=>{fe(n)})}get parent(){return this.parent_}set parent(e){if(this.parent_=e,!("parent"in this.viewProps.valMap_)){ne({key:"parent",target:xe.name,place:"BladeController.parent"});return}this.viewProps.set("parent",this.parent_?this.parent_.viewProps:null)}}const de="http://www.w3.org/2000/svg";function ve(o){o.offsetHeight}function ie(o,e){const n=o.style.transition;o.style.transition="none",e(),o.style.transition=n}function Me(o){return o.ontouchstart!==void 0}function ce(){return globalThis}function me(){return ce().document}function he(o){const e=o.ownerDocument.defaultView;return e&&"document"in e?o.getContext("2d",{willReadFrequently:!0}):null}const Pe={check:'<path d="M2 8l4 4l8 -8"/>',dropdown:'<path d="M5 7h6l-3 3 z"/>',p2dpad:'<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>'};function Oe(o,e){const n=o.createElementNS(de,"svg");return n.innerHTML=Pe[e],n}function se(o,e,n){o.insertBefore(e,o.children[n])}function Se(o){o.parentElement&&o.parentElement.removeChild(o)}function ye(o){for(;o.children.length>0;)o.removeChild(o.children[0])}function Be(o){for(;o.childNodes.length>0;)o.removeChild(o.childNodes[0])}function Ge(o){return o.relatedTarget?o.relatedTarget:"explicitOriginalTarget"in o?o.explicitOriginalTarget:null}const He=M("lbl");function ge(o,e){const n=o.createDocumentFragment();return e.split(`
`).map(u=>o.createTextNode(u)).forEach((u,b)=>{b>0&&n.appendChild(o.createElement("br")),n.appendChild(u)}),n}class Le{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add(He()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("div");u.classList.add(He("l")),U(n.props,"label",E=>{g(E)?this.element.classList.add(He(void 0,"nol")):(this.element.classList.remove(He(void 0,"nol")),Be(u),u.appendChild(ge(e,E)))}),this.element.appendChild(u),this.labelElement=u;const b=e.createElement("div");b.classList.add(He("v")),this.element.appendChild(b),this.valueElement=b}}class ke extends te{constructor(e,n){const u=n.valueController.viewProps;super(Object.assign(Object.assign({},n),{view:new Le(e,{props:n.props,viewProps:u}),viewProps:u})),this.props=n.props,this.valueController=n.valueController,this.view.valueElement.appendChild(this.valueController.view.element)}}const Ze={id:"button",type:"blade",accept(o){const e=z,n=W(o,{title:e.required.string,view:e.required.constant("button"),label:e.optional.string});return n?{params:n}:null},controller(o){return new ke(o.document,{blade:o.blade,props:D.fromObject({label:o.params.label}),valueController:new G(o.document,{props:D.fromObject({title:o.params.title}),viewProps:o.viewProps})})},api(o){return!(o.controller instanceof ke)||!(o.controller.valueController instanceof G)?null:new P(o.controller)}};class Je extends te{constructor(e){super(e),this.value=e.value}}function Ie(){return new D({positions:V([],{equals:_})})}class Ve extends D{constructor(e){super(e)}static create(e){const n={completed:!0,expanded:e,expandedHeight:null,shouldFixHeight:!1,temporaryExpanded:null},u=D.createCore(n);return new Ve(u)}get styleExpanded(){var e;return(e=this.get("temporaryExpanded"))!==null&&e!==void 0?e:this.get("expanded")}get styleHeight(){if(!this.styleExpanded)return"0";const e=this.get("expandedHeight");return this.get("shouldFixHeight")&&!g(e)?`${e}px`:"auto"}bindExpandedClass(e,n){const u=()=>{this.styleExpanded?e.classList.add(n):e.classList.remove(n)};U(this,"expanded",u),U(this,"temporaryExpanded",u)}cleanUpTransition(){this.set("shouldFixHeight",!1),this.set("expandedHeight",null),this.set("completed",!0)}}function Fe(o,e){let n=0;return ie(e,()=>{o.set("expandedHeight",null),o.set("temporaryExpanded",!0),ve(e),n=e.clientHeight,o.set("temporaryExpanded",null),ve(e)}),n}function Ne(o,e){e.style.height=o.styleHeight}function Gt(o,e){o.value("expanded").emitter.on("beforechange",()=>{if(o.set("completed",!1),g(o.get("expandedHeight"))){const n=Fe(o,e);n>0&&o.set("expandedHeight",n)}o.set("shouldFixHeight",!0),ve(e)}),o.emitter.on("change",()=>{Ne(o,e)}),Ne(o,e),e.addEventListener("transitionend",n=>{n.propertyName==="height"&&o.cleanUpTransition()})}class Re extends s{constructor(e,n){super(e),this.rackApi_=n}}function Ee(o,e){return o.addBlade(Object.assign(Object.assign({},e),{view:"button"}))}function Qe(o,e){return o.addBlade(Object.assign(Object.assign({},e),{view:"folder"}))}function at(o,e){const n=e??{};return o.addBlade(Object.assign(Object.assign({},n),{view:"separator"}))}function Ae(o,e){return o.addBlade(Object.assign(Object.assign({},e),{view:"tab"}))}class We{constructor(e){this.emitter=new y,this.items_=[],this.cache_=new Set,this.onSubListAdd_=this.onSubListAdd_.bind(this),this.onSubListRemove_=this.onSubListRemove_.bind(this),this.extract_=e}get items(){return this.items_}allItems(){return Array.from(this.cache_)}find(e){for(const n of this.allItems())if(e(n))return n;return null}includes(e){return this.cache_.has(e)}add(e,n){if(this.includes(e))throw x.shouldNeverHappen();const u=n!==void 0?n:this.items_.length;this.items_.splice(u,0,e),this.cache_.add(e);const b=this.extract_(e);b&&(b.emitter.on("add",this.onSubListAdd_),b.emitter.on("remove",this.onSubListRemove_),b.allItems().forEach(E=>{this.cache_.add(E)})),this.emitter.emit("add",{index:u,item:e,root:this,target:this})}remove(e){const n=this.items_.indexOf(e);if(n<0)return;this.items_.splice(n,1),this.cache_.delete(e);const u=this.extract_(e);u&&(u.emitter.off("add",this.onSubListAdd_),u.emitter.off("remove",this.onSubListRemove_)),this.emitter.emit("remove",{index:n,item:e,root:this,target:this})}onSubListAdd_(e){this.cache_.add(e.item),this.emitter.emit("add",{index:e.index,item:e.item,root:this,target:e.target})}onSubListRemove_(e){this.cache_.delete(e.item),this.emitter.emit("remove",{index:e.index,item:e.item,root:this,target:e.target})}}class ut extends s{constructor(e){super(e),this.onBindingChange_=this.onBindingChange_.bind(this),this.emitter_=new y,this.controller_.binding.emitter.on("change",this.onBindingChange_)}get label(){return this.controller_.props.get("label")}set label(e){this.controller_.props.set("label",e)}on(e,n){const u=n.bind(this);return this.emitter_.on(e,b=>{u(b.event)}),this}refresh(){this.controller_.binding.read()}onBindingChange_(e){const n=e.sender.target.read();this.emitter_.emit("change",{event:new h(this,n,this.controller_.binding.target.presetKey,e.options.last)})}}class $e extends ke{constructor(e,n){super(e,n),this.binding=n.binding}}class rt extends s{constructor(e){super(e),this.onBindingUpdate_=this.onBindingUpdate_.bind(this),this.emitter_=new y,this.controller_.binding.emitter.on("update",this.onBindingUpdate_)}get label(){return this.controller_.props.get("label")}set label(e){this.controller_.props.set("label",e)}on(e,n){const u=n.bind(this);return this.emitter_.on(e,b=>{u(b.event)}),this}refresh(){this.controller_.binding.read()}onBindingUpdate_(e){const n=e.sender.target.read();this.emitter_.emit("update",{event:new c(this,n,this.controller_.binding.target.presetKey)})}}class ct extends ke{constructor(e,n){super(e,n),this.binding=n.binding,this.viewProps.bindDisabled(this.binding.ticker),this.viewProps.handleDispose(()=>{this.binding.dispose()})}}function Zt(o){return o instanceof Lt?o.apiSet_:o instanceof Re?o.rackApi_.apiSet_:null}function Ut(o,e){const n=o.find(u=>u.controller_===e);if(!n)throw x.shouldNeverHappen();return n}function Jt(o,e,n){if(!k.isBindable(o))throw x.notBindable();return new k(o,e,n)}class Lt extends s{constructor(e,n){super(e),this.onRackAdd_=this.onRackAdd_.bind(this),this.onRackRemove_=this.onRackRemove_.bind(this),this.onRackInputChange_=this.onRackInputChange_.bind(this),this.onRackMonitorUpdate_=this.onRackMonitorUpdate_.bind(this),this.emitter_=new y,this.apiSet_=new We(Zt),this.pool_=n;const u=this.controller_.rack;u.emitter.on("add",this.onRackAdd_),u.emitter.on("remove",this.onRackRemove_),u.emitter.on("inputchange",this.onRackInputChange_),u.emitter.on("monitorupdate",this.onRackMonitorUpdate_),u.children.forEach(b=>{this.setUpApi_(b)})}get children(){return this.controller_.rack.children.map(e=>Ut(this.apiSet_,e))}addInput(e,n,u){const b=u??{},E=this.controller_.view.element.ownerDocument,H=this.pool_.createInput(E,Jt(e,n,b.presetKey),b),ae=new ut(H);return this.add(ae,b.index)}addMonitor(e,n,u){const b=u??{},E=this.controller_.view.element.ownerDocument,H=this.pool_.createMonitor(E,Jt(e,n),b),ae=new rt(H);return this.add(ae,b.index)}addFolder(e){return Qe(this,e)}addButton(e){return Ee(this,e)}addSeparator(e){return at(this,e)}addTab(e){return Ae(this,e)}add(e,n){this.controller_.rack.add(e.controller_,n);const u=this.apiSet_.find(b=>b.controller_===e.controller_);return u&&this.apiSet_.remove(u),this.apiSet_.add(e),e}remove(e){this.controller_.rack.remove(e.controller_)}addBlade(e){const n=this.controller_.view.element.ownerDocument,u=this.pool_.createBlade(n,e),b=this.pool_.createBladeApi(u);return this.add(b,e.index)}on(e,n){const u=n.bind(this);return this.emitter_.on(e,b=>{u(b.event)}),this}setUpApi_(e){this.apiSet_.find(n=>n.controller_===e)||this.apiSet_.add(this.pool_.createBladeApi(e))}onRackAdd_(e){this.setUpApi_(e.bladeController)}onRackRemove_(e){if(e.isRoot){const n=Ut(this.apiSet_,e.bladeController);this.apiSet_.remove(n)}}onRackInputChange_(e){const n=e.bladeController;if(n instanceof $e){const u=Ut(this.apiSet_,n),b=n.binding;this.emitter_.emit("change",{event:new h(u,b.target.read(),b.target.presetKey,e.options.last)})}else if(n instanceof Je){const u=Ut(this.apiSet_,n);this.emitter_.emit("change",{event:new h(u,n.value.rawValue,void 0,e.options.last)})}}onRackMonitorUpdate_(e){if(!(e.bladeController instanceof ct))throw x.shouldNeverHappen();const n=Ut(this.apiSet_,e.bladeController),u=e.bladeController.binding;this.emitter_.emit("update",{event:new c(n,u.target.read(),u.target.presetKey)})}}class Dt extends Re{constructor(e,n){super(e,new Lt(e.rackController,n)),this.emitter_=new y,this.controller_.foldable.value("expanded").emitter.on("change",u=>{this.emitter_.emit("fold",{event:new f(this,u.sender.rawValue)})}),this.rackApi_.on("change",u=>{this.emitter_.emit("change",{event:u})}),this.rackApi_.on("update",u=>{this.emitter_.emit("update",{event:u})})}get expanded(){return this.controller_.foldable.get("expanded")}set expanded(e){this.controller_.foldable.set("expanded",e)}get title(){return this.controller_.props.get("title")}set title(e){this.controller_.props.set("title",e)}get children(){return this.rackApi_.children}addInput(e,n,u){return this.rackApi_.addInput(e,n,u)}addMonitor(e,n,u){return this.rackApi_.addMonitor(e,n,u)}addFolder(e){return this.rackApi_.addFolder(e)}addButton(e){return this.rackApi_.addButton(e)}addSeparator(e){return this.rackApi_.addSeparator(e)}addTab(e){return this.rackApi_.addTab(e)}add(e,n){return this.rackApi_.add(e,n)}remove(e){this.rackApi_.remove(e)}addBlade(e){return this.rackApi_.addBlade(e)}on(e,n){const u=n.bind(this);return this.emitter_.on(e,b=>{u(b.event)}),this}}class kt extends te{constructor(e){super({blade:e.blade,view:e.view,viewProps:e.rackController.viewProps}),this.rackController=e.rackController}}class pr{constructor(e,n){const u=M(n.viewName);this.element=e.createElement("div"),this.element.classList.add(u()),n.viewProps.bindClassModifiers(this.element)}}function Ln(o,e){for(let n=0;n<o.length;n++){const u=o[n];if(u instanceof $e&&u.binding===e)return u}return null}function Ki(o,e){for(let n=0;n<o.length;n++){const u=o[n];if(u instanceof ct&&u.binding===e)return u}return null}function pi(o,e){for(let n=0;n<o.length;n++){const u=o[n];if(u instanceof Je&&u.value===e)return u}return null}function vr(o){return o instanceof mr?o.rack:o instanceof kt?o.rackController.rack:null}function In(o){const e=vr(o);return e?e.bcSet_:null}class Xi{constructor(e){var n,u;this.onBladePositionsChange_=this.onBladePositionsChange_.bind(this),this.onSetAdd_=this.onSetAdd_.bind(this),this.onSetRemove_=this.onSetRemove_.bind(this),this.onChildDispose_=this.onChildDispose_.bind(this),this.onChildPositionsChange_=this.onChildPositionsChange_.bind(this),this.onChildInputChange_=this.onChildInputChange_.bind(this),this.onChildMonitorUpdate_=this.onChildMonitorUpdate_.bind(this),this.onChildValueChange_=this.onChildValueChange_.bind(this),this.onChildViewPropsChange_=this.onChildViewPropsChange_.bind(this),this.onDescendantLayout_=this.onDescendantLayout_.bind(this),this.onDescendantInputChange_=this.onDescendantInputChange_.bind(this),this.onDescendantMonitorUpdate_=this.onDescendantMonitorUpdate_.bind(this),this.emitter=new y,this.blade_=(n=e.blade)!==null&&n!==void 0?n:null,(u=this.blade_)===null||u===void 0||u.value("positions").emitter.on("change",this.onBladePositionsChange_),this.viewProps=e.viewProps,this.bcSet_=new We(In),this.bcSet_.emitter.on("add",this.onSetAdd_),this.bcSet_.emitter.on("remove",this.onSetRemove_)}get children(){return this.bcSet_.items}add(e,n){var u;(u=e.parent)===null||u===void 0||u.remove(e),w(e,"parent")?e.parent=this:(e.parent_=this,ne({key:"parent",target:"BladeController",place:"BladeRack.add"})),this.bcSet_.add(e,n)}remove(e){w(e,"parent")?e.parent=null:(e.parent_=null,ne({key:"parent",target:"BladeController",place:"BladeRack.remove"})),this.bcSet_.remove(e)}find(e){return this.bcSet_.allItems().filter(n=>n instanceof e)}onSetAdd_(e){this.updatePositions_();const n=e.target===e.root;if(this.emitter.emit("add",{bladeController:e.item,index:e.index,isRoot:n,sender:this}),!n)return;const u=e.item;if(u.viewProps.emitter.on("change",this.onChildViewPropsChange_),u.blade.value("positions").emitter.on("change",this.onChildPositionsChange_),u.viewProps.handleDispose(this.onChildDispose_),u instanceof $e)u.binding.emitter.on("change",this.onChildInputChange_);else if(u instanceof ct)u.binding.emitter.on("update",this.onChildMonitorUpdate_);else if(u instanceof Je)u.value.emitter.on("change",this.onChildValueChange_);else{const b=vr(u);if(b){const E=b.emitter;E.on("layout",this.onDescendantLayout_),E.on("inputchange",this.onDescendantInputChange_),E.on("monitorupdate",this.onDescendantMonitorUpdate_)}}}onSetRemove_(e){this.updatePositions_();const n=e.target===e.root;if(this.emitter.emit("remove",{bladeController:e.item,isRoot:n,sender:this}),!n)return;const u=e.item;if(u instanceof $e)u.binding.emitter.off("change",this.onChildInputChange_);else if(u instanceof ct)u.binding.emitter.off("update",this.onChildMonitorUpdate_);else if(u instanceof Je)u.value.emitter.off("change",this.onChildValueChange_);else{const b=vr(u);if(b){const E=b.emitter;E.off("layout",this.onDescendantLayout_),E.off("inputchange",this.onDescendantInputChange_),E.off("monitorupdate",this.onDescendantMonitorUpdate_)}}}updatePositions_(){const e=this.bcSet_.items.filter(b=>!b.viewProps.get("hidden")),n=e[0],u=e[e.length-1];this.bcSet_.items.forEach(b=>{const E=[];b===n&&(E.push("first"),(!this.blade_||this.blade_.get("positions").includes("veryfirst"))&&E.push("veryfirst")),b===u&&(E.push("last"),(!this.blade_||this.blade_.get("positions").includes("verylast"))&&E.push("verylast")),b.blade.set("positions",E)})}onChildPositionsChange_(){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onChildViewPropsChange_(e){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onChildDispose_(){this.bcSet_.items.filter(e=>e.viewProps.get("disposed")).forEach(e=>{this.bcSet_.remove(e)})}onChildInputChange_(e){const n=Ln(this.find($e),e.sender);if(!n)throw x.alreadyDisposed();this.emitter.emit("inputchange",{bladeController:n,options:e.options,sender:this})}onChildMonitorUpdate_(e){const n=Ki(this.find(ct),e.sender);if(!n)throw x.alreadyDisposed();this.emitter.emit("monitorupdate",{bladeController:n,sender:this})}onChildValueChange_(e){const n=pi(this.find(Je),e.sender);if(!n)throw x.alreadyDisposed();this.emitter.emit("inputchange",{bladeController:n,options:e.options,sender:this})}onDescendantLayout_(e){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onDescendantInputChange_(e){this.emitter.emit("inputchange",{bladeController:e.bladeController,options:e.options,sender:this})}onDescendantMonitorUpdate_(e){this.emitter.emit("monitorupdate",{bladeController:e.bladeController,sender:this})}onBladePositionsChange_(){this.updatePositions_()}}class mr extends te{constructor(e,n){super(Object.assign(Object.assign({},n),{view:new pr(e,{viewName:"brk",viewProps:n.viewProps})})),this.onRackAdd_=this.onRackAdd_.bind(this),this.onRackRemove_=this.onRackRemove_.bind(this);const u=new Xi({blade:n.root?void 0:n.blade,viewProps:n.viewProps});u.emitter.on("add",this.onRackAdd_),u.emitter.on("remove",this.onRackRemove_),this.rack=u,this.viewProps.handleDispose(()=>{for(let b=this.rack.children.length-1;b>=0;b--)this.rack.children[b].viewProps.set("disposed",!0)})}onRackAdd_(e){e.isRoot&&se(this.view.element,e.bladeController.view.element,e.index)}onRackRemove_(e){e.isRoot&&Se(e.bladeController.view.element)}}const Lr=M("cnt");class Fn{constructor(e,n){var u;this.className_=M((u=n.viewName)!==null&&u!==void 0?u:"fld"),this.element=e.createElement("div"),this.element.classList.add(this.className_(),Lr()),n.viewProps.bindClassModifiers(this.element),this.foldable_=n.foldable,this.foldable_.bindExpandedClass(this.element,this.className_(void 0,"expanded")),U(this.foldable_,"completed",T(this.element,this.className_(void 0,"cpl")));const b=e.createElement("button");b.classList.add(this.className_("b")),U(n.props,"title",Ce=>{g(Ce)?this.element.classList.add(this.className_(void 0,"not")):this.element.classList.remove(this.className_(void 0,"not"))}),n.viewProps.bindDisabled(b),this.element.appendChild(b),this.buttonElement=b;const E=e.createElement("div");E.classList.add(this.className_("i")),this.element.appendChild(E);const H=e.createElement("div");H.classList.add(this.className_("t")),R(n.props.value("title"),H),this.buttonElement.appendChild(H),this.titleElement=H;const ae=e.createElement("div");ae.classList.add(this.className_("m")),this.buttonElement.appendChild(ae);const we=n.containerElement;we.classList.add(this.className_("c")),this.element.appendChild(we),this.containerElement=we}}class Ir extends kt{constructor(e,n){var u;const b=Ve.create((u=n.expanded)!==null&&u!==void 0?u:!0),E=new mr(e,{blade:n.blade,root:n.root,viewProps:n.viewProps});super(Object.assign(Object.assign({},n),{rackController:E,view:new Fn(e,{containerElement:E.view.element,foldable:b,props:n.props,viewName:n.root?"rot":void 0,viewProps:n.viewProps})})),this.onTitleClick_=this.onTitleClick_.bind(this),this.props=n.props,this.foldable=b,Gt(this.foldable,this.view.containerElement),this.rackController.rack.emitter.on("add",()=>{this.foldable.cleanUpTransition()}),this.rackController.rack.emitter.on("remove",()=>{this.foldable.cleanUpTransition()}),this.view.buttonElement.addEventListener("click",this.onTitleClick_)}get document(){return this.view.element.ownerDocument}onTitleClick_(){this.foldable.set("expanded",!this.foldable.get("expanded"))}}const be={id:"folder",type:"blade",accept(o){const e=z,n=W(o,{title:e.required.string,view:e.required.constant("folder"),expanded:e.optional.boolean});return n?{params:n}:null},controller(o){return new Ir(o.document,{blade:o.blade,expanded:o.params.expanded,props:D.fromObject({title:o.params.title}),viewProps:o.viewProps})},api(o){return o.controller instanceof Ir?new Dt(o.controller,o.pool):null}};class Ht extends Je{constructor(e,n){const u=n.valueController.viewProps;super(Object.assign(Object.assign({},n),{value:n.valueController.value,view:new Le(e,{props:n.props,viewProps:u}),viewProps:u})),this.props=n.props,this.valueController=n.valueController,this.view.valueElement.appendChild(this.valueController.view.element)}}class vi extends s{}const Fr=M("spr");class mi{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add(Fr()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("hr");u.classList.add(Fr("r")),this.element.appendChild(u)}}class on extends te{constructor(e,n){super(Object.assign(Object.assign({},n),{view:new mi(e,{viewProps:n.viewProps})}))}}const sn={id:"separator",type:"blade",accept(o){const e=W(o,{view:z.required.constant("separator")});return e?{params:e}:null},controller(o){return new on(o.document,{blade:o.blade,viewProps:o.viewProps})},api(o){return o.controller instanceof on?new vi(o.controller):null}},Qt=M("tbi");class gi{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add(Qt()),n.viewProps.bindClassModifiers(this.element),U(n.props,"selected",E=>{E?this.element.classList.add(Qt(void 0,"sel")):this.element.classList.remove(Qt(void 0,"sel"))});const u=e.createElement("button");u.classList.add(Qt("b")),n.viewProps.bindDisabled(u),this.element.appendChild(u),this.buttonElement=u;const b=e.createElement("div");b.classList.add(Qt("t")),R(n.props.value("title"),b),this.buttonElement.appendChild(b),this.titleElement=b}}class ln{constructor(e,n){this.emitter=new y,this.onClick_=this.onClick_.bind(this),this.props=n.props,this.viewProps=n.viewProps,this.view=new gi(e,{props:n.props,viewProps:n.viewProps}),this.view.buttonElement.addEventListener("click",this.onClick_)}onClick_(){this.emitter.emit("click",{sender:this})}}class Rn{constructor(e,n){this.onItemClick_=this.onItemClick_.bind(this),this.ic_=new ln(e,{props:n.itemProps,viewProps:xe.create()}),this.ic_.emitter.on("click",this.onItemClick_),this.cc_=new mr(e,{blade:Ie(),viewProps:xe.create()}),this.props=n.props,U(this.props,"selected",u=>{this.itemController.props.set("selected",u),this.contentController.viewProps.set("hidden",!u)})}get itemController(){return this.ic_}get contentController(){return this.cc_}onItemClick_(){this.props.set("selected",!0)}}class cn{constructor(e,n){this.controller_=e,this.rackApi_=n}get title(){var e;return(e=this.controller_.itemController.props.get("title"))!==null&&e!==void 0?e:""}set title(e){this.controller_.itemController.props.set("title",e)}get selected(){return this.controller_.props.get("selected")}set selected(e){this.controller_.props.set("selected",e)}get children(){return this.rackApi_.children}addButton(e){return this.rackApi_.addButton(e)}addFolder(e){return this.rackApi_.addFolder(e)}addSeparator(e){return this.rackApi_.addSeparator(e)}addTab(e){return this.rackApi_.addTab(e)}add(e,n){this.rackApi_.add(e,n)}remove(e){this.rackApi_.remove(e)}addInput(e,n,u){return this.rackApi_.addInput(e,n,u)}addMonitor(e,n,u){return this.rackApi_.addMonitor(e,n,u)}addBlade(e){return this.rackApi_.addBlade(e)}}class On extends Re{constructor(e,n){super(e,new Lt(e.rackController,n)),this.onPageAdd_=this.onPageAdd_.bind(this),this.onPageRemove_=this.onPageRemove_.bind(this),this.onSelect_=this.onSelect_.bind(this),this.emitter_=new y,this.pageApiMap_=new Map,this.rackApi_.on("change",u=>{this.emitter_.emit("change",{event:u})}),this.rackApi_.on("update",u=>{this.emitter_.emit("update",{event:u})}),this.controller_.tab.selectedIndex.emitter.on("change",this.onSelect_),this.controller_.pageSet.emitter.on("add",this.onPageAdd_),this.controller_.pageSet.emitter.on("remove",this.onPageRemove_),this.controller_.pageSet.items.forEach(u=>{this.setUpPageApi_(u)})}get pages(){return this.controller_.pageSet.items.map(e=>{const n=this.pageApiMap_.get(e);if(!n)throw x.shouldNeverHappen();return n})}addPage(e){const n=this.controller_.view.element.ownerDocument,u=new Rn(n,{itemProps:D.fromObject({selected:!1,title:e.title}),props:D.fromObject({selected:!1})});this.controller_.add(u,e.index);const b=this.pageApiMap_.get(u);if(!b)throw x.shouldNeverHappen();return b}removePage(e){this.controller_.remove(e)}on(e,n){const u=n.bind(this);return this.emitter_.on(e,b=>{u(b.event)}),this}setUpPageApi_(e){const n=this.rackApi_.apiSet_.find(b=>b.controller_===e.contentController);if(!n)throw x.shouldNeverHappen();const u=new cn(e,n);this.pageApiMap_.set(e,u)}onPageAdd_(e){this.setUpPageApi_(e.item)}onPageRemove_(e){if(!this.pageApiMap_.get(e.item))throw x.shouldNeverHappen();this.pageApiMap_.delete(e.item)}onSelect_(e){this.emitter_.emit("select",{event:new m(this,e.rawValue)})}}const gr=-1;class Vn{constructor(){this.onItemSelectedChange_=this.onItemSelectedChange_.bind(this),this.empty=V(!0),this.selectedIndex=V(gr),this.items_=[]}add(e,n){const u=n??this.items_.length;this.items_.splice(u,0,e),e.emitter.on("change",this.onItemSelectedChange_),this.keepSelection_()}remove(e){const n=this.items_.indexOf(e);n<0||(this.items_.splice(n,1),e.emitter.off("change",this.onItemSelectedChange_),this.keepSelection_())}keepSelection_(){if(this.items_.length===0){this.selectedIndex.rawValue=gr,this.empty.rawValue=!0;return}const e=this.items_.findIndex(n=>n.rawValue);e<0?(this.items_.forEach((n,u)=>{n.rawValue=u===0}),this.selectedIndex.rawValue=0):(this.items_.forEach((n,u)=>{n.rawValue=u===e}),this.selectedIndex.rawValue=e),this.empty.rawValue=!1}onItemSelectedChange_(e){if(e.rawValue){const n=this.items_.findIndex(u=>u===e.sender);this.items_.forEach((u,b)=>{u.rawValue=b===n}),this.selectedIndex.rawValue=n}else this.keepSelection_()}}const jt=M("tab");class Nn{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add(jt(),Lr()),n.viewProps.bindClassModifiers(this.element),F(n.empty,T(this.element,jt(void 0,"nop")));const u=e.createElement("div");u.classList.add(jt("t")),this.element.appendChild(u),this.itemsElement=u;const b=e.createElement("div");b.classList.add(jt("i")),this.element.appendChild(b);const E=n.contentsElement;E.classList.add(jt("c")),this.element.appendChild(E),this.contentsElement=E}}class dn extends kt{constructor(e,n){const u=new mr(e,{blade:n.blade,viewProps:n.viewProps}),b=new Vn;super({blade:n.blade,rackController:u,view:new Nn(e,{contentsElement:u.view.element,empty:b.empty,viewProps:n.viewProps})}),this.onPageAdd_=this.onPageAdd_.bind(this),this.onPageRemove_=this.onPageRemove_.bind(this),this.pageSet_=new We(()=>null),this.pageSet_.emitter.on("add",this.onPageAdd_),this.pageSet_.emitter.on("remove",this.onPageRemove_),this.tab=b}get pageSet(){return this.pageSet_}add(e,n){this.pageSet_.add(e,n)}remove(e){this.pageSet_.remove(this.pageSet_.items[e])}onPageAdd_(e){const n=e.item;se(this.view.itemsElement,n.itemController.view.element,e.index),n.itemController.viewProps.set("parent",this.viewProps),this.rackController.rack.add(n.contentController,e.index),this.tab.add(n.props.value("selected"))}onPageRemove_(e){const n=e.item;Se(n.itemController.view.element),n.itemController.viewProps.set("parent",null),this.rackController.rack.remove(n.contentController),this.tab.remove(n.props.value("selected"))}}const un={id:"tab",type:"blade",accept(o){const e=z,n=W(o,{pages:e.required.array(e.required.object({title:e.required.string})),view:e.required.constant("tab")});return!n||n.pages.length===0?null:{params:n}},controller(o){const e=new dn(o.document,{blade:o.blade,viewProps:o.viewProps});return o.params.pages.forEach(n=>{const u=new Rn(o.document,{itemProps:D.fromObject({selected:!1,title:n.title}),props:D.fromObject({selected:!1})});e.add(u)}),e},api(o){return o.controller instanceof dn?new On(o.controller,o.pool):null}};function Rr(o,e){const n=o.accept(e.params);if(!n)return null;const u=z.optional.boolean(e.params.disabled).value,b=z.optional.boolean(e.params.hidden).value;return o.controller({blade:Ie(),document:e.document,params:Object.assign(Object.assign({},n.params),{disabled:u,hidden:b}),viewProps:xe.create({disabled:u,hidden:b})})}class hn{constructor(){this.disabled=!1,this.emitter=new y}dispose(){}tick(){this.disabled||this.emitter.emit("tick",{sender:this})}}class fn{constructor(e,n){this.disabled_=!1,this.timerId_=null,this.onTick_=this.onTick_.bind(this),this.doc_=e,this.emitter=new y,this.interval_=n,this.setTimer_()}get disabled(){return this.disabled_}set disabled(e){this.disabled_=e,this.disabled_?this.clearTimer_():this.setTimer_()}dispose(){this.clearTimer_()}clearTimer_(){if(this.timerId_===null)return;const e=this.doc_.defaultView;e&&e.clearInterval(this.timerId_),this.timerId_=null}setTimer_(){if(this.clearTimer_(),this.interval_<=0)return;const e=this.doc_.defaultView;e&&(this.timerId_=e.setInterval(this.onTick_,this.interval_))}onTick_(){this.disabled_||this.emitter.emit("tick",{sender:this})}}class Or{constructor(e){this.onValueChange_=this.onValueChange_.bind(this),this.reader=e.reader,this.writer=e.writer,this.emitter=new y,this.value=e.value,this.value.emitter.on("change",this.onValueChange_),this.target=e.target,this.read()}read(){const e=this.target.read();e!==void 0&&(this.value.rawValue=this.reader(e))}write_(e){this.writer(this.target,e)}onValueChange_(e){this.write_(e.rawValue),this.emitter.emit("change",{options:e.options,rawValue:e.rawValue,sender:this})}}function zn(o,e){for(;o.length<e;)o.push(void 0)}function pn(o){const e=[];return zn(e,o),V(e)}function vn(o){const e=o.indexOf(void 0);return e<0?o:o.slice(0,e)}function Bn(o,e){const n=[...vn(o),e];return n.length>o.length?n.splice(0,n.length-o.length):zn(n,o.length),n}class bi{constructor(e){this.onTick_=this.onTick_.bind(this),this.reader_=e.reader,this.target=e.target,this.emitter=new y,this.value=e.value,this.ticker=e.ticker,this.ticker.emitter.on("tick",this.onTick_),this.read()}dispose(){this.ticker.dispose()}read(){const e=this.target.read();if(e===void 0)return;const n=this.value.rawValue,u=this.reader_(e);this.value.rawValue=Bn(n,u),this.emitter.emit("update",{rawValue:u,sender:this})}onTick_(e){this.read()}}class br{constructor(e){this.constraints=e}constrain(e){return this.constraints.reduce((n,u)=>u.constrain(n),e)}}function Vt(o,e){if(o instanceof e)return o;if(o instanceof br){const n=o.constraints.reduce((u,b)=>u||(b instanceof e?b:null),null);if(n)return n}return null}class Wt{constructor(e){this.values=D.fromObject({max:e.max,min:e.min})}constrain(e){const n=this.values.get("max"),u=this.values.get("min");return Math.min(Math.max(e,u),n)}}class _r{constructor(e){this.values=D.fromObject({options:e})}get options(){return this.values.get("options")}constrain(e){const n=this.values.get("options");return n.length===0||n.filter(u=>u.value===e).length>0?e:n[0].value}}class Vr{constructor(e){this.values=D.fromObject({max:e.max,min:e.min})}get maxValue(){return this.values.get("max")}get minValue(){return this.values.get("min")}constrain(e){const n=this.values.get("max"),u=this.values.get("min");let b=e;return g(u)||(b=Math.max(b,u)),g(n)||(b=Math.min(b,n)),b}}class qt{constructor(e,n=0){this.step=e,this.origin=n}constrain(e){const n=this.origin%this.step;return n+Math.round((e-n)/this.step)*this.step}}const $t=M("lst");class Nr{constructor(e,n){this.onValueChange_=this.onValueChange_.bind(this),this.props_=n.props,this.element=e.createElement("div"),this.element.classList.add($t()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("select");u.classList.add($t("s")),n.viewProps.bindDisabled(u),this.element.appendChild(u),this.selectElement=u;const b=e.createElement("div");b.classList.add($t("m")),b.appendChild(Oe(e,"dropdown")),this.element.appendChild(b),n.value.emitter.on("change",this.onValueChange_),this.value_=n.value,U(this.props_,"options",E=>{ye(this.selectElement),E.forEach(H=>{const ae=e.createElement("option");ae.textContent=H.text,this.selectElement.appendChild(ae)}),this.update_()})}update_(){const e=this.props_.get("options").map(n=>n.value);this.selectElement.selectedIndex=e.indexOf(this.value_.rawValue)}onValueChange_(){this.update_()}}class wr{constructor(e,n){this.onSelectChange_=this.onSelectChange_.bind(this),this.props=n.props,this.value=n.value,this.viewProps=n.viewProps,this.view=new Nr(e,{props:this.props,value:this.value,viewProps:this.viewProps}),this.view.selectElement.addEventListener("change",this.onSelectChange_)}onSelectChange_(e){const n=e.currentTarget;this.value.rawValue=this.props.get("options")[n.selectedIndex].value}}const xr=M("pop");class Gn{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add(xr()),n.viewProps.bindClassModifiers(this.element),F(n.shows,T(this.element,xr(void 0,"v")))}}class mn{constructor(e,n){this.shows=V(!1),this.viewProps=n.viewProps,this.view=new Gn(e,{shows:this.shows,viewProps:this.viewProps})}}const Hn=M("txt");class zr{constructor(e,n){this.onChange_=this.onChange_.bind(this),this.element=e.createElement("div"),this.element.classList.add(Hn()),n.viewProps.bindClassModifiers(this.element),this.props_=n.props,this.props_.emitter.on("change",this.onChange_);const u=e.createElement("input");u.classList.add(Hn("i")),u.type="text",n.viewProps.bindDisabled(u),this.element.appendChild(u),this.inputElement=u,n.value.emitter.on("change",this.onChange_),this.value_=n.value,this.refresh()}refresh(){const e=this.props_.get("formatter");this.inputElement.value=e(this.value_.rawValue)}onChange_(){this.refresh()}}class or{constructor(e,n){this.onInputChange_=this.onInputChange_.bind(this),this.parser_=n.parser,this.props=n.props,this.value=n.value,this.viewProps=n.viewProps,this.view=new zr(e,{props:n.props,value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_)}onInputChange_(e){const n=e.currentTarget.value,u=this.parser_(n);g(u)||(this.value.rawValue=u),this.view.refresh()}}function _i(o){return String(o)}function It(o){return o==="false"?!1:!!o}function gn(o){return _i(o)}class jn{constructor(e){this.text=e}evaluate(){return Number(this.text)}toString(){return this.text}}const wi={"**":(o,e)=>Math.pow(o,e),"*":(o,e)=>o*e,"/":(o,e)=>o/e,"%":(o,e)=>o%e,"+":(o,e)=>o+e,"-":(o,e)=>o-e,"<<":(o,e)=>o<<e,">>":(o,e)=>o>>e,">>>":(o,e)=>o>>>e,"&":(o,e)=>o&e,"^":(o,e)=>o^e,"|":(o,e)=>o|e};class Wn{constructor(e,n,u){this.left=n,this.operator=e,this.right=u}evaluate(){const e=wi[this.operator];if(!e)throw new Error(`unexpected binary operator: '${this.operator}`);return e(this.left.evaluate(),this.right.evaluate())}toString(){return["b(",this.left.toString(),this.operator,this.right.toString(),")"].join(" ")}}const bn={"+":o=>o,"-":o=>-o,"~":o=>~o};class xi{constructor(e,n){this.operator=e,this.expression=n}evaluate(){const e=bn[this.operator];if(!e)throw new Error(`unexpected unary operator: '${this.operator}`);return e(this.expression.evaluate())}toString(){return["u(",this.operator,this.expression.toString(),")"].join(" ")}}function sr(o){return(e,n)=>{for(let u=0;u<o.length;u++){const b=o[u](e,n);if(b!=="")return b}return""}}function Yt(o,e){var n;const u=o.substr(e).match(/^\s+/);return(n=u&&u[0])!==null&&n!==void 0?n:""}function er(o,e){const n=o.substr(e,1);return n.match(/^[1-9]$/)?n:""}function yr(o,e){var n;const u=o.substr(e).match(/^[0-9]+/);return(n=u&&u[0])!==null&&n!==void 0?n:""}function Kn(o,e){const n=yr(o,e);if(n!=="")return n;const u=o.substr(e,1);if(e+=1,u!=="-"&&u!=="+")return"";const b=yr(o,e);return b===""?"":u+b}function Br(o,e){const n=o.substr(e,1);if(e+=1,n.toLowerCase()!=="e")return"";const u=Kn(o,e);return u===""?"":n+u}function Cr(o,e){const n=o.substr(e,1);if(n==="0")return n;const u=er(o,e);return e+=u.length,u===""?"":u+yr(o,e)}function yi(o,e){const n=Cr(o,e);if(e+=n.length,n==="")return"";const u=o.substr(e,1);if(e+=u.length,u!==".")return"";const b=yr(o,e);return e+=b.length,n+u+b+Br(o,e)}function Gr(o,e){const n=o.substr(e,1);if(e+=n.length,n!==".")return"";const u=yr(o,e);return e+=u.length,u===""?"":n+u+Br(o,e)}function _n(o,e){const n=Cr(o,e);return e+=n.length,n===""?"":n+Br(o,e)}const At=sr([yi,Gr,_n]);function qi(o,e){var n;const u=o.substr(e).match(/^[01]+/);return(n=u&&u[0])!==null&&n!==void 0?n:""}function wn(o,e){const n=o.substr(e,2);if(e+=n.length,n.toLowerCase()!=="0b")return"";const u=qi(o,e);return u===""?"":n+u}function xn(o,e){var n;const u=o.substr(e).match(/^[0-7]+/);return(n=u&&u[0])!==null&&n!==void 0?n:""}function Ci(o,e){const n=o.substr(e,2);if(e+=n.length,n.toLowerCase()!=="0o")return"";const u=xn(o,e);return u===""?"":n+u}function Yi(o,e){var n;const u=o.substr(e).match(/^[0-9a-f]+/i);return(n=u&&u[0])!==null&&n!==void 0?n:""}function Sr(o,e){const n=o.substr(e,2);if(e+=n.length,n.toLowerCase()!=="0x")return"";const u=Yi(o,e);return u===""?"":n+u}const vt=sr([sr([wn,Ci,Sr]),At]);function Nt(o,e){const n=vt(o,e);return e+=n.length,n===""?null:{evaluable:new jn(n),cursor:e}}function Mt(o,e){const n=o.substr(e,1);if(e+=n.length,n!=="(")return null;const u=Qa(o,e);if(!u)return null;e=u.cursor,e+=Yt(o,e).length;const b=o.substr(e,1);return e+=b.length,b!==")"?null:{evaluable:u.evaluable,cursor:e}}function tr(o,e){var n;return(n=Nt(o,e))!==null&&n!==void 0?n:Mt(o,e)}function Xn(o,e){const n=tr(o,e);if(n)return n;const u=o.substr(e,1);if(e+=u.length,u!=="+"&&u!=="-"&&u!=="~")return null;const b=Xn(o,e);return b?(e=b.cursor,{cursor:e,evaluable:new xi(u,b.evaluable)}):null}function pl(o,e,n){n+=Yt(e,n).length;const u=o.filter(b=>e.startsWith(b,n))[0];return u?(n+=u.length,n+=Yt(e,n).length,{cursor:n,operator:u}):null}function vl(o,e){return(n,u)=>{const b=o(n,u);if(!b)return null;u=b.cursor;let E=b.evaluable;for(;;){const H=pl(e,n,u);if(!H)break;u=H.cursor;const ae=o(n,u);if(!ae)return null;u=ae.cursor,E=new Wn(H.operator,E,ae.evaluable)}return E?{cursor:u,evaluable:E}:null}}const ml=[["**"],["*","/","%"],["+","-"],["<<",">>>",">>"],["&"],["^"],["|"]].reduce((o,e)=>vl(o,e),Xn);function Qa(o,e){return e+=Yt(o,e).length,ml(o,e)}function gl(o){const e=Qa(o,0);return!e||e.cursor+Yt(o,e.cursor).length!==o.length?null:e.evaluable}function lr(o){var e;const n=gl(o);return(e=n?.evaluate())!==null&&e!==void 0?e:null}function $a(o){if(typeof o=="number")return o;if(typeof o=="string"){const e=lr(o);if(!g(e))return e}return 0}function bl(o){return String(o)}function yt(o){return e=>e.toFixed(Math.max(Math.min(o,20),0))}const _l=yt(0);function Si(o){return _l(o)+"%"}function eo(o){return String(o)}function Zi(o){return o}function qn({primary:o,secondary:e,forward:n,backward:u}){let b=!1;function E(H){b||(b=!0,H(),b=!1)}o.emitter.on("change",H=>{E(()=>{e.setRawValue(n(o,e),H.options)})}),e.emitter.on("change",H=>{E(()=>{o.setRawValue(u(o,e),H.options)}),E(()=>{e.setRawValue(n(o,e),H.options)})}),E(()=>{e.setRawValue(n(o,e),{forceEmit:!1,last:!0})})}function Ft(o,e){const n=o*(e.altKey?.1:1)*(e.shiftKey?10:1);return e.upKey?+n:e.downKey?-n:0}function Yn(o){return{altKey:o.altKey,downKey:o.key==="ArrowDown",shiftKey:o.shiftKey,upKey:o.key==="ArrowUp"}}function cr(o){return{altKey:o.altKey,downKey:o.key==="ArrowLeft",shiftKey:o.shiftKey,upKey:o.key==="ArrowRight"}}function wl(o){return o==="ArrowUp"||o==="ArrowDown"}function to(o){return wl(o)||o==="ArrowLeft"||o==="ArrowRight"}function Ji(o,e){var n,u;const b=e.ownerDocument.defaultView,E=e.getBoundingClientRect();return{x:o.pageX-(((n=b&&b.scrollX)!==null&&n!==void 0?n:0)+E.left),y:o.pageY-(((u=b&&b.scrollY)!==null&&u!==void 0?u:0)+E.top)}}class Hr{constructor(e){this.lastTouch_=null,this.onDocumentMouseMove_=this.onDocumentMouseMove_.bind(this),this.onDocumentMouseUp_=this.onDocumentMouseUp_.bind(this),this.onMouseDown_=this.onMouseDown_.bind(this),this.onTouchEnd_=this.onTouchEnd_.bind(this),this.onTouchMove_=this.onTouchMove_.bind(this),this.onTouchStart_=this.onTouchStart_.bind(this),this.elem_=e,this.emitter=new y,e.addEventListener("touchstart",this.onTouchStart_,{passive:!1}),e.addEventListener("touchmove",this.onTouchMove_,{passive:!0}),e.addEventListener("touchend",this.onTouchEnd_),e.addEventListener("mousedown",this.onMouseDown_)}computePosition_(e){const n=this.elem_.getBoundingClientRect();return{bounds:{width:n.width,height:n.height},point:e?{x:e.x,y:e.y}:null}}onMouseDown_(e){var n;e.preventDefault(),(n=e.currentTarget)===null||n===void 0||n.focus();const u=this.elem_.ownerDocument;u.addEventListener("mousemove",this.onDocumentMouseMove_),u.addEventListener("mouseup",this.onDocumentMouseUp_),this.emitter.emit("down",{altKey:e.altKey,data:this.computePosition_(Ji(e,this.elem_)),sender:this,shiftKey:e.shiftKey})}onDocumentMouseMove_(e){this.emitter.emit("move",{altKey:e.altKey,data:this.computePosition_(Ji(e,this.elem_)),sender:this,shiftKey:e.shiftKey})}onDocumentMouseUp_(e){const n=this.elem_.ownerDocument;n.removeEventListener("mousemove",this.onDocumentMouseMove_),n.removeEventListener("mouseup",this.onDocumentMouseUp_),this.emitter.emit("up",{altKey:e.altKey,data:this.computePosition_(Ji(e,this.elem_)),sender:this,shiftKey:e.shiftKey})}onTouchStart_(e){e.preventDefault();const n=e.targetTouches.item(0),u=this.elem_.getBoundingClientRect();this.emitter.emit("down",{altKey:e.altKey,data:this.computePosition_(n?{x:n.clientX-u.left,y:n.clientY-u.top}:void 0),sender:this,shiftKey:e.shiftKey}),this.lastTouch_=n}onTouchMove_(e){const n=e.targetTouches.item(0),u=this.elem_.getBoundingClientRect();this.emitter.emit("move",{altKey:e.altKey,data:this.computePosition_(n?{x:n.clientX-u.left,y:n.clientY-u.top}:void 0),sender:this,shiftKey:e.shiftKey}),this.lastTouch_=n}onTouchEnd_(e){var n;const u=(n=e.targetTouches.item(0))!==null&&n!==void 0?n:this.lastTouch_,b=this.elem_.getBoundingClientRect();this.emitter.emit("up",{altKey:e.altKey,data:this.computePosition_(u?{x:u.clientX-b.left,y:u.clientY-b.top}:void 0),sender:this,shiftKey:e.shiftKey})}}function nt(o,e,n,u,b){return u+(o-e)/(n-e)*(b-u)}function ro(o){return String(o.toFixed(10)).split(".")[1].replace(/0+$/,"").length}function ht(o,e,n){return Math.min(Math.max(o,e),n)}function no(o,e){return(o%e+e)%e}const Kt=M("txt");class xl{constructor(e,n){this.onChange_=this.onChange_.bind(this),this.props_=n.props,this.props_.emitter.on("change",this.onChange_),this.element=e.createElement("div"),this.element.classList.add(Kt(),Kt(void 0,"num")),n.arrayPosition&&this.element.classList.add(Kt(void 0,n.arrayPosition)),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("input");u.classList.add(Kt("i")),u.type="text",n.viewProps.bindDisabled(u),this.element.appendChild(u),this.inputElement=u,this.onDraggingChange_=this.onDraggingChange_.bind(this),this.dragging_=n.dragging,this.dragging_.emitter.on("change",this.onDraggingChange_),this.element.classList.add(Kt()),this.inputElement.classList.add(Kt("i"));const b=e.createElement("div");b.classList.add(Kt("k")),this.element.appendChild(b),this.knobElement=b;const E=e.createElementNS(de,"svg");E.classList.add(Kt("g")),this.knobElement.appendChild(E);const H=e.createElementNS(de,"path");H.classList.add(Kt("gb")),E.appendChild(H),this.guideBodyElem_=H;const ae=e.createElementNS(de,"path");ae.classList.add(Kt("gh")),E.appendChild(ae),this.guideHeadElem_=ae;const we=e.createElement("div");we.classList.add(M("tt")()),this.knobElement.appendChild(we),this.tooltipElem_=we,n.value.emitter.on("change",this.onChange_),this.value=n.value,this.refresh()}onDraggingChange_(e){if(e.rawValue===null){this.element.classList.remove(Kt(void 0,"drg"));return}this.element.classList.add(Kt(void 0,"drg"));const n=e.rawValue/this.props_.get("draggingScale"),u=n+(n>0?-1:n<0?1:0),b=ht(-u,-4,4);this.guideHeadElem_.setAttributeNS(null,"d",[`M ${u+b},0 L${u},4 L${u+b},8`,`M ${n},-1 L${n},9`].join(" ")),this.guideBodyElem_.setAttributeNS(null,"d",`M 0,4 L${n},4`);const E=this.props_.get("formatter");this.tooltipElem_.textContent=E(this.value.rawValue),this.tooltipElem_.style.left=`${n}px`}refresh(){const e=this.props_.get("formatter");this.inputElement.value=e(this.value.rawValue)}onChange_(){this.refresh()}}class Zn{constructor(e,n){var u;this.originRawValue_=0,this.onInputChange_=this.onInputChange_.bind(this),this.onInputKeyDown_=this.onInputKeyDown_.bind(this),this.onInputKeyUp_=this.onInputKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.baseStep_=n.baseStep,this.parser_=n.parser,this.props=n.props,this.sliderProps_=(u=n.sliderProps)!==null&&u!==void 0?u:null,this.value=n.value,this.viewProps=n.viewProps,this.dragging_=V(null),this.view=new xl(e,{arrayPosition:n.arrayPosition,dragging:this.dragging_,props:this.props,value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_),this.view.inputElement.addEventListener("keydown",this.onInputKeyDown_),this.view.inputElement.addEventListener("keyup",this.onInputKeyUp_);const b=new Hr(this.view.knobElement);b.emitter.on("down",this.onPointerDown_),b.emitter.on("move",this.onPointerMove_),b.emitter.on("up",this.onPointerUp_)}constrainValue_(e){var n,u;const b=(n=this.sliderProps_)===null||n===void 0?void 0:n.get("minValue"),E=(u=this.sliderProps_)===null||u===void 0?void 0:u.get("maxValue");let H=e;return b!==void 0&&(H=Math.max(H,b)),E!==void 0&&(H=Math.min(H,E)),H}onInputChange_(e){const n=e.currentTarget.value,u=this.parser_(n);g(u)||(this.value.rawValue=this.constrainValue_(u)),this.view.refresh()}onInputKeyDown_(e){const n=Ft(this.baseStep_,Yn(e));n!==0&&this.value.setRawValue(this.constrainValue_(this.value.rawValue+n),{forceEmit:!1,last:!1})}onInputKeyUp_(e){Ft(this.baseStep_,Yn(e))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}onPointerDown_(){this.originRawValue_=this.value.rawValue,this.dragging_.rawValue=0}computeDraggingValue_(e){if(!e.point)return null;const n=e.point.x-e.bounds.width/2;return this.constrainValue_(this.originRawValue_+n*this.props.get("draggingScale"))}onPointerMove_(e){const n=this.computeDraggingValue_(e.data);n!==null&&(this.value.setRawValue(n,{forceEmit:!1,last:!1}),this.dragging_.rawValue=this.value.rawValue-this.originRawValue_)}onPointerUp_(e){const n=this.computeDraggingValue_(e.data);n!==null&&(this.value.setRawValue(n,{forceEmit:!0,last:!0}),this.dragging_.rawValue=null)}}const Qi=M("sld");class yl{constructor(e,n){this.onChange_=this.onChange_.bind(this),this.props_=n.props,this.props_.emitter.on("change",this.onChange_),this.element=e.createElement("div"),this.element.classList.add(Qi()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("div");u.classList.add(Qi("t")),n.viewProps.bindTabIndex(u),this.element.appendChild(u),this.trackElement=u;const b=e.createElement("div");b.classList.add(Qi("k")),this.trackElement.appendChild(b),this.knobElement=b,n.value.emitter.on("change",this.onChange_),this.value=n.value,this.update_()}update_(){const e=ht(nt(this.value.rawValue,this.props_.get("minValue"),this.props_.get("maxValue"),0,100),0,100);this.knobElement.style.width=`${e}%`}onChange_(){this.update_()}}class Cl{constructor(e,n){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDownOrMove_=this.onPointerDownOrMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.baseStep_=n.baseStep,this.value=n.value,this.viewProps=n.viewProps,this.props=n.props,this.view=new yl(e,{props:this.props,value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Hr(this.view.trackElement),this.ptHandler_.emitter.on("down",this.onPointerDownOrMove_),this.ptHandler_.emitter.on("move",this.onPointerDownOrMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.trackElement.addEventListener("keydown",this.onKeyDown_),this.view.trackElement.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(e,n){e.point&&this.value.setRawValue(nt(ht(e.point.x,0,e.bounds.width),0,e.bounds.width,this.props.get("minValue"),this.props.get("maxValue")),n)}onPointerDownOrMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onKeyDown_(e){const n=Ft(this.baseStep_,cr(e));n!==0&&this.value.setRawValue(this.value.rawValue+n,{forceEmit:!1,last:!1})}onKeyUp_(e){Ft(this.baseStep_,cr(e))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const $i=M("sldtxt");class Sl{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add($i());const u=e.createElement("div");u.classList.add($i("s")),this.sliderView_=n.sliderView,u.appendChild(this.sliderView_.element),this.element.appendChild(u);const b=e.createElement("div");b.classList.add($i("t")),this.textView_=n.textView,b.appendChild(this.textView_.element),this.element.appendChild(b)}}class ea{constructor(e,n){this.value=n.value,this.viewProps=n.viewProps,this.sliderC_=new Cl(e,{baseStep:n.baseStep,props:n.sliderProps,value:n.value,viewProps:this.viewProps}),this.textC_=new Zn(e,{baseStep:n.baseStep,parser:n.parser,props:n.textProps,sliderProps:n.sliderProps,value:n.value,viewProps:n.viewProps}),this.view=new Sl(e,{sliderView:this.sliderC_.view,textView:this.textC_.view})}get sliderController(){return this.sliderC_}get textController(){return this.textC_}}function Jn(o,e){o.write(e)}function Pi(o){const e=z;if(Array.isArray(o))return e.required.array(e.required.object({text:e.required.string,value:e.required.raw}))(o).value;if(typeof o=="object")return e.required.raw(o).value}function io(o){if(o==="inline"||o==="popup")return o}function Pr(o){const e=z;return e.required.object({max:e.optional.number,min:e.optional.number,step:e.optional.number})(o).value}function ao(o){if(Array.isArray(o))return o;const e=[];return Object.keys(o).forEach(n=>{e.push({text:n,value:o[n]})}),e}function ta(o){return g(o)?null:new _r(ao(o))}function Pl(o){const e=o?Vt(o,qt):null;return e?e.step:null}function ki(o,e){const n=o&&Vt(o,qt);return n?ro(n.step):Math.max(ro(e),2)}function yn(o){const e=Pl(o);return e??1}function Cn(o,e){var n;const u=o&&Vt(o,qt),b=Math.abs((n=u?.step)!==null&&n!==void 0?n:e);return b===0?.1:Math.pow(10,Math.floor(Math.log10(b))-1)}const Mi=M("ckb");class kl{constructor(e,n){this.onValueChange_=this.onValueChange_.bind(this),this.element=e.createElement("div"),this.element.classList.add(Mi()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("label");u.classList.add(Mi("l")),this.element.appendChild(u);const b=e.createElement("input");b.classList.add(Mi("i")),b.type="checkbox",u.appendChild(b),this.inputElement=b,n.viewProps.bindDisabled(this.inputElement);const E=e.createElement("div");E.classList.add(Mi("w")),u.appendChild(E);const H=Oe(e,"check");E.appendChild(H),n.value.emitter.on("change",this.onValueChange_),this.value=n.value,this.update_()}update_(){this.inputElement.checked=this.value.rawValue}onValueChange_(){this.update_()}}class Ml{constructor(e,n){this.onInputChange_=this.onInputChange_.bind(this),this.value=n.value,this.viewProps=n.viewProps,this.view=new kl(e,{value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_)}onInputChange_(e){const n=e.currentTarget;this.value.rawValue=n.checked}}function El(o){const e=[],n=ta(o.options);return n&&e.push(n),new br(e)}const Dl={id:"input-bool",type:"input",accept:(o,e)=>{if(typeof o!="boolean")return null;const n=W(e,{options:z.optional.custom(Pi)});return n?{initialValue:o,params:n}:null},binding:{reader:o=>It,constraint:o=>El(o.params),writer:o=>Jn},controller:o=>{const e=o.document,n=o.value,u=o.constraint,b=u&&Vt(u,_r);return b?new wr(e,{props:new D({options:b.values.value("options")}),value:n,viewProps:o.viewProps}):new Ml(e,{value:n,viewProps:o.viewProps})}},jr=M("col");class Al{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add(jr()),n.foldable.bindExpandedClass(this.element,jr(void 0,"expanded")),U(n.foldable,"completed",T(this.element,jr(void 0,"cpl")));const u=e.createElement("div");u.classList.add(jr("h")),this.element.appendChild(u);const b=e.createElement("div");b.classList.add(jr("s")),u.appendChild(b),this.swatchElement=b;const E=e.createElement("div");if(E.classList.add(jr("t")),u.appendChild(E),this.textElement=E,n.pickerLayout==="inline"){const H=e.createElement("div");H.classList.add(jr("p")),this.element.appendChild(H),this.pickerElement=H}else this.pickerElement=null}}function Tl(o,e,n){const u=ht(o/255,0,1),b=ht(e/255,0,1),E=ht(n/255,0,1),H=Math.max(u,b,E),ae=Math.min(u,b,E),we=H-ae;let Ce=0,ze=0;const et=(ae+H)/2;return we!==0&&(ze=we/(1-Math.abs(H+ae-1)),u===H?Ce=(b-E)/we:b===H?Ce=2+(E-u)/we:Ce=4+(u-b)/we,Ce=Ce/6+(Ce<0?1:0)),[Ce*360,ze*100,et*100]}function Ul(o,e,n){const u=(o%360+360)%360,b=ht(e/100,0,1),E=ht(n/100,0,1),H=(1-Math.abs(2*E-1))*b,ae=H*(1-Math.abs(u/60%2-1)),we=E-H/2;let Ce,ze,et;return u>=0&&u<60?[Ce,ze,et]=[H,ae,0]:u>=60&&u<120?[Ce,ze,et]=[ae,H,0]:u>=120&&u<180?[Ce,ze,et]=[0,H,ae]:u>=180&&u<240?[Ce,ze,et]=[0,ae,H]:u>=240&&u<300?[Ce,ze,et]=[ae,0,H]:[Ce,ze,et]=[H,0,ae],[(Ce+we)*255,(ze+we)*255,(et+we)*255]}function Ll(o,e,n){const u=ht(o/255,0,1),b=ht(e/255,0,1),E=ht(n/255,0,1),H=Math.max(u,b,E),ae=H-Math.min(u,b,E);let we;ae===0?we=0:H===u?we=60*(((b-E)/ae%6+6)%6):H===b?we=60*((E-u)/ae+2):we=60*((u-b)/ae+4);const Ce=H===0?0:ae/H,ze=H;return[we,Ce*100,ze*100]}function oo(o,e,n){const u=no(o,360),b=ht(e/100,0,1),E=ht(n/100,0,1),H=E*b,ae=H*(1-Math.abs(u/60%2-1)),we=E-H;let Ce,ze,et;return u>=0&&u<60?[Ce,ze,et]=[H,ae,0]:u>=60&&u<120?[Ce,ze,et]=[ae,H,0]:u>=120&&u<180?[Ce,ze,et]=[0,H,ae]:u>=180&&u<240?[Ce,ze,et]=[0,ae,H]:u>=240&&u<300?[Ce,ze,et]=[ae,0,H]:[Ce,ze,et]=[H,0,ae],[(Ce+we)*255,(ze+we)*255,(et+we)*255]}function Il(o,e,n){const u=n+e*(100-Math.abs(2*n-100))/200;return[o,u!==0?e*(100-Math.abs(2*n-100))/u:0,n+e*(100-Math.abs(2*n-100))/200]}function Fl(o,e,n){const u=100-Math.abs(n*(200-e)/100-100);return[o,u!==0?e*n/u:0,n*(200-e)/200]}function Wr(o){return[o[0],o[1],o[2]]}function so(o,e){return[o[0],o[1],o[2],e]}const Rl={hsl:{hsl:(o,e,n)=>[o,e,n],hsv:Il,rgb:Ul},hsv:{hsl:Fl,hsv:(o,e,n)=>[o,e,n],rgb:oo},rgb:{hsl:Tl,hsv:Ll,rgb:(o,e,n)=>[o,e,n]}};function Ei(o,e){return[e==="float"?1:o==="rgb"?255:360,e==="float"?1:o==="rgb"?255:100,e==="float"?1:o==="rgb"?255:100]}function Ol(o,e){return o===e?e:no(o,e)}function Vl(o,e,n){var u;const b=Ei(e,n);return[e==="rgb"?ht(o[0],0,b[0]):Ol(o[0],b[0]),ht(o[1],0,b[1]),ht(o[2],0,b[2]),ht((u=o[3])!==null&&u!==void 0?u:1,0,1)]}function lo(o,e,n,u){const b=Ei(e,n),E=Ei(e,u);return o.map((H,ae)=>H/b[ae]*E[ae])}function Nl(o,e,n){const u=lo(o,e.mode,e.type,"int");return lo(Rl[e.mode][n.mode](...u),n.mode,"int",n.type)}function Di(o,e){return typeof o!="object"||g(o)?!1:e in o&&typeof o[e]=="number"}class Te{static black(e="int"){return new Te([0,0,0],"rgb",e)}static fromObject(e,n="int"){const u="a"in e?[e.r,e.g,e.b,e.a]:[e.r,e.g,e.b];return new Te(u,"rgb",n)}static toRgbaObject(e,n="int"){return e.toRgbaObject(n)}static isRgbColorObject(e){return Di(e,"r")&&Di(e,"g")&&Di(e,"b")}static isRgbaColorObject(e){return this.isRgbColorObject(e)&&Di(e,"a")}static isColorObject(e){return this.isRgbColorObject(e)}static equals(e,n){if(e.mode!==n.mode)return!1;const u=e.comps_,b=n.comps_;for(let E=0;E<u.length;E++)if(u[E]!==b[E])return!1;return!0}constructor(e,n,u="int"){this.mode=n,this.type=u,this.comps_=Vl(e,n,u)}getComponents(e,n="int"){return so(Nl(Wr(this.comps_),{mode:this.mode,type:this.type},{mode:e??this.mode,type:n}),this.comps_[3])}toRgbaObject(e="int"){const n=this.getComponents("rgb",e);return{r:n[0],g:n[1],b:n[2],a:n[3]}}}const kr=M("colp");class zl{constructor(e,n){this.alphaViews_=null,this.element=e.createElement("div"),this.element.classList.add(kr()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("div");u.classList.add(kr("hsv"));const b=e.createElement("div");b.classList.add(kr("sv")),this.svPaletteView_=n.svPaletteView,b.appendChild(this.svPaletteView_.element),u.appendChild(b);const E=e.createElement("div");E.classList.add(kr("h")),this.hPaletteView_=n.hPaletteView,E.appendChild(this.hPaletteView_.element),u.appendChild(E),this.element.appendChild(u);const H=e.createElement("div");if(H.classList.add(kr("rgb")),this.textView_=n.textView,H.appendChild(this.textView_.element),this.element.appendChild(H),n.alphaViews){this.alphaViews_={palette:n.alphaViews.palette,text:n.alphaViews.text};const ae=e.createElement("div");ae.classList.add(kr("a"));const we=e.createElement("div");we.classList.add(kr("ap")),we.appendChild(this.alphaViews_.palette.element),ae.appendChild(we);const Ce=e.createElement("div");Ce.classList.add(kr("at")),Ce.appendChild(this.alphaViews_.text.element),ae.appendChild(Ce),this.element.appendChild(ae)}}get allFocusableElements(){const e=[this.svPaletteView_.element,this.hPaletteView_.element,this.textView_.modeSelectElement,...this.textView_.textViews.map(n=>n.inputElement)];return this.alphaViews_&&e.push(this.alphaViews_.palette.element,this.alphaViews_.text.inputElement),e}}function Bl(o){return o==="int"?"int":o==="float"?"float":void 0}function ra(o){const e=z;return W(o,{alpha:e.optional.boolean,color:e.optional.object({alpha:e.optional.boolean,type:e.optional.custom(Bl)}),expanded:e.optional.boolean,picker:e.optional.custom(io)})}function Kr(o){return o?.1:1}function Xr(o){var e;return(e=o.color)===null||e===void 0?void 0:e.type}function Gl(o,e){return o.alpha===e.alpha&&o.mode===e.mode&&o.notation===e.notation&&o.type===e.type}function Xt(o,e){const n=o.match(/^(.+)%$/);return Math.min(n?parseFloat(n[1])*.01*e:parseFloat(o),e)}const Hl={deg:o=>o,grad:o=>o*360/400,rad:o=>o*360/(2*Math.PI),turn:o=>o*360};function co(o){const e=o.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);if(!e)return parseFloat(o);const n=parseFloat(e[1]),u=e[2];return Hl[u](n)}function uo(o){const e=o.match(/^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!e)return null;const n=[Xt(e[1],255),Xt(e[2],255),Xt(e[3],255)];return isNaN(n[0])||isNaN(n[1])||isNaN(n[2])?null:n}function ho(o){return e=>{const n=uo(e);return n?new Te(n,"rgb",o):null}}function fo(o){const e=o.match(/^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!e)return null;const n=[Xt(e[1],255),Xt(e[2],255),Xt(e[3],255),Xt(e[4],1)];return isNaN(n[0])||isNaN(n[1])||isNaN(n[2])||isNaN(n[3])?null:n}function po(o){return e=>{const n=fo(e);return n?new Te(n,"rgb",o):null}}function vo(o){const e=o.match(/^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!e)return null;const n=[co(e[1]),Xt(e[2],100),Xt(e[3],100)];return isNaN(n[0])||isNaN(n[1])||isNaN(n[2])?null:n}function mo(o){return e=>{const n=vo(e);return n?new Te(n,"hsl",o):null}}function go(o){const e=o.match(/^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!e)return null;const n=[co(e[1]),Xt(e[2],100),Xt(e[3],100),Xt(e[4],1)];return isNaN(n[0])||isNaN(n[1])||isNaN(n[2])||isNaN(n[3])?null:n}function bo(o){return e=>{const n=go(e);return n?new Te(n,"hsl",o):null}}function _o(o){const e=o.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);if(e)return[parseInt(e[1]+e[1],16),parseInt(e[2]+e[2],16),parseInt(e[3]+e[3],16)];const n=o.match(/^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);return n?[parseInt(n[1],16),parseInt(n[2],16),parseInt(n[3],16)]:null}function jl(o){const e=_o(o);return e?new Te(e,"rgb","int"):null}function wo(o){const e=o.match(/^#?([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);if(e)return[parseInt(e[1]+e[1],16),parseInt(e[2]+e[2],16),parseInt(e[3]+e[3],16),nt(parseInt(e[4]+e[4],16),0,255,0,1)];const n=o.match(/^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);return n?[parseInt(n[1],16),parseInt(n[2],16),parseInt(n[3],16),nt(parseInt(n[4],16),0,255,0,1)]:null}function Wl(o){const e=wo(o);return e?new Te(e,"rgb","int"):null}function xo(o){const e=o.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);if(!e)return null;const n=[parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3])];return isNaN(n[0])||isNaN(n[1])||isNaN(n[2])?null:n}function yo(o){return e=>{const n=xo(e);return n?new Te(n,"rgb",o):null}}function Co(o){const e=o.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*a\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);if(!e)return null;const n=[parseFloat(e[1]),parseFloat(e[2]),parseFloat(e[3]),parseFloat(e[4])];return isNaN(n[0])||isNaN(n[1])||isNaN(n[2])||isNaN(n[3])?null:n}function So(o){return e=>{const n=Co(e);return n?new Te(n,"rgb",o):null}}const Kl=[{parser:_o,result:{alpha:!1,mode:"rgb",notation:"hex"}},{parser:wo,result:{alpha:!0,mode:"rgb",notation:"hex"}},{parser:uo,result:{alpha:!1,mode:"rgb",notation:"func"}},{parser:fo,result:{alpha:!0,mode:"rgb",notation:"func"}},{parser:vo,result:{alpha:!1,mode:"hsl",notation:"func"}},{parser:go,result:{alpha:!0,mode:"hsl",notation:"func"}},{parser:xo,result:{alpha:!1,mode:"rgb",notation:"object"}},{parser:Co,result:{alpha:!0,mode:"rgb",notation:"object"}}];function Xl(o){return Kl.reduce((e,{parser:n,result:u})=>e||(n(o)?u:null),null)}function na(o,e="int"){const n=Xl(o);return n?n.notation==="hex"&&e!=="float"?Object.assign(Object.assign({},n),{type:"int"}):n.notation==="func"?Object.assign(Object.assign({},n),{type:e}):null:null}const Po={int:[jl,Wl,ho("int"),po("int"),mo("int"),bo("int"),yo("int"),So("int")],float:[ho("float"),po("float"),mo("float"),bo("float"),yo("float"),So("float")]};function ql(o){const e=Po[o];return n=>{if(typeof n!="string")return Te.black(o);const u=e.reduce((b,E)=>b||E(n),null);return u??Te.black(o)}}function ia(o){const e=Po[o];return n=>e.reduce((u,b)=>u||b(n),null)}function ko(o){const e=ht(Math.floor(o),0,255).toString(16);return e.length===1?`0${e}`:e}function Mo(o,e="#"){return`${e}${Wr(o.getComponents("rgb")).map(ko).join("")}`}function aa(o,e="#"){const n=o.getComponents("rgb");return`${e}${[n[0],n[1],n[2],n[3]*255].map(ko).join("")}`}function Eo(o,e){const n=yt(e==="float"?2:0);return`rgb(${Wr(o.getComponents("rgb",e)).map(u=>n(u)).join(", ")})`}function Yl(o){return e=>Eo(e,o)}function Ai(o,e){const n=yt(2),u=yt(e==="float"?2:0);return`rgba(${o.getComponents("rgb",e).map((b,E)=>(E===3?n:u)(b)).join(", ")})`}function Zl(o){return e=>Ai(e,o)}function Jl(o){const e=[yt(0),Si,Si];return`hsl(${Wr(o.getComponents("hsl")).map((n,u)=>e[u](n)).join(", ")})`}function Ql(o){const e=[yt(0),Si,Si,yt(2)];return`hsla(${o.getComponents("hsl").map((n,u)=>e[u](n)).join(", ")})`}function Do(o,e){const n=yt(e==="float"?2:0),u=["r","g","b"];return`{${Wr(o.getComponents("rgb",e)).map((b,E)=>`${u[E]}: ${n(b)}`).join(", ")}}`}function $l(o){return e=>Do(e,o)}function Ao(o,e){const n=yt(2),u=yt(e==="float"?2:0),b=["r","g","b","a"];return`{${o.getComponents("rgb",e).map((E,H)=>{const ae=H===3?n:u;return`${b[H]}: ${ae(E)}`}).join(", ")}}`}function ec(o){return e=>Ao(e,o)}const tc=[{format:{alpha:!1,mode:"rgb",notation:"hex",type:"int"},stringifier:Mo},{format:{alpha:!0,mode:"rgb",notation:"hex",type:"int"},stringifier:aa},{format:{alpha:!1,mode:"hsl",notation:"func",type:"int"},stringifier:Jl},{format:{alpha:!0,mode:"hsl",notation:"func",type:"int"},stringifier:Ql},...["int","float"].reduce((o,e)=>[...o,{format:{alpha:!1,mode:"rgb",notation:"func",type:e},stringifier:Yl(e)},{format:{alpha:!0,mode:"rgb",notation:"func",type:e},stringifier:Zl(e)},{format:{alpha:!1,mode:"rgb",notation:"object",type:e},stringifier:$l(e)},{format:{alpha:!0,mode:"rgb",notation:"object",type:e},stringifier:ec(e)}],[])];function oa(o){return tc.reduce((e,n)=>e||(Gl(n.format,o)?n.stringifier:null),null)}const Qn=M("apl");class rc{constructor(e,n){this.onValueChange_=this.onValueChange_.bind(this),this.value=n.value,this.value.emitter.on("change",this.onValueChange_),this.element=e.createElement("div"),this.element.classList.add(Qn()),n.viewProps.bindClassModifiers(this.element),n.viewProps.bindTabIndex(this.element);const u=e.createElement("div");u.classList.add(Qn("b")),this.element.appendChild(u);const b=e.createElement("div");b.classList.add(Qn("c")),u.appendChild(b),this.colorElem_=b;const E=e.createElement("div");E.classList.add(Qn("m")),this.element.appendChild(E),this.markerElem_=E;const H=e.createElement("div");H.classList.add(Qn("p")),this.markerElem_.appendChild(H),this.previewElem_=H,this.update_()}update_(){const e=this.value.rawValue,n=e.getComponents("rgb"),u=new Te([n[0],n[1],n[2],0],"rgb"),b=new Te([n[0],n[1],n[2],255],"rgb"),E=["to right",Ai(u),Ai(b)];this.colorElem_.style.background=`linear-gradient(${E.join(",")})`,this.previewElem_.style.backgroundColor=Ai(e);const H=nt(n[3],0,1,0,100);this.markerElem_.style.left=`${H}%`}onValueChange_(){this.update_()}}class nc{constructor(e,n){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=n.value,this.viewProps=n.viewProps,this.view=new rc(e,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Hr(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(e,n){if(!e.point)return;const u=e.point.x/e.bounds.width,[b,E,H]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Te([b,E,H,u],"hsv"),n)}onPointerDown_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onKeyDown_(e){const n=Ft(Kr(!0),cr(e));if(n===0)return;const[u,b,E,H]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Te([u,b,E,H+n],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(e){Ft(Kr(!0),cr(e))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const Sn=M("coltxt");function ic(o){const e=o.createElement("select");return e.appendChild([{text:"RGB",value:"rgb"},{text:"HSL",value:"hsl"},{text:"HSV",value:"hsv"}].reduce((n,u)=>{const b=o.createElement("option");return b.textContent=u.text,b.value=u.value,n.appendChild(b),n},o.createDocumentFragment())),e}class ac{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add(Sn()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("div");u.classList.add(Sn("m")),this.modeElem_=ic(e),this.modeElem_.classList.add(Sn("ms")),u.appendChild(this.modeSelectElement),n.viewProps.bindDisabled(this.modeElem_);const b=e.createElement("div");b.classList.add(Sn("mm")),b.appendChild(Oe(e,"dropdown")),u.appendChild(b),this.element.appendChild(u);const E=e.createElement("div");E.classList.add(Sn("w")),this.element.appendChild(E),this.textsElem_=E,this.textViews_=n.textViews,this.applyTextViews_(),F(n.colorMode,H=>{this.modeElem_.value=H})}get modeSelectElement(){return this.modeElem_}get textViews(){return this.textViews_}set textViews(e){this.textViews_=e,this.applyTextViews_()}applyTextViews_(){ye(this.textsElem_);const e=this.element.ownerDocument;this.textViews_.forEach(n=>{const u=e.createElement("div");u.classList.add(Sn("c")),u.appendChild(n.element),this.textsElem_.appendChild(u)})}}function oc(o){return yt(o==="float"?2:0)}function sc(o,e,n){const u=Ei(o,e)[n];return new Wt({min:0,max:u})}function sa(o,e,n){return new Zn(o,{arrayPosition:n===0?"fst":n===2?"lst":"mid",baseStep:Kr(!1),parser:e.parser,props:D.fromObject({draggingScale:e.colorType==="float"?.01:1,formatter:oc(e.colorType)}),value:V(0,{constraint:sc(e.colorMode,e.colorType,n)}),viewProps:e.viewProps})}class lc{constructor(e,n){this.onModeSelectChange_=this.onModeSelectChange_.bind(this),this.colorType_=n.colorType,this.parser_=n.parser,this.value=n.value,this.viewProps=n.viewProps,this.colorMode=V(this.value.rawValue.mode),this.ccs_=this.createComponentControllers_(e),this.view=new ac(e,{colorMode:this.colorMode,textViews:[this.ccs_[0].view,this.ccs_[1].view,this.ccs_[2].view],viewProps:this.viewProps}),this.view.modeSelectElement.addEventListener("change",this.onModeSelectChange_)}createComponentControllers_(e){const n={colorMode:this.colorMode.rawValue,colorType:this.colorType_,parser:this.parser_,viewProps:this.viewProps},u=[sa(e,n,0),sa(e,n,1),sa(e,n,2)];return u.forEach((b,E)=>{qn({primary:this.value,secondary:b.value,forward:H=>H.rawValue.getComponents(this.colorMode.rawValue,this.colorType_)[E],backward:(H,ae)=>{const we=this.colorMode.rawValue,Ce=H.rawValue.getComponents(we,this.colorType_);return Ce[E]=ae.rawValue,new Te(so(Wr(Ce),Ce[3]),we,this.colorType_)}})}),u}onModeSelectChange_(e){const n=e.currentTarget;this.colorMode.rawValue=n.value,this.ccs_=this.createComponentControllers_(this.view.element.ownerDocument),this.view.textViews=[this.ccs_[0].view,this.ccs_[1].view,this.ccs_[2].view]}}const la=M("hpl");class cc{constructor(e,n){this.onValueChange_=this.onValueChange_.bind(this),this.value=n.value,this.value.emitter.on("change",this.onValueChange_),this.element=e.createElement("div"),this.element.classList.add(la()),n.viewProps.bindClassModifiers(this.element),n.viewProps.bindTabIndex(this.element);const u=e.createElement("div");u.classList.add(la("c")),this.element.appendChild(u);const b=e.createElement("div");b.classList.add(la("m")),this.element.appendChild(b),this.markerElem_=b,this.update_()}update_(){const[e]=this.value.rawValue.getComponents("hsv");this.markerElem_.style.backgroundColor=Eo(new Te([e,100,100],"hsv"));const n=nt(e,0,360,0,100);this.markerElem_.style.left=`${n}%`}onValueChange_(){this.update_()}}class dc{constructor(e,n){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=n.value,this.viewProps=n.viewProps,this.view=new cc(e,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Hr(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(e,n){if(!e.point)return;const u=nt(ht(e.point.x,0,e.bounds.width),0,e.bounds.width,0,360),[,b,E,H]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Te([u,b,E,H],"hsv"),n)}onPointerDown_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onKeyDown_(e){const n=Ft(Kr(!1),cr(e));if(n===0)return;const[u,b,E,H]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Te([u+n,b,E,H],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(e){Ft(Kr(!1),cr(e))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const ca=M("svp"),To=64;class uc{constructor(e,n){this.onValueChange_=this.onValueChange_.bind(this),this.value=n.value,this.value.emitter.on("change",this.onValueChange_),this.element=e.createElement("div"),this.element.classList.add(ca()),n.viewProps.bindClassModifiers(this.element),n.viewProps.bindTabIndex(this.element);const u=e.createElement("canvas");u.height=To,u.width=To,u.classList.add(ca("c")),this.element.appendChild(u),this.canvasElement=u;const b=e.createElement("div");b.classList.add(ca("m")),this.element.appendChild(b),this.markerElem_=b,this.update_()}update_(){const e=he(this.canvasElement);if(!e)return;const n=this.value.rawValue.getComponents("hsv"),u=this.canvasElement.width,b=this.canvasElement.height,E=e.getImageData(0,0,u,b),H=E.data;for(let Ce=0;Ce<b;Ce++)for(let ze=0;ze<u;ze++){const et=nt(ze,0,u,0,100),qr=nt(Ce,0,b,100,0),Yr=oo(n[0],et,qr),En=(Ce*u+ze)*4;H[En]=Yr[0],H[En+1]=Yr[1],H[En+2]=Yr[2],H[En+3]=255}e.putImageData(E,0,0);const ae=nt(n[1],0,100,0,100);this.markerElem_.style.left=`${ae}%`;const we=nt(n[2],0,100,100,0);this.markerElem_.style.top=`${we}%`}onValueChange_(){this.update_()}}class hc{constructor(e,n){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=n.value,this.viewProps=n.viewProps,this.view=new uc(e,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Hr(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(e,n){if(!e.point)return;const u=nt(e.point.x,0,e.bounds.width,0,100),b=nt(e.point.y,0,e.bounds.height,100,0),[E,,,H]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Te([E,u,b,H],"hsv"),n)}onPointerDown_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onKeyDown_(e){to(e.key)&&e.preventDefault();const[n,u,b,E]=this.value.rawValue.getComponents("hsv"),H=Kr(!1),ae=Ft(H,cr(e)),we=Ft(H,Yn(e));ae===0&&we===0||this.value.setRawValue(new Te([n,u+ae,b+we,E],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(e){const n=Kr(!1),u=Ft(n,cr(e)),b=Ft(n,Yn(e));u===0&&b===0||this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}class fc{constructor(e,n){this.value=n.value,this.viewProps=n.viewProps,this.hPaletteC_=new dc(e,{value:this.value,viewProps:this.viewProps}),this.svPaletteC_=new hc(e,{value:this.value,viewProps:this.viewProps}),this.alphaIcs_=n.supportsAlpha?{palette:new nc(e,{value:this.value,viewProps:this.viewProps}),text:new Zn(e,{parser:lr,baseStep:.1,props:D.fromObject({draggingScale:.01,formatter:yt(2)}),value:V(0,{constraint:new Wt({min:0,max:1})}),viewProps:this.viewProps})}:null,this.alphaIcs_&&qn({primary:this.value,secondary:this.alphaIcs_.text.value,forward:u=>u.rawValue.getComponents()[3],backward:(u,b)=>{const E=u.rawValue.getComponents();return E[3]=b.rawValue,new Te(E,u.rawValue.mode)}}),this.textC_=new lc(e,{colorType:n.colorType,parser:lr,value:this.value,viewProps:this.viewProps}),this.view=new zl(e,{alphaViews:this.alphaIcs_?{palette:this.alphaIcs_.palette.view,text:this.alphaIcs_.text.view}:null,hPaletteView:this.hPaletteC_.view,supportsAlpha:n.supportsAlpha,svPaletteView:this.svPaletteC_.view,textView:this.textC_.view,viewProps:this.viewProps})}get textController(){return this.textC_}}const da=M("colsw");class pc{constructor(e,n){this.onValueChange_=this.onValueChange_.bind(this),n.value.emitter.on("change",this.onValueChange_),this.value=n.value,this.element=e.createElement("div"),this.element.classList.add(da()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("div");u.classList.add(da("sw")),this.element.appendChild(u),this.swatchElem_=u;const b=e.createElement("button");b.classList.add(da("b")),n.viewProps.bindDisabled(b),this.element.appendChild(b),this.buttonElement=b,this.update_()}update_(){const e=this.value.rawValue;this.swatchElem_.style.backgroundColor=aa(e)}onValueChange_(){this.update_()}}class vc{constructor(e,n){this.value=n.value,this.viewProps=n.viewProps,this.view=new pc(e,{value:this.value,viewProps:this.viewProps})}}class ua{constructor(e,n){this.onButtonBlur_=this.onButtonBlur_.bind(this),this.onButtonClick_=this.onButtonClick_.bind(this),this.onPopupChildBlur_=this.onPopupChildBlur_.bind(this),this.onPopupChildKeydown_=this.onPopupChildKeydown_.bind(this),this.value=n.value,this.viewProps=n.viewProps,this.foldable_=Ve.create(n.expanded),this.swatchC_=new vc(e,{value:this.value,viewProps:this.viewProps});const u=this.swatchC_.view.buttonElement;u.addEventListener("blur",this.onButtonBlur_),u.addEventListener("click",this.onButtonClick_),this.textC_=new or(e,{parser:n.parser,props:D.fromObject({formatter:n.formatter}),value:this.value,viewProps:this.viewProps}),this.view=new Al(e,{foldable:this.foldable_,pickerLayout:n.pickerLayout}),this.view.swatchElement.appendChild(this.swatchC_.view.element),this.view.textElement.appendChild(this.textC_.view.element),this.popC_=n.pickerLayout==="popup"?new mn(e,{viewProps:this.viewProps}):null;const b=new fc(e,{colorType:n.colorType,supportsAlpha:n.supportsAlpha,value:this.value,viewProps:this.viewProps});b.view.allFocusableElements.forEach(E=>{E.addEventListener("blur",this.onPopupChildBlur_),E.addEventListener("keydown",this.onPopupChildKeydown_)}),this.pickerC_=b,this.popC_?(this.view.element.appendChild(this.popC_.view.element),this.popC_.view.element.appendChild(b.view.element),qn({primary:this.foldable_.value("expanded"),secondary:this.popC_.shows,forward:E=>E.rawValue,backward:(E,H)=>H.rawValue})):this.view.pickerElement&&(this.view.pickerElement.appendChild(this.pickerC_.view.element),Gt(this.foldable_,this.view.pickerElement))}get textController(){return this.textC_}onButtonBlur_(e){if(!this.popC_)return;const n=this.view.element,u=e.relatedTarget;(!u||!n.contains(u))&&(this.popC_.shows.rawValue=!1)}onButtonClick_(){this.foldable_.set("expanded",!this.foldable_.get("expanded")),this.foldable_.get("expanded")&&this.pickerC_.view.allFocusableElements[0].focus()}onPopupChildBlur_(e){if(!this.popC_)return;const n=this.popC_.view.element,u=Ge(e);u&&n.contains(u)||u&&u===this.swatchC_.view.buttonElement&&!Me(n.ownerDocument)||(this.popC_.shows.rawValue=!1)}onPopupChildKeydown_(e){this.popC_?e.key==="Escape"&&(this.popC_.shows.rawValue=!1):this.view.pickerElement&&e.key==="Escape"&&this.swatchC_.view.buttonElement.focus()}}function mc(o,e){return Te.isColorObject(o)?Te.fromObject(o,e):Te.black(e)}function gc(o){return Wr(o.getComponents("rgb")).reduce((e,n)=>e<<8|Math.floor(n)&255,0)}function bc(o){return o.getComponents("rgb").reduce((e,n,u)=>{const b=Math.floor(u===3?n*255:n)&255;return e<<8|b},0)>>>0}function _c(o){return new Te([o>>16&255,o>>8&255,o&255],"rgb")}function wc(o){return new Te([o>>24&255,o>>16&255,o>>8&255,nt(o&255,0,255,0,1)],"rgb")}function xc(o){return typeof o!="number"?Te.black():_c(o)}function yc(o){return typeof o!="number"?Te.black():wc(o)}function Cc(o){const e=oa(o);return e?(n,u)=>{Jn(n,e(u))}:null}function Sc(o){const e=o?bc:gc;return(n,u)=>{Jn(n,e(u))}}function Pc(o,e,n){const u=e.toRgbaObject(n);o.writeProperty("r",u.r),o.writeProperty("g",u.g),o.writeProperty("b",u.b),o.writeProperty("a",u.a)}function kc(o,e,n){const u=e.toRgbaObject(n);o.writeProperty("r",u.r),o.writeProperty("g",u.g),o.writeProperty("b",u.b)}function Mc(o,e){return(n,u)=>{o?Pc(n,u,e):kc(n,u,e)}}function ha(o){var e;return!!(o?.alpha||!((e=o?.color)===null||e===void 0)&&e.alpha)}function Ec(o){return o?e=>aa(e,"0x"):e=>Mo(e,"0x")}function Dc(o){return"color"in o||"view"in o&&o.view==="color"}const Ac={id:"input-color-number",type:"input",accept:(o,e)=>{if(typeof o!="number"||!Dc(e))return null;const n=ra(e);return n?{initialValue:o,params:n}:null},binding:{reader:o=>ha(o.params)?yc:xc,equals:Te.equals,writer:o=>Sc(ha(o.params))},controller:o=>{const e=ha(o.params),n="expanded"in o.params?o.params.expanded:void 0,u="picker"in o.params?o.params.picker:void 0;return new ua(o.document,{colorType:"int",expanded:n??!1,formatter:Ec(e),parser:ia("int"),pickerLayout:u??"popup",supportsAlpha:e,value:o.value,viewProps:o.viewProps})}};function Tc(o){return Te.isRgbaColorObject(o)}function Uc(o){return e=>mc(e,o)}function Lc(o,e){return n=>o?Ao(n,e):Do(n,e)}const Ic={id:"input-color-object",type:"input",accept:(o,e)=>{if(!Te.isColorObject(o))return null;const n=ra(e);return n?{initialValue:o,params:n}:null},binding:{reader:o=>Uc(Xr(o.params)),equals:Te.equals,writer:o=>Mc(Tc(o.initialValue),Xr(o.params))},controller:o=>{var e;const n=Te.isRgbaColorObject(o.initialValue),u="expanded"in o.params?o.params.expanded:void 0,b="picker"in o.params?o.params.picker:void 0,E=(e=Xr(o.params))!==null&&e!==void 0?e:"int";return new ua(o.document,{colorType:E,expanded:u??!1,formatter:Lc(n,E),parser:ia(E),pickerLayout:b??"popup",supportsAlpha:n,value:o.value,viewProps:o.viewProps})}},Fc={id:"input-color-string",type:"input",accept:(o,e)=>{if(typeof o!="string"||"view"in e&&e.view==="text")return null;const n=na(o,Xr(e));if(!n||!oa(n))return null;const u=ra(e);return u?{initialValue:o,params:u}:null},binding:{reader:o=>{var e;return ql((e=Xr(o.params))!==null&&e!==void 0?e:"int")},equals:Te.equals,writer:o=>{const e=na(o.initialValue,Xr(o.params));if(!e)throw x.shouldNeverHappen();const n=Cc(e);if(!n)throw x.notBindable();return n}},controller:o=>{const e=na(o.initialValue,Xr(o.params));if(!e)throw x.shouldNeverHappen();const n=oa(e);if(!n)throw x.shouldNeverHappen();const u="expanded"in o.params?o.params.expanded:void 0,b="picker"in o.params?o.params.picker:void 0;return new ua(o.document,{colorType:e.type,expanded:u??!1,formatter:n,parser:ia(e.type),pickerLayout:b??"popup",supportsAlpha:e.alpha,value:o.value,viewProps:o.viewProps})}};class Mr{constructor(e){this.components=e.components,this.asm_=e.assembly}constrain(e){const n=this.asm_.toComponents(e).map((u,b)=>{var E,H;return(H=(E=this.components[b])===null||E===void 0?void 0:E.constrain(u))!==null&&H!==void 0?H:u});return this.asm_.fromComponents(n)}}const Uo=M("pndtxt");class Rc{constructor(e,n){this.textViews=n.textViews,this.element=e.createElement("div"),this.element.classList.add(Uo()),this.textViews.forEach(u=>{const b=e.createElement("div");b.classList.add(Uo("a")),b.appendChild(u.element),this.element.appendChild(b)})}}function Oc(o,e,n){return new Zn(o,{arrayPosition:n===0?"fst":n===e.axes.length-1?"lst":"mid",baseStep:e.axes[n].baseStep,parser:e.parser,props:e.axes[n].textProps,value:V(0,{constraint:e.axes[n].constraint}),viewProps:e.viewProps})}class fa{constructor(e,n){this.value=n.value,this.viewProps=n.viewProps,this.acs_=n.axes.map((u,b)=>Oc(e,n,b)),this.acs_.forEach((u,b)=>{qn({primary:this.value,secondary:u.value,forward:E=>n.assembly.toComponents(E.rawValue)[b],backward:(E,H)=>{const ae=n.assembly.toComponents(E.rawValue);return ae[b]=H.rawValue,n.assembly.fromComponents(ae)}})}),this.view=new Rc(e,{textViews:this.acs_.map(u=>u.view)})}}function Lo(o,e){return"step"in o&&!g(o.step)?new qt(o.step,e):null}function Io(o){return!g(o.max)&&!g(o.min)?new Wt({max:o.max,min:o.min}):!g(o.max)||!g(o.min)?new Vr({max:o.max,min:o.min}):null}function Vc(o){const e=Vt(o,Wt);if(e)return[e.values.get("min"),e.values.get("max")];const n=Vt(o,Vr);return n?[n.minValue,n.maxValue]:[void 0,void 0]}function Nc(o,e){const n=[],u=Lo(o,e);u&&n.push(u);const b=Io(o);b&&n.push(b);const E=ta(o.options);return E&&n.push(E),new br(n)}const zc={id:"input-number",type:"input",accept:(o,e)=>{if(typeof o!="number")return null;const n=z,u=W(e,{format:n.optional.function,max:n.optional.number,min:n.optional.number,options:n.optional.custom(Pi),step:n.optional.number});return u?{initialValue:o,params:u}:null},binding:{reader:o=>$a,constraint:o=>Nc(o.params,o.initialValue),writer:o=>Jn},controller:o=>{var e;const n=o.value,u=o.constraint,b=u&&Vt(u,_r);if(b)return new wr(o.document,{props:new D({options:b.values.value("options")}),value:n,viewProps:o.viewProps});const E=(e="format"in o.params?o.params.format:void 0)!==null&&e!==void 0?e:yt(ki(u,n.rawValue)),H=u&&Vt(u,Wt);return H?new ea(o.document,{baseStep:yn(u),parser:lr,sliderProps:new D({maxValue:H.values.value("max"),minValue:H.values.value("min")}),textProps:D.fromObject({draggingScale:Cn(u,n.rawValue),formatter:E}),value:n,viewProps:o.viewProps}):new Zn(o.document,{baseStep:yn(u),parser:lr,props:D.fromObject({draggingScale:Cn(u,n.rawValue),formatter:E}),value:n,viewProps:o.viewProps})}};class Er{constructor(e=0,n=0){this.x=e,this.y=n}getComponents(){return[this.x,this.y]}static isObject(e){if(g(e))return!1;const n=e.x,u=e.y;return!(typeof n!="number"||typeof u!="number")}static equals(e,n){return e.x===n.x&&e.y===n.y}toObject(){return{x:this.x,y:this.y}}}const Fo={toComponents:o=>o.getComponents(),fromComponents:o=>new Er(...o)},Pn=M("p2d");class Bc{constructor(e,n){this.element=e.createElement("div"),this.element.classList.add(Pn()),n.viewProps.bindClassModifiers(this.element),F(n.expanded,T(this.element,Pn(void 0,"expanded")));const u=e.createElement("div");u.classList.add(Pn("h")),this.element.appendChild(u);const b=e.createElement("button");b.classList.add(Pn("b")),b.appendChild(Oe(e,"p2dpad")),n.viewProps.bindDisabled(b),u.appendChild(b),this.buttonElement=b;const E=e.createElement("div");if(E.classList.add(Pn("t")),u.appendChild(E),this.textElement=E,n.pickerLayout==="inline"){const H=e.createElement("div");H.classList.add(Pn("p")),this.element.appendChild(H),this.pickerElement=H}else this.pickerElement=null}}const Dr=M("p2dp");class Gc{constructor(e,n){this.onFoldableChange_=this.onFoldableChange_.bind(this),this.onValueChange_=this.onValueChange_.bind(this),this.invertsY_=n.invertsY,this.maxValue_=n.maxValue,this.element=e.createElement("div"),this.element.classList.add(Dr()),n.layout==="popup"&&this.element.classList.add(Dr(void 0,"p")),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("div");u.classList.add(Dr("p")),n.viewProps.bindTabIndex(u),this.element.appendChild(u),this.padElement=u;const b=e.createElementNS(de,"svg");b.classList.add(Dr("g")),this.padElement.appendChild(b),this.svgElem_=b;const E=e.createElementNS(de,"line");E.classList.add(Dr("ax")),E.setAttributeNS(null,"x1","0"),E.setAttributeNS(null,"y1","50%"),E.setAttributeNS(null,"x2","100%"),E.setAttributeNS(null,"y2","50%"),this.svgElem_.appendChild(E);const H=e.createElementNS(de,"line");H.classList.add(Dr("ax")),H.setAttributeNS(null,"x1","50%"),H.setAttributeNS(null,"y1","0"),H.setAttributeNS(null,"x2","50%"),H.setAttributeNS(null,"y2","100%"),this.svgElem_.appendChild(H);const ae=e.createElementNS(de,"line");ae.classList.add(Dr("l")),ae.setAttributeNS(null,"x1","50%"),ae.setAttributeNS(null,"y1","50%"),this.svgElem_.appendChild(ae),this.lineElem_=ae;const we=e.createElement("div");we.classList.add(Dr("m")),this.padElement.appendChild(we),this.markerElem_=we,n.value.emitter.on("change",this.onValueChange_),this.value=n.value,this.update_()}get allFocusableElements(){return[this.padElement]}update_(){const[e,n]=this.value.rawValue.getComponents(),u=this.maxValue_,b=nt(e,-u,+u,0,100),E=nt(n,-u,+u,0,100),H=this.invertsY_?100-E:E;this.lineElem_.setAttributeNS(null,"x2",`${b}%`),this.lineElem_.setAttributeNS(null,"y2",`${H}%`),this.markerElem_.style.left=`${b}%`,this.markerElem_.style.top=`${H}%`}onValueChange_(){this.update_()}onFoldableChange_(){this.update_()}}function Ro(o,e,n){return[Ft(e[0],cr(o)),Ft(e[1],Yn(o))*(n?1:-1)]}class Hc{constructor(e,n){this.onPadKeyDown_=this.onPadKeyDown_.bind(this),this.onPadKeyUp_=this.onPadKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=n.value,this.viewProps=n.viewProps,this.baseSteps_=n.baseSteps,this.maxValue_=n.maxValue,this.invertsY_=n.invertsY,this.view=new Gc(e,{invertsY:this.invertsY_,layout:n.layout,maxValue:this.maxValue_,value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Hr(this.view.padElement),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.padElement.addEventListener("keydown",this.onPadKeyDown_),this.view.padElement.addEventListener("keyup",this.onPadKeyUp_)}handlePointerEvent_(e,n){if(!e.point)return;const u=this.maxValue_,b=nt(e.point.x,0,e.bounds.width,-u,+u),E=nt(this.invertsY_?e.bounds.height-e.point.y:e.point.y,0,e.bounds.height,-u,+u);this.value.setRawValue(new Er(b,E),n)}onPointerDown_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerMove_(e){this.handlePointerEvent_(e.data,{forceEmit:!1,last:!1})}onPointerUp_(e){this.handlePointerEvent_(e.data,{forceEmit:!0,last:!0})}onPadKeyDown_(e){to(e.key)&&e.preventDefault();const[n,u]=Ro(e,this.baseSteps_,this.invertsY_);n===0&&u===0||this.value.setRawValue(new Er(this.value.rawValue.x+n,this.value.rawValue.y+u),{forceEmit:!1,last:!1})}onPadKeyUp_(e){const[n,u]=Ro(e,this.baseSteps_,this.invertsY_);n===0&&u===0||this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}class jc{constructor(e,n){var u,b;this.onPopupChildBlur_=this.onPopupChildBlur_.bind(this),this.onPopupChildKeydown_=this.onPopupChildKeydown_.bind(this),this.onPadButtonBlur_=this.onPadButtonBlur_.bind(this),this.onPadButtonClick_=this.onPadButtonClick_.bind(this),this.value=n.value,this.viewProps=n.viewProps,this.foldable_=Ve.create(n.expanded),this.popC_=n.pickerLayout==="popup"?new mn(e,{viewProps:this.viewProps}):null;const E=new Hc(e,{baseSteps:[n.axes[0].baseStep,n.axes[1].baseStep],invertsY:n.invertsY,layout:n.pickerLayout,maxValue:n.maxValue,value:this.value,viewProps:this.viewProps});E.view.allFocusableElements.forEach(H=>{H.addEventListener("blur",this.onPopupChildBlur_),H.addEventListener("keydown",this.onPopupChildKeydown_)}),this.pickerC_=E,this.textC_=new fa(e,{assembly:Fo,axes:n.axes,parser:n.parser,value:this.value,viewProps:this.viewProps}),this.view=new Bc(e,{expanded:this.foldable_.value("expanded"),pickerLayout:n.pickerLayout,viewProps:this.viewProps}),this.view.textElement.appendChild(this.textC_.view.element),(u=this.view.buttonElement)===null||u===void 0||u.addEventListener("blur",this.onPadButtonBlur_),(b=this.view.buttonElement)===null||b===void 0||b.addEventListener("click",this.onPadButtonClick_),this.popC_?(this.view.element.appendChild(this.popC_.view.element),this.popC_.view.element.appendChild(this.pickerC_.view.element),qn({primary:this.foldable_.value("expanded"),secondary:this.popC_.shows,forward:H=>H.rawValue,backward:(H,ae)=>ae.rawValue})):this.view.pickerElement&&(this.view.pickerElement.appendChild(this.pickerC_.view.element),Gt(this.foldable_,this.view.pickerElement))}onPadButtonBlur_(e){if(!this.popC_)return;const n=this.view.element,u=e.relatedTarget;(!u||!n.contains(u))&&(this.popC_.shows.rawValue=!1)}onPadButtonClick_(){this.foldable_.set("expanded",!this.foldable_.get("expanded")),this.foldable_.get("expanded")&&this.pickerC_.view.allFocusableElements[0].focus()}onPopupChildBlur_(e){if(!this.popC_)return;const n=this.popC_.view.element,u=Ge(e);u&&n.contains(u)||u&&u===this.view.buttonElement&&!Me(n.ownerDocument)||(this.popC_.shows.rawValue=!1)}onPopupChildKeydown_(e){this.popC_?e.key==="Escape"&&(this.popC_.shows.rawValue=!1):this.view.pickerElement&&e.key==="Escape"&&this.view.buttonElement.focus()}}class kn{constructor(e=0,n=0,u=0){this.x=e,this.y=n,this.z=u}getComponents(){return[this.x,this.y,this.z]}static isObject(e){if(g(e))return!1;const n=e.x,u=e.y,b=e.z;return!(typeof n!="number"||typeof u!="number"||typeof b!="number")}static equals(e,n){return e.x===n.x&&e.y===n.y&&e.z===n.z}toObject(){return{x:this.x,y:this.y,z:this.z}}}const Oo={toComponents:o=>o.getComponents(),fromComponents:o=>new kn(...o)};function Wc(o){return kn.isObject(o)?new kn(o.x,o.y,o.z):new kn}function Kc(o,e){o.writeProperty("x",e.x),o.writeProperty("y",e.y),o.writeProperty("z",e.z)}function Xc(o,e){return new Mr({assembly:Oo,components:[dr("x"in o?o.x:void 0,e.x),dr("y"in o?o.y:void 0,e.y),dr("z"in o?o.z:void 0,e.z)]})}function pa(o,e){return{baseStep:yn(e),constraint:e,textProps:D.fromObject({draggingScale:Cn(e,o),formatter:yt(ki(e,o))})}}const qc={id:"input-point3d",type:"input",accept:(o,e)=>{if(!kn.isObject(o))return null;const n=z,u=W(e,{x:n.optional.custom(Pr),y:n.optional.custom(Pr),z:n.optional.custom(Pr)});return u?{initialValue:o,params:u}:null},binding:{reader:o=>Wc,constraint:o=>Xc(o.params,o.initialValue),equals:kn.equals,writer:o=>Kc},controller:o=>{const e=o.value,n=o.constraint;if(!(n instanceof Mr))throw x.shouldNeverHappen();return new fa(o.document,{assembly:Oo,axes:[pa(e.rawValue.x,n.components[0]),pa(e.rawValue.y,n.components[1]),pa(e.rawValue.z,n.components[2])],parser:lr,value:e,viewProps:o.viewProps})}};class Mn{constructor(e=0,n=0,u=0,b=0){this.x=e,this.y=n,this.z=u,this.w=b}getComponents(){return[this.x,this.y,this.z,this.w]}static isObject(e){if(g(e))return!1;const n=e.x,u=e.y,b=e.z,E=e.w;return!(typeof n!="number"||typeof u!="number"||typeof b!="number"||typeof E!="number")}static equals(e,n){return e.x===n.x&&e.y===n.y&&e.z===n.z&&e.w===n.w}toObject(){return{x:this.x,y:this.y,z:this.z,w:this.w}}}const Vo={toComponents:o=>o.getComponents(),fromComponents:o=>new Mn(...o)};function Yc(o){return Mn.isObject(o)?new Mn(o.x,o.y,o.z,o.w):new Mn}function Zc(o,e){o.writeProperty("x",e.x),o.writeProperty("y",e.y),o.writeProperty("z",e.z),o.writeProperty("w",e.w)}function Jc(o,e){return new Mr({assembly:Vo,components:[dr("x"in o?o.x:void 0,e.x),dr("y"in o?o.y:void 0,e.y),dr("z"in o?o.z:void 0,e.z),dr("w"in o?o.w:void 0,e.w)]})}function Qc(o,e){return{baseStep:yn(e),constraint:e,textProps:D.fromObject({draggingScale:Cn(e,o),formatter:yt(ki(e,o))})}}const $c={id:"input-point4d",type:"input",accept:(o,e)=>{if(!Mn.isObject(o))return null;const n=z,u=W(e,{x:n.optional.custom(Pr),y:n.optional.custom(Pr),z:n.optional.custom(Pr),w:n.optional.custom(Pr)});return u?{initialValue:o,params:u}:null},binding:{reader:o=>Yc,constraint:o=>Jc(o.params,o.initialValue),equals:Mn.equals,writer:o=>Zc},controller:o=>{const e=o.value,n=o.constraint;if(!(n instanceof Mr))throw x.shouldNeverHappen();return new fa(o.document,{assembly:Vo,axes:e.rawValue.getComponents().map((u,b)=>Qc(u,n.components[b])),parser:lr,value:e,viewProps:o.viewProps})}};function ed(o){const e=[],n=ta(o.options);return n&&e.push(n),new br(e)}const td={id:"input-string",type:"input",accept:(o,e)=>{if(typeof o!="string")return null;const n=W(e,{options:z.optional.custom(Pi)});return n?{initialValue:o,params:n}:null},binding:{reader:o=>eo,constraint:o=>ed(o.params),writer:o=>Jn},controller:o=>{const e=o.document,n=o.value,u=o.constraint,b=u&&Vt(u,_r);return b?new wr(e,{props:new D({options:b.values.value("options")}),value:n,viewProps:o.viewProps}):new or(e,{parser:E=>E,props:D.fromObject({formatter:Zi}),value:n,viewProps:o.viewProps})}},$n={monitor:{defaultInterval:200,defaultLineCount:3}},No=M("mll");class rd{constructor(e,n){this.onValueUpdate_=this.onValueUpdate_.bind(this),this.formatter_=n.formatter,this.element=e.createElement("div"),this.element.classList.add(No()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("textarea");u.classList.add(No("i")),u.style.height=`calc(var(--bld-us) * ${n.lineCount})`,u.readOnly=!0,n.viewProps.bindDisabled(u),this.element.appendChild(u),this.textareaElem_=u,n.value.emitter.on("change",this.onValueUpdate_),this.value=n.value,this.update_()}update_(){const e=this.textareaElem_,n=e.scrollTop===e.scrollHeight-e.clientHeight,u=[];this.value.rawValue.forEach(b=>{b!==void 0&&u.push(this.formatter_(b))}),e.textContent=u.join(`
`),n&&(e.scrollTop=e.scrollHeight)}onValueUpdate_(){this.update_()}}class va{constructor(e,n){this.value=n.value,this.viewProps=n.viewProps,this.view=new rd(e,{formatter:n.formatter,lineCount:n.lineCount,value:this.value,viewProps:this.viewProps})}}const zo=M("sgl");class nd{constructor(e,n){this.onValueUpdate_=this.onValueUpdate_.bind(this),this.formatter_=n.formatter,this.element=e.createElement("div"),this.element.classList.add(zo()),n.viewProps.bindClassModifiers(this.element);const u=e.createElement("input");u.classList.add(zo("i")),u.readOnly=!0,u.type="text",n.viewProps.bindDisabled(u),this.element.appendChild(u),this.inputElement=u,n.value.emitter.on("change",this.onValueUpdate_),this.value=n.value,this.update_()}update_(){const e=this.value.rawValue,n=e[e.length-1];this.inputElement.value=n!==void 0?this.formatter_(n):""}onValueUpdate_(){this.update_()}}class ma{constructor(e,n){this.value=n.value,this.viewProps=n.viewProps,this.view=new nd(e,{formatter:n.formatter,value:this.value,viewProps:this.viewProps})}}const id={id:"monitor-bool",type:"monitor",accept:(o,e)=>{if(typeof o!="boolean")return null;const n=W(e,{lineCount:z.optional.number});return n?{initialValue:o,params:n}:null},binding:{reader:o=>It},controller:o=>{var e;return o.value.rawValue.length===1?new ma(o.document,{formatter:gn,value:o.value,viewProps:o.viewProps}):new va(o.document,{formatter:gn,lineCount:(e=o.params.lineCount)!==null&&e!==void 0?e:$n.monitor.defaultLineCount,value:o.value,viewProps:o.viewProps})}},Ar=M("grl");class ad{constructor(e,n){this.onCursorChange_=this.onCursorChange_.bind(this),this.onValueUpdate_=this.onValueUpdate_.bind(this),this.element=e.createElement("div"),this.element.classList.add(Ar()),n.viewProps.bindClassModifiers(this.element),this.formatter_=n.formatter,this.props_=n.props,this.cursor_=n.cursor,this.cursor_.emitter.on("change",this.onCursorChange_);const u=e.createElementNS(de,"svg");u.classList.add(Ar("g")),u.style.height=`calc(var(--bld-us) * ${n.lineCount})`,this.element.appendChild(u),this.svgElem_=u;const b=e.createElementNS(de,"polyline");this.svgElem_.appendChild(b),this.lineElem_=b;const E=e.createElement("div");E.classList.add(Ar("t"),M("tt")()),this.element.appendChild(E),this.tooltipElem_=E,n.value.emitter.on("change",this.onValueUpdate_),this.value=n.value,this.update_()}get graphElement(){return this.svgElem_}update_(){const e=this.svgElem_.getBoundingClientRect(),n=this.value.rawValue.length-1,u=this.props_.get("minValue"),b=this.props_.get("maxValue"),E=[];this.value.rawValue.forEach((ze,et)=>{if(ze===void 0)return;const qr=nt(et,0,n,0,e.width),Yr=nt(ze,u,b,e.height,0);E.push([qr,Yr].join(","))}),this.lineElem_.setAttributeNS(null,"points",E.join(" "));const H=this.tooltipElem_,ae=this.value.rawValue[this.cursor_.rawValue];if(ae===void 0){H.classList.remove(Ar("t","a"));return}const we=nt(this.cursor_.rawValue,0,n,0,e.width),Ce=nt(ae,u,b,e.height,0);H.style.left=`${we}px`,H.style.top=`${Ce}px`,H.textContent=`${this.formatter_(ae)}`,H.classList.contains(Ar("t","a"))||(H.classList.add(Ar("t","a"),Ar("t","in")),ve(H),H.classList.remove(Ar("t","in")))}onValueUpdate_(){this.update_()}onCursorChange_(){this.update_()}}class od{constructor(e,n){if(this.onGraphMouseMove_=this.onGraphMouseMove_.bind(this),this.onGraphMouseLeave_=this.onGraphMouseLeave_.bind(this),this.onGraphPointerDown_=this.onGraphPointerDown_.bind(this),this.onGraphPointerMove_=this.onGraphPointerMove_.bind(this),this.onGraphPointerUp_=this.onGraphPointerUp_.bind(this),this.props_=n.props,this.value=n.value,this.viewProps=n.viewProps,this.cursor_=V(-1),this.view=new ad(e,{cursor:this.cursor_,formatter:n.formatter,lineCount:n.lineCount,props:this.props_,value:this.value,viewProps:this.viewProps}),!Me(e))this.view.element.addEventListener("mousemove",this.onGraphMouseMove_),this.view.element.addEventListener("mouseleave",this.onGraphMouseLeave_);else{const u=new Hr(this.view.element);u.emitter.on("down",this.onGraphPointerDown_),u.emitter.on("move",this.onGraphPointerMove_),u.emitter.on("up",this.onGraphPointerUp_)}}onGraphMouseLeave_(){this.cursor_.rawValue=-1}onGraphMouseMove_(e){const n=this.view.element.getBoundingClientRect();this.cursor_.rawValue=Math.floor(nt(e.offsetX,0,n.width,0,this.value.rawValue.length))}onGraphPointerDown_(e){this.onGraphPointerMove_(e)}onGraphPointerMove_(e){if(!e.data.point){this.cursor_.rawValue=-1;return}this.cursor_.rawValue=Math.floor(nt(e.data.point.x,0,e.data.bounds.width,0,this.value.rawValue.length))}onGraphPointerUp_(){this.cursor_.rawValue=-1}}function ga(o){return"format"in o&&!g(o.format)?o.format:yt(2)}function sd(o){var e;return o.value.rawValue.length===1?new ma(o.document,{formatter:ga(o.params),value:o.value,viewProps:o.viewProps}):new va(o.document,{formatter:ga(o.params),lineCount:(e=o.params.lineCount)!==null&&e!==void 0?e:$n.monitor.defaultLineCount,value:o.value,viewProps:o.viewProps})}function ld(o){var e,n,u;return new od(o.document,{formatter:ga(o.params),lineCount:(e=o.params.lineCount)!==null&&e!==void 0?e:$n.monitor.defaultLineCount,props:D.fromObject({maxValue:(n="max"in o.params?o.params.max:null)!==null&&n!==void 0?n:100,minValue:(u="min"in o.params?o.params.min:null)!==null&&u!==void 0?u:0}),value:o.value,viewProps:o.viewProps})}function Bo(o){return"view"in o&&o.view==="graph"}const cd={id:"monitor-number",type:"monitor",accept:(o,e)=>{if(typeof o!="number")return null;const n=z,u=W(e,{format:n.optional.function,lineCount:n.optional.number,max:n.optional.number,min:n.optional.number,view:n.optional.string});return u?{initialValue:o,params:u}:null},binding:{defaultBufferSize:o=>Bo(o)?64:1,reader:o=>$a},controller:o=>Bo(o.params)?ld(o):sd(o)},dd={id:"monitor-string",type:"monitor",accept:(o,e)=>{if(typeof o!="string")return null;const n=z,u=W(e,{lineCount:n.optional.number,multiline:n.optional.boolean});return u?{initialValue:o,params:u}:null},binding:{reader:o=>eo},controller:o=>{var e;const n=o.value;return n.rawValue.length>1||"multiline"in o.params&&o.params.multiline?new va(o.document,{formatter:Zi,lineCount:(e=o.params.lineCount)!==null&&e!==void 0?e:$n.monitor.defaultLineCount,value:n,viewProps:o.viewProps}):new ma(o.document,{formatter:Zi,value:n,viewProps:o.viewProps})}};function ud(o,e){var n;const u=o.accept(e.target.read(),e.params);if(g(u))return null;const b=z,E={target:e.target,initialValue:u.initialValue,params:u.params},H=o.binding.reader(E),ae=o.binding.constraint?o.binding.constraint(E):void 0,we=V(H(u.initialValue),{constraint:ae,equals:o.binding.equals}),Ce=new Or({reader:H,target:e.target,value:we,writer:o.binding.writer(E)}),ze=b.optional.boolean(e.params.disabled).value,et=b.optional.boolean(e.params.hidden).value,qr=o.controller({constraint:ae,document:e.document,initialValue:u.initialValue,params:u.params,value:Ce.value,viewProps:xe.create({disabled:ze,hidden:et})});return new $e(e.document,{binding:Ce,blade:Ie(),props:D.fromObject({label:"label"in e.params?(n=b.optional.string(e.params.label).value)!==null&&n!==void 0?n:null:e.target.key}),valueController:qr})}function hd(o,e){return e===0?new hn:new fn(o,e??$n.monitor.defaultInterval)}function fd(o,e){var n,u,b;const E=z,H=o.accept(e.target.read(),e.params);if(g(H))return null;const ae={target:e.target,initialValue:H.initialValue,params:H.params},we=o.binding.reader(ae),Ce=(u=(n=E.optional.number(e.params.bufferSize).value)!==null&&n!==void 0?n:o.binding.defaultBufferSize&&o.binding.defaultBufferSize(H.params))!==null&&u!==void 0?u:1,ze=E.optional.number(e.params.interval).value,et=new bi({reader:we,target:e.target,ticker:hd(e.document,ze),value:pn(Ce)}),qr=E.optional.boolean(e.params.disabled).value,Yr=E.optional.boolean(e.params.hidden).value,En=o.controller({document:e.document,params:H.params,value:et.value,viewProps:xe.create({disabled:qr,hidden:Yr})});return new ct(e.document,{binding:et,blade:Ie(),props:D.fromObject({label:"label"in e.params?(b=E.optional.string(e.params.label).value)!==null&&b!==void 0?b:null:e.target.key}),valueController:En})}class pd{constructor(){this.pluginsMap_={blades:[],inputs:[],monitors:[]}}getAll(){return[...this.pluginsMap_.blades,...this.pluginsMap_.inputs,...this.pluginsMap_.monitors]}register(e){e.type==="blade"?this.pluginsMap_.blades.unshift(e):e.type==="input"?this.pluginsMap_.inputs.unshift(e):e.type==="monitor"&&this.pluginsMap_.monitors.unshift(e)}createInput(e,n,u){if(g(n.read()))throw new x({context:{key:n.key},type:"nomatchingcontroller"});const b=this.pluginsMap_.inputs.reduce((E,H)=>E??ud(H,{document:e,target:n,params:u}),null);if(b)return b;throw new x({context:{key:n.key},type:"nomatchingcontroller"})}createMonitor(e,n,u){const b=this.pluginsMap_.monitors.reduce((E,H)=>E??fd(H,{document:e,params:u,target:n}),null);if(b)return b;throw new x({context:{key:n.key},type:"nomatchingcontroller"})}createBlade(e,n){const u=this.pluginsMap_.blades.reduce((b,E)=>b??Rr(E,{document:e,params:n}),null);if(!u)throw new x({type:"nomatchingview",context:{params:n}});return u}createBladeApi(e){if(e instanceof $e)return new ut(e);if(e instanceof ct)return new rt(e);if(e instanceof mr)return new Lt(e,this);const n=this.pluginsMap_.blades.reduce((u,b)=>u??b.api({controller:e,pool:this}),null);if(!n)throw x.shouldNeverHappen();return n}}function vd(){const o=new pd;return[xd,qc,$c,td,zc,Fc,Ic,Ac,Dl,id,dd,cd,Ze,be,sn,un].forEach(e=>{o.register(e)}),o}function md(o){return Er.isObject(o)?new Er(o.x,o.y):new Er}function gd(o,e){o.writeProperty("x",e.x),o.writeProperty("y",e.y)}function dr(o,e){if(!o)return;const n=[],u=Lo(o,e);u&&n.push(u);const b=Io(o);return b&&n.push(b),new br(n)}function bd(o,e){return new Mr({assembly:Fo,components:[dr("x"in o?o.x:void 0,e.x),dr("y"in o?o.y:void 0,e.y)]})}function Go(o,e){const[n,u]=o?Vc(o):[];if(!g(n)||!g(u))return Math.max(Math.abs(n??0),Math.abs(u??0));const b=yn(o);return Math.max(Math.abs(b)*10,Math.abs(e)*10)}function _d(o,e){const n=e instanceof Mr?e.components[0]:void 0,u=e instanceof Mr?e.components[1]:void 0,b=Go(n,o.x),E=Go(u,o.y);return Math.max(b,E)}function Ho(o,e){return{baseStep:yn(e),constraint:e,textProps:D.fromObject({draggingScale:Cn(e,o),formatter:yt(ki(e,o))})}}function wd(o){if(!("y"in o))return!1;const e=o.y;return e&&"inverted"in e?!!e.inverted:!1}const xd={id:"input-point2d",type:"input",accept:(o,e)=>{if(!Er.isObject(o))return null;const n=z,u=W(e,{expanded:n.optional.boolean,picker:n.optional.custom(io),x:n.optional.custom(Pr),y:n.optional.object({inverted:n.optional.boolean,max:n.optional.number,min:n.optional.number,step:n.optional.number})});return u?{initialValue:o,params:u}:null},binding:{reader:o=>md,constraint:o=>bd(o.params,o.initialValue),equals:Er.equals,writer:o=>gd},controller:o=>{const e=o.document,n=o.value,u=o.constraint;if(!(u instanceof Mr))throw x.shouldNeverHappen();const b="expanded"in o.params?o.params.expanded:void 0,E="picker"in o.params?o.params.picker:void 0;return new jc(e,{axes:[Ho(n.rawValue.x,u.components[0]),Ho(n.rawValue.y,u.components[1])],expanded:b??!1,invertsY:wd(o.params),maxValue:_d(n.rawValue,u),parser:lr,pickerLayout:E??"popup",value:n,viewProps:o.viewProps})}};class jo extends s{constructor(e){super(e),this.emitter_=new y,this.controller_.valueController.value.emitter.on("change",n=>{this.emitter_.emit("change",{event:new h(this,n.rawValue)})})}get label(){return this.controller_.props.get("label")}set label(e){this.controller_.props.set("label",e)}get options(){return this.controller_.valueController.props.get("options")}set options(e){this.controller_.valueController.props.set("options",e)}get value(){return this.controller_.valueController.value.rawValue}set value(e){this.controller_.valueController.value.rawValue=e}on(e,n){const u=n.bind(this);return this.emitter_.on(e,b=>{u(b.event)}),this}}class Wo extends s{constructor(e){super(e),this.emitter_=new y,this.controller_.valueController.value.emitter.on("change",n=>{this.emitter_.emit("change",{event:new h(this,n.rawValue)})})}get label(){return this.controller_.props.get("label")}set label(e){this.controller_.props.set("label",e)}get maxValue(){return this.controller_.valueController.sliderController.props.get("maxValue")}set maxValue(e){this.controller_.valueController.sliderController.props.set("maxValue",e)}get minValue(){return this.controller_.valueController.sliderController.props.get("minValue")}set minValue(e){this.controller_.valueController.sliderController.props.set("minValue",e)}get value(){return this.controller_.valueController.value.rawValue}set value(e){this.controller_.valueController.value.rawValue=e}on(e,n){const u=n.bind(this);return this.emitter_.on(e,b=>{u(b.event)}),this}}class Ko extends s{constructor(e){super(e),this.emitter_=new y,this.controller_.valueController.value.emitter.on("change",n=>{this.emitter_.emit("change",{event:new h(this,n.rawValue)})})}get label(){return this.controller_.props.get("label")}set label(e){this.controller_.props.set("label",e)}get formatter(){return this.controller_.valueController.props.get("formatter")}set formatter(e){this.controller_.valueController.props.set("formatter",e)}get value(){return this.controller_.valueController.value.rawValue}set value(e){this.controller_.valueController.value.rawValue=e}on(e,n){const u=n.bind(this);return this.emitter_.on(e,b=>{u(b.event)}),this}}const yd=(function(){return{id:"list",type:"blade",accept(o){const e=z,n=W(o,{options:e.required.custom(Pi),value:e.required.raw,view:e.required.constant("list"),label:e.optional.string});return n?{params:n}:null},controller(o){const e=new _r(ao(o.params.options)),n=V(o.params.value,{constraint:e}),u=new wr(o.document,{props:new D({options:e.values.value("options")}),value:n,viewProps:o.viewProps});return new Ht(o.document,{blade:o.blade,props:D.fromObject({label:o.params.label}),valueController:u})},api(o){return!(o.controller instanceof Ht)||!(o.controller.valueController instanceof wr)?null:new jo(o.controller)}}})();function Cd(o){return o.reduce((e,n)=>Object.assign(e,{[n.presetKey]:n.read()}),{})}function Sd(o,e){o.forEach(n=>{const u=e[n.target.presetKey];u!==void 0&&n.writer(n.target,n.reader(u))})}class Pd extends Dt{constructor(e,n){super(e,n)}get element(){return this.controller_.view.element}importPreset(e){Sd(this.controller_.rackController.rack.find($e).map(n=>n.binding),e),this.refresh()}exportPreset(){return Cd(this.controller_.rackController.rack.find($e).map(e=>e.binding.target))}refresh(){this.controller_.rackController.rack.find($e).forEach(e=>{e.binding.read()}),this.controller_.rackController.rack.find(ct).forEach(e=>{e.binding.read()})}}class kd extends Ir{constructor(e,n){super(e,{expanded:n.expanded,blade:n.blade,props:n.props,root:!0,viewProps:n.viewProps})}}const Md={id:"slider",type:"blade",accept(o){const e=z,n=W(o,{max:e.required.number,min:e.required.number,view:e.required.constant("slider"),format:e.optional.function,label:e.optional.string,value:e.optional.number});return n?{params:n}:null},controller(o){var e,n;const u=(e=o.params.value)!==null&&e!==void 0?e:0,b=new Wt({max:o.params.max,min:o.params.min}),E=new ea(o.document,{baseStep:1,parser:lr,sliderProps:new D({maxValue:b.values.value("max"),minValue:b.values.value("min")}),textProps:D.fromObject({draggingScale:Cn(void 0,u),formatter:(n=o.params.format)!==null&&n!==void 0?n:bl}),value:V(u,{constraint:b}),viewProps:o.viewProps});return new Ht(o.document,{blade:o.blade,props:D.fromObject({label:o.params.label}),valueController:E})},api(o){return!(o.controller instanceof Ht)||!(o.controller.valueController instanceof ea)?null:new Wo(o.controller)}},Ed=(function(){return{id:"text",type:"blade",accept(o){const e=z,n=W(o,{parse:e.required.function,value:e.required.raw,view:e.required.constant("text"),format:e.optional.function,label:e.optional.string});return n?{params:n}:null},controller(o){var e;const n=new or(o.document,{parser:o.params.parse,props:D.fromObject({formatter:(e=o.params.format)!==null&&e!==void 0?e:(u=>String(u))}),value:V(o.params.value),viewProps:o.viewProps});return new Ht(o.document,{blade:o.blade,props:D.fromObject({label:o.params.label}),valueController:n})},api(o){return!(o.controller instanceof Ht)||!(o.controller.valueController instanceof or)?null:new Ko(o.controller)}}})();function Dd(o){const e=o.createElement("div");return e.classList.add(M("dfw")()),o.body&&o.body.appendChild(e),e}function Xo(o,e,n){if(o.querySelector(`style[data-tp-style=${e}]`))return;const u=o.createElement("style");u.dataset.tpStyle=e,u.textContent=n,o.head.appendChild(u)}class Ad extends Pd{constructor(e){var n,u;const b=e??{},E=(n=b.document)!==null&&n!==void 0?n:me(),H=vd(),ae=new kd(E,{expanded:b.expanded,blade:Ie(),props:D.fromObject({title:b.title}),viewProps:xe.create()});super(ae,H),this.pool_=H,this.containerElem_=(u=b.container)!==null&&u!==void 0?u:Dd(E),this.containerElem_.appendChild(this.element),this.doc_=E,this.usesDefaultWrapper_=!b.container,this.setUpDefaultPlugins_()}get document(){if(!this.doc_)throw x.alreadyDisposed();return this.doc_}dispose(){const e=this.containerElem_;if(!e)throw x.alreadyDisposed();if(this.usesDefaultWrapper_){const n=e.parentElement;n&&n.removeChild(e)}this.containerElem_=null,this.doc_=null,super.dispose()}registerPlugin(e){("plugin"in e?[e.plugin]:"plugins"in e?e.plugins:[]).forEach(n=>{this.pool_.register(n),this.embedPluginStyle_(n)})}embedPluginStyle_(e){e.css&&Xo(this.document,`plugin-${e.id}`,e.css)}setUpDefaultPlugins_(){Xo(this.document,"default",'.tp-tbiv_b,.tp-coltxtv_ms,.tp-ckbv_i,.tp-rotv_b,.tp-fldv_b,.tp-mllv_i,.tp-sglv_i,.tp-grlv_g,.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw,.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-p2dv_b:hover,.tp-btnv_b:hover,.tp-lstv_s:hover{background-color:var(--btn-bg-h)}.tp-p2dv_b:focus,.tp-btnv_b:focus,.tp-lstv_s:focus{background-color:var(--btn-bg-f)}.tp-p2dv_b:active,.tp-btnv_b:active,.tp-lstv_s:active{background-color:var(--btn-bg-a)}.tp-p2dv_b:disabled,.tp-btnv_b:disabled,.tp-lstv_s:disabled{opacity:.5}.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-txtv_i:hover,.tp-p2dpv_p:hover,.tp-colswv_sw:hover{background-color:var(--in-bg-h)}.tp-txtv_i:focus,.tp-p2dpv_p:focus,.tp-colswv_sw:focus{background-color:var(--in-bg-f)}.tp-txtv_i:active,.tp-p2dpv_p:active,.tp-colswv_sw:active{background-color:var(--in-bg-a)}.tp-txtv_i:disabled,.tp-p2dpv_p:disabled,.tp-colswv_sw:disabled{opacity:.5}.tp-mllv_i,.tp-sglv_i,.tp-grlv_g{background-color:var(--mo-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--mo-fg);height:var(--bld-us);scrollbar-color:currentColor rgba(0,0,0,0);scrollbar-width:thin;width:100%}.tp-mllv_i::-webkit-scrollbar,.tp-sglv_i::-webkit-scrollbar,.tp-grlv_g::-webkit-scrollbar{height:8px;width:8px}.tp-mllv_i::-webkit-scrollbar-corner,.tp-sglv_i::-webkit-scrollbar-corner,.tp-grlv_g::-webkit-scrollbar-corner{background-color:rgba(0,0,0,0)}.tp-mllv_i::-webkit-scrollbar-thumb,.tp-sglv_i::-webkit-scrollbar-thumb,.tp-grlv_g::-webkit-scrollbar-thumb{background-clip:padding-box;background-color:currentColor;border:rgba(0,0,0,0) solid 2px;border-radius:4px}.tp-rotv{--font-family: var(--tp-font-family, Roboto Mono, Source Code Pro, Menlo, Courier, monospace);--bs-br: var(--tp-base-border-radius, 6px);--cnt-h-p: var(--tp-container-horizontal-padding, 4px);--cnt-v-p: var(--tp-container-vertical-padding, 4px);--elm-br: var(--tp-element-border-radius, 2px);--bld-s: var(--tp-blade-spacing, 4px);--bld-us: var(--tp-blade-unit-size, 20px);--bs-bg: var(--tp-base-background-color, hsl(230, 7%, 17%));--bs-sh: var(--tp-base-shadow-color, rgba(0, 0, 0, 0.2));--btn-bg: var(--tp-button-background-color, hsl(230, 7%, 70%));--btn-bg-a: var(--tp-button-background-color-active, #d6d7db);--btn-bg-f: var(--tp-button-background-color-focus, #c8cad0);--btn-bg-h: var(--tp-button-background-color-hover, #bbbcc4);--btn-fg: var(--tp-button-foreground-color, hsl(230, 7%, 17%));--cnt-bg: var(--tp-container-background-color, rgba(187, 188, 196, 0.1));--cnt-bg-a: var(--tp-container-background-color-active, rgba(187, 188, 196, 0.25));--cnt-bg-f: var(--tp-container-background-color-focus, rgba(187, 188, 196, 0.2));--cnt-bg-h: var(--tp-container-background-color-hover, rgba(187, 188, 196, 0.15));--cnt-fg: var(--tp-container-foreground-color, hsl(230, 7%, 75%));--in-bg: var(--tp-input-background-color, rgba(187, 188, 196, 0.1));--in-bg-a: var(--tp-input-background-color-active, rgba(187, 188, 196, 0.25));--in-bg-f: var(--tp-input-background-color-focus, rgba(187, 188, 196, 0.2));--in-bg-h: var(--tp-input-background-color-hover, rgba(187, 188, 196, 0.15));--in-fg: var(--tp-input-foreground-color, hsl(230, 7%, 75%));--lbl-fg: var(--tp-label-foreground-color, rgba(187, 188, 196, 0.7));--mo-bg: var(--tp-monitor-background-color, rgba(0, 0, 0, 0.2));--mo-fg: var(--tp-monitor-foreground-color, rgba(187, 188, 196, 0.7));--grv-fg: var(--tp-groove-foreground-color, rgba(187, 188, 196, 0.1))}.tp-rotv_c>.tp-cntv.tp-v-lst,.tp-tabv_c .tp-brkv>.tp-cntv.tp-v-lst,.tp-fldv_c>.tp-cntv.tp-v-lst{margin-bottom:calc(-1*var(--cnt-v-p))}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_c{border-bottom-left-radius:0}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_b{border-bottom-left-radius:0}.tp-rotv_c>*:not(.tp-v-fst),.tp-tabv_c .tp-brkv>*:not(.tp-v-fst),.tp-fldv_c>*:not(.tp-v-fst){margin-top:var(--bld-s)}.tp-rotv_c>.tp-sprv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-fst),.tp-fldv_c>.tp-sprv:not(.tp-v-fst),.tp-rotv_c>.tp-cntv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-fst),.tp-fldv_c>.tp-cntv:not(.tp-v-fst){margin-top:var(--cnt-v-p)}.tp-rotv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-sprv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-cntv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-cntv+*:not(.tp-v-hidden){margin-top:var(--cnt-v-p)}.tp-rotv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-fldv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-rotv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-fldv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv{margin-top:0}.tp-tabv_c .tp-brkv>.tp-cntv,.tp-fldv_c>.tp-cntv{margin-left:4px}.tp-tabv_c .tp-brkv>.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-fldv>.tp-fldv_b{border-top-left-radius:var(--elm-br);border-bottom-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv>.tp-fldv.tp-fldv-expanded>.tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b{border-bottom-left-radius:0}.tp-tabv_c .tp-brkv .tp-fldv>.tp-fldv_c,.tp-fldv_c .tp-fldv>.tp-fldv_c{border-bottom-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv>.tp-cntv+.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-cntv+.tp-fldv>.tp-fldv_b{border-top-left-radius:0}.tp-tabv_c .tp-brkv>.tp-cntv+.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-cntv+.tp-tabv>.tp-tabv_t{border-top-left-radius:0}.tp-tabv_c .tp-brkv>.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-tabv>.tp-tabv_t{border-top-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv .tp-tabv>.tp-tabv_c,.tp-fldv_c .tp-tabv>.tp-tabv_c{border-bottom-left-radius:var(--elm-br)}.tp-rotv_b,.tp-fldv_b{background-color:var(--cnt-bg);color:var(--cnt-fg);cursor:pointer;display:block;height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);overflow:hidden;padding-left:var(--cnt-h-p);padding-right:calc(4px + var(--bld-us) + var(--cnt-h-p));position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%;transition:border-radius .2s ease-in-out .2s}.tp-rotv_b:hover,.tp-fldv_b:hover{background-color:var(--cnt-bg-h)}.tp-rotv_b:focus,.tp-fldv_b:focus{background-color:var(--cnt-bg-f)}.tp-rotv_b:active,.tp-fldv_b:active{background-color:var(--cnt-bg-a)}.tp-rotv_b:disabled,.tp-fldv_b:disabled{opacity:.5}.tp-rotv_m,.tp-fldv_m{background:linear-gradient(to left, var(--cnt-fg), var(--cnt-fg) 2px, transparent 2px, transparent 4px, var(--cnt-fg) 4px);border-radius:2px;bottom:0;content:"";display:block;height:6px;right:calc(var(--cnt-h-p) + (var(--bld-us) + 4px - 6px)/2 - 2px);margin:auto;opacity:.5;position:absolute;top:0;transform:rotate(90deg);transition:transform .2s ease-in-out;width:6px}.tp-rotv.tp-rotv-expanded .tp-rotv_m,.tp-fldv.tp-fldv-expanded>.tp-fldv_b>.tp-fldv_m{transform:none}.tp-rotv_c,.tp-fldv_c{box-sizing:border-box;height:0;opacity:0;overflow:hidden;padding-bottom:0;padding-top:0;position:relative;transition:height .2s ease-in-out,opacity .2s linear,padding .2s ease-in-out}.tp-rotv.tp-rotv-cpl:not(.tp-rotv-expanded) .tp-rotv_c,.tp-fldv.tp-fldv-cpl:not(.tp-fldv-expanded)>.tp-fldv_c{display:none}.tp-rotv.tp-rotv-expanded .tp-rotv_c,.tp-fldv.tp-fldv-expanded>.tp-fldv_c{opacity:1;padding-bottom:var(--cnt-v-p);padding-top:var(--cnt-v-p);transform:none;overflow:visible;transition:height .2s ease-in-out,opacity .2s linear .2s,padding .2s ease-in-out}.tp-lstv,.tp-coltxtv_m{position:relative}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m,.tp-coltxtv_mm{bottom:0;margin:auto;pointer-events:none;position:absolute;right:2px;top:0}.tp-lstv_m svg,.tp-coltxtv_mm svg{bottom:0;height:16px;margin:auto;position:absolute;right:0;top:0;width:16px}.tp-lstv_m svg path,.tp-coltxtv_mm svg path{fill:currentColor}.tp-pndtxtv,.tp-coltxtv_w{display:flex}.tp-pndtxtv_a,.tp-coltxtv_c{width:100%}.tp-pndtxtv_a+.tp-pndtxtv_a,.tp-coltxtv_c+.tp-pndtxtv_a,.tp-pndtxtv_a+.tp-coltxtv_c,.tp-coltxtv_c+.tp-coltxtv_c{margin-left:2px}.tp-btnv_b{width:100%}.tp-btnv_t{text-align:center}.tp-ckbv_l{display:block;position:relative}.tp-ckbv_i{left:0;opacity:0;position:absolute;top:0}.tp-ckbv_w{background-color:var(--in-bg);border-radius:var(--elm-br);cursor:pointer;display:block;height:var(--bld-us);position:relative;width:var(--bld-us)}.tp-ckbv_w svg{bottom:0;display:block;height:16px;left:0;margin:auto;opacity:0;position:absolute;right:0;top:0;width:16px}.tp-ckbv_w svg path{fill:none;stroke:var(--in-fg);stroke-width:2}.tp-ckbv_i:hover+.tp-ckbv_w{background-color:var(--in-bg-h)}.tp-ckbv_i:focus+.tp-ckbv_w{background-color:var(--in-bg-f)}.tp-ckbv_i:active+.tp-ckbv_w{background-color:var(--in-bg-a)}.tp-ckbv_i:checked+.tp-ckbv_w svg{opacity:1}.tp-ckbv.tp-v-disabled .tp-ckbv_w{opacity:.5}.tp-colv{position:relative}.tp-colv_h{display:flex}.tp-colv_s{flex-grow:0;flex-shrink:0;width:var(--bld-us)}.tp-colv_t{flex:1;margin-left:4px}.tp-colv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-colv.tp-colv-expanded.tp-colv-cpl .tp-colv_p{overflow:visible}.tp-colv.tp-colv-expanded .tp-colv_p{margin-top:var(--bld-s);opacity:1}.tp-colv .tp-popv{left:calc(-1*var(--cnt-h-p));right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-colpv_h,.tp-colpv_ap{margin-left:6px;margin-right:6px}.tp-colpv_h{margin-top:var(--bld-s)}.tp-colpv_rgb{display:flex;margin-top:var(--bld-s);width:100%}.tp-colpv_a{display:flex;margin-top:var(--cnt-v-p);padding-top:calc(var(--cnt-v-p) + 2px);position:relative}.tp-colpv_a::before{background-color:var(--grv-fg);content:"";height:2px;left:calc(-1*var(--cnt-h-p));position:absolute;right:calc(-1*var(--cnt-h-p));top:0}.tp-colpv.tp-v-disabled .tp-colpv_a::before{opacity:.5}.tp-colpv_ap{align-items:center;display:flex;flex:3}.tp-colpv_at{flex:1;margin-left:4px}.tp-svpv{border-radius:var(--elm-br);outline:none;overflow:hidden;position:relative}.tp-svpv.tp-v-disabled{opacity:.5}.tp-svpv_c{cursor:crosshair;display:block;height:calc(var(--bld-us)*4);width:100%}.tp-svpv_m{border-radius:100%;border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;filter:drop-shadow(0 0 1px rgba(0, 0, 0, 0.3));height:12px;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;width:12px}.tp-svpv:focus .tp-svpv_m{border-color:#fff}.tp-hplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative}.tp-hplv.tp-v-disabled{opacity:.5}.tp-hplv_c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAABCAYAAABubagXAAAAQ0lEQVQoU2P8z8Dwn0GCgQEDi2OK/RBgYHjBgIpfovFh8j8YBIgzFGQxuqEgPhaDOT5gOhPkdCxOZeBg+IDFZZiGAgCaSSMYtcRHLgAAAABJRU5ErkJggg==);background-position:left top;background-repeat:no-repeat;background-size:100% 100%;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;position:absolute;top:50%;width:100%}.tp-hplv_m{border-radius:var(--elm-br);border:rgba(255,255,255,.75) solid 2px;box-shadow:0 0 2px rgba(0,0,0,.1);box-sizing:border-box;height:12px;left:50%;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;top:50%;width:12px}.tp-hplv:focus .tp-hplv_m{border-color:#fff}.tp-aplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative;width:100%}.tp-aplv.tp-v-disabled{opacity:.5}.tp-aplv_b{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:4px 4px;background-position:0 0,2px 2px;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;overflow:hidden;position:absolute;top:50%;width:100%}.tp-aplv_c{bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv_m{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:12px 12px;background-position:0 0,6px 6px;border-radius:var(--elm-br);box-shadow:0 0 2px rgba(0,0,0,.1);height:12px;left:50%;margin-left:-6px;margin-top:-6px;overflow:hidden;pointer-events:none;position:absolute;top:50%;width:12px}.tp-aplv_p{border-radius:var(--elm-br);border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv:focus .tp-aplv_p{border-color:#fff}.tp-colswv{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:10px 10px;background-position:0 0,5px 5px;border-radius:var(--elm-br);overflow:hidden}.tp-colswv.tp-v-disabled{opacity:.5}.tp-colswv_sw{border-radius:0}.tp-colswv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;cursor:pointer;display:block;height:var(--bld-us);left:0;margin:0;outline:none;padding:0;position:absolute;top:0;width:var(--bld-us)}.tp-colswv_b:focus::after{border:rgba(255,255,255,.75) solid 2px;border-radius:var(--elm-br);bottom:0;content:"";display:block;left:0;position:absolute;right:0;top:0}.tp-coltxtv{display:flex;width:100%}.tp-coltxtv_m{margin-right:4px}.tp-coltxtv_ms{border-radius:var(--elm-br);color:var(--lbl-fg);cursor:pointer;height:var(--bld-us);line-height:var(--bld-us);padding:0 18px 0 4px}.tp-coltxtv_ms:hover{background-color:var(--in-bg-h)}.tp-coltxtv_ms:focus{background-color:var(--in-bg-f)}.tp-coltxtv_ms:active{background-color:var(--in-bg-a)}.tp-coltxtv_mm{color:var(--lbl-fg)}.tp-coltxtv.tp-v-disabled .tp-coltxtv_mm{opacity:.5}.tp-coltxtv_w{flex:1}.tp-dfwv{position:absolute;top:8px;right:8px;width:256px}.tp-fldv{position:relative}.tp-fldv.tp-fldv-not .tp-fldv_b{display:none}.tp-fldv_t{padding-left:4px}.tp-fldv_b:disabled .tp-fldv_m{display:none}.tp-fldv_c{padding-left:4px}.tp-fldv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--bld-us) + 4px);width:var(--bs-br)}.tp-fldv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-fldv_b:hover+.tp-fldv_i{color:var(--cnt-bg-h)}.tp-fldv_b:focus+.tp-fldv_i{color:var(--cnt-bg-f)}.tp-fldv_b:active+.tp-fldv_i{color:var(--cnt-bg-a)}.tp-fldv.tp-v-disabled>.tp-fldv_i{opacity:.5}.tp-grlv{position:relative}.tp-grlv_g{display:block;height:calc(var(--bld-us)*3)}.tp-grlv_g polyline{fill:none;stroke:var(--mo-fg);stroke-linejoin:round}.tp-grlv_t{margin-top:-4px;transition:left .05s,top .05s;visibility:hidden}.tp-grlv_t.tp-grlv_t-a{visibility:visible}.tp-grlv_t.tp-grlv_t-in{transition:none}.tp-grlv.tp-v-disabled .tp-grlv_g{opacity:.5}.tp-grlv .tp-ttv{background-color:var(--mo-fg)}.tp-grlv .tp-ttv::before{border-top-color:var(--mo-fg)}.tp-lblv{align-items:center;display:flex;line-height:1.3;padding-left:var(--cnt-h-p);padding-right:var(--cnt-h-p)}.tp-lblv.tp-lblv-nol{display:block}.tp-lblv_l{color:var(--lbl-fg);flex:1;-webkit-hyphens:auto;hyphens:auto;overflow:hidden;padding-left:4px;padding-right:16px}.tp-lblv.tp-v-disabled .tp-lblv_l{opacity:.5}.tp-lblv.tp-lblv-nol .tp-lblv_l{display:none}.tp-lblv_v{align-self:flex-start;flex-grow:0;flex-shrink:0;width:160px}.tp-lblv.tp-lblv-nol .tp-lblv_v{width:100%}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m{color:var(--btn-fg)}.tp-sglv_i{padding:0 4px}.tp-sglv.tp-v-disabled .tp-sglv_i{opacity:.5}.tp-mllv_i{display:block;height:calc(var(--bld-us)*3);line-height:var(--bld-us);padding:0 4px;resize:none;white-space:pre}.tp-mllv.tp-v-disabled .tp-mllv_i{opacity:.5}.tp-p2dv{position:relative}.tp-p2dv_h{display:flex}.tp-p2dv_b{height:var(--bld-us);margin-right:4px;position:relative;width:var(--bld-us)}.tp-p2dv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-p2dv_b svg path{stroke:currentColor;stroke-width:2}.tp-p2dv_b svg circle{fill:currentColor}.tp-p2dv_t{flex:1}.tp-p2dv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-p2dv.tp-p2dv-expanded .tp-p2dv_p{margin-top:var(--bld-s);opacity:1}.tp-p2dv .tp-popv{left:calc(-1*var(--cnt-h-p));right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-p2dpv{padding-left:calc(var(--bld-us) + 4px)}.tp-p2dpv_p{cursor:crosshair;height:0;overflow:hidden;padding-bottom:100%;position:relative}.tp-p2dpv.tp-v-disabled .tp-p2dpv_p{opacity:.5}.tp-p2dpv_g{display:block;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.tp-p2dpv_ax{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_l{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_m{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;position:absolute;width:4px}.tp-p2dpv_p:focus .tp-p2dpv_m{background-color:var(--in-fg);border-width:0}.tp-popv{background-color:var(--bs-bg);border-radius:6px;box-shadow:0 2px 4px var(--bs-sh);display:none;max-width:168px;padding:var(--cnt-v-p) var(--cnt-h-p);position:absolute;visibility:hidden;z-index:1000}.tp-popv.tp-popv-v{display:block;visibility:visible}.tp-sprv_r{background-color:var(--grv-fg);border-width:0;display:block;height:2px;margin:0;width:100%}.tp-sprv.tp-v-disabled .tp-sprv_r{opacity:.5}.tp-sldv.tp-v-disabled{opacity:.5}.tp-sldv_t{box-sizing:border-box;cursor:pointer;height:var(--bld-us);margin:0 6px;outline:none;position:relative}.tp-sldv_t::before{background-color:var(--in-bg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin:auto;position:absolute;right:0;top:0}.tp-sldv_k{height:100%;left:0;position:absolute;top:0}.tp-sldv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin-bottom:auto;margin-top:auto;position:absolute;right:0;top:0}.tp-sldv_k::after{background-color:var(--btn-bg);border-radius:var(--elm-br);bottom:0;content:"";display:block;height:12px;margin-bottom:auto;margin-top:auto;position:absolute;right:-6px;top:0;width:12px}.tp-sldv_t:hover .tp-sldv_k::after{background-color:var(--btn-bg-h)}.tp-sldv_t:focus .tp-sldv_k::after{background-color:var(--btn-bg-f)}.tp-sldv_t:active .tp-sldv_k::after{background-color:var(--btn-bg-a)}.tp-sldtxtv{display:flex}.tp-sldtxtv_s{flex:2}.tp-sldtxtv_t{flex:1;margin-left:4px}.tp-tabv{position:relative}.tp-tabv_t{align-items:flex-end;color:var(--cnt-bg);display:flex;overflow:hidden;position:relative}.tp-tabv_t:hover{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus){color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active){color:var(--cnt-bg-a)}.tp-tabv_t::before{background-color:currentColor;bottom:0;content:"";height:2px;left:0;pointer-events:none;position:absolute;right:0}.tp-tabv.tp-v-disabled .tp-tabv_t::before{opacity:.5}.tp-tabv.tp-tabv-nop .tp-tabv_t{height:calc(var(--bld-us) + 4px);position:relative}.tp-tabv.tp-tabv-nop .tp-tabv_t::before{background-color:var(--cnt-bg);bottom:0;content:"";height:2px;left:0;position:absolute;right:0}.tp-tabv_c{padding-bottom:var(--cnt-v-p);padding-left:4px;padding-top:var(--cnt-v-p)}.tp-tabv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--bld-us) + 4px);width:var(--bs-br)}.tp-tabv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-tabv_t:hover+.tp-tabv_i{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus)+.tp-tabv_i{color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active)+.tp-tabv_i{color:var(--cnt-bg-a)}.tp-tabv.tp-v-disabled>.tp-tabv_i{opacity:.5}.tp-tbiv{flex:1;min-width:0;position:relative}.tp-tbiv+.tp-tbiv{margin-left:2px}.tp-tbiv+.tp-tbiv.tp-v-disabled::before{opacity:.5}.tp-tbiv_b{display:block;padding-left:calc(var(--cnt-h-p) + 4px);padding-right:calc(var(--cnt-h-p) + 4px);position:relative;width:100%}.tp-tbiv_b:disabled{opacity:.5}.tp-tbiv_b::before{background-color:var(--cnt-bg);bottom:2px;content:"";left:0;pointer-events:none;position:absolute;right:0;top:0}.tp-tbiv_b:hover::before{background-color:var(--cnt-bg-h)}.tp-tbiv_b:focus::before{background-color:var(--cnt-bg-f)}.tp-tbiv_b:active::before{background-color:var(--cnt-bg-a)}.tp-tbiv_t{color:var(--cnt-fg);height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);opacity:.5;overflow:hidden;text-overflow:ellipsis}.tp-tbiv.tp-tbiv-sel .tp-tbiv_t{opacity:1}.tp-txtv{position:relative}.tp-txtv_i{padding:0 4px}.tp-txtv.tp-txtv-fst .tp-txtv_i{border-bottom-right-radius:0;border-top-right-radius:0}.tp-txtv.tp-txtv-mid .tp-txtv_i{border-radius:0}.tp-txtv.tp-txtv-lst .tp-txtv_i{border-bottom-left-radius:0;border-top-left-radius:0}.tp-txtv.tp-txtv-num .tp-txtv_i{text-align:right}.tp-txtv.tp-txtv-drg .tp-txtv_i{opacity:.3}.tp-txtv_k{cursor:pointer;height:100%;left:-3px;position:absolute;top:0;width:12px}.tp-txtv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";height:calc(var(--bld-us) - 4px);left:50%;margin-bottom:auto;margin-left:-1px;margin-top:auto;opacity:.1;position:absolute;top:0;transition:border-radius .1s,height .1s,transform .1s,width .1s;width:2px}.tp-txtv_k:hover::before,.tp-txtv.tp-txtv-drg .tp-txtv_k::before{opacity:1}.tp-txtv.tp-txtv-drg .tp-txtv_k::before{border-radius:50%;height:4px;transform:translateX(-1px);width:4px}.tp-txtv_g{bottom:0;display:block;height:8px;left:50%;margin:auto;overflow:visible;pointer-events:none;position:absolute;top:0;visibility:hidden;width:100%}.tp-txtv.tp-txtv-drg .tp-txtv_g{visibility:visible}.tp-txtv_gb{fill:none;stroke:var(--in-fg);stroke-dasharray:1}.tp-txtv_gh{fill:none;stroke:var(--in-fg)}.tp-txtv .tp-ttv{margin-left:6px;visibility:hidden}.tp-txtv.tp-txtv-drg .tp-ttv{visibility:visible}.tp-ttv{background-color:var(--in-fg);border-radius:var(--elm-br);color:var(--bs-bg);padding:2px 4px;pointer-events:none;position:absolute;transform:translate(-50%, -100%)}.tp-ttv::before{border-color:var(--in-fg) rgba(0,0,0,0) rgba(0,0,0,0) rgba(0,0,0,0);border-style:solid;border-width:2px;box-sizing:border-box;content:"";font-size:.9em;height:4px;left:50%;margin-left:-2px;position:absolute;top:100%;width:4px}.tp-rotv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);font-family:var(--font-family);font-size:11px;font-weight:500;line-height:1;text-align:left}.tp-rotv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br);border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br);padding-left:calc(4px + var(--bld-us) + var(--cnt-h-p));text-align:center}.tp-rotv.tp-rotv-expanded .tp-rotv_b{border-bottom-left-radius:0;border-bottom-right-radius:0}.tp-rotv.tp-rotv-not .tp-rotv_b{display:none}.tp-rotv_b:disabled .tp-rotv_m{display:none}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c .tp-fldv.tp-v-vlst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst{margin-top:calc(-1*var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst>.tp-fldv_b{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst{margin-top:calc(-1*var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst>.tp-tabv_t{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-v-disabled,.tp-rotv .tp-v-disabled{pointer-events:none}.tp-rotv.tp-v-hidden,.tp-rotv .tp-v-hidden{display:none}'),this.pool_.getAll().forEach(e=>{this.embedPluginStyle_(e)}),this.registerPlugin({plugins:[Md,yd,un,Ed]})}}const Td=new r("3.1.10");a.BladeApi=s,a.ButtonApi=P,a.FolderApi=Dt,a.InputBindingApi=ut,a.ListApi=jo,a.MonitorBindingApi=rt,a.Pane=Ad,a.SeparatorApi=vi,a.SliderApi=Wo,a.TabApi=On,a.TabPageApi=cn,a.TextApi=Ko,a.TpChangeEvent=h,a.VERSION=Td,Object.defineProperty(a,"__esModule",{value:!0})}))})),Ah=Dh();function Th(){var i=Object.create(null);function t(a,r){var s=a.id,d=a.name,h=a.dependencies;h===void 0&&(h=[]);var c=a.init;c===void 0&&(c=function(){});var f=a.getTransferables;if(f===void 0&&(f=null),!i[s])try{h=h.map(function(v){return v&&v.isWorkerModule&&(t(v,function(g){if(g instanceof Error)throw g}),v=i[v.id].value),v}),c=p("<"+d+">.init",c),f&&(f=p("<"+d+">.getTransferables",f));var m=null;typeof c=="function"?m=c.apply(void 0,h):console.error("worker module init function failed to rehydrate"),i[s]={id:s,value:m,getTransferables:f},r(m)}catch(v){v&&v.noLog||console.error(v),r(v)}}function l(a,r){var s,d=a.id,h=a.args;(!i[d]||typeof i[d].value!="function")&&r(new Error("Worker module "+d+": not found or its 'init' did not return a function"));try{var c=(s=i[d]).value.apply(s,h);c&&typeof c.then=="function"?c.then(f,function(m){return r(m instanceof Error?m:new Error(""+m))}):f(c)}catch(m){r(m)}function f(m){try{var v=i[d].getTransferables&&i[d].getTransferables(m);(!v||!Array.isArray(v)||!v.length)&&(v=void 0),r(m,v)}catch(g){console.error(g),r(g)}}}function p(a,r){var s=void 0;self.troikaDefine=function(h){return s=h};var d=URL.createObjectURL(new Blob(["/** "+a.replace(/\*/g,"")+` **/

troikaDefine(
`+r+`
)`],{type:"application/javascript"}));try{importScripts(d)}catch(h){console.error(h)}return URL.revokeObjectURL(d),delete self.troikaDefine,s}self.addEventListener("message",function(a){var r=a.data,s=r.messageId,d=r.action,h=r.data;try{d==="registerModule"&&t(h,function(c){c instanceof Error?postMessage({messageId:s,success:!1,error:c.message}):postMessage({messageId:s,success:!0,result:{isCallable:typeof c=="function"}})}),d==="callModule"&&l(h,function(c,f){c instanceof Error?postMessage({messageId:s,success:!1,error:c.message}):postMessage({messageId:s,success:!0,result:c},f||void 0)})}catch(c){postMessage({messageId:s,success:!1,error:c.stack})}})}function Uh(i){var t=function(){for(var l=[],p=arguments.length;p--;)l[p]=arguments[p];return t._getInitResult().then(function(a){if(typeof a=="function")return a.apply(void 0,l);throw new Error("Worker module function was called but `init` did not return a callable function")})};return t._getInitResult=function(){var l=i.dependencies,p=i.init;l=Array.isArray(l)?l.map(function(r){return r&&(r=r.onMainThread||r,r._getInitResult&&(r=r._getInitResult())),r}):[];var a=Promise.all(l).then(function(r){return p.apply(null,r)});return t._getInitResult=function(){return a},a},t}var $s=function(){var i=!1;if(typeof window<"u"&&typeof window.document<"u")try{new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"}))).terminate(),i=!0}catch(t){console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+t.message+"]")}return $s=function(){return i},i},Lh=0,Ih=0,ka=!1,ii=Object.create(null),ai=Object.create(null),Ia=Object.create(null);function Un(i){if((!i||typeof i.init!="function")&&!ka)throw new Error("requires `options.init` function");var t=i.dependencies,l=i.init,p=i.getTransferables,a=i.workerId,r=Uh(i);a==null&&(a="#default");var s="workerModule"+ ++Lh,d=i.name||s,h=null;t=t&&t.map(function(f){return typeof f=="function"&&!f.workerModuleData&&(ka=!0,f=Un({workerId:a,name:"<"+d+"> function dependency: "+f.name,init:`function(){return (
`+Fi(f)+`
)}`}),ka=!1),f&&f.workerModuleData&&(f=f.workerModuleData),f});function c(){for(var f=[],m=arguments.length;m--;)f[m]=arguments[m];if(!$s())return r.apply(void 0,f);if(!h){h=cs(a,"registerModule",c.workerModuleData);var v=function(){h=null,ai[a].delete(v)};(ai[a]||(ai[a]=new Set)).add(v)}return h.then(function(g){if(g.isCallable)return cs(a,"callModule",{id:s,args:f});throw new Error("Worker module function was called but `init` did not return a callable function")})}return c.workerModuleData={isWorkerModule:!0,id:s,name:d,dependencies:t,init:Fi(l),getTransferables:p&&Fi(p)},c.onMainThread=r,c}function Fh(i){ai[i]&&ai[i].forEach(function(t){t()}),ii[i]&&(ii[i].terminate(),delete ii[i])}function Fi(i){var t=i.toString();return!/^function/.test(t)&&/^\w+\s*\(/.test(t)&&(t="function "+t),t}function Rh(i){var t=ii[i];if(!t){var l=Fi(Th);t=ii[i]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+i.replace(/\*/g,"")+` **/

;(`+l+")()"],{type:"application/javascript"}))),t.onmessage=function(p){var a=p.data,r=a.messageId,s=Ia[r];if(!s)throw new Error("WorkerModule response with empty or unknown messageId");delete Ia[r],s(a)}}return t}function cs(i,t,l){return new Promise(function(p,a){var r=++Ih;Ia[r]=function(s){s.success?p(s.result):a(new Error("Error in worker "+t+" call: "+s.error))},Rh(i).postMessage({messageId:r,action:t,data:l})})}function el(){return(function(i){function t(X,V,D,B,q,j,N,Y){var z=1-N;Y.x=z*z*X+2*z*N*D+N*N*q,Y.y=z*z*V+2*z*N*B+N*N*j}function l(X,V,D,B,q,j,N,Y,z,W){var ne=1-z;W.x=ne*ne*ne*X+3*ne*ne*z*D+3*ne*z*z*q+z*z*z*N,W.y=ne*ne*ne*V+3*ne*ne*z*B+3*ne*z*z*j+z*z*z*Y}function p(X,V){for(var D=/([MLQCZ])([^MLQCZ]*)/g,B,q,j,N,Y;B=D.exec(X);){var z=B[2].replace(/^\s*|\s*$/g,"").split(/[,\s]+/).map(function(W){return parseFloat(W)});switch(B[1]){case"M":N=q=z[0],Y=j=z[1];break;case"L":(z[0]!==N||z[1]!==Y)&&V("L",N,Y,N=z[0],Y=z[1]);break;case"Q":V("Q",N,Y,N=z[2],Y=z[3],z[0],z[1]);break;case"C":V("C",N,Y,N=z[4],Y=z[5],z[0],z[1],z[2],z[3]);break;case"Z":(N!==q||Y!==j)&&V("L",N,Y,q,j)}}}function a(X,V,D){D===void 0&&(D=16);var B={x:0,y:0};p(X,function(q,j,N,Y,z,W,ne,fe,le){switch(q){case"L":V(j,N,Y,z);break;case"Q":for(var J=j,_e=N,xe=1;xe<D;xe++)t(j,N,W,ne,Y,z,xe/(D-1),B),V(J,_e,B.x,B.y),J=B.x,_e=B.y;break;case"C":for(var oe=j,pe=N,ue=1;ue<D;ue++)l(j,N,W,ne,fe,le,Y,z,ue/(D-1),B),V(oe,pe,B.x,B.y),oe=B.x,pe=B.y}})}var r="precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",s="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}",d=new WeakMap,h={premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1,depth:!1};function c(X,V){var D=X.getContext?X.getContext("webgl",h):X,B=d.get(D);if(!B){let ne=function(oe){var pe=j[oe];if(!pe&&(pe=j[oe]=D.getExtension(oe),!pe))throw new Error(oe+" not supported");return pe},fe=function(oe,pe){var ue=D.createShader(pe);return D.shaderSource(ue,oe),D.compileShader(ue),ue},le=function(oe,pe,ue,te){if(!N[oe]){var de={},ve={},ie=D.createProgram();D.attachShader(ie,fe(pe,D.VERTEX_SHADER)),D.attachShader(ie,fe(ue,D.FRAGMENT_SHADER)),D.linkProgram(ie),N[oe]={program:ie,transaction:function(ce){D.useProgram(ie),ce({setUniform:function(he,Pe){for(var Oe=[],se=arguments.length-2;se-- >0;)Oe[se]=arguments[se+2];var Se=ve[Pe]||(ve[Pe]=D.getUniformLocation(ie,Pe));D["uniform"+he].apply(D,[Se].concat(Oe))},setAttribute:function(he,Pe,Oe,se,Se){var ye=de[he];ye||(ye=de[he]={buf:D.createBuffer(),loc:D.getAttribLocation(ie,he),data:null}),D.bindBuffer(D.ARRAY_BUFFER,ye.buf),D.vertexAttribPointer(ye.loc,Pe,D.FLOAT,!1,0,0),D.enableVertexAttribArray(ye.loc),q?D.vertexAttribDivisor(ye.loc,se):ne("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(ye.loc,se),Se!==ye.data&&(D.bufferData(D.ARRAY_BUFFER,Se,Oe),ye.data=Se)}})}}}N[oe].transaction(te)},J=function(oe,pe){z++;try{D.activeTexture(D.TEXTURE0+z);var ue=Y[oe];ue||(ue=Y[oe]=D.createTexture(),D.bindTexture(D.TEXTURE_2D,ue),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_MIN_FILTER,D.NEAREST),D.texParameteri(D.TEXTURE_2D,D.TEXTURE_MAG_FILTER,D.NEAREST)),D.bindTexture(D.TEXTURE_2D,ue),pe(ue,z)}finally{z--}},_e=function(oe,pe,ue){var te=D.createFramebuffer();W.push(te),D.bindFramebuffer(D.FRAMEBUFFER,te),D.activeTexture(D.TEXTURE0+pe),D.bindTexture(D.TEXTURE_2D,oe),D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,oe,0);try{ue(te)}finally{D.deleteFramebuffer(te),D.bindFramebuffer(D.FRAMEBUFFER,W[--W.length-1]||null)}},xe=function(){j={},N={},Y={},z=-1,W.length=0};var q=typeof WebGL2RenderingContext<"u"&&D instanceof WebGL2RenderingContext,j={},N={},Y={},z=-1,W=[];D.canvas.addEventListener("webglcontextlost",function(oe){xe(),oe.preventDefault()},!1),d.set(D,B={gl:D,isWebGL2:q,getExtension:ne,withProgram:le,withTexture:J,withTextureFramebuffer:_e,handleContextLoss:xe})}V(B)}function f(X,V,D,B,q,j,N,Y){N===void 0&&(N=15),Y===void 0&&(Y=null),c(X,function(z){var W=z.gl,ne=z.withProgram;(0,z.withTexture)("copy",function(fe,le){W.texImage2D(W.TEXTURE_2D,0,W.RGBA,q,j,0,W.RGBA,W.UNSIGNED_BYTE,V),ne("copy",r,s,function(J){var _e=J.setUniform;(0,J.setAttribute)("aUV",2,W.STATIC_DRAW,0,new Float32Array([0,0,2,0,0,2])),_e("1i","image",le),W.bindFramebuffer(W.FRAMEBUFFER,Y||null),W.disable(W.BLEND),W.colorMask(N&8,N&4,N&2,N&1),W.viewport(D,B,q,j),W.scissor(D,B,q,j),W.drawArrays(W.TRIANGLES,0,3)})})})}function m(X,V,D){var B=X.width,q=X.height;c(X,function(j){var N=j.gl,Y=new Uint8Array(B*q*4);N.readPixels(0,0,B,q,N.RGBA,N.UNSIGNED_BYTE,Y),X.width=V,X.height=D,f(N,Y,0,0,B,q)})}var v=Object.freeze({__proto__:null,withWebGLContext:c,renderImageData:f,resizeWebGLCanvasWithoutClearing:m});function g(X,V,D,B,q,j){j===void 0&&(j=1);var N=new Uint8Array(X*V),Y=B[2]-B[0],z=B[3]-B[1],W=[];a(D,function(oe,pe,ue,te){W.push({x1:oe,y1:pe,x2:ue,y2:te,minX:Math.min(oe,ue),minY:Math.min(pe,te),maxX:Math.max(oe,ue),maxY:Math.max(pe,te)})}),W.sort(function(oe,pe){return oe.maxX-pe.maxX});for(var ne=0;ne<X;ne++)for(var fe=0;fe<V;fe++){var le=_e(B[0]+Y*(ne+.5)/X,B[1]+z*(fe+.5)/V),J=Math.pow(1-Math.abs(le)/q,j)/2;le<0&&(J=1-J),J=Math.max(0,Math.min(255,Math.round(J*255))),N[fe*X+ne]=J}return N;function _e(oe,pe){for(var ue=1/0,te=1/0,de=W.length;de--;){var ve=W[de];if(ve.maxX+te<=oe)break;if(oe+te>ve.minX&&pe-te<ve.maxY&&pe+te>ve.minY){var ie=C(oe,pe,ve.x1,ve.y1,ve.x2,ve.y2);ie<ue&&(ue=ie,te=Math.sqrt(ue))}}return xe(oe,pe)&&(te=-te),te}function xe(oe,pe){for(var ue=0,te=W.length;te--;){var de=W[te];if(de.maxX<=oe)break;de.y1>pe!=de.y2>pe&&oe<(de.x2-de.x1)*(pe-de.y1)/(de.y2-de.y1)+de.x1&&(ue+=de.y1<de.y2?1:-1)}return ue!==0}}function _(X,V,D,B,q,j,N,Y,z,W){j===void 0&&(j=1),Y===void 0&&(Y=0),z===void 0&&(z=0),W===void 0&&(W=0),w(X,V,D,B,q,j,N,null,Y,z,W)}function w(X,V,D,B,q,j,N,Y,z,W,ne){j===void 0&&(j=1),z===void 0&&(z=0),W===void 0&&(W=0),ne===void 0&&(ne=0);for(var fe=g(X,V,D,B,q,j),le=new Uint8Array(fe.length*4),J=0;J<fe.length;J++)le[J*4+ne]=fe[J];f(N,le,z,W,X,V,1<<3-ne,Y)}function C(X,V,D,B,q,j){var N=q-D,Y=j-B,z=N*N+Y*Y,W=z?Math.max(0,Math.min(1,((X-D)*N+(V-B)*Y)/z)):0,ne=X-(D+W*N),fe=V-(B+W*Y);return ne*ne+fe*fe}var x=Object.freeze({__proto__:null,generate:g,generateIntoCanvas:_,generateIntoFramebuffer:w}),k="precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",P="precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}",y="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}",S=new Float32Array([0,0,2,0,0,2]),M=null,A=!1,L={},F=new WeakMap;function U(X){if(!A&&!O(X))throw new Error("WebGL generation not supported")}function ee(X,V,D,B,q,j,N){if(j===void 0&&(j=1),N===void 0&&(N=null),!N&&(N=M,!N)){var Y=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1):typeof document<"u"?document.createElement("canvas"):null;if(!Y)throw new Error("OffscreenCanvas or DOM canvas not supported");N=M=Y.getContext("webgl",{depth:!1})}U(N);var z=new Uint8Array(X*V*4);c(N,function(le){var J=le.gl,_e=le.withTexture,xe=le.withTextureFramebuffer;_e("readable",function(oe,pe){J.texImage2D(J.TEXTURE_2D,0,J.RGBA,X,V,0,J.RGBA,J.UNSIGNED_BYTE,null),xe(oe,pe,function(ue){R(X,V,D,B,q,j,J,ue,0,0,0),J.readPixels(0,0,X,V,J.RGBA,J.UNSIGNED_BYTE,z)})})});for(var W=new Uint8Array(X*V),ne=0,fe=0;ne<z.length;ne+=4)W[fe++]=z[ne];return W}function T(X,V,D,B,q,j,N,Y,z,W){j===void 0&&(j=1),Y===void 0&&(Y=0),z===void 0&&(z=0),W===void 0&&(W=0),R(X,V,D,B,q,j,N,null,Y,z,W)}function R(X,V,D,B,q,j,N,Y,z,W,ne){j===void 0&&(j=1),z===void 0&&(z=0),W===void 0&&(W=0),ne===void 0&&(ne=0),U(N);var fe=[];a(D,function(le,J,_e,xe){fe.push(le,J,_e,xe)}),fe=new Float32Array(fe),c(N,function(le){var J=le.gl,_e=le.isWebGL2,xe=le.getExtension,oe=le.withProgram,pe=le.withTexture,ue=le.withTextureFramebuffer,te=le.handleContextLoss;if(pe("rawDistances",function(de,ve){(X!==de._lastWidth||V!==de._lastHeight)&&J.texImage2D(J.TEXTURE_2D,0,J.RGBA,de._lastWidth=X,de._lastHeight=V,0,J.RGBA,J.UNSIGNED_BYTE,null),oe("main",k,P,function(ie){var Me=ie.setAttribute,ce=ie.setUniform,me=!_e&&xe("ANGLE_instanced_arrays"),he=!_e&&xe("EXT_blend_minmax");Me("aUV",2,J.STATIC_DRAW,0,S),Me("aLineSegment",4,J.DYNAMIC_DRAW,1,fe),ce.apply(void 0,["4f","uGlyphBounds"].concat(B)),ce("1f","uMaxDistance",q),ce("1f","uExponent",j),ue(de,ve,function(Pe){J.enable(J.BLEND),J.colorMask(!0,!0,!0,!0),J.viewport(0,0,X,V),J.scissor(0,0,X,V),J.blendFunc(J.ONE,J.ONE),J.blendEquationSeparate(J.FUNC_ADD,_e?J.MAX:he.MAX_EXT),J.clear(J.COLOR_BUFFER_BIT),_e?J.drawArraysInstanced(J.TRIANGLES,0,3,fe.length/4):me.drawArraysInstancedANGLE(J.TRIANGLES,0,3,fe.length/4)})}),oe("post",r,y,function(ie){ie.setAttribute("aUV",2,J.STATIC_DRAW,0,S),ie.setUniform("1i","tex",ve),J.bindFramebuffer(J.FRAMEBUFFER,Y),J.disable(J.BLEND),J.colorMask(ne===0,ne===1,ne===2,ne===3),J.viewport(z,W,X,V),J.scissor(z,W,X,V),J.drawArrays(J.TRIANGLES,0,3)})}),J.isContextLost())throw te(),new Error("webgl context lost")})}function O(X){var V=!X||X===M?L:X.canvas||X,D=F.get(V);if(D===void 0){A=!0;var B=null;try{var q=[97,106,97,61,99,137,118,80,80,118,137,99,61,97,106,97],j=ee(4,4,"M8,8L16,8L24,24L16,24Z",[0,0,32,32],24,1,X);D=j&&q.length===j.length&&j.every(function(N,Y){return N===q[Y]}),D||(B="bad trial run results",console.info(q,j))}catch(N){D=!1,B=N.message}B&&console.warn("WebGL SDF generation not supported:",B),A=!1,F.set(V,D)}return D}var Z=Object.freeze({__proto__:null,generate:ee,generateIntoCanvas:T,generateIntoFramebuffer:R,isSupported:O});function G(X,V,D,B,q,j){q===void 0&&(q=Math.max(B[2]-B[0],B[3]-B[1])/2),j===void 0&&(j=1);try{return ee.apply(Z,arguments)}catch(N){return console.info("WebGL SDF generation failed, falling back to JS",N),g.apply(x,arguments)}}function re(X,V,D,B,q,j,N,Y,z,W){q===void 0&&(q=Math.max(B[2]-B[0],B[3]-B[1])/2),j===void 0&&(j=1),Y===void 0&&(Y=0),z===void 0&&(z=0),W===void 0&&(W=0);try{return T.apply(Z,arguments)}catch(ne){return console.info("WebGL SDF generation failed, falling back to JS",ne),_.apply(x,arguments)}}return i.forEachPathCommand=p,i.generate=G,i.generateIntoCanvas=re,i.javascript=x,i.pathToLineSegments=a,i.webgl=Z,i.webglUtils=v,Object.defineProperty(i,"__esModule",{value:!0}),i})({})}function Oh(){return(function(i){var t={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},l={},p={};l.L=1,p[1]="L",Object.keys(t).forEach(function(te,de){l[te]=1<<de+1,p[l[te]]=te}),Object.freeze(l);var a=l.LRI|l.RLI|l.FSI,r=l.L|l.R|l.AL,s=l.B|l.S|l.WS|l.ON|l.FSI|l.LRI|l.RLI|l.PDI,d=l.BN|l.RLE|l.LRE|l.RLO|l.LRO|l.PDF,h=l.S|l.WS|l.B|a|l.PDI|d,c=null;function f(){if(!c){c=new Map;var te=function(ve){if(t.hasOwnProperty(ve)){var ie=0;t[ve].split(",").forEach(function(Me){var ce=Me.split("+"),me=ce[0],he=ce[1];me=parseInt(me,36),he=he?parseInt(he,36):0,c.set(ie+=me,l[ve]);for(var Pe=0;Pe<he;Pe++)c.set(++ie,l[ve])})}};for(var de in t)te(de)}}function m(te){return f(),c.get(te.codePointAt(0))||l.L}function v(te){return p[m(te)]}var g={pairs:"14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",canonical:"6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"};function _(te,de){var ve=36,ie=0,Me=new Map,ce=de&&new Map,me;return te.split(",").forEach(function he(Pe){if(Pe.indexOf("+")!==-1)for(var Oe=+Pe;Oe--;)he(me);else{me=Pe;var se=Pe.split(">"),Se=se[0],ye=se[1];Se=String.fromCodePoint(ie+=parseInt(Se,ve)),ye=String.fromCodePoint(ie+=parseInt(ye,ve)),Me.set(Se,ye),de&&ce.set(ye,Se)}}),{map:Me,reverseMap:ce}}var w,C,x;function k(){if(!w){var te=_(g.pairs,!0),de=te.map,ve=te.reverseMap;w=de,C=ve,x=_(g.canonical,!1).map}}function P(te){return k(),w.get(te)||null}function y(te){return k(),C.get(te)||null}function S(te){return k(),x.get(te)||null}var M=l.L,A=l.R,L=l.EN,F=l.ES,U=l.ET,ee=l.AN,T=l.CS,R=l.B,O=l.S,Z=l.ON,G=l.BN,re=l.NSM,X=l.AL,V=l.LRO,D=l.RLO,B=l.LRE,q=l.RLE,j=l.PDF,N=l.LRI,Y=l.RLI,z=l.FSI,W=l.PDI;function ne(te,de){for(var ve=125,ie=new Uint32Array(te.length),Me=0;Me<te.length;Me++)ie[Me]=m(te[Me]);var ce=new Map;function me(vt,Nt){var Mt=ie[vt];ie[vt]=Nt,ce.set(Mt,ce.get(Mt)-1),Mt&s&&ce.set(s,ce.get(s)-1),ce.set(Nt,(ce.get(Nt)||0)+1),Nt&s&&ce.set(s,(ce.get(s)||0)+1)}for(var he=new Uint8Array(te.length),Pe=new Map,Oe=[],se=null,Se=0;Se<te.length;Se++)se||Oe.push(se={start:Se,end:te.length-1,level:de==="rtl"?1:de==="ltr"?0:Ci(Se,!1)}),ie[Se]&R&&(se.end=Se,se=null);for(var ye=q|B|D|V|a|W|j|R,Be=function(vt){return vt+(vt&1?1:2)},Ge=function(vt){return vt+(vt&1?2:1)},He=0;He<Oe.length;He++){se=Oe[He];var ge=[{_level:se.level,_override:0,_isolate:0}],Le=void 0,ke=0,Ze=0,Je=0;ce.clear();for(var Ie=se.start;Ie<=se.end;Ie++){var Ve=ie[Ie];if(Le=ge[ge.length-1],ce.set(Ve,(ce.get(Ve)||0)+1),Ve&s&&ce.set(s,(ce.get(s)||0)+1),Ve&ye)if(Ve&(q|B)){he[Ie]=Le._level;var Fe=(Ve===q?Ge:Be)(Le._level);Fe<=ve&&!ke&&!Ze?ge.push({_level:Fe,_override:0,_isolate:0}):ke||Ze++}else if(Ve&(D|V)){he[Ie]=Le._level;var Ne=(Ve===D?Ge:Be)(Le._level);Ne<=ve&&!ke&&!Ze?ge.push({_level:Ne,_override:Ve&D?A:M,_isolate:0}):ke||Ze++}else if(Ve&a){Ve&z&&(Ve=Ci(Ie+1,!0)===1?Y:N),he[Ie]=Le._level,Le._override&&me(Ie,Le._override);var Gt=(Ve===Y?Ge:Be)(Le._level);Gt<=ve&&ke===0&&Ze===0?(Je++,ge.push({_level:Gt,_override:0,_isolate:1,_isolInitIndex:Ie})):ke++}else if(Ve&W){if(ke>0)ke--;else if(Je>0){for(Ze=0;!ge[ge.length-1]._isolate;)ge.pop();var Re=ge[ge.length-1]._isolInitIndex;Re!=null&&(Pe.set(Re,Ie),Pe.set(Ie,Re)),ge.pop(),Je--}Le=ge[ge.length-1],he[Ie]=Le._level,Le._override&&me(Ie,Le._override)}else Ve&j?(ke===0&&(Ze>0?Ze--:!Le._isolate&&ge.length>1&&(ge.pop(),Le=ge[ge.length-1])),he[Ie]=Le._level):Ve&R&&(he[Ie]=se.level);else he[Ie]=Le._level,Le._override&&Ve!==G&&me(Ie,Le._override)}for(var Ee=[],Qe=null,at=se.start;at<=se.end;at++){var Ae=ie[at];if(!(Ae&d)){var We=he[at],ut=Ae&a,$e=Ae===W;Qe&&We===Qe._level?(Qe._end=at,Qe._endsWithIsolInit=ut):Ee.push(Qe={_start:at,_end:at,_level:We,_startsWithPDI:$e,_endsWithIsolInit:ut})}}for(var rt=[],ct=0;ct<Ee.length;ct++){var Zt=Ee[ct];if(!Zt._startsWithPDI||Zt._startsWithPDI&&!Pe.has(Zt._start)){for(var Ut=[Qe=Zt],Jt=void 0;Qe&&Qe._endsWithIsolInit&&(Jt=Pe.get(Qe._end))!=null;)for(var Lt=ct+1;Lt<Ee.length;Lt++)if(Ee[Lt]._start===Jt){Ut.push(Qe=Ee[Lt]);break}for(var Dt=[],kt=0;kt<Ut.length;kt++)for(var pr=Ut[kt],Ln=pr._start;Ln<=pr._end;Ln++)Dt.push(Ln);for(var Ki=he[Dt[0]],pi=se.level,vr=Dt[0]-1;vr>=0;vr--)if(!(ie[vr]&d)){pi=he[vr];break}var In=Dt[Dt.length-1],Xi=he[In],mr=se.level;if(!(ie[In]&a)){for(var Lr=In+1;Lr<=se.end;Lr++)if(!(ie[Lr]&d)){mr=he[Lr];break}}rt.push({_seqIndices:Dt,_sosType:Math.max(pi,Ki)%2?A:M,_eosType:Math.max(mr,Xi)%2?A:M})}}for(var Fn=0;Fn<rt.length;Fn++){var Ir=rt[Fn],be=Ir._seqIndices,Ht=Ir._sosType,vi=Ir._eosType;if(ce.get(re))for(var Fr=0;Fr<be.length;Fr++){var mi=be[Fr];if(ie[mi]&re){for(var on=Ht,sn=Fr-1;sn>=0;sn--)if(!(ie[be[sn]]&d)){on=ie[be[sn]];break}me(mi,on&(a|W)?Z:on)}}if(ce.get(L))for(var Qt=0;Qt<be.length;Qt++){var gi=be[Qt];if(ie[gi]&L)for(var ln=Qt-1;ln>=-1;ln--){var Rn=ln===-1?Ht:ie[be[ln]];if(Rn&r){Rn===X&&me(gi,ee);break}}}if(ce.get(X))for(var cn=0;cn<be.length;cn++){var On=be[cn];ie[On]&X&&me(On,A)}if(ce.get(F)||ce.get(T))for(var gr=1;gr<be.length-1;gr++){var Vn=be[gr];if(ie[Vn]&(F|T)){for(var jt=0,Nn=0,dn=gr-1;dn>=0&&(jt=ie[be[dn]],!!(jt&d));dn--);for(var un=gr+1;un<be.length&&(Nn=ie[be[un]],!!(Nn&d));un++);jt===Nn&&(ie[Vn]===F?jt===L:jt&(L|ee))&&me(Vn,jt)}}if(ce.get(L)){for(var Rr=0;Rr<be.length;Rr++)if(ie[be[Rr]]&L){for(var hn=Rr-1;hn>=0&&ie[be[hn]]&(U|d);hn--)me(be[hn],L);for(var fn=Rr+1;fn<be.length&&ie[be[fn]]&(U|d);fn++)me(be[fn],L)}}if(ce.get(U)||ce.get(F)||ce.get(T))for(var Or=0;Or<be.length;Or++){var zn=be[Or];if(ie[zn]&(U|F|T)){me(zn,Z);for(var pn=Or-1;pn>=0&&ie[be[pn]]&d;pn--)me(be[pn],Z);for(var vn=Or+1;vn<be.length&&ie[be[vn]]&d;vn++)me(be[vn],Z)}}if(ce.get(L))for(var Bn=0,bi=Ht;Bn<be.length;Bn++){var br=be[Bn],Vt=ie[br];Vt&L?bi===M&&me(br,M):Vt&r&&(bi=Vt)}if(ce.get(s)){for(var Wt=A|L|ee,_r=Wt|M,Vr=[],qt=[],$t=0;$t<be.length;$t++)if(ie[be[$t]]&s){var Nr=te[be[$t]],wr=void 0;if(P(Nr)!==null)if(qt.length<63)qt.push({char:Nr,seqIndex:$t});else break;else if((wr=y(Nr))!==null)for(var xr=qt.length-1;xr>=0;xr--){var Gn=qt[xr].char;if(Gn===wr||Gn===y(S(Nr))||P(S(Gn))===Nr){Vr.push([qt[xr].seqIndex,$t]),qt.length=xr;break}}}Vr.sort(function(vt,Nt){return vt[0]-Nt[0]});for(var mn=0;mn<Vr.length;mn++){for(var Hn=Vr[mn],zr=Hn[0],or=Hn[1],_i=!1,It=0,gn=zr+1;gn<or;gn++){var jn=be[gn];if(ie[jn]&_r){_i=!0;var wi=ie[jn]&Wt?A:M;if(wi===Sr(jn)){It=wi;break}}}if(_i&&!It){It=Ht;for(var Wn=zr-1;Wn>=0;Wn--){var bn=be[Wn];if(ie[bn]&_r){var xi=ie[bn]&Wt?A:M;xi!==Sr(bn)?It=xi:It=Sr(bn);break}}}if(It){if(ie[be[zr]]=ie[be[or]]=It,It!==Sr(be[zr])){for(var sr=zr+1;sr<be.length;sr++)if(!(ie[be[sr]]&d)){m(te[be[sr]])&re&&(ie[be[sr]]=It);break}}if(It!==Sr(be[or])){for(var Yt=or+1;Yt<be.length;Yt++)if(!(ie[be[Yt]]&d)){m(te[be[Yt]])&re&&(ie[be[Yt]]=It);break}}}}for(var er=0;er<be.length;er++)if(ie[be[er]]&s){for(var yr=er,Kn=er,Br=Ht,Cr=er-1;Cr>=0;Cr--)if(ie[be[Cr]]&d)yr=Cr;else{Br=ie[be[Cr]]&Wt?A:M;break}for(var yi=vi,Gr=er+1;Gr<be.length;Gr++)if(ie[be[Gr]]&(s|d))Kn=Gr;else{yi=ie[be[Gr]]&Wt?A:M;break}for(var _n=yr;_n<=Kn;_n++)ie[be[_n]]=Br===yi?Br:Sr(be[_n]);er=Kn}}}for(var At=se.start;At<=se.end;At++){var qi=he[At],wn=ie[At];if(qi&1?wn&(M|L|ee)&&he[At]++:wn&A?he[At]++:wn&(ee|L)&&(he[At]+=2),wn&d&&(he[At]=At===0?se.level:he[At-1]),At===se.end||m(te[At])&(O|R))for(var xn=At;xn>=0&&m(te[xn])&h;xn--)he[xn]=se.level}}return{levels:he,paragraphs:Oe};function Ci(vt,Nt){for(var Mt=vt;Mt<te.length;Mt++){var tr=ie[Mt];if(tr&(A|X))return 1;if(tr&(R|M)||Nt&&tr===W)return 0;if(tr&a){var Xn=Yi(Mt);Mt=Xn===-1?te.length:Xn}}return 0}function Yi(vt){for(var Nt=1,Mt=vt+1;Mt<te.length;Mt++){var tr=ie[Mt];if(tr&R)break;if(tr&W){if(--Nt===0)return Mt}else tr&a&&Nt++}return-1}function Sr(vt){return he[vt]&1?A:M}}var fe="14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",le;function J(){if(!le){var te=_(fe,!0),de=te.map;te.reverseMap.forEach(function(ve,ie){de.set(ie,ve)}),le=de}}function _e(te){return J(),le.get(te)||null}function xe(te,de,ve,ie){var Me=te.length;ve=Math.max(0,ve==null?0:+ve),ie=Math.min(Me-1,ie==null?Me-1:+ie);for(var ce=new Map,me=ve;me<=ie;me++)if(de[me]&1){var he=_e(te[me]);he!==null&&ce.set(me,he)}return ce}function oe(te,de,ve,ie){var Me=te.length;ve=Math.max(0,ve==null?0:+ve),ie=Math.min(Me-1,ie==null?Me-1:+ie);var ce=[];return de.paragraphs.forEach(function(me){var he=Math.max(ve,me.start),Pe=Math.min(ie,me.end);if(he<Pe){for(var Oe=de.levels.slice(he,Pe+1),se=Pe;se>=he&&m(te[se])&h;se--)Oe[se]=me.level;for(var Se=me.level,ye=1/0,Be=0;Be<Oe.length;Be++){var Ge=Oe[Be];Ge>Se&&(Se=Ge),Ge<ye&&(ye=Ge|1)}for(var He=Se;He>=ye;He--)for(var ge=0;ge<Oe.length;ge++)if(Oe[ge]>=He){for(var Le=ge;ge+1<Oe.length&&Oe[ge+1]>=He;)ge++;ge>Le&&ce.push([Le+ve,ge+ve])}}}),ce}function pe(te,de,ve,ie){var Me=ue(te,de,ve,ie),ce=[].concat(te);return Me.forEach(function(me,he){ce[he]=(de.levels[me]&1?_e(te[me]):null)||te[me]}),ce.join("")}function ue(te,de,ve,ie){for(var Me=oe(te,de,ve,ie),ce=[],me=0;me<te.length;me++)ce[me]=me;return Me.forEach(function(he){for(var Pe=he[0],Oe=he[1],se=ce.slice(Pe,Oe+1),Se=se.length;Se--;)ce[Oe-Se]=se[Se]}),ce}return i.closingToOpeningBracket=y,i.getBidiCharType=m,i.getBidiCharTypeName=v,i.getCanonicalBracket=S,i.getEmbeddingLevels=ne,i.getMirroredCharacter=_e,i.getMirroredCharactersMap=xe,i.getReorderSegments=oe,i.getReorderedIndices=ue,i.getReorderedString=pe,i.openingToClosingBracket=P,Object.defineProperty(i,"__esModule",{value:!0}),i})({})}var tl=/\bvoid\s+main\s*\(\s*\)\s*{/g;function Fa(i){const t=/^[ \t]*#include +<([\w\d./]+)>/gm;function l(p,a){let r=gt[a];return r?Fa(r):p}return i.replace(t,l)}var Ct=[];for(let i=0;i<256;i++)Ct[i]=(i<16?"0":"")+i.toString(16);function Vh(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,l=Math.random()*4294967295|0,p=Math.random()*4294967295|0;return(Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]+"-"+Ct[t&255]+Ct[t>>8&255]+"-"+Ct[t>>16&15|64]+Ct[t>>24&255]+"-"+Ct[l&63|128]+Ct[l>>8&255]+"-"+Ct[l>>16&255]+Ct[l>>24&255]+Ct[p&255]+Ct[p>>8&255]+Ct[p>>16&255]+Ct[p>>24&255]).toUpperCase()}var Zr=Object.assign||function(){let i=arguments[0];for(let t=1,l=arguments.length;t<l;t++){let p=arguments[t];if(p)for(let a in p)Object.prototype.hasOwnProperty.call(p,a)&&(i[a]=p[a])}return i},Nh=Date.now(),ds=new WeakMap,us=new Map,zh=1e10;function Ra(i,t){const l=jh(t);let p=ds.get(i);if(p||ds.set(i,p=Object.create(null)),p[l])return new p[l];const a=`_onBeforeCompile${l}`,r=function(c,f){i.onBeforeCompile.call(this,c,f);const m=this.customProgramCacheKey()+"|"+c.vertexShader+"|"+c.fragmentShader;let v=us[m];if(!v){const g=Bh(this,c,t,l);v=us[m]=g}c.vertexShader=v.vertexShader,c.fragmentShader=v.fragmentShader,Zr(c.uniforms,this.uniforms),t.timeUniform&&(c.uniforms[t.timeUniform]={get value(){return Date.now()-Nh}}),this[a]&&this[a](c)},s=function(){return d(t.chained?i:i.clone())},d=function(c){const f=Object.create(c,h);return Object.defineProperty(f,"baseMaterial",{value:i}),Object.defineProperty(f,"id",{value:zh++}),f.uuid=Vh(),f.uniforms=Zr({},c.uniforms,t.uniforms),f.defines=Zr({},c.defines,t.defines),f.defines[`TROIKA_DERIVED_MATERIAL_${l}`]="",f.extensions=Zr({},c.extensions,t.extensions),f._listeners=void 0,f},h={constructor:{value:s},isDerivedMaterial:{value:!0},type:{get:()=>i.type,set:c=>{i.type=c}},isDerivedFrom:{writable:!0,configurable:!0,value:function(c){const f=this.baseMaterial;return c===f||f.isDerivedMaterial&&f.isDerivedFrom(c)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return i.customProgramCacheKey()+"|"+l}},onBeforeCompile:{get(){return r},set(c){this[a]=c}},copy:{writable:!0,configurable:!0,value:function(c){return i.copy.call(this,c),!i.isShaderMaterial&&!i.isDerivedMaterial&&(Zr(this.extensions,c.extensions),Zr(this.defines,c.defines),Zr(this.uniforms,Wa.clone(c.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){const c=new i.constructor;return d(c).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let c=this._depthMaterial;return c||(c=this._depthMaterial=Ra(i.isDerivedMaterial?i.getDepthMaterial():new hi({depthPacking:zi}),t),c.defines.IS_DEPTH_MATERIAL="",c.uniforms=this.uniforms),c}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let c=this._distanceMaterial;return c||(c=this._distanceMaterial=Ra(i.isDerivedMaterial?i.getDistanceMaterial():new Bi,t),c.defines.IS_DISTANCE_MATERIAL="",c.uniforms=this.uniforms),c}},dispose:{writable:!0,configurable:!0,value(){const{_depthMaterial:c,_distanceMaterial:f}=this;c&&c.dispose(),f&&f.dispose(),i.dispose.call(this)}}};return p[l]=s,new s}function Bh(i,{vertexShader:t,fragmentShader:l},p,a){let{vertexDefs:r,vertexMainIntro:s,vertexMainOutro:d,vertexTransform:h,fragmentDefs:c,fragmentMainIntro:f,fragmentMainOutro:m,fragmentColorTransform:v,customRewriter:g,timeUniform:_}=p;if(r=r||"",s=s||"",d=d||"",c=c||"",f=f||"",m=m||"",(h||g)&&(t=Fa(t)),(v||g)&&(l=l.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),l=Fa(l)),g){let w=g({vertexShader:t,fragmentShader:l});t=w.vertexShader,l=w.fragmentShader}if(v){let w=[];l=l.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,C=>(w.push(C),"")),m=`${v}
${w.join(`
`)}
${m}`}if(_){const w=`
uniform float ${_};
`;r=w+r,c=w+c}return h&&(t=`vec3 troika_position_${a};
vec3 troika_normal_${a};
vec2 troika_uv_${a};
${t}
`,r=`${r}
void troikaVertexTransform${a}(inout vec3 position, inout vec3 normal, inout vec2 uv) {
  ${h}
}
`,s=`
troika_position_${a} = vec3(position);
troika_normal_${a} = vec3(normal);
troika_uv_${a} = vec2(uv);
troikaVertexTransform${a}(troika_position_${a}, troika_normal_${a}, troika_uv_${a});
${s}
`,t=t.replace(/\b(position|normal|uv)\b/g,(w,C,x,k)=>/\battribute\s+vec[23]\s+$/.test(k.substr(0,x))?C:`troika_${C}_${a}`),i.map&&i.map.channel>0||(t=t.replace(/\bMAP_UV\b/g,`troika_uv_${a}`))),t=hs(t,a,r,s,d),l=hs(l,a,c,f,m),{vertexShader:t,fragmentShader:l}}function hs(i,t,l,p,a){return(p||a||l)&&(i=i.replace(tl,`
${l}
void troikaOrigMain${t}() {`),i+=`
void main() {
  ${p}
  troikaOrigMain${t}();
  ${a}
}`),i}function Gh(i,t){return i==="uniforms"?void 0:typeof t=="function"?t.toString():t}var Hh=0,fs=new Map;function jh(i){const t=JSON.stringify(i,Gh);let l=fs.get(t);return l==null&&fs.set(t,l=++Hh),l}function Wh(){return typeof window>"u"&&(self.window=self),(function(i){var t={parse:function(a){var r=t._bin,s=new Uint8Array(a);if(r.readASCII(s,0,4)=="ttcf"){var d=4;r.readUshort(s,d),d+=2,r.readUshort(s,d),d+=2;var h=r.readUint(s,d);d+=4;for(var c=[],f=0;f<h;f++){var m=r.readUint(s,d);d+=4,c.push(t._readFont(s,m))}return c}return[t._readFont(s,0)]},_readFont:function(a,r){var s=t._bin,d=r;s.readFixed(a,r),r+=4;var h=s.readUshort(a,r);r+=2,s.readUshort(a,r),r+=2,s.readUshort(a,r),r+=2,s.readUshort(a,r),r+=2;for(var c=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],f={_data:a,_offset:d},m={},v=0;v<h;v++){var g=s.readASCII(a,r,4);r+=4,s.readUint(a,r),r+=4;var _=s.readUint(a,r);r+=4;var w=s.readUint(a,r);r+=4,m[g]={offset:_,length:w}}for(v=0;v<c.length;v++){var C=c[v];m[C]&&(f[C.trim()]=t[C.trim()].parse(a,m[C].offset,m[C].length,f))}return f},_tabOffset:function(a,r,s){for(var d=t._bin,h=d.readUshort(a,s+4),c=s+12,f=0;f<h;f++){var m=d.readASCII(a,c,4);c+=4,d.readUint(a,c),c+=4;var v=d.readUint(a,c);if(c+=4,d.readUint(a,c),c+=4,m==r)return v}return 0}};t._bin={readFixed:function(a,r){return(a[r]<<8|a[r+1])+(a[r+2]<<8|a[r+3])/65540},readF2dot14:function(a,r){return t._bin.readShort(a,r)/16384},readInt:function(a,r){return t._bin._view(a).getInt32(r)},readInt8:function(a,r){return t._bin._view(a).getInt8(r)},readShort:function(a,r){return t._bin._view(a).getInt16(r)},readUshort:function(a,r){return t._bin._view(a).getUint16(r)},readUshorts:function(a,r,s){for(var d=[],h=0;h<s;h++)d.push(t._bin.readUshort(a,r+2*h));return d},readUint:function(a,r){return t._bin._view(a).getUint32(r)},readUint64:function(a,r){return 4294967296*t._bin.readUint(a,r)+t._bin.readUint(a,r+4)},readASCII:function(a,r,s){for(var d="",h=0;h<s;h++)d+=String.fromCharCode(a[r+h]);return d},readUnicode:function(a,r,s){for(var d="",h=0;h<s;h++){var c=a[r++]<<8|a[r++];d+=String.fromCharCode(c)}return d},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(a,r,s){var d=t._bin._tdec;return d&&r==0&&s==a.length?d.decode(a):t._bin.readASCII(a,r,s)},readBytes:function(a,r,s){for(var d=[],h=0;h<s;h++)d.push(a[r+h]);return d},readASCIIArray:function(a,r,s){for(var d=[],h=0;h<s;h++)d.push(String.fromCharCode(a[r+h]));return d},_view:function(a){return a._dataView||(a._dataView=a.buffer?new DataView(a.buffer,a.byteOffset,a.byteLength):new DataView(new Uint8Array(a).buffer))}},t._lctf={},t._lctf.parse=function(a,r,s,d,h){var c=t._bin,f={},m=r;c.readFixed(a,r),r+=4;var v=c.readUshort(a,r);r+=2;var g=c.readUshort(a,r);r+=2;var _=c.readUshort(a,r);return r+=2,f.scriptList=t._lctf.readScriptList(a,m+v),f.featureList=t._lctf.readFeatureList(a,m+g),f.lookupList=t._lctf.readLookupList(a,m+_,h),f},t._lctf.readLookupList=function(a,r,s){var d=t._bin,h=r,c=[],f=d.readUshort(a,r);r+=2;for(var m=0;m<f;m++){var v=d.readUshort(a,r);r+=2;var g=t._lctf.readLookupTable(a,h+v,s);c.push(g)}return c},t._lctf.readLookupTable=function(a,r,s){var d=t._bin,h=r,c={tabs:[]};c.ltype=d.readUshort(a,r),r+=2,c.flag=d.readUshort(a,r),r+=2;var f=d.readUshort(a,r);r+=2;for(var m=c.ltype,v=0;v<f;v++){var g=d.readUshort(a,r);r+=2;var _=s(a,m,h+g,c);c.tabs.push(_)}return c},t._lctf.numOfOnes=function(a){for(var r=0,s=0;s<32;s++)(a>>>s&1)!=0&&r++;return r},t._lctf.readClassDef=function(a,r){var s=t._bin,d=[],h=s.readUshort(a,r);if(r+=2,h==1){var c=s.readUshort(a,r);r+=2;var f=s.readUshort(a,r);r+=2;for(var m=0;m<f;m++)d.push(c+m),d.push(c+m),d.push(s.readUshort(a,r)),r+=2}if(h==2){var v=s.readUshort(a,r);for(r+=2,m=0;m<v;m++)d.push(s.readUshort(a,r)),r+=2,d.push(s.readUshort(a,r)),r+=2,d.push(s.readUshort(a,r)),r+=2}return d},t._lctf.getInterval=function(a,r){for(var s=0;s<a.length;s+=3){var d=a[s],h=a[s+1];if(a[s+2],d<=r&&r<=h)return s}return-1},t._lctf.readCoverage=function(a,r){var s=t._bin,d={};d.fmt=s.readUshort(a,r),r+=2;var h=s.readUshort(a,r);return r+=2,d.fmt==1&&(d.tab=s.readUshorts(a,r,h)),d.fmt==2&&(d.tab=s.readUshorts(a,r,3*h)),d},t._lctf.coverageIndex=function(a,r){var s=a.tab;if(a.fmt==1)return s.indexOf(r);if(a.fmt==2){var d=t._lctf.getInterval(s,r);if(d!=-1)return s[d+2]+(r-s[d])}return-1},t._lctf.readFeatureList=function(a,r){var s=t._bin,d=r,h=[],c=s.readUshort(a,r);r+=2;for(var f=0;f<c;f++){var m=s.readASCII(a,r,4);r+=4;var v=s.readUshort(a,r);r+=2;var g=t._lctf.readFeatureTable(a,d+v);g.tag=m.trim(),h.push(g)}return h},t._lctf.readFeatureTable=function(a,r){var s=t._bin,d=r,h={},c=s.readUshort(a,r);r+=2,c>0&&(h.featureParams=d+c);var f=s.readUshort(a,r);r+=2,h.tab=[];for(var m=0;m<f;m++)h.tab.push(s.readUshort(a,r+2*m));return h},t._lctf.readScriptList=function(a,r){var s=t._bin,d=r,h={},c=s.readUshort(a,r);r+=2;for(var f=0;f<c;f++){var m=s.readASCII(a,r,4);r+=4;var v=s.readUshort(a,r);r+=2,h[m.trim()]=t._lctf.readScriptTable(a,d+v)}return h},t._lctf.readScriptTable=function(a,r){var s=t._bin,d=r,h={},c=s.readUshort(a,r);r+=2,c>0&&(h.default=t._lctf.readLangSysTable(a,d+c));var f=s.readUshort(a,r);r+=2;for(var m=0;m<f;m++){var v=s.readASCII(a,r,4);r+=4;var g=s.readUshort(a,r);r+=2,h[v.trim()]=t._lctf.readLangSysTable(a,d+g)}return h},t._lctf.readLangSysTable=function(a,r){var s=t._bin,d={};s.readUshort(a,r),r+=2,d.reqFeature=s.readUshort(a,r),r+=2;var h=s.readUshort(a,r);return r+=2,d.features=s.readUshorts(a,r,h),d},t.CFF={},t.CFF.parse=function(a,r,s){var d=t._bin;(a=new Uint8Array(a.buffer,r,s))[r=0],a[++r],a[++r],a[++r],r++;var h=[];r=t.CFF.readIndex(a,r,h);for(var c=[],f=0;f<h.length-1;f++)c.push(d.readASCII(a,r+h[f],h[f+1]-h[f]));r+=h[h.length-1];var m=[];r=t.CFF.readIndex(a,r,m);var v=[];for(f=0;f<m.length-1;f++)v.push(t.CFF.readDict(a,r+m[f],r+m[f+1]));r+=m[m.length-1];var g=v[0],_=[];r=t.CFF.readIndex(a,r,_);var w=[];for(f=0;f<_.length-1;f++)w.push(d.readASCII(a,r+_[f],_[f+1]-_[f]));if(r+=_[_.length-1],t.CFF.readSubrs(a,r,g),g.CharStrings){r=g.CharStrings,_=[],r=t.CFF.readIndex(a,r,_);var C=[];for(f=0;f<_.length-1;f++)C.push(d.readBytes(a,r+_[f],_[f+1]-_[f]));g.CharStrings=C}if(g.ROS){r=g.FDArray;var x=[];for(r=t.CFF.readIndex(a,r,x),g.FDArray=[],f=0;f<x.length-1;f++){var k=t.CFF.readDict(a,r+x[f],r+x[f+1]);t.CFF._readFDict(a,k,w),g.FDArray.push(k)}r+=x[x.length-1],r=g.FDSelect,g.FDSelect=[];var P=a[r];if(r++,P!=3)throw P;var y=d.readUshort(a,r);for(r+=2,f=0;f<y+1;f++)g.FDSelect.push(d.readUshort(a,r),a[r+2]),r+=3}return g.Encoding&&(g.Encoding=t.CFF.readEncoding(a,g.Encoding,g.CharStrings.length)),g.charset&&(g.charset=t.CFF.readCharset(a,g.charset,g.CharStrings.length)),t.CFF._readFDict(a,g,w),g},t.CFF._readFDict=function(a,r,s){var d;for(var h in r.Private&&(d=r.Private[1],r.Private=t.CFF.readDict(a,d,d+r.Private[0]),r.Private.Subrs&&t.CFF.readSubrs(a,d+r.Private.Subrs,r.Private)),r)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(h)!=-1&&(r[h]=s[r[h]-426+35])},t.CFF.readSubrs=function(a,r,s){var d=t._bin,h=[];r=t.CFF.readIndex(a,r,h);var c,f=h.length;c=f<1240?107:f<33900?1131:32768,s.Bias=c,s.Subrs=[];for(var m=0;m<h.length-1;m++)s.Subrs.push(d.readBytes(a,r+h[m],h[m+1]-h[m]))},t.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],t.CFF.glyphByUnicode=function(a,r){for(var s=0;s<a.charset.length;s++)if(a.charset[s]==r)return s;return-1},t.CFF.glyphBySE=function(a,r){return r<0||r>255?-1:t.CFF.glyphByUnicode(a,t.CFF.tableSE[r])},t.CFF.readEncoding=function(a,r,s){t._bin;var d=[".notdef"],h=a[r];if(r++,h!=0)throw"error: unknown encoding format: "+h;var c=a[r];r++;for(var f=0;f<c;f++)d.push(a[r+f]);return d},t.CFF.readCharset=function(a,r,s){var d=t._bin,h=[".notdef"],c=a[r];if(r++,c==0)for(var f=0;f<s;f++){var m=d.readUshort(a,r);r+=2,h.push(m)}else{if(c!=1&&c!=2)throw"error: format: "+c;for(;h.length<s;){m=d.readUshort(a,r),r+=2;var v=0;for(c==1?(v=a[r],r++):(v=d.readUshort(a,r),r+=2),f=0;f<=v;f++)h.push(m),m++}}return h},t.CFF.readIndex=function(a,r,s){var d=t._bin,h=d.readUshort(a,r)+1,c=a[r+=2];if(r++,c==1)for(var f=0;f<h;f++)s.push(a[r+f]);else if(c==2)for(f=0;f<h;f++)s.push(d.readUshort(a,r+2*f));else if(c==3)for(f=0;f<h;f++)s.push(16777215&d.readUint(a,r+3*f-1));else if(h!=1)throw"unsupported offset size: "+c+", count: "+h;return(r+=h*c)-1},t.CFF.getCharString=function(a,r,s){var d=t._bin,h=a[r],c=a[r+1];a[r+2],a[r+3],a[r+4];var f=1,m=null,v=null;h<=20&&(m=h,f=1),h==12&&(m=100*h+c,f=2),21<=h&&h<=27&&(m=h,f=1),h==28&&(v=d.readShort(a,r+1),f=3),29<=h&&h<=31&&(m=h,f=1),32<=h&&h<=246&&(v=h-139,f=1),247<=h&&h<=250&&(v=256*(h-247)+c+108,f=2),251<=h&&h<=254&&(v=256*-(h-251)-c-108,f=2),h==255&&(v=d.readInt(a,r+1)/65535,f=5),s.val=v??"o"+m,s.size=f},t.CFF.readCharString=function(a,r,s){for(var d=r+s,h=t._bin,c=[];r<d;){var f=a[r],m=a[r+1];a[r+2],a[r+3],a[r+4];var v=1,g=null,_=null;f<=20&&(g=f,v=1),f==12&&(g=100*f+m,v=2),f!=19&&f!=20||(g=f,v=2),21<=f&&f<=27&&(g=f,v=1),f==28&&(_=h.readShort(a,r+1),v=3),29<=f&&f<=31&&(g=f,v=1),32<=f&&f<=246&&(_=f-139,v=1),247<=f&&f<=250&&(_=256*(f-247)+m+108,v=2),251<=f&&f<=254&&(_=256*-(f-251)-m-108,v=2),f==255&&(_=h.readInt(a,r+1)/65535,v=5),c.push(_??"o"+g),r+=v}return c},t.CFF.readDict=function(a,r,s){for(var d=t._bin,h={},c=[];r<s;){var f=a[r],m=a[r+1];a[r+2],a[r+3],a[r+4];var v=1,g=null,_=null;if(f==28&&(_=d.readShort(a,r+1),v=3),f==29&&(_=d.readInt(a,r+1),v=5),32<=f&&f<=246&&(_=f-139,v=1),247<=f&&f<=250&&(_=256*(f-247)+m+108,v=2),251<=f&&f<=254&&(_=256*-(f-251)-m-108,v=2),f==255)throw _=d.readInt(a,r+1)/65535,v=5,"unknown number";if(f==30){var w=[];for(v=1;;){var C=a[r+v];v++;var x=C>>4,k=15&C;if(x!=15&&w.push(x),k!=15&&w.push(k),k==15)break}for(var P="",y=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],S=0;S<w.length;S++)P+=y[w[S]];_=parseFloat(P)}f<=21&&(g=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][f],v=1,f==12&&(g=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][m],v=2)),g!=null?(h[g]=c.length==1?c[0]:c,c=[]):c.push(_),r+=v}return h},t.cmap={},t.cmap.parse=function(a,r,s){a=new Uint8Array(a.buffer,r,s),r=0;var d=t._bin,h={};d.readUshort(a,r),r+=2;var c=d.readUshort(a,r);r+=2;var f=[];h.tables=[];for(var m=0;m<c;m++){var v=d.readUshort(a,r);r+=2;var g=d.readUshort(a,r);r+=2;var _=d.readUint(a,r);r+=4;var w="p"+v+"e"+g,C=f.indexOf(_);if(C==-1){var x;C=h.tables.length,f.push(_);var k=d.readUshort(a,_);k==0?x=t.cmap.parse0(a,_):k==4?x=t.cmap.parse4(a,_):k==6?x=t.cmap.parse6(a,_):k==12?x=t.cmap.parse12(a,_):console.debug("unknown format: "+k,v,g,_),h.tables.push(x)}if(h[w]!=null)throw"multiple tables for one platform+encoding";h[w]=C}return h},t.cmap.parse0=function(a,r){var s=t._bin,d={};d.format=s.readUshort(a,r),r+=2;var h=s.readUshort(a,r);r+=2,s.readUshort(a,r),r+=2,d.map=[];for(var c=0;c<h-6;c++)d.map.push(a[r+c]);return d},t.cmap.parse4=function(a,r){var s=t._bin,d=r,h={};h.format=s.readUshort(a,r),r+=2;var c=s.readUshort(a,r);r+=2,s.readUshort(a,r),r+=2;var f=s.readUshort(a,r);r+=2;var m=f/2;h.searchRange=s.readUshort(a,r),r+=2,h.entrySelector=s.readUshort(a,r),r+=2,h.rangeShift=s.readUshort(a,r),r+=2,h.endCount=s.readUshorts(a,r,m),r+=2*m,r+=2,h.startCount=s.readUshorts(a,r,m),r+=2*m,h.idDelta=[];for(var v=0;v<m;v++)h.idDelta.push(s.readShort(a,r)),r+=2;for(h.idRangeOffset=s.readUshorts(a,r,m),r+=2*m,h.glyphIdArray=[];r<d+c;)h.glyphIdArray.push(s.readUshort(a,r)),r+=2;return h},t.cmap.parse6=function(a,r){var s=t._bin,d={};d.format=s.readUshort(a,r),r+=2,s.readUshort(a,r),r+=2,s.readUshort(a,r),r+=2,d.firstCode=s.readUshort(a,r),r+=2;var h=s.readUshort(a,r);r+=2,d.glyphIdArray=[];for(var c=0;c<h;c++)d.glyphIdArray.push(s.readUshort(a,r)),r+=2;return d},t.cmap.parse12=function(a,r){var s=t._bin,d={};d.format=s.readUshort(a,r),r+=2,r+=2,s.readUint(a,r),r+=4,s.readUint(a,r),r+=4;var h=s.readUint(a,r);r+=4,d.groups=[];for(var c=0;c<h;c++){var f=r+12*c,m=s.readUint(a,f+0),v=s.readUint(a,f+4),g=s.readUint(a,f+8);d.groups.push([m,v,g])}return d},t.glyf={},t.glyf.parse=function(a,r,s,d){for(var h=[],c=0;c<d.maxp.numGlyphs;c++)h.push(null);return h},t.glyf._parseGlyf=function(a,r){var s=t._bin,d=a._data,h=t._tabOffset(d,"glyf",a._offset)+a.loca[r];if(a.loca[r]==a.loca[r+1])return null;var c={};if(c.noc=s.readShort(d,h),h+=2,c.xMin=s.readShort(d,h),h+=2,c.yMin=s.readShort(d,h),h+=2,c.xMax=s.readShort(d,h),h+=2,c.yMax=s.readShort(d,h),h+=2,c.xMin>=c.xMax||c.yMin>=c.yMax)return null;if(c.noc>0){c.endPts=[];for(var f=0;f<c.noc;f++)c.endPts.push(s.readUshort(d,h)),h+=2;var m=s.readUshort(d,h);if(h+=2,d.length-h<m)return null;c.instructions=s.readBytes(d,h,m),h+=m;var v=c.endPts[c.noc-1]+1;for(c.flags=[],f=0;f<v;f++){var g=d[h];if(h++,c.flags.push(g),(8&g)!=0){var _=d[h];h++;for(var w=0;w<_;w++)c.flags.push(g),f++}}for(c.xs=[],f=0;f<v;f++){var C=(2&c.flags[f])!=0,x=(16&c.flags[f])!=0;C?(c.xs.push(x?d[h]:-d[h]),h++):x?c.xs.push(0):(c.xs.push(s.readShort(d,h)),h+=2)}for(c.ys=[],f=0;f<v;f++)C=(4&c.flags[f])!=0,x=(32&c.flags[f])!=0,C?(c.ys.push(x?d[h]:-d[h]),h++):x?c.ys.push(0):(c.ys.push(s.readShort(d,h)),h+=2);var k=0,P=0;for(f=0;f<v;f++)k+=c.xs[f],P+=c.ys[f],c.xs[f]=k,c.ys[f]=P}else{var y;c.parts=[];do{y=s.readUshort(d,h),h+=2;var S={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(c.parts.push(S),S.glyphIndex=s.readUshort(d,h),h+=2,1&y){var M=s.readShort(d,h);h+=2;var A=s.readShort(d,h);h+=2}else M=s.readInt8(d,h),h++,A=s.readInt8(d,h),h++;2&y?(S.m.tx=M,S.m.ty=A):(S.p1=M,S.p2=A),8&y?(S.m.a=S.m.d=s.readF2dot14(d,h),h+=2):64&y?(S.m.a=s.readF2dot14(d,h),h+=2,S.m.d=s.readF2dot14(d,h),h+=2):128&y&&(S.m.a=s.readF2dot14(d,h),h+=2,S.m.b=s.readF2dot14(d,h),h+=2,S.m.c=s.readF2dot14(d,h),h+=2,S.m.d=s.readF2dot14(d,h),h+=2)}while(32&y);if(256&y){var L=s.readUshort(d,h);for(h+=2,c.instr=[],f=0;f<L;f++)c.instr.push(d[h]),h++}}return c},t.GDEF={},t.GDEF.parse=function(a,r,s,d){var h=r;r+=4;var c=t._bin.readUshort(a,r);return{glyphClassDef:c===0?null:t._lctf.readClassDef(a,h+c)}},t.GPOS={},t.GPOS.parse=function(a,r,s,d){return t._lctf.parse(a,r,s,d,t.GPOS.subt)},t.GPOS.subt=function(a,r,s,d){var h=t._bin,c=s,f={};if(f.fmt=h.readUshort(a,s),s+=2,r==1||r==2||r==3||r==7||r==8&&f.fmt<=2){var m=h.readUshort(a,s);s+=2,f.coverage=t._lctf.readCoverage(a,m+c)}if(r==1&&f.fmt==1){var v=h.readUshort(a,s);s+=2,v!=0&&(f.pos=t.GPOS.readValueRecord(a,s,v))}else if(r==2&&f.fmt>=1&&f.fmt<=2){v=h.readUshort(a,s),s+=2;var g=h.readUshort(a,s);s+=2;var _=t._lctf.numOfOnes(v),w=t._lctf.numOfOnes(g);if(f.fmt==1){f.pairsets=[];var C=h.readUshort(a,s);s+=2;for(var x=0;x<C;x++){var k=c+h.readUshort(a,s);s+=2;var P=h.readUshort(a,k);k+=2;for(var y=[],S=0;S<P;S++){var M=h.readUshort(a,k);k+=2,v!=0&&(T=t.GPOS.readValueRecord(a,k,v),k+=2*_),g!=0&&(R=t.GPOS.readValueRecord(a,k,g),k+=2*w),y.push({gid2:M,val1:T,val2:R})}f.pairsets.push(y)}}if(f.fmt==2){var A=h.readUshort(a,s);s+=2;var L=h.readUshort(a,s);s+=2;var F=h.readUshort(a,s);s+=2;var U=h.readUshort(a,s);for(s+=2,f.classDef1=t._lctf.readClassDef(a,c+A),f.classDef2=t._lctf.readClassDef(a,c+L),f.matrix=[],x=0;x<F;x++){var ee=[];for(S=0;S<U;S++){var T=null,R=null;v!=0&&(T=t.GPOS.readValueRecord(a,s,v),s+=2*_),g!=0&&(R=t.GPOS.readValueRecord(a,s,g),s+=2*w),ee.push({val1:T,val2:R})}f.matrix.push(ee)}}}else if(r==4&&f.fmt==1)f.markCoverage=t._lctf.readCoverage(a,h.readUshort(a,s)+c),f.baseCoverage=t._lctf.readCoverage(a,h.readUshort(a,s+2)+c),f.markClassCount=h.readUshort(a,s+4),f.markArray=t.GPOS.readMarkArray(a,h.readUshort(a,s+6)+c),f.baseArray=t.GPOS.readBaseArray(a,h.readUshort(a,s+8)+c,f.markClassCount);else if(r==6&&f.fmt==1)f.mark1Coverage=t._lctf.readCoverage(a,h.readUshort(a,s)+c),f.mark2Coverage=t._lctf.readCoverage(a,h.readUshort(a,s+2)+c),f.markClassCount=h.readUshort(a,s+4),f.mark1Array=t.GPOS.readMarkArray(a,h.readUshort(a,s+6)+c),f.mark2Array=t.GPOS.readBaseArray(a,h.readUshort(a,s+8)+c,f.markClassCount);else{if(r==9&&f.fmt==1){var O=h.readUshort(a,s);s+=2;var Z=h.readUint(a,s);if(s+=4,d.ltype==9)d.ltype=O;else if(d.ltype!=O)throw"invalid extension substitution";return t.GPOS.subt(a,d.ltype,c+Z)}console.debug("unsupported GPOS table LookupType",r,"format",f.fmt)}return f},t.GPOS.readValueRecord=function(a,r,s){var d=t._bin,h=[];return h.push(1&s?d.readShort(a,r):0),r+=1&s?2:0,h.push(2&s?d.readShort(a,r):0),r+=2&s?2:0,h.push(4&s?d.readShort(a,r):0),r+=4&s?2:0,h.push(8&s?d.readShort(a,r):0),r+=8&s?2:0,h},t.GPOS.readBaseArray=function(a,r,s){var d=t._bin,h=[],c=r,f=d.readUshort(a,r);r+=2;for(var m=0;m<f;m++){for(var v=[],g=0;g<s;g++)v.push(t.GPOS.readAnchorRecord(a,c+d.readUshort(a,r))),r+=2;h.push(v)}return h},t.GPOS.readMarkArray=function(a,r){var s=t._bin,d=[],h=r,c=s.readUshort(a,r);r+=2;for(var f=0;f<c;f++){var m=t.GPOS.readAnchorRecord(a,s.readUshort(a,r+2)+h);m.markClass=s.readUshort(a,r),d.push(m),r+=4}return d},t.GPOS.readAnchorRecord=function(a,r){var s=t._bin,d={};return d.fmt=s.readUshort(a,r),d.x=s.readShort(a,r+2),d.y=s.readShort(a,r+4),d},t.GSUB={},t.GSUB.parse=function(a,r,s,d){return t._lctf.parse(a,r,s,d,t.GSUB.subt)},t.GSUB.subt=function(a,r,s,d){var h=t._bin,c=s,f={};if(f.fmt=h.readUshort(a,s),s+=2,r!=1&&r!=2&&r!=4&&r!=5&&r!=6)return null;if(r==1||r==2||r==4||r==5&&f.fmt<=2||r==6&&f.fmt<=2){var m=h.readUshort(a,s);s+=2,f.coverage=t._lctf.readCoverage(a,c+m)}if(r==1&&f.fmt>=1&&f.fmt<=2){if(f.fmt==1)f.delta=h.readShort(a,s),s+=2;else if(f.fmt==2){var v=h.readUshort(a,s);s+=2,f.newg=h.readUshorts(a,s,v),s+=2*f.newg.length}}else if(r==2&&f.fmt==1){v=h.readUshort(a,s),s+=2,f.seqs=[];for(var g=0;g<v;g++){var _=h.readUshort(a,s)+c;s+=2;var w=h.readUshort(a,_);f.seqs.push(h.readUshorts(a,_+2,w))}}else if(r==4)for(f.vals=[],v=h.readUshort(a,s),s+=2,g=0;g<v;g++){var C=h.readUshort(a,s);s+=2,f.vals.push(t.GSUB.readLigatureSet(a,c+C))}else if(r==5&&f.fmt==2){if(f.fmt==2){var x=h.readUshort(a,s);s+=2,f.cDef=t._lctf.readClassDef(a,c+x),f.scset=[];var k=h.readUshort(a,s);for(s+=2,g=0;g<k;g++){var P=h.readUshort(a,s);s+=2,f.scset.push(P==0?null:t.GSUB.readSubClassSet(a,c+P))}}}else if(r==6&&f.fmt==3){if(f.fmt==3){for(g=0;g<3;g++){v=h.readUshort(a,s),s+=2;for(var y=[],S=0;S<v;S++)y.push(t._lctf.readCoverage(a,c+h.readUshort(a,s+2*S)));s+=2*v,g==0&&(f.backCvg=y),g==1&&(f.inptCvg=y),g==2&&(f.ahedCvg=y)}v=h.readUshort(a,s),s+=2,f.lookupRec=t.GSUB.readSubstLookupRecords(a,s,v)}}else{if(r==7&&f.fmt==1){var M=h.readUshort(a,s);s+=2;var A=h.readUint(a,s);if(s+=4,d.ltype==9)d.ltype=M;else if(d.ltype!=M)throw"invalid extension substitution";return t.GSUB.subt(a,d.ltype,c+A)}console.debug("unsupported GSUB table LookupType",r,"format",f.fmt)}return f},t.GSUB.readSubClassSet=function(a,r){var s=t._bin.readUshort,d=r,h=[],c=s(a,r);r+=2;for(var f=0;f<c;f++){var m=s(a,r);r+=2,h.push(t.GSUB.readSubClassRule(a,d+m))}return h},t.GSUB.readSubClassRule=function(a,r){var s=t._bin.readUshort,d={},h=s(a,r),c=s(a,r+=2);r+=2,d.input=[];for(var f=0;f<h-1;f++)d.input.push(s(a,r)),r+=2;return d.substLookupRecords=t.GSUB.readSubstLookupRecords(a,r,c),d},t.GSUB.readSubstLookupRecords=function(a,r,s){for(var d=t._bin.readUshort,h=[],c=0;c<s;c++)h.push(d(a,r),d(a,r+2)),r+=4;return h},t.GSUB.readChainSubClassSet=function(a,r){var s=t._bin,d=r,h=[],c=s.readUshort(a,r);r+=2;for(var f=0;f<c;f++){var m=s.readUshort(a,r);r+=2,h.push(t.GSUB.readChainSubClassRule(a,d+m))}return h},t.GSUB.readChainSubClassRule=function(a,r){for(var s=t._bin,d={},h=["backtrack","input","lookahead"],c=0;c<h.length;c++){var f=s.readUshort(a,r);r+=2,c==1&&f--,d[h[c]]=s.readUshorts(a,r,f),r+=2*d[h[c]].length}return f=s.readUshort(a,r),r+=2,d.subst=s.readUshorts(a,r,2*f),r+=2*d.subst.length,d},t.GSUB.readLigatureSet=function(a,r){var s=t._bin,d=r,h=[],c=s.readUshort(a,r);r+=2;for(var f=0;f<c;f++){var m=s.readUshort(a,r);r+=2,h.push(t.GSUB.readLigature(a,d+m))}return h},t.GSUB.readLigature=function(a,r){var s=t._bin,d={chain:[]};d.nglyph=s.readUshort(a,r),r+=2;var h=s.readUshort(a,r);r+=2;for(var c=0;c<h-1;c++)d.chain.push(s.readUshort(a,r)),r+=2;return d},t.head={},t.head.parse=function(a,r,s){var d=t._bin,h={};return d.readFixed(a,r),r+=4,h.fontRevision=d.readFixed(a,r),r+=4,d.readUint(a,r),r+=4,d.readUint(a,r),r+=4,h.flags=d.readUshort(a,r),r+=2,h.unitsPerEm=d.readUshort(a,r),r+=2,h.created=d.readUint64(a,r),r+=8,h.modified=d.readUint64(a,r),r+=8,h.xMin=d.readShort(a,r),r+=2,h.yMin=d.readShort(a,r),r+=2,h.xMax=d.readShort(a,r),r+=2,h.yMax=d.readShort(a,r),r+=2,h.macStyle=d.readUshort(a,r),r+=2,h.lowestRecPPEM=d.readUshort(a,r),r+=2,h.fontDirectionHint=d.readShort(a,r),r+=2,h.indexToLocFormat=d.readShort(a,r),r+=2,h.glyphDataFormat=d.readShort(a,r),r+=2,h},t.hhea={},t.hhea.parse=function(a,r,s){var d=t._bin,h={};return d.readFixed(a,r),r+=4,h.ascender=d.readShort(a,r),r+=2,h.descender=d.readShort(a,r),r+=2,h.lineGap=d.readShort(a,r),r+=2,h.advanceWidthMax=d.readUshort(a,r),r+=2,h.minLeftSideBearing=d.readShort(a,r),r+=2,h.minRightSideBearing=d.readShort(a,r),r+=2,h.xMaxExtent=d.readShort(a,r),r+=2,h.caretSlopeRise=d.readShort(a,r),r+=2,h.caretSlopeRun=d.readShort(a,r),r+=2,h.caretOffset=d.readShort(a,r),r+=2,r+=8,h.metricDataFormat=d.readShort(a,r),r+=2,h.numberOfHMetrics=d.readUshort(a,r),r+=2,h},t.hmtx={},t.hmtx.parse=function(a,r,s,d){for(var h=t._bin,c={aWidth:[],lsBearing:[]},f=0,m=0,v=0;v<d.maxp.numGlyphs;v++)v<d.hhea.numberOfHMetrics&&(f=h.readUshort(a,r),r+=2,m=h.readShort(a,r),r+=2),c.aWidth.push(f),c.lsBearing.push(m);return c},t.kern={},t.kern.parse=function(a,r,s,d){var h=t._bin,c=h.readUshort(a,r);if(r+=2,c==1)return t.kern.parseV1(a,r-2,s,d);var f=h.readUshort(a,r);r+=2;for(var m={glyph1:[],rval:[]},v=0;v<f;v++){r+=2,s=h.readUshort(a,r),r+=2;var g=h.readUshort(a,r);r+=2;var _=g>>>8;if((_&=15)!=0)throw"unknown kern table format: "+_;r=t.kern.readFormat0(a,r,m)}return m},t.kern.parseV1=function(a,r,s,d){var h=t._bin;h.readFixed(a,r),r+=4;var c=h.readUint(a,r);r+=4;for(var f={glyph1:[],rval:[]},m=0;m<c;m++){h.readUint(a,r),r+=4;var v=h.readUshort(a,r);r+=2,h.readUshort(a,r),r+=2;var g=v>>>8;if((g&=15)!=0)throw"unknown kern table format: "+g;r=t.kern.readFormat0(a,r,f)}return f},t.kern.readFormat0=function(a,r,s){var d=t._bin,h=-1,c=d.readUshort(a,r);r+=2,d.readUshort(a,r),r+=2,d.readUshort(a,r),r+=2,d.readUshort(a,r),r+=2;for(var f=0;f<c;f++){var m=d.readUshort(a,r);r+=2;var v=d.readUshort(a,r);r+=2;var g=d.readShort(a,r);r+=2,m!=h&&(s.glyph1.push(m),s.rval.push({glyph2:[],vals:[]}));var _=s.rval[s.rval.length-1];_.glyph2.push(v),_.vals.push(g),h=m}return r},t.loca={},t.loca.parse=function(a,r,s,d){var h=t._bin,c=[],f=d.head.indexToLocFormat,m=d.maxp.numGlyphs+1;if(f==0)for(var v=0;v<m;v++)c.push(h.readUshort(a,r+(v<<1))<<1);if(f==1)for(v=0;v<m;v++)c.push(h.readUint(a,r+(v<<2)));return c},t.maxp={},t.maxp.parse=function(a,r,s){var d=t._bin,h={},c=d.readUint(a,r);return r+=4,h.numGlyphs=d.readUshort(a,r),r+=2,c==65536&&(h.maxPoints=d.readUshort(a,r),r+=2,h.maxContours=d.readUshort(a,r),r+=2,h.maxCompositePoints=d.readUshort(a,r),r+=2,h.maxCompositeContours=d.readUshort(a,r),r+=2,h.maxZones=d.readUshort(a,r),r+=2,h.maxTwilightPoints=d.readUshort(a,r),r+=2,h.maxStorage=d.readUshort(a,r),r+=2,h.maxFunctionDefs=d.readUshort(a,r),r+=2,h.maxInstructionDefs=d.readUshort(a,r),r+=2,h.maxStackElements=d.readUshort(a,r),r+=2,h.maxSizeOfInstructions=d.readUshort(a,r),r+=2,h.maxComponentElements=d.readUshort(a,r),r+=2,h.maxComponentDepth=d.readUshort(a,r),r+=2),h},t.name={},t.name.parse=function(a,r,s){var d=t._bin,h={};d.readUshort(a,r),r+=2;var c=d.readUshort(a,r);r+=2,d.readUshort(a,r);for(var f,m=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],v=r+=2,g=0;g<c;g++){var _=d.readUshort(a,r);r+=2;var w=d.readUshort(a,r);r+=2;var C=d.readUshort(a,r);r+=2;var x=d.readUshort(a,r);r+=2;var k=d.readUshort(a,r);r+=2;var P=d.readUshort(a,r);r+=2;var y,S=m[x],M=v+12*c+P;if(_==0)y=d.readUnicode(a,M,k/2);else if(_==3&&w==0)y=d.readUnicode(a,M,k/2);else if(w==0)y=d.readASCII(a,M,k);else if(w==1)y=d.readUnicode(a,M,k/2);else if(w==3)y=d.readUnicode(a,M,k/2);else{if(_!=1)throw"unknown encoding "+w+", platformID: "+_;y=d.readASCII(a,M,k),console.debug("reading unknown MAC encoding "+w+" as ASCII")}var A="p"+_+","+C.toString(16);h[A]??(h[A]={}),h[A][S!==void 0?S:x]=y,h[A]._lang=C}for(var L in h)if(h[L].postScriptName!=null&&h[L]._lang==1033)return h[L];for(var L in h)if(h[L].postScriptName!=null&&h[L]._lang==0)return h[L];for(var L in h)if(h[L].postScriptName!=null&&h[L]._lang==3084)return h[L];for(var L in h)if(h[L].postScriptName!=null)return h[L];for(var L in h){f=L;break}return console.debug("returning name table with languageID "+h[f]._lang),h[f]},t["OS/2"]={},t["OS/2"].parse=function(a,r,s){var d=t._bin.readUshort(a,r);r+=2;var h={};if(d==0)t["OS/2"].version0(a,r,h);else if(d==1)t["OS/2"].version1(a,r,h);else if(d==2||d==3||d==4)t["OS/2"].version2(a,r,h);else{if(d!=5)throw"unknown OS/2 table version: "+d;t["OS/2"].version5(a,r,h)}return h},t["OS/2"].version0=function(a,r,s){var d=t._bin;return s.xAvgCharWidth=d.readShort(a,r),r+=2,s.usWeightClass=d.readUshort(a,r),r+=2,s.usWidthClass=d.readUshort(a,r),r+=2,s.fsType=d.readUshort(a,r),r+=2,s.ySubscriptXSize=d.readShort(a,r),r+=2,s.ySubscriptYSize=d.readShort(a,r),r+=2,s.ySubscriptXOffset=d.readShort(a,r),r+=2,s.ySubscriptYOffset=d.readShort(a,r),r+=2,s.ySuperscriptXSize=d.readShort(a,r),r+=2,s.ySuperscriptYSize=d.readShort(a,r),r+=2,s.ySuperscriptXOffset=d.readShort(a,r),r+=2,s.ySuperscriptYOffset=d.readShort(a,r),r+=2,s.yStrikeoutSize=d.readShort(a,r),r+=2,s.yStrikeoutPosition=d.readShort(a,r),r+=2,s.sFamilyClass=d.readShort(a,r),r+=2,s.panose=d.readBytes(a,r,10),r+=10,s.ulUnicodeRange1=d.readUint(a,r),r+=4,s.ulUnicodeRange2=d.readUint(a,r),r+=4,s.ulUnicodeRange3=d.readUint(a,r),r+=4,s.ulUnicodeRange4=d.readUint(a,r),r+=4,s.achVendID=[d.readInt8(a,r),d.readInt8(a,r+1),d.readInt8(a,r+2),d.readInt8(a,r+3)],r+=4,s.fsSelection=d.readUshort(a,r),r+=2,s.usFirstCharIndex=d.readUshort(a,r),r+=2,s.usLastCharIndex=d.readUshort(a,r),r+=2,s.sTypoAscender=d.readShort(a,r),r+=2,s.sTypoDescender=d.readShort(a,r),r+=2,s.sTypoLineGap=d.readShort(a,r),r+=2,s.usWinAscent=d.readUshort(a,r),r+=2,s.usWinDescent=d.readUshort(a,r),r+=2},t["OS/2"].version1=function(a,r,s){var d=t._bin;return r=t["OS/2"].version0(a,r,s),s.ulCodePageRange1=d.readUint(a,r),r+=4,s.ulCodePageRange2=d.readUint(a,r),r+=4},t["OS/2"].version2=function(a,r,s){var d=t._bin;return r=t["OS/2"].version1(a,r,s),s.sxHeight=d.readShort(a,r),r+=2,s.sCapHeight=d.readShort(a,r),r+=2,s.usDefault=d.readUshort(a,r),r+=2,s.usBreak=d.readUshort(a,r),r+=2,s.usMaxContext=d.readUshort(a,r),r+=2},t["OS/2"].version5=function(a,r,s){var d=t._bin;return r=t["OS/2"].version2(a,r,s),s.usLowerOpticalPointSize=d.readUshort(a,r),r+=2,s.usUpperOpticalPointSize=d.readUshort(a,r),r+=2},t.post={},t.post.parse=function(a,r,s){var d=t._bin,h={};return h.version=d.readFixed(a,r),r+=4,h.italicAngle=d.readFixed(a,r),r+=4,h.underlinePosition=d.readShort(a,r),r+=2,h.underlineThickness=d.readShort(a,r),r+=2,h},t??={},t.U??(t.U={}),t.U.codeToGlyph=function(a,r){var s=a.cmap,d=-1;if(s.p0e4!=null?d=s.p0e4:s.p3e1!=null?d=s.p3e1:s.p1e0!=null?d=s.p1e0:s.p0e3!=null&&(d=s.p0e3),d==-1)throw"no familiar platform and encoding!";var h=s.tables[d];if(h.format==0)return r>=h.map.length?0:h.map[r];if(h.format==4){for(var c=-1,f=0;f<h.endCount.length;f++)if(r<=h.endCount[f]){c=f;break}return c==-1||h.startCount[c]>r?0:65535&(h.idRangeOffset[c]!=0?h.glyphIdArray[r-h.startCount[c]+(h.idRangeOffset[c]>>1)-(h.idRangeOffset.length-c)]:r+h.idDelta[c])}if(h.format==12){if(r>h.groups[h.groups.length-1][1])return 0;for(f=0;f<h.groups.length;f++){var m=h.groups[f];if(m[0]<=r&&r<=m[1])return m[2]+(r-m[0])}return 0}throw"unknown cmap table format "+h.format},t.U.glyphToPath=function(a,r){var s={cmds:[],crds:[]};if(a.SVG&&a.SVG.entries[r]){var d=a.SVG.entries[r];return d==null?s:(typeof d=="string"&&(d=t.SVG.toPath(d),a.SVG.entries[r]=d),d)}if(a.CFF){var h={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:a.CFF.Private?a.CFF.Private.defaultWidthX:0,open:!1},c=a.CFF,f=a.CFF.Private;if(c.ROS){for(var m=0;c.FDSelect[m+2]<=r;)m+=2;f=c.FDArray[c.FDSelect[m+1]].Private}t.U._drawCFF(a.CFF.CharStrings[r],h,c,f,s)}else a.glyf&&t.U._drawGlyf(r,a,s);return s},t.U._drawGlyf=function(a,r,s){var d=r.glyf[a];d??=r.glyf[a]=t.glyf._parseGlyf(r,a),d!=null&&(d.noc>-1?t.U._simpleGlyph(d,s):t.U._compoGlyph(d,r,s))},t.U._simpleGlyph=function(a,r){for(var s=0;s<a.noc;s++){for(var d=s==0?0:a.endPts[s-1]+1,h=a.endPts[s],c=d;c<=h;c++){var f=c==d?h:c-1,m=c==h?d:c+1,v=1&a.flags[c],g=1&a.flags[f],_=1&a.flags[m],w=a.xs[c],C=a.ys[c];if(c==d)if(v){if(!g){t.U.P.moveTo(r,w,C);continue}t.U.P.moveTo(r,a.xs[f],a.ys[f])}else g?t.U.P.moveTo(r,a.xs[f],a.ys[f]):t.U.P.moveTo(r,(a.xs[f]+w)/2,(a.ys[f]+C)/2);v?g&&t.U.P.lineTo(r,w,C):_?t.U.P.qcurveTo(r,w,C,a.xs[m],a.ys[m]):t.U.P.qcurveTo(r,w,C,(w+a.xs[m])/2,(C+a.ys[m])/2)}t.U.P.closePath(r)}},t.U._compoGlyph=function(a,r,s){for(var d=0;d<a.parts.length;d++){var h={cmds:[],crds:[]},c=a.parts[d];t.U._drawGlyf(c.glyphIndex,r,h);for(var f=c.m,m=0;m<h.crds.length;m+=2){var v=h.crds[m],g=h.crds[m+1];s.crds.push(v*f.a+g*f.b+f.tx),s.crds.push(v*f.c+g*f.d+f.ty)}for(m=0;m<h.cmds.length;m++)s.cmds.push(h.cmds[m])}},t.U._getGlyphClass=function(a,r){var s=t._lctf.getInterval(r,a);return s==-1?0:r[s+2]},t.U._applySubs=function(a,r,s,d){for(var h=a.length-r-1,c=0;c<s.tabs.length;c++)if(s.tabs[c]!=null){var f,m=s.tabs[c];if(!m.coverage||(f=t._lctf.coverageIndex(m.coverage,a[r]))!=-1){if(s.ltype==1)a[r],m.fmt==1?a[r]=a[r]+m.delta:a[r]=m.newg[f];else if(s.ltype==4)for(var v=m.vals[f],g=0;g<v.length;g++){var _=v[g],w=_.chain.length;if(!(w>h)){for(var C=!0,x=0,k=0;k<w;k++){for(;a[r+x+(1+k)]==-1;)x++;_.chain[k]!=a[r+x+(1+k)]&&(C=!1)}if(C){for(a[r]=_.nglyph,k=0;k<w+x;k++)a[r+k+1]=-1;break}}}else if(s.ltype==5&&m.fmt==2)for(var P=t._lctf.getInterval(m.cDef,a[r]),y=m.cDef[P+2],S=m.scset[y],M=0;M<S.length;M++){var A=S[M],L=A.input;if(!(L.length>h)){for(C=!0,k=0;k<L.length;k++){var F=t._lctf.getInterval(m.cDef,a[r+1+k]);if(P==-1&&m.cDef[F+2]!=L[k]){C=!1;break}}if(C){var U=A.substLookupRecords;for(g=0;g<U.length;g+=2)U[g],U[g+1]}}}else if(s.ltype==6&&m.fmt==3){if(!t.U._glsCovered(a,m.backCvg,r-m.backCvg.length)||!t.U._glsCovered(a,m.inptCvg,r)||!t.U._glsCovered(a,m.ahedCvg,r+m.inptCvg.length))continue;var ee=m.lookupRec;for(M=0;M<ee.length;M+=2){P=ee[M];var T=d[ee[M+1]];t.U._applySubs(a,r+P,T,d)}}}}},t.U._glsCovered=function(a,r,s){for(var d=0;d<r.length;d++)if(t._lctf.coverageIndex(r[d],a[s+d])==-1)return!1;return!0},t.U.glyphsToPath=function(a,r,s){for(var d={cmds:[],crds:[]},h=0,c=0;c<r.length;c++){var f=r[c];if(f!=-1){for(var m=c<r.length-1&&r[c+1]!=-1?r[c+1]:0,v=t.U.glyphToPath(a,f),g=0;g<v.crds.length;g+=2)d.crds.push(v.crds[g]+h),d.crds.push(v.crds[g+1]);for(s&&d.cmds.push(s),g=0;g<v.cmds.length;g++)d.cmds.push(v.cmds[g]);s&&d.cmds.push("X"),h+=a.hmtx.aWidth[f],c<r.length-1&&(h+=t.U.getPairAdjustment(a,f,m))}}return d},t.U.P={},t.U.P.moveTo=function(a,r,s){a.cmds.push("M"),a.crds.push(r,s)},t.U.P.lineTo=function(a,r,s){a.cmds.push("L"),a.crds.push(r,s)},t.U.P.curveTo=function(a,r,s,d,h,c,f){a.cmds.push("C"),a.crds.push(r,s,d,h,c,f)},t.U.P.qcurveTo=function(a,r,s,d,h){a.cmds.push("Q"),a.crds.push(r,s,d,h)},t.U.P.closePath=function(a){a.cmds.push("Z")},t.U._drawCFF=function(a,r,s,d,h){for(var c=r.stack,f=r.nStems,m=r.haveWidth,v=r.width,g=r.open,_=0,w=r.x,C=r.y,x=0,k=0,P=0,y=0,S=0,M=0,A=0,L=0,F=0,U=0,ee={val:0,size:0};_<a.length;){t.CFF.getCharString(a,_,ee);var T=ee.val;if(_+=ee.size,T=="o1"||T=="o18")c.length%2!=0&&!m&&(v=c.shift()+d.nominalWidthX),f+=c.length>>1,c.length=0,m=!0;else if(T=="o3"||T=="o23")c.length%2!=0&&!m&&(v=c.shift()+d.nominalWidthX),f+=c.length>>1,c.length=0,m=!0;else if(T=="o4")c.length>1&&!m&&(v=c.shift()+d.nominalWidthX,m=!0),g&&t.U.P.closePath(h),C+=c.pop(),t.U.P.moveTo(h,w,C),g=!0;else if(T=="o5")for(;c.length>0;)w+=c.shift(),C+=c.shift(),t.U.P.lineTo(h,w,C);else if(T=="o6"||T=="o7")for(var R=c.length,O=T=="o6",Z=0;Z<R;Z++){var G=c.shift();O?w+=G:C+=G,O=!O,t.U.P.lineTo(h,w,C)}else if(T=="o8"||T=="o24"){R=c.length;for(var re=0;re+6<=R;)x=w+c.shift(),k=C+c.shift(),P=x+c.shift(),y=k+c.shift(),w=P+c.shift(),C=y+c.shift(),t.U.P.curveTo(h,x,k,P,y,w,C),re+=6;T=="o24"&&(w+=c.shift(),C+=c.shift(),t.U.P.lineTo(h,w,C))}else{if(T=="o11")break;if(T=="o1234"||T=="o1235"||T=="o1236"||T=="o1237")T=="o1234"&&(k=C,P=(x=w+c.shift())+c.shift(),U=y=k+c.shift(),M=y,L=C,w=(A=(S=(F=P+c.shift())+c.shift())+c.shift())+c.shift(),t.U.P.curveTo(h,x,k,P,y,F,U),t.U.P.curveTo(h,S,M,A,L,w,C)),T=="o1235"&&(x=w+c.shift(),k=C+c.shift(),P=x+c.shift(),y=k+c.shift(),F=P+c.shift(),U=y+c.shift(),S=F+c.shift(),M=U+c.shift(),A=S+c.shift(),L=M+c.shift(),w=A+c.shift(),C=L+c.shift(),c.shift(),t.U.P.curveTo(h,x,k,P,y,F,U),t.U.P.curveTo(h,S,M,A,L,w,C)),T=="o1236"&&(x=w+c.shift(),k=C+c.shift(),P=x+c.shift(),U=y=k+c.shift(),M=y,A=(S=(F=P+c.shift())+c.shift())+c.shift(),L=M+c.shift(),w=A+c.shift(),t.U.P.curveTo(h,x,k,P,y,F,U),t.U.P.curveTo(h,S,M,A,L,w,C)),T=="o1237"&&(x=w+c.shift(),k=C+c.shift(),P=x+c.shift(),y=k+c.shift(),F=P+c.shift(),U=y+c.shift(),S=F+c.shift(),M=U+c.shift(),A=S+c.shift(),L=M+c.shift(),Math.abs(A-w)>Math.abs(L-C)?w=A+c.shift():C=L+c.shift(),t.U.P.curveTo(h,x,k,P,y,F,U),t.U.P.curveTo(h,S,M,A,L,w,C));else if(T=="o14"){if(c.length>0&&!m&&(v=c.shift()+s.nominalWidthX,m=!0),c.length==4){var X=c.shift(),V=c.shift(),D=c.shift(),B=c.shift(),q=t.CFF.glyphBySE(s,D),j=t.CFF.glyphBySE(s,B);t.U._drawCFF(s.CharStrings[q],r,s,d,h),r.x=X,r.y=V,t.U._drawCFF(s.CharStrings[j],r,s,d,h)}g&&(t.U.P.closePath(h),g=!1)}else if(T=="o19"||T=="o20")c.length%2!=0&&!m&&(v=c.shift()+d.nominalWidthX),f+=c.length>>1,c.length=0,m=!0,_+=f+7>>3;else if(T=="o21")c.length>2&&!m&&(v=c.shift()+d.nominalWidthX,m=!0),C+=c.pop(),w+=c.pop(),g&&t.U.P.closePath(h),t.U.P.moveTo(h,w,C),g=!0;else if(T=="o22")c.length>1&&!m&&(v=c.shift()+d.nominalWidthX,m=!0),w+=c.pop(),g&&t.U.P.closePath(h),t.U.P.moveTo(h,w,C),g=!0;else if(T=="o25"){for(;c.length>6;)w+=c.shift(),C+=c.shift(),t.U.P.lineTo(h,w,C);x=w+c.shift(),k=C+c.shift(),P=x+c.shift(),y=k+c.shift(),w=P+c.shift(),C=y+c.shift(),t.U.P.curveTo(h,x,k,P,y,w,C)}else if(T=="o26")for(c.length%2&&(w+=c.shift());c.length>0;)x=w,k=C+c.shift(),w=P=x+c.shift(),C=(y=k+c.shift())+c.shift(),t.U.P.curveTo(h,x,k,P,y,w,C);else if(T=="o27")for(c.length%2&&(C+=c.shift());c.length>0;)k=C,P=(x=w+c.shift())+c.shift(),y=k+c.shift(),w=P+c.shift(),C=y,t.U.P.curveTo(h,x,k,P,y,w,C);else if(T=="o10"||T=="o29"){var N=T=="o10"?d:s;if(c.length==0)console.debug("error: empty stack");else{var Y=c.pop(),z=N.Subrs[Y+N.Bias];r.x=w,r.y=C,r.nStems=f,r.haveWidth=m,r.width=v,r.open=g,t.U._drawCFF(z,r,s,d,h),w=r.x,C=r.y,f=r.nStems,m=r.haveWidth,v=r.width,g=r.open}}else if(T=="o30"||T=="o31"){var W=c.length,ne=(re=0,T=="o31");for(re+=W-(R=-3&W);re<R;)ne?(k=C,P=(x=w+c.shift())+c.shift(),C=(y=k+c.shift())+c.shift(),R-re==5?(w=P+c.shift(),re++):w=P,ne=!1):(x=w,k=C+c.shift(),P=x+c.shift(),y=k+c.shift(),w=P+c.shift(),R-re==5?(C=y+c.shift(),re++):C=y,ne=!0),t.U.P.curveTo(h,x,k,P,y,w,C),re+=4}else{if((T+"").charAt(0)=="o")throw console.debug("Unknown operation: "+T,a),T;c.push(T)}}}r.x=w,r.y=C,r.nStems=f,r.haveWidth=m,r.width=v,r.open=g};var l=t,p={Typr:l};return i.Typr=l,i.default=p,Object.defineProperty(i,"__esModule",{value:!0}),i})({}).Typr}function Kh(){return(function(i){var t=Uint8Array,l=Uint16Array,p=Uint32Array,a=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),r=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),d=function(T,R){for(var O=new l(31),Z=0;Z<31;++Z)O[Z]=R+=1<<T[Z-1];var G=new p(O[30]);for(Z=1;Z<30;++Z)for(var re=O[Z];re<O[Z+1];++re)G[re]=re-O[Z]<<5|Z;return[O,G]},h=d(a,2),c=h[0],f=h[1];c[28]=258,f[258]=28;for(var m=d(r,0)[0],v=new l(32768),g=0;g<32768;++g){var _=(43690&g)>>>1|(21845&g)<<1;_=(61680&(_=(52428&_)>>>2|(13107&_)<<2))>>>4|(3855&_)<<4,v[g]=((65280&_)>>>8|(255&_)<<8)>>>1}var w=function(T,R,O){for(var Z=T.length,G=0,re=new l(R);G<Z;++G)++re[T[G]-1];var X,V=new l(R);for(G=0;G<R;++G)V[G]=V[G-1]+re[G-1]<<1;if(O){X=new l(1<<R);var D=15-R;for(G=0;G<Z;++G)if(T[G])for(var B=G<<4|T[G],q=R-T[G],j=V[T[G]-1]++<<q,N=j|(1<<q)-1;j<=N;++j)X[v[j]>>>D]=B}else for(X=new l(Z),G=0;G<Z;++G)T[G]&&(X[G]=v[V[T[G]-1]++]>>>15-T[G]);return X},C=new t(288);for(g=0;g<144;++g)C[g]=8;for(g=144;g<256;++g)C[g]=9;for(g=256;g<280;++g)C[g]=7;for(g=280;g<288;++g)C[g]=8;var x=new t(32);for(g=0;g<32;++g)x[g]=5;var k=w(C,9,1),P=w(x,5,1),y=function(T){for(var R=T[0],O=1;O<T.length;++O)T[O]>R&&(R=T[O]);return R},S=function(T,R,O){var Z=R/8|0;return(T[Z]|T[Z+1]<<8)>>(7&R)&O},M=function(T,R){var O=R/8|0;return(T[O]|T[O+1]<<8|T[O+2]<<16)>>(7&R)},A=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],L=function(T,R,O){var Z=new Error(R||A[T]);if(Z.code=T,Error.captureStackTrace&&Error.captureStackTrace(Z,L),!O)throw Z;return Z},F=function(T,R,O){var Z=T.length;if(!Z||O&&!O.l&&Z<5)return R||new t(0);var G=!R||O,re=!O||O.i;O||(O={}),R||(R=new t(3*Z));var X,V=function(ke){var Ze=R.length;if(ke>Ze){var Je=new t(Math.max(2*Ze,ke));Je.set(R),R=Je}},D=O.f||0,B=O.p||0,q=O.b||0,j=O.l,N=O.d,Y=O.m,z=O.n,W=8*Z;do{if(!j){O.f=D=S(T,B,1);var ne=S(T,B+1,3);if(B+=3,!ne){var fe=T[(ie=((X=B)/8|0)+(7&X&&1)+4)-4]|T[ie-3]<<8,le=ie+fe;if(le>Z){re&&L(0);break}G&&V(q+fe),R.set(T.subarray(ie,le),q),O.b=q+=fe,O.p=B=8*le;continue}if(ne==1)j=k,N=P,Y=9,z=5;else if(ne==2){var J=S(T,B,31)+257,_e=S(T,B+10,15)+4,xe=J+S(T,B+5,31)+1;B+=14;for(var oe=new t(xe),pe=new t(19),ue=0;ue<_e;++ue)pe[s[ue]]=S(T,B+3*ue,7);B+=3*_e;var te=y(pe),de=(1<<te)-1,ve=w(pe,te,1);for(ue=0;ue<xe;){var ie,Me=ve[S(T,B,de)];if(B+=15&Me,(ie=Me>>>4)<16)oe[ue++]=ie;else{var ce=0,me=0;for(ie==16?(me=3+S(T,B,3),B+=2,ce=oe[ue-1]):ie==17?(me=3+S(T,B,7),B+=3):ie==18&&(me=11+S(T,B,127),B+=7);me--;)oe[ue++]=ce}}var he=oe.subarray(0,J),Pe=oe.subarray(J);Y=y(he),z=y(Pe),j=w(he,Y,1),N=w(Pe,z,1)}else L(1);if(B>W){re&&L(0);break}}G&&V(q+131072);for(var Oe=(1<<Y)-1,se=(1<<z)-1,Se=B;;Se=B){var ye=(ce=j[M(T,B)&Oe])>>>4;if((B+=15&ce)>W){re&&L(0);break}if(ce||L(2),ye<256)R[q++]=ye;else{if(ye==256){Se=B,j=null;break}var Be=ye-254;if(ye>264){var Ge=a[ue=ye-257];Be=S(T,B,(1<<Ge)-1)+c[ue],B+=Ge}var He=N[M(T,B)&se],ge=He>>>4;if(He||L(3),B+=15&He,Pe=m[ge],ge>3&&(Ge=r[ge],Pe+=M(T,B)&(1<<Ge)-1,B+=Ge),B>W){re&&L(0);break}G&&V(q+131072);for(var Le=q+Be;q<Le;q+=4)R[q]=R[q-Pe],R[q+1]=R[q+1-Pe],R[q+2]=R[q+2-Pe],R[q+3]=R[q+3-Pe];q=Le}}O.l=j,O.p=Se,O.b=q,j&&(D=1,O.m=Y,O.d=N,O.n=z)}while(!D);return q==R.length?R:(function(ke,Ze,Je){(Ze==null||Ze<0)&&(Ze=0),(Je==null||Je>ke.length)&&(Je=ke.length);var Ie=new(ke instanceof l?l:ke instanceof p?p:t)(Je-Ze);return Ie.set(ke.subarray(Ze,Je)),Ie})(R,0,q)},U=new t(0),ee=typeof TextDecoder<"u"&&new TextDecoder;try{ee.decode(U,{stream:!0})}catch{}return i.convert_streams=function(T){var R=new DataView(T),O=0;function Z(){var J=R.getUint16(O);return O+=2,J}function G(){var J=R.getUint32(O);return O+=4,J}function re(J){fe.setUint16(le,J),le+=2}function X(J){fe.setUint32(le,J),le+=4}for(var V={signature:G(),flavor:G(),length:G(),numTables:Z(),reserved:Z(),totalSfntSize:G(),majorVersion:Z(),minorVersion:Z(),metaOffset:G(),metaLength:G(),metaOrigLength:G(),privOffset:G(),privLength:G()},D=0;Math.pow(2,D)<=V.numTables;)D++;D--;for(var B=16*Math.pow(2,D),q=16*V.numTables-B,j=12,N=[],Y=0;Y<V.numTables;Y++)N.push({tag:G(),offset:G(),compLength:G(),origLength:G(),origChecksum:G()}),j+=16;var z,W=new Uint8Array(12+16*N.length+N.reduce((function(J,_e){return J+_e.origLength+4}),0)),ne=W.buffer,fe=new DataView(ne),le=0;return X(V.flavor),re(V.numTables),re(B),re(D),re(q),N.forEach((function(J){X(J.tag),X(J.origChecksum),X(j),X(J.origLength),J.outOffset=j,(j+=J.origLength)%4!=0&&(j+=4-j%4)})),N.forEach((function(J){var _e,xe=T.slice(J.offset,J.offset+J.compLength);if(J.compLength!=J.origLength){var oe=new Uint8Array(J.origLength);_e=new Uint8Array(xe,2),F(_e,oe)}else oe=new Uint8Array(xe);W.set(oe,J.outOffset);var pe=0;(j=J.outOffset+J.origLength)%4!=0&&(pe=4-j%4),W.set(new Uint8Array(pe).buffer,J.outOffset+J.origLength),z=j+pe})),ne.slice(0,z)},Object.defineProperty(i,"__esModule",{value:!0}),i})({}).convert_streams}function Xh(i,t){const l={M:2,L:2,Q:4,C:6,Z:0},p={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},a=1,r=2,s=4,d=8,h=16,c=32;let f;function m(A){if(!f){const L={R:r,L:a,D:s,C:h,U:c,T:d};f=new Map;for(let F in p){let U=0;p[F].split(",").forEach(ee=>{let[T,R]=ee.split("+");T=parseInt(T,36),R=R?parseInt(R,36):0,f.set(U+=T,L[F]);for(let O=R;O--;)f.set(++U,L[F])})}}return f.get(A)||c}const v=1,g=2,_=3,w=4,C=[null,"isol","init","fina","medi"];function x(A){const L=new Uint8Array(A.length);let F=c,U=v,ee=-1;for(let T=0;T<A.length;T++){const R=A.codePointAt(T);let O=m(R)|0,Z=v;O&d||(F&21?O&22?(Z=_,(U===v||U===_)&&L[ee]++):O&33&&(U===g||U===w)&&L[ee]--:F&34&&(U===g||U===w)&&L[ee]--,U=L[T]=Z,F=O,ee=T,R>65535&&T++)}return L}function k(A,L){const F=[];for(let ee=0;ee<L.length;ee++){const T=L.codePointAt(ee);T>65535&&ee++,F.push(i.U.codeToGlyph(A,T))}const U=A.GSUB;if(U){const{lookupList:ee,featureList:T}=U;let R;const O=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,Z=[];T.forEach(G=>{if(O.test(G.tag))for(let re=0;re<G.tab.length;re++){if(Z[G.tab[re]])continue;Z[G.tab[re]]=!0;const X=ee[G.tab[re]],V=/^(isol|init|fina|medi)$/.test(G.tag);V&&!R&&(R=x(L));for(let D=0;D<F.length;D++)(!R||!V||C[R[D]]===G.tag)&&i.U._applySubs(F,D,X,ee)}})}return F}function P(A,L){const F=new Int16Array(L.length*3);let U=0;for(;U<L.length;U++){const O=L[U];if(O===-1)continue;F[U*3+2]=A.hmtx.aWidth[O];const Z=A.GPOS;if(Z){const G=Z.lookupList;for(let re=0;re<G.length;re++){const X=G[re];for(let V=0;V<X.tabs.length;V++){const D=X.tabs[V];if(X.ltype===1){if(i._lctf.coverageIndex(D.coverage,O)!==-1&&D.pos){R(D.pos,U);break}}else if(X.ltype===2){let B=null,q=ee();if(q!==-1){const j=i._lctf.coverageIndex(D.coverage,L[q]);if(j!==-1){if(D.fmt===1){const N=D.pairsets[j];for(let Y=0;Y<N.length;Y++)N[Y].gid2===O&&(B=N[Y])}else if(D.fmt===2){const N=i.U._getGlyphClass(L[q],D.classDef1),Y=i.U._getGlyphClass(O,D.classDef2);B=D.matrix[N][Y]}if(B){B.val1&&R(B.val1,q),B.val2&&R(B.val2,U);break}}}}else if(X.ltype===4){const B=i._lctf.coverageIndex(D.markCoverage,O);if(B!==-1){const q=ee(T),j=q===-1?-1:i._lctf.coverageIndex(D.baseCoverage,L[q]);if(j!==-1){const N=D.markArray[B],Y=D.baseArray[j][N.markClass];F[U*3]=Y.x-N.x+F[q*3]-F[q*3+2],F[U*3+1]=Y.y-N.y+F[q*3+1];break}}}else if(X.ltype===6){const B=i._lctf.coverageIndex(D.mark1Coverage,O);if(B!==-1){const q=ee();if(q!==-1){const j=L[q];if(y(A,j)===3){const N=i._lctf.coverageIndex(D.mark2Coverage,j);if(N!==-1){const Y=D.mark1Array[B],z=D.mark2Array[N][Y.markClass];F[U*3]=z.x-Y.x+F[q*3]-F[q*3+2],F[U*3+1]=z.y-Y.y+F[q*3+1];break}}}}}}}}else if(A.kern&&!A.cff){const G=ee();if(G!==-1){const re=A.kern.glyph1.indexOf(L[G]);if(re!==-1){const X=A.kern.rval[re].glyph2.indexOf(O);X!==-1&&(F[G*3+2]+=A.kern.rval[re].vals[X])}}}}return F;function ee(O){for(let Z=U-1;Z>=0;Z--)if(L[Z]!==-1&&(!O||O(L[Z])))return Z;return-1}function T(O){return y(A,O)===1}function R(O,Z){for(let G=0;G<3;G++)F[Z*3+G]+=O[G]||0}}function y(A,L){const F=A.GDEF&&A.GDEF.glyphClassDef;return F?i.U._getGlyphClass(L,F):0}function S(...A){for(let L=0;L<A.length;L++)if(typeof A[L]=="number")return A[L]}function M(A){const L=Object.create(null),F=A["OS/2"],U=A.hhea,ee=A.head.unitsPerEm,T=S(F&&F.sTypoAscender,U&&U.ascender,ee),R={unitsPerEm:ee,ascender:T,descender:S(F&&F.sTypoDescender,U&&U.descender,0),capHeight:S(F&&F.sCapHeight,T),xHeight:S(F&&F.sxHeight,T),lineGap:S(F&&F.sTypoLineGap,U&&U.lineGap),supportsCodePoint(O){return i.U.codeToGlyph(A,O)>0},forEachGlyph(O,Z,G,re){let X=0;const V=1/R.unitsPerEm*Z,D=k(A,O);let B=0;const q=P(A,D);return D.forEach((j,N)=>{if(j!==-1){let Y=L[j];if(!Y){const{cmds:z,crds:W}=i.U.glyphToPath(A,j);let ne="",fe=0;for(let oe=0,pe=z.length;oe<pe;oe++){const ue=l[z[oe]];ne+=z[oe];for(let te=1;te<=ue;te++)ne+=(te>1?",":"")+W[fe++]}let le,J,_e,xe;if(W.length){le=J=1/0,_e=xe=-1/0;for(let oe=0,pe=W.length;oe<pe;oe+=2){let ue=W[oe],te=W[oe+1];ue<le&&(le=ue),te<J&&(J=te),ue>_e&&(_e=ue),te>xe&&(xe=te)}}else le=_e=J=xe=0;Y=L[j]={index:j,advanceWidth:A.hmtx.aWidth[j],xMin:le,yMin:J,xMax:_e,yMax:xe,path:ne}}re.call(null,Y,X+q[N*3]*V,q[N*3+1]*V,B),X+=q[N*3+2]*V,G&&(X+=G*Z)}B+=O.codePointAt(B)>65535?2:1}),X}};return R}return function(L){const F=new Uint8Array(L,0,4),U=i._bin.readASCII(F,0,4);if(U==="wOFF")L=t(L);else if(U==="wOF2")throw new Error("woff2 fonts not supported");return M(i.parse(L)[0])}}var qh=Un({name:"Typr Font Parser",dependencies:[Wh,Kh,Xh],init(i,t,l){return l(i(),t())}});function Yh(){return(function(i){var t=function(){this.buckets=new Map};t.prototype.add=function(P){var y=P>>5;this.buckets.set(y,(this.buckets.get(y)||0)|1<<(31&P))},t.prototype.has=function(P){var y=this.buckets.get(P>>5);return y!==void 0&&(y&1<<(31&P))!=0},t.prototype.serialize=function(){var P=[];return this.buckets.forEach((function(y,S){P.push((+S).toString(36)+":"+y.toString(36))})),P.join(",")},t.prototype.deserialize=function(P){var y=this;this.buckets.clear(),P.split(",").forEach((function(S){var M=S.split(":");y.buckets.set(parseInt(M[0],36),parseInt(M[1],36))}))};var l=Math.pow(2,8),p=l-1,a=~p;function r(P){var y=(function(M){return M&a})(P).toString(16),S=(function(M){return(M&a)+l-1})(P).toString(16);return"codepoint-index/plane"+(P>>16)+"/"+y+"-"+S+".json"}function s(P,y){var S=P&p,M=y.codePointAt(S/6|0);return((M=(M||48)-48)&1<<S%6)!=0}function d(P,y){var S;(S=P,S.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(M){return M.split("-").map((function(A){return parseInt(A.trim(),16)}))}))).forEach((function(M){var A=M[0],L=M[1];L===void 0&&(L=A),y(A,L)}))}function h(P,y){d(P,(function(S,M){for(var A=S;A<=M;A++)y(A)}))}var c={},f={},m=new WeakMap,v="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function g(P){var y=m.get(P);return y||(y=new t,h(P.ranges,(function(S){return y.add(S)})),m.set(P,y)),y}var _,w=new Map;function C(P,y,S){return P[y]?y:P[S]?S:(function(M){for(var A in M)return A})(P)}function x(P,y){var S=y;if(!P.includes(S)){S=1/0;for(var M=0;M<P.length;M++)Math.abs(P[M]-y)<Math.abs(S-y)&&(S=P[M])}return S}function k(P){return _||(_=new Set,h("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(y){_.add(y)}))),_.has(P)}return i.CodePointSet=t,i.clearCache=function(){c={},f={}},i.getFontsForString=function(P,y){y===void 0&&(y={});var S,M=y.lang;M===void 0&&(M=/\p{Script=Hangul}/u.test(S=P)?"ko":/\p{Script=Hiragana}|\p{Script=Katakana}/u.test(S)?"ja":"en");var A=y.category;A===void 0&&(A="sans-serif");var L=y.style;L===void 0&&(L="normal");var F=y.weight;F===void 0&&(F=400);var U=(y.dataUrl||v).replace(/\/$/g,""),ee=new Map,T=new Uint8Array(P.length),R={},O={},Z=new Array(P.length),G=new Map,re=!1;function X(B){var q=w.get(B);return q||(q=fetch(U+"/"+B).then((function(j){if(!j.ok)throw new Error(j.statusText);return j.json().then((function(N){if(!Array.isArray(N)||N[0]!==1)throw new Error("Incorrect schema version; need 1, got "+N[0]);return N[1]}))})).catch((function(j){if(U!==v)return re||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+U+'", trying default CDN. '+j.message),re=!0),U=v,w.delete(B),X(B);throw j})),w.set(B,q)),q}for(var V=function(B){var q=P.codePointAt(B),j=r(q);Z[B]=j,c[j]||G.has(j)||G.set(j,X(j).then((function(N){c[j]=N}))),q>65535&&(B++,D=B)},D=0;D<P.length;D++)V(D);return Promise.all(G.values()).then((function(){G.clear();for(var B=function(j){var N=P.codePointAt(j),Y=null,z=c[Z[j]],W=void 0;for(var ne in z){var fe=O[ne];if(fe===void 0&&(fe=O[ne]=new RegExp(ne).test(M||"en")),fe){for(var le in W=ne,z[ne])if(s(N,z[ne][le])){Y=le;break}break}}if(!Y){e:for(var J in z)if(J!==W){for(var _e in z[J])if(s(N,z[J][_e])){Y=_e;break e}}}Y||(console.debug("No font coverage for U+"+N.toString(16)),Y="latin"),Z[j]=Y,f[Y]||G.has(Y)||G.set(Y,X("font-meta/"+Y+".json").then((function(xe){f[Y]=xe}))),N>65535&&(j++,q=j)},q=0;q<P.length;q++)B(q);return Promise.all(G.values())})).then((function(){for(var B,q=null,j=0;j<P.length;j++){var N=P.codePointAt(j);if(q&&(k(N)||g(q).has(N)))T[j]=T[j-1];else{q=f[Z[j]];var Y=R[q.id];if(!Y){var z=q.typeforms,W=C(z,A,"sans-serif"),ne=C(z[W],L,"normal"),fe=x((B=z[W])===null||B===void 0?void 0:B[ne],F);Y=R[q.id]=U+"/font-files/"+q.id+"/"+W+"."+ne+"."+fe+".woff"}var le=ee.get(Y);le??(le=ee.size,ee.set(Y,le)),T[j]=le}N>65535&&(j++,T[j]=T[j-1])}return{fontUrls:Array.from(ee.keys()),chars:T}}))},Object.defineProperty(i,"__esModule",{value:!0}),i})({})}function Zh(i,t){const l=Object.create(null),p=Object.create(null);function a(s,d){const h=c=>{console.error(`Failure loading font ${s}`,c)};try{const c=new XMLHttpRequest;c.open("get",s,!0),c.responseType="arraybuffer",c.onload=function(){if(c.status>=400)h(new Error(c.statusText));else if(c.status>0)try{const f=i(c.response);f.src=s,d(f)}catch(f){h(f)}},c.onerror=h,c.send()}catch(c){h(c)}}function r(s,d){let h=l[s];h?d(h):p[s]?p[s].push(d):(p[s]=[d],a(s,c=>{c.src=s,l[s]=c,p[s].forEach(f=>f(c)),delete p[s]}))}return function(s,d,{lang:h,fonts:c=[],style:f="normal",weight:m="normal",unicodeFontsURL:v}={}){const g=new Uint8Array(s.length),_=[];s.length||k();const w=new Map,C=[];if(f!=="italic"&&(f="normal"),typeof m!="number"&&(m=m==="bold"?700:400),c&&!Array.isArray(c)&&(c=[c]),c=c.slice().filter(y=>!y.lang||y.lang.test(h)).reverse(),c.length){let A=0;(function L(F=0){for(let U=F,ee=s.length;U<ee;U++){const T=s.codePointAt(U);if(A===1&&_[g[U-1]].supportsCodePoint(T)||U>0&&/\s/.test(s[U]))g[U]=g[U-1],A===2&&(C[C.length-1][1]=U);else for(let R=g[U],O=c.length;R<=O;R++)if(R===O){const Z=A===2?C[C.length-1]:C[C.length]=[U,U];Z[1]=U,A=2}else{g[U]=R;const{src:Z,unicodeRange:G}=c[R];if(!G||P(T,G)){const re=l[Z];if(!re){r(Z,()=>{L(U)});return}if(re.supportsCodePoint(T)){let X=w.get(re);typeof X!="number"&&(X=_.length,_.push(re),w.set(re,X)),g[U]=X,A=1;break}}}T>65535&&U+1<ee&&(g[U+1]=g[U],U++,A===2&&(C[C.length-1][1]=U))}x()})()}else C.push([0,s.length-1]),x();function x(){if(C.length){const y=C.map(S=>s.substring(S[0],S[1]+1)).join(`
`);t.getFontsForString(y,{lang:h||void 0,style:f,weight:m,dataUrl:v}).then(({fontUrls:S,chars:M})=>{const A=_.length;let L=0;C.forEach(U=>{for(let ee=0,T=U[1]-U[0];ee<=T;ee++)g[U[0]+ee]=M[L++]+A;L++});let F=0;S.forEach((U,ee)=>{r(U,T=>{_[ee+A]=T,++F===S.length&&k()})})})}else k()}function k(){d({chars:g,fonts:_})}function P(y,S){for(let M=0;M<S.length;M++){const[A,L=A]=S[M];if(A<=y&&y<=L)return!0}return!1}}}var Jh=Un({name:"FontResolver",dependencies:[Zh,qh,Yh],init(i,t,l){return i(t,l())}});function Qh(i,t){const p=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,a="[^\\S\\u00A0]",r=new RegExp(`${a}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function s({text:_,lang:w,fonts:C,style:x,weight:k,preResolvedFonts:P,unicodeFontsURL:y},S){const M=({chars:A,fonts:L})=>{let F,U;const ee=[];for(let T=0;T<A.length;T++)A[T]!==U?(U=A[T],ee.push(F={start:T,end:T,fontObj:L[A[T]]})):F.end=T;S(ee)};P?M(P):i(_,M,{lang:w,fonts:C,style:x,weight:k,unicodeFontsURL:y})}function d({text:_="",font:w,lang:C,sdfGlyphSize:x=64,fontSize:k=400,fontWeight:P=1,fontStyle:y="normal",letterSpacing:S=0,lineHeight:M="normal",maxWidth:A=1/0,direction:L,textAlign:F="left",textIndent:U=0,whiteSpace:ee="normal",overflowWrap:T="normal",anchorX:R=0,anchorY:O=0,metricsOnly:Z=!1,unicodeFontsURL:G,preResolvedFonts:re=null,includeCaretPositions:X=!1,chunkedBoundsSize:V=8192,colorRanges:D=null},B){const q=m(),j={fontLoad:0,typesetting:0};_.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),_=_.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),k=+k,S=+S,A=+A,M=M||"normal",U=+U,s({text:_,lang:C,style:y,weight:P,fonts:typeof w=="string"?[{src:w}]:w,unicodeFontsURL:G,preResolvedFonts:re},N=>{j.fontLoad=m()-q;const Y=isFinite(A);let z=null,W=null,ne=null,fe=null,le=null,J=null,_e=null,xe=null,oe=0,pe=0,ue=ee!=="nowrap";const te=new Map,de=m();let ve=U,ie=0,Me=new v;const ce=[Me];N.forEach(se=>{const{fontObj:Se}=se,{ascender:ye,descender:Be,unitsPerEm:Ge,lineGap:He,capHeight:ge,xHeight:Le}=Se;let ke=te.get(Se);if(!ke){const Fe=k/Ge,Ne=M==="normal"?(ye-Be+He)*Fe:M*k,Gt=(Ne-(ye-Be)*Fe)/2,Re=Math.min(Ne,(ye-Be)*Fe),Ee=(ye+Be)/2*Fe+Re/2;ke={index:te.size,src:Se.src,fontObj:Se,fontSizeMult:Fe,unitsPerEm:Ge,ascender:ye*Fe,descender:Be*Fe,capHeight:ge*Fe,xHeight:Le*Fe,lineHeight:Ne,baseline:-Gt-ye*Fe,caretTop:Ee,caretBottom:Ee-Re},te.set(Se,ke)}const{fontSizeMult:Ze}=ke,Je=_.slice(se.start,se.end+1);let Ie,Ve;Se.forEachGlyph(Je,k,S,(Fe,Ne,Gt,Re)=>{Ne+=ie,Re+=se.start,Ie=Ne,Ve=Fe;const Ee=_.charAt(Re),Qe=Fe.advanceWidth*Ze,at=Me.count;let Ae;if("isEmpty"in Fe||(Fe.isWhitespace=!!Ee&&new RegExp(a).test(Ee),Fe.canBreakAfter=!!Ee&&r.test(Ee),Fe.isEmpty=Fe.xMin===Fe.xMax||Fe.yMin===Fe.yMax||p.test(Ee)),!Fe.isWhitespace&&!Fe.isEmpty&&pe++,ue&&Y&&!Fe.isWhitespace&&Ne+Qe+ve>A&&at){if(Me.glyphAt(at-1).glyphObj.canBreakAfter)Ae=new v,ve=-Ne;else for(let ut=at;ut--;)if(ut===0&&T==="break-word"){Ae=new v,ve=-Ne;break}else if(Me.glyphAt(ut).glyphObj.canBreakAfter){Ae=Me.splitAt(ut+1);const $e=Ae.glyphAt(0).x;ve-=$e;for(let rt=Ae.count;rt--;)Ae.glyphAt(rt).x-=$e;break}Ae&&(Me.isSoftWrapped=!0,Me=Ae,ce.push(Me),oe=A)}let We=Me.glyphAt(Me.count);We.glyphObj=Fe,We.x=Ne+ve,We.y=Gt,We.width=Qe,We.charIndex=Re,We.fontData=ke,Ee===`
`&&(Me=new v,ce.push(Me),ve=-(Ne+Qe+S*k)+U)}),ie=Ie+Ve.advanceWidth*Ze+S*k});let me=0;ce.forEach(se=>{let Se=!0;for(let ye=se.count;ye--;){const Be=se.glyphAt(ye);Se&&!Be.glyphObj.isWhitespace&&(se.width=Be.x+Be.width,se.width>oe&&(oe=se.width),Se=!1);let{lineHeight:Ge,capHeight:He,xHeight:ge,baseline:Le}=Be.fontData;Ge>se.lineHeight&&(se.lineHeight=Ge);const ke=Le-se.baseline;ke<0&&(se.baseline+=ke,se.cap+=ke,se.ex+=ke),se.cap=Math.max(se.cap,se.baseline+He),se.ex=Math.max(se.ex,se.baseline+ge)}se.baseline-=me,se.cap-=me,se.ex-=me,me+=se.lineHeight});let he=0,Pe=0;if(R&&(typeof R=="number"?he=-R:typeof R=="string"&&(he=-oe*(R==="left"?0:R==="center"?.5:R==="right"?1:c(R)))),O&&(typeof O=="number"?Pe=-O:typeof O=="string"&&(Pe=O==="top"?0:O==="top-baseline"?-ce[0].baseline:O==="top-cap"?-ce[0].cap:O==="top-ex"?-ce[0].ex:O==="middle"?me/2:O==="bottom"?me:O==="bottom-baseline"?-ce[ce.length-1].baseline:c(O)*me)),!Z){const se=t.getEmbeddingLevels(_,L);z=new Uint16Array(pe),W=new Uint8Array(pe),ne=new Float32Array(pe*2),fe={},_e=[1/0,1/0,-1/0,-1/0],xe=[],X&&(J=new Float32Array(_.length*4)),D&&(le=new Uint8Array(pe*3));let Se=0,ye=-1,Be=-1,Ge,He;if(ce.forEach((ge,Le)=>{let{count:ke,width:Ze}=ge;if(ke>0){let Je=0;for(let Re=ke;Re--&&ge.glyphAt(Re).glyphObj.isWhitespace;)Je++;let Ie=0,Ve=0;if(F==="center")Ie=(oe-Ze)/2;else if(F==="right")Ie=oe-Ze;else if(F==="justify"&&ge.isSoftWrapped){let Re=0;for(let Ee=ke-Je;Ee--;)ge.glyphAt(Ee).glyphObj.isWhitespace&&Re++;Ve=(oe-Ze)/Re}if(Ve||Ie){let Re=0;for(let Ee=0;Ee<ke;Ee++){let Qe=ge.glyphAt(Ee);const at=Qe.glyphObj;Qe.x+=Ie+Re,Ve!==0&&at.isWhitespace&&Ee<ke-Je&&(Re+=Ve,Qe.width+=Ve)}}const Fe=t.getReorderSegments(_,se,ge.glyphAt(0).charIndex,ge.glyphAt(ge.count-1).charIndex);for(let Re=0;Re<Fe.length;Re++){const[Ee,Qe]=Fe[Re];let at=1/0,Ae=-1/0;for(let We=0;We<ke;We++)if(ge.glyphAt(We).charIndex>=Ee){let ut=We,$e=We;for(;$e<ke;$e++){let rt=ge.glyphAt($e);if(rt.charIndex>Qe)break;$e<ke-Je&&(at=Math.min(at,rt.x),Ae=Math.max(Ae,rt.x+rt.width))}for(let rt=ut;rt<$e;rt++){const ct=ge.glyphAt(rt);ct.x=Ae-(ct.x+ct.width-at)}break}}let Ne;const Gt=Re=>Ne=Re;for(let Re=0;Re<ke;Re++){const Ee=ge.glyphAt(Re);Ne=Ee.glyphObj;const Qe=Ne.index,at=se.levels[Ee.charIndex]&1;if(at){const Ae=t.getMirroredCharacter(_[Ee.charIndex]);Ae&&Ee.fontData.fontObj.forEachGlyph(Ae,0,0,Gt)}if(X){const{charIndex:Ae,fontData:We}=Ee,ut=Ee.x+he,$e=Ee.x+Ee.width+he;J[Ae*4]=at?$e:ut,J[Ae*4+1]=at?ut:$e,J[Ae*4+2]=ge.baseline+We.caretBottom+Pe,J[Ae*4+3]=ge.baseline+We.caretTop+Pe;const rt=Ae-ye;rt>1&&f(J,ye,rt),ye=Ae}if(D){const{charIndex:Ae}=Ee;for(;Ae>Be;)Be++,D.hasOwnProperty(Be)&&(He=D[Be])}if(!Ne.isWhitespace&&!Ne.isEmpty){const Ae=Se++,{fontSizeMult:We,src:ut,index:$e}=Ee.fontData,rt=fe[ut]||(fe[ut]={});rt[Qe]||(rt[Qe]={path:Ne.path,pathBounds:[Ne.xMin,Ne.yMin,Ne.xMax,Ne.yMax]});const ct=Ee.x+he,Zt=Ee.y+ge.baseline+Pe;ne[Ae*2]=ct,ne[Ae*2+1]=Zt;const Ut=ct+Ne.xMin*We,Jt=Zt+Ne.yMin*We,Lt=ct+Ne.xMax*We,Dt=Zt+Ne.yMax*We;Ut<_e[0]&&(_e[0]=Ut),Jt<_e[1]&&(_e[1]=Jt),Lt>_e[2]&&(_e[2]=Lt),Dt>_e[3]&&(_e[3]=Dt),Ae%V===0&&(Ge={start:Ae,end:Ae,rect:[1/0,1/0,-1/0,-1/0]},xe.push(Ge)),Ge.end++;const kt=Ge.rect;if(Ut<kt[0]&&(kt[0]=Ut),Jt<kt[1]&&(kt[1]=Jt),Lt>kt[2]&&(kt[2]=Lt),Dt>kt[3]&&(kt[3]=Dt),z[Ae]=Qe,W[Ae]=$e,D){const pr=Ae*3;le[pr]=He>>16&255,le[pr+1]=He>>8&255,le[pr+2]=He&255}}}}}),J){const ge=_.length-ye;ge>1&&f(J,ye,ge)}}const Oe=[];te.forEach(({index:se,src:Se,unitsPerEm:ye,ascender:Be,descender:Ge,lineHeight:He,capHeight:ge,xHeight:Le})=>{Oe[se]={src:Se,unitsPerEm:ye,ascender:Be,descender:Ge,lineHeight:He,capHeight:ge,xHeight:Le}}),j.typesetting=m()-de,B({glyphIds:z,glyphFontIndices:W,glyphPositions:ne,glyphData:fe,fontData:Oe,caretPositions:J,glyphColors:le,chunkedBounds:xe,fontSize:k,topBaseline:Pe+ce[0].baseline,blockBounds:[he,Pe-me,he+oe,Pe],visibleBounds:_e,timings:j})})}function h(_,w){d({..._,metricsOnly:!0},C=>{const[x,k,P,y]=C.blockBounds;w({width:P-x,height:y-k})})}function c(_){let w=_.match(/^([\d.]+)%$/),C=w?parseFloat(w[1]):NaN;return isNaN(C)?0:C/100}function f(_,w,C){const x=_[w*4],k=_[w*4+1],P=_[w*4+2],y=_[w*4+3],S=(k-x)/C;for(let M=0;M<C;M++){const A=(w+M)*4;_[A]=x+S*M,_[A+1]=x+S*(M+1),_[A+2]=P,_[A+3]=y}}function m(){return(self.performance||Date).now()}function v(){this.data=[]}const g=["glyphObj","x","y","width","charIndex","fontData"];return v.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/g.length)},glyphAt(_){let w=v.flyweight;return w.data=this.data,w.index=_,w},splitAt(_){let w=new v;return w.data=this.data.splice(_*g.length),w}},v.flyweight=g.reduce((_,w,C,x)=>(Object.defineProperty(_,w,{get(){return this.data[this.index*g.length+C]},set(k){this.data[this.index*g.length+C]=k}}),_),{data:null,index:0}),{typeset:d,measure:h}}var en=()=>(self.performance||Date).now(),Hi=el(),ps;function $h(i,t,l,p,a,r,s,d,h,c,f=!0){return f?tf(i,t,l,p,a,r,s,d,h,c).then(null,m=>(ps||(console.warn("WebGL SDF generation failed, falling back to JS",m),ps=!0),ms(i,t,l,p,a,r,s,d,h,c))):ms(i,t,l,p,a,r,s,d,h,c)}var Ri=[],ef=5,Oa=0;function rl(){const i=en();for(;Ri.length&&en()-i<ef;)Ri.shift()();Oa=Ri.length?setTimeout(rl,0):0}var tf=(...i)=>new Promise((t,l)=>{Ri.push(()=>{const p=en();try{Hi.webgl.generateIntoCanvas(...i),t({timing:en()-p})}catch(a){l(a)}}),Oa||(Oa=setTimeout(rl,0))}),rf=4,nf=2e3,vs={},af=0;function ms(i,t,l,p,a,r,s,d,h,c){const f="TroikaTextSDFGenerator_JS_"+af++%rf;let m=vs[f];return m||(m=vs[f]={workerModule:Un({name:f,workerId:f,dependencies:[el,en],init(v,g){const _=v().javascript.generate;return function(...w){const C=g();return{textureData:_(...w),timing:g()-C}}},getTransferables(v){return[v.textureData.buffer]}}),requests:0,idleTimer:null}),m.requests++,clearTimeout(m.idleTimer),m.workerModule(i,t,l,p,a,r).then(({textureData:v,timing:g})=>{const _=en(),w=new Uint8Array(v.length*4);for(let C=0;C<v.length;C++)w[C*4+c]=v[C];return Hi.webglUtils.renderImageData(s,w,d,h,i,t,1<<3-c),g+=en()-_,--m.requests===0&&(m.idleTimer=setTimeout(()=>{Fh(f)},nf)),{timing:g}})}function of(i){i._warm||(Hi.webgl.isSupported(i),i._warm=!0)}var sf=Hi.webglUtils.resizeWebGLCanvasWithoutClearing,Qr={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},lf=new ft,cf=!1;function Dn(){return(self.performance||Date).now()}var gs=Object.create(null);function nl(i,t){cf=!0,i=hf({},i);const l=Dn(),{defaultFontURL:p}=Qr,a=[];if(p&&a.push({label:"default",src:bs(p)}),i.font&&a.push({label:"user",src:bs(i.font)}),i.font=a,i.text=""+i.text,i.sdfGlyphSize=i.sdfGlyphSize||Qr.sdfGlyphSize,i.unicodeFontsURL=i.unicodeFontsURL||Qr.unicodeFontsURL,i.colorRanges!=null){let v={};for(let g in i.colorRanges)if(i.colorRanges.hasOwnProperty(g)){let _=i.colorRanges[g];typeof _!="number"&&(_=lf.set(_).getHex()),v[g]=_}i.colorRanges=v}Object.freeze(i);const{textureWidth:r,sdfExponent:s}=Qr,{sdfGlyphSize:d}=i,h=r/d*4;let c=gs[d];if(!c){const v=document.createElement("canvas");v.width=r,v.height=d*256/h,c=gs[d]={glyphCount:0,sdfGlyphSize:d,sdfCanvas:v,sdfTexture:new Gs(v,void 0,void 0,void 0,Jo,Jo),contextLost:!1,glyphsByFont:new Map},c.sdfTexture.generateMipmaps=!1,df(c)}const{sdfTexture:f,sdfCanvas:m}=c;(Qr.useWorker?ol:pf)(i).then(v=>{const{glyphIds:g,glyphFontIndices:_,fontData:w,glyphPositions:C,fontSize:x,timings:k}=v,P=[],y=new Float32Array(g.length*4);let S=0,M=0;const A=Dn(),L=w.map(R=>{let O=c.glyphsByFont.get(R.src);return O||c.glyphsByFont.set(R.src,O=new Map),O});g.forEach((R,O)=>{const Z=_[O],{src:G,unitsPerEm:re}=w[Z];let X=L[Z].get(R);if(!X){const{path:j,pathBounds:N}=v.glyphData[G][R],Y=Math.max(N[2]-N[0],N[3]-N[1])/d*(Qr.sdfMargin*d+.5),z=c.glyphCount++,W=[N[0]-Y,N[1]-Y,N[2]+Y,N[3]+Y];L[Z].set(R,X={path:j,atlasIndex:z,sdfViewBox:W}),P.push(X)}const{sdfViewBox:V}=X,D=C[M++],B=C[M++],q=x/re;y[S++]=D+V[0]*q,y[S++]=B+V[1]*q,y[S++]=D+V[2]*q,y[S++]=B+V[3]*q,g[O]=X.atlasIndex}),k.quads=(k.quads||0)+(Dn()-A);const F=Dn();k.sdf={};const U=m.height,ee=Math.ceil(c.glyphCount/h),T=Math.pow(2,Math.ceil(Math.log2(ee*d)));T>U&&(console.info(`Increasing SDF texture size ${U}->${T}`),sf(m,r,T),f.dispose()),Promise.all(P.map(R=>il(R,c,i.gpuAccelerateSDF).then(({timing:O})=>{k.sdf[R.atlasIndex]=O}))).then(()=>{P.length&&!c.contextLost&&(al(c),f.needsUpdate=!0),k.sdfTotal=Dn()-F,k.total=Dn()-l,t(Object.freeze({parameters:i,sdfTexture:f,sdfGlyphSize:d,sdfExponent:s,glyphBounds:y,glyphAtlasIndices:g,glyphColors:v.glyphColors,caretPositions:v.caretPositions,chunkedBounds:v.chunkedBounds,ascender:v.ascender,descender:v.descender,lineHeight:v.lineHeight,capHeight:v.capHeight,xHeight:v.xHeight,topBaseline:v.topBaseline,blockBounds:v.blockBounds,visibleBounds:v.visibleBounds,timings:v.timings}))})}),Promise.resolve().then(()=>{c.contextLost||of(m)})}function il({path:i,atlasIndex:t,sdfViewBox:l},{sdfGlyphSize:p,sdfCanvas:a,contextLost:r},s){if(r)return Promise.resolve({timing:-1});const{textureWidth:d,sdfExponent:h}=Qr,c=Math.max(l[2]-l[0],l[3]-l[1]),f=Math.floor(t/4);return $h(p,p,i,l,c,h,a,f%(d/p)*p,Math.floor(f/(d/p))*p,t%4,s)}function df(i){const t=i.sdfCanvas;t.addEventListener("webglcontextlost",l=>{console.log("Context Lost",l),l.preventDefault(),i.contextLost=!0}),t.addEventListener("webglcontextrestored",l=>{console.log("Context Restored",l),i.contextLost=!1;const p=[];i.glyphsByFont.forEach(a=>{a.forEach(r=>{p.push(il(r,i,!0))})}),Promise.all(p).then(()=>{al(i),i.sdfTexture.needsUpdate=!0})})}function uf({font:i,characters:t,sdfGlyphSize:l},p){nl({font:i,sdfGlyphSize:l,text:Array.isArray(t)?t.join(`
`):""+t},p)}function hf(i,t){for(let l in t)t.hasOwnProperty(l)&&(i[l]=t[l]);return i}var Ti;function bs(i){return Ti||(Ti=typeof document>"u"?{}:document.createElement("a")),Ti.href=i,Ti.href}function al(i){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");const{sdfCanvas:t,sdfTexture:l}=i,{width:p,height:a}=t,r=i.sdfCanvas.getContext("webgl");let s=l.image.data;(!s||s.length!==p*a*4)&&(s=new Uint8Array(p*a*4),l.image={width:p,height:a,data:s},l.flipY=!1,l.isDataTexture=!0),r.readPixels(0,0,p,a,r.RGBA,r.UNSIGNED_BYTE,s)}}var ff=Un({name:"Typesetter",dependencies:[Qh,Jh,Oh],init(i,t,l){return i(t,l())}}),ol=Un({name:"Typesetter",dependencies:[ff],init(i){return function(t){return new Promise(l=>{i.typeset(t,l)})}},getTransferables(i){const t=[];for(let l in i)i[l]&&i[l].buffer&&t.push(i[l].buffer);return t}}),pf=ol.onMainThread,_s={};function vf(i){let t=_s[i];return t||(t=_s[i]=new fi(1,1,i,i).translate(.5,.5,0)),t}var mf="aTroikaGlyphBounds",ws="aTroikaGlyphIndex",gf="aTroikaGlyphColor",bf=class extends Bd{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new $d,this.boundingBox=new qa}computeBoundingSphere(){}computeBoundingBox(){}set detail(i){if(i!==this._detail){this._detail=i,(typeof i!="number"||i<1)&&(i=1);let t=vf(i);["position","normal","uv"].forEach(l=>{this.attributes[l]=t.attributes[l].clone()}),this.setIndex(t.getIndex().clone())}}get detail(){return this._detail}set curveRadius(i){i!==this._curveRadius&&(this._curveRadius=i,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(i,t,l,p,a){this.updateAttributeData(mf,i,4),this.updateAttributeData(ws,t,1),this.updateAttributeData(gf,a,3),this._blockBounds=l,this._chunkedBounds=p,this.instanceCount=t.length,this._updateBounds()}_updateBounds(){const i=this._blockBounds;if(i){const{curveRadius:t,boundingBox:l}=this;if(t){const{PI:p,floor:a,min:r,max:s,sin:d,cos:h}=Math,c=p/2,f=p*2,m=Math.abs(t),v=i[0]/m,g=i[2]/m,_=a((v+c)/f)!==a((g+c)/f)?-m:r(d(v)*m,d(g)*m),w=a((v-c)/f)!==a((g-c)/f)?m:s(d(v)*m,d(g)*m),C=a((v+p)/f)!==a((g+p)/f)?m*2:s(m-h(v)*m,m-h(g)*m);l.min.set(_,i[1],t<0?-C:0),l.max.set(w,i[3],t<0?0:C)}else l.min.set(i[0],i[1],0),l.max.set(i[2],i[3],0);l.getBoundingSphere(this.boundingSphere)}}applyClipRect(i){let t=this.getAttribute(ws).count,l=this._chunkedBounds;if(l)for(let p=l.length;p--;){t=l[p].end;let a=l[p].rect;if(a[1]<i.w&&a[3]>i.y&&a[0]<i.z&&a[2]>i.x)break}this.instanceCount=t}updateAttributeData(i,t,l){const p=this.getAttribute(i);t?p&&p.array.length===t.length?(p.array.set(t),p.needsUpdate=!0):(this.setAttribute(i,new Ns(t,l)),delete this._maxInstanceCount,this.dispose()):p&&this.deleteAttribute(i)}},_f=`
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform vec4 uTroikaTotalBounds;
uniform vec4 uTroikaClipRect;
uniform mat3 uTroikaOrient;
uniform bool uTroikaUseGlyphColors;
uniform float uTroikaEdgeOffset;
uniform float uTroikaBlurRadius;
uniform vec2 uTroikaPositionOffset;
uniform float uTroikaCurveRadius;
attribute vec4 aTroikaGlyphBounds;
attribute float aTroikaGlyphIndex;
attribute vec3 aTroikaGlyphColor;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec3 vTroikaGlyphColor;
varying vec2 vTroikaGlyphDimensions;
`,wf=`
vec4 bounds = aTroikaGlyphBounds;
bounds.xz += uTroikaPositionOffset.x;
bounds.yw -= uTroikaPositionOffset.y;

vec4 outlineBounds = vec4(
  bounds.xy - uTroikaEdgeOffset - uTroikaBlurRadius,
  bounds.zw + uTroikaEdgeOffset + uTroikaBlurRadius
);
vec4 clippedBounds = vec4(
  clamp(outlineBounds.xy, uTroikaClipRect.xy, uTroikaClipRect.zw),
  clamp(outlineBounds.zw, uTroikaClipRect.xy, uTroikaClipRect.zw)
);

vec2 clippedXY = (mix(clippedBounds.xy, clippedBounds.zw, position.xy) - bounds.xy) / (bounds.zw - bounds.xy);

position.xy = mix(bounds.xy, bounds.zw, clippedXY);

uv = (position.xy - uTroikaTotalBounds.xy) / (uTroikaTotalBounds.zw - uTroikaTotalBounds.xy);

float rad = uTroikaCurveRadius;
if (rad != 0.0) {
  float angle = position.x / rad;
  position.xz = vec2(sin(angle) * rad, rad - cos(angle) * rad);
  normal.xz = vec2(sin(angle), cos(angle));
}
  
position = uTroikaOrient * position;
normal = uTroikaOrient * normal;

vTroikaGlyphUV = clippedXY.xy;
vTroikaGlyphDimensions = vec2(bounds[2] - bounds[0], bounds[3] - bounds[1]);


float txCols = uTroikaSDFTextureSize.x / uTroikaSDFGlyphSize;
vec2 txUvPerSquare = uTroikaSDFGlyphSize / uTroikaSDFTextureSize;
vec2 txStartUV = txUvPerSquare * vec2(
  mod(floor(aTroikaGlyphIndex / 4.0), txCols),
  floor(floor(aTroikaGlyphIndex / 4.0) / txCols)
);
vTroikaTextureUVBounds = vec4(txStartUV, vec2(txStartUV) + txUvPerSquare);
vTroikaTextureChannel = mod(aTroikaGlyphIndex, 4.0);
`,xf=`
uniform sampler2D uTroikaSDFTexture;
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform float uTroikaSDFExponent;
uniform float uTroikaEdgeOffset;
uniform float uTroikaFillOpacity;
uniform float uTroikaBlurRadius;
uniform vec3 uTroikaStrokeColor;
uniform float uTroikaStrokeWidth;
uniform float uTroikaStrokeOpacity;
uniform bool uTroikaSDFDebug;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec2 vTroikaGlyphDimensions;

float troikaSdfValueToSignedDistance(float alpha) {
  // Inverse of exponential encoding in webgl-sdf-generator
  
  float maxDimension = max(vTroikaGlyphDimensions.x, vTroikaGlyphDimensions.y);
  float absDist = (1.0 - pow(2.0 * (alpha > 0.5 ? 1.0 - alpha : alpha), 1.0 / uTroikaSDFExponent)) * maxDimension;
  float signedDist = absDist * (alpha > 0.5 ? -1.0 : 1.0);
  return signedDist;
}

float troikaGlyphUvToSdfValue(vec2 glyphUV) {
  vec2 textureUV = mix(vTroikaTextureUVBounds.xy, vTroikaTextureUVBounds.zw, glyphUV);
  vec4 rgba = texture2D(uTroikaSDFTexture, textureUV);
  float ch = floor(vTroikaTextureChannel + 0.5); //NOTE: can't use round() in WebGL1
  return ch == 0.0 ? rgba.r : ch == 1.0 ? rgba.g : ch == 2.0 ? rgba.b : rgba.a;
}

float troikaGlyphUvToDistance(vec2 uv) {
  return troikaSdfValueToSignedDistance(troikaGlyphUvToSdfValue(uv));
}

float troikaGetAADist() {
  
  #if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  return length(fwidth(vTroikaGlyphUV * vTroikaGlyphDimensions)) * 0.5;
  #else
  return vTroikaGlyphDimensions.x / 64.0;
  #endif
}

float troikaGetFragDistValue() {
  vec2 clampedGlyphUV = clamp(vTroikaGlyphUV, 0.5 / uTroikaSDFGlyphSize, 1.0 - 0.5 / uTroikaSDFGlyphSize);
  float distance = troikaGlyphUvToDistance(clampedGlyphUV);
 
  // Extrapolate distance when outside bounds:
  distance += clampedGlyphUV == vTroikaGlyphUV ? 0.0 : 
    length((vTroikaGlyphUV - clampedGlyphUV) * vTroikaGlyphDimensions);

  

  return distance;
}

float troikaGetEdgeAlpha(float distance, float distanceOffset, float aaDist) {
  #if defined(IS_DEPTH_MATERIAL) || defined(IS_DISTANCE_MATERIAL)
  float alpha = step(-distanceOffset, -distance);
  #else

  float alpha = smoothstep(
    distanceOffset + aaDist,
    distanceOffset - aaDist,
    distance
  );
  #endif

  return alpha;
}
`,yf=`
float aaDist = troikaGetAADist();
float fragDistance = troikaGetFragDistValue();
float edgeAlpha = uTroikaSDFDebug ?
  troikaGlyphUvToSdfValue(vTroikaGlyphUV) :
  troikaGetEdgeAlpha(fragDistance, uTroikaEdgeOffset, max(aaDist, uTroikaBlurRadius));

#if !defined(IS_DEPTH_MATERIAL) && !defined(IS_DISTANCE_MATERIAL)
vec4 fillRGBA = gl_FragColor;
fillRGBA.a *= uTroikaFillOpacity;
vec4 strokeRGBA = uTroikaStrokeWidth == 0.0 ? fillRGBA : vec4(uTroikaStrokeColor, uTroikaStrokeOpacity);
if (fillRGBA.a == 0.0) fillRGBA.rgb = strokeRGBA.rgb;
gl_FragColor = mix(fillRGBA, strokeRGBA, smoothstep(
  -uTroikaStrokeWidth - aaDist,
  -uTroikaStrokeWidth + aaDist,
  fragDistance
));
gl_FragColor.a *= edgeAlpha;
#endif

if (edgeAlpha == 0.0) {
  discard;
}
`;function Cf(i){const t=Ra(i,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new Tt},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new si(0,0,0,0)},uTroikaClipRect:{value:new si(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new Tt},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new ft},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new ou},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:_f,vertexTransform:wf,fragmentDefs:xf,fragmentColorTransform:yf,customRewriter({vertexShader:l,fragmentShader:p}){let a=/\buniform\s+vec3\s+diffuse\b/;return a.test(p)&&(p=p.replace(a,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),a.test(l)||(l=l.replace(tl,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:l,fragmentShader:p}}});return t.transparent=!0,t.forceSinglePass=!0,Object.defineProperties(t,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),t}var Za=new ui({color:16777215,side:2,transparent:!0}),xs=8421504,ys=new tn,Ui=new it,Ma=new it,ti=[],Sf=new it,Ea="+x+y";function Cs(i){return Array.isArray(i)?i[0]:i}var sl=()=>{const i=new Ur(new fi(1,1),Za);return sl=()=>i,i},ll=()=>{const i=new Ur(new fi(1,1,32,1),Za);return ll=()=>i,i},Pf={type:"syncstart"},kf={type:"synccomplete"},cl=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","colorRanges","sdfGlyphSize"],Mf=cl.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail"),tt=class extends Ur{constructor(){const i=new bf;super(i,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.colorRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=xs,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=Ea,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(i){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(i):(this._isSyncing=!0,this.dispatchEvent(Pf),nl({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,colorRanges:this.colorRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},t=>{this._isSyncing=!1,this._textRenderInfo=t,this.geometry.updateGlyphs(t.glyphBounds,t.glyphAtlasIndices,t.blockBounds,t.chunkedBounds,t.glyphColors);const l=this._queuedSyncs;l&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(()=>{l.forEach(p=>p&&p())})),this.dispatchEvent(kf),i&&i()})))}onBeforeRender(i,t,l,p,a,r){this.sync(),a.isTroikaTextMaterial&&this._prepareForRender(a)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(i){return Cf(i)}get material(){let i=this._derivedMaterial;const t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=Za.clone());if((!i||!i.isDerivedFrom(t))&&(i=this._derivedMaterial=this.createDerivedMaterial(t),t.addEventListener("dispose",function l(){t.removeEventListener("dispose",l),i.dispose()})),this.hasOutline()){let l=i._outlineMtl;return l||(l=i._outlineMtl=Object.create(i,{id:{value:i.id+.1}}),l.isTextOutlineMaterial=!0,l.depthWrite=!1,l.map=null,i.addEventListener("dispose",function p(){i.removeEventListener("dispose",p),l.dispose()})),[l,i]}else return i}set material(i){i&&i.isTroikaTextMaterial?(this._derivedMaterial=i,this._baseMaterial=i.baseMaterial):this._baseMaterial=i}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(i){this.geometry.detail=i}get curveRadius(){return this.geometry.curveRadius}set curveRadius(i){this.geometry.curveRadius=i}get customDepthMaterial(){return Cs(this.material).getDepthMaterial()}set customDepthMaterial(i){}get customDistanceMaterial(){return Cs(this.material).getDistanceMaterial()}set customDistanceMaterial(i){}_prepareForRender(i){const t=i.isTextOutlineMaterial,l=i.uniforms,p=this.textRenderInfo;if(p){const{sdfTexture:s,blockBounds:d}=p;l.uTroikaSDFTexture.value=s,l.uTroikaSDFTextureSize.value.set(s.image.width,s.image.height),l.uTroikaSDFGlyphSize.value=p.sdfGlyphSize,l.uTroikaSDFExponent.value=p.sdfExponent,l.uTroikaTotalBounds.value.fromArray(d),l.uTroikaUseGlyphColors.value=!t&&!!p.glyphColors;let h=0,c=0,f=0,m,v,g,_=0,w=0;if(t){let{outlineWidth:x,outlineOffsetX:k,outlineOffsetY:P,outlineBlur:y,outlineOpacity:S}=this;h=this._parsePercent(x)||0,c=Math.max(0,this._parsePercent(y)||0),m=S,_=this._parsePercent(k)||0,w=this._parsePercent(P)||0}else f=Math.max(0,this._parsePercent(this.strokeWidth)||0),f&&(g=this.strokeColor,l.uTroikaStrokeColor.value.set(g??xs),v=this.strokeOpacity,v==null&&(v=1)),m=this.fillOpacity;l.uTroikaEdgeOffset.value=h,l.uTroikaPositionOffset.value.set(_,w),l.uTroikaBlurRadius.value=c,l.uTroikaStrokeWidth.value=f,l.uTroikaStrokeOpacity.value=v,l.uTroikaFillOpacity.value=m??1,l.uTroikaCurveRadius.value=this.curveRadius||0;let C=this.clipRect;if(C&&Array.isArray(C)&&C.length===4)l.uTroikaClipRect.value.fromArray(C);else{const x=(this.fontSize||.1)*100;l.uTroikaClipRect.value.set(d[0]-x,d[1]-x,d[2]+x,d[3]+x)}this.geometry.applyClipRect(l.uTroikaClipRect.value)}l.uTroikaSDFDebug.value=!!this.debugSDF,i.polygonOffset=!!this.depthOffset,i.polygonOffsetFactor=i.polygonOffsetUnits=this.depthOffset||0;const a=t?this.outlineColor||0:this.color;if(a==null)delete i.color;else{const s=i.hasOwnProperty("color")?i.color:i.color=new ft;(a!==s._input||typeof a=="object")&&s.set(s._input=a)}let r=this.orientation||Ea;if(r!==i._orientation){let s=l.uTroikaOrient.value;r=r.replace(/[^-+xyz]/g,"");let d=r!==Ea&&r.match(/^([-+])([xyz])([-+])([xyz])$/);if(d){let[,h,c,f,m]=d;Ui.set(0,0,0)[c]=h==="-"?1:-1,Ma.set(0,0,0)[m]=f==="-"?-1:1,ys.lookAt(Sf,Ui.cross(Ma),Ma),s.setFromMatrix4(ys)}else s.identity();i._orientation=r}}_parsePercent(i){if(typeof i=="string"){let t=i.match(/^(-?[\d.]+)%$/),l=t?parseFloat(t[1]):NaN;i=(isNaN(l)?0:l/100)*this.fontSize}return i}localPositionToTextCoords(i,t=new Tt){t.copy(i);const l=this.curveRadius;return l&&(t.x=Math.atan2(i.x,Math.abs(l)-Math.abs(i.z))*Math.abs(l)),t}worldPositionToTextCoords(i,t=new Tt){return Ui.copy(i),this.localPositionToTextCoords(this.worldToLocal(Ui),t)}raycast(i,t){const{textRenderInfo:l,curveRadius:p}=this;if(l){const a=l.blockBounds,r=p?ll():sl(),s=r.geometry,{position:d,uv:h}=s.attributes;for(let c=0;c<h.count;c++){let f=a[0]+h.getX(c)*(a[2]-a[0]);const m=a[1]+h.getY(c)*(a[3]-a[1]);let v=0;p&&(v=p-Math.cos(f/p)*p,f=Math.sin(f/p)*p),d.setXYZ(c,f,m,v)}s.boundingSphere=this.geometry.boundingSphere,s.boundingBox=this.geometry.boundingBox,r.matrixWorld=this.matrixWorld,r.material.side=this.material.side,ti.length=0,r.raycast(i,ti);for(let c=0;c<ti.length;c++)ti[c].object=this,t.push(ti[c])}}copy(i){const t=this.geometry;return super.copy(i),this.geometry=t,Mf.forEach(l=>{this[l]=i[l]}),this}clone(){return new this.constructor().copy(this)}};cl.forEach(i=>{const t="_private_"+i;Object.defineProperty(tt.prototype,i,{get(){return this[t]},set(l){l!==this[t]&&(this[t]=l,this._needsSync=!0)}})});var Vv=new qa,Nv=new ft,Ef=class{constructor(i){var t;this._charts=new Map,this._width=400,this._height=110,this._backgroundOpacity=.7,this._perf=i.perf,this._backgroundOpacity=(t=i.backgroundOpacity)!=null?t:this._backgroundOpacity,this.wrapper=document.createElement("div"),this.wrapper.id="three-perf-ui",this.wrapper.style.position="fixed",this.wrapper.style.bottom="0",this.wrapper.style.left="0",this.wrapper.style.width=this._width+"px",this.wrapper.style.height=this._height+"px",i.domElement.appendChild(this.wrapper),this.canvas=document.createElement("canvas"),this.canvas.width=this._width,this.canvas.height=this._height,this.canvas.style.position="absolute",this.wrapper.appendChild(this.canvas),this.initCanvas()}setScale(i){this.wrapper.style.width=i*this.width+"px",this.wrapper.style.height=i*this.height+"px",this._renderer.setSize(this._width*i,this._height*i,!0)}initCanvas(){this._renderer=new Gd({canvas:this.canvas,antialias:!0,alpha:!0}),this._renderer.setClearColor(0,this._backgroundOpacity),this._renderer.setPixelRatio(window.devicePixelRatio),this._scene=new Od,this._camera=new Xa(0,this._width,0,-this._height,.1,100),this._camera.position.set(0,0,10),this._camera.lookAt(0,0,0),this._camera.updateProjectionMatrix(),this._scene.add(this._camera),this._scene.userData.useStats=!1;const i=new tt;i.anchorX="right",i.position.set(45,-8,0),i.text="0.000",i.fontSize=15,i.color="rgb(253, 151, 31)",i.sync(),this._scene.add(i);const t=new tt;t.anchorX="right",t.position.set(65,-7,0),t.text="ms",t.fontSize=9,t.color="rgb(255, 255, 255)",t.sync(),this._scene.add(t);const l=new tt;l.anchorX="right",l.position.set(65,-22,0),l.text="GPU",l.fontSize=9,l.color="rgb(253, 151, 31)",l.sync(),this._scene.add(l);const p=new tt;p.anchorX="right",p.position.set(115,-8,0),p.text="0.000",p.fontSize=15,p.color="rgb(66, 226, 46)",p.sync(),this._scene.add(p);const a=new tt;a.anchorX="right",a.position.set(135,-7,0),a.text="ms",a.fontSize=9,a.color="rgb(255, 255, 255)",a.sync(),this._scene.add(a);const r=new tt;r.anchorX="right",r.position.set(135,-22,0),r.text="CPU",r.fontSize=9,r.color="rgb(66, 226, 46)",r.sync(),this._scene.add(r);const s=new tt;s.anchorX="center",s.position.set(165,-8,0),s.text="0",s.fontSize=15,s.color="rgb(238, 38, 110)",s.sync(),this._scene.add(s);const d=new tt;d.anchorX="center",d.position.set(175,-22,0),d.text="FPS",d.fontSize=9,d.color="rgb(238, 38, 110)",d.sync(),this._scene.add(d);const h=new tt;h.anchorX="right",h.position.set(235,-8,0),h.text="0",h.fontSize=15,h.color="#ffffff",h.sync(),this._scene.add(h);const c=new tt;c.anchorX="right",c.position.set(235,-22,0),c.text="calls",c.fontSize=9,c.color="rgb(101, 197, 188)",c.sync(),this._scene.add(c);const f=new tt;f.anchorX="right",f.position.set(315,-8,0),f.text="0",f.fontSize=15,f.color="#ffffff",f.sync(),this._scene.add(f);const m=new tt;m.anchorX="right",m.position.set(315,-22,0),m.text="triangles",m.fontSize=9,m.color="rgb(101, 197, 188)",m.sync(),this._scene.add(m);const v=new tt;v.anchorX="right",v.position.set(365,-8,0),v.text="0",v.fontSize=15,v.color="#ffffff",v.sync(),this._scene.add(v);const g=new tt;g.anchorX="right",g.position.set(365,-22,0),g.text="passes",g.fontSize=9,g.color="rgb(101, 197, 188)",g.sync(),this._scene.add(g),this._basicInfoElements={gpuValue:i,cpuValue:p,fpsValue:s,callsValue:h,trianglesValue:f,renderpassesValue:v};const _=new tt;_.anchorX="right",_.position.set(65,-39,0),_.text="0",_.fontSize=15,_.color="#ffffff",_.sync(),this._scene.add(_);const w=new tt;w.anchorX="right",w.position.set(65,-53,0),w.text="geometries",w.fontSize=9,w.color="rgb(101, 197, 188)",w.sync(),this._scene.add(w);const C=new tt;C.anchorX="right",C.position.set(135,-39,0),C.text="0",C.fontSize=15,C.color="#ffffff",C.sync(),this._scene.add(C);const x=new tt;x.anchorX="right",x.position.set(135,-53,0),x.text="textures",x.fontSize=9,x.color="rgb(101, 197, 188)",x.sync(),this._scene.add(x);const k=new tt;k.anchorX="right",k.position.set(205,-39,0),k.text="0",k.fontSize=15,k.color="#ffffff",k.sync(),this._scene.add(k);const P=new tt;P.anchorX="right",P.position.set(205,-53,0),P.text="shaders",P.fontSize=9,P.color="rgb(101, 197, 188)",P.sync(),this._scene.add(P);const y=new tt;y.anchorX="right",y.position.set(275,-39,0),y.text="0",y.fontSize=15,y.color="#ffffff",y.sync(),this._scene.add(y);const S=new tt;S.anchorX="right",S.position.set(275,-53,0),S.text="lines",S.fontSize=9,S.color="rgb(101, 197, 188)",S.sync(),this._scene.add(S);const M=new tt;M.anchorX="right",M.position.set(345,-39,0),M.text="0",M.fontSize=15,M.color="#ffffff",M.sync(),this._scene.add(M);const A=new tt;A.anchorX="right",A.position.set(345,-53,0),A.text="points",A.fontSize=9,A.color="rgb(101, 197, 188)",A.sync(),this._scene.add(A),this._memInfoElements={geometriesValue:_,geometriesLabel:w,texturesValue:C,texturesLabel:x,shadersValue:k,shadersLabel:P,linesValue:y,linesLabel:S,pointsValue:M,pointsLabel:A};const L=new Tr;let F=new Float32Array(180);for(let G=0;G<60;G++)F[3*G+0]=this._width/59*G,F[3*G+1]=-110,F[3*G+2]=0;let U=new st(F,3);U.usage=xa,L.setAttribute("position",U);const ee=new _a(L,new wa({color:"rgb(253, 151, 31)"}));this._scene.add(ee),this._charts.set("gpu",ee);const T=new Tr;F=new Float32Array(180);for(let G=0;G<60;G++)F[3*G+0]=this._width/59*G,F[3*G+1]=-110,F[3*G+2]=0;U=new st(F,3),U.usage=xa,T.setAttribute("position",U);const R=new _a(T,new wa({color:"rgb(66, 226, 46)"}));this._scene.add(R),this._charts.set("cpu",R);const O=new Tr;F=new Float32Array(180);for(let G=0;G<60;G++)F[3*G+0]=this._width/59*G,F[3*G+1]=-110,F[3*G+2]=0;U=new st(F,3),U.usage=xa,O.setAttribute("position",U);const Z=new _a(O,new wa({color:"rgb(238, 38, 110)"}));this._scene.add(Z),this._charts.set("fps",Z)}update(){var i,t;if(this._perf.chart&&this._perf.showGraph)for(const l in this._perf.chart.data){const p=this._perf.chart.data[l];if(!this._charts.get(l)||!p)continue;const a=this._charts.get(l).geometry.attributes.position;let r=0;for(let s=0;s<p.length;s++)p[s]>r&&(r=p[s]);r=Math.max(r,20);for(let s=0;s<p.length;s++){let d=(this._perf.chart.circularId+s+1)%60;a.setY(s,(p[d]/r*90-110)*this.height/110)}a.needsUpdate=!0}this._basicInfoElements.gpuValue.text=this._perf.log.gpu.toFixed(3),this._basicInfoElements.cpuValue.text=this._perf.log.cpu.toFixed(3),this._basicInfoElements.fpsValue.text=this._perf.log.fps.toFixed(0),this._basicInfoElements.callsValue.text=this._perf.threeRenderer.info.render.calls.toString(),this._basicInfoElements.trianglesValue.text=this._perf.threeRenderer.info.render.triangles.toString(),this._basicInfoElements.renderpassesValue.text=this._perf.renderPassesNumber.toString(),this._memInfoElements.geometriesValue.text=this._perf.threeRenderer.info.memory.geometries.toString(),this._memInfoElements.texturesValue.text=this._perf.threeRenderer.info.memory.textures.toString(),this._memInfoElements.shadersValue.text=(t=(i=this._perf.threeRenderer.info.programs)==null?void 0:i.length.toString())!=null?t:"",this._memInfoElements.linesValue.text=this._perf.threeRenderer.info.render.lines.toString(),this._memInfoElements.pointsValue.text=this._perf.threeRenderer.info.render.points.toString(),this.render()}render(){this._renderer.render(this._scene,this._camera)}dispose(){this.wrapper.remove()}toggleVisibility(i){this.wrapper.style.display=i?"block":"none"}toggleCharts(i){this._charts.forEach(t=>{t.visible=i}),this._perf.showGraph?this.height=this._perf.memory?110:70:this.height=this._perf.memory?70:40,this.wrapper.style.height=this._perf.scale*this.height+"px"}toggleMemoryInfo(i){for(const t in this._memInfoElements)this._memInfoElements[t].visible=i;this.width=380,this._perf.showGraph?this.height=this._perf.memory?110:70:this.height=this._perf.memory?70:40,this.wrapper.style.width=this._perf.scale*this.width+"px",this.wrapper.style.height=this._perf.scale*this.height+"px"}setBackgroundOpacity(i){this._backgroundOpacity=i,this._renderer.setClearColor(0,this._backgroundOpacity),this.render()}get width(){return this._width}set width(i){this._width=i,this._camera.right=i,this._camera.updateProjectionMatrix(),this._renderer.setSize(this._perf.scale*this._width,this._perf.scale*this._height),this.render()}get height(){return this._height}set height(i){this._height=i,this._camera.bottom=-i,this._camera.updateProjectionMatrix(),this._renderer.setSize(this._perf.scale*this._width,this._perf.scale*this._height),this.render()}},rr={value:0,fpsLimit:60,isOverLimit:0},ri=i=>i?.reduce((t,l)=>t+l,0)/i.length,Df=class{constructor(i){this.names=[""],this.finished=[],this.paused=!1,this.overClock=!1,this.queryHasResult=!1,this.queryCreated=!1,this.isWebGL2=!0,this.memAccums=[],this.gpuAccums=[],this.activeAccums=[],this.logsAccums={mem:[],gpu:[],cpu:[],fps:[],fpsFixed:[]},this.fpsChart=[],this.gpuChart=[],this.cpuChart=[],this.memChart=[],this.paramLogger=()=>{},this.glFinish=()=>{},this.chartLogger=()=>{},this.chartLen=60,this.logsPerSecond=10,this.maxMemory=1500,this.chartHz=10,this.startCpuProfiling=!1,this.lastCalculateFixed=0,this.chartFrame=0,this.gpuTimeProcess=0,this.chartTime=0,this.activeQueries=0,this.circularId=0,this.detected=0,this.frameId=0,this.rafId=0,this.idleCbId=0,this.checkQueryId=0,this.uuid=void 0,this.currentCpu=0,this.currentMem=0,this.paramFrame=0,this.paramTime=0,this.now=()=>{},this.t0=0,this.nextFps=t=>{const l=16.666666666666668,p=l-t.timeRemaining(),a=l*rr.fpsLimit/10/p;a<0||(rr.value=a,rr.isOverLimit<25?rr.isOverLimit++:this.perf.overclockingFps=!0)},this.nextFrame=t=>{this.frameId++;const l=t||this.now();let p=l-this.paramTime,a=0;if(this.frameId<=1)this.paramFrame=this.frameId,this.paramTime=l;else if(l>=this.paramTime){this.maxMemory=window.performance.memory?window.performance.memory.jsHeapSizeLimit/1048576:0;const r=this.frameId-this.paramFrame,s=r*1e3/p,d=this.perf.overclockingFps?rr.value:s;if(a=this.isWebGL2?this.gpuAccums[0]:this.gpuAccums[0]/p,this.isWebGL2?this.gpuAccums[0]=0:Promise.all(this.finished).then(()=>{this.gpuAccums[0]=0,this.finished=[]}),this.currentMem=Math.round(window.performance&&window.performance.memory?window.performance.memory.usedJSHeapSize/1048576:0),window.performance&&this.startCpuProfiling){window.performance.mark("cpu-finished");const h=performance.measure("cpu-duration","cpu-started","cpu-finished");this.currentCpu=h.duration,this.logsAccums.cpu.push(this.currentCpu),this.startCpuProfiling=!1}this.logsAccums.mem.push(this.currentMem),this.logsAccums.fpsFixed.push(s),this.logsAccums.fps.push(d),this.logsAccums.gpu.push(a),this.overClock&&typeof window.requestIdleCallback<"u"&&(rr.isOverLimit>0&&d>s?rr.isOverLimit--:this.perf.overclockingFps&&(this.perf.overclockingFps=!1)),l>=this.paramTime+1e3/this.logsPerSecond&&(this.paramLogger({cpu:ri(this.logsAccums.cpu),gpu:ri(this.logsAccums.gpu),mem:ri(this.logsAccums.mem),fps:ri(this.logsAccums.fps),duration:Math.round(p),maxMemory:this.maxMemory,frameCount:r}),this.logsAccums.mem=[],this.logsAccums.fps=[],this.logsAccums.gpu=[],this.logsAccums.cpu=[],this.paramFrame=this.frameId,this.paramTime=l),this.overClock&&l-this.lastCalculateFixed>=2e3&&(this.lastCalculateFixed=t,rr.fpsLimit=Math.round(ri(this.logsAccums.fpsFixed)/10)*100,this.perf.fpsLimit=rr.fpsLimit/10,this.logsAccums.fpsFixed=[],this.paramFrame=this.frameId,this.paramTime=l)}if(!this.detected||!this.chartFrame)this.chartFrame=this.frameId,this.chartTime=l,this.circularId=0;else{const r=l-this.chartTime;let s=this.chartHz*r/1e3;for(;--s>0&&this.detected;){const d=(this.frameId-this.chartFrame)/r*1e3,h=this.perf.overclockingFps?rr.value:d;this.fpsChart[this.circularId%this.chartLen]=h;const c=1e3/this.currentMem,f=this.currentCpu,m=(this.isWebGL2?this.gpuAccums[1]*2:Math.round(this.gpuAccums[1]/p*100))+4;m>0&&(this.gpuChart[this.circularId%this.chartLen]=m),f>0&&(this.cpuChart[this.circularId%this.chartLen]=f),c>0&&(this.memChart[this.circularId%this.chartLen]=c);for(let v=0;v<this.names.length;v++)this.chartLogger({i:v,data:{fps:this.fpsChart,gpu:this.gpuChart,cpu:this.cpuChart,mem:this.memChart},circularId:this.circularId});this.circularId++,this.chartFrame=this.frameId,this.chartTime=l}}},this.perf=i.perf,this.trackGPU=i.trackGPU,this.overClock=i.overClock,this.logsPerSecond=i.logsPerSecond,this.gl=i.gl,this.paramLogger=i.paramLogger,this.chartLogger=i.chartLogger,window.GLPerf=window.GLPerf||{},this.fpsChart=new Array(this.chartLen).fill(0),this.gpuChart=new Array(this.chartLen).fill(0),this.cpuChart=new Array(this.chartLen).fill(0),this.memChart=new Array(this.chartLen).fill(0),this.now=()=>window.performance&&window.performance.now?window.performance.now():Date.now(),this.initGpu(),this.is120hz()}initGpu(){this.uuid=$r.generateUUID(),this.gl&&(this.isWebGL2=!0,this.extension||(this.extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")),this.extension===null&&(this.isWebGL2=!1))}is120hz(){let i=0;const t=l=>{++i<20?this.rafId=window.requestAnimationFrame(t):(this.detected=Math.ceil(1e3*i/(l-this.t0)/70),window.cancelAnimationFrame(this.rafId)),this.t0||(this.t0=l)};this.rafId=window.requestAnimationFrame(t)}addUI(i){this.names.indexOf(i)===-1&&(this.names.push(i),this.gpuAccums.push(0),this.activeAccums.push(!1))}startGpu(){const i=this.gl,t=this.extension;if(!(!i||!t)&&this.isWebGL2){let l=!1,p,a;if(this.query){this.queryHasResult=!1;let r=this.query;if(l=i.getQueryParameter(r,i.QUERY_RESULT_AVAILABLE),p=i.getParameter(t.GPU_DISJOINT_EXT),l&&!p){a=i.getQueryParameter(this.query,i.QUERY_RESULT);const s=a*1e-6;(l||p)&&(i.deleteQuery(this.query),r=null),l&&s>0&&(p||this.activeAccums.forEach((d,h)=>{this.gpuAccums[h]=s}))}}(l||!this.query)&&(this.queryCreated=!0,this.query=i.createQuery(),i.beginQuery(t.TIME_ELAPSED_EXT,this.query))}}endGpu(){const i=this.extension,t=this.gl;this.isWebGL2&&this.queryCreated&&t.getQuery(i.TIME_ELAPSED_EXT,t.CURRENT_QUERY)&&t.endQuery(i.TIME_ELAPSED_EXT)}begin(i){this.startGpu(),this.updateAccums(i)}end(i){this.endGpu(),this.updateAccums(i)}updateAccums(i){let t=this.names.indexOf(i);t===-1&&(t=this.names.length,this.addUI(i));const l=this.now();this.activeAccums[t]=!this.activeAccums[t],this.t0=l}};Ya.prototype.updateMatrixWorld;Ya.prototype.updateWorldMatrix;Ya.prototype.updateMatrix;var Ss=["calls","triangles","points","lines"],Ps=["gpu","cpu","mem","fps"],Af=class{constructor(i){var t,l,p,a,r,s,d,h,c,f,m,v;this.gui=new Ah.Pane,this.accumulated={totalFrames:0,log:{i:0,maxMemory:0,gpu:0,mem:0,cpu:0,fps:0,duration:0,frameCount:0},gl:{calls:0,triangles:0,points:0,lines:0,counts:0},max:{log:{i:0,maxMemory:0,gpu:0,mem:0,cpu:0,fps:0,duration:0,frameCount:0},gl:{calls:0,triangles:0,points:0,lines:0,counts:0}}},this.renderPassesNumber=0,this._keypressed="",this._guiVisible=!0,this.actionToCallUI="dev",this.keypressHandler=y=>{if(!this.actionToCallUI)return;this._keypressed+=y.key;const S=this._keypressed.split("");for(;S.length>this.actionToCallUI.length;)S.shift();S.join("")===this.actionToCallUI&&(this._keypressed="",this.guiVisible=!this.guiVisible)},this.afterRender=()=>{this._enabled&&(this.perfEngine.paused||(this.perfEngine.nextFrame(window.performance.now()),this.perfEngine.overClock&&typeof window.requestIdleCallback<"u"&&(this.perfEngine.idleCbId=requestIdleCallback(this.perfEngine.nextFps))),this.perfEngine&&this.perfEngine.end("profiler"),window.performance&&(window.performance.mark("cpu-started"),this.perfEngine.startCpuProfiling=!0),this.deepAnalyze)},this.deepAnalyze=(t=i.deepAnalyze)!=null?t:!1,this.threeRenderer=i.renderer,this.ui=new Ef({perf:this,domElement:i.domElement,backgroundOpacity:i.backgroundOpacity}),this._visible=(l=i.visible)!=null?l:!0,this._enabled=(p=i.enabled)!=null?p:!0,this.scale=(a=i.scale)!=null?a:1,this.anchorX=(r=i.anchorX)!=null?r:"left",this.anchorY=(s=i.anchorY)!=null?s:"top",this.showGraph=(d=i.showGraph)!=null?d:!0,this.memory=(h=i.memory)!=null?h:!0,this.actionToCallUI=(c=i.actionToCallUI)!=null?c:"",this.guiVisible=(f=i.guiVisible)!=null?f:!1,this.gui.element.parentElement.style.width="300px",window.addEventListener("keypress",this.keypressHandler);const g=(m=i.overClock)!=null?m:!0;this.perfEngine=new Df({perf:this,trackGPU:!0,overClock:g,chartLen:120,chartHz:60,logsPerSecond:(v=i.logsPerSecond)!=null?v:10,gl:i.renderer.getContext(),chartLogger:y=>{this.chart=y},paramLogger:y=>{if(!this._enabled)return;const S={maxMemory:y.maxMemory,gpu:y.gpu,cpu:y.cpu,mem:y.mem,fps:y.fps,totalTime:y.duration,frameCount:y.frameCount};this.log=S;const M=this.accumulated,A=this.threeRenderer.info.render;M.totalFrames++,M.gl.calls+=A.calls,M.gl.triangles+=A.triangles,M.gl.points+=A.points,M.gl.lines+=A.lines,M.log.gpu+=y.gpu,M.log.cpu+=y.cpu,M.log.mem+=y.mem,M.log.fps+=y.fps;for(let L=0;L<Ss.length;L++){const F=Ss[L],U=A[F];U>M.max.gl[F]&&(M.max.gl[F]=U)}for(let L=0;L<Ps.length;L++){const F=Ps[L],U=y[F];U>M.max.log[F]&&(M.max.log[F]=U)}this.accumulated=M,this.ui.update()}});const _=i.renderer.getContext();let w=null,C=null;const x=_.getExtension("WEBGL_debug_renderer_info"),k=_.getParameter(_.VERSION);x!=null&&(w=_.getParameter(x.UNMASKED_RENDERER_WEBGL),C=_.getParameter(x.UNMASKED_VENDOR_WEBGL)),C||(C="Unknown vendor"),w||(w=_.getParameter(_.RENDERER)),this.startTime=performance.now(),this.infos={version:k,renderer:w,vendor:C},this.rendererRender=this.threeRenderer.render,this.threeRenderer.info.autoReset=!1,this.threeRenderer.render=(y,S)=>{this.renderPassesNumber++,this.rendererRender.call(this.threeRenderer,y,S)},this.guiFolder=this.gui.addFolder({title:"Settings"});const P=this.guiFolder.addFolder({title:"ThreePerf"});P.addInput(this,"visible",{label:"Visible"}),P.addInput(this,"enabled",{label:"Enabled"}),P.addInput(this,"anchorX",{label:"xAnchor",options:{left:"left",right:"right"}}),P.addInput(this,"anchorY",{label:"yAnchor",options:{top:"top",bottom:"bottom"}}),P.addInput(this,"backgroundOpacity",{label:"Background opacity",min:0,max:1,step:.1}),P.addInput(this,"memory",{label:"Memory"}),P.addInput(this,"showGraph",{label:"Charts"}),P.addInput(this,"scale",{label:"Scale",min:.1,max:2,step:.1}),P.addInput(this,"logsPerSecond",{label:"LogsPerSecond",min:1,max:60,step:1}),console.log("ThreePerf inited.")}begin(){this.perfEngine.begin("profiler")}end(){this.afterRender(),this.renderPassesNumber=0,this.threeRenderer.info.reset()}dispose(){var i;this.ui.dispose(),(i=this.gui.element.parentElement)==null||i.remove(),window.removeEventListener("keypress",this.keypressHandler)}get enabled(){return this._enabled}set enabled(i){this._enabled=i}get visible(){return this._visible}set visible(i){this._visible=i,this.ui.toggleVisibility(i)}get guiVisible(){return this._guiVisible}set guiVisible(i){this._guiVisible=i,this.gui.element.parentElement.style.display=i?"block":"none"}get anchorX(){return this._anchorX}set anchorX(i){this._anchorX=i,this._anchorX==="left"?(this.ui.wrapper.style.left="0",this.ui.wrapper.style.right=""):(this.ui.wrapper.style.left="",this.ui.wrapper.style.right="0")}get anchorY(){return this._anchorY}set anchorY(i){this._anchorY=i,this._anchorY==="top"?(this.ui.wrapper.style.top="0",this.ui.wrapper.style.bottom=""):(this.ui.wrapper.style.top="",this.ui.wrapper.style.bottom="0")}get showGraph(){return this._showGraph}set showGraph(i){this._showGraph=i,this.ui.toggleCharts(i)}get memory(){return this._memory}set memory(i){this._memory=i,this.ui.toggleMemoryInfo(i)}get scale(){return this._scale}set scale(i){this._scale=i,this.ui.setScale(i)}get logsPerSecond(){return this.perfEngine.logsPerSecond}set logsPerSecond(i){this.perfEngine.logsPerSecond=i}get backgroundOpacity(){return this.ui._backgroundOpacity}set backgroundOpacity(i){this.ui.setBackgroundOpacity(i)}};function zv(i,t){qe(t,!0);let l=I(t,"domElement",19,()=>document.body),p=I(t,"logsPerSecond",3,10),a=I(t,"showGraph",3,!0),r=I(t,"memory",3,!0),s=I(t,"enabled",3,!0),d=I(t,"visible",3,!0),h=I(t,"actionToCallUI",3,""),c=I(t,"guiVisible",3,!1),f=I(t,"backgroundOpacity",3,.7),m=I(t,"scale",3,1),v=I(t,"anchorX",3,"left"),g=I(t,"anchorY",3,"top");const{renderer:_,renderStage:w,mainStage:C}=lt();let x;K(()=>(x=new Af({domElement:l(),renderer:_}),()=>x.dispose())),K(()=>{x.logsPerSecond=p(),x.showGraph=a(),x.memory=r(),x.enabled=s(),x.visible=d(),x.actionToCallUI=h(),x.guiVisible=c(),x.backgroundOpacity=f(),x.scale=m(),x.anchorX=v(),x.anchorY=g()}),xt(()=>{x.begin()},{stage:es("monitor-begin",{before:C})}),xt(()=>{x.end()},{stage:es("monitor-end",{after:w})}),Ye()}var Tf=`
#include <common>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>

uniform float thickness;
uniform bool screenspace;
uniform vec2 size;

void main() {
  #if defined (USE_SKINNING)
    #include <beginnormal_vertex>
    #include <morphnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <defaultnormal_vertex>
  #endif
  #include <begin_vertex>
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vec4 tNormal = vec4(normal, 0.0);
  vec4 tPosition = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    tNormal = instanceMatrix * tNormal;
    tPosition = instanceMatrix * tPosition;
  #endif
  if (!screenspace) {
    vec3 newPosition = tPosition.xyz + tNormal.xyz * thickness;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  } else {
    vec4 clipPosition = projectionMatrix * modelViewMatrix * tPosition;
    vec4 clipNormal = projectionMatrix * modelViewMatrix * tNormal;
    vec2 offset = normalize(clipNormal.xy) * thickness / size * clipPosition.w * 2.0;
    clipPosition.xy += offset;
    gl_Position = clipPosition;
  }
}`,Uf=`
uniform vec3 color;
uniform float opacity;
void main(){
  gl_FragColor = vec4(color, opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Lf=new Set(["$$slots","$$events","$$legacy","color","screenspace","opacity","transparent","thickness","toneMapped","angle","polygonOffset","polygonOffsetFactor","renderOrder","children","ref"]),ks=ir("<!> <!>",1);function Bv(i,t){qe(t,!0);let l=I(t,"color",3,"black"),p=I(t,"screenspace",3,!1),a=I(t,"opacity",3,1),r=I(t,"transparent",3,!1),s=I(t,"thickness",3,.05),d=I(t,"toneMapped",3,!0),h=I(t,"angle",19,()=>Math.PI),c=I(t,"polygonOffset",3,!1),f=I(t,"polygonOffsetFactor",3,0),m=I(t,"renderOrder",3,0),v=I(t,"ref",15),g=dt(t,Lf);const{renderer:_,invalidate:w}=lt(),C={screenspace:new $(!1),color:new $(new ft("black")),opacity:new $(1),thickness:new $(.05),size:new $(new Tt)},x=new Oi,k=new Bt({side:1,uniforms:C,vertexShader:Tf,fragmentShader:Uf});let P=ja(an()),y=De(()=>{if(bt(P.current,"Mesh"))return yu(P.current.geometry,h())}),S=De(()=>{if(bt(P.current,"Mesh")){if(bt(P.current,"SkinnedMesh")){const M=new Nd;return M.bind(P.current.skeleton,P.current.bindMatrix),M}else if(bt(P.current,"InstancedMesh")){const M=new zs(void 0,void 0,P.current.count);return M.instanceMatrix=P.current.instanceMatrix,M}return new Ur}});K(()=>{Q(S)&&(Q(S).renderOrder=m(),w())}),K(()=>{k.transparent=r(),w()}),K(()=>{k.toneMapped=d(),w()}),K(()=>{k.polygonOffset=c(),w()}),K(()=>{k.polygonOffsetFactor=f(),w()}),K(()=>{k.uniforms.screenspace.value=p(),w()}),K(()=>{k.uniforms.color.value.set(l()),w()}),K(()=>{k.uniforms.opacity.value=a(),w()}),K(()=>{k.uniforms.thickness.value=s(),w()}),K(()=>{_.getDrawingBufferSize(k.uniforms.size.value),w()}),Ue(i,wt({get is(){return x}},()=>g,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:0},get ref(){return v()},set ref(M){v(M)},children:(M,A)=>{var L=ks(),F=Ke(L);Ue(F,{get is(){return Q(S)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:1},children:(ee,T)=>{var R=ks(),O=Ke(R);Ue(O,{get is(){return Q(y)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:2}});var Z=Ot(O,2);Ue(Z,{get is(){return k},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:3}}),Xe(ee,R)},$$slots:{default:!0}});var U=Ot(F,2);pt(U,()=>t.children??_t,()=>({ref:x})),Xe(M,L)},$$slots:{default:!0}})),Ye()}var If=`void main() {
	gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
	discard;
}
`,Ff="void main() {}",Rf=new Set(["$$slots","$$events","$$legacy","children","ref"]);function Gv(i,t){qe(t,!0);let l=I(t,"ref",15),p=dt(t,Rf);const a=new Bt({fragmentShader:If,vertexShader:Ff});Ue(i,wt({get is(){return a}},()=>p,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshDiscardMaterial/MeshDiscardMaterial.svelte",index:0},get ref(){return l()},set ref(r){l(r)},children:(r,s)=>{var d=Et(),h=Ke(d);pt(h,()=>t.children??_t,()=>({ref:a})),Xe(r,d)},$$slots:{default:!0}})),Ye()}var Of=new Set(["$$slots","$$events","$$legacy","background","far","fog","frames","near","onupdatestart","onupdatestop","resolution","children","ref"]),Vf=ir("<!> <!>",1);function Hv(i,t){qe(t,!0);let l=I(t,"background",3,"auto"),p=I(t,"fog",3,"auto"),a=I(t,"frames",3,1/0),r=I(t,"ref",15),s=dt(t,Of);const{camera:d,renderTarget:h}=qs(()=>t.near,()=>t.far,()=>t.resolution),{renderer:c,scene:f}=lt(),m=new Oi,v=new Oi;let g=0,_=fr(!1);const w=()=>{if(g<a()){const k=f.background;l()!=="auto"&&(f.background=l());const P=f.fog;p()!=="auto"&&(f.fog=p()),v.visible=!1,d.update(c,f),f.background=k,f.fog=P,v.visible=!0,g+=1}else Pt(_,!1),t.onupdatestop?.()};xt(w,{running:()=>Q(_)});const C=()=>{Q(_)&&t.onupdatestop?.(),g=0,Pt(_,!0),t.onupdatestart?.()};Gi(()=>[l(),t.far,t.near,p(),a(),t.resolution],C);var x={camera:d,renderTarget:h,update:w,restart:C};return Ue(i,wt({get is(){return m}},()=>s,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/CubeCamera/CubeCamera.svelte",index:0},get ref(){return r()},set ref(k){r(k)},children:(k,P)=>{var y=Vf(),S=Ke(y);Ue(S,{get is(){return d},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/CubeCamera/CubeCamera.svelte",index:1}});var M=Ot(S,2);Ue(M,{get is(){return v},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/CubeCamera/CubeCamera.svelte",index:2},children:(A,L)=>{var F=Et(),U=Ke(F);pt(U,()=>t.children??_t,()=>({camera:d,renderTarget:h,ref:m,restart:C,update:w})),Xe(A,F)},$$slots:{default:!0}}),Xe(k,y)},$$slots:{default:!0}})),Ye(x)}var Nf=`
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
		}
	`,zf=`
		varying vec2 vUv;
		void main() {
			gl_FragColor = vec4(vUv, 0.0, 1.0);
		}
	`,Bf=new Set(["$$slots","$$events","$$legacy","children","ref"]);function jv(i,t){qe(t,!0);let l=I(t,"ref",15),p=dt(t,Bf);const a=new Bt({fragmentShader:zf,vertexShader:Nf});Ue(i,wt({get is(){return a}},()=>p,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/UvMaterial/UvMaterial.svelte",index:0},get ref(){return l()},set ref(r){l(r)},children:(r,s)=>{var d=Et(),h=Ke(d);pt(h,()=>t.children??_t,()=>({ref:a})),Xe(r,d)},$$slots:{default:!0}})),Ye()}var Ms={vertex:`
attribute vec3 barycentric;

varying vec3 v_edges_Barycentric;
varying vec3 v_edges_Position;

void initWireframe() {
  v_edges_Barycentric = barycentric;
  v_edges_Position = position.xyz;
}`,fragment:`
#ifndef PI
  #define PI 3.1415926535897932384626433832795
#endif

varying vec3 v_edges_Barycentric;
varying vec3 v_edges_Position;

uniform float strokeOpacity;
uniform float fillOpacity;
uniform float fillMix;
uniform float thickness;
uniform bool colorBackfaces;

// Dash
uniform bool dashInvert;
uniform bool dash;
uniform float dashRepeats;
uniform float dashLength;

// Squeeze
uniform bool squeeze;
uniform float squeezeMin;
uniform float squeezeMax;

// Colors
uniform vec3 stroke;
uniform vec3 backfaceStroke;
uniform vec3 fill;

// This is like
float wireframe_aastep(float threshold, float dist) {
  float afwidth = fwidth(dist) * 0.5;
  return smoothstep(threshold - afwidth, threshold + afwidth, dist);
}

float getWireframe() {
  vec3 barycentric = v_edges_Barycentric;

  // for dashed rendering, we can use this to get the 0 .. 1 value of the line length
  float positionAlong = max(barycentric.x, barycentric.y);
  if (barycentric.y < barycentric.x && barycentric.y < barycentric.z) {
    positionAlong = 1.0 - positionAlong;
  }

  // The thickness of the stroke, in approximate screen pixels.
  float computedThickness = thickness;

  // if we want to shrink the thickness toward the center of the line segment
  if (squeeze) {
    computedThickness *= mix(squeezeMin, squeezeMax, (1.0 - sin(positionAlong * PI)));
  }

  // Create dash pattern
  if (dash) {
    float repeats = max(dashRepeats, 0.0001);
    float length = clamp(dashLength, 0.0, 1.0);

    // here we offset the stroke position depending on whether it
    // should overlap or not
    float offset = 1.0 / repeats * length / 2.0;
    if (!dashInvert) {
      offset += 1.0 / repeats / 2.0;
    }

    // if we should animate the dash or not
    // if (dashAnimate) {
    // 	offset += time * 0.22;
    // }

    // create the repeating dash pattern
    float pattern = fract((positionAlong + offset) * repeats);
    computedThickness *= 1.0 - wireframe_aastep(length, pattern);
  }

  if (computedThickness <= 0.0) {
    return 0.0;
  }

  // Compute the anti-aliased stroke edge in screen space so triangle shape
  // does not change apparent line thickness.
  vec3 width = fwidth(barycentric);
  vec3 edge = smoothstep(
    width * max(computedThickness - 0.5, 0.0),
    width * (computedThickness + 0.5),
    barycentric
  );

  return 1.0 - min(min(edge.x, edge.y), edge.z);
}`},Gf=(i,t)=>{const l=i.onBeforeCompile,p=i.customProgramCacheKey,a=p.call(i),r=i.side,s=i.transparent;return i.onBeforeCompile=(d,h)=>{l.call(i,d,h),Object.assign(d.uniforms,t),d.vertexShader=d.vertexShader.replace("void main() {",`
${Ms.vertex}
void main() {
  initWireframe();`),d.fragmentShader=d.fragmentShader.replace("void main() {",`
${Ms.fragment}
void main() {`),d.fragmentShader=d.fragmentShader.replace("#include <color_fragment>",`
#include <color_fragment>
float edge = getWireframe();
vec4 colorStroke = vec4(stroke, edge);
if (colorBackfaces && !gl_FrontFacing) {
colorStroke.rgb = backfaceStroke;
}
vec4 colorFill = vec4(mix(diffuseColor.rgb, fill, fillMix), mix(diffuseColor.a, fillOpacity, fillMix));
vec4 outColor = mix(colorFill, colorStroke, edge * strokeOpacity);

diffuseColor.rgb = outColor.rgb;
diffuseColor.a *= outColor.a;`)},i.customProgramCacheKey=()=>`${a}|threlte-wireframe`,i.side=2,i.transparent=!0,i.needsUpdate=!0,()=>{i.onBeforeCompile=l,i.customProgramCacheKey=p,i.side=r,i.transparent=s,i.needsUpdate=!0}},Hf=(i,t)=>{const l=i.getAttribute("position"),p=new Float32Array(l.count*3),a=t?1:0;for(let r=0,s=p.length;r<s;r+=9)r/9%2===0?(p[r+2]=1,p[r+4]=1,p[r+6]=1,p[r+8]=a):(p[r+1]=1,p[r+5]=1,p[r+6]=1,p[r+8]=a);return new st(p,3)},jf=(i,t)=>{const l=i.index?i.toNonIndexed():i.clone();if(!l.getAttribute("position")){l.dispose();return}const p=Hf(l,t);return l.setAttribute("barycentric",p),l},Wf=new Set(["$$slots","$$events","$$legacy","simplify"]);function Wv(i,t){qe(t,!0);const l=()=>zt(d,"$parent",p),[p,a]=ar();let r=I(t,"simplify",3,!1);dt(t,Wf);const{invalidate:s}=lt(),d=an(),h=new $(0),c=new $(0),f=new $(0),m=new $(0),v=new $(!1),g=new $(!0),_=new $(!1),w=new $(0),C=new $(0),x=new $(!1),k=new $(0),P=new $(0),y=new $(new ft),S=new $(new ft),M=new $(new ft);K(()=>{h.value=t.fillOpacity??0,s()}),K(()=>{f.value=t.fillMix??0,s()}),K(()=>{c.value=t.strokeOpacity??1,s()}),K(()=>{m.value=t.thickness??1,s()}),K(()=>{v.value=t.colorBackfaces??!1,s()}),K(()=>{_.value=t.dash??!1,s()}),K(()=>{g.value=t.dashInvert??!0,s()}),K(()=>{w.value=t.dashRepeats??4,s()}),K(()=>{C.value=t.dashLength??.5,s()}),K(()=>{x.value=t.squeeze??!1,s()}),K(()=>{k.value=t.squeezeMin??.2,s()}),K(()=>{P.value=t.squeezeMax??1,s()}),K(()=>{y.value.set(t.stroke??"#ff0000"),s()}),K(()=>{M.value.set(t.fill??"#00ff00"),s()}),K(()=>{S.value.set(t.backfaceStroke??"#0000ff"),s()}),mt(()=>{const A=l();if(!bt(A,"Mesh"))return;if(!A.geometry){console.error("Wireframe: Must be a child of a Mesh with a geometry.");return}if(A.geometry.type==="WireframeGeometry"){console.error("Wireframe: WireframeGeometry is not supported.");return}const L=A.geometry,F=jf(L,r());if(!F){console.error("Wireframe: Geometry must have a position attribute.");return}const U=(Array.isArray(A.material)?A.material:[A.material]).map(ee=>Gf(ee,{fillOpacity:h,strokeOpacity:c,fillMix:f,thickness:m,colorBackfaces:v,dashInvert:g,dash:_,dashRepeats:w,dashLength:C,squeeze:x,squeezeMin:k,squeezeMax:P,stroke:y,backfaceStroke:S,fill:M}));return A.geometry=F,()=>{U.forEach(ee=>ee()),A.geometry===F&&(A.geometry=L),F.dispose()}}),Ye(),a()}var Kf=new Set(["$$slots","$$events","$$legacy","font","characters","sdfGlyphSize","ref","onsync","children"]);function Kv(i,t){qe(t,!0);let l=I(t,"font",3,null),p=I(t,"characters",3,null),a=I(t,"sdfGlyphSize",3,null),r=I(t,"ref",15),s=dt(t,Kf);const d=new tt,{invalidate:h}=lt(),c=async()=>{await Id(),d.sync(()=>{h(),t.onsync?.()})},f=["text","anchorX","anchorY","curveRadius","direction","font","fontSize","letterSpacing","lineHeight","maxWidth","overflowWrap","textAlign","textIndent","whiteSpace","material","color","depthOffset","clipRect","glyphGeometryDetail","sdfGlyphSize","outlineWidth","outlineColor","outlineOpacity","outlineBlur","outlineOffsetX","outlineOffsetY","strokeWidth","strokeColor","strokeOpacity","fillOpacity","characters","colorRanges"];Gi(()=>f.map(v=>s[v]),()=>{c()});const m=Xs();K(()=>{m(new Promise(v=>uf({font:l(),characters:p(),sdfGlyphSize:a()},v)))}),Ue(i,wt({get is(){return d}},()=>s,{get font(){return l()},get characters(){return p()},get sdfGlyphSize(){return a()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Text/Text.svelte",index:0},get ref(){return r()},set ref(v){r(v)},children:(v,g)=>{var _=Et(),w=Ke(_);pt(w,()=>t.children??_t,()=>({ref:d})),Xe(v,_)},$$slots:{default:!0}})),Ye()}var Xf=Object.defineProperty,qf=(i,t,l)=>t in i?Xf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:l}):i[t]=l,je=(i,t,l)=>(qf(i,typeof t!="symbol"?t+"":t,l),l),dl=/\bvoid\s+main\s*\(\s*\)\s*{/g;function Va(i){const t=/^[ \t]*#include +<([\w\d./]+)>/gm;function l(p,a){let r=gt[a];return r?Va(r):p}return i.replace(t,l)}var St=[];for(let i=0;i<256;i++)St[i]=(i<16?"0":"")+i.toString(16);function Yf(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,l=Math.random()*4294967295|0,p=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[t&255]+St[t>>8&255]+"-"+St[t>>16&15|64]+St[t>>24&255]+"-"+St[l&63|128]+St[l>>8&255]+"-"+St[l>>16&255]+St[l>>24&255]+St[p&255]+St[p>>8&255]+St[p>>16&255]+St[p>>24&255]).toUpperCase()}var Jr=Object.assign||function(){let i=arguments[0];for(let t=1,l=arguments.length;t<l;t++){let p=arguments[t];if(p)for(let a in p)Object.prototype.hasOwnProperty.call(p,a)&&(i[a]=p[a])}return i},Zf=Date.now(),Es=new WeakMap,Ds=new Map,Jf=1e10;function Ni(i,t){const l=tp(t);let p=Es.get(i);if(p||Es.set(i,p=Object.create(null)),p[l])return new p[l];const a=`_onBeforeCompile${l}`,r=function(c,f){i.onBeforeCompile.call(this,c,f);const m=this.customProgramCacheKey()+"|"+c.vertexShader+"|"+c.fragmentShader;let v=Ds[m];if(!v){const g=Qf(this,c,t,l);v=Ds[m]=g}c.vertexShader=v.vertexShader,c.fragmentShader=v.fragmentShader,Jr(c.uniforms,this.uniforms),t.timeUniform&&(c.uniforms[t.timeUniform]={get value(){return Date.now()-Zf}}),this[a]&&this[a](c)},s=function(){return d(t.chained?i:i.clone())},d=function(c){const f=Object.create(c,h);return Object.defineProperty(f,"baseMaterial",{value:i}),Object.defineProperty(f,"id",{value:Jf++}),f.uuid=Yf(),f.uniforms=Jr({},c.uniforms,t.uniforms),f.defines=Jr({},c.defines,t.defines),f.defines[`TROIKA_DERIVED_MATERIAL_${l}`]="",f.extensions=Jr({},c.extensions,t.extensions),f._listeners=void 0,f},h={constructor:{value:s},isDerivedMaterial:{value:!0},type:{get:()=>i.type,set:c=>{i.type=c}},isDerivedFrom:{writable:!0,configurable:!0,value:function(c){const f=this.baseMaterial;return c===f||f.isDerivedMaterial&&f.isDerivedFrom(c)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return i.customProgramCacheKey()+"|"+l}},onBeforeCompile:{get(){return r},set(c){this[a]=c}},copy:{writable:!0,configurable:!0,value:function(c){return i.copy.call(this,c),!i.isShaderMaterial&&!i.isDerivedMaterial&&(Jr(this.extensions,c.extensions),Jr(this.defines,c.defines),Jr(this.uniforms,Wa.clone(c.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){const c=new i.constructor;return d(c).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let c=this._depthMaterial;return c||(c=this._depthMaterial=Ni(i.isDerivedMaterial?i.getDepthMaterial():new hi({depthPacking:3201}),t),c.defines.IS_DEPTH_MATERIAL="",c.uniforms=this.uniforms),c}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let c=this._distanceMaterial;return c||(c=this._distanceMaterial=Ni(i.isDerivedMaterial?i.getDistanceMaterial():new Bi,t),c.defines.IS_DISTANCE_MATERIAL="",c.uniforms=this.uniforms),c}},dispose:{writable:!0,configurable:!0,value(){const{_depthMaterial:c,_distanceMaterial:f}=this;c&&c.dispose(),f&&f.dispose(),i.dispose.call(this)}}};return p[l]=s,new s}function Qf(i,{vertexShader:t,fragmentShader:l},p,a){let{vertexDefs:r,vertexMainIntro:s,vertexMainOutro:d,vertexTransform:h,fragmentDefs:c,fragmentMainIntro:f,fragmentMainOutro:m,fragmentColorTransform:v,customRewriter:g,timeUniform:_}=p;if(r=r||"",s=s||"",d=d||"",c=c||"",f=f||"",m=m||"",(h||g)&&(t=Va(t)),(v||g)&&(l=l.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),l=Va(l)),g){let w=g({vertexShader:t,fragmentShader:l});t=w.vertexShader,l=w.fragmentShader}if(v){let w=[];l=l.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,C=>(w.push(C),"")),m=`${v}
${w.join(`
`)}
${m}`}if(_){const w=`
uniform float ${_};
`;r=w+r,c=w+c}return h&&(t=`vec3 troika_position_${a};
vec3 troika_normal_${a};
vec2 troika_uv_${a};
${t}
`,r=`${r}
void troikaVertexTransform${a}(inout vec3 position, inout vec3 normal, inout vec2 uv) {
  ${h}
}
`,s=`
troika_position_${a} = vec3(position);
troika_normal_${a} = vec3(normal);
troika_uv_${a} = vec2(uv);
troikaVertexTransform${a}(troika_position_${a}, troika_normal_${a}, troika_uv_${a});
${s}
`,t=t.replace(/\b(position|normal|uv)\b/g,(w,C,x,k)=>/\battribute\s+vec[23]\s+$/.test(k.substr(0,x))?C:`troika_${C}_${a}`),i.map&&i.map.channel>0||(t=t.replace(/\bMAP_UV\b/g,`troika_uv_${a}`))),t=As(t,a,r,s,d),l=As(l,a,c,f,m),{vertexShader:t,fragmentShader:l}}function As(i,t,l,p,a){return(p||a||l)&&(i=i.replace(dl,`
${l}
void troikaOrigMain${t}() {`),i+=`
void main() {
  ${p}
  troikaOrigMain${t}();
  ${a}
}`),i}function $f(i,t){return i==="uniforms"?void 0:typeof t=="function"?t.toString():t}var ep=0,Ts=new Map;function tp(i){const t=JSON.stringify(i,$f);let l=Ts.get(t);return l??Ts.set(t,l=++ep),l}var rp={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function np(i){let t=rp[i.type];return t?Wd[t]:i}function Us(i){let t=/\buniform\s+(int|float|vec[234]|mat[34])\s+([A-Za-z_][\w]*)/g,l=Object.create(null),p;for(;(p=t.exec(i))!==null;)l[p[2]]=p[1];return l}function ip(i){let t=[],l="";const p=Ni(i,{chained:!0,customRewriter({vertexShader:r,fragmentShader:s}){let d=[],h=[],c=[],f=Us(r),m=Us(s);return t.forEach(v=>{let g=f[v],_=m[v];const w=g||_;if(w){const C=new RegExp(`\\buniform\\s+${w}\\s+${v}\\s*;`,"g"),x=new RegExp(`\\b${v}\\b`,"g"),k=`troika_attr_${v}`,P=`troika_vary_${v}`;if(d.push(`attribute ${w} ${k};`),g&&(r=r.replace(C,""),r=r.replace(x,k)),_){s=s.replace(C,""),s=s.replace(x,P);let y=`varying ${_} ${P};`;d.push(y),c.push(y),h.push(`${P} = ${k};`)}}}),r=`${d.join(`
`)}
${r.replace(dl,`
$&
${h.join(`
`)}`)}`,c.length&&(s=`${c.join(`
`)}
${s}`),{vertexShader:r,fragmentShader:s}}});p.setUniformNames=function(r){t=r||[];const s=t.sort().join("|");s!==l&&(l=s,this.needsUpdate=!0)};const a=p.customProgramCacheKey();return p.customProgramCacheKey=function(){return a+"|"+l},p.isInstancedUniformsMaterial=!0,p}var ap=class extends zs{constructor(i,t,l){super(i,t,l),this._maxCount=l,this._instancedUniformNames=[]}get geometry(){let i=this._derivedGeometry;const t=this._baseGeometry;return(!i||i.baseGeometry!==t)&&(i=this._derivedGeometry=Object.create(t),i.baseGeometry=t,i.attributes=Object.create(t.attributes),t.addEventListener("dispose",function l(){t.removeEventListener("dispose",l),i.dispose()})),i}set geometry(i){this._baseGeometry=i}get material(){let i=this._derivedMaterial;const t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=new ui);return(!i||i.baseMaterial!==t)&&(i=this._derivedMaterial=ip(t),t.addEventListener("dispose",function l(){t.removeEventListener("dispose",l),i.dispose()})),i.setUniformNames(this._instancedUniformNames),i}set material(i){if(Array.isArray(i))throw new Error("InstancedUniformsMesh does not support multiple materials");for(;i&&i.isInstancedUniformsMaterial;)i=i.baseMaterial;this._baseMaterial=i}get customDepthMaterial(){return this.material.getDepthMaterial()}set customDepthMaterial(i){}get customDistanceMaterial(){return this.material.getDistanceMaterial()}set customDistanceMaterial(i){}setUniformAt(i,t,l){const p=this.geometry.attributes,a=`troika_attr_${i}`;let r=p[a];if(!r){const s=op(this._baseMaterial,i),d=sp(s);if(r=p[a]=new Ns(new Float32Array(d*this._maxCount),d),s!==null)for(let h=0;h<this._maxCount;h++)Ls(r,h,s);this._instancedUniformNames=[...this._instancedUniformNames,i]}Ls(r,t,l),r.needsUpdate=!0}unsetUniform(i){this.geometry.deleteAttribute(`troika_attr_${i}`),this._instancedUniformNames=this._instancedUniformNames.filter(t=>t!==i)}};function Ls(i,t,l){let p=i.itemSize;p===1?i.setX(t,l):p===2?i.setXY(t,l.x,l.y):p===3?l.isColor?i.setXYZ(t,l.r,l.g,l.b):i.setXYZ(t,l.x,l.y,l.z):p===4?i.setXYZW(t,l.x,l.y,l.z,l.w):l.toArray?l.toArray(i.array,t*p):i.set(l,t*p)}function op(i,t){let l=i.uniforms;return l&&l[t]||(l=np(i).uniforms,l&&l[t])?l[t].value:null}function sp(i){return i==null?0:typeof i=="number"?1:i.isVector2?2:i.isVector3||i.isColor?3:i.isVector4||i.isQuaternion?4:i.elements?i.elements.length:Array.isArray(i)?i.length:0}var lp=(i,t)=>{const l=i.split(`
`),p=/vMapUv|vAlphaMapUv|vNormalMapUv/g;return l.map(a=>!a.includes("varying")&&!a.includes("uniform")?a.replace(p,t):a).join(`
`)},cp=(i,t)=>{const l={USE_UV:""};return t&&(l.TRI_GEOMETRY=""),Ni(i,{defines:l,uniforms:{animationData:{value:null},animationDataSize:{value:0},billboarding:{value:0},flipX:{value:0},flipY:{value:0},spritesheetData:{value:null},dataSize:{value:new Tt(0,0)},tint:{value:new si(0,0,0,0)}},vertexDefs:`
    uniform float billboarding;
    flat varying int vId;
    `,vertexMainOutro:`
    vId = gl_InstanceID;
    if(billboarding == 1.){
      vec3 instancePosition = vec3(instanceMatrix[3]);
      vec3 instanceScale = vec3(length(instanceMatrix[0]), length(instanceMatrix[1]), length(instanceMatrix[2]));

      vec3 cameraRight_worldspace = vec3(modelViewMatrix[0][0], modelViewMatrix[1][0], modelViewMatrix[2][0]);
      vec3 cameraUp_worldspace = vec3(modelViewMatrix[0][1], modelViewMatrix[1][1], modelViewMatrix[2][1]);

      vec3 vertexPosition_worldspace = instancePosition
        + cameraRight_worldspace * position.x * instanceScale.x
        + cameraUp_worldspace * position.y * instanceScale.y;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(vertexPosition_worldspace, 1.0);
    }
    `,customRewriter:({vertexShader:p,fragmentShader:a})=>(a=a.replace("void main() {",`void main() {
      float y = float(vId / animationDataSize) / float(animationDataSize);
      float x = mod(float(vId),float(animationDataSize)) / float(animationDataSize);

      float spritesheetFrameId = texture2D(animationData, vec2(x,y)).r;

			// x,y,w,h
			vec4 frameMeta = readData(spritesheetFrameId, 0.f);

			vec2 fSize = frameMeta.zw;
			vec2 fOffset = vec2(frameMeta.xy);

      vec2 transformedPlaneUv = vUv + vec2(0.,0.);

      // todo  == 1. caused a flickering bug. look into Precision/interpolation?
      if(flipX > 0.){
        transformedPlaneUv.x = 1. - transformedPlaneUv.x;
      }
      if(flipY > 0.){
        transformedPlaneUv.y = 1. - transformedPlaneUv.y;
      }

			vec2 spriteUv = fSize * transformedPlaneUv + fOffset ;

      #ifdef TRI_GEOMETRY
        // Shift UVs if mesh uses triangle geometry
        // TODO optimize ugly math
        if(vUv.y>0.5 || vUv.x<0.25 || vUv.x>0.75){
          discard;
        }

        vec2 zoomCenter = vec2(fSize.x * 0.5,0.) + fOffset;
        float zoomFactor = 2.;
        vec2 shiftedUV = spriteUv - zoomCenter;
        shiftedUV *= zoomFactor;
        shiftedUV += zoomCenter;
        spriteUv = shiftedUV;
      #endif



			`),a=`
			
			uniform sampler2D animationData;
      uniform int animationDataSize;
			uniform sampler2D spritesheetData;
      uniform float startTime;
			uniform float time;
			uniform float flipX;
			uniform float flipY;
			uniform vec2 dataSize;
      uniform vec4 tint;

      flat varying int vId;
			
			
			vec4 readData(float col, float row) {
				float wStep = 1.f / dataSize.x;
				float wHalfStep = wStep * 0.5f;
				float hStep = 1.f / dataSize.y;
				float hHalfStep = 1.f / dataSize.y * 0.5f;
				return texture2D(spritesheetData, vec2(col * wStep + wHalfStep, row * hStep + hHalfStep));
			}

      vec2 zoomUV(vec2 uv, vec2 zoomCenter, float zoomFactor) {
        // Shift UVs so that the zoom center is the origin
        vec2 shiftedUV = uv - zoomCenter;

        // Scale (zoom) the UV coordinates
        shiftedUV *= zoomFactor;

        // Shift back
        shiftedUV += zoomCenter;

        return shiftedUV;
    }
			
			${a}
			`,a=a.replace("vec4 sampledDiffuseColor = texture2D( map, vMapUv );",`
        vec4 sampledDiffuseColor = texture2D( map, vMapUv );
        if(tint.w == 1.){
          vec3 hue_term = 1.0 - min(abs(vec3(tint.x) - vec3(0,2.0,1.0)), 1.0);
          hue_term.x = 1.0 - dot(hue_term.yz, vec2(1));
          vec3 res = vec3(dot(sampledDiffuseColor.xyz, hue_term.xyz), dot(sampledDiffuseColor.xyz, hue_term.zxy), dot(sampledDiffuseColor.xyz, hue_term.yzx));
          res = mix(vec3(dot(res, vec3(0.2, 0.5, 0.3))), res, tint.y);
          res = res * tint.z;

          sampledDiffuseColor = vec4(res, sampledDiffuseColor.a);
        }

        // sampledDiffuseColor = vec4(texture2D(animationData, vUv).rgb, 1.);
      `),a=lp(a,"spriteUv"),{vertexShader:p,fragmentShader:a})})},dp=i=>{const t=[],l=[],p={},a=[],r=i.meta.size.w,s=i.meta.size.h,d=[i.meta.size.w,i.meta.size.h];for(const h in i.frames){const c=i.frames[h];t.push([c.frame.x/r,c.frame.y/s,c.frame.w/r,c.frame.h/s]),l.push(c.duration)}for(const h of i.meta.frameTags){p[h.name]=[];for(let c=h.from;c<=h.to;c++)p[h.name].push([c,l[c]]);a.push(p[h.name].length)}return{frames:t,animations:p,sheetSize:d,animationLengths:a}},up=i=>{const{frames:t,animationLengths:l,animations:p}=i,a=Math.max(t.length,l.length,...Object.values(p).map(g=>g.length)),r=2+Object.values(p).length,s=t.flat().concat(new Array((a-t.length)*4).fill(0)),d=l.map(g=>[g,0,0,0]).flat().concat(new Array((a-l.length)*4).fill(0)),h=[],c=new Map;for(let g=0;g<Object.keys(p).length;g++){const _=Object.keys(p)[g];c.set(_,g);const w=p[_].map(C=>[...C,0,0]).flat().concat(new Array((a-p[_].length)*4).fill(0));h.push(...w)}const f=[...s,...d,...h],m=new Float32Array(f);m.set(f);const v=new Tn(m,a,r,rn,nr);return v.type=nr,v.minFilter=Rt,v.magFilter=Rt,v.wrapS=Ws,v.wrapT=Ka,v.needsUpdate=!0,{dataTexture:v,dataWidth:a,dataHeight:r,animMap:c}},hp=()=>{const i=new Tr,t=new Float32Array([0,1,0,-1,-1,0,1,-1,0]);i.setAttribute("position",new st(t,3));const l=new Float32Array([.5,1,0,0,1,0]);return i.setAttribute("uv",new st(l,2)),i.computeVertexNormals(),i},fp=new Xa(-1,1,1,-1,0,1),pp=class extends Tr{constructor(){super(),this.setAttribute("position",new Zo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zo([0,2,0,0,2,0],2))}},vp=new pp,mp=class{constructor(i){this._mesh=new Ur(vp,i)}dispose(){this._mesh.geometry.dispose()}render(i){i.render(this._mesh,fp)}get material(){return this._mesh.material}set material(i){this._mesh.material=i}},gp=class{constructor(i,t,l){this.variables=[],this.currentTextureIndex=0;let p=nr;const a={passThruTexture:{value:null}},r=h(f(),a),s=new mp(r);this.setDataType=function(m){return p=m,this},this.addVariable=function(m,v,g){const _={name:m,initialValueTexture:g,material:this.createShaderMaterial(v),dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:Rt,magFilter:Rt};return this.variables.push(_),_},this.setVariableDependencies=function(m,v){m.dependencies=v},this.init=function(){if(l.capabilities.maxVertexTextures===0)return"No support for vertex shader textures.";for(let m=0;m<this.variables.length;m++){const v=this.variables[m];v.renderTargets[0]=this.createRenderTarget(i,t,v.wrapS,v.wrapT,v.minFilter,v.magFilter),v.renderTargets[1]=this.createRenderTarget(i,t,v.wrapS,v.wrapT,v.minFilter,v.magFilter),this.renderTexture(v.initialValueTexture,v.renderTargets[0]),this.renderTexture(v.initialValueTexture,v.renderTargets[1]);const g=v.material,_=g.uniforms;if(v.dependencies!==null)for(let w=0;w<v.dependencies.length;w++){const C=v.dependencies[w];if(C.name!==v.name){let x=!1;for(let k=0;k<this.variables.length;k++)if(C.name===this.variables[k].name){x=!0;break}if(!x)return"Variable dependency not found. Variable="+v.name+", dependency="+C.name}_[C.name]={value:null},g.fragmentShader=`
uniform sampler2D `+C.name+`;
`+g.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){const m=this.currentTextureIndex,v=this.currentTextureIndex===0?1:0;for(let g=0,_=this.variables.length;g<_;g++){const w=this.variables[g];if(w.dependencies!==null){const C=w.material.uniforms;for(let x=0,k=w.dependencies.length;x<k;x++){const P=w.dependencies[x];C[P.name].value=P.renderTargets[m].texture}}this.doRenderTarget(w.material,w.renderTargets[v])}this.currentTextureIndex=v},this.getCurrentRenderTarget=function(m){return m.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(m){return m.renderTargets[this.currentTextureIndex===0?1:0]},this.dispose=function(){s.dispose();const m=this.variables;for(let v=0;v<m.length;v++){const g=m[v];g.initialValueTexture&&g.initialValueTexture.dispose();const _=g.renderTargets;for(let w=0;w<_.length;w++)_[w].dispose()}};function d(m){m.defines.resolution="vec2( "+i.toFixed(1)+", "+t.toFixed(1)+" )"}this.addResolutionDefine=d;function h(m,v){v=v||{};const g=new Bt({name:"GPUComputationShader",uniforms:v,vertexShader:c(),fragmentShader:m});return d(g),g}this.createShaderMaterial=h,this.createRenderTarget=function(m,v,g,_,w,C){return m=m||i,v=v||t,g=g||1001,_=_||1001,w=w||1003,C=C||1003,new Ta(m,v,{wrapS:g,wrapT:_,minFilter:w,magFilter:C,format:rn,type:p,depthBuffer:!1})},this.createTexture=function(){const m=new Float32Array(i*t*4),v=new Tn(m,i,t,rn,nr);return v.needsUpdate=!0,v},this.renderTexture=function(m,v){a.passThruTexture.value=m,this.doRenderTarget(r,v),a.passThruTexture.value=null},this.doRenderTarget=function(m,v){const g=l.getRenderTarget(),_=l.xr.enabled,w=l.shadowMap.autoUpdate;l.xr.enabled=!1,l.shadowMap.autoUpdate=!1,s.material=m,l.setRenderTarget(v),s.render(l),s.material=r,l.xr.enabled=_,l.shadowMap.autoUpdate=w,l.setRenderTarget(g)};function c(){return`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`}function f(){return`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`}}},bp=`
  #include <common>
  uniform sampler2D instructionsTexture;

  uniform sampler2D spritesheetData;
  uniform vec2 dataSize;
  uniform float fps;
  uniform float deltaTime;

  // read spritesheet metadata
  vec4 readData(float col, float row, sampler2D tex) {
    float wStep = 1.f / dataSize.x;
    float wHalfStep = wStep * 0.5f;
    float hStep = 1.f / dataSize.y;
    float hHalfStep = 1.f / dataSize.y * 0.5f;
    return texture2D(spritesheetData, vec2(col * wStep + wHalfStep, row * hStep + hHalfStep));
  }



  void main()	{

    // OUTPUT FROM THIS SHADER
    // progressValue.r - picked animation frame
    // progressValue.g - previous progress state (for pause, reverse & pingpong consistency)
    // progressValue.b - not used yet
    // progressValue.a - previous animationID

    vec2 cellSize = 1.0 / resolution.xy;
    vec2 uv = gl_FragCoord.xy * cellSize;


    vec4 progressValue = texture2D( progress, uv );

    vec4 instructions = texture2D( instructionsTexture, uv);

    // FREEZE FRAME - return to save calculations?
    if(instructions.a >=10.){
      progressValue.r = instructions.a - 10.;
      progressValue.a = instructions.x;
      progressValue.g = progressValue.g;
      gl_FragColor = progressValue;
      return;
    }


    progressValue.b = 0.;

    // todo shouldn't be rounding here, pick
    float animationId = round(instructions.x);

    float offset = instructions.g;

    float animLength = readData(animationId, 1.f, spritesheetData).r;
    float totalTime = animLength / fps;

    // new delta is % of animation
    float newProgress = deltaTime / totalTime;
    // add new delta to saved progress
    float frameTimedId = mod(progressValue.g + newProgress, 1.);
    // frameTimedId = 0.;
    // float frameTimedId = progressValue.g;
    // save for use in next frame



    float playMode = mod(instructions.b, 10.);

    // forward
    if(playMode == 0.){
      frameTimedId = progressValue.g + newProgress;
    }
    // reverse
    if(playMode == 1.){
      frameTimedId = progressValue.g - newProgress;
    }
    // 2 - pause - do nothing
    if(playMode == 2.){
      frameTimedId = progressValue.g;
    }

    // //todo pingpong
    // if(playMode == 3.){
    // }

    // loop (play once over 10.)
    if(instructions.b < 10.){
      frameTimedId = mod(frameTimedId, 1.);
    }

    // todo This could be optional and user would reset manually,
    // todo allowing for consistent movement across multiple animations
    // todo for example - running steps being syncec
    // start anim from beginning if animationID changes
    if(progressValue.a != instructions.x){
      frameTimedId = 0.;
    }

    float frameId = floor(animLength * frameTimedId);
    float spritesheetFrameId = readData(frameId, 2.f + animationId, spritesheetData).r;



    // Picked sprite frame that goes to material
    progressValue.r = spritesheetFrameId;

    progressValue.a = instructions.x;
    progressValue.g = frameTimedId;

    gl_FragColor = progressValue;
  }
`,_p=(i=512)=>{const t=new Float32Array(i**2*4);for(let p=0;p<i**2*4;p++)t[p]=0;const l=new Tn(t,i,i,rn,nr);return l.minFilter=Rt,l.magFilter=Rt,l.wrapS=Ws,l.wrapT=Ka,l.needsUpdate=!0,l},wp=i=>{if(i<=0)return 1;let t=1;for(;t<i;)t<<=1;return t},xp=(i,t)=>{const l=wp(Math.sqrt(t)),p=new gp(l,l,i),a=p.createTexture(),r=p.addVariable("progress",bp,a),s=_p(l);r.material.uniforms.instructionsTexture={value:s},r.material.uniforms.spritesheetData={value:null},r.material.uniforms.fps={value:0},r.material.uniforms.deltaTime={value:0},r.material.uniforms.dataSize={value:new Tt},p.setVariableDependencies(r,[r]);const d=p.init();d!==null&&console.error(d);let h=!1;return{gpuCompute:p,animationRunner:r,progressDataTexture:s,utils:{updateAnimationAt:(c,f)=>{const m=c*4;s.image.data[m]=f,h=!0},updateOffsetAt:(c,f)=>{const m=c*4;s.image.data[m+1]=f,h=!0},updatePlaymodeAt:(c,f)=>{const m=c*4;s.image.data[m+2]=f,h=!0},updateFrameAt:(c,f)=>{const m=c*4;s.image.data[m+3]=f+10,h=!0}},update:()=>{h&&(s.needsUpdate=!0,h=!1),p.compute()}}},yp=class{constructor(){je(this,"_previousTime"),je(this,"_currentTime"),je(this,"_startTime"),je(this,"_delta"),je(this,"_elapsed"),je(this,"_timescale"),je(this,"_useFixedDelta"),je(this,"_fixedDelta"),je(this,"_usePageVisibilityAPI"),je(this,"_pageVisibilityHandler"),this._previousTime=0,this._currentTime=0,this._startTime=Da(),this._delta=0,this._elapsed=0,this._timescale=1,this._useFixedDelta=!1,this._fixedDelta=16.67,this._usePageVisibilityAPI=typeof document<"u"&&document.hidden!==void 0,this._usePageVisibilityAPI===!0&&(this._pageVisibilityHandler=Cp.bind(this),document.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disableFixedDelta(){return this._useFixedDelta=!1,this}dispose(){return this._usePageVisibilityAPI===!0&&document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this}enableFixedDelta(){return this._useFixedDelta=!0,this}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getFixedDelta(){return this._fixedDelta/1e3}getTimescale(){return this._timescale}reset(){return this._currentTime=Da()-this._startTime,this}setFixedDelta(i){return this._fixedDelta=i*1e3,this}setTimescale(i){return this._timescale=i,this}update(){return this._useFixedDelta===!0?this._delta=this._fixedDelta:(this._previousTime=this._currentTime,this._currentTime=Da()-this._startTime,this._delta=this._currentTime-this._previousTime),this._delta*=this._timescale,this._elapsed+=this._delta,this}};function Da(){return(typeof performance>"u"?Date:performance).now()}function Cp(){document.hidden===!1&&this.reset()}var Aa={FORWARD:0,REVERSE:1,PAUSE:2,PINGPONG:3},Sp=class extends ap{constructor(i,t,l,p={geometry:"quad"}){let a;p.geometry||(p.geometry="quad"),p.geometry==="tri"&&(a=hp()),p.geometry==="quad"&&(a=new fi(1,1)),p.geometry&&typeof p.geometry!="string"&&(a=p.geometry);const r=cp(i,p?.geometry==="tri");super(a,r,t),je(this,"_spriteMaterial"),je(this,"_spritesheet"),je(this,"_animationMap"),je(this,"_fps",15),je(this,"_timer"),je(this,"compute"),"185">=159?(this.instanceMatrix.clearUpdateRanges(),this.instanceMatrix.addUpdateRange(0,t*16)):this.instanceMatrix.updateRange.count=t*16,this.instanceColor&&("185">=159?(this.instanceColor.clearUpdateRanges(),this.instanceColor.addUpdateRange(0,t*3)):this.instanceColor.updateRange.count=t*3),this.compute=xp(l,t),this._spriteMaterial=r,p.spritesheet&&this.updateSpritesheet(p.spritesheet),this._timer=new yp,this._animationMap=new Map,this._spriteMaterial.uniforms.animationData.value=this.compute.gpuCompute.getCurrentRenderTarget(this.compute.animationRunner).texture,this._spriteMaterial.uniforms.animationDataSize.value=this.compute.progressDataTexture.image.width}updateSpritesheet(i){const{dataTexture:t,dataWidth:l,dataHeight:p,animMap:a}=up(i);this._spriteMaterial.uniforms.spritesheetData.value=t,this._spriteMaterial.uniforms.dataSize.value.x=l,this._spriteMaterial.uniforms.dataSize.value.y=p,this.compute.animationRunner.material.uniforms.dataSize.value=new Tt(l,p),this.compute.animationRunner.material.uniforms.spritesheetData.value=t,this._animationMap=a}get spritesheet(){return this._spritesheet}set spritesheet(i){this.updateSpritesheet(i),this._spritesheet=i}get animationMap(){return this._animationMap}get animation(){return{setAt:(i,t)=>{this.compute.utils.updateAnimationAt(i,this._animationMap.get(t)||0)}}}get frame(){return{setAt:(i,t,l)=>{var p;let a=t;l&&(a=(p=this.spritesheet)==null?void 0:p.animations[l][t][0]),this.compute.utils.updateFrameAt(i,a)},unsetAt:i=>{this.compute.utils.updateFrameAt(i,-10)},unsetAll:()=>{for(let i=0;i<this.count;i++)this.compute.utils.updateFrameAt(i,-10)}}}get playmode(){return{setAt:(i,t)=>{this.compute.utils.updatePlaymodeAt(i,Aa[t])},setAll:i=>{for(let t=0;t<this.count;t++){const l=this.compute.progressDataTexture.image.data[t*4+2]>=10?10:0;this.compute.utils.updatePlaymodeAt(t,l+Aa[i])}}}}get billboarding(){return{setAt:(i,t)=>{this.setUniformAt("billboarding",i,t?1:0)},setAll:i=>{this._spriteMaterial.uniforms.billboarding.value=i?1:0},unsetAll:()=>{this.unsetUniform("billboarding")}}}get offset(){return{setAt:(i,t)=>{this.compute.utils.updateOffsetAt(i,t)},randomizeAll:(i=1)=>{for(let t=0;t<this.count;t++)this.compute.utils.updateOffsetAt(t,Math.random()*i)}}}get loop(){return{setAt:(i,t)=>{const l=this.compute.progressDataTexture.image.data[i*4+2]%10;this.compute.utils.updatePlaymodeAt(i,l+(t?0:10))},setAll:i=>{for(let t=0;t<this.count;t++){const l=this.compute.progressDataTexture.image.data[t*4+2]%10;this.compute.utils.updatePlaymodeAt(t,l+(i?0:10))}}}}get flipX(){return{setAt:(i,t)=>{this.setUniformAt("flipX",i,t?1:0)},setGlobal:i=>{this._spriteMaterial.uniforms.flipX.value=i?1:0},unsetAll:()=>{this.unsetUniform("flipX")}}}get flipY(){return{setAt:(i,t)=>{this.setUniformAt("flipY",i,t?1:0)},setGlobal:i=>{this._spriteMaterial.uniforms.flipY.value=i?1:0},unsetAll:()=>{this.unsetUniform("flipY")}}}play(i,t=!0,l="FORWARD"){return{at:p=>{this.compute.utils.updateAnimationAt(p,this._animationMap.get(i)||0),this.compute.utils.updatePlaymodeAt(p,Aa[l]+(t?0:10))}}}get hueShift(){const i=new si;return{setGlobal:t=>{t?i.set(t.h,t.s,t.v,1):i.setW(0),this._spriteMaterial.uniforms.tint.value=i}}}get fps(){return this._fps}set fps(i){this._fps=i,this.compute.animationRunner.material.uniforms.fps.value=i}update(){this._timer.update();const i=this._timer.getDelta();this.compute.animationRunner.material.uniforms.deltaTime.value=i,this.compute.update()}};function Pp(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Ja={exports:{}};Ja.exports=ji;Ja.exports.default=ji;function ji(i,t,l){l=l||2;var p=t&&t.length,a=p?t[0]*l:i.length,r=ul(i,0,a,l,!0),s=[];if(!r||r.next===r.prev)return s;var d,h,c,f,m,v,g;if(p&&(r=Ap(i,t,r,l)),i.length>80*l){d=c=i[0],h=f=i[1];for(var _=l;_<a;_+=l)m=i[_],v=i[_+1],m<d&&(d=m),v<h&&(h=v),m>c&&(c=m),v>f&&(f=v);g=Math.max(c-d,f-h),g=g!==0?32767/g:0}return li(r,s,l,d,h,g,0),s}function ul(i,t,l,p,a){var r,s;if(a===Ba(i,t,l,p)>0)for(r=t;r<l;r+=p)s=Is(r,i[r],i[r+1],s);else for(r=l-p;r>=t;r-=p)s=Is(r,i[r],i[r+1],s);return s&&Wi(s,s.next)&&(di(s),s=s.next),s}function nn(i,t){if(!i)return i;t||(t=i);var l=i,p;do if(p=!1,!l.steiner&&(Wi(l,l.next)||ot(l.prev,l,l.next)===0)){if(di(l),l=t=l.prev,l===l.next)break;p=!0}else l=l.next;while(p||l!==t);return t}function li(i,t,l,p,a,r,s){if(i){!s&&r&&Fp(i,p,a,r);for(var d=i,h,c;i.prev!==i.next;){if(h=i.prev,c=i.next,r?Mp(i,p,a,r):kp(i)){t.push(h.i/l|0),t.push(i.i/l|0),t.push(c.i/l|0),di(i),i=c.next,d=c.next;continue}if(i=c,i===d){s?s===1?(i=Ep(nn(i),t,l),li(i,t,l,p,a,r,2)):s===2&&Dp(i,t,l,p,a,r):li(nn(i),t,l,p,a,r,1);break}}}}function kp(i){var t=i.prev,l=i,p=i.next;if(ot(t,l,p)>=0)return!1;for(var a=t.x,r=l.x,s=p.x,d=t.y,h=l.y,c=p.y,f=a<r?a<s?a:s:r<s?r:s,m=d<h?d<c?d:c:h<c?h:c,v=a>r?a>s?a:s:r>s?r:s,g=d>h?d>c?d:c:h>c?h:c,_=p.next;_!==t;){if(_.x>=f&&_.x<=v&&_.y>=m&&_.y<=g&&An(a,d,r,h,s,c,_.x,_.y)&&ot(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Mp(i,t,l,p){var a=i.prev,r=i,s=i.next;if(ot(a,r,s)>=0)return!1;for(var d=a.x,h=r.x,c=s.x,f=a.y,m=r.y,v=s.y,g=d<h?d<c?d:c:h<c?h:c,_=f<m?f<v?f:v:m<v?m:v,w=d>h?d>c?d:c:h>c?h:c,C=f>m?f>v?f:v:m>v?m:v,x=Na(g,_,t,l,p),k=Na(w,C,t,l,p),P=i.prevZ,y=i.nextZ;P&&P.z>=x&&y&&y.z<=k;){if(P.x>=g&&P.x<=w&&P.y>=_&&P.y<=C&&P!==a&&P!==s&&An(d,f,h,m,c,v,P.x,P.y)&&ot(P.prev,P,P.next)>=0||(P=P.prevZ,y.x>=g&&y.x<=w&&y.y>=_&&y.y<=C&&y!==a&&y!==s&&An(d,f,h,m,c,v,y.x,y.y)&&ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;P&&P.z>=x;){if(P.x>=g&&P.x<=w&&P.y>=_&&P.y<=C&&P!==a&&P!==s&&An(d,f,h,m,c,v,P.x,P.y)&&ot(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;y&&y.z<=k;){if(y.x>=g&&y.x<=w&&y.y>=_&&y.y<=C&&y!==a&&y!==s&&An(d,f,h,m,c,v,y.x,y.y)&&ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ep(i,t,l){var p=i;do{var a=p.prev,r=p.next.next;!Wi(a,r)&&hl(a,p,p.next,r)&&ci(a,r)&&ci(r,a)&&(t.push(a.i/l|0),t.push(p.i/l|0),t.push(r.i/l|0),di(p),di(p.next),p=i=r),p=p.next}while(p!==i);return nn(p)}function Dp(i,t,l,p,a,r){var s=i;do{for(var d=s.next.next;d!==s.prev;){if(s.i!==d.i&&Vp(s,d)){var h=fl(s,d);s=nn(s,s.next),h=nn(h,h.next),li(s,t,l,p,a,r,0),li(h,t,l,p,a,r,0);return}d=d.next}s=s.next}while(s!==i)}function Ap(i,t,l,p){for(var a=[],r=0,s=t.length,d,h,c;r<s;r++)d=t[r]*p,h=r<s-1?t[r+1]*p:i.length,c=ul(i,d,h,p,!1),c===c.next&&(c.steiner=!0),a.push(Op(c));for(a.sort(Tp),r=0;r<a.length;r++)l=Up(a[r],l);return l}function Tp(i,t){return i.x-t.x}function Up(i,t){var l=Lp(i,t);if(!l)return t;var p=fl(l,i);return nn(p,p.next),nn(l,l.next)}function Lp(i,t){var l=t,p=i.x,a=i.y,r=-1/0,s;do{if(a<=l.y&&a>=l.next.y&&l.next.y!==l.y){var d=l.x+(a-l.y)*(l.next.x-l.x)/(l.next.y-l.y);if(d<=p&&d>r&&(r=d,s=l.x<l.next.x?l:l.next,d===p))return s}l=l.next}while(l!==t);if(!s)return null;var h=s,c=s.x,f=s.y,m=1/0,v;l=s;do p>=l.x&&l.x>=c&&p!==l.x&&An(a<f?p:r,a,c,f,a<f?r:p,a,l.x,l.y)&&(v=Math.abs(a-l.y)/(p-l.x),ci(l,i)&&(v<m||v===m&&(l.x>s.x||l.x===s.x&&Ip(s,l)))&&(s=l,m=v)),l=l.next;while(l!==h);return s}function Ip(i,t){return ot(i.prev,i,t.prev)<0&&ot(t.next,i,i.next)<0}function Fp(i,t,l,p){var a=i;do a.z===0&&(a.z=Na(a.x,a.y,t,l,p)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,Rp(a)}function Rp(i){var t,l,p,a,r,s,d,h,c=1;do{for(l=i,i=null,r=null,s=0;l;){for(s++,p=l,d=0,t=0;t<c&&(d++,p=p.nextZ,!!p);t++);for(h=c;d>0||h>0&&p;)d!==0&&(h===0||!p||l.z<=p.z)?(a=l,l=l.nextZ,d--):(a=p,p=p.nextZ,h--),r?r.nextZ=a:i=a,a.prevZ=r,r=a;l=p}r.nextZ=null,c*=2}while(s>1);return i}function Na(i,t,l,p,a){return i=(i-l)*a|0,t=(t-p)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Op(i){var t=i,l=i;do(t.x<l.x||t.x===l.x&&t.y<l.y)&&(l=t),t=t.next;while(t!==i);return l}function An(i,t,l,p,a,r,s,d){return(a-s)*(t-d)>=(i-s)*(r-d)&&(i-s)*(p-d)>=(l-s)*(t-d)&&(l-s)*(r-d)>=(a-s)*(p-d)}function Vp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Np(i,t)&&(ci(i,t)&&ci(t,i)&&zp(i,t)&&(ot(i.prev,i,t.prev)||ot(i,t.prev,t))||Wi(i,t)&&ot(i.prev,i,i.next)>0&&ot(t.prev,t,t.next)>0)}function ot(i,t,l){return(t.y-i.y)*(l.x-t.x)-(t.x-i.x)*(l.y-t.y)}function Wi(i,t){return i.x===t.x&&i.y===t.y}function hl(i,t,l,p){var a=Ii(ot(i,t,l)),r=Ii(ot(i,t,p)),s=Ii(ot(l,p,i)),d=Ii(ot(l,p,t));return!!(a!==r&&s!==d||a===0&&Li(i,l,t)||r===0&&Li(i,p,t)||s===0&&Li(l,i,p)||d===0&&Li(l,t,p))}function Li(i,t,l){return t.x<=Math.max(i.x,l.x)&&t.x>=Math.min(i.x,l.x)&&t.y<=Math.max(i.y,l.y)&&t.y>=Math.min(i.y,l.y)}function Ii(i){return i>0?1:i<0?-1:0}function Np(i,t){var l=i;do{if(l.i!==i.i&&l.next.i!==i.i&&l.i!==t.i&&l.next.i!==t.i&&hl(l,l.next,i,t))return!0;l=l.next}while(l!==i);return!1}function ci(i,t){return ot(i.prev,i,i.next)<0?ot(i,t,i.next)>=0&&ot(i,i.prev,t)>=0:ot(i,t,i.prev)<0||ot(i,i.next,t)<0}function zp(i,t){var l=i,p=!1,a=(i.x+t.x)/2,r=(i.y+t.y)/2;do l.y>r!=l.next.y>r&&l.next.y!==l.y&&a<(l.next.x-l.x)*(r-l.y)/(l.next.y-l.y)+l.x&&(p=!p),l=l.next;while(l!==i);return p}function fl(i,t){var l=new za(i.i,i.x,i.y),p=new za(t.i,t.x,t.y),a=i.next,r=t.prev;return i.next=t,t.prev=i,l.next=a,a.prev=l,p.next=l,l.prev=p,r.next=p,p.prev=r,p}function Is(i,t,l,p){var a=new za(i,t,l);return p?(a.next=p.next,a.prev=p,p.next.prev=a,p.next=a):(a.prev=a,a.next=a),a}function di(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function za(i,t,l){this.i=i,this.x=t,this.y=l,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}ji.deviation=function(i,t,l,p){var a=t&&t.length,r=a?t[0]*l:i.length,s=Math.abs(Ba(i,0,r,l));if(a)for(var d=0,h=t.length;d<h;d++){var c=t[d]*l,f=d<h-1?t[d+1]*l:i.length;s-=Math.abs(Ba(i,c,f,l))}var m=0;for(d=0;d<p.length;d+=3){var v=p[d]*l,g=p[d+1]*l,_=p[d+2]*l;m+=Math.abs((i[v]-i[_])*(i[g+1]-i[v+1])-(i[v]-i[g])*(i[_+1]-i[v+1]))}return s===0&&m===0?0:Math.abs((m-s)/s)};function Ba(i,t,l,p){for(var a=0,r=t,s=l-p;r<l;r+=p)a+=(i[s]-i[r])*(i[r+1]+i[s+1]),s=r;return a}ji.flatten=function(i){for(var t=i[0][0].length,l={vertices:[],holes:[],dimensions:t},p=0,a=0;a<i.length;a++){for(var r=0;r<i[a].length;r++)for(var s=0;s<t;s++)l.vertices.push(i[a][r][s]);a>0&&(p+=i[a-1].length,l.holes.push(p))}return l};var Bp=Pp(Ja.exports);new Tt;new Tt;function Gp(i,t){return[i%t,Math.floor(i/t)]}function Hp(i,t,l){for(var p=0,a=0;p<i.length;p+=t,a++)if(t===3){var r=l([i[p],i[p+1],i[p+2]],a);i.set(r,p)}else i.set(l([i[p],i[p+1]],a),p);return i}function jp(i,t,l,p){var a=l.x-p.x,r=i.x-t.x,s=l.y-p.y,d=i.y-t.y,h=r*s-d*a;if(h==0)throw new Error("Number of intersection points is zero or infinity.");var c=i.x*t.y-i.y*t.x,f=l.x*p.y-l.y*p.x;return{x:(c*a-r*f)/h,y:(c*s-d*f)/h}}function Wp(i){for(var t=0,l=0,p=i.length;l<p;l++){var a=i[l].x,r=i[l==i.length-1?0:l+1].y,s=i[l==i.length-1?0:l+1].x,d=i[l].y;t+=a*r*.5,t-=s*d*.5}return Math.abs(t)}function Kp([i,t,l]){return Math.abs((i.x*(t.y-l.y)+t.x*(l.y-i.y)+l.x*(i.y-t.y))/2)}function Xp(i,t=8){const l=i.slice();let p=0;for(;l.length>t&&p<1e3;){p++;let a=1/0,r=null;for(let s=0;s<=l.length-1;s++){const d=l.length,h=[s,(s+1)%d,(s+2)%d,(s+3)%d],c=l[h[0]],f=l[h[1]],m=l[h[2]],v=l[h[3]];try{const g=jp(c,f,m,v),_=Kp([g,f,m]);_<a&&(a=_,r={point:g,area:_,indicesToRemove:[h[1],h[2]]})}catch(g){console.log(g)}}if(r){const s=r.indicesToRemove[0],d=r.indicesToRemove[1];d>s?(l.splice(d,1),l.splice(s,1)):(l.splice(s,1),l.splice(d,1)),l.splice(Math.min(s,d),0,r.point)}}return l}var Ga;(i=>{function t(a){let r=a.slice();return r.sort(i.POINT_COMPARATOR),i.makeHullPresorted(r)}i.makeHull=t;function l(a){if(a.length<=1)return a.slice();let r=[];for(let d=0;d<a.length;d++){const h=a[d];for(;r.length>=2;){const c=r[r.length-1],f=r[r.length-2];if((c.x-f.x)*(h.y-f.y)>=(c.y-f.y)*(h.x-f.x))r.pop();else break}r.push(h)}r.pop();let s=[];for(let d=a.length-1;d>=0;d--){const h=a[d];for(;s.length>=2;){const c=s[s.length-1],f=s[s.length-2];if((c.x-f.x)*(h.y-f.y)>=(c.y-f.y)*(h.x-f.x))s.pop();else break}s.push(h)}return s.pop(),r.length==1&&s.length==1&&r[0].x==s[0].x&&r[0].y==s[0].y?r:r.concat(s)}i.makeHullPresorted=l;function p(a,r){return a.x<r.x?-1:a.x>r.x?1:a.y<r.y?-1:a.y>r.y?1:0}i.POINT_COMPARATOR=p})(Ga||(Ga={}));function qp(i,t){const l=new Float32Array(i);for(let p=0;p<i;p++)l[p*3]=t[0],l[p*3+1]=t[1],l[p*3+2]=t[2];return l}function Yp(i,t,l=()=>Math.random()){const p=t+1,a=new Float32Array(i.length/t*p);for(let r=0;r<i.length;r+=t){let s=r/t*p;a[s]=i[r],a[s+1]=i[r+1],t===2&&(a[s+2]=l(s)),t===3&&(a[s+2]=i[r+2],a[s+3]=l(s))}return a}function Zp(i){const t=new Float32Array(i.length*2);for(let l=0;l<i.length;l++)t[l*2]=i[l].x,t[l*2+1]=i[l].y;return t}function Jp(i,t,l){const p=[],a=i%(t*4)/4,r=Math.floor(i/(t*4)),s=r-1,d=r+1,h=a-1,c=a+1;return s>=0?p.push(s*t+a):p.push(null),d<l?p.push(d*t+a):p.push(null),h>=0?p.push(r*t+h):p.push(null),c<t?p.push(r*t+c):p.push(null),p}var Qp=i=>(...t)=>t[3]/255>0,$p={threshold:.01,slices:[1,1],indices:[0,0],scale:1,filter:Qp},ev=class{constructor(i,t,l){je(this,"points",[]),je(this,"data",{areaReduction:0}),je(this,"debug",!0),je(this,"index"),je(this,"positions"),je(this,"uv"),je(this,"defaultSettings",$p),je(this,"settings"),this.vertices=l,this.settings={...this.defaultSettings,...t};const{slices:p}=this.settings,a=tv("bvc-image",i.width,i.height);this.points=this.getPoints(i,a);const r=Xp(Ga.makeHull(this.points),l),s=r.map(f=>{let m=rv(f,[i.width,i.height],p);return m.y=-1*m.y,m}),{scale:d}=this.settings;this.data.areaReduction=1-Wp(r)/(i.width/p[0]*(i.height/p[1]))*d;const h=Zp(s),c=Bp(h,null,2);this.positions=Yp(h,2,()=>0),this.index=Uint32Array.from(c),this.uv=Hp(h.slice(0),2,f=>{let m=f[0]+.5;m=m/this.settings.slices[0]+1/this.settings.slices[0]*this.settings.indices[0];let v=f[1]+.5;return v=v/this.settings.slices[1]+1-1/this.settings.slices[1]*(this.settings.indices[1]+1),[m,v]})}getImageData(i,t){const l=t.getContext("2d");l.drawImage(i,0,0);const[p,a]=this.settings.indices,[r,s]=this.settings.slices,d=t.width/r,h=t.height/s;return l.getImageData(d*p,h*a,d,h)}getPoints(i,t){const l=this.getImageData(i,t),p=l.data,a=[],r=this.settings.filter(this.settings.threshold),s=d=>d!==null&&r(p[d*4],p[d*4+1],p[d*4+2],p[d*4+3]);for(let d=0;d<p.length;d+=4)if(r(p[d+0],p[d+1],p[d+2],p[d+3])){if(Jp(d,t.width,t.height).every(s))continue;const[h,c]=Gp(d/4,l.width);a.push({x:h,y:c})}return a}},tv=(i="debug-canvas",t,l)=>{const p=document.querySelector(`#${i}`)||document.createElement("canvas");return p.id=i,p.width=t,p.height=l,p.id=i,p},rv=(i,t,l)=>({x:(i.x-t[0]/(2*l[0]))/(t[0]/l[0]),y:(i.y-t[1]/(2*l[1]))/(t[1]/l[1])}),nv={threshold:.01,slices:[1,1],indices:[1,1]},iv=class extends Tr{constructor(i,t=8,l=.01,p=[1,1],a=[0,0]){super(),je(this,"image"),je(this,"vertices",8),je(this,"settings",nv),this.vertices=t,this.settings={...this.settings,threshold:l,slices:p,indices:a},this.image="image"in i?i.image:i,this.build()}build(){const i=new ev(this.image,this.settings,this.vertices),t=i.positions.length,l=new st(i.index,1),p=new st(i.positions,3),a=new st(qp(t,[0,0,1]),3),r=new st(i.uv,2);this.userData.reduction=i.data.areaReduction,this.setIndex(l),this.setAttribute("position",p),this.setAttribute("normal",a),this.setAttribute("uv",r)}},av=()=>new ov,ov=class{constructor(){je(this,"animations"),this.animations=[]}add(i,t,l){const p={name:"",imageUrl:i};return Array.isArray(l)?p.multiAnimations=l:p.name=l,t.type=="rowColumn"&&(p.auto={type:"rowColumn",width:t.width,height:t.height}),t.type=="frameSize"&&(p.auto={type:"frameSize",width:t.width,height:t.height}),this.animations.push(p),this}async build(i={}){const t=new Hd,l={frames:[],animations:{},sheetSize:[0,0],animationLengths:[]};let p=new Gs;const a=[];let r=0,s=0;for(const _ of this.animations){const w=await t.loadAsync(_.imageUrl),C=w.width,x=w.height;r=Math.max(r,C),s+=x,a.push({img:w,w:C,h:x})}const d=document.createElement("canvas");d.width=r,d.height=s;const h=d.getContext("2d");let c=0;for(const{img:_,h:w}of a)h?.drawImage(_,0,c,_.width,_.height),c+=w;p=new Qo(d),p.needsUpdate=!0;let f=0,m=0,v=0,g=64;for(const _ of this.animations){const w=a[f];let C=0;if(_.auto){let x=0,k=0;_.auto.type=="frameSize"&&(k=w.w/_.auto.width,x=w.h/_.auto.height),_.auto.type=="rowColumn"&&(k=_.auto.width,x=_.auto.height);const P=w.w/k,y=w.h/x;C=x*k,_.multiAnimations||(l.animations[_.name]=[]);const S=new Map;for(let M=0;M<x;M++){v+=y;for(let A=0;A<k;A++){if(l.frames.push([w.w/k*A/r,1-v/s,P/r,y/s]),_.multiAnimations){const L=M*k+A;S.set(L,m)}else l.animations[_.name].push([m,1]);m++}}if(_.multiAnimations)for(const M of _.multiAnimations){l.animations[M.name]=[],l.animationLengths.push(M.frameRange[1]-M.frameRange[0]+1);for(let A=M.frameRange[0];A<=M.frameRange[1];A++)l.animations[M.name].push([S.get(A),1])}else l.animationLengths.push(C)}f++}if(p.matrixAutoUpdate=!1,p.generateMipmaps=!1,p.premultiplyAlpha=!1,p.wrapS=p.wrapT=1e3,p.magFilter=p.minFilter=1003,p.colorSpace="srgb",l.sheetSize=[r,s],i.makeSlimGeometry){const _=document.createElement("canvas");_.width=g,_.height=g;const w=_.getContext("2d"),C=r/g,x=s/g;for(let y=0;y<C;y++)for(let S=0;S<x;S++){const M=y*g,A=S*g;w?.drawImage(d,M,A,g,g,0,0,g,g)}const k=new Qo(_);k.magFilter=p.minFilter=Rt,k.colorSpace=Vs;const P=new iv(k,i.slimOptions?i.slimOptions.vertices:8,i.slimOptions?i.slimOptions.alphaThreshold:0);return{spritesheet:l,texture:p,geometry:P}}return{spritesheet:l,texture:p}}};function sv(i,t){qe(t,!0);let l=I(t,"id",3,0),p=I(t,"position",19,()=>[0,0,0]),a=I(t,"scale",19,()=>[1,1]);const{updatePosition:r,sprite:s}=Fs("instanced-sprite-ctx");mt(()=>{p()!==void 0&&r(l(),p(),a())}),mt(()=>{t.animationName!==void 0&&s.animation.setAt(l(),t.animationName)}),mt(()=>{t.playmode!==void 0&&s.playmode.setAt(l(),t.playmode)}),mt(()=>{t.billboarding!==void 0&&s.billboarding.setAt(l(),t.billboarding)}),mt(()=>{t.offset!==void 0&&s.offset.setAt(l(),t.offset)}),mt(()=>{t.loop!==void 0&&s.loop.setAt(l(),t.loop)}),mt(()=>{t.flipX!==void 0&&s.flipX.setAt(l(),t.flipX)}),mt(()=>{t.flipY!==void 0&&s.flipY.setAt(l(),t.flipY)}),mt(()=>{t.frameId!==void 0&&s.frame.setAt(l(),t.frameId,t.animationName)}),Ye()}var lv=new Set(["$$slots","$$events","$$legacy","autoUpdate","baseMaterial","fps","billboarding","playmode","count","alphaTest","transparent","hueShift","randomPlaybackOffset","spritesheet","ref","children"]);function Xv(i,t){qe(t,!0);let l=I(t,"autoUpdate",3,!0),p=I(t,"baseMaterial",3,ui),a=I(t,"fps",3,15),r=I(t,"playmode",3,"FORWARD"),s=I(t,"count",3,1e3),d=I(t,"alphaTest",3,.1),h=I(t,"transparent",3,!0),c=I(t,"randomPlaybackOffset",3,!1),f=I(t,"ref",15),m=dt(t,lv);const v=hr(()=>({baseMaterial:p(),alphaTest:d(),transparent:h(),count:s()})),g=new v.baseMaterial({transparent:v.transparent,alphaTest:v.alphaTest,side:2}),{renderer:_}=lt(),w=new Sp(g,v.count,_),C=Ld(new Map);mt(()=>{t.spritesheet&&(w.spritesheet=t.spritesheet.spritesheet,C.set(w.animationMap),w.material.map=t.spritesheet.texture,w.material.needsUpdate=!0)}),mt(()=>{w.material.alphaTest=d()}),mt(()=>{w.material.transparent=h()}),mt(()=>{w.fps=a()}),mt(()=>w.hueShift.setGlobal(t.hueShift)),mt(()=>{if(t.billboarding===void 0){w.billboarding.unsetAll();return}else w.billboarding.setAll(t.billboarding)}),mt(()=>{if(r()===void 0){w.playmode.setAll("PAUSE");return}else w.playmode.setAll(r())});let x=fr(!1);mt(()=>{if(Q(x)===!1&&c()&&w.offset.randomizeAll(c()===!0?100:c()),Q(x)===!0&&!c())for(let S=0;S<v.count;S++)w.offset.setAt(S,0);Pt(x,!!c(),!0)});let k=!1;const P=new tn,y=(S,M,A=[1,1])=>{P.makeScale(A[0],A[1],1),P.setPosition(...M),w.setMatrixAt(S,P),k=!0};Fd("instanced-sprite-ctx",{sprite:w,count:v.count,animationMap:C,updatePosition:y}),xt(()=>{l()&&w.update(),k&&(w.instanceMatrix.needsUpdate=!0,k=!1)}),w.update(),Ue(i,wt({get is(){return w},frustumCulled:!1},()=>m,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/InstancedSprite/InstancedSprite.svelte",index:0},get ref(){return f()},set ref(S){f(S)},children:(S,M)=>{var A=Et(),L=Ke(A);pt(L,()=>t.children??_t,()=>({Instance:sv})),Xe(S,A)},$$slots:{default:!0}})),Ye()}var cv=()=>Fs("instanced-sprite-ctx"),dv=i=>{const t=av(),l=[];for(const{url:p,type:a,width:r,height:s,animations:d}of i){for(const h of d)l.push(h.name);t.add(p,{type:a,width:r,height:s},d)}return{spritesheet:t.build(),useInstancedSprite:cv}},uv=(i,t)=>{const l=new js().load(t,a=>{a.matrixAutoUpdate=!1,a.generateMipmaps=!1,a.premultiplyAlpha=!1,a.wrapS=l.wrapT=Ka,a.magFilter=l.minFilter=Rt,a.colorSpace=Vs,a.needsUpdate=!0});return(async()=>{const a=await(await fetch(i)).json();return{spritesheet:dp(a),texture:l}})()},qv={from:dv,fromAseprite:uv};export{Pv as C,xv as D,yv as E,wv as O,kv as S,Cv as T,Tv as _,Wv as a,Ev as b,Gv as c,Ov as d,Rv as f,Uv as g,Lv as h,Kv as i,Bv as l,Iv as m,cv as n,jv as o,Fv as p,Xv as r,Hv as s,qv as t,zv as u,Av as v,Sv as w,Mv as x,Dv as y};
