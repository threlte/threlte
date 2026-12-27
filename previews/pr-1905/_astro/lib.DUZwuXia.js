import{t as Td}from"./rolldown-runtime.BKSLKJxA.js";import{Ft as $,Gn as Et,It as Pt,X as zt,Yt as xt,Zt as fr,bn as ct,ct as Cr,gn as xl,i as Ud,it as te,rn as He,st as Ad,x as st,xn as Fd,yn as ut}from"./shared.D_978q6f.js";import"./disclose-version.BxeJT8TC.js";import{F as _i,U as mo,X as Ct,i as Dt,n as X,nt as Rt,o as pr,q as Ld,r as wt,rt as vr,s as Xt,tt as lt}from"./client.Ds_bxQMP.js";import{t as go}from"./index-client.diArm5lk.js";import{An as ta,Ao as aa,Bo as ht,Br as Sl,C as mn,Ca as Id,Da as bo,Et as mt,Fa as Cl,Fi as Si,Fo as pi,Gr as Ci,Hn as kl,Hr as ar,I as Pl,Ii as fn,It as Ml,Jn as Oa,Jo as $a,L as Od,La as Rd,Li as xs,Ln as Vd,Mn as Bd,N as St,O as Nd,Oo as ie,P as Gd,Ra as Kt,Ro as zd,Rr as un,Sa as jd,Tr as Wd,Ur as Gn,Vn as _o,Vo as pn,Vr as Nr,Wa as Hd,Wn as El,Wr as zn,Ya as Dl,Yt as Nn,_ as Mt,_a as Tl,a as Tt,an as Xd,bn as Ss,bt as Cs,c as Kd,dt as qd,ei as Gt,ga as Yd,gt as ks,ho as Ul,hr as Ra,jo as Ps,l as Ze,lt as ki,mi as Gr,mo as wo,mt as Br,n as Zd,o as Ms,pi as Jd,pr as Va,pt as gt,qa as Qd,ro as $d,s as bt,si as yo,t as oa,ui as xo,un as Ba,vi as Al,wt as Fl,x as eh,xn as hr,xr as ra,y as th,yi as rh,zo as kt}from"./lib.Cscsby_T.js";import{C as nh,D as ih,E as ah,J as oh,N as sh,P as Ll,S as lh,T as ch,X as uh,Y as dh,Z as hh,b as fh,lt as Il,st as ph,w as vh,x as mh,y as gh}from"./bvh.svelte.C7DRYakp.js";import{i as bh}from"./GLTFLoader.T7JO0wDU.js";var _h=new Set(["$$slots","$$events","$$legacy","sheet","textureUrl","dataUrl","animation","loop","autoplay","fps","filter","alphaTest","delay","transparent","flipX","startFrame","endFrame","rows","columns","totalFrames","is","visible","ref","onload","onstart","onend","onloop"]),wh=vr("<!> <!>",1);function cg(i,t){ct(t,!0);const d=()=>Xt(A,"$parent",m),[m,r]=pr();let e=X(t,"dataUrl",3,""),a=X(t,"animation",3,""),s=X(t,"loop",3,!0),c=X(t,"autoplay",3,!0),o=X(t,"fps",3,10),h=X(t,"filter",3,"nearest"),p=X(t,"alphaTest",3,.1),v=X(t,"delay",3,0),g=X(t,"transparent",3,!0),_=X(t,"flipX",3,!1),b=X(t,"startFrame",3,0),w=X(t,"endFrame",3,void 0),x=X(t,"rows",3,1),k=X(t,"columns",3,void 0),C=X(t,"totalFrames",3,0),y=X(t,"visible",3,!0),E=X(t,"ref",15),P=wt(t,_h);const{colorSpace:D,invalidate:U}=bt(),A=mn(),L=He(()=>d()!==void 0&&Mt(d(),"Mesh")),Y=He(()=>t.is??(te(L)?new Gn:new $d));let M=fr(void 0);const O=(N,K)=>{if(!te(M))return;const{rects:W}=N,q=K*4,ee=W[q+2];te(M).matrix.setUvTransform(_()?W[q]+ee:W[q],W[q+1],_()?-ee:ee,W[q+3],0,0,0)},T=ph({get sheet(){return t.sheet},get source(){return t.textureUrl?{textureUrl:t.textureUrl,dataUrl:e(),rows:x(),columns:k(),totalFrames:C()}:void 0},get animation(){return a()},get startFrame(){return b()},get endFrame(){return w()},get autoplay(){return c()},get loop(){return s()},get fps(){return o()},get delay(){return v()},get onload(){return t.onload},get onstart(){return t.onstart},get onend(){return t.onend},get onloop(){return t.onloop}},O);$(()=>{const N=T.sheet,K=h();if(!N){xt(M,void 0);return}const W=N.acquireTexture(K).clone();return W.colorSpace=D.current,W.matrixAutoUpdate=!1,W.needsUpdate=!0,xt(M,W),()=>{xt(M,void 0),W.dispose(),N.releaseTexture(K)}});const R=He(()=>te(M)!==void 0&&T.frame>=0);let I=fr(void 0);const Q=He(()=>te(M)!==void 0);$(()=>{te(Q),te(Y).needsUpdate=!0,te(I)&&(te(I).needsUpdate=!0)}),$(()=>{te(M)&&T.sheet&&T.frame>=0&&(O(T.sheet,T.frame),U())});var H={play:T.play,pause:T.pause},j=Rt(),F=st(j),V=N=>{var K=wh(),W=st(K);{let ee=He(()=>te(M)??null),ce=He(()=>y()&&te(R));Ze(W,Dt({get is(){return te(Y)},get map(){return te(ee)},toneMapped:!1,get side(){return 2},get shadowSide(){return 2},get transparent(){return g()},get alphaTest(){return p()}},()=>P,{get visible(){return te(ce)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/AnimatedSpriteMaterial/AnimatedSpriteMaterial.svelte",index:0},get ref(){return E()},set ref(oe){E(oe)}}))}var q=zt(W,2);{let ee=He(()=>te(M)??null);_i(q,()=>Ze.MeshDepthMaterial,(ce,oe)=>{oe(ce,{attach:"customDepthMaterial",get depthPacking(){return Si},get map(){return te(ee)},get alphaTest(){return p()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/AnimatedSpriteMaterial/AnimatedSpriteMaterial.svelte",index:1},get ref(){return te(I)},set ref(Z){xt(I,Z)}})})}lt(N,K)},G=N=>{{let K=He(()=>te(M)??null),W=He(()=>y()&&te(R));Ze(N,Dt({get is(){return te(Y)},get map(){return te(K)},toneMapped:!1,get transparent(){return g()},get alphaTest(){return p()}},()=>P,{get visible(){return te(W)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/AnimatedSpriteMaterial/AnimatedSpriteMaterial.svelte",index:2},get ref(){return E()},set ref(q){E(q)}}))}};mo(F,N=>{te(L)?N(V):N(G,-1)}),lt(i,j);var B=ut(H);return r(),B}var yh=class{constructor(i,t=" .:-=+*#%@",d={}){const m=d.resolution||.15,r=d.scale||1,e=d.color||!1,a=d.alpha||!1,s=d.block||!1,c=d.invert||!1,o=d.strResolution||"low";let h,p;const v=document.createElement("div");v.style.cursor="default";const g=document.createElement("table");v.appendChild(g);let _,b,w;this.setSize=function(T,R){h=T,p=R,i.setSize(T,R),x()},this.render=function(T,R){i.render(T,R),O(g)},this.domElement=v;function x(){_=Math.floor(h*m),b=Math.floor(p*m),D.width=_,D.height=b,w=i.domElement,w.style.backgroundColor&&(g.rows[0].cells[0].style.backgroundColor=w.style.backgroundColor,g.rows[0].cells[0].style.color=w.style.color),g.cellSpacing="0",g.cellPadding="0";const T=g.style;T.whiteSpace="pre",T.margin="0px",T.padding="0px",T.letterSpacing=M+"px",T.fontFamily=E,T.fontSize=L+"px",T.lineHeight=Y+"px",T.textAlign="left",T.textDecoration="none"}const k={"&":"&amp;","<":"&lt;",">":"&gt;"},C=/[&<>]/g;function y(T){return T.replace(C,R=>k[R])}const E="courier new, monospace",P=i.domElement,D=document.createElement("canvas");if(!D.getContext)return;const U=D.getContext("2d");if(!U.getImageData)return;let A;if(t)A=t.split("").map(y);else{const T=" .,:;i1tfLCG08@".split(""),R=" CGO08@".split("");A=e?R:T}const L=2/m*r,Y=2/m*r;let M=0;if(o=="low")switch(r){case 1:M=-1;break;case 2:case 3:M=-2.1;break;case 4:M=-3.1;break;case 5:M=-4.15}if(o=="medium")switch(r){case 1:M=0;break;case 2:M=-1;break;case 3:M=-1.04;break;case 4:case 5:M=-2.1}if(o=="high")switch(r){case 1:case 2:M=0;break;case 3:case 4:case 5:M=-1}function O(T){U.clearRect(0,0,_,b),U.drawImage(P,0,0,_,b);const R=U.getImageData(0,0,_,b).data;let I="";const Q=A.length-1;for(let H=0;H<b;H+=2){for(let j=0;j<_;j++){const F=(H*_+j)*4,V=R[F],G=R[F+1],B=R[F+2],N=R[F+3];let K=(.3*V+.59*G+.11*B)/255;N==0&&(K=1);let W=Math.round((1-K)*Q);c&&(W=Q-W);let q=A[W];(q===void 0||q==" ")&&(q="&nbsp;"),e?I+="<span style='color:rgb("+V+","+G+","+B+");"+(s?"background-color:rgb("+V+","+G+","+B+");":"")+(a?"opacity:"+N/255+";":"")+"'>"+q+"</span>":I+=q}I+="<br/>"}T.innerHTML=`<tr><td style="display:block;width:${h}px;height:${p}px;overflow:hidden">${I}</td></tr>`}}};function ug(i,t){ct(t,!0);const d=" .:-+*=%@#";let m=X(t,"autoRender",3,!0),r=X(t,"bgColor",3,"#000000"),e=X(t,"characters",3,d),a=X(t,"fgColor",3,"#ffffff"),s=X(t,"options",19,()=>({}));const{autoRender:c,camera:o,renderStage:h,renderer:p,canvas:v,dom:g,scene:_,size:b}=bt(),w=He(()=>e()||d),x=He(()=>{const L=new yh(p,te(w),s());return L.domElement.style.position="absolute",L.domElement.style.top="0px",L.domElement.style.left="0px",L.domElement.style.pointerEvents="none",L}),k=()=>te(x),C=go(b);$(()=>{te(x).setSize(C.current.width,C.current.height)}),$(()=>{te(x).domElement.style.color=a()}),$(()=>{te(x).domElement.style.backgroundColor=r()}),$(()=>{v.style.opacity="0";const L=te(x).domElement;return g.appendChild(L),()=>{v.style.opacity="1",g.removeChild(L)}});let y=fr(!1);Tt(()=>{te(x).render(t.scene??_,t.camera??o.current)},{autoInvalidate:!1,stage:h,running:()=>te(y)});const E=()=>{xt(y,!0),t.onstart?.()},P=()=>{xt(y,!1),t.onstop?.()};$(()=>{if(m())return E(),()=>{P()}}),$(()=>{const L=c.current;return c.set(!m()),()=>{c.set(L)}});var D={getEffect:k,start:E,stop:P},U=Rt(),A=st(U);return Ct(A,()=>t.children??Et,()=>({asciiEffect:te(x)})),lt(i,U),ut(D)}var xh=new Set(["$$slots","$$events","$$legacy","controls","renderTask","ref","onstart","onchange","onend","placement","size","offset","id","className","animated","speed"]);function dg(i,t){ct(t,!0);const d=()=>Xt(g,"$parent",e),m=()=>Xt(_,"$camera",e),r=()=>Xt(C,"$canvasSize",e),[e,a]=pr();let s=X(t,"ref",15),c=X(t,"placement",3,"bottom-left"),o=X(t,"size",3,86),h=X(t,"animated",3,!0),p=X(t,"speed",3,1),v=wt(t,xh);const g=mn(),{camera:_,renderer:b,dom:w,autoRenderTask:x,shouldRender:k,size:C,invalidate:y}=bt(),{autoInvalidations:E}=Nd(),P=new hh(_.current,b,Cr(()=>({container:w,placement:c(),size:o(),offset:t.offset,id:t.id,className:t.className,animated:h(),speed:p(),...v})));s(P);let D=!1;$(()=>{const R={...v};if(!D){D=!0;return}Cr(()=>{P.set({container:w,placement:c(),size:o(),offset:t.offset,id:t.id,className:t.className,animated:h(),speed:p(),...R}),y()})}),$(()=>{P.animated=h(),P.speed=p(),P.setLayout({placement:c(),size:o(),offset:t.offset}),t.id!==void 0&&(P.domElement.id=t.id),t.className!==void 0&&(P.domElement.className=t.className),y()}),$(()=>()=>P.dispose());const U=new pn,A=He(()=>t.controls??d()),L=Cr(()=>t.renderTask);Tt(L?.key??Symbol("threlte-extras-gizmo-render"),()=>{if(k()){const R=b.toneMapping;b.getViewport(U),b.toneMapping=0,P.render(),b.setViewport(U),b.toneMapping=R}},{autoInvalidate:!1,...L??{after:x}});let Y=fr(!1);$(()=>{if(te(Y))return E.add(P),()=>E.delete(P)}),$(()=>{P.camera=m()}),$(()=>{if(te(A))if(te(A)instanceof uh||te(A)instanceof dh){P.target=te(A).target;const R=()=>{P.update(!1)};return te(A).addEventListener("change",R),()=>te(A).removeEventListener("change",R)}else{const R=()=>{"getTarget"in te(A)&&typeof te(A).getTarget=="function"&&(te(A).getTarget(P.target),P.update())},I=()=>{te(A).setPosition(..._.current.position.toArray())};return P.addEventListener("change",I),te(A).addEventListener("update",R),()=>{P.removeEventListener("change",I),te(A).removeEventListener("update",R)}}});const M=R=>{xt(Y,!0),te(A).enabled=!1,t.onstart?.(R)},O=R=>{y(),t.onchange?.(R)},T=R=>{xt(Y,!1),te(A).enabled=!0,t.onend?.(R)};$(()=>(P.addEventListener("start",M),P.addEventListener("change",O),P.addEventListener("end",T),()=>{P.removeEventListener("start",M),P.removeEventListener("change",O),P.removeEventListener("end",T)})),$(()=>{r()&&(P.update(),y())}),ut(),a()}var Sh={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`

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

		}`},Ch={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`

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

		}`},kh=new Set(["$$slots","$$events","$$legacy","opacity","width","height","blur","far","smooth","resolution","frames","scale","color","depthWrite","ref","children"]),Ph=vr("<!> <!> <!>",1);function hg(i,t){ct(t,!0);const d=()=>Xt(y,"$colorSpace",m),[m,r]=pr();let e=X(t,"opacity",3,1),a=X(t,"width",3,1),s=X(t,"height",3,1),c=X(t,"blur",3,1),o=X(t,"far",3,10),h=X(t,"smooth",3,!0),p=X(t,"resolution",3,512),v=X(t,"frames",3,1/0),g=X(t,"scale",3,10),_=X(t,"color",3,"#000000"),b=X(t,"depthWrite",3,!1),w=X(t,"ref",15),x=wt(t,kh);const{scene:k,renderer:C,colorSpace:y}=bt(),E=new ta,P=He(()=>a()*(Array.isArray(g())?g()[0]:g()||1)),D=He(()=>s()*(Array.isArray(g())?g()[1]:g()||1)),U=Cr(()=>p()),A=new $a(U,U);A.texture.generateMipmaps=!1,$(()=>{A.texture.colorSpace=d()});const L=new $a(U,U);L.texture.generateMipmaps=!1,$(()=>{A.setSize(p(),p()),L.setSize(p(),p())});const Y=He(()=>new Gr(te(P),te(D)).rotateX(Math.PI/2)),M=new ar;$(()=>{M.geometry=te(Y)});const O=He(()=>{const K=_(),W=new zn({depthTest:!1,depthWrite:!1});return W.onBeforeCompile=q=>{q.uniforms={...q.uniforms,uColor:{value:new mt(K).convertSRGBToLinear()}},q.fragmentShader=`uniform vec3 uColor;
${q.fragmentShader}`,q.fragmentShader=q.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( uColor, ( 1.0 - fragCoordZ ) * 1.0 );"),q.fragmentShader=q.fragmentShader.replace("vec4(vec3(1.0-fragCoordZ),opacity);","vec4(uColor,(1.0-fragCoordZ)*1.0);")},W}),T=new Kt({...Sh,depthTest:!1}),R=new Kt({...Ch,depthTest:!1}),I=He(()=>new xo(-te(P)/2,te(P)/2,te(D)/2,-te(D)/2,0,o()));$(()=>{te(I).updateProjectionMatrix()});const Q=He(()=>new Gn({map:A.texture,transparent:!0,opacity:e(),depthWrite:b()})),H=K=>{M.visible=!0,M.material=T,T.uniforms.tDiffuse.value=A.texture,T.uniforms.h.value=K*1/256,C.setRenderTarget(L),C.render(M,te(I)),M.material=R,R.uniforms.tDiffuse.value=L.texture,R.uniforms.v.value=K*1/256,C.setRenderTarget(A),C.render(M,te(I)),M.visible=!1},j=()=>{const K=k.background;k.background=null;const W=k.overrideMaterial;k.overrideMaterial=te(O);const q=C.getClearAlpha();C.setClearAlpha(0),C.setRenderTarget(A),C.render(k,te(I)),k.overrideMaterial=W,H(c()),h()&&H(c()*.4),C.setRenderTarget(null),k.background=K,C.setClearAlpha(q)},F=()=>{j()},V=He(()=>v()===Number.POSITIVE_INFINITY);Tt(j,{running:()=>te(V)});let G=0;Tt(()=>{j(),G+=1},{running:()=>!te(V)&&G<v()}),Ld(()=>{A.dispose(),L.dispose(),te(Y).dispose(),te(O).dispose(),T.dispose(),R.dispose(),te(Q).dispose()});var B={refresh:F};Ze(i,Dt({get is(){return E}},()=>x,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:0},get ref(){return w()},set ref(K){w(K)},children:(K,W)=>{var q=Rt(),ee=st(q);_i(ee,()=>Ze.Group,(ce,oe)=>{oe(ce,{"rotation.x":Math.PI/2,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:1},children:(Z,ve)=>{var _e=Ph(),ae=st(_e);_i(ae,()=>Ze.Mesh,(re,fe)=>{fe(re,{"scale.y":-1,"rotation.x":-Math.PI/2,get material(){return te(Q)},get geometry(){return te(Y)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:2}})});var he=zt(ae,2);Ze(he,{get is(){return te(I)},manual:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:3}});var le=zt(he,2);Ct(le,()=>t.children??Et,()=>({ref:E})),lt(Z,_e)},$$slots:{default:!0}})}),lt(K,q)},$$slots:{default:!0}}));var N=ut(B);return r(),N}var Ol=(i,t,d)=>{const m=He(()=>i()??.1),r=He(()=>t()??1e3),e=He(()=>d()??256),a=new Pl(Cr(()=>te(e))),s=new Ml(Cr(()=>te(m)),Cr(()=>te(r)),a);return $(()=>{a.setSize(te(e),te(e))}),$(()=>{for(const c of s.children)Mt(c,"PerspectiveCamera")&&(c.near=te(m),c.far=te(r),c.updateProjectionMatrix())}),$(()=>()=>{a.dispose()}),{camera:s,renderTarget:a}},Mh=vr("<!> <!>",1);function fg(i,t){ct(t,!0);const d=bt();let m=X(t,"far",3,1e3),r=X(t,"frames",3,1/0),e=X(t,"isBackground",3,!1),a=X(t,"isEnvironment",3,!0),s=X(t,"near",3,.1),c=X(t,"resolution",3,256),o=X(t,"scene",19,()=>d.scene);const{scene:h}=th(),{camera:p,renderTarget:v}=Ol(()=>s(),()=>m(),()=>c());oh(()=>o(),()=>v.texture,()=>e(),()=>a());const g=()=>{p.update(d.renderer,h)};let _=fr(!1),b=0;Tt(()=>{b<r()?(g(),b+=1):(xt(_,!1),t.onupdatestop?.())},{running:()=>te(_)});const w=()=>{te(_)&&t.onupdatestop?.(),b=0,xt(_,!0),t.onupdatestart?.()};oa(()=>[m(),s(),r(),c()],w);var x={camera:p,renderTarget:v,update:g,restart:w};{let k=He(()=>t.visible?void 0:!1);Ze(i,{get is(){return h},get attach(){return te(k)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/environment/VirtualEnvironment/VirtualEnvironment.svelte",index:0},children:(C,y)=>{var E=Mh(),P=st(E);Ze(P,{get is(){return p},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/environment/VirtualEnvironment/VirtualEnvironment.svelte",index:1}});var D=zt(P,2);Ct(D,()=>t.children??Et,()=>({camera:p,renderTarget:v,restart:w,update:g})),lt(C,E)},$$slots:{default:!0}})}return ut(x)}var Rl=i=>{const t=i;return typeof t?.width=="number"&&typeof t.height=="number"?t:void 0},Eh=`
varying vec2 vUv;
varying vec2 vPos;
void main () {
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  vUv = uv;
  vPos = position.xy;
}
`,Dh=`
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
`,Th=new Set(["$$slots","$$events","$$legacy","color","zoom","radius","alphaThreshold","alphaSmoothing","brightness","contrast","hue","saturation","lightness","negative","opacity","toneMapped","transparent","texture","monochromeColor","monochromeStrength","colorProcessingTexture","side","url","ref","children"]);function pg(i,t){ct(t,!0);const d=()=>Xt(D,"$size",m),[m,r]=pr();let e=X(t,"color",3,"white"),a=X(t,"zoom",3,1),s=X(t,"radius",3,0),c=X(t,"alphaThreshold",3,0),o=X(t,"alphaSmoothing",3,.1),h=X(t,"brightness",3,0),p=X(t,"contrast",3,0),v=X(t,"hue",3,0),g=X(t,"saturation",3,0),_=X(t,"lightness",3,0),b=X(t,"negative",3,!1),w=X(t,"opacity",3,1),x=X(t,"toneMapped",3,!0),k=X(t,"transparent",3,!1),C=X(t,"ref",15),y=wt(t,Th);const{invalidate:E,renderer:P,size:D}=bt(),U=Il(),A=Zd(Ul);let L=fr(void 0),Y=0;$(()=>{const R=t.url,I=t.texture,Q=++Y;if(!R){xt(L,I,!0);return}const H=A.load(R,{transform:j=>(j.colorSpace=P.outputColorSpace,j.needsUpdate=!0,j)}).catch(j=>{if(Q===Y)throw j});U(H).then(j=>{Q===Y&&xt(L,j,!0)},()=>{Q===Y&&xt(L,void 0)})});const M=mn(),O={color:new ie(new mt),scale:new ie(new kt),imageBounds:new ie(new kt(1,1)),resolution:new ie(1024),map:new ie(null),zoom:new ie(1),radius:new ie(0),alphaThreshold:new ie(0),alphaSmoothing:new ie(.1),brightness:new ie(0),contrast:new ie(0),monochromeColor:new ie(new mt),monochromeStrength:new ie(0),negative:new ie(0),opacity:new ie(1),hsl:new ie(new ht),colorProccessingTexture:new ie(null),colorProcessingTextureOverride:new ie(0),colorProcessingEnabled:new ie(1)},T=new Kt({uniforms:O,vertexShader:Eh,fragmentShader:Dh});$(()=>{t.side&&(T.side=t.side,E())}),$(()=>{O.color.value.set(e()),E()}),$(()=>{const R=Rl(te(L)?.image);O.imageBounds.value.set(R?.width??0,R?.height??0),E()}),$(()=>{O.resolution.value=Math.max(d().width,d().height),E()}),$(()=>{O.zoom.value=a(),E()}),$(()=>{O.radius.value=s(),E()}),$(()=>{O.opacity.value=w(),E()}),$(()=>{O.alphaThreshold.value=c(),E()}),$(()=>{O.alphaSmoothing.value=o(),E()}),$(()=>{O.brightness.value=h(),E()}),$(()=>{O.contrast.value=p(),E()}),$(()=>{O.hsl.value.x=v(),E()}),$(()=>{O.hsl.value.y=g(),E()}),$(()=>{O.hsl.value.z=_(),E()}),$(()=>{O.negative.value=b()?1:0,E()}),$(()=>{O.map.value=te(L)??null,E()}),$(()=>{O.colorProccessingTexture.value=t.colorProcessingTexture??null,E()}),$(()=>{O.colorProcessingTextureOverride.value=t.colorProcessingTexture?1:0,E()}),$(()=>{t.monochromeColor!==void 0?(O.monochromeColor.value.set(t.monochromeColor),O.monochromeStrength.value=t.monochromeStrength??1):O.monochromeStrength.value=0,E()}),$(()=>{let R=0;const I=(t.monochromeColor?1:0)*(t.monochromeStrength===void 0?1:t.monochromeStrength);for(const Q of[h(),p(),v(),g(),_(),I,t.colorProcessingTexture?1:0])if(Q!==0){R=1;break}O.colorProcessingEnabled.value=R,E()}),Tt(()=>{const R=M.current;if(!Mt(R,"Mesh"))return;O.scale.value.set(R.scale.x,R.scale.y);const I=R.geometry;if(I!==void 0&&"parameters"in I){const{width:Q,height:H}=I.parameters;O.scale.value.set(O.scale.value.x*Q,O.scale.value.y*H)}},{autoInvalidate:!1}),Ze(i,Dt({get is(){return T},get toneMapped(){return x()},get transparent(){return k()}},()=>y,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ImageMaterial/ImageMaterial.svelte",index:0},get ref(){return C()},set ref(R){C(R)},children:(R,I)=>{var Q=Rt(),H=st(Q);Ct(H,()=>t.children??Et,()=>({ref:T})),lt(R,Q)},$$slots:{default:!0}})),ut(),r()}var Uh=`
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
`,Ah=`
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
`,Fh=new Set(["$$slots","$$events","$$legacy","cellSize","sectionSize","cellColor","sectionColor","backgroundColor","backgroundOpacity","fadeDistance","fadeStrength","cellThickness","sectionThickness","plane","gridSize","followCamera","infiniteGrid","fadeOrigin","side","depthWrite","type","axis","maxRadius","cellDividers","sectionDividers","ref","children"]),Lh=vr("<!> <!>",1);function vg(i,t){ct(t,!0);let d=X(t,"cellSize",3,1),m=X(t,"sectionSize",3,10),r=X(t,"cellColor",3,"#000000"),e=X(t,"sectionColor",3,"#0000ee"),a=X(t,"backgroundColor",3,"#dadada"),s=X(t,"backgroundOpacity",3,0),c=X(t,"fadeDistance",3,100),o=X(t,"fadeStrength",3,1),h=X(t,"cellThickness",3,1),p=X(t,"sectionThickness",3,2),v=X(t,"plane",3,"xz"),g=X(t,"gridSize",19,()=>[20,20]),_=X(t,"followCamera",3,!1),b=X(t,"infiniteGrid",3,!1),w=X(t,"side",3,2),x=X(t,"depthWrite",3,!1),k=X(t,"type",3,"grid"),C=X(t,"axis",3,"x"),y=X(t,"maxRadius",3,0),E=X(t,"cellDividers",3,6),P=X(t,"sectionDividers",3,2),D=X(t,"ref",15),U=wt(t,Fh);const A=new ar,{invalidate:L,camera:Y}=bt(),M=new Jd,O=new ht(0,1,0),T=new ht(0,0,0),R=new ht,I={x:0,y:1,z:2},Q={xz:{axes:"xzy",normal:[0,1,0]},xy:{axes:"xyz",normal:[0,0,1]},zy:{axes:"zyx",normal:[1,0,0]}},H={grid:0,lines:1,circular:2,polar:3},j={cellSize:new ie(1),sectionSize:new ie(10),cellColor:new ie(new mt("#000000")),sectionColor:new ie(new mt("#0000ee")),backgroundColor:new ie(new mt("#dadada")),backgroundOpacity:new ie(0),fadeDistance:new ie(100),fadeStrength:new ie(1),fadeOrigin:new ie(new ht),cellThickness:new ie(1),sectionThickness:new ie(2),infiniteGrid:new ie(!1),followCamera:new ie(!1),coord0:new ie(0),coord1:new ie(2),coord2:new ie(1),gridType:new ie(H.grid),lineGridCoord:new ie(I.x),circleGridMaxRadius:new ie(0),polarCellDividers:new ie(6),polarSectionDividers:new ie(2),worldCamProjPosition:new ie(new ht),worldPlanePosition:new ie(new ht)};$(()=>{const{axes:F,normal:V}=Q[v()],G=F.charAt(0),B=F.charAt(1),N=F.charAt(2);j.coord0.value=I[G],j.coord1.value=I[B],j.coord2.value=I[N],O.set(V[0],V[1],V[2]),L()}),$(()=>{j.cellSize.value=d(),L()}),$(()=>{j.sectionSize.value=m(),L()}),$(()=>{j.cellColor.value.set(r()),L()}),$(()=>{j.sectionColor.value.set(e()),L()}),$(()=>{j.backgroundColor.value.set(a()),L()}),$(()=>{j.backgroundOpacity.value=s(),L()}),$(()=>{j.fadeDistance.value=c(),L()}),$(()=>{j.fadeStrength.value=o(),L()}),$(()=>{t.fadeOrigin&&(Mt(t.fadeOrigin,"Vector3")?j.fadeOrigin.value.copy(t.fadeOrigin):j.fadeOrigin.value.fromArray(t.fadeOrigin)),L()}),$(()=>{j.cellThickness.value=h(),L()}),$(()=>{j.sectionThickness.value=p(),L()}),$(()=>{j.followCamera.value=_(),L()}),$(()=>{j.infiniteGrid.value=b(),L()}),$(()=>{j.gridType.value=H[k()],j.lineGridCoord.value=I[C()],j.circleGridMaxRadius.value=y(),j.polarCellDividers.value=E(),j.polarSectionDividers.value=P(),L()}),Tt(()=>{M.setFromNormalAndCoplanarPoint(O,T).applyMatrix4(A.matrixWorld);const F=A.material,V=F.uniforms.worldCamProjPosition,G=F.uniforms.worldPlanePosition,B=F.uniforms.fadeOrigin,N=M.projectPoint(Y.current.getWorldPosition(R),V.value);t.fadeOrigin||B.value.copy(N),_()&&G.value.set(0,0,0).applyMatrix4(A.matrixWorld)},{autoInvalidate:!1,running:()=>_()||!t.fadeOrigin}),Ze(i,Dt({get is(){return A},frustumCulled:!1},()=>U,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Grid/Grid.svelte",index:0},get ref(){return D()},set ref(F){D(F)},children:(F,V)=>{var G=Lh(),B=st(G);_i(B,()=>Ze.ShaderMaterial,(q,ee)=>{ee(q,{get fragmentShader(){return Ah},get vertexShader(){return Uh},get uniforms(){return j},transparent:!0,get depthWrite(){return x()},polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,get side(){return w()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Grid/Grid.svelte",index:1}})});var N=zt(B,2),K=q=>{var ee=Rt(),ce=st(ee);Ct(ce,()=>t.children,()=>({ref:A})),lt(q,ee)},W=q=>{var ee=Rt(),ce=st(ee);{let oe=He(()=>typeof g()=="number"?[g(),g()]:g());_i(ce,()=>Ze.PlaneGeometry,(Z,ve)=>{ve(Z,{get args(){return te(oe)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Grid/Grid.svelte",index:2}})})}lt(q,ee)};mo(N,q=>{t.children?q(K):q(W,-1)}),lt(F,G)},$$slots:{default:!0}})),ut()}var eo=St.shadowmap_pars_fragment,na=eo.includes("unpackRGBAToDepth"),Es=na?"unpackRGBAToDepth(texture2D(shadowMap, ":"texture2D(shadowMap, ",Ds=na?"))":").r";function mg(i,t){ct(t,!0);const{renderer:d,scene:m}=bt();let r=X(t,"size",3,25),e=X(t,"focus",3,0),a=X(t,"samples",3,10);const s=He(()=>r()*1.25),c=He(()=>(1/a()).toFixed(8));let o=He(()=>`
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
			float r = sqrt(float(sampleIndex) + 0.5) / sqrt(float(${a()}));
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
			vec2 offsets[${a()}];
			#pragma unroll_loop_start
			for (int i = 0; i < ${a()}; i++) {
				offsets[ i ] = vogelDiskSample(UNROLLED_LOOP_INDEX, angle) * texelSize;
			}
			#pragma unroll_loop_end

			// Blocker search.
			float blockerDepthSum = float(${e()});
			float blockers = 0.0;
			float blockerSearchScale = 2.0 * float(${r()});
			vec2 offset;
			float depth;
			float isBlocker;
			#pragma unroll_loop_start
			for (int i = 0; i < ${a()}; i++) {
				offset = offsets[ i ] * blockerSearchScale;
				depth = ${Es}uv + offset${Ds};
				// Branchless: 1 when depth < zReceiver (blocker), 0 otherwise.
				isBlocker = 1.0 - step(zReceiver, depth);
				blockerDepthSum += depth * isBlocker;
				blockers += isBlocker;
			}
			#pragma unroll_loop_end

			if (blockers == 0.0) return 1.0;

			float avgBlockerDepth = blockerDepthSum / blockers;
			float penumbraRatio = (zReceiver - avgBlockerDepth) / avgBlockerDepth;
			float filterMult = 1.0 + penumbraRatio * float(${te(s)});

			float shadow = 0.0;
			#pragma unroll_loop_start
			for (int i = 0; i < ${a()}; i++) {
				offset = offsets[ i ] * filterMult;
				shadow += step(zReceiver, ${Es}uv + offset${Ds});
			}
			#pragma unroll_loop_end

			return shadow * float(${te(c)});
	}`);const h=v=>{d.properties.remove(v),v.needsUpdate=!0},p=()=>{m.traverse(v=>{const g=v.material;if(Array.isArray(g))for(const _ of g)Mt(_,"Material")&&h(_);else Mt(g,"Material")&&h(g)}),d.info.programs!==null&&(d.info.programs.length=0)};$(()=>{let v=null;return na||(v=d.shadowMap.type,d.shadowMap.type=0),()=>{v!==null&&(d.shadowMap.type=v)}}),$(()=>{let v=eo.replace("#ifdef USE_SHADOWMAP",`#ifdef USE_SHADOWMAP
${te(o)}`);return na?v=v.replace("#if defined( SHADOWMAP_TYPE_PCF )",`
return PCSS(shadowMap, shadowCoord);
#if defined( SHADOWMAP_TYPE_PCF )`):v=v.replace("float depth = texture2D( shadowMap, shadowCoord.xy ).r;",`return PCSS( shadowMap, shadowCoord );
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;`),St.shadowmap_pars_fragment=v,p(),()=>{St.shadowmap_pars_fragment=eo,p()}}),ut()}var Ih=`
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
}`,Oh=`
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
}`,Rh=new Set(["$$slots","$$events","$$legacy","count","speed","opacity","color","size","scale","noise","children"]),Vh=vr("<!> <!> <!>",1);function gg(i,t){ct(t,!0);const d=()=>Xt(c,"$dpr",m),[m,r]=pr();let e=X(t,"count",3,100),a=X(t,"size",19,()=>Math.random()),s=wt(t,Rh);const{dpr:c}=bt(),o=new ht,h=new mt,p=x=>x!=null&&x.constructor===Float32Array,v=new Br;$(()=>{Array.isArray(t.scale)?o.fromArray(t.scale):o.setScalar(t.scale??1);const x=new Float32Array(e()*3);for(let k=0,C=e()*3;k<C;k+=3)x[k+0]=un.randFloatSpread(o.x),x[k+1]=un.randFloatSpread(o.y),x[k+2]=un.randFloatSpread(o.z);v.setAttribute("position",new gt(x,3))}),$(()=>{const x=typeof a()=="number"?new Float32Array(e()).fill(a()):a()===void 0?Float32Array.from({length:e()},()=>Math.random()):a();v.setAttribute("size",new gt(x,1))}),$(()=>{const x=typeof t.speed=="number"?new Float32Array(e()).fill(t.speed):t.speed===void 0?Float32Array.from({length:e()},()=>Math.random()):t.speed;v.setAttribute("speed",new gt(x,1))}),$(()=>{const x=typeof t.opacity=="number"?new Float32Array(e()).fill(t.opacity):t.opacity===void 0?Float32Array.from({length:e()},()=>Math.random()):t.opacity;v.setAttribute("opacity",new gt(x,1))}),$(()=>{const x=typeof t.noise=="number"?new Float32Array(e()*3).fill(t.noise):t.noise===void 0?Float32Array.from({length:e()*3},()=>Math.random()):Array.isArray(t.noise)?Float32Array.from({length:e()*3},(k,C)=>t.noise[C%3]):t.noise;v.setAttribute("noise",new gt(x,3))}),$(()=>{if(p(t.color))v.setAttribute("color",new gt(t.color,3));else{h.set(t.color??"white");const x=h.toArray(),k=Float32Array.from({length:e()*3},(C,y)=>x[y%3]);v.setAttribute("color",new gt(k,3))}});const g={time:new ie(0),pixelRatio:new ie(1)},_=new Kt({uniforms:g,vertexShader:Oh,fragmentShader:Ih,transparent:!0,depthWrite:!1});$(()=>{g.pixelRatio.value=d()});let b=0;Tt(x=>{b+=x,g.time.value=b});const w=new Al;Ze(i,Dt({get is(){return w}},()=>s,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sparkles/Sparkles.svelte",index:0},children:(x,k)=>{var C=Vh(),y=st(C);Ze(y,{get is(){return _},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sparkles/Sparkles.svelte",index:1}});var E=zt(y,2);Ze(E,{get is(){return v},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sparkles/Sparkles.svelte",index:2}});var P=zt(E,2);Ct(P,()=>t.children??Et,()=>({ref:w})),lt(x,C)},$$slots:{default:!0}})),ut(),r()}var Bh=`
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
`,Nh=`
    #include <common>
    ${St.logdepthbuf_pars_vertex}
    ${St.fog_pars_vertex}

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

        ${St.logdepthbuf_vertex}
        ${St.fog_vertex}
    }
`,Gh=new Set(["$$slots","$$events","$$legacy","opacity","color","dashOffset","dashArray","dashRatio","attenuate","width","scaleDown","alphaMap","ref","children"]);function bg(i,t){ct(t,!0);const d=()=>Xt(w,"$size",m),[m,r]=pr();let e=X(t,"opacity",3,1),a=X(t,"color",3,"#ffffff"),s=X(t,"dashOffset",3,0),c=X(t,"dashArray",3,0),o=X(t,"dashRatio",3,0),h=X(t,"attenuate",3,!0),p=X(t,"width",3,1),v=X(t,"scaleDown",3,0),g=X(t,"ref",15),_=wt(t,Gh),{invalidate:b,size:w}=bt();const x={lineWidth:new ie(1),color:new ie(new mt("#ffffff")),opacity:new ie(1),resolution:new ie(new kt(1,1)),sizeAttenuation:new ie(1),dashArray:new ie(0),useDash:new ie(0),dashOffset:new ie(0),dashRatio:new ie(0),scaleDown:new ie(0),alphaMap:new ie(void 0),useAlphaMap:new ie(0)},k=new Kt({uniforms:x});$(()=>{x.lineWidth.value=p(),b()}),$(()=>{x.opacity.value=e(),b()}),$(()=>{x.resolution.value.set(d().width,d().height),b()}),$(()=>{x.sizeAttenuation.value=h()?1:0,b()}),$(()=>{x.dashArray.value=c(),x.useDash.value=c()>0?1:0,b()}),$(()=>{x.dashOffset.value=s(),b()}),$(()=>{x.dashRatio.value=o(),b()}),$(()=>{x.scaleDown.value=v()/10,b()}),$(()=>{x.alphaMap.value=t.alphaMap,x.useAlphaMap.value=t.alphaMap?1:0,b()}),$(()=>{x.color.value.set(a()),b()});var C={material:k};Ze(i,Dt({get is(){return k},get fragmentShader(){return Bh},get vertexShader(){return Nh}},()=>_,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshLine/MeshLineMaterial.svelte",index:0},get ref(){return g()},set ref(E){g(E)},children:(E,P)=>{var D=Rt(),U=st(D);Ct(U,()=>t.children??Et,()=>({ref:k})),lt(E,D)},$$slots:{default:!0}}));var y=ut(C);return r(),y}var zh=`
    #include <opaque_fragment>
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
	    if (r > 1.0) discard;
	    float delta = fwidth(r);     
	    float mask = 1.0 - smoothstep(1.0 - delta, 1.0 + delta, r);
	    gl_FragColor.a = mask * gl_FragColor.a;
	  `,jh=class extends rh{constructor(){super(),this.alphaToCoverage=!0,this.onBeforeCompile=(i,t)=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",zh)}}},Wh=new Set(["$$slots","$$events","$$legacy","children","ref"]);function _g(i,t){ct(t,!0);let d=X(t,"ref",15),m=wt(t,Wh);Ze(i,Dt({get is(){return jh}},()=>m,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/PointsMaterial/PointsMaterial.svelte",index:0},get ref(){return d()},set ref(r){d(r)},children:(r,e)=>{var a=Rt(),s=st(a);Ct(s,()=>t.children??Et),lt(r,a)},$$slots:{default:!0}})),ut()}var Vl=class Bl extends ar{constructor(){const t=Bl.SkyShader,d=new Kt({name:t.name,uniforms:aa.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new qd(1,1,1),d),this.isSky=!0}};Vl.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new ht},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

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

			vSunE = sunIntensity( vSunDirection.y );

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
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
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
			float zenithAngle = acos( max( 0.0, direction.y ) );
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
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Hh=new Set(["$$slots","$$events","$$legacy","scale","turbidity","rayleigh","mieCoefficient","mieDirectionalG","elevation","azimuth","setEnvironment","cubeMapSize","webGLRenderTargetOptions","ref","children"]);function wg(i,t){ct(t,!0);let d=X(t,"scale",3,1e3),m=X(t,"turbidity",3,10),r=X(t,"rayleigh",3,3),e=X(t,"mieCoefficient",3,.005),a=X(t,"mieDirectionalG",3,.7),s=X(t,"elevation",3,2),c=X(t,"azimuth",3,180),o=X(t,"setEnvironment",3,!0),h=X(t,"cubeMapSize",3,128),p=X(t,"webGLRenderTargetOptions",19,()=>({})),v=X(t,"ref",15),g=wt(t,Hh);const _=new Vl,b=new ht,{uniforms:w}=_.material,{renderer:x,scene:k,invalidate:C}=bt();let y=fr(void 0),E;const P=()=>{xt(y,new Pl(h(),{type:Bd,generateMipmaps:!0,minFilter:Wd,...p()})),E=new Ml(1,1.1,te(y))},D=k.environment;$(()=>{o()&&te(y)?(k.environment=te(y).texture,C()):o()||(k.environment=D,C())});let U=fr(!1);Tt(()=>{_.scale.setScalar(d()),w.turbidity.value=m(),w.rayleigh.value=r(),w.mieCoefficient.value=e(),w.mieDirectionalG.value=a();const A=un.degToRad(90-s()),L=un.degToRad(c());b.setFromSphericalCoords(1,A,L),w.sunPosition.value.copy(b),o()&&((!te(y)||!E)&&P(),E?.update(x,_)),C(),xt(U,!1)},{autoInvalidate:!1,running:()=>te(U)}),oa.pre(()=>[d(),m(),r(),e(),a(),s(),c(),o()],()=>{xt(U,!0)}),$(()=>()=>{_.material.dispose(),k.environment=D;try{te(y)?.dispose()}catch(A){console.warn("Could not dispose renderTarget:",A)}}),Ze(i,Dt({get is(){return _}},()=>g,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sky/Sky.svelte",index:0},get ref(){return v()},set ref(A){v(A)},children:(A,L)=>{var Y=Rt(),M=st(Y);Ct(M,()=>t.children??Et,()=>({ref:_,sunPosition:b,renderTarget:te(y)})),lt(A,Y)},$$slots:{default:!0}})),ut()}var Ts={lights_fragment_begin:`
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

		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );

		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );

	#endif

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

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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

#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )

	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif

	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {

		sunLight = sunLights[ i ];

		getSunLightInfo( sunLight, directLight );

		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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

	#ifdef USE_LIGHT_PROBES_GRID

		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );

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
	`+St.lights_pars_begin},Us=new Nr,Na=new Ll({webGL:!0}),Sr=new ht,Xh=new ht,ui=new ki,Ga=[],za=[],ja=new Nr,As=new Nr,Kh=new ht(0,1,0),qh=class{constructor(i){this.camera=i.camera,this.parent=i.parent,this.cascades=i.cascades||3,this.maxFar=i.maxFar||1e5,this.mode=i.mode||"practical",this.shadowMapSize=i.shadowMapSize||2048,this.shadowBias=i.shadowBias||1e-6,this.lightDirection=i.lightDirection||new ht(1,-1,1).normalize(),this.lightIntensity=i.lightIntensity||3,this.lightNear=i.lightNear||1,this.lightFar=i.lightFar||2e3,this.lightMargin=i.lightMargin||200,this.customSplitsCallback=i.customSplitsCallback,this.fade=!1,this.mainFrustum=new Ll({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let i=0;i<this.cascades;i++){const t=new Xd(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}_initCascades(){const i=this.camera;i.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(i.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){const i=this.frustums;for(let t=0;t<i.length;t++){const d=this.lights[t].shadow.camera,m=this.frustums[t],r=m.vertices.near,e=m.vertices.far,a=e[0];let s;a.distanceTo(e[2])>a.distanceTo(r[2])?s=e[2]:s=r[2];let c=a.distanceTo(s);if(this.fade){const o=this.camera,h=Math.max(o.far,this.maxFar),p=m.vertices.far[0].z/(h-o.near),v=.25*Math.pow(p,2)*(h-o.near);c+=v}d.left=-c/2,d.right=c/2,d.top=c/2,d.bottom=-c/2,d.updateProjectionMatrix()}}_getBreaks(){const i=this.camera,t=Math.min(i.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":d(this.cascades,i.near,t,this.breaks);break;case"logarithmic":m(this.cascades,i.near,t,this.breaks);break;case"practical":r(this.cascades,i.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,i.near,t,this.breaks)}function d(e,a,s,c){for(let o=1;o<e;o++)c.push((a+(s-a)*o/e)/s);c.push(1)}function m(e,a,s,c){for(let o=1;o<e;o++)c.push(a*(s/a)**(o/e)/s);c.push(1)}function r(e,a,s,c,o){Ga.length=0,za.length=0,m(e,a,s,za),d(e,a,s,Ga);for(let h=1;h<e;h++)o.push(un.lerp(Ga[h-1],za[h-1],c));o.push(1)}}update(){const i=this.camera,t=this.frustums;ja.lookAt(Xh,this.lightDirection,Kh),As.copy(ja).invert();for(let d=0;d<t.length;d++){const m=this.lights[d],r=m.shadow.camera,e=(r.right-r.left)/this.shadowMapSize,a=(r.top-r.bottom)/this.shadowMapSize;Us.multiplyMatrices(As,i.matrixWorld),t[d].toSpace(Us,Na);const s=Na.vertices.near,c=Na.vertices.far;ui.makeEmpty();for(let o=0;o<4;o++)ui.expandByPoint(s[o]),ui.expandByPoint(c[o]);ui.getCenter(Sr),Sr.z=ui.max.z+this.lightMargin,Sr.x=Math.floor(Sr.x/e)*e,Sr.y=Math.floor(Sr.y/a)*a,Sr.applyMatrix4(ja),m.position.copy(Sr),m.target.position.copy(Sr),m.target.position.x+=this.lightDirection.x,m.target.position.y+=this.lightDirection.y,m.target.position.z+=this.lightDirection.z}}_injectInclude(){St.lights_fragment_begin=Ts.lights_fragment_begin,St.lights_pars_begin=Ts.lights_pars_begin}setupMaterial(i){i.defines=i.defines||{},i.defines.USE_CSM=1,i.defines.CSM_CASCADES=this.cascades,this.fade&&(i.defines.CSM_FADE="");const t=[],d=this,m=this.shaders;i.onBeforeCompile=function(r){const e=Math.min(d.camera.far,d.maxFar);d._getExtendedBreaks(t),r.uniforms.CSM_cascades={value:t},r.uniforms.cameraNear={value:d.camera.near},r.uniforms.shadowFar={value:e},m.set(i,r)},m.set(i,null)}_updateUniforms(){const i=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(t,d){if(t!==null){const m=t.uniforms;this._getExtendedBreaks(m.CSM_cascades.value),m.cameraNear.value=this.camera.near,m.shadowFar.value=i}!this.fade&&"CSM_FADE"in d.defines?(delete d.defines.CSM_FADE,d.needsUpdate=!0):this.fade&&!("CSM_FADE"in d.defines)&&(d.defines.CSM_FADE="",d.needsUpdate=!0)},this)}_getExtendedBreaks(i){for(;i.length<this.breaks.length;)i.push(new kt);i.length=this.breaks.length;for(let t=0;t<this.cascades;t++){const d=this.breaks[t],m=this.breaks[t-1]||0;i[t].x=m,i[t].y=d}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let i=0;i<this.lights.length;i++)this.parent.remove(this.lights[i].target),this.parent.remove(this.lights[i])}dispose(){const i=this.shaders;i.forEach(function(t,d){delete d.onBeforeCompile,delete d.defines.USE_CSM,delete d.defines.CSM_CASCADES,delete d.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),d.needsUpdate=!0}),i.clear()}},Yh=()=>{let i;const t=new Set,d=a=>Mt(a,"MeshStandardMaterial")||Mt(a,"MeshPhongMaterial"),m=a=>{t.has(a)||(t.add(a),i?.(a))},r=a=>{d(a)?m(a):Mt(a,"Mesh")&&(Array.isArray(a.material)?a.material.forEach(s=>{d(s)&&m(s)}):d(a.material)&&m(a.material))},e=a=>{i=a};return Kd("csm",a=>{$(()=>{r(a.ref)})}),$(()=>()=>i=void 0),{onNewMaterial:e,allMaterials:t}},Zh=vr("<!> <!>",1);function yg(i,t){ct(t,!0);const d=()=>Xt(x,"$size",r),m=()=>Xt(_,"$defaultCamera",r),[r,e]=pr();let a=X(t,"enabled",3,!0),s=X(t,"lightDirection",19,()=>[1,-1,1]),c=X(t,"shadowNormalBias",3,0),o=X(t,"shadowIntensity",3,1),h=X(t,"shadowRadius",3,1),p=X(t,"shadowBlurSamples",3,8),v=X(t,"csm",15),g=X(t,"args",19,()=>({}));const{camera:_,invalidate:b,scene:w,size:x}=bt(),k=He(()=>t.cascades??g().cascades??3),C=He(()=>t.maxFar??g().maxFar??1e5),y=He(()=>t.lightMargin??g().lightMargin??200),E=He(()=>t.shadowMapSize??g().shadowMapSize??2048),P=He(()=>t.shadowBias??g().shadowBias??1e-6),D=He(()=>t.shadowNear??g().lightNear??1),U=He(()=>t.shadowFar??g().lightFar??2e3),{onNewMaterial:A,allMaterials:L}=Yh(),Y=I=>{if(t.mode===void 0)I.mode=g().mode??"practical",g().customSplitsCallback!==void 0&&(I.customSplitsCallback=g().customSplitsCallback);else if(typeof t.mode=="function"){const Q=t.mode;I.mode="custom",I.customSplitsCallback=(H,j,F,V)=>{V.push(...Q(H,j,F))}}else I.mode=t.mode};$(()=>{if(!a())return;const I=te(k);return Cr(()=>{const Q=new qh({...g(),camera:t.camera??g().camera??_.current,parent:g().parent??w,cascades:I,maxFar:te(C),lightMargin:te(y),shadowMapSize:te(E),shadowBias:te(P),lightNear:te(D),lightFar:te(U)});Y(Q),t.configure?.(Q);const H=j=>{Q.setupMaterial(j),j.needsUpdate=!0};for(const j of L)H(j);return A(H),v(Q),b(),()=>{A(void 0),v(void 0),Q.remove(),Q.dispose()}})}),Tt(()=>v()?.update(),{autoInvalidate:!1}),$(()=>{v()!==void 0&&(d(),v(v().camera=t.camera??m(),!0),v(v().maxFar=te(C),!0),t.fade!==void 0&&v(v().fade=t.fade,!0),Y(v()),v().updateFrustums(),b())}),$(()=>{if(v()===void 0)return;v(v().shadowMapSize=te(E),!0);const I=v().lights.map(H=>H.shadow),Q=sh(I.length,te(P));for(const[H,j]of I.entries())j.mapSize.width!==te(E)&&(j.mapSize.setScalar(te(E)),j.map?.dispose(),j.map=null,j.mapPass?.dispose(),j.mapPass=null),j.bias=Q[H],j.normalBias=c(),j.intensity=o(),j.radius=h(),j.blurSamples=p(),j.camera.near=te(D),j.camera.far=te(U),j.camera.updateProjectionMatrix();b()}),$(()=>{v()!==void 0&&(v(v().lightMargin=te(y),!0),b())}),$(()=>{v()!==void 0&&(v().lightDirection.set(...s()).normalize(),b())}),$(()=>{if(v()!==void 0){for(const I of v().lights)t.intensity!==void 0?I.intensity=t.intensity:t.lightIntensity!==void 0&&(I.intensity=t.lightIntensity/Math.PI),t.color!==void 0?I.color.set(t.color):t.lightColor!==void 0&&I.color.set(t.lightColor);b()}});var M=Zh(),O=st(M);Ct(O,()=>t.children??Et);var T=zt(O,2),R=I=>{var Q=Rt(),H=st(Q);Ct(H,()=>t.fallback??Et),lt(I,Q)};mo(T,I=>{a()||I(R)}),lt(i,M),ut(),e()}var Jh=`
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

	${St.tonemapping_fragment}
	${St.colorspace_fragment}
}`,Qh=`varying vec3 vPosition;
varying vec3 vNormal;

void main() {
	vec4 modelPosition = modelMatrix * vec4(position, 1.0);
	gl_Position = projectionMatrix * viewMatrix * modelPosition;
	vec4 modelNormal = modelMatrix * vec4(normal, 0.0);
	vPosition = modelPosition.xyz;
	vNormal = modelNormal.xyz;
}`,$h=new Set(["$$slots","$$events","$$legacy","falloff","glowInternalRadius","glowColor","glowSharpness","ref","children"]);function xg(i,t){ct(t,!0);let d=X(t,"falloff",3,.1),m=X(t,"glowInternalRadius",3,6),r=X(t,"glowColor",3,"green"),e=X(t,"glowSharpness",3,1),a=X(t,"ref",15),s=wt(t,$h);const c={falloffAmount:new ie(.1),glowInternalRadius:new ie(6),glowColor:new ie(new mt("white")),glowSharpness:new ie(1)},o=new Kt({uniforms:c,fragmentShader:Jh,vertexShader:Qh,transparent:!0,blending:2,depthTest:!1}),{invalidate:h}=bt();$(()=>{o.uniforms.falloffAmount.value=d(),h()}),$(()=>{o.uniforms.glowInternalRadius.value=m(),h()}),$(()=>{o.uniforms.glowColor.value.set(r()),h()}),$(()=>{o.uniforms.glowSharpness.value=e(),h()}),Ze(i,Dt({get is(){return o}},()=>s,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/FakeGlowMaterial/FakeGlowMaterial.svelte",index:0},get ref(){return a()},set ref(p){a(p)},children:(p,v)=>{var g=Rt(),_=st(g);Ct(_,()=>t.children??Et,()=>({ref:o})),lt(p,g)},$$slots:{default:!0}})),ut()}var ef=`
    float bayerDither2x2(vec2 v) {
      return mod(3.0 * v.y + 2.0 * v.x, 4.0);
    }
    float bayerDither4x4(vec2 v) {
      vec2 P1 = mod(v, 2.0);
      vec2 P2 = mod(floor(0.5 * v), 2.0);
      return 4.0 * bayerDither2x2(P1) + bayerDither2x2(P2);
    }
  `,Fs=(i,t)=>{i.onBeforeCompile=d=>{d.uniforms.uShadowOpacity=t.uShadowOpacity,d.uniforms.uAlphaMap=t.uAlphaMap,d.uniforms.uHasAlphaMap=t.uHasAlphaMap,d.fragmentShader=d.fragmentShader.replace("void main() {",`
          uniform float uShadowOpacity;
          uniform sampler2D uAlphaMap;
          uniform bool uHasAlphaMap;
          ${ef}
          void main() {
        `),d.fragmentShader=d.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          float shadowAlpha = uShadowOpacity;
          #ifdef USE_UV
            if (uHasAlphaMap) shadowAlpha *= texture(uAlphaMap, vUv).x;
          #endif
          if ((bayerDither4x4(floor(mod(gl_FragCoord.xy, 4.0)))) / 16.0 >= shadowAlpha) discard;
        `)}},tf=new Set(["$$slots","$$events","$$legacy"]),rf=vr("<!> <!>",1);function Sg(i,t){ct(t,!0),wt(t,tf);const d={uShadowOpacity:new ie(1),uAlphaMap:new ie(null),uHasAlphaMap:new ie(!1)},m=new zn({depthPacking:Si}),r=new Ci;Fs(m,d),Fs(r,d);const e=go(eh());Tt(()=>{const o=e.current;if(!Mt(o,"Mesh"))return;const h=o.material;if(!h)return;const p=t.opacity??h.opacity??1,v=t.alphaMap===!1?null:t.alphaMap??h.alphaMap??null;d.uShadowOpacity.value=p,d.uAlphaMap.value=v,d.uHasAlphaMap.value=v!==null});var a=rf(),s=st(a);Ze(s,{get is(){return m},attach:"customDepthMaterial",threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ShadowAlpha/ShadowAlpha.svelte",index:0}});var c=zt(s,2);Ze(c,{get is(){return r},attach:"customDistanceMaterial",threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ShadowAlpha/ShadowAlpha.svelte",index:1}}),lt(i,a),ut()}var nf=`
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

	${St.tonemapping_fragment}
	${St.colorspace_fragment}
}`,af=`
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
}`,of=new Set(["$$slots","$$events","$$legacy","count","radius","depth","factor","saturation","lightness","speed","fade","opacity","rounded","ref","children"]),sf=vr("<!> <!> <!>",1);function Cg(i,t){ct(t,!0);let d=X(t,"count",3,5e3),m=X(t,"radius",3,50),r=X(t,"depth",3,50),e=X(t,"factor",3,6),a=X(t,"saturation",3,1),s=X(t,"lightness",3,.8),c=X(t,"speed",3,0),o=X(t,"fade",3,!0),h=X(t,"opacity",3,1),p=X(t,"rounded",3,!1),v=X(t,"ref",15),g=wt(t,of);const{invalidate:_}=bt(),b=new Al,w=new ht,x=new mt,k=new Br,C=He(()=>new gt(new Float32Array(d()*3),3)),y=He(()=>new gt(new Float32Array(d()*3),3)),E=He(()=>new gt(new Float32Array(d()),1)),P=He(()=>new gt(new Float32Array(d()),1));$(()=>{k.setAttribute("position",te(C)),k.setAttribute("color",te(y)),k.setAttribute("size",te(E)),k.setAttribute("phase",te(P))}),$(()=>{for(let A=0;A<d();A+=1)te(P).setX(A,Math.random());te(P).needsUpdate=!0,_()}),$(()=>{const A=r()/d();let L=m()+r();for(let Y=0;Y<d();Y+=1){L-=A*Math.random();const M=w.randomDirection().multiplyScalar(L);te(C).setXYZ(Y,M.x,M.y,M.z)}te(C).needsUpdate=!0,_()}),$(()=>{for(let A=0;A<d();A+=1)te(E).setX(A,(.5+.5*Math.random())*e());te(E).needsUpdate=!0,_()}),$(()=>{for(let A=0;A<d();A+=1)x.setHSL(A/d(),a(),s()),te(y).setXYZ(A,x.r,x.g,x.b);te(y).needsUpdate=!0,_()});const D={time:new ie(0),fade:new ie(1),opacity:new ie(1),rounded:new ie(0)},U=new Kt({uniforms:D,vertexShader:af,fragmentShader:nf});Tt(A=>{D.time.value+=A*c(),_()},{running:()=>c()>0,autoInvalidate:!1}),$(()=>{D.fade.value=o()?1:0,_()}),$(()=>{D.opacity.value=h(),_()}),$(()=>{D.rounded.value=p()?1:0,_()}),Ze(i,Dt({get is(){return b}},()=>g,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Stars/Stars.svelte",index:0},get ref(){return v()},set ref(A){v(A)},children:(A,L)=>{var Y=sf(),M=st(Y);Ze(M,{get is(){return k},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Stars/Stars.svelte",index:1}});var O=zt(M,2);{let R=He(()=>p()||h()<1);Ze(O,{get is(){return U},get blending(){return 2},depthWrite:!1,get transparent(){return te(R)},vertexColors:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Stars/Stars.svelte",index:2}})}var T=zt(O,2);Ct(T,()=>t.children??Et,()=>({ref:b})),lt(A,Y)},$$slots:{default:!0}})),ut()}function lf(i){switch(i){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function cf(i){switch(i){case 1:return jd;case 2:return Yd;case 3:return fn;case 4:return fn}}function Ls(i){switch(i){case 1:return Id;case 2:return Tl;case 3:return xs;case 4:return xs}}var Nl=class extends Nn{constructor(){super(),this.minFilter=Gt,this.magFilter=Gt,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(i){const t=this.overrideItemSize,d=i.itemSize,m=i.count;if(t!==null){if(d*m%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");i.itemSize=t,i.count=m*d/t}const r=i.itemSize,e=i.count,a=i.normalized,s=i.array.constructor,c=s.BYTES_PER_ELEMENT;let o=this._forcedType,h=r;if(o===null)switch(s){case Float32Array:o=hr;break;case Uint8Array:case Uint16Array:case Uint32Array:o=pi;break;case Int8Array:case Int16Array:case Int32Array:o=Oa}let p,v,g,_,b=lf(r);switch(o){case hr:g=1,v=cf(r),a&&c===1?(_=s,b+="8",s===Uint8Array?p=Ps:(p=ks,b+="_SNORM")):(_=Float32Array,b+="32F",p=hr);break;case Oa:b+=c*8+"I",g=a?Math.pow(2,s.BYTES_PER_ELEMENT*8-1):1,v=Ls(r),c===1?(_=Int8Array,p=ks):c===2?(_=Int16Array,p=Hd):(_=Int32Array,p=Oa);break;case pi:b+=c*8+"UI",g=a?Math.pow(2,s.BYTES_PER_ELEMENT*8-1):1,v=Ls(r),c===1?(_=Uint8Array,p=Ps):c===2?(_=Uint16Array,p=zd):(_=Uint32Array,p=pi)}h===3&&(v===1023||v===1033)&&(h=4);const w=Math.ceil(Math.sqrt(e))||1,x=h*w*w,k=new _(x),C=i.normalized;i.normalized=!1;for(let y=0;y<e;y++){const E=h*y;k[E]=i.getX(y)/g,r>=2&&(k[E+1]=i.getY(y)/g),r>=3&&(k[E+2]=i.getZ(y)/g,h===4&&(k[E+3]=1)),r>=4&&(k[E+3]=i.getW(y)/g)}i.normalized=C,this.internalFormat=b,this.format=v,this.type=p,this.image.width=w,this.image.height=w,this.image.data=k,this.needsUpdate=!0,this.dispose(),i.itemSize=d,i.count=m}},uf=class extends Nl{constructor(){super(),this._forcedType=pi}},df=class extends Nl{constructor(){super(),this._forcedType=hr}},Is=class{constructor(){this.index=new uf,this.position=new df,this.bvhBounds=new Nn,this.bvhContents=new Nn,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(i){const{geometry:t}=i;if(ff(i,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),i.indirect){const d=i._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==d.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{const m=fh(mh(t));this._cachedIndexAttr=new gt(m,1,!1)}hf(t,d,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){const{index:i,position:t,bvhBounds:d,bvhContents:m}=this;i&&i.dispose(),t&&t.dispose(),d&&d.dispose(),m&&m.dispose()}};function hf(i,t,d){const m=d.array,r=i.index?i.index.array:null;for(let e=0,a=t.length;e<a;e++){const s=3*e,c=3*t[e];for(let o=0;o<3;o++)m[s+o]=r?r[c+o]:c+o}}function ff(i,t,d){const m=i._roots;if(m.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");const r=m[0],e=new Uint16Array(r),a=new Uint32Array(r),s=new Float32Array(r),c=r.byteLength/32,o=2*Math.ceil(Math.sqrt(c/2)),h=new Float32Array(4*o*o),p=Math.ceil(Math.sqrt(c)),v=new Uint32Array(2*p*p);for(let g=0;g<c;g++){const _=g*32/4,b=_*2,w=lh(_);for(let x=0;x<3;x++)h[8*g+0+x]=s[w+0+x],h[8*g+4+x]=s[w+3+x];if(vh(b,e)){const x=nh(b,e),k=ch(_,a),C=ih|x;v[g*2+0]=C,v[g*2+1]=k}else{const x=a[_+6],k=ah(_,a);v[g*2+0]=k,v[g*2+1]=x}}t.image.data=h,t.image.width=o,t.image.height=o,t.format=fn,t.type=hr,t.internalFormat="RGBA32F",t.minFilter=Gt,t.magFilter=Gt,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),d.image.data=v,d.image.width=p,d.image.height=p,d.format=Tl,d.type=pi,d.internalFormat="RG32UI",d.minFilter=Gt,d.magFilter=Gt,d.generateMipmaps=!1,d.needsUpdate=!0,d.dispose()}var pf=`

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
`,vf=`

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
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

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
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`,mf=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`,gf=mf,bf=`
	${pf}
	${vf}
`,_f=`#define ENVMAP_TYPE_CUBE_UV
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
${gf}
${bf}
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
	${St.tonemapping_fragment}
	${St.colorspace_fragment}
}`,wf=`uniform mat4 viewMatrixInverse;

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
}`,yf=new Set(["$$slots","$$events","$$legacy","envMap","bounces","ior","fresnel","aberrationStrength","color","fastChroma","ref"]);function kg(i,t){ct(t,!0);const d=()=>Xt(w,"$parent",m),[m,r]=pr();let e=X(t,"bounces",3,2),a=X(t,"ior",3,2.4),s=X(t,"fresnel",3,0),c=X(t,"aberrationStrength",3,0),o=X(t,"color",3,"white"),h=X(t,"fastChroma",3,!0),p=X(t,"ref",15),v=wt(t,yf);const{size:g,invalidate:_,camera:b}=bt(),w=mn(),x={envMap:new ie(void 0),bounces:new ie(2),ior:new ie(2.4),aberrationStrength:new ie(0),fresnel:new ie(0),correctMips:new ie(!0),bvh:new ie(new Is),color:new ie(new mt("white")),resolution:new ie(new kt),viewMatrixInverse:new ie(new Nr),projectionMatrixInverse:new ie(new Nr)},k=new Kt({fragmentShader:_f,vertexShader:wf,uniforms:x,defines:{}}),C=y=>{const E=k.defines??{},P=Object.keys(E),D=Object.keys(y);(P.length!==D.length||D.some(U=>E[U]!==y[U]))&&(k.defines=y,k.needsUpdate=!0,_())};$(()=>{const y=Mt(t.envMap,"CubeTexture"),E=(Rl(y?t.envMap.image[0]:t.envMap?.image)?.width??1024)/4,P=Math.floor(Math.log2(E)),D=Math.pow(2,P),U=3*Math.max(D,112),A=4*D,L={CUBEUV_TEXEL_WIDTH:`${1/U}`,CUBEUV_TEXEL_HEIGHT:`${1/A}`,CUBEUV_MAX_MIP:`${P}.0`};y&&(L.ENVMAP_TYPE_CUBEM=""),c()>0&&(L.CHROMATIC_ABERRATIONS=""),h()&&(L.FAST_CHROMA=""),C(L)}),$(()=>{Mt(d(),"Mesh")&&(x.bvh.value=new Is,x.bvh.value.updateFrom(new gh(d().geometry.clone().toNonIndexed(),{strategy:2})))}),$(()=>{x.envMap.value=t.envMap,_()}),$(()=>{x.bounces.value=e(),_()}),$(()=>{x.ior.value=a(),_()}),$(()=>{x.fresnel.value=s(),_()}),$(()=>{x.aberrationStrength.value=c(),_()}),$(()=>{x.color.value.set(o()),_()}),$(()=>{x.resolution.value.set(g.current.width,g.current.height),_()}),Tt(()=>{x.viewMatrixInverse.value=b.current.matrixWorld,x.projectionMatrixInverse.value=b.current.projectionMatrixInverse},{autoInvalidate:!1}),Ze(i,Dt({get is(){return k}},()=>v,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshRefractionMaterial/MeshRefractionMaterial.svelte",index:0},get ref(){return p()},set ref(y){p(y)}})),ut(),r()}var xf=`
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
  `,Sf="__wobble_v2",to=(i,t,{withNormals:d})=>{i.uniforms.time=t.time,i.uniforms.factor=t.factor,i.uniforms.frequency=t.frequency,i.uniforms.noise=t.noise,i.uniforms.pulse=t.pulse,i.uniforms.drift=t.drift,i.uniforms.bendiness=t.bendiness,i.uniforms.axis=t.axis,i.uniforms.across1=t.across1,i.uniforms.across2=t.across2,i.uniforms.anchor=t.anchor,i.uniforms.hasAnchor=t.hasAnchor,i.uniforms.forceDirection=t.forceDirection,i.uniforms.hasForceDirection=t.hasForceDirection,i.vertexShader=`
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
      ${xf}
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
       ${d?"vec3 normalAcc = vNormal;":""}

       // Twist around the wobble axis. Skipped entirely when bendiness == 1
       // because the bend path fully replaces the position.
       if (bendiness < 1.0) {
         transformed = wobbleRotate(position, axis, theta);
         ${d?"normalAcc = wobbleRotate(vNormal, axis, theta);":""}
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
         ${d?"normalAcc = mix(normalAcc, wobbleRotate(vNormal, bendAxisVec, bendTheta), bendiness);":""}
       }

       ${d?"vNormal = normalAcc;":""}`)},Cf=(i,t)=>{const d=i.onBeforeCompile,m=i.customProgramCacheKey;return i.onBeforeCompile=function(r,e){d.call(this,r,e),to(r,t,{withNormals:!0})},i.customProgramCacheKey=function(){return`${m.call(this)}|${Sf}`},i.needsUpdate=!0,()=>{i.onBeforeCompile=d,i.customProgramCacheKey=m,i.needsUpdate=!0}},kf=(i,t)=>{const d=i.customDepthMaterial,m=i.customDistanceMaterial,r=new zn({depthPacking:Si});r.onBeforeCompile=a=>to(a,t,{withNormals:!1});const e=new Ci;return e.onBeforeCompile=a=>to(a,t,{withNormals:!1}),i.customDepthMaterial=r,i.customDistanceMaterial=e,()=>{i.customDepthMaterial=d,i.customDistanceMaterial=m,r.dispose(),e.dispose()}};function Pg(i,t){ct(t,!0);const d=()=>Xt(b,"$parent",m),[m,r]=pr(),{invalidate:e}=bt();let a=X(t,"speed",3,1),s=X(t,"factor",3,1),c=X(t,"frequency",3,1),o=X(t,"noise",3,0),h=X(t,"pulse",3,0),p=X(t,"drift",3,0),v=X(t,"bendiness",3,0),g=X(t,"axis",19,()=>[0,1,0]),_=X(t,"shadow",3,!0);const b=mn(),w={time:new ie(0),factor:new ie(1),frequency:new ie(1),noise:new ie(0),pulse:new ie(0),drift:new ie(0),bendiness:new ie(0),axis:new ie(new ht(0,1,0)),across1:new ie(new ht(1,0,0)),across2:new ie(new ht(0,0,1)),anchor:new ie(0),hasAnchor:new ie(!1),forceDirection:new ie(new ht),hasForceDirection:new ie(!1)},x=new ht;$(()=>{w.factor.value=s(),e()}),$(()=>{w.frequency.value=c(),e()}),$(()=>{w.noise.value=o(),e()}),$(()=>{w.pulse.value=h(),e()}),$(()=>{w.drift.value=p(),e()}),$(()=>{w.bendiness.value=v(),e()}),$(()=>{const k=w.axis.value.set(g()[0],g()[1],g()[2]).normalize();x.set(0,1,0),Math.abs(k.y)>=.9&&x.set(1,0,0),w.across1.value.crossVectors(k,x).normalize(),w.across2.value.crossVectors(k,w.across1.value),e()}),$(()=>{t.anchor===void 0?w.hasAnchor.value=!1:(w.anchor.value=t.anchor,w.hasAnchor.value=!0),e()}),$(()=>{t.forceDirection===void 0?w.hasForceDirection.value=!1:(w.forceDirection.value.set(t.forceDirection[0],t.forceDirection[1],t.forceDirection[2]),w.hasForceDirection.value=!0),e()}),$(()=>{t.time!==void 0&&(w.time.value=t.time,e())}),$(()=>{const k=d();if(!Mt(k,"Mesh")){console.error("<Wobble> must be placed inside a <T.Mesh>.");return}const C=t.material??k.material;if(!C)return;const y=(Array.isArray(C)?C:[C]).map(P=>Cf(P,w)),E=_()?kf(k,w):void 0;return()=>{y.forEach(P=>P()),E?.()}}),Tt(k=>{w.time.value+=k*a()},{running:()=>t.time===void 0&&a()!==0}),ut(),r()}var Pf=Td(((i,t,d)=>{var m;(function(r,e){typeof i=="object"&&typeof t<"u"?e(i):typeof m=="function"&&m.amd?m(["exports"],e):(r=typeof globalThis<"u"?globalThis:r||self,e(r.Tweakpane={}))})(d,(function(r){"use strict";class e{constructor(n){const[l,f]=n.split("-"),S=l.split(".");this.major=parseInt(S[0],10),this.minor=parseInt(S[1],10),this.patch=parseInt(S[2],10),this.prerelease=f??null}toString(){const n=[this.major,this.minor,this.patch].join(".");return this.prerelease!==null?[n,this.prerelease].join("-"):n}}class a{constructor(n){this.controller_=n}get element(){return this.controller_.view.element}get disabled(){return this.controller_.viewProps.get("disabled")}set disabled(n){this.controller_.viewProps.set("disabled",n)}get hidden(){return this.controller_.viewProps.get("hidden")}set hidden(n){this.controller_.viewProps.set("hidden",n)}dispose(){this.controller_.viewProps.set("disposed",!0)}}class s{constructor(n){this.target=n}}class c extends s{constructor(n,l,f,S){super(n),this.value=l,this.presetKey=f,this.last=S??!0}}class o extends s{constructor(n,l,f){super(n),this.value=l,this.presetKey=f}}class h extends s{constructor(n,l){super(n),this.expanded=l}}class p extends s{constructor(n,l){super(n),this.index=l}}function v(u){return u}function g(u){return u==null}function _(u,n){if(u.length!==n.length)return!1;for(let l=0;l<u.length;l++)if(u[l]!==n[l])return!1;return!0}function b(u,n){let l=u;do{const f=Object.getOwnPropertyDescriptor(l,n);if(f&&(f.set!==void 0||f.writable===!0))return!0;l=Object.getPrototypeOf(l)}while(l!==null);return!1}const w={alreadydisposed:()=>"View has been already disposed",invalidparams:u=>`Invalid parameters for '${u.name}'`,nomatchingcontroller:u=>`No matching controller for '${u.key}'`,nomatchingview:u=>`No matching view for '${JSON.stringify(u.params)}'`,notbindable:()=>"Value is not bindable",propertynotfound:u=>`Property '${u.name}' not found`,shouldneverhappen:()=>"This error should never happen"};class x{static alreadyDisposed(){return new x({type:"alreadydisposed"})}static notBindable(){return new x({type:"notbindable"})}static propertyNotFound(n){return new x({type:"propertynotfound",context:{name:n}})}static shouldNeverHappen(){return new x({type:"shouldneverhappen"})}constructor(n){var l;this.message=(l=w[n.type](n.context))!==null&&l!==void 0?l:"Unexpected error",this.name=this.constructor.name,this.stack=new Error(this.message).stack,this.type=n.type}}class k{constructor(n,l,f){this.obj_=n,this.key_=l,this.presetKey_=f??l}static isBindable(n){return!(n===null||typeof n!="object"&&typeof n!="function")}get key(){return this.key_}get presetKey(){return this.presetKey_}read(){return this.obj_[this.key_]}write(n){this.obj_[this.key_]=n}writeProperty(n,l){const f=this.read();if(!k.isBindable(f))throw x.notBindable();if(!(n in f))throw x.propertyNotFound(n);f[n]=l}}class C extends a{get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}get title(){var n;return(n=this.controller_.valueController.props.get("title"))!==null&&n!==void 0?n:""}set title(n){this.controller_.valueController.props.set("title",n)}on(n,l){const f=l.bind(this);return this.controller_.valueController.emitter.on(n,()=>{f(new s(this))}),this}}class y{constructor(){this.observers_={}}on(n,l){let f=this.observers_[n];return f||(f=this.observers_[n]=[]),f.push({handler:l}),this}off(n,l){const f=this.observers_[n];return f&&(this.observers_[n]=f.filter(S=>S.handler!==l)),this}emit(n,l){const f=this.observers_[n];f&&f.forEach(S=>{S.handler(l)})}}const E="tp";function P(u){return(l,f)=>[E,"-",u,"v",l?`_${l}`:"",f?`-${f}`:""].join("")}function D(u,n){return l=>n(u(l))}function U(u){return u.rawValue}function A(u,n){u.emitter.on("change",D(U,n)),n(u.rawValue)}function L(u,n,l){A(u.value(n),l)}function Y(u,n,l){l?u.classList.add(n):u.classList.remove(n)}function M(u,n){return l=>{Y(u,n,l)}}function O(u,n){A(u,l=>{n.textContent=l??""})}const T=P("btn");class R{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(T()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("button");f.classList.add(T("b")),l.viewProps.bindDisabled(f),this.element.appendChild(f),this.buttonElement=f;const S=n.createElement("div");S.classList.add(T("t")),O(l.props.value("title"),S),this.buttonElement.appendChild(S)}}class I{constructor(n,l){this.emitter=new y,this.onClick_=this.onClick_.bind(this),this.props=l.props,this.viewProps=l.viewProps,this.view=new R(n,{props:this.props,viewProps:this.viewProps}),this.view.buttonElement.addEventListener("click",this.onClick_)}onClick_(){this.emitter.emit("click",{sender:this})}}class Q{constructor(n,l){var f;this.constraint_=l?.constraint,this.equals_=(f=l?.equals)!==null&&f!==void 0?f:((S,z)=>S===z),this.emitter=new y,this.rawValue_=n}get constraint(){return this.constraint_}get rawValue(){return this.rawValue_}set rawValue(n){this.setRawValue(n,{forceEmit:!1,last:!0})}setRawValue(n,l){const f=l??{forceEmit:!1,last:!0},S=this.constraint_?this.constraint_.constrain(n):n,z=this.rawValue_;this.equals_(z,S)&&!f.forceEmit||(this.emitter.emit("beforechange",{sender:this}),this.rawValue_=S,this.emitter.emit("change",{options:f,previousRawValue:z,rawValue:S,sender:this}))}}class H{constructor(n){this.emitter=new y,this.value_=n}get rawValue(){return this.value_}set rawValue(n){this.setRawValue(n,{forceEmit:!1,last:!0})}setRawValue(n,l){const f=l??{forceEmit:!1,last:!0},S=this.value_;S===n&&!f.forceEmit||(this.emitter.emit("beforechange",{sender:this}),this.value_=n,this.emitter.emit("change",{options:f,previousRawValue:S,rawValue:this.value_,sender:this}))}}function j(u,n){const l=n?.constraint,f=n?.equals;return!l&&!f?new H(u):new Q(u,n)}class F{constructor(n){this.emitter=new y,this.valMap_=n;for(const l in this.valMap_)this.valMap_[l].emitter.on("change",()=>{this.emitter.emit("change",{key:l,sender:this})})}static createCore(n){return Object.keys(n).reduce((l,f)=>Object.assign(l,{[f]:j(n[f])}),{})}static fromObject(n){const l=this.createCore(n);return new F(l)}get(n){return this.valMap_[n].rawValue}set(n,l){this.valMap_[n].rawValue=l}value(n){return this.valMap_[n]}}function V(u,n){return Object.keys(n).reduce((l,f)=>{if(l===void 0)return;const S=(0,n[f])(u[f]);return S.succeeded?Object.assign(Object.assign({},l),{[f]:S.value}):void 0},{})}function G(u,n){return u.reduce((l,f)=>{if(l===void 0)return;const S=n(f);if(!(!S.succeeded||S.value===void 0))return[...l,S.value]},[])}function B(u){return u===null?!1:typeof u=="object"}function N(u){return n=>l=>{if(!n&&l===void 0)return{succeeded:!1,value:void 0};if(n&&l===void 0)return{succeeded:!0,value:void 0};const f=u(l);return f!==void 0?{succeeded:!0,value:f}:{succeeded:!1,value:void 0}}}function K(u){return{custom:n=>N(n)(u),boolean:N(n=>typeof n=="boolean"?n:void 0)(u),number:N(n=>typeof n=="number"?n:void 0)(u),string:N(n=>typeof n=="string"?n:void 0)(u),function:N(n=>typeof n=="function"?n:void 0)(u),constant:n=>N(l=>l===n?n:void 0)(u),raw:N(n=>n)(u),object:n=>N(l=>{if(B(l))return V(l,n)})(u),array:n=>N(l=>{if(Array.isArray(l))return G(l,n)})(u)}}const W={optional:K(!0),required:K(!1)};function q(u,n){const l=W.required.object(n)(u);return l.succeeded?l.value:void 0}function ee(u){console.warn([`Missing '${u.key}' of ${u.target} in ${u.place}.`,"Please rebuild plugins with the latest core package."].join(" "))}function ce(u){return u&&u.parentElement&&u.parentElement.removeChild(u),null}class oe{constructor(n){this.value_=n}static create(n){return[new oe(n),(l,f)=>{n.setRawValue(l,f)}]}get emitter(){return this.value_.emitter}get rawValue(){return this.value_.rawValue}}const Z=P("");function ve(u,n){return M(u,Z(void 0,n))}class _e extends F{constructor(n){var l;super(n),this.onDisabledChange_=this.onDisabledChange_.bind(this),this.onParentChange_=this.onParentChange_.bind(this),this.onParentGlobalDisabledChange_=this.onParentGlobalDisabledChange_.bind(this),[this.globalDisabled_,this.setGlobalDisabled_]=oe.create(j(this.getGlobalDisabled_())),this.value("disabled").emitter.on("change",this.onDisabledChange_),this.value("parent").emitter.on("change",this.onParentChange_),(l=this.get("parent"))===null||l===void 0||l.globalDisabled.emitter.on("change",this.onParentGlobalDisabledChange_)}static create(n){var l,f,S;const z=n??{};return new _e(F.createCore({disabled:(l=z.disabled)!==null&&l!==void 0?l:!1,disposed:!1,hidden:(f=z.hidden)!==null&&f!==void 0?f:!1,parent:(S=z.parent)!==null&&S!==void 0?S:null}))}get globalDisabled(){return this.globalDisabled_}bindClassModifiers(n){A(this.globalDisabled_,ve(n,"disabled")),L(this,"hidden",ve(n,"hidden"))}bindDisabled(n){A(this.globalDisabled_,l=>{n.disabled=l})}bindTabIndex(n){A(this.globalDisabled_,l=>{n.tabIndex=l?-1:0})}handleDispose(n){this.value("disposed").emitter.on("change",l=>{l&&n()})}getGlobalDisabled_(){const n=this.get("parent");return(n?n.globalDisabled.rawValue:!1)||this.get("disabled")}updateGlobalDisabled_(){this.setGlobalDisabled_(this.getGlobalDisabled_())}onDisabledChange_(){this.updateGlobalDisabled_()}onParentGlobalDisabledChange_(){this.updateGlobalDisabled_()}onParentChange_(n){var l;const f=n.previousRawValue;f?.globalDisabled.emitter.off("change",this.onParentGlobalDisabledChange_),(l=this.get("parent"))===null||l===void 0||l.globalDisabled.emitter.on("change",this.onParentGlobalDisabledChange_),this.updateGlobalDisabled_()}}function ae(){return["veryfirst","first","last","verylast"]}const he=P(""),le={veryfirst:"vfst",first:"fst",last:"lst",verylast:"vlst"};class re{constructor(n){this.parent_=null,this.blade=n.blade,this.view=n.view,this.viewProps=n.viewProps;const l=this.view.element;this.blade.value("positions").emitter.on("change",()=>{ae().forEach(f=>{l.classList.remove(he(void 0,le[f]))}),this.blade.get("positions").forEach(f=>{l.classList.add(he(void 0,le[f]))})}),this.viewProps.handleDispose(()=>{ce(l)})}get parent(){return this.parent_}set parent(n){if(this.parent_=n,!("parent"in this.viewProps.valMap_)){ee({key:"parent",target:_e.name,place:"BladeController.parent"});return}this.viewProps.set("parent",this.parent_?this.parent_.viewProps:null)}}const fe="http://www.w3.org/2000/svg";function ye(u){u.offsetHeight}function ne(u,n){const l=u.style.transition;u.style.transition="none",n(),u.style.transition=l}function Ue(u){return u.ontouchstart!==void 0}function pe(){return globalThis}function me(){return pe().document}function be(u){const n=u.ownerDocument.defaultView;return n&&"document"in n?u.getContext("2d",{willReadFrequently:!0}):null}const xe={check:'<path d="M2 8l4 4l8 -8"/>',dropdown:'<path d="M5 7h6l-3 3 z"/>',p2dpad:'<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>'};function qe(u,n){const l=u.createElementNS(fe,"svg");return l.innerHTML=xe[n],l}function se(u,n,l){u.insertBefore(n,u.children[l])}function Se(u){u.parentElement&&u.parentElement.removeChild(u)}function Ce(u){for(;u.children.length>0;)u.removeChild(u.children[0])}function je(u){for(;u.childNodes.length>0;)u.removeChild(u.childNodes[0])}function Be(u){return u.relatedTarget?u.relatedTarget:"explicitOriginalTarget"in u?u.explicitOriginalTarget:null}const We=P("lbl");function we(u,n){const l=u.createDocumentFragment();return n.split(`
`).map(f=>u.createTextNode(f)).forEach((f,S)=>{S>0&&l.appendChild(u.createElement("br")),l.appendChild(f)}),l}class de{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(We()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(We("l")),L(l.props,"label",z=>{g(z)?this.element.classList.add(We(void 0,"nol")):(this.element.classList.remove(We(void 0,"nol")),je(f),f.appendChild(we(n,z)))}),this.element.appendChild(f),this.labelElement=f;const S=n.createElement("div");S.classList.add(We("v")),this.element.appendChild(S),this.valueElement=S}}class ge extends re{constructor(n,l){const f=l.valueController.viewProps;super(Object.assign(Object.assign({},l),{view:new de(n,{props:l.props,viewProps:f}),viewProps:f})),this.props=l.props,this.valueController=l.valueController,this.view.valueElement.appendChild(this.valueController.view.element)}}const Me={id:"button",type:"blade",accept(u){const n=W,l=q(u,{title:n.required.string,view:n.required.constant("button"),label:n.optional.string});return l?{params:l}:null},controller(u){return new ge(u.document,{blade:u.blade,props:F.fromObject({label:u.params.label}),valueController:new I(u.document,{props:F.fromObject({title:u.params.title}),viewProps:u.viewProps})})},api(u){return!(u.controller instanceof ge)||!(u.controller.valueController instanceof I)?null:new C(u.controller)}};class ke extends re{constructor(n){super(n),this.value=n.value}}function Fe(){return new F({positions:j([],{equals:_})})}class Ge extends F{constructor(n){super(n)}static create(n){const l={completed:!0,expanded:n,expandedHeight:null,shouldFixHeight:!1,temporaryExpanded:null},f=F.createCore(l);return new Ge(f)}get styleExpanded(){var n;return(n=this.get("temporaryExpanded"))!==null&&n!==void 0?n:this.get("expanded")}get styleHeight(){if(!this.styleExpanded)return"0";const n=this.get("expandedHeight");return this.get("shouldFixHeight")&&!g(n)?`${n}px`:"auto"}bindExpandedClass(n,l){const f=()=>{this.styleExpanded?n.classList.add(l):n.classList.remove(l)};L(this,"expanded",f),L(this,"temporaryExpanded",f)}cleanUpTransition(){this.set("shouldFixHeight",!1),this.set("expandedHeight",null),this.set("completed",!0)}}function Pe(u,n){let l=0;return ne(n,()=>{u.set("expandedHeight",null),u.set("temporaryExpanded",!0),ye(n),l=n.clientHeight,u.set("temporaryExpanded",null),ye(n)}),l}function Xe(u,n){n.style.height=u.styleHeight}function et(u,n){u.value("expanded").emitter.on("beforechange",()=>{if(u.set("completed",!1),g(u.get("expandedHeight"))){const l=Pe(u,n);l>0&&u.set("expandedHeight",l)}u.set("shouldFixHeight",!0),ye(n)}),u.emitter.on("change",()=>{Xe(u,n)}),Xe(u,n),n.addEventListener("transitionend",l=>{l.propertyName==="height"&&u.cleanUpTransition()})}class ze extends a{constructor(n,l){super(n),this.rackApi_=l}}function Ee(u,n){return u.addBlade(Object.assign(Object.assign({},n),{view:"button"}))}function Je(u,n){return u.addBlade(Object.assign(Object.assign({},n),{view:"folder"}))}function rt(u,n){const l=n??{};return u.addBlade(Object.assign(Object.assign({},l),{view:"separator"}))}function Re(u,n){return u.addBlade(Object.assign(Object.assign({},n),{view:"tab"}))}class Ve{constructor(n){this.emitter=new y,this.items_=[],this.cache_=new Set,this.onSubListAdd_=this.onSubListAdd_.bind(this),this.onSubListRemove_=this.onSubListRemove_.bind(this),this.extract_=n}get items(){return this.items_}allItems(){return Array.from(this.cache_)}find(n){for(const l of this.allItems())if(n(l))return l;return null}includes(n){return this.cache_.has(n)}add(n,l){if(this.includes(n))throw x.shouldNeverHappen();const f=l!==void 0?l:this.items_.length;this.items_.splice(f,0,n),this.cache_.add(n);const S=this.extract_(n);S&&(S.emitter.on("add",this.onSubListAdd_),S.emitter.on("remove",this.onSubListRemove_),S.allItems().forEach(z=>{this.cache_.add(z)})),this.emitter.emit("add",{index:f,item:n,root:this,target:this})}remove(n){const l=this.items_.indexOf(n);if(l<0)return;this.items_.splice(l,1),this.cache_.delete(n);const f=this.extract_(n);f&&(f.emitter.off("add",this.onSubListAdd_),f.emitter.off("remove",this.onSubListRemove_)),this.emitter.emit("remove",{index:l,item:n,root:this,target:this})}onSubListAdd_(n){this.cache_.add(n.item),this.emitter.emit("add",{index:n.index,item:n.item,root:this,target:n.target})}onSubListRemove_(n){this.cache_.delete(n.item),this.emitter.emit("remove",{index:n.index,item:n.item,root:this,target:n.target})}}class Ie extends a{constructor(n){super(n),this.onBindingChange_=this.onBindingChange_.bind(this),this.emitter_=new y,this.controller_.binding.emitter.on("change",this.onBindingChange_)}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}on(n,l){const f=l.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}refresh(){this.controller_.binding.read()}onBindingChange_(n){const l=n.sender.target.read();this.emitter_.emit("change",{event:new c(this,l,this.controller_.binding.target.presetKey,n.options.last)})}}class De extends ge{constructor(n,l){super(n,l),this.binding=l.binding}}class Ae extends a{constructor(n){super(n),this.onBindingUpdate_=this.onBindingUpdate_.bind(this),this.emitter_=new y,this.controller_.binding.emitter.on("update",this.onBindingUpdate_)}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}on(n,l){const f=l.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}refresh(){this.controller_.binding.read()}onBindingUpdate_(n){const l=n.sender.target.read();this.emitter_.emit("update",{event:new o(this,l,this.controller_.binding.target.presetKey)})}}class Ke extends ge{constructor(n,l){super(n,l),this.binding=l.binding,this.viewProps.bindDisabled(this.binding.ticker),this.viewProps.handleDispose(()=>{this.binding.dispose()})}}function it(u){return u instanceof nt?u.apiSet_:u instanceof ze?u.rackApi_.apiSet_:null}function Ne(u,n){const l=u.find(f=>f.controller_===n);if(!l)throw x.shouldNeverHappen();return l}function at(u,n,l){if(!k.isBindable(u))throw x.notBindable();return new k(u,n,l)}class nt extends a{constructor(n,l){super(n),this.onRackAdd_=this.onRackAdd_.bind(this),this.onRackRemove_=this.onRackRemove_.bind(this),this.onRackInputChange_=this.onRackInputChange_.bind(this),this.onRackMonitorUpdate_=this.onRackMonitorUpdate_.bind(this),this.emitter_=new y,this.apiSet_=new Ve(it),this.pool_=l;const f=this.controller_.rack;f.emitter.on("add",this.onRackAdd_),f.emitter.on("remove",this.onRackRemove_),f.emitter.on("inputchange",this.onRackInputChange_),f.emitter.on("monitorupdate",this.onRackMonitorUpdate_),f.children.forEach(S=>{this.setUpApi_(S)})}get children(){return this.controller_.rack.children.map(n=>Ne(this.apiSet_,n))}addInput(n,l,f){const S=f??{},z=this.controller_.view.element.ownerDocument,J=this.pool_.createInput(z,at(n,l,S.presetKey),S),ue=new Ie(J);return this.add(ue,S.index)}addMonitor(n,l,f){const S=f??{},z=this.controller_.view.element.ownerDocument,J=this.pool_.createMonitor(z,at(n,l),S),ue=new Ae(J);return this.add(ue,S.index)}addFolder(n){return Je(this,n)}addButton(n){return Ee(this,n)}addSeparator(n){return rt(this,n)}addTab(n){return Re(this,n)}add(n,l){this.controller_.rack.add(n.controller_,l);const f=this.apiSet_.find(S=>S.controller_===n.controller_);return f&&this.apiSet_.remove(f),this.apiSet_.add(n),n}remove(n){this.controller_.rack.remove(n.controller_)}addBlade(n){const l=this.controller_.view.element.ownerDocument,f=this.pool_.createBlade(l,n),S=this.pool_.createBladeApi(f);return this.add(S,n.index)}on(n,l){const f=l.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}setUpApi_(n){this.apiSet_.find(l=>l.controller_===n)||this.apiSet_.add(this.pool_.createBladeApi(n))}onRackAdd_(n){this.setUpApi_(n.bladeController)}onRackRemove_(n){if(n.isRoot){const l=Ne(this.apiSet_,n.bladeController);this.apiSet_.remove(l)}}onRackInputChange_(n){const l=n.bladeController;if(l instanceof De){const f=Ne(this.apiSet_,l),S=l.binding;this.emitter_.emit("change",{event:new c(f,S.target.read(),S.target.presetKey,n.options.last)})}else if(l instanceof ke){const f=Ne(this.apiSet_,l);this.emitter_.emit("change",{event:new c(f,l.value.rawValue,void 0,n.options.last)})}}onRackMonitorUpdate_(n){if(!(n.bladeController instanceof Ke))throw x.shouldNeverHappen();const l=Ne(this.apiSet_,n.bladeController),f=n.bladeController.binding;this.emitter_.emit("update",{event:new o(l,f.target.read(),f.target.presetKey)})}}class $e extends ze{constructor(n,l){super(n,new nt(n.rackController,l)),this.emitter_=new y,this.controller_.foldable.value("expanded").emitter.on("change",f=>{this.emitter_.emit("fold",{event:new h(this,f.sender.rawValue)})}),this.rackApi_.on("change",f=>{this.emitter_.emit("change",{event:f})}),this.rackApi_.on("update",f=>{this.emitter_.emit("update",{event:f})})}get expanded(){return this.controller_.foldable.get("expanded")}set expanded(n){this.controller_.foldable.set("expanded",n)}get title(){return this.controller_.props.get("title")}set title(n){this.controller_.props.set("title",n)}get children(){return this.rackApi_.children}addInput(n,l,f){return this.rackApi_.addInput(n,l,f)}addMonitor(n,l,f){return this.rackApi_.addMonitor(n,l,f)}addFolder(n){return this.rackApi_.addFolder(n)}addButton(n){return this.rackApi_.addButton(n)}addSeparator(n){return this.rackApi_.addSeparator(n)}addTab(n){return this.rackApi_.addTab(n)}add(n,l){return this.rackApi_.add(n,l)}remove(n){this.rackApi_.remove(n)}addBlade(n){return this.rackApi_.addBlade(n)}on(n,l){const f=l.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}}class Qe extends re{constructor(n){super({blade:n.blade,view:n.view,viewProps:n.rackController.viewProps}),this.rackController=n.rackController}}class _t{constructor(n,l){const f=P(l.viewName);this.element=n.createElement("div"),this.element.classList.add(f()),l.viewProps.bindClassModifiers(this.element)}}function qt(u,n){for(let l=0;l<u.length;l++){const f=u[l];if(f instanceof De&&f.binding===n)return f}return null}function rr(u,n){for(let l=0;l<u.length;l++){const f=u[l];if(f instanceof Ke&&f.binding===n)return f}return null}function mr(u,n){for(let l=0;l<u.length;l++){const f=u[l];if(f instanceof ke&&f.value===n)return f}return null}function jt(u){return u instanceof Zt?u.rack:u instanceof Qe?u.rackController.rack:null}function or(u){const n=jt(u);return n?n.bcSet_:null}class Yt{constructor(n){var l,f;this.onBladePositionsChange_=this.onBladePositionsChange_.bind(this),this.onSetAdd_=this.onSetAdd_.bind(this),this.onSetRemove_=this.onSetRemove_.bind(this),this.onChildDispose_=this.onChildDispose_.bind(this),this.onChildPositionsChange_=this.onChildPositionsChange_.bind(this),this.onChildInputChange_=this.onChildInputChange_.bind(this),this.onChildMonitorUpdate_=this.onChildMonitorUpdate_.bind(this),this.onChildValueChange_=this.onChildValueChange_.bind(this),this.onChildViewPropsChange_=this.onChildViewPropsChange_.bind(this),this.onDescendantLayout_=this.onDescendantLayout_.bind(this),this.onDescendantInputChange_=this.onDescendantInputChange_.bind(this),this.onDescendantMonitorUpdate_=this.onDescendantMonitorUpdate_.bind(this),this.emitter=new y,this.blade_=(l=n.blade)!==null&&l!==void 0?l:null,(f=this.blade_)===null||f===void 0||f.value("positions").emitter.on("change",this.onBladePositionsChange_),this.viewProps=n.viewProps,this.bcSet_=new Ve(or),this.bcSet_.emitter.on("add",this.onSetAdd_),this.bcSet_.emitter.on("remove",this.onSetRemove_)}get children(){return this.bcSet_.items}add(n,l){var f;(f=n.parent)===null||f===void 0||f.remove(n),b(n,"parent")?n.parent=this:(n.parent_=this,ee({key:"parent",target:"BladeController",place:"BladeRack.add"})),this.bcSet_.add(n,l)}remove(n){b(n,"parent")?n.parent=null:(n.parent_=null,ee({key:"parent",target:"BladeController",place:"BladeRack.remove"})),this.bcSet_.remove(n)}find(n){return this.bcSet_.allItems().filter(l=>l instanceof n)}onSetAdd_(n){this.updatePositions_();const l=n.target===n.root;if(this.emitter.emit("add",{bladeController:n.item,index:n.index,isRoot:l,sender:this}),!l)return;const f=n.item;if(f.viewProps.emitter.on("change",this.onChildViewPropsChange_),f.blade.value("positions").emitter.on("change",this.onChildPositionsChange_),f.viewProps.handleDispose(this.onChildDispose_),f instanceof De)f.binding.emitter.on("change",this.onChildInputChange_);else if(f instanceof Ke)f.binding.emitter.on("update",this.onChildMonitorUpdate_);else if(f instanceof ke)f.value.emitter.on("change",this.onChildValueChange_);else{const S=jt(f);if(S){const z=S.emitter;z.on("layout",this.onDescendantLayout_),z.on("inputchange",this.onDescendantInputChange_),z.on("monitorupdate",this.onDescendantMonitorUpdate_)}}}onSetRemove_(n){this.updatePositions_();const l=n.target===n.root;if(this.emitter.emit("remove",{bladeController:n.item,isRoot:l,sender:this}),!l)return;const f=n.item;if(f instanceof De)f.binding.emitter.off("change",this.onChildInputChange_);else if(f instanceof Ke)f.binding.emitter.off("update",this.onChildMonitorUpdate_);else if(f instanceof ke)f.value.emitter.off("change",this.onChildValueChange_);else{const S=jt(f);if(S){const z=S.emitter;z.off("layout",this.onDescendantLayout_),z.off("inputchange",this.onDescendantInputChange_),z.off("monitorupdate",this.onDescendantMonitorUpdate_)}}}updatePositions_(){const n=this.bcSet_.items.filter(S=>!S.viewProps.get("hidden")),l=n[0],f=n[n.length-1];this.bcSet_.items.forEach(S=>{const z=[];S===l&&(z.push("first"),(!this.blade_||this.blade_.get("positions").includes("veryfirst"))&&z.push("veryfirst")),S===f&&(z.push("last"),(!this.blade_||this.blade_.get("positions").includes("verylast"))&&z.push("verylast")),S.blade.set("positions",z)})}onChildPositionsChange_(){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onChildViewPropsChange_(n){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onChildDispose_(){this.bcSet_.items.filter(n=>n.viewProps.get("disposed")).forEach(n=>{this.bcSet_.remove(n)})}onChildInputChange_(n){const l=qt(this.find(De),n.sender);if(!l)throw x.alreadyDisposed();this.emitter.emit("inputchange",{bladeController:l,options:n.options,sender:this})}onChildMonitorUpdate_(n){const l=rr(this.find(Ke),n.sender);if(!l)throw x.alreadyDisposed();this.emitter.emit("monitorupdate",{bladeController:l,sender:this})}onChildValueChange_(n){const l=mr(this.find(ke),n.sender);if(!l)throw x.alreadyDisposed();this.emitter.emit("inputchange",{bladeController:l,options:n.options,sender:this})}onDescendantLayout_(n){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onDescendantInputChange_(n){this.emitter.emit("inputchange",{bladeController:n.bladeController,options:n.options,sender:this})}onDescendantMonitorUpdate_(n){this.emitter.emit("monitorupdate",{bladeController:n.bladeController,sender:this})}onBladePositionsChange_(){this.updatePositions_()}}class Zt extends re{constructor(n,l){super(Object.assign(Object.assign({},l),{view:new _t(n,{viewName:"brk",viewProps:l.viewProps})})),this.onRackAdd_=this.onRackAdd_.bind(this),this.onRackRemove_=this.onRackRemove_.bind(this);const f=new Yt({blade:l.root?void 0:l.blade,viewProps:l.viewProps});f.emitter.on("add",this.onRackAdd_),f.emitter.on("remove",this.onRackRemove_),this.rack=f,this.viewProps.handleDispose(()=>{for(let S=this.rack.children.length-1;S>=0;S--)this.rack.children[S].viewProps.set("disposed",!0)})}onRackAdd_(n){n.isRoot&&se(this.view.element,n.bladeController.view.element,n.index)}onRackRemove_(n){n.isRoot&&Se(n.bladeController.view.element)}}const zr=P("cnt");class Hn{constructor(n,l){var f;this.className_=P((f=l.viewName)!==null&&f!==void 0?f:"fld"),this.element=n.createElement("div"),this.element.classList.add(this.className_(),zr()),l.viewProps.bindClassModifiers(this.element),this.foldable_=l.foldable,this.foldable_.bindExpandedClass(this.element,this.className_(void 0,"expanded")),L(this.foldable_,"completed",M(this.element,this.className_(void 0,"cpl")));const S=n.createElement("button");S.classList.add(this.className_("b")),L(l.props,"title",Oe=>{g(Oe)?this.element.classList.add(this.className_(void 0,"not")):this.element.classList.remove(this.className_(void 0,"not"))}),l.viewProps.bindDisabled(S),this.element.appendChild(S),this.buttonElement=S;const z=n.createElement("div");z.classList.add(this.className_("i")),this.element.appendChild(z);const J=n.createElement("div");J.classList.add(this.className_("t")),O(l.props.value("title"),J),this.buttonElement.appendChild(J),this.titleElement=J;const ue=n.createElement("div");ue.classList.add(this.className_("m")),this.buttonElement.appendChild(ue);const Le=l.containerElement;Le.classList.add(this.className_("c")),this.element.appendChild(Le),this.containerElement=Le}}class jr extends Qe{constructor(n,l){var f;const S=Ge.create((f=l.expanded)!==null&&f!==void 0?f:!0),z=new Zt(n,{blade:l.blade,root:l.root,viewProps:l.viewProps});super(Object.assign(Object.assign({},l),{rackController:z,view:new Hn(n,{containerElement:z.view.element,foldable:S,props:l.props,viewName:l.root?"rot":void 0,viewProps:l.viewProps})})),this.onTitleClick_=this.onTitleClick_.bind(this),this.props=l.props,this.foldable=S,et(this.foldable,this.view.containerElement),this.rackController.rack.emitter.on("add",()=>{this.foldable.cleanUpTransition()}),this.rackController.rack.emitter.on("remove",()=>{this.foldable.cleanUpTransition()}),this.view.buttonElement.addEventListener("click",this.onTitleClick_)}get document(){return this.view.element.ownerDocument}onTitleClick_(){this.foldable.set("expanded",!this.foldable.get("expanded"))}}const Te={id:"folder",type:"blade",accept(u){const n=W,l=q(u,{title:n.required.string,view:n.required.constant("folder"),expanded:n.optional.boolean});return l?{params:l}:null},controller(u){return new jr(u.document,{blade:u.blade,expanded:u.params.expanded,props:F.fromObject({title:u.params.title}),viewProps:u.viewProps})},api(u){return u.controller instanceof jr?new $e(u.controller,u.pool):null}};class Jt extends ke{constructor(n,l){const f=l.valueController.viewProps;super(Object.assign(Object.assign({},l),{value:l.valueController.value,view:new de(n,{props:l.props,viewProps:f}),viewProps:f})),this.props=l.props,this.valueController=l.valueController,this.view.valueElement.appendChild(this.valueController.view.element)}}class Pi extends a{}const gr=P("spr");class gn{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(gr()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("hr");f.classList.add(gr("r")),this.element.appendChild(f)}}class Xn extends re{constructor(n,l){super(Object.assign(Object.assign({},l),{view:new gn(n,{viewProps:l.viewProps})}))}}const Kn={id:"separator",type:"blade",accept(u){const n=q(u,{view:W.required.constant("separator")});return n?{params:n}:null},controller(u){return new Xn(u.document,{blade:u.blade,viewProps:u.viewProps})},api(u){return u.controller instanceof Xn?new Pi(u.controller):null}},sr=P("tbi");class bn{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(sr()),l.viewProps.bindClassModifiers(this.element),L(l.props,"selected",z=>{z?this.element.classList.add(sr(void 0,"sel")):this.element.classList.remove(sr(void 0,"sel"))});const f=n.createElement("button");f.classList.add(sr("b")),l.viewProps.bindDisabled(f),this.element.appendChild(f),this.buttonElement=f;const S=n.createElement("div");S.classList.add(sr("t")),O(l.props.value("title"),S),this.buttonElement.appendChild(S),this.titleElement=S}}class Mi{constructor(n,l){this.emitter=new y,this.onClick_=this.onClick_.bind(this),this.props=l.props,this.viewProps=l.viewProps,this.view=new bn(n,{props:l.props,viewProps:l.viewProps}),this.view.buttonElement.addEventListener("click",this.onClick_)}onClick_(){this.emitter.emit("click",{sender:this})}}class Wr{constructor(n,l){this.onItemClick_=this.onItemClick_.bind(this),this.ic_=new Mi(n,{props:l.itemProps,viewProps:_e.create()}),this.ic_.emitter.on("click",this.onItemClick_),this.cc_=new Zt(n,{blade:Fe(),viewProps:_e.create()}),this.props=l.props,L(this.props,"selected",f=>{this.itemController.props.set("selected",f),this.contentController.viewProps.set("hidden",!f)})}get itemController(){return this.ic_}get contentController(){return this.cc_}onItemClick_(){this.props.set("selected",!0)}}class qn{constructor(n,l){this.controller_=n,this.rackApi_=l}get title(){var n;return(n=this.controller_.itemController.props.get("title"))!==null&&n!==void 0?n:""}set title(n){this.controller_.itemController.props.set("title",n)}get selected(){return this.controller_.props.get("selected")}set selected(n){this.controller_.props.set("selected",n)}get children(){return this.rackApi_.children}addButton(n){return this.rackApi_.addButton(n)}addFolder(n){return this.rackApi_.addFolder(n)}addSeparator(n){return this.rackApi_.addSeparator(n)}addTab(n){return this.rackApi_.addTab(n)}add(n,l){this.rackApi_.add(n,l)}remove(n){this.rackApi_.remove(n)}addInput(n,l,f){return this.rackApi_.addInput(n,l,f)}addMonitor(n,l,f){return this.rackApi_.addMonitor(n,l,f)}addBlade(n){return this.rackApi_.addBlade(n)}}class _n extends ze{constructor(n,l){super(n,new nt(n.rackController,l)),this.onPageAdd_=this.onPageAdd_.bind(this),this.onPageRemove_=this.onPageRemove_.bind(this),this.onSelect_=this.onSelect_.bind(this),this.emitter_=new y,this.pageApiMap_=new Map,this.rackApi_.on("change",f=>{this.emitter_.emit("change",{event:f})}),this.rackApi_.on("update",f=>{this.emitter_.emit("update",{event:f})}),this.controller_.tab.selectedIndex.emitter.on("change",this.onSelect_),this.controller_.pageSet.emitter.on("add",this.onPageAdd_),this.controller_.pageSet.emitter.on("remove",this.onPageRemove_),this.controller_.pageSet.items.forEach(f=>{this.setUpPageApi_(f)})}get pages(){return this.controller_.pageSet.items.map(n=>{const l=this.pageApiMap_.get(n);if(!l)throw x.shouldNeverHappen();return l})}addPage(n){const l=this.controller_.view.element.ownerDocument,f=new Wr(l,{itemProps:F.fromObject({selected:!1,title:n.title}),props:F.fromObject({selected:!1})});this.controller_.add(f,n.index);const S=this.pageApiMap_.get(f);if(!S)throw x.shouldNeverHappen();return S}removePage(n){this.controller_.remove(n)}on(n,l){const f=l.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}setUpPageApi_(n){const l=this.rackApi_.apiSet_.find(S=>S.controller_===n.contentController);if(!l)throw x.shouldNeverHappen();const f=new qn(n,l);this.pageApiMap_.set(n,f)}onPageAdd_(n){this.setUpPageApi_(n.item)}onPageRemove_(n){if(!this.pageApiMap_.get(n.item))throw x.shouldNeverHappen();this.pageApiMap_.delete(n.item)}onSelect_(n){this.emitter_.emit("select",{event:new p(this,n.rawValue)})}}const Yn=-1;class Hr{constructor(){this.onItemSelectedChange_=this.onItemSelectedChange_.bind(this),this.empty=j(!0),this.selectedIndex=j(Yn),this.items_=[]}add(n,l){const f=l??this.items_.length;this.items_.splice(f,0,n),n.emitter.on("change",this.onItemSelectedChange_),this.keepSelection_()}remove(n){const l=this.items_.indexOf(n);l<0||(this.items_.splice(l,1),n.emitter.off("change",this.onItemSelectedChange_),this.keepSelection_())}keepSelection_(){if(this.items_.length===0){this.selectedIndex.rawValue=Yn,this.empty.rawValue=!0;return}const n=this.items_.findIndex(l=>l.rawValue);n<0?(this.items_.forEach((l,f)=>{l.rawValue=f===0}),this.selectedIndex.rawValue=0):(this.items_.forEach((l,f)=>{l.rawValue=f===n}),this.selectedIndex.rawValue=n),this.empty.rawValue=!1}onItemSelectedChange_(n){if(n.rawValue){const l=this.items_.findIndex(f=>f===n.sender);this.items_.forEach((f,S)=>{f.rawValue=S===l}),this.selectedIndex.rawValue=l}else this.keepSelection_()}}const br=P("tab");class kr{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(br(),zr()),l.viewProps.bindClassModifiers(this.element),A(l.empty,M(this.element,br(void 0,"nop")));const f=n.createElement("div");f.classList.add(br("t")),this.element.appendChild(f),this.itemsElement=f;const S=n.createElement("div");S.classList.add(br("i")),this.element.appendChild(S);const z=l.contentsElement;z.classList.add(br("c")),this.element.appendChild(z),this.contentsElement=z}}class wn extends Qe{constructor(n,l){const f=new Zt(n,{blade:l.blade,viewProps:l.viewProps}),S=new Hr;super({blade:l.blade,rackController:f,view:new kr(n,{contentsElement:f.view.element,empty:S.empty,viewProps:l.viewProps})}),this.onPageAdd_=this.onPageAdd_.bind(this),this.onPageRemove_=this.onPageRemove_.bind(this),this.pageSet_=new Ve(()=>null),this.pageSet_.emitter.on("add",this.onPageAdd_),this.pageSet_.emitter.on("remove",this.onPageRemove_),this.tab=S}get pageSet(){return this.pageSet_}add(n,l){this.pageSet_.add(n,l)}remove(n){this.pageSet_.remove(this.pageSet_.items[n])}onPageAdd_(n){const l=n.item;se(this.view.itemsElement,l.itemController.view.element,n.index),l.itemController.viewProps.set("parent",this.viewProps),this.rackController.rack.add(l.contentController,n.index),this.tab.add(l.props.value("selected"))}onPageRemove_(n){const l=n.item;Se(l.itemController.view.element),l.itemController.viewProps.set("parent",null),this.rackController.rack.remove(l.contentController),this.tab.remove(l.props.value("selected"))}}const yn={id:"tab",type:"blade",accept(u){const n=W,l=q(u,{pages:n.required.array(n.required.object({title:n.required.string})),view:n.required.constant("tab")});return!l||l.pages.length===0?null:{params:l}},controller(u){const n=new wn(u.document,{blade:u.blade,viewProps:u.viewProps});return u.params.pages.forEach(l=>{const f=new Wr(u.document,{itemProps:F.fromObject({selected:!1,title:l.title}),props:F.fromObject({selected:!1})});n.add(f)}),n},api(u){return u.controller instanceof wn?new _n(u.controller,u.pool):null}};function Zn(u,n){const l=u.accept(n.params);if(!l)return null;const f=W.optional.boolean(n.params.disabled).value,S=W.optional.boolean(n.params.hidden).value;return u.controller({blade:Fe(),document:n.document,params:Object.assign(Object.assign({},l.params),{disabled:f,hidden:S}),viewProps:_e.create({disabled:f,hidden:S})})}class Qt{constructor(){this.disabled=!1,this.emitter=new y}dispose(){}tick(){this.disabled||this.emitter.emit("tick",{sender:this})}}class xn{constructor(n,l){this.disabled_=!1,this.timerId_=null,this.onTick_=this.onTick_.bind(this),this.doc_=n,this.emitter=new y,this.interval_=l,this.setTimer_()}get disabled(){return this.disabled_}set disabled(n){this.disabled_=n,this.disabled_?this.clearTimer_():this.setTimer_()}dispose(){this.clearTimer_()}clearTimer_(){if(this.timerId_===null)return;const n=this.doc_.defaultView;n&&n.clearInterval(this.timerId_),this.timerId_=null}setTimer_(){if(this.clearTimer_(),this.interval_<=0)return;const n=this.doc_.defaultView;n&&(this.timerId_=n.setInterval(this.onTick_,this.interval_))}onTick_(){this.disabled_||this.emitter.emit("tick",{sender:this})}}class Xr{constructor(n){this.onValueChange_=this.onValueChange_.bind(this),this.reader=n.reader,this.writer=n.writer,this.emitter=new y,this.value=n.value,this.value.emitter.on("change",this.onValueChange_),this.target=n.target,this.read()}read(){const n=this.target.read();n!==void 0&&(this.value.rawValue=this.reader(n))}write_(n){this.writer(this.target,n)}onValueChange_(n){this.write_(n.rawValue),this.emitter.emit("change",{options:n.options,rawValue:n.rawValue,sender:this})}}function Jn(u,n){for(;u.length<n;)u.push(void 0)}function Sn(u){const n=[];return Jn(n,u),j(n)}function Cn(u){const n=u.indexOf(void 0);return n<0?u:u.slice(0,n)}function Qn(u,n){const l=[...Cn(u),n];return l.length>u.length?l.splice(0,l.length-u.length):Jn(l,u.length),l}class Ei{constructor(n){this.onTick_=this.onTick_.bind(this),this.reader_=n.reader,this.target=n.target,this.emitter=new y,this.value=n.value,this.ticker=n.ticker,this.ticker.emitter.on("tick",this.onTick_),this.read()}dispose(){this.ticker.dispose()}read(){const n=this.target.read();if(n===void 0)return;const l=this.value.rawValue,f=this.reader_(n);this.value.rawValue=Qn(l,f),this.emitter.emit("update",{rawValue:f,sender:this})}onTick_(n){this.read()}}class Pr{constructor(n){this.constraints=n}constrain(n){return this.constraints.reduce((l,f)=>f.constrain(l),n)}}function Wt(u,n){if(u instanceof n)return u;if(u instanceof Pr){const l=u.constraints.reduce((f,S)=>f||(S instanceof n?S:null),null);if(l)return l}return null}class $t{constructor(n){this.values=F.fromObject({max:n.max,min:n.min})}constrain(n){const l=this.values.get("max"),f=this.values.get("min");return Math.min(Math.max(n,f),l)}}class Mr{constructor(n){this.values=F.fromObject({options:n})}get options(){return this.values.get("options")}constrain(n){const l=this.values.get("options");return l.length===0||l.filter(f=>f.value===n).length>0?n:l[0].value}}class Kr{constructor(n){this.values=F.fromObject({max:n.max,min:n.min})}get maxValue(){return this.values.get("max")}get minValue(){return this.values.get("min")}constrain(n){const l=this.values.get("max"),f=this.values.get("min");let S=n;return g(f)||(S=Math.max(S,f)),g(l)||(S=Math.min(S,l)),S}}class nr{constructor(n,l=0){this.step=n,this.origin=l}constrain(n){const l=this.origin%this.step;return l+Math.round((n-l)/this.step)*this.step}}const lr=P("lst");class qr{constructor(n,l){this.onValueChange_=this.onValueChange_.bind(this),this.props_=l.props,this.element=n.createElement("div"),this.element.classList.add(lr()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("select");f.classList.add(lr("s")),l.viewProps.bindDisabled(f),this.element.appendChild(f),this.selectElement=f;const S=n.createElement("div");S.classList.add(lr("m")),S.appendChild(qe(n,"dropdown")),this.element.appendChild(S),l.value.emitter.on("change",this.onValueChange_),this.value_=l.value,L(this.props_,"options",z=>{Ce(this.selectElement),z.forEach(J=>{const ue=n.createElement("option");ue.textContent=J.text,this.selectElement.appendChild(ue)}),this.update_()})}update_(){const n=this.props_.get("options").map(l=>l.value);this.selectElement.selectedIndex=n.indexOf(this.value_.rawValue)}onValueChange_(){this.update_()}}class Er{constructor(n,l){this.onSelectChange_=this.onSelectChange_.bind(this),this.props=l.props,this.value=l.value,this.viewProps=l.viewProps,this.view=new qr(n,{props:this.props,value:this.value,viewProps:this.viewProps}),this.view.selectElement.addEventListener("change",this.onSelectChange_)}onSelectChange_(n){const l=n.currentTarget;this.value.rawValue=this.props.get("options")[l.selectedIndex].value}}const Dr=P("pop");class $n{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(Dr()),l.viewProps.bindClassModifiers(this.element),A(l.shows,M(this.element,Dr(void 0,"v")))}}class kn{constructor(n,l){this.shows=j(!1),this.viewProps=l.viewProps,this.view=new $n(n,{shows:this.shows,viewProps:this.viewProps})}}const ei=P("txt");class Pn{constructor(n,l){this.onChange_=this.onChange_.bind(this),this.element=n.createElement("div"),this.element.classList.add(ei()),l.viewProps.bindClassModifiers(this.element),this.props_=l.props,this.props_.emitter.on("change",this.onChange_);const f=n.createElement("input");f.classList.add(ei("i")),f.type="text",l.viewProps.bindDisabled(f),this.element.appendChild(f),this.inputElement=f,l.value.emitter.on("change",this.onChange_),this.value_=l.value,this.refresh()}refresh(){const n=this.props_.get("formatter");this.inputElement.value=n(this.value_.rawValue)}onChange_(){this.refresh()}}class Tr{constructor(n,l){this.onInputChange_=this.onInputChange_.bind(this),this.parser_=l.parser,this.props=l.props,this.value=l.value,this.viewProps=l.viewProps,this.view=new Pn(n,{props:l.props,value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_)}onInputChange_(n){const l=n.currentTarget.value,f=this.parser_(l);g(f)||(this.value.rawValue=f),this.view.refresh()}}function Di(u){return String(u)}function Bt(u){return u==="false"?!1:!!u}function Mn(u){return Di(u)}class Ti{constructor(n){this.text=n}evaluate(){return Number(this.text)}toString(){return this.text}}const Ui={"**":(u,n)=>Math.pow(u,n),"*":(u,n)=>u*n,"/":(u,n)=>u/n,"%":(u,n)=>u%n,"+":(u,n)=>u+n,"-":(u,n)=>u-n,"<<":(u,n)=>u<<n,">>":(u,n)=>u>>n,">>>":(u,n)=>u>>>n,"&":(u,n)=>u&n,"^":(u,n)=>u^n,"|":(u,n)=>u|n};class ti{constructor(n,l,f){this.left=l,this.operator=n,this.right=f}evaluate(){const n=Ui[this.operator];if(!n)throw new Error(`unexpected binary operator: '${this.operator}`);return n(this.left.evaluate(),this.right.evaluate())}toString(){return["b(",this.left.toString(),this.operator,this.right.toString(),")"].join(" ")}}const Ai={"+":u=>u,"-":u=>-u,"~":u=>~u};class Fi{constructor(n,l){this.operator=n,this.expression=l}evaluate(){const n=Ai[this.operator];if(!n)throw new Error(`unexpected unary operator: '${this.operator}`);return n(this.expression.evaluate())}toString(){return["u(",this.operator,this.expression.toString(),")"].join(" ")}}function _r(u){return(n,l)=>{for(let f=0;f<u.length;f++){const S=u[f](n,l);if(S!=="")return S}return""}}function ir(u,n){var l;const f=u.substr(n).match(/^\s+/);return(l=f&&f[0])!==null&&l!==void 0?l:""}function cr(u,n){const l=u.substr(n,1);return l.match(/^[1-9]$/)?l:""}function Ur(u,n){var l;const f=u.substr(n).match(/^[0-9]+/);return(l=f&&f[0])!==null&&l!==void 0?l:""}function ri(u,n){const l=Ur(u,n);if(l!=="")return l;const f=u.substr(n,1);if(n+=1,f!=="-"&&f!=="+")return"";const S=Ur(u,n);return S===""?"":f+S}function Yr(u,n){const l=u.substr(n,1);if(n+=1,l.toLowerCase()!=="e")return"";const f=ri(u,n);return f===""?"":l+f}function Ar(u,n){const l=u.substr(n,1);if(l==="0")return l;const f=cr(u,n);return n+=f.length,f===""?"":f+Ur(u,n)}function Li(u,n){const l=Ar(u,n);if(n+=l.length,l==="")return"";const f=u.substr(n,1);if(n+=f.length,f!==".")return"";const S=Ur(u,n);return n+=S.length,l+f+S+Yr(u,n)}function Zr(u,n){const l=u.substr(n,1);if(n+=l.length,l!==".")return"";const f=Ur(u,n);return n+=f.length,f===""?"":l+f+Yr(u,n)}function ni(u,n){const l=Ar(u,n);return n+=l.length,l===""?"":l+Yr(u,n)}const Vt=_r([Li,Zr,ni]);function ha(u,n){var l;const f=u.substr(n).match(/^[01]+/);return(l=f&&f[0])!==null&&l!==void 0?l:""}function En(u,n){const l=u.substr(n,2);if(n+=l.length,l.toLowerCase()!=="0b")return"";const f=ha(u,n);return f===""?"":l+f}function Dn(u,n){var l;const f=u.substr(n).match(/^[0-7]+/);return(l=f&&f[0])!==null&&l!==void 0?l:""}function Ii(u,n){const l=u.substr(n,2);if(n+=l.length,l.toLowerCase()!=="0o")return"";const f=Dn(u,n);return f===""?"":l+f}function fa(u,n){var l;const f=u.substr(n).match(/^[0-9a-f]+/i);return(l=f&&f[0])!==null&&l!==void 0?l:""}function It(u,n){const l=u.substr(n,2);if(n+=l.length,l.toLowerCase()!=="0x")return"";const f=fa(u,n);return f===""?"":l+f}const Ht=_r([_r([En,Ii,It]),Vt]);function Ot(u,n){const l=Ht(u,n);return n+=l.length,l===""?null:{evaluable:new Ti(l),cursor:n}}function ur(u,n){const l=u.substr(n,1);if(n+=l.length,l!=="(")return null;const f=Mo(u,n);if(!f)return null;n=f.cursor,n+=ir(u,n).length;const S=u.substr(n,1);return n+=S.length,S!==")"?null:{evaluable:f.evaluable,cursor:n}}function Oi(u,n){var l;return(l=Ot(u,n))!==null&&l!==void 0?l:ur(u,n)}function Po(u,n){const l=Oi(u,n);if(l)return l;const f=u.substr(n,1);if(n+=f.length,f!=="+"&&f!=="-"&&f!=="~")return null;const S=Po(u,n);return S?(n=S.cursor,{cursor:n,evaluable:new Fi(f,S.evaluable)}):null}function hc(u,n,l){l+=ir(n,l).length;const f=u.filter(S=>n.startsWith(S,l))[0];return f?(l+=f.length,l+=ir(n,l).length,{cursor:l,operator:f}):null}function fc(u,n){return(l,f)=>{const S=u(l,f);if(!S)return null;f=S.cursor;let z=S.evaluable;for(;;){const J=hc(n,l,f);if(!J)break;f=J.cursor;const ue=u(l,f);if(!ue)return null;f=ue.cursor,z=new ti(J.operator,z,ue.evaluable)}return z?{cursor:f,evaluable:z}:null}}const pc=[["**"],["*","/","%"],["+","-"],["<<",">>>",">>"],["&"],["^"],["|"]].reduce((u,n)=>fc(u,n),Po);function Mo(u,n){return n+=ir(u,n).length,pc(u,n)}function vc(u){const n=Mo(u,0);return!n||n.cursor+ir(u,n.cursor).length!==u.length?null:n.evaluable}function wr(u){var n;const l=vc(u);return(n=l?.evaluate())!==null&&n!==void 0?n:null}function Eo(u){if(typeof u=="number")return u;if(typeof u=="string"){const n=wr(u);if(!g(n))return n}return 0}function mc(u){return String(u)}function Ut(u){return n=>n.toFixed(Math.max(Math.min(u,20),0))}const gc=Ut(0);function Ri(u){return gc(u)+"%"}function Do(u){return String(u)}function pa(u){return u}function ii({primary:u,secondary:n,forward:l,backward:f}){let S=!1;function z(J){S||(S=!0,J(),S=!1)}u.emitter.on("change",J=>{z(()=>{n.setRawValue(l(u,n),J.options)})}),n.emitter.on("change",J=>{z(()=>{u.setRawValue(f(u,n),J.options)}),z(()=>{n.setRawValue(l(u,n),J.options)})}),z(()=>{n.setRawValue(l(u,n),{forceEmit:!1,last:!0})})}function Nt(u,n){const l=u*(n.altKey?.1:1)*(n.shiftKey?10:1);return n.upKey?+l:n.downKey?-l:0}function ai(u){return{altKey:u.altKey,downKey:u.key==="ArrowDown",shiftKey:u.shiftKey,upKey:u.key==="ArrowUp"}}function yr(u){return{altKey:u.altKey,downKey:u.key==="ArrowLeft",shiftKey:u.shiftKey,upKey:u.key==="ArrowRight"}}function bc(u){return u==="ArrowUp"||u==="ArrowDown"}function To(u){return bc(u)||u==="ArrowLeft"||u==="ArrowRight"}function va(u,n){var l,f;const S=n.ownerDocument.defaultView,z=n.getBoundingClientRect();return{x:u.pageX-(((l=S&&S.scrollX)!==null&&l!==void 0?l:0)+z.left),y:u.pageY-(((f=S&&S.scrollY)!==null&&f!==void 0?f:0)+z.top)}}class Jr{constructor(n){this.lastTouch_=null,this.onDocumentMouseMove_=this.onDocumentMouseMove_.bind(this),this.onDocumentMouseUp_=this.onDocumentMouseUp_.bind(this),this.onMouseDown_=this.onMouseDown_.bind(this),this.onTouchEnd_=this.onTouchEnd_.bind(this),this.onTouchMove_=this.onTouchMove_.bind(this),this.onTouchStart_=this.onTouchStart_.bind(this),this.elem_=n,this.emitter=new y,n.addEventListener("touchstart",this.onTouchStart_,{passive:!1}),n.addEventListener("touchmove",this.onTouchMove_,{passive:!0}),n.addEventListener("touchend",this.onTouchEnd_),n.addEventListener("mousedown",this.onMouseDown_)}computePosition_(n){const l=this.elem_.getBoundingClientRect();return{bounds:{width:l.width,height:l.height},point:n?{x:n.x,y:n.y}:null}}onMouseDown_(n){var l;n.preventDefault(),(l=n.currentTarget)===null||l===void 0||l.focus();const f=this.elem_.ownerDocument;f.addEventListener("mousemove",this.onDocumentMouseMove_),f.addEventListener("mouseup",this.onDocumentMouseUp_),this.emitter.emit("down",{altKey:n.altKey,data:this.computePosition_(va(n,this.elem_)),sender:this,shiftKey:n.shiftKey})}onDocumentMouseMove_(n){this.emitter.emit("move",{altKey:n.altKey,data:this.computePosition_(va(n,this.elem_)),sender:this,shiftKey:n.shiftKey})}onDocumentMouseUp_(n){const l=this.elem_.ownerDocument;l.removeEventListener("mousemove",this.onDocumentMouseMove_),l.removeEventListener("mouseup",this.onDocumentMouseUp_),this.emitter.emit("up",{altKey:n.altKey,data:this.computePosition_(va(n,this.elem_)),sender:this,shiftKey:n.shiftKey})}onTouchStart_(n){n.preventDefault();const l=n.targetTouches.item(0),f=this.elem_.getBoundingClientRect();this.emitter.emit("down",{altKey:n.altKey,data:this.computePosition_(l?{x:l.clientX-f.left,y:l.clientY-f.top}:void 0),sender:this,shiftKey:n.shiftKey}),this.lastTouch_=l}onTouchMove_(n){const l=n.targetTouches.item(0),f=this.elem_.getBoundingClientRect();this.emitter.emit("move",{altKey:n.altKey,data:this.computePosition_(l?{x:l.clientX-f.left,y:l.clientY-f.top}:void 0),sender:this,shiftKey:n.shiftKey}),this.lastTouch_=l}onTouchEnd_(n){var l;const f=(l=n.targetTouches.item(0))!==null&&l!==void 0?l:this.lastTouch_,S=this.elem_.getBoundingClientRect();this.emitter.emit("up",{altKey:n.altKey,data:this.computePosition_(f?{x:f.clientX-S.left,y:f.clientY-S.top}:void 0),sender:this,shiftKey:n.shiftKey})}}function pt(u,n,l,f,S){return f+(u-n)/(l-n)*(S-f)}function Uo(u){return String(u.toFixed(10)).split(".")[1].replace(/0+$/,"").length}function yt(u,n,l){return Math.min(Math.max(u,n),l)}function Ao(u,n){return(u%n+n)%n}const er=P("txt");class _c{constructor(n,l){this.onChange_=this.onChange_.bind(this),this.props_=l.props,this.props_.emitter.on("change",this.onChange_),this.element=n.createElement("div"),this.element.classList.add(er(),er(void 0,"num")),l.arrayPosition&&this.element.classList.add(er(void 0,l.arrayPosition)),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("input");f.classList.add(er("i")),f.type="text",l.viewProps.bindDisabled(f),this.element.appendChild(f),this.inputElement=f,this.onDraggingChange_=this.onDraggingChange_.bind(this),this.dragging_=l.dragging,this.dragging_.emitter.on("change",this.onDraggingChange_),this.element.classList.add(er()),this.inputElement.classList.add(er("i"));const S=n.createElement("div");S.classList.add(er("k")),this.element.appendChild(S),this.knobElement=S;const z=n.createElementNS(fe,"svg");z.classList.add(er("g")),this.knobElement.appendChild(z);const J=n.createElementNS(fe,"path");J.classList.add(er("gb")),z.appendChild(J),this.guideBodyElem_=J;const ue=n.createElementNS(fe,"path");ue.classList.add(er("gh")),z.appendChild(ue),this.guideHeadElem_=ue;const Le=n.createElement("div");Le.classList.add(P("tt")()),this.knobElement.appendChild(Le),this.tooltipElem_=Le,l.value.emitter.on("change",this.onChange_),this.value=l.value,this.refresh()}onDraggingChange_(n){if(n.rawValue===null){this.element.classList.remove(er(void 0,"drg"));return}this.element.classList.add(er(void 0,"drg"));const l=n.rawValue/this.props_.get("draggingScale"),f=l+(l>0?-1:l<0?1:0),S=yt(-f,-4,4);this.guideHeadElem_.setAttributeNS(null,"d",[`M ${f+S},0 L${f},4 L${f+S},8`,`M ${l},-1 L${l},9`].join(" ")),this.guideBodyElem_.setAttributeNS(null,"d",`M 0,4 L${l},4`);const z=this.props_.get("formatter");this.tooltipElem_.textContent=z(this.value.rawValue),this.tooltipElem_.style.left=`${l}px`}refresh(){const n=this.props_.get("formatter");this.inputElement.value=n(this.value.rawValue)}onChange_(){this.refresh()}}class oi{constructor(n,l){var f;this.originRawValue_=0,this.onInputChange_=this.onInputChange_.bind(this),this.onInputKeyDown_=this.onInputKeyDown_.bind(this),this.onInputKeyUp_=this.onInputKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.baseStep_=l.baseStep,this.parser_=l.parser,this.props=l.props,this.sliderProps_=(f=l.sliderProps)!==null&&f!==void 0?f:null,this.value=l.value,this.viewProps=l.viewProps,this.dragging_=j(null),this.view=new _c(n,{arrayPosition:l.arrayPosition,dragging:this.dragging_,props:this.props,value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_),this.view.inputElement.addEventListener("keydown",this.onInputKeyDown_),this.view.inputElement.addEventListener("keyup",this.onInputKeyUp_);const S=new Jr(this.view.knobElement);S.emitter.on("down",this.onPointerDown_),S.emitter.on("move",this.onPointerMove_),S.emitter.on("up",this.onPointerUp_)}constrainValue_(n){var l,f;const S=(l=this.sliderProps_)===null||l===void 0?void 0:l.get("minValue"),z=(f=this.sliderProps_)===null||f===void 0?void 0:f.get("maxValue");let J=n;return S!==void 0&&(J=Math.max(J,S)),z!==void 0&&(J=Math.min(J,z)),J}onInputChange_(n){const l=n.currentTarget.value,f=this.parser_(l);g(f)||(this.value.rawValue=this.constrainValue_(f)),this.view.refresh()}onInputKeyDown_(n){const l=Nt(this.baseStep_,ai(n));l!==0&&this.value.setRawValue(this.constrainValue_(this.value.rawValue+l),{forceEmit:!1,last:!1})}onInputKeyUp_(n){Nt(this.baseStep_,ai(n))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}onPointerDown_(){this.originRawValue_=this.value.rawValue,this.dragging_.rawValue=0}computeDraggingValue_(n){if(!n.point)return null;const l=n.point.x-n.bounds.width/2;return this.constrainValue_(this.originRawValue_+l*this.props.get("draggingScale"))}onPointerMove_(n){const l=this.computeDraggingValue_(n.data);l!==null&&(this.value.setRawValue(l,{forceEmit:!1,last:!1}),this.dragging_.rawValue=this.value.rawValue-this.originRawValue_)}onPointerUp_(n){const l=this.computeDraggingValue_(n.data);l!==null&&(this.value.setRawValue(l,{forceEmit:!0,last:!0}),this.dragging_.rawValue=null)}}const ma=P("sld");class wc{constructor(n,l){this.onChange_=this.onChange_.bind(this),this.props_=l.props,this.props_.emitter.on("change",this.onChange_),this.element=n.createElement("div"),this.element.classList.add(ma()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(ma("t")),l.viewProps.bindTabIndex(f),this.element.appendChild(f),this.trackElement=f;const S=n.createElement("div");S.classList.add(ma("k")),this.trackElement.appendChild(S),this.knobElement=S,l.value.emitter.on("change",this.onChange_),this.value=l.value,this.update_()}update_(){const n=yt(pt(this.value.rawValue,this.props_.get("minValue"),this.props_.get("maxValue"),0,100),0,100);this.knobElement.style.width=`${n}%`}onChange_(){this.update_()}}class yc{constructor(n,l){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDownOrMove_=this.onPointerDownOrMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.baseStep_=l.baseStep,this.value=l.value,this.viewProps=l.viewProps,this.props=l.props,this.view=new wc(n,{props:this.props,value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Jr(this.view.trackElement),this.ptHandler_.emitter.on("down",this.onPointerDownOrMove_),this.ptHandler_.emitter.on("move",this.onPointerDownOrMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.trackElement.addEventListener("keydown",this.onKeyDown_),this.view.trackElement.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(n,l){n.point&&this.value.setRawValue(pt(yt(n.point.x,0,n.bounds.width),0,n.bounds.width,this.props.get("minValue"),this.props.get("maxValue")),l)}onPointerDownOrMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onKeyDown_(n){const l=Nt(this.baseStep_,yr(n));l!==0&&this.value.setRawValue(this.value.rawValue+l,{forceEmit:!1,last:!1})}onKeyUp_(n){Nt(this.baseStep_,yr(n))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const ga=P("sldtxt");class xc{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(ga());const f=n.createElement("div");f.classList.add(ga("s")),this.sliderView_=l.sliderView,f.appendChild(this.sliderView_.element),this.element.appendChild(f);const S=n.createElement("div");S.classList.add(ga("t")),this.textView_=l.textView,S.appendChild(this.textView_.element),this.element.appendChild(S)}}class ba{constructor(n,l){this.value=l.value,this.viewProps=l.viewProps,this.sliderC_=new yc(n,{baseStep:l.baseStep,props:l.sliderProps,value:l.value,viewProps:this.viewProps}),this.textC_=new oi(n,{baseStep:l.baseStep,parser:l.parser,props:l.textProps,sliderProps:l.sliderProps,value:l.value,viewProps:l.viewProps}),this.view=new xc(n,{sliderView:this.sliderC_.view,textView:this.textC_.view})}get sliderController(){return this.sliderC_}get textController(){return this.textC_}}function si(u,n){u.write(n)}function Vi(u){const n=W;if(Array.isArray(u))return n.required.array(n.required.object({text:n.required.string,value:n.required.raw}))(u).value;if(typeof u=="object")return n.required.raw(u).value}function Fo(u){if(u==="inline"||u==="popup")return u}function Fr(u){const n=W;return n.required.object({max:n.optional.number,min:n.optional.number,step:n.optional.number})(u).value}function Lo(u){if(Array.isArray(u))return u;const n=[];return Object.keys(u).forEach(l=>{n.push({text:l,value:u[l]})}),n}function _a(u){return g(u)?null:new Mr(Lo(u))}function Sc(u){const n=u?Wt(u,nr):null;return n?n.step:null}function Bi(u,n){const l=u&&Wt(u,nr);return l?Uo(l.step):Math.max(Uo(n),2)}function Tn(u){const n=Sc(u);return n??1}function Un(u,n){var l;const f=u&&Wt(u,nr),S=Math.abs((l=f?.step)!==null&&l!==void 0?l:n);return S===0?.1:Math.pow(10,Math.floor(Math.log10(S))-1)}const Ni=P("ckb");class Cc{constructor(n,l){this.onValueChange_=this.onValueChange_.bind(this),this.element=n.createElement("div"),this.element.classList.add(Ni()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("label");f.classList.add(Ni("l")),this.element.appendChild(f);const S=n.createElement("input");S.classList.add(Ni("i")),S.type="checkbox",f.appendChild(S),this.inputElement=S,l.viewProps.bindDisabled(this.inputElement);const z=n.createElement("div");z.classList.add(Ni("w")),f.appendChild(z);const J=qe(n,"check");z.appendChild(J),l.value.emitter.on("change",this.onValueChange_),this.value=l.value,this.update_()}update_(){this.inputElement.checked=this.value.rawValue}onValueChange_(){this.update_()}}class kc{constructor(n,l){this.onInputChange_=this.onInputChange_.bind(this),this.value=l.value,this.viewProps=l.viewProps,this.view=new Cc(n,{value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_)}onInputChange_(n){const l=n.currentTarget;this.value.rawValue=l.checked}}function Pc(u){const n=[],l=_a(u.options);return l&&n.push(l),new Pr(n)}const Mc={id:"input-bool",type:"input",accept:(u,n)=>{if(typeof u!="boolean")return null;const l=q(n,{options:W.optional.custom(Vi)});return l?{initialValue:u,params:l}:null},binding:{reader:u=>Bt,constraint:u=>Pc(u.params),writer:u=>si},controller:u=>{const n=u.document,l=u.value,f=u.constraint,S=f&&Wt(f,Mr);return S?new Er(n,{props:new F({options:S.values.value("options")}),value:l,viewProps:u.viewProps}):new kc(n,{value:l,viewProps:u.viewProps})}},Qr=P("col");class Ec{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(Qr()),l.foldable.bindExpandedClass(this.element,Qr(void 0,"expanded")),L(l.foldable,"completed",M(this.element,Qr(void 0,"cpl")));const f=n.createElement("div");f.classList.add(Qr("h")),this.element.appendChild(f);const S=n.createElement("div");S.classList.add(Qr("s")),f.appendChild(S),this.swatchElement=S;const z=n.createElement("div");if(z.classList.add(Qr("t")),f.appendChild(z),this.textElement=z,l.pickerLayout==="inline"){const J=n.createElement("div");J.classList.add(Qr("p")),this.element.appendChild(J),this.pickerElement=J}else this.pickerElement=null}}function Dc(u,n,l){const f=yt(u/255,0,1),S=yt(n/255,0,1),z=yt(l/255,0,1),J=Math.max(f,S,z),ue=Math.min(f,S,z),Le=J-ue;let Oe=0,tt=0;const dt=(ue+J)/2;return Le!==0&&(tt=Le/(1-Math.abs(J+ue-1)),f===J?Oe=(S-z)/Le:S===J?Oe=2+(z-f)/Le:Oe=4+(f-S)/Le,Oe=Oe/6+(Oe<0?1:0)),[Oe*360,tt*100,dt*100]}function Tc(u,n,l){const f=(u%360+360)%360,S=yt(n/100,0,1),z=yt(l/100,0,1),J=(1-Math.abs(2*z-1))*S,ue=J*(1-Math.abs(f/60%2-1)),Le=z-J/2;let Oe,tt,dt;return f>=0&&f<60?[Oe,tt,dt]=[J,ue,0]:f>=60&&f<120?[Oe,tt,dt]=[ue,J,0]:f>=120&&f<180?[Oe,tt,dt]=[0,J,ue]:f>=180&&f<240?[Oe,tt,dt]=[0,ue,J]:f>=240&&f<300?[Oe,tt,dt]=[ue,0,J]:[Oe,tt,dt]=[J,0,ue],[(Oe+Le)*255,(tt+Le)*255,(dt+Le)*255]}function Uc(u,n,l){const f=yt(u/255,0,1),S=yt(n/255,0,1),z=yt(l/255,0,1),J=Math.max(f,S,z),ue=J-Math.min(f,S,z);let Le;ue===0?Le=0:J===f?Le=60*(((S-z)/ue%6+6)%6):J===S?Le=60*((z-f)/ue+2):Le=60*((f-S)/ue+4);const Oe=J===0?0:ue/J,tt=J;return[Le,Oe*100,tt*100]}function Io(u,n,l){const f=Ao(u,360),S=yt(n/100,0,1),z=yt(l/100,0,1),J=z*S,ue=J*(1-Math.abs(f/60%2-1)),Le=z-J;let Oe,tt,dt;return f>=0&&f<60?[Oe,tt,dt]=[J,ue,0]:f>=60&&f<120?[Oe,tt,dt]=[ue,J,0]:f>=120&&f<180?[Oe,tt,dt]=[0,J,ue]:f>=180&&f<240?[Oe,tt,dt]=[0,ue,J]:f>=240&&f<300?[Oe,tt,dt]=[ue,0,J]:[Oe,tt,dt]=[J,0,ue],[(Oe+Le)*255,(tt+Le)*255,(dt+Le)*255]}function Ac(u,n,l){const f=l+n*(100-Math.abs(2*l-100))/200;return[u,f!==0?n*(100-Math.abs(2*l-100))/f:0,l+n*(100-Math.abs(2*l-100))/200]}function Fc(u,n,l){const f=100-Math.abs(l*(200-n)/100-100);return[u,f!==0?n*l/f:0,l*(200-n)/200]}function $r(u){return[u[0],u[1],u[2]]}function Oo(u,n){return[u[0],u[1],u[2],n]}const Lc={hsl:{hsl:(u,n,l)=>[u,n,l],hsv:Ac,rgb:Tc},hsv:{hsl:Fc,hsv:(u,n,l)=>[u,n,l],rgb:Io},rgb:{hsl:Dc,hsv:Uc,rgb:(u,n,l)=>[u,n,l]}};function Gi(u,n){return[n==="float"?1:u==="rgb"?255:360,n==="float"?1:u==="rgb"?255:100,n==="float"?1:u==="rgb"?255:100]}function Ic(u,n){return u===n?n:Ao(u,n)}function Oc(u,n,l){var f;const S=Gi(n,l);return[n==="rgb"?yt(u[0],0,S[0]):Ic(u[0],S[0]),yt(u[1],0,S[1]),yt(u[2],0,S[2]),yt((f=u[3])!==null&&f!==void 0?f:1,0,1)]}function Ro(u,n,l,f){const S=Gi(n,l),z=Gi(n,f);return u.map((J,ue)=>J/S[ue]*z[ue])}function Rc(u,n,l){const f=Ro(u,n.mode,n.type,"int");return Ro(Lc[n.mode][l.mode](...f),l.mode,"int",l.type)}function zi(u,n){return typeof u!="object"||g(u)?!1:n in u&&typeof u[n]=="number"}class Ye{static black(n="int"){return new Ye([0,0,0],"rgb",n)}static fromObject(n,l="int"){const f="a"in n?[n.r,n.g,n.b,n.a]:[n.r,n.g,n.b];return new Ye(f,"rgb",l)}static toRgbaObject(n,l="int"){return n.toRgbaObject(l)}static isRgbColorObject(n){return zi(n,"r")&&zi(n,"g")&&zi(n,"b")}static isRgbaColorObject(n){return this.isRgbColorObject(n)&&zi(n,"a")}static isColorObject(n){return this.isRgbColorObject(n)}static equals(n,l){if(n.mode!==l.mode)return!1;const f=n.comps_,S=l.comps_;for(let z=0;z<f.length;z++)if(f[z]!==S[z])return!1;return!0}constructor(n,l,f="int"){this.mode=l,this.type=f,this.comps_=Oc(n,l,f)}getComponents(n,l="int"){return Oo(Rc($r(this.comps_),{mode:this.mode,type:this.type},{mode:n??this.mode,type:l}),this.comps_[3])}toRgbaObject(n="int"){const l=this.getComponents("rgb",n);return{r:l[0],g:l[1],b:l[2],a:l[3]}}}const Lr=P("colp");class Vc{constructor(n,l){this.alphaViews_=null,this.element=n.createElement("div"),this.element.classList.add(Lr()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(Lr("hsv"));const S=n.createElement("div");S.classList.add(Lr("sv")),this.svPaletteView_=l.svPaletteView,S.appendChild(this.svPaletteView_.element),f.appendChild(S);const z=n.createElement("div");z.classList.add(Lr("h")),this.hPaletteView_=l.hPaletteView,z.appendChild(this.hPaletteView_.element),f.appendChild(z),this.element.appendChild(f);const J=n.createElement("div");if(J.classList.add(Lr("rgb")),this.textView_=l.textView,J.appendChild(this.textView_.element),this.element.appendChild(J),l.alphaViews){this.alphaViews_={palette:l.alphaViews.palette,text:l.alphaViews.text};const ue=n.createElement("div");ue.classList.add(Lr("a"));const Le=n.createElement("div");Le.classList.add(Lr("ap")),Le.appendChild(this.alphaViews_.palette.element),ue.appendChild(Le);const Oe=n.createElement("div");Oe.classList.add(Lr("at")),Oe.appendChild(this.alphaViews_.text.element),ue.appendChild(Oe),this.element.appendChild(ue)}}get allFocusableElements(){const n=[this.svPaletteView_.element,this.hPaletteView_.element,this.textView_.modeSelectElement,...this.textView_.textViews.map(l=>l.inputElement)];return this.alphaViews_&&n.push(this.alphaViews_.palette.element,this.alphaViews_.text.inputElement),n}}function Bc(u){return u==="int"?"int":u==="float"?"float":void 0}function wa(u){const n=W;return q(u,{alpha:n.optional.boolean,color:n.optional.object({alpha:n.optional.boolean,type:n.optional.custom(Bc)}),expanded:n.optional.boolean,picker:n.optional.custom(Fo)})}function en(u){return u?.1:1}function tn(u){var n;return(n=u.color)===null||n===void 0?void 0:n.type}function Nc(u,n){return u.alpha===n.alpha&&u.mode===n.mode&&u.notation===n.notation&&u.type===n.type}function tr(u,n){const l=u.match(/^(.+)%$/);return Math.min(l?parseFloat(l[1])*.01*n:parseFloat(u),n)}const Gc={deg:u=>u,grad:u=>u*360/400,rad:u=>u*360/(2*Math.PI),turn:u=>u*360};function Vo(u){const n=u.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);if(!n)return parseFloat(u);const l=parseFloat(n[1]),f=n[2];return Gc[f](l)}function Bo(u){const n=u.match(/^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!n)return null;const l=[tr(n[1],255),tr(n[2],255),tr(n[3],255)];return isNaN(l[0])||isNaN(l[1])||isNaN(l[2])?null:l}function No(u){return n=>{const l=Bo(n);return l?new Ye(l,"rgb",u):null}}function Go(u){const n=u.match(/^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!n)return null;const l=[tr(n[1],255),tr(n[2],255),tr(n[3],255),tr(n[4],1)];return isNaN(l[0])||isNaN(l[1])||isNaN(l[2])||isNaN(l[3])?null:l}function zo(u){return n=>{const l=Go(n);return l?new Ye(l,"rgb",u):null}}function jo(u){const n=u.match(/^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!n)return null;const l=[Vo(n[1]),tr(n[2],100),tr(n[3],100)];return isNaN(l[0])||isNaN(l[1])||isNaN(l[2])?null:l}function Wo(u){return n=>{const l=jo(n);return l?new Ye(l,"hsl",u):null}}function Ho(u){const n=u.match(/^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!n)return null;const l=[Vo(n[1]),tr(n[2],100),tr(n[3],100),tr(n[4],1)];return isNaN(l[0])||isNaN(l[1])||isNaN(l[2])||isNaN(l[3])?null:l}function Xo(u){return n=>{const l=Ho(n);return l?new Ye(l,"hsl",u):null}}function Ko(u){const n=u.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);if(n)return[parseInt(n[1]+n[1],16),parseInt(n[2]+n[2],16),parseInt(n[3]+n[3],16)];const l=u.match(/^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);return l?[parseInt(l[1],16),parseInt(l[2],16),parseInt(l[3],16)]:null}function zc(u){const n=Ko(u);return n?new Ye(n,"rgb","int"):null}function qo(u){const n=u.match(/^#?([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);if(n)return[parseInt(n[1]+n[1],16),parseInt(n[2]+n[2],16),parseInt(n[3]+n[3],16),pt(parseInt(n[4]+n[4],16),0,255,0,1)];const l=u.match(/^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);return l?[parseInt(l[1],16),parseInt(l[2],16),parseInt(l[3],16),pt(parseInt(l[4],16),0,255,0,1)]:null}function jc(u){const n=qo(u);return n?new Ye(n,"rgb","int"):null}function Yo(u){const n=u.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);if(!n)return null;const l=[parseFloat(n[1]),parseFloat(n[2]),parseFloat(n[3])];return isNaN(l[0])||isNaN(l[1])||isNaN(l[2])?null:l}function Zo(u){return n=>{const l=Yo(n);return l?new Ye(l,"rgb",u):null}}function Jo(u){const n=u.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*a\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);if(!n)return null;const l=[parseFloat(n[1]),parseFloat(n[2]),parseFloat(n[3]),parseFloat(n[4])];return isNaN(l[0])||isNaN(l[1])||isNaN(l[2])||isNaN(l[3])?null:l}function Qo(u){return n=>{const l=Jo(n);return l?new Ye(l,"rgb",u):null}}const Wc=[{parser:Ko,result:{alpha:!1,mode:"rgb",notation:"hex"}},{parser:qo,result:{alpha:!0,mode:"rgb",notation:"hex"}},{parser:Bo,result:{alpha:!1,mode:"rgb",notation:"func"}},{parser:Go,result:{alpha:!0,mode:"rgb",notation:"func"}},{parser:jo,result:{alpha:!1,mode:"hsl",notation:"func"}},{parser:Ho,result:{alpha:!0,mode:"hsl",notation:"func"}},{parser:Yo,result:{alpha:!1,mode:"rgb",notation:"object"}},{parser:Jo,result:{alpha:!0,mode:"rgb",notation:"object"}}];function Hc(u){return Wc.reduce((n,{parser:l,result:f})=>n||(l(u)?f:null),null)}function ya(u,n="int"){const l=Hc(u);return l?l.notation==="hex"&&n!=="float"?Object.assign(Object.assign({},l),{type:"int"}):l.notation==="func"?Object.assign(Object.assign({},l),{type:n}):null:null}const $o={int:[zc,jc,No("int"),zo("int"),Wo("int"),Xo("int"),Zo("int"),Qo("int")],float:[No("float"),zo("float"),Wo("float"),Xo("float"),Zo("float"),Qo("float")]};function Xc(u){const n=$o[u];return l=>{if(typeof l!="string")return Ye.black(u);const f=n.reduce((S,z)=>S||z(l),null);return f??Ye.black(u)}}function xa(u){const n=$o[u];return l=>n.reduce((f,S)=>f||S(l),null)}function es(u){const n=yt(Math.floor(u),0,255).toString(16);return n.length===1?`0${n}`:n}function ts(u,n="#"){return`${n}${$r(u.getComponents("rgb")).map(es).join("")}`}function Sa(u,n="#"){const l=u.getComponents("rgb");return`${n}${[l[0],l[1],l[2],l[3]*255].map(es).join("")}`}function rs(u,n){const l=Ut(n==="float"?2:0);return`rgb(${$r(u.getComponents("rgb",n)).map(f=>l(f)).join(", ")})`}function Kc(u){return n=>rs(n,u)}function ji(u,n){const l=Ut(2),f=Ut(n==="float"?2:0);return`rgba(${u.getComponents("rgb",n).map((S,z)=>(z===3?l:f)(S)).join(", ")})`}function qc(u){return n=>ji(n,u)}function Yc(u){const n=[Ut(0),Ri,Ri];return`hsl(${$r(u.getComponents("hsl")).map((l,f)=>n[f](l)).join(", ")})`}function Zc(u){const n=[Ut(0),Ri,Ri,Ut(2)];return`hsla(${u.getComponents("hsl").map((l,f)=>n[f](l)).join(", ")})`}function ns(u,n){const l=Ut(n==="float"?2:0),f=["r","g","b"];return`{${$r(u.getComponents("rgb",n)).map((S,z)=>`${f[z]}: ${l(S)}`).join(", ")}}`}function Jc(u){return n=>ns(n,u)}function is(u,n){const l=Ut(2),f=Ut(n==="float"?2:0),S=["r","g","b","a"];return`{${u.getComponents("rgb",n).map((z,J)=>{const ue=J===3?l:f;return`${S[J]}: ${ue(z)}`}).join(", ")}}`}function Qc(u){return n=>is(n,u)}const $c=[{format:{alpha:!1,mode:"rgb",notation:"hex",type:"int"},stringifier:ts},{format:{alpha:!0,mode:"rgb",notation:"hex",type:"int"},stringifier:Sa},{format:{alpha:!1,mode:"hsl",notation:"func",type:"int"},stringifier:Yc},{format:{alpha:!0,mode:"hsl",notation:"func",type:"int"},stringifier:Zc},...["int","float"].reduce((u,n)=>[...u,{format:{alpha:!1,mode:"rgb",notation:"func",type:n},stringifier:Kc(n)},{format:{alpha:!0,mode:"rgb",notation:"func",type:n},stringifier:qc(n)},{format:{alpha:!1,mode:"rgb",notation:"object",type:n},stringifier:Jc(n)},{format:{alpha:!0,mode:"rgb",notation:"object",type:n},stringifier:Qc(n)}],[])];function Ca(u){return $c.reduce((n,l)=>n||(Nc(l.format,u)?l.stringifier:null),null)}const li=P("apl");class eu{constructor(n,l){this.onValueChange_=this.onValueChange_.bind(this),this.value=l.value,this.value.emitter.on("change",this.onValueChange_),this.element=n.createElement("div"),this.element.classList.add(li()),l.viewProps.bindClassModifiers(this.element),l.viewProps.bindTabIndex(this.element);const f=n.createElement("div");f.classList.add(li("b")),this.element.appendChild(f);const S=n.createElement("div");S.classList.add(li("c")),f.appendChild(S),this.colorElem_=S;const z=n.createElement("div");z.classList.add(li("m")),this.element.appendChild(z),this.markerElem_=z;const J=n.createElement("div");J.classList.add(li("p")),this.markerElem_.appendChild(J),this.previewElem_=J,this.update_()}update_(){const n=this.value.rawValue,l=n.getComponents("rgb"),f=new Ye([l[0],l[1],l[2],0],"rgb"),S=new Ye([l[0],l[1],l[2],255],"rgb"),z=["to right",ji(f),ji(S)];this.colorElem_.style.background=`linear-gradient(${z.join(",")})`,this.previewElem_.style.backgroundColor=ji(n);const J=pt(l[3],0,1,0,100);this.markerElem_.style.left=`${J}%`}onValueChange_(){this.update_()}}class tu{constructor(n,l){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=l.value,this.viewProps=l.viewProps,this.view=new eu(n,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Jr(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(n,l){if(!n.point)return;const f=n.point.x/n.bounds.width,[S,z,J]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Ye([S,z,J,f],"hsv"),l)}onPointerDown_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onKeyDown_(n){const l=Nt(en(!0),yr(n));if(l===0)return;const[f,S,z,J]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Ye([f,S,z,J+l],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(n){Nt(en(!0),yr(n))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const An=P("coltxt");function ru(u){const n=u.createElement("select");return n.appendChild([{text:"RGB",value:"rgb"},{text:"HSL",value:"hsl"},{text:"HSV",value:"hsv"}].reduce((l,f)=>{const S=u.createElement("option");return S.textContent=f.text,S.value=f.value,l.appendChild(S),l},u.createDocumentFragment())),n}class nu{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(An()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(An("m")),this.modeElem_=ru(n),this.modeElem_.classList.add(An("ms")),f.appendChild(this.modeSelectElement),l.viewProps.bindDisabled(this.modeElem_);const S=n.createElement("div");S.classList.add(An("mm")),S.appendChild(qe(n,"dropdown")),f.appendChild(S),this.element.appendChild(f);const z=n.createElement("div");z.classList.add(An("w")),this.element.appendChild(z),this.textsElem_=z,this.textViews_=l.textViews,this.applyTextViews_(),A(l.colorMode,J=>{this.modeElem_.value=J})}get modeSelectElement(){return this.modeElem_}get textViews(){return this.textViews_}set textViews(n){this.textViews_=n,this.applyTextViews_()}applyTextViews_(){Ce(this.textsElem_);const n=this.element.ownerDocument;this.textViews_.forEach(l=>{const f=n.createElement("div");f.classList.add(An("c")),f.appendChild(l.element),this.textsElem_.appendChild(f)})}}function iu(u){return Ut(u==="float"?2:0)}function au(u,n,l){const f=Gi(u,n)[l];return new $t({min:0,max:f})}function ka(u,n,l){return new oi(u,{arrayPosition:l===0?"fst":l===2?"lst":"mid",baseStep:en(!1),parser:n.parser,props:F.fromObject({draggingScale:n.colorType==="float"?.01:1,formatter:iu(n.colorType)}),value:j(0,{constraint:au(n.colorMode,n.colorType,l)}),viewProps:n.viewProps})}class ou{constructor(n,l){this.onModeSelectChange_=this.onModeSelectChange_.bind(this),this.colorType_=l.colorType,this.parser_=l.parser,this.value=l.value,this.viewProps=l.viewProps,this.colorMode=j(this.value.rawValue.mode),this.ccs_=this.createComponentControllers_(n),this.view=new nu(n,{colorMode:this.colorMode,textViews:[this.ccs_[0].view,this.ccs_[1].view,this.ccs_[2].view],viewProps:this.viewProps}),this.view.modeSelectElement.addEventListener("change",this.onModeSelectChange_)}createComponentControllers_(n){const l={colorMode:this.colorMode.rawValue,colorType:this.colorType_,parser:this.parser_,viewProps:this.viewProps},f=[ka(n,l,0),ka(n,l,1),ka(n,l,2)];return f.forEach((S,z)=>{ii({primary:this.value,secondary:S.value,forward:J=>J.rawValue.getComponents(this.colorMode.rawValue,this.colorType_)[z],backward:(J,ue)=>{const Le=this.colorMode.rawValue,Oe=J.rawValue.getComponents(Le,this.colorType_);return Oe[z]=ue.rawValue,new Ye(Oo($r(Oe),Oe[3]),Le,this.colorType_)}})}),f}onModeSelectChange_(n){const l=n.currentTarget;this.colorMode.rawValue=l.value,this.ccs_=this.createComponentControllers_(this.view.element.ownerDocument),this.view.textViews=[this.ccs_[0].view,this.ccs_[1].view,this.ccs_[2].view]}}const Pa=P("hpl");class su{constructor(n,l){this.onValueChange_=this.onValueChange_.bind(this),this.value=l.value,this.value.emitter.on("change",this.onValueChange_),this.element=n.createElement("div"),this.element.classList.add(Pa()),l.viewProps.bindClassModifiers(this.element),l.viewProps.bindTabIndex(this.element);const f=n.createElement("div");f.classList.add(Pa("c")),this.element.appendChild(f);const S=n.createElement("div");S.classList.add(Pa("m")),this.element.appendChild(S),this.markerElem_=S,this.update_()}update_(){const[n]=this.value.rawValue.getComponents("hsv");this.markerElem_.style.backgroundColor=rs(new Ye([n,100,100],"hsv"));const l=pt(n,0,360,0,100);this.markerElem_.style.left=`${l}%`}onValueChange_(){this.update_()}}class lu{constructor(n,l){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=l.value,this.viewProps=l.viewProps,this.view=new su(n,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Jr(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(n,l){if(!n.point)return;const f=pt(yt(n.point.x,0,n.bounds.width),0,n.bounds.width,0,360),[,S,z,J]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Ye([f,S,z,J],"hsv"),l)}onPointerDown_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onKeyDown_(n){const l=Nt(en(!1),yr(n));if(l===0)return;const[f,S,z,J]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Ye([f+l,S,z,J],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(n){Nt(en(!1),yr(n))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const Ma=P("svp"),as=64;class cu{constructor(n,l){this.onValueChange_=this.onValueChange_.bind(this),this.value=l.value,this.value.emitter.on("change",this.onValueChange_),this.element=n.createElement("div"),this.element.classList.add(Ma()),l.viewProps.bindClassModifiers(this.element),l.viewProps.bindTabIndex(this.element);const f=n.createElement("canvas");f.height=as,f.width=as,f.classList.add(Ma("c")),this.element.appendChild(f),this.canvasElement=f;const S=n.createElement("div");S.classList.add(Ma("m")),this.element.appendChild(S),this.markerElem_=S,this.update_()}update_(){const n=be(this.canvasElement);if(!n)return;const l=this.value.rawValue.getComponents("hsv"),f=this.canvasElement.width,S=this.canvasElement.height,z=n.getImageData(0,0,f,S),J=z.data;for(let Oe=0;Oe<S;Oe++)for(let tt=0;tt<f;tt++){const dt=pt(tt,0,f,0,100),rn=pt(Oe,0,S,100,0),nn=Io(l[0],dt,rn),On=(Oe*f+tt)*4;J[On]=nn[0],J[On+1]=nn[1],J[On+2]=nn[2],J[On+3]=255}n.putImageData(z,0,0);const ue=pt(l[1],0,100,0,100);this.markerElem_.style.left=`${ue}%`;const Le=pt(l[2],0,100,100,0);this.markerElem_.style.top=`${Le}%`}onValueChange_(){this.update_()}}class uu{constructor(n,l){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=l.value,this.viewProps=l.viewProps,this.view=new cu(n,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Jr(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(n,l){if(!n.point)return;const f=pt(n.point.x,0,n.bounds.width,0,100),S=pt(n.point.y,0,n.bounds.height,100,0),[z,,,J]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new Ye([z,f,S,J],"hsv"),l)}onPointerDown_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onKeyDown_(n){To(n.key)&&n.preventDefault();const[l,f,S,z]=this.value.rawValue.getComponents("hsv"),J=en(!1),ue=Nt(J,yr(n)),Le=Nt(J,ai(n));ue===0&&Le===0||this.value.setRawValue(new Ye([l,f+ue,S+Le,z],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(n){const l=en(!1),f=Nt(l,yr(n)),S=Nt(l,ai(n));f===0&&S===0||this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}class du{constructor(n,l){this.value=l.value,this.viewProps=l.viewProps,this.hPaletteC_=new lu(n,{value:this.value,viewProps:this.viewProps}),this.svPaletteC_=new uu(n,{value:this.value,viewProps:this.viewProps}),this.alphaIcs_=l.supportsAlpha?{palette:new tu(n,{value:this.value,viewProps:this.viewProps}),text:new oi(n,{parser:wr,baseStep:.1,props:F.fromObject({draggingScale:.01,formatter:Ut(2)}),value:j(0,{constraint:new $t({min:0,max:1})}),viewProps:this.viewProps})}:null,this.alphaIcs_&&ii({primary:this.value,secondary:this.alphaIcs_.text.value,forward:f=>f.rawValue.getComponents()[3],backward:(f,S)=>{const z=f.rawValue.getComponents();return z[3]=S.rawValue,new Ye(z,f.rawValue.mode)}}),this.textC_=new ou(n,{colorType:l.colorType,parser:wr,value:this.value,viewProps:this.viewProps}),this.view=new Vc(n,{alphaViews:this.alphaIcs_?{palette:this.alphaIcs_.palette.view,text:this.alphaIcs_.text.view}:null,hPaletteView:this.hPaletteC_.view,supportsAlpha:l.supportsAlpha,svPaletteView:this.svPaletteC_.view,textView:this.textC_.view,viewProps:this.viewProps})}get textController(){return this.textC_}}const Ea=P("colsw");class hu{constructor(n,l){this.onValueChange_=this.onValueChange_.bind(this),l.value.emitter.on("change",this.onValueChange_),this.value=l.value,this.element=n.createElement("div"),this.element.classList.add(Ea()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(Ea("sw")),this.element.appendChild(f),this.swatchElem_=f;const S=n.createElement("button");S.classList.add(Ea("b")),l.viewProps.bindDisabled(S),this.element.appendChild(S),this.buttonElement=S,this.update_()}update_(){const n=this.value.rawValue;this.swatchElem_.style.backgroundColor=Sa(n)}onValueChange_(){this.update_()}}class fu{constructor(n,l){this.value=l.value,this.viewProps=l.viewProps,this.view=new hu(n,{value:this.value,viewProps:this.viewProps})}}class Da{constructor(n,l){this.onButtonBlur_=this.onButtonBlur_.bind(this),this.onButtonClick_=this.onButtonClick_.bind(this),this.onPopupChildBlur_=this.onPopupChildBlur_.bind(this),this.onPopupChildKeydown_=this.onPopupChildKeydown_.bind(this),this.value=l.value,this.viewProps=l.viewProps,this.foldable_=Ge.create(l.expanded),this.swatchC_=new fu(n,{value:this.value,viewProps:this.viewProps});const f=this.swatchC_.view.buttonElement;f.addEventListener("blur",this.onButtonBlur_),f.addEventListener("click",this.onButtonClick_),this.textC_=new Tr(n,{parser:l.parser,props:F.fromObject({formatter:l.formatter}),value:this.value,viewProps:this.viewProps}),this.view=new Ec(n,{foldable:this.foldable_,pickerLayout:l.pickerLayout}),this.view.swatchElement.appendChild(this.swatchC_.view.element),this.view.textElement.appendChild(this.textC_.view.element),this.popC_=l.pickerLayout==="popup"?new kn(n,{viewProps:this.viewProps}):null;const S=new du(n,{colorType:l.colorType,supportsAlpha:l.supportsAlpha,value:this.value,viewProps:this.viewProps});S.view.allFocusableElements.forEach(z=>{z.addEventListener("blur",this.onPopupChildBlur_),z.addEventListener("keydown",this.onPopupChildKeydown_)}),this.pickerC_=S,this.popC_?(this.view.element.appendChild(this.popC_.view.element),this.popC_.view.element.appendChild(S.view.element),ii({primary:this.foldable_.value("expanded"),secondary:this.popC_.shows,forward:z=>z.rawValue,backward:(z,J)=>J.rawValue})):this.view.pickerElement&&(this.view.pickerElement.appendChild(this.pickerC_.view.element),et(this.foldable_,this.view.pickerElement))}get textController(){return this.textC_}onButtonBlur_(n){if(!this.popC_)return;const l=this.view.element,f=n.relatedTarget;(!f||!l.contains(f))&&(this.popC_.shows.rawValue=!1)}onButtonClick_(){this.foldable_.set("expanded",!this.foldable_.get("expanded")),this.foldable_.get("expanded")&&this.pickerC_.view.allFocusableElements[0].focus()}onPopupChildBlur_(n){if(!this.popC_)return;const l=this.popC_.view.element,f=Be(n);f&&l.contains(f)||f&&f===this.swatchC_.view.buttonElement&&!Ue(l.ownerDocument)||(this.popC_.shows.rawValue=!1)}onPopupChildKeydown_(n){this.popC_?n.key==="Escape"&&(this.popC_.shows.rawValue=!1):this.view.pickerElement&&n.key==="Escape"&&this.swatchC_.view.buttonElement.focus()}}function pu(u,n){return Ye.isColorObject(u)?Ye.fromObject(u,n):Ye.black(n)}function vu(u){return $r(u.getComponents("rgb")).reduce((n,l)=>n<<8|Math.floor(l)&255,0)}function mu(u){return u.getComponents("rgb").reduce((n,l,f)=>{const S=Math.floor(f===3?l*255:l)&255;return n<<8|S},0)>>>0}function gu(u){return new Ye([u>>16&255,u>>8&255,u&255],"rgb")}function bu(u){return new Ye([u>>24&255,u>>16&255,u>>8&255,pt(u&255,0,255,0,1)],"rgb")}function _u(u){return typeof u!="number"?Ye.black():gu(u)}function wu(u){return typeof u!="number"?Ye.black():bu(u)}function yu(u){const n=Ca(u);return n?(l,f)=>{si(l,n(f))}:null}function xu(u){const n=u?mu:vu;return(l,f)=>{si(l,n(f))}}function Su(u,n,l){const f=n.toRgbaObject(l);u.writeProperty("r",f.r),u.writeProperty("g",f.g),u.writeProperty("b",f.b),u.writeProperty("a",f.a)}function Cu(u,n,l){const f=n.toRgbaObject(l);u.writeProperty("r",f.r),u.writeProperty("g",f.g),u.writeProperty("b",f.b)}function ku(u,n){return(l,f)=>{u?Su(l,f,n):Cu(l,f,n)}}function Ta(u){var n;return!!(u?.alpha||!((n=u?.color)===null||n===void 0)&&n.alpha)}function Pu(u){return u?n=>Sa(n,"0x"):n=>ts(n,"0x")}function Mu(u){return"color"in u||"view"in u&&u.view==="color"}const Eu={id:"input-color-number",type:"input",accept:(u,n)=>{if(typeof u!="number"||!Mu(n))return null;const l=wa(n);return l?{initialValue:u,params:l}:null},binding:{reader:u=>Ta(u.params)?wu:_u,equals:Ye.equals,writer:u=>xu(Ta(u.params))},controller:u=>{const n=Ta(u.params),l="expanded"in u.params?u.params.expanded:void 0,f="picker"in u.params?u.params.picker:void 0;return new Da(u.document,{colorType:"int",expanded:l??!1,formatter:Pu(n),parser:xa("int"),pickerLayout:f??"popup",supportsAlpha:n,value:u.value,viewProps:u.viewProps})}};function Du(u){return Ye.isRgbaColorObject(u)}function Tu(u){return n=>pu(n,u)}function Uu(u,n){return l=>u?is(l,n):ns(l,n)}const Au={id:"input-color-object",type:"input",accept:(u,n)=>{if(!Ye.isColorObject(u))return null;const l=wa(n);return l?{initialValue:u,params:l}:null},binding:{reader:u=>Tu(tn(u.params)),equals:Ye.equals,writer:u=>ku(Du(u.initialValue),tn(u.params))},controller:u=>{var n;const l=Ye.isRgbaColorObject(u.initialValue),f="expanded"in u.params?u.params.expanded:void 0,S="picker"in u.params?u.params.picker:void 0,z=(n=tn(u.params))!==null&&n!==void 0?n:"int";return new Da(u.document,{colorType:z,expanded:f??!1,formatter:Uu(l,z),parser:xa(z),pickerLayout:S??"popup",supportsAlpha:l,value:u.value,viewProps:u.viewProps})}},Fu={id:"input-color-string",type:"input",accept:(u,n)=>{if(typeof u!="string"||"view"in n&&n.view==="text")return null;const l=ya(u,tn(n));if(!l||!Ca(l))return null;const f=wa(n);return f?{initialValue:u,params:f}:null},binding:{reader:u=>{var n;return Xc((n=tn(u.params))!==null&&n!==void 0?n:"int")},equals:Ye.equals,writer:u=>{const n=ya(u.initialValue,tn(u.params));if(!n)throw x.shouldNeverHappen();const l=yu(n);if(!l)throw x.notBindable();return l}},controller:u=>{const n=ya(u.initialValue,tn(u.params));if(!n)throw x.shouldNeverHappen();const l=Ca(n);if(!l)throw x.shouldNeverHappen();const f="expanded"in u.params?u.params.expanded:void 0,S="picker"in u.params?u.params.picker:void 0;return new Da(u.document,{colorType:n.type,expanded:f??!1,formatter:l,parser:xa(n.type),pickerLayout:S??"popup",supportsAlpha:n.alpha,value:u.value,viewProps:u.viewProps})}};class Ir{constructor(n){this.components=n.components,this.asm_=n.assembly}constrain(n){const l=this.asm_.toComponents(n).map((f,S)=>{var z,J;return(J=(z=this.components[S])===null||z===void 0?void 0:z.constrain(f))!==null&&J!==void 0?J:f});return this.asm_.fromComponents(l)}}const os=P("pndtxt");class Lu{constructor(n,l){this.textViews=l.textViews,this.element=n.createElement("div"),this.element.classList.add(os()),this.textViews.forEach(f=>{const S=n.createElement("div");S.classList.add(os("a")),S.appendChild(f.element),this.element.appendChild(S)})}}function Iu(u,n,l){return new oi(u,{arrayPosition:l===0?"fst":l===n.axes.length-1?"lst":"mid",baseStep:n.axes[l].baseStep,parser:n.parser,props:n.axes[l].textProps,value:j(0,{constraint:n.axes[l].constraint}),viewProps:n.viewProps})}class Ua{constructor(n,l){this.value=l.value,this.viewProps=l.viewProps,this.acs_=l.axes.map((f,S)=>Iu(n,l,S)),this.acs_.forEach((f,S)=>{ii({primary:this.value,secondary:f.value,forward:z=>l.assembly.toComponents(z.rawValue)[S],backward:(z,J)=>{const ue=l.assembly.toComponents(z.rawValue);return ue[S]=J.rawValue,l.assembly.fromComponents(ue)}})}),this.view=new Lu(n,{textViews:this.acs_.map(f=>f.view)})}}function ss(u,n){return"step"in u&&!g(u.step)?new nr(u.step,n):null}function ls(u){return!g(u.max)&&!g(u.min)?new $t({max:u.max,min:u.min}):!g(u.max)||!g(u.min)?new Kr({max:u.max,min:u.min}):null}function Ou(u){const n=Wt(u,$t);if(n)return[n.values.get("min"),n.values.get("max")];const l=Wt(u,Kr);return l?[l.minValue,l.maxValue]:[void 0,void 0]}function Ru(u,n){const l=[],f=ss(u,n);f&&l.push(f);const S=ls(u);S&&l.push(S);const z=_a(u.options);return z&&l.push(z),new Pr(l)}const Vu={id:"input-number",type:"input",accept:(u,n)=>{if(typeof u!="number")return null;const l=W,f=q(n,{format:l.optional.function,max:l.optional.number,min:l.optional.number,options:l.optional.custom(Vi),step:l.optional.number});return f?{initialValue:u,params:f}:null},binding:{reader:u=>Eo,constraint:u=>Ru(u.params,u.initialValue),writer:u=>si},controller:u=>{var n;const l=u.value,f=u.constraint,S=f&&Wt(f,Mr);if(S)return new Er(u.document,{props:new F({options:S.values.value("options")}),value:l,viewProps:u.viewProps});const z=(n="format"in u.params?u.params.format:void 0)!==null&&n!==void 0?n:Ut(Bi(f,l.rawValue)),J=f&&Wt(f,$t);return J?new ba(u.document,{baseStep:Tn(f),parser:wr,sliderProps:new F({maxValue:J.values.value("max"),minValue:J.values.value("min")}),textProps:F.fromObject({draggingScale:Un(f,l.rawValue),formatter:z}),value:l,viewProps:u.viewProps}):new oi(u.document,{baseStep:Tn(f),parser:wr,props:F.fromObject({draggingScale:Un(f,l.rawValue),formatter:z}),value:l,viewProps:u.viewProps})}};class Or{constructor(n=0,l=0){this.x=n,this.y=l}getComponents(){return[this.x,this.y]}static isObject(n){if(g(n))return!1;const l=n.x,f=n.y;return!(typeof l!="number"||typeof f!="number")}static equals(n,l){return n.x===l.x&&n.y===l.y}toObject(){return{x:this.x,y:this.y}}}const cs={toComponents:u=>u.getComponents(),fromComponents:u=>new Or(...u)},Fn=P("p2d");class Bu{constructor(n,l){this.element=n.createElement("div"),this.element.classList.add(Fn()),l.viewProps.bindClassModifiers(this.element),A(l.expanded,M(this.element,Fn(void 0,"expanded")));const f=n.createElement("div");f.classList.add(Fn("h")),this.element.appendChild(f);const S=n.createElement("button");S.classList.add(Fn("b")),S.appendChild(qe(n,"p2dpad")),l.viewProps.bindDisabled(S),f.appendChild(S),this.buttonElement=S;const z=n.createElement("div");if(z.classList.add(Fn("t")),f.appendChild(z),this.textElement=z,l.pickerLayout==="inline"){const J=n.createElement("div");J.classList.add(Fn("p")),this.element.appendChild(J),this.pickerElement=J}else this.pickerElement=null}}const Rr=P("p2dp");class Nu{constructor(n,l){this.onFoldableChange_=this.onFoldableChange_.bind(this),this.onValueChange_=this.onValueChange_.bind(this),this.invertsY_=l.invertsY,this.maxValue_=l.maxValue,this.element=n.createElement("div"),this.element.classList.add(Rr()),l.layout==="popup"&&this.element.classList.add(Rr(void 0,"p")),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(Rr("p")),l.viewProps.bindTabIndex(f),this.element.appendChild(f),this.padElement=f;const S=n.createElementNS(fe,"svg");S.classList.add(Rr("g")),this.padElement.appendChild(S),this.svgElem_=S;const z=n.createElementNS(fe,"line");z.classList.add(Rr("ax")),z.setAttributeNS(null,"x1","0"),z.setAttributeNS(null,"y1","50%"),z.setAttributeNS(null,"x2","100%"),z.setAttributeNS(null,"y2","50%"),this.svgElem_.appendChild(z);const J=n.createElementNS(fe,"line");J.classList.add(Rr("ax")),J.setAttributeNS(null,"x1","50%"),J.setAttributeNS(null,"y1","0"),J.setAttributeNS(null,"x2","50%"),J.setAttributeNS(null,"y2","100%"),this.svgElem_.appendChild(J);const ue=n.createElementNS(fe,"line");ue.classList.add(Rr("l")),ue.setAttributeNS(null,"x1","50%"),ue.setAttributeNS(null,"y1","50%"),this.svgElem_.appendChild(ue),this.lineElem_=ue;const Le=n.createElement("div");Le.classList.add(Rr("m")),this.padElement.appendChild(Le),this.markerElem_=Le,l.value.emitter.on("change",this.onValueChange_),this.value=l.value,this.update_()}get allFocusableElements(){return[this.padElement]}update_(){const[n,l]=this.value.rawValue.getComponents(),f=this.maxValue_,S=pt(n,-f,+f,0,100),z=pt(l,-f,+f,0,100),J=this.invertsY_?100-z:z;this.lineElem_.setAttributeNS(null,"x2",`${S}%`),this.lineElem_.setAttributeNS(null,"y2",`${J}%`),this.markerElem_.style.left=`${S}%`,this.markerElem_.style.top=`${J}%`}onValueChange_(){this.update_()}onFoldableChange_(){this.update_()}}function us(u,n,l){return[Nt(n[0],yr(u)),Nt(n[1],ai(u))*(l?1:-1)]}class Gu{constructor(n,l){this.onPadKeyDown_=this.onPadKeyDown_.bind(this),this.onPadKeyUp_=this.onPadKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=l.value,this.viewProps=l.viewProps,this.baseSteps_=l.baseSteps,this.maxValue_=l.maxValue,this.invertsY_=l.invertsY,this.view=new Nu(n,{invertsY:this.invertsY_,layout:l.layout,maxValue:this.maxValue_,value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Jr(this.view.padElement),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.padElement.addEventListener("keydown",this.onPadKeyDown_),this.view.padElement.addEventListener("keyup",this.onPadKeyUp_)}handlePointerEvent_(n,l){if(!n.point)return;const f=this.maxValue_,S=pt(n.point.x,0,n.bounds.width,-f,+f),z=pt(this.invertsY_?n.bounds.height-n.point.y:n.point.y,0,n.bounds.height,-f,+f);this.value.setRawValue(new Or(S,z),l)}onPointerDown_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onPadKeyDown_(n){To(n.key)&&n.preventDefault();const[l,f]=us(n,this.baseSteps_,this.invertsY_);l===0&&f===0||this.value.setRawValue(new Or(this.value.rawValue.x+l,this.value.rawValue.y+f),{forceEmit:!1,last:!1})}onPadKeyUp_(n){const[l,f]=us(n,this.baseSteps_,this.invertsY_);l===0&&f===0||this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}class zu{constructor(n,l){var f,S;this.onPopupChildBlur_=this.onPopupChildBlur_.bind(this),this.onPopupChildKeydown_=this.onPopupChildKeydown_.bind(this),this.onPadButtonBlur_=this.onPadButtonBlur_.bind(this),this.onPadButtonClick_=this.onPadButtonClick_.bind(this),this.value=l.value,this.viewProps=l.viewProps,this.foldable_=Ge.create(l.expanded),this.popC_=l.pickerLayout==="popup"?new kn(n,{viewProps:this.viewProps}):null;const z=new Gu(n,{baseSteps:[l.axes[0].baseStep,l.axes[1].baseStep],invertsY:l.invertsY,layout:l.pickerLayout,maxValue:l.maxValue,value:this.value,viewProps:this.viewProps});z.view.allFocusableElements.forEach(J=>{J.addEventListener("blur",this.onPopupChildBlur_),J.addEventListener("keydown",this.onPopupChildKeydown_)}),this.pickerC_=z,this.textC_=new Ua(n,{assembly:cs,axes:l.axes,parser:l.parser,value:this.value,viewProps:this.viewProps}),this.view=new Bu(n,{expanded:this.foldable_.value("expanded"),pickerLayout:l.pickerLayout,viewProps:this.viewProps}),this.view.textElement.appendChild(this.textC_.view.element),(f=this.view.buttonElement)===null||f===void 0||f.addEventListener("blur",this.onPadButtonBlur_),(S=this.view.buttonElement)===null||S===void 0||S.addEventListener("click",this.onPadButtonClick_),this.popC_?(this.view.element.appendChild(this.popC_.view.element),this.popC_.view.element.appendChild(this.pickerC_.view.element),ii({primary:this.foldable_.value("expanded"),secondary:this.popC_.shows,forward:J=>J.rawValue,backward:(J,ue)=>ue.rawValue})):this.view.pickerElement&&(this.view.pickerElement.appendChild(this.pickerC_.view.element),et(this.foldable_,this.view.pickerElement))}onPadButtonBlur_(n){if(!this.popC_)return;const l=this.view.element,f=n.relatedTarget;(!f||!l.contains(f))&&(this.popC_.shows.rawValue=!1)}onPadButtonClick_(){this.foldable_.set("expanded",!this.foldable_.get("expanded")),this.foldable_.get("expanded")&&this.pickerC_.view.allFocusableElements[0].focus()}onPopupChildBlur_(n){if(!this.popC_)return;const l=this.popC_.view.element,f=Be(n);f&&l.contains(f)||f&&f===this.view.buttonElement&&!Ue(l.ownerDocument)||(this.popC_.shows.rawValue=!1)}onPopupChildKeydown_(n){this.popC_?n.key==="Escape"&&(this.popC_.shows.rawValue=!1):this.view.pickerElement&&n.key==="Escape"&&this.view.buttonElement.focus()}}class Ln{constructor(n=0,l=0,f=0){this.x=n,this.y=l,this.z=f}getComponents(){return[this.x,this.y,this.z]}static isObject(n){if(g(n))return!1;const l=n.x,f=n.y,S=n.z;return!(typeof l!="number"||typeof f!="number"||typeof S!="number")}static equals(n,l){return n.x===l.x&&n.y===l.y&&n.z===l.z}toObject(){return{x:this.x,y:this.y,z:this.z}}}const ds={toComponents:u=>u.getComponents(),fromComponents:u=>new Ln(...u)};function ju(u){return Ln.isObject(u)?new Ln(u.x,u.y,u.z):new Ln}function Wu(u,n){u.writeProperty("x",n.x),u.writeProperty("y",n.y),u.writeProperty("z",n.z)}function Hu(u,n){return new Ir({assembly:ds,components:[xr("x"in u?u.x:void 0,n.x),xr("y"in u?u.y:void 0,n.y),xr("z"in u?u.z:void 0,n.z)]})}function Aa(u,n){return{baseStep:Tn(n),constraint:n,textProps:F.fromObject({draggingScale:Un(n,u),formatter:Ut(Bi(n,u))})}}const Xu={id:"input-point3d",type:"input",accept:(u,n)=>{if(!Ln.isObject(u))return null;const l=W,f=q(n,{x:l.optional.custom(Fr),y:l.optional.custom(Fr),z:l.optional.custom(Fr)});return f?{initialValue:u,params:f}:null},binding:{reader:u=>ju,constraint:u=>Hu(u.params,u.initialValue),equals:Ln.equals,writer:u=>Wu},controller:u=>{const n=u.value,l=u.constraint;if(!(l instanceof Ir))throw x.shouldNeverHappen();return new Ua(u.document,{assembly:ds,axes:[Aa(n.rawValue.x,l.components[0]),Aa(n.rawValue.y,l.components[1]),Aa(n.rawValue.z,l.components[2])],parser:wr,value:n,viewProps:u.viewProps})}};class In{constructor(n=0,l=0,f=0,S=0){this.x=n,this.y=l,this.z=f,this.w=S}getComponents(){return[this.x,this.y,this.z,this.w]}static isObject(n){if(g(n))return!1;const l=n.x,f=n.y,S=n.z,z=n.w;return!(typeof l!="number"||typeof f!="number"||typeof S!="number"||typeof z!="number")}static equals(n,l){return n.x===l.x&&n.y===l.y&&n.z===l.z&&n.w===l.w}toObject(){return{x:this.x,y:this.y,z:this.z,w:this.w}}}const hs={toComponents:u=>u.getComponents(),fromComponents:u=>new In(...u)};function Ku(u){return In.isObject(u)?new In(u.x,u.y,u.z,u.w):new In}function qu(u,n){u.writeProperty("x",n.x),u.writeProperty("y",n.y),u.writeProperty("z",n.z),u.writeProperty("w",n.w)}function Yu(u,n){return new Ir({assembly:hs,components:[xr("x"in u?u.x:void 0,n.x),xr("y"in u?u.y:void 0,n.y),xr("z"in u?u.z:void 0,n.z),xr("w"in u?u.w:void 0,n.w)]})}function Zu(u,n){return{baseStep:Tn(n),constraint:n,textProps:F.fromObject({draggingScale:Un(n,u),formatter:Ut(Bi(n,u))})}}const Ju={id:"input-point4d",type:"input",accept:(u,n)=>{if(!In.isObject(u))return null;const l=W,f=q(n,{x:l.optional.custom(Fr),y:l.optional.custom(Fr),z:l.optional.custom(Fr),w:l.optional.custom(Fr)});return f?{initialValue:u,params:f}:null},binding:{reader:u=>Ku,constraint:u=>Yu(u.params,u.initialValue),equals:In.equals,writer:u=>qu},controller:u=>{const n=u.value,l=u.constraint;if(!(l instanceof Ir))throw x.shouldNeverHappen();return new Ua(u.document,{assembly:hs,axes:n.rawValue.getComponents().map((f,S)=>Zu(f,l.components[S])),parser:wr,value:n,viewProps:u.viewProps})}};function Qu(u){const n=[],l=_a(u.options);return l&&n.push(l),new Pr(n)}const $u={id:"input-string",type:"input",accept:(u,n)=>{if(typeof u!="string")return null;const l=q(n,{options:W.optional.custom(Vi)});return l?{initialValue:u,params:l}:null},binding:{reader:u=>Do,constraint:u=>Qu(u.params),writer:u=>si},controller:u=>{const n=u.document,l=u.value,f=u.constraint,S=f&&Wt(f,Mr);return S?new Er(n,{props:new F({options:S.values.value("options")}),value:l,viewProps:u.viewProps}):new Tr(n,{parser:z=>z,props:F.fromObject({formatter:pa}),value:l,viewProps:u.viewProps})}},ci={monitor:{defaultInterval:200,defaultLineCount:3}},fs=P("mll");class ed{constructor(n,l){this.onValueUpdate_=this.onValueUpdate_.bind(this),this.formatter_=l.formatter,this.element=n.createElement("div"),this.element.classList.add(fs()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("textarea");f.classList.add(fs("i")),f.style.height=`calc(var(--bld-us) * ${l.lineCount})`,f.readOnly=!0,l.viewProps.bindDisabled(f),this.element.appendChild(f),this.textareaElem_=f,l.value.emitter.on("change",this.onValueUpdate_),this.value=l.value,this.update_()}update_(){const n=this.textareaElem_,l=n.scrollTop===n.scrollHeight-n.clientHeight,f=[];this.value.rawValue.forEach(S=>{S!==void 0&&f.push(this.formatter_(S))}),n.textContent=f.join(`
`),l&&(n.scrollTop=n.scrollHeight)}onValueUpdate_(){this.update_()}}class Fa{constructor(n,l){this.value=l.value,this.viewProps=l.viewProps,this.view=new ed(n,{formatter:l.formatter,lineCount:l.lineCount,value:this.value,viewProps:this.viewProps})}}const ps=P("sgl");class td{constructor(n,l){this.onValueUpdate_=this.onValueUpdate_.bind(this),this.formatter_=l.formatter,this.element=n.createElement("div"),this.element.classList.add(ps()),l.viewProps.bindClassModifiers(this.element);const f=n.createElement("input");f.classList.add(ps("i")),f.readOnly=!0,f.type="text",l.viewProps.bindDisabled(f),this.element.appendChild(f),this.inputElement=f,l.value.emitter.on("change",this.onValueUpdate_),this.value=l.value,this.update_()}update_(){const n=this.value.rawValue,l=n[n.length-1];this.inputElement.value=l!==void 0?this.formatter_(l):""}onValueUpdate_(){this.update_()}}class La{constructor(n,l){this.value=l.value,this.viewProps=l.viewProps,this.view=new td(n,{formatter:l.formatter,value:this.value,viewProps:this.viewProps})}}const rd={id:"monitor-bool",type:"monitor",accept:(u,n)=>{if(typeof u!="boolean")return null;const l=q(n,{lineCount:W.optional.number});return l?{initialValue:u,params:l}:null},binding:{reader:u=>Bt},controller:u=>{var n;return u.value.rawValue.length===1?new La(u.document,{formatter:Mn,value:u.value,viewProps:u.viewProps}):new Fa(u.document,{formatter:Mn,lineCount:(n=u.params.lineCount)!==null&&n!==void 0?n:ci.monitor.defaultLineCount,value:u.value,viewProps:u.viewProps})}},Vr=P("grl");class nd{constructor(n,l){this.onCursorChange_=this.onCursorChange_.bind(this),this.onValueUpdate_=this.onValueUpdate_.bind(this),this.element=n.createElement("div"),this.element.classList.add(Vr()),l.viewProps.bindClassModifiers(this.element),this.formatter_=l.formatter,this.props_=l.props,this.cursor_=l.cursor,this.cursor_.emitter.on("change",this.onCursorChange_);const f=n.createElementNS(fe,"svg");f.classList.add(Vr("g")),f.style.height=`calc(var(--bld-us) * ${l.lineCount})`,this.element.appendChild(f),this.svgElem_=f;const S=n.createElementNS(fe,"polyline");this.svgElem_.appendChild(S),this.lineElem_=S;const z=n.createElement("div");z.classList.add(Vr("t"),P("tt")()),this.element.appendChild(z),this.tooltipElem_=z,l.value.emitter.on("change",this.onValueUpdate_),this.value=l.value,this.update_()}get graphElement(){return this.svgElem_}update_(){const n=this.svgElem_.getBoundingClientRect(),l=this.value.rawValue.length-1,f=this.props_.get("minValue"),S=this.props_.get("maxValue"),z=[];this.value.rawValue.forEach((tt,dt)=>{if(tt===void 0)return;const rn=pt(dt,0,l,0,n.width),nn=pt(tt,f,S,n.height,0);z.push([rn,nn].join(","))}),this.lineElem_.setAttributeNS(null,"points",z.join(" "));const J=this.tooltipElem_,ue=this.value.rawValue[this.cursor_.rawValue];if(ue===void 0){J.classList.remove(Vr("t","a"));return}const Le=pt(this.cursor_.rawValue,0,l,0,n.width),Oe=pt(ue,f,S,n.height,0);J.style.left=`${Le}px`,J.style.top=`${Oe}px`,J.textContent=`${this.formatter_(ue)}`,J.classList.contains(Vr("t","a"))||(J.classList.add(Vr("t","a"),Vr("t","in")),ye(J),J.classList.remove(Vr("t","in")))}onValueUpdate_(){this.update_()}onCursorChange_(){this.update_()}}class id{constructor(n,l){if(this.onGraphMouseMove_=this.onGraphMouseMove_.bind(this),this.onGraphMouseLeave_=this.onGraphMouseLeave_.bind(this),this.onGraphPointerDown_=this.onGraphPointerDown_.bind(this),this.onGraphPointerMove_=this.onGraphPointerMove_.bind(this),this.onGraphPointerUp_=this.onGraphPointerUp_.bind(this),this.props_=l.props,this.value=l.value,this.viewProps=l.viewProps,this.cursor_=j(-1),this.view=new nd(n,{cursor:this.cursor_,formatter:l.formatter,lineCount:l.lineCount,props:this.props_,value:this.value,viewProps:this.viewProps}),!Ue(n))this.view.element.addEventListener("mousemove",this.onGraphMouseMove_),this.view.element.addEventListener("mouseleave",this.onGraphMouseLeave_);else{const f=new Jr(this.view.element);f.emitter.on("down",this.onGraphPointerDown_),f.emitter.on("move",this.onGraphPointerMove_),f.emitter.on("up",this.onGraphPointerUp_)}}onGraphMouseLeave_(){this.cursor_.rawValue=-1}onGraphMouseMove_(n){const l=this.view.element.getBoundingClientRect();this.cursor_.rawValue=Math.floor(pt(n.offsetX,0,l.width,0,this.value.rawValue.length))}onGraphPointerDown_(n){this.onGraphPointerMove_(n)}onGraphPointerMove_(n){if(!n.data.point){this.cursor_.rawValue=-1;return}this.cursor_.rawValue=Math.floor(pt(n.data.point.x,0,n.data.bounds.width,0,this.value.rawValue.length))}onGraphPointerUp_(){this.cursor_.rawValue=-1}}function Ia(u){return"format"in u&&!g(u.format)?u.format:Ut(2)}function ad(u){var n;return u.value.rawValue.length===1?new La(u.document,{formatter:Ia(u.params),value:u.value,viewProps:u.viewProps}):new Fa(u.document,{formatter:Ia(u.params),lineCount:(n=u.params.lineCount)!==null&&n!==void 0?n:ci.monitor.defaultLineCount,value:u.value,viewProps:u.viewProps})}function od(u){var n,l,f;return new id(u.document,{formatter:Ia(u.params),lineCount:(n=u.params.lineCount)!==null&&n!==void 0?n:ci.monitor.defaultLineCount,props:F.fromObject({maxValue:(l="max"in u.params?u.params.max:null)!==null&&l!==void 0?l:100,minValue:(f="min"in u.params?u.params.min:null)!==null&&f!==void 0?f:0}),value:u.value,viewProps:u.viewProps})}function vs(u){return"view"in u&&u.view==="graph"}const sd={id:"monitor-number",type:"monitor",accept:(u,n)=>{if(typeof u!="number")return null;const l=W,f=q(n,{format:l.optional.function,lineCount:l.optional.number,max:l.optional.number,min:l.optional.number,view:l.optional.string});return f?{initialValue:u,params:f}:null},binding:{defaultBufferSize:u=>vs(u)?64:1,reader:u=>Eo},controller:u=>vs(u.params)?od(u):ad(u)},ld={id:"monitor-string",type:"monitor",accept:(u,n)=>{if(typeof u!="string")return null;const l=W,f=q(n,{lineCount:l.optional.number,multiline:l.optional.boolean});return f?{initialValue:u,params:f}:null},binding:{reader:u=>Do},controller:u=>{var n;const l=u.value;return l.rawValue.length>1||"multiline"in u.params&&u.params.multiline?new Fa(u.document,{formatter:pa,lineCount:(n=u.params.lineCount)!==null&&n!==void 0?n:ci.monitor.defaultLineCount,value:l,viewProps:u.viewProps}):new La(u.document,{formatter:pa,value:l,viewProps:u.viewProps})}};function cd(u,n){var l;const f=u.accept(n.target.read(),n.params);if(g(f))return null;const S=W,z={target:n.target,initialValue:f.initialValue,params:f.params},J=u.binding.reader(z),ue=u.binding.constraint?u.binding.constraint(z):void 0,Le=j(J(f.initialValue),{constraint:ue,equals:u.binding.equals}),Oe=new Xr({reader:J,target:n.target,value:Le,writer:u.binding.writer(z)}),tt=S.optional.boolean(n.params.disabled).value,dt=S.optional.boolean(n.params.hidden).value,rn=u.controller({constraint:ue,document:n.document,initialValue:f.initialValue,params:f.params,value:Oe.value,viewProps:_e.create({disabled:tt,hidden:dt})});return new De(n.document,{binding:Oe,blade:Fe(),props:F.fromObject({label:"label"in n.params?(l=S.optional.string(n.params.label).value)!==null&&l!==void 0?l:null:n.target.key}),valueController:rn})}function ud(u,n){return n===0?new Qt:new xn(u,n??ci.monitor.defaultInterval)}function dd(u,n){var l,f,S;const z=W,J=u.accept(n.target.read(),n.params);if(g(J))return null;const ue={target:n.target,initialValue:J.initialValue,params:J.params},Le=u.binding.reader(ue),Oe=(f=(l=z.optional.number(n.params.bufferSize).value)!==null&&l!==void 0?l:u.binding.defaultBufferSize&&u.binding.defaultBufferSize(J.params))!==null&&f!==void 0?f:1,tt=z.optional.number(n.params.interval).value,dt=new Ei({reader:Le,target:n.target,ticker:ud(n.document,tt),value:Sn(Oe)}),rn=z.optional.boolean(n.params.disabled).value,nn=z.optional.boolean(n.params.hidden).value,On=u.controller({document:n.document,params:J.params,value:dt.value,viewProps:_e.create({disabled:rn,hidden:nn})});return new Ke(n.document,{binding:dt,blade:Fe(),props:F.fromObject({label:"label"in n.params?(S=z.optional.string(n.params.label).value)!==null&&S!==void 0?S:null:n.target.key}),valueController:On})}class hd{constructor(){this.pluginsMap_={blades:[],inputs:[],monitors:[]}}getAll(){return[...this.pluginsMap_.blades,...this.pluginsMap_.inputs,...this.pluginsMap_.monitors]}register(n){n.type==="blade"?this.pluginsMap_.blades.unshift(n):n.type==="input"?this.pluginsMap_.inputs.unshift(n):n.type==="monitor"&&this.pluginsMap_.monitors.unshift(n)}createInput(n,l,f){if(g(l.read()))throw new x({context:{key:l.key},type:"nomatchingcontroller"});const S=this.pluginsMap_.inputs.reduce((z,J)=>z??cd(J,{document:n,target:l,params:f}),null);if(S)return S;throw new x({context:{key:l.key},type:"nomatchingcontroller"})}createMonitor(n,l,f){const S=this.pluginsMap_.monitors.reduce((z,J)=>z??dd(J,{document:n,params:f,target:l}),null);if(S)return S;throw new x({context:{key:l.key},type:"nomatchingcontroller"})}createBlade(n,l){const f=this.pluginsMap_.blades.reduce((S,z)=>S??Zn(z,{document:n,params:l}),null);if(!f)throw new x({type:"nomatchingview",context:{params:l}});return f}createBladeApi(n){if(n instanceof De)return new Ie(n);if(n instanceof Ke)return new Ae(n);if(n instanceof Zt)return new nt(n,this);const l=this.pluginsMap_.blades.reduce((f,S)=>f??S.api({controller:n,pool:this}),null);if(!l)throw x.shouldNeverHappen();return l}}function fd(){const u=new hd;return[_d,Xu,Ju,$u,Vu,Fu,Au,Eu,Mc,rd,ld,sd,Me,Te,Kn,yn].forEach(n=>{u.register(n)}),u}function pd(u){return Or.isObject(u)?new Or(u.x,u.y):new Or}function vd(u,n){u.writeProperty("x",n.x),u.writeProperty("y",n.y)}function xr(u,n){if(!u)return;const l=[],f=ss(u,n);f&&l.push(f);const S=ls(u);return S&&l.push(S),new Pr(l)}function md(u,n){return new Ir({assembly:cs,components:[xr("x"in u?u.x:void 0,n.x),xr("y"in u?u.y:void 0,n.y)]})}function ms(u,n){const[l,f]=u?Ou(u):[];if(!g(l)||!g(f))return Math.max(Math.abs(l??0),Math.abs(f??0));const S=Tn(u);return Math.max(Math.abs(S)*10,Math.abs(n)*10)}function gd(u,n){const l=n instanceof Ir?n.components[0]:void 0,f=n instanceof Ir?n.components[1]:void 0,S=ms(l,u.x),z=ms(f,u.y);return Math.max(S,z)}function gs(u,n){return{baseStep:Tn(n),constraint:n,textProps:F.fromObject({draggingScale:Un(n,u),formatter:Ut(Bi(n,u))})}}function bd(u){if(!("y"in u))return!1;const n=u.y;return n&&"inverted"in n?!!n.inverted:!1}const _d={id:"input-point2d",type:"input",accept:(u,n)=>{if(!Or.isObject(u))return null;const l=W,f=q(n,{expanded:l.optional.boolean,picker:l.optional.custom(Fo),x:l.optional.custom(Fr),y:l.optional.object({inverted:l.optional.boolean,max:l.optional.number,min:l.optional.number,step:l.optional.number})});return f?{initialValue:u,params:f}:null},binding:{reader:u=>pd,constraint:u=>md(u.params,u.initialValue),equals:Or.equals,writer:u=>vd},controller:u=>{const n=u.document,l=u.value,f=u.constraint;if(!(f instanceof Ir))throw x.shouldNeverHappen();const S="expanded"in u.params?u.params.expanded:void 0,z="picker"in u.params?u.params.picker:void 0;return new zu(n,{axes:[gs(l.rawValue.x,f.components[0]),gs(l.rawValue.y,f.components[1])],expanded:S??!1,invertsY:bd(u.params),maxValue:gd(l.rawValue,f),parser:wr,pickerLayout:z??"popup",value:l,viewProps:u.viewProps})}};class bs extends a{constructor(n){super(n),this.emitter_=new y,this.controller_.valueController.value.emitter.on("change",l=>{this.emitter_.emit("change",{event:new c(this,l.rawValue)})})}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}get options(){return this.controller_.valueController.props.get("options")}set options(n){this.controller_.valueController.props.set("options",n)}get value(){return this.controller_.valueController.value.rawValue}set value(n){this.controller_.valueController.value.rawValue=n}on(n,l){const f=l.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}}class _s extends a{constructor(n){super(n),this.emitter_=new y,this.controller_.valueController.value.emitter.on("change",l=>{this.emitter_.emit("change",{event:new c(this,l.rawValue)})})}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}get maxValue(){return this.controller_.valueController.sliderController.props.get("maxValue")}set maxValue(n){this.controller_.valueController.sliderController.props.set("maxValue",n)}get minValue(){return this.controller_.valueController.sliderController.props.get("minValue")}set minValue(n){this.controller_.valueController.sliderController.props.set("minValue",n)}get value(){return this.controller_.valueController.value.rawValue}set value(n){this.controller_.valueController.value.rawValue=n}on(n,l){const f=l.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}}class ws extends a{constructor(n){super(n),this.emitter_=new y,this.controller_.valueController.value.emitter.on("change",l=>{this.emitter_.emit("change",{event:new c(this,l.rawValue)})})}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}get formatter(){return this.controller_.valueController.props.get("formatter")}set formatter(n){this.controller_.valueController.props.set("formatter",n)}get value(){return this.controller_.valueController.value.rawValue}set value(n){this.controller_.valueController.value.rawValue=n}on(n,l){const f=l.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}}const wd=(function(){return{id:"list",type:"blade",accept(u){const n=W,l=q(u,{options:n.required.custom(Vi),value:n.required.raw,view:n.required.constant("list"),label:n.optional.string});return l?{params:l}:null},controller(u){const n=new Mr(Lo(u.params.options)),l=j(u.params.value,{constraint:n}),f=new Er(u.document,{props:new F({options:n.values.value("options")}),value:l,viewProps:u.viewProps});return new Jt(u.document,{blade:u.blade,props:F.fromObject({label:u.params.label}),valueController:f})},api(u){return!(u.controller instanceof Jt)||!(u.controller.valueController instanceof Er)?null:new bs(u.controller)}}})();function yd(u){return u.reduce((n,l)=>Object.assign(n,{[l.presetKey]:l.read()}),{})}function xd(u,n){u.forEach(l=>{const f=n[l.target.presetKey];f!==void 0&&l.writer(l.target,l.reader(f))})}class Sd extends $e{constructor(n,l){super(n,l)}get element(){return this.controller_.view.element}importPreset(n){xd(this.controller_.rackController.rack.find(De).map(l=>l.binding),n),this.refresh()}exportPreset(){return yd(this.controller_.rackController.rack.find(De).map(n=>n.binding.target))}refresh(){this.controller_.rackController.rack.find(De).forEach(n=>{n.binding.read()}),this.controller_.rackController.rack.find(Ke).forEach(n=>{n.binding.read()})}}class Cd extends jr{constructor(n,l){super(n,{expanded:l.expanded,blade:l.blade,props:l.props,root:!0,viewProps:l.viewProps})}}const kd={id:"slider",type:"blade",accept(u){const n=W,l=q(u,{max:n.required.number,min:n.required.number,view:n.required.constant("slider"),format:n.optional.function,label:n.optional.string,value:n.optional.number});return l?{params:l}:null},controller(u){var n,l;const f=(n=u.params.value)!==null&&n!==void 0?n:0,S=new $t({max:u.params.max,min:u.params.min}),z=new ba(u.document,{baseStep:1,parser:wr,sliderProps:new F({maxValue:S.values.value("max"),minValue:S.values.value("min")}),textProps:F.fromObject({draggingScale:Un(void 0,f),formatter:(l=u.params.format)!==null&&l!==void 0?l:mc}),value:j(f,{constraint:S}),viewProps:u.viewProps});return new Jt(u.document,{blade:u.blade,props:F.fromObject({label:u.params.label}),valueController:z})},api(u){return!(u.controller instanceof Jt)||!(u.controller.valueController instanceof ba)?null:new _s(u.controller)}},Pd=(function(){return{id:"text",type:"blade",accept(u){const n=W,l=q(u,{parse:n.required.function,value:n.required.raw,view:n.required.constant("text"),format:n.optional.function,label:n.optional.string});return l?{params:l}:null},controller(u){var n;const l=new Tr(u.document,{parser:u.params.parse,props:F.fromObject({formatter:(n=u.params.format)!==null&&n!==void 0?n:(f=>String(f))}),value:j(u.params.value),viewProps:u.viewProps});return new Jt(u.document,{blade:u.blade,props:F.fromObject({label:u.params.label}),valueController:l})},api(u){return!(u.controller instanceof Jt)||!(u.controller.valueController instanceof Tr)?null:new ws(u.controller)}}})();function Md(u){const n=u.createElement("div");return n.classList.add(P("dfw")()),u.body&&u.body.appendChild(n),n}function ys(u,n,l){if(u.querySelector(`style[data-tp-style=${n}]`))return;const f=u.createElement("style");f.dataset.tpStyle=n,f.textContent=l,u.head.appendChild(f)}class Ed extends Sd{constructor(n){var l,f;const S=n??{},z=(l=S.document)!==null&&l!==void 0?l:me(),J=fd(),ue=new Cd(z,{expanded:S.expanded,blade:Fe(),props:F.fromObject({title:S.title}),viewProps:_e.create()});super(ue,J),this.pool_=J,this.containerElem_=(f=S.container)!==null&&f!==void 0?f:Md(z),this.containerElem_.appendChild(this.element),this.doc_=z,this.usesDefaultWrapper_=!S.container,this.setUpDefaultPlugins_()}get document(){if(!this.doc_)throw x.alreadyDisposed();return this.doc_}dispose(){const n=this.containerElem_;if(!n)throw x.alreadyDisposed();if(this.usesDefaultWrapper_){const l=n.parentElement;l&&l.removeChild(n)}this.containerElem_=null,this.doc_=null,super.dispose()}registerPlugin(n){("plugin"in n?[n.plugin]:"plugins"in n?n.plugins:[]).forEach(l=>{this.pool_.register(l),this.embedPluginStyle_(l)})}embedPluginStyle_(n){n.css&&ys(this.document,`plugin-${n.id}`,n.css)}setUpDefaultPlugins_(){ys(this.document,"default",'.tp-tbiv_b,.tp-coltxtv_ms,.tp-ckbv_i,.tp-rotv_b,.tp-fldv_b,.tp-mllv_i,.tp-sglv_i,.tp-grlv_g,.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw,.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-p2dv_b:hover,.tp-btnv_b:hover,.tp-lstv_s:hover{background-color:var(--btn-bg-h)}.tp-p2dv_b:focus,.tp-btnv_b:focus,.tp-lstv_s:focus{background-color:var(--btn-bg-f)}.tp-p2dv_b:active,.tp-btnv_b:active,.tp-lstv_s:active{background-color:var(--btn-bg-a)}.tp-p2dv_b:disabled,.tp-btnv_b:disabled,.tp-lstv_s:disabled{opacity:.5}.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-txtv_i:hover,.tp-p2dpv_p:hover,.tp-colswv_sw:hover{background-color:var(--in-bg-h)}.tp-txtv_i:focus,.tp-p2dpv_p:focus,.tp-colswv_sw:focus{background-color:var(--in-bg-f)}.tp-txtv_i:active,.tp-p2dpv_p:active,.tp-colswv_sw:active{background-color:var(--in-bg-a)}.tp-txtv_i:disabled,.tp-p2dpv_p:disabled,.tp-colswv_sw:disabled{opacity:.5}.tp-mllv_i,.tp-sglv_i,.tp-grlv_g{background-color:var(--mo-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--mo-fg);height:var(--bld-us);scrollbar-color:currentColor rgba(0,0,0,0);scrollbar-width:thin;width:100%}.tp-mllv_i::-webkit-scrollbar,.tp-sglv_i::-webkit-scrollbar,.tp-grlv_g::-webkit-scrollbar{height:8px;width:8px}.tp-mllv_i::-webkit-scrollbar-corner,.tp-sglv_i::-webkit-scrollbar-corner,.tp-grlv_g::-webkit-scrollbar-corner{background-color:rgba(0,0,0,0)}.tp-mllv_i::-webkit-scrollbar-thumb,.tp-sglv_i::-webkit-scrollbar-thumb,.tp-grlv_g::-webkit-scrollbar-thumb{background-clip:padding-box;background-color:currentColor;border:rgba(0,0,0,0) solid 2px;border-radius:4px}.tp-rotv{--font-family: var(--tp-font-family, Roboto Mono, Source Code Pro, Menlo, Courier, monospace);--bs-br: var(--tp-base-border-radius, 6px);--cnt-h-p: var(--tp-container-horizontal-padding, 4px);--cnt-v-p: var(--tp-container-vertical-padding, 4px);--elm-br: var(--tp-element-border-radius, 2px);--bld-s: var(--tp-blade-spacing, 4px);--bld-us: var(--tp-blade-unit-size, 20px);--bs-bg: var(--tp-base-background-color, hsl(230, 7%, 17%));--bs-sh: var(--tp-base-shadow-color, rgba(0, 0, 0, 0.2));--btn-bg: var(--tp-button-background-color, hsl(230, 7%, 70%));--btn-bg-a: var(--tp-button-background-color-active, #d6d7db);--btn-bg-f: var(--tp-button-background-color-focus, #c8cad0);--btn-bg-h: var(--tp-button-background-color-hover, #bbbcc4);--btn-fg: var(--tp-button-foreground-color, hsl(230, 7%, 17%));--cnt-bg: var(--tp-container-background-color, rgba(187, 188, 196, 0.1));--cnt-bg-a: var(--tp-container-background-color-active, rgba(187, 188, 196, 0.25));--cnt-bg-f: var(--tp-container-background-color-focus, rgba(187, 188, 196, 0.2));--cnt-bg-h: var(--tp-container-background-color-hover, rgba(187, 188, 196, 0.15));--cnt-fg: var(--tp-container-foreground-color, hsl(230, 7%, 75%));--in-bg: var(--tp-input-background-color, rgba(187, 188, 196, 0.1));--in-bg-a: var(--tp-input-background-color-active, rgba(187, 188, 196, 0.25));--in-bg-f: var(--tp-input-background-color-focus, rgba(187, 188, 196, 0.2));--in-bg-h: var(--tp-input-background-color-hover, rgba(187, 188, 196, 0.15));--in-fg: var(--tp-input-foreground-color, hsl(230, 7%, 75%));--lbl-fg: var(--tp-label-foreground-color, rgba(187, 188, 196, 0.7));--mo-bg: var(--tp-monitor-background-color, rgba(0, 0, 0, 0.2));--mo-fg: var(--tp-monitor-foreground-color, rgba(187, 188, 196, 0.7));--grv-fg: var(--tp-groove-foreground-color, rgba(187, 188, 196, 0.1))}.tp-rotv_c>.tp-cntv.tp-v-lst,.tp-tabv_c .tp-brkv>.tp-cntv.tp-v-lst,.tp-fldv_c>.tp-cntv.tp-v-lst{margin-bottom:calc(-1*var(--cnt-v-p))}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_c{border-bottom-left-radius:0}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_b{border-bottom-left-radius:0}.tp-rotv_c>*:not(.tp-v-fst),.tp-tabv_c .tp-brkv>*:not(.tp-v-fst),.tp-fldv_c>*:not(.tp-v-fst){margin-top:var(--bld-s)}.tp-rotv_c>.tp-sprv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-fst),.tp-fldv_c>.tp-sprv:not(.tp-v-fst),.tp-rotv_c>.tp-cntv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-fst),.tp-fldv_c>.tp-cntv:not(.tp-v-fst){margin-top:var(--cnt-v-p)}.tp-rotv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-sprv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-cntv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-cntv+*:not(.tp-v-hidden){margin-top:var(--cnt-v-p)}.tp-rotv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-fldv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-rotv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-fldv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv{margin-top:0}.tp-tabv_c .tp-brkv>.tp-cntv,.tp-fldv_c>.tp-cntv{margin-left:4px}.tp-tabv_c .tp-brkv>.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-fldv>.tp-fldv_b{border-top-left-radius:var(--elm-br);border-bottom-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv>.tp-fldv.tp-fldv-expanded>.tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b{border-bottom-left-radius:0}.tp-tabv_c .tp-brkv .tp-fldv>.tp-fldv_c,.tp-fldv_c .tp-fldv>.tp-fldv_c{border-bottom-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv>.tp-cntv+.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-cntv+.tp-fldv>.tp-fldv_b{border-top-left-radius:0}.tp-tabv_c .tp-brkv>.tp-cntv+.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-cntv+.tp-tabv>.tp-tabv_t{border-top-left-radius:0}.tp-tabv_c .tp-brkv>.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-tabv>.tp-tabv_t{border-top-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv .tp-tabv>.tp-tabv_c,.tp-fldv_c .tp-tabv>.tp-tabv_c{border-bottom-left-radius:var(--elm-br)}.tp-rotv_b,.tp-fldv_b{background-color:var(--cnt-bg);color:var(--cnt-fg);cursor:pointer;display:block;height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);overflow:hidden;padding-left:var(--cnt-h-p);padding-right:calc(4px + var(--bld-us) + var(--cnt-h-p));position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%;transition:border-radius .2s ease-in-out .2s}.tp-rotv_b:hover,.tp-fldv_b:hover{background-color:var(--cnt-bg-h)}.tp-rotv_b:focus,.tp-fldv_b:focus{background-color:var(--cnt-bg-f)}.tp-rotv_b:active,.tp-fldv_b:active{background-color:var(--cnt-bg-a)}.tp-rotv_b:disabled,.tp-fldv_b:disabled{opacity:.5}.tp-rotv_m,.tp-fldv_m{background:linear-gradient(to left, var(--cnt-fg), var(--cnt-fg) 2px, transparent 2px, transparent 4px, var(--cnt-fg) 4px);border-radius:2px;bottom:0;content:"";display:block;height:6px;right:calc(var(--cnt-h-p) + (var(--bld-us) + 4px - 6px)/2 - 2px);margin:auto;opacity:.5;position:absolute;top:0;transform:rotate(90deg);transition:transform .2s ease-in-out;width:6px}.tp-rotv.tp-rotv-expanded .tp-rotv_m,.tp-fldv.tp-fldv-expanded>.tp-fldv_b>.tp-fldv_m{transform:none}.tp-rotv_c,.tp-fldv_c{box-sizing:border-box;height:0;opacity:0;overflow:hidden;padding-bottom:0;padding-top:0;position:relative;transition:height .2s ease-in-out,opacity .2s linear,padding .2s ease-in-out}.tp-rotv.tp-rotv-cpl:not(.tp-rotv-expanded) .tp-rotv_c,.tp-fldv.tp-fldv-cpl:not(.tp-fldv-expanded)>.tp-fldv_c{display:none}.tp-rotv.tp-rotv-expanded .tp-rotv_c,.tp-fldv.tp-fldv-expanded>.tp-fldv_c{opacity:1;padding-bottom:var(--cnt-v-p);padding-top:var(--cnt-v-p);transform:none;overflow:visible;transition:height .2s ease-in-out,opacity .2s linear .2s,padding .2s ease-in-out}.tp-lstv,.tp-coltxtv_m{position:relative}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m,.tp-coltxtv_mm{bottom:0;margin:auto;pointer-events:none;position:absolute;right:2px;top:0}.tp-lstv_m svg,.tp-coltxtv_mm svg{bottom:0;height:16px;margin:auto;position:absolute;right:0;top:0;width:16px}.tp-lstv_m svg path,.tp-coltxtv_mm svg path{fill:currentColor}.tp-pndtxtv,.tp-coltxtv_w{display:flex}.tp-pndtxtv_a,.tp-coltxtv_c{width:100%}.tp-pndtxtv_a+.tp-pndtxtv_a,.tp-coltxtv_c+.tp-pndtxtv_a,.tp-pndtxtv_a+.tp-coltxtv_c,.tp-coltxtv_c+.tp-coltxtv_c{margin-left:2px}.tp-btnv_b{width:100%}.tp-btnv_t{text-align:center}.tp-ckbv_l{display:block;position:relative}.tp-ckbv_i{left:0;opacity:0;position:absolute;top:0}.tp-ckbv_w{background-color:var(--in-bg);border-radius:var(--elm-br);cursor:pointer;display:block;height:var(--bld-us);position:relative;width:var(--bld-us)}.tp-ckbv_w svg{bottom:0;display:block;height:16px;left:0;margin:auto;opacity:0;position:absolute;right:0;top:0;width:16px}.tp-ckbv_w svg path{fill:none;stroke:var(--in-fg);stroke-width:2}.tp-ckbv_i:hover+.tp-ckbv_w{background-color:var(--in-bg-h)}.tp-ckbv_i:focus+.tp-ckbv_w{background-color:var(--in-bg-f)}.tp-ckbv_i:active+.tp-ckbv_w{background-color:var(--in-bg-a)}.tp-ckbv_i:checked+.tp-ckbv_w svg{opacity:1}.tp-ckbv.tp-v-disabled .tp-ckbv_w{opacity:.5}.tp-colv{position:relative}.tp-colv_h{display:flex}.tp-colv_s{flex-grow:0;flex-shrink:0;width:var(--bld-us)}.tp-colv_t{flex:1;margin-left:4px}.tp-colv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-colv.tp-colv-expanded.tp-colv-cpl .tp-colv_p{overflow:visible}.tp-colv.tp-colv-expanded .tp-colv_p{margin-top:var(--bld-s);opacity:1}.tp-colv .tp-popv{left:calc(-1*var(--cnt-h-p));right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-colpv_h,.tp-colpv_ap{margin-left:6px;margin-right:6px}.tp-colpv_h{margin-top:var(--bld-s)}.tp-colpv_rgb{display:flex;margin-top:var(--bld-s);width:100%}.tp-colpv_a{display:flex;margin-top:var(--cnt-v-p);padding-top:calc(var(--cnt-v-p) + 2px);position:relative}.tp-colpv_a::before{background-color:var(--grv-fg);content:"";height:2px;left:calc(-1*var(--cnt-h-p));position:absolute;right:calc(-1*var(--cnt-h-p));top:0}.tp-colpv.tp-v-disabled .tp-colpv_a::before{opacity:.5}.tp-colpv_ap{align-items:center;display:flex;flex:3}.tp-colpv_at{flex:1;margin-left:4px}.tp-svpv{border-radius:var(--elm-br);outline:none;overflow:hidden;position:relative}.tp-svpv.tp-v-disabled{opacity:.5}.tp-svpv_c{cursor:crosshair;display:block;height:calc(var(--bld-us)*4);width:100%}.tp-svpv_m{border-radius:100%;border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;filter:drop-shadow(0 0 1px rgba(0, 0, 0, 0.3));height:12px;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;width:12px}.tp-svpv:focus .tp-svpv_m{border-color:#fff}.tp-hplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative}.tp-hplv.tp-v-disabled{opacity:.5}.tp-hplv_c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAABCAYAAABubagXAAAAQ0lEQVQoU2P8z8Dwn0GCgQEDi2OK/RBgYHjBgIpfovFh8j8YBIgzFGQxuqEgPhaDOT5gOhPkdCxOZeBg+IDFZZiGAgCaSSMYtcRHLgAAAABJRU5ErkJggg==);background-position:left top;background-repeat:no-repeat;background-size:100% 100%;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;position:absolute;top:50%;width:100%}.tp-hplv_m{border-radius:var(--elm-br);border:rgba(255,255,255,.75) solid 2px;box-shadow:0 0 2px rgba(0,0,0,.1);box-sizing:border-box;height:12px;left:50%;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;top:50%;width:12px}.tp-hplv:focus .tp-hplv_m{border-color:#fff}.tp-aplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative;width:100%}.tp-aplv.tp-v-disabled{opacity:.5}.tp-aplv_b{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:4px 4px;background-position:0 0,2px 2px;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;overflow:hidden;position:absolute;top:50%;width:100%}.tp-aplv_c{bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv_m{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:12px 12px;background-position:0 0,6px 6px;border-radius:var(--elm-br);box-shadow:0 0 2px rgba(0,0,0,.1);height:12px;left:50%;margin-left:-6px;margin-top:-6px;overflow:hidden;pointer-events:none;position:absolute;top:50%;width:12px}.tp-aplv_p{border-radius:var(--elm-br);border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv:focus .tp-aplv_p{border-color:#fff}.tp-colswv{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:10px 10px;background-position:0 0,5px 5px;border-radius:var(--elm-br);overflow:hidden}.tp-colswv.tp-v-disabled{opacity:.5}.tp-colswv_sw{border-radius:0}.tp-colswv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;cursor:pointer;display:block;height:var(--bld-us);left:0;margin:0;outline:none;padding:0;position:absolute;top:0;width:var(--bld-us)}.tp-colswv_b:focus::after{border:rgba(255,255,255,.75) solid 2px;border-radius:var(--elm-br);bottom:0;content:"";display:block;left:0;position:absolute;right:0;top:0}.tp-coltxtv{display:flex;width:100%}.tp-coltxtv_m{margin-right:4px}.tp-coltxtv_ms{border-radius:var(--elm-br);color:var(--lbl-fg);cursor:pointer;height:var(--bld-us);line-height:var(--bld-us);padding:0 18px 0 4px}.tp-coltxtv_ms:hover{background-color:var(--in-bg-h)}.tp-coltxtv_ms:focus{background-color:var(--in-bg-f)}.tp-coltxtv_ms:active{background-color:var(--in-bg-a)}.tp-coltxtv_mm{color:var(--lbl-fg)}.tp-coltxtv.tp-v-disabled .tp-coltxtv_mm{opacity:.5}.tp-coltxtv_w{flex:1}.tp-dfwv{position:absolute;top:8px;right:8px;width:256px}.tp-fldv{position:relative}.tp-fldv.tp-fldv-not .tp-fldv_b{display:none}.tp-fldv_t{padding-left:4px}.tp-fldv_b:disabled .tp-fldv_m{display:none}.tp-fldv_c{padding-left:4px}.tp-fldv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--bld-us) + 4px);width:var(--bs-br)}.tp-fldv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-fldv_b:hover+.tp-fldv_i{color:var(--cnt-bg-h)}.tp-fldv_b:focus+.tp-fldv_i{color:var(--cnt-bg-f)}.tp-fldv_b:active+.tp-fldv_i{color:var(--cnt-bg-a)}.tp-fldv.tp-v-disabled>.tp-fldv_i{opacity:.5}.tp-grlv{position:relative}.tp-grlv_g{display:block;height:calc(var(--bld-us)*3)}.tp-grlv_g polyline{fill:none;stroke:var(--mo-fg);stroke-linejoin:round}.tp-grlv_t{margin-top:-4px;transition:left .05s,top .05s;visibility:hidden}.tp-grlv_t.tp-grlv_t-a{visibility:visible}.tp-grlv_t.tp-grlv_t-in{transition:none}.tp-grlv.tp-v-disabled .tp-grlv_g{opacity:.5}.tp-grlv .tp-ttv{background-color:var(--mo-fg)}.tp-grlv .tp-ttv::before{border-top-color:var(--mo-fg)}.tp-lblv{align-items:center;display:flex;line-height:1.3;padding-left:var(--cnt-h-p);padding-right:var(--cnt-h-p)}.tp-lblv.tp-lblv-nol{display:block}.tp-lblv_l{color:var(--lbl-fg);flex:1;-webkit-hyphens:auto;hyphens:auto;overflow:hidden;padding-left:4px;padding-right:16px}.tp-lblv.tp-v-disabled .tp-lblv_l{opacity:.5}.tp-lblv.tp-lblv-nol .tp-lblv_l{display:none}.tp-lblv_v{align-self:flex-start;flex-grow:0;flex-shrink:0;width:160px}.tp-lblv.tp-lblv-nol .tp-lblv_v{width:100%}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m{color:var(--btn-fg)}.tp-sglv_i{padding:0 4px}.tp-sglv.tp-v-disabled .tp-sglv_i{opacity:.5}.tp-mllv_i{display:block;height:calc(var(--bld-us)*3);line-height:var(--bld-us);padding:0 4px;resize:none;white-space:pre}.tp-mllv.tp-v-disabled .tp-mllv_i{opacity:.5}.tp-p2dv{position:relative}.tp-p2dv_h{display:flex}.tp-p2dv_b{height:var(--bld-us);margin-right:4px;position:relative;width:var(--bld-us)}.tp-p2dv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-p2dv_b svg path{stroke:currentColor;stroke-width:2}.tp-p2dv_b svg circle{fill:currentColor}.tp-p2dv_t{flex:1}.tp-p2dv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-p2dv.tp-p2dv-expanded .tp-p2dv_p{margin-top:var(--bld-s);opacity:1}.tp-p2dv .tp-popv{left:calc(-1*var(--cnt-h-p));right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-p2dpv{padding-left:calc(var(--bld-us) + 4px)}.tp-p2dpv_p{cursor:crosshair;height:0;overflow:hidden;padding-bottom:100%;position:relative}.tp-p2dpv.tp-v-disabled .tp-p2dpv_p{opacity:.5}.tp-p2dpv_g{display:block;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.tp-p2dpv_ax{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_l{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_m{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;position:absolute;width:4px}.tp-p2dpv_p:focus .tp-p2dpv_m{background-color:var(--in-fg);border-width:0}.tp-popv{background-color:var(--bs-bg);border-radius:6px;box-shadow:0 2px 4px var(--bs-sh);display:none;max-width:168px;padding:var(--cnt-v-p) var(--cnt-h-p);position:absolute;visibility:hidden;z-index:1000}.tp-popv.tp-popv-v{display:block;visibility:visible}.tp-sprv_r{background-color:var(--grv-fg);border-width:0;display:block;height:2px;margin:0;width:100%}.tp-sprv.tp-v-disabled .tp-sprv_r{opacity:.5}.tp-sldv.tp-v-disabled{opacity:.5}.tp-sldv_t{box-sizing:border-box;cursor:pointer;height:var(--bld-us);margin:0 6px;outline:none;position:relative}.tp-sldv_t::before{background-color:var(--in-bg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin:auto;position:absolute;right:0;top:0}.tp-sldv_k{height:100%;left:0;position:absolute;top:0}.tp-sldv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin-bottom:auto;margin-top:auto;position:absolute;right:0;top:0}.tp-sldv_k::after{background-color:var(--btn-bg);border-radius:var(--elm-br);bottom:0;content:"";display:block;height:12px;margin-bottom:auto;margin-top:auto;position:absolute;right:-6px;top:0;width:12px}.tp-sldv_t:hover .tp-sldv_k::after{background-color:var(--btn-bg-h)}.tp-sldv_t:focus .tp-sldv_k::after{background-color:var(--btn-bg-f)}.tp-sldv_t:active .tp-sldv_k::after{background-color:var(--btn-bg-a)}.tp-sldtxtv{display:flex}.tp-sldtxtv_s{flex:2}.tp-sldtxtv_t{flex:1;margin-left:4px}.tp-tabv{position:relative}.tp-tabv_t{align-items:flex-end;color:var(--cnt-bg);display:flex;overflow:hidden;position:relative}.tp-tabv_t:hover{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus){color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active){color:var(--cnt-bg-a)}.tp-tabv_t::before{background-color:currentColor;bottom:0;content:"";height:2px;left:0;pointer-events:none;position:absolute;right:0}.tp-tabv.tp-v-disabled .tp-tabv_t::before{opacity:.5}.tp-tabv.tp-tabv-nop .tp-tabv_t{height:calc(var(--bld-us) + 4px);position:relative}.tp-tabv.tp-tabv-nop .tp-tabv_t::before{background-color:var(--cnt-bg);bottom:0;content:"";height:2px;left:0;position:absolute;right:0}.tp-tabv_c{padding-bottom:var(--cnt-v-p);padding-left:4px;padding-top:var(--cnt-v-p)}.tp-tabv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--bld-us) + 4px);width:var(--bs-br)}.tp-tabv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-tabv_t:hover+.tp-tabv_i{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus)+.tp-tabv_i{color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active)+.tp-tabv_i{color:var(--cnt-bg-a)}.tp-tabv.tp-v-disabled>.tp-tabv_i{opacity:.5}.tp-tbiv{flex:1;min-width:0;position:relative}.tp-tbiv+.tp-tbiv{margin-left:2px}.tp-tbiv+.tp-tbiv.tp-v-disabled::before{opacity:.5}.tp-tbiv_b{display:block;padding-left:calc(var(--cnt-h-p) + 4px);padding-right:calc(var(--cnt-h-p) + 4px);position:relative;width:100%}.tp-tbiv_b:disabled{opacity:.5}.tp-tbiv_b::before{background-color:var(--cnt-bg);bottom:2px;content:"";left:0;pointer-events:none;position:absolute;right:0;top:0}.tp-tbiv_b:hover::before{background-color:var(--cnt-bg-h)}.tp-tbiv_b:focus::before{background-color:var(--cnt-bg-f)}.tp-tbiv_b:active::before{background-color:var(--cnt-bg-a)}.tp-tbiv_t{color:var(--cnt-fg);height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);opacity:.5;overflow:hidden;text-overflow:ellipsis}.tp-tbiv.tp-tbiv-sel .tp-tbiv_t{opacity:1}.tp-txtv{position:relative}.tp-txtv_i{padding:0 4px}.tp-txtv.tp-txtv-fst .tp-txtv_i{border-bottom-right-radius:0;border-top-right-radius:0}.tp-txtv.tp-txtv-mid .tp-txtv_i{border-radius:0}.tp-txtv.tp-txtv-lst .tp-txtv_i{border-bottom-left-radius:0;border-top-left-radius:0}.tp-txtv.tp-txtv-num .tp-txtv_i{text-align:right}.tp-txtv.tp-txtv-drg .tp-txtv_i{opacity:.3}.tp-txtv_k{cursor:pointer;height:100%;left:-3px;position:absolute;top:0;width:12px}.tp-txtv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";height:calc(var(--bld-us) - 4px);left:50%;margin-bottom:auto;margin-left:-1px;margin-top:auto;opacity:.1;position:absolute;top:0;transition:border-radius .1s,height .1s,transform .1s,width .1s;width:2px}.tp-txtv_k:hover::before,.tp-txtv.tp-txtv-drg .tp-txtv_k::before{opacity:1}.tp-txtv.tp-txtv-drg .tp-txtv_k::before{border-radius:50%;height:4px;transform:translateX(-1px);width:4px}.tp-txtv_g{bottom:0;display:block;height:8px;left:50%;margin:auto;overflow:visible;pointer-events:none;position:absolute;top:0;visibility:hidden;width:100%}.tp-txtv.tp-txtv-drg .tp-txtv_g{visibility:visible}.tp-txtv_gb{fill:none;stroke:var(--in-fg);stroke-dasharray:1}.tp-txtv_gh{fill:none;stroke:var(--in-fg)}.tp-txtv .tp-ttv{margin-left:6px;visibility:hidden}.tp-txtv.tp-txtv-drg .tp-ttv{visibility:visible}.tp-ttv{background-color:var(--in-fg);border-radius:var(--elm-br);color:var(--bs-bg);padding:2px 4px;pointer-events:none;position:absolute;transform:translate(-50%, -100%)}.tp-ttv::before{border-color:var(--in-fg) rgba(0,0,0,0) rgba(0,0,0,0) rgba(0,0,0,0);border-style:solid;border-width:2px;box-sizing:border-box;content:"";font-size:.9em;height:4px;left:50%;margin-left:-2px;position:absolute;top:100%;width:4px}.tp-rotv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);font-family:var(--font-family);font-size:11px;font-weight:500;line-height:1;text-align:left}.tp-rotv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br);border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br);padding-left:calc(4px + var(--bld-us) + var(--cnt-h-p));text-align:center}.tp-rotv.tp-rotv-expanded .tp-rotv_b{border-bottom-left-radius:0;border-bottom-right-radius:0}.tp-rotv.tp-rotv-not .tp-rotv_b{display:none}.tp-rotv_b:disabled .tp-rotv_m{display:none}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c .tp-fldv.tp-v-vlst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst{margin-top:calc(-1*var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst>.tp-fldv_b{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst{margin-top:calc(-1*var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst>.tp-tabv_t{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-v-disabled,.tp-rotv .tp-v-disabled{pointer-events:none}.tp-rotv.tp-v-hidden,.tp-rotv .tp-v-hidden{display:none}'),this.pool_.getAll().forEach(n=>{this.embedPluginStyle_(n)}),this.registerPlugin({plugins:[kd,wd,yn,Pd]})}}const Dd=new e("3.1.10");r.BladeApi=a,r.ButtonApi=C,r.FolderApi=$e,r.InputBindingApi=Ie,r.ListApi=bs,r.MonitorBindingApi=Ae,r.Pane=Ed,r.SeparatorApi=Pi,r.SliderApi=_s,r.TabApi=_n,r.TabPageApi=qn,r.TextApi=ws,r.TpChangeEvent=c,r.VERSION=Dd,Object.defineProperty(r,"__esModule",{value:!0})}))})),Mf=Pf();function Ef(){var i=Object.create(null);function t(r,e){var a=r.id,s=r.name,c=r.dependencies;c===void 0&&(c=[]);var o=r.init;o===void 0&&(o=function(){});var h=r.getTransferables;if(h===void 0&&(h=null),!i[a])try{c=c.map(function(v){return v&&v.isWorkerModule&&(t(v,function(g){if(g instanceof Error)throw g}),v=i[v.id].value),v}),o=m("<"+s+">.init",o),h&&(h=m("<"+s+">.getTransferables",h));var p=null;typeof o=="function"?p=o.apply(void 0,c):console.error("worker module init function failed to rehydrate"),i[a]={id:a,value:p,getTransferables:h},e(p)}catch(v){v&&v.noLog||console.error(v),e(v)}}function d(r,e){var a,s=r.id,c=r.args;(!i[s]||typeof i[s].value!="function")&&e(new Error("Worker module "+s+": not found or its 'init' did not return a function"));try{var o=(a=i[s]).value.apply(a,c);o&&typeof o.then=="function"?o.then(h,function(p){return e(p instanceof Error?p:new Error(""+p))}):h(o)}catch(p){e(p)}function h(p){try{var v=i[s].getTransferables&&i[s].getTransferables(p);(!v||!Array.isArray(v)||!v.length)&&(v=void 0),e(p,v)}catch(g){console.error(g),e(g)}}}function m(r,e){var a=void 0;self.troikaDefine=function(c){return a=c};var s=URL.createObjectURL(new Blob(["/** "+r.replace(/\*/g,"")+` **/

troikaDefine(
`+e+`
)`],{type:"application/javascript"}));try{importScripts(s)}catch(c){console.error(c)}return URL.revokeObjectURL(s),delete self.troikaDefine,a}self.addEventListener("message",function(r){var e=r.data,a=e.messageId,s=e.action,c=e.data;try{s==="registerModule"&&t(c,function(o){o instanceof Error?postMessage({messageId:a,success:!1,error:o.message}):postMessage({messageId:a,success:!0,result:{isCallable:typeof o=="function"}})}),s==="callModule"&&d(c,function(o,h){o instanceof Error?postMessage({messageId:a,success:!1,error:o.message}):postMessage({messageId:a,success:!0,result:o},h||void 0)})}catch(o){postMessage({messageId:a,success:!1,error:o.stack})}})}function Df(i){var t=function(){for(var d=[],m=arguments.length;m--;)d[m]=arguments[m];return t._getInitResult().then(function(r){if(typeof r=="function")return r.apply(void 0,d);throw new Error("Worker module function was called but `init` did not return a callable function")})};return t._getInitResult=function(){var d=i.dependencies,m=i.init;d=Array.isArray(d)?d.map(function(e){return e&&(e=e.onMainThread||e,e._getInitResult&&(e=e._getInitResult())),e}):[];var r=Promise.all(d).then(function(e){return m.apply(null,e)});return t._getInitResult=function(){return r},r},t}var Gl=function(){var i=!1;if(typeof window<"u"&&typeof window.document<"u")try{new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"}))).terminate(),i=!0}catch(t){console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+t.message+"]")}return Gl=function(){return i},i},Tf=0,Uf=0,Wa=!1,vi=Object.create(null),mi=Object.create(null),ro=Object.create(null);function jn(i){if((!i||typeof i.init!="function")&&!Wa)throw new Error("requires `options.init` function");var t=i.dependencies,d=i.init,m=i.getTransferables,r=i.workerId,e=Df(i);r==null&&(r="#default");var a="workerModule"+ ++Tf,s=i.name||a,c=null;t=t&&t.map(function(h){return typeof h=="function"&&!h.workerModuleData&&(Wa=!0,h=jn({workerId:r,name:"<"+s+"> function dependency: "+h.name,init:`function(){return (
`+Ji(h)+`
)}`}),Wa=!1),h&&h.workerModuleData&&(h=h.workerModuleData),h});function o(){for(var h=[],p=arguments.length;p--;)h[p]=arguments[p];if(!Gl())return e.apply(void 0,h);if(!c){c=Os(r,"registerModule",o.workerModuleData);var v=function(){c=null,mi[r].delete(v)};(mi[r]||(mi[r]=new Set)).add(v)}return c.then(function(g){if(g.isCallable)return Os(r,"callModule",{id:a,args:h});throw new Error("Worker module function was called but `init` did not return a callable function")})}return o.workerModuleData={isWorkerModule:!0,id:a,name:s,dependencies:t,init:Ji(d),getTransferables:m&&Ji(m)},o.onMainThread=e,o}function Af(i){mi[i]&&mi[i].forEach(function(t){t()}),vi[i]&&(vi[i].terminate(),delete vi[i])}function Ji(i){var t=i.toString();return!/^function/.test(t)&&/^\w+\s*\(/.test(t)&&(t="function "+t),t}function Ff(i){var t=vi[i];if(!t){var d=Ji(Ef);t=vi[i]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+i.replace(/\*/g,"")+` **/

;(`+d+")()"],{type:"application/javascript"}))),t.onmessage=function(m){var r=m.data,e=r.messageId,a=ro[e];if(!a)throw new Error("WorkerModule response with empty or unknown messageId");delete ro[e],a(r)}}return t}function Os(i,t,d){return new Promise(function(m,r){var e=++Uf;ro[e]=function(a){a.success?m(a.result):r(new Error("Error in worker "+t+" call: "+a.error))},Ff(i).postMessage({messageId:e,action:t,data:d})})}function sa(){return(function(i){function t(H,j,F,V,G,B,N,K){var W=1-N;K.x=W*W*H+2*W*N*F+N*N*G,K.y=W*W*j+2*W*N*V+N*N*B}function d(H,j,F,V,G,B,N,K,W,q){var ee=1-W;q.x=ee*ee*ee*H+3*ee*ee*W*F+3*ee*W*W*G+W*W*W*N,q.y=ee*ee*ee*j+3*ee*ee*W*V+3*ee*W*W*B+W*W*W*K}function m(H,j){for(var F=/([MLQCZ])([^MLQCZ]*)/g,V,G,B,N,K;V=F.exec(H);){var W=V[2].replace(/^\s*|\s*$/g,"").split(/[,\s]+/).map(function(q){return parseFloat(q)});switch(V[1]){case"M":N=G=W[0],K=B=W[1];break;case"L":(W[0]!==N||W[1]!==K)&&j("L",N,K,N=W[0],K=W[1]);break;case"Q":j("Q",N,K,N=W[2],K=W[3],W[0],W[1]);break;case"C":j("C",N,K,N=W[4],K=W[5],W[0],W[1],W[2],W[3]);break;case"Z":(N!==G||K!==B)&&j("L",N,K,G,B)}}}function r(H,j,F){F===void 0&&(F=16);var V={x:0,y:0};m(H,function(G,B,N,K,W,q,ee,ce,oe){switch(G){case"L":j(B,N,K,W);break;case"Q":for(var Z=B,ve=N,_e=1;_e<F;_e++)t(B,N,q,ee,K,W,_e/(F-1),V),j(Z,ve,V.x,V.y),Z=V.x,ve=V.y;break;case"C":for(var ae=B,he=N,le=1;le<F;le++)d(B,N,q,ee,ce,oe,K,W,le/(F-1),V),j(ae,he,V.x,V.y),ae=V.x,he=V.y}})}var e="precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",a="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}",s=new WeakMap,c={premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1,depth:!1};function o(H,j){var F=H.getContext?H.getContext("webgl",c):H,V=s.get(F);if(!V){let ee=function(ae){var he=B[ae];if(!he&&(he=B[ae]=F.getExtension(ae),!he))throw new Error(ae+" not supported");return he},ce=function(ae,he){var le=F.createShader(he);return F.shaderSource(le,ae),F.compileShader(le),le},oe=function(ae,he,le,re){if(!N[ae]){var fe={},ye={},ne=F.createProgram();F.attachShader(ne,ce(he,F.VERTEX_SHADER)),F.attachShader(ne,ce(le,F.FRAGMENT_SHADER)),F.linkProgram(ne),N[ae]={program:ne,transaction:function(pe){F.useProgram(ne),pe({setUniform:function(be,xe){for(var qe=[],se=arguments.length-2;se-- >0;)qe[se]=arguments[se+2];var Se=ye[xe]||(ye[xe]=F.getUniformLocation(ne,xe));F["uniform"+be].apply(F,[Se].concat(qe))},setAttribute:function(be,xe,qe,se,Se){var Ce=fe[be];Ce||(Ce=fe[be]={buf:F.createBuffer(),loc:F.getAttribLocation(ne,be),data:null}),F.bindBuffer(F.ARRAY_BUFFER,Ce.buf),F.vertexAttribPointer(Ce.loc,xe,F.FLOAT,!1,0,0),F.enableVertexAttribArray(Ce.loc),G?F.vertexAttribDivisor(Ce.loc,se):ee("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(Ce.loc,se),Se!==Ce.data&&(F.bufferData(F.ARRAY_BUFFER,Se,qe),Ce.data=Se)}})}}}N[ae].transaction(re)},Z=function(ae,he){W++;try{F.activeTexture(F.TEXTURE0+W);var le=K[ae];le||(le=K[ae]=F.createTexture(),F.bindTexture(F.TEXTURE_2D,le),F.texParameteri(F.TEXTURE_2D,F.TEXTURE_MIN_FILTER,F.NEAREST),F.texParameteri(F.TEXTURE_2D,F.TEXTURE_MAG_FILTER,F.NEAREST)),F.bindTexture(F.TEXTURE_2D,le),he(le,W)}finally{W--}},ve=function(ae,he,le){var re=F.createFramebuffer();q.push(re),F.bindFramebuffer(F.FRAMEBUFFER,re),F.activeTexture(F.TEXTURE0+he),F.bindTexture(F.TEXTURE_2D,ae),F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ae,0);try{le(re)}finally{F.deleteFramebuffer(re),F.bindFramebuffer(F.FRAMEBUFFER,q[--q.length-1]||null)}},_e=function(){B={},N={},K={},W=-1,q.length=0};var G=typeof WebGL2RenderingContext<"u"&&F instanceof WebGL2RenderingContext,B={},N={},K={},W=-1,q=[];F.canvas.addEventListener("webglcontextlost",function(ae){_e(),ae.preventDefault()},!1),s.set(F,V={gl:F,isWebGL2:G,getExtension:ee,withProgram:oe,withTexture:Z,withTextureFramebuffer:ve,handleContextLoss:_e})}j(V)}function h(H,j,F,V,G,B,N,K){N===void 0&&(N=15),K===void 0&&(K=null),o(H,function(W){var q=W.gl,ee=W.withProgram;(0,W.withTexture)("copy",function(ce,oe){q.texImage2D(q.TEXTURE_2D,0,q.RGBA,G,B,0,q.RGBA,q.UNSIGNED_BYTE,j),ee("copy",e,a,function(Z){var ve=Z.setUniform;(0,Z.setAttribute)("aUV",2,q.STATIC_DRAW,0,new Float32Array([0,0,2,0,0,2])),ve("1i","image",oe),q.bindFramebuffer(q.FRAMEBUFFER,K||null),q.disable(q.BLEND),q.colorMask(N&8,N&4,N&2,N&1),q.viewport(F,V,G,B),q.scissor(F,V,G,B),q.drawArrays(q.TRIANGLES,0,3)})})})}function p(H,j,F){var V=H.width,G=H.height;o(H,function(B){var N=B.gl,K=new Uint8Array(V*G*4);N.readPixels(0,0,V,G,N.RGBA,N.UNSIGNED_BYTE,K),H.width=j,H.height=F,h(N,K,0,0,V,G)})}var v=Object.freeze({__proto__:null,withWebGLContext:o,renderImageData:h,resizeWebGLCanvasWithoutClearing:p});function g(H,j,F,V,G,B){B===void 0&&(B=1);var N=new Uint8Array(H*j),K=V[2]-V[0],W=V[3]-V[1],q=[];r(F,function(ae,he,le,re){q.push({x1:ae,y1:he,x2:le,y2:re,minX:Math.min(ae,le),minY:Math.min(he,re),maxX:Math.max(ae,le),maxY:Math.max(he,re)})}),q.sort(function(ae,he){return ae.maxX-he.maxX});for(var ee=0;ee<H;ee++)for(var ce=0;ce<j;ce++){var oe=ve(V[0]+K*(ee+.5)/H,V[1]+W*(ce+.5)/j),Z=Math.pow(1-Math.abs(oe)/G,B)/2;oe<0&&(Z=1-Z),Z=Math.max(0,Math.min(255,Math.round(Z*255))),N[ce*H+ee]=Z}return N;function ve(ae,he){for(var le=1/0,re=1/0,fe=q.length;fe--;){var ye=q[fe];if(ye.maxX+re<=ae)break;if(ae+re>ye.minX&&he-re<ye.maxY&&he+re>ye.minY){var ne=w(ae,he,ye.x1,ye.y1,ye.x2,ye.y2);ne<le&&(le=ne,re=Math.sqrt(le))}}return _e(ae,he)&&(re=-re),re}function _e(ae,he){for(var le=0,re=q.length;re--;){var fe=q[re];if(fe.maxX<=ae)break;fe.y1>he!=fe.y2>he&&ae<(fe.x2-fe.x1)*(he-fe.y1)/(fe.y2-fe.y1)+fe.x1&&(le+=fe.y1<fe.y2?1:-1)}return le!==0}}function _(H,j,F,V,G,B,N,K,W,q){B===void 0&&(B=1),K===void 0&&(K=0),W===void 0&&(W=0),q===void 0&&(q=0),b(H,j,F,V,G,B,N,null,K,W,q)}function b(H,j,F,V,G,B,N,K,W,q,ee){B===void 0&&(B=1),W===void 0&&(W=0),q===void 0&&(q=0),ee===void 0&&(ee=0);for(var ce=g(H,j,F,V,G,B),oe=new Uint8Array(ce.length*4),Z=0;Z<ce.length;Z++)oe[Z*4+ee]=ce[Z];h(N,oe,W,q,H,j,1<<3-ee,K)}function w(H,j,F,V,G,B){var N=G-F,K=B-V,W=N*N+K*K,q=W?Math.max(0,Math.min(1,((H-F)*N+(j-V)*K)/W)):0,ee=H-(F+q*N),ce=j-(V+q*K);return ee*ee+ce*ce}var x=Object.freeze({__proto__:null,generate:g,generateIntoCanvas:_,generateIntoFramebuffer:b}),k="precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",C="precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}",y="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}",E=new Float32Array([0,0,2,0,0,2]),P=null,D=!1,U={},A=new WeakMap;function L(H){if(!D&&!T(H))throw new Error("WebGL generation not supported")}function Y(H,j,F,V,G,B,N){if(B===void 0&&(B=1),N===void 0&&(N=null),!N&&(N=P,!N)){var K=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1):typeof document<"u"?document.createElement("canvas"):null;if(!K)throw new Error("OffscreenCanvas or DOM canvas not supported");N=P=K.getContext("webgl",{depth:!1})}L(N);var W=new Uint8Array(H*j*4);o(N,function(oe){var Z=oe.gl,ve=oe.withTexture,_e=oe.withTextureFramebuffer;ve("readable",function(ae,he){Z.texImage2D(Z.TEXTURE_2D,0,Z.RGBA,H,j,0,Z.RGBA,Z.UNSIGNED_BYTE,null),_e(ae,he,function(le){O(H,j,F,V,G,B,Z,le,0,0,0),Z.readPixels(0,0,H,j,Z.RGBA,Z.UNSIGNED_BYTE,W)})})});for(var q=new Uint8Array(H*j),ee=0,ce=0;ee<W.length;ee+=4)q[ce++]=W[ee];return q}function M(H,j,F,V,G,B,N,K,W,q){B===void 0&&(B=1),K===void 0&&(K=0),W===void 0&&(W=0),q===void 0&&(q=0),O(H,j,F,V,G,B,N,null,K,W,q)}function O(H,j,F,V,G,B,N,K,W,q,ee){B===void 0&&(B=1),W===void 0&&(W=0),q===void 0&&(q=0),ee===void 0&&(ee=0),L(N);var ce=[];r(F,function(oe,Z,ve,_e){ce.push(oe,Z,ve,_e)}),ce=new Float32Array(ce),o(N,function(oe){var Z=oe.gl,ve=oe.isWebGL2,_e=oe.getExtension,ae=oe.withProgram,he=oe.withTexture,le=oe.withTextureFramebuffer,re=oe.handleContextLoss;if(he("rawDistances",function(fe,ye){(H!==fe._lastWidth||j!==fe._lastHeight)&&Z.texImage2D(Z.TEXTURE_2D,0,Z.RGBA,fe._lastWidth=H,fe._lastHeight=j,0,Z.RGBA,Z.UNSIGNED_BYTE,null),ae("main",k,C,function(ne){var Ue=ne.setAttribute,pe=ne.setUniform,me=!ve&&_e("ANGLE_instanced_arrays"),be=!ve&&_e("EXT_blend_minmax");Ue("aUV",2,Z.STATIC_DRAW,0,E),Ue("aLineSegment",4,Z.DYNAMIC_DRAW,1,ce),pe.apply(void 0,["4f","uGlyphBounds"].concat(V)),pe("1f","uMaxDistance",G),pe("1f","uExponent",B),le(fe,ye,function(xe){Z.enable(Z.BLEND),Z.colorMask(!0,!0,!0,!0),Z.viewport(0,0,H,j),Z.scissor(0,0,H,j),Z.blendFunc(Z.ONE,Z.ONE),Z.blendEquationSeparate(Z.FUNC_ADD,ve?Z.MAX:be.MAX_EXT),Z.clear(Z.COLOR_BUFFER_BIT),ve?Z.drawArraysInstanced(Z.TRIANGLES,0,3,ce.length/4):me.drawArraysInstancedANGLE(Z.TRIANGLES,0,3,ce.length/4)})}),ae("post",e,y,function(ne){ne.setAttribute("aUV",2,Z.STATIC_DRAW,0,E),ne.setUniform("1i","tex",ye),Z.bindFramebuffer(Z.FRAMEBUFFER,K),Z.disable(Z.BLEND),Z.colorMask(ee===0,ee===1,ee===2,ee===3),Z.viewport(W,q,H,j),Z.scissor(W,q,H,j),Z.drawArrays(Z.TRIANGLES,0,3)})}),Z.isContextLost())throw re(),new Error("webgl context lost")})}function T(H){var j=!H||H===P?U:H.canvas||H,F=A.get(j);if(F===void 0){D=!0;var V=null;try{var G=[97,106,97,61,99,137,118,80,80,118,137,99,61,97,106,97],B=Y(4,4,"M8,8L16,8L24,24L16,24Z",[0,0,32,32],24,1,H);F=B&&G.length===B.length&&B.every(function(N,K){return N===G[K]}),F||(V="bad trial run results",console.info(G,B))}catch(N){F=!1,V=N.message}V&&console.warn("WebGL SDF generation not supported:",V),D=!1,A.set(j,F)}return F}var R=Object.freeze({__proto__:null,generate:Y,generateIntoCanvas:M,generateIntoFramebuffer:O,isSupported:T});function I(H,j,F,V,G,B){G===void 0&&(G=Math.max(V[2]-V[0],V[3]-V[1])/2),B===void 0&&(B=1);try{return Y.apply(R,arguments)}catch(N){return console.info("WebGL SDF generation failed, falling back to JS",N),g.apply(x,arguments)}}function Q(H,j,F,V,G,B,N,K,W,q){G===void 0&&(G=Math.max(V[2]-V[0],V[3]-V[1])/2),B===void 0&&(B=1),K===void 0&&(K=0),W===void 0&&(W=0),q===void 0&&(q=0);try{return M.apply(R,arguments)}catch(ee){return console.info("WebGL SDF generation failed, falling back to JS",ee),_.apply(x,arguments)}}return i.forEachPathCommand=m,i.generate=I,i.generateIntoCanvas=Q,i.javascript=x,i.pathToLineSegments=r,i.webgl=R,i.webglUtils=v,Object.defineProperty(i,"__esModule",{value:!0}),i})({})}function zl(){return(function(i){var t={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},d={},m={};d.L=1,m[1]="L",Object.keys(t).forEach(function(re,fe){d[re]=1<<fe+1,m[d[re]]=re}),Object.freeze(d);var r=d.LRI|d.RLI|d.FSI,e=d.L|d.R|d.AL,a=d.B|d.S|d.WS|d.ON|d.FSI|d.LRI|d.RLI|d.PDI,s=d.BN|d.RLE|d.LRE|d.RLO|d.LRO|d.PDF,c=d.S|d.WS|d.B|r|d.PDI|s,o=null;function h(){if(!o){o=new Map;var re=function(ye){if(t.hasOwnProperty(ye)){var ne=0;t[ye].split(",").forEach(function(Ue){var pe=Ue.split("+"),me=pe[0],be=pe[1];me=parseInt(me,36),be=be?parseInt(be,36):0,o.set(ne+=me,d[ye]);for(var xe=0;xe<be;xe++)o.set(++ne,d[ye])})}};for(var fe in t)re(fe)}}function p(re){return h(),o.get(re.codePointAt(0))||d.L}function v(re){return m[p(re)]}var g={pairs:"14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",canonical:"6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"};function _(re,fe){var ye=36,ne=0,Ue=new Map,pe=fe&&new Map,me;return re.split(",").forEach(function be(xe){if(xe.indexOf("+")!==-1)for(var qe=+xe;qe--;)be(me);else{me=xe;var se=xe.split(">"),Se=se[0],Ce=se[1];Se=String.fromCodePoint(ne+=parseInt(Se,ye)),Ce=String.fromCodePoint(ne+=parseInt(Ce,ye)),Ue.set(Se,Ce),fe&&pe.set(Ce,Se)}}),{map:Ue,reverseMap:pe}}var b,w,x;function k(){if(!b){var re=_(g.pairs,!0),fe=re.map,ye=re.reverseMap;b=fe,w=ye,x=_(g.canonical,!1).map}}function C(re){return k(),b.get(re)||null}function y(re){return k(),w.get(re)||null}function E(re){return k(),x.get(re)||null}var P=d.L,D=d.R,U=d.EN,A=d.ES,L=d.ET,Y=d.AN,M=d.CS,O=d.B,T=d.S,R=d.ON,I=d.BN,Q=d.NSM,H=d.AL,j=d.LRO,F=d.RLO,V=d.LRE,G=d.RLE,B=d.PDF,N=d.LRI,K=d.RLI,W=d.FSI,q=d.PDI;function ee(re,fe){for(var ye=125,ne=new Uint32Array(re.length),Ue=0;Ue<re.length;Ue++)ne[Ue]=p(re[Ue]);var pe=new Map;function me(It,Ht){var Ot=ne[It];ne[It]=Ht,pe.set(Ot,pe.get(Ot)-1),Ot&a&&pe.set(a,pe.get(a)-1),pe.set(Ht,(pe.get(Ht)||0)+1),Ht&a&&pe.set(a,(pe.get(a)||0)+1)}for(var be=new Uint8Array(re.length),xe=new Map,qe=[],se=null,Se=0;Se<re.length;Se++)se||qe.push(se={start:Se,end:re.length-1,level:fe==="rtl"?1:fe==="ltr"?0:Ii(Se,!1)}),ne[Se]&O&&(se.end=Se,se=null);for(var Ce=G|V|F|j|r|q|B|O,je=function(It){return It+(It&1?1:2)},Be=function(It){return It+(It&1?2:1)},We=0;We<qe.length;We++){se=qe[We];var we=[{_level:se.level,_override:0,_isolate:0}],de=void 0,ge=0,Me=0,ke=0;pe.clear();for(var Fe=se.start;Fe<=se.end;Fe++){var Ge=ne[Fe];if(de=we[we.length-1],pe.set(Ge,(pe.get(Ge)||0)+1),Ge&a&&pe.set(a,(pe.get(a)||0)+1),Ge&Ce)if(Ge&(G|V)){be[Fe]=de._level;var Pe=(Ge===G?Be:je)(de._level);Pe<=ye&&!ge&&!Me?we.push({_level:Pe,_override:0,_isolate:0}):ge||Me++}else if(Ge&(F|j)){be[Fe]=de._level;var Xe=(Ge===F?Be:je)(de._level);Xe<=ye&&!ge&&!Me?we.push({_level:Xe,_override:Ge&F?D:P,_isolate:0}):ge||Me++}else if(Ge&r){Ge&W&&(Ge=Ii(Fe+1,!0)===1?K:N),be[Fe]=de._level,de._override&&me(Fe,de._override);var et=(Ge===K?Be:je)(de._level);et<=ye&&ge===0&&Me===0?(ke++,we.push({_level:et,_override:0,_isolate:1,_isolInitIndex:Fe})):ge++}else if(Ge&q){if(ge>0)ge--;else if(ke>0){for(Me=0;!we[we.length-1]._isolate;)we.pop();var ze=we[we.length-1]._isolInitIndex;ze!=null&&(xe.set(ze,Fe),xe.set(Fe,ze)),we.pop(),ke--}de=we[we.length-1],be[Fe]=de._level,de._override&&me(Fe,de._override)}else Ge&B?(ge===0&&(Me>0?Me--:!de._isolate&&we.length>1&&(we.pop(),de=we[we.length-1])),be[Fe]=de._level):Ge&O&&(be[Fe]=se.level);else be[Fe]=de._level,de._override&&Ge!==I&&me(Fe,de._override)}for(var Ee=[],Je=null,rt=se.start;rt<=se.end;rt++){var Re=ne[rt];if(!(Re&s)){var Ve=be[rt],Ie=Re&r,De=Re===q;Je&&Ve===Je._level?(Je._end=rt,Je._endsWithIsolInit=Ie):Ee.push(Je={_start:rt,_end:rt,_level:Ve,_startsWithPDI:De,_endsWithIsolInit:Ie})}}for(var Ae=[],Ke=0;Ke<Ee.length;Ke++){var it=Ee[Ke];if(!it._startsWithPDI||it._startsWithPDI&&!xe.has(it._start)){for(var Ne=[Je=it],at=void 0;Je&&Je._endsWithIsolInit&&(at=xe.get(Je._end))!=null;)for(var nt=Ke+1;nt<Ee.length;nt++)if(Ee[nt]._start===at){Ne.push(Je=Ee[nt]);break}for(var $e=[],Qe=0;Qe<Ne.length;Qe++)for(var _t=Ne[Qe],qt=_t._start;qt<=_t._end;qt++)$e.push(qt);for(var rr=be[$e[0]],mr=se.level,jt=$e[0]-1;jt>=0;jt--)if(!(ne[jt]&s)){mr=be[jt];break}var or=$e[$e.length-1],Yt=be[or],Zt=se.level;if(!(ne[or]&r)){for(var zr=or+1;zr<=se.end;zr++)if(!(ne[zr]&s)){Zt=be[zr];break}}Ae.push({_seqIndices:$e,_sosType:Math.max(mr,rr)%2?D:P,_eosType:Math.max(Zt,Yt)%2?D:P})}}for(var Hn=0;Hn<Ae.length;Hn++){var jr=Ae[Hn],Te=jr._seqIndices,Jt=jr._sosType,Pi=jr._eosType,gr=be[Te[0]]&1?D:P;if(pe.get(Q))for(var gn=0;gn<Te.length;gn++){var Xn=Te[gn];if(ne[Xn]&Q){for(var Kn=Jt,sr=gn-1;sr>=0;sr--)if(!(ne[Te[sr]]&s)){Kn=ne[Te[sr]];break}me(Xn,Kn&(r|q)?R:Kn)}}if(pe.get(U))for(var bn=0;bn<Te.length;bn++){var Mi=Te[bn];if(ne[Mi]&U)for(var Wr=bn-1;Wr>=-1;Wr--){var qn=Wr===-1?Jt:ne[Te[Wr]];if(qn&e){qn===H&&me(Mi,Y);break}}}if(pe.get(H))for(var _n=0;_n<Te.length;_n++){var Yn=Te[_n];ne[Yn]&H&&me(Yn,D)}if(pe.get(A)||pe.get(M))for(var Hr=1;Hr<Te.length-1;Hr++){var br=Te[Hr];if(ne[br]&(A|M)){for(var kr=0,wn=0,yn=Hr-1;yn>=0&&(kr=ne[Te[yn]],!!(kr&s));yn--);for(var Zn=Hr+1;Zn<Te.length&&(wn=ne[Te[Zn]],!!(wn&s));Zn++);kr===wn&&(ne[br]===A?kr===U:kr&(U|Y))&&me(br,kr)}}if(pe.get(U)){for(var Qt=0;Qt<Te.length;Qt++)if(ne[Te[Qt]]&U){for(var xn=Qt-1;xn>=0&&ne[Te[xn]]&(L|s);xn--)me(Te[xn],U);for(Qt++;Qt<Te.length&&ne[Te[Qt]]&(L|s|U);Qt++)ne[Te[Qt]]!==U&&me(Te[Qt],U)}}if(pe.get(L)||pe.get(A)||pe.get(M))for(var Xr=0;Xr<Te.length;Xr++){var Jn=Te[Xr];if(ne[Jn]&(L|A|M)){me(Jn,R);for(var Sn=Xr-1;Sn>=0&&ne[Te[Sn]]&s;Sn--)me(Te[Sn],R);for(var Cn=Xr+1;Cn<Te.length&&ne[Te[Cn]]&s;Cn++)me(Te[Cn],R)}}if(pe.get(U))for(var Qn=0,Ei=Jt;Qn<Te.length;Qn++){var Pr=Te[Qn],Wt=ne[Pr];Wt&U?Ei===P&&me(Pr,P):Wt&e&&(Ei=Wt)}if(pe.get(a)){for(var $t=D|U|Y,Mr=$t|P,Kr=[],nr=[],lr=0;lr<Te.length;lr++)if(ne[Te[lr]]&a){var qr=re[Te[lr]],Er=void 0;if(C(qr)!==null)if(nr.length<63)nr.push({char:qr,seqIndex:lr});else break;else if((Er=y(qr))!==null)for(var Dr=nr.length-1;Dr>=0;Dr--){var $n=nr[Dr].char;if($n===Er||$n===y(E(qr))||C(E($n))===qr){Kr.push([nr[Dr].seqIndex,lr]),nr.length=Dr;break}}}Kr.sort(function(It,Ht){return It[0]-Ht[0]});for(var kn=0;kn<Kr.length;kn++){for(var ei=Kr[kn],Pn=ei[0],Tr=ei[1],Di=!1,Bt=0,Mn=Pn+1;Mn<Tr;Mn++){var Ti=Te[Mn];if(ne[Ti]&Mr){Di=!0;var Ui=ne[Ti]&$t?D:P;if(Ui===gr){Bt=Ui;break}}}if(Di&&!Bt){Bt=Jt;for(var ti=Pn-1;ti>=0;ti--){var Ai=Te[ti];if(ne[Ai]&Mr){var Fi=ne[Ai]&$t?D:P;Fi!==gr?Bt=Fi:Bt=gr;break}}}if(Bt){if(ne[Te[Pn]]=ne[Te[Tr]]=Bt,Bt!==gr){for(var _r=Pn+1;_r<Te.length;_r++)if(!(ne[Te[_r]]&s)){p(re[Te[_r]])&Q&&(ne[Te[_r]]=Bt);break}}if(Bt!==gr){for(var ir=Tr+1;ir<Te.length;ir++)if(!(ne[Te[ir]]&s)){p(re[Te[ir]])&Q&&(ne[Te[ir]]=Bt);break}}}}for(var cr=0;cr<Te.length;cr++)if(ne[Te[cr]]&a){for(var Ur=cr,ri=cr,Yr=Jt,Ar=cr-1;Ar>=0;Ar--)if(ne[Te[Ar]]&s)Ur=Ar;else{Yr=ne[Te[Ar]]&$t?D:P;break}for(var Li=Pi,Zr=cr+1;Zr<Te.length;Zr++)if(ne[Te[Zr]]&(a|s))ri=Zr;else{Li=ne[Te[Zr]]&$t?D:P;break}for(var ni=Ur;ni<=ri;ni++)ne[Te[ni]]=Yr===Li?Yr:gr;cr=ri}}}for(var Vt=se.start;Vt<=se.end;Vt++){var ha=be[Vt],En=ne[Vt];if(ha&1?En&(P|U|Y)&&be[Vt]++:En&D?be[Vt]++:En&(Y|U)&&(be[Vt]+=2),En&s&&(be[Vt]=Vt===0?se.level:be[Vt-1]),Vt===se.end||p(re[Vt])&(T|O))for(var Dn=Vt;Dn>=0&&p(re[Dn])&c;Dn--)be[Dn]=se.level}}return{levels:be,paragraphs:qe};function Ii(It,Ht){for(var Ot=It;Ot<re.length;Ot++){var ur=ne[Ot];if(ur&(D|H))return 1;if(ur&(O|P)||Ht&&ur===q)return 0;if(ur&r){var Oi=fa(Ot);Ot=Oi===-1?re.length:Oi}}return 0}function fa(It){for(var Ht=1,Ot=It+1;Ot<re.length;Ot++){var ur=ne[Ot];if(ur&O)break;if(ur&q){if(--Ht===0)return Ot}else ur&r&&Ht++}return-1}}var ce="14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",oe;function Z(){if(!oe){var re=_(ce,!0),fe=re.map;re.reverseMap.forEach(function(ye,ne){fe.set(ne,ye)}),oe=fe}}function ve(re){return Z(),oe.get(re)||null}function _e(re,fe,ye,ne){var Ue=re.length;ye=Math.max(0,ye==null?0:+ye),ne=Math.min(Ue-1,ne==null?Ue-1:+ne);for(var pe=new Map,me=ye;me<=ne;me++)if(fe[me]&1){var be=ve(re[me]);be!==null&&pe.set(me,be)}return pe}function ae(re,fe,ye,ne){var Ue=re.length;ye=Math.max(0,ye==null?0:+ye),ne=Math.min(Ue-1,ne==null?Ue-1:+ne);var pe=[];return fe.paragraphs.forEach(function(me){var be=Math.max(ye,me.start),xe=Math.min(ne,me.end);if(be<xe){for(var qe=fe.levels.slice(be,xe+1),se=xe;se>=be&&p(re[se])&c;se--)qe[se]=me.level;for(var Se=me.level,Ce=1/0,je=0;je<qe.length;je++){var Be=qe[je];Be>Se&&(Se=Be),Be<Ce&&(Ce=Be|1)}for(var We=Se;We>=Ce;We--)for(var we=0;we<qe.length;we++)if(qe[we]>=We){for(var de=we;we+1<qe.length&&qe[we+1]>=We;)we++;we>de&&pe.push([de+be,we+be])}}}),pe}function he(re,fe,ye,ne){var Ue=le(re,fe,ye,ne),pe=[].concat(re);return Ue.forEach(function(me,be){pe[be]=(fe.levels[me]&1?ve(re[me]):null)||re[me]}),pe.join("")}function le(re,fe,ye,ne){for(var Ue=ae(re,fe,ye,ne),pe=[],me=0;me<re.length;me++)pe[me]=me;return Ue.forEach(function(be){for(var xe=be[0],qe=be[1],se=pe.slice(xe,qe+1),Se=se.length;Se--;)pe[qe-Se]=se[Se]}),pe}return i.closingToOpeningBracket=y,i.getBidiCharType=p,i.getBidiCharTypeName=v,i.getCanonicalBracket=E,i.getEmbeddingLevels=ee,i.getMirroredCharacter=ve,i.getMirroredCharactersMap=_e,i.getReorderSegments=ae,i.getReorderedIndices=le,i.getReorderedString=he,i.openingToClosingBracket=C,Object.defineProperty(i,"__esModule",{value:!0}),i})({})}var jl=/\bvoid\s+main\s*\(\s*\)\s*{/g;function no(i){const t=/^[ \t]*#include +<([\w\d./]+)>/gm;function d(m,r){let e=St[r];return e?no(e):m}return i.replace(t,d)}var At=[];for(let i=0;i<256;i++)At[i]=(i<16?"0":"")+i.toString(16);function Lf(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,d=Math.random()*4294967295|0,m=Math.random()*4294967295|0;return(At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]+"-"+At[t&255]+At[t>>8&255]+"-"+At[t>>16&15|64]+At[t>>24&255]+"-"+At[d&63|128]+At[d>>8&255]+"-"+At[d>>16&255]+At[d>>24&255]+At[m&255]+At[m>>8&255]+At[m>>16&255]+At[m>>24&255]).toUpperCase()}var an=Object.assign||function(){let i=arguments[0];for(let t=1,d=arguments.length;t<d;t++){let m=arguments[t];if(m)for(let r in m)Object.prototype.hasOwnProperty.call(m,r)&&(i[r]=m[r])}return i},If=Date.now(),Rs=new WeakMap,Vs=new Map,Of=1e10;function io(i,t){const d=Nf(t);let m=Rs.get(i);if(m||Rs.set(i,m=Object.create(null)),m[d])return new m[d];const r=`_onBeforeCompile${d}`,e=function(o,h){i.onBeforeCompile.call(this,o,h);const p=this.customProgramCacheKey()+"|"+o.vertexShader+"|"+o.fragmentShader;let v=Vs[p];if(!v){const g=Rf(this,o,t,d);v=Vs[p]=g}o.vertexShader=v.vertexShader,o.fragmentShader=v.fragmentShader,an(o.uniforms,this.uniforms),t.timeUniform&&(o.uniforms[t.timeUniform]={get value(){return Date.now()-If}}),this[r]&&this[r](o)},a=function(){return s(t.chained?i:i.clone())},s=function(o){const h=Object.create(o,c);return Object.defineProperty(h,"baseMaterial",{value:i}),Object.defineProperty(h,"id",{value:Of++}),h.uuid=Lf(),h.uniforms=an({},o.uniforms,t.uniforms),h.defines=an({},o.defines,t.defines),h.defines[`TROIKA_DERIVED_MATERIAL_${d}`]="",h.extensions=an({},o.extensions,t.extensions),h._listeners=void 0,h},c={constructor:{value:a},isDerivedMaterial:{value:!0},type:{get:()=>i.type,set:o=>{i.type=o}},isDerivedFrom:{writable:!0,configurable:!0,value:function(o){const h=this.baseMaterial;return o===h||h.isDerivedMaterial&&h.isDerivedFrom(o)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return i.customProgramCacheKey()+"|"+d}},onBeforeCompile:{get(){return e},set(o){this[r]=o}},copy:{writable:!0,configurable:!0,value:function(o){return i.copy.call(this,o),!i.isShaderMaterial&&!i.isDerivedMaterial&&(an(this.extensions,o.extensions),an(this.defines,o.defines),an(this.uniforms,aa.clone(o.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){const o=new i.constructor;return s(o).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let o=this._depthMaterial;return o||(o=this._depthMaterial=io(i.isDerivedMaterial?i.getDepthMaterial():new zn({depthPacking:Si}),t),o.defines.IS_DEPTH_MATERIAL="",o.uniforms=this.uniforms),o}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let o=this._distanceMaterial;return o||(o=this._distanceMaterial=io(i.isDerivedMaterial?i.getDistanceMaterial():new Ci,t),o.defines.IS_DISTANCE_MATERIAL="",o.uniforms=this.uniforms),o}},dispose:{writable:!0,configurable:!0,value(){const{_depthMaterial:o,_distanceMaterial:h}=this;o&&o.dispose(),h&&h.dispose(),i.dispose.call(this)}}};return m[d]=a,new a}function Rf(i,{vertexShader:t,fragmentShader:d},m,r){let{vertexDefs:e,vertexMainIntro:a,vertexMainOutro:s,vertexTransform:c,fragmentDefs:o,fragmentMainIntro:h,fragmentMainOutro:p,fragmentColorTransform:v,customRewriter:g,timeUniform:_}=m;if(e=e||"",a=a||"",s=s||"",o=o||"",h=h||"",p=p||"",(c||g)&&(t=no(t)),(v||g)&&(d=d.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),d=no(d)),g){let b=g({vertexShader:t,fragmentShader:d});t=b.vertexShader,d=b.fragmentShader}if(v){let b=[];d=d.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,w=>(b.push(w),"")),p=`${v}
${b.join(`
`)}
${p}`}if(_){const b=`
uniform float ${_};
`;e=b+e,o=b+o}return c&&(t=`vec3 troika_position_${r};
vec3 troika_normal_${r};
vec2 troika_uv_${r};
${t}
`,e=`${e}
void troikaVertexTransform${r}(inout vec3 position, inout vec3 normal, inout vec2 uv) {
  ${c}
}
`,a=`
troika_position_${r} = vec3(position);
troika_normal_${r} = vec3(normal);
troika_uv_${r} = vec2(uv);
troikaVertexTransform${r}(troika_position_${r}, troika_normal_${r}, troika_uv_${r});
${a}
`,t=t.replace(/\b(position|normal|uv)\b/g,(b,w,x,k)=>/\battribute\s+vec[23]\s+$/.test(k.substr(0,x))?w:`troika_${w}_${r}`),i.map&&i.map.channel>0||(t=t.replace(/\bMAP_UV\b/g,`troika_uv_${r}`))),t=Bs(t,r,e,a,s),d=Bs(d,r,o,h,p),{vertexShader:t,fragmentShader:d}}function Bs(i,t,d,m,r){return(m||r||d)&&(i=i.replace(jl,`
${d}
void troikaOrigMain${t}() {`),i+=`
void main() {
  ${m}
  troikaOrigMain${t}();
  ${r}
}`),i}function Vf(i,t){return i==="uniforms"?void 0:typeof t=="function"?t.toString():t}var Bf=0,Ns=new Map;function Nf(i){const t=JSON.stringify(i,Vf);let d=Ns.get(t);return d==null&&Ns.set(t,d=++Bf),d}function Gf(){return typeof window>"u"&&(self.window=self),(function(i){var t={parse:function(r){var e=t._bin,a=new Uint8Array(r);if(e.readASCII(a,0,4)=="ttcf"){var s=4;e.readUshort(a,s),s+=2,e.readUshort(a,s),s+=2;var c=e.readUint(a,s);s+=4;for(var o=[],h=0;h<c;h++){var p=e.readUint(a,s);s+=4,o.push(t._readFont(a,p))}return o}return[t._readFont(a,0)]},_readFont:function(r,e){var a=t._bin,s=e;a.readFixed(r,e),e+=4;var c=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2;for(var o=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],h={_data:r,_offset:s},p={},v=0;v<c;v++){var g=a.readASCII(r,e,4);e+=4,a.readUint(r,e),e+=4;var _=a.readUint(r,e);e+=4;var b=a.readUint(r,e);e+=4,p[g]={offset:_,length:b}}for(v=0;v<o.length;v++){var w=o[v];p[w]&&(h[w.trim()]=t[w.trim()].parse(r,p[w].offset,p[w].length,h))}return h},_tabOffset:function(r,e,a){for(var s=t._bin,c=s.readUshort(r,a+4),o=a+12,h=0;h<c;h++){var p=s.readASCII(r,o,4);o+=4,s.readUint(r,o),o+=4;var v=s.readUint(r,o);if(o+=4,s.readUint(r,o),o+=4,p==e)return v}return 0}};t._bin={readFixed:function(r,e){return(r[e]<<8|r[e+1])+(r[e+2]<<8|r[e+3])/65540},readF2dot14:function(r,e){return t._bin.readShort(r,e)/16384},readInt:function(r,e){return t._bin._view(r).getInt32(e)},readInt8:function(r,e){return t._bin._view(r).getInt8(e)},readShort:function(r,e){return t._bin._view(r).getInt16(e)},readUshort:function(r,e){return t._bin._view(r).getUint16(e)},readUshorts:function(r,e,a){for(var s=[],c=0;c<a;c++)s.push(t._bin.readUshort(r,e+2*c));return s},readUint:function(r,e){return t._bin._view(r).getUint32(e)},readUint64:function(r,e){return 4294967296*t._bin.readUint(r,e)+t._bin.readUint(r,e+4)},readASCII:function(r,e,a){for(var s="",c=0;c<a;c++)s+=String.fromCharCode(r[e+c]);return s},readUnicode:function(r,e,a){for(var s="",c=0;c<a;c++){var o=r[e++]<<8|r[e++];s+=String.fromCharCode(o)}return s},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(r,e,a){var s=t._bin._tdec;return s&&e==0&&a==r.length?s.decode(r):t._bin.readASCII(r,e,a)},readBytes:function(r,e,a){for(var s=[],c=0;c<a;c++)s.push(r[e+c]);return s},readASCIIArray:function(r,e,a){for(var s=[],c=0;c<a;c++)s.push(String.fromCharCode(r[e+c]));return s},_view:function(r){return r._dataView||(r._dataView=r.buffer?new DataView(r.buffer,r.byteOffset,r.byteLength):new DataView(new Uint8Array(r).buffer))}},t._lctf={},t._lctf.parse=function(r,e,a,s,c){var o=t._bin,h={},p=e;o.readFixed(r,e),e+=4;var v=o.readUshort(r,e);e+=2;var g=o.readUshort(r,e);e+=2;var _=o.readUshort(r,e);return e+=2,h.scriptList=t._lctf.readScriptList(r,p+v),h.featureList=t._lctf.readFeatureList(r,p+g),h.lookupList=t._lctf.readLookupList(r,p+_,c),h},t._lctf.readLookupList=function(r,e,a){var s=t._bin,c=e,o=[],h=s.readUshort(r,e);e+=2;for(var p=0;p<h;p++){var v=s.readUshort(r,e);e+=2;var g=t._lctf.readLookupTable(r,c+v,a);o.push(g)}return o},t._lctf.readLookupTable=function(r,e,a){var s=t._bin,c=e,o={tabs:[]};o.ltype=s.readUshort(r,e),e+=2,o.flag=s.readUshort(r,e),e+=2;var h=s.readUshort(r,e);e+=2;for(var p=o.ltype,v=0;v<h;v++){var g=s.readUshort(r,e);e+=2;var _=a(r,p,c+g,o);o.tabs.push(_)}return o},t._lctf.numOfOnes=function(r){for(var e=0,a=0;a<32;a++)(r>>>a&1)!=0&&e++;return e},t._lctf.readClassDef=function(r,e){var a=t._bin,s=[],c=a.readUshort(r,e);if(e+=2,c==1){var o=a.readUshort(r,e);e+=2;var h=a.readUshort(r,e);e+=2;for(var p=0;p<h;p++)s.push(o+p),s.push(o+p),s.push(a.readUshort(r,e)),e+=2}if(c==2){var v=a.readUshort(r,e);for(e+=2,p=0;p<v;p++)s.push(a.readUshort(r,e)),e+=2,s.push(a.readUshort(r,e)),e+=2,s.push(a.readUshort(r,e)),e+=2}return s},t._lctf.getInterval=function(r,e){for(var a=0;a<r.length;a+=3){var s=r[a],c=r[a+1];if(r[a+2],s<=e&&e<=c)return a}return-1},t._lctf.readCoverage=function(r,e){var a=t._bin,s={};s.fmt=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);return e+=2,s.fmt==1&&(s.tab=a.readUshorts(r,e,c)),s.fmt==2&&(s.tab=a.readUshorts(r,e,3*c)),s},t._lctf.coverageIndex=function(r,e){var a=r.tab;if(r.fmt==1)return a.indexOf(e);if(r.fmt==2){var s=t._lctf.getInterval(a,e);if(s!=-1)return a[s+2]+(e-a[s])}return-1},t._lctf.readFeatureList=function(r,e){var a=t._bin,s=e,c=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readASCII(r,e,4);e+=4;var v=a.readUshort(r,e);e+=2;var g=t._lctf.readFeatureTable(r,s+v);g.tag=p.trim(),c.push(g)}return c},t._lctf.readFeatureTable=function(r,e){var a=t._bin,s=e,c={},o=a.readUshort(r,e);e+=2,o>0&&(c.featureParams=s+o);var h=a.readUshort(r,e);e+=2,c.tab=[];for(var p=0;p<h;p++)c.tab.push(a.readUshort(r,e+2*p));return c},t._lctf.readScriptList=function(r,e){var a=t._bin,s=e,c={},o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readASCII(r,e,4);e+=4;var v=a.readUshort(r,e);e+=2,c[p.trim()]=t._lctf.readScriptTable(r,s+v)}return c},t._lctf.readScriptTable=function(r,e){var a=t._bin,s=e,c={},o=a.readUshort(r,e);e+=2,o>0&&(c.default=t._lctf.readLangSysTable(r,s+o));var h=a.readUshort(r,e);e+=2;for(var p=0;p<h;p++){var v=a.readASCII(r,e,4);e+=4;var g=a.readUshort(r,e);e+=2,c[v.trim()]=t._lctf.readLangSysTable(r,s+g)}return c},t._lctf.readLangSysTable=function(r,e){var a=t._bin,s={};a.readUshort(r,e),e+=2,s.reqFeature=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);return e+=2,s.features=a.readUshorts(r,e,c),s},t.CFF={},t.CFF.parse=function(r,e,a){var s=t._bin;(r=new Uint8Array(r.buffer,e,a))[e=0],r[++e],r[++e],r[++e],e++;var c=[];e=t.CFF.readIndex(r,e,c);for(var o=[],h=0;h<c.length-1;h++)o.push(s.readASCII(r,e+c[h],c[h+1]-c[h]));e+=c[c.length-1];var p=[];e=t.CFF.readIndex(r,e,p);var v=[];for(h=0;h<p.length-1;h++)v.push(t.CFF.readDict(r,e+p[h],e+p[h+1]));e+=p[p.length-1];var g=v[0],_=[];e=t.CFF.readIndex(r,e,_);var b=[];for(h=0;h<_.length-1;h++)b.push(s.readASCII(r,e+_[h],_[h+1]-_[h]));if(e+=_[_.length-1],t.CFF.readSubrs(r,e,g),g.CharStrings){e=g.CharStrings,_=[],e=t.CFF.readIndex(r,e,_);var w=[];for(h=0;h<_.length-1;h++)w.push(s.readBytes(r,e+_[h],_[h+1]-_[h]));g.CharStrings=w}if(g.ROS){e=g.FDArray;var x=[];for(e=t.CFF.readIndex(r,e,x),g.FDArray=[],h=0;h<x.length-1;h++){var k=t.CFF.readDict(r,e+x[h],e+x[h+1]);t.CFF._readFDict(r,k,b),g.FDArray.push(k)}e+=x[x.length-1],e=g.FDSelect,g.FDSelect=[];var C=r[e];if(e++,C!=3)throw C;var y=s.readUshort(r,e);for(e+=2,h=0;h<y+1;h++)g.FDSelect.push(s.readUshort(r,e),r[e+2]),e+=3}return g.Encoding&&(g.Encoding=t.CFF.readEncoding(r,g.Encoding,g.CharStrings.length)),g.charset&&(g.charset=t.CFF.readCharset(r,g.charset,g.CharStrings.length)),t.CFF._readFDict(r,g,b),g},t.CFF._readFDict=function(r,e,a){var s;for(var c in e.Private&&(s=e.Private[1],e.Private=t.CFF.readDict(r,s,s+e.Private[0]),e.Private.Subrs&&t.CFF.readSubrs(r,s+e.Private.Subrs,e.Private)),e)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(c)!=-1&&(e[c]=a[e[c]-426+35])},t.CFF.readSubrs=function(r,e,a){var s=t._bin,c=[];e=t.CFF.readIndex(r,e,c);var o,h=c.length;o=h<1240?107:h<33900?1131:32768,a.Bias=o,a.Subrs=[];for(var p=0;p<c.length-1;p++)a.Subrs.push(s.readBytes(r,e+c[p],c[p+1]-c[p]))},t.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],t.CFF.glyphByUnicode=function(r,e){for(var a=0;a<r.charset.length;a++)if(r.charset[a]==e)return a;return-1},t.CFF.glyphBySE=function(r,e){return e<0||e>255?-1:t.CFF.glyphByUnicode(r,t.CFF.tableSE[e])},t.CFF.readEncoding=function(r,e,a){t._bin;var s=[".notdef"],c=r[e];if(e++,c!=0)throw"error: unknown encoding format: "+c;var o=r[e];e++;for(var h=0;h<o;h++)s.push(r[e+h]);return s},t.CFF.readCharset=function(r,e,a){var s=t._bin,c=[".notdef"],o=r[e];if(e++,o==0)for(var h=0;h<a;h++){var p=s.readUshort(r,e);e+=2,c.push(p)}else{if(o!=1&&o!=2)throw"error: format: "+o;for(;c.length<a;){p=s.readUshort(r,e),e+=2;var v=0;for(o==1?(v=r[e],e++):(v=s.readUshort(r,e),e+=2),h=0;h<=v;h++)c.push(p),p++}}return c},t.CFF.readIndex=function(r,e,a){var s=t._bin,c=s.readUshort(r,e)+1,o=r[e+=2];if(e++,o==1)for(var h=0;h<c;h++)a.push(r[e+h]);else if(o==2)for(h=0;h<c;h++)a.push(s.readUshort(r,e+2*h));else if(o==3)for(h=0;h<c;h++)a.push(16777215&s.readUint(r,e+3*h-1));else if(c!=1)throw"unsupported offset size: "+o+", count: "+c;return(e+=c*o)-1},t.CFF.getCharString=function(r,e,a){var s=t._bin,c=r[e],o=r[e+1];r[e+2],r[e+3],r[e+4];var h=1,p=null,v=null;c<=20&&(p=c,h=1),c==12&&(p=100*c+o,h=2),21<=c&&c<=27&&(p=c,h=1),c==28&&(v=s.readShort(r,e+1),h=3),29<=c&&c<=31&&(p=c,h=1),32<=c&&c<=246&&(v=c-139,h=1),247<=c&&c<=250&&(v=256*(c-247)+o+108,h=2),251<=c&&c<=254&&(v=256*-(c-251)-o-108,h=2),c==255&&(v=s.readInt(r,e+1)/65535,h=5),a.val=v??"o"+p,a.size=h},t.CFF.readCharString=function(r,e,a){for(var s=e+a,c=t._bin,o=[];e<s;){var h=r[e],p=r[e+1];r[e+2],r[e+3],r[e+4];var v=1,g=null,_=null;h<=20&&(g=h,v=1),h==12&&(g=100*h+p,v=2),h!=19&&h!=20||(g=h,v=2),21<=h&&h<=27&&(g=h,v=1),h==28&&(_=c.readShort(r,e+1),v=3),29<=h&&h<=31&&(g=h,v=1),32<=h&&h<=246&&(_=h-139,v=1),247<=h&&h<=250&&(_=256*(h-247)+p+108,v=2),251<=h&&h<=254&&(_=256*-(h-251)-p-108,v=2),h==255&&(_=c.readInt(r,e+1)/65535,v=5),o.push(_??"o"+g),e+=v}return o},t.CFF.readDict=function(r,e,a){for(var s=t._bin,c={},o=[];e<a;){var h=r[e],p=r[e+1];r[e+2],r[e+3],r[e+4];var v=1,g=null,_=null;if(h==28&&(_=s.readShort(r,e+1),v=3),h==29&&(_=s.readInt(r,e+1),v=5),32<=h&&h<=246&&(_=h-139,v=1),247<=h&&h<=250&&(_=256*(h-247)+p+108,v=2),251<=h&&h<=254&&(_=256*-(h-251)-p-108,v=2),h==255)throw _=s.readInt(r,e+1)/65535,v=5,"unknown number";if(h==30){var b=[];for(v=1;;){var w=r[e+v];v++;var x=w>>4,k=15&w;if(x!=15&&b.push(x),k!=15&&b.push(k),k==15)break}for(var C="",y=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],E=0;E<b.length;E++)C+=y[b[E]];_=parseFloat(C)}h<=21&&(g=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][h],v=1,h==12&&(g=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][p],v=2)),g!=null?(c[g]=o.length==1?o[0]:o,o=[]):o.push(_),e+=v}return c},t.cmap={},t.cmap.parse=function(r,e,a){r=new Uint8Array(r.buffer,e,a),e=0;var s=t._bin,c={};s.readUshort(r,e),e+=2;var o=s.readUshort(r,e);e+=2;var h=[];c.tables=[];for(var p=0;p<o;p++){var v=s.readUshort(r,e);e+=2;var g=s.readUshort(r,e);e+=2;var _=s.readUint(r,e);e+=4;var b="p"+v+"e"+g,w=h.indexOf(_);if(w==-1){var x;w=c.tables.length,h.push(_);var k=s.readUshort(r,_);k==0?x=t.cmap.parse0(r,_):k==4?x=t.cmap.parse4(r,_):k==6?x=t.cmap.parse6(r,_):k==12?x=t.cmap.parse12(r,_):console.debug("unknown format: "+k,v,g,_),c.tables.push(x)}if(c[b]!=null)throw"multiple tables for one platform+encoding";c[b]=w}return c},t.cmap.parse0=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2,s.map=[];for(var o=0;o<c-6;o++)s.map.push(r[e+o]);return s},t.cmap.parse4=function(r,e){var a=t._bin,s=e,c={};c.format=a.readUshort(r,e),e+=2;var o=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2;var h=a.readUshort(r,e);e+=2;var p=h/2;c.searchRange=a.readUshort(r,e),e+=2,c.entrySelector=a.readUshort(r,e),e+=2,c.rangeShift=a.readUshort(r,e),e+=2,c.endCount=a.readUshorts(r,e,p),e+=2*p,e+=2,c.startCount=a.readUshorts(r,e,p),e+=2*p,c.idDelta=[];for(var v=0;v<p;v++)c.idDelta.push(a.readShort(r,e)),e+=2;for(c.idRangeOffset=a.readUshorts(r,e,p),e+=2*p,c.glyphIdArray=[];e<s+o;)c.glyphIdArray.push(a.readUshort(r,e)),e+=2;return c},t.cmap.parse6=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,s.firstCode=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);e+=2,s.glyphIdArray=[];for(var o=0;o<c;o++)s.glyphIdArray.push(a.readUshort(r,e)),e+=2;return s},t.cmap.parse12=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2,e+=2,a.readUint(r,e),e+=4,a.readUint(r,e),e+=4;var c=a.readUint(r,e);e+=4,s.groups=[];for(var o=0;o<c;o++){var h=e+12*o,p=a.readUint(r,h+0),v=a.readUint(r,h+4),g=a.readUint(r,h+8);s.groups.push([p,v,g])}return s},t.glyf={},t.glyf.parse=function(r,e,a,s){for(var c=[],o=0;o<s.maxp.numGlyphs;o++)c.push(null);return c},t.glyf._parseGlyf=function(r,e){var a=t._bin,s=r._data,c=t._tabOffset(s,"glyf",r._offset)+r.loca[e];if(r.loca[e]==r.loca[e+1])return null;var o={};if(o.noc=a.readShort(s,c),c+=2,o.xMin=a.readShort(s,c),c+=2,o.yMin=a.readShort(s,c),c+=2,o.xMax=a.readShort(s,c),c+=2,o.yMax=a.readShort(s,c),c+=2,o.xMin>=o.xMax||o.yMin>=o.yMax)return null;if(o.noc>0){o.endPts=[];for(var h=0;h<o.noc;h++)o.endPts.push(a.readUshort(s,c)),c+=2;var p=a.readUshort(s,c);if(c+=2,s.length-c<p)return null;o.instructions=a.readBytes(s,c,p),c+=p;var v=o.endPts[o.noc-1]+1;for(o.flags=[],h=0;h<v;h++){var g=s[c];if(c++,o.flags.push(g),(8&g)!=0){var _=s[c];c++;for(var b=0;b<_;b++)o.flags.push(g),h++}}for(o.xs=[],h=0;h<v;h++){var w=(2&o.flags[h])!=0,x=(16&o.flags[h])!=0;w?(o.xs.push(x?s[c]:-s[c]),c++):x?o.xs.push(0):(o.xs.push(a.readShort(s,c)),c+=2)}for(o.ys=[],h=0;h<v;h++)w=(4&o.flags[h])!=0,x=(32&o.flags[h])!=0,w?(o.ys.push(x?s[c]:-s[c]),c++):x?o.ys.push(0):(o.ys.push(a.readShort(s,c)),c+=2);var k=0,C=0;for(h=0;h<v;h++)k+=o.xs[h],C+=o.ys[h],o.xs[h]=k,o.ys[h]=C}else{var y;o.parts=[];do{y=a.readUshort(s,c),c+=2;var E={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(o.parts.push(E),E.glyphIndex=a.readUshort(s,c),c+=2,1&y){var P=a.readShort(s,c);c+=2;var D=a.readShort(s,c);c+=2}else P=a.readInt8(s,c),c++,D=a.readInt8(s,c),c++;2&y?(E.m.tx=P,E.m.ty=D):(E.p1=P,E.p2=D),8&y?(E.m.a=E.m.d=a.readF2dot14(s,c),c+=2):64&y?(E.m.a=a.readF2dot14(s,c),c+=2,E.m.d=a.readF2dot14(s,c),c+=2):128&y&&(E.m.a=a.readF2dot14(s,c),c+=2,E.m.b=a.readF2dot14(s,c),c+=2,E.m.c=a.readF2dot14(s,c),c+=2,E.m.d=a.readF2dot14(s,c),c+=2)}while(32&y);if(256&y){var U=a.readUshort(s,c);for(c+=2,o.instr=[],h=0;h<U;h++)o.instr.push(s[c]),c++}}return o},t.GDEF={},t.GDEF.parse=function(r,e,a,s){var c=e;e+=4;var o=t._bin.readUshort(r,e);return{glyphClassDef:o===0?null:t._lctf.readClassDef(r,c+o)}},t.GPOS={},t.GPOS.parse=function(r,e,a,s){return t._lctf.parse(r,e,a,s,t.GPOS.subt)},t.GPOS.subt=function(r,e,a,s){var c=t._bin,o=a,h={};if(h.fmt=c.readUshort(r,a),a+=2,e==1||e==2||e==3||e==7||e==8&&h.fmt<=2){var p=c.readUshort(r,a);a+=2,h.coverage=t._lctf.readCoverage(r,p+o)}if(e==1&&h.fmt==1){var v=c.readUshort(r,a);a+=2,v!=0&&(h.pos=t.GPOS.readValueRecord(r,a,v))}else if(e==2&&h.fmt>=1&&h.fmt<=2){v=c.readUshort(r,a),a+=2;var g=c.readUshort(r,a);a+=2;var _=t._lctf.numOfOnes(v),b=t._lctf.numOfOnes(g);if(h.fmt==1){h.pairsets=[];var w=c.readUshort(r,a);a+=2;for(var x=0;x<w;x++){var k=o+c.readUshort(r,a);a+=2;var C=c.readUshort(r,k);k+=2;for(var y=[],E=0;E<C;E++){var P=c.readUshort(r,k);k+=2,v!=0&&(M=t.GPOS.readValueRecord(r,k,v),k+=2*_),g!=0&&(O=t.GPOS.readValueRecord(r,k,g),k+=2*b),y.push({gid2:P,val1:M,val2:O})}h.pairsets.push(y)}}if(h.fmt==2){var D=c.readUshort(r,a);a+=2;var U=c.readUshort(r,a);a+=2;var A=c.readUshort(r,a);a+=2;var L=c.readUshort(r,a);for(a+=2,h.classDef1=t._lctf.readClassDef(r,o+D),h.classDef2=t._lctf.readClassDef(r,o+U),h.matrix=[],x=0;x<A;x++){var Y=[];for(E=0;E<L;E++){var M=null,O=null;v!=0&&(M=t.GPOS.readValueRecord(r,a,v),a+=2*_),g!=0&&(O=t.GPOS.readValueRecord(r,a,g),a+=2*b),Y.push({val1:M,val2:O})}h.matrix.push(Y)}}}else if(e==4&&h.fmt==1)h.markCoverage=t._lctf.readCoverage(r,c.readUshort(r,a)+o),h.baseCoverage=t._lctf.readCoverage(r,c.readUshort(r,a+2)+o),h.markClassCount=c.readUshort(r,a+4),h.markArray=t.GPOS.readMarkArray(r,c.readUshort(r,a+6)+o),h.baseArray=t.GPOS.readBaseArray(r,c.readUshort(r,a+8)+o,h.markClassCount);else if(e==6&&h.fmt==1)h.mark1Coverage=t._lctf.readCoverage(r,c.readUshort(r,a)+o),h.mark2Coverage=t._lctf.readCoverage(r,c.readUshort(r,a+2)+o),h.markClassCount=c.readUshort(r,a+4),h.mark1Array=t.GPOS.readMarkArray(r,c.readUshort(r,a+6)+o),h.mark2Array=t.GPOS.readBaseArray(r,c.readUshort(r,a+8)+o,h.markClassCount);else{if(e==9&&h.fmt==1){var T=c.readUshort(r,a);a+=2;var R=c.readUint(r,a);if(a+=4,s.ltype==9)s.ltype=T;else if(s.ltype!=T)throw"invalid extension substitution";return t.GPOS.subt(r,s.ltype,o+R)}console.debug("unsupported GPOS table LookupType",e,"format",h.fmt)}return h},t.GPOS.readValueRecord=function(r,e,a){var s=t._bin,c=[];return c.push(1&a?s.readShort(r,e):0),e+=1&a?2:0,c.push(2&a?s.readShort(r,e):0),e+=2&a?2:0,c.push(4&a?s.readShort(r,e):0),e+=4&a?2:0,c.push(8&a?s.readShort(r,e):0),e+=8&a?2:0,c},t.GPOS.readBaseArray=function(r,e,a){var s=t._bin,c=[],o=e,h=s.readUshort(r,e);e+=2;for(var p=0;p<h;p++){for(var v=[],g=0;g<a;g++)v.push(t.GPOS.readAnchorRecord(r,o+s.readUshort(r,e))),e+=2;c.push(v)}return c},t.GPOS.readMarkArray=function(r,e){var a=t._bin,s=[],c=e,o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=t.GPOS.readAnchorRecord(r,a.readUshort(r,e+2)+c);p.markClass=a.readUshort(r,e),s.push(p),e+=4}return s},t.GPOS.readAnchorRecord=function(r,e){var a=t._bin,s={};return s.fmt=a.readUshort(r,e),s.x=a.readShort(r,e+2),s.y=a.readShort(r,e+4),s},t.GSUB={},t.GSUB.parse=function(r,e,a,s){return t._lctf.parse(r,e,a,s,t.GSUB.subt)},t.GSUB.subt=function(r,e,a,s){var c=t._bin,o=a,h={};if(h.fmt=c.readUshort(r,a),a+=2,e!=1&&e!=2&&e!=4&&e!=5&&e!=6)return null;if(e==1||e==2||e==4||e==5&&h.fmt<=2||e==6&&h.fmt<=2){var p=c.readUshort(r,a);a+=2,h.coverage=t._lctf.readCoverage(r,o+p)}if(e==1&&h.fmt>=1&&h.fmt<=2){if(h.fmt==1)h.delta=c.readShort(r,a),a+=2;else if(h.fmt==2){var v=c.readUshort(r,a);a+=2,h.newg=c.readUshorts(r,a,v),a+=2*h.newg.length}}else if(e==2&&h.fmt==1){v=c.readUshort(r,a),a+=2,h.seqs=[];for(var g=0;g<v;g++){var _=c.readUshort(r,a)+o;a+=2;var b=c.readUshort(r,_);h.seqs.push(c.readUshorts(r,_+2,b))}}else if(e==4)for(h.vals=[],v=c.readUshort(r,a),a+=2,g=0;g<v;g++){var w=c.readUshort(r,a);a+=2,h.vals.push(t.GSUB.readLigatureSet(r,o+w))}else if(e==5&&h.fmt==2){if(h.fmt==2){var x=c.readUshort(r,a);a+=2,h.cDef=t._lctf.readClassDef(r,o+x),h.scset=[];var k=c.readUshort(r,a);for(a+=2,g=0;g<k;g++){var C=c.readUshort(r,a);a+=2,h.scset.push(C==0?null:t.GSUB.readSubClassSet(r,o+C))}}}else if(e==6&&h.fmt==3){if(h.fmt==3){for(g=0;g<3;g++){v=c.readUshort(r,a),a+=2;for(var y=[],E=0;E<v;E++)y.push(t._lctf.readCoverage(r,o+c.readUshort(r,a+2*E)));a+=2*v,g==0&&(h.backCvg=y),g==1&&(h.inptCvg=y),g==2&&(h.ahedCvg=y)}v=c.readUshort(r,a),a+=2,h.lookupRec=t.GSUB.readSubstLookupRecords(r,a,v)}}else{if(e==7&&h.fmt==1){var P=c.readUshort(r,a);a+=2;var D=c.readUint(r,a);if(a+=4,s.ltype==9)s.ltype=P;else if(s.ltype!=P)throw"invalid extension substitution";return t.GSUB.subt(r,s.ltype,o+D)}console.debug("unsupported GSUB table LookupType",e,"format",h.fmt)}return h},t.GSUB.readSubClassSet=function(r,e){var a=t._bin.readUshort,s=e,c=[],o=a(r,e);e+=2;for(var h=0;h<o;h++){var p=a(r,e);e+=2,c.push(t.GSUB.readSubClassRule(r,s+p))}return c},t.GSUB.readSubClassRule=function(r,e){var a=t._bin.readUshort,s={},c=a(r,e),o=a(r,e+=2);e+=2,s.input=[];for(var h=0;h<c-1;h++)s.input.push(a(r,e)),e+=2;return s.substLookupRecords=t.GSUB.readSubstLookupRecords(r,e,o),s},t.GSUB.readSubstLookupRecords=function(r,e,a){for(var s=t._bin.readUshort,c=[],o=0;o<a;o++)c.push(s(r,e),s(r,e+2)),e+=4;return c},t.GSUB.readChainSubClassSet=function(r,e){var a=t._bin,s=e,c=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readUshort(r,e);e+=2,c.push(t.GSUB.readChainSubClassRule(r,s+p))}return c},t.GSUB.readChainSubClassRule=function(r,e){for(var a=t._bin,s={},c=["backtrack","input","lookahead"],o=0;o<c.length;o++){var h=a.readUshort(r,e);e+=2,o==1&&h--,s[c[o]]=a.readUshorts(r,e,h),e+=2*s[c[o]].length}return h=a.readUshort(r,e),e+=2,s.subst=a.readUshorts(r,e,2*h),e+=2*s.subst.length,s},t.GSUB.readLigatureSet=function(r,e){var a=t._bin,s=e,c=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readUshort(r,e);e+=2,c.push(t.GSUB.readLigature(r,s+p))}return c},t.GSUB.readLigature=function(r,e){var a=t._bin,s={chain:[]};s.nglyph=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);e+=2;for(var o=0;o<c-1;o++)s.chain.push(a.readUshort(r,e)),e+=2;return s},t.head={},t.head.parse=function(r,e,a){var s=t._bin,c={};return s.readFixed(r,e),e+=4,c.fontRevision=s.readFixed(r,e),e+=4,s.readUint(r,e),e+=4,s.readUint(r,e),e+=4,c.flags=s.readUshort(r,e),e+=2,c.unitsPerEm=s.readUshort(r,e),e+=2,c.created=s.readUint64(r,e),e+=8,c.modified=s.readUint64(r,e),e+=8,c.xMin=s.readShort(r,e),e+=2,c.yMin=s.readShort(r,e),e+=2,c.xMax=s.readShort(r,e),e+=2,c.yMax=s.readShort(r,e),e+=2,c.macStyle=s.readUshort(r,e),e+=2,c.lowestRecPPEM=s.readUshort(r,e),e+=2,c.fontDirectionHint=s.readShort(r,e),e+=2,c.indexToLocFormat=s.readShort(r,e),e+=2,c.glyphDataFormat=s.readShort(r,e),e+=2,c},t.hhea={},t.hhea.parse=function(r,e,a){var s=t._bin,c={};return s.readFixed(r,e),e+=4,c.ascender=s.readShort(r,e),e+=2,c.descender=s.readShort(r,e),e+=2,c.lineGap=s.readShort(r,e),e+=2,c.advanceWidthMax=s.readUshort(r,e),e+=2,c.minLeftSideBearing=s.readShort(r,e),e+=2,c.minRightSideBearing=s.readShort(r,e),e+=2,c.xMaxExtent=s.readShort(r,e),e+=2,c.caretSlopeRise=s.readShort(r,e),e+=2,c.caretSlopeRun=s.readShort(r,e),e+=2,c.caretOffset=s.readShort(r,e),e+=2,e+=8,c.metricDataFormat=s.readShort(r,e),e+=2,c.numberOfHMetrics=s.readUshort(r,e),e+=2,c},t.hmtx={},t.hmtx.parse=function(r,e,a,s){for(var c=t._bin,o={aWidth:[],lsBearing:[]},h=0,p=0,v=0;v<s.maxp.numGlyphs;v++)v<s.hhea.numberOfHMetrics&&(h=c.readUshort(r,e),e+=2,p=c.readShort(r,e),e+=2),o.aWidth.push(h),o.lsBearing.push(p);return o},t.kern={},t.kern.parse=function(r,e,a,s){var c=t._bin,o=c.readUshort(r,e);if(e+=2,o==1)return t.kern.parseV1(r,e-2,a,s);var h=c.readUshort(r,e);e+=2;for(var p={glyph1:[],rval:[]},v=0;v<h;v++){e+=2,a=c.readUshort(r,e),e+=2;var g=c.readUshort(r,e);e+=2;var _=g>>>8;if((_&=15)!=0)throw"unknown kern table format: "+_;e=t.kern.readFormat0(r,e,p)}return p},t.kern.parseV1=function(r,e,a,s){var c=t._bin;c.readFixed(r,e),e+=4;var o=c.readUint(r,e);e+=4;for(var h={glyph1:[],rval:[]},p=0;p<o;p++){c.readUint(r,e),e+=4;var v=c.readUshort(r,e);e+=2,c.readUshort(r,e),e+=2;var g=v>>>8;if((g&=15)!=0)throw"unknown kern table format: "+g;e=t.kern.readFormat0(r,e,h)}return h},t.kern.readFormat0=function(r,e,a){var s=t._bin,c=-1,o=s.readUshort(r,e);e+=2,s.readUshort(r,e),e+=2,s.readUshort(r,e),e+=2,s.readUshort(r,e),e+=2;for(var h=0;h<o;h++){var p=s.readUshort(r,e);e+=2;var v=s.readUshort(r,e);e+=2;var g=s.readShort(r,e);e+=2,p!=c&&(a.glyph1.push(p),a.rval.push({glyph2:[],vals:[]}));var _=a.rval[a.rval.length-1];_.glyph2.push(v),_.vals.push(g),c=p}return e},t.loca={},t.loca.parse=function(r,e,a,s){var c=t._bin,o=[],h=s.head.indexToLocFormat,p=s.maxp.numGlyphs+1;if(h==0)for(var v=0;v<p;v++)o.push(c.readUshort(r,e+(v<<1))<<1);if(h==1)for(v=0;v<p;v++)o.push(c.readUint(r,e+(v<<2)));return o},t.maxp={},t.maxp.parse=function(r,e,a){var s=t._bin,c={},o=s.readUint(r,e);return e+=4,c.numGlyphs=s.readUshort(r,e),e+=2,o==65536&&(c.maxPoints=s.readUshort(r,e),e+=2,c.maxContours=s.readUshort(r,e),e+=2,c.maxCompositePoints=s.readUshort(r,e),e+=2,c.maxCompositeContours=s.readUshort(r,e),e+=2,c.maxZones=s.readUshort(r,e),e+=2,c.maxTwilightPoints=s.readUshort(r,e),e+=2,c.maxStorage=s.readUshort(r,e),e+=2,c.maxFunctionDefs=s.readUshort(r,e),e+=2,c.maxInstructionDefs=s.readUshort(r,e),e+=2,c.maxStackElements=s.readUshort(r,e),e+=2,c.maxSizeOfInstructions=s.readUshort(r,e),e+=2,c.maxComponentElements=s.readUshort(r,e),e+=2,c.maxComponentDepth=s.readUshort(r,e),e+=2),c},t.name={},t.name.parse=function(r,e,a){var s=t._bin,c={};s.readUshort(r,e),e+=2;var o=s.readUshort(r,e);e+=2,s.readUshort(r,e);for(var h,p=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],v=e+=2,g=0;g<o;g++){var _=s.readUshort(r,e);e+=2;var b=s.readUshort(r,e);e+=2;var w=s.readUshort(r,e);e+=2;var x=s.readUshort(r,e);e+=2;var k=s.readUshort(r,e);e+=2;var C=s.readUshort(r,e);e+=2;var y,E=p[x],P=v+12*o+C;if(_==0)y=s.readUnicode(r,P,k/2);else if(_==3&&b==0)y=s.readUnicode(r,P,k/2);else if(b==0)y=s.readASCII(r,P,k);else if(b==1)y=s.readUnicode(r,P,k/2);else if(b==3)y=s.readUnicode(r,P,k/2);else{if(_!=1)throw"unknown encoding "+b+", platformID: "+_;y=s.readASCII(r,P,k),console.debug("reading unknown MAC encoding "+b+" as ASCII")}var D="p"+_+","+w.toString(16);c[D]??(c[D]={}),c[D][E!==void 0?E:x]=y,c[D]._lang=w}for(var U in c)if(c[U].postScriptName!=null&&c[U]._lang==1033)return c[U];for(var U in c)if(c[U].postScriptName!=null&&c[U]._lang==0)return c[U];for(var U in c)if(c[U].postScriptName!=null&&c[U]._lang==3084)return c[U];for(var U in c)if(c[U].postScriptName!=null)return c[U];for(var U in c){h=U;break}return console.debug("returning name table with languageID "+c[h]._lang),c[h]},t["OS/2"]={},t["OS/2"].parse=function(r,e,a){var s=t._bin.readUshort(r,e);e+=2;var c={};if(s==0)t["OS/2"].version0(r,e,c);else if(s==1)t["OS/2"].version1(r,e,c);else if(s==2||s==3||s==4)t["OS/2"].version2(r,e,c);else{if(s!=5)throw"unknown OS/2 table version: "+s;t["OS/2"].version5(r,e,c)}return c},t["OS/2"].version0=function(r,e,a){var s=t._bin;return a.xAvgCharWidth=s.readShort(r,e),e+=2,a.usWeightClass=s.readUshort(r,e),e+=2,a.usWidthClass=s.readUshort(r,e),e+=2,a.fsType=s.readUshort(r,e),e+=2,a.ySubscriptXSize=s.readShort(r,e),e+=2,a.ySubscriptYSize=s.readShort(r,e),e+=2,a.ySubscriptXOffset=s.readShort(r,e),e+=2,a.ySubscriptYOffset=s.readShort(r,e),e+=2,a.ySuperscriptXSize=s.readShort(r,e),e+=2,a.ySuperscriptYSize=s.readShort(r,e),e+=2,a.ySuperscriptXOffset=s.readShort(r,e),e+=2,a.ySuperscriptYOffset=s.readShort(r,e),e+=2,a.yStrikeoutSize=s.readShort(r,e),e+=2,a.yStrikeoutPosition=s.readShort(r,e),e+=2,a.sFamilyClass=s.readShort(r,e),e+=2,a.panose=s.readBytes(r,e,10),e+=10,a.ulUnicodeRange1=s.readUint(r,e),e+=4,a.ulUnicodeRange2=s.readUint(r,e),e+=4,a.ulUnicodeRange3=s.readUint(r,e),e+=4,a.ulUnicodeRange4=s.readUint(r,e),e+=4,a.achVendID=[s.readInt8(r,e),s.readInt8(r,e+1),s.readInt8(r,e+2),s.readInt8(r,e+3)],e+=4,a.fsSelection=s.readUshort(r,e),e+=2,a.usFirstCharIndex=s.readUshort(r,e),e+=2,a.usLastCharIndex=s.readUshort(r,e),e+=2,a.sTypoAscender=s.readShort(r,e),e+=2,a.sTypoDescender=s.readShort(r,e),e+=2,a.sTypoLineGap=s.readShort(r,e),e+=2,a.usWinAscent=s.readUshort(r,e),e+=2,a.usWinDescent=s.readUshort(r,e),e+=2},t["OS/2"].version1=function(r,e,a){var s=t._bin;return e=t["OS/2"].version0(r,e,a),a.ulCodePageRange1=s.readUint(r,e),e+=4,a.ulCodePageRange2=s.readUint(r,e),e+=4},t["OS/2"].version2=function(r,e,a){var s=t._bin;return e=t["OS/2"].version1(r,e,a),a.sxHeight=s.readShort(r,e),e+=2,a.sCapHeight=s.readShort(r,e),e+=2,a.usDefault=s.readUshort(r,e),e+=2,a.usBreak=s.readUshort(r,e),e+=2,a.usMaxContext=s.readUshort(r,e),e+=2},t["OS/2"].version5=function(r,e,a){var s=t._bin;return e=t["OS/2"].version2(r,e,a),a.usLowerOpticalPointSize=s.readUshort(r,e),e+=2,a.usUpperOpticalPointSize=s.readUshort(r,e),e+=2},t.post={},t.post.parse=function(r,e,a){var s=t._bin,c={};return c.version=s.readFixed(r,e),e+=4,c.italicAngle=s.readFixed(r,e),e+=4,c.underlinePosition=s.readShort(r,e),e+=2,c.underlineThickness=s.readShort(r,e),e+=2,c},t??={},t.U??(t.U={}),t.U.codeToGlyph=function(r,e){var a=r.cmap,s=-1;if(a.p0e4!=null?s=a.p0e4:a.p3e1!=null?s=a.p3e1:a.p1e0!=null?s=a.p1e0:a.p0e3!=null&&(s=a.p0e3),s==-1)throw"no familiar platform and encoding!";var c=a.tables[s];if(c.format==0)return e>=c.map.length?0:c.map[e];if(c.format==4){for(var o=-1,h=0;h<c.endCount.length;h++)if(e<=c.endCount[h]){o=h;break}return o==-1||c.startCount[o]>e?0:65535&(c.idRangeOffset[o]!=0?c.glyphIdArray[e-c.startCount[o]+(c.idRangeOffset[o]>>1)-(c.idRangeOffset.length-o)]:e+c.idDelta[o])}if(c.format==12){if(e>c.groups[c.groups.length-1][1])return 0;for(h=0;h<c.groups.length;h++){var p=c.groups[h];if(p[0]<=e&&e<=p[1])return p[2]+(e-p[0])}return 0}throw"unknown cmap table format "+c.format},t.U.glyphToPath=function(r,e){var a={cmds:[],crds:[]};if(r.SVG&&r.SVG.entries[e]){var s=r.SVG.entries[e];return s==null?a:(typeof s=="string"&&(s=t.SVG.toPath(s),r.SVG.entries[e]=s),s)}if(r.CFF){var c={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:r.CFF.Private?r.CFF.Private.defaultWidthX:0,open:!1},o=r.CFF,h=r.CFF.Private;if(o.ROS){for(var p=0;o.FDSelect[p+2]<=e;)p+=2;h=o.FDArray[o.FDSelect[p+1]].Private}t.U._drawCFF(r.CFF.CharStrings[e],c,o,h,a)}else r.glyf&&t.U._drawGlyf(e,r,a);return a},t.U._drawGlyf=function(r,e,a){var s=e.glyf[r];s??=e.glyf[r]=t.glyf._parseGlyf(e,r),s!=null&&(s.noc>-1?t.U._simpleGlyph(s,a):t.U._compoGlyph(s,e,a))},t.U._simpleGlyph=function(r,e){for(var a=0;a<r.noc;a++){for(var s=a==0?0:r.endPts[a-1]+1,c=r.endPts[a],o=s;o<=c;o++){var h=o==s?c:o-1,p=o==c?s:o+1,v=1&r.flags[o],g=1&r.flags[h],_=1&r.flags[p],b=r.xs[o],w=r.ys[o];if(o==s)if(v){if(!g){t.U.P.moveTo(e,b,w);continue}t.U.P.moveTo(e,r.xs[h],r.ys[h])}else g?t.U.P.moveTo(e,r.xs[h],r.ys[h]):t.U.P.moveTo(e,(r.xs[h]+b)/2,(r.ys[h]+w)/2);v?g&&t.U.P.lineTo(e,b,w):_?t.U.P.qcurveTo(e,b,w,r.xs[p],r.ys[p]):t.U.P.qcurveTo(e,b,w,(b+r.xs[p])/2,(w+r.ys[p])/2)}t.U.P.closePath(e)}},t.U._compoGlyph=function(r,e,a){for(var s=0;s<r.parts.length;s++){var c={cmds:[],crds:[]},o=r.parts[s];t.U._drawGlyf(o.glyphIndex,e,c);for(var h=o.m,p=0;p<c.crds.length;p+=2){var v=c.crds[p],g=c.crds[p+1];a.crds.push(v*h.a+g*h.b+h.tx),a.crds.push(v*h.c+g*h.d+h.ty)}for(p=0;p<c.cmds.length;p++)a.cmds.push(c.cmds[p])}},t.U._getGlyphClass=function(r,e){var a=t._lctf.getInterval(e,r);return a==-1?0:e[a+2]},t.U._applySubs=function(r,e,a,s){for(var c=r.length-e-1,o=0;o<a.tabs.length;o++)if(a.tabs[o]!=null){var h,p=a.tabs[o];if(!p.coverage||(h=t._lctf.coverageIndex(p.coverage,r[e]))!=-1){if(a.ltype==1)r[e],p.fmt==1?r[e]=r[e]+p.delta:r[e]=p.newg[h];else if(a.ltype==4)for(var v=p.vals[h],g=0;g<v.length;g++){var _=v[g],b=_.chain.length;if(!(b>c)){for(var w=!0,x=0,k=0;k<b;k++){for(;r[e+x+(1+k)]==-1;)x++;_.chain[k]!=r[e+x+(1+k)]&&(w=!1)}if(w){for(r[e]=_.nglyph,k=0;k<b+x;k++)r[e+k+1]=-1;break}}}else if(a.ltype==5&&p.fmt==2)for(var C=t._lctf.getInterval(p.cDef,r[e]),y=p.cDef[C+2],E=p.scset[y],P=0;P<E.length;P++){var D=E[P],U=D.input;if(!(U.length>c)){for(w=!0,k=0;k<U.length;k++){var A=t._lctf.getInterval(p.cDef,r[e+1+k]);if(C==-1&&p.cDef[A+2]!=U[k]){w=!1;break}}if(w){var L=D.substLookupRecords;for(g=0;g<L.length;g+=2)L[g],L[g+1]}}}else if(a.ltype==6&&p.fmt==3){if(!t.U._glsCovered(r,p.backCvg,e-p.backCvg.length)||!t.U._glsCovered(r,p.inptCvg,e)||!t.U._glsCovered(r,p.ahedCvg,e+p.inptCvg.length))continue;var Y=p.lookupRec;for(P=0;P<Y.length;P+=2){C=Y[P];var M=s[Y[P+1]];t.U._applySubs(r,e+C,M,s)}}}}},t.U._glsCovered=function(r,e,a){for(var s=0;s<e.length;s++)if(t._lctf.coverageIndex(e[s],r[a+s])==-1)return!1;return!0},t.U.glyphsToPath=function(r,e,a){for(var s={cmds:[],crds:[]},c=0,o=0;o<e.length;o++){var h=e[o];if(h!=-1){for(var p=o<e.length-1&&e[o+1]!=-1?e[o+1]:0,v=t.U.glyphToPath(r,h),g=0;g<v.crds.length;g+=2)s.crds.push(v.crds[g]+c),s.crds.push(v.crds[g+1]);for(a&&s.cmds.push(a),g=0;g<v.cmds.length;g++)s.cmds.push(v.cmds[g]);a&&s.cmds.push("X"),c+=r.hmtx.aWidth[h],o<e.length-1&&(c+=t.U.getPairAdjustment(r,h,p))}}return s},t.U.P={},t.U.P.moveTo=function(r,e,a){r.cmds.push("M"),r.crds.push(e,a)},t.U.P.lineTo=function(r,e,a){r.cmds.push("L"),r.crds.push(e,a)},t.U.P.curveTo=function(r,e,a,s,c,o,h){r.cmds.push("C"),r.crds.push(e,a,s,c,o,h)},t.U.P.qcurveTo=function(r,e,a,s,c){r.cmds.push("Q"),r.crds.push(e,a,s,c)},t.U.P.closePath=function(r){r.cmds.push("Z")},t.U._drawCFF=function(r,e,a,s,c){for(var o=e.stack,h=e.nStems,p=e.haveWidth,v=e.width,g=e.open,_=0,b=e.x,w=e.y,x=0,k=0,C=0,y=0,E=0,P=0,D=0,U=0,A=0,L=0,Y={val:0,size:0};_<r.length;){t.CFF.getCharString(r,_,Y);var M=Y.val;if(_+=Y.size,M=="o1"||M=="o18")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0;else if(M=="o3"||M=="o23")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0;else if(M=="o4")o.length>1&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),g&&t.U.P.closePath(c),w+=o.pop(),t.U.P.moveTo(c,b,w),g=!0;else if(M=="o5")for(;o.length>0;)b+=o.shift(),w+=o.shift(),t.U.P.lineTo(c,b,w);else if(M=="o6"||M=="o7")for(var O=o.length,T=M=="o6",R=0;R<O;R++){var I=o.shift();T?b+=I:w+=I,T=!T,t.U.P.lineTo(c,b,w)}else if(M=="o8"||M=="o24"){O=o.length;for(var Q=0;Q+6<=O;)x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),b=C+o.shift(),w=y+o.shift(),t.U.P.curveTo(c,x,k,C,y,b,w),Q+=6;M=="o24"&&(b+=o.shift(),w+=o.shift(),t.U.P.lineTo(c,b,w))}else{if(M=="o11")break;if(M=="o1234"||M=="o1235"||M=="o1236"||M=="o1237")M=="o1234"&&(k=w,C=(x=b+o.shift())+o.shift(),L=y=k+o.shift(),P=y,U=w,b=(D=(E=(A=C+o.shift())+o.shift())+o.shift())+o.shift(),t.U.P.curveTo(c,x,k,C,y,A,L),t.U.P.curveTo(c,E,P,D,U,b,w)),M=="o1235"&&(x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),A=C+o.shift(),L=y+o.shift(),E=A+o.shift(),P=L+o.shift(),D=E+o.shift(),U=P+o.shift(),b=D+o.shift(),w=U+o.shift(),o.shift(),t.U.P.curveTo(c,x,k,C,y,A,L),t.U.P.curveTo(c,E,P,D,U,b,w)),M=="o1236"&&(x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),L=y=k+o.shift(),P=y,D=(E=(A=C+o.shift())+o.shift())+o.shift(),U=P+o.shift(),b=D+o.shift(),t.U.P.curveTo(c,x,k,C,y,A,L),t.U.P.curveTo(c,E,P,D,U,b,w)),M=="o1237"&&(x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),A=C+o.shift(),L=y+o.shift(),E=A+o.shift(),P=L+o.shift(),D=E+o.shift(),U=P+o.shift(),Math.abs(D-b)>Math.abs(U-w)?b=D+o.shift():w=U+o.shift(),t.U.P.curveTo(c,x,k,C,y,A,L),t.U.P.curveTo(c,E,P,D,U,b,w));else if(M=="o14"){if(o.length>0&&!p&&(v=o.shift()+a.nominalWidthX,p=!0),o.length==4){var H=o.shift(),j=o.shift(),F=o.shift(),V=o.shift(),G=t.CFF.glyphBySE(a,F),B=t.CFF.glyphBySE(a,V);t.U._drawCFF(a.CharStrings[G],e,a,s,c),e.x=H,e.y=j,t.U._drawCFF(a.CharStrings[B],e,a,s,c)}g&&(t.U.P.closePath(c),g=!1)}else if(M=="o19"||M=="o20")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0,_+=h+7>>3;else if(M=="o21")o.length>2&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),w+=o.pop(),b+=o.pop(),g&&t.U.P.closePath(c),t.U.P.moveTo(c,b,w),g=!0;else if(M=="o22")o.length>1&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),b+=o.pop(),g&&t.U.P.closePath(c),t.U.P.moveTo(c,b,w),g=!0;else if(M=="o25"){for(;o.length>6;)b+=o.shift(),w+=o.shift(),t.U.P.lineTo(c,b,w);x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),b=C+o.shift(),w=y+o.shift(),t.U.P.curveTo(c,x,k,C,y,b,w)}else if(M=="o26")for(o.length%2&&(b+=o.shift());o.length>0;)x=b,k=w+o.shift(),b=C=x+o.shift(),w=(y=k+o.shift())+o.shift(),t.U.P.curveTo(c,x,k,C,y,b,w);else if(M=="o27")for(o.length%2&&(w+=o.shift());o.length>0;)k=w,C=(x=b+o.shift())+o.shift(),y=k+o.shift(),b=C+o.shift(),w=y,t.U.P.curveTo(c,x,k,C,y,b,w);else if(M=="o10"||M=="o29"){var N=M=="o10"?s:a;if(o.length==0)console.debug("error: empty stack");else{var K=o.pop(),W=N.Subrs[K+N.Bias];e.x=b,e.y=w,e.nStems=h,e.haveWidth=p,e.width=v,e.open=g,t.U._drawCFF(W,e,a,s,c),b=e.x,w=e.y,h=e.nStems,p=e.haveWidth,v=e.width,g=e.open}}else if(M=="o30"||M=="o31"){var q=o.length,ee=(Q=0,M=="o31");for(Q+=q-(O=-3&q);Q<O;)ee?(k=w,C=(x=b+o.shift())+o.shift(),w=(y=k+o.shift())+o.shift(),O-Q==5?(b=C+o.shift(),Q++):b=C,ee=!1):(x=b,k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),b=C+o.shift(),O-Q==5?(w=y+o.shift(),Q++):w=y,ee=!0),t.U.P.curveTo(c,x,k,C,y,b,w),Q+=4}else{if((M+"").charAt(0)=="o")throw console.debug("Unknown operation: "+M,r),M;o.push(M)}}}e.x=b,e.y=w,e.nStems=h,e.haveWidth=p,e.width=v,e.open=g};var d=t,m={Typr:d};return i.Typr=d,i.default=m,Object.defineProperty(i,"__esModule",{value:!0}),i})({}).Typr}function zf(){return(function(i){var t=Uint8Array,d=Uint16Array,m=Uint32Array,r=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),e=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),s=function(M,O){for(var T=new d(31),R=0;R<31;++R)T[R]=O+=1<<M[R-1];var I=new m(T[30]);for(R=1;R<30;++R)for(var Q=T[R];Q<T[R+1];++Q)I[Q]=Q-T[R]<<5|R;return[T,I]},c=s(r,2),o=c[0],h=c[1];o[28]=258,h[258]=28;for(var p=s(e,0)[0],v=new d(32768),g=0;g<32768;++g){var _=(43690&g)>>>1|(21845&g)<<1;_=(61680&(_=(52428&_)>>>2|(13107&_)<<2))>>>4|(3855&_)<<4,v[g]=((65280&_)>>>8|(255&_)<<8)>>>1}var b=function(M,O,T){for(var R=M.length,I=0,Q=new d(O);I<R;++I)++Q[M[I]-1];var H,j=new d(O);for(I=0;I<O;++I)j[I]=j[I-1]+Q[I-1]<<1;if(T){H=new d(1<<O);var F=15-O;for(I=0;I<R;++I)if(M[I])for(var V=I<<4|M[I],G=O-M[I],B=j[M[I]-1]++<<G,N=B|(1<<G)-1;B<=N;++B)H[v[B]>>>F]=V}else for(H=new d(R),I=0;I<R;++I)M[I]&&(H[I]=v[j[M[I]-1]++]>>>15-M[I]);return H},w=new t(288);for(g=0;g<144;++g)w[g]=8;for(g=144;g<256;++g)w[g]=9;for(g=256;g<280;++g)w[g]=7;for(g=280;g<288;++g)w[g]=8;var x=new t(32);for(g=0;g<32;++g)x[g]=5;var k=b(w,9,1),C=b(x,5,1),y=function(M){for(var O=M[0],T=1;T<M.length;++T)M[T]>O&&(O=M[T]);return O},E=function(M,O,T){var R=O/8|0;return(M[R]|M[R+1]<<8)>>(7&O)&T},P=function(M,O){var T=O/8|0;return(M[T]|M[T+1]<<8|M[T+2]<<16)>>(7&O)},D=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],U=function(M,O,T){var R=new Error(O||D[M]);if(R.code=M,Error.captureStackTrace&&Error.captureStackTrace(R,U),!T)throw R;return R},A=function(M,O,T){var R=M.length;if(!R||T&&!T.l&&R<5)return O||new t(0);var I=!O||T,Q=!T||T.i;T||(T={}),O||(O=new t(3*R));var H,j=function(ge){var Me=O.length;if(ge>Me){var ke=new t(Math.max(2*Me,ge));ke.set(O),O=ke}},F=T.f||0,V=T.p||0,G=T.b||0,B=T.l,N=T.d,K=T.m,W=T.n,q=8*R;do{if(!B){T.f=F=E(M,V,1);var ee=E(M,V+1,3);if(V+=3,!ee){var ce=M[(ne=((H=V)/8|0)+(7&H&&1)+4)-4]|M[ne-3]<<8,oe=ne+ce;if(oe>R){Q&&U(0);break}I&&j(G+ce),O.set(M.subarray(ne,oe),G),T.b=G+=ce,T.p=V=8*oe;continue}if(ee==1)B=k,N=C,K=9,W=5;else if(ee==2){var Z=E(M,V,31)+257,ve=E(M,V+10,15)+4,_e=Z+E(M,V+5,31)+1;V+=14;for(var ae=new t(_e),he=new t(19),le=0;le<ve;++le)he[a[le]]=E(M,V+3*le,7);V+=3*ve;var re=y(he),fe=(1<<re)-1,ye=b(he,re,1);for(le=0;le<_e;){var ne,Ue=ye[E(M,V,fe)];if(V+=15&Ue,(ne=Ue>>>4)<16)ae[le++]=ne;else{var pe=0,me=0;for(ne==16?(me=3+E(M,V,3),V+=2,pe=ae[le-1]):ne==17?(me=3+E(M,V,7),V+=3):ne==18&&(me=11+E(M,V,127),V+=7);me--;)ae[le++]=pe}}var be=ae.subarray(0,Z),xe=ae.subarray(Z);K=y(be),W=y(xe),B=b(be,K,1),N=b(xe,W,1)}else U(1);if(V>q){Q&&U(0);break}}I&&j(G+131072);for(var qe=(1<<K)-1,se=(1<<W)-1,Se=V;;Se=V){var Ce=(pe=B[P(M,V)&qe])>>>4;if((V+=15&pe)>q){Q&&U(0);break}if(pe||U(2),Ce<256)O[G++]=Ce;else{if(Ce==256){Se=V,B=null;break}var je=Ce-254;if(Ce>264){var Be=r[le=Ce-257];je=E(M,V,(1<<Be)-1)+o[le],V+=Be}var We=N[P(M,V)&se],we=We>>>4;if(We||U(3),V+=15&We,xe=p[we],we>3&&(Be=e[we],xe+=P(M,V)&(1<<Be)-1,V+=Be),V>q){Q&&U(0);break}I&&j(G+131072);for(var de=G+je;G<de;G+=4)O[G]=O[G-xe],O[G+1]=O[G+1-xe],O[G+2]=O[G+2-xe],O[G+3]=O[G+3-xe];G=de}}T.l=B,T.p=Se,T.b=G,B&&(F=1,T.m=K,T.d=N,T.n=W)}while(!F);return G==O.length?O:(function(ge,Me,ke){(Me==null||Me<0)&&(Me=0),(ke==null||ke>ge.length)&&(ke=ge.length);var Fe=new(ge instanceof d?d:ge instanceof m?m:t)(ke-Me);return Fe.set(ge.subarray(Me,ke)),Fe})(O,0,G)},L=new t(0),Y=typeof TextDecoder<"u"&&new TextDecoder;try{Y.decode(L,{stream:!0})}catch{}return i.convert_streams=function(M){var O=new DataView(M),T=0;function R(){var Z=O.getUint16(T);return T+=2,Z}function I(){var Z=O.getUint32(T);return T+=4,Z}function Q(Z){ce.setUint16(oe,Z),oe+=2}function H(Z){ce.setUint32(oe,Z),oe+=4}for(var j={signature:I(),flavor:I(),length:I(),numTables:R(),reserved:R(),totalSfntSize:I(),majorVersion:R(),minorVersion:R(),metaOffset:I(),metaLength:I(),metaOrigLength:I(),privOffset:I(),privLength:I()},F=0;Math.pow(2,F)<=j.numTables;)F++;F--;for(var V=16*Math.pow(2,F),G=16*j.numTables-V,B=12,N=[],K=0;K<j.numTables;K++)N.push({tag:I(),offset:I(),compLength:I(),origLength:I(),origChecksum:I()}),B+=16;var W,q=new Uint8Array(12+16*N.length+N.reduce((function(Z,ve){return Z+ve.origLength+4}),0)),ee=q.buffer,ce=new DataView(ee),oe=0;return H(j.flavor),Q(j.numTables),Q(V),Q(F),Q(G),N.forEach((function(Z){H(Z.tag),H(Z.origChecksum),H(B),H(Z.origLength),Z.outOffset=B,(B+=Z.origLength)%4!=0&&(B+=4-B%4)})),N.forEach((function(Z){var ve,_e=M.slice(Z.offset,Z.offset+Z.compLength);if(Z.compLength!=Z.origLength){var ae=new Uint8Array(Z.origLength);ve=new Uint8Array(_e,2),A(ve,ae)}else ae=new Uint8Array(_e);q.set(ae,Z.outOffset);var he=0;(B=Z.outOffset+Z.origLength)%4!=0&&(he=4-B%4),q.set(new Uint8Array(he).buffer,Z.outOffset+Z.origLength),W=B+he})),ee.slice(0,W)},Object.defineProperty(i,"__esModule",{value:!0}),i})({}).convert_streams}function jf(i,t){const d={M:2,L:2,Q:4,C:6,Z:0},m={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},r=1,e=2,a=4,s=8,c=16,o=32;let h;function p(D){if(!h){const U={R:e,L:r,D:a,C:c,U:o,T:s};h=new Map;for(let A in m){let L=0;m[A].split(",").forEach(Y=>{let[M,O]=Y.split("+");M=parseInt(M,36),O=O?parseInt(O,36):0,h.set(L+=M,U[A]);for(let T=O;T--;)h.set(++L,U[A])})}}return h.get(D)||o}const v=1,g=2,_=3,b=4,w=[null,"isol","init","fina","medi"];function x(D){const U=new Uint8Array(D.length);let A=o,L=v,Y=-1;for(let M=0;M<D.length;M++){const O=D.codePointAt(M);let T=p(O)|0,R=v;T&s||(A&21?T&22?(R=_,(L===v||L===_)&&U[Y]++):T&33&&(L===g||L===b)&&U[Y]--:A&34&&(L===g||L===b)&&U[Y]--,L=U[M]=R,A=T,Y=M,O>65535&&M++)}return U}function k(D,U){const A=[];for(let Y=0;Y<U.length;Y++){const M=U.codePointAt(Y);M>65535&&Y++,A.push(i.U.codeToGlyph(D,M))}const L=D.GSUB;if(L){const{lookupList:Y,featureList:M}=L;let O;const T=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,R=[];M.forEach(I=>{if(T.test(I.tag))for(let Q=0;Q<I.tab.length;Q++){if(R[I.tab[Q]])continue;R[I.tab[Q]]=!0;const H=Y[I.tab[Q]],j=/^(isol|init|fina|medi)$/.test(I.tag);j&&!O&&(O=x(U));for(let F=0;F<A.length;F++)(!O||!j||w[O[F]]===I.tag)&&i.U._applySubs(A,F,H,Y)}})}return A}function C(D,U){const A=new Int16Array(U.length*3);let L=0;for(;L<U.length;L++){const T=U[L];if(T===-1)continue;A[L*3+2]=D.hmtx.aWidth[T];const R=D.GPOS;if(R){const I=R.lookupList;for(let Q=0;Q<I.length;Q++){const H=I[Q];for(let j=0;j<H.tabs.length;j++){const F=H.tabs[j];if(H.ltype===1){if(i._lctf.coverageIndex(F.coverage,T)!==-1&&F.pos){O(F.pos,L);break}}else if(H.ltype===2){let V=null,G=Y();if(G!==-1){const B=i._lctf.coverageIndex(F.coverage,U[G]);if(B!==-1){if(F.fmt===1){const N=F.pairsets[B];for(let K=0;K<N.length;K++)N[K].gid2===T&&(V=N[K])}else if(F.fmt===2){const N=i.U._getGlyphClass(U[G],F.classDef1),K=i.U._getGlyphClass(T,F.classDef2);V=F.matrix[N][K]}if(V){V.val1&&O(V.val1,G),V.val2&&O(V.val2,L);break}}}}else if(H.ltype===4){const V=i._lctf.coverageIndex(F.markCoverage,T);if(V!==-1){const G=Y(M),B=G===-1?-1:i._lctf.coverageIndex(F.baseCoverage,U[G]);if(B!==-1){const N=F.markArray[V],K=F.baseArray[B][N.markClass];A[L*3]=K.x-N.x+A[G*3]-A[G*3+2],A[L*3+1]=K.y-N.y+A[G*3+1];break}}}else if(H.ltype===6){const V=i._lctf.coverageIndex(F.mark1Coverage,T);if(V!==-1){const G=Y();if(G!==-1){const B=U[G];if(y(D,B)===3){const N=i._lctf.coverageIndex(F.mark2Coverage,B);if(N!==-1){const K=F.mark1Array[V],W=F.mark2Array[N][K.markClass];A[L*3]=W.x-K.x+A[G*3]-A[G*3+2],A[L*3+1]=W.y-K.y+A[G*3+1];break}}}}}}}}else if(D.kern&&!D.cff){const I=Y();if(I!==-1){const Q=D.kern.glyph1.indexOf(U[I]);if(Q!==-1){const H=D.kern.rval[Q].glyph2.indexOf(T);H!==-1&&(A[I*3+2]+=D.kern.rval[Q].vals[H])}}}}return A;function Y(T){for(let R=L-1;R>=0;R--)if(U[R]!==-1&&(!T||T(U[R])))return R;return-1}function M(T){return y(D,T)===1}function O(T,R){for(let I=0;I<3;I++)A[R*3+I]+=T[I]||0}}function y(D,U){const A=D.GDEF&&D.GDEF.glyphClassDef;return A?i.U._getGlyphClass(U,A):0}function E(...D){for(let U=0;U<D.length;U++)if(typeof D[U]=="number")return D[U]}function P(D){const U=Object.create(null),A=D["OS/2"],L=D.hhea,Y=D.head.unitsPerEm,M=E(A&&A.sTypoAscender,L&&L.ascender,Y),O={unitsPerEm:Y,ascender:M,descender:E(A&&A.sTypoDescender,L&&L.descender,0),capHeight:E(A&&A.sCapHeight,M),xHeight:E(A&&A.sxHeight,M),lineGap:E(A&&A.sTypoLineGap,L&&L.lineGap),supportsCodePoint(T){return i.U.codeToGlyph(D,T)>0},forEachGlyph(T,R,I,Q){let H=0;const j=1/O.unitsPerEm*R,F=k(D,T);let V=0;const G=C(D,F);return F.forEach((B,N)=>{if(B!==-1){let K=U[B];if(!K){const{cmds:W,crds:q}=i.U.glyphToPath(D,B);let ee="",ce=0;for(let ae=0,he=W.length;ae<he;ae++){const le=d[W[ae]];ee+=W[ae];for(let re=1;re<=le;re++)ee+=(re>1?",":"")+q[ce++]}let oe,Z,ve,_e;if(q.length){oe=Z=1/0,ve=_e=-1/0;for(let ae=0,he=q.length;ae<he;ae+=2){let le=q[ae],re=q[ae+1];le<oe&&(oe=le),re<Z&&(Z=re),le>ve&&(ve=le),re>_e&&(_e=re)}}else oe=ve=Z=_e=0;K=U[B]={index:B,advanceWidth:D.hmtx.aWidth[B],xMin:oe,yMin:Z,xMax:ve,yMax:_e,path:ee}}Q.call(null,K,H+G[N*3]*j,G[N*3+1]*j,V),H+=G[N*3+2]*j,I&&(H+=I*R)}V+=T.codePointAt(V)>65535?2:1}),H}};return O}return function(U){const A=new Uint8Array(U,0,4),L=i._bin.readASCII(A,0,4);if(L==="wOFF")U=t(U);else if(L==="wOF2")throw new Error("woff2 fonts not supported");return P(i.parse(U)[0])}}var Wf=jn({name:"Typr Font Parser",dependencies:[Gf,zf,jf],init(i,t,d){return d(i(),t())}});function Hf(){return(function(i){var t=function(){this.buckets=new Map};t.prototype.add=function(C){var y=C>>5;this.buckets.set(y,(this.buckets.get(y)||0)|1<<(31&C))},t.prototype.has=function(C){var y=this.buckets.get(C>>5);return y!==void 0&&(y&1<<(31&C))!=0},t.prototype.serialize=function(){var C=[];return this.buckets.forEach((function(y,E){C.push((+E).toString(36)+":"+y.toString(36))})),C.join(",")},t.prototype.deserialize=function(C){var y=this;this.buckets.clear(),C.split(",").forEach((function(E){var P=E.split(":");y.buckets.set(parseInt(P[0],36),parseInt(P[1],36))}))};var d=Math.pow(2,8),m=d-1,r=~m;function e(C){var y=(function(P){return P&r})(C).toString(16),E=(function(P){return(P&r)+d-1})(C).toString(16);return"codepoint-index/plane"+(C>>16)+"/"+y+"-"+E+".json"}function a(C,y){var E=C&m,P=y.codePointAt(E/6|0);return((P=(P||48)-48)&1<<E%6)!=0}function s(C,y){var E;(E=C,E.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(P){return P.split("-").map((function(D){return parseInt(D.trim(),16)}))}))).forEach((function(P){var D=P[0],U=P[1];U===void 0&&(U=D),y(D,U)}))}function c(C,y){s(C,(function(E,P){for(var D=E;D<=P;D++)y(D)}))}var o={},h={},p=new WeakMap,v="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function g(C){var y=p.get(C);return y||(y=new t,c(C.ranges,(function(E){return y.add(E)})),p.set(C,y)),y}var _,b=new Map;function w(C,y,E){return C[y]?y:C[E]?E:(function(P){for(var D in P)return D})(C)}function x(C,y){var E=y;if(!C.includes(E)){E=1/0;for(var P=0;P<C.length;P++)Math.abs(C[P]-y)<Math.abs(E-y)&&(E=C[P])}return E}function k(C){return _||(_=new Set,c("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(y){_.add(y)}))),_.has(C)}return i.CodePointSet=t,i.clearCache=function(){o={},h={}},i.getFontsForString=function(C,y){y===void 0&&(y={});var E,P=y.lang;P===void 0&&(P=/\p{Script=Hangul}/u.test(E=C)?"ko":/\p{Script=Hiragana}|\p{Script=Katakana}/u.test(E)?"ja":"en");var D=y.category;D===void 0&&(D="sans-serif");var U=y.style;U===void 0&&(U="normal");var A=y.weight;A===void 0&&(A=400);var L=(y.dataUrl||v).replace(/\/$/g,""),Y=new Map,M=new Uint8Array(C.length),O={},T={},R=new Array(C.length),I=new Map,Q=!1;function H(V){var G=b.get(V);return G||(G=fetch(L+"/"+V).then((function(B){if(!B.ok)throw new Error(B.statusText);return B.json().then((function(N){if(!Array.isArray(N)||N[0]!==1)throw new Error("Incorrect schema version; need 1, got "+N[0]);return N[1]}))})).catch((function(B){if(L!==v)return Q||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+L+'", trying default CDN. '+B.message),Q=!0),L=v,b.delete(V),H(V);throw B})),b.set(V,G)),G}for(var j=function(V){var G=C.codePointAt(V),B=e(G);R[V]=B,o[B]||I.has(B)||I.set(B,H(B).then((function(N){o[B]=N}))),G>65535&&(V++,F=V)},F=0;F<C.length;F++)j(F);return Promise.all(I.values()).then((function(){I.clear();for(var V=function(B){var N=C.codePointAt(B),K=null,W=o[R[B]],q=void 0;for(var ee in W){var ce=T[ee];if(ce===void 0&&(ce=T[ee]=new RegExp(ee).test(P||"en")),ce){for(var oe in q=ee,W[ee])if(a(N,W[ee][oe])){K=oe;break}break}}if(!K){e:for(var Z in W)if(Z!==q){for(var ve in W[Z])if(a(N,W[Z][ve])){K=ve;break e}}}K||(console.debug("No font coverage for U+"+N.toString(16)),K="latin"),R[B]=K,h[K]||I.has(K)||I.set(K,H("font-meta/"+K+".json").then((function(_e){h[K]=_e}))),N>65535&&(B++,G=B)},G=0;G<C.length;G++)V(G);return Promise.all(I.values())})).then((function(){for(var V,G=null,B=0;B<C.length;B++){var N=C.codePointAt(B);if(G&&(k(N)||g(G).has(N)))M[B]=M[B-1];else{G=h[R[B]];var K=O[G.id];if(!K){var W=G.typeforms,q=w(W,D,"sans-serif"),ee=w(W[q],U,"normal"),ce=x((V=W[q])===null||V===void 0?void 0:V[ee],A);K=O[G.id]=L+"/font-files/"+G.id+"/"+q+"."+ee+"."+ce+".woff"}var oe=Y.get(K);oe??(oe=Y.size,Y.set(K,oe)),M[B]=oe}N>65535&&(B++,M[B]=M[B-1])}return{fontUrls:Array.from(Y.keys()),chars:M}}))},Object.defineProperty(i,"__esModule",{value:!0}),i})({})}function Xf(i,t){const d=Object.create(null),m=Object.create(null);function r(a,s){const c=o=>{console.error(`Failure loading font ${a}`,o)};try{const o=new XMLHttpRequest;o.open("get",a,!0),o.responseType="arraybuffer",o.onload=function(){if(o.status>=400)c(new Error(o.statusText));else if(o.status>0)try{const h=i(o.response);h.src=a,s(h)}catch(h){c(h)}},o.onerror=c,o.send()}catch(o){c(o)}}function e(a,s){let c=d[a];c?s(c):m[a]?m[a].push(s):(m[a]=[s],r(a,o=>{o.src=a,d[a]=o,m[a].forEach(h=>h(o)),delete m[a]}))}return function(a,s,{lang:c,fonts:o=[],style:h="normal",weight:p="normal",unicodeFontsURL:v}={}){const g=new Uint8Array(a.length),_=[];a.length||k();const b=new Map,w=[];if(h!=="italic"&&(h="normal"),typeof p!="number"&&(p=p==="bold"?700:400),o&&!Array.isArray(o)&&(o=[o]),o=o.slice().filter(y=>!y.lang||y.lang.test(c)).reverse(),o.length){let D=0;(function U(A=0){for(let L=A,Y=a.length;L<Y;L++){const M=a.codePointAt(L);if(D===1&&_[g[L-1]].supportsCodePoint(M)||L>0&&/\s/.test(a[L]))g[L]=g[L-1],D===2&&(w[w.length-1][1]=L);else for(let O=g[L],T=o.length;O<=T;O++)if(O===T){const R=D===2?w[w.length-1]:w[w.length]=[L,L];R[1]=L,D=2}else{g[L]=O;const{src:R,unicodeRange:I}=o[O];if(!I||C(M,I)){const Q=d[R];if(!Q){e(R,()=>{U(L)});return}if(Q.supportsCodePoint(M)){let H=b.get(Q);typeof H!="number"&&(H=_.length,_.push(Q),b.set(Q,H)),g[L]=H,D=1;break}}}M>65535&&L+1<Y&&(g[L+1]=g[L],L++,D===2&&(w[w.length-1][1]=L))}x()})()}else w.push([0,a.length-1]),x();function x(){if(w.length){const y=w.map(E=>a.substring(E[0],E[1]+1)).join(`
`);t.getFontsForString(y,{lang:c||void 0,style:h,weight:p,dataUrl:v}).then(({fontUrls:E,chars:P})=>{const D=_.length;let U=0;w.forEach(L=>{for(let Y=0,M=L[1]-L[0];Y<=M;Y++)g[L[0]+Y]=P[U++]+D;U++});let A=0;E.forEach((L,Y)=>{e(L,M=>{_[Y+D]=M,++A===E.length&&k()})})})}else k()}function k(){s({chars:g,fonts:_})}function C(y,E){for(let P=0;P<E.length;P++){const[D,U=D]=E[P];if(D<=y&&y<=U)return!0}return!1}}}var Kf=jn({name:"FontResolver",dependencies:[Xf,Wf,Hf],init(i,t,d){return i(t,d())}});function qf(i,t){const m=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,r="[^\\S\\u00A0]",e=new RegExp(`${r}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function a({text:_,lang:b,fonts:w,style:x,weight:k,preResolvedFonts:C,unicodeFontsURL:y},E){const P=({chars:D,fonts:U})=>{let A,L;const Y=[];for(let M=0;M<D.length;M++)D[M]!==L?(L=D[M],Y.push(A={start:M,end:M,fontObj:U[D[M]]})):A.end=M;E(Y)};C?P(C):i(_,P,{lang:b,fonts:w,style:x,weight:k,unicodeFontsURL:y})}function s({text:_="",font:b,lang:w,sdfGlyphSize:x=64,fontSize:k=400,fontWeight:C=1,fontStyle:y="normal",letterSpacing:E=0,lineHeight:P="normal",maxWidth:D=1/0,direction:U,textAlign:A="left",textIndent:L=0,whiteSpace:Y="normal",overflowWrap:M="normal",anchorX:O=0,anchorY:T=0,metricsOnly:R=!1,unicodeFontsURL:I,preResolvedFonts:Q=null,includeCaretPositions:H=!1,chunkedBoundsSize:j=8192,colorRanges:F=null},V){const G=p(),B={fontLoad:0,typesetting:0};_.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),_=_.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),k=+k,E=+E,D=+D,P=P||"normal",L=+L,a({text:_,lang:w,style:y,weight:C,fonts:typeof b=="string"?[{src:b}]:b,unicodeFontsURL:I,preResolvedFonts:Q},N=>{B.fontLoad=p()-G;const K=isFinite(D);let W=null,q=null,ee=null,ce=null,oe=null,Z=null,ve=null,_e=null,ae=0,he=0,le=Y!=="nowrap";const re=new Map,fe=p();let ye=L,ne=0,Ue=new v;const pe=[Ue];N.forEach(se=>{const{fontObj:Se}=se,{ascender:Ce,descender:je,unitsPerEm:Be,lineGap:We,capHeight:we,xHeight:de}=Se;let ge=re.get(Se);if(!ge){const Pe=k/Be,Xe=P==="normal"?(Ce-je+We)*Pe:P*k,et=(Xe-(Ce-je)*Pe)/2,ze=Math.min(Xe,(Ce-je)*Pe),Ee=(Ce+je)/2*Pe+ze/2;ge={index:re.size,src:Se.src,fontObj:Se,fontSizeMult:Pe,unitsPerEm:Be,ascender:Ce*Pe,descender:je*Pe,capHeight:we*Pe,xHeight:de*Pe,lineHeight:Xe,baseline:-et-Ce*Pe,caretTop:Ee,caretBottom:Ee-ze},re.set(Se,ge)}const{fontSizeMult:Me}=ge,ke=_.slice(se.start,se.end+1);let Fe,Ge;Se.forEachGlyph(ke,k,E,(Pe,Xe,et,ze)=>{Xe+=ne,ze+=se.start,Fe=Xe,Ge=Pe;const Ee=_.charAt(ze),Je=Pe.advanceWidth*Me,rt=Ue.count;let Re;if("isEmpty"in Pe||(Pe.isWhitespace=!!Ee&&new RegExp(r).test(Ee),Pe.canBreakAfter=!!Ee&&e.test(Ee),Pe.isEmpty=Pe.xMin===Pe.xMax||Pe.yMin===Pe.yMax||m.test(Ee)),!Pe.isWhitespace&&!Pe.isEmpty&&he++,le&&K&&!Pe.isWhitespace&&Xe+Je+ye>D&&rt){if(Ue.glyphAt(rt-1).glyphObj.canBreakAfter)Re=new v,ye=-Xe;else for(let Ie=rt;Ie--;)if(Ie===0&&M==="break-word"){Re=new v,ye=-Xe;break}else if(Ue.glyphAt(Ie).glyphObj.canBreakAfter){Re=Ue.splitAt(Ie+1);const De=Re.glyphAt(0).x;ye-=De;for(let Ae=Re.count;Ae--;)Re.glyphAt(Ae).x-=De;break}Re&&(Ue.isSoftWrapped=!0,Ue=Re,pe.push(Ue),ae=D)}let Ve=Ue.glyphAt(Ue.count);Ve.glyphObj=Pe,Ve.x=Xe+ye,Ve.y=et,Ve.width=Je,Ve.charIndex=ze,Ve.fontData=ge,Ee===`
`&&(Ue=new v,pe.push(Ue),ye=-(Xe+Je+E*k)+L)}),ne=Fe+Ge.advanceWidth*Me+E*k});let me=0;pe.forEach(se=>{let Se=!0;for(let Ce=se.count;Ce--;){const je=se.glyphAt(Ce);Se&&!je.glyphObj.isWhitespace&&(se.width=je.x+je.width,se.width>ae&&(ae=se.width),Se=!1);let{lineHeight:Be,capHeight:We,xHeight:we,baseline:de}=je.fontData;Be>se.lineHeight&&(se.lineHeight=Be);const ge=de-se.baseline;ge<0&&(se.baseline+=ge,se.cap+=ge,se.ex+=ge),se.cap=Math.max(se.cap,se.baseline+We),se.ex=Math.max(se.ex,se.baseline+we)}se.baseline-=me,se.cap-=me,se.ex-=me,me+=se.lineHeight});let be=0,xe=0;if(O&&(typeof O=="number"?be=-O:typeof O=="string"&&(be=-ae*(O==="left"?0:O==="center"?.5:O==="right"?1:o(O)))),T&&(typeof T=="number"?xe=-T:typeof T=="string"&&(xe=T==="top"?0:T==="top-baseline"?-pe[0].baseline:T==="top-cap"?-pe[0].cap:T==="top-ex"?-pe[0].ex:T==="middle"?me/2:T==="bottom"?me:T==="bottom-baseline"?-pe[pe.length-1].baseline:o(T)*me)),!R){const se=t.getEmbeddingLevels(_,U);W=new Uint16Array(he),q=new Uint8Array(he),ee=new Float32Array(he*2),ce={},ve=[1/0,1/0,-1/0,-1/0],_e=[],H&&(Z=new Float32Array(_.length*4)),F&&(oe=new Uint8Array(he*3));let Se=0,Ce=-1,je=-1,Be,We;if(pe.forEach((we,de)=>{let{count:ge,width:Me}=we;if(ge>0){let ke=0;for(let ze=ge;ze--&&we.glyphAt(ze).glyphObj.isWhitespace;)ke++;let Fe=0,Ge=0;if(A==="center")Fe=(ae-Me)/2;else if(A==="right")Fe=ae-Me;else if(A==="justify"&&we.isSoftWrapped){let ze=0;for(let Ee=ge-ke;Ee--;)we.glyphAt(Ee).glyphObj.isWhitespace&&ze++;Ge=(ae-Me)/ze}if(Ge||Fe){let ze=0;for(let Ee=0;Ee<ge;Ee++){let Je=we.glyphAt(Ee);const rt=Je.glyphObj;Je.x+=Fe+ze,Ge!==0&&rt.isWhitespace&&Ee<ge-ke&&(ze+=Ge,Je.width+=Ge)}}const Pe=t.getReorderSegments(_,se,we.glyphAt(0).charIndex,we.glyphAt(we.count-1).charIndex);for(let ze=0;ze<Pe.length;ze++){const[Ee,Je]=Pe[ze];let rt=1/0,Re=-1/0;for(let Ve=0;Ve<ge;Ve++)if(we.glyphAt(Ve).charIndex>=Ee){let Ie=Ve,De=Ve;for(;De<ge;De++){let Ae=we.glyphAt(De);if(Ae.charIndex>Je)break;De<ge-ke&&(rt=Math.min(rt,Ae.x),Re=Math.max(Re,Ae.x+Ae.width))}for(let Ae=Ie;Ae<De;Ae++){const Ke=we.glyphAt(Ae);Ke.x=Re-(Ke.x+Ke.width-rt)}break}}let Xe;const et=ze=>Xe=ze;for(let ze=0;ze<ge;ze++){const Ee=we.glyphAt(ze);Xe=Ee.glyphObj;const Je=Xe.index,rt=se.levels[Ee.charIndex]&1;if(rt){const Re=t.getMirroredCharacter(_[Ee.charIndex]);Re&&Ee.fontData.fontObj.forEachGlyph(Re,0,0,et)}if(H){const{charIndex:Re,fontData:Ve}=Ee,Ie=Ee.x+be,De=Ee.x+Ee.width+be;Z[Re*4]=rt?De:Ie,Z[Re*4+1]=rt?Ie:De,Z[Re*4+2]=we.baseline+Ve.caretBottom+xe,Z[Re*4+3]=we.baseline+Ve.caretTop+xe;const Ae=Re-Ce;Ae>1&&h(Z,Ce,Ae),Ce=Re}if(F){const{charIndex:Re}=Ee;for(;Re>je;)je++,F.hasOwnProperty(je)&&(We=F[je])}if(!Xe.isWhitespace&&!Xe.isEmpty){const Re=Se++,{fontSizeMult:Ve,src:Ie,index:De}=Ee.fontData,Ae=ce[Ie]||(ce[Ie]={});Ae[Je]||(Ae[Je]={path:Xe.path,pathBounds:[Xe.xMin,Xe.yMin,Xe.xMax,Xe.yMax]});const Ke=Ee.x+be,it=Ee.y+we.baseline+xe;ee[Re*2]=Ke,ee[Re*2+1]=it;const Ne=Ke+Xe.xMin*Ve,at=it+Xe.yMin*Ve,nt=Ke+Xe.xMax*Ve,$e=it+Xe.yMax*Ve;Ne<ve[0]&&(ve[0]=Ne),at<ve[1]&&(ve[1]=at),nt>ve[2]&&(ve[2]=nt),$e>ve[3]&&(ve[3]=$e),Re%j===0&&(Be={start:Re,end:Re,rect:[1/0,1/0,-1/0,-1/0]},_e.push(Be)),Be.end++;const Qe=Be.rect;if(Ne<Qe[0]&&(Qe[0]=Ne),at<Qe[1]&&(Qe[1]=at),nt>Qe[2]&&(Qe[2]=nt),$e>Qe[3]&&(Qe[3]=$e),W[Re]=Je,q[Re]=De,F){const _t=Re*3;oe[_t]=We>>16&255,oe[_t+1]=We>>8&255,oe[_t+2]=We&255}}}}}),Z){const we=_.length-Ce;we>1&&h(Z,Ce,we)}}const qe=[];re.forEach(({index:se,src:Se,unitsPerEm:Ce,ascender:je,descender:Be,lineHeight:We,capHeight:we,xHeight:de})=>{qe[se]={src:Se,unitsPerEm:Ce,ascender:je,descender:Be,lineHeight:We,capHeight:we,xHeight:de}}),B.typesetting=p()-fe,V({glyphIds:W,glyphFontIndices:q,glyphPositions:ee,glyphData:ce,fontData:qe,caretPositions:Z,glyphColors:oe,chunkedBounds:_e,fontSize:k,topBaseline:xe+pe[0].baseline,blockBounds:[be,xe-me,be+ae,xe],visibleBounds:ve,timings:B})})}function c(_,b){s({..._,metricsOnly:!0},w=>{const[x,k,C,y]=w.blockBounds;b({width:C-x,height:y-k})})}function o(_){let b=_.match(/^([\d.]+)%$/),w=b?parseFloat(b[1]):NaN;return isNaN(w)?0:w/100}function h(_,b,w){const x=_[b*4],k=_[b*4+1],C=_[b*4+2],y=_[b*4+3],E=(k-x)/w;for(let P=0;P<w;P++){const D=(b+P)*4;_[D]=x+E*P,_[D+1]=x+E*(P+1),_[D+2]=C,_[D+3]=y}}function p(){return(self.performance||Date).now()}function v(){this.data=[]}const g=["glyphObj","x","y","width","charIndex","fontData"];return v.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/g.length)},glyphAt(_){let b=v.flyweight;return b.data=this.data,b.index=_,b},splitAt(_){let b=new v;return b.data=this.data.splice(_*g.length),b}},v.flyweight=g.reduce((_,b,w,x)=>(Object.defineProperty(_,b,{get(){return this.data[this.index*g.length+w]},set(k){this.data[this.index*g.length+w]=k}}),_),{data:null,index:0}),{typeset:s,measure:c}}var dn=()=>(self.performance||Date).now(),la=sa(),Gs;function Yf(i,t,d,m,r,e,a,s,c,o,h=!0){return h?Jf(i,t,d,m,r,e,a,s,c,o).then(null,p=>(Gs||(console.warn("WebGL SDF generation failed, falling back to JS",p),Gs=!0),js(i,t,d,m,r,e,a,s,c,o))):js(i,t,d,m,r,e,a,s,c,o)}var Qi=[],Zf=5,ao=0;function Wl(){const i=dn();for(;Qi.length&&dn()-i<Zf;)Qi.shift()();ao=Qi.length?setTimeout(Wl,0):0}var Jf=(...i)=>new Promise((t,d)=>{Qi.push(()=>{const m=dn();try{la.webgl.generateIntoCanvas(...i),t({timing:dn()-m})}catch(r){d(r)}}),ao||(ao=setTimeout(Wl,0))}),Qf=4,$f=2e3,zs={},ep=0;function js(i,t,d,m,r,e,a,s,c,o){const h="TroikaTextSDFGenerator_JS_"+ep++%Qf;let p=zs[h];return p||(p=zs[h]={workerModule:jn({name:h,workerId:h,dependencies:[sa,dn],init(v,g){const _=v().javascript.generate;return function(...b){const w=g();return{textureData:_(...b),timing:g()-w}}},getTransferables(v){return[v.textureData.buffer]}}),requests:0,idleTimer:null}),p.requests++,clearTimeout(p.idleTimer),p.workerModule(i,t,d,m,r,e).then(({textureData:v,timing:g})=>{const _=dn(),b=new Uint8Array(v.length*4);for(let w=0;w<v.length;w++)b[w*4+o]=v[w];return la.webglUtils.renderImageData(a,b,s,c,i,t,1<<3-o),g+=dn()-_,--p.requests===0&&(p.idleTimer=setTimeout(()=>{Af(h)},$f)),{timing:g}})}function tp(i){i._warm||(la.webgl.isSupported(i),i._warm=!0)}var rp=la.webglUtils.resizeWebGLCanvasWithoutClearing,ln={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},np=new mt,ip=!1;function Rn(){return(self.performance||Date).now()}var Ws=Object.create(null);function ap(i,t){ip=!0,i=sp({},i);const d=Rn(),{defaultFontURL:m}=ln,r=[];if(m&&r.push({label:"default",src:Hs(m)}),i.font&&r.push({label:"user",src:Hs(i.font)}),i.font=r,i.text=""+i.text,i.sdfGlyphSize=i.sdfGlyphSize||ln.sdfGlyphSize,i.unicodeFontsURL=i.unicodeFontsURL||ln.unicodeFontsURL,i.colorRanges!=null){let v={};for(let g in i.colorRanges)if(i.colorRanges.hasOwnProperty(g)){let _=i.colorRanges[g];typeof _!="number"&&(_=np.set(_).getHex()),v[g]=_}i.colorRanges=v}Object.freeze(i);const{textureWidth:e,sdfExponent:a}=ln,{sdfGlyphSize:s}=i,c=e/s*4;let o=Ws[s];if(!o){const v=document.createElement("canvas");v.width=e,v.height=s*256/c,o=Ws[s]={glyphCount:0,sdfGlyphSize:s,sdfCanvas:v,sdfTexture:new wo(v,void 0,void 0,void 0,ra,ra),contextLost:!1,glyphsByFont:new Map},o.sdfTexture.generateMipmaps=!1,op(o)}const{sdfTexture:h,sdfCanvas:p}=o;(ln.useWorker?Kl:cp)(i).then(v=>{const{glyphIds:g,glyphFontIndices:_,fontData:b,glyphPositions:w,fontSize:x,timings:k}=v,C=[],y=new Float32Array(g.length*4);let E=0,P=0;const D=Rn(),U=b.map(O=>{let T=o.glyphsByFont.get(O.src);return T||o.glyphsByFont.set(O.src,T=new Map),T});g.forEach((O,T)=>{const R=_[T],{src:I,unitsPerEm:Q}=b[R];let H=U[R].get(O);if(!H){const{path:B,pathBounds:N}=v.glyphData[I][O],K=Math.max(N[2]-N[0],N[3]-N[1])/s*(ln.sdfMargin*s+.5),W=o.glyphCount++,q=[N[0]-K,N[1]-K,N[2]+K,N[3]+K];U[R].set(O,H={path:B,atlasIndex:W,sdfViewBox:q}),C.push(H)}const{sdfViewBox:j}=H,F=w[P++],V=w[P++],G=x/Q;y[E++]=F+j[0]*G,y[E++]=V+j[1]*G,y[E++]=F+j[2]*G,y[E++]=V+j[3]*G,g[T]=H.atlasIndex}),k.quads=(k.quads||0)+(Rn()-D);const A=Rn();k.sdf={};const L=p.height,Y=Math.ceil(o.glyphCount/c),M=Math.pow(2,Math.ceil(Math.log2(Y*s)));M>L&&(console.info(`Increasing SDF texture size ${L}->${M}`),rp(p,e,M),h.dispose()),Promise.all(C.map(O=>Hl(O,o,i.gpuAccelerateSDF).then(({timing:T})=>{k.sdf[O.atlasIndex]=T}))).then(()=>{C.length&&!o.contextLost&&(Xl(o),h.needsUpdate=!0),k.sdfTotal=Rn()-A,k.total=Rn()-d,t(Object.freeze({parameters:i,sdfTexture:h,sdfGlyphSize:s,sdfExponent:a,glyphBounds:y,glyphAtlasIndices:g,glyphColors:v.glyphColors,caretPositions:v.caretPositions,chunkedBounds:v.chunkedBounds,ascender:v.ascender,descender:v.descender,lineHeight:v.lineHeight,capHeight:v.capHeight,xHeight:v.xHeight,topBaseline:v.topBaseline,blockBounds:v.blockBounds,visibleBounds:v.visibleBounds,timings:v.timings}))})}),Promise.resolve().then(()=>{o.contextLost||tp(p)})}function Hl({path:i,atlasIndex:t,sdfViewBox:d},{sdfGlyphSize:m,sdfCanvas:r,contextLost:e},a){if(e)return Promise.resolve({timing:-1});const{textureWidth:s,sdfExponent:c}=ln,o=Math.max(d[2]-d[0],d[3]-d[1]),h=Math.floor(t/4);return Yf(m,m,i,d,o,c,r,h%(s/m)*m,Math.floor(h/(s/m))*m,t%4,a)}function op(i){const t=i.sdfCanvas;t.addEventListener("webglcontextlost",d=>{console.log("Context Lost",d),d.preventDefault(),i.contextLost=!0}),t.addEventListener("webglcontextrestored",d=>{console.log("Context Restored",d),i.contextLost=!1;const m=[];i.glyphsByFont.forEach(r=>{r.forEach(e=>{m.push(Hl(e,i,!0))})}),Promise.all(m).then(()=>{Xl(i),i.sdfTexture.needsUpdate=!0})})}function sp(i,t){for(let d in t)t.hasOwnProperty(d)&&(i[d]=t[d]);return i}var Wi;function Hs(i){return Wi||(Wi=typeof document>"u"?{}:document.createElement("a")),Wi.href=i,Wi.href}function Xl(i){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");const{sdfCanvas:t,sdfTexture:d}=i,{width:m,height:r}=t,e=i.sdfCanvas.getContext("webgl");let a=d.image.data;(!a||a.length!==m*r*4)&&(a=new Uint8Array(m*r*4),d.image={width:m,height:r,data:a},d.flipY=!1,d.isDataTexture=!0),e.readPixels(0,0,m,r,e.RGBA,e.UNSIGNED_BYTE,a)}}var lp=jn({name:"Typesetter",dependencies:[qf,Kf,zl],init(i,t,d){return i(t,d())}}),Kl=jn({name:"Typesetter",dependencies:[lp],init(i){return function(t){return new Promise(d=>{i.typeset(t,d)})}},getTransferables(i){const t=[];for(let d in i)i[d]&&i[d].buffer&&t.push(i[d].buffer);return t}}),cp=Kl.onMainThread,Xs={};function up(i){let t=Xs[i];return t||(t=Xs[i]=new Gr(1,1,i,i).translate(.5,.5,0)),t}var dp="aTroikaGlyphBounds",Ks="aTroikaGlyphIndex",hp="aTroikaGlyphColor",fp=class extends kl{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new Dl,this.boundingBox=new ki}computeBoundingSphere(){}computeBoundingBox(){}set detail(i){if(i!==this._detail){this._detail=i,(typeof i!="number"||i<1)&&(i=1);let t=up(i);["position","normal","uv"].forEach(d=>{this.attributes[d]=t.attributes[d].clone()}),this.setIndex(t.getIndex().clone())}}get detail(){return this._detail}set curveRadius(i){i!==this._curveRadius&&(this._curveRadius=i,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(i,t,d,m,r){this.updateAttributeData(dp,i,4),this.updateAttributeData(Ks,t,1),this.updateAttributeData(hp,r,3),this._blockBounds=d,this._chunkedBounds=m,this.instanceCount=t.length,this._updateBounds()}_updateBounds(){const i=this._blockBounds;if(i){const{curveRadius:t,boundingBox:d}=this;if(t){const{PI:m,floor:r,min:e,max:a,sin:s,cos:c}=Math,o=m/2,h=m*2,p=Math.abs(t),v=i[0]/p,g=i[2]/p,_=r((v+o)/h)!==r((g+o)/h)?-p:e(s(v)*p,s(g)*p),b=r((v-o)/h)!==r((g-o)/h)?p:a(s(v)*p,s(g)*p),w=r((v+m)/h)!==r((g+m)/h)?p*2:a(p-c(v)*p,p-c(g)*p);d.min.set(_,i[1],t<0?-w:0),d.max.set(b,i[3],t<0?0:w)}else d.min.set(i[0],i[1],0),d.max.set(i[2],i[3],0);d.getBoundingSphere(this.boundingSphere)}}applyClipRect(i){let t=this.getAttribute(Ks).count,d=this._chunkedBounds;if(d)for(let m=d.length;m--;){t=d[m].end;let r=d[m].rect;if(r[1]<i.w&&r[3]>i.y&&r[0]<i.z&&r[2]>i.x)break}this.instanceCount=t}updateAttributeData(i,t,d){const m=this.getAttribute(i);t?m&&m.array.length===t.length?(m.array.set(t),m.needsUpdate=!0):(this.setAttribute(i,new _o(t,d)),delete this._maxInstanceCount,this.dispose()):m&&this.deleteAttribute(i)}},pp=`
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
`,vp=`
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
`,mp=`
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
`,gp=`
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
`;function bp(i){const t=io(i,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new kt},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new pn(0,0,0,0)},uTroikaClipRect:{value:new pn(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new kt},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new mt},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new Sl},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:pp,vertexTransform:vp,fragmentDefs:mp,fragmentColorTransform:gp,customRewriter({vertexShader:d,fragmentShader:m}){let r=/\buniform\s+vec3\s+diffuse\b/;return r.test(m)&&(m=m.replace(r,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),r.test(d)||(d=d.replace(jl,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:d,fragmentShader:m}}});return t.transparent=!0,t.forceSinglePass=!0,Object.defineProperties(t,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),t}var So=new Gn({color:16777215,side:2,transparent:!0}),qs=8421504,Ys=new Nr,Hi=new ht,Ha=new ht,di=[],_p=new ht,Xa="+x+y";function Zs(i){return Array.isArray(i)?i[0]:i}var ql=()=>{const i=new ar(new Gr(1,1),So);return ql=()=>i,i},Yl=()=>{const i=new ar(new Gr(1,1,32,1),So);return Yl=()=>i,i},wp={type:"syncstart"},yp={type:"synccomplete"},Zl=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","colorRanges","sdfGlyphSize"],xp=Zl.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail"),ft=class extends ar{constructor(){const i=new fp;super(i,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.colorRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=qs,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=Xa,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(i){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(i):(this._isSyncing=!0,this.dispatchEvent(wp),ap({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,colorRanges:this.colorRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},t=>{this._isSyncing=!1,this._textRenderInfo=t,this.geometry.updateGlyphs(t.glyphBounds,t.glyphAtlasIndices,t.blockBounds,t.chunkedBounds,t.glyphColors);const d=this._queuedSyncs;d&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(()=>{d.forEach(m=>m&&m())})),this.dispatchEvent(yp),i&&i()})))}onBeforeRender(i,t,d,m,r,e){this.sync(),r.isTroikaTextMaterial&&this._prepareForRender(r)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(i){return bp(i)}get material(){let i=this._derivedMaterial;const t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=So.clone());if((!i||!i.isDerivedFrom(t))&&(i=this._derivedMaterial=this.createDerivedMaterial(t),t.addEventListener("dispose",function d(){t.removeEventListener("dispose",d),i.dispose()})),this.hasOutline()){let d=i._outlineMtl;return d||(d=i._outlineMtl=Object.create(i,{id:{value:i.id+.1}}),d.isTextOutlineMaterial=!0,d.depthWrite=!1,d.map=null,i.addEventListener("dispose",function m(){i.removeEventListener("dispose",m),d.dispose()})),[d,i]}else return i}set material(i){i&&i.isTroikaTextMaterial?(this._derivedMaterial=i,this._baseMaterial=i.baseMaterial):this._baseMaterial=i}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(i){this.geometry.detail=i}get curveRadius(){return this.geometry.curveRadius}set curveRadius(i){this.geometry.curveRadius=i}get customDepthMaterial(){return Zs(this.material).getDepthMaterial()}set customDepthMaterial(i){}get customDistanceMaterial(){return Zs(this.material).getDistanceMaterial()}set customDistanceMaterial(i){}_prepareForRender(i){const t=i.isTextOutlineMaterial,d=i.uniforms,m=this.textRenderInfo;if(m){const{sdfTexture:a,blockBounds:s}=m;d.uTroikaSDFTexture.value=a,d.uTroikaSDFTextureSize.value.set(a.image.width,a.image.height),d.uTroikaSDFGlyphSize.value=m.sdfGlyphSize,d.uTroikaSDFExponent.value=m.sdfExponent,d.uTroikaTotalBounds.value.fromArray(s),d.uTroikaUseGlyphColors.value=!t&&!!m.glyphColors;let c=0,o=0,h=0,p,v,g,_=0,b=0;if(t){let{outlineWidth:x,outlineOffsetX:k,outlineOffsetY:C,outlineBlur:y,outlineOpacity:E}=this;c=this._parsePercent(x)||0,o=Math.max(0,this._parsePercent(y)||0),p=E,_=this._parsePercent(k)||0,b=this._parsePercent(C)||0}else h=Math.max(0,this._parsePercent(this.strokeWidth)||0),h&&(g=this.strokeColor,d.uTroikaStrokeColor.value.set(g??qs),v=this.strokeOpacity,v==null&&(v=1)),p=this.fillOpacity;d.uTroikaEdgeOffset.value=c,d.uTroikaPositionOffset.value.set(_,b),d.uTroikaBlurRadius.value=o,d.uTroikaStrokeWidth.value=h,d.uTroikaStrokeOpacity.value=v,d.uTroikaFillOpacity.value=p??1,d.uTroikaCurveRadius.value=this.curveRadius||0;let w=this.clipRect;if(w&&Array.isArray(w)&&w.length===4)d.uTroikaClipRect.value.fromArray(w);else{const x=(this.fontSize||.1)*100;d.uTroikaClipRect.value.set(s[0]-x,s[1]-x,s[2]+x,s[3]+x)}this.geometry.applyClipRect(d.uTroikaClipRect.value)}d.uTroikaSDFDebug.value=!!this.debugSDF,i.polygonOffset=!!this.depthOffset,i.polygonOffsetFactor=i.polygonOffsetUnits=this.depthOffset||0;const r=t?this.outlineColor||0:this.color;if(r==null)delete i.color;else{const a=i.hasOwnProperty("color")?i.color:i.color=new mt;(r!==a._input||typeof r=="object")&&a.set(a._input=r)}let e=this.orientation||Xa;if(e!==i._orientation){let a=d.uTroikaOrient.value;e=e.replace(/[^-+xyz]/g,"");let s=e!==Xa&&e.match(/^([-+])([xyz])([-+])([xyz])$/);if(s){let[,c,o,h,p]=s;Hi.set(0,0,0)[o]=c==="-"?1:-1,Ha.set(0,0,0)[p]=h==="-"?-1:1,Ys.lookAt(_p,Hi.cross(Ha),Ha),a.setFromMatrix4(Ys)}else a.identity();i._orientation=e}}_parsePercent(i){if(typeof i=="string"){let t=i.match(/^(-?[\d.]+)%$/),d=t?parseFloat(t[1]):NaN;i=(isNaN(d)?0:d/100)*this.fontSize}return i}localPositionToTextCoords(i,t=new kt){t.copy(i);const d=this.curveRadius;return d&&(t.x=Math.atan2(i.x,Math.abs(d)-Math.abs(i.z))*Math.abs(d)),t}worldPositionToTextCoords(i,t=new kt){return Hi.copy(i),this.localPositionToTextCoords(this.worldToLocal(Hi),t)}raycast(i,t){const{textRenderInfo:d,curveRadius:m}=this;if(d){const r=d.blockBounds,e=m?Yl():ql(),a=e.geometry,{position:s,uv:c}=a.attributes;for(let o=0;o<c.count;o++){let h=r[0]+c.getX(o)*(r[2]-r[0]);const p=r[1]+c.getY(o)*(r[3]-r[1]);let v=0;m&&(v=m-Math.cos(h/m)*m,h=Math.sin(h/m)*m),s.setXYZ(o,h,p,v)}a.boundingSphere=this.geometry.boundingSphere,a.boundingBox=this.geometry.boundingBox,e.matrixWorld=this.matrixWorld,e.material.side=this.material.side,di.length=0,e.raycast(i,di);for(let o=0;o<di.length;o++)di[o].object=this,t.push(di[o])}}copy(i){const t=this.geometry;return super.copy(i),this.geometry=t,xp.forEach(d=>{this[d]=i[d]}),this}clone(){return new this.constructor().copy(this)}};Zl.forEach(i=>{const t="_private_"+i;Object.defineProperty(ft.prototype,i,{get(){return this[t]},set(d){d!==this[t]&&(this[t]=d,this._needsSync=!0)}})});var Mg=new ki,Eg=new mt,Sp=class{constructor(i){var t;this._charts=new Map,this._width=400,this._height=110,this._backgroundOpacity=.7,this._perf=i.perf,this._backgroundOpacity=(t=i.backgroundOpacity)!=null?t:this._backgroundOpacity,this.wrapper=document.createElement("div"),this.wrapper.id="three-perf-ui",this.wrapper.style.position="fixed",this.wrapper.style.bottom="0",this.wrapper.style.left="0",this.wrapper.style.width=this._width+"px",this.wrapper.style.height=this._height+"px",i.domElement.appendChild(this.wrapper),this.canvas=document.createElement("canvas"),this.canvas.width=this._width,this.canvas.height=this._height,this.canvas.style.position="absolute",this.wrapper.appendChild(this.canvas),this.initCanvas()}setScale(i){this.wrapper.style.width=i*this.width+"px",this.wrapper.style.height=i*this.height+"px",this._renderer.setSize(this._width*i,this._height*i,!0)}initCanvas(){this._renderer=new Od({canvas:this.canvas,antialias:!0,alpha:!0}),this._renderer.setClearColor(0,this._backgroundOpacity),this._renderer.setPixelRatio(window.devicePixelRatio),this._scene=new Rd,this._camera=new xo(0,this._width,0,-this._height,.1,100),this._camera.position.set(0,0,10),this._camera.lookAt(0,0,0),this._camera.updateProjectionMatrix(),this._scene.add(this._camera),this._scene.userData.useStats=!1;const i=new ft;i.anchorX="right",i.position.set(45,-8,0),i.text="0.000",i.fontSize=15,i.color="rgb(253, 151, 31)",i.sync(),this._scene.add(i);const t=new ft;t.anchorX="right",t.position.set(65,-7,0),t.text="ms",t.fontSize=9,t.color="rgb(255, 255, 255)",t.sync(),this._scene.add(t);const d=new ft;d.anchorX="right",d.position.set(65,-22,0),d.text="GPU",d.fontSize=9,d.color="rgb(253, 151, 31)",d.sync(),this._scene.add(d);const m=new ft;m.anchorX="right",m.position.set(115,-8,0),m.text="0.000",m.fontSize=15,m.color="rgb(66, 226, 46)",m.sync(),this._scene.add(m);const r=new ft;r.anchorX="right",r.position.set(135,-7,0),r.text="ms",r.fontSize=9,r.color="rgb(255, 255, 255)",r.sync(),this._scene.add(r);const e=new ft;e.anchorX="right",e.position.set(135,-22,0),e.text="CPU",e.fontSize=9,e.color="rgb(66, 226, 46)",e.sync(),this._scene.add(e);const a=new ft;a.anchorX="center",a.position.set(165,-8,0),a.text="0",a.fontSize=15,a.color="rgb(238, 38, 110)",a.sync(),this._scene.add(a);const s=new ft;s.anchorX="center",s.position.set(175,-22,0),s.text="FPS",s.fontSize=9,s.color="rgb(238, 38, 110)",s.sync(),this._scene.add(s);const c=new ft;c.anchorX="right",c.position.set(235,-8,0),c.text="0",c.fontSize=15,c.color="#ffffff",c.sync(),this._scene.add(c);const o=new ft;o.anchorX="right",o.position.set(235,-22,0),o.text="calls",o.fontSize=9,o.color="rgb(101, 197, 188)",o.sync(),this._scene.add(o);const h=new ft;h.anchorX="right",h.position.set(315,-8,0),h.text="0",h.fontSize=15,h.color="#ffffff",h.sync(),this._scene.add(h);const p=new ft;p.anchorX="right",p.position.set(315,-22,0),p.text="triangles",p.fontSize=9,p.color="rgb(101, 197, 188)",p.sync(),this._scene.add(p);const v=new ft;v.anchorX="right",v.position.set(365,-8,0),v.text="0",v.fontSize=15,v.color="#ffffff",v.sync(),this._scene.add(v);const g=new ft;g.anchorX="right",g.position.set(365,-22,0),g.text="passes",g.fontSize=9,g.color="rgb(101, 197, 188)",g.sync(),this._scene.add(g),this._basicInfoElements={gpuValue:i,cpuValue:m,fpsValue:a,callsValue:c,trianglesValue:h,renderpassesValue:v};const _=new ft;_.anchorX="right",_.position.set(65,-39,0),_.text="0",_.fontSize=15,_.color="#ffffff",_.sync(),this._scene.add(_);const b=new ft;b.anchorX="right",b.position.set(65,-53,0),b.text="geometries",b.fontSize=9,b.color="rgb(101, 197, 188)",b.sync(),this._scene.add(b);const w=new ft;w.anchorX="right",w.position.set(135,-39,0),w.text="0",w.fontSize=15,w.color="#ffffff",w.sync(),this._scene.add(w);const x=new ft;x.anchorX="right",x.position.set(135,-53,0),x.text="textures",x.fontSize=9,x.color="rgb(101, 197, 188)",x.sync(),this._scene.add(x);const k=new ft;k.anchorX="right",k.position.set(205,-39,0),k.text="0",k.fontSize=15,k.color="#ffffff",k.sync(),this._scene.add(k);const C=new ft;C.anchorX="right",C.position.set(205,-53,0),C.text="shaders",C.fontSize=9,C.color="rgb(101, 197, 188)",C.sync(),this._scene.add(C);const y=new ft;y.anchorX="right",y.position.set(275,-39,0),y.text="0",y.fontSize=15,y.color="#ffffff",y.sync(),this._scene.add(y);const E=new ft;E.anchorX="right",E.position.set(275,-53,0),E.text="lines",E.fontSize=9,E.color="rgb(101, 197, 188)",E.sync(),this._scene.add(E);const P=new ft;P.anchorX="right",P.position.set(345,-39,0),P.text="0",P.fontSize=15,P.color="#ffffff",P.sync(),this._scene.add(P);const D=new ft;D.anchorX="right",D.position.set(345,-53,0),D.text="points",D.fontSize=9,D.color="rgb(101, 197, 188)",D.sync(),this._scene.add(D),this._memInfoElements={geometriesValue:_,geometriesLabel:b,texturesValue:w,texturesLabel:x,shadersValue:k,shadersLabel:C,linesValue:y,linesLabel:E,pointsValue:P,pointsLabel:D};const U=new Br;let A=new Float32Array(180);for(let I=0;I<60;I++)A[3*I+0]=this._width/59*I,A[3*I+1]=-110,A[3*I+2]=0;let L=new gt(A,3);L.usage=Ba,U.setAttribute("position",L);const Y=new Va(U,new Ra({color:"rgb(253, 151, 31)"}));this._scene.add(Y),this._charts.set("gpu",Y);const M=new Br;A=new Float32Array(180);for(let I=0;I<60;I++)A[3*I+0]=this._width/59*I,A[3*I+1]=-110,A[3*I+2]=0;L=new gt(A,3),L.usage=Ba,M.setAttribute("position",L);const O=new Va(M,new Ra({color:"rgb(66, 226, 46)"}));this._scene.add(O),this._charts.set("cpu",O);const T=new Br;A=new Float32Array(180);for(let I=0;I<60;I++)A[3*I+0]=this._width/59*I,A[3*I+1]=-110,A[3*I+2]=0;L=new gt(A,3),L.usage=Ba,T.setAttribute("position",L);const R=new Va(T,new Ra({color:"rgb(238, 38, 110)"}));this._scene.add(R),this._charts.set("fps",R)}update(){var i,t;if(this._perf.chart&&this._perf.showGraph)for(const d in this._perf.chart.data){const m=this._perf.chart.data[d];if(!this._charts.get(d)||!m)continue;const r=this._charts.get(d).geometry.attributes.position;let e=0;for(let a=0;a<m.length;a++)m[a]>e&&(e=m[a]);e=Math.max(e,20);for(let a=0;a<m.length;a++){let s=(this._perf.chart.circularId+a+1)%60;r.setY(a,(m[s]/e*90-110)*this.height/110)}r.needsUpdate=!0}this._basicInfoElements.gpuValue.text=this._perf.log.gpu.toFixed(3),this._basicInfoElements.cpuValue.text=this._perf.log.cpu.toFixed(3),this._basicInfoElements.fpsValue.text=this._perf.log.fps.toFixed(0),this._basicInfoElements.callsValue.text=this._perf.threeRenderer.info.render.calls.toString(),this._basicInfoElements.trianglesValue.text=this._perf.threeRenderer.info.render.triangles.toString(),this._basicInfoElements.renderpassesValue.text=this._perf.renderPassesNumber.toString(),this._memInfoElements.geometriesValue.text=this._perf.threeRenderer.info.memory.geometries.toString(),this._memInfoElements.texturesValue.text=this._perf.threeRenderer.info.memory.textures.toString(),this._memInfoElements.shadersValue.text=(t=(i=this._perf.threeRenderer.info.programs)==null?void 0:i.length.toString())!=null?t:"",this._memInfoElements.linesValue.text=this._perf.threeRenderer.info.render.lines.toString(),this._memInfoElements.pointsValue.text=this._perf.threeRenderer.info.render.points.toString(),this.render()}render(){this._renderer.render(this._scene,this._camera)}dispose(){this.wrapper.remove()}toggleVisibility(i){this.wrapper.style.display=i?"block":"none"}toggleCharts(i){this._charts.forEach(t=>{t.visible=i}),this._perf.showGraph?this.height=this._perf.memory?110:70:this.height=this._perf.memory?70:40,this.wrapper.style.height=this._perf.scale*this.height+"px"}toggleMemoryInfo(i){for(const t in this._memInfoElements)this._memInfoElements[t].visible=i;this.width=380,this._perf.showGraph?this.height=this._perf.memory?110:70:this.height=this._perf.memory?70:40,this.wrapper.style.width=this._perf.scale*this.width+"px",this.wrapper.style.height=this._perf.scale*this.height+"px"}setBackgroundOpacity(i){this._backgroundOpacity=i,this._renderer.setClearColor(0,this._backgroundOpacity),this.render()}get width(){return this._width}set width(i){this._width=i,this._camera.right=i,this._camera.updateProjectionMatrix(),this._renderer.setSize(this._perf.scale*this._width,this._perf.scale*this._height),this.render()}get height(){return this._height}set height(i){this._height=i,this._camera.bottom=-i,this._camera.updateProjectionMatrix(),this._renderer.setSize(this._perf.scale*this._width,this._perf.scale*this._height),this.render()}},dr={value:0,fpsLimit:60,isOverLimit:0},hi=i=>i?.reduce((t,d)=>t+d,0)/i.length,Cp=class{constructor(i){this.names=[""],this.finished=[],this.paused=!1,this.overClock=!1,this.queryHasResult=!1,this.queryCreated=!1,this.isWebGL2=!0,this.memAccums=[],this.gpuAccums=[],this.activeAccums=[],this.logsAccums={mem:[],gpu:[],cpu:[],fps:[],fpsFixed:[]},this.fpsChart=[],this.gpuChart=[],this.cpuChart=[],this.memChart=[],this.paramLogger=()=>{},this.glFinish=()=>{},this.chartLogger=()=>{},this.chartLen=60,this.logsPerSecond=10,this.maxMemory=1500,this.chartHz=10,this.startCpuProfiling=!1,this.lastCalculateFixed=0,this.chartFrame=0,this.gpuTimeProcess=0,this.chartTime=0,this.activeQueries=0,this.circularId=0,this.detected=0,this.frameId=0,this.rafId=0,this.idleCbId=0,this.checkQueryId=0,this.uuid=void 0,this.currentCpu=0,this.currentMem=0,this.paramFrame=0,this.paramTime=0,this.now=()=>{},this.t0=0,this.nextFps=t=>{const d=16.666666666666668,m=d-t.timeRemaining(),r=d*dr.fpsLimit/10/m;r<0||(dr.value=r,dr.isOverLimit<25?dr.isOverLimit++:this.perf.overclockingFps=!0)},this.nextFrame=t=>{this.frameId++;const d=t||this.now();let m=d-this.paramTime,r=0;if(this.frameId<=1)this.paramFrame=this.frameId,this.paramTime=d;else if(d>=this.paramTime){this.maxMemory=window.performance.memory?window.performance.memory.jsHeapSizeLimit/1048576:0;const e=this.frameId-this.paramFrame,a=e*1e3/m,s=this.perf.overclockingFps?dr.value:a;if(r=this.isWebGL2?this.gpuAccums[0]:this.gpuAccums[0]/m,this.isWebGL2?this.gpuAccums[0]=0:Promise.all(this.finished).then(()=>{this.gpuAccums[0]=0,this.finished=[]}),this.currentMem=Math.round(window.performance&&window.performance.memory?window.performance.memory.usedJSHeapSize/1048576:0),window.performance&&this.startCpuProfiling){window.performance.mark("cpu-finished");const c=performance.measure("cpu-duration","cpu-started","cpu-finished");this.currentCpu=c.duration,this.logsAccums.cpu.push(this.currentCpu),this.startCpuProfiling=!1}this.logsAccums.mem.push(this.currentMem),this.logsAccums.fpsFixed.push(a),this.logsAccums.fps.push(s),this.logsAccums.gpu.push(r),this.overClock&&typeof window.requestIdleCallback<"u"&&(dr.isOverLimit>0&&s>a?dr.isOverLimit--:this.perf.overclockingFps&&(this.perf.overclockingFps=!1)),d>=this.paramTime+1e3/this.logsPerSecond&&(this.paramLogger({cpu:hi(this.logsAccums.cpu),gpu:hi(this.logsAccums.gpu),mem:hi(this.logsAccums.mem),fps:hi(this.logsAccums.fps),duration:Math.round(m),maxMemory:this.maxMemory,frameCount:e}),this.logsAccums.mem=[],this.logsAccums.fps=[],this.logsAccums.gpu=[],this.logsAccums.cpu=[],this.paramFrame=this.frameId,this.paramTime=d),this.overClock&&d-this.lastCalculateFixed>=2e3&&(this.lastCalculateFixed=t,dr.fpsLimit=Math.round(hi(this.logsAccums.fpsFixed)/10)*100,this.perf.fpsLimit=dr.fpsLimit/10,this.logsAccums.fpsFixed=[],this.paramFrame=this.frameId,this.paramTime=d)}if(!this.detected||!this.chartFrame)this.chartFrame=this.frameId,this.chartTime=d,this.circularId=0;else{const e=d-this.chartTime;let a=this.chartHz*e/1e3;for(;--a>0&&this.detected;){const s=(this.frameId-this.chartFrame)/e*1e3,c=this.perf.overclockingFps?dr.value:s;this.fpsChart[this.circularId%this.chartLen]=c;const o=1e3/this.currentMem,h=this.currentCpu,p=(this.isWebGL2?this.gpuAccums[1]*2:Math.round(this.gpuAccums[1]/m*100))+4;p>0&&(this.gpuChart[this.circularId%this.chartLen]=p),h>0&&(this.cpuChart[this.circularId%this.chartLen]=h),o>0&&(this.memChart[this.circularId%this.chartLen]=o);for(let v=0;v<this.names.length;v++)this.chartLogger({i:v,data:{fps:this.fpsChart,gpu:this.gpuChart,cpu:this.cpuChart,mem:this.memChart},circularId:this.circularId});this.circularId++,this.chartFrame=this.frameId,this.chartTime=d}}},this.perf=i.perf,this.trackGPU=i.trackGPU,this.overClock=i.overClock,this.logsPerSecond=i.logsPerSecond,this.gl=i.gl,this.paramLogger=i.paramLogger,this.chartLogger=i.chartLogger,window.GLPerf=window.GLPerf||{},this.fpsChart=new Array(this.chartLen).fill(0),this.gpuChart=new Array(this.chartLen).fill(0),this.cpuChart=new Array(this.chartLen).fill(0),this.memChart=new Array(this.chartLen).fill(0),this.now=()=>window.performance&&window.performance.now?window.performance.now():Date.now(),this.initGpu(),this.is120hz()}initGpu(){this.uuid=un.generateUUID(),this.gl&&(this.isWebGL2=!0,this.extension||(this.extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")),this.extension===null&&(this.isWebGL2=!1))}is120hz(){let i=0;const t=d=>{++i<20?this.rafId=window.requestAnimationFrame(t):(this.detected=Math.ceil(1e3*i/(d-this.t0)/70),window.cancelAnimationFrame(this.rafId)),this.t0||(this.t0=d)};this.rafId=window.requestAnimationFrame(t)}addUI(i){this.names.indexOf(i)===-1&&(this.names.push(i),this.gpuAccums.push(0),this.activeAccums.push(!1))}startGpu(){const i=this.gl,t=this.extension;if(!(!i||!t)&&this.isWebGL2){let d=!1,m,r;if(this.query){this.queryHasResult=!1;let e=this.query;if(d=i.getQueryParameter(e,i.QUERY_RESULT_AVAILABLE),m=i.getParameter(t.GPU_DISJOINT_EXT),d&&!m){r=i.getQueryParameter(this.query,i.QUERY_RESULT);const a=r*1e-6;(d||m)&&(i.deleteQuery(this.query),e=null),d&&a>0&&(m||this.activeAccums.forEach((s,c)=>{this.gpuAccums[c]=a}))}}(d||!this.query)&&(this.queryCreated=!0,this.query=i.createQuery(),i.beginQuery(t.TIME_ELAPSED_EXT,this.query))}}endGpu(){const i=this.extension,t=this.gl;this.isWebGL2&&this.queryCreated&&t.getQuery(i.TIME_ELAPSED_EXT,t.CURRENT_QUERY)&&t.endQuery(i.TIME_ELAPSED_EXT)}begin(i){this.startGpu(),this.updateAccums(i)}end(i){this.endGpu(),this.updateAccums(i)}updateAccums(i){let t=this.names.indexOf(i);t===-1&&(t=this.names.length,this.addUI(i));const d=this.now();this.activeAccums[t]=!this.activeAccums[t],this.t0=d}};yo.prototype.updateMatrixWorld;yo.prototype.updateWorldMatrix;yo.prototype.updateMatrix;var Js=["calls","triangles","points","lines"],Qs=["gpu","cpu","mem","fps"],kp=class{constructor(i){var t,d,m,r,e,a,s,c,o,h,p,v;this.gui=new Mf.Pane,this.accumulated={totalFrames:0,log:{i:0,maxMemory:0,gpu:0,mem:0,cpu:0,fps:0,duration:0,frameCount:0},gl:{calls:0,triangles:0,points:0,lines:0,counts:0},max:{log:{i:0,maxMemory:0,gpu:0,mem:0,cpu:0,fps:0,duration:0,frameCount:0},gl:{calls:0,triangles:0,points:0,lines:0,counts:0}}},this.renderPassesNumber=0,this._keypressed="",this._guiVisible=!0,this.actionToCallUI="dev",this.keypressHandler=y=>{if(!this.actionToCallUI)return;this._keypressed+=y.key;const E=this._keypressed.split("");for(;E.length>this.actionToCallUI.length;)E.shift();E.join("")===this.actionToCallUI&&(this._keypressed="",this.guiVisible=!this.guiVisible)},this.afterRender=()=>{this._enabled&&(this.perfEngine.paused||(this.perfEngine.nextFrame(window.performance.now()),this.perfEngine.overClock&&typeof window.requestIdleCallback<"u"&&(this.perfEngine.idleCbId=requestIdleCallback(this.perfEngine.nextFps))),this.perfEngine&&this.perfEngine.end("profiler"),window.performance&&(window.performance.mark("cpu-started"),this.perfEngine.startCpuProfiling=!0),this.deepAnalyze)},this.deepAnalyze=(t=i.deepAnalyze)!=null?t:!1,this.threeRenderer=i.renderer,this.ui=new Sp({perf:this,domElement:i.domElement,backgroundOpacity:i.backgroundOpacity}),this._visible=(d=i.visible)!=null?d:!0,this._enabled=(m=i.enabled)!=null?m:!0,this.scale=(r=i.scale)!=null?r:1,this.anchorX=(e=i.anchorX)!=null?e:"left",this.anchorY=(a=i.anchorY)!=null?a:"top",this.showGraph=(s=i.showGraph)!=null?s:!0,this.memory=(c=i.memory)!=null?c:!0,this.actionToCallUI=(o=i.actionToCallUI)!=null?o:"",this.guiVisible=(h=i.guiVisible)!=null?h:!1,this.gui.element.parentElement.style.width="300px",window.addEventListener("keypress",this.keypressHandler);const g=(p=i.overClock)!=null?p:!0;this.perfEngine=new Cp({perf:this,trackGPU:!0,overClock:g,chartLen:120,chartHz:60,logsPerSecond:(v=i.logsPerSecond)!=null?v:10,gl:i.renderer.getContext(),chartLogger:y=>{this.chart=y},paramLogger:y=>{if(!this._enabled)return;const E={maxMemory:y.maxMemory,gpu:y.gpu,cpu:y.cpu,mem:y.mem,fps:y.fps,totalTime:y.duration,frameCount:y.frameCount};this.log=E;const P=this.accumulated,D=this.threeRenderer.info.render;P.totalFrames++,P.gl.calls+=D.calls,P.gl.triangles+=D.triangles,P.gl.points+=D.points,P.gl.lines+=D.lines,P.log.gpu+=y.gpu,P.log.cpu+=y.cpu,P.log.mem+=y.mem,P.log.fps+=y.fps;for(let U=0;U<Js.length;U++){const A=Js[U],L=D[A];L>P.max.gl[A]&&(P.max.gl[A]=L)}for(let U=0;U<Qs.length;U++){const A=Qs[U],L=y[A];L>P.max.log[A]&&(P.max.log[A]=L)}this.accumulated=P,this.ui.update()}});const _=i.renderer.getContext();let b=null,w=null;const x=_.getExtension("WEBGL_debug_renderer_info"),k=_.getParameter(_.VERSION);x!=null&&(b=_.getParameter(x.UNMASKED_RENDERER_WEBGL),w=_.getParameter(x.UNMASKED_VENDOR_WEBGL)),w||(w="Unknown vendor"),b||(b=_.getParameter(_.RENDERER)),this.startTime=performance.now(),this.infos={version:k,renderer:b,vendor:w},this.rendererRender=this.threeRenderer.render,this.threeRenderer.info.autoReset=!1,this.threeRenderer.render=(y,E)=>{this.renderPassesNumber++,this.rendererRender.call(this.threeRenderer,y,E)},this.guiFolder=this.gui.addFolder({title:"Settings"});const C=this.guiFolder.addFolder({title:"ThreePerf"});C.addInput(this,"visible",{label:"Visible"}),C.addInput(this,"enabled",{label:"Enabled"}),C.addInput(this,"anchorX",{label:"xAnchor",options:{left:"left",right:"right"}}),C.addInput(this,"anchorY",{label:"yAnchor",options:{top:"top",bottom:"bottom"}}),C.addInput(this,"backgroundOpacity",{label:"Background opacity",min:0,max:1,step:.1}),C.addInput(this,"memory",{label:"Memory"}),C.addInput(this,"showGraph",{label:"Charts"}),C.addInput(this,"scale",{label:"Scale",min:.1,max:2,step:.1}),C.addInput(this,"logsPerSecond",{label:"LogsPerSecond",min:1,max:60,step:1}),console.log("ThreePerf inited.")}begin(){this.perfEngine.begin("profiler")}end(){this.afterRender(),this.renderPassesNumber=0,this.threeRenderer.info.reset()}dispose(){var i;this.ui.dispose(),(i=this.gui.element.parentElement)==null||i.remove(),window.removeEventListener("keypress",this.keypressHandler)}get enabled(){return this._enabled}set enabled(i){this._enabled=i}get visible(){return this._visible}set visible(i){this._visible=i,this.ui.toggleVisibility(i)}get guiVisible(){return this._guiVisible}set guiVisible(i){this._guiVisible=i,this.gui.element.parentElement.style.display=i?"block":"none"}get anchorX(){return this._anchorX}set anchorX(i){this._anchorX=i,this._anchorX==="left"?(this.ui.wrapper.style.left="0",this.ui.wrapper.style.right=""):(this.ui.wrapper.style.left="",this.ui.wrapper.style.right="0")}get anchorY(){return this._anchorY}set anchorY(i){this._anchorY=i,this._anchorY==="top"?(this.ui.wrapper.style.top="0",this.ui.wrapper.style.bottom=""):(this.ui.wrapper.style.top="",this.ui.wrapper.style.bottom="0")}get showGraph(){return this._showGraph}set showGraph(i){this._showGraph=i,this.ui.toggleCharts(i)}get memory(){return this._memory}set memory(i){this._memory=i,this.ui.toggleMemoryInfo(i)}get scale(){return this._scale}set scale(i){this._scale=i,this.ui.setScale(i)}get logsPerSecond(){return this.perfEngine.logsPerSecond}set logsPerSecond(i){this.perfEngine.logsPerSecond=i}get backgroundOpacity(){return this.ui._backgroundOpacity}set backgroundOpacity(i){this.ui.setBackgroundOpacity(i)}};function Dg(i,t){ct(t,!0);let d=X(t,"domElement",19,()=>document.body),m=X(t,"logsPerSecond",3,10),r=X(t,"showGraph",3,!0),e=X(t,"memory",3,!0),a=X(t,"enabled",3,!0),s=X(t,"visible",3,!0),c=X(t,"actionToCallUI",3,""),o=X(t,"guiVisible",3,!1),h=X(t,"backgroundOpacity",3,.7),p=X(t,"scale",3,1),v=X(t,"anchorX",3,"left"),g=X(t,"anchorY",3,"top");const{renderer:_,renderStage:b,mainStage:w}=bt();let x;$(()=>(x=new kp({domElement:d(),renderer:_}),()=>x.dispose())),$(()=>{x.logsPerSecond=m(),x.showGraph=r(),x.memory=e(),x.enabled=a(),x.visible=s(),x.actionToCallUI=c(),x.guiVisible=o(),x.backgroundOpacity=h(),x.scale=p(),x.anchorX=v(),x.anchorY=g()}),Tt(()=>{x.begin()},{stage:Ms("monitor-begin",{before:w})}),Tt(()=>{x.end()},{stage:Ms("monitor-end",{after:b})}),ut()}var Pp=`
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
}`,Mp=`
uniform vec3 color;
uniform float opacity;
void main(){
  gl_FragColor = vec4(color, opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ep=new Set(["$$slots","$$events","$$legacy","color","screenspace","opacity","transparent","thickness","toneMapped","angle","polygonOffset","polygonOffsetFactor","renderOrder","children","ref"]),$s=vr("<!> <!>",1);function Tg(i,t){ct(t,!0);let d=X(t,"color",3,"black"),m=X(t,"screenspace",3,!1),r=X(t,"opacity",3,1),e=X(t,"transparent",3,!1),a=X(t,"thickness",3,.05),s=X(t,"toneMapped",3,!0),c=X(t,"angle",19,()=>Math.PI),o=X(t,"polygonOffset",3,!1),h=X(t,"polygonOffsetFactor",3,0),p=X(t,"renderOrder",3,0),v=X(t,"ref",15),g=wt(t,Ep);const{renderer:_,invalidate:b}=bt(),w={screenspace:new ie(!1),color:new ie(new mt("black")),opacity:new ie(1),thickness:new ie(.05),size:new ie(new kt)},x=new ta,k=new Kt({side:1,uniforms:w,vertexShader:Pp,fragmentShader:Mp});let C=go(mn()),y=He(()=>{if(Mt(C.current,"Mesh"))return bh(C.current.geometry,c())}),E=He(()=>{if(Mt(C.current,"Mesh")){if(Mt(C.current,"SkinnedMesh")){const P=new Qd;return P.bind(C.current.skeleton,C.current.bindMatrix),P}else if(Mt(C.current,"InstancedMesh")){const P=new El(void 0,void 0,C.current.count);return P.instanceMatrix=C.current.instanceMatrix,P}return new ar}});$(()=>{te(E)&&(te(E).renderOrder=p(),b())}),$(()=>{k.transparent=e(),b()}),$(()=>{k.toneMapped=s(),b()}),$(()=>{k.polygonOffset=o(),b()}),$(()=>{k.polygonOffsetFactor=h(),b()}),$(()=>{k.uniforms.screenspace.value=m(),b()}),$(()=>{k.uniforms.color.value.set(d()),b()}),$(()=>{k.uniforms.opacity.value=r(),b()}),$(()=>{k.uniforms.thickness.value=a(),b()}),$(()=>{_.getDrawingBufferSize(k.uniforms.size.value),b()}),Ze(i,Dt({get is(){return x}},()=>g,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:0},get ref(){return v()},set ref(P){v(P)},children:(P,D)=>{var U=$s(),A=st(U);Ze(A,{get is(){return te(E)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:1},children:(Y,M)=>{var O=$s(),T=st(O);Ze(T,{get is(){return te(y)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:2}});var R=zt(T,2);Ze(R,{get is(){return k},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:3}}),lt(Y,O)},$$slots:{default:!0}});var L=zt(A,2);Ct(L,()=>t.children??Et,()=>({ref:x})),lt(P,U)},$$slots:{default:!0}})),ut()}var Dp=`void main() {
	gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
	discard;
}
`,Tp="void main() {}",Up=new Set(["$$slots","$$events","$$legacy","children","ref"]);function Ug(i,t){ct(t,!0);let d=X(t,"ref",15),m=wt(t,Up);const r=new Kt({fragmentShader:Dp,vertexShader:Tp});Ze(i,Dt({get is(){return r}},()=>m,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshDiscardMaterial/MeshDiscardMaterial.svelte",index:0},get ref(){return d()},set ref(e){d(e)},children:(e,a)=>{var s=Rt(),c=st(s);Ct(c,()=>t.children??Et,()=>({ref:r})),lt(e,s)},$$slots:{default:!0}})),ut()}var Ap=new Set(["$$slots","$$events","$$legacy","background","far","fog","frames","near","onupdatestart","onupdatestop","resolution","children","ref"]),Fp=vr("<!> <!>",1);function Ag(i,t){ct(t,!0);let d=X(t,"background",3,"auto"),m=X(t,"fog",3,"auto"),r=X(t,"frames",3,1/0),e=X(t,"ref",15),a=wt(t,Ap);const{camera:s,renderTarget:c}=Ol(()=>t.near,()=>t.far,()=>t.resolution),{renderer:o,scene:h}=bt(),p=new ta,v=new ta;let g=0,_=fr(!1);const b=()=>{if(g<r()){const k=h.background;d()!=="auto"&&(h.background=d());const C=h.fog;m()!=="auto"&&(h.fog=m()),v.visible=!1,s.update(o,h),h.background=k,h.fog=C,v.visible=!0,g+=1}else xt(_,!1),t.onupdatestop?.()};Tt(b,{running:()=>te(_)});const w=()=>{te(_)&&t.onupdatestop?.(),g=0,xt(_,!0),t.onupdatestart?.()};oa(()=>[d(),t.far,t.near,m(),r(),t.resolution],w);var x={camera:s,renderTarget:c,update:b,restart:w};return Ze(i,Dt({get is(){return p}},()=>a,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/CubeCamera/CubeCamera.svelte",index:0},get ref(){return e()},set ref(k){e(k)},children:(k,C)=>{var y=Fp(),E=st(y);Ze(E,{get is(){return s},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/CubeCamera/CubeCamera.svelte",index:1}});var P=zt(E,2);Ze(P,{get is(){return v},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/CubeCamera/CubeCamera.svelte",index:2},children:(D,U)=>{var A=Rt(),L=st(A);Ct(L,()=>t.children??Et,()=>({camera:s,renderTarget:c,ref:p,restart:w,update:b})),lt(D,A)},$$slots:{default:!0}}),lt(k,y)},$$slots:{default:!0}})),ut(x)}var Lp=`
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
		}
	`,Ip=`
		varying vec2 vUv;
		void main() {
			gl_FragColor = vec4(vUv, 0.0, 1.0);
		}
	`,Op=new Set(["$$slots","$$events","$$legacy","children","ref"]);function Fg(i,t){ct(t,!0);let d=X(t,"ref",15),m=wt(t,Op);const r=new Kt({fragmentShader:Ip,vertexShader:Lp});Ze(i,Dt({get is(){return r}},()=>m,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/UvMaterial/UvMaterial.svelte",index:0},get ref(){return d()},set ref(e){d(e)},children:(e,a)=>{var s=Rt(),c=st(s);Ct(c,()=>t.children??Et,()=>({ref:r})),lt(e,s)},$$slots:{default:!0}})),ut()}var el={vertex:`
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
}`},Rp=(i,t)=>{const d=i.onBeforeCompile,m=i.customProgramCacheKey,r=m.call(i),e=i.side,a=i.transparent;return i.onBeforeCompile=(s,c)=>{d.call(i,s,c),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("void main() {",`
${el.vertex}
void main() {
  initWireframe();`),s.fragmentShader=s.fragmentShader.replace("void main() {",`
${el.fragment}
void main() {`),s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`
#include <color_fragment>
float edge = getWireframe();
vec4 colorStroke = vec4(stroke, edge);
if (colorBackfaces && !gl_FrontFacing) {
colorStroke.rgb = backfaceStroke;
}
vec4 colorFill = vec4(mix(diffuseColor.rgb, fill, fillMix), mix(diffuseColor.a, fillOpacity, fillMix));
vec4 outColor = mix(colorFill, colorStroke, edge * strokeOpacity);

diffuseColor.rgb = outColor.rgb;
diffuseColor.a *= outColor.a;`)},i.customProgramCacheKey=()=>`${r}|threlte-wireframe`,i.side=2,i.transparent=!0,i.needsUpdate=!0,()=>{i.onBeforeCompile=d,i.customProgramCacheKey=m,i.side=e,i.transparent=a,i.needsUpdate=!0}},Vp=(i,t)=>{const d=i.getAttribute("position"),m=new Float32Array(d.count*3),r=t?1:0;for(let e=0,a=m.length;e<a;e+=9)e/9%2===0?(m[e+2]=1,m[e+4]=1,m[e+6]=1,m[e+8]=r):(m[e+1]=1,m[e+5]=1,m[e+6]=1,m[e+8]=r);return new gt(m,3)},Bp=(i,t)=>{const d=i.index?i.toNonIndexed():i.clone();if(!d.getAttribute("position")){d.dispose();return}const m=Vp(d,t);return d.setAttribute("barycentric",m),d},Np=new Set(["$$slots","$$events","$$legacy","simplify"]);function Lg(i,t){ct(t,!0);const d=()=>Xt(s,"$parent",m),[m,r]=pr();let e=X(t,"simplify",3,!1);wt(t,Np);const{invalidate:a}=bt(),s=mn(),c=new ie(0),o=new ie(0),h=new ie(0),p=new ie(0),v=new ie(!1),g=new ie(!0),_=new ie(!1),b=new ie(0),w=new ie(0),x=new ie(!1),k=new ie(0),C=new ie(0),y=new ie(new mt),E=new ie(new mt),P=new ie(new mt);$(()=>{c.value=t.fillOpacity??0,a()}),$(()=>{h.value=t.fillMix??0,a()}),$(()=>{o.value=t.strokeOpacity??1,a()}),$(()=>{p.value=t.thickness??1,a()}),$(()=>{v.value=t.colorBackfaces??!1,a()}),$(()=>{_.value=t.dash??!1,a()}),$(()=>{g.value=t.dashInvert??!0,a()}),$(()=>{b.value=t.dashRepeats??4,a()}),$(()=>{w.value=t.dashLength??.5,a()}),$(()=>{x.value=t.squeeze??!1,a()}),$(()=>{k.value=t.squeezeMin??.2,a()}),$(()=>{C.value=t.squeezeMax??1,a()}),$(()=>{y.value.set(t.stroke??"#ff0000"),a()}),$(()=>{P.value.set(t.fill??"#00ff00"),a()}),$(()=>{E.value.set(t.backfaceStroke??"#0000ff"),a()}),Pt(()=>{const D=d();if(!Mt(D,"Mesh"))return;if(!D.geometry){console.error("Wireframe: Must be a child of a Mesh with a geometry.");return}if(D.geometry.type==="WireframeGeometry"){console.error("Wireframe: WireframeGeometry is not supported.");return}const U=D.geometry,A=Bp(U,e());if(!A){console.error("Wireframe: Geometry must have a position attribute.");return}const L=(Array.isArray(D.material)?D.material:[D.material]).map(Y=>Rp(Y,{fillOpacity:c,strokeOpacity:o,fillMix:h,thickness:p,colorBackfaces:v,dashInvert:g,dash:_,dashRepeats:b,dashLength:w,squeeze:x,squeezeMin:k,squeezeMax:C,stroke:y,backfaceStroke:E,fill:P}));return D.geometry=A,()=>{L.forEach(Y=>Y()),D.geometry===A&&(D.geometry=U),A.dispose()}}),ut(),r()}function Gp(){var i=Object.create(null);function t(r,e){var a=r.id,s=r.name,c=r.dependencies;c===void 0&&(c=[]);var o=r.init;o===void 0&&(o=function(){});var h=r.getTransferables;if(h===void 0&&(h=null),!i[a])try{c=c.map(function(v){return v&&v.isWorkerModule&&(t(v,function(g){if(g instanceof Error)throw g}),v=i[v.id].value),v}),o=m("<"+s+">.init",o),h&&(h=m("<"+s+">.getTransferables",h));var p=null;typeof o=="function"?p=o.apply(void 0,c):console.error("worker module init function failed to rehydrate"),i[a]={id:a,value:p,getTransferables:h},e(p)}catch(v){v&&v.noLog||console.error(v),e(v)}}function d(r,e){var a,s=r.id,c=r.args;(!i[s]||typeof i[s].value!="function")&&e(new Error("Worker module "+s+": not found or its 'init' did not return a function"));try{var o=(a=i[s]).value.apply(a,c);o&&typeof o.then=="function"?o.then(h,function(p){return e(p instanceof Error?p:new Error(""+p))}):h(o)}catch(p){e(p)}function h(p){try{var v=i[s].getTransferables&&i[s].getTransferables(p);(!v||!Array.isArray(v)||!v.length)&&(v=void 0),e(p,v)}catch(g){console.error(g),e(g)}}}function m(r,e){var a=void 0;self.troikaDefine=function(c){return a=c};var s=URL.createObjectURL(new Blob(["/** "+r.replace(/\*/g,"")+` **/

troikaDefine(
`+e+`
)`],{type:"application/javascript"}));try{importScripts(s)}catch(c){console.error(c)}return URL.revokeObjectURL(s),delete self.troikaDefine,a}self.addEventListener("message",function(r){var e=r.data,a=e.messageId,s=e.action,c=e.data;try{s==="registerModule"&&t(c,function(o){o instanceof Error?postMessage({messageId:a,success:!1,error:o.message}):postMessage({messageId:a,success:!0,result:{isCallable:typeof o=="function"}})}),s==="callModule"&&d(c,function(o,h){o instanceof Error?postMessage({messageId:a,success:!1,error:o.message}):postMessage({messageId:a,success:!0,result:o},h||void 0)})}catch(o){postMessage({messageId:a,success:!1,error:o.stack})}})}function zp(i){var t=function(){for(var d=[],m=arguments.length;m--;)d[m]=arguments[m];return t._getInitResult().then(function(r){if(typeof r=="function")return r.apply(void 0,d);throw new Error("Worker module function was called but `init` did not return a callable function")})};return t._getInitResult=function(){var d=i.dependencies,m=i.init;d=Array.isArray(d)?d.map(function(e){return e&&(e=e.onMainThread||e,e._getInitResult&&(e=e._getInitResult())),e}):[];var r=Promise.all(d).then(function(e){return m.apply(null,e)});return t._getInitResult=function(){return r},r},t}var Jl=function(){var i=!1;if(typeof window<"u"&&typeof window.document<"u")try{new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"}))).terminate(),i=!0}catch(t){console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+t.message+"]")}return Jl=function(){return i},i},jp=0,Wp=0,Ka=!1,gi=Object.create(null),bi=Object.create(null),oo=Object.create(null);function Wn(i){if((!i||typeof i.init!="function")&&!Ka)throw new Error("requires `options.init` function");var t=i.dependencies,d=i.init,m=i.getTransferables,r=i.workerId,e=zp(i);r==null&&(r="#default");var a="workerModule"+ ++jp,s=i.name||a,c=null;t=t&&t.map(function(h){return typeof h=="function"&&!h.workerModuleData&&(Ka=!0,h=Wn({workerId:r,name:"<"+s+"> function dependency: "+h.name,init:`function(){return (
`+$i(h)+`
)}`}),Ka=!1),h&&h.workerModuleData&&(h=h.workerModuleData),h});function o(){for(var h=[],p=arguments.length;p--;)h[p]=arguments[p];if(!Jl())return e.apply(void 0,h);if(!c){c=tl(r,"registerModule",o.workerModuleData);var v=function(){c=null,bi[r].delete(v)};(bi[r]||(bi[r]=new Set)).add(v)}return c.then(function(g){if(g.isCallable)return tl(r,"callModule",{id:a,args:h});throw new Error("Worker module function was called but `init` did not return a callable function")})}return o.workerModuleData={isWorkerModule:!0,id:a,name:s,dependencies:t,init:$i(d),getTransferables:m&&$i(m)},o.onMainThread=e,o}function Hp(i){bi[i]&&bi[i].forEach(function(t){t()}),gi[i]&&(gi[i].terminate(),delete gi[i])}function $i(i){var t=i.toString();return!/^function/.test(t)&&/^\w+\s*\(/.test(t)&&(t="function "+t),t}function Xp(i){var t=gi[i];if(!t){var d=$i(Gp);t=gi[i]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+i.replace(/\*/g,"")+` **/

;(`+d+")()"],{type:"application/javascript"}))),t.onmessage=function(m){var r=m.data,e=r.messageId,a=oo[e];if(!a)throw new Error("WorkerModule response with empty or unknown messageId");delete oo[e],a(r)}}return t}function tl(i,t,d){return new Promise(function(m,r){var e=++Wp;oo[e]=function(a){a.success?m(a.result):r(new Error("Error in worker "+t+" call: "+a.error))},Xp(i).postMessage({messageId:e,action:t,data:d})})}var Ql=/\bvoid\s+main\s*\(\s*\)\s*{/g;function so(i){const t=/^[ \t]*#include +<([\w\d./]+)>/gm;function d(m,r){let e=St[r];return e?so(e):m}return i.replace(t,d)}var Ft=[];for(let i=0;i<256;i++)Ft[i]=(i<16?"0":"")+i.toString(16);function Kp(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,d=Math.random()*4294967295|0,m=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[t&255]+Ft[t>>8&255]+"-"+Ft[t>>16&15|64]+Ft[t>>24&255]+"-"+Ft[d&63|128]+Ft[d>>8&255]+"-"+Ft[d>>16&255]+Ft[d>>24&255]+Ft[m&255]+Ft[m>>8&255]+Ft[m>>16&255]+Ft[m>>24&255]).toUpperCase()}var on=Object.assign||function(){let i=arguments[0];for(let t=1,d=arguments.length;t<d;t++){let m=arguments[t];if(m)for(let r in m)Object.prototype.hasOwnProperty.call(m,r)&&(i[r]=m[r])}return i},qp=Date.now(),rl=new WeakMap,nl=new Map,Yp=1e10;function lo(i,t){const d=$p(t);let m=rl.get(i);if(m||rl.set(i,m=Object.create(null)),m[d])return new m[d];const r=`_onBeforeCompile${d}`,e=function(o,h){i.onBeforeCompile.call(this,o,h);const p=this.customProgramCacheKey()+"|"+o.vertexShader+"|"+o.fragmentShader;let v=nl[p];if(!v){const g=Zp(this,o,t,d);v=nl[p]=g}o.vertexShader=v.vertexShader,o.fragmentShader=v.fragmentShader,on(o.uniforms,this.uniforms),t.timeUniform&&(o.uniforms[t.timeUniform]={get value(){return Date.now()-qp}}),this[r]&&this[r](o)},a=function(){return s(t.chained?i:i.clone())},s=function(o){const h=Object.create(o,c);return Object.defineProperty(h,"baseMaterial",{value:i}),Object.defineProperty(h,"id",{value:Yp++}),h.uuid=Kp(),h.uniforms=on({},o.uniforms,t.uniforms),h.defines=on({},o.defines,t.defines),h.defines[`TROIKA_DERIVED_MATERIAL_${d}`]="",h.extensions=on({},o.extensions,t.extensions),h._listeners=void 0,h},c={constructor:{value:a},isDerivedMaterial:{value:!0},type:{get:()=>i.type,set:o=>{i.type=o}},isDerivedFrom:{writable:!0,configurable:!0,value:function(o){const h=this.baseMaterial;return o===h||h.isDerivedMaterial&&h.isDerivedFrom(o)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return i.customProgramCacheKey()+"|"+d}},onBeforeCompile:{get(){return e},set(o){this[r]=o}},copy:{writable:!0,configurable:!0,value:function(o){return i.copy.call(this,o),!i.isShaderMaterial&&!i.isDerivedMaterial&&(on(this.extensions,o.extensions),on(this.defines,o.defines),on(this.uniforms,aa.clone(o.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){const o=new i.constructor;return s(o).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let o=this._depthMaterial;return o||(o=this._depthMaterial=lo(i.isDerivedMaterial?i.getDepthMaterial():new zn({depthPacking:Si}),t),o.defines.IS_DEPTH_MATERIAL="",o.uniforms=this.uniforms),o}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let o=this._distanceMaterial;return o||(o=this._distanceMaterial=lo(i.isDerivedMaterial?i.getDistanceMaterial():new Ci,t),o.defines.IS_DISTANCE_MATERIAL="",o.uniforms=this.uniforms),o}},dispose:{writable:!0,configurable:!0,value(){const{_depthMaterial:o,_distanceMaterial:h}=this;o&&o.dispose(),h&&h.dispose(),i.dispose.call(this)}}};return m[d]=a,new a}function Zp(i,{vertexShader:t,fragmentShader:d},m,r){let{vertexDefs:e,vertexMainIntro:a,vertexMainOutro:s,vertexTransform:c,fragmentDefs:o,fragmentMainIntro:h,fragmentMainOutro:p,fragmentColorTransform:v,customRewriter:g,timeUniform:_}=m;if(e=e||"",a=a||"",s=s||"",o=o||"",h=h||"",p=p||"",(c||g)&&(t=so(t)),(v||g)&&(d=d.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),d=so(d)),g){let b=g({vertexShader:t,fragmentShader:d});t=b.vertexShader,d=b.fragmentShader}if(v){let b=[];d=d.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,w=>(b.push(w),"")),p=`${v}
${b.join(`
`)}
${p}`}if(_){const b=`
uniform float ${_};
`;e=b+e,o=b+o}return c&&(t=`vec3 troika_position_${r};
vec3 troika_normal_${r};
vec2 troika_uv_${r};
${t}
`,e=`${e}
void troikaVertexTransform${r}() {
  vec3 position = troika_position_${r};
  vec3 normal = troika_normal_${r};
  vec2 uv = troika_uv_${r};
  ${c}
  troika_position_${r} = position;
  troika_normal_${r} = normal;
  troika_uv_${r} = uv;
}
`,a=`
troika_position_${r} = vec3(position);
troika_normal_${r} = vec3(normal);
troika_uv_${r} = vec2(uv);
troikaVertexTransform${r}();
${a}
`,t=t.replace(/\b(position|normal|uv)\b/g,(b,w,x,k)=>/\battribute\s+vec[23]\s+$/.test(k.substr(0,x))?w:`troika_${w}_${r}`),i.map&&i.map.channel>0||(t=t.replace(/\bMAP_UV\b/g,`troika_uv_${r}`))),t=il(t,r,e,a,s),d=il(d,r,o,h,p),{vertexShader:t,fragmentShader:d}}function il(i,t,d,m,r){return(m||r||d)&&(i=i.replace(Ql,`
${d}
void troikaOrigMain${t}() {`),i+=`
void main() {
  ${m}
  troikaOrigMain${t}();
  ${r}
}`),i}function Jp(i,t){return i==="uniforms"?void 0:typeof t=="function"?t.toString():t}var Qp=0,al=new Map;function $p(i){const t=JSON.stringify(i,Jp);let d=al.get(t);return d==null&&al.set(t,d=++Qp),d}function ev(){return typeof window>"u"&&(self.window=self),(function(i){var t={parse:function(r){var e=t._bin,a=new Uint8Array(r);if(e.readASCII(a,0,4)=="ttcf"){var s=4;e.readUshort(a,s),s+=2,e.readUshort(a,s),s+=2;var c=e.readUint(a,s);s+=4;for(var o=[],h=0;h<c;h++){var p=e.readUint(a,s);s+=4,o.push(t._readFont(a,p))}return o}return[t._readFont(a,0)]},_readFont:function(r,e){var a=t._bin,s=e;a.readFixed(r,e),e+=4;var c=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2;for(var o=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],h={_data:r,_offset:s},p={},v=0;v<c;v++){var g=a.readASCII(r,e,4);e+=4,a.readUint(r,e),e+=4;var _=a.readUint(r,e);e+=4;var b=a.readUint(r,e);e+=4,p[g]={offset:_,length:b}}for(v=0;v<o.length;v++){var w=o[v];p[w]&&(h[w.trim()]=t[w.trim()].parse(r,p[w].offset,p[w].length,h))}return h},_tabOffset:function(r,e,a){for(var s=t._bin,c=s.readUshort(r,a+4),o=a+12,h=0;h<c;h++){var p=s.readASCII(r,o,4);o+=4,s.readUint(r,o),o+=4;var v=s.readUint(r,o);if(o+=4,s.readUint(r,o),o+=4,p==e)return v}return 0}};t._bin={readFixed:function(r,e){return(r[e]<<8|r[e+1])+(r[e+2]<<8|r[e+3])/65540},readF2dot14:function(r,e){return t._bin.readShort(r,e)/16384},readInt:function(r,e){return t._bin._view(r).getInt32(e)},readInt8:function(r,e){return t._bin._view(r).getInt8(e)},readShort:function(r,e){return t._bin._view(r).getInt16(e)},readUshort:function(r,e){return t._bin._view(r).getUint16(e)},readUshorts:function(r,e,a){for(var s=[],c=0;c<a;c++)s.push(t._bin.readUshort(r,e+2*c));return s},readUint:function(r,e){return t._bin._view(r).getUint32(e)},readUint64:function(r,e){return 4294967296*t._bin.readUint(r,e)+t._bin.readUint(r,e+4)},readASCII:function(r,e,a){for(var s="",c=0;c<a;c++)s+=String.fromCharCode(r[e+c]);return s},readUnicode:function(r,e,a){for(var s="",c=0;c<a;c++){var o=r[e++]<<8|r[e++];s+=String.fromCharCode(o)}return s},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(r,e,a){var s=t._bin._tdec;return s&&e==0&&a==r.length?s.decode(r):t._bin.readASCII(r,e,a)},readBytes:function(r,e,a){for(var s=[],c=0;c<a;c++)s.push(r[e+c]);return s},readASCIIArray:function(r,e,a){for(var s=[],c=0;c<a;c++)s.push(String.fromCharCode(r[e+c]));return s},_view:function(r){return r._dataView||(r._dataView=r.buffer?new DataView(r.buffer,r.byteOffset,r.byteLength):new DataView(new Uint8Array(r).buffer))}},t._lctf={},t._lctf.parse=function(r,e,a,s,c){var o=t._bin,h={},p=e;o.readFixed(r,e),e+=4;var v=o.readUshort(r,e);e+=2;var g=o.readUshort(r,e);e+=2;var _=o.readUshort(r,e);return e+=2,h.scriptList=t._lctf.readScriptList(r,p+v),h.featureList=t._lctf.readFeatureList(r,p+g),h.lookupList=t._lctf.readLookupList(r,p+_,c),h},t._lctf.readLookupList=function(r,e,a){var s=t._bin,c=e,o=[],h=s.readUshort(r,e);e+=2;for(var p=0;p<h;p++){var v=s.readUshort(r,e);e+=2;var g=t._lctf.readLookupTable(r,c+v,a);o.push(g)}return o},t._lctf.readLookupTable=function(r,e,a){var s=t._bin,c=e,o={tabs:[]};o.ltype=s.readUshort(r,e),e+=2,o.flag=s.readUshort(r,e),e+=2;var h=s.readUshort(r,e);e+=2;for(var p=o.ltype,v=0;v<h;v++){var g=s.readUshort(r,e);e+=2;var _=a(r,p,c+g,o);o.tabs.push(_)}return o},t._lctf.numOfOnes=function(r){for(var e=0,a=0;a<32;a++)(r>>>a&1)!=0&&e++;return e},t._lctf.readClassDef=function(r,e){var a=t._bin,s=[],c=a.readUshort(r,e);if(e+=2,c==1){var o=a.readUshort(r,e);e+=2;var h=a.readUshort(r,e);e+=2;for(var p=0;p<h;p++)s.push(o+p),s.push(o+p),s.push(a.readUshort(r,e)),e+=2}if(c==2){var v=a.readUshort(r,e);for(e+=2,p=0;p<v;p++)s.push(a.readUshort(r,e)),e+=2,s.push(a.readUshort(r,e)),e+=2,s.push(a.readUshort(r,e)),e+=2}return s},t._lctf.getInterval=function(r,e){for(var a=0;a<r.length;a+=3){var s=r[a],c=r[a+1];if(r[a+2],s<=e&&e<=c)return a}return-1},t._lctf.readCoverage=function(r,e){var a=t._bin,s={};s.fmt=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);return e+=2,s.fmt==1&&(s.tab=a.readUshorts(r,e,c)),s.fmt==2&&(s.tab=a.readUshorts(r,e,3*c)),s},t._lctf.coverageIndex=function(r,e){var a=r.tab;if(r.fmt==1)return a.indexOf(e);if(r.fmt==2){var s=t._lctf.getInterval(a,e);if(s!=-1)return a[s+2]+(e-a[s])}return-1},t._lctf.readFeatureList=function(r,e){var a=t._bin,s=e,c=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readASCII(r,e,4);e+=4;var v=a.readUshort(r,e);e+=2;var g=t._lctf.readFeatureTable(r,s+v);g.tag=p.trim(),c.push(g)}return c},t._lctf.readFeatureTable=function(r,e){var a=t._bin,s=e,c={},o=a.readUshort(r,e);e+=2,o>0&&(c.featureParams=s+o);var h=a.readUshort(r,e);e+=2,c.tab=[];for(var p=0;p<h;p++)c.tab.push(a.readUshort(r,e+2*p));return c},t._lctf.readScriptList=function(r,e){var a=t._bin,s=e,c={},o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readASCII(r,e,4);e+=4;var v=a.readUshort(r,e);e+=2,c[p.trim()]=t._lctf.readScriptTable(r,s+v)}return c},t._lctf.readScriptTable=function(r,e){var a=t._bin,s=e,c={},o=a.readUshort(r,e);e+=2,o>0&&(c.default=t._lctf.readLangSysTable(r,s+o));var h=a.readUshort(r,e);e+=2;for(var p=0;p<h;p++){var v=a.readASCII(r,e,4);e+=4;var g=a.readUshort(r,e);e+=2,c[v.trim()]=t._lctf.readLangSysTable(r,s+g)}return c},t._lctf.readLangSysTable=function(r,e){var a=t._bin,s={};a.readUshort(r,e),e+=2,s.reqFeature=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);return e+=2,s.features=a.readUshorts(r,e,c),s},t.CFF={},t.CFF.parse=function(r,e,a){var s=t._bin;(r=new Uint8Array(r.buffer,e,a))[e=0],r[++e],r[++e],r[++e],e++;var c=[];e=t.CFF.readIndex(r,e,c);for(var o=[],h=0;h<c.length-1;h++)o.push(s.readASCII(r,e+c[h],c[h+1]-c[h]));e+=c[c.length-1];var p=[];e=t.CFF.readIndex(r,e,p);var v=[];for(h=0;h<p.length-1;h++)v.push(t.CFF.readDict(r,e+p[h],e+p[h+1]));e+=p[p.length-1];var g=v[0],_=[];e=t.CFF.readIndex(r,e,_);var b=[];for(h=0;h<_.length-1;h++)b.push(s.readASCII(r,e+_[h],_[h+1]-_[h]));if(e+=_[_.length-1],t.CFF.readSubrs(r,e,g),g.CharStrings){e=g.CharStrings,_=[],e=t.CFF.readIndex(r,e,_);var w=[];for(h=0;h<_.length-1;h++)w.push(s.readBytes(r,e+_[h],_[h+1]-_[h]));g.CharStrings=w}if(g.ROS){e=g.FDArray;var x=[];for(e=t.CFF.readIndex(r,e,x),g.FDArray=[],h=0;h<x.length-1;h++){var k=t.CFF.readDict(r,e+x[h],e+x[h+1]);t.CFF._readFDict(r,k,b),g.FDArray.push(k)}e+=x[x.length-1],e=g.FDSelect,g.FDSelect=[];var C=r[e];if(e++,C!=3)throw C;var y=s.readUshort(r,e);for(e+=2,h=0;h<y+1;h++)g.FDSelect.push(s.readUshort(r,e),r[e+2]),e+=3}return g.Encoding&&(g.Encoding=t.CFF.readEncoding(r,g.Encoding,g.CharStrings.length)),g.charset&&(g.charset=t.CFF.readCharset(r,g.charset,g.CharStrings.length)),t.CFF._readFDict(r,g,b),g},t.CFF._readFDict=function(r,e,a){var s;for(var c in e.Private&&(s=e.Private[1],e.Private=t.CFF.readDict(r,s,s+e.Private[0]),e.Private.Subrs&&t.CFF.readSubrs(r,s+e.Private.Subrs,e.Private)),e)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(c)!=-1&&(e[c]=a[e[c]-426+35])},t.CFF.readSubrs=function(r,e,a){var s=t._bin,c=[];e=t.CFF.readIndex(r,e,c);var o,h=c.length;o=h<1240?107:h<33900?1131:32768,a.Bias=o,a.Subrs=[];for(var p=0;p<c.length-1;p++)a.Subrs.push(s.readBytes(r,e+c[p],c[p+1]-c[p]))},t.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],t.CFF.glyphByUnicode=function(r,e){for(var a=0;a<r.charset.length;a++)if(r.charset[a]==e)return a;return-1},t.CFF.glyphBySE=function(r,e){return e<0||e>255?-1:t.CFF.glyphByUnicode(r,t.CFF.tableSE[e])},t.CFF.readEncoding=function(r,e,a){t._bin;var s=[".notdef"],c=r[e];if(e++,c!=0)throw"error: unknown encoding format: "+c;var o=r[e];e++;for(var h=0;h<o;h++)s.push(r[e+h]);return s},t.CFF.readCharset=function(r,e,a){var s=t._bin,c=[".notdef"],o=r[e];if(e++,o==0)for(var h=0;h<a;h++){var p=s.readUshort(r,e);e+=2,c.push(p)}else{if(o!=1&&o!=2)throw"error: format: "+o;for(;c.length<a;){p=s.readUshort(r,e),e+=2;var v=0;for(o==1?(v=r[e],e++):(v=s.readUshort(r,e),e+=2),h=0;h<=v;h++)c.push(p),p++}}return c},t.CFF.readIndex=function(r,e,a){var s=t._bin,c=s.readUshort(r,e)+1,o=r[e+=2];if(e++,o==1)for(var h=0;h<c;h++)a.push(r[e+h]);else if(o==2)for(h=0;h<c;h++)a.push(s.readUshort(r,e+2*h));else if(o==3)for(h=0;h<c;h++)a.push(16777215&s.readUint(r,e+3*h-1));else if(c!=1)throw"unsupported offset size: "+o+", count: "+c;return(e+=c*o)-1},t.CFF.getCharString=function(r,e,a){var s=t._bin,c=r[e],o=r[e+1];r[e+2],r[e+3],r[e+4];var h=1,p=null,v=null;c<=20&&(p=c,h=1),c==12&&(p=100*c+o,h=2),21<=c&&c<=27&&(p=c,h=1),c==28&&(v=s.readShort(r,e+1),h=3),29<=c&&c<=31&&(p=c,h=1),32<=c&&c<=246&&(v=c-139,h=1),247<=c&&c<=250&&(v=256*(c-247)+o+108,h=2),251<=c&&c<=254&&(v=256*-(c-251)-o-108,h=2),c==255&&(v=s.readInt(r,e+1)/65535,h=5),a.val=v??"o"+p,a.size=h},t.CFF.readCharString=function(r,e,a){for(var s=e+a,c=t._bin,o=[];e<s;){var h=r[e],p=r[e+1];r[e+2],r[e+3],r[e+4];var v=1,g=null,_=null;h<=20&&(g=h,v=1),h==12&&(g=100*h+p,v=2),h!=19&&h!=20||(g=h,v=2),21<=h&&h<=27&&(g=h,v=1),h==28&&(_=c.readShort(r,e+1),v=3),29<=h&&h<=31&&(g=h,v=1),32<=h&&h<=246&&(_=h-139,v=1),247<=h&&h<=250&&(_=256*(h-247)+p+108,v=2),251<=h&&h<=254&&(_=256*-(h-251)-p-108,v=2),h==255&&(_=c.readInt(r,e+1)/65535,v=5),o.push(_??"o"+g),e+=v}return o},t.CFF.readDict=function(r,e,a){for(var s=t._bin,c={},o=[];e<a;){var h=r[e],p=r[e+1];r[e+2],r[e+3],r[e+4];var v=1,g=null,_=null;if(h==28&&(_=s.readShort(r,e+1),v=3),h==29&&(_=s.readInt(r,e+1),v=5),32<=h&&h<=246&&(_=h-139,v=1),247<=h&&h<=250&&(_=256*(h-247)+p+108,v=2),251<=h&&h<=254&&(_=256*-(h-251)-p-108,v=2),h==255)throw _=s.readInt(r,e+1)/65535,v=5,"unknown number";if(h==30){var b=[];for(v=1;;){var w=r[e+v];v++;var x=w>>4,k=15&w;if(x!=15&&b.push(x),k!=15&&b.push(k),k==15)break}for(var C="",y=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],E=0;E<b.length;E++)C+=y[b[E]];_=parseFloat(C)}h<=21&&(g=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][h],v=1,h==12&&(g=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][p],v=2)),g!=null?(c[g]=o.length==1?o[0]:o,o=[]):o.push(_),e+=v}return c},t.cmap={},t.cmap.parse=function(r,e,a){r=new Uint8Array(r.buffer,e,a),e=0;var s=t._bin,c={};s.readUshort(r,e),e+=2;var o=s.readUshort(r,e);e+=2;var h=[];c.tables=[];for(var p=0;p<o;p++){var v=s.readUshort(r,e);e+=2;var g=s.readUshort(r,e);e+=2;var _=s.readUint(r,e);e+=4;var b="p"+v+"e"+g,w=h.indexOf(_);if(w==-1){var x;w=c.tables.length,h.push(_);var k=s.readUshort(r,_);k==0?x=t.cmap.parse0(r,_):k==4?x=t.cmap.parse4(r,_):k==6?x=t.cmap.parse6(r,_):k==12?x=t.cmap.parse12(r,_):console.debug("unknown format: "+k,v,g,_),c.tables.push(x)}if(c[b]!=null)throw"multiple tables for one platform+encoding";c[b]=w}return c},t.cmap.parse0=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2,s.map=[];for(var o=0;o<c-6;o++)s.map.push(r[e+o]);return s},t.cmap.parse4=function(r,e){var a=t._bin,s=e,c={};c.format=a.readUshort(r,e),e+=2;var o=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2;var h=a.readUshort(r,e);e+=2;var p=h/2;c.searchRange=a.readUshort(r,e),e+=2,c.entrySelector=a.readUshort(r,e),e+=2,c.rangeShift=a.readUshort(r,e),e+=2,c.endCount=a.readUshorts(r,e,p),e+=2*p,e+=2,c.startCount=a.readUshorts(r,e,p),e+=2*p,c.idDelta=[];for(var v=0;v<p;v++)c.idDelta.push(a.readShort(r,e)),e+=2;for(c.idRangeOffset=a.readUshorts(r,e,p),e+=2*p,c.glyphIdArray=[];e<s+o;)c.glyphIdArray.push(a.readUshort(r,e)),e+=2;return c},t.cmap.parse6=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,s.firstCode=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);e+=2,s.glyphIdArray=[];for(var o=0;o<c;o++)s.glyphIdArray.push(a.readUshort(r,e)),e+=2;return s},t.cmap.parse12=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2,e+=2,a.readUint(r,e),e+=4,a.readUint(r,e),e+=4;var c=a.readUint(r,e);e+=4,s.groups=[];for(var o=0;o<c;o++){var h=e+12*o,p=a.readUint(r,h+0),v=a.readUint(r,h+4),g=a.readUint(r,h+8);s.groups.push([p,v,g])}return s},t.glyf={},t.glyf.parse=function(r,e,a,s){for(var c=[],o=0;o<s.maxp.numGlyphs;o++)c.push(null);return c},t.glyf._parseGlyf=function(r,e){var a=t._bin,s=r._data,c=t._tabOffset(s,"glyf",r._offset)+r.loca[e];if(r.loca[e]==r.loca[e+1])return null;var o={};if(o.noc=a.readShort(s,c),c+=2,o.xMin=a.readShort(s,c),c+=2,o.yMin=a.readShort(s,c),c+=2,o.xMax=a.readShort(s,c),c+=2,o.yMax=a.readShort(s,c),c+=2,o.xMin>=o.xMax||o.yMin>=o.yMax)return null;if(o.noc>0){o.endPts=[];for(var h=0;h<o.noc;h++)o.endPts.push(a.readUshort(s,c)),c+=2;var p=a.readUshort(s,c);if(c+=2,s.length-c<p)return null;o.instructions=a.readBytes(s,c,p),c+=p;var v=o.endPts[o.noc-1]+1;for(o.flags=[],h=0;h<v;h++){var g=s[c];if(c++,o.flags.push(g),(8&g)!=0){var _=s[c];c++;for(var b=0;b<_;b++)o.flags.push(g),h++}}for(o.xs=[],h=0;h<v;h++){var w=(2&o.flags[h])!=0,x=(16&o.flags[h])!=0;w?(o.xs.push(x?s[c]:-s[c]),c++):x?o.xs.push(0):(o.xs.push(a.readShort(s,c)),c+=2)}for(o.ys=[],h=0;h<v;h++)w=(4&o.flags[h])!=0,x=(32&o.flags[h])!=0,w?(o.ys.push(x?s[c]:-s[c]),c++):x?o.ys.push(0):(o.ys.push(a.readShort(s,c)),c+=2);var k=0,C=0;for(h=0;h<v;h++)k+=o.xs[h],C+=o.ys[h],o.xs[h]=k,o.ys[h]=C}else{var y;o.parts=[];do{y=a.readUshort(s,c),c+=2;var E={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(o.parts.push(E),E.glyphIndex=a.readUshort(s,c),c+=2,1&y){var P=a.readShort(s,c);c+=2;var D=a.readShort(s,c);c+=2}else P=a.readInt8(s,c),c++,D=a.readInt8(s,c),c++;2&y?(E.m.tx=P,E.m.ty=D):(E.p1=P,E.p2=D),8&y?(E.m.a=E.m.d=a.readF2dot14(s,c),c+=2):64&y?(E.m.a=a.readF2dot14(s,c),c+=2,E.m.d=a.readF2dot14(s,c),c+=2):128&y&&(E.m.a=a.readF2dot14(s,c),c+=2,E.m.b=a.readF2dot14(s,c),c+=2,E.m.c=a.readF2dot14(s,c),c+=2,E.m.d=a.readF2dot14(s,c),c+=2)}while(32&y);if(256&y){var U=a.readUshort(s,c);for(c+=2,o.instr=[],h=0;h<U;h++)o.instr.push(s[c]),c++}}return o},t.GDEF={},t.GDEF.parse=function(r,e,a,s){var c=e;e+=4;var o=t._bin.readUshort(r,e);return{glyphClassDef:o===0?null:t._lctf.readClassDef(r,c+o)}},t.GPOS={},t.GPOS.parse=function(r,e,a,s){return t._lctf.parse(r,e,a,s,t.GPOS.subt)},t.GPOS.subt=function(r,e,a,s){var c=t._bin,o=a,h={};if(h.fmt=c.readUshort(r,a),a+=2,e==1||e==2||e==3||e==7||e==8&&h.fmt<=2){var p=c.readUshort(r,a);a+=2,h.coverage=t._lctf.readCoverage(r,p+o)}if(e==1&&h.fmt==1){var v=c.readUshort(r,a);a+=2,v!=0&&(h.pos=t.GPOS.readValueRecord(r,a,v))}else if(e==2&&h.fmt>=1&&h.fmt<=2){v=c.readUshort(r,a),a+=2;var g=c.readUshort(r,a);a+=2;var _=t._lctf.numOfOnes(v),b=t._lctf.numOfOnes(g);if(h.fmt==1){h.pairsets=[];var w=c.readUshort(r,a);a+=2;for(var x=0;x<w;x++){var k=o+c.readUshort(r,a);a+=2;var C=c.readUshort(r,k);k+=2;for(var y=[],E=0;E<C;E++){var P=c.readUshort(r,k);k+=2,v!=0&&(M=t.GPOS.readValueRecord(r,k,v),k+=2*_),g!=0&&(O=t.GPOS.readValueRecord(r,k,g),k+=2*b),y.push({gid2:P,val1:M,val2:O})}h.pairsets.push(y)}}if(h.fmt==2){var D=c.readUshort(r,a);a+=2;var U=c.readUshort(r,a);a+=2;var A=c.readUshort(r,a);a+=2;var L=c.readUshort(r,a);for(a+=2,h.classDef1=t._lctf.readClassDef(r,o+D),h.classDef2=t._lctf.readClassDef(r,o+U),h.matrix=[],x=0;x<A;x++){var Y=[];for(E=0;E<L;E++){var M=null,O=null;v!=0&&(M=t.GPOS.readValueRecord(r,a,v),a+=2*_),g!=0&&(O=t.GPOS.readValueRecord(r,a,g),a+=2*b),Y.push({val1:M,val2:O})}h.matrix.push(Y)}}}else if(e==4&&h.fmt==1)h.markCoverage=t._lctf.readCoverage(r,c.readUshort(r,a)+o),h.baseCoverage=t._lctf.readCoverage(r,c.readUshort(r,a+2)+o),h.markClassCount=c.readUshort(r,a+4),h.markArray=t.GPOS.readMarkArray(r,c.readUshort(r,a+6)+o),h.baseArray=t.GPOS.readBaseArray(r,c.readUshort(r,a+8)+o,h.markClassCount);else if(e==6&&h.fmt==1)h.mark1Coverage=t._lctf.readCoverage(r,c.readUshort(r,a)+o),h.mark2Coverage=t._lctf.readCoverage(r,c.readUshort(r,a+2)+o),h.markClassCount=c.readUshort(r,a+4),h.mark1Array=t.GPOS.readMarkArray(r,c.readUshort(r,a+6)+o),h.mark2Array=t.GPOS.readBaseArray(r,c.readUshort(r,a+8)+o,h.markClassCount);else{if(e==9&&h.fmt==1){var T=c.readUshort(r,a);a+=2;var R=c.readUint(r,a);if(a+=4,s.ltype==9)s.ltype=T;else if(s.ltype!=T)throw"invalid extension substitution";return t.GPOS.subt(r,s.ltype,o+R)}console.debug("unsupported GPOS table LookupType",e,"format",h.fmt)}return h},t.GPOS.readValueRecord=function(r,e,a){var s=t._bin,c=[];return c.push(1&a?s.readShort(r,e):0),e+=1&a?2:0,c.push(2&a?s.readShort(r,e):0),e+=2&a?2:0,c.push(4&a?s.readShort(r,e):0),e+=4&a?2:0,c.push(8&a?s.readShort(r,e):0),e+=8&a?2:0,c},t.GPOS.readBaseArray=function(r,e,a){var s=t._bin,c=[],o=e,h=s.readUshort(r,e);e+=2;for(var p=0;p<h;p++){for(var v=[],g=0;g<a;g++)v.push(t.GPOS.readAnchorRecord(r,o+s.readUshort(r,e))),e+=2;c.push(v)}return c},t.GPOS.readMarkArray=function(r,e){var a=t._bin,s=[],c=e,o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=t.GPOS.readAnchorRecord(r,a.readUshort(r,e+2)+c);p.markClass=a.readUshort(r,e),s.push(p),e+=4}return s},t.GPOS.readAnchorRecord=function(r,e){var a=t._bin,s={};return s.fmt=a.readUshort(r,e),s.x=a.readShort(r,e+2),s.y=a.readShort(r,e+4),s},t.GSUB={},t.GSUB.parse=function(r,e,a,s){return t._lctf.parse(r,e,a,s,t.GSUB.subt)},t.GSUB.subt=function(r,e,a,s){var c=t._bin,o=a,h={};if(h.fmt=c.readUshort(r,a),a+=2,e!=1&&e!=2&&e!=4&&e!=5&&e!=6)return null;if(e==1||e==2||e==4||e==5&&h.fmt<=2||e==6&&h.fmt<=2){var p=c.readUshort(r,a);a+=2,h.coverage=t._lctf.readCoverage(r,o+p)}if(e==1&&h.fmt>=1&&h.fmt<=2){if(h.fmt==1)h.delta=c.readShort(r,a),a+=2;else if(h.fmt==2){var v=c.readUshort(r,a);a+=2,h.newg=c.readUshorts(r,a,v),a+=2*h.newg.length}}else if(e==2&&h.fmt==1){v=c.readUshort(r,a),a+=2,h.seqs=[];for(var g=0;g<v;g++){var _=c.readUshort(r,a)+o;a+=2;var b=c.readUshort(r,_);h.seqs.push(c.readUshorts(r,_+2,b))}}else if(e==4)for(h.vals=[],v=c.readUshort(r,a),a+=2,g=0;g<v;g++){var w=c.readUshort(r,a);a+=2,h.vals.push(t.GSUB.readLigatureSet(r,o+w))}else if(e==5&&h.fmt==2){if(h.fmt==2){var x=c.readUshort(r,a);a+=2,h.cDef=t._lctf.readClassDef(r,o+x),h.scset=[];var k=c.readUshort(r,a);for(a+=2,g=0;g<k;g++){var C=c.readUshort(r,a);a+=2,h.scset.push(C==0?null:t.GSUB.readSubClassSet(r,o+C))}}}else if(e==6&&h.fmt==3){if(h.fmt==3){for(g=0;g<3;g++){v=c.readUshort(r,a),a+=2;for(var y=[],E=0;E<v;E++)y.push(t._lctf.readCoverage(r,o+c.readUshort(r,a+2*E)));a+=2*v,g==0&&(h.backCvg=y),g==1&&(h.inptCvg=y),g==2&&(h.ahedCvg=y)}v=c.readUshort(r,a),a+=2,h.lookupRec=t.GSUB.readSubstLookupRecords(r,a,v)}}else{if(e==7&&h.fmt==1){var P=c.readUshort(r,a);a+=2;var D=c.readUint(r,a);if(a+=4,s.ltype==9)s.ltype=P;else if(s.ltype!=P)throw"invalid extension substitution";return t.GSUB.subt(r,s.ltype,o+D)}console.debug("unsupported GSUB table LookupType",e,"format",h.fmt)}return h},t.GSUB.readSubClassSet=function(r,e){var a=t._bin.readUshort,s=e,c=[],o=a(r,e);e+=2;for(var h=0;h<o;h++){var p=a(r,e);e+=2,c.push(t.GSUB.readSubClassRule(r,s+p))}return c},t.GSUB.readSubClassRule=function(r,e){var a=t._bin.readUshort,s={},c=a(r,e),o=a(r,e+=2);e+=2,s.input=[];for(var h=0;h<c-1;h++)s.input.push(a(r,e)),e+=2;return s.substLookupRecords=t.GSUB.readSubstLookupRecords(r,e,o),s},t.GSUB.readSubstLookupRecords=function(r,e,a){for(var s=t._bin.readUshort,c=[],o=0;o<a;o++)c.push(s(r,e),s(r,e+2)),e+=4;return c},t.GSUB.readChainSubClassSet=function(r,e){var a=t._bin,s=e,c=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readUshort(r,e);e+=2,c.push(t.GSUB.readChainSubClassRule(r,s+p))}return c},t.GSUB.readChainSubClassRule=function(r,e){for(var a=t._bin,s={},c=["backtrack","input","lookahead"],o=0;o<c.length;o++){var h=a.readUshort(r,e);e+=2,o==1&&h--,s[c[o]]=a.readUshorts(r,e,h),e+=2*s[c[o]].length}return h=a.readUshort(r,e),e+=2,s.subst=a.readUshorts(r,e,2*h),e+=2*s.subst.length,s},t.GSUB.readLigatureSet=function(r,e){var a=t._bin,s=e,c=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readUshort(r,e);e+=2,c.push(t.GSUB.readLigature(r,s+p))}return c},t.GSUB.readLigature=function(r,e){var a=t._bin,s={chain:[]};s.nglyph=a.readUshort(r,e),e+=2;var c=a.readUshort(r,e);e+=2;for(var o=0;o<c-1;o++)s.chain.push(a.readUshort(r,e)),e+=2;return s},t.head={},t.head.parse=function(r,e,a){var s=t._bin,c={};return s.readFixed(r,e),e+=4,c.fontRevision=s.readFixed(r,e),e+=4,s.readUint(r,e),e+=4,s.readUint(r,e),e+=4,c.flags=s.readUshort(r,e),e+=2,c.unitsPerEm=s.readUshort(r,e),e+=2,c.created=s.readUint64(r,e),e+=8,c.modified=s.readUint64(r,e),e+=8,c.xMin=s.readShort(r,e),e+=2,c.yMin=s.readShort(r,e),e+=2,c.xMax=s.readShort(r,e),e+=2,c.yMax=s.readShort(r,e),e+=2,c.macStyle=s.readUshort(r,e),e+=2,c.lowestRecPPEM=s.readUshort(r,e),e+=2,c.fontDirectionHint=s.readShort(r,e),e+=2,c.indexToLocFormat=s.readShort(r,e),e+=2,c.glyphDataFormat=s.readShort(r,e),e+=2,c},t.hhea={},t.hhea.parse=function(r,e,a){var s=t._bin,c={};return s.readFixed(r,e),e+=4,c.ascender=s.readShort(r,e),e+=2,c.descender=s.readShort(r,e),e+=2,c.lineGap=s.readShort(r,e),e+=2,c.advanceWidthMax=s.readUshort(r,e),e+=2,c.minLeftSideBearing=s.readShort(r,e),e+=2,c.minRightSideBearing=s.readShort(r,e),e+=2,c.xMaxExtent=s.readShort(r,e),e+=2,c.caretSlopeRise=s.readShort(r,e),e+=2,c.caretSlopeRun=s.readShort(r,e),e+=2,c.caretOffset=s.readShort(r,e),e+=2,e+=8,c.metricDataFormat=s.readShort(r,e),e+=2,c.numberOfHMetrics=s.readUshort(r,e),e+=2,c},t.hmtx={},t.hmtx.parse=function(r,e,a,s){for(var c=t._bin,o={aWidth:[],lsBearing:[]},h=0,p=0,v=0;v<s.maxp.numGlyphs;v++)v<s.hhea.numberOfHMetrics&&(h=c.readUshort(r,e),e+=2,p=c.readShort(r,e),e+=2),o.aWidth.push(h),o.lsBearing.push(p);return o},t.kern={},t.kern.parse=function(r,e,a,s){var c=t._bin,o=c.readUshort(r,e);if(e+=2,o==1)return t.kern.parseV1(r,e-2,a,s);var h=c.readUshort(r,e);e+=2;for(var p={glyph1:[],rval:[]},v=0;v<h;v++){e+=2,a=c.readUshort(r,e),e+=2;var g=c.readUshort(r,e);e+=2;var _=g>>>8;if((_&=15)!=0)throw"unknown kern table format: "+_;e=t.kern.readFormat0(r,e,p)}return p},t.kern.parseV1=function(r,e,a,s){var c=t._bin;c.readFixed(r,e),e+=4;var o=c.readUint(r,e);e+=4;for(var h={glyph1:[],rval:[]},p=0;p<o;p++){c.readUint(r,e),e+=4;var v=c.readUshort(r,e);e+=2,c.readUshort(r,e),e+=2;var g=v>>>8;if((g&=15)!=0)throw"unknown kern table format: "+g;e=t.kern.readFormat0(r,e,h)}return h},t.kern.readFormat0=function(r,e,a){var s=t._bin,c=-1,o=s.readUshort(r,e);e+=2,s.readUshort(r,e),e+=2,s.readUshort(r,e),e+=2,s.readUshort(r,e),e+=2;for(var h=0;h<o;h++){var p=s.readUshort(r,e);e+=2;var v=s.readUshort(r,e);e+=2;var g=s.readShort(r,e);e+=2,p!=c&&(a.glyph1.push(p),a.rval.push({glyph2:[],vals:[]}));var _=a.rval[a.rval.length-1];_.glyph2.push(v),_.vals.push(g),c=p}return e},t.loca={},t.loca.parse=function(r,e,a,s){var c=t._bin,o=[],h=s.head.indexToLocFormat,p=s.maxp.numGlyphs+1;if(h==0)for(var v=0;v<p;v++)o.push(c.readUshort(r,e+(v<<1))<<1);if(h==1)for(v=0;v<p;v++)o.push(c.readUint(r,e+(v<<2)));return o},t.maxp={},t.maxp.parse=function(r,e,a){var s=t._bin,c={},o=s.readUint(r,e);return e+=4,c.numGlyphs=s.readUshort(r,e),e+=2,o==65536&&(c.maxPoints=s.readUshort(r,e),e+=2,c.maxContours=s.readUshort(r,e),e+=2,c.maxCompositePoints=s.readUshort(r,e),e+=2,c.maxCompositeContours=s.readUshort(r,e),e+=2,c.maxZones=s.readUshort(r,e),e+=2,c.maxTwilightPoints=s.readUshort(r,e),e+=2,c.maxStorage=s.readUshort(r,e),e+=2,c.maxFunctionDefs=s.readUshort(r,e),e+=2,c.maxInstructionDefs=s.readUshort(r,e),e+=2,c.maxStackElements=s.readUshort(r,e),e+=2,c.maxSizeOfInstructions=s.readUshort(r,e),e+=2,c.maxComponentElements=s.readUshort(r,e),e+=2,c.maxComponentDepth=s.readUshort(r,e),e+=2),c},t.name={},t.name.parse=function(r,e,a){var s=t._bin,c={};s.readUshort(r,e),e+=2;var o=s.readUshort(r,e);e+=2,s.readUshort(r,e);for(var h,p=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],v=e+=2,g=0;g<o;g++){var _=s.readUshort(r,e);e+=2;var b=s.readUshort(r,e);e+=2;var w=s.readUshort(r,e);e+=2;var x=s.readUshort(r,e);e+=2;var k=s.readUshort(r,e);e+=2;var C=s.readUshort(r,e);e+=2;var y,E=p[x],P=v+12*o+C;if(_==0)y=s.readUnicode(r,P,k/2);else if(_==3&&b==0)y=s.readUnicode(r,P,k/2);else if(b==0)y=s.readASCII(r,P,k);else if(b==1)y=s.readUnicode(r,P,k/2);else if(b==3)y=s.readUnicode(r,P,k/2);else{if(_!=1)throw"unknown encoding "+b+", platformID: "+_;y=s.readASCII(r,P,k),console.debug("reading unknown MAC encoding "+b+" as ASCII")}var D="p"+_+","+w.toString(16);c[D]??(c[D]={}),c[D][E!==void 0?E:x]=y,c[D]._lang=w}for(var U in c)if(c[U].postScriptName!=null&&c[U]._lang==1033)return c[U];for(var U in c)if(c[U].postScriptName!=null&&c[U]._lang==0)return c[U];for(var U in c)if(c[U].postScriptName!=null&&c[U]._lang==3084)return c[U];for(var U in c)if(c[U].postScriptName!=null)return c[U];for(var U in c){h=U;break}return console.debug("returning name table with languageID "+c[h]._lang),c[h]},t["OS/2"]={},t["OS/2"].parse=function(r,e,a){var s=t._bin.readUshort(r,e);e+=2;var c={};if(s==0)t["OS/2"].version0(r,e,c);else if(s==1)t["OS/2"].version1(r,e,c);else if(s==2||s==3||s==4)t["OS/2"].version2(r,e,c);else{if(s!=5)throw"unknown OS/2 table version: "+s;t["OS/2"].version5(r,e,c)}return c},t["OS/2"].version0=function(r,e,a){var s=t._bin;return a.xAvgCharWidth=s.readShort(r,e),e+=2,a.usWeightClass=s.readUshort(r,e),e+=2,a.usWidthClass=s.readUshort(r,e),e+=2,a.fsType=s.readUshort(r,e),e+=2,a.ySubscriptXSize=s.readShort(r,e),e+=2,a.ySubscriptYSize=s.readShort(r,e),e+=2,a.ySubscriptXOffset=s.readShort(r,e),e+=2,a.ySubscriptYOffset=s.readShort(r,e),e+=2,a.ySuperscriptXSize=s.readShort(r,e),e+=2,a.ySuperscriptYSize=s.readShort(r,e),e+=2,a.ySuperscriptXOffset=s.readShort(r,e),e+=2,a.ySuperscriptYOffset=s.readShort(r,e),e+=2,a.yStrikeoutSize=s.readShort(r,e),e+=2,a.yStrikeoutPosition=s.readShort(r,e),e+=2,a.sFamilyClass=s.readShort(r,e),e+=2,a.panose=s.readBytes(r,e,10),e+=10,a.ulUnicodeRange1=s.readUint(r,e),e+=4,a.ulUnicodeRange2=s.readUint(r,e),e+=4,a.ulUnicodeRange3=s.readUint(r,e),e+=4,a.ulUnicodeRange4=s.readUint(r,e),e+=4,a.achVendID=[s.readInt8(r,e),s.readInt8(r,e+1),s.readInt8(r,e+2),s.readInt8(r,e+3)],e+=4,a.fsSelection=s.readUshort(r,e),e+=2,a.usFirstCharIndex=s.readUshort(r,e),e+=2,a.usLastCharIndex=s.readUshort(r,e),e+=2,a.sTypoAscender=s.readShort(r,e),e+=2,a.sTypoDescender=s.readShort(r,e),e+=2,a.sTypoLineGap=s.readShort(r,e),e+=2,a.usWinAscent=s.readUshort(r,e),e+=2,a.usWinDescent=s.readUshort(r,e),e+=2},t["OS/2"].version1=function(r,e,a){var s=t._bin;return e=t["OS/2"].version0(r,e,a),a.ulCodePageRange1=s.readUint(r,e),e+=4,a.ulCodePageRange2=s.readUint(r,e),e+=4},t["OS/2"].version2=function(r,e,a){var s=t._bin;return e=t["OS/2"].version1(r,e,a),a.sxHeight=s.readShort(r,e),e+=2,a.sCapHeight=s.readShort(r,e),e+=2,a.usDefault=s.readUshort(r,e),e+=2,a.usBreak=s.readUshort(r,e),e+=2,a.usMaxContext=s.readUshort(r,e),e+=2},t["OS/2"].version5=function(r,e,a){var s=t._bin;return e=t["OS/2"].version2(r,e,a),a.usLowerOpticalPointSize=s.readUshort(r,e),e+=2,a.usUpperOpticalPointSize=s.readUshort(r,e),e+=2},t.post={},t.post.parse=function(r,e,a){var s=t._bin,c={};return c.version=s.readFixed(r,e),e+=4,c.italicAngle=s.readFixed(r,e),e+=4,c.underlinePosition=s.readShort(r,e),e+=2,c.underlineThickness=s.readShort(r,e),e+=2,c},t??={},t.U??(t.U={}),t.U.codeToGlyph=function(r,e){var a=r.cmap,s=-1;if(a.p0e4!=null?s=a.p0e4:a.p3e1!=null?s=a.p3e1:a.p1e0!=null?s=a.p1e0:a.p0e3!=null&&(s=a.p0e3),s==-1)throw"no familiar platform and encoding!";var c=a.tables[s];if(c.format==0)return e>=c.map.length?0:c.map[e];if(c.format==4){for(var o=-1,h=0;h<c.endCount.length;h++)if(e<=c.endCount[h]){o=h;break}return o==-1||c.startCount[o]>e?0:65535&(c.idRangeOffset[o]!=0?c.glyphIdArray[e-c.startCount[o]+(c.idRangeOffset[o]>>1)-(c.idRangeOffset.length-o)]:e+c.idDelta[o])}if(c.format==12){if(e>c.groups[c.groups.length-1][1])return 0;for(h=0;h<c.groups.length;h++){var p=c.groups[h];if(p[0]<=e&&e<=p[1])return p[2]+(e-p[0])}return 0}throw"unknown cmap table format "+c.format},t.U.glyphToPath=function(r,e){var a={cmds:[],crds:[]};if(r.SVG&&r.SVG.entries[e]){var s=r.SVG.entries[e];return s==null?a:(typeof s=="string"&&(s=t.SVG.toPath(s),r.SVG.entries[e]=s),s)}if(r.CFF){var c={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:r.CFF.Private?r.CFF.Private.defaultWidthX:0,open:!1},o=r.CFF,h=r.CFF.Private;if(o.ROS){for(var p=0;o.FDSelect[p+2]<=e;)p+=2;h=o.FDArray[o.FDSelect[p+1]].Private}t.U._drawCFF(r.CFF.CharStrings[e],c,o,h,a)}else r.glyf&&t.U._drawGlyf(e,r,a);return a},t.U._drawGlyf=function(r,e,a){var s=e.glyf[r];s??=e.glyf[r]=t.glyf._parseGlyf(e,r),s!=null&&(s.noc>-1?t.U._simpleGlyph(s,a):t.U._compoGlyph(s,e,a))},t.U._simpleGlyph=function(r,e){for(var a=0;a<r.noc;a++){for(var s=a==0?0:r.endPts[a-1]+1,c=r.endPts[a],o=s;o<=c;o++){var h=o==s?c:o-1,p=o==c?s:o+1,v=1&r.flags[o],g=1&r.flags[h],_=1&r.flags[p],b=r.xs[o],w=r.ys[o];if(o==s)if(v){if(!g){t.U.P.moveTo(e,b,w);continue}t.U.P.moveTo(e,r.xs[h],r.ys[h])}else g?t.U.P.moveTo(e,r.xs[h],r.ys[h]):t.U.P.moveTo(e,(r.xs[h]+b)/2,(r.ys[h]+w)/2);v?g&&t.U.P.lineTo(e,b,w):_?t.U.P.qcurveTo(e,b,w,r.xs[p],r.ys[p]):t.U.P.qcurveTo(e,b,w,(b+r.xs[p])/2,(w+r.ys[p])/2)}t.U.P.closePath(e)}},t.U._compoGlyph=function(r,e,a){for(var s=0;s<r.parts.length;s++){var c={cmds:[],crds:[]},o=r.parts[s];t.U._drawGlyf(o.glyphIndex,e,c);for(var h=o.m,p=0;p<c.crds.length;p+=2){var v=c.crds[p],g=c.crds[p+1];a.crds.push(v*h.a+g*h.b+h.tx),a.crds.push(v*h.c+g*h.d+h.ty)}for(p=0;p<c.cmds.length;p++)a.cmds.push(c.cmds[p])}},t.U._getGlyphClass=function(r,e){var a=t._lctf.getInterval(e,r);return a==-1?0:e[a+2]},t.U._applySubs=function(r,e,a,s){for(var c=r.length-e-1,o=0;o<a.tabs.length;o++)if(a.tabs[o]!=null){var h,p=a.tabs[o];if(!p.coverage||(h=t._lctf.coverageIndex(p.coverage,r[e]))!=-1){if(a.ltype==1)r[e],p.fmt==1?r[e]=r[e]+p.delta:r[e]=p.newg[h];else if(a.ltype==4)for(var v=p.vals[h],g=0;g<v.length;g++){var _=v[g],b=_.chain.length;if(!(b>c)){for(var w=!0,x=0,k=0;k<b;k++){for(;r[e+x+(1+k)]==-1;)x++;_.chain[k]!=r[e+x+(1+k)]&&(w=!1)}if(w){for(r[e]=_.nglyph,k=0;k<b+x;k++)r[e+k+1]=-1;break}}}else if(a.ltype==5&&p.fmt==2)for(var C=t._lctf.getInterval(p.cDef,r[e]),y=p.cDef[C+2],E=p.scset[y],P=0;P<E.length;P++){var D=E[P],U=D.input;if(!(U.length>c)){for(w=!0,k=0;k<U.length;k++){var A=t._lctf.getInterval(p.cDef,r[e+1+k]);if(C==-1&&p.cDef[A+2]!=U[k]){w=!1;break}}if(w){var L=D.substLookupRecords;for(g=0;g<L.length;g+=2)L[g],L[g+1]}}}else if(a.ltype==6&&p.fmt==3){if(!t.U._glsCovered(r,p.backCvg,e-p.backCvg.length)||!t.U._glsCovered(r,p.inptCvg,e)||!t.U._glsCovered(r,p.ahedCvg,e+p.inptCvg.length))continue;var Y=p.lookupRec;for(P=0;P<Y.length;P+=2){C=Y[P];var M=s[Y[P+1]];t.U._applySubs(r,e+C,M,s)}}}}},t.U._glsCovered=function(r,e,a){for(var s=0;s<e.length;s++)if(t._lctf.coverageIndex(e[s],r[a+s])==-1)return!1;return!0},t.U.glyphsToPath=function(r,e,a){for(var s={cmds:[],crds:[]},c=0,o=0;o<e.length;o++){var h=e[o];if(h!=-1){for(var p=o<e.length-1&&e[o+1]!=-1?e[o+1]:0,v=t.U.glyphToPath(r,h),g=0;g<v.crds.length;g+=2)s.crds.push(v.crds[g]+c),s.crds.push(v.crds[g+1]);for(a&&s.cmds.push(a),g=0;g<v.cmds.length;g++)s.cmds.push(v.cmds[g]);a&&s.cmds.push("X"),c+=r.hmtx.aWidth[h],o<e.length-1&&(c+=t.U.getPairAdjustment(r,h,p))}}return s},t.U.P={},t.U.P.moveTo=function(r,e,a){r.cmds.push("M"),r.crds.push(e,a)},t.U.P.lineTo=function(r,e,a){r.cmds.push("L"),r.crds.push(e,a)},t.U.P.curveTo=function(r,e,a,s,c,o,h){r.cmds.push("C"),r.crds.push(e,a,s,c,o,h)},t.U.P.qcurveTo=function(r,e,a,s,c){r.cmds.push("Q"),r.crds.push(e,a,s,c)},t.U.P.closePath=function(r){r.cmds.push("Z")},t.U._drawCFF=function(r,e,a,s,c){for(var o=e.stack,h=e.nStems,p=e.haveWidth,v=e.width,g=e.open,_=0,b=e.x,w=e.y,x=0,k=0,C=0,y=0,E=0,P=0,D=0,U=0,A=0,L=0,Y={val:0,size:0};_<r.length;){t.CFF.getCharString(r,_,Y);var M=Y.val;if(_+=Y.size,M=="o1"||M=="o18")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0;else if(M=="o3"||M=="o23")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0;else if(M=="o4")o.length>1&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),g&&t.U.P.closePath(c),w+=o.pop(),t.U.P.moveTo(c,b,w),g=!0;else if(M=="o5")for(;o.length>0;)b+=o.shift(),w+=o.shift(),t.U.P.lineTo(c,b,w);else if(M=="o6"||M=="o7")for(var O=o.length,T=M=="o6",R=0;R<O;R++){var I=o.shift();T?b+=I:w+=I,T=!T,t.U.P.lineTo(c,b,w)}else if(M=="o8"||M=="o24"){O=o.length;for(var Q=0;Q+6<=O;)x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),b=C+o.shift(),w=y+o.shift(),t.U.P.curveTo(c,x,k,C,y,b,w),Q+=6;M=="o24"&&(b+=o.shift(),w+=o.shift(),t.U.P.lineTo(c,b,w))}else{if(M=="o11")break;if(M=="o1234"||M=="o1235"||M=="o1236"||M=="o1237")M=="o1234"&&(k=w,C=(x=b+o.shift())+o.shift(),L=y=k+o.shift(),P=y,U=w,b=(D=(E=(A=C+o.shift())+o.shift())+o.shift())+o.shift(),t.U.P.curveTo(c,x,k,C,y,A,L),t.U.P.curveTo(c,E,P,D,U,b,w)),M=="o1235"&&(x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),A=C+o.shift(),L=y+o.shift(),E=A+o.shift(),P=L+o.shift(),D=E+o.shift(),U=P+o.shift(),b=D+o.shift(),w=U+o.shift(),o.shift(),t.U.P.curveTo(c,x,k,C,y,A,L),t.U.P.curveTo(c,E,P,D,U,b,w)),M=="o1236"&&(x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),L=y=k+o.shift(),P=y,D=(E=(A=C+o.shift())+o.shift())+o.shift(),U=P+o.shift(),b=D+o.shift(),t.U.P.curveTo(c,x,k,C,y,A,L),t.U.P.curveTo(c,E,P,D,U,b,w)),M=="o1237"&&(x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),A=C+o.shift(),L=y+o.shift(),E=A+o.shift(),P=L+o.shift(),D=E+o.shift(),U=P+o.shift(),Math.abs(D-b)>Math.abs(U-w)?b=D+o.shift():w=U+o.shift(),t.U.P.curveTo(c,x,k,C,y,A,L),t.U.P.curveTo(c,E,P,D,U,b,w));else if(M=="o14"){if(o.length>0&&!p&&(v=o.shift()+a.nominalWidthX,p=!0),o.length==4){var H=o.shift(),j=o.shift(),F=o.shift(),V=o.shift(),G=t.CFF.glyphBySE(a,F),B=t.CFF.glyphBySE(a,V);t.U._drawCFF(a.CharStrings[G],e,a,s,c),e.x=H,e.y=j,t.U._drawCFF(a.CharStrings[B],e,a,s,c)}g&&(t.U.P.closePath(c),g=!1)}else if(M=="o19"||M=="o20")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0,_+=h+7>>3;else if(M=="o21")o.length>2&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),w+=o.pop(),b+=o.pop(),g&&t.U.P.closePath(c),t.U.P.moveTo(c,b,w),g=!0;else if(M=="o22")o.length>1&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),b+=o.pop(),g&&t.U.P.closePath(c),t.U.P.moveTo(c,b,w),g=!0;else if(M=="o25"){for(;o.length>6;)b+=o.shift(),w+=o.shift(),t.U.P.lineTo(c,b,w);x=b+o.shift(),k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),b=C+o.shift(),w=y+o.shift(),t.U.P.curveTo(c,x,k,C,y,b,w)}else if(M=="o26")for(o.length%2&&(b+=o.shift());o.length>0;)x=b,k=w+o.shift(),b=C=x+o.shift(),w=(y=k+o.shift())+o.shift(),t.U.P.curveTo(c,x,k,C,y,b,w);else if(M=="o27")for(o.length%2&&(w+=o.shift());o.length>0;)k=w,C=(x=b+o.shift())+o.shift(),y=k+o.shift(),b=C+o.shift(),w=y,t.U.P.curveTo(c,x,k,C,y,b,w);else if(M=="o10"||M=="o29"){var N=M=="o10"?s:a;if(o.length==0)console.debug("error: empty stack");else{var K=o.pop(),W=N.Subrs[K+N.Bias];e.x=b,e.y=w,e.nStems=h,e.haveWidth=p,e.width=v,e.open=g,t.U._drawCFF(W,e,a,s,c),b=e.x,w=e.y,h=e.nStems,p=e.haveWidth,v=e.width,g=e.open}}else if(M=="o30"||M=="o31"){var q=o.length,ee=(Q=0,M=="o31");for(Q+=q-(O=-3&q);Q<O;)ee?(k=w,C=(x=b+o.shift())+o.shift(),w=(y=k+o.shift())+o.shift(),O-Q==5?(b=C+o.shift(),Q++):b=C,ee=!1):(x=b,k=w+o.shift(),C=x+o.shift(),y=k+o.shift(),b=C+o.shift(),O-Q==5?(w=y+o.shift(),Q++):w=y,ee=!0),t.U.P.curveTo(c,x,k,C,y,b,w),Q+=4}else{if((M+"").charAt(0)=="o")throw console.debug("Unknown operation: "+M,r),M;o.push(M)}}}e.x=b,e.y=w,e.nStems=h,e.haveWidth=p,e.width=v,e.open=g};var d=t,m={Typr:d};return i.Typr=d,i.default=m,Object.defineProperty(i,"__esModule",{value:!0}),i})({}).Typr}function tv(){return(function(i){var t=Uint8Array,d=Uint16Array,m=Uint32Array,r=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),e=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),s=function(M,O){for(var T=new d(31),R=0;R<31;++R)T[R]=O+=1<<M[R-1];var I=new m(T[30]);for(R=1;R<30;++R)for(var Q=T[R];Q<T[R+1];++Q)I[Q]=Q-T[R]<<5|R;return[T,I]},c=s(r,2),o=c[0],h=c[1];o[28]=258,h[258]=28;for(var p=s(e,0)[0],v=new d(32768),g=0;g<32768;++g){var _=(43690&g)>>>1|(21845&g)<<1;_=(61680&(_=(52428&_)>>>2|(13107&_)<<2))>>>4|(3855&_)<<4,v[g]=((65280&_)>>>8|(255&_)<<8)>>>1}var b=function(M,O,T){for(var R=M.length,I=0,Q=new d(O);I<R;++I)++Q[M[I]-1];var H,j=new d(O);for(I=0;I<O;++I)j[I]=j[I-1]+Q[I-1]<<1;if(T){H=new d(1<<O);var F=15-O;for(I=0;I<R;++I)if(M[I])for(var V=I<<4|M[I],G=O-M[I],B=j[M[I]-1]++<<G,N=B|(1<<G)-1;B<=N;++B)H[v[B]>>>F]=V}else for(H=new d(R),I=0;I<R;++I)M[I]&&(H[I]=v[j[M[I]-1]++]>>>15-M[I]);return H},w=new t(288);for(g=0;g<144;++g)w[g]=8;for(g=144;g<256;++g)w[g]=9;for(g=256;g<280;++g)w[g]=7;for(g=280;g<288;++g)w[g]=8;var x=new t(32);for(g=0;g<32;++g)x[g]=5;var k=b(w,9,1),C=b(x,5,1),y=function(M){for(var O=M[0],T=1;T<M.length;++T)M[T]>O&&(O=M[T]);return O},E=function(M,O,T){var R=O/8|0;return(M[R]|M[R+1]<<8)>>(7&O)&T},P=function(M,O){var T=O/8|0;return(M[T]|M[T+1]<<8|M[T+2]<<16)>>(7&O)},D=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],U=function(M,O,T){var R=new Error(O||D[M]);if(R.code=M,Error.captureStackTrace&&Error.captureStackTrace(R,U),!T)throw R;return R},A=function(M,O,T){var R=M.length;if(!R||T&&!T.l&&R<5)return O||new t(0);var I=!O||T,Q=!T||T.i;T||(T={}),O||(O=new t(3*R));var H,j=function(ge){var Me=O.length;if(ge>Me){var ke=new t(Math.max(2*Me,ge));ke.set(O),O=ke}},F=T.f||0,V=T.p||0,G=T.b||0,B=T.l,N=T.d,K=T.m,W=T.n,q=8*R;do{if(!B){T.f=F=E(M,V,1);var ee=E(M,V+1,3);if(V+=3,!ee){var ce=M[(ne=((H=V)/8|0)+(7&H&&1)+4)-4]|M[ne-3]<<8,oe=ne+ce;if(oe>R){Q&&U(0);break}I&&j(G+ce),O.set(M.subarray(ne,oe),G),T.b=G+=ce,T.p=V=8*oe;continue}if(ee==1)B=k,N=C,K=9,W=5;else if(ee==2){var Z=E(M,V,31)+257,ve=E(M,V+10,15)+4,_e=Z+E(M,V+5,31)+1;V+=14;for(var ae=new t(_e),he=new t(19),le=0;le<ve;++le)he[a[le]]=E(M,V+3*le,7);V+=3*ve;var re=y(he),fe=(1<<re)-1,ye=b(he,re,1);for(le=0;le<_e;){var ne,Ue=ye[E(M,V,fe)];if(V+=15&Ue,(ne=Ue>>>4)<16)ae[le++]=ne;else{var pe=0,me=0;for(ne==16?(me=3+E(M,V,3),V+=2,pe=ae[le-1]):ne==17?(me=3+E(M,V,7),V+=3):ne==18&&(me=11+E(M,V,127),V+=7);me--;)ae[le++]=pe}}var be=ae.subarray(0,Z),xe=ae.subarray(Z);K=y(be),W=y(xe),B=b(be,K,1),N=b(xe,W,1)}else U(1);if(V>q){Q&&U(0);break}}I&&j(G+131072);for(var qe=(1<<K)-1,se=(1<<W)-1,Se=V;;Se=V){var Ce=(pe=B[P(M,V)&qe])>>>4;if((V+=15&pe)>q){Q&&U(0);break}if(pe||U(2),Ce<256)O[G++]=Ce;else{if(Ce==256){Se=V,B=null;break}var je=Ce-254;if(Ce>264){var Be=r[le=Ce-257];je=E(M,V,(1<<Be)-1)+o[le],V+=Be}var We=N[P(M,V)&se],we=We>>>4;if(We||U(3),V+=15&We,xe=p[we],we>3&&(Be=e[we],xe+=P(M,V)&(1<<Be)-1,V+=Be),V>q){Q&&U(0);break}I&&j(G+131072);for(var de=G+je;G<de;G+=4)O[G]=O[G-xe],O[G+1]=O[G+1-xe],O[G+2]=O[G+2-xe],O[G+3]=O[G+3-xe];G=de}}T.l=B,T.p=Se,T.b=G,B&&(F=1,T.m=K,T.d=N,T.n=W)}while(!F);return G==O.length?O:(function(ge,Me,ke){(Me==null||Me<0)&&(Me=0),(ke==null||ke>ge.length)&&(ke=ge.length);var Fe=new(ge instanceof d?d:ge instanceof m?m:t)(ke-Me);return Fe.set(ge.subarray(Me,ke)),Fe})(O,0,G)},L=new t(0),Y=typeof TextDecoder<"u"&&new TextDecoder;try{Y.decode(L,{stream:!0})}catch{}return i.convert_streams=function(M){var O=new DataView(M),T=0;function R(){var Z=O.getUint16(T);return T+=2,Z}function I(){var Z=O.getUint32(T);return T+=4,Z}function Q(Z){ce.setUint16(oe,Z),oe+=2}function H(Z){ce.setUint32(oe,Z),oe+=4}for(var j={signature:I(),flavor:I(),length:I(),numTables:R(),reserved:R(),totalSfntSize:I(),majorVersion:R(),minorVersion:R(),metaOffset:I(),metaLength:I(),metaOrigLength:I(),privOffset:I(),privLength:I()},F=0;Math.pow(2,F)<=j.numTables;)F++;F--;for(var V=16*Math.pow(2,F),G=16*j.numTables-V,B=12,N=[],K=0;K<j.numTables;K++)N.push({tag:I(),offset:I(),compLength:I(),origLength:I(),origChecksum:I()}),B+=16;var W,q=new Uint8Array(12+16*N.length+N.reduce((function(Z,ve){return Z+ve.origLength+4}),0)),ee=q.buffer,ce=new DataView(ee),oe=0;return H(j.flavor),Q(j.numTables),Q(V),Q(F),Q(G),N.forEach((function(Z){H(Z.tag),H(Z.origChecksum),H(B),H(Z.origLength),Z.outOffset=B,(B+=Z.origLength)%4!=0&&(B+=4-B%4)})),N.forEach((function(Z){var ve,_e=M.slice(Z.offset,Z.offset+Z.compLength);if(Z.compLength!=Z.origLength){var ae=new Uint8Array(Z.origLength);ve=new Uint8Array(_e,2),A(ve,ae)}else ae=new Uint8Array(_e);q.set(ae,Z.outOffset);var he=0;(B=Z.outOffset+Z.origLength)%4!=0&&(he=4-B%4),q.set(new Uint8Array(he).buffer,Z.outOffset+Z.origLength),W=B+he})),ee.slice(0,W)},Object.defineProperty(i,"__esModule",{value:!0}),i})({}).convert_streams}function rv(i,t){const d={M:2,L:2,Q:4,C:6,Z:0},m={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},r=1,e=2,a=4,s=8,c=16,o=32;let h;function p(D){if(!h){const U={R:e,L:r,D:a,C:c,U:o,T:s};h=new Map;for(let A in m){let L=0;m[A].split(",").forEach(Y=>{let[M,O]=Y.split("+");M=parseInt(M,36),O=O?parseInt(O,36):0,h.set(L+=M,U[A]);for(let T=O;T--;)h.set(++L,U[A])})}}return h.get(D)||o}const v=1,g=2,_=3,b=4,w=[null,"isol","init","fina","medi"];function x(D){const U=new Uint8Array(D.length);let A=o,L=v,Y=-1;for(let M=0;M<D.length;M++){const O=D.codePointAt(M);let T=p(O)|0,R=v;T&s||(A&21?T&22?(R=_,(L===v||L===_)&&U[Y]++):T&33&&(L===g||L===b)&&U[Y]--:A&34&&(L===g||L===b)&&U[Y]--,L=U[M]=R,A=T,Y=M,O>65535&&M++)}return U}function k(D,U){const A=[];for(let Y=0;Y<U.length;Y++){const M=U.codePointAt(Y);M>65535&&Y++,A.push(i.U.codeToGlyph(D,M))}const L=D.GSUB;if(L){const{lookupList:Y,featureList:M}=L;let O;const T=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,R=[];M.forEach(I=>{if(T.test(I.tag))for(let Q=0;Q<I.tab.length;Q++){if(R[I.tab[Q]])continue;R[I.tab[Q]]=!0;const H=Y[I.tab[Q]],j=/^(isol|init|fina|medi)$/.test(I.tag);j&&!O&&(O=x(U));for(let F=0;F<A.length;F++)(!O||!j||w[O[F]]===I.tag)&&i.U._applySubs(A,F,H,Y)}})}return A}function C(D,U){const A=new Int16Array(U.length*3);let L=0;for(;L<U.length;L++){const T=U[L];if(T===-1)continue;A[L*3+2]=D.hmtx.aWidth[T];const R=D.GPOS;if(R){const I=R.lookupList;for(let Q=0;Q<I.length;Q++){const H=I[Q];for(let j=0;j<H.tabs.length;j++){const F=H.tabs[j];if(H.ltype===1){if(i._lctf.coverageIndex(F.coverage,T)!==-1&&F.pos){O(F.pos,L);break}}else if(H.ltype===2){let V=null,G=Y();if(G!==-1){const B=i._lctf.coverageIndex(F.coverage,U[G]);if(B!==-1){if(F.fmt===1){const N=F.pairsets[B];for(let K=0;K<N.length;K++)N[K].gid2===T&&(V=N[K])}else if(F.fmt===2){const N=i.U._getGlyphClass(U[G],F.classDef1),K=i.U._getGlyphClass(T,F.classDef2);V=F.matrix[N][K]}if(V){V.val1&&O(V.val1,G),V.val2&&O(V.val2,L);break}}}}else if(H.ltype===4){const V=i._lctf.coverageIndex(F.markCoverage,T);if(V!==-1){const G=Y(M),B=G===-1?-1:i._lctf.coverageIndex(F.baseCoverage,U[G]);if(B!==-1){const N=F.markArray[V],K=F.baseArray[B][N.markClass];A[L*3]=K.x-N.x+A[G*3]-A[G*3+2],A[L*3+1]=K.y-N.y+A[G*3+1];break}}}else if(H.ltype===6){const V=i._lctf.coverageIndex(F.mark1Coverage,T);if(V!==-1){const G=Y();if(G!==-1){const B=U[G];if(y(D,B)===3){const N=i._lctf.coverageIndex(F.mark2Coverage,B);if(N!==-1){const K=F.mark1Array[V],W=F.mark2Array[N][K.markClass];A[L*3]=W.x-K.x+A[G*3]-A[G*3+2],A[L*3+1]=W.y-K.y+A[G*3+1];break}}}}}}}}else if(D.kern&&!D.cff){const I=Y();if(I!==-1){const Q=D.kern.glyph1.indexOf(U[I]);if(Q!==-1){const H=D.kern.rval[Q].glyph2.indexOf(T);H!==-1&&(A[I*3+2]+=D.kern.rval[Q].vals[H])}}}}return A;function Y(T){for(let R=L-1;R>=0;R--)if(U[R]!==-1&&(!T||T(U[R])))return R;return-1}function M(T){return y(D,T)===1}function O(T,R){for(let I=0;I<3;I++)A[R*3+I]+=T[I]||0}}function y(D,U){const A=D.GDEF&&D.GDEF.glyphClassDef;return A?i.U._getGlyphClass(U,A):0}function E(...D){for(let U=0;U<D.length;U++)if(typeof D[U]=="number")return D[U]}function P(D){const U=Object.create(null),A=D["OS/2"],L=D.hhea,Y=D.head.unitsPerEm,M=E(A&&A.sTypoAscender,L&&L.ascender,Y),O={unitsPerEm:Y,ascender:M,descender:E(A&&A.sTypoDescender,L&&L.descender,0),capHeight:E(A&&A.sCapHeight,M),xHeight:E(A&&A.sxHeight,M),lineGap:E(A&&A.sTypoLineGap,L&&L.lineGap),supportsCodePoint(T){return i.U.codeToGlyph(D,T)>0},forEachGlyph(T,R,I,Q){let H=0;const j=1/O.unitsPerEm*R,F=k(D,T);let V=0;const G=C(D,F);return F.forEach((B,N)=>{if(B!==-1){let K=U[B];if(!K){const{cmds:W,crds:q}=i.U.glyphToPath(D,B);let ee="",ce=0;for(let ae=0,he=W.length;ae<he;ae++){const le=d[W[ae]];ee+=W[ae];for(let re=1;re<=le;re++)ee+=(re>1?",":"")+q[ce++]}let oe,Z,ve,_e;if(q.length){oe=Z=1/0,ve=_e=-1/0;for(let ae=0,he=q.length;ae<he;ae+=2){let le=q[ae],re=q[ae+1];le<oe&&(oe=le),re<Z&&(Z=re),le>ve&&(ve=le),re>_e&&(_e=re)}}else oe=ve=Z=_e=0;K=U[B]={index:B,advanceWidth:D.hmtx.aWidth[B],xMin:oe,yMin:Z,xMax:ve,yMax:_e,path:ee}}Q.call(null,K,H+G[N*3]*j,G[N*3+1]*j,V),H+=G[N*3+2]*j,I&&(H+=I*R)}V+=T.codePointAt(V)>65535?2:1}),H}};return O}return function(U){const A=new Uint8Array(U,0,4),L=i._bin.readASCII(A,0,4);if(L==="wOFF")U=t(U);else if(L==="wOF2")throw new Error("woff2 fonts not supported");return P(i.parse(U)[0])}}var nv=Wn({name:"Typr Font Parser",dependencies:[ev,tv,rv],init(i,t,d){return d(i(),t())}});function iv(){return(function(i){var t=function(){this.buckets=new Map};t.prototype.add=function(C){var y=C>>5;this.buckets.set(y,(this.buckets.get(y)||0)|1<<(31&C))},t.prototype.has=function(C){var y=this.buckets.get(C>>5);return y!==void 0&&(y&1<<(31&C))!=0},t.prototype.serialize=function(){var C=[];return this.buckets.forEach((function(y,E){C.push((+E).toString(36)+":"+y.toString(36))})),C.join(",")},t.prototype.deserialize=function(C){var y=this;this.buckets.clear(),C.split(",").forEach((function(E){var P=E.split(":");y.buckets.set(parseInt(P[0],36),parseInt(P[1],36))}))};var d=Math.pow(2,8),m=d-1,r=~m;function e(C){var y=(function(P){return P&r})(C).toString(16),E=(function(P){return(P&r)+d-1})(C).toString(16);return"codepoint-index/plane"+(C>>16)+"/"+y+"-"+E+".json"}function a(C,y){var E=C&m,P=y.codePointAt(E/6|0);return((P=(P||48)-48)&1<<E%6)!=0}function s(C,y){var E;(E=C,E.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(P){return P.split("-").map((function(D){return parseInt(D.trim(),16)}))}))).forEach((function(P){var D=P[0],U=P[1];U===void 0&&(U=D),y(D,U)}))}function c(C,y){s(C,(function(E,P){for(var D=E;D<=P;D++)y(D)}))}var o={},h={},p=new WeakMap,v="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function g(C){var y=p.get(C);return y||(y=new t,c(C.ranges,(function(E){return y.add(E)})),p.set(C,y)),y}var _,b=new Map;function w(C,y,E){return C[y]?y:C[E]?E:(function(P){for(var D in P)return D})(C)}function x(C,y){var E=y;if(!C.includes(E)){E=1/0;for(var P=0;P<C.length;P++)Math.abs(C[P]-y)<Math.abs(E-y)&&(E=C[P])}return E}function k(C){return _||(_=new Set,c("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(y){_.add(y)}))),_.has(C)}return i.CodePointSet=t,i.clearCache=function(){o={},h={}},i.getFontsForString=function(C,y){y===void 0&&(y={});var E,P=y.lang;P===void 0&&(P=/\p{Script=Hangul}/u.test(E=C)?"ko":/\p{Script=Hiragana}|\p{Script=Katakana}/u.test(E)?"ja":"en");var D=y.category;D===void 0&&(D="sans-serif");var U=y.style;U===void 0&&(U="normal");var A=y.weight;A===void 0&&(A=400);var L=(y.dataUrl||v).replace(/\/$/g,""),Y=new Map,M=new Uint8Array(C.length),O={},T={},R=new Array(C.length),I=new Map,Q=!1;function H(V){var G=b.get(V);return G||(G=fetch(L+"/"+V).then((function(B){if(!B.ok)throw new Error(B.statusText);return B.json().then((function(N){if(!Array.isArray(N)||N[0]!==1)throw new Error("Incorrect schema version; need 1, got "+N[0]);return N[1]}))})).catch((function(B){if(L!==v)return Q||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+L+'", trying default CDN. '+B.message),Q=!0),L=v,b.delete(V),H(V);throw B})),b.set(V,G)),G}for(var j=function(V){var G=C.codePointAt(V),B=e(G);R[V]=B,o[B]||I.has(B)||I.set(B,H(B).then((function(N){o[B]=N}))),G>65535&&(V++,F=V)},F=0;F<C.length;F++)j(F);return Promise.all(I.values()).then((function(){I.clear();for(var V=function(B){var N=C.codePointAt(B),K=null,W=o[R[B]],q=void 0;for(var ee in W){var ce=T[ee];if(ce===void 0&&(ce=T[ee]=new RegExp(ee).test(P||"en")),ce){for(var oe in q=ee,W[ee])if(a(N,W[ee][oe])){K=oe;break}break}}if(!K){e:for(var Z in W)if(Z!==q){for(var ve in W[Z])if(a(N,W[Z][ve])){K=ve;break e}}}K||(console.debug("No font coverage for U+"+N.toString(16)),K="latin"),R[B]=K,h[K]||I.has(K)||I.set(K,H("font-meta/"+K+".json").then((function(_e){h[K]=_e}))),N>65535&&(B++,G=B)},G=0;G<C.length;G++)V(G);return Promise.all(I.values())})).then((function(){for(var V,G=null,B=0;B<C.length;B++){var N=C.codePointAt(B);if(G&&(k(N)||g(G).has(N)))M[B]=M[B-1];else{G=h[R[B]];var K=O[G.id];if(!K){var W=G.typeforms,q=w(W,D,"sans-serif"),ee=w(W[q],U,"normal"),ce=x((V=W[q])===null||V===void 0?void 0:V[ee],A);K=O[G.id]=L+"/font-files/"+G.id+"/"+q+"."+ee+"."+ce+".woff"}var oe=Y.get(K);oe??(oe=Y.size,Y.set(K,oe)),M[B]=oe}N>65535&&(B++,M[B]=M[B-1])}return{fontUrls:Array.from(Y.keys()),chars:M}}))},Object.defineProperty(i,"__esModule",{value:!0}),i})({})}function av(i,t){const d=Object.create(null),m=Object.create(null);function r(a,s,c){const o=h=>{const p=h instanceof Error?h.message:String(h);h=new Error(`Failure loading font ${a}: ${p}`),console.error(h),c(h)};try{const h=new XMLHttpRequest;h.open("get",a,!0),h.responseType="arraybuffer",h.onload=function(){if(h.status>=400||h.status===0)o(new Error(`HTTP ${h.status} ${h.statusText}`.trim()));else{let p;try{p=i(h.response),p.src=a}catch(v){o(v);return}s(p)}},h.onerror=()=>o(new Error("Network error")),h.send()}catch(h){o(h)}}function e(a,s,c){let o=d[a];const h={onLoad:s,onError:c};o?s(o):m[a]?m[a].push(h):(m[a]=[h],r(a,p=>{p.src=a,d[a]=p;const v=m[a];delete m[a],v.forEach(g=>g.onLoad(p))},p=>{const v=m[a];delete m[a],v.forEach(g=>g.onError(p))}))}return function(a,s,{lang:c,fonts:o=[],style:h="normal",weight:p="normal",styleRanges:v,unicodeFontsURL:g}={},_){let b=!1;function w(U){b||(b=!0,_&&_(U instanceof Error?U:new Error(""+U)))}const x=new Uint8Array(a.length),k=[];a.length||P();const C=new Map,y=[];if(h!=="italic"&&(h="normal"),typeof p!="number"&&(p=p==="bold"?700:400),o&&!Array.isArray(o)&&(o=[o]),o=o.map(U=>typeof U=="string"?{src:U}:U).filter(U=>!U.lang||U.lang.test(c)).reverse(),o.length){let Y=0;(function M(O=0){for(let T=O,R=a.length;T<R;T++){const I=a.codePointAt(T);if((Y===1&&k[x[T-1]].supportsCodePoint(I)||T>0&&/\s/.test(a[T]))&&!(v&&v[T]&&v[T].font))x[T]=x[T-1],Y===2&&(y[y.length-1][1]=T);else{let Q=!1;if(v&&v[T]&&v[T].font){const H=d[v[T].font];if(!H){e(v[T].font,()=>{M(T)},w);return}if(H.supportsCodePoint(I)){let j=C.get(H);typeof j!="number"&&(j=k.length,k.push(H),C.set(H,j)),x[T]=j,Y=1,Q=!0}}if(!Q)for(let H=x[T],j=o.length;H<=j;H++)if(H===j){const F=Y===2?y[(y.length||1)-1]:y[y.length]=[T,T];F[1]=T,Y=2}else{x[T]=H;const{src:F,unicodeRange:V}=o.find(G=>G.label==="default")||o[0]||{};if(F&&(!V||D(I,V))){const G=d[F];if(!G){e(F,()=>{M(T)},w);return}if(G.supportsCodePoint(I)){let B=C.get(G);typeof B!="number"&&(B=k.length,k.push(G),C.set(G,B)),x[T]=B,Y=1;break}}}}I>65535&&T+1<R&&(x[T+1]=x[T],T++,Y===2&&(y[y.length-1][1]=T))}E()})()}else y.push([0,a.length-1]),E();function E(){if(y.length){const U=y.map(A=>a.substring(A[0],A[1]+1)).join(`
`);t.getFontsForString(U,{lang:c||void 0,style:h,weight:p,dataUrl:g}).then(({fontUrls:A,chars:L})=>{const Y=k.length;let M=0;y.forEach(T=>{for(let R=0,I=T[1]-T[0];R<=I;R++)x[T[0]+R]=L[M++]+Y;M++});let O=0;A.length?A.forEach((T,R)=>{e(T,I=>{k[R+Y]=I,++O===A.length&&P()},w)}):P()},w)}else P()}function P(){b||(b=!0,s({chars:x,fonts:k}))}function D(U,A){for(let L=0;L<A.length;L++){const[Y,M=Y]=A[L];if(Y<=U&&U<=M)return!0}return!1}}}var ov=Wn({name:"FontResolver",dependencies:[av,nv,iv],init(i,t,d){return i(t,d())}});function sv(i,t){const m=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,r="[^\\S\\u00A0]",e=new RegExp(`${r}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function a(b,w){const x=Object.keys(w).map(Number).sort((C,y)=>C-y),k=[];for(const C of b){let y=C.start,E;for(const P of x)if(P<=y)E=w[P];else break;for(const P of x)P>y&&P<=C.end&&(k.push({start:y,end:P-1,fontObj:C.fontObj,fontSize:E}),y=P,E=w[P]);k.push({start:y,end:C.end,fontObj:C.fontObj,fontSize:E})}return k}function s({text:b,lang:w,fonts:x,style:k,weight:C,preResolvedFonts:y,unicodeFontsURL:E,styleRanges:P},D,U){const A=({chars:L,fonts:Y})=>{let M,O;const T=[];for(let R=0;R<L.length;R++)L[R]!==O?(O=L[R],T.push(M={start:R,end:R,fontObj:Y[L[R]]})):M.end=R;D(T)};y?A(y):i(b,A,{lang:w,fonts:x,style:k,weight:C,styleRanges:P,unicodeFontsURL:E},U)}function c({text:b="",font:w,lang:x,sdfGlyphSize:k=64,fontSize:C=400,fontWeight:y=1,fontStyle:E="normal",letterSpacing:P=0,lineHeight:D="normal",maxWidth:U=1/0,direction:A,textAlign:L="left",textIndent:Y=0,whiteSpace:M="normal",overflowWrap:O="normal",anchorX:T=0,anchorY:R=0,metricsOnly:I=!1,unicodeFontsURL:Q,preResolvedFonts:H=null,includeCaretPositions:j=!1,chunkedBoundsSize:F=8192,colorRanges:V=null,styleRanges:G=null,sizeRanges:B=null,valignRanges:N=null},K,W){const q=v(),ee={fontLoad:0,typesetting:0};b.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),b=b.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),C=+C,P=+P,U=+U,D=D||"normal",Y=+Y,s({text:b,lang:x,style:E,weight:y,fonts:typeof w=="string"?[{src:w}]:w,unicodeFontsURL:Q,preResolvedFonts:H,styleRanges:G},ce=>{ee.fontLoad=v()-q;const oe=isFinite(U);let Z=null,ve=null,_e=null,ae=null,he=null,le=null,re=null,fe=null,ye=null,ne=0,Ue=0,pe=M!=="nowrap";const me=new Map,be=v();let xe=Y,qe=0,se=new g;const Se=[se];let Ce=null;if(N){const de=Object.keys(N).map(Number).sort((ke,Fe)=>ke-Fe);Ce=new Array(b.length).fill(null);let ge=null,Me=0;for(let ke=0;ke<b.length;ke++){for(;Me<de.length&&de[Me]<=ke;)ge=N[de[Me++]];Ce[ke]=ge}}(B?a(ce,B):ce).forEach(de=>{const{fontObj:ge}=de,{ascender:Me,descender:ke,unitsPerEm:Fe,lineGap:Ge,capHeight:Pe,xHeight:Xe}=ge,et=de.fontSize||C,ze=B?`${ge.src}:${et}`:ge;let Ee=me.get(ze);if(!Ee){const Ie=et/Fe,De=D==="normal"?(Me-ke+Ge)*Ie:D*et,Ae=(De-(Me-ke)*Ie)/2,Ke=Math.min(De,(Me-ke)*Ie),it=(Me+ke)/2*Ie+Ke/2;Ee={index:me.size,src:ge.src,fontObj:ge,fontSizeMult:Ie,unitsPerEm:Fe,ascender:Me*Ie,descender:ke*Ie,capHeight:Pe*Ie,xHeight:Xe*Ie,lineHeight:De,baseline:-Ae-Me*Ie,caretTop:it,caretBottom:it-Ke},me.set(ze,Ee)}const{fontSizeMult:Je}=Ee,rt=b.slice(de.start,de.end+1);let Re,Ve;ge.forEachGlyph(rt,et,P,(Ie,De,Ae,Ke)=>{De+=qe,Ke+=de.start,Re=De,Ve=Ie;const it=b.charAt(Ke),Ne=Ie.advanceWidth*Je,at=se.count;let nt;if("isEmpty"in Ie||(Ie.isWhitespace=!!it&&new RegExp(r).test(it),Ie.canBreakAfter=!!it&&e.test(it),Ie.isEmpty=Ie.xMin===Ie.xMax||Ie.yMin===Ie.yMax||m.test(it)),!Ie.isWhitespace&&!Ie.isEmpty&&Ue++,pe&&oe&&!Ie.isWhitespace&&De+Ne+xe>U&&at){if(se.glyphAt(at-1).glyphObj.canBreakAfter)nt=new g,xe=-De;else for(let _t=at;_t--;)if(_t===0&&O==="break-word"){nt=new g,xe=-De;break}else if(se.glyphAt(_t).glyphObj.canBreakAfter){nt=se.splitAt(_t+1);const qt=nt.glyphAt(0).x;xe-=qt;for(let rr=nt.count;rr--;)nt.glyphAt(rr).x-=qt;break}nt&&(se.isSoftWrapped=!0,se=nt,Se.push(se),ne=U)}let $e=se.glyphAt(se.count);$e.glyphObj=Ie,$e.x=De+xe;const Qe=Ce&&Ce[Ke];$e.y=Ae+(typeof Qe=="number"?Qe:0),$e.width=Ne,$e.charIndex=Ke,$e.fontData=Ee,it===`
`&&(se=new g,Se.push(se),xe=-(De+Ne+P*et)+Y)}),qe=Re+Ve.advanceWidth*Je+P*et});let je=0;Se.forEach(de=>{let ge=!0;for(let Me=de.count;Me--;){const ke=de.glyphAt(Me);ge&&!ke.glyphObj.isWhitespace&&(de.width=ke.x+ke.width,de.width>ne&&(ne=de.width),ge=!1);let{lineHeight:Fe,capHeight:Ge,xHeight:Pe,baseline:Xe,ascender:et,descender:ze}=ke.fontData;Fe>de.lineHeight&&(de.lineHeight=Fe);const Ee=Xe-de.baseline;Ee<0&&(de.baseline+=Ee,de.cap+=Ee,de.ex+=Ee),de.cap=Math.max(de.cap,de.baseline+Ge),de.ex=Math.max(de.ex,de.baseline+Pe),et>de.ascender&&(de.ascender=et),ze<de.descender&&(de.descender=ze)}de.baseline-=je,de.cap-=je,de.ex-=je,je+=de.lineHeight});let Be=0,We=0;if(T&&(typeof T=="number"?Be=-T:typeof T=="string"&&(Be=-ne*(T==="left"?0:T==="center"?.5:T==="right"?1:h(T)))),R&&(typeof R=="number"?We=-R:typeof R=="string"&&(We=R==="top"?0:R==="top-baseline"?-Se[0].baseline:R==="top-cap"?-Se[0].cap:R==="top-ex"?-Se[0].ex:R==="middle"?je/2:R==="bottom"?je:R==="bottom-baseline"?-Se[Se.length-1].baseline:h(R)*je)),!I){const de=t.getEmbeddingLevels(b,A);Z=new Uint16Array(Ue),ve=new Uint8Array(Ue),_e=new Float32Array(Ue*2),ae={},fe=[1/0,1/0,-1/0,-1/0],ye=[],j&&(re=new Float32Array(b.length*4)),V&&(he=new Uint8Array(Ue*3)),B&&(le=new Float32Array(Ue));let ge=0,Me=-1,ke=-1,Fe,Ge;if(Se.forEach((Pe,Xe)=>{let{count:et,width:ze}=Pe;if(et>0){let Ee=0;for(let De=et;De--&&Pe.glyphAt(De).glyphObj.isWhitespace;)Ee++;let Je=0,rt=0;if(L==="center")Je=(ne-ze)/2;else if(L==="right")Je=ne-ze;else if(L==="justify"&&Pe.isSoftWrapped){let De=0;for(let Ae=et-Ee;Ae--;)Pe.glyphAt(Ae).glyphObj.isWhitespace&&De++;rt=(ne-ze)/De}if(rt||Je){let De=0;for(let Ae=0;Ae<et;Ae++){let Ke=Pe.glyphAt(Ae);const it=Ke.glyphObj;Ke.x+=Je+De,rt!==0&&it.isWhitespace&&Ae<et-Ee&&(De+=rt,Ke.width+=rt)}}const Re=t.getReorderSegments(b,de,Pe.glyphAt(0).charIndex,Pe.glyphAt(Pe.count-1).charIndex);for(let De=0;De<Re.length;De++){const[Ae,Ke]=Re[De];let it=1/0,Ne=-1/0;for(let at=0;at<et;at++)if(Pe.glyphAt(at).charIndex>=Ae){let nt=at,$e=at;for(;$e<et;$e++){let Qe=Pe.glyphAt($e);if(Qe.charIndex>Ke)break;$e<et-Ee&&(it=Math.min(it,Qe.x),Ne=Math.max(Ne,Qe.x+Qe.width))}for(let Qe=nt;Qe<$e;Qe++){const _t=Pe.glyphAt(Qe);_t.x=Ne-(_t.x+_t.width-it)}break}}let Ve;const Ie=De=>Ve=De;for(let De=0;De<et;De++){const Ae=Pe.glyphAt(De);Ve=Ae.glyphObj;const Ke=Ve.index,it=de.levels[Ae.charIndex]&1;if(it){const Ne=t.getMirroredCharacter(b[Ae.charIndex]);Ne&&Ae.fontData.fontObj.forEachGlyph(Ne,0,0,Ie)}if(j){const{charIndex:Ne,fontData:at}=Ae,nt=Ae.x+Be,$e=Ae.x+Ae.width+Be;re[Ne*4]=it?$e:nt,re[Ne*4+1]=it?nt:$e,re[Ne*4+2]=Pe.baseline+at.caretBottom+We,re[Ne*4+3]=Pe.baseline+at.caretTop+We;const Qe=Ne-Me;Qe>1&&p(re,Me,Qe),Me=Ne}if(V){const{charIndex:Ne}=Ae;for(;Ne>ke;)ke++,V.hasOwnProperty(ke)&&(Ge=V[ke])}if(!Ve.isWhitespace&&!Ve.isEmpty){const Ne=ge++,{fontSizeMult:at,src:nt,index:$e}=Ae.fontData,Qe=ae[nt]||(ae[nt]={});Qe[Ke]||(Qe[Ke]={path:Ve.path,pathBounds:[Ve.xMin,Ve.yMin,Ve.xMax,Ve.yMax]});const _t=Ae.x+Be,qt=Ae.y+Pe.baseline+We;_e[Ne*2]=_t,_e[Ne*2+1]=qt;const rr=_t+Ve.xMin*at,mr=qt+Ve.yMin*at,jt=_t+Ve.xMax*at,or=qt+Ve.yMax*at;rr<fe[0]&&(fe[0]=rr),mr<fe[1]&&(fe[1]=mr),jt>fe[2]&&(fe[2]=jt),or>fe[3]&&(fe[3]=or),Ne%F===0&&(Fe={start:Ne,end:Ne,rect:[1/0,1/0,-1/0,-1/0]},ye.push(Fe)),Fe.end++;const Yt=Fe.rect;if(rr<Yt[0]&&(Yt[0]=rr),mr<Yt[1]&&(Yt[1]=mr),jt>Yt[2]&&(Yt[2]=jt),or>Yt[3]&&(Yt[3]=or),Z[Ne]=Ke,ve[Ne]=$e,V){const Zt=Ne*3;he[Zt]=Ge>>16&255,he[Zt+1]=Ge>>8&255,he[Zt+2]=Ge&255}le&&(le[Ne]=Ae.fontData.fontSizeMult)}}}}),re){const Pe=b.length-Me;Pe>1&&p(re,Me,Pe)}}const we=[];me.forEach(({index:de,src:ge,unitsPerEm:Me,ascender:ke,descender:Fe,lineHeight:Ge,capHeight:Pe,xHeight:Xe})=>{we[de]={src:ge,unitsPerEm:Me,ascender:ke,descender:Fe,lineHeight:Ge,capHeight:Pe,xHeight:Xe}}),ee.typesetting=v()-be,K({glyphIds:Z,glyphFontIndices:ve,glyphPositions:_e,glyphData:ae,fontData:we,caretPositions:re,glyphColors:he,glyphFontSizeMultipliers:le,chunkedBounds:ye,fontSize:C,topBaseline:We+Se[0].baseline,blockBounds:[Be,We-je,Be+ne,We],visibleBounds:fe,timings:ee})},W)}function o(b,w,x){c({...b,metricsOnly:!0},k=>{const[C,y,E,P]=k.blockBounds;w({width:E-C,height:P-y})},x)}function h(b){let w=b.match(/^([\d.]+)%$/),x=w?parseFloat(w[1]):NaN;return isNaN(x)?0:x/100}function p(b,w,x){const k=b[w*4],C=b[w*4+1],y=b[w*4+2],E=b[w*4+3],P=(C-k)/x;for(let D=0;D<x;D++){const U=(w+D)*4;b[U]=k+P*D,b[U+1]=k+P*(D+1),b[U+2]=y,b[U+3]=E}}function v(){return(self.performance||Date).now()}function g(){this.data=[]}const _=["glyphObj","x","y","width","charIndex","fontData"];return g.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,ascender:0,descender:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/_.length)},glyphAt(b){let w=g.flyweight;return w.data=this.data,w.index=b,w},splitAt(b){let w=new g;return w.data=this.data.splice(b*_.length),w}},g.flyweight=_.reduce((b,w,x,k)=>(Object.defineProperty(b,w,{get(){return this.data[this.index*_.length+x]},set(C){this.data[this.index*_.length+x]=C}}),b),{data:null,index:0}),{typeset:c,measure:o}}var hn=()=>(self.performance||Date).now(),ca=sa(),ol;function lv(i,t,d,m,r,e,a,s,c,o,h=!0){return h?uv(i,t,d,m,r,e,a,s,c,o).then(null,p=>(ol||(console.warn("WebGL SDF generation failed, falling back to JS",p),ol=!0),ll(i,t,d,m,r,e,a,s,c,o))):ll(i,t,d,m,r,e,a,s,c,o)}var ea=[],cv=5,co=0;function $l(){const i=hn();for(;ea.length&&hn()-i<cv;)ea.shift()();co=ea.length?setTimeout($l,0):0}var uv=(...i)=>new Promise((t,d)=>{ea.push(()=>{const m=hn();try{ca.webgl.generateIntoCanvas(...i),t({timing:hn()-m})}catch(r){d(r)}}),co||(co=setTimeout($l,0))}),dv=4,hv=2e3,sl={},fv=0;function ll(i,t,d,m,r,e,a,s,c,o){const h="TroikaTextSDFGenerator_JS_"+fv++%dv;let p=sl[h];return p||(p=sl[h]={workerModule:Wn({name:h,workerId:h,dependencies:[sa,hn],init(v,g){const _=v().javascript.generate;return function(...b){const w=g();return{textureData:_(...b),timing:g()-w}}},getTransferables(v){return[v.textureData.buffer]}}),requests:0,idleTimer:null}),p.requests++,clearTimeout(p.idleTimer),p.workerModule(i,t,d,m,r,e).then(({textureData:v,timing:g})=>{const _=hn(),b=new Uint8Array(v.length*4);for(let w=0;w<v.length;w++)b[w*4+o]=v[w];return ca.webglUtils.renderImageData(a,b,s,c,i,t,1<<3-o),g+=hn()-_,--p.requests===0&&(p.idleTimer=setTimeout(()=>{Hp(h)},hv)),{timing:g}})}function pv(i){i._warm||(ca.webgl.isSupported(i),i._warm=!0)}var vv=ca.webglUtils.resizeWebGLCanvasWithoutClearing,cn={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},qa=new mt,mv=!1;function Vn(){return(self.performance||Date).now()}var cl=Object.create(null);function ec(i,t){mv=!0,i=_v({},i);const d=Vn(),{defaultFontURL:m}=cn,r=[];if(m&&r.push({label:"system",src:Ki(m)}),i.font&&r.push({label:"default",src:Ki(i.font)}),typeof i.text<"u"?i.text=""+i.text:i.text="",i.sdfGlyphSize=i.sdfGlyphSize||cn.sdfGlyphSize,i.unicodeFontsURL=i.unicodeFontsURL||cn.unicodeFontsURL,i.styleRanges){i.colorRanges={0:qa.set(i.color).getHex()};for(let[g,_]of Object.entries(i.styleRanges)){if(_===null&&(_={color:null,font:null,size:null,valign:null},i.styleRanges[g]=_),_.color!==void 0&&_.color!==null){let b=_.color;typeof b!="number"&&(b=qa.set(b).getHex()),i.colorRanges[g]=b}else _.color===null&&(i.colorRanges[g]=qa.set(i.color).getHex());if(_.font){const b=Ki(_.font);i.styleRanges[g].font=b,r.map(w=>w.src).indexOf(b)===-1&&r.push({label:"style",src:b})}else _.font===null&&i.font&&(i.styleRanges[g].font=Ki(i.font));if(_.size!==void 0&&_.size!==null){const b=+_.size;!isNaN(b)&&b>0&&(i.sizeRanges||(i.sizeRanges={}),i.sizeRanges[g]=b)}else _.size===null&&(i.sizeRanges||(i.sizeRanges={}),i.sizeRanges[g]=i.fontSize);_.valign!==void 0&&(i.valignRanges||(i.valignRanges={}),i.valignRanges[g]=_.valign)}}i.font=r,Object.freeze(i);const{textureWidth:e,sdfExponent:a}=cn,{sdfGlyphSize:s}=i,c=e/s*4;let o=cl[s];if(!o){const g=document.createElement("canvas");g.width=e,g.height=s*256/c,o=cl[s]={glyphCount:0,sdfGlyphSize:s,sdfCanvas:g,sdfTexture:new wo(g,void 0,void 0,void 0,ra,ra),contextLost:!1,glyphsByFont:new Map},o.sdfTexture.generateMipmaps=!1,gv(o)}const{sdfTexture:h,sdfCanvas:p}=o;(cn.useWorker?nc:yv)(i).then(g=>{const{glyphIds:_,glyphFontIndices:b,fontData:w,glyphPositions:x,fontSize:k,glyphFontSizeMultipliers:C,timings:y}=g,E=[],P=new Float32Array(_.length*4);let D=0,U=0;const A=Vn(),L=w.map(R=>{let I=o.glyphsByFont.get(R.src);return I||o.glyphsByFont.set(R.src,I=new Map),I});_.forEach((R,I)=>{const Q=b[I],{src:H,unitsPerEm:j}=w[Q];let F=L[Q].get(R);if(!F){const{path:K,pathBounds:W}=g.glyphData[H][R],q=Math.max(W[2]-W[0],W[3]-W[1])/s*(cn.sdfMargin*s+.5),ee=o.glyphCount++,ce=[W[0]-q,W[1]-q,W[2]+q,W[3]+q];L[Q].set(R,F={path:K,atlasIndex:ee,sdfViewBox:ce}),E.push(F)}const{sdfViewBox:V}=F,G=x[U++],B=x[U++],N=C?C[I]:k/j;P[D++]=G+V[0]*N,P[D++]=B+V[1]*N,P[D++]=G+V[2]*N,P[D++]=B+V[3]*N,_[I]=F.atlasIndex}),y.quads=(y.quads||0)+(Vn()-A);const Y=Vn();y.sdf={};const M=p.height,O=Math.ceil(o.glyphCount/c),T=Math.pow(2,Math.ceil(Math.log2(O*s)));T>M&&(console.info(`Increasing SDF texture size ${M}->${T}`),vv(p,e,T),h.dispose()),Promise.all(E.map(R=>tc(R,o,i.gpuAccelerateSDF).then(({timing:I})=>{y.sdf[R.atlasIndex]=I}))).then(()=>{E.length&&!o.contextLost&&(rc(o),h.needsUpdate=!0),y.sdfTotal=Vn()-Y,y.total=Vn()-d,t(Object.freeze({parameters:i,sdfTexture:h,sdfGlyphSize:s,sdfExponent:a,glyphBounds:P,glyphAtlasIndices:_,glyphColors:g.glyphColors,caretPositions:g.caretPositions,chunkedBounds:g.chunkedBounds,ascender:g.ascender,descender:g.descender,lineHeight:g.lineHeight,capHeight:g.capHeight,xHeight:g.xHeight,topBaseline:g.topBaseline,blockBounds:g.blockBounds,visibleBounds:g.visibleBounds,timings:g.timings}))},v)},v);function v(g){t(null,g)}Promise.resolve().then(()=>{o.contextLost||pv(p)})}function tc({path:i,atlasIndex:t,sdfViewBox:d},{sdfGlyphSize:m,sdfCanvas:r,contextLost:e},a){if(e)return Promise.resolve({timing:-1});const{textureWidth:s,sdfExponent:c}=cn,o=Math.max(d[2]-d[0],d[3]-d[1]),h=Math.floor(t/4);return lv(m,m,i,d,o,c,r,h%(s/m)*m,Math.floor(h/(s/m))*m,t%4,a)}function gv(i){const t=i.sdfCanvas;t.addEventListener("webglcontextlost",d=>{console.log("Context Lost",d),d.preventDefault(),i.contextLost=!0}),t.addEventListener("webglcontextrestored",d=>{console.log("Context Restored",d),i.contextLost=!1;const m=[];i.glyphsByFont.forEach(r=>{r.forEach(e=>{m.push(tc(e,i,!0))})}),Promise.all(m).then(()=>{rc(i),i.sdfTexture.needsUpdate=!0})})}function bv({font:i,characters:t,sdfGlyphSize:d,lang:m},r){ec({font:i,sdfGlyphSize:d,text:Array.isArray(t)?t.join(`
`):""+(typeof t>"u"?"":t),lang:m},r)}function _v(i,t){for(let d in t)t.hasOwnProperty(d)&&(i[d]=t[d]);return i}var Xi;function Ki(i){return Xi||(Xi=typeof document>"u"?{}:document.createElement("a")),Xi.href=i,Xi.href}function rc(i){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");const{sdfCanvas:t,sdfTexture:d}=i,{width:m,height:r}=t,e=i.sdfCanvas.getContext("webgl");let a=d.image.data;(!a||a.length!==m*r*4)&&(a=new Uint8Array(m*r*4),d.image={width:m,height:r,data:a},d.flipY=!1,d.isDataTexture=!0),e.readPixels(0,0,m,r,e.RGBA,e.UNSIGNED_BYTE,a)}}var wv=Wn({name:"Typesetter",dependencies:[sv,ov,zl],init(i,t,d){return i(t,d())}}),nc=Wn({name:"Typesetter",dependencies:[wv],init(i){return function(t){return new Promise((d,m)=>{i.typeset(t,d,m)})}},getTransferables(i){const t=[];for(let d in i)i[d]&&i[d].buffer&&t.push(i[d].buffer);return t}}),yv=nc.onMainThread,ul={};function xv(i){let t=ul[i];return t||(t=ul[i]=new Gr(1,1,i,i).translate(.5,.5,0)),t}var Sv="aTroikaGlyphBounds",dl="aTroikaGlyphIndex",Cv="aTroikaGlyphColor",kv=class extends kl{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new Dl,this.boundingBox=new ki,this.instanceCount=0,this.setDrawRange(0,0)}computeBoundingSphere(){}computeBoundingBox(){}set detail(i){if(i!==this._detail){this._detail=i,(typeof i!="number"||i<1)&&(i=1);let t=xv(i);["position","normal","uv"].forEach(d=>{this.attributes[d]=t.attributes[d].clone()}),this.setIndex(t.getIndex().clone())}}get detail(){return this._detail}set curveRadius(i){i!==this._curveRadius&&(this._curveRadius=i,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(i,t,d,m,r){this.updateAttributeData(Sv,i,4),this.updateAttributeData(dl,t,1),this.updateAttributeData(Cv,r,3),this._blockBounds=d,this._chunkedBounds=m,this.instanceCount=t.length,this.setDrawRange(0,1/0),this._updateBounds()}_updateBounds(){const i=this._blockBounds;if(i){const{curveRadius:t,boundingBox:d}=this;if(t){const{PI:m,floor:r,min:e,max:a,sin:s,cos:c}=Math,o=m/2,h=m*2,p=Math.abs(t),v=i[0]/p,g=i[2]/p,_=r((v+o)/h)!==r((g+o)/h)?-p:e(s(v)*p,s(g)*p),b=r((v-o)/h)!==r((g-o)/h)?p:a(s(v)*p,s(g)*p),w=r((v+m)/h)!==r((g+m)/h)?p*2:a(p-c(v)*p,p-c(g)*p);d.min.set(_,i[1],t<0?-w:0),d.max.set(b,i[3],t<0?0:w)}else d.min.set(i[0],i[1],0),d.max.set(i[2],i[3],0);d.getBoundingSphere(this.boundingSphere)}}applyClipRect(i){let t=this.getAttribute(dl).count,d=this._chunkedBounds;if(d)for(let m=d.length;m--;){t=d[m].end;let r=d[m].rect;if(r[1]<i.w&&r[3]>i.y&&r[0]<i.z&&r[2]>i.x)break}this.instanceCount=t}updateAttributeData(i,t,d){const m=this.getAttribute(i);if(t)if(m&&m.array.length===t.length)m.array.set(t),m.updateRange===void 0&&(m.updateRange={offset:0,count:-1}),m.needsUpdate=!0;else{const r=new _o(t,d);r.updateRange===void 0&&(r.updateRange={offset:0,count:-1}),this.setAttribute(i,r),delete this._maxInstanceCount,this.dispose()}else m&&this.deleteAttribute(i)}},Pv=`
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
`,Mv=`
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
`,Ev=`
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
`,Dv=`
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
`;function Tv(i){const t=lo(i,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new kt},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new pn(0,0,0,0)},uTroikaClipRect:{value:new pn(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new kt},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new mt},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new Sl},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:Pv,vertexTransform:Mv,fragmentDefs:Ev,fragmentColorTransform:Dv,customRewriter({vertexShader:d,fragmentShader:m}){let r=/\buniform\s+vec3\s+diffuse\b/;return r.test(m)&&(m=m.replace(r,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),r.test(d)||(d=d.replace(Ql,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:d,fragmentShader:m}}});return t.transparent=!0,t.forceSinglePass=!0,Object.defineProperties(t,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),t}var Co=new Gn({color:16777215,side:2,transparent:!0}),hl=8421504,fl=new Nr,qi=new ht,Ya=new ht,fi=[],Uv=new ht,Za="+x+y";function pl(i){return Array.isArray(i)?i[0]:i}var ic=()=>{const i=new ar(new Gr(1,1),Co);return ic=()=>i,i},ac=()=>{const i=new ar(new Gr(1,1,32,1),Co);return ac=()=>i,i},Av={type:"syncstart"},Fv={type:"synccomplete"},oc=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","styleRanges","sdfGlyphSize"],Lv=oc.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail"),sc=class extends ar{constructor(){const i=new kv;super(i,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.styleRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=hl,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=Za,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(i){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(i):(this._isSyncing=!0,this.dispatchEvent(Av),ec({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,color:this.color,styleRanges:this.styleRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},(t,d)=>{this._isSyncing=!1,d||(this._textRenderInfo=t,this.geometry.updateGlyphs(t.glyphBounds,t.glyphAtlasIndices,t.blockBounds,t.chunkedBounds,t.glyphColors));const m=this._queuedSyncs;m&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(r=>{m.forEach(e=>e&&e(r))})),d?this.dispatchEvent({type:"syncerror",error:d}):this.dispatchEvent(Fv),i&&i(d)})))}onBeforeRender(i,t,d,m,r,e){this.sync(),r.isTroikaTextMaterial&&this._prepareForRender(r)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(i){return Tv(i)}get material(){let i=this._derivedMaterial;const t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=Co.clone());if((!i||!i.isDerivedFrom(t))&&(i=this._derivedMaterial=this.createDerivedMaterial(t),t.addEventListener("dispose",function d(){t.removeEventListener("dispose",d),i.dispose()})),this.hasOutline()){let d=i._outlineMtl;return d||(d=i._outlineMtl=Object.create(i,{id:{value:i.id+.1}}),d.isTextOutlineMaterial=!0,d.depthWrite=!1,d.map=null,i.addEventListener("dispose",function m(){i.removeEventListener("dispose",m),d.dispose()})),[d,i]}else return i}set material(i){i&&i.isTroikaTextMaterial?(this._derivedMaterial=i,this._baseMaterial=i.baseMaterial):this._baseMaterial=i}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(i){this.geometry.detail=i}get curveRadius(){return this.geometry.curveRadius}set curveRadius(i){this.geometry.curveRadius=i}get customDepthMaterial(){return pl(this.material).getDepthMaterial()}set customDepthMaterial(i){}get customDistanceMaterial(){return pl(this.material).getDistanceMaterial()}set customDistanceMaterial(i){}_prepareForRender(i){const t=i.isTextOutlineMaterial,d=i.uniforms,m=this.textRenderInfo;if(m){const{sdfTexture:a,blockBounds:s}=m;d.uTroikaSDFTexture.value=a,d.uTroikaSDFTextureSize.value.set(a.image.width,a.image.height),d.uTroikaSDFGlyphSize.value=m.sdfGlyphSize,d.uTroikaSDFExponent.value=m.sdfExponent,d.uTroikaTotalBounds.value.fromArray(s),d.uTroikaUseGlyphColors.value=!t&&!!m.glyphColors;let c=0,o=0,h=0,p,v,g,_=0,b=0;if(t){let{outlineWidth:x,outlineOffsetX:k,outlineOffsetY:C,outlineBlur:y,outlineOpacity:E}=this;c=this._parsePercent(x)||0,o=Math.max(0,this._parsePercent(y)||0),p=E,_=this._parsePercent(k)||0,b=this._parsePercent(C)||0}else h=Math.max(0,this._parsePercent(this.strokeWidth)||0),h&&(g=this.strokeColor,d.uTroikaStrokeColor.value.set(g??hl),v=this.strokeOpacity,v==null&&(v=1)),p=this.fillOpacity;d.uTroikaEdgeOffset.value=c,d.uTroikaPositionOffset.value.set(_,b),d.uTroikaBlurRadius.value=o,d.uTroikaStrokeWidth.value=h,d.uTroikaStrokeOpacity.value=v,d.uTroikaFillOpacity.value=p??1,d.uTroikaCurveRadius.value=this.curveRadius||0;let w=this.clipRect;if(w&&Array.isArray(w)&&w.length===4)d.uTroikaClipRect.value.fromArray(w);else{const x=(this.fontSize||.1)*100;d.uTroikaClipRect.value.set(s[0]-x,s[1]-x,s[2]+x,s[3]+x)}this.geometry.applyClipRect(d.uTroikaClipRect.value)}d.uTroikaSDFDebug.value=!!this.debugSDF,i.polygonOffset=!!this.depthOffset,i.polygonOffsetFactor=i.polygonOffsetUnits=this.depthOffset||0;const r=t?this.outlineColor||0:this.color;if(r==null)delete i.color;else{const a=i.hasOwnProperty("color")?i.color:i.color=new mt;(r!==a._input||typeof r=="object")&&a.set(a._input=r)}let e=this.orientation||Za;if(e!==i._orientation){let a=d.uTroikaOrient.value;e=e.replace(/[^-+xyz]/g,"");let s=e!==Za&&e.match(/^([-+])([xyz])([-+])([xyz])$/);if(s){let[,c,o,h,p]=s;qi.set(0,0,0)[o]=c==="-"?1:-1,Ya.set(0,0,0)[p]=h==="-"?-1:1,fl.lookAt(Uv,qi.cross(Ya),Ya),a.setFromMatrix4(fl)}else a.identity();i._orientation=e}}_parsePercent(i){if(typeof i=="string"){let t=i.match(/^(-?[\d.]+)%$/),d=t?parseFloat(t[1]):NaN;i=(isNaN(d)?0:d/100)*this.fontSize}return i}localPositionToTextCoords(i,t=new kt){t.copy(i);const d=this.curveRadius;return d&&(t.x=Math.atan2(i.x,Math.abs(d)-Math.abs(i.z))*Math.abs(d)),t}worldPositionToTextCoords(i,t=new kt){return qi.copy(i),this.localPositionToTextCoords(this.worldToLocal(qi),t)}raycast(i,t){const{textRenderInfo:d,curveRadius:m}=this;if(d){const r=d.blockBounds,e=m?ac():ic(),a=e.geometry,{position:s,uv:c}=a.attributes;for(let o=0;o<c.count;o++){let h=r[0]+c.getX(o)*(r[2]-r[0]);const p=r[1]+c.getY(o)*(r[3]-r[1]);let v=0;m&&(v=m-Math.cos(h/m)*m,h=Math.sin(h/m)*m),s.setXYZ(o,h,p,v)}a.boundingSphere=this.geometry.boundingSphere,a.boundingBox=this.geometry.boundingBox,e.matrixWorld=this.matrixWorld,e.material.side=this.material.side,fi.length=0,e.raycast(i,fi);for(let o=0;o<fi.length;o++)fi[o].object=this,t.push(fi[o])}}copy(i){const t=this.geometry;return super.copy(i),this.geometry=t,Lv.forEach(d=>{this[d]=i[d]}),this}clone(){return new this.constructor().copy(this)}};oc.forEach(i=>{const t="_private_"+i;Object.defineProperty(sc.prototype,i,{get(){return this[t]},set(d){d!==this[t]&&(this[t]=d,this._needsSync=!0)}})});var Ig=new ki,Og=new mt,Iv=new Set(["$$slots","$$events","$$legacy","font","characters","sdfGlyphSize","ref","onsync","children"]);function Rg(i,t){ct(t,!0);let d=X(t,"font",3,null),m=X(t,"characters",3,null),r=X(t,"sdfGlyphSize",3,null),e=X(t,"ref",15),a=wt(t,Iv);const s=new sc,{invalidate:c}=bt(),o=async()=>{await Ad(),s.sync(()=>{c(),t.onsync?.()})},h=["text","anchorX","anchorY","curveRadius","direction","font","fontSize","letterSpacing","lineHeight","maxWidth","overflowWrap","textAlign","textIndent","whiteSpace","material","color","depthOffset","clipRect","glyphGeometryDetail","sdfGlyphSize","outlineWidth","outlineColor","outlineOpacity","outlineBlur","outlineOffsetX","outlineOffsetY","strokeWidth","strokeColor","strokeOpacity","fillOpacity","characters","colorRanges"];oa(()=>h.map(v=>a[v]),()=>{o()});const p=Il();$(()=>{p(new Promise(v=>bv({font:d(),characters:m(),sdfGlyphSize:r()},v)))}),Ze(i,Dt({get is(){return s}},()=>a,{get font(){return d()},get characters(){return m()},get sdfGlyphSize(){return r()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Text/Text.svelte",index:0},get ref(){return e()},set ref(v){e(v)},children:(v,g)=>{var _=Rt(),b=st(_);Ct(b,()=>t.children??Et,()=>({ref:s})),lt(v,_)},$$slots:{default:!0}})),ut()}var Ov=Object.defineProperty,Rv=(i,t,d)=>t in i?Ov(i,t,{enumerable:!0,configurable:!0,writable:!0,value:d}):i[t]=d,ot=(i,t,d)=>(Rv(i,typeof t!="symbol"?t+"":t,d),d),lc=/\bvoid\s+main\s*\(\s*\)\s*{/g;function uo(i){const t=/^[ \t]*#include +<([\w\d./]+)>/gm;function d(m,r){let e=St[r];return e?uo(e):m}return i.replace(t,d)}var Lt=[];for(let i=0;i<256;i++)Lt[i]=(i<16?"0":"")+i.toString(16);function Vv(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,d=Math.random()*4294967295|0,m=Math.random()*4294967295|0;return(Lt[i&255]+Lt[i>>8&255]+Lt[i>>16&255]+Lt[i>>24&255]+"-"+Lt[t&255]+Lt[t>>8&255]+"-"+Lt[t>>16&15|64]+Lt[t>>24&255]+"-"+Lt[d&63|128]+Lt[d>>8&255]+"-"+Lt[d>>16&255]+Lt[d>>24&255]+Lt[m&255]+Lt[m>>8&255]+Lt[m>>16&255]+Lt[m>>24&255]).toUpperCase()}var sn=Object.assign||function(){let i=arguments[0];for(let t=1,d=arguments.length;t<d;t++){let m=arguments[t];if(m)for(let r in m)Object.prototype.hasOwnProperty.call(m,r)&&(i[r]=m[r])}return i},Bv=Date.now(),vl=new WeakMap,ml=new Map,Nv=1e10;function ia(i,t){const d=Wv(t);let m=vl.get(i);if(m||vl.set(i,m=Object.create(null)),m[d])return new m[d];const r=`_onBeforeCompile${d}`,e=function(o,h){i.onBeforeCompile.call(this,o,h);const p=this.customProgramCacheKey()+"|"+o.vertexShader+"|"+o.fragmentShader;let v=ml[p];if(!v){const g=Gv(this,o,t,d);v=ml[p]=g}o.vertexShader=v.vertexShader,o.fragmentShader=v.fragmentShader,sn(o.uniforms,this.uniforms),t.timeUniform&&(o.uniforms[t.timeUniform]={get value(){return Date.now()-Bv}}),this[r]&&this[r](o)},a=function(){return s(t.chained?i:i.clone())},s=function(o){const h=Object.create(o,c);return Object.defineProperty(h,"baseMaterial",{value:i}),Object.defineProperty(h,"id",{value:Nv++}),h.uuid=Vv(),h.uniforms=sn({},o.uniforms,t.uniforms),h.defines=sn({},o.defines,t.defines),h.defines[`TROIKA_DERIVED_MATERIAL_${d}`]="",h.extensions=sn({},o.extensions,t.extensions),h._listeners=void 0,h},c={constructor:{value:a},isDerivedMaterial:{value:!0},type:{get:()=>i.type,set:o=>{i.type=o}},isDerivedFrom:{writable:!0,configurable:!0,value:function(o){const h=this.baseMaterial;return o===h||h.isDerivedMaterial&&h.isDerivedFrom(o)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return i.customProgramCacheKey()+"|"+d}},onBeforeCompile:{get(){return e},set(o){this[r]=o}},copy:{writable:!0,configurable:!0,value:function(o){return i.copy.call(this,o),!i.isShaderMaterial&&!i.isDerivedMaterial&&(sn(this.extensions,o.extensions),sn(this.defines,o.defines),sn(this.uniforms,aa.clone(o.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){const o=new i.constructor;return s(o).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let o=this._depthMaterial;return o||(o=this._depthMaterial=ia(i.isDerivedMaterial?i.getDepthMaterial():new zn({depthPacking:3201}),t),o.defines.IS_DEPTH_MATERIAL="",o.uniforms=this.uniforms),o}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let o=this._distanceMaterial;return o||(o=this._distanceMaterial=ia(i.isDerivedMaterial?i.getDistanceMaterial():new Ci,t),o.defines.IS_DISTANCE_MATERIAL="",o.uniforms=this.uniforms),o}},dispose:{writable:!0,configurable:!0,value(){const{_depthMaterial:o,_distanceMaterial:h}=this;o&&o.dispose(),h&&h.dispose(),i.dispose.call(this)}}};return m[d]=a,new a}function Gv(i,{vertexShader:t,fragmentShader:d},m,r){let{vertexDefs:e,vertexMainIntro:a,vertexMainOutro:s,vertexTransform:c,fragmentDefs:o,fragmentMainIntro:h,fragmentMainOutro:p,fragmentColorTransform:v,customRewriter:g,timeUniform:_}=m;if(e=e||"",a=a||"",s=s||"",o=o||"",h=h||"",p=p||"",(c||g)&&(t=uo(t)),(v||g)&&(d=d.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),d=uo(d)),g){let b=g({vertexShader:t,fragmentShader:d});t=b.vertexShader,d=b.fragmentShader}if(v){let b=[];d=d.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,w=>(b.push(w),"")),p=`${v}
${b.join(`
`)}
${p}`}if(_){const b=`
uniform float ${_};
`;e=b+e,o=b+o}return c&&(t=`vec3 troika_position_${r};
vec3 troika_normal_${r};
vec2 troika_uv_${r};
${t}
`,e=`${e}
void troikaVertexTransform${r}(inout vec3 position, inout vec3 normal, inout vec2 uv) {
  ${c}
}
`,a=`
troika_position_${r} = vec3(position);
troika_normal_${r} = vec3(normal);
troika_uv_${r} = vec2(uv);
troikaVertexTransform${r}(troika_position_${r}, troika_normal_${r}, troika_uv_${r});
${a}
`,t=t.replace(/\b(position|normal|uv)\b/g,(b,w,x,k)=>/\battribute\s+vec[23]\s+$/.test(k.substr(0,x))?w:`troika_${w}_${r}`),i.map&&i.map.channel>0||(t=t.replace(/\bMAP_UV\b/g,`troika_uv_${r}`))),t=gl(t,r,e,a,s),d=gl(d,r,o,h,p),{vertexShader:t,fragmentShader:d}}function gl(i,t,d,m,r){return(m||r||d)&&(i=i.replace(lc,`
${d}
void troikaOrigMain${t}() {`),i+=`
void main() {
  ${m}
  troikaOrigMain${t}();
  ${r}
}`),i}function zv(i,t){return i==="uniforms"?void 0:typeof t=="function"?t.toString():t}var jv=0,bl=new Map;function Wv(i){const t=JSON.stringify(i,zv);let d=bl.get(t);return d??bl.set(t,d=++jv),d}var Hv={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function Xv(i){let t=Hv[i.type];return t?Gd[t]:i}function _l(i){let t=/\buniform\s+(int|float|vec[234]|mat[34])\s+([A-Za-z_][\w]*)/g,d=Object.create(null),m;for(;(m=t.exec(i))!==null;)d[m[2]]=m[1];return d}function Kv(i){let t=[],d="";const m=ia(i,{chained:!0,customRewriter({vertexShader:e,fragmentShader:a}){let s=[],c=[],o=[],h=_l(e),p=_l(a);return t.forEach(v=>{let g=h[v],_=p[v];const b=g||_;if(b){const w=new RegExp(`\\buniform\\s+${b}\\s+${v}\\s*;`,"g"),x=new RegExp(`\\b${v}\\b`,"g"),k=`troika_attr_${v}`,C=`troika_vary_${v}`;if(s.push(`attribute ${b} ${k};`),g&&(e=e.replace(w,""),e=e.replace(x,k)),_){a=a.replace(w,""),a=a.replace(x,C);let y=`varying ${_} ${C};`;s.push(y),o.push(y),c.push(`${C} = ${k};`)}}}),e=`${s.join(`
`)}
${e.replace(lc,`
$&
${c.join(`
`)}`)}`,o.length&&(a=`${o.join(`
`)}
${a}`),{vertexShader:e,fragmentShader:a}}});m.setUniformNames=function(e){t=e||[];const a=t.sort().join("|");a!==d&&(d=a,this.needsUpdate=!0)};const r=m.customProgramCacheKey();return m.customProgramCacheKey=function(){return r+"|"+d},m.isInstancedUniformsMaterial=!0,m}var qv=class extends El{constructor(i,t,d){super(i,t,d),this._maxCount=d,this._instancedUniformNames=[]}get geometry(){let i=this._derivedGeometry;const t=this._baseGeometry;return(!i||i.baseGeometry!==t)&&(i=this._derivedGeometry=Object.create(t),i.baseGeometry=t,i.attributes=Object.create(t.attributes),t.addEventListener("dispose",function d(){t.removeEventListener("dispose",d),i.dispose()})),i}set geometry(i){this._baseGeometry=i}get material(){let i=this._derivedMaterial;const t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=new Gn);return(!i||i.baseMaterial!==t)&&(i=this._derivedMaterial=Kv(t),t.addEventListener("dispose",function d(){t.removeEventListener("dispose",d),i.dispose()})),i.setUniformNames(this._instancedUniformNames),i}set material(i){if(Array.isArray(i))throw new Error("InstancedUniformsMesh does not support multiple materials");for(;i&&i.isInstancedUniformsMaterial;)i=i.baseMaterial;this._baseMaterial=i}get customDepthMaterial(){return this.material.getDepthMaterial()}set customDepthMaterial(i){}get customDistanceMaterial(){return this.material.getDistanceMaterial()}set customDistanceMaterial(i){}setUniformAt(i,t,d){const m=this.geometry.attributes,r=`troika_attr_${i}`;let e=m[r];if(!e){const a=Yv(this._baseMaterial,i),s=Zv(a);if(e=m[r]=new _o(new Float32Array(s*this._maxCount),s),a!==null)for(let c=0;c<this._maxCount;c++)wl(e,c,a);this._instancedUniformNames=[...this._instancedUniformNames,i]}wl(e,t,d),e.needsUpdate=!0}unsetUniform(i){this.geometry.deleteAttribute(`troika_attr_${i}`),this._instancedUniformNames=this._instancedUniformNames.filter(t=>t!==i)}};function wl(i,t,d){let m=i.itemSize;m===1?i.setX(t,d):m===2?i.setXY(t,d.x,d.y):m===3?d.isColor?i.setXYZ(t,d.r,d.g,d.b):i.setXYZ(t,d.x,d.y,d.z):m===4?i.setXYZW(t,d.x,d.y,d.z,d.w):d.toArray?d.toArray(i.array,t*m):i.set(d,t*m)}function Yv(i,t){let d=i.uniforms;return d&&d[t]||(d=Xv(i).uniforms,d&&d[t])?d[t].value:null}function Zv(i){return i==null?0:typeof i=="number"?1:i.isVector2?2:i.isVector3||i.isColor?3:i.isVector4||i.isQuaternion?4:i.elements?i.elements.length:Array.isArray(i)?i.length:0}var Jv=(i,t)=>{const d=i.split(`
`),m=/vMapUv|vAlphaMapUv|vNormalMapUv/g;return d.map(r=>!r.includes("varying")&&!r.includes("uniform")?r.replace(m,t):r).join(`
`)},Qv=(i,t)=>{const d={USE_UV:""};return t&&(d.TRI_GEOMETRY=""),ia(i,{defines:d,uniforms:{animationData:{value:null},animationDataSize:{value:0},billboarding:{value:0},flipX:{value:0},flipY:{value:0},spritesheetData:{value:null},dataSize:{value:new kt(0,0)},tint:{value:new pn(0,0,0,0)}},vertexDefs:`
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
    `,customRewriter:({vertexShader:m,fragmentShader:r})=>(r=r.replace("void main() {",`void main() {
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



			`),r=`
			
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
			
			${r}
			`,r=r.replace("vec4 sampledDiffuseColor = texture2D( map, vMapUv );",`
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
      `),r=Jv(r,"spriteUv"),{vertexShader:m,fragmentShader:r})})},$v=i=>{const t=[],d=[],m={},r=[],e=i.meta.size.w,a=i.meta.size.h,s=[i.meta.size.w,i.meta.size.h];for(const c in i.frames){const o=i.frames[c];t.push([o.frame.x/e,o.frame.y/a,o.frame.w/e,o.frame.h/a]),d.push(o.duration)}for(const c of i.meta.frameTags){m[c.name]=[];for(let o=c.from;o<=c.to;o++)m[c.name].push([o,d[o]]);r.push(m[c.name].length)}return{frames:t,animations:m,sheetSize:s,animationLengths:r}},em=i=>{const{frames:t,animationLengths:d,animations:m}=i,r=Math.max(t.length,d.length,...Object.values(m).map(g=>g.length)),e=2+Object.values(m).length,a=t.flat().concat(new Array((r-t.length)*4).fill(0)),s=d.map(g=>[g,0,0,0]).flat().concat(new Array((r-d.length)*4).fill(0)),c=[],o=new Map;for(let g=0;g<Object.keys(m).length;g++){const _=Object.keys(m)[g];o.set(_,g);const b=m[_].map(w=>[...w,0,0]).flat().concat(new Array((r-m[_].length)*4).fill(0));c.push(...b)}const h=[...a,...s,...c],p=new Float32Array(h);p.set(h);const v=new Nn(p,r,e,fn,hr);return v.type=hr,v.minFilter=Gt,v.magFilter=Gt,v.wrapS=Fl,v.wrapT=bo,v.needsUpdate=!0,{dataTexture:v,dataWidth:r,dataHeight:e,animMap:o}},tm=()=>{const i=new Br,t=new Float32Array([0,1,0,-1,-1,0,1,-1,0]);i.setAttribute("position",new gt(t,3));const d=new Float32Array([.5,1,0,0,1,0]);return i.setAttribute("uv",new gt(d,2)),i.computeVertexNormals(),i},rm=new xo(-1,1,1,-1,0,1),nm=class extends Br{constructor(){super(),this.setAttribute("position",new Ss([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ss([0,2,0,0,2,0],2))}},im=new nm,am=class{constructor(i){this._mesh=new ar(im,i)}dispose(){this._mesh.geometry.dispose()}render(i){i.render(this._mesh,rm)}get material(){return this._mesh.material}set material(i){this._mesh.material=i}},om=class{constructor(i,t,d){this.variables=[],this.currentTextureIndex=0;let m=hr;const r={passThruTexture:{value:null}},e=c(h(),r),a=new am(e);this.setDataType=function(p){return m=p,this},this.addVariable=function(p,v,g){const _={name:p,initialValueTexture:g,material:this.createShaderMaterial(v),dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:Gt,magFilter:Gt};return this.variables.push(_),_},this.setVariableDependencies=function(p,v){p.dependencies=v},this.init=function(){if(d.capabilities.maxVertexTextures===0)return"No support for vertex shader textures.";for(let p=0;p<this.variables.length;p++){const v=this.variables[p];v.renderTargets[0]=this.createRenderTarget(i,t,v.wrapS,v.wrapT,v.minFilter,v.magFilter),v.renderTargets[1]=this.createRenderTarget(i,t,v.wrapS,v.wrapT,v.minFilter,v.magFilter),this.renderTexture(v.initialValueTexture,v.renderTargets[0]),this.renderTexture(v.initialValueTexture,v.renderTargets[1]);const g=v.material,_=g.uniforms;if(v.dependencies!==null)for(let b=0;b<v.dependencies.length;b++){const w=v.dependencies[b];if(w.name!==v.name){let x=!1;for(let k=0;k<this.variables.length;k++)if(w.name===this.variables[k].name){x=!0;break}if(!x)return"Variable dependency not found. Variable="+v.name+", dependency="+w.name}_[w.name]={value:null},g.fragmentShader=`
uniform sampler2D `+w.name+`;
`+g.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){const p=this.currentTextureIndex,v=this.currentTextureIndex===0?1:0;for(let g=0,_=this.variables.length;g<_;g++){const b=this.variables[g];if(b.dependencies!==null){const w=b.material.uniforms;for(let x=0,k=b.dependencies.length;x<k;x++){const C=b.dependencies[x];w[C.name].value=C.renderTargets[p].texture}}this.doRenderTarget(b.material,b.renderTargets[v])}this.currentTextureIndex=v},this.getCurrentRenderTarget=function(p){return p.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(p){return p.renderTargets[this.currentTextureIndex===0?1:0]},this.dispose=function(){a.dispose();const p=this.variables;for(let v=0;v<p.length;v++){const g=p[v];g.initialValueTexture&&g.initialValueTexture.dispose();const _=g.renderTargets;for(let b=0;b<_.length;b++)_[b].dispose()}};function s(p){p.defines.resolution="vec2( "+i.toFixed(1)+", "+t.toFixed(1)+" )"}this.addResolutionDefine=s;function c(p,v){v=v||{};const g=new Kt({name:"GPUComputationShader",uniforms:v,vertexShader:o(),fragmentShader:p});return s(g),g}this.createShaderMaterial=c,this.createRenderTarget=function(p,v,g,_,b,w){return p=p||i,v=v||t,g=g||1001,_=_||1001,b=b||1003,w=w||1003,new $a(p,v,{wrapS:g,wrapT:_,minFilter:b,magFilter:w,format:fn,type:m,depthBuffer:!1})},this.createTexture=function(){const p=new Float32Array(i*t*4),v=new Nn(p,i,t,fn,hr);return v.needsUpdate=!0,v},this.renderTexture=function(p,v){r.passThruTexture.value=p,this.doRenderTarget(e,v),r.passThruTexture.value=null},this.doRenderTarget=function(p,v){const g=d.getRenderTarget(),_=d.xr.enabled,b=d.shadowMap.autoUpdate;d.xr.enabled=!1,d.shadowMap.autoUpdate=!1,a.material=p,d.setRenderTarget(v),a.render(d),a.material=e,d.xr.enabled=_,d.shadowMap.autoUpdate=b,d.setRenderTarget(g)};function o(){return`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`}function h(){return`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`}}},sm=`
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
`,lm=(i=512)=>{const t=new Float32Array(i**2*4);for(let m=0;m<i**2*4;m++)t[m]=0;const d=new Nn(t,i,i,fn,hr);return d.minFilter=Gt,d.magFilter=Gt,d.wrapS=Fl,d.wrapT=bo,d.needsUpdate=!0,d},cm=i=>{if(i<=0)return 1;let t=1;for(;t<i;)t<<=1;return t},um=(i,t)=>{const d=cm(Math.sqrt(t)),m=new om(d,d,i),r=m.createTexture(),e=m.addVariable("progress",sm,r),a=lm(d);e.material.uniforms.instructionsTexture={value:a},e.material.uniforms.spritesheetData={value:null},e.material.uniforms.fps={value:0},e.material.uniforms.deltaTime={value:0},e.material.uniforms.dataSize={value:new kt},m.setVariableDependencies(e,[e]);const s=m.init();s!==null&&console.error(s);let c=!1;return{gpuCompute:m,animationRunner:e,progressDataTexture:a,utils:{updateAnimationAt:(o,h)=>{const p=o*4;a.image.data[p]=h,c=!0},updateOffsetAt:(o,h)=>{const p=o*4;a.image.data[p+1]=h,c=!0},updatePlaymodeAt:(o,h)=>{const p=o*4;a.image.data[p+2]=h,c=!0},updateFrameAt:(o,h)=>{const p=o*4;a.image.data[p+3]=h+10,c=!0}},update:()=>{c&&(a.needsUpdate=!0,c=!1),m.compute()}}},dm=class{constructor(){ot(this,"_previousTime"),ot(this,"_currentTime"),ot(this,"_startTime"),ot(this,"_delta"),ot(this,"_elapsed"),ot(this,"_timescale"),ot(this,"_useFixedDelta"),ot(this,"_fixedDelta"),ot(this,"_usePageVisibilityAPI"),ot(this,"_pageVisibilityHandler"),this._previousTime=0,this._currentTime=0,this._startTime=Ja(),this._delta=0,this._elapsed=0,this._timescale=1,this._useFixedDelta=!1,this._fixedDelta=16.67,this._usePageVisibilityAPI=typeof document<"u"&&document.hidden!==void 0,this._usePageVisibilityAPI===!0&&(this._pageVisibilityHandler=hm.bind(this),document.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disableFixedDelta(){return this._useFixedDelta=!1,this}dispose(){return this._usePageVisibilityAPI===!0&&document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this}enableFixedDelta(){return this._useFixedDelta=!0,this}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getFixedDelta(){return this._fixedDelta/1e3}getTimescale(){return this._timescale}reset(){return this._currentTime=Ja()-this._startTime,this}setFixedDelta(i){return this._fixedDelta=i*1e3,this}setTimescale(i){return this._timescale=i,this}update(){return this._useFixedDelta===!0?this._delta=this._fixedDelta:(this._previousTime=this._currentTime,this._currentTime=Ja()-this._startTime,this._delta=this._currentTime-this._previousTime),this._delta*=this._timescale,this._elapsed+=this._delta,this}};function Ja(){return(typeof performance>"u"?Date:performance).now()}function hm(){document.hidden===!1&&this.reset()}var Qa={FORWARD:0,REVERSE:1,PAUSE:2,PINGPONG:3},fm=class extends qv{constructor(i,t,d,m={geometry:"quad"}){let r;m.geometry||(m.geometry="quad"),m.geometry==="tri"&&(r=tm()),m.geometry==="quad"&&(r=new Gr(1,1)),m.geometry&&typeof m.geometry!="string"&&(r=m.geometry);const e=Qv(i,m?.geometry==="tri");super(r,e,t),ot(this,"_spriteMaterial"),ot(this,"_spritesheet"),ot(this,"_animationMap"),ot(this,"_fps",15),ot(this,"_timer"),ot(this,"compute"),"187">=159?(this.instanceMatrix.clearUpdateRanges(),this.instanceMatrix.addUpdateRange(0,t*16)):this.instanceMatrix.updateRange.count=t*16,this.instanceColor&&("187">=159?(this.instanceColor.clearUpdateRanges(),this.instanceColor.addUpdateRange(0,t*3)):this.instanceColor.updateRange.count=t*3),this.compute=um(d,t),this._spriteMaterial=e,m.spritesheet&&this.updateSpritesheet(m.spritesheet),this._timer=new dm,this._animationMap=new Map,this._spriteMaterial.uniforms.animationData.value=this.compute.gpuCompute.getCurrentRenderTarget(this.compute.animationRunner).texture,this._spriteMaterial.uniforms.animationDataSize.value=this.compute.progressDataTexture.image.width}updateSpritesheet(i){const{dataTexture:t,dataWidth:d,dataHeight:m,animMap:r}=em(i);this._spriteMaterial.uniforms.spritesheetData.value=t,this._spriteMaterial.uniforms.dataSize.value.x=d,this._spriteMaterial.uniforms.dataSize.value.y=m,this.compute.animationRunner.material.uniforms.dataSize.value=new kt(d,m),this.compute.animationRunner.material.uniforms.spritesheetData.value=t,this._animationMap=r}get spritesheet(){return this._spritesheet}set spritesheet(i){this.updateSpritesheet(i),this._spritesheet=i}get animationMap(){return this._animationMap}get animation(){return{setAt:(i,t)=>{this.compute.utils.updateAnimationAt(i,this._animationMap.get(t)||0)}}}get frame(){return{setAt:(i,t,d)=>{var m;let r=t;d&&(r=(m=this.spritesheet)==null?void 0:m.animations[d][t][0]),this.compute.utils.updateFrameAt(i,r)},unsetAt:i=>{this.compute.utils.updateFrameAt(i,-10)},unsetAll:()=>{for(let i=0;i<this.count;i++)this.compute.utils.updateFrameAt(i,-10)}}}get playmode(){return{setAt:(i,t)=>{this.compute.utils.updatePlaymodeAt(i,Qa[t])},setAll:i=>{for(let t=0;t<this.count;t++){const d=this.compute.progressDataTexture.image.data[t*4+2]>=10?10:0;this.compute.utils.updatePlaymodeAt(t,d+Qa[i])}}}}get billboarding(){return{setAt:(i,t)=>{this.setUniformAt("billboarding",i,t?1:0)},setAll:i=>{this._spriteMaterial.uniforms.billboarding.value=i?1:0},unsetAll:()=>{this.unsetUniform("billboarding")}}}get offset(){return{setAt:(i,t)=>{this.compute.utils.updateOffsetAt(i,t)},randomizeAll:(i=1)=>{for(let t=0;t<this.count;t++)this.compute.utils.updateOffsetAt(t,Math.random()*i)}}}get loop(){return{setAt:(i,t)=>{const d=this.compute.progressDataTexture.image.data[i*4+2]%10;this.compute.utils.updatePlaymodeAt(i,d+(t?0:10))},setAll:i=>{for(let t=0;t<this.count;t++){const d=this.compute.progressDataTexture.image.data[t*4+2]%10;this.compute.utils.updatePlaymodeAt(t,d+(i?0:10))}}}}get flipX(){return{setAt:(i,t)=>{this.setUniformAt("flipX",i,t?1:0)},setGlobal:i=>{this._spriteMaterial.uniforms.flipX.value=i?1:0},unsetAll:()=>{this.unsetUniform("flipX")}}}get flipY(){return{setAt:(i,t)=>{this.setUniformAt("flipY",i,t?1:0)},setGlobal:i=>{this._spriteMaterial.uniforms.flipY.value=i?1:0},unsetAll:()=>{this.unsetUniform("flipY")}}}play(i,t=!0,d="FORWARD"){return{at:m=>{this.compute.utils.updateAnimationAt(m,this._animationMap.get(i)||0),this.compute.utils.updatePlaymodeAt(m,Qa[d]+(t?0:10))}}}get hueShift(){const i=new pn;return{setGlobal:t=>{t?i.set(t.h,t.s,t.v,1):i.setW(0),this._spriteMaterial.uniforms.tint.value=i}}}get fps(){return this._fps}set fps(i){this._fps=i,this.compute.animationRunner.material.uniforms.fps.value=i}update(){this._timer.update();const i=this._timer.getDelta();this.compute.animationRunner.material.uniforms.deltaTime.value=i,this.compute.update()}};function pm(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var ko={exports:{}};ko.exports=ua;ko.exports.default=ua;function ua(i,t,d){d=d||2;var m=t&&t.length,r=m?t[0]*d:i.length,e=cc(i,0,r,d,!0),a=[];if(!e||e.next===e.prev)return a;var s,c,o,h,p,v,g;if(m&&(e=_m(i,t,e,d)),i.length>80*d){s=o=i[0],c=h=i[1];for(var _=d;_<r;_+=d)p=i[_],v=i[_+1],p<s&&(s=p),v<c&&(c=v),p>o&&(o=p),v>h&&(h=v);g=Math.max(o-s,h-c),g=g!==0?32767/g:0}return wi(e,a,d,s,c,g,0),a}function cc(i,t,d,m,r){var e,a;if(r===po(i,t,d,m)>0)for(e=t;e<d;e+=m)a=yl(e,i[e],i[e+1],a);else for(e=d-m;e>=t;e-=m)a=yl(e,i[e],i[e+1],a);return a&&da(a,a.next)&&(xi(a),a=a.next),a}function vn(i,t){if(!i)return i;t||(t=i);var d=i,m;do if(m=!1,!d.steiner&&(da(d,d.next)||vt(d.prev,d,d.next)===0)){if(xi(d),d=t=d.prev,d===d.next)break;m=!0}else d=d.next;while(m||d!==t);return t}function wi(i,t,d,m,r,e,a){if(i){!a&&e&&Cm(i,m,r,e);for(var s=i,c,o;i.prev!==i.next;){if(c=i.prev,o=i.next,e?mm(i,m,r,e):vm(i)){t.push(c.i/d|0),t.push(i.i/d|0),t.push(o.i/d|0),xi(i),i=o.next,s=o.next;continue}if(i=o,i===s){a?a===1?(i=gm(vn(i),t,d),wi(i,t,d,m,r,e,2)):a===2&&bm(i,t,d,m,r,e):wi(vn(i),t,d,m,r,e,1);break}}}}function vm(i){var t=i.prev,d=i,m=i.next;if(vt(t,d,m)>=0)return!1;for(var r=t.x,e=d.x,a=m.x,s=t.y,c=d.y,o=m.y,h=r<e?r<a?r:a:e<a?e:a,p=s<c?s<o?s:o:c<o?c:o,v=r>e?r>a?r:a:e>a?e:a,g=s>c?s>o?s:o:c>o?c:o,_=m.next;_!==t;){if(_.x>=h&&_.x<=v&&_.y>=p&&_.y<=g&&Bn(r,s,e,c,a,o,_.x,_.y)&&vt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function mm(i,t,d,m){var r=i.prev,e=i,a=i.next;if(vt(r,e,a)>=0)return!1;for(var s=r.x,c=e.x,o=a.x,h=r.y,p=e.y,v=a.y,g=s<c?s<o?s:o:c<o?c:o,_=h<p?h<v?h:v:p<v?p:v,b=s>c?s>o?s:o:c>o?c:o,w=h>p?h>v?h:v:p>v?p:v,x=ho(g,_,t,d,m),k=ho(b,w,t,d,m),C=i.prevZ,y=i.nextZ;C&&C.z>=x&&y&&y.z<=k;){if(C.x>=g&&C.x<=b&&C.y>=_&&C.y<=w&&C!==r&&C!==a&&Bn(s,h,c,p,o,v,C.x,C.y)&&vt(C.prev,C,C.next)>=0||(C=C.prevZ,y.x>=g&&y.x<=b&&y.y>=_&&y.y<=w&&y!==r&&y!==a&&Bn(s,h,c,p,o,v,y.x,y.y)&&vt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;C&&C.z>=x;){if(C.x>=g&&C.x<=b&&C.y>=_&&C.y<=w&&C!==r&&C!==a&&Bn(s,h,c,p,o,v,C.x,C.y)&&vt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;y&&y.z<=k;){if(y.x>=g&&y.x<=b&&y.y>=_&&y.y<=w&&y!==r&&y!==a&&Bn(s,h,c,p,o,v,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gm(i,t,d){var m=i;do{var r=m.prev,e=m.next.next;!da(r,e)&&uc(r,m,m.next,e)&&yi(r,e)&&yi(e,r)&&(t.push(r.i/d|0),t.push(m.i/d|0),t.push(e.i/d|0),xi(m),xi(m.next),m=i=e),m=m.next}while(m!==i);return vn(m)}function bm(i,t,d,m,r,e){var a=i;do{for(var s=a.next.next;s!==a.prev;){if(a.i!==s.i&&Mm(a,s)){var c=dc(a,s);a=vn(a,a.next),c=vn(c,c.next),wi(a,t,d,m,r,e,0),wi(c,t,d,m,r,e,0);return}s=s.next}a=a.next}while(a!==i)}function _m(i,t,d,m){for(var r=[],e=0,a=t.length,s,c,o;e<a;e++)s=t[e]*m,c=e<a-1?t[e+1]*m:i.length,o=cc(i,s,c,m,!1),o===o.next&&(o.steiner=!0),r.push(Pm(o));for(r.sort(wm),e=0;e<r.length;e++)d=ym(r[e],d);return d}function wm(i,t){return i.x-t.x}function ym(i,t){var d=xm(i,t);if(!d)return t;var m=dc(d,i);return vn(m,m.next),vn(d,d.next)}function xm(i,t){var d=t,m=i.x,r=i.y,e=-1/0,a;do{if(r<=d.y&&r>=d.next.y&&d.next.y!==d.y){var s=d.x+(r-d.y)*(d.next.x-d.x)/(d.next.y-d.y);if(s<=m&&s>e&&(e=s,a=d.x<d.next.x?d:d.next,s===m))return a}d=d.next}while(d!==t);if(!a)return null;var c=a,o=a.x,h=a.y,p=1/0,v;d=a;do m>=d.x&&d.x>=o&&m!==d.x&&Bn(r<h?m:e,r,o,h,r<h?e:m,r,d.x,d.y)&&(v=Math.abs(r-d.y)/(m-d.x),yi(d,i)&&(v<p||v===p&&(d.x>a.x||d.x===a.x&&Sm(a,d)))&&(a=d,p=v)),d=d.next;while(d!==c);return a}function Sm(i,t){return vt(i.prev,i,t.prev)<0&&vt(t.next,i,i.next)<0}function Cm(i,t,d,m){var r=i;do r.z===0&&(r.z=ho(r.x,r.y,t,d,m)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,km(r)}function km(i){var t,d,m,r,e,a,s,c,o=1;do{for(d=i,i=null,e=null,a=0;d;){for(a++,m=d,s=0,t=0;t<o&&(s++,m=m.nextZ,!!m);t++);for(c=o;s>0||c>0&&m;)s!==0&&(c===0||!m||d.z<=m.z)?(r=d,d=d.nextZ,s--):(r=m,m=m.nextZ,c--),e?e.nextZ=r:i=r,r.prevZ=e,e=r;d=m}e.nextZ=null,o*=2}while(a>1);return i}function ho(i,t,d,m,r){return i=(i-d)*r|0,t=(t-m)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pm(i){var t=i,d=i;do(t.x<d.x||t.x===d.x&&t.y<d.y)&&(d=t),t=t.next;while(t!==i);return d}function Bn(i,t,d,m,r,e,a,s){return(r-a)*(t-s)>=(i-a)*(e-s)&&(i-a)*(m-s)>=(d-a)*(t-s)&&(d-a)*(e-s)>=(r-a)*(m-s)}function Mm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Em(i,t)&&(yi(i,t)&&yi(t,i)&&Dm(i,t)&&(vt(i.prev,i,t.prev)||vt(i,t.prev,t))||da(i,t)&&vt(i.prev,i,i.next)>0&&vt(t.prev,t,t.next)>0)}function vt(i,t,d){return(t.y-i.y)*(d.x-t.x)-(t.x-i.x)*(d.y-t.y)}function da(i,t){return i.x===t.x&&i.y===t.y}function uc(i,t,d,m){var r=Zi(vt(i,t,d)),e=Zi(vt(i,t,m)),a=Zi(vt(d,m,i)),s=Zi(vt(d,m,t));return!!(r!==e&&a!==s||r===0&&Yi(i,d,t)||e===0&&Yi(i,m,t)||a===0&&Yi(d,i,m)||s===0&&Yi(d,t,m))}function Yi(i,t,d){return t.x<=Math.max(i.x,d.x)&&t.x>=Math.min(i.x,d.x)&&t.y<=Math.max(i.y,d.y)&&t.y>=Math.min(i.y,d.y)}function Zi(i){return i>0?1:i<0?-1:0}function Em(i,t){var d=i;do{if(d.i!==i.i&&d.next.i!==i.i&&d.i!==t.i&&d.next.i!==t.i&&uc(d,d.next,i,t))return!0;d=d.next}while(d!==i);return!1}function yi(i,t){return vt(i.prev,i,i.next)<0?vt(i,t,i.next)>=0&&vt(i,i.prev,t)>=0:vt(i,t,i.prev)<0||vt(i,i.next,t)<0}function Dm(i,t){var d=i,m=!1,r=(i.x+t.x)/2,e=(i.y+t.y)/2;do d.y>e!=d.next.y>e&&d.next.y!==d.y&&r<(d.next.x-d.x)*(e-d.y)/(d.next.y-d.y)+d.x&&(m=!m),d=d.next;while(d!==i);return m}function dc(i,t){var d=new fo(i.i,i.x,i.y),m=new fo(t.i,t.x,t.y),r=i.next,e=t.prev;return i.next=t,t.prev=i,d.next=r,r.prev=d,m.next=d,d.prev=m,e.next=m,m.prev=e,m}function yl(i,t,d,m){var r=new fo(i,t,d);return m?(r.next=m.next,r.prev=m,m.next.prev=r,m.next=r):(r.prev=r,r.next=r),r}function xi(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fo(i,t,d){this.i=i,this.x=t,this.y=d,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}ua.deviation=function(i,t,d,m){var r=t&&t.length,e=r?t[0]*d:i.length,a=Math.abs(po(i,0,e,d));if(r)for(var s=0,c=t.length;s<c;s++){var o=t[s]*d,h=s<c-1?t[s+1]*d:i.length;a-=Math.abs(po(i,o,h,d))}var p=0;for(s=0;s<m.length;s+=3){var v=m[s]*d,g=m[s+1]*d,_=m[s+2]*d;p+=Math.abs((i[v]-i[_])*(i[g+1]-i[v+1])-(i[v]-i[g])*(i[_+1]-i[v+1]))}return a===0&&p===0?0:Math.abs((p-a)/a)};function po(i,t,d,m){for(var r=0,e=t,a=d-m;e<d;e+=m)r+=(i[a]-i[e])*(i[e+1]+i[a+1]),a=e;return r}ua.flatten=function(i){for(var t=i[0][0].length,d={vertices:[],holes:[],dimensions:t},m=0,r=0;r<i.length;r++){for(var e=0;e<i[r].length;e++)for(var a=0;a<t;a++)d.vertices.push(i[r][e][a]);r>0&&(m+=i[r-1].length,d.holes.push(m))}return d};var Tm=pm(ko.exports);new kt;new kt;function Um(i,t){return[i%t,Math.floor(i/t)]}function Am(i,t,d){for(var m=0,r=0;m<i.length;m+=t,r++)if(t===3){var e=d([i[m],i[m+1],i[m+2]],r);i.set(e,m)}else i.set(d([i[m],i[m+1]],r),m);return i}function Fm(i,t,d,m){var r=d.x-m.x,e=i.x-t.x,a=d.y-m.y,s=i.y-t.y,c=e*a-s*r;if(c==0)throw new Error("Number of intersection points is zero or infinity.");var o=i.x*t.y-i.y*t.x,h=d.x*m.y-d.y*m.x;return{x:(o*r-e*h)/c,y:(o*a-s*h)/c}}function Lm(i){for(var t=0,d=0,m=i.length;d<m;d++){var r=i[d].x,e=i[d==i.length-1?0:d+1].y,a=i[d==i.length-1?0:d+1].x,s=i[d].y;t+=r*e*.5,t-=a*s*.5}return Math.abs(t)}function Im([i,t,d]){return Math.abs((i.x*(t.y-d.y)+t.x*(d.y-i.y)+d.x*(i.y-t.y))/2)}function Om(i,t=8){const d=i.slice();let m=0;for(;d.length>t&&m<1e3;){m++;let r=1/0,e=null;for(let a=0;a<=d.length-1;a++){const s=d.length,c=[a,(a+1)%s,(a+2)%s,(a+3)%s],o=d[c[0]],h=d[c[1]],p=d[c[2]],v=d[c[3]];try{const g=Fm(o,h,p,v),_=Im([g,h,p]);_<r&&(r=_,e={point:g,area:_,indicesToRemove:[c[1],c[2]]})}catch(g){console.log(g)}}if(e){const a=e.indicesToRemove[0],s=e.indicesToRemove[1];s>a?(d.splice(s,1),d.splice(a,1)):(d.splice(a,1),d.splice(s,1)),d.splice(Math.min(a,s),0,e.point)}}return d}var vo;(i=>{function t(r){let e=r.slice();return e.sort(i.POINT_COMPARATOR),i.makeHullPresorted(e)}i.makeHull=t;function d(r){if(r.length<=1)return r.slice();let e=[];for(let s=0;s<r.length;s++){const c=r[s];for(;e.length>=2;){const o=e[e.length-1],h=e[e.length-2];if((o.x-h.x)*(c.y-h.y)>=(o.y-h.y)*(c.x-h.x))e.pop();else break}e.push(c)}e.pop();let a=[];for(let s=r.length-1;s>=0;s--){const c=r[s];for(;a.length>=2;){const o=a[a.length-1],h=a[a.length-2];if((o.x-h.x)*(c.y-h.y)>=(o.y-h.y)*(c.x-h.x))a.pop();else break}a.push(c)}return a.pop(),e.length==1&&a.length==1&&e[0].x==a[0].x&&e[0].y==a[0].y?e:e.concat(a)}i.makeHullPresorted=d;function m(r,e){return r.x<e.x?-1:r.x>e.x?1:r.y<e.y?-1:r.y>e.y?1:0}i.POINT_COMPARATOR=m})(vo||(vo={}));function Rm(i,t){const d=new Float32Array(i);for(let m=0;m<i;m++)d[m*3]=t[0],d[m*3+1]=t[1],d[m*3+2]=t[2];return d}function Vm(i,t,d=()=>Math.random()){const m=t+1,r=new Float32Array(i.length/t*m);for(let e=0;e<i.length;e+=t){let a=e/t*m;r[a]=i[e],r[a+1]=i[e+1],t===2&&(r[a+2]=d(a)),t===3&&(r[a+2]=i[e+2],r[a+3]=d(a))}return r}function Bm(i){const t=new Float32Array(i.length*2);for(let d=0;d<i.length;d++)t[d*2]=i[d].x,t[d*2+1]=i[d].y;return t}function Nm(i,t,d){const m=[],r=i%(t*4)/4,e=Math.floor(i/(t*4)),a=e-1,s=e+1,c=r-1,o=r+1;return a>=0?m.push(a*t+r):m.push(null),s<d?m.push(s*t+r):m.push(null),c>=0?m.push(e*t+c):m.push(null),o<t?m.push(e*t+o):m.push(null),m}var Gm=i=>(...t)=>t[3]/255>0,zm={threshold:.01,slices:[1,1],indices:[0,0],scale:1,filter:Gm},jm=class{constructor(i,t,d){ot(this,"points",[]),ot(this,"data",{areaReduction:0}),ot(this,"debug",!0),ot(this,"index"),ot(this,"positions"),ot(this,"uv"),ot(this,"defaultSettings",zm),ot(this,"settings"),this.vertices=d,this.settings={...this.defaultSettings,...t};const{slices:m}=this.settings,r=Wm("bvc-image",i.width,i.height);this.points=this.getPoints(i,r);const e=Om(vo.makeHull(this.points),d),a=e.map(h=>{let p=Hm(h,[i.width,i.height],m);return p.y=-1*p.y,p}),{scale:s}=this.settings;this.data.areaReduction=1-Lm(e)/(i.width/m[0]*(i.height/m[1]))*s;const c=Bm(a),o=Tm(c,null,2);this.positions=Vm(c,2,()=>0),this.index=Uint32Array.from(o),this.uv=Am(c.slice(0),2,h=>{let p=h[0]+.5;p=p/this.settings.slices[0]+1/this.settings.slices[0]*this.settings.indices[0];let v=h[1]+.5;return v=v/this.settings.slices[1]+1-1/this.settings.slices[1]*(this.settings.indices[1]+1),[p,v]})}getImageData(i,t){const d=t.getContext("2d");d.drawImage(i,0,0);const[m,r]=this.settings.indices,[e,a]=this.settings.slices,s=t.width/e,c=t.height/a;return d.getImageData(s*m,c*r,s,c)}getPoints(i,t){const d=this.getImageData(i,t),m=d.data,r=[],e=this.settings.filter(this.settings.threshold),a=s=>s!==null&&e(m[s*4],m[s*4+1],m[s*4+2],m[s*4+3]);for(let s=0;s<m.length;s+=4)if(e(m[s+0],m[s+1],m[s+2],m[s+3])){if(Nm(s,t.width,t.height).every(a))continue;const[c,o]=Um(s/4,d.width);r.push({x:c,y:o})}return r}},Wm=(i="debug-canvas",t,d)=>{const m=document.querySelector(`#${i}`)||document.createElement("canvas");return m.id=i,m.width=t,m.height=d,m.id=i,m},Hm=(i,t,d)=>({x:(i.x-t[0]/(2*d[0]))/(t[0]/d[0]),y:(i.y-t[1]/(2*d[1]))/(t[1]/d[1])}),Xm={threshold:.01,slices:[1,1],indices:[1,1]},Km=class extends Br{constructor(i,t=8,d=.01,m=[1,1],r=[0,0]){super(),ot(this,"image"),ot(this,"vertices",8),ot(this,"settings",Xm),this.vertices=t,this.settings={...this.settings,threshold:d,slices:m,indices:r},this.image="image"in i?i.image:i,this.build()}build(){const i=new jm(this.image,this.settings,this.vertices),t=i.positions.length,d=new gt(i.index,1),m=new gt(i.positions,3),r=new gt(Rm(t,[0,0,1]),3),e=new gt(i.uv,2);this.userData.reduction=i.data.areaReduction,this.setIndex(d),this.setAttribute("position",m),this.setAttribute("normal",r),this.setAttribute("uv",e)}},qm=()=>new Ym,Ym=class{constructor(){ot(this,"animations"),this.animations=[]}add(i,t,d){const m={name:"",imageUrl:i};return Array.isArray(d)?m.multiAnimations=d:m.name=d,t.type=="rowColumn"&&(m.auto={type:"rowColumn",width:t.width,height:t.height}),t.type=="frameSize"&&(m.auto={type:"frameSize",width:t.width,height:t.height}),this.animations.push(m),this}async build(i={}){const t=new Vd,d={frames:[],animations:{},sheetSize:[0,0],animationLengths:[]};let m=new wo;const r=[];let e=0,a=0;for(const _ of this.animations){const b=await t.loadAsync(_.imageUrl),w=b.width,x=b.height;e=Math.max(e,w),a+=x,r.push({img:b,w,h:x})}const s=document.createElement("canvas");s.width=e,s.height=a;const c=s.getContext("2d");let o=0;for(const{img:_,h:b}of r)c?.drawImage(_,0,o,_.width,_.height),o+=b;m=new Cs(s),m.needsUpdate=!0;let h=0,p=0,v=0,g=64;for(const _ of this.animations){const b=r[h];let w=0;if(_.auto){let x=0,k=0;_.auto.type=="frameSize"&&(k=b.w/_.auto.width,x=b.h/_.auto.height),_.auto.type=="rowColumn"&&(k=_.auto.width,x=_.auto.height);const C=b.w/k,y=b.h/x;w=x*k,_.multiAnimations||(d.animations[_.name]=[]);const E=new Map;for(let P=0;P<x;P++){v+=y;for(let D=0;D<k;D++){if(d.frames.push([b.w/k*D/e,1-v/a,C/e,y/a]),_.multiAnimations){const U=P*k+D;E.set(U,p)}else d.animations[_.name].push([p,1]);p++}}if(_.multiAnimations)for(const P of _.multiAnimations){d.animations[P.name]=[],d.animationLengths.push(P.frameRange[1]-P.frameRange[0]+1);for(let D=P.frameRange[0];D<=P.frameRange[1];D++)d.animations[P.name].push([E.get(D),1])}else d.animationLengths.push(w)}h++}if(m.matrixAutoUpdate=!1,m.generateMipmaps=!1,m.premultiplyAlpha=!1,m.wrapS=m.wrapT=1e3,m.magFilter=m.minFilter=1003,m.colorSpace="srgb",d.sheetSize=[e,a],i.makeSlimGeometry){const _=document.createElement("canvas");_.width=g,_.height=g;const b=_.getContext("2d"),w=e/g,x=a/g;for(let y=0;y<w;y++)for(let E=0;E<x;E++){const P=y*g,D=E*g;b?.drawImage(s,P,D,g,g,0,0,g,g)}const k=new Cs(_);k.magFilter=m.minFilter=Gt,k.colorSpace=Cl;const C=new Km(k,i.slimOptions?i.slimOptions.vertices:8,i.slimOptions?i.slimOptions.alphaThreshold:0);return{spritesheet:d,texture:m,geometry:C}}return{spritesheet:d,texture:m}}};function Zm(i,t){ct(t,!0);let d=X(t,"id",3,0),m=X(t,"position",19,()=>[0,0,0]),r=X(t,"scale",19,()=>[1,1]);const{updatePosition:e,sprite:a}=xl("instanced-sprite-ctx");Pt(()=>{m()!==void 0&&e(d(),m(),r())}),Pt(()=>{t.animationName!==void 0&&a.animation.setAt(d(),t.animationName)}),Pt(()=>{t.playmode!==void 0&&a.playmode.setAt(d(),t.playmode)}),Pt(()=>{t.billboarding!==void 0&&a.billboarding.setAt(d(),t.billboarding)}),Pt(()=>{t.offset!==void 0&&a.offset.setAt(d(),t.offset)}),Pt(()=>{t.loop!==void 0&&a.loop.setAt(d(),t.loop)}),Pt(()=>{t.flipX!==void 0&&a.flipX.setAt(d(),t.flipX)}),Pt(()=>{t.flipY!==void 0&&a.flipY.setAt(d(),t.flipY)}),Pt(()=>{t.frameId!==void 0&&a.frame.setAt(d(),t.frameId,t.animationName)}),ut()}var Jm=new Set(["$$slots","$$events","$$legacy","autoUpdate","baseMaterial","fps","billboarding","playmode","count","alphaTest","transparent","hueShift","randomPlaybackOffset","spritesheet","ref","children"]);function Vg(i,t){ct(t,!0);let d=X(t,"autoUpdate",3,!0),m=X(t,"baseMaterial",3,Gn),r=X(t,"fps",3,15),e=X(t,"playmode",3,"FORWARD"),a=X(t,"count",3,1e3),s=X(t,"alphaTest",3,.1),c=X(t,"transparent",3,!0),o=X(t,"randomPlaybackOffset",3,!1),h=X(t,"ref",15),p=wt(t,Jm);const v=Cr(()=>({baseMaterial:m(),alphaTest:s(),transparent:c(),count:a()})),g=new v.baseMaterial({transparent:v.transparent,alphaTest:v.alphaTest,side:2}),{renderer:_}=bt(),b=new fm(g,v.count,_),w=Ud(new Map);Pt(()=>{t.spritesheet&&(b.spritesheet=t.spritesheet.spritesheet,w.set(b.animationMap),b.material.map=t.spritesheet.texture,b.material.needsUpdate=!0)}),Pt(()=>{b.material.alphaTest=s()}),Pt(()=>{b.material.transparent=c()}),Pt(()=>{b.fps=r()}),Pt(()=>b.hueShift.setGlobal(t.hueShift)),Pt(()=>{if(t.billboarding===void 0){b.billboarding.unsetAll();return}else b.billboarding.setAll(t.billboarding)}),Pt(()=>{if(e()===void 0){b.playmode.setAll("PAUSE");return}else b.playmode.setAll(e())});let x=fr(!1);Pt(()=>{if(te(x)===!1&&o()&&b.offset.randomizeAll(o()===!0?100:o()),te(x)===!0&&!o())for(let E=0;E<v.count;E++)b.offset.setAt(E,0);xt(x,!!o(),!0)});let k=!1;const C=new Nr,y=(E,P,D=[1,1])=>{C.makeScale(D[0],D[1],1),C.setPosition(...P),b.setMatrixAt(E,C),k=!0};Fd("instanced-sprite-ctx",{sprite:b,count:v.count,animationMap:w,updatePosition:y}),Tt(()=>{d()&&b.update(),k&&(b.instanceMatrix.needsUpdate=!0,k=!1)}),b.update(),Ze(i,Dt({get is(){return b},frustumCulled:!1},()=>p,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/InstancedSprite/InstancedSprite.svelte",index:0},get ref(){return h()},set ref(E){h(E)},children:(E,P)=>{var D=Rt(),U=st(D);Ct(U,()=>t.children??Et,()=>({Instance:Zm})),lt(E,D)},$$slots:{default:!0}})),ut()}var Qm=()=>xl("instanced-sprite-ctx"),$m=i=>{const t=qm(),d=[];for(const{url:m,type:r,width:e,height:a,animations:s}of i){for(const c of s)d.push(c.name);t.add(m,{type:r,width:e,height:a},s)}return{spritesheet:t.build(),useInstancedSprite:Qm}},eg=(i,t)=>{const d=new Ul().load(t,r=>{r.matrixAutoUpdate=!1,r.generateMipmaps=!1,r.premultiplyAlpha=!1,r.wrapS=d.wrapT=bo,r.magFilter=d.minFilter=Gt,r.colorSpace=Cl,r.needsUpdate=!0});return(async()=>{const r=await(await fetch(i)).json();return{spritesheet:$v(r),texture:d}})()},Bg={from:$m,fromAseprite:eg};export{pg as C,ug as D,dg as E,cg as O,vg as S,hg as T,wg as _,Lg as a,gg as b,Ug as c,Pg as d,kg as f,yg as g,xg as h,Rg as i,Tg as l,Sg as m,Qm as n,Fg as o,Cg as p,Vg as r,Ag as s,Bg as t,Dg as u,_g as v,fg as w,mg as x,bg as y};
