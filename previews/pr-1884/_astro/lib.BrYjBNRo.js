import{t as Dd}from"./rolldown-runtime.BKSLKJxA.js";import{Ft as te,Gn as Bt,It,X as cr,Yt as qt,Zt as vn,bn as ht,ct as pn,gn as xl,i as Td,it as ne,rn as qe,st as Ad,x as ut,xn as Ud,yn as ft}from"./shared.D_978q6f.js";import"./disclose-version.BxeJT8TC.js";import{H as go,K as Fd,P as Fi,Y as Tt,et as dt,i as Nt,n as K,nt as qr,o as Zr,r as Pt,s as mr,tt as Qt}from"./client.D3-AfC3B.js";import{t as bo}from"./index-client.diArm5lk.js";import{An as ia,Ao as la,Bo as mt,Br as Sl,C as Qn,Ca as Ld,Da as _o,Et as St,Fa as Cl,Fi as Ri,Fo as Ei,Gr as Bi,Hn as kl,Hr as Nr,I as Pl,Ii as qn,It as Ml,Jn as Ra,Jo as eo,L as Od,La as Id,Li as xs,Ln as Rd,Mn as Bd,N as Dt,Oo as se,P as Nd,Ra as gr,Ro as Vd,Rr as Xn,Sa as Gd,Tr as zd,Ur as di,Vn as wo,Vo as Zn,Vr as Pn,Wa as jd,Wn as El,Wr as hi,Ya as Dl,Yt as ui,_ as Rt,_a as Tl,a as Vt,an as Wd,bn as Ss,bt as Cs,c as Hd,dt as Xd,ei as lr,ga as Kd,gt as ks,ho as Al,hr as Ba,jo as Ps,l as et,lt as Ni,mi as Mn,mo as yo,mt as kn,n as Yd,o as Ms,pi as qd,pr as Na,pt as Ct,qa as Zd,ro as Jd,s as kt,si as xo,t as ca,ui as So,un as Va,vi as Ul,wt as Fl,x as Qd,xn as Yr,xr as aa,y as $d,yi as eh,zo as At}from"./lib.qMYynxoc.js";import{C as th,D as rh,E as nh,J as ih,N as ah,P as Ll,S as oh,T as sh,X as lh,Y as ch,Z as uh,b as dh,lt as Ol,st as hh,w as fh,x as ph,y as vh}from"./bvh.svelte.CPicBwnj.js";import{i as mh}from"./GLTFLoader.D1uhtwQw.js";var gh=new Set(["$$slots","$$events","$$legacy","sheet","textureUrl","dataUrl","animation","loop","autoplay","fps","filter","alphaTest","delay","transparent","flipX","startFrame","endFrame","rows","columns","totalFrames","is","visible","ref","onload","onstart","onend","onloop"]),bh=qr("<!> <!>",1);function cg(i,t){ht(t,!0);const u=()=>mr(O,"$parent",m),[m,r]=Zr();let e=K(t,"dataUrl",3,""),a=K(t,"animation",3,""),s=K(t,"loop",3,!0),l=K(t,"autoplay",3,!0),o=K(t,"fps",3,10),h=K(t,"filter",3,"nearest"),p=K(t,"alphaTest",3,.1),v=K(t,"delay",3,0),g=K(t,"transparent",3,!0),_=K(t,"flipX",3,!1),b=K(t,"startFrame",3,0),w=K(t,"endFrame",3,void 0),x=K(t,"rows",3,1),P=K(t,"columns",3,void 0),C=K(t,"totalFrames",3,0),y=K(t,"visible",3,!0),k=K(t,"ref",15),E=Pt(t,gh);const{colorSpace:T,invalidate:D}=kt(),O=Qn(),F=qe(()=>u()!==void 0&&Rt(u(),"Mesh")),J=qe(()=>t.is??(ne(F)?new di:new Jd));let M=vn(void 0);const L=(G,X)=>{if(!ne(M))return;const{rects:W}=G,Y=X*4,re=W[Y+2];ne(M).matrix.setUvTransform(_()?W[Y]+re:W[Y],W[Y+1],_()?-re:re,W[Y+3],0,0,0)},A=hh({get sheet(){return t.sheet},get source(){return t.textureUrl?{textureUrl:t.textureUrl,dataUrl:e(),rows:x(),columns:P(),totalFrames:C()}:void 0},get animation(){return a()},get startFrame(){return b()},get endFrame(){return w()},get autoplay(){return l()},get loop(){return s()},get fps(){return o()},get delay(){return v()},get onload(){return t.onload},get onstart(){return t.onstart},get onend(){return t.onend},get onloop(){return t.onloop}},L);te(()=>{const G=A.sheet,X=h();if(!G){qt(M,void 0);return}const W=G.acquireTexture(X).clone();return W.colorSpace=T.current,W.matrixAutoUpdate=!1,W.needsUpdate=!0,qt(M,W),()=>{qt(M,void 0),W.dispose(),G.releaseTexture(X)}});const B=qe(()=>ne(M)!==void 0&&A.frame>=0);let I=vn(void 0);const ee=qe(()=>ne(M)!==void 0);te(()=>{ne(ee),ne(J).needsUpdate=!0,ne(I)&&(ne(I).needsUpdate=!0)}),te(()=>{ne(M)&&A.sheet&&A.frame>=0&&(L(A.sheet,A.frame),D())});var H={play:A.play,pause:A.pause},j=Qt(),U=ut(j),R=G=>{var X=bh(),W=ut(X);{let re=qe(()=>ne(M)??null),ge=qe(()=>y()&&ne(B));et(W,Nt({get is(){return ne(J)},get map(){return ne(re)},toneMapped:!1,get side(){return 2},get shadowSide(){return 2},get transparent(){return g()},get alphaTest(){return p()}},()=>E,{get visible(){return ne(ge)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/AnimatedSpriteMaterial/AnimatedSpriteMaterial.svelte",index:0},get ref(){return k()},set ref(fe){k(fe)}}))}var Y=cr(W,2);{let re=qe(()=>ne(M)??null);Fi(Y,()=>et.MeshDepthMaterial,(ge,fe)=>{fe(ge,{attach:"customDepthMaterial",get depthPacking(){return Ri},get map(){return ne(re)},get alphaTest(){return p()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/AnimatedSpriteMaterial/AnimatedSpriteMaterial.svelte",index:1},get ref(){return ne(I)},set ref(Q){qt(I,Q)}})})}dt(G,X)},V=G=>{{let X=qe(()=>ne(M)??null),W=qe(()=>y()&&ne(B));et(G,Nt({get is(){return ne(J)},get map(){return ne(X)},toneMapped:!1,get transparent(){return g()},get alphaTest(){return p()}},()=>E,{get visible(){return ne(W)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/AnimatedSpriteMaterial/AnimatedSpriteMaterial.svelte",index:2},get ref(){return k()},set ref(Y){k(Y)}}))}};go(U,G=>{ne(F)?G(R):G(V,-1)}),dt(i,j);var N=ft(H);return r(),N}var _h=class{constructor(i,t=" .:-=+*#%@",u={}){const m=u.resolution||.15,r=u.scale||1,e=u.color||!1,a=u.alpha||!1,s=u.block||!1,l=u.invert||!1,o=u.strResolution||"low";let h,p;const v=document.createElement("div");v.style.cursor="default";const g=document.createElement("table");v.appendChild(g);let _,b,w;this.setSize=function(A,B){h=A,p=B,i.setSize(A,B),x()},this.render=function(A,B){i.render(A,B),L(g)},this.domElement=v;function x(){_=Math.floor(h*m),b=Math.floor(p*m),T.width=_,T.height=b,w=i.domElement,w.style.backgroundColor&&(g.rows[0].cells[0].style.backgroundColor=w.style.backgroundColor,g.rows[0].cells[0].style.color=w.style.color),g.cellSpacing="0",g.cellPadding="0";const A=g.style;A.whiteSpace="pre",A.margin="0px",A.padding="0px",A.letterSpacing=M+"px",A.fontFamily=k,A.fontSize=F+"px",A.lineHeight=J+"px",A.textAlign="left",A.textDecoration="none"}const P={"&":"&amp;","<":"&lt;",">":"&gt;"},C=/[&<>]/g;function y(A){return A.replace(C,B=>P[B])}const k="courier new, monospace",E=i.domElement,T=document.createElement("canvas");if(!T.getContext)return;const D=T.getContext("2d");if(!D.getImageData)return;let O;if(t)O=t.split("").map(y);else{const A=" .,:;i1tfLCG08@".split(""),B=" CGO08@".split("");O=e?B:A}const F=2/m*r,J=2/m*r;let M=0;if(o=="low")switch(r){case 1:M=-1;break;case 2:case 3:M=-2.1;break;case 4:M=-3.1;break;case 5:M=-4.15}if(o=="medium")switch(r){case 1:M=0;break;case 2:M=-1;break;case 3:M=-1.04;break;case 4:case 5:M=-2.1}if(o=="high")switch(r){case 1:case 2:M=0;break;case 3:case 4:case 5:M=-1}function L(A){D.clearRect(0,0,_,b),D.drawImage(E,0,0,_,b);const B=D.getImageData(0,0,_,b).data;let I="";const ee=O.length-1;for(let H=0;H<b;H+=2){for(let j=0;j<_;j++){const U=(H*_+j)*4,R=B[U],V=B[U+1],N=B[U+2],G=B[U+3];let X=(.3*R+.59*V+.11*N)/255;G==0&&(X=1);let W=Math.round((1-X)*ee);l&&(W=ee-W);let Y=O[W];(Y===void 0||Y==" ")&&(Y="&nbsp;"),e?I+="<span style='color:rgb("+R+","+V+","+N+");"+(s?"background-color:rgb("+R+","+V+","+N+");":"")+(a?"opacity:"+G/255+";":"")+"'>"+Y+"</span>":I+=Y}I+="<br/>"}A.innerHTML=`<tr><td style="display:block;width:${h}px;height:${p}px;overflow:hidden">${I}</td></tr>`}}};function ug(i,t){ht(t,!0);const u=" .:-+*=%@#";let m=K(t,"autoRender",3,!0),r=K(t,"bgColor",3,"#000000"),e=K(t,"characters",3,u),a=K(t,"fgColor",3,"#ffffff"),s=K(t,"options",19,()=>({}));const{autoRender:l,camera:o,renderStage:h,renderer:p,canvas:v,dom:g,scene:_,size:b}=kt(),w=qe(()=>e()||u),x=qe(()=>{const F=new _h(p,ne(w),s());return F.domElement.style.position="absolute",F.domElement.style.top="0px",F.domElement.style.left="0px",F.domElement.style.pointerEvents="none",F}),P=()=>ne(x),C=bo(b);te(()=>{ne(x).setSize(C.current.width,C.current.height)}),te(()=>{ne(x).domElement.style.color=a()}),te(()=>{ne(x).domElement.style.backgroundColor=r()}),te(()=>{v.style.opacity="0";const F=ne(x).domElement;return g.appendChild(F),()=>{v.style.opacity="1",g.removeChild(F)}});let y=vn(!1);Vt(()=>{ne(x).render(t.scene??_,t.camera??o.current)},{autoInvalidate:!1,stage:h,running:()=>ne(y)});const k=()=>{qt(y,!0),t.onstart?.()},E=()=>{qt(y,!1),t.onstop?.()};te(()=>{if(m())return k(),()=>{E()}}),te(()=>{const F=l.current;return l.set(!m()),()=>{l.set(F)}});var T={getEffect:P,start:k,stop:E},D=Qt(),O=ut(D);return Tt(O,()=>t.children??Bt,()=>({asciiEffect:ne(x)})),dt(i,D),ft(T)}var wh=new Set(["$$slots","$$events","$$legacy","controls","renderTask","ref","onstart","onchange","onend","placement","size","offset","id","className","animated","speed"]);function dg(i,t){ht(t,!0);const u=()=>mr(g,"$parent",e),m=()=>mr(_,"$camera",e),r=()=>mr(C,"$canvasSize",e),[e,a]=Zr();let s=K(t,"ref",15),l=K(t,"placement",3,"bottom-left"),o=K(t,"size",3,86),h=K(t,"animated",3,!0),p=K(t,"speed",3,1),v=Pt(t,wh);const g=Qn(),{camera:_,renderer:b,dom:w,autoRenderTask:x,shouldRender:P,size:C,invalidate:y}=kt(),k=new uh(_.current,b,pn(()=>({container:w,placement:l(),size:o(),offset:t.offset,id:t.id,className:t.className,animated:h(),speed:p(),...v})));s(k);let E=!1;te(()=>{const L={...v};if(!E){E=!0;return}pn(()=>{k.set({container:w,placement:l(),size:o(),offset:t.offset,id:t.id,className:t.className,animated:h(),speed:p(),...L}),y()})}),te(()=>{k.animated=h(),k.speed=p(),k.setLayout({placement:l(),size:o(),offset:t.offset}),t.id!==void 0&&(k.domElement.id=t.id),t.className!==void 0&&(k.domElement.className=t.className),y()}),te(()=>()=>k.dispose());const T=new Zn,D=qe(()=>t.controls??u()),O=pn(()=>t.renderTask);Vt(O?.key??Symbol("threlte-extras-gizmo-render"),()=>{if(P()){const L=b.toneMapping;b.getViewport(T),b.toneMapping=0,k.render(),b.setViewport(T),b.toneMapping=L}},{autoInvalidate:!1,...O??{after:x}}),te(()=>{k.camera=m()}),te(()=>{if(ne(D))if(ne(D)instanceof lh||ne(D)instanceof ch){k.target=ne(D).target;const L=()=>{k.update(!1)};return ne(D).addEventListener("change",L),()=>ne(D).removeEventListener("change",L)}else{const L=()=>{"getTarget"in ne(D)&&typeof ne(D).getTarget=="function"&&(ne(D).getTarget(k.target),k.update())},A=()=>{ne(D).setPosition(..._.current.position.toArray())};return k.addEventListener("change",A),ne(D).addEventListener("update",L),()=>{k.removeEventListener("change",A),ne(D).removeEventListener("update",L)}}});const F=L=>{ne(D).enabled=!1,t.onstart?.(L)},J=L=>{y(),t.onchange?.(L)},M=L=>{ne(D).enabled=!0,t.onend?.(L)};te(()=>(k.addEventListener("start",F),k.addEventListener("change",J),k.addEventListener("end",M),()=>{k.removeEventListener("start",F),k.removeEventListener("change",J),k.removeEventListener("end",M)})),te(()=>{r()&&(k.update(),y())}),ft(),a()}var yh={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`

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

		}`},xh={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`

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

		}`},Sh=new Set(["$$slots","$$events","$$legacy","opacity","width","height","blur","far","smooth","resolution","frames","scale","color","depthWrite","ref","children"]),Ch=qr("<!> <!> <!>",1);function hg(i,t){ht(t,!0);const u=()=>mr(y,"$colorSpace",m),[m,r]=Zr();let e=K(t,"opacity",3,1),a=K(t,"width",3,1),s=K(t,"height",3,1),l=K(t,"blur",3,1),o=K(t,"far",3,10),h=K(t,"smooth",3,!0),p=K(t,"resolution",3,512),v=K(t,"frames",3,1/0),g=K(t,"scale",3,10),_=K(t,"color",3,"#000000"),b=K(t,"depthWrite",3,!1),w=K(t,"ref",15),x=Pt(t,Sh);const{scene:P,renderer:C,colorSpace:y}=kt(),k=new ia,E=qe(()=>a()*(Array.isArray(g())?g()[0]:g()||1)),T=qe(()=>s()*(Array.isArray(g())?g()[1]:g()||1)),D=pn(()=>p()),O=new eo(D,D);O.texture.generateMipmaps=!1,te(()=>{O.texture.colorSpace=u()});const F=new eo(D,D);F.texture.generateMipmaps=!1,te(()=>{O.setSize(p(),p()),F.setSize(p(),p())});const J=qe(()=>new Mn(ne(E),ne(T)).rotateX(Math.PI/2)),M=new Nr;te(()=>{M.geometry=ne(J)});const L=qe(()=>{const X=_(),W=new hi({depthTest:!1,depthWrite:!1});return W.onBeforeCompile=Y=>{Y.uniforms={...Y.uniforms,uColor:{value:new St(X).convertSRGBToLinear()}},Y.fragmentShader=`uniform vec3 uColor;
${Y.fragmentShader}`,Y.fragmentShader=Y.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( uColor, ( 1.0 - fragCoordZ ) * 1.0 );"),Y.fragmentShader=Y.fragmentShader.replace("vec4(vec3(1.0-fragCoordZ),opacity);","vec4(uColor,(1.0-fragCoordZ)*1.0);")},W}),A=new gr({...yh,depthTest:!1}),B=new gr({...xh,depthTest:!1}),I=qe(()=>new So(-ne(E)/2,ne(E)/2,ne(T)/2,-ne(T)/2,0,o()));te(()=>{ne(I).updateProjectionMatrix()});const ee=qe(()=>new di({map:O.texture,transparent:!0,opacity:e(),depthWrite:b()})),H=X=>{M.visible=!0,M.material=A,A.uniforms.tDiffuse.value=O.texture,A.uniforms.h.value=X*1/256,C.setRenderTarget(F),C.render(M,ne(I)),M.material=B,B.uniforms.tDiffuse.value=F.texture,B.uniforms.v.value=X*1/256,C.setRenderTarget(O),C.render(M,ne(I)),M.visible=!1},j=()=>{const X=P.background;P.background=null;const W=P.overrideMaterial;P.overrideMaterial=ne(L);const Y=C.getClearAlpha();C.setClearAlpha(0),C.setRenderTarget(O),C.render(P,ne(I)),P.overrideMaterial=W,H(l()),h()&&H(l()*.4),C.setRenderTarget(null),P.background=X,C.setClearAlpha(Y)},U=()=>{j()},R=qe(()=>v()===Number.POSITIVE_INFINITY);Vt(j,{running:()=>ne(R)});let V=0;Vt(()=>{j(),V+=1},{running:()=>!ne(R)&&V<v()}),Fd(()=>{O.dispose(),F.dispose(),ne(J).dispose(),ne(L).dispose(),A.dispose(),B.dispose(),ne(ee).dispose()});var N={refresh:U};et(i,Nt({get is(){return k}},()=>x,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:0},get ref(){return w()},set ref(X){w(X)},children:(X,W)=>{var Y=Qt(),re=ut(Y);Fi(re,()=>et.Group,(ge,fe)=>{fe(ge,{"rotation.x":Math.PI/2,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:1},children:(Q,_e)=>{var Me=Ch(),ue=ut(Me);Fi(ue,()=>et.Mesh,(Z,de)=>{de(Z,{"scale.y":-1,"rotation.x":-Math.PI/2,get material(){return ne(ee)},get geometry(){return ne(J)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:2}})});var we=cr(ue,2);et(we,{get is(){return ne(I)},manual:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:3}});var me=cr(we,2);Tt(me,()=>t.children??Bt,()=>({ref:k})),dt(Q,Me)},$$slots:{default:!0}})}),dt(X,Y)},$$slots:{default:!0}}));var G=ft(N);return r(),G}var Il=(i,t,u)=>{const m=qe(()=>i()??.1),r=qe(()=>t()??1e3),e=qe(()=>u()??256),a=new Pl(pn(()=>ne(e))),s=new Ml(pn(()=>ne(m)),pn(()=>ne(r)),a);return te(()=>{a.setSize(ne(e),ne(e))}),te(()=>{for(const l of s.children)Rt(l,"PerspectiveCamera")&&(l.near=ne(m),l.far=ne(r),l.updateProjectionMatrix())}),te(()=>()=>{a.dispose()}),{camera:s,renderTarget:a}},kh=qr("<!> <!>",1);function fg(i,t){ht(t,!0);const u=kt();let m=K(t,"far",3,1e3),r=K(t,"frames",3,1/0),e=K(t,"isBackground",3,!1),a=K(t,"isEnvironment",3,!0),s=K(t,"near",3,.1),l=K(t,"resolution",3,256),o=K(t,"scene",19,()=>u.scene);const{scene:h}=$d(),{camera:p,renderTarget:v}=Il(()=>s(),()=>m(),()=>l());ih(()=>o(),()=>v.texture,()=>e(),()=>a());const g=()=>{p.update(u.renderer,h)};let _=vn(!1),b=0;Vt(()=>{b<r()?(g(),b+=1):(qt(_,!1),t.onupdatestop?.())},{running:()=>ne(_)});const w=()=>{ne(_)&&t.onupdatestop?.(),b=0,qt(_,!0),t.onupdatestart?.()};ca(()=>[m(),s(),r(),l()],w);var x={camera:p,renderTarget:v,update:g,restart:w};{let P=qe(()=>t.visible?void 0:!1);et(i,{get is(){return h},get attach(){return ne(P)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/environment/VirtualEnvironment/VirtualEnvironment.svelte",index:0},children:(C,y)=>{var k=kh(),E=ut(k);et(E,{get is(){return p},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/environment/VirtualEnvironment/VirtualEnvironment.svelte",index:1}});var T=cr(E,2);Tt(T,()=>t.children??Bt,()=>({camera:p,renderTarget:v,restart:w,update:g})),dt(C,k)},$$slots:{default:!0}})}return ft(x)}var Rl=i=>{const t=i;return typeof t?.width=="number"&&typeof t.height=="number"?t:void 0},Ph=`
varying vec2 vUv;
varying vec2 vPos;
void main () {
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  vUv = uv;
  vPos = position.xy;
}
`,Mh=`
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
`,Eh=new Set(["$$slots","$$events","$$legacy","color","zoom","radius","alphaThreshold","alphaSmoothing","brightness","contrast","hue","saturation","lightness","negative","opacity","toneMapped","transparent","texture","monochromeColor","monochromeStrength","colorProcessingTexture","side","url","ref","children"]);function pg(i,t){ht(t,!0);const u=()=>mr(T,"$size",m),[m,r]=Zr();let e=K(t,"color",3,"white"),a=K(t,"zoom",3,1),s=K(t,"radius",3,0),l=K(t,"alphaThreshold",3,0),o=K(t,"alphaSmoothing",3,.1),h=K(t,"brightness",3,0),p=K(t,"contrast",3,0),v=K(t,"hue",3,0),g=K(t,"saturation",3,0),_=K(t,"lightness",3,0),b=K(t,"negative",3,!1),w=K(t,"opacity",3,1),x=K(t,"toneMapped",3,!0),P=K(t,"transparent",3,!1),C=K(t,"ref",15),y=Pt(t,Eh);const{invalidate:k,renderer:E,size:T}=kt(),D=Ol(),O=Yd(Al);let F=vn(void 0),J=0;te(()=>{const B=t.url,I=t.texture,ee=++J;if(!B){qt(F,I,!0);return}const H=O.load(B,{transform:j=>(j.colorSpace=E.outputColorSpace,j.needsUpdate=!0,j)}).catch(j=>{if(ee===J)throw j});D(H).then(j=>{ee===J&&qt(F,j,!0)},()=>{ee===J&&qt(F,void 0)})});const M=Qn(),L={color:new se(new St),scale:new se(new At),imageBounds:new se(new At(1,1)),resolution:new se(1024),map:new se(null),zoom:new se(1),radius:new se(0),alphaThreshold:new se(0),alphaSmoothing:new se(.1),brightness:new se(0),contrast:new se(0),monochromeColor:new se(new St),monochromeStrength:new se(0),negative:new se(0),opacity:new se(1),hsl:new se(new mt),colorProccessingTexture:new se(null),colorProcessingTextureOverride:new se(0),colorProcessingEnabled:new se(1)},A=new gr({uniforms:L,vertexShader:Ph,fragmentShader:Mh});te(()=>{t.side&&(A.side=t.side,k())}),te(()=>{L.color.value.set(e()),k()}),te(()=>{const B=Rl(ne(F)?.image);L.imageBounds.value.set(B?.width??0,B?.height??0),k()}),te(()=>{L.resolution.value=Math.max(u().width,u().height),k()}),te(()=>{L.zoom.value=a(),k()}),te(()=>{L.radius.value=s(),k()}),te(()=>{L.opacity.value=w(),k()}),te(()=>{L.alphaThreshold.value=l(),k()}),te(()=>{L.alphaSmoothing.value=o(),k()}),te(()=>{L.brightness.value=h(),k()}),te(()=>{L.contrast.value=p(),k()}),te(()=>{L.hsl.value.x=v(),k()}),te(()=>{L.hsl.value.y=g(),k()}),te(()=>{L.hsl.value.z=_(),k()}),te(()=>{L.negative.value=b()?1:0,k()}),te(()=>{L.map.value=ne(F)??null,k()}),te(()=>{L.colorProccessingTexture.value=t.colorProcessingTexture??null,k()}),te(()=>{L.colorProcessingTextureOverride.value=t.colorProcessingTexture?1:0,k()}),te(()=>{t.monochromeColor!==void 0?(L.monochromeColor.value.set(t.monochromeColor),L.monochromeStrength.value=t.monochromeStrength??1):L.monochromeStrength.value=0,k()}),te(()=>{let B=0;const I=(t.monochromeColor?1:0)*(t.monochromeStrength===void 0?1:t.monochromeStrength);for(const ee of[h(),p(),v(),g(),_(),I,t.colorProcessingTexture?1:0])if(ee!==0){B=1;break}L.colorProcessingEnabled.value=B,k()}),Vt(()=>{const B=M.current;if(!Rt(B,"Mesh"))return;L.scale.value.set(B.scale.x,B.scale.y);const I=B.geometry;if(I!==void 0&&"parameters"in I){const{width:ee,height:H}=I.parameters;L.scale.value.set(L.scale.value.x*ee,L.scale.value.y*H)}},{autoInvalidate:!1}),et(i,Nt({get is(){return A},get toneMapped(){return x()},get transparent(){return P()}},()=>y,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ImageMaterial/ImageMaterial.svelte",index:0},get ref(){return C()},set ref(B){C(B)},children:(B,I)=>{var ee=Qt(),H=ut(ee);Tt(H,()=>t.children??Bt,()=>({ref:A})),dt(B,ee)},$$slots:{default:!0}})),ft(),r()}var Dh=`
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
`,Th=`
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
`,Ah=new Set(["$$slots","$$events","$$legacy","cellSize","sectionSize","cellColor","sectionColor","backgroundColor","backgroundOpacity","fadeDistance","fadeStrength","cellThickness","sectionThickness","plane","gridSize","followCamera","infiniteGrid","fadeOrigin","side","depthWrite","type","axis","maxRadius","cellDividers","sectionDividers","ref","children"]),Uh=qr("<!> <!>",1);function vg(i,t){ht(t,!0);let u=K(t,"cellSize",3,1),m=K(t,"sectionSize",3,10),r=K(t,"cellColor",3,"#000000"),e=K(t,"sectionColor",3,"#0000ee"),a=K(t,"backgroundColor",3,"#dadada"),s=K(t,"backgroundOpacity",3,0),l=K(t,"fadeDistance",3,100),o=K(t,"fadeStrength",3,1),h=K(t,"cellThickness",3,1),p=K(t,"sectionThickness",3,2),v=K(t,"plane",3,"xz"),g=K(t,"gridSize",19,()=>[20,20]),_=K(t,"followCamera",3,!1),b=K(t,"infiniteGrid",3,!1),w=K(t,"side",3,2),x=K(t,"depthWrite",3,!1),P=K(t,"type",3,"grid"),C=K(t,"axis",3,"x"),y=K(t,"maxRadius",3,0),k=K(t,"cellDividers",3,6),E=K(t,"sectionDividers",3,2),T=K(t,"ref",15),D=Pt(t,Ah);const O=new Nr,{invalidate:F,camera:J}=kt(),M=new qd,L=new mt(0,1,0),A=new mt(0,0,0),B=new mt,I={x:0,y:1,z:2},ee={xz:{axes:"xzy",normal:[0,1,0]},xy:{axes:"xyz",normal:[0,0,1]},zy:{axes:"zyx",normal:[1,0,0]}},H={grid:0,lines:1,circular:2,polar:3},j={cellSize:new se(1),sectionSize:new se(10),cellColor:new se(new St("#000000")),sectionColor:new se(new St("#0000ee")),backgroundColor:new se(new St("#dadada")),backgroundOpacity:new se(0),fadeDistance:new se(100),fadeStrength:new se(1),fadeOrigin:new se(new mt),cellThickness:new se(1),sectionThickness:new se(2),infiniteGrid:new se(!1),followCamera:new se(!1),coord0:new se(0),coord1:new se(2),coord2:new se(1),gridType:new se(H.grid),lineGridCoord:new se(I.x),circleGridMaxRadius:new se(0),polarCellDividers:new se(6),polarSectionDividers:new se(2),worldCamProjPosition:new se(new mt),worldPlanePosition:new se(new mt)};te(()=>{const{axes:U,normal:R}=ee[v()],V=U.charAt(0),N=U.charAt(1),G=U.charAt(2);j.coord0.value=I[V],j.coord1.value=I[N],j.coord2.value=I[G],L.set(R[0],R[1],R[2]),F()}),te(()=>{j.cellSize.value=u(),F()}),te(()=>{j.sectionSize.value=m(),F()}),te(()=>{j.cellColor.value.set(r()),F()}),te(()=>{j.sectionColor.value.set(e()),F()}),te(()=>{j.backgroundColor.value.set(a()),F()}),te(()=>{j.backgroundOpacity.value=s(),F()}),te(()=>{j.fadeDistance.value=l(),F()}),te(()=>{j.fadeStrength.value=o(),F()}),te(()=>{t.fadeOrigin&&(Rt(t.fadeOrigin,"Vector3")?j.fadeOrigin.value.copy(t.fadeOrigin):j.fadeOrigin.value.fromArray(t.fadeOrigin)),F()}),te(()=>{j.cellThickness.value=h(),F()}),te(()=>{j.sectionThickness.value=p(),F()}),te(()=>{j.followCamera.value=_(),F()}),te(()=>{j.infiniteGrid.value=b(),F()}),te(()=>{j.gridType.value=H[P()],j.lineGridCoord.value=I[C()],j.circleGridMaxRadius.value=y(),j.polarCellDividers.value=k(),j.polarSectionDividers.value=E(),F()}),Vt(()=>{M.setFromNormalAndCoplanarPoint(L,A).applyMatrix4(O.matrixWorld);const U=O.material,R=U.uniforms.worldCamProjPosition,V=U.uniforms.worldPlanePosition,N=U.uniforms.fadeOrigin,G=M.projectPoint(J.current.getWorldPosition(B),R.value);t.fadeOrigin||N.value.copy(G),_()&&V.value.set(0,0,0).applyMatrix4(O.matrixWorld)},{autoInvalidate:!1,running:()=>_()||!t.fadeOrigin}),et(i,Nt({get is(){return O},frustumCulled:!1},()=>D,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Grid/Grid.svelte",index:0},get ref(){return T()},set ref(U){T(U)},children:(U,R)=>{var V=Uh(),N=ut(V);Fi(N,()=>et.ShaderMaterial,(Y,re)=>{re(Y,{get fragmentShader(){return Th},get vertexShader(){return Dh},get uniforms(){return j},transparent:!0,get depthWrite(){return x()},polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,get side(){return w()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Grid/Grid.svelte",index:1}})});var G=cr(N,2),X=Y=>{var re=Qt(),ge=ut(re);Tt(ge,()=>t.children,()=>({ref:O})),dt(Y,re)},W=Y=>{var re=Qt(),ge=ut(re);{let fe=qe(()=>typeof g()=="number"?[g(),g()]:g());Fi(ge,()=>et.PlaneGeometry,(Q,_e)=>{_e(Q,{get args(){return ne(fe)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Grid/Grid.svelte",index:2}})})}dt(Y,re)};go(G,Y=>{t.children?Y(X):Y(W,-1)}),dt(U,V)},$$slots:{default:!0}})),ft()}var to=Dt.shadowmap_pars_fragment,oa=to.includes("unpackRGBAToDepth"),Es=oa?"unpackRGBAToDepth(texture2D(shadowMap, ":"texture2D(shadowMap, ",Ds=oa?"))":").r";function mg(i,t){ht(t,!0);const{renderer:u,scene:m}=kt();let r=K(t,"size",3,25),e=K(t,"focus",3,0),a=K(t,"samples",3,10);const s=qe(()=>r()*1.25),l=qe(()=>(1/a()).toFixed(8));let o=qe(()=>`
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
			float filterMult = 1.0 + penumbraRatio * float(${ne(s)});

			float shadow = 0.0;
			#pragma unroll_loop_start
			for (int i = 0; i < ${a()}; i++) {
				offset = offsets[ i ] * filterMult;
				shadow += step(zReceiver, ${Es}uv + offset${Ds});
			}
			#pragma unroll_loop_end

			return shadow * float(${ne(l)});
	}`);const h=v=>{u.properties.remove(v),v.needsUpdate=!0},p=()=>{m.traverse(v=>{const g=v.material;if(Array.isArray(g))for(const _ of g)Rt(_,"Material")&&h(_);else Rt(g,"Material")&&h(g)}),u.info.programs!==null&&(u.info.programs.length=0)};te(()=>{let v=null;return oa||(v=u.shadowMap.type,u.shadowMap.type=0),()=>{v!==null&&(u.shadowMap.type=v)}}),te(()=>{let v=to.replace("#ifdef USE_SHADOWMAP",`#ifdef USE_SHADOWMAP
${ne(o)}`);return oa?v=v.replace("#if defined( SHADOWMAP_TYPE_PCF )",`
return PCSS(shadowMap, shadowCoord);
#if defined( SHADOWMAP_TYPE_PCF )`):v=v.replace("float depth = texture2D( shadowMap, shadowCoord.xy ).r;",`return PCSS( shadowMap, shadowCoord );
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;`),Dt.shadowmap_pars_fragment=v,p(),()=>{Dt.shadowmap_pars_fragment=to,p()}}),ft()}var Fh=`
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
}`,Lh=`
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
}`,Oh=new Set(["$$slots","$$events","$$legacy","count","speed","opacity","color","size","scale","noise","children"]),Ih=qr("<!> <!> <!>",1);function gg(i,t){ht(t,!0);const u=()=>mr(l,"$dpr",m),[m,r]=Zr();let e=K(t,"count",3,100),a=K(t,"size",19,()=>Math.random()),s=Pt(t,Oh);const{dpr:l}=kt(),o=new mt,h=new St,p=x=>x!=null&&x.constructor===Float32Array,v=new kn;te(()=>{Array.isArray(t.scale)?o.fromArray(t.scale):o.setScalar(t.scale??1);const x=new Float32Array(e()*3);for(let P=0,C=e()*3;P<C;P+=3)x[P+0]=Xn.randFloatSpread(o.x),x[P+1]=Xn.randFloatSpread(o.y),x[P+2]=Xn.randFloatSpread(o.z);v.setAttribute("position",new Ct(x,3))}),te(()=>{const x=typeof a()=="number"?new Float32Array(e()).fill(a()):a()===void 0?Float32Array.from({length:e()},()=>Math.random()):a();v.setAttribute("size",new Ct(x,1))}),te(()=>{const x=typeof t.speed=="number"?new Float32Array(e()).fill(t.speed):t.speed===void 0?Float32Array.from({length:e()},()=>Math.random()):t.speed;v.setAttribute("speed",new Ct(x,1))}),te(()=>{const x=typeof t.opacity=="number"?new Float32Array(e()).fill(t.opacity):t.opacity===void 0?Float32Array.from({length:e()},()=>Math.random()):t.opacity;v.setAttribute("opacity",new Ct(x,1))}),te(()=>{const x=typeof t.noise=="number"?new Float32Array(e()*3).fill(t.noise):t.noise===void 0?Float32Array.from({length:e()*3},()=>Math.random()):Array.isArray(t.noise)?Float32Array.from({length:e()*3},(P,C)=>t.noise[C%3]):t.noise;v.setAttribute("noise",new Ct(x,3))}),te(()=>{if(p(t.color))v.setAttribute("color",new Ct(t.color,3));else{h.set(t.color??"white");const x=h.toArray(),P=Float32Array.from({length:e()*3},(C,y)=>x[y%3]);v.setAttribute("color",new Ct(P,3))}});const g={time:new se(0),pixelRatio:new se(1)},_=new gr({uniforms:g,vertexShader:Lh,fragmentShader:Fh,transparent:!0,depthWrite:!1});te(()=>{g.pixelRatio.value=u()});let b=0;Vt(x=>{b+=x,g.time.value=b});const w=new Ul;et(i,Nt({get is(){return w}},()=>s,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sparkles/Sparkles.svelte",index:0},children:(x,P)=>{var C=Ih(),y=ut(C);et(y,{get is(){return _},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sparkles/Sparkles.svelte",index:1}});var k=cr(y,2);et(k,{get is(){return v},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sparkles/Sparkles.svelte",index:2}});var E=cr(k,2);Tt(E,()=>t.children??Bt,()=>({ref:w})),dt(x,C)},$$slots:{default:!0}})),ft(),r()}var Rh=`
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
`,Bh=`
    #include <common>
    ${Dt.logdepthbuf_pars_vertex}
    ${Dt.fog_pars_vertex}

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

        ${Dt.logdepthbuf_vertex}
        ${Dt.fog_vertex}
    }
`,Nh=new Set(["$$slots","$$events","$$legacy","opacity","color","dashOffset","dashArray","dashRatio","attenuate","width","scaleDown","alphaMap","ref","children"]);function bg(i,t){ht(t,!0);const u=()=>mr(w,"$size",m),[m,r]=Zr();let e=K(t,"opacity",3,1),a=K(t,"color",3,"#ffffff"),s=K(t,"dashOffset",3,0),l=K(t,"dashArray",3,0),o=K(t,"dashRatio",3,0),h=K(t,"attenuate",3,!0),p=K(t,"width",3,1),v=K(t,"scaleDown",3,0),g=K(t,"ref",15),_=Pt(t,Nh),{invalidate:b,size:w}=kt();const x={lineWidth:new se(1),color:new se(new St("#ffffff")),opacity:new se(1),resolution:new se(new At(1,1)),sizeAttenuation:new se(1),dashArray:new se(0),useDash:new se(0),dashOffset:new se(0),dashRatio:new se(0),scaleDown:new se(0),alphaMap:new se(void 0),useAlphaMap:new se(0)},P=new gr({uniforms:x});te(()=>{x.lineWidth.value=p(),b()}),te(()=>{x.opacity.value=e(),b()}),te(()=>{x.resolution.value.set(u().width,u().height),b()}),te(()=>{x.sizeAttenuation.value=h()?1:0,b()}),te(()=>{x.dashArray.value=l(),x.useDash.value=l()>0?1:0,b()}),te(()=>{x.dashOffset.value=s(),b()}),te(()=>{x.dashRatio.value=o(),b()}),te(()=>{x.scaleDown.value=v()/10,b()}),te(()=>{x.alphaMap.value=t.alphaMap,x.useAlphaMap.value=t.alphaMap?1:0,b()}),te(()=>{x.color.value.set(a()),b()});var C={material:P};et(i,Nt({get is(){return P},get fragmentShader(){return Rh},get vertexShader(){return Bh}},()=>_,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshLine/MeshLineMaterial.svelte",index:0},get ref(){return g()},set ref(k){g(k)},children:(k,E)=>{var T=Qt(),D=ut(T);Tt(D,()=>t.children??Bt,()=>({ref:P})),dt(k,T)},$$slots:{default:!0}}));var y=ft(C);return r(),y}var Vh=`
    #include <opaque_fragment>
    vec2 cxy = 2.0 * gl_PointCoord - 1.0;
    float r = dot(cxy, cxy);
	    if (r > 1.0) discard;
	    float delta = fwidth(r);     
	    float mask = 1.0 - smoothstep(1.0 - delta, 1.0 + delta, r);
	    gl_FragColor.a = mask * gl_FragColor.a;
	  `,Gh=class extends eh{constructor(){super(),this.alphaToCoverage=!0,this.onBeforeCompile=(i,t)=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",Vh)}}},zh=new Set(["$$slots","$$events","$$legacy","children","ref"]);function _g(i,t){ht(t,!0);let u=K(t,"ref",15),m=Pt(t,zh);et(i,Nt({get is(){return Gh}},()=>m,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/PointsMaterial/PointsMaterial.svelte",index:0},get ref(){return u()},set ref(r){u(r)},children:(r,e)=>{var a=Qt(),s=ut(a);Tt(s,()=>t.children??Bt),dt(r,a)},$$slots:{default:!0}})),ft()}var Bl=class Nl extends Nr{constructor(){const t=Nl.SkyShader,u=new gr({name:t.name,uniforms:la.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new Xd(1,1,1),u),this.isSky=!0}};Bl.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new mt},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var jh=new Set(["$$slots","$$events","$$legacy","scale","turbidity","rayleigh","mieCoefficient","mieDirectionalG","elevation","azimuth","setEnvironment","cubeMapSize","webGLRenderTargetOptions","ref","children"]);function wg(i,t){ht(t,!0);let u=K(t,"scale",3,1e3),m=K(t,"turbidity",3,10),r=K(t,"rayleigh",3,3),e=K(t,"mieCoefficient",3,.005),a=K(t,"mieDirectionalG",3,.7),s=K(t,"elevation",3,2),l=K(t,"azimuth",3,180),o=K(t,"setEnvironment",3,!0),h=K(t,"cubeMapSize",3,128),p=K(t,"webGLRenderTargetOptions",19,()=>({})),v=K(t,"ref",15),g=Pt(t,jh);const _=new Bl,b=new mt,{uniforms:w}=_.material,{renderer:x,scene:P,invalidate:C}=kt();let y=vn(void 0),k;const E=()=>{qt(y,new Pl(h(),{type:Bd,generateMipmaps:!0,minFilter:zd,...p()})),k=new Ml(1,1.1,ne(y))},T=P.environment;te(()=>{o()&&ne(y)?(P.environment=ne(y).texture,C()):o()||(P.environment=T,C())});let D=vn(!1);Vt(()=>{_.scale.setScalar(u()),w.turbidity.value=m(),w.rayleigh.value=r(),w.mieCoefficient.value=e(),w.mieDirectionalG.value=a();const O=Xn.degToRad(90-s()),F=Xn.degToRad(l());b.setFromSphericalCoords(1,O,F),w.sunPosition.value.copy(b),o()&&((!ne(y)||!k)&&E(),k?.update(x,_)),C(),qt(D,!1)},{autoInvalidate:!1,running:()=>ne(D)}),ca.pre(()=>[u(),m(),r(),e(),a(),s(),l()],()=>{qt(D,!0)}),te(()=>()=>{_.material.dispose(),P.environment=T;try{ne(y)?.dispose()}catch(O){console.warn("Could not dispose renderTarget:",O)}}),et(i,Nt({get is(){return _}},()=>g,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Sky/Sky.svelte",index:0},get ref(){return v()},set ref(O){v(O)},children:(O,F)=>{var J=Qt(),M=ut(J);Tt(M,()=>t.children??Bt,()=>({ref:_,sunPosition:b,renderTarget:ne(y)})),dt(O,J)},$$slots:{default:!0}})),ft()}var Ts={lights_fragment_begin:`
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
	`+Dt.lights_pars_begin},As=new Pn,Ga=new Ll({webGL:!0}),fn=new mt,Wh=new mt,Ci=new Ni,za=[],ja=[],Wa=new Pn,Us=new Pn,Hh=new mt(0,1,0),Xh=class{constructor(i){this.camera=i.camera,this.parent=i.parent,this.cascades=i.cascades||3,this.maxFar=i.maxFar||1e5,this.mode=i.mode||"practical",this.shadowMapSize=i.shadowMapSize||2048,this.shadowBias=i.shadowBias||1e-6,this.lightDirection=i.lightDirection||new mt(1,-1,1).normalize(),this.lightIntensity=i.lightIntensity||3,this.lightNear=i.lightNear||1,this.lightFar=i.lightFar||2e3,this.lightMargin=i.lightMargin||200,this.customSplitsCallback=i.customSplitsCallback,this.fade=!1,this.mainFrustum=new Ll({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let i=0;i<this.cascades;i++){const t=new Wd(16777215,this.lightIntensity);t.castShadow=!0,t.shadow.mapSize.width=this.shadowMapSize,t.shadow.mapSize.height=this.shadowMapSize,t.shadow.camera.near=this.lightNear,t.shadow.camera.far=this.lightFar,t.shadow.bias=this.shadowBias,this.parent.add(t),this.parent.add(t.target),this.lights.push(t)}}_initCascades(){const i=this.camera;i.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(i.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){const i=this.frustums;for(let t=0;t<i.length;t++){const u=this.lights[t].shadow.camera,m=this.frustums[t],r=m.vertices.near,e=m.vertices.far,a=e[0];let s;a.distanceTo(e[2])>a.distanceTo(r[2])?s=e[2]:s=r[2];let l=a.distanceTo(s);if(this.fade){const o=this.camera,h=Math.max(o.far,this.maxFar),p=m.vertices.far[0].z/(h-o.near),v=.25*Math.pow(p,2)*(h-o.near);l+=v}u.left=-l/2,u.right=l/2,u.top=l/2,u.bottom=-l/2,u.updateProjectionMatrix()}}_getBreaks(){const i=this.camera,t=Math.min(i.far,this.maxFar);switch(this.breaks.length=0,this.mode){case"uniform":u(this.cascades,i.near,t,this.breaks);break;case"logarithmic":m(this.cascades,i.near,t,this.breaks);break;case"practical":r(this.cascades,i.near,t,.5,this.breaks);break;case"custom":this.customSplitsCallback===void 0&&console.error("CSM: Custom split scheme callback not defined."),this.customSplitsCallback(this.cascades,i.near,t,this.breaks)}function u(e,a,s,l){for(let o=1;o<e;o++)l.push((a+(s-a)*o/e)/s);l.push(1)}function m(e,a,s,l){for(let o=1;o<e;o++)l.push(a*(s/a)**(o/e)/s);l.push(1)}function r(e,a,s,l,o){za.length=0,ja.length=0,m(e,a,s,ja),u(e,a,s,za);for(let h=1;h<e;h++)o.push(Xn.lerp(za[h-1],ja[h-1],l));o.push(1)}}update(){const i=this.camera,t=this.frustums;Wa.lookAt(Wh,this.lightDirection,Hh),Us.copy(Wa).invert();for(let u=0;u<t.length;u++){const m=this.lights[u],r=m.shadow.camera,e=(r.right-r.left)/this.shadowMapSize,a=(r.top-r.bottom)/this.shadowMapSize;As.multiplyMatrices(Us,i.matrixWorld),t[u].toSpace(As,Ga);const s=Ga.vertices.near,l=Ga.vertices.far;Ci.makeEmpty();for(let o=0;o<4;o++)Ci.expandByPoint(s[o]),Ci.expandByPoint(l[o]);Ci.getCenter(fn),fn.z=Ci.max.z+this.lightMargin,fn.x=Math.floor(fn.x/e)*e,fn.y=Math.floor(fn.y/a)*a,fn.applyMatrix4(Wa),m.position.copy(fn),m.target.position.copy(fn),m.target.position.x+=this.lightDirection.x,m.target.position.y+=this.lightDirection.y,m.target.position.z+=this.lightDirection.z}}_injectInclude(){Dt.lights_fragment_begin=Ts.lights_fragment_begin,Dt.lights_pars_begin=Ts.lights_pars_begin}setupMaterial(i){i.defines=i.defines||{},i.defines.USE_CSM=1,i.defines.CSM_CASCADES=this.cascades,this.fade&&(i.defines.CSM_FADE="");const t=[],u=this,m=this.shaders;i.onBeforeCompile=function(r){const e=Math.min(u.camera.far,u.maxFar);u._getExtendedBreaks(t),r.uniforms.CSM_cascades={value:t},r.uniforms.cameraNear={value:u.camera.near},r.uniforms.shadowFar={value:e},m.set(i,r)},m.set(i,null)}_updateUniforms(){const i=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(t,u){if(t!==null){const m=t.uniforms;this._getExtendedBreaks(m.CSM_cascades.value),m.cameraNear.value=this.camera.near,m.shadowFar.value=i}!this.fade&&"CSM_FADE"in u.defines?(delete u.defines.CSM_FADE,u.needsUpdate=!0):this.fade&&!("CSM_FADE"in u.defines)&&(u.defines.CSM_FADE="",u.needsUpdate=!0)},this)}_getExtendedBreaks(i){for(;i.length<this.breaks.length;)i.push(new At);i.length=this.breaks.length;for(let t=0;t<this.cascades;t++){const u=this.breaks[t],m=this.breaks[t-1]||0;i[t].x=m,i[t].y=u}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let i=0;i<this.lights.length;i++)this.parent.remove(this.lights[i].target),this.parent.remove(this.lights[i])}dispose(){const i=this.shaders;i.forEach(function(t,u){delete u.onBeforeCompile,delete u.defines.USE_CSM,delete u.defines.CSM_CASCADES,delete u.defines.CSM_FADE,t!==null&&(delete t.uniforms.CSM_cascades,delete t.uniforms.cameraNear,delete t.uniforms.shadowFar),u.needsUpdate=!0}),i.clear()}},Kh=()=>{let i;const t=new Set,u=a=>Rt(a,"MeshStandardMaterial")||Rt(a,"MeshPhongMaterial"),m=a=>{t.has(a)||(t.add(a),i?.(a))},r=a=>{u(a)?m(a):Rt(a,"Mesh")&&(Array.isArray(a.material)?a.material.forEach(s=>{u(s)&&m(s)}):u(a.material)&&m(a.material))},e=a=>{i=a};return Hd("csm",a=>{te(()=>{r(a.ref)})}),te(()=>()=>i=void 0),{onNewMaterial:e,allMaterials:t}},Yh=qr("<!> <!>",1);function yg(i,t){ht(t,!0);const u=()=>mr(x,"$size",r),m=()=>mr(_,"$defaultCamera",r),[r,e]=Zr();let a=K(t,"enabled",3,!0),s=K(t,"lightDirection",19,()=>[1,-1,1]),l=K(t,"shadowNormalBias",3,0),o=K(t,"shadowIntensity",3,1),h=K(t,"shadowRadius",3,1),p=K(t,"shadowBlurSamples",3,8),v=K(t,"csm",15),g=K(t,"args",19,()=>({}));const{camera:_,invalidate:b,scene:w,size:x}=kt(),P=qe(()=>t.cascades??g().cascades??3),C=qe(()=>t.maxFar??g().maxFar??1e5),y=qe(()=>t.lightMargin??g().lightMargin??200),k=qe(()=>t.shadowMapSize??g().shadowMapSize??2048),E=qe(()=>t.shadowBias??g().shadowBias??1e-6),T=qe(()=>t.shadowNear??g().lightNear??1),D=qe(()=>t.shadowFar??g().lightFar??2e3),{onNewMaterial:O,allMaterials:F}=Kh(),J=I=>{if(t.mode===void 0)I.mode=g().mode??"practical",g().customSplitsCallback!==void 0&&(I.customSplitsCallback=g().customSplitsCallback);else if(typeof t.mode=="function"){const ee=t.mode;I.mode="custom",I.customSplitsCallback=(H,j,U,R)=>{R.push(...ee(H,j,U))}}else I.mode=t.mode};te(()=>{if(!a())return;const I=ne(P);return pn(()=>{const ee=new Xh({...g(),camera:t.camera??g().camera??_.current,parent:g().parent??w,cascades:I,maxFar:ne(C),lightMargin:ne(y),shadowMapSize:ne(k),shadowBias:ne(E),lightNear:ne(T),lightFar:ne(D)});J(ee),t.configure?.(ee);const H=j=>{ee.setupMaterial(j),j.needsUpdate=!0};for(const j of F)H(j);return O(H),v(ee),b(),()=>{O(void 0),v(void 0),ee.remove(),ee.dispose()}})}),Vt(()=>v()?.update(),{autoInvalidate:!1}),te(()=>{v()!==void 0&&(u(),v(v().camera=t.camera??m(),!0),v(v().maxFar=ne(C),!0),t.fade!==void 0&&v(v().fade=t.fade,!0),J(v()),v().updateFrustums(),b())}),te(()=>{if(v()===void 0)return;v(v().shadowMapSize=ne(k),!0);const I=v().lights.map(H=>H.shadow),ee=ah(I.length,ne(E));for(const[H,j]of I.entries())j.mapSize.width!==ne(k)&&(j.mapSize.setScalar(ne(k)),j.map?.dispose(),j.map=null,j.mapPass?.dispose(),j.mapPass=null),j.bias=ee[H],j.normalBias=l(),j.intensity=o(),j.radius=h(),j.blurSamples=p(),j.camera.near=ne(T),j.camera.far=ne(D),j.camera.updateProjectionMatrix();b()}),te(()=>{v()!==void 0&&(v(v().lightMargin=ne(y),!0),b())}),te(()=>{v()!==void 0&&(v().lightDirection.set(...s()).normalize(),b())}),te(()=>{if(v()!==void 0){for(const I of v().lights)t.intensity!==void 0?I.intensity=t.intensity:t.lightIntensity!==void 0&&(I.intensity=t.lightIntensity/Math.PI),t.color!==void 0?I.color.set(t.color):t.lightColor!==void 0&&I.color.set(t.lightColor);b()}});var M=Yh(),L=ut(M);Tt(L,()=>t.children??Bt);var A=cr(L,2),B=I=>{var ee=Qt(),H=ut(ee);Tt(H,()=>t.fallback??Bt),dt(I,ee)};go(A,I=>{a()||I(B)}),dt(i,M),ft(),e()}var qh=`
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

	${Dt.tonemapping_fragment}
	${Dt.colorspace_fragment}
}`,Zh=`varying vec3 vPosition;
varying vec3 vNormal;

void main() {
	vec4 modelPosition = modelMatrix * vec4(position, 1.0);
	gl_Position = projectionMatrix * viewMatrix * modelPosition;
	vec4 modelNormal = modelMatrix * vec4(normal, 0.0);
	vPosition = modelPosition.xyz;
	vNormal = modelNormal.xyz;
}`,Jh=new Set(["$$slots","$$events","$$legacy","falloff","glowInternalRadius","glowColor","glowSharpness","ref","children"]);function xg(i,t){ht(t,!0);let u=K(t,"falloff",3,.1),m=K(t,"glowInternalRadius",3,6),r=K(t,"glowColor",3,"green"),e=K(t,"glowSharpness",3,1),a=K(t,"ref",15),s=Pt(t,Jh);const l={falloffAmount:new se(.1),glowInternalRadius:new se(6),glowColor:new se(new St("white")),glowSharpness:new se(1)},o=new gr({uniforms:l,fragmentShader:qh,vertexShader:Zh,transparent:!0,blending:2,depthTest:!1}),{invalidate:h}=kt();te(()=>{o.uniforms.falloffAmount.value=u(),h()}),te(()=>{o.uniforms.glowInternalRadius.value=m(),h()}),te(()=>{o.uniforms.glowColor.value.set(r()),h()}),te(()=>{o.uniforms.glowSharpness.value=e(),h()}),et(i,Nt({get is(){return o}},()=>s,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/FakeGlowMaterial/FakeGlowMaterial.svelte",index:0},get ref(){return a()},set ref(p){a(p)},children:(p,v)=>{var g=Qt(),_=ut(g);Tt(_,()=>t.children??Bt,()=>({ref:o})),dt(p,g)},$$slots:{default:!0}})),ft()}var Qh=`
    float bayerDither2x2(vec2 v) {
      return mod(3.0 * v.y + 2.0 * v.x, 4.0);
    }
    float bayerDither4x4(vec2 v) {
      vec2 P1 = mod(v, 2.0);
      vec2 P2 = mod(floor(0.5 * v), 2.0);
      return 4.0 * bayerDither2x2(P1) + bayerDither2x2(P2);
    }
  `,Fs=(i,t)=>{i.onBeforeCompile=u=>{u.uniforms.uShadowOpacity=t.uShadowOpacity,u.uniforms.uAlphaMap=t.uAlphaMap,u.uniforms.uHasAlphaMap=t.uHasAlphaMap,u.fragmentShader=u.fragmentShader.replace("void main() {",`
          uniform float uShadowOpacity;
          uniform sampler2D uAlphaMap;
          uniform bool uHasAlphaMap;
          ${Qh}
          void main() {
        `),u.fragmentShader=u.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          float shadowAlpha = uShadowOpacity;
          #ifdef USE_UV
            if (uHasAlphaMap) shadowAlpha *= texture(uAlphaMap, vUv).x;
          #endif
          if ((bayerDither4x4(floor(mod(gl_FragCoord.xy, 4.0)))) / 16.0 >= shadowAlpha) discard;
        `)}},$h=new Set(["$$slots","$$events","$$legacy"]),ef=qr("<!> <!>",1);function Sg(i,t){ht(t,!0),Pt(t,$h);const u={uShadowOpacity:new se(1),uAlphaMap:new se(null),uHasAlphaMap:new se(!1)},m=new hi({depthPacking:Ri}),r=new Bi;Fs(m,u),Fs(r,u);const e=bo(Qd());Vt(()=>{const o=e.current;if(!Rt(o,"Mesh"))return;const h=o.material;if(!h)return;const p=t.opacity??h.opacity??1,v=t.alphaMap===!1?null:t.alphaMap??h.alphaMap??null;u.uShadowOpacity.value=p,u.uAlphaMap.value=v,u.uHasAlphaMap.value=v!==null});var a=ef(),s=ut(a);et(s,{get is(){return m},attach:"customDepthMaterial",threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ShadowAlpha/ShadowAlpha.svelte",index:0}});var l=cr(s,2);et(l,{get is(){return r},attach:"customDistanceMaterial",threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ShadowAlpha/ShadowAlpha.svelte",index:1}}),dt(i,a),ft()}var tf=`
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

	${Dt.tonemapping_fragment}
	${Dt.colorspace_fragment}
}`,rf=`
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
}`,nf=new Set(["$$slots","$$events","$$legacy","count","radius","depth","factor","saturation","lightness","speed","fade","opacity","rounded","ref","children"]),af=qr("<!> <!> <!>",1);function Cg(i,t){ht(t,!0);let u=K(t,"count",3,5e3),m=K(t,"radius",3,50),r=K(t,"depth",3,50),e=K(t,"factor",3,6),a=K(t,"saturation",3,1),s=K(t,"lightness",3,.8),l=K(t,"speed",3,0),o=K(t,"fade",3,!0),h=K(t,"opacity",3,1),p=K(t,"rounded",3,!1),v=K(t,"ref",15),g=Pt(t,nf);const{invalidate:_}=kt(),b=new Ul,w=new mt,x=new St,P=new kn,C=qe(()=>new Ct(new Float32Array(u()*3),3)),y=qe(()=>new Ct(new Float32Array(u()*3),3)),k=qe(()=>new Ct(new Float32Array(u()),1)),E=qe(()=>new Ct(new Float32Array(u()),1));te(()=>{P.setAttribute("position",ne(C)),P.setAttribute("color",ne(y)),P.setAttribute("size",ne(k)),P.setAttribute("phase",ne(E))}),te(()=>{for(let O=0;O<u();O+=1)ne(E).setX(O,Math.random());ne(E).needsUpdate=!0,_()}),te(()=>{const O=r()/u();let F=m()+r();for(let J=0;J<u();J+=1){F-=O*Math.random();const M=w.randomDirection().multiplyScalar(F);ne(C).setXYZ(J,M.x,M.y,M.z)}ne(C).needsUpdate=!0,_()}),te(()=>{for(let O=0;O<u();O+=1)ne(k).setX(O,(.5+.5*Math.random())*e());ne(k).needsUpdate=!0,_()}),te(()=>{for(let O=0;O<u();O+=1)x.setHSL(O/u(),a(),s()),ne(y).setXYZ(O,x.r,x.g,x.b);ne(y).needsUpdate=!0,_()});const T={time:new se(0),fade:new se(1),opacity:new se(1),rounded:new se(0)},D=new gr({uniforms:T,vertexShader:rf,fragmentShader:tf});Vt(O=>{T.time.value+=O*l(),_()},{running:()=>l()>0,autoInvalidate:!1}),te(()=>{T.fade.value=o()?1:0,_()}),te(()=>{T.opacity.value=h(),_()}),te(()=>{T.rounded.value=p()?1:0,_()}),et(i,Nt({get is(){return b}},()=>g,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Stars/Stars.svelte",index:0},get ref(){return v()},set ref(O){v(O)},children:(O,F)=>{var J=af(),M=ut(J);et(M,{get is(){return P},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Stars/Stars.svelte",index:1}});var L=cr(M,2);{let B=qe(()=>p()||h()<1);et(L,{get is(){return D},get blending(){return 2},depthWrite:!1,get transparent(){return ne(B)},vertexColors:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Stars/Stars.svelte",index:2}})}var A=cr(L,2);Tt(A,()=>t.children??Bt,()=>({ref:b})),dt(O,J)},$$slots:{default:!0}})),ft()}function of(i){switch(i){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function sf(i){switch(i){case 1:return Gd;case 2:return Kd;case 3:return qn;case 4:return qn}}function Ls(i){switch(i){case 1:return Ld;case 2:return Tl;case 3:return xs;case 4:return xs}}var Vl=class extends ui{constructor(){super(),this.minFilter=lr,this.magFilter=lr,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(i){const t=this.overrideItemSize,u=i.itemSize,m=i.count;if(t!==null){if(u*m%t!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");i.itemSize=t,i.count=m*u/t}const r=i.itemSize,e=i.count,a=i.normalized,s=i.array.constructor,l=s.BYTES_PER_ELEMENT;let o=this._forcedType,h=r;if(o===null)switch(s){case Float32Array:o=Yr;break;case Uint8Array:case Uint16Array:case Uint32Array:o=Ei;break;case Int8Array:case Int16Array:case Int32Array:o=Ra}let p,v,g,_,b=of(r);switch(o){case Yr:g=1,v=sf(r),a&&l===1?(_=s,b+="8",s===Uint8Array?p=Ps:(p=ks,b+="_SNORM")):(_=Float32Array,b+="32F",p=Yr);break;case Ra:b+=l*8+"I",g=a?Math.pow(2,s.BYTES_PER_ELEMENT*8-1):1,v=Ls(r),l===1?(_=Int8Array,p=ks):l===2?(_=Int16Array,p=jd):(_=Int32Array,p=Ra);break;case Ei:b+=l*8+"UI",g=a?Math.pow(2,s.BYTES_PER_ELEMENT*8-1):1,v=Ls(r),l===1?(_=Uint8Array,p=Ps):l===2?(_=Uint16Array,p=Vd):(_=Uint32Array,p=Ei)}h===3&&(v===1023||v===1033)&&(h=4);const w=Math.ceil(Math.sqrt(e))||1,x=h*w*w,P=new _(x),C=i.normalized;i.normalized=!1;for(let y=0;y<e;y++){const k=h*y;P[k]=i.getX(y)/g,r>=2&&(P[k+1]=i.getY(y)/g),r>=3&&(P[k+2]=i.getZ(y)/g,h===4&&(P[k+3]=1)),r>=4&&(P[k+3]=i.getW(y)/g)}i.normalized=C,this.internalFormat=b,this.format=v,this.type=p,this.image.width=w,this.image.height=w,this.image.data=P,this.needsUpdate=!0,this.dispose(),i.itemSize=u,i.count=m}},lf=class extends Vl{constructor(){super(),this._forcedType=Ei}},cf=class extends Vl{constructor(){super(),this._forcedType=Yr}},Os=class{constructor(){this.index=new lf,this.position=new cf,this.bvhBounds=new ui,this.bvhContents=new ui,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(i){const{geometry:t}=i;if(df(i,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),i.indirect){const u=i._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==u.length)if(t.index)this._cachedIndexAttr=t.index.clone();else{const m=dh(ph(t));this._cachedIndexAttr=new Ct(m,1,!1)}uf(t,u,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){const{index:i,position:t,bvhBounds:u,bvhContents:m}=this;i&&i.dispose(),t&&t.dispose(),u&&u.dispose(),m&&m.dispose()}};function uf(i,t,u){const m=u.array,r=i.index?i.index.array:null;for(let e=0,a=t.length;e<a;e++){const s=3*e,l=3*t[e];for(let o=0;o<3;o++)m[s+o]=r?r[l+o]:l+o}}function df(i,t,u){const m=i._roots;if(m.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");const r=m[0],e=new Uint16Array(r),a=new Uint32Array(r),s=new Float32Array(r),l=r.byteLength/32,o=2*Math.ceil(Math.sqrt(l/2)),h=new Float32Array(4*o*o),p=Math.ceil(Math.sqrt(l)),v=new Uint32Array(2*p*p);for(let g=0;g<l;g++){const _=g*32/4,b=_*2,w=oh(_);for(let x=0;x<3;x++)h[8*g+0+x]=s[w+0+x],h[8*g+4+x]=s[w+3+x];if(fh(b,e)){const x=th(b,e),P=sh(_,a),C=rh|x;v[g*2+0]=C,v[g*2+1]=P}else{const x=a[_+6],P=nh(_,a);v[g*2+0]=P,v[g*2+1]=x}}t.image.data=h,t.image.width=o,t.image.height=o,t.format=qn,t.type=Yr,t.internalFormat="RGBA32F",t.minFilter=lr,t.magFilter=lr,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),u.image.data=v,u.image.width=p,u.image.height=p,u.format=Tl,u.type=Ei,u.internalFormat="RG32UI",u.minFilter=lr,u.magFilter=lr,u.generateMipmaps=!1,u.needsUpdate=!0,u.dispose()}var hf=`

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
`,ff=`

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
`,pf=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`,vf=pf,mf=`
	${hf}
	${ff}
`,gf=`#define ENVMAP_TYPE_CUBE_UV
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
${vf}
${mf}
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
	${Dt.tonemapping_fragment}
	${Dt.colorspace_fragment}
}`,bf=`uniform mat4 viewMatrixInverse;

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
}`,_f=new Set(["$$slots","$$events","$$legacy","envMap","bounces","ior","fresnel","aberrationStrength","color","fastChroma","ref"]);function kg(i,t){ht(t,!0);const u=()=>mr(w,"$parent",m),[m,r]=Zr();let e=K(t,"bounces",3,2),a=K(t,"ior",3,2.4),s=K(t,"fresnel",3,0),l=K(t,"aberrationStrength",3,0),o=K(t,"color",3,"white"),h=K(t,"fastChroma",3,!0),p=K(t,"ref",15),v=Pt(t,_f);const{size:g,invalidate:_,camera:b}=kt(),w=Qn(),x={envMap:new se(void 0),bounces:new se(2),ior:new se(2.4),aberrationStrength:new se(0),fresnel:new se(0),correctMips:new se(!0),bvh:new se(new Os),color:new se(new St("white")),resolution:new se(new At),viewMatrixInverse:new se(new Pn),projectionMatrixInverse:new se(new Pn)},P=new gr({fragmentShader:gf,vertexShader:bf,uniforms:x,defines:{}}),C=y=>{const k=P.defines??{},E=Object.keys(k),T=Object.keys(y);(E.length!==T.length||T.some(D=>k[D]!==y[D]))&&(P.defines=y,P.needsUpdate=!0,_())};te(()=>{const y=Rt(t.envMap,"CubeTexture"),k=(Rl(y?t.envMap.image[0]:t.envMap?.image)?.width??1024)/4,E=Math.floor(Math.log2(k)),T=Math.pow(2,E),D=3*Math.max(T,112),O=4*T,F={CUBEUV_TEXEL_WIDTH:`${1/D}`,CUBEUV_TEXEL_HEIGHT:`${1/O}`,CUBEUV_MAX_MIP:`${E}.0`};y&&(F.ENVMAP_TYPE_CUBEM=""),l()>0&&(F.CHROMATIC_ABERRATIONS=""),h()&&(F.FAST_CHROMA=""),C(F)}),te(()=>{Rt(u(),"Mesh")&&(x.bvh.value=new Os,x.bvh.value.updateFrom(new vh(u().geometry.clone().toNonIndexed(),{strategy:2})))}),te(()=>{x.envMap.value=t.envMap,_()}),te(()=>{x.bounces.value=e(),_()}),te(()=>{x.ior.value=a(),_()}),te(()=>{x.fresnel.value=s(),_()}),te(()=>{x.aberrationStrength.value=l(),_()}),te(()=>{x.color.value.set(o()),_()}),te(()=>{x.resolution.value.set(g.current.width,g.current.height),_()}),Vt(()=>{x.viewMatrixInverse.value=b.current.matrixWorld,x.projectionMatrixInverse.value=b.current.projectionMatrixInverse},{autoInvalidate:!1}),et(i,Nt({get is(){return P}},()=>v,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshRefractionMaterial/MeshRefractionMaterial.svelte",index:0},get ref(){return p()},set ref(y){p(y)}})),ft(),r()}var wf=`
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
  `,yf="__wobble_v2",ro=(i,t,{withNormals:u})=>{i.uniforms.time=t.time,i.uniforms.factor=t.factor,i.uniforms.frequency=t.frequency,i.uniforms.noise=t.noise,i.uniforms.pulse=t.pulse,i.uniforms.drift=t.drift,i.uniforms.bendiness=t.bendiness,i.uniforms.axis=t.axis,i.uniforms.across1=t.across1,i.uniforms.across2=t.across2,i.uniforms.anchor=t.anchor,i.uniforms.hasAnchor=t.hasAnchor,i.uniforms.forceDirection=t.forceDirection,i.uniforms.hasForceDirection=t.hasForceDirection,i.vertexShader=`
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
      ${wf}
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
       ${u?"vec3 normalAcc = vNormal;":""}

       // Twist around the wobble axis. Skipped entirely when bendiness == 1
       // because the bend path fully replaces the position.
       if (bendiness < 1.0) {
         transformed = wobbleRotate(position, axis, theta);
         ${u?"normalAcc = wobbleRotate(vNormal, axis, theta);":""}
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
         ${u?"normalAcc = mix(normalAcc, wobbleRotate(vNormal, bendAxisVec, bendTheta), bendiness);":""}
       }

       ${u?"vNormal = normalAcc;":""}`)},xf=(i,t)=>{const u=i.onBeforeCompile,m=i.customProgramCacheKey;return i.onBeforeCompile=function(r,e){u.call(this,r,e),ro(r,t,{withNormals:!0})},i.customProgramCacheKey=function(){return`${m.call(this)}|${yf}`},i.needsUpdate=!0,()=>{i.onBeforeCompile=u,i.customProgramCacheKey=m,i.needsUpdate=!0}},Sf=(i,t)=>{const u=i.customDepthMaterial,m=i.customDistanceMaterial,r=new hi({depthPacking:Ri});r.onBeforeCompile=a=>ro(a,t,{withNormals:!1});const e=new Bi;return e.onBeforeCompile=a=>ro(a,t,{withNormals:!1}),i.customDepthMaterial=r,i.customDistanceMaterial=e,()=>{i.customDepthMaterial=u,i.customDistanceMaterial=m,r.dispose(),e.dispose()}};function Pg(i,t){ht(t,!0);const u=()=>mr(b,"$parent",m),[m,r]=Zr(),{invalidate:e}=kt();let a=K(t,"speed",3,1),s=K(t,"factor",3,1),l=K(t,"frequency",3,1),o=K(t,"noise",3,0),h=K(t,"pulse",3,0),p=K(t,"drift",3,0),v=K(t,"bendiness",3,0),g=K(t,"axis",19,()=>[0,1,0]),_=K(t,"shadow",3,!0);const b=Qn(),w={time:new se(0),factor:new se(1),frequency:new se(1),noise:new se(0),pulse:new se(0),drift:new se(0),bendiness:new se(0),axis:new se(new mt(0,1,0)),across1:new se(new mt(1,0,0)),across2:new se(new mt(0,0,1)),anchor:new se(0),hasAnchor:new se(!1),forceDirection:new se(new mt),hasForceDirection:new se(!1)},x=new mt;te(()=>{w.factor.value=s(),e()}),te(()=>{w.frequency.value=l(),e()}),te(()=>{w.noise.value=o(),e()}),te(()=>{w.pulse.value=h(),e()}),te(()=>{w.drift.value=p(),e()}),te(()=>{w.bendiness.value=v(),e()}),te(()=>{const P=w.axis.value.set(g()[0],g()[1],g()[2]).normalize();x.set(0,1,0),Math.abs(P.y)>=.9&&x.set(1,0,0),w.across1.value.crossVectors(P,x).normalize(),w.across2.value.crossVectors(P,w.across1.value),e()}),te(()=>{t.anchor===void 0?w.hasAnchor.value=!1:(w.anchor.value=t.anchor,w.hasAnchor.value=!0),e()}),te(()=>{t.forceDirection===void 0?w.hasForceDirection.value=!1:(w.forceDirection.value.set(t.forceDirection[0],t.forceDirection[1],t.forceDirection[2]),w.hasForceDirection.value=!0),e()}),te(()=>{t.time!==void 0&&(w.time.value=t.time,e())}),te(()=>{const P=u();if(!Rt(P,"Mesh")){console.error("<Wobble> must be placed inside a <T.Mesh>.");return}const C=t.material??P.material;if(!C)return;const y=(Array.isArray(C)?C:[C]).map(E=>xf(E,w)),k=_()?Sf(P,w):void 0;return()=>{y.forEach(E=>E()),k?.()}}),Vt(P=>{w.time.value+=P*a()},{running:()=>t.time===void 0&&a()!==0}),ft(),r()}var Cf=Dd(((i,t,u)=>{var m;(function(r,e){typeof i=="object"&&typeof t<"u"?e(i):typeof m=="function"&&m.amd?m(["exports"],e):(r=typeof globalThis<"u"?globalThis:r||self,e(r.Tweakpane={}))})(u,(function(r){"use strict";class e{constructor(n){const[c,f]=n.split("-"),S=c.split(".");this.major=parseInt(S[0],10),this.minor=parseInt(S[1],10),this.patch=parseInt(S[2],10),this.prerelease=f??null}toString(){const n=[this.major,this.minor,this.patch].join(".");return this.prerelease!==null?[n,this.prerelease].join("-"):n}}class a{constructor(n){this.controller_=n}get element(){return this.controller_.view.element}get disabled(){return this.controller_.viewProps.get("disabled")}set disabled(n){this.controller_.viewProps.set("disabled",n)}get hidden(){return this.controller_.viewProps.get("hidden")}set hidden(n){this.controller_.viewProps.set("hidden",n)}dispose(){this.controller_.viewProps.set("disposed",!0)}}class s{constructor(n){this.target=n}}class l extends s{constructor(n,c,f,S){super(n),this.value=c,this.presetKey=f,this.last=S??!0}}class o extends s{constructor(n,c,f){super(n),this.value=c,this.presetKey=f}}class h extends s{constructor(n,c){super(n),this.expanded=c}}class p extends s{constructor(n,c){super(n),this.index=c}}function v(d){return d}function g(d){return d==null}function _(d,n){if(d.length!==n.length)return!1;for(let c=0;c<d.length;c++)if(d[c]!==n[c])return!1;return!0}function b(d,n){let c=d;do{const f=Object.getOwnPropertyDescriptor(c,n);if(f&&(f.set!==void 0||f.writable===!0))return!0;c=Object.getPrototypeOf(c)}while(c!==null);return!1}const w={alreadydisposed:()=>"View has been already disposed",invalidparams:d=>`Invalid parameters for '${d.name}'`,nomatchingcontroller:d=>`No matching controller for '${d.key}'`,nomatchingview:d=>`No matching view for '${JSON.stringify(d.params)}'`,notbindable:()=>"Value is not bindable",propertynotfound:d=>`Property '${d.name}' not found`,shouldneverhappen:()=>"This error should never happen"};class x{static alreadyDisposed(){return new x({type:"alreadydisposed"})}static notBindable(){return new x({type:"notbindable"})}static propertyNotFound(n){return new x({type:"propertynotfound",context:{name:n}})}static shouldNeverHappen(){return new x({type:"shouldneverhappen"})}constructor(n){var c;this.message=(c=w[n.type](n.context))!==null&&c!==void 0?c:"Unexpected error",this.name=this.constructor.name,this.stack=new Error(this.message).stack,this.type=n.type}}class P{constructor(n,c,f){this.obj_=n,this.key_=c,this.presetKey_=f??c}static isBindable(n){return!(n===null||typeof n!="object"&&typeof n!="function")}get key(){return this.key_}get presetKey(){return this.presetKey_}read(){return this.obj_[this.key_]}write(n){this.obj_[this.key_]=n}writeProperty(n,c){const f=this.read();if(!P.isBindable(f))throw x.notBindable();if(!(n in f))throw x.propertyNotFound(n);f[n]=c}}class C extends a{get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}get title(){var n;return(n=this.controller_.valueController.props.get("title"))!==null&&n!==void 0?n:""}set title(n){this.controller_.valueController.props.set("title",n)}on(n,c){const f=c.bind(this);return this.controller_.valueController.emitter.on(n,()=>{f(new s(this))}),this}}class y{constructor(){this.observers_={}}on(n,c){let f=this.observers_[n];return f||(f=this.observers_[n]=[]),f.push({handler:c}),this}off(n,c){const f=this.observers_[n];return f&&(this.observers_[n]=f.filter(S=>S.handler!==c)),this}emit(n,c){const f=this.observers_[n];f&&f.forEach(S=>{S.handler(c)})}}const k="tp";function E(d){return(c,f)=>[k,"-",d,"v",c?`_${c}`:"",f?`-${f}`:""].join("")}function T(d,n){return c=>n(d(c))}function D(d){return d.rawValue}function O(d,n){d.emitter.on("change",T(D,n)),n(d.rawValue)}function F(d,n,c){O(d.value(n),c)}function J(d,n,c){c?d.classList.add(n):d.classList.remove(n)}function M(d,n){return c=>{J(d,n,c)}}function L(d,n){O(d,c=>{n.textContent=c??""})}const A=E("btn");class B{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(A()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("button");f.classList.add(A("b")),c.viewProps.bindDisabled(f),this.element.appendChild(f),this.buttonElement=f;const S=n.createElement("div");S.classList.add(A("t")),L(c.props.value("title"),S),this.buttonElement.appendChild(S)}}class I{constructor(n,c){this.emitter=new y,this.onClick_=this.onClick_.bind(this),this.props=c.props,this.viewProps=c.viewProps,this.view=new B(n,{props:this.props,viewProps:this.viewProps}),this.view.buttonElement.addEventListener("click",this.onClick_)}onClick_(){this.emitter.emit("click",{sender:this})}}class ee{constructor(n,c){var f;this.constraint_=c?.constraint,this.equals_=(f=c?.equals)!==null&&f!==void 0?f:((S,z)=>S===z),this.emitter=new y,this.rawValue_=n}get constraint(){return this.constraint_}get rawValue(){return this.rawValue_}set rawValue(n){this.setRawValue(n,{forceEmit:!1,last:!0})}setRawValue(n,c){const f=c??{forceEmit:!1,last:!0},S=this.constraint_?this.constraint_.constrain(n):n,z=this.rawValue_;this.equals_(z,S)&&!f.forceEmit||(this.emitter.emit("beforechange",{sender:this}),this.rawValue_=S,this.emitter.emit("change",{options:f,previousRawValue:z,rawValue:S,sender:this}))}}class H{constructor(n){this.emitter=new y,this.value_=n}get rawValue(){return this.value_}set rawValue(n){this.setRawValue(n,{forceEmit:!1,last:!0})}setRawValue(n,c){const f=c??{forceEmit:!1,last:!0},S=this.value_;S===n&&!f.forceEmit||(this.emitter.emit("beforechange",{sender:this}),this.value_=n,this.emitter.emit("change",{options:f,previousRawValue:S,rawValue:this.value_,sender:this}))}}function j(d,n){const c=n?.constraint,f=n?.equals;return!c&&!f?new H(d):new ee(d,n)}class U{constructor(n){this.emitter=new y,this.valMap_=n;for(const c in this.valMap_)this.valMap_[c].emitter.on("change",()=>{this.emitter.emit("change",{key:c,sender:this})})}static createCore(n){return Object.keys(n).reduce((c,f)=>Object.assign(c,{[f]:j(n[f])}),{})}static fromObject(n){const c=this.createCore(n);return new U(c)}get(n){return this.valMap_[n].rawValue}set(n,c){this.valMap_[n].rawValue=c}value(n){return this.valMap_[n]}}function R(d,n){return Object.keys(n).reduce((c,f)=>{if(c===void 0)return;const S=(0,n[f])(d[f]);return S.succeeded?Object.assign(Object.assign({},c),{[f]:S.value}):void 0},{})}function V(d,n){return d.reduce((c,f)=>{if(c===void 0)return;const S=n(f);if(!(!S.succeeded||S.value===void 0))return[...c,S.value]},[])}function N(d){return d===null?!1:typeof d=="object"}function G(d){return n=>c=>{if(!n&&c===void 0)return{succeeded:!1,value:void 0};if(n&&c===void 0)return{succeeded:!0,value:void 0};const f=d(c);return f!==void 0?{succeeded:!0,value:f}:{succeeded:!1,value:void 0}}}function X(d){return{custom:n=>G(n)(d),boolean:G(n=>typeof n=="boolean"?n:void 0)(d),number:G(n=>typeof n=="number"?n:void 0)(d),string:G(n=>typeof n=="string"?n:void 0)(d),function:G(n=>typeof n=="function"?n:void 0)(d),constant:n=>G(c=>c===n?n:void 0)(d),raw:G(n=>n)(d),object:n=>G(c=>{if(N(c))return R(c,n)})(d),array:n=>G(c=>{if(Array.isArray(c))return V(c,n)})(d)}}const W={optional:X(!0),required:X(!1)};function Y(d,n){const c=W.required.object(n)(d);return c.succeeded?c.value:void 0}function re(d){console.warn([`Missing '${d.key}' of ${d.target} in ${d.place}.`,"Please rebuild plugins with the latest core package."].join(" "))}function ge(d){return d&&d.parentElement&&d.parentElement.removeChild(d),null}class fe{constructor(n){this.value_=n}static create(n){return[new fe(n),(c,f)=>{n.setRawValue(c,f)}]}get emitter(){return this.value_.emitter}get rawValue(){return this.value_.rawValue}}const Q=E("");function _e(d,n){return M(d,Q(void 0,n))}class Me extends U{constructor(n){var c;super(n),this.onDisabledChange_=this.onDisabledChange_.bind(this),this.onParentChange_=this.onParentChange_.bind(this),this.onParentGlobalDisabledChange_=this.onParentGlobalDisabledChange_.bind(this),[this.globalDisabled_,this.setGlobalDisabled_]=fe.create(j(this.getGlobalDisabled_())),this.value("disabled").emitter.on("change",this.onDisabledChange_),this.value("parent").emitter.on("change",this.onParentChange_),(c=this.get("parent"))===null||c===void 0||c.globalDisabled.emitter.on("change",this.onParentGlobalDisabledChange_)}static create(n){var c,f,S;const z=n??{};return new Me(U.createCore({disabled:(c=z.disabled)!==null&&c!==void 0?c:!1,disposed:!1,hidden:(f=z.hidden)!==null&&f!==void 0?f:!1,parent:(S=z.parent)!==null&&S!==void 0?S:null}))}get globalDisabled(){return this.globalDisabled_}bindClassModifiers(n){O(this.globalDisabled_,_e(n,"disabled")),F(this,"hidden",_e(n,"hidden"))}bindDisabled(n){O(this.globalDisabled_,c=>{n.disabled=c})}bindTabIndex(n){O(this.globalDisabled_,c=>{n.tabIndex=c?-1:0})}handleDispose(n){this.value("disposed").emitter.on("change",c=>{c&&n()})}getGlobalDisabled_(){const n=this.get("parent");return(n?n.globalDisabled.rawValue:!1)||this.get("disabled")}updateGlobalDisabled_(){this.setGlobalDisabled_(this.getGlobalDisabled_())}onDisabledChange_(){this.updateGlobalDisabled_()}onParentGlobalDisabledChange_(){this.updateGlobalDisabled_()}onParentChange_(n){var c;const f=n.previousRawValue;f?.globalDisabled.emitter.off("change",this.onParentGlobalDisabledChange_),(c=this.get("parent"))===null||c===void 0||c.globalDisabled.emitter.on("change",this.onParentGlobalDisabledChange_),this.updateGlobalDisabled_()}}function ue(){return["veryfirst","first","last","verylast"]}const we=E(""),me={veryfirst:"vfst",first:"fst",last:"lst",verylast:"vlst"};class Z{constructor(n){this.parent_=null,this.blade=n.blade,this.view=n.view,this.viewProps=n.viewProps;const c=this.view.element;this.blade.value("positions").emitter.on("change",()=>{ue().forEach(f=>{c.classList.remove(we(void 0,me[f]))}),this.blade.get("positions").forEach(f=>{c.classList.add(we(void 0,me[f]))})}),this.viewProps.handleDispose(()=>{ge(c)})}get parent(){return this.parent_}set parent(n){if(this.parent_=n,!("parent"in this.viewProps.valMap_)){re({key:"parent",target:Me.name,place:"BladeController.parent"});return}this.viewProps.set("parent",this.parent_?this.parent_.viewProps:null)}}const de="http://www.w3.org/2000/svg";function pe(d){d.offsetHeight}function q(d,n){const c=d.style.transition;d.style.transition="none",n(),d.style.transition=c}function Ce(d){return d.ontouchstart!==void 0}function ie(){return globalThis}function le(){return ie().document}function ce(d){const n=d.ownerDocument.defaultView;return n&&"document"in n?d.getContext("2d",{willReadFrequently:!0}):null}const ye={check:'<path d="M2 8l4 4l8 -8"/>',dropdown:'<path d="M5 7h6l-3 3 z"/>',p2dpad:'<path d="M8 4v8"/><path d="M4 8h8"/><circle cx="12" cy="12" r="1.2"/>'};function Oe(d,n){const c=d.createElementNS(de,"svg");return c.innerHTML=ye[n],c}function ae(d,n,c){d.insertBefore(n,d.children[c])}function be(d){d.parentElement&&d.parentElement.removeChild(d)}function ke(d){for(;d.children.length>0;)d.removeChild(d.children[0])}function Be(d){for(;d.childNodes.length>0;)d.removeChild(d.childNodes[0])}function Ie(d){return d.relatedTarget?d.relatedTarget:"explicitOriginalTarget"in d?d.explicitOriginalTarget:null}const Re=E("lbl");function ve(d,n){const c=d.createDocumentFragment();return n.split(`
`).map(f=>d.createTextNode(f)).forEach((f,S)=>{S>0&&c.appendChild(d.createElement("br")),c.appendChild(f)}),c}class he{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(Re()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(Re("l")),F(c.props,"label",z=>{g(z)?this.element.classList.add(Re(void 0,"nol")):(this.element.classList.remove(Re(void 0,"nol")),Be(f),f.appendChild(ve(n,z)))}),this.element.appendChild(f),this.labelElement=f;const S=n.createElement("div");S.classList.add(Re("v")),this.element.appendChild(S),this.valueElement=S}}class xe extends Z{constructor(n,c){const f=c.valueController.viewProps;super(Object.assign(Object.assign({},c),{view:new he(n,{props:c.props,viewProps:f}),viewProps:f})),this.props=c.props,this.valueController=c.valueController,this.view.valueElement.appendChild(this.valueController.view.element)}}const Ee={id:"button",type:"blade",accept(d){const n=W,c=Y(d,{title:n.required.string,view:n.required.constant("button"),label:n.optional.string});return c?{params:c}:null},controller(d){return new xe(d.document,{blade:d.blade,props:U.fromObject({label:d.params.label}),valueController:new I(d.document,{props:U.fromObject({title:d.params.title}),viewProps:d.viewProps})})},api(d){return!(d.controller instanceof xe)||!(d.controller.valueController instanceof I)?null:new C(d.controller)}};class De extends Z{constructor(n){super(n),this.value=n.value}}function Pe(){return new U({positions:j([],{equals:_})})}class Ae extends U{constructor(n){super(n)}static create(n){const c={completed:!0,expanded:n,expandedHeight:null,shouldFixHeight:!1,temporaryExpanded:null},f=U.createCore(c);return new Ae(f)}get styleExpanded(){var n;return(n=this.get("temporaryExpanded"))!==null&&n!==void 0?n:this.get("expanded")}get styleHeight(){if(!this.styleExpanded)return"0";const n=this.get("expandedHeight");return this.get("shouldFixHeight")&&!g(n)?`${n}px`:"auto"}bindExpandedClass(n,c){const f=()=>{this.styleExpanded?n.classList.add(c):n.classList.remove(c)};F(this,"expanded",f),F(this,"temporaryExpanded",f)}cleanUpTransition(){this.set("shouldFixHeight",!1),this.set("expandedHeight",null),this.set("completed",!0)}}function Ue(d,n){let c=0;return q(n,()=>{d.set("expandedHeight",null),d.set("temporaryExpanded",!0),pe(n),c=n.clientHeight,d.set("temporaryExpanded",null),pe(n)}),c}function Ye(d,n){n.style.height=d.styleHeight}function rt(d,n){d.value("expanded").emitter.on("beforechange",()=>{if(d.set("completed",!1),g(d.get("expandedHeight"))){const c=Ue(d,n);c>0&&d.set("expandedHeight",c)}d.set("shouldFixHeight",!0),pe(n)}),d.emitter.on("change",()=>{Ye(d,n)}),Ye(d,n),n.addEventListener("transitionend",c=>{c.propertyName==="height"&&d.cleanUpTransition()})}class We extends a{constructor(n,c){super(n),this.rackApi_=c}}function Te(d,n){return d.addBlade(Object.assign(Object.assign({},n),{view:"button"}))}function Xe(d,n){return d.addBlade(Object.assign(Object.assign({},n),{view:"folder"}))}function Je(d,n){const c=n??{};return d.addBlade(Object.assign(Object.assign({},c),{view:"separator"}))}function Ve(d,n){return d.addBlade(Object.assign(Object.assign({},n),{view:"tab"}))}class ze{constructor(n){this.emitter=new y,this.items_=[],this.cache_=new Set,this.onSubListAdd_=this.onSubListAdd_.bind(this),this.onSubListRemove_=this.onSubListRemove_.bind(this),this.extract_=n}get items(){return this.items_}allItems(){return Array.from(this.cache_)}find(n){for(const c of this.allItems())if(n(c))return c;return null}includes(n){return this.cache_.has(n)}add(n,c){if(this.includes(n))throw x.shouldNeverHappen();const f=c!==void 0?c:this.items_.length;this.items_.splice(f,0,n),this.cache_.add(n);const S=this.extract_(n);S&&(S.emitter.on("add",this.onSubListAdd_),S.emitter.on("remove",this.onSubListRemove_),S.allItems().forEach(z=>{this.cache_.add(z)})),this.emitter.emit("add",{index:f,item:n,root:this,target:this})}remove(n){const c=this.items_.indexOf(n);if(c<0)return;this.items_.splice(c,1),this.cache_.delete(n);const f=this.extract_(n);f&&(f.emitter.off("add",this.onSubListAdd_),f.emitter.off("remove",this.onSubListRemove_)),this.emitter.emit("remove",{index:c,item:n,root:this,target:this})}onSubListAdd_(n){this.cache_.add(n.item),this.emitter.emit("add",{index:n.index,item:n.item,root:this,target:n.target})}onSubListRemove_(n){this.cache_.delete(n.item),this.emitter.emit("remove",{index:n.index,item:n.item,root:this,target:n.target})}}class Ne extends a{constructor(n){super(n),this.onBindingChange_=this.onBindingChange_.bind(this),this.emitter_=new y,this.controller_.binding.emitter.on("change",this.onBindingChange_)}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}on(n,c){const f=c.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}refresh(){this.controller_.binding.read()}onBindingChange_(n){const c=n.sender.target.read();this.emitter_.emit("change",{event:new l(this,c,this.controller_.binding.target.presetKey,n.options.last)})}}class Fe extends xe{constructor(n,c){super(n,c),this.binding=c.binding}}class Le extends a{constructor(n){super(n),this.onBindingUpdate_=this.onBindingUpdate_.bind(this),this.emitter_=new y,this.controller_.binding.emitter.on("update",this.onBindingUpdate_)}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}on(n,c){const f=c.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}refresh(){this.controller_.binding.read()}onBindingUpdate_(n){const c=n.sender.target.read();this.emitter_.emit("update",{event:new o(this,c,this.controller_.binding.target.presetKey)})}}class Ke extends xe{constructor(n,c){super(n,c),this.binding=c.binding,this.viewProps.bindDisabled(this.binding.ticker),this.viewProps.handleDispose(()=>{this.binding.dispose()})}}function nt(d){return d instanceof tt?d.apiSet_:d instanceof We?d.rackApi_.apiSet_:null}function je(d,n){const c=d.find(f=>f.controller_===n);if(!c)throw x.shouldNeverHappen();return c}function at(d,n,c){if(!P.isBindable(d))throw x.notBindable();return new P(d,n,c)}class tt extends a{constructor(n,c){super(n),this.onRackAdd_=this.onRackAdd_.bind(this),this.onRackRemove_=this.onRackRemove_.bind(this),this.onRackInputChange_=this.onRackInputChange_.bind(this),this.onRackMonitorUpdate_=this.onRackMonitorUpdate_.bind(this),this.emitter_=new y,this.apiSet_=new ze(nt),this.pool_=c;const f=this.controller_.rack;f.emitter.on("add",this.onRackAdd_),f.emitter.on("remove",this.onRackRemove_),f.emitter.on("inputchange",this.onRackInputChange_),f.emitter.on("monitorupdate",this.onRackMonitorUpdate_),f.children.forEach(S=>{this.setUpApi_(S)})}get children(){return this.controller_.rack.children.map(n=>je(this.apiSet_,n))}addInput(n,c,f){const S=f??{},z=this.controller_.view.element.ownerDocument,$=this.pool_.createInput(z,at(n,c,S.presetKey),S),Se=new Ne($);return this.add(Se,S.index)}addMonitor(n,c,f){const S=f??{},z=this.controller_.view.element.ownerDocument,$=this.pool_.createMonitor(z,at(n,c),S),Se=new Le($);return this.add(Se,S.index)}addFolder(n){return Xe(this,n)}addButton(n){return Te(this,n)}addSeparator(n){return Je(this,n)}addTab(n){return Ve(this,n)}add(n,c){this.controller_.rack.add(n.controller_,c);const f=this.apiSet_.find(S=>S.controller_===n.controller_);return f&&this.apiSet_.remove(f),this.apiSet_.add(n),n}remove(n){this.controller_.rack.remove(n.controller_)}addBlade(n){const c=this.controller_.view.element.ownerDocument,f=this.pool_.createBlade(c,n),S=this.pool_.createBladeApi(f);return this.add(S,n.index)}on(n,c){const f=c.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}setUpApi_(n){this.apiSet_.find(c=>c.controller_===n)||this.apiSet_.add(this.pool_.createBladeApi(n))}onRackAdd_(n){this.setUpApi_(n.bladeController)}onRackRemove_(n){if(n.isRoot){const c=je(this.apiSet_,n.bladeController);this.apiSet_.remove(c)}}onRackInputChange_(n){const c=n.bladeController;if(c instanceof Fe){const f=je(this.apiSet_,c),S=c.binding;this.emitter_.emit("change",{event:new l(f,S.target.read(),S.target.presetKey,n.options.last)})}else if(c instanceof De){const f=je(this.apiSet_,c);this.emitter_.emit("change",{event:new l(f,c.value.rawValue,void 0,n.options.last)})}}onRackMonitorUpdate_(n){if(!(n.bladeController instanceof Ke))throw x.shouldNeverHappen();const c=je(this.apiSet_,n.bladeController),f=n.bladeController.binding;this.emitter_.emit("update",{event:new o(c,f.target.read(),f.target.presetKey)})}}class Ze extends We{constructor(n,c){super(n,new tt(n.rackController,c)),this.emitter_=new y,this.controller_.foldable.value("expanded").emitter.on("change",f=>{this.emitter_.emit("fold",{event:new h(this,f.sender.rawValue)})}),this.rackApi_.on("change",f=>{this.emitter_.emit("change",{event:f})}),this.rackApi_.on("update",f=>{this.emitter_.emit("update",{event:f})})}get expanded(){return this.controller_.foldable.get("expanded")}set expanded(n){this.controller_.foldable.set("expanded",n)}get title(){return this.controller_.props.get("title")}set title(n){this.controller_.props.set("title",n)}get children(){return this.rackApi_.children}addInput(n,c,f){return this.rackApi_.addInput(n,c,f)}addMonitor(n,c,f){return this.rackApi_.addMonitor(n,c,f)}addFolder(n){return this.rackApi_.addFolder(n)}addButton(n){return this.rackApi_.addButton(n)}addSeparator(n){return this.rackApi_.addSeparator(n)}addTab(n){return this.rackApi_.addTab(n)}add(n,c){return this.rackApi_.add(n,c)}remove(n){this.rackApi_.remove(n)}addBlade(n){return this.rackApi_.addBlade(n)}on(n,c){const f=c.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}}class Qe extends Z{constructor(n){super({blade:n.blade,view:n.view,viewProps:n.rackController.viewProps}),this.rackController=n.rackController}}class _t{constructor(n,c){const f=E(c.viewName);this.element=n.createElement("div"),this.element.classList.add(f()),c.viewProps.bindClassModifiers(this.element)}}function Zt(d,n){for(let c=0;c<d.length;c++){const f=d[c];if(f instanceof Fe&&f.binding===n)return f}return null}function ur(d,n){for(let c=0;c<d.length;c++){const f=d[c];if(f instanceof Ke&&f.binding===n)return f}return null}function br(d,n){for(let c=0;c<d.length;c++){const f=d[c];if(f instanceof De&&f.value===n)return f}return null}function Ut(d){return d instanceof $t?d.rack:d instanceof Qe?d.rackController.rack:null}function rr(d){const n=Ut(d);return n?n.bcSet_:null}class nr{constructor(n){var c,f;this.onBladePositionsChange_=this.onBladePositionsChange_.bind(this),this.onSetAdd_=this.onSetAdd_.bind(this),this.onSetRemove_=this.onSetRemove_.bind(this),this.onChildDispose_=this.onChildDispose_.bind(this),this.onChildPositionsChange_=this.onChildPositionsChange_.bind(this),this.onChildInputChange_=this.onChildInputChange_.bind(this),this.onChildMonitorUpdate_=this.onChildMonitorUpdate_.bind(this),this.onChildValueChange_=this.onChildValueChange_.bind(this),this.onChildViewPropsChange_=this.onChildViewPropsChange_.bind(this),this.onDescendantLayout_=this.onDescendantLayout_.bind(this),this.onDescendantInputChange_=this.onDescendantInputChange_.bind(this),this.onDescendantMonitorUpdate_=this.onDescendantMonitorUpdate_.bind(this),this.emitter=new y,this.blade_=(c=n.blade)!==null&&c!==void 0?c:null,(f=this.blade_)===null||f===void 0||f.value("positions").emitter.on("change",this.onBladePositionsChange_),this.viewProps=n.viewProps,this.bcSet_=new ze(rr),this.bcSet_.emitter.on("add",this.onSetAdd_),this.bcSet_.emitter.on("remove",this.onSetRemove_)}get children(){return this.bcSet_.items}add(n,c){var f;(f=n.parent)===null||f===void 0||f.remove(n),b(n,"parent")?n.parent=this:(n.parent_=this,re({key:"parent",target:"BladeController",place:"BladeRack.add"})),this.bcSet_.add(n,c)}remove(n){b(n,"parent")?n.parent=null:(n.parent_=null,re({key:"parent",target:"BladeController",place:"BladeRack.remove"})),this.bcSet_.remove(n)}find(n){return this.bcSet_.allItems().filter(c=>c instanceof n)}onSetAdd_(n){this.updatePositions_();const c=n.target===n.root;if(this.emitter.emit("add",{bladeController:n.item,index:n.index,isRoot:c,sender:this}),!c)return;const f=n.item;if(f.viewProps.emitter.on("change",this.onChildViewPropsChange_),f.blade.value("positions").emitter.on("change",this.onChildPositionsChange_),f.viewProps.handleDispose(this.onChildDispose_),f instanceof Fe)f.binding.emitter.on("change",this.onChildInputChange_);else if(f instanceof Ke)f.binding.emitter.on("update",this.onChildMonitorUpdate_);else if(f instanceof De)f.value.emitter.on("change",this.onChildValueChange_);else{const S=Ut(f);if(S){const z=S.emitter;z.on("layout",this.onDescendantLayout_),z.on("inputchange",this.onDescendantInputChange_),z.on("monitorupdate",this.onDescendantMonitorUpdate_)}}}onSetRemove_(n){this.updatePositions_();const c=n.target===n.root;if(this.emitter.emit("remove",{bladeController:n.item,isRoot:c,sender:this}),!c)return;const f=n.item;if(f instanceof Fe)f.binding.emitter.off("change",this.onChildInputChange_);else if(f instanceof Ke)f.binding.emitter.off("update",this.onChildMonitorUpdate_);else if(f instanceof De)f.value.emitter.off("change",this.onChildValueChange_);else{const S=Ut(f);if(S){const z=S.emitter;z.off("layout",this.onDescendantLayout_),z.off("inputchange",this.onDescendantInputChange_),z.off("monitorupdate",this.onDescendantMonitorUpdate_)}}}updatePositions_(){const n=this.bcSet_.items.filter(S=>!S.viewProps.get("hidden")),c=n[0],f=n[n.length-1];this.bcSet_.items.forEach(S=>{const z=[];S===c&&(z.push("first"),(!this.blade_||this.blade_.get("positions").includes("veryfirst"))&&z.push("veryfirst")),S===f&&(z.push("last"),(!this.blade_||this.blade_.get("positions").includes("verylast"))&&z.push("verylast")),S.blade.set("positions",z)})}onChildPositionsChange_(){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onChildViewPropsChange_(n){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onChildDispose_(){this.bcSet_.items.filter(n=>n.viewProps.get("disposed")).forEach(n=>{this.bcSet_.remove(n)})}onChildInputChange_(n){const c=Zt(this.find(Fe),n.sender);if(!c)throw x.alreadyDisposed();this.emitter.emit("inputchange",{bladeController:c,options:n.options,sender:this})}onChildMonitorUpdate_(n){const c=ur(this.find(Ke),n.sender);if(!c)throw x.alreadyDisposed();this.emitter.emit("monitorupdate",{bladeController:c,sender:this})}onChildValueChange_(n){const c=br(this.find(De),n.sender);if(!c)throw x.alreadyDisposed();this.emitter.emit("inputchange",{bladeController:c,options:n.options,sender:this})}onDescendantLayout_(n){this.updatePositions_(),this.emitter.emit("layout",{sender:this})}onDescendantInputChange_(n){this.emitter.emit("inputchange",{bladeController:n.bladeController,options:n.options,sender:this})}onDescendantMonitorUpdate_(n){this.emitter.emit("monitorupdate",{bladeController:n.bladeController,sender:this})}onBladePositionsChange_(){this.updatePositions_()}}class $t extends Z{constructor(n,c){super(Object.assign(Object.assign({},c),{view:new _t(n,{viewName:"brk",viewProps:c.viewProps})})),this.onRackAdd_=this.onRackAdd_.bind(this),this.onRackRemove_=this.onRackRemove_.bind(this);const f=new nr({blade:c.root?void 0:c.blade,viewProps:c.viewProps});f.emitter.on("add",this.onRackAdd_),f.emitter.on("remove",this.onRackRemove_),this.rack=f,this.viewProps.handleDispose(()=>{for(let S=this.rack.children.length-1;S>=0;S--)this.rack.children[S].viewProps.set("disposed",!0)})}onRackAdd_(n){n.isRoot&&ae(this.view.element,n.bladeController.view.element,n.index)}onRackRemove_(n){n.isRoot&&be(n.bladeController.view.element)}}const _r=E("cnt");class Jr{constructor(n,c){var f;this.className_=E((f=c.viewName)!==null&&f!==void 0?f:"fld"),this.element=n.createElement("div"),this.element.classList.add(this.className_(),_r()),c.viewProps.bindClassModifiers(this.element),this.foldable_=c.foldable,this.foldable_.bindExpandedClass(this.element,this.className_(void 0,"expanded")),F(this.foldable_,"completed",M(this.element,this.className_(void 0,"cpl")));const S=n.createElement("button");S.classList.add(this.className_("b")),F(c.props,"title",He=>{g(He)?this.element.classList.add(this.className_(void 0,"not")):this.element.classList.remove(this.className_(void 0,"not"))}),c.viewProps.bindDisabled(S),this.element.appendChild(S),this.buttonElement=S;const z=n.createElement("div");z.classList.add(this.className_("i")),this.element.appendChild(z);const $=n.createElement("div");$.classList.add(this.className_("t")),L(c.props.value("title"),$),this.buttonElement.appendChild($),this.titleElement=$;const Se=n.createElement("div");Se.classList.add(this.className_("m")),this.buttonElement.appendChild(Se);const Ge=c.containerElement;Ge.classList.add(this.className_("c")),this.element.appendChild(Ge),this.containerElement=Ge}}class kr extends Qe{constructor(n,c){var f;const S=Ae.create((f=c.expanded)!==null&&f!==void 0?f:!0),z=new $t(n,{blade:c.blade,root:c.root,viewProps:c.viewProps});super(Object.assign(Object.assign({},c),{rackController:z,view:new Jr(n,{containerElement:z.view.element,foldable:S,props:c.props,viewName:c.root?"rot":void 0,viewProps:c.viewProps})})),this.onTitleClick_=this.onTitleClick_.bind(this),this.props=c.props,this.foldable=S,rt(this.foldable,this.view.containerElement),this.rackController.rack.emitter.on("add",()=>{this.foldable.cleanUpTransition()}),this.rackController.rack.emitter.on("remove",()=>{this.foldable.cleanUpTransition()}),this.view.buttonElement.addEventListener("click",this.onTitleClick_)}get document(){return this.view.element.ownerDocument}onTitleClick_(){this.foldable.set("expanded",!this.foldable.get("expanded"))}}const oe={id:"folder",type:"blade",accept(d){const n=W,c=Y(d,{title:n.required.string,view:n.required.constant("folder"),expanded:n.optional.boolean});return c?{params:c}:null},controller(d){return new kr(d.document,{blade:d.blade,expanded:d.params.expanded,props:U.fromObject({title:d.params.title}),viewProps:d.viewProps})},api(d){return d.controller instanceof kr?new Ze(d.controller,d.pool):null}};class Ft extends De{constructor(n,c){const f=c.valueController.viewProps;super(Object.assign(Object.assign({},c),{value:c.valueController.value,view:new he(n,{props:c.props,viewProps:f}),viewProps:f})),this.props=c.props,this.valueController=c.valueController,this.view.valueElement.appendChild(this.valueController.view.element)}}class $n extends a{}const ir=E("spr");class Qr{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(ir()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("hr");f.classList.add(ir("r")),this.element.appendChild(f)}}class $r extends Z{constructor(n,c){super(Object.assign(Object.assign({},c),{view:new Qr(n,{viewProps:c.viewProps})}))}}const Vr={id:"separator",type:"blade",accept(d){const n=Y(d,{view:W.required.constant("separator")});return n?{params:n}:null},controller(d){return new $r(d.document,{blade:d.blade,viewProps:d.viewProps})},api(d){return d.controller instanceof $r?new $n(d.controller):null}},er=E("tbi");class en{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(er()),c.viewProps.bindClassModifiers(this.element),F(c.props,"selected",z=>{z?this.element.classList.add(er(void 0,"sel")):this.element.classList.remove(er(void 0,"sel"))});const f=n.createElement("button");f.classList.add(er("b")),c.viewProps.bindDisabled(f),this.element.appendChild(f),this.buttonElement=f;const S=n.createElement("div");S.classList.add(er("t")),L(c.props.value("title"),S),this.buttonElement.appendChild(S),this.titleElement=S}}class tn{constructor(n,c){this.emitter=new y,this.onClick_=this.onClick_.bind(this),this.props=c.props,this.viewProps=c.viewProps,this.view=new en(n,{props:c.props,viewProps:c.viewProps}),this.view.buttonElement.addEventListener("click",this.onClick_)}onClick_(){this.emitter.emit("click",{sender:this})}}class Gr{constructor(n,c){this.onItemClick_=this.onItemClick_.bind(this),this.ic_=new tn(n,{props:c.itemProps,viewProps:Me.create()}),this.ic_.emitter.on("click",this.onItemClick_),this.cc_=new $t(n,{blade:Pe(),viewProps:Me.create()}),this.props=c.props,F(this.props,"selected",f=>{this.itemController.props.set("selected",f),this.contentController.viewProps.set("hidden",!f)})}get itemController(){return this.ic_}get contentController(){return this.cc_}onItemClick_(){this.props.set("selected",!0)}}class rn{constructor(n,c){this.controller_=n,this.rackApi_=c}get title(){var n;return(n=this.controller_.itemController.props.get("title"))!==null&&n!==void 0?n:""}set title(n){this.controller_.itemController.props.set("title",n)}get selected(){return this.controller_.props.get("selected")}set selected(n){this.controller_.props.set("selected",n)}get children(){return this.rackApi_.children}addButton(n){return this.rackApi_.addButton(n)}addFolder(n){return this.rackApi_.addFolder(n)}addSeparator(n){return this.rackApi_.addSeparator(n)}addTab(n){return this.rackApi_.addTab(n)}add(n,c){this.rackApi_.add(n,c)}remove(n){this.rackApi_.remove(n)}addInput(n,c,f){return this.rackApi_.addInput(n,c,f)}addMonitor(n,c,f){return this.rackApi_.addMonitor(n,c,f)}addBlade(n){return this.rackApi_.addBlade(n)}}class nn extends We{constructor(n,c){super(n,new tt(n.rackController,c)),this.onPageAdd_=this.onPageAdd_.bind(this),this.onPageRemove_=this.onPageRemove_.bind(this),this.onSelect_=this.onSelect_.bind(this),this.emitter_=new y,this.pageApiMap_=new Map,this.rackApi_.on("change",f=>{this.emitter_.emit("change",{event:f})}),this.rackApi_.on("update",f=>{this.emitter_.emit("update",{event:f})}),this.controller_.tab.selectedIndex.emitter.on("change",this.onSelect_),this.controller_.pageSet.emitter.on("add",this.onPageAdd_),this.controller_.pageSet.emitter.on("remove",this.onPageRemove_),this.controller_.pageSet.items.forEach(f=>{this.setUpPageApi_(f)})}get pages(){return this.controller_.pageSet.items.map(n=>{const c=this.pageApiMap_.get(n);if(!c)throw x.shouldNeverHappen();return c})}addPage(n){const c=this.controller_.view.element.ownerDocument,f=new Gr(c,{itemProps:U.fromObject({selected:!1,title:n.title}),props:U.fromObject({selected:!1})});this.controller_.add(f,n.index);const S=this.pageApiMap_.get(f);if(!S)throw x.shouldNeverHappen();return S}removePage(n){this.controller_.remove(n)}on(n,c){const f=c.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}setUpPageApi_(n){const c=this.rackApi_.apiSet_.find(S=>S.controller_===n.contentController);if(!c)throw x.shouldNeverHappen();const f=new rn(n,c);this.pageApiMap_.set(n,f)}onPageAdd_(n){this.setUpPageApi_(n.item)}onPageRemove_(n){if(!this.pageApiMap_.get(n.item))throw x.shouldNeverHappen();this.pageApiMap_.delete(n.item)}onSelect_(n){this.emitter_.emit("select",{event:new p(this,n.rawValue)})}}const Pr=-1;class Mr{constructor(){this.onItemSelectedChange_=this.onItemSelectedChange_.bind(this),this.empty=j(!0),this.selectedIndex=j(Pr),this.items_=[]}add(n,c){const f=c??this.items_.length;this.items_.splice(f,0,n),n.emitter.on("change",this.onItemSelectedChange_),this.keepSelection_()}remove(n){const c=this.items_.indexOf(n);c<0||(this.items_.splice(c,1),n.emitter.off("change",this.onItemSelectedChange_),this.keepSelection_())}keepSelection_(){if(this.items_.length===0){this.selectedIndex.rawValue=Pr,this.empty.rawValue=!0;return}const n=this.items_.findIndex(c=>c.rawValue);n<0?(this.items_.forEach((c,f)=>{c.rawValue=f===0}),this.selectedIndex.rawValue=0):(this.items_.forEach((c,f)=>{c.rawValue=f===n}),this.selectedIndex.rawValue=n),this.empty.rawValue=!1}onItemSelectedChange_(n){if(n.rawValue){const c=this.items_.findIndex(f=>f===n.sender);this.items_.forEach((f,S)=>{f.rawValue=S===c}),this.selectedIndex.rawValue=c}else this.keepSelection_()}}const Jt=E("tab");class wr{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(Jt(),_r()),c.viewProps.bindClassModifiers(this.element),O(c.empty,M(this.element,Jt(void 0,"nop")));const f=n.createElement("div");f.classList.add(Jt("t")),this.element.appendChild(f),this.itemsElement=f;const S=n.createElement("div");S.classList.add(Jt("i")),this.element.appendChild(S);const z=c.contentsElement;z.classList.add(Jt("c")),this.element.appendChild(z),this.contentsElement=z}}class zr extends Qe{constructor(n,c){const f=new $t(n,{blade:c.blade,viewProps:c.viewProps}),S=new Mr;super({blade:c.blade,rackController:f,view:new wr(n,{contentsElement:f.view.element,empty:S.empty,viewProps:c.viewProps})}),this.onPageAdd_=this.onPageAdd_.bind(this),this.onPageRemove_=this.onPageRemove_.bind(this),this.pageSet_=new ze(()=>null),this.pageSet_.emitter.on("add",this.onPageAdd_),this.pageSet_.emitter.on("remove",this.onPageRemove_),this.tab=S}get pageSet(){return this.pageSet_}add(n,c){this.pageSet_.add(n,c)}remove(n){this.pageSet_.remove(this.pageSet_.items[n])}onPageAdd_(n){const c=n.item;ae(this.view.itemsElement,c.itemController.view.element,n.index),c.itemController.viewProps.set("parent",this.viewProps),this.rackController.rack.add(c.contentController,n.index),this.tab.add(c.props.value("selected"))}onPageRemove_(n){const c=n.item;be(c.itemController.view.element),c.itemController.viewProps.set("parent",null),this.rackController.rack.remove(c.contentController),this.tab.remove(c.props.value("selected"))}}const jr={id:"tab",type:"blade",accept(d){const n=W,c=Y(d,{pages:n.required.array(n.required.object({title:n.required.string})),view:n.required.constant("tab")});return!c||c.pages.length===0?null:{params:c}},controller(d){const n=new zr(d.document,{blade:d.blade,viewProps:d.viewProps});return d.params.pages.forEach(c=>{const f=new Gr(d.document,{itemProps:U.fromObject({selected:!1,title:c.title}),props:U.fromObject({selected:!1})});n.add(f)}),n},api(d){return d.controller instanceof zr?new nn(d.controller,d.pool):null}};function Er(d,n){const c=d.accept(n.params);if(!c)return null;const f=W.optional.boolean(n.params.disabled).value,S=W.optional.boolean(n.params.hidden).value;return d.controller({blade:Pe(),document:n.document,params:Object.assign(Object.assign({},c.params),{disabled:f,hidden:S}),viewProps:Me.create({disabled:f,hidden:S})})}class Gt{constructor(){this.disabled=!1,this.emitter=new y}dispose(){}tick(){this.disabled||this.emitter.emit("tick",{sender:this})}}class Dr{constructor(n,c){this.disabled_=!1,this.timerId_=null,this.onTick_=this.onTick_.bind(this),this.doc_=n,this.emitter=new y,this.interval_=c,this.setTimer_()}get disabled(){return this.disabled_}set disabled(n){this.disabled_=n,this.disabled_?this.clearTimer_():this.setTimer_()}dispose(){this.clearTimer_()}clearTimer_(){if(this.timerId_===null)return;const n=this.doc_.defaultView;n&&n.clearInterval(this.timerId_),this.timerId_=null}setTimer_(){if(this.clearTimer_(),this.interval_<=0)return;const n=this.doc_.defaultView;n&&(this.timerId_=n.setInterval(this.onTick_,this.interval_))}onTick_(){this.disabled_||this.emitter.emit("tick",{sender:this})}}class dr{constructor(n){this.onValueChange_=this.onValueChange_.bind(this),this.reader=n.reader,this.writer=n.writer,this.emitter=new y,this.value=n.value,this.value.emitter.on("change",this.onValueChange_),this.target=n.target,this.read()}read(){const n=this.target.read();n!==void 0&&(this.value.rawValue=this.reader(n))}write_(n){this.writer(this.target,n)}onValueChange_(n){this.write_(n.rawValue),this.emitter.emit("change",{options:n.options,rawValue:n.rawValue,sender:this})}}function mn(d,n){for(;d.length<n;)d.push(void 0)}function Tr(d){const n=[];return mn(n,d),j(n)}function Ar(d){const n=d.indexOf(void 0);return n<0?d:d.slice(0,n)}function an(d,n){const c=[...Ar(d),n];return c.length>d.length?c.splice(0,c.length-d.length):mn(c,d.length),c}class En{constructor(n){this.onTick_=this.onTick_.bind(this),this.reader_=n.reader,this.target=n.target,this.emitter=new y,this.value=n.value,this.ticker=n.ticker,this.ticker.emitter.on("tick",this.onTick_),this.read()}dispose(){this.ticker.dispose()}read(){const n=this.target.read();if(n===void 0)return;const c=this.value.rawValue,f=this.reader_(n);this.value.rawValue=an(c,f),this.emitter.emit("update",{rawValue:f,sender:this})}onTick_(n){this.read()}}class Ur{constructor(n){this.constraints=n}constrain(n){return this.constraints.reduce((c,f)=>f.constrain(c),n)}}function zt(d,n){if(d instanceof n)return d;if(d instanceof Ur){const c=d.constraints.reduce((f,S)=>f||(S instanceof n?S:null),null);if(c)return c}return null}class Lt{constructor(n){this.values=U.fromObject({max:n.max,min:n.min})}constrain(n){const c=this.values.get("max"),f=this.values.get("min");return Math.min(Math.max(n,f),c)}}class Fr{constructor(n){this.values=U.fromObject({options:n})}get options(){return this.values.get("options")}constrain(n){const c=this.values.get("options");return c.length===0||c.filter(f=>f.value===n).length>0?n:c[0].value}}class yr{constructor(n){this.values=U.fromObject({max:n.max,min:n.min})}get maxValue(){return this.values.get("max")}get minValue(){return this.values.get("min")}constrain(n){const c=this.values.get("max"),f=this.values.get("min");let S=n;return g(f)||(S=Math.max(S,f)),g(c)||(S=Math.min(S,c)),S}}class Ot{constructor(n,c=0){this.step=n,this.origin=c}constrain(n){const c=this.origin%this.step;return c+Math.round((n-c)/this.step)*this.step}}const jt=E("lst");class hr{constructor(n,c){this.onValueChange_=this.onValueChange_.bind(this),this.props_=c.props,this.element=n.createElement("div"),this.element.classList.add(jt()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("select");f.classList.add(jt("s")),c.viewProps.bindDisabled(f),this.element.appendChild(f),this.selectElement=f;const S=n.createElement("div");S.classList.add(jt("m")),S.appendChild(Oe(n,"dropdown")),this.element.appendChild(S),c.value.emitter.on("change",this.onValueChange_),this.value_=c.value,F(this.props_,"options",z=>{ke(this.selectElement),z.forEach($=>{const Se=n.createElement("option");Se.textContent=$.text,this.selectElement.appendChild(Se)}),this.update_()})}update_(){const n=this.props_.get("options").map(c=>c.value);this.selectElement.selectedIndex=n.indexOf(this.value_.rawValue)}onValueChange_(){this.update_()}}class Lr{constructor(n,c){this.onSelectChange_=this.onSelectChange_.bind(this),this.props=c.props,this.value=c.value,this.viewProps=c.viewProps,this.view=new hr(n,{props:this.props,value:this.value,viewProps:this.viewProps}),this.view.selectElement.addEventListener("change",this.onSelectChange_)}onSelectChange_(n){const c=n.currentTarget;this.value.rawValue=this.props.get("options")[c.selectedIndex].value}}const ar=E("pop");class on{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(ar()),c.viewProps.bindClassModifiers(this.element),O(c.shows,M(this.element,ar(void 0,"v")))}}class Wr{constructor(n,c){this.shows=j(!1),this.viewProps=c.viewProps,this.view=new on(n,{shows:this.shows,viewProps:this.viewProps})}}const gn=E("txt");class xr{constructor(n,c){this.onChange_=this.onChange_.bind(this),this.element=n.createElement("div"),this.element.classList.add(gn()),c.viewProps.bindClassModifiers(this.element),this.props_=c.props,this.props_.emitter.on("change",this.onChange_);const f=n.createElement("input");f.classList.add(gn("i")),f.type="text",c.viewProps.bindDisabled(f),this.element.appendChild(f),this.inputElement=f,c.value.emitter.on("change",this.onChange_),this.value_=c.value,this.refresh()}refresh(){const n=this.props_.get("formatter");this.inputElement.value=n(this.value_.rawValue)}onChange_(){this.refresh()}}class fr{constructor(n,c){this.onInputChange_=this.onInputChange_.bind(this),this.parser_=c.parser,this.props=c.props,this.value=c.value,this.viewProps=c.viewProps,this.view=new xr(n,{props:c.props,value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_)}onInputChange_(n){const c=n.currentTarget.value,f=this.parser_(c);g(f)||(this.value.rawValue=f),this.view.refresh()}}function Dn(d){return String(d)}function pt(d){return d==="false"?!1:!!d}function Hr(d){return Dn(d)}class bn{constructor(n){this.text=n}evaluate(){return Number(this.text)}toString(){return this.text}}const Tn={"**":(d,n)=>Math.pow(d,n),"*":(d,n)=>d*n,"/":(d,n)=>d/n,"%":(d,n)=>d%n,"+":(d,n)=>d+n,"-":(d,n)=>d-n,"<<":(d,n)=>d<<n,">>":(d,n)=>d>>n,">>>":(d,n)=>d>>>n,"&":(d,n)=>d&n,"^":(d,n)=>d^n,"|":(d,n)=>d|n};class sn{constructor(n,c,f){this.left=c,this.operator=n,this.right=f}evaluate(){const n=Tn[this.operator];if(!n)throw new Error(`unexpected binary operator: '${this.operator}`);return n(this.left.evaluate(),this.right.evaluate())}toString(){return["b(",this.left.toString(),this.operator,this.right.toString(),")"].join(" ")}}const ln={"+":d=>d,"-":d=>-d,"~":d=>~d};class An{constructor(n,c){this.operator=n,this.expression=c}evaluate(){const n=ln[this.operator];if(!n)throw new Error(`unexpected unary operator: '${this.operator}`);return n(this.expression.evaluate())}toString(){return["u(",this.operator,this.expression.toString(),")"].join(" ")}}function tr(d){return(n,c)=>{for(let f=0;f<d.length;f++){const S=d[f](n,c);if(S!=="")return S}return""}}function Wt(d,n){var c;const f=d.substr(n).match(/^\s+/);return(c=f&&f[0])!==null&&c!==void 0?c:""}function Mt(d,n){const c=d.substr(n,1);return c.match(/^[1-9]$/)?c:""}function Or(d,n){var c;const f=d.substr(n).match(/^[0-9]+/);return(c=f&&f[0])!==null&&c!==void 0?c:""}function cn(d,n){const c=Or(d,n);if(c!=="")return c;const f=d.substr(n,1);if(n+=1,f!=="-"&&f!=="+")return"";const S=Or(d,n);return S===""?"":f+S}function Ir(d,n){const c=d.substr(n,1);if(n+=1,c.toLowerCase()!=="e")return"";const f=cn(d,n);return f===""?"":c+f}function or(d,n){const c=d.substr(n,1);if(c==="0")return c;const f=Mt(d,n);return n+=f.length,f===""?"":f+Or(d,n)}function Un(d,n){const c=or(d,n);if(n+=c.length,c==="")return"";const f=d.substr(n,1);if(n+=f.length,f!==".")return"";const S=Or(d,n);return n+=S.length,c+f+S+Ir(d,n)}function pr(d,n){const c=d.substr(n,1);if(n+=c.length,c!==".")return"";const f=Or(d,n);return n+=f.length,f===""?"":c+f+Ir(d,n)}function Xr(d,n){const c=or(d,n);return n+=c.length,c===""?"":c+Ir(d,n)}const st=tr([Un,pr,Xr]);function vi(d,n){var c;const f=d.substr(n).match(/^[01]+/);return(c=f&&f[0])!==null&&c!==void 0?c:""}function Rr(d,n){const c=d.substr(n,2);if(n+=c.length,c.toLowerCase()!=="0b")return"";const f=vi(d,n);return f===""?"":c+f}function Br(d,n){var c;const f=d.substr(n).match(/^[0-7]+/);return(c=f&&f[0])!==null&&c!==void 0?c:""}function Fn(d,n){const c=d.substr(n,2);if(n+=c.length,c.toLowerCase()!=="0o")return"";const f=Br(d,n);return f===""?"":c+f}function mi(d,n){var c;const f=d.substr(n).match(/^[0-9a-f]+/i);return(c=f&&f[0])!==null&&c!==void 0?c:""}function yt(d,n){const c=d.substr(n,2);if(n+=c.length,c.toLowerCase()!=="0x")return"";const f=mi(d,n);return f===""?"":c+f}const ot=tr([tr([Rr,Fn,yt]),st]);function lt(d,n){const c=ot(d,n);return n+=c.length,c===""?null:{evaluable:new bn(c),cursor:n}}function gt(d,n){const c=d.substr(n,1);if(n+=c.length,c!=="(")return null;const f=Mo(d,n);if(!f)return null;n=f.cursor,n+=Wt(d,n).length;const S=d.substr(n,1);return n+=S.length,S!==")"?null:{evaluable:f.evaluable,cursor:n}}function vr(d,n){var c;return(c=lt(d,n))!==null&&c!==void 0?c:gt(d,n)}function gi(d,n){const c=vr(d,n);if(c)return c;const f=d.substr(n,1);if(n+=f.length,f!=="+"&&f!=="-"&&f!=="~")return null;const S=gi(d,n);return S?(n=S.cursor,{cursor:n,evaluable:new An(f,S.evaluable)}):null}function dc(d,n,c){c+=Wt(n,c).length;const f=d.filter(S=>n.startsWith(S,c))[0];return f?(c+=f.length,c+=Wt(n,c).length,{cursor:c,operator:f}):null}function hc(d,n){return(c,f)=>{const S=d(c,f);if(!S)return null;f=S.cursor;let z=S.evaluable;for(;;){const $=dc(n,c,f);if(!$)break;f=$.cursor;const Se=d(c,f);if(!Se)return null;f=Se.cursor,z=new sn($.operator,z,Se.evaluable)}return z?{cursor:f,evaluable:z}:null}}const fc=[["**"],["*","/","%"],["+","-"],["<<",">>>",">>"],["&"],["^"],["|"]].reduce((d,n)=>hc(d,n),gi);function Mo(d,n){return n+=Wt(d,n).length,fc(d,n)}function pc(d){const n=Mo(d,0);return!n||n.cursor+Wt(d,n.cursor).length!==d.length?null:n.evaluable}function un(d){var n;const c=pc(d);return(n=c?.evaluate())!==null&&n!==void 0?n:null}function Eo(d){if(typeof d=="number")return d;if(typeof d=="string"){const n=un(d);if(!g(n))return n}return 0}function vc(d){return String(d)}function Ht(d){return n=>n.toFixed(Math.max(Math.min(d,20),0))}const mc=Ht(0);function Vi(d){return mc(d)+"%"}function Do(d){return String(d)}function va(d){return d}function bi({primary:d,secondary:n,forward:c,backward:f}){let S=!1;function z($){S||(S=!0,$(),S=!1)}d.emitter.on("change",$=>{z(()=>{n.setRawValue(c(d,n),$.options)})}),n.emitter.on("change",$=>{z(()=>{d.setRawValue(f(d,n),$.options)}),z(()=>{n.setRawValue(c(d,n),$.options)})}),z(()=>{n.setRawValue(c(d,n),{forceEmit:!1,last:!0})})}function sr(d,n){const c=d*(n.altKey?.1:1)*(n.shiftKey?10:1);return n.upKey?+c:n.downKey?-c:0}function _i(d){return{altKey:d.altKey,downKey:d.key==="ArrowDown",shiftKey:d.shiftKey,upKey:d.key==="ArrowUp"}}function dn(d){return{altKey:d.altKey,downKey:d.key==="ArrowLeft",shiftKey:d.shiftKey,upKey:d.key==="ArrowRight"}}function gc(d){return d==="ArrowUp"||d==="ArrowDown"}function To(d){return gc(d)||d==="ArrowLeft"||d==="ArrowRight"}function ma(d,n){var c,f;const S=n.ownerDocument.defaultView,z=n.getBoundingClientRect();return{x:d.pageX-(((c=S&&S.scrollX)!==null&&c!==void 0?c:0)+z.left),y:d.pageY-(((f=S&&S.scrollY)!==null&&f!==void 0?f:0)+z.top)}}class Ln{constructor(n){this.lastTouch_=null,this.onDocumentMouseMove_=this.onDocumentMouseMove_.bind(this),this.onDocumentMouseUp_=this.onDocumentMouseUp_.bind(this),this.onMouseDown_=this.onMouseDown_.bind(this),this.onTouchEnd_=this.onTouchEnd_.bind(this),this.onTouchMove_=this.onTouchMove_.bind(this),this.onTouchStart_=this.onTouchStart_.bind(this),this.elem_=n,this.emitter=new y,n.addEventListener("touchstart",this.onTouchStart_,{passive:!1}),n.addEventListener("touchmove",this.onTouchMove_,{passive:!0}),n.addEventListener("touchend",this.onTouchEnd_),n.addEventListener("mousedown",this.onMouseDown_)}computePosition_(n){const c=this.elem_.getBoundingClientRect();return{bounds:{width:c.width,height:c.height},point:n?{x:n.x,y:n.y}:null}}onMouseDown_(n){var c;n.preventDefault(),(c=n.currentTarget)===null||c===void 0||c.focus();const f=this.elem_.ownerDocument;f.addEventListener("mousemove",this.onDocumentMouseMove_),f.addEventListener("mouseup",this.onDocumentMouseUp_),this.emitter.emit("down",{altKey:n.altKey,data:this.computePosition_(ma(n,this.elem_)),sender:this,shiftKey:n.shiftKey})}onDocumentMouseMove_(n){this.emitter.emit("move",{altKey:n.altKey,data:this.computePosition_(ma(n,this.elem_)),sender:this,shiftKey:n.shiftKey})}onDocumentMouseUp_(n){const c=this.elem_.ownerDocument;c.removeEventListener("mousemove",this.onDocumentMouseMove_),c.removeEventListener("mouseup",this.onDocumentMouseUp_),this.emitter.emit("up",{altKey:n.altKey,data:this.computePosition_(ma(n,this.elem_)),sender:this,shiftKey:n.shiftKey})}onTouchStart_(n){n.preventDefault();const c=n.targetTouches.item(0),f=this.elem_.getBoundingClientRect();this.emitter.emit("down",{altKey:n.altKey,data:this.computePosition_(c?{x:c.clientX-f.left,y:c.clientY-f.top}:void 0),sender:this,shiftKey:n.shiftKey}),this.lastTouch_=c}onTouchMove_(n){const c=n.targetTouches.item(0),f=this.elem_.getBoundingClientRect();this.emitter.emit("move",{altKey:n.altKey,data:this.computePosition_(c?{x:c.clientX-f.left,y:c.clientY-f.top}:void 0),sender:this,shiftKey:n.shiftKey}),this.lastTouch_=c}onTouchEnd_(n){var c;const f=(c=n.targetTouches.item(0))!==null&&c!==void 0?c:this.lastTouch_,S=this.elem_.getBoundingClientRect();this.emitter.emit("up",{altKey:n.altKey,data:this.computePosition_(f?{x:f.clientX-S.left,y:f.clientY-S.top}:void 0),sender:this,shiftKey:n.shiftKey})}}function wt(d,n,c,f,S){return f+(d-n)/(c-n)*(S-f)}function Ao(d){return String(d.toFixed(10)).split(".")[1].replace(/0+$/,"").length}function Et(d,n,c){return Math.min(Math.max(d,n),c)}function Uo(d,n){return(d%n+n)%n}const Sr=E("txt");class bc{constructor(n,c){this.onChange_=this.onChange_.bind(this),this.props_=c.props,this.props_.emitter.on("change",this.onChange_),this.element=n.createElement("div"),this.element.classList.add(Sr(),Sr(void 0,"num")),c.arrayPosition&&this.element.classList.add(Sr(void 0,c.arrayPosition)),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("input");f.classList.add(Sr("i")),f.type="text",c.viewProps.bindDisabled(f),this.element.appendChild(f),this.inputElement=f,this.onDraggingChange_=this.onDraggingChange_.bind(this),this.dragging_=c.dragging,this.dragging_.emitter.on("change",this.onDraggingChange_),this.element.classList.add(Sr()),this.inputElement.classList.add(Sr("i"));const S=n.createElement("div");S.classList.add(Sr("k")),this.element.appendChild(S),this.knobElement=S;const z=n.createElementNS(de,"svg");z.classList.add(Sr("g")),this.knobElement.appendChild(z);const $=n.createElementNS(de,"path");$.classList.add(Sr("gb")),z.appendChild($),this.guideBodyElem_=$;const Se=n.createElementNS(de,"path");Se.classList.add(Sr("gh")),z.appendChild(Se),this.guideHeadElem_=Se;const Ge=n.createElement("div");Ge.classList.add(E("tt")()),this.knobElement.appendChild(Ge),this.tooltipElem_=Ge,c.value.emitter.on("change",this.onChange_),this.value=c.value,this.refresh()}onDraggingChange_(n){if(n.rawValue===null){this.element.classList.remove(Sr(void 0,"drg"));return}this.element.classList.add(Sr(void 0,"drg"));const c=n.rawValue/this.props_.get("draggingScale"),f=c+(c>0?-1:c<0?1:0),S=Et(-f,-4,4);this.guideHeadElem_.setAttributeNS(null,"d",[`M ${f+S},0 L${f},4 L${f+S},8`,`M ${c},-1 L${c},9`].join(" ")),this.guideBodyElem_.setAttributeNS(null,"d",`M 0,4 L${c},4`);const z=this.props_.get("formatter");this.tooltipElem_.textContent=z(this.value.rawValue),this.tooltipElem_.style.left=`${c}px`}refresh(){const n=this.props_.get("formatter");this.inputElement.value=n(this.value.rawValue)}onChange_(){this.refresh()}}class wi{constructor(n,c){var f;this.originRawValue_=0,this.onInputChange_=this.onInputChange_.bind(this),this.onInputKeyDown_=this.onInputKeyDown_.bind(this),this.onInputKeyUp_=this.onInputKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.baseStep_=c.baseStep,this.parser_=c.parser,this.props=c.props,this.sliderProps_=(f=c.sliderProps)!==null&&f!==void 0?f:null,this.value=c.value,this.viewProps=c.viewProps,this.dragging_=j(null),this.view=new bc(n,{arrayPosition:c.arrayPosition,dragging:this.dragging_,props:this.props,value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_),this.view.inputElement.addEventListener("keydown",this.onInputKeyDown_),this.view.inputElement.addEventListener("keyup",this.onInputKeyUp_);const S=new Ln(this.view.knobElement);S.emitter.on("down",this.onPointerDown_),S.emitter.on("move",this.onPointerMove_),S.emitter.on("up",this.onPointerUp_)}constrainValue_(n){var c,f;const S=(c=this.sliderProps_)===null||c===void 0?void 0:c.get("minValue"),z=(f=this.sliderProps_)===null||f===void 0?void 0:f.get("maxValue");let $=n;return S!==void 0&&($=Math.max($,S)),z!==void 0&&($=Math.min($,z)),$}onInputChange_(n){const c=n.currentTarget.value,f=this.parser_(c);g(f)||(this.value.rawValue=this.constrainValue_(f)),this.view.refresh()}onInputKeyDown_(n){const c=sr(this.baseStep_,_i(n));c!==0&&this.value.setRawValue(this.constrainValue_(this.value.rawValue+c),{forceEmit:!1,last:!1})}onInputKeyUp_(n){sr(this.baseStep_,_i(n))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}onPointerDown_(){this.originRawValue_=this.value.rawValue,this.dragging_.rawValue=0}computeDraggingValue_(n){if(!n.point)return null;const c=n.point.x-n.bounds.width/2;return this.constrainValue_(this.originRawValue_+c*this.props.get("draggingScale"))}onPointerMove_(n){const c=this.computeDraggingValue_(n.data);c!==null&&(this.value.setRawValue(c,{forceEmit:!1,last:!1}),this.dragging_.rawValue=this.value.rawValue-this.originRawValue_)}onPointerUp_(n){const c=this.computeDraggingValue_(n.data);c!==null&&(this.value.setRawValue(c,{forceEmit:!0,last:!0}),this.dragging_.rawValue=null)}}const ga=E("sld");class _c{constructor(n,c){this.onChange_=this.onChange_.bind(this),this.props_=c.props,this.props_.emitter.on("change",this.onChange_),this.element=n.createElement("div"),this.element.classList.add(ga()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(ga("t")),c.viewProps.bindTabIndex(f),this.element.appendChild(f),this.trackElement=f;const S=n.createElement("div");S.classList.add(ga("k")),this.trackElement.appendChild(S),this.knobElement=S,c.value.emitter.on("change",this.onChange_),this.value=c.value,this.update_()}update_(){const n=Et(wt(this.value.rawValue,this.props_.get("minValue"),this.props_.get("maxValue"),0,100),0,100);this.knobElement.style.width=`${n}%`}onChange_(){this.update_()}}class wc{constructor(n,c){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDownOrMove_=this.onPointerDownOrMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.baseStep_=c.baseStep,this.value=c.value,this.viewProps=c.viewProps,this.props=c.props,this.view=new _c(n,{props:this.props,value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Ln(this.view.trackElement),this.ptHandler_.emitter.on("down",this.onPointerDownOrMove_),this.ptHandler_.emitter.on("move",this.onPointerDownOrMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.trackElement.addEventListener("keydown",this.onKeyDown_),this.view.trackElement.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(n,c){n.point&&this.value.setRawValue(wt(Et(n.point.x,0,n.bounds.width),0,n.bounds.width,this.props.get("minValue"),this.props.get("maxValue")),c)}onPointerDownOrMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onKeyDown_(n){const c=sr(this.baseStep_,dn(n));c!==0&&this.value.setRawValue(this.value.rawValue+c,{forceEmit:!1,last:!1})}onKeyUp_(n){sr(this.baseStep_,dn(n))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const ba=E("sldtxt");class yc{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(ba());const f=n.createElement("div");f.classList.add(ba("s")),this.sliderView_=c.sliderView,f.appendChild(this.sliderView_.element),this.element.appendChild(f);const S=n.createElement("div");S.classList.add(ba("t")),this.textView_=c.textView,S.appendChild(this.textView_.element),this.element.appendChild(S)}}class _a{constructor(n,c){this.value=c.value,this.viewProps=c.viewProps,this.sliderC_=new wc(n,{baseStep:c.baseStep,props:c.sliderProps,value:c.value,viewProps:this.viewProps}),this.textC_=new wi(n,{baseStep:c.baseStep,parser:c.parser,props:c.textProps,sliderProps:c.sliderProps,value:c.value,viewProps:c.viewProps}),this.view=new yc(n,{sliderView:this.sliderC_.view,textView:this.textC_.view})}get sliderController(){return this.sliderC_}get textController(){return this.textC_}}function yi(d,n){d.write(n)}function Gi(d){const n=W;if(Array.isArray(d))return n.required.array(n.required.object({text:n.required.string,value:n.required.raw}))(d).value;if(typeof d=="object")return n.required.raw(d).value}function Fo(d){if(d==="inline"||d==="popup")return d}function _n(d){const n=W;return n.required.object({max:n.optional.number,min:n.optional.number,step:n.optional.number})(d).value}function Lo(d){if(Array.isArray(d))return d;const n=[];return Object.keys(d).forEach(c=>{n.push({text:c,value:d[c]})}),n}function wa(d){return g(d)?null:new Fr(Lo(d))}function xc(d){const n=d?zt(d,Ot):null;return n?n.step:null}function zi(d,n){const c=d&&zt(d,Ot);return c?Ao(c.step):Math.max(Ao(n),2)}function ei(d){const n=xc(d);return n??1}function ti(d,n){var c;const f=d&&zt(d,Ot),S=Math.abs((c=f?.step)!==null&&c!==void 0?c:n);return S===0?.1:Math.pow(10,Math.floor(Math.log10(S))-1)}const ji=E("ckb");class Sc{constructor(n,c){this.onValueChange_=this.onValueChange_.bind(this),this.element=n.createElement("div"),this.element.classList.add(ji()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("label");f.classList.add(ji("l")),this.element.appendChild(f);const S=n.createElement("input");S.classList.add(ji("i")),S.type="checkbox",f.appendChild(S),this.inputElement=S,c.viewProps.bindDisabled(this.inputElement);const z=n.createElement("div");z.classList.add(ji("w")),f.appendChild(z);const $=Oe(n,"check");z.appendChild($),c.value.emitter.on("change",this.onValueChange_),this.value=c.value,this.update_()}update_(){this.inputElement.checked=this.value.rawValue}onValueChange_(){this.update_()}}class Cc{constructor(n,c){this.onInputChange_=this.onInputChange_.bind(this),this.value=c.value,this.viewProps=c.viewProps,this.view=new Sc(n,{value:this.value,viewProps:this.viewProps}),this.view.inputElement.addEventListener("change",this.onInputChange_)}onInputChange_(n){const c=n.currentTarget;this.value.rawValue=c.checked}}function kc(d){const n=[],c=wa(d.options);return c&&n.push(c),new Ur(n)}const Pc={id:"input-bool",type:"input",accept:(d,n)=>{if(typeof d!="boolean")return null;const c=Y(n,{options:W.optional.custom(Gi)});return c?{initialValue:d,params:c}:null},binding:{reader:d=>pt,constraint:d=>kc(d.params),writer:d=>yi},controller:d=>{const n=d.document,c=d.value,f=d.constraint,S=f&&zt(f,Fr);return S?new Lr(n,{props:new U({options:S.values.value("options")}),value:c,viewProps:d.viewProps}):new Cc(n,{value:c,viewProps:d.viewProps})}},On=E("col");class Mc{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(On()),c.foldable.bindExpandedClass(this.element,On(void 0,"expanded")),F(c.foldable,"completed",M(this.element,On(void 0,"cpl")));const f=n.createElement("div");f.classList.add(On("h")),this.element.appendChild(f);const S=n.createElement("div");S.classList.add(On("s")),f.appendChild(S),this.swatchElement=S;const z=n.createElement("div");if(z.classList.add(On("t")),f.appendChild(z),this.textElement=z,c.pickerLayout==="inline"){const $=n.createElement("div");$.classList.add(On("p")),this.element.appendChild($),this.pickerElement=$}else this.pickerElement=null}}function Ec(d,n,c){const f=Et(d/255,0,1),S=Et(n/255,0,1),z=Et(c/255,0,1),$=Math.max(f,S,z),Se=Math.min(f,S,z),Ge=$-Se;let He=0,it=0;const vt=(Se+$)/2;return Ge!==0&&(it=Ge/(1-Math.abs($+Se-1)),f===$?He=(S-z)/Ge:S===$?He=2+(z-f)/Ge:He=4+(f-S)/Ge,He=He/6+(He<0?1:0)),[He*360,it*100,vt*100]}function Dc(d,n,c){const f=(d%360+360)%360,S=Et(n/100,0,1),z=Et(c/100,0,1),$=(1-Math.abs(2*z-1))*S,Se=$*(1-Math.abs(f/60%2-1)),Ge=z-$/2;let He,it,vt;return f>=0&&f<60?[He,it,vt]=[$,Se,0]:f>=60&&f<120?[He,it,vt]=[Se,$,0]:f>=120&&f<180?[He,it,vt]=[0,$,Se]:f>=180&&f<240?[He,it,vt]=[0,Se,$]:f>=240&&f<300?[He,it,vt]=[Se,0,$]:[He,it,vt]=[$,0,Se],[(He+Ge)*255,(it+Ge)*255,(vt+Ge)*255]}function Tc(d,n,c){const f=Et(d/255,0,1),S=Et(n/255,0,1),z=Et(c/255,0,1),$=Math.max(f,S,z),Se=$-Math.min(f,S,z);let Ge;Se===0?Ge=0:$===f?Ge=60*(((S-z)/Se%6+6)%6):$===S?Ge=60*((z-f)/Se+2):Ge=60*((f-S)/Se+4);const He=$===0?0:Se/$,it=$;return[Ge,He*100,it*100]}function Oo(d,n,c){const f=Uo(d,360),S=Et(n/100,0,1),z=Et(c/100,0,1),$=z*S,Se=$*(1-Math.abs(f/60%2-1)),Ge=z-$;let He,it,vt;return f>=0&&f<60?[He,it,vt]=[$,Se,0]:f>=60&&f<120?[He,it,vt]=[Se,$,0]:f>=120&&f<180?[He,it,vt]=[0,$,Se]:f>=180&&f<240?[He,it,vt]=[0,Se,$]:f>=240&&f<300?[He,it,vt]=[Se,0,$]:[He,it,vt]=[$,0,Se],[(He+Ge)*255,(it+Ge)*255,(vt+Ge)*255]}function Ac(d,n,c){const f=c+n*(100-Math.abs(2*c-100))/200;return[d,f!==0?n*(100-Math.abs(2*c-100))/f:0,c+n*(100-Math.abs(2*c-100))/200]}function Uc(d,n,c){const f=100-Math.abs(c*(200-n)/100-100);return[d,f!==0?n*c/f:0,c*(200-n)/200]}function In(d){return[d[0],d[1],d[2]]}function Io(d,n){return[d[0],d[1],d[2],n]}const Fc={hsl:{hsl:(d,n,c)=>[d,n,c],hsv:Ac,rgb:Dc},hsv:{hsl:Uc,hsv:(d,n,c)=>[d,n,c],rgb:Oo},rgb:{hsl:Ec,hsv:Tc,rgb:(d,n,c)=>[d,n,c]}};function Wi(d,n){return[n==="float"?1:d==="rgb"?255:360,n==="float"?1:d==="rgb"?255:100,n==="float"?1:d==="rgb"?255:100]}function Lc(d,n){return d===n?n:Uo(d,n)}function Oc(d,n,c){var f;const S=Wi(n,c);return[n==="rgb"?Et(d[0],0,S[0]):Lc(d[0],S[0]),Et(d[1],0,S[1]),Et(d[2],0,S[2]),Et((f=d[3])!==null&&f!==void 0?f:1,0,1)]}function Ro(d,n,c,f){const S=Wi(n,c),z=Wi(n,f);return d.map(($,Se)=>$/S[Se]*z[Se])}function Ic(d,n,c){const f=Ro(d,n.mode,n.type,"int");return Ro(Fc[n.mode][c.mode](...f),c.mode,"int",c.type)}function Hi(d,n){return typeof d!="object"||g(d)?!1:n in d&&typeof d[n]=="number"}class $e{static black(n="int"){return new $e([0,0,0],"rgb",n)}static fromObject(n,c="int"){const f="a"in n?[n.r,n.g,n.b,n.a]:[n.r,n.g,n.b];return new $e(f,"rgb",c)}static toRgbaObject(n,c="int"){return n.toRgbaObject(c)}static isRgbColorObject(n){return Hi(n,"r")&&Hi(n,"g")&&Hi(n,"b")}static isRgbaColorObject(n){return this.isRgbColorObject(n)&&Hi(n,"a")}static isColorObject(n){return this.isRgbColorObject(n)}static equals(n,c){if(n.mode!==c.mode)return!1;const f=n.comps_,S=c.comps_;for(let z=0;z<f.length;z++)if(f[z]!==S[z])return!1;return!0}constructor(n,c,f="int"){this.mode=c,this.type=f,this.comps_=Oc(n,c,f)}getComponents(n,c="int"){return Io(Ic(In(this.comps_),{mode:this.mode,type:this.type},{mode:n??this.mode,type:c}),this.comps_[3])}toRgbaObject(n="int"){const c=this.getComponents("rgb",n);return{r:c[0],g:c[1],b:c[2],a:c[3]}}}const wn=E("colp");class Rc{constructor(n,c){this.alphaViews_=null,this.element=n.createElement("div"),this.element.classList.add(wn()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(wn("hsv"));const S=n.createElement("div");S.classList.add(wn("sv")),this.svPaletteView_=c.svPaletteView,S.appendChild(this.svPaletteView_.element),f.appendChild(S);const z=n.createElement("div");z.classList.add(wn("h")),this.hPaletteView_=c.hPaletteView,z.appendChild(this.hPaletteView_.element),f.appendChild(z),this.element.appendChild(f);const $=n.createElement("div");if($.classList.add(wn("rgb")),this.textView_=c.textView,$.appendChild(this.textView_.element),this.element.appendChild($),c.alphaViews){this.alphaViews_={palette:c.alphaViews.palette,text:c.alphaViews.text};const Se=n.createElement("div");Se.classList.add(wn("a"));const Ge=n.createElement("div");Ge.classList.add(wn("ap")),Ge.appendChild(this.alphaViews_.palette.element),Se.appendChild(Ge);const He=n.createElement("div");He.classList.add(wn("at")),He.appendChild(this.alphaViews_.text.element),Se.appendChild(He),this.element.appendChild(Se)}}get allFocusableElements(){const n=[this.svPaletteView_.element,this.hPaletteView_.element,this.textView_.modeSelectElement,...this.textView_.textViews.map(c=>c.inputElement)];return this.alphaViews_&&n.push(this.alphaViews_.palette.element,this.alphaViews_.text.inputElement),n}}function Bc(d){return d==="int"?"int":d==="float"?"float":void 0}function ya(d){const n=W;return Y(d,{alpha:n.optional.boolean,color:n.optional.object({alpha:n.optional.boolean,type:n.optional.custom(Bc)}),expanded:n.optional.boolean,picker:n.optional.custom(Fo)})}function Rn(d){return d?.1:1}function Bn(d){var n;return(n=d.color)===null||n===void 0?void 0:n.type}function Nc(d,n){return d.alpha===n.alpha&&d.mode===n.mode&&d.notation===n.notation&&d.type===n.type}function Cr(d,n){const c=d.match(/^(.+)%$/);return Math.min(c?parseFloat(c[1])*.01*n:parseFloat(d),n)}const Vc={deg:d=>d,grad:d=>d*360/400,rad:d=>d*360/(2*Math.PI),turn:d=>d*360};function Bo(d){const n=d.match(/^([0-9.]+?)(deg|grad|rad|turn)$/);if(!n)return parseFloat(d);const c=parseFloat(n[1]),f=n[2];return Vc[f](c)}function No(d){const n=d.match(/^rgb\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!n)return null;const c=[Cr(n[1],255),Cr(n[2],255),Cr(n[3],255)];return isNaN(c[0])||isNaN(c[1])||isNaN(c[2])?null:c}function Vo(d){return n=>{const c=No(n);return c?new $e(c,"rgb",d):null}}function Go(d){const n=d.match(/^rgba\(\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!n)return null;const c=[Cr(n[1],255),Cr(n[2],255),Cr(n[3],255),Cr(n[4],1)];return isNaN(c[0])||isNaN(c[1])||isNaN(c[2])||isNaN(c[3])?null:c}function zo(d){return n=>{const c=Go(n);return c?new $e(c,"rgb",d):null}}function jo(d){const n=d.match(/^hsl\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!n)return null;const c=[Bo(n[1]),Cr(n[2],100),Cr(n[3],100)];return isNaN(c[0])||isNaN(c[1])||isNaN(c[2])?null:c}function Wo(d){return n=>{const c=jo(n);return c?new $e(c,"hsl",d):null}}function Ho(d){const n=d.match(/^hsla\(\s*([0-9A-Fa-f.]+(?:deg|grad|rad|turn)?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*,\s*([0-9A-Fa-f.]+%?)\s*\)$/);if(!n)return null;const c=[Bo(n[1]),Cr(n[2],100),Cr(n[3],100),Cr(n[4],1)];return isNaN(c[0])||isNaN(c[1])||isNaN(c[2])||isNaN(c[3])?null:c}function Xo(d){return n=>{const c=Ho(n);return c?new $e(c,"hsl",d):null}}function Ko(d){const n=d.match(/^#([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);if(n)return[parseInt(n[1]+n[1],16),parseInt(n[2]+n[2],16),parseInt(n[3]+n[3],16)];const c=d.match(/^(?:#|0x)([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);return c?[parseInt(c[1],16),parseInt(c[2],16),parseInt(c[3],16)]:null}function Gc(d){const n=Ko(d);return n?new $e(n,"rgb","int"):null}function Yo(d){const n=d.match(/^#?([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])([0-9A-Fa-f])$/);if(n)return[parseInt(n[1]+n[1],16),parseInt(n[2]+n[2],16),parseInt(n[3]+n[3],16),wt(parseInt(n[4]+n[4],16),0,255,0,1)];const c=d.match(/^(?:#|0x)?([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})([0-9A-Fa-f]{2})$/);return c?[parseInt(c[1],16),parseInt(c[2],16),parseInt(c[3],16),wt(parseInt(c[4],16),0,255,0,1)]:null}function zc(d){const n=Yo(d);return n?new $e(n,"rgb","int"):null}function qo(d){const n=d.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);if(!n)return null;const c=[parseFloat(n[1]),parseFloat(n[2]),parseFloat(n[3])];return isNaN(c[0])||isNaN(c[1])||isNaN(c[2])?null:c}function Zo(d){return n=>{const c=qo(n);return c?new $e(c,"rgb",d):null}}function Jo(d){const n=d.match(/^\{\s*r\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*g\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*b\s*:\s*([0-9A-Fa-f.]+%?)\s*,\s*a\s*:\s*([0-9A-Fa-f.]+%?)\s*\}$/);if(!n)return null;const c=[parseFloat(n[1]),parseFloat(n[2]),parseFloat(n[3]),parseFloat(n[4])];return isNaN(c[0])||isNaN(c[1])||isNaN(c[2])||isNaN(c[3])?null:c}function Qo(d){return n=>{const c=Jo(n);return c?new $e(c,"rgb",d):null}}const jc=[{parser:Ko,result:{alpha:!1,mode:"rgb",notation:"hex"}},{parser:Yo,result:{alpha:!0,mode:"rgb",notation:"hex"}},{parser:No,result:{alpha:!1,mode:"rgb",notation:"func"}},{parser:Go,result:{alpha:!0,mode:"rgb",notation:"func"}},{parser:jo,result:{alpha:!1,mode:"hsl",notation:"func"}},{parser:Ho,result:{alpha:!0,mode:"hsl",notation:"func"}},{parser:qo,result:{alpha:!1,mode:"rgb",notation:"object"}},{parser:Jo,result:{alpha:!0,mode:"rgb",notation:"object"}}];function Wc(d){return jc.reduce((n,{parser:c,result:f})=>n||(c(d)?f:null),null)}function xa(d,n="int"){const c=Wc(d);return c?c.notation==="hex"&&n!=="float"?Object.assign(Object.assign({},c),{type:"int"}):c.notation==="func"?Object.assign(Object.assign({},c),{type:n}):null:null}const $o={int:[Gc,zc,Vo("int"),zo("int"),Wo("int"),Xo("int"),Zo("int"),Qo("int")],float:[Vo("float"),zo("float"),Wo("float"),Xo("float"),Zo("float"),Qo("float")]};function Hc(d){const n=$o[d];return c=>{if(typeof c!="string")return $e.black(d);const f=n.reduce((S,z)=>S||z(c),null);return f??$e.black(d)}}function Sa(d){const n=$o[d];return c=>n.reduce((f,S)=>f||S(c),null)}function es(d){const n=Et(Math.floor(d),0,255).toString(16);return n.length===1?`0${n}`:n}function ts(d,n="#"){return`${n}${In(d.getComponents("rgb")).map(es).join("")}`}function Ca(d,n="#"){const c=d.getComponents("rgb");return`${n}${[c[0],c[1],c[2],c[3]*255].map(es).join("")}`}function rs(d,n){const c=Ht(n==="float"?2:0);return`rgb(${In(d.getComponents("rgb",n)).map(f=>c(f)).join(", ")})`}function Xc(d){return n=>rs(n,d)}function Xi(d,n){const c=Ht(2),f=Ht(n==="float"?2:0);return`rgba(${d.getComponents("rgb",n).map((S,z)=>(z===3?c:f)(S)).join(", ")})`}function Kc(d){return n=>Xi(n,d)}function Yc(d){const n=[Ht(0),Vi,Vi];return`hsl(${In(d.getComponents("hsl")).map((c,f)=>n[f](c)).join(", ")})`}function qc(d){const n=[Ht(0),Vi,Vi,Ht(2)];return`hsla(${d.getComponents("hsl").map((c,f)=>n[f](c)).join(", ")})`}function ns(d,n){const c=Ht(n==="float"?2:0),f=["r","g","b"];return`{${In(d.getComponents("rgb",n)).map((S,z)=>`${f[z]}: ${c(S)}`).join(", ")}}`}function Zc(d){return n=>ns(n,d)}function is(d,n){const c=Ht(2),f=Ht(n==="float"?2:0),S=["r","g","b","a"];return`{${d.getComponents("rgb",n).map((z,$)=>{const Se=$===3?c:f;return`${S[$]}: ${Se(z)}`}).join(", ")}}`}function Jc(d){return n=>is(n,d)}const Qc=[{format:{alpha:!1,mode:"rgb",notation:"hex",type:"int"},stringifier:ts},{format:{alpha:!0,mode:"rgb",notation:"hex",type:"int"},stringifier:Ca},{format:{alpha:!1,mode:"hsl",notation:"func",type:"int"},stringifier:Yc},{format:{alpha:!0,mode:"hsl",notation:"func",type:"int"},stringifier:qc},...["int","float"].reduce((d,n)=>[...d,{format:{alpha:!1,mode:"rgb",notation:"func",type:n},stringifier:Xc(n)},{format:{alpha:!0,mode:"rgb",notation:"func",type:n},stringifier:Kc(n)},{format:{alpha:!1,mode:"rgb",notation:"object",type:n},stringifier:Zc(n)},{format:{alpha:!0,mode:"rgb",notation:"object",type:n},stringifier:Jc(n)}],[])];function ka(d){return Qc.reduce((n,c)=>n||(Nc(c.format,d)?c.stringifier:null),null)}const xi=E("apl");class $c{constructor(n,c){this.onValueChange_=this.onValueChange_.bind(this),this.value=c.value,this.value.emitter.on("change",this.onValueChange_),this.element=n.createElement("div"),this.element.classList.add(xi()),c.viewProps.bindClassModifiers(this.element),c.viewProps.bindTabIndex(this.element);const f=n.createElement("div");f.classList.add(xi("b")),this.element.appendChild(f);const S=n.createElement("div");S.classList.add(xi("c")),f.appendChild(S),this.colorElem_=S;const z=n.createElement("div");z.classList.add(xi("m")),this.element.appendChild(z),this.markerElem_=z;const $=n.createElement("div");$.classList.add(xi("p")),this.markerElem_.appendChild($),this.previewElem_=$,this.update_()}update_(){const n=this.value.rawValue,c=n.getComponents("rgb"),f=new $e([c[0],c[1],c[2],0],"rgb"),S=new $e([c[0],c[1],c[2],255],"rgb"),z=["to right",Xi(f),Xi(S)];this.colorElem_.style.background=`linear-gradient(${z.join(",")})`,this.previewElem_.style.backgroundColor=Xi(n);const $=wt(c[3],0,1,0,100);this.markerElem_.style.left=`${$}%`}onValueChange_(){this.update_()}}class eu{constructor(n,c){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=c.value,this.viewProps=c.viewProps,this.view=new $c(n,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Ln(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(n,c){if(!n.point)return;const f=n.point.x/n.bounds.width,[S,z,$]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new $e([S,z,$,f],"hsv"),c)}onPointerDown_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onKeyDown_(n){const c=sr(Rn(!0),dn(n));if(c===0)return;const[f,S,z,$]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new $e([f,S,z,$+c],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(n){sr(Rn(!0),dn(n))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const ri=E("coltxt");function tu(d){const n=d.createElement("select");return n.appendChild([{text:"RGB",value:"rgb"},{text:"HSL",value:"hsl"},{text:"HSV",value:"hsv"}].reduce((c,f)=>{const S=d.createElement("option");return S.textContent=f.text,S.value=f.value,c.appendChild(S),c},d.createDocumentFragment())),n}class ru{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(ri()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(ri("m")),this.modeElem_=tu(n),this.modeElem_.classList.add(ri("ms")),f.appendChild(this.modeSelectElement),c.viewProps.bindDisabled(this.modeElem_);const S=n.createElement("div");S.classList.add(ri("mm")),S.appendChild(Oe(n,"dropdown")),f.appendChild(S),this.element.appendChild(f);const z=n.createElement("div");z.classList.add(ri("w")),this.element.appendChild(z),this.textsElem_=z,this.textViews_=c.textViews,this.applyTextViews_(),O(c.colorMode,$=>{this.modeElem_.value=$})}get modeSelectElement(){return this.modeElem_}get textViews(){return this.textViews_}set textViews(n){this.textViews_=n,this.applyTextViews_()}applyTextViews_(){ke(this.textsElem_);const n=this.element.ownerDocument;this.textViews_.forEach(c=>{const f=n.createElement("div");f.classList.add(ri("c")),f.appendChild(c.element),this.textsElem_.appendChild(f)})}}function nu(d){return Ht(d==="float"?2:0)}function iu(d,n,c){const f=Wi(d,n)[c];return new Lt({min:0,max:f})}function Pa(d,n,c){return new wi(d,{arrayPosition:c===0?"fst":c===2?"lst":"mid",baseStep:Rn(!1),parser:n.parser,props:U.fromObject({draggingScale:n.colorType==="float"?.01:1,formatter:nu(n.colorType)}),value:j(0,{constraint:iu(n.colorMode,n.colorType,c)}),viewProps:n.viewProps})}class au{constructor(n,c){this.onModeSelectChange_=this.onModeSelectChange_.bind(this),this.colorType_=c.colorType,this.parser_=c.parser,this.value=c.value,this.viewProps=c.viewProps,this.colorMode=j(this.value.rawValue.mode),this.ccs_=this.createComponentControllers_(n),this.view=new ru(n,{colorMode:this.colorMode,textViews:[this.ccs_[0].view,this.ccs_[1].view,this.ccs_[2].view],viewProps:this.viewProps}),this.view.modeSelectElement.addEventListener("change",this.onModeSelectChange_)}createComponentControllers_(n){const c={colorMode:this.colorMode.rawValue,colorType:this.colorType_,parser:this.parser_,viewProps:this.viewProps},f=[Pa(n,c,0),Pa(n,c,1),Pa(n,c,2)];return f.forEach((S,z)=>{bi({primary:this.value,secondary:S.value,forward:$=>$.rawValue.getComponents(this.colorMode.rawValue,this.colorType_)[z],backward:($,Se)=>{const Ge=this.colorMode.rawValue,He=$.rawValue.getComponents(Ge,this.colorType_);return He[z]=Se.rawValue,new $e(Io(In(He),He[3]),Ge,this.colorType_)}})}),f}onModeSelectChange_(n){const c=n.currentTarget;this.colorMode.rawValue=c.value,this.ccs_=this.createComponentControllers_(this.view.element.ownerDocument),this.view.textViews=[this.ccs_[0].view,this.ccs_[1].view,this.ccs_[2].view]}}const Ma=E("hpl");class ou{constructor(n,c){this.onValueChange_=this.onValueChange_.bind(this),this.value=c.value,this.value.emitter.on("change",this.onValueChange_),this.element=n.createElement("div"),this.element.classList.add(Ma()),c.viewProps.bindClassModifiers(this.element),c.viewProps.bindTabIndex(this.element);const f=n.createElement("div");f.classList.add(Ma("c")),this.element.appendChild(f);const S=n.createElement("div");S.classList.add(Ma("m")),this.element.appendChild(S),this.markerElem_=S,this.update_()}update_(){const[n]=this.value.rawValue.getComponents("hsv");this.markerElem_.style.backgroundColor=rs(new $e([n,100,100],"hsv"));const c=wt(n,0,360,0,100);this.markerElem_.style.left=`${c}%`}onValueChange_(){this.update_()}}class su{constructor(n,c){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=c.value,this.viewProps=c.viewProps,this.view=new ou(n,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Ln(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(n,c){if(!n.point)return;const f=wt(Et(n.point.x,0,n.bounds.width),0,n.bounds.width,0,360),[,S,z,$]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new $e([f,S,z,$],"hsv"),c)}onPointerDown_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onKeyDown_(n){const c=sr(Rn(!1),dn(n));if(c===0)return;const[f,S,z,$]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new $e([f+c,S,z,$],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(n){sr(Rn(!1),dn(n))!==0&&this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}const Ea=E("svp"),as=64;class lu{constructor(n,c){this.onValueChange_=this.onValueChange_.bind(this),this.value=c.value,this.value.emitter.on("change",this.onValueChange_),this.element=n.createElement("div"),this.element.classList.add(Ea()),c.viewProps.bindClassModifiers(this.element),c.viewProps.bindTabIndex(this.element);const f=n.createElement("canvas");f.height=as,f.width=as,f.classList.add(Ea("c")),this.element.appendChild(f),this.canvasElement=f;const S=n.createElement("div");S.classList.add(Ea("m")),this.element.appendChild(S),this.markerElem_=S,this.update_()}update_(){const n=ce(this.canvasElement);if(!n)return;const c=this.value.rawValue.getComponents("hsv"),f=this.canvasElement.width,S=this.canvasElement.height,z=n.getImageData(0,0,f,S),$=z.data;for(let He=0;He<S;He++)for(let it=0;it<f;it++){const vt=wt(it,0,f,0,100),Nn=wt(He,0,S,100,0),Vn=Oo(c[0],vt,Nn),oi=(He*f+it)*4;$[oi]=Vn[0],$[oi+1]=Vn[1],$[oi+2]=Vn[2],$[oi+3]=255}n.putImageData(z,0,0);const Se=wt(c[1],0,100,0,100);this.markerElem_.style.left=`${Se}%`;const Ge=wt(c[2],0,100,100,0);this.markerElem_.style.top=`${Ge}%`}onValueChange_(){this.update_()}}class cu{constructor(n,c){this.onKeyDown_=this.onKeyDown_.bind(this),this.onKeyUp_=this.onKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=c.value,this.viewProps=c.viewProps,this.view=new lu(n,{value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Ln(this.view.element),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.element.addEventListener("keydown",this.onKeyDown_),this.view.element.addEventListener("keyup",this.onKeyUp_)}handlePointerEvent_(n,c){if(!n.point)return;const f=wt(n.point.x,0,n.bounds.width,0,100),S=wt(n.point.y,0,n.bounds.height,100,0),[z,,,$]=this.value.rawValue.getComponents("hsv");this.value.setRawValue(new $e([z,f,S,$],"hsv"),c)}onPointerDown_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onKeyDown_(n){To(n.key)&&n.preventDefault();const[c,f,S,z]=this.value.rawValue.getComponents("hsv"),$=Rn(!1),Se=sr($,dn(n)),Ge=sr($,_i(n));Se===0&&Ge===0||this.value.setRawValue(new $e([c,f+Se,S+Ge,z],"hsv"),{forceEmit:!1,last:!1})}onKeyUp_(n){const c=Rn(!1),f=sr(c,dn(n)),S=sr(c,_i(n));f===0&&S===0||this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}class uu{constructor(n,c){this.value=c.value,this.viewProps=c.viewProps,this.hPaletteC_=new su(n,{value:this.value,viewProps:this.viewProps}),this.svPaletteC_=new cu(n,{value:this.value,viewProps:this.viewProps}),this.alphaIcs_=c.supportsAlpha?{palette:new eu(n,{value:this.value,viewProps:this.viewProps}),text:new wi(n,{parser:un,baseStep:.1,props:U.fromObject({draggingScale:.01,formatter:Ht(2)}),value:j(0,{constraint:new Lt({min:0,max:1})}),viewProps:this.viewProps})}:null,this.alphaIcs_&&bi({primary:this.value,secondary:this.alphaIcs_.text.value,forward:f=>f.rawValue.getComponents()[3],backward:(f,S)=>{const z=f.rawValue.getComponents();return z[3]=S.rawValue,new $e(z,f.rawValue.mode)}}),this.textC_=new au(n,{colorType:c.colorType,parser:un,value:this.value,viewProps:this.viewProps}),this.view=new Rc(n,{alphaViews:this.alphaIcs_?{palette:this.alphaIcs_.palette.view,text:this.alphaIcs_.text.view}:null,hPaletteView:this.hPaletteC_.view,supportsAlpha:c.supportsAlpha,svPaletteView:this.svPaletteC_.view,textView:this.textC_.view,viewProps:this.viewProps})}get textController(){return this.textC_}}const Da=E("colsw");class du{constructor(n,c){this.onValueChange_=this.onValueChange_.bind(this),c.value.emitter.on("change",this.onValueChange_),this.value=c.value,this.element=n.createElement("div"),this.element.classList.add(Da()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(Da("sw")),this.element.appendChild(f),this.swatchElem_=f;const S=n.createElement("button");S.classList.add(Da("b")),c.viewProps.bindDisabled(S),this.element.appendChild(S),this.buttonElement=S,this.update_()}update_(){const n=this.value.rawValue;this.swatchElem_.style.backgroundColor=Ca(n)}onValueChange_(){this.update_()}}class hu{constructor(n,c){this.value=c.value,this.viewProps=c.viewProps,this.view=new du(n,{value:this.value,viewProps:this.viewProps})}}class Ta{constructor(n,c){this.onButtonBlur_=this.onButtonBlur_.bind(this),this.onButtonClick_=this.onButtonClick_.bind(this),this.onPopupChildBlur_=this.onPopupChildBlur_.bind(this),this.onPopupChildKeydown_=this.onPopupChildKeydown_.bind(this),this.value=c.value,this.viewProps=c.viewProps,this.foldable_=Ae.create(c.expanded),this.swatchC_=new hu(n,{value:this.value,viewProps:this.viewProps});const f=this.swatchC_.view.buttonElement;f.addEventListener("blur",this.onButtonBlur_),f.addEventListener("click",this.onButtonClick_),this.textC_=new fr(n,{parser:c.parser,props:U.fromObject({formatter:c.formatter}),value:this.value,viewProps:this.viewProps}),this.view=new Mc(n,{foldable:this.foldable_,pickerLayout:c.pickerLayout}),this.view.swatchElement.appendChild(this.swatchC_.view.element),this.view.textElement.appendChild(this.textC_.view.element),this.popC_=c.pickerLayout==="popup"?new Wr(n,{viewProps:this.viewProps}):null;const S=new uu(n,{colorType:c.colorType,supportsAlpha:c.supportsAlpha,value:this.value,viewProps:this.viewProps});S.view.allFocusableElements.forEach(z=>{z.addEventListener("blur",this.onPopupChildBlur_),z.addEventListener("keydown",this.onPopupChildKeydown_)}),this.pickerC_=S,this.popC_?(this.view.element.appendChild(this.popC_.view.element),this.popC_.view.element.appendChild(S.view.element),bi({primary:this.foldable_.value("expanded"),secondary:this.popC_.shows,forward:z=>z.rawValue,backward:(z,$)=>$.rawValue})):this.view.pickerElement&&(this.view.pickerElement.appendChild(this.pickerC_.view.element),rt(this.foldable_,this.view.pickerElement))}get textController(){return this.textC_}onButtonBlur_(n){if(!this.popC_)return;const c=this.view.element,f=n.relatedTarget;(!f||!c.contains(f))&&(this.popC_.shows.rawValue=!1)}onButtonClick_(){this.foldable_.set("expanded",!this.foldable_.get("expanded")),this.foldable_.get("expanded")&&this.pickerC_.view.allFocusableElements[0].focus()}onPopupChildBlur_(n){if(!this.popC_)return;const c=this.popC_.view.element,f=Ie(n);f&&c.contains(f)||f&&f===this.swatchC_.view.buttonElement&&!Ce(c.ownerDocument)||(this.popC_.shows.rawValue=!1)}onPopupChildKeydown_(n){this.popC_?n.key==="Escape"&&(this.popC_.shows.rawValue=!1):this.view.pickerElement&&n.key==="Escape"&&this.swatchC_.view.buttonElement.focus()}}function fu(d,n){return $e.isColorObject(d)?$e.fromObject(d,n):$e.black(n)}function pu(d){return In(d.getComponents("rgb")).reduce((n,c)=>n<<8|Math.floor(c)&255,0)}function vu(d){return d.getComponents("rgb").reduce((n,c,f)=>{const S=Math.floor(f===3?c*255:c)&255;return n<<8|S},0)>>>0}function mu(d){return new $e([d>>16&255,d>>8&255,d&255],"rgb")}function gu(d){return new $e([d>>24&255,d>>16&255,d>>8&255,wt(d&255,0,255,0,1)],"rgb")}function bu(d){return typeof d!="number"?$e.black():mu(d)}function _u(d){return typeof d!="number"?$e.black():gu(d)}function wu(d){const n=ka(d);return n?(c,f)=>{yi(c,n(f))}:null}function yu(d){const n=d?vu:pu;return(c,f)=>{yi(c,n(f))}}function xu(d,n,c){const f=n.toRgbaObject(c);d.writeProperty("r",f.r),d.writeProperty("g",f.g),d.writeProperty("b",f.b),d.writeProperty("a",f.a)}function Su(d,n,c){const f=n.toRgbaObject(c);d.writeProperty("r",f.r),d.writeProperty("g",f.g),d.writeProperty("b",f.b)}function Cu(d,n){return(c,f)=>{d?xu(c,f,n):Su(c,f,n)}}function Aa(d){var n;return!!(d?.alpha||!((n=d?.color)===null||n===void 0)&&n.alpha)}function ku(d){return d?n=>Ca(n,"0x"):n=>ts(n,"0x")}function Pu(d){return"color"in d||"view"in d&&d.view==="color"}const Mu={id:"input-color-number",type:"input",accept:(d,n)=>{if(typeof d!="number"||!Pu(n))return null;const c=ya(n);return c?{initialValue:d,params:c}:null},binding:{reader:d=>Aa(d.params)?_u:bu,equals:$e.equals,writer:d=>yu(Aa(d.params))},controller:d=>{const n=Aa(d.params),c="expanded"in d.params?d.params.expanded:void 0,f="picker"in d.params?d.params.picker:void 0;return new Ta(d.document,{colorType:"int",expanded:c??!1,formatter:ku(n),parser:Sa("int"),pickerLayout:f??"popup",supportsAlpha:n,value:d.value,viewProps:d.viewProps})}};function Eu(d){return $e.isRgbaColorObject(d)}function Du(d){return n=>fu(n,d)}function Tu(d,n){return c=>d?is(c,n):ns(c,n)}const Au={id:"input-color-object",type:"input",accept:(d,n)=>{if(!$e.isColorObject(d))return null;const c=ya(n);return c?{initialValue:d,params:c}:null},binding:{reader:d=>Du(Bn(d.params)),equals:$e.equals,writer:d=>Cu(Eu(d.initialValue),Bn(d.params))},controller:d=>{var n;const c=$e.isRgbaColorObject(d.initialValue),f="expanded"in d.params?d.params.expanded:void 0,S="picker"in d.params?d.params.picker:void 0,z=(n=Bn(d.params))!==null&&n!==void 0?n:"int";return new Ta(d.document,{colorType:z,expanded:f??!1,formatter:Tu(c,z),parser:Sa(z),pickerLayout:S??"popup",supportsAlpha:c,value:d.value,viewProps:d.viewProps})}},Uu={id:"input-color-string",type:"input",accept:(d,n)=>{if(typeof d!="string"||"view"in n&&n.view==="text")return null;const c=xa(d,Bn(n));if(!c||!ka(c))return null;const f=ya(n);return f?{initialValue:d,params:f}:null},binding:{reader:d=>{var n;return Hc((n=Bn(d.params))!==null&&n!==void 0?n:"int")},equals:$e.equals,writer:d=>{const n=xa(d.initialValue,Bn(d.params));if(!n)throw x.shouldNeverHappen();const c=wu(n);if(!c)throw x.notBindable();return c}},controller:d=>{const n=xa(d.initialValue,Bn(d.params));if(!n)throw x.shouldNeverHappen();const c=ka(n);if(!c)throw x.shouldNeverHappen();const f="expanded"in d.params?d.params.expanded:void 0,S="picker"in d.params?d.params.picker:void 0;return new Ta(d.document,{colorType:n.type,expanded:f??!1,formatter:c,parser:Sa(n.type),pickerLayout:S??"popup",supportsAlpha:n.alpha,value:d.value,viewProps:d.viewProps})}};class yn{constructor(n){this.components=n.components,this.asm_=n.assembly}constrain(n){const c=this.asm_.toComponents(n).map((f,S)=>{var z,$;return($=(z=this.components[S])===null||z===void 0?void 0:z.constrain(f))!==null&&$!==void 0?$:f});return this.asm_.fromComponents(c)}}const os=E("pndtxt");class Fu{constructor(n,c){this.textViews=c.textViews,this.element=n.createElement("div"),this.element.classList.add(os()),this.textViews.forEach(f=>{const S=n.createElement("div");S.classList.add(os("a")),S.appendChild(f.element),this.element.appendChild(S)})}}function Lu(d,n,c){return new wi(d,{arrayPosition:c===0?"fst":c===n.axes.length-1?"lst":"mid",baseStep:n.axes[c].baseStep,parser:n.parser,props:n.axes[c].textProps,value:j(0,{constraint:n.axes[c].constraint}),viewProps:n.viewProps})}class Ua{constructor(n,c){this.value=c.value,this.viewProps=c.viewProps,this.acs_=c.axes.map((f,S)=>Lu(n,c,S)),this.acs_.forEach((f,S)=>{bi({primary:this.value,secondary:f.value,forward:z=>c.assembly.toComponents(z.rawValue)[S],backward:(z,$)=>{const Se=c.assembly.toComponents(z.rawValue);return Se[S]=$.rawValue,c.assembly.fromComponents(Se)}})}),this.view=new Fu(n,{textViews:this.acs_.map(f=>f.view)})}}function ss(d,n){return"step"in d&&!g(d.step)?new Ot(d.step,n):null}function ls(d){return!g(d.max)&&!g(d.min)?new Lt({max:d.max,min:d.min}):!g(d.max)||!g(d.min)?new yr({max:d.max,min:d.min}):null}function Ou(d){const n=zt(d,Lt);if(n)return[n.values.get("min"),n.values.get("max")];const c=zt(d,yr);return c?[c.minValue,c.maxValue]:[void 0,void 0]}function Iu(d,n){const c=[],f=ss(d,n);f&&c.push(f);const S=ls(d);S&&c.push(S);const z=wa(d.options);return z&&c.push(z),new Ur(c)}const Ru={id:"input-number",type:"input",accept:(d,n)=>{if(typeof d!="number")return null;const c=W,f=Y(n,{format:c.optional.function,max:c.optional.number,min:c.optional.number,options:c.optional.custom(Gi),step:c.optional.number});return f?{initialValue:d,params:f}:null},binding:{reader:d=>Eo,constraint:d=>Iu(d.params,d.initialValue),writer:d=>yi},controller:d=>{var n;const c=d.value,f=d.constraint,S=f&&zt(f,Fr);if(S)return new Lr(d.document,{props:new U({options:S.values.value("options")}),value:c,viewProps:d.viewProps});const z=(n="format"in d.params?d.params.format:void 0)!==null&&n!==void 0?n:Ht(zi(f,c.rawValue)),$=f&&zt(f,Lt);return $?new _a(d.document,{baseStep:ei(f),parser:un,sliderProps:new U({maxValue:$.values.value("max"),minValue:$.values.value("min")}),textProps:U.fromObject({draggingScale:ti(f,c.rawValue),formatter:z}),value:c,viewProps:d.viewProps}):new wi(d.document,{baseStep:ei(f),parser:un,props:U.fromObject({draggingScale:ti(f,c.rawValue),formatter:z}),value:c,viewProps:d.viewProps})}};class xn{constructor(n=0,c=0){this.x=n,this.y=c}getComponents(){return[this.x,this.y]}static isObject(n){if(g(n))return!1;const c=n.x,f=n.y;return!(typeof c!="number"||typeof f!="number")}static equals(n,c){return n.x===c.x&&n.y===c.y}toObject(){return{x:this.x,y:this.y}}}const cs={toComponents:d=>d.getComponents(),fromComponents:d=>new xn(...d)},ni=E("p2d");class Bu{constructor(n,c){this.element=n.createElement("div"),this.element.classList.add(ni()),c.viewProps.bindClassModifiers(this.element),O(c.expanded,M(this.element,ni(void 0,"expanded")));const f=n.createElement("div");f.classList.add(ni("h")),this.element.appendChild(f);const S=n.createElement("button");S.classList.add(ni("b")),S.appendChild(Oe(n,"p2dpad")),c.viewProps.bindDisabled(S),f.appendChild(S),this.buttonElement=S;const z=n.createElement("div");if(z.classList.add(ni("t")),f.appendChild(z),this.textElement=z,c.pickerLayout==="inline"){const $=n.createElement("div");$.classList.add(ni("p")),this.element.appendChild($),this.pickerElement=$}else this.pickerElement=null}}const Sn=E("p2dp");class Nu{constructor(n,c){this.onFoldableChange_=this.onFoldableChange_.bind(this),this.onValueChange_=this.onValueChange_.bind(this),this.invertsY_=c.invertsY,this.maxValue_=c.maxValue,this.element=n.createElement("div"),this.element.classList.add(Sn()),c.layout==="popup"&&this.element.classList.add(Sn(void 0,"p")),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("div");f.classList.add(Sn("p")),c.viewProps.bindTabIndex(f),this.element.appendChild(f),this.padElement=f;const S=n.createElementNS(de,"svg");S.classList.add(Sn("g")),this.padElement.appendChild(S),this.svgElem_=S;const z=n.createElementNS(de,"line");z.classList.add(Sn("ax")),z.setAttributeNS(null,"x1","0"),z.setAttributeNS(null,"y1","50%"),z.setAttributeNS(null,"x2","100%"),z.setAttributeNS(null,"y2","50%"),this.svgElem_.appendChild(z);const $=n.createElementNS(de,"line");$.classList.add(Sn("ax")),$.setAttributeNS(null,"x1","50%"),$.setAttributeNS(null,"y1","0"),$.setAttributeNS(null,"x2","50%"),$.setAttributeNS(null,"y2","100%"),this.svgElem_.appendChild($);const Se=n.createElementNS(de,"line");Se.classList.add(Sn("l")),Se.setAttributeNS(null,"x1","50%"),Se.setAttributeNS(null,"y1","50%"),this.svgElem_.appendChild(Se),this.lineElem_=Se;const Ge=n.createElement("div");Ge.classList.add(Sn("m")),this.padElement.appendChild(Ge),this.markerElem_=Ge,c.value.emitter.on("change",this.onValueChange_),this.value=c.value,this.update_()}get allFocusableElements(){return[this.padElement]}update_(){const[n,c]=this.value.rawValue.getComponents(),f=this.maxValue_,S=wt(n,-f,+f,0,100),z=wt(c,-f,+f,0,100),$=this.invertsY_?100-z:z;this.lineElem_.setAttributeNS(null,"x2",`${S}%`),this.lineElem_.setAttributeNS(null,"y2",`${$}%`),this.markerElem_.style.left=`${S}%`,this.markerElem_.style.top=`${$}%`}onValueChange_(){this.update_()}onFoldableChange_(){this.update_()}}function us(d,n,c){return[sr(n[0],dn(d)),sr(n[1],_i(d))*(c?1:-1)]}class Vu{constructor(n,c){this.onPadKeyDown_=this.onPadKeyDown_.bind(this),this.onPadKeyUp_=this.onPadKeyUp_.bind(this),this.onPointerDown_=this.onPointerDown_.bind(this),this.onPointerMove_=this.onPointerMove_.bind(this),this.onPointerUp_=this.onPointerUp_.bind(this),this.value=c.value,this.viewProps=c.viewProps,this.baseSteps_=c.baseSteps,this.maxValue_=c.maxValue,this.invertsY_=c.invertsY,this.view=new Nu(n,{invertsY:this.invertsY_,layout:c.layout,maxValue:this.maxValue_,value:this.value,viewProps:this.viewProps}),this.ptHandler_=new Ln(this.view.padElement),this.ptHandler_.emitter.on("down",this.onPointerDown_),this.ptHandler_.emitter.on("move",this.onPointerMove_),this.ptHandler_.emitter.on("up",this.onPointerUp_),this.view.padElement.addEventListener("keydown",this.onPadKeyDown_),this.view.padElement.addEventListener("keyup",this.onPadKeyUp_)}handlePointerEvent_(n,c){if(!n.point)return;const f=this.maxValue_,S=wt(n.point.x,0,n.bounds.width,-f,+f),z=wt(this.invertsY_?n.bounds.height-n.point.y:n.point.y,0,n.bounds.height,-f,+f);this.value.setRawValue(new xn(S,z),c)}onPointerDown_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerMove_(n){this.handlePointerEvent_(n.data,{forceEmit:!1,last:!1})}onPointerUp_(n){this.handlePointerEvent_(n.data,{forceEmit:!0,last:!0})}onPadKeyDown_(n){To(n.key)&&n.preventDefault();const[c,f]=us(n,this.baseSteps_,this.invertsY_);c===0&&f===0||this.value.setRawValue(new xn(this.value.rawValue.x+c,this.value.rawValue.y+f),{forceEmit:!1,last:!1})}onPadKeyUp_(n){const[c,f]=us(n,this.baseSteps_,this.invertsY_);c===0&&f===0||this.value.setRawValue(this.value.rawValue,{forceEmit:!0,last:!0})}}class Gu{constructor(n,c){var f,S;this.onPopupChildBlur_=this.onPopupChildBlur_.bind(this),this.onPopupChildKeydown_=this.onPopupChildKeydown_.bind(this),this.onPadButtonBlur_=this.onPadButtonBlur_.bind(this),this.onPadButtonClick_=this.onPadButtonClick_.bind(this),this.value=c.value,this.viewProps=c.viewProps,this.foldable_=Ae.create(c.expanded),this.popC_=c.pickerLayout==="popup"?new Wr(n,{viewProps:this.viewProps}):null;const z=new Vu(n,{baseSteps:[c.axes[0].baseStep,c.axes[1].baseStep],invertsY:c.invertsY,layout:c.pickerLayout,maxValue:c.maxValue,value:this.value,viewProps:this.viewProps});z.view.allFocusableElements.forEach($=>{$.addEventListener("blur",this.onPopupChildBlur_),$.addEventListener("keydown",this.onPopupChildKeydown_)}),this.pickerC_=z,this.textC_=new Ua(n,{assembly:cs,axes:c.axes,parser:c.parser,value:this.value,viewProps:this.viewProps}),this.view=new Bu(n,{expanded:this.foldable_.value("expanded"),pickerLayout:c.pickerLayout,viewProps:this.viewProps}),this.view.textElement.appendChild(this.textC_.view.element),(f=this.view.buttonElement)===null||f===void 0||f.addEventListener("blur",this.onPadButtonBlur_),(S=this.view.buttonElement)===null||S===void 0||S.addEventListener("click",this.onPadButtonClick_),this.popC_?(this.view.element.appendChild(this.popC_.view.element),this.popC_.view.element.appendChild(this.pickerC_.view.element),bi({primary:this.foldable_.value("expanded"),secondary:this.popC_.shows,forward:$=>$.rawValue,backward:($,Se)=>Se.rawValue})):this.view.pickerElement&&(this.view.pickerElement.appendChild(this.pickerC_.view.element),rt(this.foldable_,this.view.pickerElement))}onPadButtonBlur_(n){if(!this.popC_)return;const c=this.view.element,f=n.relatedTarget;(!f||!c.contains(f))&&(this.popC_.shows.rawValue=!1)}onPadButtonClick_(){this.foldable_.set("expanded",!this.foldable_.get("expanded")),this.foldable_.get("expanded")&&this.pickerC_.view.allFocusableElements[0].focus()}onPopupChildBlur_(n){if(!this.popC_)return;const c=this.popC_.view.element,f=Ie(n);f&&c.contains(f)||f&&f===this.view.buttonElement&&!Ce(c.ownerDocument)||(this.popC_.shows.rawValue=!1)}onPopupChildKeydown_(n){this.popC_?n.key==="Escape"&&(this.popC_.shows.rawValue=!1):this.view.pickerElement&&n.key==="Escape"&&this.view.buttonElement.focus()}}class ii{constructor(n=0,c=0,f=0){this.x=n,this.y=c,this.z=f}getComponents(){return[this.x,this.y,this.z]}static isObject(n){if(g(n))return!1;const c=n.x,f=n.y,S=n.z;return!(typeof c!="number"||typeof f!="number"||typeof S!="number")}static equals(n,c){return n.x===c.x&&n.y===c.y&&n.z===c.z}toObject(){return{x:this.x,y:this.y,z:this.z}}}const ds={toComponents:d=>d.getComponents(),fromComponents:d=>new ii(...d)};function zu(d){return ii.isObject(d)?new ii(d.x,d.y,d.z):new ii}function ju(d,n){d.writeProperty("x",n.x),d.writeProperty("y",n.y),d.writeProperty("z",n.z)}function Wu(d,n){return new yn({assembly:ds,components:[hn("x"in d?d.x:void 0,n.x),hn("y"in d?d.y:void 0,n.y),hn("z"in d?d.z:void 0,n.z)]})}function Fa(d,n){return{baseStep:ei(n),constraint:n,textProps:U.fromObject({draggingScale:ti(n,d),formatter:Ht(zi(n,d))})}}const Hu={id:"input-point3d",type:"input",accept:(d,n)=>{if(!ii.isObject(d))return null;const c=W,f=Y(n,{x:c.optional.custom(_n),y:c.optional.custom(_n),z:c.optional.custom(_n)});return f?{initialValue:d,params:f}:null},binding:{reader:d=>zu,constraint:d=>Wu(d.params,d.initialValue),equals:ii.equals,writer:d=>ju},controller:d=>{const n=d.value,c=d.constraint;if(!(c instanceof yn))throw x.shouldNeverHappen();return new Ua(d.document,{assembly:ds,axes:[Fa(n.rawValue.x,c.components[0]),Fa(n.rawValue.y,c.components[1]),Fa(n.rawValue.z,c.components[2])],parser:un,value:n,viewProps:d.viewProps})}};class ai{constructor(n=0,c=0,f=0,S=0){this.x=n,this.y=c,this.z=f,this.w=S}getComponents(){return[this.x,this.y,this.z,this.w]}static isObject(n){if(g(n))return!1;const c=n.x,f=n.y,S=n.z,z=n.w;return!(typeof c!="number"||typeof f!="number"||typeof S!="number"||typeof z!="number")}static equals(n,c){return n.x===c.x&&n.y===c.y&&n.z===c.z&&n.w===c.w}toObject(){return{x:this.x,y:this.y,z:this.z,w:this.w}}}const hs={toComponents:d=>d.getComponents(),fromComponents:d=>new ai(...d)};function Xu(d){return ai.isObject(d)?new ai(d.x,d.y,d.z,d.w):new ai}function Ku(d,n){d.writeProperty("x",n.x),d.writeProperty("y",n.y),d.writeProperty("z",n.z),d.writeProperty("w",n.w)}function Yu(d,n){return new yn({assembly:hs,components:[hn("x"in d?d.x:void 0,n.x),hn("y"in d?d.y:void 0,n.y),hn("z"in d?d.z:void 0,n.z),hn("w"in d?d.w:void 0,n.w)]})}function qu(d,n){return{baseStep:ei(n),constraint:n,textProps:U.fromObject({draggingScale:ti(n,d),formatter:Ht(zi(n,d))})}}const Zu={id:"input-point4d",type:"input",accept:(d,n)=>{if(!ai.isObject(d))return null;const c=W,f=Y(n,{x:c.optional.custom(_n),y:c.optional.custom(_n),z:c.optional.custom(_n),w:c.optional.custom(_n)});return f?{initialValue:d,params:f}:null},binding:{reader:d=>Xu,constraint:d=>Yu(d.params,d.initialValue),equals:ai.equals,writer:d=>Ku},controller:d=>{const n=d.value,c=d.constraint;if(!(c instanceof yn))throw x.shouldNeverHappen();return new Ua(d.document,{assembly:hs,axes:n.rawValue.getComponents().map((f,S)=>qu(f,c.components[S])),parser:un,value:n,viewProps:d.viewProps})}};function Ju(d){const n=[],c=wa(d.options);return c&&n.push(c),new Ur(n)}const Qu={id:"input-string",type:"input",accept:(d,n)=>{if(typeof d!="string")return null;const c=Y(n,{options:W.optional.custom(Gi)});return c?{initialValue:d,params:c}:null},binding:{reader:d=>Do,constraint:d=>Ju(d.params),writer:d=>yi},controller:d=>{const n=d.document,c=d.value,f=d.constraint,S=f&&zt(f,Fr);return S?new Lr(n,{props:new U({options:S.values.value("options")}),value:c,viewProps:d.viewProps}):new fr(n,{parser:z=>z,props:U.fromObject({formatter:va}),value:c,viewProps:d.viewProps})}},Si={monitor:{defaultInterval:200,defaultLineCount:3}},fs=E("mll");class $u{constructor(n,c){this.onValueUpdate_=this.onValueUpdate_.bind(this),this.formatter_=c.formatter,this.element=n.createElement("div"),this.element.classList.add(fs()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("textarea");f.classList.add(fs("i")),f.style.height=`calc(var(--bld-us) * ${c.lineCount})`,f.readOnly=!0,c.viewProps.bindDisabled(f),this.element.appendChild(f),this.textareaElem_=f,c.value.emitter.on("change",this.onValueUpdate_),this.value=c.value,this.update_()}update_(){const n=this.textareaElem_,c=n.scrollTop===n.scrollHeight-n.clientHeight,f=[];this.value.rawValue.forEach(S=>{S!==void 0&&f.push(this.formatter_(S))}),n.textContent=f.join(`
`),c&&(n.scrollTop=n.scrollHeight)}onValueUpdate_(){this.update_()}}class La{constructor(n,c){this.value=c.value,this.viewProps=c.viewProps,this.view=new $u(n,{formatter:c.formatter,lineCount:c.lineCount,value:this.value,viewProps:this.viewProps})}}const ps=E("sgl");class ed{constructor(n,c){this.onValueUpdate_=this.onValueUpdate_.bind(this),this.formatter_=c.formatter,this.element=n.createElement("div"),this.element.classList.add(ps()),c.viewProps.bindClassModifiers(this.element);const f=n.createElement("input");f.classList.add(ps("i")),f.readOnly=!0,f.type="text",c.viewProps.bindDisabled(f),this.element.appendChild(f),this.inputElement=f,c.value.emitter.on("change",this.onValueUpdate_),this.value=c.value,this.update_()}update_(){const n=this.value.rawValue,c=n[n.length-1];this.inputElement.value=c!==void 0?this.formatter_(c):""}onValueUpdate_(){this.update_()}}class Oa{constructor(n,c){this.value=c.value,this.viewProps=c.viewProps,this.view=new ed(n,{formatter:c.formatter,value:this.value,viewProps:this.viewProps})}}const td={id:"monitor-bool",type:"monitor",accept:(d,n)=>{if(typeof d!="boolean")return null;const c=Y(n,{lineCount:W.optional.number});return c?{initialValue:d,params:c}:null},binding:{reader:d=>pt},controller:d=>{var n;return d.value.rawValue.length===1?new Oa(d.document,{formatter:Hr,value:d.value,viewProps:d.viewProps}):new La(d.document,{formatter:Hr,lineCount:(n=d.params.lineCount)!==null&&n!==void 0?n:Si.monitor.defaultLineCount,value:d.value,viewProps:d.viewProps})}},Cn=E("grl");class rd{constructor(n,c){this.onCursorChange_=this.onCursorChange_.bind(this),this.onValueUpdate_=this.onValueUpdate_.bind(this),this.element=n.createElement("div"),this.element.classList.add(Cn()),c.viewProps.bindClassModifiers(this.element),this.formatter_=c.formatter,this.props_=c.props,this.cursor_=c.cursor,this.cursor_.emitter.on("change",this.onCursorChange_);const f=n.createElementNS(de,"svg");f.classList.add(Cn("g")),f.style.height=`calc(var(--bld-us) * ${c.lineCount})`,this.element.appendChild(f),this.svgElem_=f;const S=n.createElementNS(de,"polyline");this.svgElem_.appendChild(S),this.lineElem_=S;const z=n.createElement("div");z.classList.add(Cn("t"),E("tt")()),this.element.appendChild(z),this.tooltipElem_=z,c.value.emitter.on("change",this.onValueUpdate_),this.value=c.value,this.update_()}get graphElement(){return this.svgElem_}update_(){const n=this.svgElem_.getBoundingClientRect(),c=this.value.rawValue.length-1,f=this.props_.get("minValue"),S=this.props_.get("maxValue"),z=[];this.value.rawValue.forEach((it,vt)=>{if(it===void 0)return;const Nn=wt(vt,0,c,0,n.width),Vn=wt(it,f,S,n.height,0);z.push([Nn,Vn].join(","))}),this.lineElem_.setAttributeNS(null,"points",z.join(" "));const $=this.tooltipElem_,Se=this.value.rawValue[this.cursor_.rawValue];if(Se===void 0){$.classList.remove(Cn("t","a"));return}const Ge=wt(this.cursor_.rawValue,0,c,0,n.width),He=wt(Se,f,S,n.height,0);$.style.left=`${Ge}px`,$.style.top=`${He}px`,$.textContent=`${this.formatter_(Se)}`,$.classList.contains(Cn("t","a"))||($.classList.add(Cn("t","a"),Cn("t","in")),pe($),$.classList.remove(Cn("t","in")))}onValueUpdate_(){this.update_()}onCursorChange_(){this.update_()}}class nd{constructor(n,c){if(this.onGraphMouseMove_=this.onGraphMouseMove_.bind(this),this.onGraphMouseLeave_=this.onGraphMouseLeave_.bind(this),this.onGraphPointerDown_=this.onGraphPointerDown_.bind(this),this.onGraphPointerMove_=this.onGraphPointerMove_.bind(this),this.onGraphPointerUp_=this.onGraphPointerUp_.bind(this),this.props_=c.props,this.value=c.value,this.viewProps=c.viewProps,this.cursor_=j(-1),this.view=new rd(n,{cursor:this.cursor_,formatter:c.formatter,lineCount:c.lineCount,props:this.props_,value:this.value,viewProps:this.viewProps}),!Ce(n))this.view.element.addEventListener("mousemove",this.onGraphMouseMove_),this.view.element.addEventListener("mouseleave",this.onGraphMouseLeave_);else{const f=new Ln(this.view.element);f.emitter.on("down",this.onGraphPointerDown_),f.emitter.on("move",this.onGraphPointerMove_),f.emitter.on("up",this.onGraphPointerUp_)}}onGraphMouseLeave_(){this.cursor_.rawValue=-1}onGraphMouseMove_(n){const c=this.view.element.getBoundingClientRect();this.cursor_.rawValue=Math.floor(wt(n.offsetX,0,c.width,0,this.value.rawValue.length))}onGraphPointerDown_(n){this.onGraphPointerMove_(n)}onGraphPointerMove_(n){if(!n.data.point){this.cursor_.rawValue=-1;return}this.cursor_.rawValue=Math.floor(wt(n.data.point.x,0,n.data.bounds.width,0,this.value.rawValue.length))}onGraphPointerUp_(){this.cursor_.rawValue=-1}}function Ia(d){return"format"in d&&!g(d.format)?d.format:Ht(2)}function id(d){var n;return d.value.rawValue.length===1?new Oa(d.document,{formatter:Ia(d.params),value:d.value,viewProps:d.viewProps}):new La(d.document,{formatter:Ia(d.params),lineCount:(n=d.params.lineCount)!==null&&n!==void 0?n:Si.monitor.defaultLineCount,value:d.value,viewProps:d.viewProps})}function ad(d){var n,c,f;return new nd(d.document,{formatter:Ia(d.params),lineCount:(n=d.params.lineCount)!==null&&n!==void 0?n:Si.monitor.defaultLineCount,props:U.fromObject({maxValue:(c="max"in d.params?d.params.max:null)!==null&&c!==void 0?c:100,minValue:(f="min"in d.params?d.params.min:null)!==null&&f!==void 0?f:0}),value:d.value,viewProps:d.viewProps})}function vs(d){return"view"in d&&d.view==="graph"}const od={id:"monitor-number",type:"monitor",accept:(d,n)=>{if(typeof d!="number")return null;const c=W,f=Y(n,{format:c.optional.function,lineCount:c.optional.number,max:c.optional.number,min:c.optional.number,view:c.optional.string});return f?{initialValue:d,params:f}:null},binding:{defaultBufferSize:d=>vs(d)?64:1,reader:d=>Eo},controller:d=>vs(d.params)?ad(d):id(d)},sd={id:"monitor-string",type:"monitor",accept:(d,n)=>{if(typeof d!="string")return null;const c=W,f=Y(n,{lineCount:c.optional.number,multiline:c.optional.boolean});return f?{initialValue:d,params:f}:null},binding:{reader:d=>Do},controller:d=>{var n;const c=d.value;return c.rawValue.length>1||"multiline"in d.params&&d.params.multiline?new La(d.document,{formatter:va,lineCount:(n=d.params.lineCount)!==null&&n!==void 0?n:Si.monitor.defaultLineCount,value:c,viewProps:d.viewProps}):new Oa(d.document,{formatter:va,value:c,viewProps:d.viewProps})}};function ld(d,n){var c;const f=d.accept(n.target.read(),n.params);if(g(f))return null;const S=W,z={target:n.target,initialValue:f.initialValue,params:f.params},$=d.binding.reader(z),Se=d.binding.constraint?d.binding.constraint(z):void 0,Ge=j($(f.initialValue),{constraint:Se,equals:d.binding.equals}),He=new dr({reader:$,target:n.target,value:Ge,writer:d.binding.writer(z)}),it=S.optional.boolean(n.params.disabled).value,vt=S.optional.boolean(n.params.hidden).value,Nn=d.controller({constraint:Se,document:n.document,initialValue:f.initialValue,params:f.params,value:He.value,viewProps:Me.create({disabled:it,hidden:vt})});return new Fe(n.document,{binding:He,blade:Pe(),props:U.fromObject({label:"label"in n.params?(c=S.optional.string(n.params.label).value)!==null&&c!==void 0?c:null:n.target.key}),valueController:Nn})}function cd(d,n){return n===0?new Gt:new Dr(d,n??Si.monitor.defaultInterval)}function ud(d,n){var c,f,S;const z=W,$=d.accept(n.target.read(),n.params);if(g($))return null;const Se={target:n.target,initialValue:$.initialValue,params:$.params},Ge=d.binding.reader(Se),He=(f=(c=z.optional.number(n.params.bufferSize).value)!==null&&c!==void 0?c:d.binding.defaultBufferSize&&d.binding.defaultBufferSize($.params))!==null&&f!==void 0?f:1,it=z.optional.number(n.params.interval).value,vt=new En({reader:Ge,target:n.target,ticker:cd(n.document,it),value:Tr(He)}),Nn=z.optional.boolean(n.params.disabled).value,Vn=z.optional.boolean(n.params.hidden).value,oi=d.controller({document:n.document,params:$.params,value:vt.value,viewProps:Me.create({disabled:Nn,hidden:Vn})});return new Ke(n.document,{binding:vt,blade:Pe(),props:U.fromObject({label:"label"in n.params?(S=z.optional.string(n.params.label).value)!==null&&S!==void 0?S:null:n.target.key}),valueController:oi})}class dd{constructor(){this.pluginsMap_={blades:[],inputs:[],monitors:[]}}getAll(){return[...this.pluginsMap_.blades,...this.pluginsMap_.inputs,...this.pluginsMap_.monitors]}register(n){n.type==="blade"?this.pluginsMap_.blades.unshift(n):n.type==="input"?this.pluginsMap_.inputs.unshift(n):n.type==="monitor"&&this.pluginsMap_.monitors.unshift(n)}createInput(n,c,f){if(g(c.read()))throw new x({context:{key:c.key},type:"nomatchingcontroller"});const S=this.pluginsMap_.inputs.reduce((z,$)=>z??ld($,{document:n,target:c,params:f}),null);if(S)return S;throw new x({context:{key:c.key},type:"nomatchingcontroller"})}createMonitor(n,c,f){const S=this.pluginsMap_.monitors.reduce((z,$)=>z??ud($,{document:n,params:f,target:c}),null);if(S)return S;throw new x({context:{key:c.key},type:"nomatchingcontroller"})}createBlade(n,c){const f=this.pluginsMap_.blades.reduce((S,z)=>S??Er(z,{document:n,params:c}),null);if(!f)throw new x({type:"nomatchingview",context:{params:c}});return f}createBladeApi(n){if(n instanceof Fe)return new Ne(n);if(n instanceof Ke)return new Le(n);if(n instanceof $t)return new tt(n,this);const c=this.pluginsMap_.blades.reduce((f,S)=>f??S.api({controller:n,pool:this}),null);if(!c)throw x.shouldNeverHappen();return c}}function hd(){const d=new dd;return[bd,Hu,Zu,Qu,Ru,Uu,Au,Mu,Pc,td,sd,od,Ee,oe,Vr,jr].forEach(n=>{d.register(n)}),d}function fd(d){return xn.isObject(d)?new xn(d.x,d.y):new xn}function pd(d,n){d.writeProperty("x",n.x),d.writeProperty("y",n.y)}function hn(d,n){if(!d)return;const c=[],f=ss(d,n);f&&c.push(f);const S=ls(d);return S&&c.push(S),new Ur(c)}function vd(d,n){return new yn({assembly:cs,components:[hn("x"in d?d.x:void 0,n.x),hn("y"in d?d.y:void 0,n.y)]})}function ms(d,n){const[c,f]=d?Ou(d):[];if(!g(c)||!g(f))return Math.max(Math.abs(c??0),Math.abs(f??0));const S=ei(d);return Math.max(Math.abs(S)*10,Math.abs(n)*10)}function md(d,n){const c=n instanceof yn?n.components[0]:void 0,f=n instanceof yn?n.components[1]:void 0,S=ms(c,d.x),z=ms(f,d.y);return Math.max(S,z)}function gs(d,n){return{baseStep:ei(n),constraint:n,textProps:U.fromObject({draggingScale:ti(n,d),formatter:Ht(zi(n,d))})}}function gd(d){if(!("y"in d))return!1;const n=d.y;return n&&"inverted"in n?!!n.inverted:!1}const bd={id:"input-point2d",type:"input",accept:(d,n)=>{if(!xn.isObject(d))return null;const c=W,f=Y(n,{expanded:c.optional.boolean,picker:c.optional.custom(Fo),x:c.optional.custom(_n),y:c.optional.object({inverted:c.optional.boolean,max:c.optional.number,min:c.optional.number,step:c.optional.number})});return f?{initialValue:d,params:f}:null},binding:{reader:d=>fd,constraint:d=>vd(d.params,d.initialValue),equals:xn.equals,writer:d=>pd},controller:d=>{const n=d.document,c=d.value,f=d.constraint;if(!(f instanceof yn))throw x.shouldNeverHappen();const S="expanded"in d.params?d.params.expanded:void 0,z="picker"in d.params?d.params.picker:void 0;return new Gu(n,{axes:[gs(c.rawValue.x,f.components[0]),gs(c.rawValue.y,f.components[1])],expanded:S??!1,invertsY:gd(d.params),maxValue:md(c.rawValue,f),parser:un,pickerLayout:z??"popup",value:c,viewProps:d.viewProps})}};class bs extends a{constructor(n){super(n),this.emitter_=new y,this.controller_.valueController.value.emitter.on("change",c=>{this.emitter_.emit("change",{event:new l(this,c.rawValue)})})}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}get options(){return this.controller_.valueController.props.get("options")}set options(n){this.controller_.valueController.props.set("options",n)}get value(){return this.controller_.valueController.value.rawValue}set value(n){this.controller_.valueController.value.rawValue=n}on(n,c){const f=c.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}}class _s extends a{constructor(n){super(n),this.emitter_=new y,this.controller_.valueController.value.emitter.on("change",c=>{this.emitter_.emit("change",{event:new l(this,c.rawValue)})})}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}get maxValue(){return this.controller_.valueController.sliderController.props.get("maxValue")}set maxValue(n){this.controller_.valueController.sliderController.props.set("maxValue",n)}get minValue(){return this.controller_.valueController.sliderController.props.get("minValue")}set minValue(n){this.controller_.valueController.sliderController.props.set("minValue",n)}get value(){return this.controller_.valueController.value.rawValue}set value(n){this.controller_.valueController.value.rawValue=n}on(n,c){const f=c.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}}class ws extends a{constructor(n){super(n),this.emitter_=new y,this.controller_.valueController.value.emitter.on("change",c=>{this.emitter_.emit("change",{event:new l(this,c.rawValue)})})}get label(){return this.controller_.props.get("label")}set label(n){this.controller_.props.set("label",n)}get formatter(){return this.controller_.valueController.props.get("formatter")}set formatter(n){this.controller_.valueController.props.set("formatter",n)}get value(){return this.controller_.valueController.value.rawValue}set value(n){this.controller_.valueController.value.rawValue=n}on(n,c){const f=c.bind(this);return this.emitter_.on(n,S=>{f(S.event)}),this}}const _d=(function(){return{id:"list",type:"blade",accept(d){const n=W,c=Y(d,{options:n.required.custom(Gi),value:n.required.raw,view:n.required.constant("list"),label:n.optional.string});return c?{params:c}:null},controller(d){const n=new Fr(Lo(d.params.options)),c=j(d.params.value,{constraint:n}),f=new Lr(d.document,{props:new U({options:n.values.value("options")}),value:c,viewProps:d.viewProps});return new Ft(d.document,{blade:d.blade,props:U.fromObject({label:d.params.label}),valueController:f})},api(d){return!(d.controller instanceof Ft)||!(d.controller.valueController instanceof Lr)?null:new bs(d.controller)}}})();function wd(d){return d.reduce((n,c)=>Object.assign(n,{[c.presetKey]:c.read()}),{})}function yd(d,n){d.forEach(c=>{const f=n[c.target.presetKey];f!==void 0&&c.writer(c.target,c.reader(f))})}class xd extends Ze{constructor(n,c){super(n,c)}get element(){return this.controller_.view.element}importPreset(n){yd(this.controller_.rackController.rack.find(Fe).map(c=>c.binding),n),this.refresh()}exportPreset(){return wd(this.controller_.rackController.rack.find(Fe).map(n=>n.binding.target))}refresh(){this.controller_.rackController.rack.find(Fe).forEach(n=>{n.binding.read()}),this.controller_.rackController.rack.find(Ke).forEach(n=>{n.binding.read()})}}class Sd extends kr{constructor(n,c){super(n,{expanded:c.expanded,blade:c.blade,props:c.props,root:!0,viewProps:c.viewProps})}}const Cd={id:"slider",type:"blade",accept(d){const n=W,c=Y(d,{max:n.required.number,min:n.required.number,view:n.required.constant("slider"),format:n.optional.function,label:n.optional.string,value:n.optional.number});return c?{params:c}:null},controller(d){var n,c;const f=(n=d.params.value)!==null&&n!==void 0?n:0,S=new Lt({max:d.params.max,min:d.params.min}),z=new _a(d.document,{baseStep:1,parser:un,sliderProps:new U({maxValue:S.values.value("max"),minValue:S.values.value("min")}),textProps:U.fromObject({draggingScale:ti(void 0,f),formatter:(c=d.params.format)!==null&&c!==void 0?c:vc}),value:j(f,{constraint:S}),viewProps:d.viewProps});return new Ft(d.document,{blade:d.blade,props:U.fromObject({label:d.params.label}),valueController:z})},api(d){return!(d.controller instanceof Ft)||!(d.controller.valueController instanceof _a)?null:new _s(d.controller)}},kd=(function(){return{id:"text",type:"blade",accept(d){const n=W,c=Y(d,{parse:n.required.function,value:n.required.raw,view:n.required.constant("text"),format:n.optional.function,label:n.optional.string});return c?{params:c}:null},controller(d){var n;const c=new fr(d.document,{parser:d.params.parse,props:U.fromObject({formatter:(n=d.params.format)!==null&&n!==void 0?n:(f=>String(f))}),value:j(d.params.value),viewProps:d.viewProps});return new Ft(d.document,{blade:d.blade,props:U.fromObject({label:d.params.label}),valueController:c})},api(d){return!(d.controller instanceof Ft)||!(d.controller.valueController instanceof fr)?null:new ws(d.controller)}}})();function Pd(d){const n=d.createElement("div");return n.classList.add(E("dfw")()),d.body&&d.body.appendChild(n),n}function ys(d,n,c){if(d.querySelector(`style[data-tp-style=${n}]`))return;const f=d.createElement("style");f.dataset.tpStyle=n,f.textContent=c,d.head.appendChild(f)}class Md extends xd{constructor(n){var c,f;const S=n??{},z=(c=S.document)!==null&&c!==void 0?c:le(),$=hd(),Se=new Sd(z,{expanded:S.expanded,blade:Pe(),props:U.fromObject({title:S.title}),viewProps:Me.create()});super(Se,$),this.pool_=$,this.containerElem_=(f=S.container)!==null&&f!==void 0?f:Pd(z),this.containerElem_.appendChild(this.element),this.doc_=z,this.usesDefaultWrapper_=!S.container,this.setUpDefaultPlugins_()}get document(){if(!this.doc_)throw x.alreadyDisposed();return this.doc_}dispose(){const n=this.containerElem_;if(!n)throw x.alreadyDisposed();if(this.usesDefaultWrapper_){const c=n.parentElement;c&&c.removeChild(n)}this.containerElem_=null,this.doc_=null,super.dispose()}registerPlugin(n){("plugin"in n?[n.plugin]:"plugins"in n?n.plugins:[]).forEach(c=>{this.pool_.register(c),this.embedPluginStyle_(c)})}embedPluginStyle_(n){n.css&&ys(this.document,`plugin-${n.id}`,n.css)}setUpDefaultPlugins_(){ys(this.document,"default",'.tp-tbiv_b,.tp-coltxtv_ms,.tp-ckbv_i,.tp-rotv_b,.tp-fldv_b,.tp-mllv_i,.tp-sglv_i,.tp-grlv_g,.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw,.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;font-family:inherit;font-size:inherit;font-weight:inherit;margin:0;outline:none;padding:0}.tp-p2dv_b,.tp-btnv_b,.tp-lstv_s{background-color:var(--btn-bg);border-radius:var(--elm-br);color:var(--btn-fg);cursor:pointer;display:block;font-weight:bold;height:var(--bld-us);line-height:var(--bld-us);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tp-p2dv_b:hover,.tp-btnv_b:hover,.tp-lstv_s:hover{background-color:var(--btn-bg-h)}.tp-p2dv_b:focus,.tp-btnv_b:focus,.tp-lstv_s:focus{background-color:var(--btn-bg-f)}.tp-p2dv_b:active,.tp-btnv_b:active,.tp-lstv_s:active{background-color:var(--btn-bg-a)}.tp-p2dv_b:disabled,.tp-btnv_b:disabled,.tp-lstv_s:disabled{opacity:.5}.tp-txtv_i,.tp-p2dpv_p,.tp-colswv_sw{background-color:var(--in-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--in-fg);font-family:inherit;height:var(--bld-us);line-height:var(--bld-us);min-width:0;width:100%}.tp-txtv_i:hover,.tp-p2dpv_p:hover,.tp-colswv_sw:hover{background-color:var(--in-bg-h)}.tp-txtv_i:focus,.tp-p2dpv_p:focus,.tp-colswv_sw:focus{background-color:var(--in-bg-f)}.tp-txtv_i:active,.tp-p2dpv_p:active,.tp-colswv_sw:active{background-color:var(--in-bg-a)}.tp-txtv_i:disabled,.tp-p2dpv_p:disabled,.tp-colswv_sw:disabled{opacity:.5}.tp-mllv_i,.tp-sglv_i,.tp-grlv_g{background-color:var(--mo-bg);border-radius:var(--elm-br);box-sizing:border-box;color:var(--mo-fg);height:var(--bld-us);scrollbar-color:currentColor rgba(0,0,0,0);scrollbar-width:thin;width:100%}.tp-mllv_i::-webkit-scrollbar,.tp-sglv_i::-webkit-scrollbar,.tp-grlv_g::-webkit-scrollbar{height:8px;width:8px}.tp-mllv_i::-webkit-scrollbar-corner,.tp-sglv_i::-webkit-scrollbar-corner,.tp-grlv_g::-webkit-scrollbar-corner{background-color:rgba(0,0,0,0)}.tp-mllv_i::-webkit-scrollbar-thumb,.tp-sglv_i::-webkit-scrollbar-thumb,.tp-grlv_g::-webkit-scrollbar-thumb{background-clip:padding-box;background-color:currentColor;border:rgba(0,0,0,0) solid 2px;border-radius:4px}.tp-rotv{--font-family: var(--tp-font-family, Roboto Mono, Source Code Pro, Menlo, Courier, monospace);--bs-br: var(--tp-base-border-radius, 6px);--cnt-h-p: var(--tp-container-horizontal-padding, 4px);--cnt-v-p: var(--tp-container-vertical-padding, 4px);--elm-br: var(--tp-element-border-radius, 2px);--bld-s: var(--tp-blade-spacing, 4px);--bld-us: var(--tp-blade-unit-size, 20px);--bs-bg: var(--tp-base-background-color, hsl(230, 7%, 17%));--bs-sh: var(--tp-base-shadow-color, rgba(0, 0, 0, 0.2));--btn-bg: var(--tp-button-background-color, hsl(230, 7%, 70%));--btn-bg-a: var(--tp-button-background-color-active, #d6d7db);--btn-bg-f: var(--tp-button-background-color-focus, #c8cad0);--btn-bg-h: var(--tp-button-background-color-hover, #bbbcc4);--btn-fg: var(--tp-button-foreground-color, hsl(230, 7%, 17%));--cnt-bg: var(--tp-container-background-color, rgba(187, 188, 196, 0.1));--cnt-bg-a: var(--tp-container-background-color-active, rgba(187, 188, 196, 0.25));--cnt-bg-f: var(--tp-container-background-color-focus, rgba(187, 188, 196, 0.2));--cnt-bg-h: var(--tp-container-background-color-hover, rgba(187, 188, 196, 0.15));--cnt-fg: var(--tp-container-foreground-color, hsl(230, 7%, 75%));--in-bg: var(--tp-input-background-color, rgba(187, 188, 196, 0.1));--in-bg-a: var(--tp-input-background-color-active, rgba(187, 188, 196, 0.25));--in-bg-f: var(--tp-input-background-color-focus, rgba(187, 188, 196, 0.2));--in-bg-h: var(--tp-input-background-color-hover, rgba(187, 188, 196, 0.15));--in-fg: var(--tp-input-foreground-color, hsl(230, 7%, 75%));--lbl-fg: var(--tp-label-foreground-color, rgba(187, 188, 196, 0.7));--mo-bg: var(--tp-monitor-background-color, rgba(0, 0, 0, 0.2));--mo-fg: var(--tp-monitor-foreground-color, rgba(187, 188, 196, 0.7));--grv-fg: var(--tp-groove-foreground-color, rgba(187, 188, 196, 0.1))}.tp-rotv_c>.tp-cntv.tp-v-lst,.tp-tabv_c .tp-brkv>.tp-cntv.tp-v-lst,.tp-fldv_c>.tp-cntv.tp-v-lst{margin-bottom:calc(-1*var(--cnt-v-p))}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_c,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_c{border-bottom-left-radius:0}.tp-rotv_c>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-tabv_c .tp-brkv>.tp-fldv.tp-v-lst .tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-v-lst .tp-fldv_b{border-bottom-left-radius:0}.tp-rotv_c>*:not(.tp-v-fst),.tp-tabv_c .tp-brkv>*:not(.tp-v-fst),.tp-fldv_c>*:not(.tp-v-fst){margin-top:var(--bld-s)}.tp-rotv_c>.tp-sprv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-fst),.tp-fldv_c>.tp-sprv:not(.tp-v-fst),.tp-rotv_c>.tp-cntv:not(.tp-v-fst),.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-fst),.tp-fldv_c>.tp-cntv:not(.tp-v-fst){margin-top:var(--cnt-v-p)}.tp-rotv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-sprv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-sprv+*:not(.tp-v-hidden),.tp-rotv_c>.tp-cntv+*:not(.tp-v-hidden),.tp-tabv_c .tp-brkv>.tp-cntv+*:not(.tp-v-hidden),.tp-fldv_c>.tp-cntv+*:not(.tp-v-hidden){margin-top:var(--cnt-v-p)}.tp-rotv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-tabv_c .tp-brkv>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-fldv_c>.tp-sprv:not(.tp-v-hidden)+.tp-sprv,.tp-rotv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-tabv_c .tp-brkv>.tp-cntv:not(.tp-v-hidden)+.tp-cntv,.tp-fldv_c>.tp-cntv:not(.tp-v-hidden)+.tp-cntv{margin-top:0}.tp-tabv_c .tp-brkv>.tp-cntv,.tp-fldv_c>.tp-cntv{margin-left:4px}.tp-tabv_c .tp-brkv>.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-fldv>.tp-fldv_b{border-top-left-radius:var(--elm-br);border-bottom-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv>.tp-fldv.tp-fldv-expanded>.tp-fldv_b,.tp-fldv_c>.tp-fldv.tp-fldv-expanded>.tp-fldv_b{border-bottom-left-radius:0}.tp-tabv_c .tp-brkv .tp-fldv>.tp-fldv_c,.tp-fldv_c .tp-fldv>.tp-fldv_c{border-bottom-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv>.tp-cntv+.tp-fldv>.tp-fldv_b,.tp-fldv_c>.tp-cntv+.tp-fldv>.tp-fldv_b{border-top-left-radius:0}.tp-tabv_c .tp-brkv>.tp-cntv+.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-cntv+.tp-tabv>.tp-tabv_t{border-top-left-radius:0}.tp-tabv_c .tp-brkv>.tp-tabv>.tp-tabv_t,.tp-fldv_c>.tp-tabv>.tp-tabv_t{border-top-left-radius:var(--elm-br)}.tp-tabv_c .tp-brkv .tp-tabv>.tp-tabv_c,.tp-fldv_c .tp-tabv>.tp-tabv_c{border-bottom-left-radius:var(--elm-br)}.tp-rotv_b,.tp-fldv_b{background-color:var(--cnt-bg);color:var(--cnt-fg);cursor:pointer;display:block;height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);overflow:hidden;padding-left:var(--cnt-h-p);padding-right:calc(4px + var(--bld-us) + var(--cnt-h-p));position:relative;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%;transition:border-radius .2s ease-in-out .2s}.tp-rotv_b:hover,.tp-fldv_b:hover{background-color:var(--cnt-bg-h)}.tp-rotv_b:focus,.tp-fldv_b:focus{background-color:var(--cnt-bg-f)}.tp-rotv_b:active,.tp-fldv_b:active{background-color:var(--cnt-bg-a)}.tp-rotv_b:disabled,.tp-fldv_b:disabled{opacity:.5}.tp-rotv_m,.tp-fldv_m{background:linear-gradient(to left, var(--cnt-fg), var(--cnt-fg) 2px, transparent 2px, transparent 4px, var(--cnt-fg) 4px);border-radius:2px;bottom:0;content:"";display:block;height:6px;right:calc(var(--cnt-h-p) + (var(--bld-us) + 4px - 6px)/2 - 2px);margin:auto;opacity:.5;position:absolute;top:0;transform:rotate(90deg);transition:transform .2s ease-in-out;width:6px}.tp-rotv.tp-rotv-expanded .tp-rotv_m,.tp-fldv.tp-fldv-expanded>.tp-fldv_b>.tp-fldv_m{transform:none}.tp-rotv_c,.tp-fldv_c{box-sizing:border-box;height:0;opacity:0;overflow:hidden;padding-bottom:0;padding-top:0;position:relative;transition:height .2s ease-in-out,opacity .2s linear,padding .2s ease-in-out}.tp-rotv.tp-rotv-cpl:not(.tp-rotv-expanded) .tp-rotv_c,.tp-fldv.tp-fldv-cpl:not(.tp-fldv-expanded)>.tp-fldv_c{display:none}.tp-rotv.tp-rotv-expanded .tp-rotv_c,.tp-fldv.tp-fldv-expanded>.tp-fldv_c{opacity:1;padding-bottom:var(--cnt-v-p);padding-top:var(--cnt-v-p);transform:none;overflow:visible;transition:height .2s ease-in-out,opacity .2s linear .2s,padding .2s ease-in-out}.tp-lstv,.tp-coltxtv_m{position:relative}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m,.tp-coltxtv_mm{bottom:0;margin:auto;pointer-events:none;position:absolute;right:2px;top:0}.tp-lstv_m svg,.tp-coltxtv_mm svg{bottom:0;height:16px;margin:auto;position:absolute;right:0;top:0;width:16px}.tp-lstv_m svg path,.tp-coltxtv_mm svg path{fill:currentColor}.tp-pndtxtv,.tp-coltxtv_w{display:flex}.tp-pndtxtv_a,.tp-coltxtv_c{width:100%}.tp-pndtxtv_a+.tp-pndtxtv_a,.tp-coltxtv_c+.tp-pndtxtv_a,.tp-pndtxtv_a+.tp-coltxtv_c,.tp-coltxtv_c+.tp-coltxtv_c{margin-left:2px}.tp-btnv_b{width:100%}.tp-btnv_t{text-align:center}.tp-ckbv_l{display:block;position:relative}.tp-ckbv_i{left:0;opacity:0;position:absolute;top:0}.tp-ckbv_w{background-color:var(--in-bg);border-radius:var(--elm-br);cursor:pointer;display:block;height:var(--bld-us);position:relative;width:var(--bld-us)}.tp-ckbv_w svg{bottom:0;display:block;height:16px;left:0;margin:auto;opacity:0;position:absolute;right:0;top:0;width:16px}.tp-ckbv_w svg path{fill:none;stroke:var(--in-fg);stroke-width:2}.tp-ckbv_i:hover+.tp-ckbv_w{background-color:var(--in-bg-h)}.tp-ckbv_i:focus+.tp-ckbv_w{background-color:var(--in-bg-f)}.tp-ckbv_i:active+.tp-ckbv_w{background-color:var(--in-bg-a)}.tp-ckbv_i:checked+.tp-ckbv_w svg{opacity:1}.tp-ckbv.tp-v-disabled .tp-ckbv_w{opacity:.5}.tp-colv{position:relative}.tp-colv_h{display:flex}.tp-colv_s{flex-grow:0;flex-shrink:0;width:var(--bld-us)}.tp-colv_t{flex:1;margin-left:4px}.tp-colv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-colv.tp-colv-expanded.tp-colv-cpl .tp-colv_p{overflow:visible}.tp-colv.tp-colv-expanded .tp-colv_p{margin-top:var(--bld-s);opacity:1}.tp-colv .tp-popv{left:calc(-1*var(--cnt-h-p));right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-colpv_h,.tp-colpv_ap{margin-left:6px;margin-right:6px}.tp-colpv_h{margin-top:var(--bld-s)}.tp-colpv_rgb{display:flex;margin-top:var(--bld-s);width:100%}.tp-colpv_a{display:flex;margin-top:var(--cnt-v-p);padding-top:calc(var(--cnt-v-p) + 2px);position:relative}.tp-colpv_a::before{background-color:var(--grv-fg);content:"";height:2px;left:calc(-1*var(--cnt-h-p));position:absolute;right:calc(-1*var(--cnt-h-p));top:0}.tp-colpv.tp-v-disabled .tp-colpv_a::before{opacity:.5}.tp-colpv_ap{align-items:center;display:flex;flex:3}.tp-colpv_at{flex:1;margin-left:4px}.tp-svpv{border-radius:var(--elm-br);outline:none;overflow:hidden;position:relative}.tp-svpv.tp-v-disabled{opacity:.5}.tp-svpv_c{cursor:crosshair;display:block;height:calc(var(--bld-us)*4);width:100%}.tp-svpv_m{border-radius:100%;border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;filter:drop-shadow(0 0 1px rgba(0, 0, 0, 0.3));height:12px;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;width:12px}.tp-svpv:focus .tp-svpv_m{border-color:#fff}.tp-hplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative}.tp-hplv.tp-v-disabled{opacity:.5}.tp-hplv_c{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAABCAYAAABubagXAAAAQ0lEQVQoU2P8z8Dwn0GCgQEDi2OK/RBgYHjBgIpfovFh8j8YBIgzFGQxuqEgPhaDOT5gOhPkdCxOZeBg+IDFZZiGAgCaSSMYtcRHLgAAAABJRU5ErkJggg==);background-position:left top;background-repeat:no-repeat;background-size:100% 100%;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;position:absolute;top:50%;width:100%}.tp-hplv_m{border-radius:var(--elm-br);border:rgba(255,255,255,.75) solid 2px;box-shadow:0 0 2px rgba(0,0,0,.1);box-sizing:border-box;height:12px;left:50%;margin-left:-6px;margin-top:-6px;pointer-events:none;position:absolute;top:50%;width:12px}.tp-hplv:focus .tp-hplv_m{border-color:#fff}.tp-aplv{cursor:pointer;height:var(--bld-us);outline:none;position:relative;width:100%}.tp-aplv.tp-v-disabled{opacity:.5}.tp-aplv_b{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:4px 4px;background-position:0 0,2px 2px;border-radius:2px;display:block;height:4px;left:0;margin-top:-2px;overflow:hidden;position:absolute;top:50%;width:100%}.tp-aplv_c{bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv_m{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:12px 12px;background-position:0 0,6px 6px;border-radius:var(--elm-br);box-shadow:0 0 2px rgba(0,0,0,.1);height:12px;left:50%;margin-left:-6px;margin-top:-6px;overflow:hidden;pointer-events:none;position:absolute;top:50%;width:12px}.tp-aplv_p{border-radius:var(--elm-br);border:rgba(255,255,255,.75) solid 2px;box-sizing:border-box;bottom:0;left:0;position:absolute;right:0;top:0}.tp-aplv:focus .tp-aplv_p{border-color:#fff}.tp-colswv{background-color:#fff;background-image:linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%),linear-gradient(to top right, #ddd 25%, transparent 25%, transparent 75%, #ddd 75%);background-size:10px 10px;background-position:0 0,5px 5px;border-radius:var(--elm-br);overflow:hidden}.tp-colswv.tp-v-disabled{opacity:.5}.tp-colswv_sw{border-radius:0}.tp-colswv_b{-webkit-appearance:none;-moz-appearance:none;appearance:none;background-color:rgba(0,0,0,0);border-width:0;cursor:pointer;display:block;height:var(--bld-us);left:0;margin:0;outline:none;padding:0;position:absolute;top:0;width:var(--bld-us)}.tp-colswv_b:focus::after{border:rgba(255,255,255,.75) solid 2px;border-radius:var(--elm-br);bottom:0;content:"";display:block;left:0;position:absolute;right:0;top:0}.tp-coltxtv{display:flex;width:100%}.tp-coltxtv_m{margin-right:4px}.tp-coltxtv_ms{border-radius:var(--elm-br);color:var(--lbl-fg);cursor:pointer;height:var(--bld-us);line-height:var(--bld-us);padding:0 18px 0 4px}.tp-coltxtv_ms:hover{background-color:var(--in-bg-h)}.tp-coltxtv_ms:focus{background-color:var(--in-bg-f)}.tp-coltxtv_ms:active{background-color:var(--in-bg-a)}.tp-coltxtv_mm{color:var(--lbl-fg)}.tp-coltxtv.tp-v-disabled .tp-coltxtv_mm{opacity:.5}.tp-coltxtv_w{flex:1}.tp-dfwv{position:absolute;top:8px;right:8px;width:256px}.tp-fldv{position:relative}.tp-fldv.tp-fldv-not .tp-fldv_b{display:none}.tp-fldv_t{padding-left:4px}.tp-fldv_b:disabled .tp-fldv_m{display:none}.tp-fldv_c{padding-left:4px}.tp-fldv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--bld-us) + 4px);width:var(--bs-br)}.tp-fldv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-fldv_b:hover+.tp-fldv_i{color:var(--cnt-bg-h)}.tp-fldv_b:focus+.tp-fldv_i{color:var(--cnt-bg-f)}.tp-fldv_b:active+.tp-fldv_i{color:var(--cnt-bg-a)}.tp-fldv.tp-v-disabled>.tp-fldv_i{opacity:.5}.tp-grlv{position:relative}.tp-grlv_g{display:block;height:calc(var(--bld-us)*3)}.tp-grlv_g polyline{fill:none;stroke:var(--mo-fg);stroke-linejoin:round}.tp-grlv_t{margin-top:-4px;transition:left .05s,top .05s;visibility:hidden}.tp-grlv_t.tp-grlv_t-a{visibility:visible}.tp-grlv_t.tp-grlv_t-in{transition:none}.tp-grlv.tp-v-disabled .tp-grlv_g{opacity:.5}.tp-grlv .tp-ttv{background-color:var(--mo-fg)}.tp-grlv .tp-ttv::before{border-top-color:var(--mo-fg)}.tp-lblv{align-items:center;display:flex;line-height:1.3;padding-left:var(--cnt-h-p);padding-right:var(--cnt-h-p)}.tp-lblv.tp-lblv-nol{display:block}.tp-lblv_l{color:var(--lbl-fg);flex:1;-webkit-hyphens:auto;hyphens:auto;overflow:hidden;padding-left:4px;padding-right:16px}.tp-lblv.tp-v-disabled .tp-lblv_l{opacity:.5}.tp-lblv.tp-lblv-nol .tp-lblv_l{display:none}.tp-lblv_v{align-self:flex-start;flex-grow:0;flex-shrink:0;width:160px}.tp-lblv.tp-lblv-nol .tp-lblv_v{width:100%}.tp-lstv_s{padding:0 20px 0 4px;width:100%}.tp-lstv_m{color:var(--btn-fg)}.tp-sglv_i{padding:0 4px}.tp-sglv.tp-v-disabled .tp-sglv_i{opacity:.5}.tp-mllv_i{display:block;height:calc(var(--bld-us)*3);line-height:var(--bld-us);padding:0 4px;resize:none;white-space:pre}.tp-mllv.tp-v-disabled .tp-mllv_i{opacity:.5}.tp-p2dv{position:relative}.tp-p2dv_h{display:flex}.tp-p2dv_b{height:var(--bld-us);margin-right:4px;position:relative;width:var(--bld-us)}.tp-p2dv_b svg{display:block;height:16px;left:50%;margin-left:-8px;margin-top:-8px;position:absolute;top:50%;width:16px}.tp-p2dv_b svg path{stroke:currentColor;stroke-width:2}.tp-p2dv_b svg circle{fill:currentColor}.tp-p2dv_t{flex:1}.tp-p2dv_p{height:0;margin-top:0;opacity:0;overflow:hidden;transition:height .2s ease-in-out,opacity .2s linear,margin .2s ease-in-out}.tp-p2dv.tp-p2dv-expanded .tp-p2dv_p{margin-top:var(--bld-s);opacity:1}.tp-p2dv .tp-popv{left:calc(-1*var(--cnt-h-p));right:calc(-1*var(--cnt-h-p));top:var(--bld-us)}.tp-p2dpv{padding-left:calc(var(--bld-us) + 4px)}.tp-p2dpv_p{cursor:crosshair;height:0;overflow:hidden;padding-bottom:100%;position:relative}.tp-p2dpv.tp-v-disabled .tp-p2dpv_p{opacity:.5}.tp-p2dpv_g{display:block;height:100%;left:0;pointer-events:none;position:absolute;top:0;width:100%}.tp-p2dpv_ax{opacity:.1;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_l{opacity:.5;stroke:var(--in-fg);stroke-dasharray:1}.tp-p2dpv_m{border:var(--in-fg) solid 1px;border-radius:50%;box-sizing:border-box;height:4px;margin-left:-2px;margin-top:-2px;position:absolute;width:4px}.tp-p2dpv_p:focus .tp-p2dpv_m{background-color:var(--in-fg);border-width:0}.tp-popv{background-color:var(--bs-bg);border-radius:6px;box-shadow:0 2px 4px var(--bs-sh);display:none;max-width:168px;padding:var(--cnt-v-p) var(--cnt-h-p);position:absolute;visibility:hidden;z-index:1000}.tp-popv.tp-popv-v{display:block;visibility:visible}.tp-sprv_r{background-color:var(--grv-fg);border-width:0;display:block;height:2px;margin:0;width:100%}.tp-sprv.tp-v-disabled .tp-sprv_r{opacity:.5}.tp-sldv.tp-v-disabled{opacity:.5}.tp-sldv_t{box-sizing:border-box;cursor:pointer;height:var(--bld-us);margin:0 6px;outline:none;position:relative}.tp-sldv_t::before{background-color:var(--in-bg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin:auto;position:absolute;right:0;top:0}.tp-sldv_k{height:100%;left:0;position:absolute;top:0}.tp-sldv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";display:block;height:2px;left:0;margin-bottom:auto;margin-top:auto;position:absolute;right:0;top:0}.tp-sldv_k::after{background-color:var(--btn-bg);border-radius:var(--elm-br);bottom:0;content:"";display:block;height:12px;margin-bottom:auto;margin-top:auto;position:absolute;right:-6px;top:0;width:12px}.tp-sldv_t:hover .tp-sldv_k::after{background-color:var(--btn-bg-h)}.tp-sldv_t:focus .tp-sldv_k::after{background-color:var(--btn-bg-f)}.tp-sldv_t:active .tp-sldv_k::after{background-color:var(--btn-bg-a)}.tp-sldtxtv{display:flex}.tp-sldtxtv_s{flex:2}.tp-sldtxtv_t{flex:1;margin-left:4px}.tp-tabv{position:relative}.tp-tabv_t{align-items:flex-end;color:var(--cnt-bg);display:flex;overflow:hidden;position:relative}.tp-tabv_t:hover{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus){color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active){color:var(--cnt-bg-a)}.tp-tabv_t::before{background-color:currentColor;bottom:0;content:"";height:2px;left:0;pointer-events:none;position:absolute;right:0}.tp-tabv.tp-v-disabled .tp-tabv_t::before{opacity:.5}.tp-tabv.tp-tabv-nop .tp-tabv_t{height:calc(var(--bld-us) + 4px);position:relative}.tp-tabv.tp-tabv-nop .tp-tabv_t::before{background-color:var(--cnt-bg);bottom:0;content:"";height:2px;left:0;position:absolute;right:0}.tp-tabv_c{padding-bottom:var(--cnt-v-p);padding-left:4px;padding-top:var(--cnt-v-p)}.tp-tabv_i{bottom:0;color:var(--cnt-bg);left:0;overflow:hidden;position:absolute;top:calc(var(--bld-us) + 4px);width:var(--bs-br)}.tp-tabv_i::before{background-color:currentColor;bottom:0;content:"";left:0;position:absolute;top:0;width:4px}.tp-tabv_t:hover+.tp-tabv_i{color:var(--cnt-bg-h)}.tp-tabv_t:has(*:focus)+.tp-tabv_i{color:var(--cnt-bg-f)}.tp-tabv_t:has(*:active)+.tp-tabv_i{color:var(--cnt-bg-a)}.tp-tabv.tp-v-disabled>.tp-tabv_i{opacity:.5}.tp-tbiv{flex:1;min-width:0;position:relative}.tp-tbiv+.tp-tbiv{margin-left:2px}.tp-tbiv+.tp-tbiv.tp-v-disabled::before{opacity:.5}.tp-tbiv_b{display:block;padding-left:calc(var(--cnt-h-p) + 4px);padding-right:calc(var(--cnt-h-p) + 4px);position:relative;width:100%}.tp-tbiv_b:disabled{opacity:.5}.tp-tbiv_b::before{background-color:var(--cnt-bg);bottom:2px;content:"";left:0;pointer-events:none;position:absolute;right:0;top:0}.tp-tbiv_b:hover::before{background-color:var(--cnt-bg-h)}.tp-tbiv_b:focus::before{background-color:var(--cnt-bg-f)}.tp-tbiv_b:active::before{background-color:var(--cnt-bg-a)}.tp-tbiv_t{color:var(--cnt-fg);height:calc(var(--bld-us) + 4px);line-height:calc(var(--bld-us) + 4px);opacity:.5;overflow:hidden;text-overflow:ellipsis}.tp-tbiv.tp-tbiv-sel .tp-tbiv_t{opacity:1}.tp-txtv{position:relative}.tp-txtv_i{padding:0 4px}.tp-txtv.tp-txtv-fst .tp-txtv_i{border-bottom-right-radius:0;border-top-right-radius:0}.tp-txtv.tp-txtv-mid .tp-txtv_i{border-radius:0}.tp-txtv.tp-txtv-lst .tp-txtv_i{border-bottom-left-radius:0;border-top-left-radius:0}.tp-txtv.tp-txtv-num .tp-txtv_i{text-align:right}.tp-txtv.tp-txtv-drg .tp-txtv_i{opacity:.3}.tp-txtv_k{cursor:pointer;height:100%;left:-3px;position:absolute;top:0;width:12px}.tp-txtv_k::before{background-color:var(--in-fg);border-radius:1px;bottom:0;content:"";height:calc(var(--bld-us) - 4px);left:50%;margin-bottom:auto;margin-left:-1px;margin-top:auto;opacity:.1;position:absolute;top:0;transition:border-radius .1s,height .1s,transform .1s,width .1s;width:2px}.tp-txtv_k:hover::before,.tp-txtv.tp-txtv-drg .tp-txtv_k::before{opacity:1}.tp-txtv.tp-txtv-drg .tp-txtv_k::before{border-radius:50%;height:4px;transform:translateX(-1px);width:4px}.tp-txtv_g{bottom:0;display:block;height:8px;left:50%;margin:auto;overflow:visible;pointer-events:none;position:absolute;top:0;visibility:hidden;width:100%}.tp-txtv.tp-txtv-drg .tp-txtv_g{visibility:visible}.tp-txtv_gb{fill:none;stroke:var(--in-fg);stroke-dasharray:1}.tp-txtv_gh{fill:none;stroke:var(--in-fg)}.tp-txtv .tp-ttv{margin-left:6px;visibility:hidden}.tp-txtv.tp-txtv-drg .tp-ttv{visibility:visible}.tp-ttv{background-color:var(--in-fg);border-radius:var(--elm-br);color:var(--bs-bg);padding:2px 4px;pointer-events:none;position:absolute;transform:translate(-50%, -100%)}.tp-ttv::before{border-color:var(--in-fg) rgba(0,0,0,0) rgba(0,0,0,0) rgba(0,0,0,0);border-style:solid;border-width:2px;box-sizing:border-box;content:"";font-size:.9em;height:4px;left:50%;margin-left:-2px;position:absolute;top:100%;width:4px}.tp-rotv{background-color:var(--bs-bg);border-radius:var(--bs-br);box-shadow:0 2px 4px var(--bs-sh);font-family:var(--font-family);font-size:11px;font-weight:500;line-height:1;text-align:left}.tp-rotv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br);border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br);padding-left:calc(4px + var(--bld-us) + var(--cnt-h-p));text-align:center}.tp-rotv.tp-rotv-expanded .tp-rotv_b{border-bottom-left-radius:0;border-bottom-right-radius:0}.tp-rotv.tp-rotv-not .tp-rotv_b{display:none}.tp-rotv_b:disabled .tp-rotv_m{display:none}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst>.tp-fldv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv_c>.tp-fldv.tp-v-lst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c .tp-fldv.tp-v-vlst:not(.tp-fldv-expanded)>.tp-fldv_b{border-bottom-right-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst{margin-top:calc(-1*var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-fldv.tp-v-fst>.tp-fldv_b{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_c{border-bottom-left-radius:var(--bs-br);border-bottom-right-radius:var(--bs-br)}.tp-rotv_c>.tp-tabv.tp-v-lst>.tp-tabv_i{border-bottom-left-radius:var(--bs-br)}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst{margin-top:calc(-1*var(--cnt-v-p))}.tp-rotv.tp-rotv-not .tp-rotv_c>.tp-tabv.tp-v-fst>.tp-tabv_t{border-top-left-radius:var(--bs-br);border-top-right-radius:var(--bs-br)}.tp-rotv.tp-v-disabled,.tp-rotv .tp-v-disabled{pointer-events:none}.tp-rotv.tp-v-hidden,.tp-rotv .tp-v-hidden{display:none}'),this.pool_.getAll().forEach(n=>{this.embedPluginStyle_(n)}),this.registerPlugin({plugins:[Cd,_d,jr,kd]})}}const Ed=new e("3.1.10");r.BladeApi=a,r.ButtonApi=C,r.FolderApi=Ze,r.InputBindingApi=Ne,r.ListApi=bs,r.MonitorBindingApi=Le,r.Pane=Md,r.SeparatorApi=$n,r.SliderApi=_s,r.TabApi=nn,r.TabPageApi=rn,r.TextApi=ws,r.TpChangeEvent=l,r.VERSION=Ed,Object.defineProperty(r,"__esModule",{value:!0})}))})),kf=Cf();function Pf(){var i=Object.create(null);function t(r,e){var a=r.id,s=r.name,l=r.dependencies;l===void 0&&(l=[]);var o=r.init;o===void 0&&(o=function(){});var h=r.getTransferables;if(h===void 0&&(h=null),!i[a])try{l=l.map(function(v){return v&&v.isWorkerModule&&(t(v,function(g){if(g instanceof Error)throw g}),v=i[v.id].value),v}),o=m("<"+s+">.init",o),h&&(h=m("<"+s+">.getTransferables",h));var p=null;typeof o=="function"?p=o.apply(void 0,l):console.error("worker module init function failed to rehydrate"),i[a]={id:a,value:p,getTransferables:h},e(p)}catch(v){v&&v.noLog||console.error(v),e(v)}}function u(r,e){var a,s=r.id,l=r.args;(!i[s]||typeof i[s].value!="function")&&e(new Error("Worker module "+s+": not found or its 'init' did not return a function"));try{var o=(a=i[s]).value.apply(a,l);o&&typeof o.then=="function"?o.then(h,function(p){return e(p instanceof Error?p:new Error(""+p))}):h(o)}catch(p){e(p)}function h(p){try{var v=i[s].getTransferables&&i[s].getTransferables(p);(!v||!Array.isArray(v)||!v.length)&&(v=void 0),e(p,v)}catch(g){console.error(g),e(g)}}}function m(r,e){var a=void 0;self.troikaDefine=function(l){return a=l};var s=URL.createObjectURL(new Blob(["/** "+r.replace(/\*/g,"")+` **/

troikaDefine(
`+e+`
)`],{type:"application/javascript"}));try{importScripts(s)}catch(l){console.error(l)}return URL.revokeObjectURL(s),delete self.troikaDefine,a}self.addEventListener("message",function(r){var e=r.data,a=e.messageId,s=e.action,l=e.data;try{s==="registerModule"&&t(l,function(o){o instanceof Error?postMessage({messageId:a,success:!1,error:o.message}):postMessage({messageId:a,success:!0,result:{isCallable:typeof o=="function"}})}),s==="callModule"&&u(l,function(o,h){o instanceof Error?postMessage({messageId:a,success:!1,error:o.message}):postMessage({messageId:a,success:!0,result:o},h||void 0)})}catch(o){postMessage({messageId:a,success:!1,error:o.stack})}})}function Mf(i){var t=function(){for(var u=[],m=arguments.length;m--;)u[m]=arguments[m];return t._getInitResult().then(function(r){if(typeof r=="function")return r.apply(void 0,u);throw new Error("Worker module function was called but `init` did not return a callable function")})};return t._getInitResult=function(){var u=i.dependencies,m=i.init;u=Array.isArray(u)?u.map(function(e){return e&&(e=e.onMainThread||e,e._getInitResult&&(e=e._getInitResult())),e}):[];var r=Promise.all(u).then(function(e){return m.apply(null,e)});return t._getInitResult=function(){return r},r},t}var Gl=function(){var i=!1;if(typeof window<"u"&&typeof window.document<"u")try{new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"}))).terminate(),i=!0}catch(t){console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+t.message+"]")}return Gl=function(){return i},i},Ef=0,Df=0,Ha=!1,Di=Object.create(null),Ti=Object.create(null),no=Object.create(null);function fi(i){if((!i||typeof i.init!="function")&&!Ha)throw new Error("requires `options.init` function");var t=i.dependencies,u=i.init,m=i.getTransferables,r=i.workerId,e=Mf(i);r==null&&(r="#default");var a="workerModule"+ ++Ef,s=i.name||a,l=null;t=t&&t.map(function(h){return typeof h=="function"&&!h.workerModuleData&&(Ha=!0,h=fi({workerId:r,name:"<"+s+"> function dependency: "+h.name,init:`function(){return (
`+ea(h)+`
)}`}),Ha=!1),h&&h.workerModuleData&&(h=h.workerModuleData),h});function o(){for(var h=[],p=arguments.length;p--;)h[p]=arguments[p];if(!Gl())return e.apply(void 0,h);if(!l){l=Is(r,"registerModule",o.workerModuleData);var v=function(){l=null,Ti[r].delete(v)};(Ti[r]||(Ti[r]=new Set)).add(v)}return l.then(function(g){if(g.isCallable)return Is(r,"callModule",{id:a,args:h});throw new Error("Worker module function was called but `init` did not return a callable function")})}return o.workerModuleData={isWorkerModule:!0,id:a,name:s,dependencies:t,init:ea(u),getTransferables:m&&ea(m)},o.onMainThread=e,o}function Tf(i){Ti[i]&&Ti[i].forEach(function(t){t()}),Di[i]&&(Di[i].terminate(),delete Di[i])}function ea(i){var t=i.toString();return!/^function/.test(t)&&/^\w+\s*\(/.test(t)&&(t="function "+t),t}function Af(i){var t=Di[i];if(!t){var u=ea(Pf);t=Di[i]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+i.replace(/\*/g,"")+` **/

;(`+u+")()"],{type:"application/javascript"}))),t.onmessage=function(m){var r=m.data,e=r.messageId,a=no[e];if(!a)throw new Error("WorkerModule response with empty or unknown messageId");delete no[e],a(r)}}return t}function Is(i,t,u){return new Promise(function(m,r){var e=++Df;no[e]=function(a){a.success?m(a.result):r(new Error("Error in worker "+t+" call: "+a.error))},Af(i).postMessage({messageId:e,action:t,data:u})})}function ua(){return(function(i){function t(H,j,U,R,V,N,G,X){var W=1-G;X.x=W*W*H+2*W*G*U+G*G*V,X.y=W*W*j+2*W*G*R+G*G*N}function u(H,j,U,R,V,N,G,X,W,Y){var re=1-W;Y.x=re*re*re*H+3*re*re*W*U+3*re*W*W*V+W*W*W*G,Y.y=re*re*re*j+3*re*re*W*R+3*re*W*W*N+W*W*W*X}function m(H,j){for(var U=/([MLQCZ])([^MLQCZ]*)/g,R,V,N,G,X;R=U.exec(H);){var W=R[2].replace(/^\s*|\s*$/g,"").split(/[,\s]+/).map(function(Y){return parseFloat(Y)});switch(R[1]){case"M":G=V=W[0],X=N=W[1];break;case"L":(W[0]!==G||W[1]!==X)&&j("L",G,X,G=W[0],X=W[1]);break;case"Q":j("Q",G,X,G=W[2],X=W[3],W[0],W[1]);break;case"C":j("C",G,X,G=W[4],X=W[5],W[0],W[1],W[2],W[3]);break;case"Z":(G!==V||X!==N)&&j("L",G,X,V,N)}}}function r(H,j,U){U===void 0&&(U=16);var R={x:0,y:0};m(H,function(V,N,G,X,W,Y,re,ge,fe){switch(V){case"L":j(N,G,X,W);break;case"Q":for(var Q=N,_e=G,Me=1;Me<U;Me++)t(N,G,Y,re,X,W,Me/(U-1),R),j(Q,_e,R.x,R.y),Q=R.x,_e=R.y;break;case"C":for(var ue=N,we=G,me=1;me<U;me++)u(N,G,Y,re,ge,fe,X,W,me/(U-1),R),j(ue,we,R.x,R.y),ue=R.x,we=R.y}})}var e="precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",a="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}",s=new WeakMap,l={premultipliedAlpha:!1,preserveDrawingBuffer:!0,antialias:!1,depth:!1};function o(H,j){var U=H.getContext?H.getContext("webgl",l):H,R=s.get(U);if(!R){let re=function(ue){var we=N[ue];if(!we&&(we=N[ue]=U.getExtension(ue),!we))throw new Error(ue+" not supported");return we},ge=function(ue,we){var me=U.createShader(we);return U.shaderSource(me,ue),U.compileShader(me),me},fe=function(ue,we,me,Z){if(!G[ue]){var de={},pe={},q=U.createProgram();U.attachShader(q,ge(we,U.VERTEX_SHADER)),U.attachShader(q,ge(me,U.FRAGMENT_SHADER)),U.linkProgram(q),G[ue]={program:q,transaction:function(ie){U.useProgram(q),ie({setUniform:function(ce,ye){for(var Oe=[],ae=arguments.length-2;ae-- >0;)Oe[ae]=arguments[ae+2];var be=pe[ye]||(pe[ye]=U.getUniformLocation(q,ye));U["uniform"+ce].apply(U,[be].concat(Oe))},setAttribute:function(ce,ye,Oe,ae,be){var ke=de[ce];ke||(ke=de[ce]={buf:U.createBuffer(),loc:U.getAttribLocation(q,ce),data:null}),U.bindBuffer(U.ARRAY_BUFFER,ke.buf),U.vertexAttribPointer(ke.loc,ye,U.FLOAT,!1,0,0),U.enableVertexAttribArray(ke.loc),V?U.vertexAttribDivisor(ke.loc,ae):re("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(ke.loc,ae),be!==ke.data&&(U.bufferData(U.ARRAY_BUFFER,be,Oe),ke.data=be)}})}}}G[ue].transaction(Z)},Q=function(ue,we){W++;try{U.activeTexture(U.TEXTURE0+W);var me=X[ue];me||(me=X[ue]=U.createTexture(),U.bindTexture(U.TEXTURE_2D,me),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_MIN_FILTER,U.NEAREST),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_MAG_FILTER,U.NEAREST)),U.bindTexture(U.TEXTURE_2D,me),we(me,W)}finally{W--}},_e=function(ue,we,me){var Z=U.createFramebuffer();Y.push(Z),U.bindFramebuffer(U.FRAMEBUFFER,Z),U.activeTexture(U.TEXTURE0+we),U.bindTexture(U.TEXTURE_2D,ue),U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue,0);try{me(Z)}finally{U.deleteFramebuffer(Z),U.bindFramebuffer(U.FRAMEBUFFER,Y[--Y.length-1]||null)}},Me=function(){N={},G={},X={},W=-1,Y.length=0};var V=typeof WebGL2RenderingContext<"u"&&U instanceof WebGL2RenderingContext,N={},G={},X={},W=-1,Y=[];U.canvas.addEventListener("webglcontextlost",function(ue){Me(),ue.preventDefault()},!1),s.set(U,R={gl:U,isWebGL2:V,getExtension:re,withProgram:fe,withTexture:Q,withTextureFramebuffer:_e,handleContextLoss:Me})}j(R)}function h(H,j,U,R,V,N,G,X){G===void 0&&(G=15),X===void 0&&(X=null),o(H,function(W){var Y=W.gl,re=W.withProgram;(0,W.withTexture)("copy",function(ge,fe){Y.texImage2D(Y.TEXTURE_2D,0,Y.RGBA,V,N,0,Y.RGBA,Y.UNSIGNED_BYTE,j),re("copy",e,a,function(Q){var _e=Q.setUniform;(0,Q.setAttribute)("aUV",2,Y.STATIC_DRAW,0,new Float32Array([0,0,2,0,0,2])),_e("1i","image",fe),Y.bindFramebuffer(Y.FRAMEBUFFER,X||null),Y.disable(Y.BLEND),Y.colorMask(G&8,G&4,G&2,G&1),Y.viewport(U,R,V,N),Y.scissor(U,R,V,N),Y.drawArrays(Y.TRIANGLES,0,3)})})})}function p(H,j,U){var R=H.width,V=H.height;o(H,function(N){var G=N.gl,X=new Uint8Array(R*V*4);G.readPixels(0,0,R,V,G.RGBA,G.UNSIGNED_BYTE,X),H.width=j,H.height=U,h(G,X,0,0,R,V)})}var v=Object.freeze({__proto__:null,withWebGLContext:o,renderImageData:h,resizeWebGLCanvasWithoutClearing:p});function g(H,j,U,R,V,N){N===void 0&&(N=1);var G=new Uint8Array(H*j),X=R[2]-R[0],W=R[3]-R[1],Y=[];r(U,function(ue,we,me,Z){Y.push({x1:ue,y1:we,x2:me,y2:Z,minX:Math.min(ue,me),minY:Math.min(we,Z),maxX:Math.max(ue,me),maxY:Math.max(we,Z)})}),Y.sort(function(ue,we){return ue.maxX-we.maxX});for(var re=0;re<H;re++)for(var ge=0;ge<j;ge++){var fe=_e(R[0]+X*(re+.5)/H,R[1]+W*(ge+.5)/j),Q=Math.pow(1-Math.abs(fe)/V,N)/2;fe<0&&(Q=1-Q),Q=Math.max(0,Math.min(255,Math.round(Q*255))),G[ge*H+re]=Q}return G;function _e(ue,we){for(var me=1/0,Z=1/0,de=Y.length;de--;){var pe=Y[de];if(pe.maxX+Z<=ue)break;if(ue+Z>pe.minX&&we-Z<pe.maxY&&we+Z>pe.minY){var q=w(ue,we,pe.x1,pe.y1,pe.x2,pe.y2);q<me&&(me=q,Z=Math.sqrt(me))}}return Me(ue,we)&&(Z=-Z),Z}function Me(ue,we){for(var me=0,Z=Y.length;Z--;){var de=Y[Z];if(de.maxX<=ue)break;de.y1>we!=de.y2>we&&ue<(de.x2-de.x1)*(we-de.y1)/(de.y2-de.y1)+de.x1&&(me+=de.y1<de.y2?1:-1)}return me!==0}}function _(H,j,U,R,V,N,G,X,W,Y){N===void 0&&(N=1),X===void 0&&(X=0),W===void 0&&(W=0),Y===void 0&&(Y=0),b(H,j,U,R,V,N,G,null,X,W,Y)}function b(H,j,U,R,V,N,G,X,W,Y,re){N===void 0&&(N=1),W===void 0&&(W=0),Y===void 0&&(Y=0),re===void 0&&(re=0);for(var ge=g(H,j,U,R,V,N),fe=new Uint8Array(ge.length*4),Q=0;Q<ge.length;Q++)fe[Q*4+re]=ge[Q];h(G,fe,W,Y,H,j,1<<3-re,X)}function w(H,j,U,R,V,N){var G=V-U,X=N-R,W=G*G+X*X,Y=W?Math.max(0,Math.min(1,((H-U)*G+(j-R)*X)/W)):0,re=H-(U+Y*G),ge=j-(R+Y*X);return re*re+ge*ge}var x=Object.freeze({__proto__:null,generate:g,generateIntoCanvas:_,generateIntoFramebuffer:b}),P="precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}",C="precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}",y="precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}",k=new Float32Array([0,0,2,0,0,2]),E=null,T=!1,D={},O=new WeakMap;function F(H){if(!T&&!A(H))throw new Error("WebGL generation not supported")}function J(H,j,U,R,V,N,G){if(N===void 0&&(N=1),G===void 0&&(G=null),!G&&(G=E,!G)){var X=typeof OffscreenCanvas=="function"?new OffscreenCanvas(1,1):typeof document<"u"?document.createElement("canvas"):null;if(!X)throw new Error("OffscreenCanvas or DOM canvas not supported");G=E=X.getContext("webgl",{depth:!1})}F(G);var W=new Uint8Array(H*j*4);o(G,function(fe){var Q=fe.gl,_e=fe.withTexture,Me=fe.withTextureFramebuffer;_e("readable",function(ue,we){Q.texImage2D(Q.TEXTURE_2D,0,Q.RGBA,H,j,0,Q.RGBA,Q.UNSIGNED_BYTE,null),Me(ue,we,function(me){L(H,j,U,R,V,N,Q,me,0,0,0),Q.readPixels(0,0,H,j,Q.RGBA,Q.UNSIGNED_BYTE,W)})})});for(var Y=new Uint8Array(H*j),re=0,ge=0;re<W.length;re+=4)Y[ge++]=W[re];return Y}function M(H,j,U,R,V,N,G,X,W,Y){N===void 0&&(N=1),X===void 0&&(X=0),W===void 0&&(W=0),Y===void 0&&(Y=0),L(H,j,U,R,V,N,G,null,X,W,Y)}function L(H,j,U,R,V,N,G,X,W,Y,re){N===void 0&&(N=1),W===void 0&&(W=0),Y===void 0&&(Y=0),re===void 0&&(re=0),F(G);var ge=[];r(U,function(fe,Q,_e,Me){ge.push(fe,Q,_e,Me)}),ge=new Float32Array(ge),o(G,function(fe){var Q=fe.gl,_e=fe.isWebGL2,Me=fe.getExtension,ue=fe.withProgram,we=fe.withTexture,me=fe.withTextureFramebuffer,Z=fe.handleContextLoss;if(we("rawDistances",function(de,pe){(H!==de._lastWidth||j!==de._lastHeight)&&Q.texImage2D(Q.TEXTURE_2D,0,Q.RGBA,de._lastWidth=H,de._lastHeight=j,0,Q.RGBA,Q.UNSIGNED_BYTE,null),ue("main",P,C,function(q){var Ce=q.setAttribute,ie=q.setUniform,le=!_e&&Me("ANGLE_instanced_arrays"),ce=!_e&&Me("EXT_blend_minmax");Ce("aUV",2,Q.STATIC_DRAW,0,k),Ce("aLineSegment",4,Q.DYNAMIC_DRAW,1,ge),ie.apply(void 0,["4f","uGlyphBounds"].concat(R)),ie("1f","uMaxDistance",V),ie("1f","uExponent",N),me(de,pe,function(ye){Q.enable(Q.BLEND),Q.colorMask(!0,!0,!0,!0),Q.viewport(0,0,H,j),Q.scissor(0,0,H,j),Q.blendFunc(Q.ONE,Q.ONE),Q.blendEquationSeparate(Q.FUNC_ADD,_e?Q.MAX:ce.MAX_EXT),Q.clear(Q.COLOR_BUFFER_BIT),_e?Q.drawArraysInstanced(Q.TRIANGLES,0,3,ge.length/4):le.drawArraysInstancedANGLE(Q.TRIANGLES,0,3,ge.length/4)})}),ue("post",e,y,function(q){q.setAttribute("aUV",2,Q.STATIC_DRAW,0,k),q.setUniform("1i","tex",pe),Q.bindFramebuffer(Q.FRAMEBUFFER,X),Q.disable(Q.BLEND),Q.colorMask(re===0,re===1,re===2,re===3),Q.viewport(W,Y,H,j),Q.scissor(W,Y,H,j),Q.drawArrays(Q.TRIANGLES,0,3)})}),Q.isContextLost())throw Z(),new Error("webgl context lost")})}function A(H){var j=!H||H===E?D:H.canvas||H,U=O.get(j);if(U===void 0){T=!0;var R=null;try{var V=[97,106,97,61,99,137,118,80,80,118,137,99,61,97,106,97],N=J(4,4,"M8,8L16,8L24,24L16,24Z",[0,0,32,32],24,1,H);U=N&&V.length===N.length&&N.every(function(G,X){return G===V[X]}),U||(R="bad trial run results",console.info(V,N))}catch(G){U=!1,R=G.message}R&&console.warn("WebGL SDF generation not supported:",R),T=!1,O.set(j,U)}return U}var B=Object.freeze({__proto__:null,generate:J,generateIntoCanvas:M,generateIntoFramebuffer:L,isSupported:A});function I(H,j,U,R,V,N){V===void 0&&(V=Math.max(R[2]-R[0],R[3]-R[1])/2),N===void 0&&(N=1);try{return J.apply(B,arguments)}catch(G){return console.info("WebGL SDF generation failed, falling back to JS",G),g.apply(x,arguments)}}function ee(H,j,U,R,V,N,G,X,W,Y){V===void 0&&(V=Math.max(R[2]-R[0],R[3]-R[1])/2),N===void 0&&(N=1),X===void 0&&(X=0),W===void 0&&(W=0),Y===void 0&&(Y=0);try{return M.apply(B,arguments)}catch(re){return console.info("WebGL SDF generation failed, falling back to JS",re),_.apply(x,arguments)}}return i.forEachPathCommand=m,i.generate=I,i.generateIntoCanvas=ee,i.javascript=x,i.pathToLineSegments=r,i.webgl=B,i.webglUtils=v,Object.defineProperty(i,"__esModule",{value:!0}),i})({})}function Uf(){return(function(i){var t={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},u={},m={};u.L=1,m[1]="L",Object.keys(t).forEach(function(Z,de){u[Z]=1<<de+1,m[u[Z]]=Z}),Object.freeze(u);var r=u.LRI|u.RLI|u.FSI,e=u.L|u.R|u.AL,a=u.B|u.S|u.WS|u.ON|u.FSI|u.LRI|u.RLI|u.PDI,s=u.BN|u.RLE|u.LRE|u.RLO|u.LRO|u.PDF,l=u.S|u.WS|u.B|r|u.PDI|s,o=null;function h(){if(!o){o=new Map;var Z=function(pe){if(t.hasOwnProperty(pe)){var q=0;t[pe].split(",").forEach(function(Ce){var ie=Ce.split("+"),le=ie[0],ce=ie[1];le=parseInt(le,36),ce=ce?parseInt(ce,36):0,o.set(q+=le,u[pe]);for(var ye=0;ye<ce;ye++)o.set(++q,u[pe])})}};for(var de in t)Z(de)}}function p(Z){return h(),o.get(Z.codePointAt(0))||u.L}function v(Z){return m[p(Z)]}var g={pairs:"14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",canonical:"6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"};function _(Z,de){var pe=36,q=0,Ce=new Map,ie=de&&new Map,le;return Z.split(",").forEach(function ce(ye){if(ye.indexOf("+")!==-1)for(var Oe=+ye;Oe--;)ce(le);else{le=ye;var ae=ye.split(">"),be=ae[0],ke=ae[1];be=String.fromCodePoint(q+=parseInt(be,pe)),ke=String.fromCodePoint(q+=parseInt(ke,pe)),Ce.set(be,ke),de&&ie.set(ke,be)}}),{map:Ce,reverseMap:ie}}var b,w,x;function P(){if(!b){var Z=_(g.pairs,!0),de=Z.map,pe=Z.reverseMap;b=de,w=pe,x=_(g.canonical,!1).map}}function C(Z){return P(),b.get(Z)||null}function y(Z){return P(),w.get(Z)||null}function k(Z){return P(),x.get(Z)||null}var E=u.L,T=u.R,D=u.EN,O=u.ES,F=u.ET,J=u.AN,M=u.CS,L=u.B,A=u.S,B=u.ON,I=u.BN,ee=u.NSM,H=u.AL,j=u.LRO,U=u.RLO,R=u.LRE,V=u.RLE,N=u.PDF,G=u.LRI,X=u.RLI,W=u.FSI,Y=u.PDI;function re(Z,de){for(var pe=125,q=new Uint32Array(Z.length),Ce=0;Ce<Z.length;Ce++)q[Ce]=p(Z[Ce]);var ie=new Map;function le(ot,lt){var gt=q[ot];q[ot]=lt,ie.set(gt,ie.get(gt)-1),gt&a&&ie.set(a,ie.get(a)-1),ie.set(lt,(ie.get(lt)||0)+1),lt&a&&ie.set(a,(ie.get(a)||0)+1)}for(var ce=new Uint8Array(Z.length),ye=new Map,Oe=[],ae=null,be=0;be<Z.length;be++)ae||Oe.push(ae={start:be,end:Z.length-1,level:de==="rtl"?1:de==="ltr"?0:Fn(be,!1)}),q[be]&L&&(ae.end=be,ae=null);for(var ke=V|R|U|j|r|Y|N|L,Be=function(ot){return ot+(ot&1?1:2)},Ie=function(ot){return ot+(ot&1?2:1)},Re=0;Re<Oe.length;Re++){ae=Oe[Re];var ve=[{_level:ae.level,_override:0,_isolate:0}],he=void 0,xe=0,Ee=0,De=0;ie.clear();for(var Pe=ae.start;Pe<=ae.end;Pe++){var Ae=q[Pe];if(he=ve[ve.length-1],ie.set(Ae,(ie.get(Ae)||0)+1),Ae&a&&ie.set(a,(ie.get(a)||0)+1),Ae&ke)if(Ae&(V|R)){ce[Pe]=he._level;var Ue=(Ae===V?Ie:Be)(he._level);Ue<=pe&&!xe&&!Ee?ve.push({_level:Ue,_override:0,_isolate:0}):xe||Ee++}else if(Ae&(U|j)){ce[Pe]=he._level;var Ye=(Ae===U?Ie:Be)(he._level);Ye<=pe&&!xe&&!Ee?ve.push({_level:Ye,_override:Ae&U?T:E,_isolate:0}):xe||Ee++}else if(Ae&r){Ae&W&&(Ae=Fn(Pe+1,!0)===1?X:G),ce[Pe]=he._level,he._override&&le(Pe,he._override);var rt=(Ae===X?Ie:Be)(he._level);rt<=pe&&xe===0&&Ee===0?(De++,ve.push({_level:rt,_override:0,_isolate:1,_isolInitIndex:Pe})):xe++}else if(Ae&Y){if(xe>0)xe--;else if(De>0){for(Ee=0;!ve[ve.length-1]._isolate;)ve.pop();var We=ve[ve.length-1]._isolInitIndex;We!=null&&(ye.set(We,Pe),ye.set(Pe,We)),ve.pop(),De--}he=ve[ve.length-1],ce[Pe]=he._level,he._override&&le(Pe,he._override)}else Ae&N?(xe===0&&(Ee>0?Ee--:!he._isolate&&ve.length>1&&(ve.pop(),he=ve[ve.length-1])),ce[Pe]=he._level):Ae&L&&(ce[Pe]=ae.level);else ce[Pe]=he._level,he._override&&Ae!==I&&le(Pe,he._override)}for(var Te=[],Xe=null,Je=ae.start;Je<=ae.end;Je++){var Ve=q[Je];if(!(Ve&s)){var ze=ce[Je],Ne=Ve&r,Fe=Ve===Y;Xe&&ze===Xe._level?(Xe._end=Je,Xe._endsWithIsolInit=Ne):Te.push(Xe={_start:Je,_end:Je,_level:ze,_startsWithPDI:Fe,_endsWithIsolInit:Ne})}}for(var Le=[],Ke=0;Ke<Te.length;Ke++){var nt=Te[Ke];if(!nt._startsWithPDI||nt._startsWithPDI&&!ye.has(nt._start)){for(var je=[Xe=nt],at=void 0;Xe&&Xe._endsWithIsolInit&&(at=ye.get(Xe._end))!=null;)for(var tt=Ke+1;tt<Te.length;tt++)if(Te[tt]._start===at){je.push(Xe=Te[tt]);break}for(var Ze=[],Qe=0;Qe<je.length;Qe++)for(var _t=je[Qe],Zt=_t._start;Zt<=_t._end;Zt++)Ze.push(Zt);for(var ur=ce[Ze[0]],br=ae.level,Ut=Ze[0]-1;Ut>=0;Ut--)if(!(q[Ut]&s)){br=ce[Ut];break}var rr=Ze[Ze.length-1],nr=ce[rr],$t=ae.level;if(!(q[rr]&r)){for(var _r=rr+1;_r<=ae.end;_r++)if(!(q[_r]&s)){$t=ce[_r];break}}Le.push({_seqIndices:Ze,_sosType:Math.max(br,ur)%2?T:E,_eosType:Math.max($t,nr)%2?T:E})}}for(var Jr=0;Jr<Le.length;Jr++){var kr=Le[Jr],oe=kr._seqIndices,Ft=kr._sosType,$n=kr._eosType;if(ie.get(ee))for(var ir=0;ir<oe.length;ir++){var Qr=oe[ir];if(q[Qr]&ee){for(var $r=Ft,Vr=ir-1;Vr>=0;Vr--)if(!(q[oe[Vr]]&s)){$r=q[oe[Vr]];break}le(Qr,$r&(r|Y)?B:$r)}}if(ie.get(D))for(var er=0;er<oe.length;er++){var en=oe[er];if(q[en]&D)for(var tn=er-1;tn>=-1;tn--){var Gr=tn===-1?Ft:q[oe[tn]];if(Gr&e){Gr===H&&le(en,J);break}}}if(ie.get(H))for(var rn=0;rn<oe.length;rn++){var nn=oe[rn];q[nn]&H&&le(nn,T)}if(ie.get(O)||ie.get(M))for(var Pr=1;Pr<oe.length-1;Pr++){var Mr=oe[Pr];if(q[Mr]&(O|M)){for(var Jt=0,wr=0,zr=Pr-1;zr>=0&&(Jt=q[oe[zr]],!!(Jt&s));zr--);for(var jr=Pr+1;jr<oe.length&&(wr=q[oe[jr]],!!(wr&s));jr++);Jt===wr&&(q[Mr]===O?Jt===D:Jt&(D|J))&&le(Mr,Jt)}}if(ie.get(D)){for(var Er=0;Er<oe.length;Er++)if(q[oe[Er]]&D){for(var Gt=Er-1;Gt>=0&&q[oe[Gt]]&(F|s);Gt--)le(oe[Gt],D);for(var Dr=Er+1;Dr<oe.length&&q[oe[Dr]]&(F|s);Dr++)le(oe[Dr],D)}}if(ie.get(F)||ie.get(O)||ie.get(M))for(var dr=0;dr<oe.length;dr++){var mn=oe[dr];if(q[mn]&(F|O|M)){le(mn,B);for(var Tr=dr-1;Tr>=0&&q[oe[Tr]]&s;Tr--)le(oe[Tr],B);for(var Ar=dr+1;Ar<oe.length&&q[oe[Ar]]&s;Ar++)le(oe[Ar],B)}}if(ie.get(D))for(var an=0,En=Ft;an<oe.length;an++){var Ur=oe[an],zt=q[Ur];zt&D?En===E&&le(Ur,E):zt&e&&(En=zt)}if(ie.get(a)){for(var Lt=T|D|J,Fr=Lt|E,yr=[],Ot=[],jt=0;jt<oe.length;jt++)if(q[oe[jt]]&a){var hr=Z[oe[jt]],Lr=void 0;if(C(hr)!==null)if(Ot.length<63)Ot.push({char:hr,seqIndex:jt});else break;else if((Lr=y(hr))!==null)for(var ar=Ot.length-1;ar>=0;ar--){var on=Ot[ar].char;if(on===Lr||on===y(k(hr))||C(k(on))===hr){yr.push([Ot[ar].seqIndex,jt]),Ot.length=ar;break}}}yr.sort(function(ot,lt){return ot[0]-lt[0]});for(var Wr=0;Wr<yr.length;Wr++){for(var gn=yr[Wr],xr=gn[0],fr=gn[1],Dn=!1,pt=0,Hr=xr+1;Hr<fr;Hr++){var bn=oe[Hr];if(q[bn]&Fr){Dn=!0;var Tn=q[bn]&Lt?T:E;if(Tn===yt(bn)){pt=Tn;break}}}if(Dn&&!pt){pt=Ft;for(var sn=xr-1;sn>=0;sn--){var ln=oe[sn];if(q[ln]&Fr){var An=q[ln]&Lt?T:E;An!==yt(ln)?pt=An:pt=yt(ln);break}}}if(pt){if(q[oe[xr]]=q[oe[fr]]=pt,pt!==yt(oe[xr])){for(var tr=xr+1;tr<oe.length;tr++)if(!(q[oe[tr]]&s)){p(Z[oe[tr]])&ee&&(q[oe[tr]]=pt);break}}if(pt!==yt(oe[fr])){for(var Wt=fr+1;Wt<oe.length;Wt++)if(!(q[oe[Wt]]&s)){p(Z[oe[Wt]])&ee&&(q[oe[Wt]]=pt);break}}}}for(var Mt=0;Mt<oe.length;Mt++)if(q[oe[Mt]]&a){for(var Or=Mt,cn=Mt,Ir=Ft,or=Mt-1;or>=0;or--)if(q[oe[or]]&s)Or=or;else{Ir=q[oe[or]]&Lt?T:E;break}for(var Un=$n,pr=Mt+1;pr<oe.length;pr++)if(q[oe[pr]]&(a|s))cn=pr;else{Un=q[oe[pr]]&Lt?T:E;break}for(var Xr=Or;Xr<=cn;Xr++)q[oe[Xr]]=Ir===Un?Ir:yt(oe[Xr]);Mt=cn}}}for(var st=ae.start;st<=ae.end;st++){var vi=ce[st],Rr=q[st];if(vi&1?Rr&(E|D|J)&&ce[st]++:Rr&T?ce[st]++:Rr&(J|D)&&(ce[st]+=2),Rr&s&&(ce[st]=st===0?ae.level:ce[st-1]),st===ae.end||p(Z[st])&(A|L))for(var Br=st;Br>=0&&p(Z[Br])&l;Br--)ce[Br]=ae.level}}return{levels:ce,paragraphs:Oe};function Fn(ot,lt){for(var gt=ot;gt<Z.length;gt++){var vr=q[gt];if(vr&(T|H))return 1;if(vr&(L|E)||lt&&vr===Y)return 0;if(vr&r){var gi=mi(gt);gt=gi===-1?Z.length:gi}}return 0}function mi(ot){for(var lt=1,gt=ot+1;gt<Z.length;gt++){var vr=q[gt];if(vr&L)break;if(vr&Y){if(--lt===0)return gt}else vr&r&&lt++}return-1}function yt(ot){return ce[ot]&1?T:E}}var ge="14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",fe;function Q(){if(!fe){var Z=_(ge,!0),de=Z.map;Z.reverseMap.forEach(function(pe,q){de.set(q,pe)}),fe=de}}function _e(Z){return Q(),fe.get(Z)||null}function Me(Z,de,pe,q){var Ce=Z.length;pe=Math.max(0,pe==null?0:+pe),q=Math.min(Ce-1,q==null?Ce-1:+q);for(var ie=new Map,le=pe;le<=q;le++)if(de[le]&1){var ce=_e(Z[le]);ce!==null&&ie.set(le,ce)}return ie}function ue(Z,de,pe,q){var Ce=Z.length;pe=Math.max(0,pe==null?0:+pe),q=Math.min(Ce-1,q==null?Ce-1:+q);var ie=[];return de.paragraphs.forEach(function(le){var ce=Math.max(pe,le.start),ye=Math.min(q,le.end);if(ce<ye){for(var Oe=de.levels.slice(ce,ye+1),ae=ye;ae>=ce&&p(Z[ae])&l;ae--)Oe[ae]=le.level;for(var be=le.level,ke=1/0,Be=0;Be<Oe.length;Be++){var Ie=Oe[Be];Ie>be&&(be=Ie),Ie<ke&&(ke=Ie|1)}for(var Re=be;Re>=ke;Re--)for(var ve=0;ve<Oe.length;ve++)if(Oe[ve]>=Re){for(var he=ve;ve+1<Oe.length&&Oe[ve+1]>=Re;)ve++;ve>he&&ie.push([he+pe,ve+pe])}}}),ie}function we(Z,de,pe,q){var Ce=me(Z,de,pe,q),ie=[].concat(Z);return Ce.forEach(function(le,ce){ie[ce]=(de.levels[le]&1?_e(Z[le]):null)||Z[le]}),ie.join("")}function me(Z,de,pe,q){for(var Ce=ue(Z,de,pe,q),ie=[],le=0;le<Z.length;le++)ie[le]=le;return Ce.forEach(function(ce){for(var ye=ce[0],Oe=ce[1],ae=ie.slice(ye,Oe+1),be=ae.length;be--;)ie[Oe-be]=ae[be]}),ie}return i.closingToOpeningBracket=y,i.getBidiCharType=p,i.getBidiCharTypeName=v,i.getCanonicalBracket=k,i.getEmbeddingLevels=re,i.getMirroredCharacter=_e,i.getMirroredCharactersMap=Me,i.getReorderSegments=ue,i.getReorderedIndices=me,i.getReorderedString=we,i.openingToClosingBracket=C,Object.defineProperty(i,"__esModule",{value:!0}),i})({})}var zl=/\bvoid\s+main\s*\(\s*\)\s*{/g;function io(i){const t=/^[ \t]*#include +<([\w\d./]+)>/gm;function u(m,r){let e=Dt[r];return e?io(e):m}return i.replace(t,u)}var Xt=[];for(let i=0;i<256;i++)Xt[i]=(i<16?"0":"")+i.toString(16);function Ff(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,u=Math.random()*4294967295|0,m=Math.random()*4294967295|0;return(Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]+"-"+Xt[t&255]+Xt[t>>8&255]+"-"+Xt[t>>16&15|64]+Xt[t>>24&255]+"-"+Xt[u&63|128]+Xt[u>>8&255]+"-"+Xt[u>>16&255]+Xt[u>>24&255]+Xt[m&255]+Xt[m>>8&255]+Xt[m>>16&255]+Xt[m>>24&255]).toUpperCase()}var Gn=Object.assign||function(){let i=arguments[0];for(let t=1,u=arguments.length;t<u;t++){let m=arguments[t];if(m)for(let r in m)Object.prototype.hasOwnProperty.call(m,r)&&(i[r]=m[r])}return i},Lf=Date.now(),Rs=new WeakMap,Bs=new Map,Of=1e10;function ao(i,t){const u=Nf(t);let m=Rs.get(i);if(m||Rs.set(i,m=Object.create(null)),m[u])return new m[u];const r=`_onBeforeCompile${u}`,e=function(o,h){i.onBeforeCompile.call(this,o,h);const p=this.customProgramCacheKey()+"|"+o.vertexShader+"|"+o.fragmentShader;let v=Bs[p];if(!v){const g=If(this,o,t,u);v=Bs[p]=g}o.vertexShader=v.vertexShader,o.fragmentShader=v.fragmentShader,Gn(o.uniforms,this.uniforms),t.timeUniform&&(o.uniforms[t.timeUniform]={get value(){return Date.now()-Lf}}),this[r]&&this[r](o)},a=function(){return s(t.chained?i:i.clone())},s=function(o){const h=Object.create(o,l);return Object.defineProperty(h,"baseMaterial",{value:i}),Object.defineProperty(h,"id",{value:Of++}),h.uuid=Ff(),h.uniforms=Gn({},o.uniforms,t.uniforms),h.defines=Gn({},o.defines,t.defines),h.defines[`TROIKA_DERIVED_MATERIAL_${u}`]="",h.extensions=Gn({},o.extensions,t.extensions),h._listeners=void 0,h},l={constructor:{value:a},isDerivedMaterial:{value:!0},type:{get:()=>i.type,set:o=>{i.type=o}},isDerivedFrom:{writable:!0,configurable:!0,value:function(o){const h=this.baseMaterial;return o===h||h.isDerivedMaterial&&h.isDerivedFrom(o)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return i.customProgramCacheKey()+"|"+u}},onBeforeCompile:{get(){return e},set(o){this[r]=o}},copy:{writable:!0,configurable:!0,value:function(o){return i.copy.call(this,o),!i.isShaderMaterial&&!i.isDerivedMaterial&&(Gn(this.extensions,o.extensions),Gn(this.defines,o.defines),Gn(this.uniforms,la.clone(o.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){const o=new i.constructor;return s(o).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let o=this._depthMaterial;return o||(o=this._depthMaterial=ao(i.isDerivedMaterial?i.getDepthMaterial():new hi({depthPacking:Ri}),t),o.defines.IS_DEPTH_MATERIAL="",o.uniforms=this.uniforms),o}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let o=this._distanceMaterial;return o||(o=this._distanceMaterial=ao(i.isDerivedMaterial?i.getDistanceMaterial():new Bi,t),o.defines.IS_DISTANCE_MATERIAL="",o.uniforms=this.uniforms),o}},dispose:{writable:!0,configurable:!0,value(){const{_depthMaterial:o,_distanceMaterial:h}=this;o&&o.dispose(),h&&h.dispose(),i.dispose.call(this)}}};return m[u]=a,new a}function If(i,{vertexShader:t,fragmentShader:u},m,r){let{vertexDefs:e,vertexMainIntro:a,vertexMainOutro:s,vertexTransform:l,fragmentDefs:o,fragmentMainIntro:h,fragmentMainOutro:p,fragmentColorTransform:v,customRewriter:g,timeUniform:_}=m;if(e=e||"",a=a||"",s=s||"",o=o||"",h=h||"",p=p||"",(l||g)&&(t=io(t)),(v||g)&&(u=u.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),u=io(u)),g){let b=g({vertexShader:t,fragmentShader:u});t=b.vertexShader,u=b.fragmentShader}if(v){let b=[];u=u.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,w=>(b.push(w),"")),p=`${v}
${b.join(`
`)}
${p}`}if(_){const b=`
uniform float ${_};
`;e=b+e,o=b+o}return l&&(t=`vec3 troika_position_${r};
vec3 troika_normal_${r};
vec2 troika_uv_${r};
${t}
`,e=`${e}
void troikaVertexTransform${r}(inout vec3 position, inout vec3 normal, inout vec2 uv) {
  ${l}
}
`,a=`
troika_position_${r} = vec3(position);
troika_normal_${r} = vec3(normal);
troika_uv_${r} = vec2(uv);
troikaVertexTransform${r}(troika_position_${r}, troika_normal_${r}, troika_uv_${r});
${a}
`,t=t.replace(/\b(position|normal|uv)\b/g,(b,w,x,P)=>/\battribute\s+vec[23]\s+$/.test(P.substr(0,x))?w:`troika_${w}_${r}`),i.map&&i.map.channel>0||(t=t.replace(/\bMAP_UV\b/g,`troika_uv_${r}`))),t=Ns(t,r,e,a,s),u=Ns(u,r,o,h,p),{vertexShader:t,fragmentShader:u}}function Ns(i,t,u,m,r){return(m||r||u)&&(i=i.replace(zl,`
${u}
void troikaOrigMain${t}() {`),i+=`
void main() {
  ${m}
  troikaOrigMain${t}();
  ${r}
}`),i}function Rf(i,t){return i==="uniforms"?void 0:typeof t=="function"?t.toString():t}var Bf=0,Vs=new Map;function Nf(i){const t=JSON.stringify(i,Rf);let u=Vs.get(t);return u==null&&Vs.set(t,u=++Bf),u}function Vf(){return typeof window>"u"&&(self.window=self),(function(i){var t={parse:function(r){var e=t._bin,a=new Uint8Array(r);if(e.readASCII(a,0,4)=="ttcf"){var s=4;e.readUshort(a,s),s+=2,e.readUshort(a,s),s+=2;var l=e.readUint(a,s);s+=4;for(var o=[],h=0;h<l;h++){var p=e.readUint(a,s);s+=4,o.push(t._readFont(a,p))}return o}return[t._readFont(a,0)]},_readFont:function(r,e){var a=t._bin,s=e;a.readFixed(r,e),e+=4;var l=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2;for(var o=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],h={_data:r,_offset:s},p={},v=0;v<l;v++){var g=a.readASCII(r,e,4);e+=4,a.readUint(r,e),e+=4;var _=a.readUint(r,e);e+=4;var b=a.readUint(r,e);e+=4,p[g]={offset:_,length:b}}for(v=0;v<o.length;v++){var w=o[v];p[w]&&(h[w.trim()]=t[w.trim()].parse(r,p[w].offset,p[w].length,h))}return h},_tabOffset:function(r,e,a){for(var s=t._bin,l=s.readUshort(r,a+4),o=a+12,h=0;h<l;h++){var p=s.readASCII(r,o,4);o+=4,s.readUint(r,o),o+=4;var v=s.readUint(r,o);if(o+=4,s.readUint(r,o),o+=4,p==e)return v}return 0}};t._bin={readFixed:function(r,e){return(r[e]<<8|r[e+1])+(r[e+2]<<8|r[e+3])/65540},readF2dot14:function(r,e){return t._bin.readShort(r,e)/16384},readInt:function(r,e){return t._bin._view(r).getInt32(e)},readInt8:function(r,e){return t._bin._view(r).getInt8(e)},readShort:function(r,e){return t._bin._view(r).getInt16(e)},readUshort:function(r,e){return t._bin._view(r).getUint16(e)},readUshorts:function(r,e,a){for(var s=[],l=0;l<a;l++)s.push(t._bin.readUshort(r,e+2*l));return s},readUint:function(r,e){return t._bin._view(r).getUint32(e)},readUint64:function(r,e){return 4294967296*t._bin.readUint(r,e)+t._bin.readUint(r,e+4)},readASCII:function(r,e,a){for(var s="",l=0;l<a;l++)s+=String.fromCharCode(r[e+l]);return s},readUnicode:function(r,e,a){for(var s="",l=0;l<a;l++){var o=r[e++]<<8|r[e++];s+=String.fromCharCode(o)}return s},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(r,e,a){var s=t._bin._tdec;return s&&e==0&&a==r.length?s.decode(r):t._bin.readASCII(r,e,a)},readBytes:function(r,e,a){for(var s=[],l=0;l<a;l++)s.push(r[e+l]);return s},readASCIIArray:function(r,e,a){for(var s=[],l=0;l<a;l++)s.push(String.fromCharCode(r[e+l]));return s},_view:function(r){return r._dataView||(r._dataView=r.buffer?new DataView(r.buffer,r.byteOffset,r.byteLength):new DataView(new Uint8Array(r).buffer))}},t._lctf={},t._lctf.parse=function(r,e,a,s,l){var o=t._bin,h={},p=e;o.readFixed(r,e),e+=4;var v=o.readUshort(r,e);e+=2;var g=o.readUshort(r,e);e+=2;var _=o.readUshort(r,e);return e+=2,h.scriptList=t._lctf.readScriptList(r,p+v),h.featureList=t._lctf.readFeatureList(r,p+g),h.lookupList=t._lctf.readLookupList(r,p+_,l),h},t._lctf.readLookupList=function(r,e,a){var s=t._bin,l=e,o=[],h=s.readUshort(r,e);e+=2;for(var p=0;p<h;p++){var v=s.readUshort(r,e);e+=2;var g=t._lctf.readLookupTable(r,l+v,a);o.push(g)}return o},t._lctf.readLookupTable=function(r,e,a){var s=t._bin,l=e,o={tabs:[]};o.ltype=s.readUshort(r,e),e+=2,o.flag=s.readUshort(r,e),e+=2;var h=s.readUshort(r,e);e+=2;for(var p=o.ltype,v=0;v<h;v++){var g=s.readUshort(r,e);e+=2;var _=a(r,p,l+g,o);o.tabs.push(_)}return o},t._lctf.numOfOnes=function(r){for(var e=0,a=0;a<32;a++)(r>>>a&1)!=0&&e++;return e},t._lctf.readClassDef=function(r,e){var a=t._bin,s=[],l=a.readUshort(r,e);if(e+=2,l==1){var o=a.readUshort(r,e);e+=2;var h=a.readUshort(r,e);e+=2;for(var p=0;p<h;p++)s.push(o+p),s.push(o+p),s.push(a.readUshort(r,e)),e+=2}if(l==2){var v=a.readUshort(r,e);for(e+=2,p=0;p<v;p++)s.push(a.readUshort(r,e)),e+=2,s.push(a.readUshort(r,e)),e+=2,s.push(a.readUshort(r,e)),e+=2}return s},t._lctf.getInterval=function(r,e){for(var a=0;a<r.length;a+=3){var s=r[a],l=r[a+1];if(r[a+2],s<=e&&e<=l)return a}return-1},t._lctf.readCoverage=function(r,e){var a=t._bin,s={};s.fmt=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);return e+=2,s.fmt==1&&(s.tab=a.readUshorts(r,e,l)),s.fmt==2&&(s.tab=a.readUshorts(r,e,3*l)),s},t._lctf.coverageIndex=function(r,e){var a=r.tab;if(r.fmt==1)return a.indexOf(e);if(r.fmt==2){var s=t._lctf.getInterval(a,e);if(s!=-1)return a[s+2]+(e-a[s])}return-1},t._lctf.readFeatureList=function(r,e){var a=t._bin,s=e,l=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readASCII(r,e,4);e+=4;var v=a.readUshort(r,e);e+=2;var g=t._lctf.readFeatureTable(r,s+v);g.tag=p.trim(),l.push(g)}return l},t._lctf.readFeatureTable=function(r,e){var a=t._bin,s=e,l={},o=a.readUshort(r,e);e+=2,o>0&&(l.featureParams=s+o);var h=a.readUshort(r,e);e+=2,l.tab=[];for(var p=0;p<h;p++)l.tab.push(a.readUshort(r,e+2*p));return l},t._lctf.readScriptList=function(r,e){var a=t._bin,s=e,l={},o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readASCII(r,e,4);e+=4;var v=a.readUshort(r,e);e+=2,l[p.trim()]=t._lctf.readScriptTable(r,s+v)}return l},t._lctf.readScriptTable=function(r,e){var a=t._bin,s=e,l={},o=a.readUshort(r,e);e+=2,o>0&&(l.default=t._lctf.readLangSysTable(r,s+o));var h=a.readUshort(r,e);e+=2;for(var p=0;p<h;p++){var v=a.readASCII(r,e,4);e+=4;var g=a.readUshort(r,e);e+=2,l[v.trim()]=t._lctf.readLangSysTable(r,s+g)}return l},t._lctf.readLangSysTable=function(r,e){var a=t._bin,s={};a.readUshort(r,e),e+=2,s.reqFeature=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);return e+=2,s.features=a.readUshorts(r,e,l),s},t.CFF={},t.CFF.parse=function(r,e,a){var s=t._bin;(r=new Uint8Array(r.buffer,e,a))[e=0],r[++e],r[++e],r[++e],e++;var l=[];e=t.CFF.readIndex(r,e,l);for(var o=[],h=0;h<l.length-1;h++)o.push(s.readASCII(r,e+l[h],l[h+1]-l[h]));e+=l[l.length-1];var p=[];e=t.CFF.readIndex(r,e,p);var v=[];for(h=0;h<p.length-1;h++)v.push(t.CFF.readDict(r,e+p[h],e+p[h+1]));e+=p[p.length-1];var g=v[0],_=[];e=t.CFF.readIndex(r,e,_);var b=[];for(h=0;h<_.length-1;h++)b.push(s.readASCII(r,e+_[h],_[h+1]-_[h]));if(e+=_[_.length-1],t.CFF.readSubrs(r,e,g),g.CharStrings){e=g.CharStrings,_=[],e=t.CFF.readIndex(r,e,_);var w=[];for(h=0;h<_.length-1;h++)w.push(s.readBytes(r,e+_[h],_[h+1]-_[h]));g.CharStrings=w}if(g.ROS){e=g.FDArray;var x=[];for(e=t.CFF.readIndex(r,e,x),g.FDArray=[],h=0;h<x.length-1;h++){var P=t.CFF.readDict(r,e+x[h],e+x[h+1]);t.CFF._readFDict(r,P,b),g.FDArray.push(P)}e+=x[x.length-1],e=g.FDSelect,g.FDSelect=[];var C=r[e];if(e++,C!=3)throw C;var y=s.readUshort(r,e);for(e+=2,h=0;h<y+1;h++)g.FDSelect.push(s.readUshort(r,e),r[e+2]),e+=3}return g.Encoding&&(g.Encoding=t.CFF.readEncoding(r,g.Encoding,g.CharStrings.length)),g.charset&&(g.charset=t.CFF.readCharset(r,g.charset,g.CharStrings.length)),t.CFF._readFDict(r,g,b),g},t.CFF._readFDict=function(r,e,a){var s;for(var l in e.Private&&(s=e.Private[1],e.Private=t.CFF.readDict(r,s,s+e.Private[0]),e.Private.Subrs&&t.CFF.readSubrs(r,s+e.Private.Subrs,e.Private)),e)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(l)!=-1&&(e[l]=a[e[l]-426+35])},t.CFF.readSubrs=function(r,e,a){var s=t._bin,l=[];e=t.CFF.readIndex(r,e,l);var o,h=l.length;o=h<1240?107:h<33900?1131:32768,a.Bias=o,a.Subrs=[];for(var p=0;p<l.length-1;p++)a.Subrs.push(s.readBytes(r,e+l[p],l[p+1]-l[p]))},t.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],t.CFF.glyphByUnicode=function(r,e){for(var a=0;a<r.charset.length;a++)if(r.charset[a]==e)return a;return-1},t.CFF.glyphBySE=function(r,e){return e<0||e>255?-1:t.CFF.glyphByUnicode(r,t.CFF.tableSE[e])},t.CFF.readEncoding=function(r,e,a){t._bin;var s=[".notdef"],l=r[e];if(e++,l!=0)throw"error: unknown encoding format: "+l;var o=r[e];e++;for(var h=0;h<o;h++)s.push(r[e+h]);return s},t.CFF.readCharset=function(r,e,a){var s=t._bin,l=[".notdef"],o=r[e];if(e++,o==0)for(var h=0;h<a;h++){var p=s.readUshort(r,e);e+=2,l.push(p)}else{if(o!=1&&o!=2)throw"error: format: "+o;for(;l.length<a;){p=s.readUshort(r,e),e+=2;var v=0;for(o==1?(v=r[e],e++):(v=s.readUshort(r,e),e+=2),h=0;h<=v;h++)l.push(p),p++}}return l},t.CFF.readIndex=function(r,e,a){var s=t._bin,l=s.readUshort(r,e)+1,o=r[e+=2];if(e++,o==1)for(var h=0;h<l;h++)a.push(r[e+h]);else if(o==2)for(h=0;h<l;h++)a.push(s.readUshort(r,e+2*h));else if(o==3)for(h=0;h<l;h++)a.push(16777215&s.readUint(r,e+3*h-1));else if(l!=1)throw"unsupported offset size: "+o+", count: "+l;return(e+=l*o)-1},t.CFF.getCharString=function(r,e,a){var s=t._bin,l=r[e],o=r[e+1];r[e+2],r[e+3],r[e+4];var h=1,p=null,v=null;l<=20&&(p=l,h=1),l==12&&(p=100*l+o,h=2),21<=l&&l<=27&&(p=l,h=1),l==28&&(v=s.readShort(r,e+1),h=3),29<=l&&l<=31&&(p=l,h=1),32<=l&&l<=246&&(v=l-139,h=1),247<=l&&l<=250&&(v=256*(l-247)+o+108,h=2),251<=l&&l<=254&&(v=256*-(l-251)-o-108,h=2),l==255&&(v=s.readInt(r,e+1)/65535,h=5),a.val=v??"o"+p,a.size=h},t.CFF.readCharString=function(r,e,a){for(var s=e+a,l=t._bin,o=[];e<s;){var h=r[e],p=r[e+1];r[e+2],r[e+3],r[e+4];var v=1,g=null,_=null;h<=20&&(g=h,v=1),h==12&&(g=100*h+p,v=2),h!=19&&h!=20||(g=h,v=2),21<=h&&h<=27&&(g=h,v=1),h==28&&(_=l.readShort(r,e+1),v=3),29<=h&&h<=31&&(g=h,v=1),32<=h&&h<=246&&(_=h-139,v=1),247<=h&&h<=250&&(_=256*(h-247)+p+108,v=2),251<=h&&h<=254&&(_=256*-(h-251)-p-108,v=2),h==255&&(_=l.readInt(r,e+1)/65535,v=5),o.push(_??"o"+g),e+=v}return o},t.CFF.readDict=function(r,e,a){for(var s=t._bin,l={},o=[];e<a;){var h=r[e],p=r[e+1];r[e+2],r[e+3],r[e+4];var v=1,g=null,_=null;if(h==28&&(_=s.readShort(r,e+1),v=3),h==29&&(_=s.readInt(r,e+1),v=5),32<=h&&h<=246&&(_=h-139,v=1),247<=h&&h<=250&&(_=256*(h-247)+p+108,v=2),251<=h&&h<=254&&(_=256*-(h-251)-p-108,v=2),h==255)throw _=s.readInt(r,e+1)/65535,v=5,"unknown number";if(h==30){var b=[];for(v=1;;){var w=r[e+v];v++;var x=w>>4,P=15&w;if(x!=15&&b.push(x),P!=15&&b.push(P),P==15)break}for(var C="",y=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],k=0;k<b.length;k++)C+=y[b[k]];_=parseFloat(C)}h<=21&&(g=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][h],v=1,h==12&&(g=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][p],v=2)),g!=null?(l[g]=o.length==1?o[0]:o,o=[]):o.push(_),e+=v}return l},t.cmap={},t.cmap.parse=function(r,e,a){r=new Uint8Array(r.buffer,e,a),e=0;var s=t._bin,l={};s.readUshort(r,e),e+=2;var o=s.readUshort(r,e);e+=2;var h=[];l.tables=[];for(var p=0;p<o;p++){var v=s.readUshort(r,e);e+=2;var g=s.readUshort(r,e);e+=2;var _=s.readUint(r,e);e+=4;var b="p"+v+"e"+g,w=h.indexOf(_);if(w==-1){var x;w=l.tables.length,h.push(_);var P=s.readUshort(r,_);P==0?x=t.cmap.parse0(r,_):P==4?x=t.cmap.parse4(r,_):P==6?x=t.cmap.parse6(r,_):P==12?x=t.cmap.parse12(r,_):console.debug("unknown format: "+P,v,g,_),l.tables.push(x)}if(l[b]!=null)throw"multiple tables for one platform+encoding";l[b]=w}return l},t.cmap.parse0=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2,s.map=[];for(var o=0;o<l-6;o++)s.map.push(r[e+o]);return s},t.cmap.parse4=function(r,e){var a=t._bin,s=e,l={};l.format=a.readUshort(r,e),e+=2;var o=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2;var h=a.readUshort(r,e);e+=2;var p=h/2;l.searchRange=a.readUshort(r,e),e+=2,l.entrySelector=a.readUshort(r,e),e+=2,l.rangeShift=a.readUshort(r,e),e+=2,l.endCount=a.readUshorts(r,e,p),e+=2*p,e+=2,l.startCount=a.readUshorts(r,e,p),e+=2*p,l.idDelta=[];for(var v=0;v<p;v++)l.idDelta.push(a.readShort(r,e)),e+=2;for(l.idRangeOffset=a.readUshorts(r,e,p),e+=2*p,l.glyphIdArray=[];e<s+o;)l.glyphIdArray.push(a.readUshort(r,e)),e+=2;return l},t.cmap.parse6=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,s.firstCode=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);e+=2,s.glyphIdArray=[];for(var o=0;o<l;o++)s.glyphIdArray.push(a.readUshort(r,e)),e+=2;return s},t.cmap.parse12=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2,e+=2,a.readUint(r,e),e+=4,a.readUint(r,e),e+=4;var l=a.readUint(r,e);e+=4,s.groups=[];for(var o=0;o<l;o++){var h=e+12*o,p=a.readUint(r,h+0),v=a.readUint(r,h+4),g=a.readUint(r,h+8);s.groups.push([p,v,g])}return s},t.glyf={},t.glyf.parse=function(r,e,a,s){for(var l=[],o=0;o<s.maxp.numGlyphs;o++)l.push(null);return l},t.glyf._parseGlyf=function(r,e){var a=t._bin,s=r._data,l=t._tabOffset(s,"glyf",r._offset)+r.loca[e];if(r.loca[e]==r.loca[e+1])return null;var o={};if(o.noc=a.readShort(s,l),l+=2,o.xMin=a.readShort(s,l),l+=2,o.yMin=a.readShort(s,l),l+=2,o.xMax=a.readShort(s,l),l+=2,o.yMax=a.readShort(s,l),l+=2,o.xMin>=o.xMax||o.yMin>=o.yMax)return null;if(o.noc>0){o.endPts=[];for(var h=0;h<o.noc;h++)o.endPts.push(a.readUshort(s,l)),l+=2;var p=a.readUshort(s,l);if(l+=2,s.length-l<p)return null;o.instructions=a.readBytes(s,l,p),l+=p;var v=o.endPts[o.noc-1]+1;for(o.flags=[],h=0;h<v;h++){var g=s[l];if(l++,o.flags.push(g),(8&g)!=0){var _=s[l];l++;for(var b=0;b<_;b++)o.flags.push(g),h++}}for(o.xs=[],h=0;h<v;h++){var w=(2&o.flags[h])!=0,x=(16&o.flags[h])!=0;w?(o.xs.push(x?s[l]:-s[l]),l++):x?o.xs.push(0):(o.xs.push(a.readShort(s,l)),l+=2)}for(o.ys=[],h=0;h<v;h++)w=(4&o.flags[h])!=0,x=(32&o.flags[h])!=0,w?(o.ys.push(x?s[l]:-s[l]),l++):x?o.ys.push(0):(o.ys.push(a.readShort(s,l)),l+=2);var P=0,C=0;for(h=0;h<v;h++)P+=o.xs[h],C+=o.ys[h],o.xs[h]=P,o.ys[h]=C}else{var y;o.parts=[];do{y=a.readUshort(s,l),l+=2;var k={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(o.parts.push(k),k.glyphIndex=a.readUshort(s,l),l+=2,1&y){var E=a.readShort(s,l);l+=2;var T=a.readShort(s,l);l+=2}else E=a.readInt8(s,l),l++,T=a.readInt8(s,l),l++;2&y?(k.m.tx=E,k.m.ty=T):(k.p1=E,k.p2=T),8&y?(k.m.a=k.m.d=a.readF2dot14(s,l),l+=2):64&y?(k.m.a=a.readF2dot14(s,l),l+=2,k.m.d=a.readF2dot14(s,l),l+=2):128&y&&(k.m.a=a.readF2dot14(s,l),l+=2,k.m.b=a.readF2dot14(s,l),l+=2,k.m.c=a.readF2dot14(s,l),l+=2,k.m.d=a.readF2dot14(s,l),l+=2)}while(32&y);if(256&y){var D=a.readUshort(s,l);for(l+=2,o.instr=[],h=0;h<D;h++)o.instr.push(s[l]),l++}}return o},t.GDEF={},t.GDEF.parse=function(r,e,a,s){var l=e;e+=4;var o=t._bin.readUshort(r,e);return{glyphClassDef:o===0?null:t._lctf.readClassDef(r,l+o)}},t.GPOS={},t.GPOS.parse=function(r,e,a,s){return t._lctf.parse(r,e,a,s,t.GPOS.subt)},t.GPOS.subt=function(r,e,a,s){var l=t._bin,o=a,h={};if(h.fmt=l.readUshort(r,a),a+=2,e==1||e==2||e==3||e==7||e==8&&h.fmt<=2){var p=l.readUshort(r,a);a+=2,h.coverage=t._lctf.readCoverage(r,p+o)}if(e==1&&h.fmt==1){var v=l.readUshort(r,a);a+=2,v!=0&&(h.pos=t.GPOS.readValueRecord(r,a,v))}else if(e==2&&h.fmt>=1&&h.fmt<=2){v=l.readUshort(r,a),a+=2;var g=l.readUshort(r,a);a+=2;var _=t._lctf.numOfOnes(v),b=t._lctf.numOfOnes(g);if(h.fmt==1){h.pairsets=[];var w=l.readUshort(r,a);a+=2;for(var x=0;x<w;x++){var P=o+l.readUshort(r,a);a+=2;var C=l.readUshort(r,P);P+=2;for(var y=[],k=0;k<C;k++){var E=l.readUshort(r,P);P+=2,v!=0&&(M=t.GPOS.readValueRecord(r,P,v),P+=2*_),g!=0&&(L=t.GPOS.readValueRecord(r,P,g),P+=2*b),y.push({gid2:E,val1:M,val2:L})}h.pairsets.push(y)}}if(h.fmt==2){var T=l.readUshort(r,a);a+=2;var D=l.readUshort(r,a);a+=2;var O=l.readUshort(r,a);a+=2;var F=l.readUshort(r,a);for(a+=2,h.classDef1=t._lctf.readClassDef(r,o+T),h.classDef2=t._lctf.readClassDef(r,o+D),h.matrix=[],x=0;x<O;x++){var J=[];for(k=0;k<F;k++){var M=null,L=null;v!=0&&(M=t.GPOS.readValueRecord(r,a,v),a+=2*_),g!=0&&(L=t.GPOS.readValueRecord(r,a,g),a+=2*b),J.push({val1:M,val2:L})}h.matrix.push(J)}}}else if(e==4&&h.fmt==1)h.markCoverage=t._lctf.readCoverage(r,l.readUshort(r,a)+o),h.baseCoverage=t._lctf.readCoverage(r,l.readUshort(r,a+2)+o),h.markClassCount=l.readUshort(r,a+4),h.markArray=t.GPOS.readMarkArray(r,l.readUshort(r,a+6)+o),h.baseArray=t.GPOS.readBaseArray(r,l.readUshort(r,a+8)+o,h.markClassCount);else if(e==6&&h.fmt==1)h.mark1Coverage=t._lctf.readCoverage(r,l.readUshort(r,a)+o),h.mark2Coverage=t._lctf.readCoverage(r,l.readUshort(r,a+2)+o),h.markClassCount=l.readUshort(r,a+4),h.mark1Array=t.GPOS.readMarkArray(r,l.readUshort(r,a+6)+o),h.mark2Array=t.GPOS.readBaseArray(r,l.readUshort(r,a+8)+o,h.markClassCount);else{if(e==9&&h.fmt==1){var A=l.readUshort(r,a);a+=2;var B=l.readUint(r,a);if(a+=4,s.ltype==9)s.ltype=A;else if(s.ltype!=A)throw"invalid extension substitution";return t.GPOS.subt(r,s.ltype,o+B)}console.debug("unsupported GPOS table LookupType",e,"format",h.fmt)}return h},t.GPOS.readValueRecord=function(r,e,a){var s=t._bin,l=[];return l.push(1&a?s.readShort(r,e):0),e+=1&a?2:0,l.push(2&a?s.readShort(r,e):0),e+=2&a?2:0,l.push(4&a?s.readShort(r,e):0),e+=4&a?2:0,l.push(8&a?s.readShort(r,e):0),e+=8&a?2:0,l},t.GPOS.readBaseArray=function(r,e,a){var s=t._bin,l=[],o=e,h=s.readUshort(r,e);e+=2;for(var p=0;p<h;p++){for(var v=[],g=0;g<a;g++)v.push(t.GPOS.readAnchorRecord(r,o+s.readUshort(r,e))),e+=2;l.push(v)}return l},t.GPOS.readMarkArray=function(r,e){var a=t._bin,s=[],l=e,o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=t.GPOS.readAnchorRecord(r,a.readUshort(r,e+2)+l);p.markClass=a.readUshort(r,e),s.push(p),e+=4}return s},t.GPOS.readAnchorRecord=function(r,e){var a=t._bin,s={};return s.fmt=a.readUshort(r,e),s.x=a.readShort(r,e+2),s.y=a.readShort(r,e+4),s},t.GSUB={},t.GSUB.parse=function(r,e,a,s){return t._lctf.parse(r,e,a,s,t.GSUB.subt)},t.GSUB.subt=function(r,e,a,s){var l=t._bin,o=a,h={};if(h.fmt=l.readUshort(r,a),a+=2,e!=1&&e!=2&&e!=4&&e!=5&&e!=6)return null;if(e==1||e==2||e==4||e==5&&h.fmt<=2||e==6&&h.fmt<=2){var p=l.readUshort(r,a);a+=2,h.coverage=t._lctf.readCoverage(r,o+p)}if(e==1&&h.fmt>=1&&h.fmt<=2){if(h.fmt==1)h.delta=l.readShort(r,a),a+=2;else if(h.fmt==2){var v=l.readUshort(r,a);a+=2,h.newg=l.readUshorts(r,a,v),a+=2*h.newg.length}}else if(e==2&&h.fmt==1){v=l.readUshort(r,a),a+=2,h.seqs=[];for(var g=0;g<v;g++){var _=l.readUshort(r,a)+o;a+=2;var b=l.readUshort(r,_);h.seqs.push(l.readUshorts(r,_+2,b))}}else if(e==4)for(h.vals=[],v=l.readUshort(r,a),a+=2,g=0;g<v;g++){var w=l.readUshort(r,a);a+=2,h.vals.push(t.GSUB.readLigatureSet(r,o+w))}else if(e==5&&h.fmt==2){if(h.fmt==2){var x=l.readUshort(r,a);a+=2,h.cDef=t._lctf.readClassDef(r,o+x),h.scset=[];var P=l.readUshort(r,a);for(a+=2,g=0;g<P;g++){var C=l.readUshort(r,a);a+=2,h.scset.push(C==0?null:t.GSUB.readSubClassSet(r,o+C))}}}else if(e==6&&h.fmt==3){if(h.fmt==3){for(g=0;g<3;g++){v=l.readUshort(r,a),a+=2;for(var y=[],k=0;k<v;k++)y.push(t._lctf.readCoverage(r,o+l.readUshort(r,a+2*k)));a+=2*v,g==0&&(h.backCvg=y),g==1&&(h.inptCvg=y),g==2&&(h.ahedCvg=y)}v=l.readUshort(r,a),a+=2,h.lookupRec=t.GSUB.readSubstLookupRecords(r,a,v)}}else{if(e==7&&h.fmt==1){var E=l.readUshort(r,a);a+=2;var T=l.readUint(r,a);if(a+=4,s.ltype==9)s.ltype=E;else if(s.ltype!=E)throw"invalid extension substitution";return t.GSUB.subt(r,s.ltype,o+T)}console.debug("unsupported GSUB table LookupType",e,"format",h.fmt)}return h},t.GSUB.readSubClassSet=function(r,e){var a=t._bin.readUshort,s=e,l=[],o=a(r,e);e+=2;for(var h=0;h<o;h++){var p=a(r,e);e+=2,l.push(t.GSUB.readSubClassRule(r,s+p))}return l},t.GSUB.readSubClassRule=function(r,e){var a=t._bin.readUshort,s={},l=a(r,e),o=a(r,e+=2);e+=2,s.input=[];for(var h=0;h<l-1;h++)s.input.push(a(r,e)),e+=2;return s.substLookupRecords=t.GSUB.readSubstLookupRecords(r,e,o),s},t.GSUB.readSubstLookupRecords=function(r,e,a){for(var s=t._bin.readUshort,l=[],o=0;o<a;o++)l.push(s(r,e),s(r,e+2)),e+=4;return l},t.GSUB.readChainSubClassSet=function(r,e){var a=t._bin,s=e,l=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readUshort(r,e);e+=2,l.push(t.GSUB.readChainSubClassRule(r,s+p))}return l},t.GSUB.readChainSubClassRule=function(r,e){for(var a=t._bin,s={},l=["backtrack","input","lookahead"],o=0;o<l.length;o++){var h=a.readUshort(r,e);e+=2,o==1&&h--,s[l[o]]=a.readUshorts(r,e,h),e+=2*s[l[o]].length}return h=a.readUshort(r,e),e+=2,s.subst=a.readUshorts(r,e,2*h),e+=2*s.subst.length,s},t.GSUB.readLigatureSet=function(r,e){var a=t._bin,s=e,l=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readUshort(r,e);e+=2,l.push(t.GSUB.readLigature(r,s+p))}return l},t.GSUB.readLigature=function(r,e){var a=t._bin,s={chain:[]};s.nglyph=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);e+=2;for(var o=0;o<l-1;o++)s.chain.push(a.readUshort(r,e)),e+=2;return s},t.head={},t.head.parse=function(r,e,a){var s=t._bin,l={};return s.readFixed(r,e),e+=4,l.fontRevision=s.readFixed(r,e),e+=4,s.readUint(r,e),e+=4,s.readUint(r,e),e+=4,l.flags=s.readUshort(r,e),e+=2,l.unitsPerEm=s.readUshort(r,e),e+=2,l.created=s.readUint64(r,e),e+=8,l.modified=s.readUint64(r,e),e+=8,l.xMin=s.readShort(r,e),e+=2,l.yMin=s.readShort(r,e),e+=2,l.xMax=s.readShort(r,e),e+=2,l.yMax=s.readShort(r,e),e+=2,l.macStyle=s.readUshort(r,e),e+=2,l.lowestRecPPEM=s.readUshort(r,e),e+=2,l.fontDirectionHint=s.readShort(r,e),e+=2,l.indexToLocFormat=s.readShort(r,e),e+=2,l.glyphDataFormat=s.readShort(r,e),e+=2,l},t.hhea={},t.hhea.parse=function(r,e,a){var s=t._bin,l={};return s.readFixed(r,e),e+=4,l.ascender=s.readShort(r,e),e+=2,l.descender=s.readShort(r,e),e+=2,l.lineGap=s.readShort(r,e),e+=2,l.advanceWidthMax=s.readUshort(r,e),e+=2,l.minLeftSideBearing=s.readShort(r,e),e+=2,l.minRightSideBearing=s.readShort(r,e),e+=2,l.xMaxExtent=s.readShort(r,e),e+=2,l.caretSlopeRise=s.readShort(r,e),e+=2,l.caretSlopeRun=s.readShort(r,e),e+=2,l.caretOffset=s.readShort(r,e),e+=2,e+=8,l.metricDataFormat=s.readShort(r,e),e+=2,l.numberOfHMetrics=s.readUshort(r,e),e+=2,l},t.hmtx={},t.hmtx.parse=function(r,e,a,s){for(var l=t._bin,o={aWidth:[],lsBearing:[]},h=0,p=0,v=0;v<s.maxp.numGlyphs;v++)v<s.hhea.numberOfHMetrics&&(h=l.readUshort(r,e),e+=2,p=l.readShort(r,e),e+=2),o.aWidth.push(h),o.lsBearing.push(p);return o},t.kern={},t.kern.parse=function(r,e,a,s){var l=t._bin,o=l.readUshort(r,e);if(e+=2,o==1)return t.kern.parseV1(r,e-2,a,s);var h=l.readUshort(r,e);e+=2;for(var p={glyph1:[],rval:[]},v=0;v<h;v++){e+=2,a=l.readUshort(r,e),e+=2;var g=l.readUshort(r,e);e+=2;var _=g>>>8;if((_&=15)!=0)throw"unknown kern table format: "+_;e=t.kern.readFormat0(r,e,p)}return p},t.kern.parseV1=function(r,e,a,s){var l=t._bin;l.readFixed(r,e),e+=4;var o=l.readUint(r,e);e+=4;for(var h={glyph1:[],rval:[]},p=0;p<o;p++){l.readUint(r,e),e+=4;var v=l.readUshort(r,e);e+=2,l.readUshort(r,e),e+=2;var g=v>>>8;if((g&=15)!=0)throw"unknown kern table format: "+g;e=t.kern.readFormat0(r,e,h)}return h},t.kern.readFormat0=function(r,e,a){var s=t._bin,l=-1,o=s.readUshort(r,e);e+=2,s.readUshort(r,e),e+=2,s.readUshort(r,e),e+=2,s.readUshort(r,e),e+=2;for(var h=0;h<o;h++){var p=s.readUshort(r,e);e+=2;var v=s.readUshort(r,e);e+=2;var g=s.readShort(r,e);e+=2,p!=l&&(a.glyph1.push(p),a.rval.push({glyph2:[],vals:[]}));var _=a.rval[a.rval.length-1];_.glyph2.push(v),_.vals.push(g),l=p}return e},t.loca={},t.loca.parse=function(r,e,a,s){var l=t._bin,o=[],h=s.head.indexToLocFormat,p=s.maxp.numGlyphs+1;if(h==0)for(var v=0;v<p;v++)o.push(l.readUshort(r,e+(v<<1))<<1);if(h==1)for(v=0;v<p;v++)o.push(l.readUint(r,e+(v<<2)));return o},t.maxp={},t.maxp.parse=function(r,e,a){var s=t._bin,l={},o=s.readUint(r,e);return e+=4,l.numGlyphs=s.readUshort(r,e),e+=2,o==65536&&(l.maxPoints=s.readUshort(r,e),e+=2,l.maxContours=s.readUshort(r,e),e+=2,l.maxCompositePoints=s.readUshort(r,e),e+=2,l.maxCompositeContours=s.readUshort(r,e),e+=2,l.maxZones=s.readUshort(r,e),e+=2,l.maxTwilightPoints=s.readUshort(r,e),e+=2,l.maxStorage=s.readUshort(r,e),e+=2,l.maxFunctionDefs=s.readUshort(r,e),e+=2,l.maxInstructionDefs=s.readUshort(r,e),e+=2,l.maxStackElements=s.readUshort(r,e),e+=2,l.maxSizeOfInstructions=s.readUshort(r,e),e+=2,l.maxComponentElements=s.readUshort(r,e),e+=2,l.maxComponentDepth=s.readUshort(r,e),e+=2),l},t.name={},t.name.parse=function(r,e,a){var s=t._bin,l={};s.readUshort(r,e),e+=2;var o=s.readUshort(r,e);e+=2,s.readUshort(r,e);for(var h,p=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],v=e+=2,g=0;g<o;g++){var _=s.readUshort(r,e);e+=2;var b=s.readUshort(r,e);e+=2;var w=s.readUshort(r,e);e+=2;var x=s.readUshort(r,e);e+=2;var P=s.readUshort(r,e);e+=2;var C=s.readUshort(r,e);e+=2;var y,k=p[x],E=v+12*o+C;if(_==0)y=s.readUnicode(r,E,P/2);else if(_==3&&b==0)y=s.readUnicode(r,E,P/2);else if(b==0)y=s.readASCII(r,E,P);else if(b==1)y=s.readUnicode(r,E,P/2);else if(b==3)y=s.readUnicode(r,E,P/2);else{if(_!=1)throw"unknown encoding "+b+", platformID: "+_;y=s.readASCII(r,E,P),console.debug("reading unknown MAC encoding "+b+" as ASCII")}var T="p"+_+","+w.toString(16);l[T]??(l[T]={}),l[T][k!==void 0?k:x]=y,l[T]._lang=w}for(var D in l)if(l[D].postScriptName!=null&&l[D]._lang==1033)return l[D];for(var D in l)if(l[D].postScriptName!=null&&l[D]._lang==0)return l[D];for(var D in l)if(l[D].postScriptName!=null&&l[D]._lang==3084)return l[D];for(var D in l)if(l[D].postScriptName!=null)return l[D];for(var D in l){h=D;break}return console.debug("returning name table with languageID "+l[h]._lang),l[h]},t["OS/2"]={},t["OS/2"].parse=function(r,e,a){var s=t._bin.readUshort(r,e);e+=2;var l={};if(s==0)t["OS/2"].version0(r,e,l);else if(s==1)t["OS/2"].version1(r,e,l);else if(s==2||s==3||s==4)t["OS/2"].version2(r,e,l);else{if(s!=5)throw"unknown OS/2 table version: "+s;t["OS/2"].version5(r,e,l)}return l},t["OS/2"].version0=function(r,e,a){var s=t._bin;return a.xAvgCharWidth=s.readShort(r,e),e+=2,a.usWeightClass=s.readUshort(r,e),e+=2,a.usWidthClass=s.readUshort(r,e),e+=2,a.fsType=s.readUshort(r,e),e+=2,a.ySubscriptXSize=s.readShort(r,e),e+=2,a.ySubscriptYSize=s.readShort(r,e),e+=2,a.ySubscriptXOffset=s.readShort(r,e),e+=2,a.ySubscriptYOffset=s.readShort(r,e),e+=2,a.ySuperscriptXSize=s.readShort(r,e),e+=2,a.ySuperscriptYSize=s.readShort(r,e),e+=2,a.ySuperscriptXOffset=s.readShort(r,e),e+=2,a.ySuperscriptYOffset=s.readShort(r,e),e+=2,a.yStrikeoutSize=s.readShort(r,e),e+=2,a.yStrikeoutPosition=s.readShort(r,e),e+=2,a.sFamilyClass=s.readShort(r,e),e+=2,a.panose=s.readBytes(r,e,10),e+=10,a.ulUnicodeRange1=s.readUint(r,e),e+=4,a.ulUnicodeRange2=s.readUint(r,e),e+=4,a.ulUnicodeRange3=s.readUint(r,e),e+=4,a.ulUnicodeRange4=s.readUint(r,e),e+=4,a.achVendID=[s.readInt8(r,e),s.readInt8(r,e+1),s.readInt8(r,e+2),s.readInt8(r,e+3)],e+=4,a.fsSelection=s.readUshort(r,e),e+=2,a.usFirstCharIndex=s.readUshort(r,e),e+=2,a.usLastCharIndex=s.readUshort(r,e),e+=2,a.sTypoAscender=s.readShort(r,e),e+=2,a.sTypoDescender=s.readShort(r,e),e+=2,a.sTypoLineGap=s.readShort(r,e),e+=2,a.usWinAscent=s.readUshort(r,e),e+=2,a.usWinDescent=s.readUshort(r,e),e+=2},t["OS/2"].version1=function(r,e,a){var s=t._bin;return e=t["OS/2"].version0(r,e,a),a.ulCodePageRange1=s.readUint(r,e),e+=4,a.ulCodePageRange2=s.readUint(r,e),e+=4},t["OS/2"].version2=function(r,e,a){var s=t._bin;return e=t["OS/2"].version1(r,e,a),a.sxHeight=s.readShort(r,e),e+=2,a.sCapHeight=s.readShort(r,e),e+=2,a.usDefault=s.readUshort(r,e),e+=2,a.usBreak=s.readUshort(r,e),e+=2,a.usMaxContext=s.readUshort(r,e),e+=2},t["OS/2"].version5=function(r,e,a){var s=t._bin;return e=t["OS/2"].version2(r,e,a),a.usLowerOpticalPointSize=s.readUshort(r,e),e+=2,a.usUpperOpticalPointSize=s.readUshort(r,e),e+=2},t.post={},t.post.parse=function(r,e,a){var s=t._bin,l={};return l.version=s.readFixed(r,e),e+=4,l.italicAngle=s.readFixed(r,e),e+=4,l.underlinePosition=s.readShort(r,e),e+=2,l.underlineThickness=s.readShort(r,e),e+=2,l},t??={},t.U??(t.U={}),t.U.codeToGlyph=function(r,e){var a=r.cmap,s=-1;if(a.p0e4!=null?s=a.p0e4:a.p3e1!=null?s=a.p3e1:a.p1e0!=null?s=a.p1e0:a.p0e3!=null&&(s=a.p0e3),s==-1)throw"no familiar platform and encoding!";var l=a.tables[s];if(l.format==0)return e>=l.map.length?0:l.map[e];if(l.format==4){for(var o=-1,h=0;h<l.endCount.length;h++)if(e<=l.endCount[h]){o=h;break}return o==-1||l.startCount[o]>e?0:65535&(l.idRangeOffset[o]!=0?l.glyphIdArray[e-l.startCount[o]+(l.idRangeOffset[o]>>1)-(l.idRangeOffset.length-o)]:e+l.idDelta[o])}if(l.format==12){if(e>l.groups[l.groups.length-1][1])return 0;for(h=0;h<l.groups.length;h++){var p=l.groups[h];if(p[0]<=e&&e<=p[1])return p[2]+(e-p[0])}return 0}throw"unknown cmap table format "+l.format},t.U.glyphToPath=function(r,e){var a={cmds:[],crds:[]};if(r.SVG&&r.SVG.entries[e]){var s=r.SVG.entries[e];return s==null?a:(typeof s=="string"&&(s=t.SVG.toPath(s),r.SVG.entries[e]=s),s)}if(r.CFF){var l={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:r.CFF.Private?r.CFF.Private.defaultWidthX:0,open:!1},o=r.CFF,h=r.CFF.Private;if(o.ROS){for(var p=0;o.FDSelect[p+2]<=e;)p+=2;h=o.FDArray[o.FDSelect[p+1]].Private}t.U._drawCFF(r.CFF.CharStrings[e],l,o,h,a)}else r.glyf&&t.U._drawGlyf(e,r,a);return a},t.U._drawGlyf=function(r,e,a){var s=e.glyf[r];s??=e.glyf[r]=t.glyf._parseGlyf(e,r),s!=null&&(s.noc>-1?t.U._simpleGlyph(s,a):t.U._compoGlyph(s,e,a))},t.U._simpleGlyph=function(r,e){for(var a=0;a<r.noc;a++){for(var s=a==0?0:r.endPts[a-1]+1,l=r.endPts[a],o=s;o<=l;o++){var h=o==s?l:o-1,p=o==l?s:o+1,v=1&r.flags[o],g=1&r.flags[h],_=1&r.flags[p],b=r.xs[o],w=r.ys[o];if(o==s)if(v){if(!g){t.U.P.moveTo(e,b,w);continue}t.U.P.moveTo(e,r.xs[h],r.ys[h])}else g?t.U.P.moveTo(e,r.xs[h],r.ys[h]):t.U.P.moveTo(e,(r.xs[h]+b)/2,(r.ys[h]+w)/2);v?g&&t.U.P.lineTo(e,b,w):_?t.U.P.qcurveTo(e,b,w,r.xs[p],r.ys[p]):t.U.P.qcurveTo(e,b,w,(b+r.xs[p])/2,(w+r.ys[p])/2)}t.U.P.closePath(e)}},t.U._compoGlyph=function(r,e,a){for(var s=0;s<r.parts.length;s++){var l={cmds:[],crds:[]},o=r.parts[s];t.U._drawGlyf(o.glyphIndex,e,l);for(var h=o.m,p=0;p<l.crds.length;p+=2){var v=l.crds[p],g=l.crds[p+1];a.crds.push(v*h.a+g*h.b+h.tx),a.crds.push(v*h.c+g*h.d+h.ty)}for(p=0;p<l.cmds.length;p++)a.cmds.push(l.cmds[p])}},t.U._getGlyphClass=function(r,e){var a=t._lctf.getInterval(e,r);return a==-1?0:e[a+2]},t.U._applySubs=function(r,e,a,s){for(var l=r.length-e-1,o=0;o<a.tabs.length;o++)if(a.tabs[o]!=null){var h,p=a.tabs[o];if(!p.coverage||(h=t._lctf.coverageIndex(p.coverage,r[e]))!=-1){if(a.ltype==1)r[e],p.fmt==1?r[e]=r[e]+p.delta:r[e]=p.newg[h];else if(a.ltype==4)for(var v=p.vals[h],g=0;g<v.length;g++){var _=v[g],b=_.chain.length;if(!(b>l)){for(var w=!0,x=0,P=0;P<b;P++){for(;r[e+x+(1+P)]==-1;)x++;_.chain[P]!=r[e+x+(1+P)]&&(w=!1)}if(w){for(r[e]=_.nglyph,P=0;P<b+x;P++)r[e+P+1]=-1;break}}}else if(a.ltype==5&&p.fmt==2)for(var C=t._lctf.getInterval(p.cDef,r[e]),y=p.cDef[C+2],k=p.scset[y],E=0;E<k.length;E++){var T=k[E],D=T.input;if(!(D.length>l)){for(w=!0,P=0;P<D.length;P++){var O=t._lctf.getInterval(p.cDef,r[e+1+P]);if(C==-1&&p.cDef[O+2]!=D[P]){w=!1;break}}if(w){var F=T.substLookupRecords;for(g=0;g<F.length;g+=2)F[g],F[g+1]}}}else if(a.ltype==6&&p.fmt==3){if(!t.U._glsCovered(r,p.backCvg,e-p.backCvg.length)||!t.U._glsCovered(r,p.inptCvg,e)||!t.U._glsCovered(r,p.ahedCvg,e+p.inptCvg.length))continue;var J=p.lookupRec;for(E=0;E<J.length;E+=2){C=J[E];var M=s[J[E+1]];t.U._applySubs(r,e+C,M,s)}}}}},t.U._glsCovered=function(r,e,a){for(var s=0;s<e.length;s++)if(t._lctf.coverageIndex(e[s],r[a+s])==-1)return!1;return!0},t.U.glyphsToPath=function(r,e,a){for(var s={cmds:[],crds:[]},l=0,o=0;o<e.length;o++){var h=e[o];if(h!=-1){for(var p=o<e.length-1&&e[o+1]!=-1?e[o+1]:0,v=t.U.glyphToPath(r,h),g=0;g<v.crds.length;g+=2)s.crds.push(v.crds[g]+l),s.crds.push(v.crds[g+1]);for(a&&s.cmds.push(a),g=0;g<v.cmds.length;g++)s.cmds.push(v.cmds[g]);a&&s.cmds.push("X"),l+=r.hmtx.aWidth[h],o<e.length-1&&(l+=t.U.getPairAdjustment(r,h,p))}}return s},t.U.P={},t.U.P.moveTo=function(r,e,a){r.cmds.push("M"),r.crds.push(e,a)},t.U.P.lineTo=function(r,e,a){r.cmds.push("L"),r.crds.push(e,a)},t.U.P.curveTo=function(r,e,a,s,l,o,h){r.cmds.push("C"),r.crds.push(e,a,s,l,o,h)},t.U.P.qcurveTo=function(r,e,a,s,l){r.cmds.push("Q"),r.crds.push(e,a,s,l)},t.U.P.closePath=function(r){r.cmds.push("Z")},t.U._drawCFF=function(r,e,a,s,l){for(var o=e.stack,h=e.nStems,p=e.haveWidth,v=e.width,g=e.open,_=0,b=e.x,w=e.y,x=0,P=0,C=0,y=0,k=0,E=0,T=0,D=0,O=0,F=0,J={val:0,size:0};_<r.length;){t.CFF.getCharString(r,_,J);var M=J.val;if(_+=J.size,M=="o1"||M=="o18")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0;else if(M=="o3"||M=="o23")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0;else if(M=="o4")o.length>1&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),g&&t.U.P.closePath(l),w+=o.pop(),t.U.P.moveTo(l,b,w),g=!0;else if(M=="o5")for(;o.length>0;)b+=o.shift(),w+=o.shift(),t.U.P.lineTo(l,b,w);else if(M=="o6"||M=="o7")for(var L=o.length,A=M=="o6",B=0;B<L;B++){var I=o.shift();A?b+=I:w+=I,A=!A,t.U.P.lineTo(l,b,w)}else if(M=="o8"||M=="o24"){L=o.length;for(var ee=0;ee+6<=L;)x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),b=C+o.shift(),w=y+o.shift(),t.U.P.curveTo(l,x,P,C,y,b,w),ee+=6;M=="o24"&&(b+=o.shift(),w+=o.shift(),t.U.P.lineTo(l,b,w))}else{if(M=="o11")break;if(M=="o1234"||M=="o1235"||M=="o1236"||M=="o1237")M=="o1234"&&(P=w,C=(x=b+o.shift())+o.shift(),F=y=P+o.shift(),E=y,D=w,b=(T=(k=(O=C+o.shift())+o.shift())+o.shift())+o.shift(),t.U.P.curveTo(l,x,P,C,y,O,F),t.U.P.curveTo(l,k,E,T,D,b,w)),M=="o1235"&&(x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),O=C+o.shift(),F=y+o.shift(),k=O+o.shift(),E=F+o.shift(),T=k+o.shift(),D=E+o.shift(),b=T+o.shift(),w=D+o.shift(),o.shift(),t.U.P.curveTo(l,x,P,C,y,O,F),t.U.P.curveTo(l,k,E,T,D,b,w)),M=="o1236"&&(x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),F=y=P+o.shift(),E=y,T=(k=(O=C+o.shift())+o.shift())+o.shift(),D=E+o.shift(),b=T+o.shift(),t.U.P.curveTo(l,x,P,C,y,O,F),t.U.P.curveTo(l,k,E,T,D,b,w)),M=="o1237"&&(x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),O=C+o.shift(),F=y+o.shift(),k=O+o.shift(),E=F+o.shift(),T=k+o.shift(),D=E+o.shift(),Math.abs(T-b)>Math.abs(D-w)?b=T+o.shift():w=D+o.shift(),t.U.P.curveTo(l,x,P,C,y,O,F),t.U.P.curveTo(l,k,E,T,D,b,w));else if(M=="o14"){if(o.length>0&&!p&&(v=o.shift()+a.nominalWidthX,p=!0),o.length==4){var H=o.shift(),j=o.shift(),U=o.shift(),R=o.shift(),V=t.CFF.glyphBySE(a,U),N=t.CFF.glyphBySE(a,R);t.U._drawCFF(a.CharStrings[V],e,a,s,l),e.x=H,e.y=j,t.U._drawCFF(a.CharStrings[N],e,a,s,l)}g&&(t.U.P.closePath(l),g=!1)}else if(M=="o19"||M=="o20")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0,_+=h+7>>3;else if(M=="o21")o.length>2&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),w+=o.pop(),b+=o.pop(),g&&t.U.P.closePath(l),t.U.P.moveTo(l,b,w),g=!0;else if(M=="o22")o.length>1&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),b+=o.pop(),g&&t.U.P.closePath(l),t.U.P.moveTo(l,b,w),g=!0;else if(M=="o25"){for(;o.length>6;)b+=o.shift(),w+=o.shift(),t.U.P.lineTo(l,b,w);x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),b=C+o.shift(),w=y+o.shift(),t.U.P.curveTo(l,x,P,C,y,b,w)}else if(M=="o26")for(o.length%2&&(b+=o.shift());o.length>0;)x=b,P=w+o.shift(),b=C=x+o.shift(),w=(y=P+o.shift())+o.shift(),t.U.P.curveTo(l,x,P,C,y,b,w);else if(M=="o27")for(o.length%2&&(w+=o.shift());o.length>0;)P=w,C=(x=b+o.shift())+o.shift(),y=P+o.shift(),b=C+o.shift(),w=y,t.U.P.curveTo(l,x,P,C,y,b,w);else if(M=="o10"||M=="o29"){var G=M=="o10"?s:a;if(o.length==0)console.debug("error: empty stack");else{var X=o.pop(),W=G.Subrs[X+G.Bias];e.x=b,e.y=w,e.nStems=h,e.haveWidth=p,e.width=v,e.open=g,t.U._drawCFF(W,e,a,s,l),b=e.x,w=e.y,h=e.nStems,p=e.haveWidth,v=e.width,g=e.open}}else if(M=="o30"||M=="o31"){var Y=o.length,re=(ee=0,M=="o31");for(ee+=Y-(L=-3&Y);ee<L;)re?(P=w,C=(x=b+o.shift())+o.shift(),w=(y=P+o.shift())+o.shift(),L-ee==5?(b=C+o.shift(),ee++):b=C,re=!1):(x=b,P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),b=C+o.shift(),L-ee==5?(w=y+o.shift(),ee++):w=y,re=!0),t.U.P.curveTo(l,x,P,C,y,b,w),ee+=4}else{if((M+"").charAt(0)=="o")throw console.debug("Unknown operation: "+M,r),M;o.push(M)}}}e.x=b,e.y=w,e.nStems=h,e.haveWidth=p,e.width=v,e.open=g};var u=t,m={Typr:u};return i.Typr=u,i.default=m,Object.defineProperty(i,"__esModule",{value:!0}),i})({}).Typr}function Gf(){return(function(i){var t=Uint8Array,u=Uint16Array,m=Uint32Array,r=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),e=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),s=function(M,L){for(var A=new u(31),B=0;B<31;++B)A[B]=L+=1<<M[B-1];var I=new m(A[30]);for(B=1;B<30;++B)for(var ee=A[B];ee<A[B+1];++ee)I[ee]=ee-A[B]<<5|B;return[A,I]},l=s(r,2),o=l[0],h=l[1];o[28]=258,h[258]=28;for(var p=s(e,0)[0],v=new u(32768),g=0;g<32768;++g){var _=(43690&g)>>>1|(21845&g)<<1;_=(61680&(_=(52428&_)>>>2|(13107&_)<<2))>>>4|(3855&_)<<4,v[g]=((65280&_)>>>8|(255&_)<<8)>>>1}var b=function(M,L,A){for(var B=M.length,I=0,ee=new u(L);I<B;++I)++ee[M[I]-1];var H,j=new u(L);for(I=0;I<L;++I)j[I]=j[I-1]+ee[I-1]<<1;if(A){H=new u(1<<L);var U=15-L;for(I=0;I<B;++I)if(M[I])for(var R=I<<4|M[I],V=L-M[I],N=j[M[I]-1]++<<V,G=N|(1<<V)-1;N<=G;++N)H[v[N]>>>U]=R}else for(H=new u(B),I=0;I<B;++I)M[I]&&(H[I]=v[j[M[I]-1]++]>>>15-M[I]);return H},w=new t(288);for(g=0;g<144;++g)w[g]=8;for(g=144;g<256;++g)w[g]=9;for(g=256;g<280;++g)w[g]=7;for(g=280;g<288;++g)w[g]=8;var x=new t(32);for(g=0;g<32;++g)x[g]=5;var P=b(w,9,1),C=b(x,5,1),y=function(M){for(var L=M[0],A=1;A<M.length;++A)M[A]>L&&(L=M[A]);return L},k=function(M,L,A){var B=L/8|0;return(M[B]|M[B+1]<<8)>>(7&L)&A},E=function(M,L){var A=L/8|0;return(M[A]|M[A+1]<<8|M[A+2]<<16)>>(7&L)},T=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],D=function(M,L,A){var B=new Error(L||T[M]);if(B.code=M,Error.captureStackTrace&&Error.captureStackTrace(B,D),!A)throw B;return B},O=function(M,L,A){var B=M.length;if(!B||A&&!A.l&&B<5)return L||new t(0);var I=!L||A,ee=!A||A.i;A||(A={}),L||(L=new t(3*B));var H,j=function(xe){var Ee=L.length;if(xe>Ee){var De=new t(Math.max(2*Ee,xe));De.set(L),L=De}},U=A.f||0,R=A.p||0,V=A.b||0,N=A.l,G=A.d,X=A.m,W=A.n,Y=8*B;do{if(!N){A.f=U=k(M,R,1);var re=k(M,R+1,3);if(R+=3,!re){var ge=M[(q=((H=R)/8|0)+(7&H&&1)+4)-4]|M[q-3]<<8,fe=q+ge;if(fe>B){ee&&D(0);break}I&&j(V+ge),L.set(M.subarray(q,fe),V),A.b=V+=ge,A.p=R=8*fe;continue}if(re==1)N=P,G=C,X=9,W=5;else if(re==2){var Q=k(M,R,31)+257,_e=k(M,R+10,15)+4,Me=Q+k(M,R+5,31)+1;R+=14;for(var ue=new t(Me),we=new t(19),me=0;me<_e;++me)we[a[me]]=k(M,R+3*me,7);R+=3*_e;var Z=y(we),de=(1<<Z)-1,pe=b(we,Z,1);for(me=0;me<Me;){var q,Ce=pe[k(M,R,de)];if(R+=15&Ce,(q=Ce>>>4)<16)ue[me++]=q;else{var ie=0,le=0;for(q==16?(le=3+k(M,R,3),R+=2,ie=ue[me-1]):q==17?(le=3+k(M,R,7),R+=3):q==18&&(le=11+k(M,R,127),R+=7);le--;)ue[me++]=ie}}var ce=ue.subarray(0,Q),ye=ue.subarray(Q);X=y(ce),W=y(ye),N=b(ce,X,1),G=b(ye,W,1)}else D(1);if(R>Y){ee&&D(0);break}}I&&j(V+131072);for(var Oe=(1<<X)-1,ae=(1<<W)-1,be=R;;be=R){var ke=(ie=N[E(M,R)&Oe])>>>4;if((R+=15&ie)>Y){ee&&D(0);break}if(ie||D(2),ke<256)L[V++]=ke;else{if(ke==256){be=R,N=null;break}var Be=ke-254;if(ke>264){var Ie=r[me=ke-257];Be=k(M,R,(1<<Ie)-1)+o[me],R+=Ie}var Re=G[E(M,R)&ae],ve=Re>>>4;if(Re||D(3),R+=15&Re,ye=p[ve],ve>3&&(Ie=e[ve],ye+=E(M,R)&(1<<Ie)-1,R+=Ie),R>Y){ee&&D(0);break}I&&j(V+131072);for(var he=V+Be;V<he;V+=4)L[V]=L[V-ye],L[V+1]=L[V+1-ye],L[V+2]=L[V+2-ye],L[V+3]=L[V+3-ye];V=he}}A.l=N,A.p=be,A.b=V,N&&(U=1,A.m=X,A.d=G,A.n=W)}while(!U);return V==L.length?L:(function(xe,Ee,De){(Ee==null||Ee<0)&&(Ee=0),(De==null||De>xe.length)&&(De=xe.length);var Pe=new(xe instanceof u?u:xe instanceof m?m:t)(De-Ee);return Pe.set(xe.subarray(Ee,De)),Pe})(L,0,V)},F=new t(0),J=typeof TextDecoder<"u"&&new TextDecoder;try{J.decode(F,{stream:!0})}catch{}return i.convert_streams=function(M){var L=new DataView(M),A=0;function B(){var Q=L.getUint16(A);return A+=2,Q}function I(){var Q=L.getUint32(A);return A+=4,Q}function ee(Q){ge.setUint16(fe,Q),fe+=2}function H(Q){ge.setUint32(fe,Q),fe+=4}for(var j={signature:I(),flavor:I(),length:I(),numTables:B(),reserved:B(),totalSfntSize:I(),majorVersion:B(),minorVersion:B(),metaOffset:I(),metaLength:I(),metaOrigLength:I(),privOffset:I(),privLength:I()},U=0;Math.pow(2,U)<=j.numTables;)U++;U--;for(var R=16*Math.pow(2,U),V=16*j.numTables-R,N=12,G=[],X=0;X<j.numTables;X++)G.push({tag:I(),offset:I(),compLength:I(),origLength:I(),origChecksum:I()}),N+=16;var W,Y=new Uint8Array(12+16*G.length+G.reduce((function(Q,_e){return Q+_e.origLength+4}),0)),re=Y.buffer,ge=new DataView(re),fe=0;return H(j.flavor),ee(j.numTables),ee(R),ee(U),ee(V),G.forEach((function(Q){H(Q.tag),H(Q.origChecksum),H(N),H(Q.origLength),Q.outOffset=N,(N+=Q.origLength)%4!=0&&(N+=4-N%4)})),G.forEach((function(Q){var _e,Me=M.slice(Q.offset,Q.offset+Q.compLength);if(Q.compLength!=Q.origLength){var ue=new Uint8Array(Q.origLength);_e=new Uint8Array(Me,2),O(_e,ue)}else ue=new Uint8Array(Me);Y.set(ue,Q.outOffset);var we=0;(N=Q.outOffset+Q.origLength)%4!=0&&(we=4-N%4),Y.set(new Uint8Array(we).buffer,Q.outOffset+Q.origLength),W=N+we})),re.slice(0,W)},Object.defineProperty(i,"__esModule",{value:!0}),i})({}).convert_streams}function zf(i,t){const u={M:2,L:2,Q:4,C:6,Z:0},m={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},r=1,e=2,a=4,s=8,l=16,o=32;let h;function p(T){if(!h){const D={R:e,L:r,D:a,C:l,U:o,T:s};h=new Map;for(let O in m){let F=0;m[O].split(",").forEach(J=>{let[M,L]=J.split("+");M=parseInt(M,36),L=L?parseInt(L,36):0,h.set(F+=M,D[O]);for(let A=L;A--;)h.set(++F,D[O])})}}return h.get(T)||o}const v=1,g=2,_=3,b=4,w=[null,"isol","init","fina","medi"];function x(T){const D=new Uint8Array(T.length);let O=o,F=v,J=-1;for(let M=0;M<T.length;M++){const L=T.codePointAt(M);let A=p(L)|0,B=v;A&s||(O&21?A&22?(B=_,(F===v||F===_)&&D[J]++):A&33&&(F===g||F===b)&&D[J]--:O&34&&(F===g||F===b)&&D[J]--,F=D[M]=B,O=A,J=M,L>65535&&M++)}return D}function P(T,D){const O=[];for(let J=0;J<D.length;J++){const M=D.codePointAt(J);M>65535&&J++,O.push(i.U.codeToGlyph(T,M))}const F=T.GSUB;if(F){const{lookupList:J,featureList:M}=F;let L;const A=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,B=[];M.forEach(I=>{if(A.test(I.tag))for(let ee=0;ee<I.tab.length;ee++){if(B[I.tab[ee]])continue;B[I.tab[ee]]=!0;const H=J[I.tab[ee]],j=/^(isol|init|fina|medi)$/.test(I.tag);j&&!L&&(L=x(D));for(let U=0;U<O.length;U++)(!L||!j||w[L[U]]===I.tag)&&i.U._applySubs(O,U,H,J)}})}return O}function C(T,D){const O=new Int16Array(D.length*3);let F=0;for(;F<D.length;F++){const A=D[F];if(A===-1)continue;O[F*3+2]=T.hmtx.aWidth[A];const B=T.GPOS;if(B){const I=B.lookupList;for(let ee=0;ee<I.length;ee++){const H=I[ee];for(let j=0;j<H.tabs.length;j++){const U=H.tabs[j];if(H.ltype===1){if(i._lctf.coverageIndex(U.coverage,A)!==-1&&U.pos){L(U.pos,F);break}}else if(H.ltype===2){let R=null,V=J();if(V!==-1){const N=i._lctf.coverageIndex(U.coverage,D[V]);if(N!==-1){if(U.fmt===1){const G=U.pairsets[N];for(let X=0;X<G.length;X++)G[X].gid2===A&&(R=G[X])}else if(U.fmt===2){const G=i.U._getGlyphClass(D[V],U.classDef1),X=i.U._getGlyphClass(A,U.classDef2);R=U.matrix[G][X]}if(R){R.val1&&L(R.val1,V),R.val2&&L(R.val2,F);break}}}}else if(H.ltype===4){const R=i._lctf.coverageIndex(U.markCoverage,A);if(R!==-1){const V=J(M),N=V===-1?-1:i._lctf.coverageIndex(U.baseCoverage,D[V]);if(N!==-1){const G=U.markArray[R],X=U.baseArray[N][G.markClass];O[F*3]=X.x-G.x+O[V*3]-O[V*3+2],O[F*3+1]=X.y-G.y+O[V*3+1];break}}}else if(H.ltype===6){const R=i._lctf.coverageIndex(U.mark1Coverage,A);if(R!==-1){const V=J();if(V!==-1){const N=D[V];if(y(T,N)===3){const G=i._lctf.coverageIndex(U.mark2Coverage,N);if(G!==-1){const X=U.mark1Array[R],W=U.mark2Array[G][X.markClass];O[F*3]=W.x-X.x+O[V*3]-O[V*3+2],O[F*3+1]=W.y-X.y+O[V*3+1];break}}}}}}}}else if(T.kern&&!T.cff){const I=J();if(I!==-1){const ee=T.kern.glyph1.indexOf(D[I]);if(ee!==-1){const H=T.kern.rval[ee].glyph2.indexOf(A);H!==-1&&(O[I*3+2]+=T.kern.rval[ee].vals[H])}}}}return O;function J(A){for(let B=F-1;B>=0;B--)if(D[B]!==-1&&(!A||A(D[B])))return B;return-1}function M(A){return y(T,A)===1}function L(A,B){for(let I=0;I<3;I++)O[B*3+I]+=A[I]||0}}function y(T,D){const O=T.GDEF&&T.GDEF.glyphClassDef;return O?i.U._getGlyphClass(D,O):0}function k(...T){for(let D=0;D<T.length;D++)if(typeof T[D]=="number")return T[D]}function E(T){const D=Object.create(null),O=T["OS/2"],F=T.hhea,J=T.head.unitsPerEm,M=k(O&&O.sTypoAscender,F&&F.ascender,J),L={unitsPerEm:J,ascender:M,descender:k(O&&O.sTypoDescender,F&&F.descender,0),capHeight:k(O&&O.sCapHeight,M),xHeight:k(O&&O.sxHeight,M),lineGap:k(O&&O.sTypoLineGap,F&&F.lineGap),supportsCodePoint(A){return i.U.codeToGlyph(T,A)>0},forEachGlyph(A,B,I,ee){let H=0;const j=1/L.unitsPerEm*B,U=P(T,A);let R=0;const V=C(T,U);return U.forEach((N,G)=>{if(N!==-1){let X=D[N];if(!X){const{cmds:W,crds:Y}=i.U.glyphToPath(T,N);let re="",ge=0;for(let ue=0,we=W.length;ue<we;ue++){const me=u[W[ue]];re+=W[ue];for(let Z=1;Z<=me;Z++)re+=(Z>1?",":"")+Y[ge++]}let fe,Q,_e,Me;if(Y.length){fe=Q=1/0,_e=Me=-1/0;for(let ue=0,we=Y.length;ue<we;ue+=2){let me=Y[ue],Z=Y[ue+1];me<fe&&(fe=me),Z<Q&&(Q=Z),me>_e&&(_e=me),Z>Me&&(Me=Z)}}else fe=_e=Q=Me=0;X=D[N]={index:N,advanceWidth:T.hmtx.aWidth[N],xMin:fe,yMin:Q,xMax:_e,yMax:Me,path:re}}ee.call(null,X,H+V[G*3]*j,V[G*3+1]*j,R),H+=V[G*3+2]*j,I&&(H+=I*B)}R+=A.codePointAt(R)>65535?2:1}),H}};return L}return function(D){const O=new Uint8Array(D,0,4),F=i._bin.readASCII(O,0,4);if(F==="wOFF")D=t(D);else if(F==="wOF2")throw new Error("woff2 fonts not supported");return E(i.parse(D)[0])}}var jf=fi({name:"Typr Font Parser",dependencies:[Vf,Gf,zf],init(i,t,u){return u(i(),t())}});function Wf(){return(function(i){var t=function(){this.buckets=new Map};t.prototype.add=function(C){var y=C>>5;this.buckets.set(y,(this.buckets.get(y)||0)|1<<(31&C))},t.prototype.has=function(C){var y=this.buckets.get(C>>5);return y!==void 0&&(y&1<<(31&C))!=0},t.prototype.serialize=function(){var C=[];return this.buckets.forEach((function(y,k){C.push((+k).toString(36)+":"+y.toString(36))})),C.join(",")},t.prototype.deserialize=function(C){var y=this;this.buckets.clear(),C.split(",").forEach((function(k){var E=k.split(":");y.buckets.set(parseInt(E[0],36),parseInt(E[1],36))}))};var u=Math.pow(2,8),m=u-1,r=~m;function e(C){var y=(function(E){return E&r})(C).toString(16),k=(function(E){return(E&r)+u-1})(C).toString(16);return"codepoint-index/plane"+(C>>16)+"/"+y+"-"+k+".json"}function a(C,y){var k=C&m,E=y.codePointAt(k/6|0);return((E=(E||48)-48)&1<<k%6)!=0}function s(C,y){var k;(k=C,k.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(E){return E.split("-").map((function(T){return parseInt(T.trim(),16)}))}))).forEach((function(E){var T=E[0],D=E[1];D===void 0&&(D=T),y(T,D)}))}function l(C,y){s(C,(function(k,E){for(var T=k;T<=E;T++)y(T)}))}var o={},h={},p=new WeakMap,v="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function g(C){var y=p.get(C);return y||(y=new t,l(C.ranges,(function(k){return y.add(k)})),p.set(C,y)),y}var _,b=new Map;function w(C,y,k){return C[y]?y:C[k]?k:(function(E){for(var T in E)return T})(C)}function x(C,y){var k=y;if(!C.includes(k)){k=1/0;for(var E=0;E<C.length;E++)Math.abs(C[E]-y)<Math.abs(k-y)&&(k=C[E])}return k}function P(C){return _||(_=new Set,l("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(y){_.add(y)}))),_.has(C)}return i.CodePointSet=t,i.clearCache=function(){o={},h={}},i.getFontsForString=function(C,y){y===void 0&&(y={});var k,E=y.lang;E===void 0&&(E=/\p{Script=Hangul}/u.test(k=C)?"ko":/\p{Script=Hiragana}|\p{Script=Katakana}/u.test(k)?"ja":"en");var T=y.category;T===void 0&&(T="sans-serif");var D=y.style;D===void 0&&(D="normal");var O=y.weight;O===void 0&&(O=400);var F=(y.dataUrl||v).replace(/\/$/g,""),J=new Map,M=new Uint8Array(C.length),L={},A={},B=new Array(C.length),I=new Map,ee=!1;function H(R){var V=b.get(R);return V||(V=fetch(F+"/"+R).then((function(N){if(!N.ok)throw new Error(N.statusText);return N.json().then((function(G){if(!Array.isArray(G)||G[0]!==1)throw new Error("Incorrect schema version; need 1, got "+G[0]);return G[1]}))})).catch((function(N){if(F!==v)return ee||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+F+'", trying default CDN. '+N.message),ee=!0),F=v,b.delete(R),H(R);throw N})),b.set(R,V)),V}for(var j=function(R){var V=C.codePointAt(R),N=e(V);B[R]=N,o[N]||I.has(N)||I.set(N,H(N).then((function(G){o[N]=G}))),V>65535&&(R++,U=R)},U=0;U<C.length;U++)j(U);return Promise.all(I.values()).then((function(){I.clear();for(var R=function(N){var G=C.codePointAt(N),X=null,W=o[B[N]],Y=void 0;for(var re in W){var ge=A[re];if(ge===void 0&&(ge=A[re]=new RegExp(re).test(E||"en")),ge){for(var fe in Y=re,W[re])if(a(G,W[re][fe])){X=fe;break}break}}if(!X){e:for(var Q in W)if(Q!==Y){for(var _e in W[Q])if(a(G,W[Q][_e])){X=_e;break e}}}X||(console.debug("No font coverage for U+"+G.toString(16)),X="latin"),B[N]=X,h[X]||I.has(X)||I.set(X,H("font-meta/"+X+".json").then((function(Me){h[X]=Me}))),G>65535&&(N++,V=N)},V=0;V<C.length;V++)R(V);return Promise.all(I.values())})).then((function(){for(var R,V=null,N=0;N<C.length;N++){var G=C.codePointAt(N);if(V&&(P(G)||g(V).has(G)))M[N]=M[N-1];else{V=h[B[N]];var X=L[V.id];if(!X){var W=V.typeforms,Y=w(W,T,"sans-serif"),re=w(W[Y],D,"normal"),ge=x((R=W[Y])===null||R===void 0?void 0:R[re],O);X=L[V.id]=F+"/font-files/"+V.id+"/"+Y+"."+re+"."+ge+".woff"}var fe=J.get(X);fe??(fe=J.size,J.set(X,fe)),M[N]=fe}G>65535&&(N++,M[N]=M[N-1])}return{fontUrls:Array.from(J.keys()),chars:M}}))},Object.defineProperty(i,"__esModule",{value:!0}),i})({})}function Hf(i,t){const u=Object.create(null),m=Object.create(null);function r(a,s){const l=o=>{console.error(`Failure loading font ${a}`,o)};try{const o=new XMLHttpRequest;o.open("get",a,!0),o.responseType="arraybuffer",o.onload=function(){if(o.status>=400)l(new Error(o.statusText));else if(o.status>0)try{const h=i(o.response);h.src=a,s(h)}catch(h){l(h)}},o.onerror=l,o.send()}catch(o){l(o)}}function e(a,s){let l=u[a];l?s(l):m[a]?m[a].push(s):(m[a]=[s],r(a,o=>{o.src=a,u[a]=o,m[a].forEach(h=>h(o)),delete m[a]}))}return function(a,s,{lang:l,fonts:o=[],style:h="normal",weight:p="normal",unicodeFontsURL:v}={}){const g=new Uint8Array(a.length),_=[];a.length||P();const b=new Map,w=[];if(h!=="italic"&&(h="normal"),typeof p!="number"&&(p=p==="bold"?700:400),o&&!Array.isArray(o)&&(o=[o]),o=o.slice().filter(y=>!y.lang||y.lang.test(l)).reverse(),o.length){let T=0;(function D(O=0){for(let F=O,J=a.length;F<J;F++){const M=a.codePointAt(F);if(T===1&&_[g[F-1]].supportsCodePoint(M)||F>0&&/\s/.test(a[F]))g[F]=g[F-1],T===2&&(w[w.length-1][1]=F);else for(let L=g[F],A=o.length;L<=A;L++)if(L===A){const B=T===2?w[w.length-1]:w[w.length]=[F,F];B[1]=F,T=2}else{g[F]=L;const{src:B,unicodeRange:I}=o[L];if(!I||C(M,I)){const ee=u[B];if(!ee){e(B,()=>{D(F)});return}if(ee.supportsCodePoint(M)){let H=b.get(ee);typeof H!="number"&&(H=_.length,_.push(ee),b.set(ee,H)),g[F]=H,T=1;break}}}M>65535&&F+1<J&&(g[F+1]=g[F],F++,T===2&&(w[w.length-1][1]=F))}x()})()}else w.push([0,a.length-1]),x();function x(){if(w.length){const y=w.map(k=>a.substring(k[0],k[1]+1)).join(`
`);t.getFontsForString(y,{lang:l||void 0,style:h,weight:p,dataUrl:v}).then(({fontUrls:k,chars:E})=>{const T=_.length;let D=0;w.forEach(F=>{for(let J=0,M=F[1]-F[0];J<=M;J++)g[F[0]+J]=E[D++]+T;D++});let O=0;k.forEach((F,J)=>{e(F,M=>{_[J+T]=M,++O===k.length&&P()})})})}else P()}function P(){s({chars:g,fonts:_})}function C(y,k){for(let E=0;E<k.length;E++){const[T,D=T]=k[E];if(T<=y&&y<=D)return!0}return!1}}}var Xf=fi({name:"FontResolver",dependencies:[Hf,jf,Wf],init(i,t,u){return i(t,u())}});function Kf(i,t){const m=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,r="[^\\S\\u00A0]",e=new RegExp(`${r}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function a({text:_,lang:b,fonts:w,style:x,weight:P,preResolvedFonts:C,unicodeFontsURL:y},k){const E=({chars:T,fonts:D})=>{let O,F;const J=[];for(let M=0;M<T.length;M++)T[M]!==F?(F=T[M],J.push(O={start:M,end:M,fontObj:D[T[M]]})):O.end=M;k(J)};C?E(C):i(_,E,{lang:b,fonts:w,style:x,weight:P,unicodeFontsURL:y})}function s({text:_="",font:b,lang:w,sdfGlyphSize:x=64,fontSize:P=400,fontWeight:C=1,fontStyle:y="normal",letterSpacing:k=0,lineHeight:E="normal",maxWidth:T=1/0,direction:D,textAlign:O="left",textIndent:F=0,whiteSpace:J="normal",overflowWrap:M="normal",anchorX:L=0,anchorY:A=0,metricsOnly:B=!1,unicodeFontsURL:I,preResolvedFonts:ee=null,includeCaretPositions:H=!1,chunkedBoundsSize:j=8192,colorRanges:U=null},R){const V=p(),N={fontLoad:0,typesetting:0};_.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),_=_.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),P=+P,k=+k,T=+T,E=E||"normal",F=+F,a({text:_,lang:w,style:y,weight:C,fonts:typeof b=="string"?[{src:b}]:b,unicodeFontsURL:I,preResolvedFonts:ee},G=>{N.fontLoad=p()-V;const X=isFinite(T);let W=null,Y=null,re=null,ge=null,fe=null,Q=null,_e=null,Me=null,ue=0,we=0,me=J!=="nowrap";const Z=new Map,de=p();let pe=F,q=0,Ce=new v;const ie=[Ce];G.forEach(ae=>{const{fontObj:be}=ae,{ascender:ke,descender:Be,unitsPerEm:Ie,lineGap:Re,capHeight:ve,xHeight:he}=be;let xe=Z.get(be);if(!xe){const Ue=P/Ie,Ye=E==="normal"?(ke-Be+Re)*Ue:E*P,rt=(Ye-(ke-Be)*Ue)/2,We=Math.min(Ye,(ke-Be)*Ue),Te=(ke+Be)/2*Ue+We/2;xe={index:Z.size,src:be.src,fontObj:be,fontSizeMult:Ue,unitsPerEm:Ie,ascender:ke*Ue,descender:Be*Ue,capHeight:ve*Ue,xHeight:he*Ue,lineHeight:Ye,baseline:-rt-ke*Ue,caretTop:Te,caretBottom:Te-We},Z.set(be,xe)}const{fontSizeMult:Ee}=xe,De=_.slice(ae.start,ae.end+1);let Pe,Ae;be.forEachGlyph(De,P,k,(Ue,Ye,rt,We)=>{Ye+=q,We+=ae.start,Pe=Ye,Ae=Ue;const Te=_.charAt(We),Xe=Ue.advanceWidth*Ee,Je=Ce.count;let Ve;if("isEmpty"in Ue||(Ue.isWhitespace=!!Te&&new RegExp(r).test(Te),Ue.canBreakAfter=!!Te&&e.test(Te),Ue.isEmpty=Ue.xMin===Ue.xMax||Ue.yMin===Ue.yMax||m.test(Te)),!Ue.isWhitespace&&!Ue.isEmpty&&we++,me&&X&&!Ue.isWhitespace&&Ye+Xe+pe>T&&Je){if(Ce.glyphAt(Je-1).glyphObj.canBreakAfter)Ve=new v,pe=-Ye;else for(let Ne=Je;Ne--;)if(Ne===0&&M==="break-word"){Ve=new v,pe=-Ye;break}else if(Ce.glyphAt(Ne).glyphObj.canBreakAfter){Ve=Ce.splitAt(Ne+1);const Fe=Ve.glyphAt(0).x;pe-=Fe;for(let Le=Ve.count;Le--;)Ve.glyphAt(Le).x-=Fe;break}Ve&&(Ce.isSoftWrapped=!0,Ce=Ve,ie.push(Ce),ue=T)}let ze=Ce.glyphAt(Ce.count);ze.glyphObj=Ue,ze.x=Ye+pe,ze.y=rt,ze.width=Xe,ze.charIndex=We,ze.fontData=xe,Te===`
`&&(Ce=new v,ie.push(Ce),pe=-(Ye+Xe+k*P)+F)}),q=Pe+Ae.advanceWidth*Ee+k*P});let le=0;ie.forEach(ae=>{let be=!0;for(let ke=ae.count;ke--;){const Be=ae.glyphAt(ke);be&&!Be.glyphObj.isWhitespace&&(ae.width=Be.x+Be.width,ae.width>ue&&(ue=ae.width),be=!1);let{lineHeight:Ie,capHeight:Re,xHeight:ve,baseline:he}=Be.fontData;Ie>ae.lineHeight&&(ae.lineHeight=Ie);const xe=he-ae.baseline;xe<0&&(ae.baseline+=xe,ae.cap+=xe,ae.ex+=xe),ae.cap=Math.max(ae.cap,ae.baseline+Re),ae.ex=Math.max(ae.ex,ae.baseline+ve)}ae.baseline-=le,ae.cap-=le,ae.ex-=le,le+=ae.lineHeight});let ce=0,ye=0;if(L&&(typeof L=="number"?ce=-L:typeof L=="string"&&(ce=-ue*(L==="left"?0:L==="center"?.5:L==="right"?1:o(L)))),A&&(typeof A=="number"?ye=-A:typeof A=="string"&&(ye=A==="top"?0:A==="top-baseline"?-ie[0].baseline:A==="top-cap"?-ie[0].cap:A==="top-ex"?-ie[0].ex:A==="middle"?le/2:A==="bottom"?le:A==="bottom-baseline"?-ie[ie.length-1].baseline:o(A)*le)),!B){const ae=t.getEmbeddingLevels(_,D);W=new Uint16Array(we),Y=new Uint8Array(we),re=new Float32Array(we*2),ge={},_e=[1/0,1/0,-1/0,-1/0],Me=[],H&&(Q=new Float32Array(_.length*4)),U&&(fe=new Uint8Array(we*3));let be=0,ke=-1,Be=-1,Ie,Re;if(ie.forEach((ve,he)=>{let{count:xe,width:Ee}=ve;if(xe>0){let De=0;for(let We=xe;We--&&ve.glyphAt(We).glyphObj.isWhitespace;)De++;let Pe=0,Ae=0;if(O==="center")Pe=(ue-Ee)/2;else if(O==="right")Pe=ue-Ee;else if(O==="justify"&&ve.isSoftWrapped){let We=0;for(let Te=xe-De;Te--;)ve.glyphAt(Te).glyphObj.isWhitespace&&We++;Ae=(ue-Ee)/We}if(Ae||Pe){let We=0;for(let Te=0;Te<xe;Te++){let Xe=ve.glyphAt(Te);const Je=Xe.glyphObj;Xe.x+=Pe+We,Ae!==0&&Je.isWhitespace&&Te<xe-De&&(We+=Ae,Xe.width+=Ae)}}const Ue=t.getReorderSegments(_,ae,ve.glyphAt(0).charIndex,ve.glyphAt(ve.count-1).charIndex);for(let We=0;We<Ue.length;We++){const[Te,Xe]=Ue[We];let Je=1/0,Ve=-1/0;for(let ze=0;ze<xe;ze++)if(ve.glyphAt(ze).charIndex>=Te){let Ne=ze,Fe=ze;for(;Fe<xe;Fe++){let Le=ve.glyphAt(Fe);if(Le.charIndex>Xe)break;Fe<xe-De&&(Je=Math.min(Je,Le.x),Ve=Math.max(Ve,Le.x+Le.width))}for(let Le=Ne;Le<Fe;Le++){const Ke=ve.glyphAt(Le);Ke.x=Ve-(Ke.x+Ke.width-Je)}break}}let Ye;const rt=We=>Ye=We;for(let We=0;We<xe;We++){const Te=ve.glyphAt(We);Ye=Te.glyphObj;const Xe=Ye.index,Je=ae.levels[Te.charIndex]&1;if(Je){const Ve=t.getMirroredCharacter(_[Te.charIndex]);Ve&&Te.fontData.fontObj.forEachGlyph(Ve,0,0,rt)}if(H){const{charIndex:Ve,fontData:ze}=Te,Ne=Te.x+ce,Fe=Te.x+Te.width+ce;Q[Ve*4]=Je?Fe:Ne,Q[Ve*4+1]=Je?Ne:Fe,Q[Ve*4+2]=ve.baseline+ze.caretBottom+ye,Q[Ve*4+3]=ve.baseline+ze.caretTop+ye;const Le=Ve-ke;Le>1&&h(Q,ke,Le),ke=Ve}if(U){const{charIndex:Ve}=Te;for(;Ve>Be;)Be++,U.hasOwnProperty(Be)&&(Re=U[Be])}if(!Ye.isWhitespace&&!Ye.isEmpty){const Ve=be++,{fontSizeMult:ze,src:Ne,index:Fe}=Te.fontData,Le=ge[Ne]||(ge[Ne]={});Le[Xe]||(Le[Xe]={path:Ye.path,pathBounds:[Ye.xMin,Ye.yMin,Ye.xMax,Ye.yMax]});const Ke=Te.x+ce,nt=Te.y+ve.baseline+ye;re[Ve*2]=Ke,re[Ve*2+1]=nt;const je=Ke+Ye.xMin*ze,at=nt+Ye.yMin*ze,tt=Ke+Ye.xMax*ze,Ze=nt+Ye.yMax*ze;je<_e[0]&&(_e[0]=je),at<_e[1]&&(_e[1]=at),tt>_e[2]&&(_e[2]=tt),Ze>_e[3]&&(_e[3]=Ze),Ve%j===0&&(Ie={start:Ve,end:Ve,rect:[1/0,1/0,-1/0,-1/0]},Me.push(Ie)),Ie.end++;const Qe=Ie.rect;if(je<Qe[0]&&(Qe[0]=je),at<Qe[1]&&(Qe[1]=at),tt>Qe[2]&&(Qe[2]=tt),Ze>Qe[3]&&(Qe[3]=Ze),W[Ve]=Xe,Y[Ve]=Fe,U){const _t=Ve*3;fe[_t]=Re>>16&255,fe[_t+1]=Re>>8&255,fe[_t+2]=Re&255}}}}}),Q){const ve=_.length-ke;ve>1&&h(Q,ke,ve)}}const Oe=[];Z.forEach(({index:ae,src:be,unitsPerEm:ke,ascender:Be,descender:Ie,lineHeight:Re,capHeight:ve,xHeight:he})=>{Oe[ae]={src:be,unitsPerEm:ke,ascender:Be,descender:Ie,lineHeight:Re,capHeight:ve,xHeight:he}}),N.typesetting=p()-de,R({glyphIds:W,glyphFontIndices:Y,glyphPositions:re,glyphData:ge,fontData:Oe,caretPositions:Q,glyphColors:fe,chunkedBounds:Me,fontSize:P,topBaseline:ye+ie[0].baseline,blockBounds:[ce,ye-le,ce+ue,ye],visibleBounds:_e,timings:N})})}function l(_,b){s({..._,metricsOnly:!0},w=>{const[x,P,C,y]=w.blockBounds;b({width:C-x,height:y-P})})}function o(_){let b=_.match(/^([\d.]+)%$/),w=b?parseFloat(b[1]):NaN;return isNaN(w)?0:w/100}function h(_,b,w){const x=_[b*4],P=_[b*4+1],C=_[b*4+2],y=_[b*4+3],k=(P-x)/w;for(let E=0;E<w;E++){const T=(b+E)*4;_[T]=x+k*E,_[T+1]=x+k*(E+1),_[T+2]=C,_[T+3]=y}}function p(){return(self.performance||Date).now()}function v(){this.data=[]}const g=["glyphObj","x","y","width","charIndex","fontData"];return v.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/g.length)},glyphAt(_){let b=v.flyweight;return b.data=this.data,b.index=_,b},splitAt(_){let b=new v;return b.data=this.data.splice(_*g.length),b}},v.flyweight=g.reduce((_,b,w,x)=>(Object.defineProperty(_,b,{get(){return this.data[this.index*g.length+w]},set(P){this.data[this.index*g.length+w]=P}}),_),{data:null,index:0}),{typeset:s,measure:l}}var Kn=()=>(self.performance||Date).now(),da=ua(),Gs;function Yf(i,t,u,m,r,e,a,s,l,o,h=!0){return h?Zf(i,t,u,m,r,e,a,s,l,o).then(null,p=>(Gs||(console.warn("WebGL SDF generation failed, falling back to JS",p),Gs=!0),js(i,t,u,m,r,e,a,s,l,o))):js(i,t,u,m,r,e,a,s,l,o)}var ta=[],qf=5,oo=0;function jl(){const i=Kn();for(;ta.length&&Kn()-i<qf;)ta.shift()();oo=ta.length?setTimeout(jl,0):0}var Zf=(...i)=>new Promise((t,u)=>{ta.push(()=>{const m=Kn();try{da.webgl.generateIntoCanvas(...i),t({timing:Kn()-m})}catch(r){u(r)}}),oo||(oo=setTimeout(jl,0))}),Jf=4,Qf=2e3,zs={},$f=0;function js(i,t,u,m,r,e,a,s,l,o){const h="TroikaTextSDFGenerator_JS_"+$f++%Jf;let p=zs[h];return p||(p=zs[h]={workerModule:fi({name:h,workerId:h,dependencies:[ua,Kn],init(v,g){const _=v().javascript.generate;return function(...b){const w=g();return{textureData:_(...b),timing:g()-w}}},getTransferables(v){return[v.textureData.buffer]}}),requests:0,idleTimer:null}),p.requests++,clearTimeout(p.idleTimer),p.workerModule(i,t,u,m,r,e).then(({textureData:v,timing:g})=>{const _=Kn(),b=new Uint8Array(v.length*4);for(let w=0;w<v.length;w++)b[w*4+o]=v[w];return da.webglUtils.renderImageData(a,b,s,l,i,t,1<<3-o),g+=Kn()-_,--p.requests===0&&(p.idleTimer=setTimeout(()=>{Tf(h)},Qf)),{timing:g}})}function ep(i){i._warm||(da.webgl.isSupported(i),i._warm=!0)}var tp=da.webglUtils.resizeWebGLCanvasWithoutClearing,Wn={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},rp=new St,np=!1;function si(){return(self.performance||Date).now()}var Ws=Object.create(null);function ip(i,t){np=!0,i=op({},i);const u=si(),{defaultFontURL:m}=Wn,r=[];if(m&&r.push({label:"default",src:Hs(m)}),i.font&&r.push({label:"user",src:Hs(i.font)}),i.font=r,i.text=""+i.text,i.sdfGlyphSize=i.sdfGlyphSize||Wn.sdfGlyphSize,i.unicodeFontsURL=i.unicodeFontsURL||Wn.unicodeFontsURL,i.colorRanges!=null){let v={};for(let g in i.colorRanges)if(i.colorRanges.hasOwnProperty(g)){let _=i.colorRanges[g];typeof _!="number"&&(_=rp.set(_).getHex()),v[g]=_}i.colorRanges=v}Object.freeze(i);const{textureWidth:e,sdfExponent:a}=Wn,{sdfGlyphSize:s}=i,l=e/s*4;let o=Ws[s];if(!o){const v=document.createElement("canvas");v.width=e,v.height=s*256/l,o=Ws[s]={glyphCount:0,sdfGlyphSize:s,sdfCanvas:v,sdfTexture:new yo(v,void 0,void 0,void 0,aa,aa),contextLost:!1,glyphsByFont:new Map},o.sdfTexture.generateMipmaps=!1,ap(o)}const{sdfTexture:h,sdfCanvas:p}=o;(Wn.useWorker?Xl:lp)(i).then(v=>{const{glyphIds:g,glyphFontIndices:_,fontData:b,glyphPositions:w,fontSize:x,timings:P}=v,C=[],y=new Float32Array(g.length*4);let k=0,E=0;const T=si(),D=b.map(L=>{let A=o.glyphsByFont.get(L.src);return A||o.glyphsByFont.set(L.src,A=new Map),A});g.forEach((L,A)=>{const B=_[A],{src:I,unitsPerEm:ee}=b[B];let H=D[B].get(L);if(!H){const{path:N,pathBounds:G}=v.glyphData[I][L],X=Math.max(G[2]-G[0],G[3]-G[1])/s*(Wn.sdfMargin*s+.5),W=o.glyphCount++,Y=[G[0]-X,G[1]-X,G[2]+X,G[3]+X];D[B].set(L,H={path:N,atlasIndex:W,sdfViewBox:Y}),C.push(H)}const{sdfViewBox:j}=H,U=w[E++],R=w[E++],V=x/ee;y[k++]=U+j[0]*V,y[k++]=R+j[1]*V,y[k++]=U+j[2]*V,y[k++]=R+j[3]*V,g[A]=H.atlasIndex}),P.quads=(P.quads||0)+(si()-T);const O=si();P.sdf={};const F=p.height,J=Math.ceil(o.glyphCount/l),M=Math.pow(2,Math.ceil(Math.log2(J*s)));M>F&&(console.info(`Increasing SDF texture size ${F}->${M}`),tp(p,e,M),h.dispose()),Promise.all(C.map(L=>Wl(L,o,i.gpuAccelerateSDF).then(({timing:A})=>{P.sdf[L.atlasIndex]=A}))).then(()=>{C.length&&!o.contextLost&&(Hl(o),h.needsUpdate=!0),P.sdfTotal=si()-O,P.total=si()-u,t(Object.freeze({parameters:i,sdfTexture:h,sdfGlyphSize:s,sdfExponent:a,glyphBounds:y,glyphAtlasIndices:g,glyphColors:v.glyphColors,caretPositions:v.caretPositions,chunkedBounds:v.chunkedBounds,ascender:v.ascender,descender:v.descender,lineHeight:v.lineHeight,capHeight:v.capHeight,xHeight:v.xHeight,topBaseline:v.topBaseline,blockBounds:v.blockBounds,visibleBounds:v.visibleBounds,timings:v.timings}))})}),Promise.resolve().then(()=>{o.contextLost||ep(p)})}function Wl({path:i,atlasIndex:t,sdfViewBox:u},{sdfGlyphSize:m,sdfCanvas:r,contextLost:e},a){if(e)return Promise.resolve({timing:-1});const{textureWidth:s,sdfExponent:l}=Wn,o=Math.max(u[2]-u[0],u[3]-u[1]),h=Math.floor(t/4);return Yf(m,m,i,u,o,l,r,h%(s/m)*m,Math.floor(h/(s/m))*m,t%4,a)}function ap(i){const t=i.sdfCanvas;t.addEventListener("webglcontextlost",u=>{console.log("Context Lost",u),u.preventDefault(),i.contextLost=!0}),t.addEventListener("webglcontextrestored",u=>{console.log("Context Restored",u),i.contextLost=!1;const m=[];i.glyphsByFont.forEach(r=>{r.forEach(e=>{m.push(Wl(e,i,!0))})}),Promise.all(m).then(()=>{Hl(i),i.sdfTexture.needsUpdate=!0})})}function op(i,t){for(let u in t)t.hasOwnProperty(u)&&(i[u]=t[u]);return i}var Ki;function Hs(i){return Ki||(Ki=typeof document>"u"?{}:document.createElement("a")),Ki.href=i,Ki.href}function Hl(i){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");const{sdfCanvas:t,sdfTexture:u}=i,{width:m,height:r}=t,e=i.sdfCanvas.getContext("webgl");let a=u.image.data;(!a||a.length!==m*r*4)&&(a=new Uint8Array(m*r*4),u.image={width:m,height:r,data:a},u.flipY=!1,u.isDataTexture=!0),e.readPixels(0,0,m,r,e.RGBA,e.UNSIGNED_BYTE,a)}}var sp=fi({name:"Typesetter",dependencies:[Kf,Xf,Uf],init(i,t,u){return i(t,u())}}),Xl=fi({name:"Typesetter",dependencies:[sp],init(i){return function(t){return new Promise(u=>{i.typeset(t,u)})}},getTransferables(i){const t=[];for(let u in i)i[u]&&i[u].buffer&&t.push(i[u].buffer);return t}}),lp=Xl.onMainThread,Xs={};function cp(i){let t=Xs[i];return t||(t=Xs[i]=new Mn(1,1,i,i).translate(.5,.5,0)),t}var up="aTroikaGlyphBounds",Ks="aTroikaGlyphIndex",dp="aTroikaGlyphColor",hp=class extends kl{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new Dl,this.boundingBox=new Ni}computeBoundingSphere(){}computeBoundingBox(){}set detail(i){if(i!==this._detail){this._detail=i,(typeof i!="number"||i<1)&&(i=1);let t=cp(i);["position","normal","uv"].forEach(u=>{this.attributes[u]=t.attributes[u].clone()}),this.setIndex(t.getIndex().clone())}}get detail(){return this._detail}set curveRadius(i){i!==this._curveRadius&&(this._curveRadius=i,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(i,t,u,m,r){this.updateAttributeData(up,i,4),this.updateAttributeData(Ks,t,1),this.updateAttributeData(dp,r,3),this._blockBounds=u,this._chunkedBounds=m,this.instanceCount=t.length,this._updateBounds()}_updateBounds(){const i=this._blockBounds;if(i){const{curveRadius:t,boundingBox:u}=this;if(t){const{PI:m,floor:r,min:e,max:a,sin:s,cos:l}=Math,o=m/2,h=m*2,p=Math.abs(t),v=i[0]/p,g=i[2]/p,_=r((v+o)/h)!==r((g+o)/h)?-p:e(s(v)*p,s(g)*p),b=r((v-o)/h)!==r((g-o)/h)?p:a(s(v)*p,s(g)*p),w=r((v+m)/h)!==r((g+m)/h)?p*2:a(p-l(v)*p,p-l(g)*p);u.min.set(_,i[1],t<0?-w:0),u.max.set(b,i[3],t<0?0:w)}else u.min.set(i[0],i[1],0),u.max.set(i[2],i[3],0);u.getBoundingSphere(this.boundingSphere)}}applyClipRect(i){let t=this.getAttribute(Ks).count,u=this._chunkedBounds;if(u)for(let m=u.length;m--;){t=u[m].end;let r=u[m].rect;if(r[1]<i.w&&r[3]>i.y&&r[0]<i.z&&r[2]>i.x)break}this.instanceCount=t}updateAttributeData(i,t,u){const m=this.getAttribute(i);t?m&&m.array.length===t.length?(m.array.set(t),m.needsUpdate=!0):(this.setAttribute(i,new wo(t,u)),delete this._maxInstanceCount,this.dispose()):m&&this.deleteAttribute(i)}},fp=`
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
`,pp=`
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
`,vp=`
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
`,mp=`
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
`;function gp(i){const t=ao(i,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new At},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new Zn(0,0,0,0)},uTroikaClipRect:{value:new Zn(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new At},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new St},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new Sl},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:fp,vertexTransform:pp,fragmentDefs:vp,fragmentColorTransform:mp,customRewriter({vertexShader:u,fragmentShader:m}){let r=/\buniform\s+vec3\s+diffuse\b/;return r.test(m)&&(m=m.replace(r,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),r.test(u)||(u=u.replace(zl,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:u,fragmentShader:m}}});return t.transparent=!0,t.forceSinglePass=!0,Object.defineProperties(t,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),t}var Co=new di({color:16777215,side:2,transparent:!0}),Ys=8421504,qs=new Pn,Yi=new mt,Xa=new mt,ki=[],bp=new mt,Ka="+x+y";function Zs(i){return Array.isArray(i)?i[0]:i}var Kl=()=>{const i=new Nr(new Mn(1,1),Co);return Kl=()=>i,i},Yl=()=>{const i=new Nr(new Mn(1,1,32,1),Co);return Yl=()=>i,i},_p={type:"syncstart"},wp={type:"synccomplete"},ql=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","colorRanges","sdfGlyphSize"],yp=ql.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail"),bt=class extends Nr{constructor(){const i=new hp;super(i,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.colorRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=Ys,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=Ka,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(i){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(i):(this._isSyncing=!0,this.dispatchEvent(_p),ip({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,colorRanges:this.colorRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},t=>{this._isSyncing=!1,this._textRenderInfo=t,this.geometry.updateGlyphs(t.glyphBounds,t.glyphAtlasIndices,t.blockBounds,t.chunkedBounds,t.glyphColors);const u=this._queuedSyncs;u&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(()=>{u.forEach(m=>m&&m())})),this.dispatchEvent(wp),i&&i()})))}onBeforeRender(i,t,u,m,r,e){this.sync(),r.isTroikaTextMaterial&&this._prepareForRender(r)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(i){return gp(i)}get material(){let i=this._derivedMaterial;const t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=Co.clone());if((!i||!i.isDerivedFrom(t))&&(i=this._derivedMaterial=this.createDerivedMaterial(t),t.addEventListener("dispose",function u(){t.removeEventListener("dispose",u),i.dispose()})),this.hasOutline()){let u=i._outlineMtl;return u||(u=i._outlineMtl=Object.create(i,{id:{value:i.id+.1}}),u.isTextOutlineMaterial=!0,u.depthWrite=!1,u.map=null,i.addEventListener("dispose",function m(){i.removeEventListener("dispose",m),u.dispose()})),[u,i]}else return i}set material(i){i&&i.isTroikaTextMaterial?(this._derivedMaterial=i,this._baseMaterial=i.baseMaterial):this._baseMaterial=i}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(i){this.geometry.detail=i}get curveRadius(){return this.geometry.curveRadius}set curveRadius(i){this.geometry.curveRadius=i}get customDepthMaterial(){return Zs(this.material).getDepthMaterial()}set customDepthMaterial(i){}get customDistanceMaterial(){return Zs(this.material).getDistanceMaterial()}set customDistanceMaterial(i){}_prepareForRender(i){const t=i.isTextOutlineMaterial,u=i.uniforms,m=this.textRenderInfo;if(m){const{sdfTexture:a,blockBounds:s}=m;u.uTroikaSDFTexture.value=a,u.uTroikaSDFTextureSize.value.set(a.image.width,a.image.height),u.uTroikaSDFGlyphSize.value=m.sdfGlyphSize,u.uTroikaSDFExponent.value=m.sdfExponent,u.uTroikaTotalBounds.value.fromArray(s),u.uTroikaUseGlyphColors.value=!t&&!!m.glyphColors;let l=0,o=0,h=0,p,v,g,_=0,b=0;if(t){let{outlineWidth:x,outlineOffsetX:P,outlineOffsetY:C,outlineBlur:y,outlineOpacity:k}=this;l=this._parsePercent(x)||0,o=Math.max(0,this._parsePercent(y)||0),p=k,_=this._parsePercent(P)||0,b=this._parsePercent(C)||0}else h=Math.max(0,this._parsePercent(this.strokeWidth)||0),h&&(g=this.strokeColor,u.uTroikaStrokeColor.value.set(g??Ys),v=this.strokeOpacity,v==null&&(v=1)),p=this.fillOpacity;u.uTroikaEdgeOffset.value=l,u.uTroikaPositionOffset.value.set(_,b),u.uTroikaBlurRadius.value=o,u.uTroikaStrokeWidth.value=h,u.uTroikaStrokeOpacity.value=v,u.uTroikaFillOpacity.value=p??1,u.uTroikaCurveRadius.value=this.curveRadius||0;let w=this.clipRect;if(w&&Array.isArray(w)&&w.length===4)u.uTroikaClipRect.value.fromArray(w);else{const x=(this.fontSize||.1)*100;u.uTroikaClipRect.value.set(s[0]-x,s[1]-x,s[2]+x,s[3]+x)}this.geometry.applyClipRect(u.uTroikaClipRect.value)}u.uTroikaSDFDebug.value=!!this.debugSDF,i.polygonOffset=!!this.depthOffset,i.polygonOffsetFactor=i.polygonOffsetUnits=this.depthOffset||0;const r=t?this.outlineColor||0:this.color;if(r==null)delete i.color;else{const a=i.hasOwnProperty("color")?i.color:i.color=new St;(r!==a._input||typeof r=="object")&&a.set(a._input=r)}let e=this.orientation||Ka;if(e!==i._orientation){let a=u.uTroikaOrient.value;e=e.replace(/[^-+xyz]/g,"");let s=e!==Ka&&e.match(/^([-+])([xyz])([-+])([xyz])$/);if(s){let[,l,o,h,p]=s;Yi.set(0,0,0)[o]=l==="-"?1:-1,Xa.set(0,0,0)[p]=h==="-"?-1:1,qs.lookAt(bp,Yi.cross(Xa),Xa),a.setFromMatrix4(qs)}else a.identity();i._orientation=e}}_parsePercent(i){if(typeof i=="string"){let t=i.match(/^(-?[\d.]+)%$/),u=t?parseFloat(t[1]):NaN;i=(isNaN(u)?0:u/100)*this.fontSize}return i}localPositionToTextCoords(i,t=new At){t.copy(i);const u=this.curveRadius;return u&&(t.x=Math.atan2(i.x,Math.abs(u)-Math.abs(i.z))*Math.abs(u)),t}worldPositionToTextCoords(i,t=new At){return Yi.copy(i),this.localPositionToTextCoords(this.worldToLocal(Yi),t)}raycast(i,t){const{textRenderInfo:u,curveRadius:m}=this;if(u){const r=u.blockBounds,e=m?Yl():Kl(),a=e.geometry,{position:s,uv:l}=a.attributes;for(let o=0;o<l.count;o++){let h=r[0]+l.getX(o)*(r[2]-r[0]);const p=r[1]+l.getY(o)*(r[3]-r[1]);let v=0;m&&(v=m-Math.cos(h/m)*m,h=Math.sin(h/m)*m),s.setXYZ(o,h,p,v)}a.boundingSphere=this.geometry.boundingSphere,a.boundingBox=this.geometry.boundingBox,e.matrixWorld=this.matrixWorld,e.material.side=this.material.side,ki.length=0,e.raycast(i,ki);for(let o=0;o<ki.length;o++)ki[o].object=this,t.push(ki[o])}}copy(i){const t=this.geometry;return super.copy(i),this.geometry=t,yp.forEach(u=>{this[u]=i[u]}),this}clone(){return new this.constructor().copy(this)}};ql.forEach(i=>{const t="_private_"+i;Object.defineProperty(bt.prototype,i,{get(){return this[t]},set(u){u!==this[t]&&(this[t]=u,this._needsSync=!0)}})});var Mg=new Ni,Eg=new St,xp=class{constructor(i){var t;this._charts=new Map,this._width=400,this._height=110,this._backgroundOpacity=.7,this._perf=i.perf,this._backgroundOpacity=(t=i.backgroundOpacity)!=null?t:this._backgroundOpacity,this.wrapper=document.createElement("div"),this.wrapper.id="three-perf-ui",this.wrapper.style.position="fixed",this.wrapper.style.bottom="0",this.wrapper.style.left="0",this.wrapper.style.width=this._width+"px",this.wrapper.style.height=this._height+"px",i.domElement.appendChild(this.wrapper),this.canvas=document.createElement("canvas"),this.canvas.width=this._width,this.canvas.height=this._height,this.canvas.style.position="absolute",this.wrapper.appendChild(this.canvas),this.initCanvas()}setScale(i){this.wrapper.style.width=i*this.width+"px",this.wrapper.style.height=i*this.height+"px",this._renderer.setSize(this._width*i,this._height*i,!0)}initCanvas(){this._renderer=new Od({canvas:this.canvas,antialias:!0,alpha:!0}),this._renderer.setClearColor(0,this._backgroundOpacity),this._renderer.setPixelRatio(window.devicePixelRatio),this._scene=new Id,this._camera=new So(0,this._width,0,-this._height,.1,100),this._camera.position.set(0,0,10),this._camera.lookAt(0,0,0),this._camera.updateProjectionMatrix(),this._scene.add(this._camera),this._scene.userData.useStats=!1;const i=new bt;i.anchorX="right",i.position.set(45,-8,0),i.text="0.000",i.fontSize=15,i.color="rgb(253, 151, 31)",i.sync(),this._scene.add(i);const t=new bt;t.anchorX="right",t.position.set(65,-7,0),t.text="ms",t.fontSize=9,t.color="rgb(255, 255, 255)",t.sync(),this._scene.add(t);const u=new bt;u.anchorX="right",u.position.set(65,-22,0),u.text="GPU",u.fontSize=9,u.color="rgb(253, 151, 31)",u.sync(),this._scene.add(u);const m=new bt;m.anchorX="right",m.position.set(115,-8,0),m.text="0.000",m.fontSize=15,m.color="rgb(66, 226, 46)",m.sync(),this._scene.add(m);const r=new bt;r.anchorX="right",r.position.set(135,-7,0),r.text="ms",r.fontSize=9,r.color="rgb(255, 255, 255)",r.sync(),this._scene.add(r);const e=new bt;e.anchorX="right",e.position.set(135,-22,0),e.text="CPU",e.fontSize=9,e.color="rgb(66, 226, 46)",e.sync(),this._scene.add(e);const a=new bt;a.anchorX="center",a.position.set(165,-8,0),a.text="0",a.fontSize=15,a.color="rgb(238, 38, 110)",a.sync(),this._scene.add(a);const s=new bt;s.anchorX="center",s.position.set(175,-22,0),s.text="FPS",s.fontSize=9,s.color="rgb(238, 38, 110)",s.sync(),this._scene.add(s);const l=new bt;l.anchorX="right",l.position.set(235,-8,0),l.text="0",l.fontSize=15,l.color="#ffffff",l.sync(),this._scene.add(l);const o=new bt;o.anchorX="right",o.position.set(235,-22,0),o.text="calls",o.fontSize=9,o.color="rgb(101, 197, 188)",o.sync(),this._scene.add(o);const h=new bt;h.anchorX="right",h.position.set(315,-8,0),h.text="0",h.fontSize=15,h.color="#ffffff",h.sync(),this._scene.add(h);const p=new bt;p.anchorX="right",p.position.set(315,-22,0),p.text="triangles",p.fontSize=9,p.color="rgb(101, 197, 188)",p.sync(),this._scene.add(p);const v=new bt;v.anchorX="right",v.position.set(365,-8,0),v.text="0",v.fontSize=15,v.color="#ffffff",v.sync(),this._scene.add(v);const g=new bt;g.anchorX="right",g.position.set(365,-22,0),g.text="passes",g.fontSize=9,g.color="rgb(101, 197, 188)",g.sync(),this._scene.add(g),this._basicInfoElements={gpuValue:i,cpuValue:m,fpsValue:a,callsValue:l,trianglesValue:h,renderpassesValue:v};const _=new bt;_.anchorX="right",_.position.set(65,-39,0),_.text="0",_.fontSize=15,_.color="#ffffff",_.sync(),this._scene.add(_);const b=new bt;b.anchorX="right",b.position.set(65,-53,0),b.text="geometries",b.fontSize=9,b.color="rgb(101, 197, 188)",b.sync(),this._scene.add(b);const w=new bt;w.anchorX="right",w.position.set(135,-39,0),w.text="0",w.fontSize=15,w.color="#ffffff",w.sync(),this._scene.add(w);const x=new bt;x.anchorX="right",x.position.set(135,-53,0),x.text="textures",x.fontSize=9,x.color="rgb(101, 197, 188)",x.sync(),this._scene.add(x);const P=new bt;P.anchorX="right",P.position.set(205,-39,0),P.text="0",P.fontSize=15,P.color="#ffffff",P.sync(),this._scene.add(P);const C=new bt;C.anchorX="right",C.position.set(205,-53,0),C.text="shaders",C.fontSize=9,C.color="rgb(101, 197, 188)",C.sync(),this._scene.add(C);const y=new bt;y.anchorX="right",y.position.set(275,-39,0),y.text="0",y.fontSize=15,y.color="#ffffff",y.sync(),this._scene.add(y);const k=new bt;k.anchorX="right",k.position.set(275,-53,0),k.text="lines",k.fontSize=9,k.color="rgb(101, 197, 188)",k.sync(),this._scene.add(k);const E=new bt;E.anchorX="right",E.position.set(345,-39,0),E.text="0",E.fontSize=15,E.color="#ffffff",E.sync(),this._scene.add(E);const T=new bt;T.anchorX="right",T.position.set(345,-53,0),T.text="points",T.fontSize=9,T.color="rgb(101, 197, 188)",T.sync(),this._scene.add(T),this._memInfoElements={geometriesValue:_,geometriesLabel:b,texturesValue:w,texturesLabel:x,shadersValue:P,shadersLabel:C,linesValue:y,linesLabel:k,pointsValue:E,pointsLabel:T};const D=new kn;let O=new Float32Array(180);for(let I=0;I<60;I++)O[3*I+0]=this._width/59*I,O[3*I+1]=-110,O[3*I+2]=0;let F=new Ct(O,3);F.usage=Va,D.setAttribute("position",F);const J=new Na(D,new Ba({color:"rgb(253, 151, 31)"}));this._scene.add(J),this._charts.set("gpu",J);const M=new kn;O=new Float32Array(180);for(let I=0;I<60;I++)O[3*I+0]=this._width/59*I,O[3*I+1]=-110,O[3*I+2]=0;F=new Ct(O,3),F.usage=Va,M.setAttribute("position",F);const L=new Na(M,new Ba({color:"rgb(66, 226, 46)"}));this._scene.add(L),this._charts.set("cpu",L);const A=new kn;O=new Float32Array(180);for(let I=0;I<60;I++)O[3*I+0]=this._width/59*I,O[3*I+1]=-110,O[3*I+2]=0;F=new Ct(O,3),F.usage=Va,A.setAttribute("position",F);const B=new Na(A,new Ba({color:"rgb(238, 38, 110)"}));this._scene.add(B),this._charts.set("fps",B)}update(){var i,t;if(this._perf.chart&&this._perf.showGraph)for(const u in this._perf.chart.data){const m=this._perf.chart.data[u];if(!this._charts.get(u)||!m)continue;const r=this._charts.get(u).geometry.attributes.position;let e=0;for(let a=0;a<m.length;a++)m[a]>e&&(e=m[a]);e=Math.max(e,20);for(let a=0;a<m.length;a++){let s=(this._perf.chart.circularId+a+1)%60;r.setY(a,(m[s]/e*90-110)*this.height/110)}r.needsUpdate=!0}this._basicInfoElements.gpuValue.text=this._perf.log.gpu.toFixed(3),this._basicInfoElements.cpuValue.text=this._perf.log.cpu.toFixed(3),this._basicInfoElements.fpsValue.text=this._perf.log.fps.toFixed(0),this._basicInfoElements.callsValue.text=this._perf.threeRenderer.info.render.calls.toString(),this._basicInfoElements.trianglesValue.text=this._perf.threeRenderer.info.render.triangles.toString(),this._basicInfoElements.renderpassesValue.text=this._perf.renderPassesNumber.toString(),this._memInfoElements.geometriesValue.text=this._perf.threeRenderer.info.memory.geometries.toString(),this._memInfoElements.texturesValue.text=this._perf.threeRenderer.info.memory.textures.toString(),this._memInfoElements.shadersValue.text=(t=(i=this._perf.threeRenderer.info.programs)==null?void 0:i.length.toString())!=null?t:"",this._memInfoElements.linesValue.text=this._perf.threeRenderer.info.render.lines.toString(),this._memInfoElements.pointsValue.text=this._perf.threeRenderer.info.render.points.toString(),this.render()}render(){this._renderer.render(this._scene,this._camera)}dispose(){this.wrapper.remove()}toggleVisibility(i){this.wrapper.style.display=i?"block":"none"}toggleCharts(i){this._charts.forEach(t=>{t.visible=i}),this._perf.showGraph?this.height=this._perf.memory?110:70:this.height=this._perf.memory?70:40,this.wrapper.style.height=this._perf.scale*this.height+"px"}toggleMemoryInfo(i){for(const t in this._memInfoElements)this._memInfoElements[t].visible=i;this.width=380,this._perf.showGraph?this.height=this._perf.memory?110:70:this.height=this._perf.memory?70:40,this.wrapper.style.width=this._perf.scale*this.width+"px",this.wrapper.style.height=this._perf.scale*this.height+"px"}setBackgroundOpacity(i){this._backgroundOpacity=i,this._renderer.setClearColor(0,this._backgroundOpacity),this.render()}get width(){return this._width}set width(i){this._width=i,this._camera.right=i,this._camera.updateProjectionMatrix(),this._renderer.setSize(this._perf.scale*this._width,this._perf.scale*this._height),this.render()}get height(){return this._height}set height(i){this._height=i,this._camera.bottom=-i,this._camera.updateProjectionMatrix(),this._renderer.setSize(this._perf.scale*this._width,this._perf.scale*this._height),this.render()}},Kr={value:0,fpsLimit:60,isOverLimit:0},Pi=i=>i?.reduce((t,u)=>t+u,0)/i.length,Sp=class{constructor(i){this.names=[""],this.finished=[],this.paused=!1,this.overClock=!1,this.queryHasResult=!1,this.queryCreated=!1,this.isWebGL2=!0,this.memAccums=[],this.gpuAccums=[],this.activeAccums=[],this.logsAccums={mem:[],gpu:[],cpu:[],fps:[],fpsFixed:[]},this.fpsChart=[],this.gpuChart=[],this.cpuChart=[],this.memChart=[],this.paramLogger=()=>{},this.glFinish=()=>{},this.chartLogger=()=>{},this.chartLen=60,this.logsPerSecond=10,this.maxMemory=1500,this.chartHz=10,this.startCpuProfiling=!1,this.lastCalculateFixed=0,this.chartFrame=0,this.gpuTimeProcess=0,this.chartTime=0,this.activeQueries=0,this.circularId=0,this.detected=0,this.frameId=0,this.rafId=0,this.idleCbId=0,this.checkQueryId=0,this.uuid=void 0,this.currentCpu=0,this.currentMem=0,this.paramFrame=0,this.paramTime=0,this.now=()=>{},this.t0=0,this.nextFps=t=>{const u=16.666666666666668,m=u-t.timeRemaining(),r=u*Kr.fpsLimit/10/m;r<0||(Kr.value=r,Kr.isOverLimit<25?Kr.isOverLimit++:this.perf.overclockingFps=!0)},this.nextFrame=t=>{this.frameId++;const u=t||this.now();let m=u-this.paramTime,r=0;if(this.frameId<=1)this.paramFrame=this.frameId,this.paramTime=u;else if(u>=this.paramTime){this.maxMemory=window.performance.memory?window.performance.memory.jsHeapSizeLimit/1048576:0;const e=this.frameId-this.paramFrame,a=e*1e3/m,s=this.perf.overclockingFps?Kr.value:a;if(r=this.isWebGL2?this.gpuAccums[0]:this.gpuAccums[0]/m,this.isWebGL2?this.gpuAccums[0]=0:Promise.all(this.finished).then(()=>{this.gpuAccums[0]=0,this.finished=[]}),this.currentMem=Math.round(window.performance&&window.performance.memory?window.performance.memory.usedJSHeapSize/1048576:0),window.performance&&this.startCpuProfiling){window.performance.mark("cpu-finished");const l=performance.measure("cpu-duration","cpu-started","cpu-finished");this.currentCpu=l.duration,this.logsAccums.cpu.push(this.currentCpu),this.startCpuProfiling=!1}this.logsAccums.mem.push(this.currentMem),this.logsAccums.fpsFixed.push(a),this.logsAccums.fps.push(s),this.logsAccums.gpu.push(r),this.overClock&&typeof window.requestIdleCallback<"u"&&(Kr.isOverLimit>0&&s>a?Kr.isOverLimit--:this.perf.overclockingFps&&(this.perf.overclockingFps=!1)),u>=this.paramTime+1e3/this.logsPerSecond&&(this.paramLogger({cpu:Pi(this.logsAccums.cpu),gpu:Pi(this.logsAccums.gpu),mem:Pi(this.logsAccums.mem),fps:Pi(this.logsAccums.fps),duration:Math.round(m),maxMemory:this.maxMemory,frameCount:e}),this.logsAccums.mem=[],this.logsAccums.fps=[],this.logsAccums.gpu=[],this.logsAccums.cpu=[],this.paramFrame=this.frameId,this.paramTime=u),this.overClock&&u-this.lastCalculateFixed>=2e3&&(this.lastCalculateFixed=t,Kr.fpsLimit=Math.round(Pi(this.logsAccums.fpsFixed)/10)*100,this.perf.fpsLimit=Kr.fpsLimit/10,this.logsAccums.fpsFixed=[],this.paramFrame=this.frameId,this.paramTime=u)}if(!this.detected||!this.chartFrame)this.chartFrame=this.frameId,this.chartTime=u,this.circularId=0;else{const e=u-this.chartTime;let a=this.chartHz*e/1e3;for(;--a>0&&this.detected;){const s=(this.frameId-this.chartFrame)/e*1e3,l=this.perf.overclockingFps?Kr.value:s;this.fpsChart[this.circularId%this.chartLen]=l;const o=1e3/this.currentMem,h=this.currentCpu,p=(this.isWebGL2?this.gpuAccums[1]*2:Math.round(this.gpuAccums[1]/m*100))+4;p>0&&(this.gpuChart[this.circularId%this.chartLen]=p),h>0&&(this.cpuChart[this.circularId%this.chartLen]=h),o>0&&(this.memChart[this.circularId%this.chartLen]=o);for(let v=0;v<this.names.length;v++)this.chartLogger({i:v,data:{fps:this.fpsChart,gpu:this.gpuChart,cpu:this.cpuChart,mem:this.memChart},circularId:this.circularId});this.circularId++,this.chartFrame=this.frameId,this.chartTime=u}}},this.perf=i.perf,this.trackGPU=i.trackGPU,this.overClock=i.overClock,this.logsPerSecond=i.logsPerSecond,this.gl=i.gl,this.paramLogger=i.paramLogger,this.chartLogger=i.chartLogger,window.GLPerf=window.GLPerf||{},this.fpsChart=new Array(this.chartLen).fill(0),this.gpuChart=new Array(this.chartLen).fill(0),this.cpuChart=new Array(this.chartLen).fill(0),this.memChart=new Array(this.chartLen).fill(0),this.now=()=>window.performance&&window.performance.now?window.performance.now():Date.now(),this.initGpu(),this.is120hz()}initGpu(){this.uuid=Xn.generateUUID(),this.gl&&(this.isWebGL2=!0,this.extension||(this.extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")),this.extension===null&&(this.isWebGL2=!1))}is120hz(){let i=0;const t=u=>{++i<20?this.rafId=window.requestAnimationFrame(t):(this.detected=Math.ceil(1e3*i/(u-this.t0)/70),window.cancelAnimationFrame(this.rafId)),this.t0||(this.t0=u)};this.rafId=window.requestAnimationFrame(t)}addUI(i){this.names.indexOf(i)===-1&&(this.names.push(i),this.gpuAccums.push(0),this.activeAccums.push(!1))}startGpu(){const i=this.gl,t=this.extension;if(!(!i||!t)&&this.isWebGL2){let u=!1,m,r;if(this.query){this.queryHasResult=!1;let e=this.query;if(u=i.getQueryParameter(e,i.QUERY_RESULT_AVAILABLE),m=i.getParameter(t.GPU_DISJOINT_EXT),u&&!m){r=i.getQueryParameter(this.query,i.QUERY_RESULT);const a=r*1e-6;(u||m)&&(i.deleteQuery(this.query),e=null),u&&a>0&&(m||this.activeAccums.forEach((s,l)=>{this.gpuAccums[l]=a}))}}(u||!this.query)&&(this.queryCreated=!0,this.query=i.createQuery(),i.beginQuery(t.TIME_ELAPSED_EXT,this.query))}}endGpu(){const i=this.extension,t=this.gl;this.isWebGL2&&this.queryCreated&&t.getQuery(i.TIME_ELAPSED_EXT,t.CURRENT_QUERY)&&t.endQuery(i.TIME_ELAPSED_EXT)}begin(i){this.startGpu(),this.updateAccums(i)}end(i){this.endGpu(),this.updateAccums(i)}updateAccums(i){let t=this.names.indexOf(i);t===-1&&(t=this.names.length,this.addUI(i));const u=this.now();this.activeAccums[t]=!this.activeAccums[t],this.t0=u}};xo.prototype.updateMatrixWorld;xo.prototype.updateWorldMatrix;xo.prototype.updateMatrix;var Js=["calls","triangles","points","lines"],Qs=["gpu","cpu","mem","fps"],Cp=class{constructor(i){var t,u,m,r,e,a,s,l,o,h,p,v;this.gui=new kf.Pane,this.accumulated={totalFrames:0,log:{i:0,maxMemory:0,gpu:0,mem:0,cpu:0,fps:0,duration:0,frameCount:0},gl:{calls:0,triangles:0,points:0,lines:0,counts:0},max:{log:{i:0,maxMemory:0,gpu:0,mem:0,cpu:0,fps:0,duration:0,frameCount:0},gl:{calls:0,triangles:0,points:0,lines:0,counts:0}}},this.renderPassesNumber=0,this._keypressed="",this._guiVisible=!0,this.actionToCallUI="dev",this.keypressHandler=y=>{if(!this.actionToCallUI)return;this._keypressed+=y.key;const k=this._keypressed.split("");for(;k.length>this.actionToCallUI.length;)k.shift();k.join("")===this.actionToCallUI&&(this._keypressed="",this.guiVisible=!this.guiVisible)},this.afterRender=()=>{this._enabled&&(this.perfEngine.paused||(this.perfEngine.nextFrame(window.performance.now()),this.perfEngine.overClock&&typeof window.requestIdleCallback<"u"&&(this.perfEngine.idleCbId=requestIdleCallback(this.perfEngine.nextFps))),this.perfEngine&&this.perfEngine.end("profiler"),window.performance&&(window.performance.mark("cpu-started"),this.perfEngine.startCpuProfiling=!0),this.deepAnalyze)},this.deepAnalyze=(t=i.deepAnalyze)!=null?t:!1,this.threeRenderer=i.renderer,this.ui=new xp({perf:this,domElement:i.domElement,backgroundOpacity:i.backgroundOpacity}),this._visible=(u=i.visible)!=null?u:!0,this._enabled=(m=i.enabled)!=null?m:!0,this.scale=(r=i.scale)!=null?r:1,this.anchorX=(e=i.anchorX)!=null?e:"left",this.anchorY=(a=i.anchorY)!=null?a:"top",this.showGraph=(s=i.showGraph)!=null?s:!0,this.memory=(l=i.memory)!=null?l:!0,this.actionToCallUI=(o=i.actionToCallUI)!=null?o:"",this.guiVisible=(h=i.guiVisible)!=null?h:!1,this.gui.element.parentElement.style.width="300px",window.addEventListener("keypress",this.keypressHandler);const g=(p=i.overClock)!=null?p:!0;this.perfEngine=new Sp({perf:this,trackGPU:!0,overClock:g,chartLen:120,chartHz:60,logsPerSecond:(v=i.logsPerSecond)!=null?v:10,gl:i.renderer.getContext(),chartLogger:y=>{this.chart=y},paramLogger:y=>{if(!this._enabled)return;const k={maxMemory:y.maxMemory,gpu:y.gpu,cpu:y.cpu,mem:y.mem,fps:y.fps,totalTime:y.duration,frameCount:y.frameCount};this.log=k;const E=this.accumulated,T=this.threeRenderer.info.render;E.totalFrames++,E.gl.calls+=T.calls,E.gl.triangles+=T.triangles,E.gl.points+=T.points,E.gl.lines+=T.lines,E.log.gpu+=y.gpu,E.log.cpu+=y.cpu,E.log.mem+=y.mem,E.log.fps+=y.fps;for(let D=0;D<Js.length;D++){const O=Js[D],F=T[O];F>E.max.gl[O]&&(E.max.gl[O]=F)}for(let D=0;D<Qs.length;D++){const O=Qs[D],F=y[O];F>E.max.log[O]&&(E.max.log[O]=F)}this.accumulated=E,this.ui.update()}});const _=i.renderer.getContext();let b=null,w=null;const x=_.getExtension("WEBGL_debug_renderer_info"),P=_.getParameter(_.VERSION);x!=null&&(b=_.getParameter(x.UNMASKED_RENDERER_WEBGL),w=_.getParameter(x.UNMASKED_VENDOR_WEBGL)),w||(w="Unknown vendor"),b||(b=_.getParameter(_.RENDERER)),this.startTime=performance.now(),this.infos={version:P,renderer:b,vendor:w},this.rendererRender=this.threeRenderer.render,this.threeRenderer.info.autoReset=!1,this.threeRenderer.render=(y,k)=>{this.renderPassesNumber++,this.rendererRender.call(this.threeRenderer,y,k)},this.guiFolder=this.gui.addFolder({title:"Settings"});const C=this.guiFolder.addFolder({title:"ThreePerf"});C.addInput(this,"visible",{label:"Visible"}),C.addInput(this,"enabled",{label:"Enabled"}),C.addInput(this,"anchorX",{label:"xAnchor",options:{left:"left",right:"right"}}),C.addInput(this,"anchorY",{label:"yAnchor",options:{top:"top",bottom:"bottom"}}),C.addInput(this,"backgroundOpacity",{label:"Background opacity",min:0,max:1,step:.1}),C.addInput(this,"memory",{label:"Memory"}),C.addInput(this,"showGraph",{label:"Charts"}),C.addInput(this,"scale",{label:"Scale",min:.1,max:2,step:.1}),C.addInput(this,"logsPerSecond",{label:"LogsPerSecond",min:1,max:60,step:1}),console.log("ThreePerf inited.")}begin(){this.perfEngine.begin("profiler")}end(){this.afterRender(),this.renderPassesNumber=0,this.threeRenderer.info.reset()}dispose(){var i;this.ui.dispose(),(i=this.gui.element.parentElement)==null||i.remove(),window.removeEventListener("keypress",this.keypressHandler)}get enabled(){return this._enabled}set enabled(i){this._enabled=i}get visible(){return this._visible}set visible(i){this._visible=i,this.ui.toggleVisibility(i)}get guiVisible(){return this._guiVisible}set guiVisible(i){this._guiVisible=i,this.gui.element.parentElement.style.display=i?"block":"none"}get anchorX(){return this._anchorX}set anchorX(i){this._anchorX=i,this._anchorX==="left"?(this.ui.wrapper.style.left="0",this.ui.wrapper.style.right=""):(this.ui.wrapper.style.left="",this.ui.wrapper.style.right="0")}get anchorY(){return this._anchorY}set anchorY(i){this._anchorY=i,this._anchorY==="top"?(this.ui.wrapper.style.top="0",this.ui.wrapper.style.bottom=""):(this.ui.wrapper.style.top="",this.ui.wrapper.style.bottom="0")}get showGraph(){return this._showGraph}set showGraph(i){this._showGraph=i,this.ui.toggleCharts(i)}get memory(){return this._memory}set memory(i){this._memory=i,this.ui.toggleMemoryInfo(i)}get scale(){return this._scale}set scale(i){this._scale=i,this.ui.setScale(i)}get logsPerSecond(){return this.perfEngine.logsPerSecond}set logsPerSecond(i){this.perfEngine.logsPerSecond=i}get backgroundOpacity(){return this.ui._backgroundOpacity}set backgroundOpacity(i){this.ui.setBackgroundOpacity(i)}};function Dg(i,t){ht(t,!0);let u=K(t,"domElement",19,()=>document.body),m=K(t,"logsPerSecond",3,10),r=K(t,"showGraph",3,!0),e=K(t,"memory",3,!0),a=K(t,"enabled",3,!0),s=K(t,"visible",3,!0),l=K(t,"actionToCallUI",3,""),o=K(t,"guiVisible",3,!1),h=K(t,"backgroundOpacity",3,.7),p=K(t,"scale",3,1),v=K(t,"anchorX",3,"left"),g=K(t,"anchorY",3,"top");const{renderer:_,renderStage:b,mainStage:w}=kt();let x;te(()=>(x=new Cp({domElement:u(),renderer:_}),()=>x.dispose())),te(()=>{x.logsPerSecond=m(),x.showGraph=r(),x.memory=e(),x.enabled=a(),x.visible=s(),x.actionToCallUI=l(),x.guiVisible=o(),x.backgroundOpacity=h(),x.scale=p(),x.anchorX=v(),x.anchorY=g()}),Vt(()=>{x.begin()},{stage:Ms("monitor-begin",{before:w})}),Vt(()=>{x.end()},{stage:Ms("monitor-end",{after:b})}),ft()}var kp=`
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
}`,Pp=`
uniform vec3 color;
uniform float opacity;
void main(){
  gl_FragColor = vec4(color, opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Mp=new Set(["$$slots","$$events","$$legacy","color","screenspace","opacity","transparent","thickness","toneMapped","angle","polygonOffset","polygonOffsetFactor","renderOrder","children","ref"]),$s=qr("<!> <!>",1);function Tg(i,t){ht(t,!0);let u=K(t,"color",3,"black"),m=K(t,"screenspace",3,!1),r=K(t,"opacity",3,1),e=K(t,"transparent",3,!1),a=K(t,"thickness",3,.05),s=K(t,"toneMapped",3,!0),l=K(t,"angle",19,()=>Math.PI),o=K(t,"polygonOffset",3,!1),h=K(t,"polygonOffsetFactor",3,0),p=K(t,"renderOrder",3,0),v=K(t,"ref",15),g=Pt(t,Mp);const{renderer:_,invalidate:b}=kt(),w={screenspace:new se(!1),color:new se(new St("black")),opacity:new se(1),thickness:new se(.05),size:new se(new At)},x=new ia,P=new gr({side:1,uniforms:w,vertexShader:kp,fragmentShader:Pp});let C=bo(Qn()),y=qe(()=>{if(Rt(C.current,"Mesh"))return mh(C.current.geometry,l())}),k=qe(()=>{if(Rt(C.current,"Mesh")){if(Rt(C.current,"SkinnedMesh")){const E=new Zd;return E.bind(C.current.skeleton,C.current.bindMatrix),E}else if(Rt(C.current,"InstancedMesh")){const E=new El(void 0,void 0,C.current.count);return E.instanceMatrix=C.current.instanceMatrix,E}return new Nr}});te(()=>{ne(k)&&(ne(k).renderOrder=p(),b())}),te(()=>{P.transparent=e(),b()}),te(()=>{P.toneMapped=s(),b()}),te(()=>{P.polygonOffset=o(),b()}),te(()=>{P.polygonOffsetFactor=h(),b()}),te(()=>{P.uniforms.screenspace.value=m(),b()}),te(()=>{P.uniforms.color.value.set(u()),b()}),te(()=>{P.uniforms.opacity.value=r(),b()}),te(()=>{P.uniforms.thickness.value=a(),b()}),te(()=>{_.getDrawingBufferSize(P.uniforms.size.value),b()}),et(i,Nt({get is(){return x}},()=>g,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:0},get ref(){return v()},set ref(E){v(E)},children:(E,T)=>{var D=$s(),O=ut(D);et(O,{get is(){return ne(k)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:1},children:(J,M)=>{var L=$s(),A=ut(L);et(A,{get is(){return ne(y)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:2}});var B=cr(A,2);et(B,{get is(){return P},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Outlines/Outlines.svelte",index:3}}),dt(J,L)},$$slots:{default:!0}});var F=cr(O,2);Tt(F,()=>t.children??Bt,()=>({ref:x})),dt(E,D)},$$slots:{default:!0}})),ft()}var Ep=`void main() {
	gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
	discard;
}
`,Dp="void main() {}",Tp=new Set(["$$slots","$$events","$$legacy","children","ref"]);function Ag(i,t){ht(t,!0);let u=K(t,"ref",15),m=Pt(t,Tp);const r=new gr({fragmentShader:Ep,vertexShader:Dp});et(i,Nt({get is(){return r}},()=>m,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshDiscardMaterial/MeshDiscardMaterial.svelte",index:0},get ref(){return u()},set ref(e){u(e)},children:(e,a)=>{var s=Qt(),l=ut(s);Tt(l,()=>t.children??Bt,()=>({ref:r})),dt(e,s)},$$slots:{default:!0}})),ft()}var Ap=new Set(["$$slots","$$events","$$legacy","background","far","fog","frames","near","onupdatestart","onupdatestop","resolution","children","ref"]),Up=qr("<!> <!>",1);function Ug(i,t){ht(t,!0);let u=K(t,"background",3,"auto"),m=K(t,"fog",3,"auto"),r=K(t,"frames",3,1/0),e=K(t,"ref",15),a=Pt(t,Ap);const{camera:s,renderTarget:l}=Il(()=>t.near,()=>t.far,()=>t.resolution),{renderer:o,scene:h}=kt(),p=new ia,v=new ia;let g=0,_=vn(!1);const b=()=>{if(g<r()){const P=h.background;u()!=="auto"&&(h.background=u());const C=h.fog;m()!=="auto"&&(h.fog=m()),v.visible=!1,s.update(o,h),h.background=P,h.fog=C,v.visible=!0,g+=1}else qt(_,!1),t.onupdatestop?.()};Vt(b,{running:()=>ne(_)});const w=()=>{ne(_)&&t.onupdatestop?.(),g=0,qt(_,!0),t.onupdatestart?.()};ca(()=>[u(),t.far,t.near,m(),r(),t.resolution],w);var x={camera:s,renderTarget:l,update:b,restart:w};return et(i,Nt({get is(){return p}},()=>a,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/CubeCamera/CubeCamera.svelte",index:0},get ref(){return e()},set ref(P){e(P)},children:(P,C)=>{var y=Up(),k=ut(y);et(k,{get is(){return s},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/CubeCamera/CubeCamera.svelte",index:1}});var E=cr(k,2);et(E,{get is(){return v},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/CubeCamera/CubeCamera.svelte",index:2},children:(T,D)=>{var O=Qt(),F=ut(O);Tt(F,()=>t.children??Bt,()=>({camera:s,renderTarget:l,ref:p,restart:w,update:b})),dt(T,O)},$$slots:{default:!0}}),dt(P,y)},$$slots:{default:!0}})),ft(x)}var Fp=`
		varying vec2 vUv;
		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
		}
	`,Lp=`
		varying vec2 vUv;
		void main() {
			gl_FragColor = vec4(vUv, 0.0, 1.0);
		}
	`,Op=new Set(["$$slots","$$events","$$legacy","children","ref"]);function Fg(i,t){ht(t,!0);let u=K(t,"ref",15),m=Pt(t,Op);const r=new gr({fragmentShader:Lp,vertexShader:Fp});et(i,Nt({get is(){return r}},()=>m,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/UvMaterial/UvMaterial.svelte",index:0},get ref(){return u()},set ref(e){u(e)},children:(e,a)=>{var s=Qt(),l=ut(s);Tt(l,()=>t.children??Bt,()=>({ref:r})),dt(e,s)},$$slots:{default:!0}})),ft()}var el={vertex:`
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
}`},Ip=(i,t)=>{const u=i.onBeforeCompile,m=i.customProgramCacheKey,r=m.call(i),e=i.side,a=i.transparent;return i.onBeforeCompile=(s,l)=>{u.call(i,s,l),Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("void main() {",`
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
diffuseColor.a *= outColor.a;`)},i.customProgramCacheKey=()=>`${r}|threlte-wireframe`,i.side=2,i.transparent=!0,i.needsUpdate=!0,()=>{i.onBeforeCompile=u,i.customProgramCacheKey=m,i.side=e,i.transparent=a,i.needsUpdate=!0}},Rp=(i,t)=>{const u=i.getAttribute("position"),m=new Float32Array(u.count*3),r=t?1:0;for(let e=0,a=m.length;e<a;e+=9)e/9%2===0?(m[e+2]=1,m[e+4]=1,m[e+6]=1,m[e+8]=r):(m[e+1]=1,m[e+5]=1,m[e+6]=1,m[e+8]=r);return new Ct(m,3)},Bp=(i,t)=>{const u=i.index?i.toNonIndexed():i.clone();if(!u.getAttribute("position")){u.dispose();return}const m=Rp(u,t);return u.setAttribute("barycentric",m),u},Np=new Set(["$$slots","$$events","$$legacy","simplify"]);function Lg(i,t){ht(t,!0);const u=()=>mr(s,"$parent",m),[m,r]=Zr();let e=K(t,"simplify",3,!1);Pt(t,Np);const{invalidate:a}=kt(),s=Qn(),l=new se(0),o=new se(0),h=new se(0),p=new se(0),v=new se(!1),g=new se(!0),_=new se(!1),b=new se(0),w=new se(0),x=new se(!1),P=new se(0),C=new se(0),y=new se(new St),k=new se(new St),E=new se(new St);te(()=>{l.value=t.fillOpacity??0,a()}),te(()=>{h.value=t.fillMix??0,a()}),te(()=>{o.value=t.strokeOpacity??1,a()}),te(()=>{p.value=t.thickness??1,a()}),te(()=>{v.value=t.colorBackfaces??!1,a()}),te(()=>{_.value=t.dash??!1,a()}),te(()=>{g.value=t.dashInvert??!0,a()}),te(()=>{b.value=t.dashRepeats??4,a()}),te(()=>{w.value=t.dashLength??.5,a()}),te(()=>{x.value=t.squeeze??!1,a()}),te(()=>{P.value=t.squeezeMin??.2,a()}),te(()=>{C.value=t.squeezeMax??1,a()}),te(()=>{y.value.set(t.stroke??"#ff0000"),a()}),te(()=>{E.value.set(t.fill??"#00ff00"),a()}),te(()=>{k.value.set(t.backfaceStroke??"#0000ff"),a()}),It(()=>{const T=u();if(!Rt(T,"Mesh"))return;if(!T.geometry){console.error("Wireframe: Must be a child of a Mesh with a geometry.");return}if(T.geometry.type==="WireframeGeometry"){console.error("Wireframe: WireframeGeometry is not supported.");return}const D=T.geometry,O=Bp(D,e());if(!O){console.error("Wireframe: Geometry must have a position attribute.");return}const F=(Array.isArray(T.material)?T.material:[T.material]).map(J=>Ip(J,{fillOpacity:l,strokeOpacity:o,fillMix:h,thickness:p,colorBackfaces:v,dashInvert:g,dash:_,dashRepeats:b,dashLength:w,squeeze:x,squeezeMin:P,squeezeMax:C,stroke:y,backfaceStroke:k,fill:E}));return T.geometry=O,()=>{F.forEach(J=>J()),T.geometry===O&&(T.geometry=D),O.dispose()}}),ft(),r()}function Vp(){var i=Object.create(null);function t(r,e){var a=r.id,s=r.name,l=r.dependencies;l===void 0&&(l=[]);var o=r.init;o===void 0&&(o=function(){});var h=r.getTransferables;if(h===void 0&&(h=null),!i[a])try{l=l.map(function(v){return v&&v.isWorkerModule&&(t(v,function(g){if(g instanceof Error)throw g}),v=i[v.id].value),v}),o=m("<"+s+">.init",o),h&&(h=m("<"+s+">.getTransferables",h));var p=null;typeof o=="function"?p=o.apply(void 0,l):console.error("worker module init function failed to rehydrate"),i[a]={id:a,value:p,getTransferables:h},e(p)}catch(v){v&&v.noLog||console.error(v),e(v)}}function u(r,e){var a,s=r.id,l=r.args;(!i[s]||typeof i[s].value!="function")&&e(new Error("Worker module "+s+": not found or its 'init' did not return a function"));try{var o=(a=i[s]).value.apply(a,l);o&&typeof o.then=="function"?o.then(h,function(p){return e(p instanceof Error?p:new Error(""+p))}):h(o)}catch(p){e(p)}function h(p){try{var v=i[s].getTransferables&&i[s].getTransferables(p);(!v||!Array.isArray(v)||!v.length)&&(v=void 0),e(p,v)}catch(g){console.error(g),e(g)}}}function m(r,e){var a=void 0;self.troikaDefine=function(l){return a=l};var s=URL.createObjectURL(new Blob(["/** "+r.replace(/\*/g,"")+` **/

troikaDefine(
`+e+`
)`],{type:"application/javascript"}));try{importScripts(s)}catch(l){console.error(l)}return URL.revokeObjectURL(s),delete self.troikaDefine,a}self.addEventListener("message",function(r){var e=r.data,a=e.messageId,s=e.action,l=e.data;try{s==="registerModule"&&t(l,function(o){o instanceof Error?postMessage({messageId:a,success:!1,error:o.message}):postMessage({messageId:a,success:!0,result:{isCallable:typeof o=="function"}})}),s==="callModule"&&u(l,function(o,h){o instanceof Error?postMessage({messageId:a,success:!1,error:o.message}):postMessage({messageId:a,success:!0,result:o},h||void 0)})}catch(o){postMessage({messageId:a,success:!1,error:o.stack})}})}function Gp(i){var t=function(){for(var u=[],m=arguments.length;m--;)u[m]=arguments[m];return t._getInitResult().then(function(r){if(typeof r=="function")return r.apply(void 0,u);throw new Error("Worker module function was called but `init` did not return a callable function")})};return t._getInitResult=function(){var u=i.dependencies,m=i.init;u=Array.isArray(u)?u.map(function(e){return e&&(e=e.onMainThread||e,e._getInitResult&&(e=e._getInitResult())),e}):[];var r=Promise.all(u).then(function(e){return m.apply(null,e)});return t._getInitResult=function(){return r},r},t}var Zl=function(){var i=!1;if(typeof window<"u"&&typeof window.document<"u")try{new Worker(URL.createObjectURL(new Blob([""],{type:"application/javascript"}))).terminate(),i=!0}catch(t){console.log("Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: ["+t.message+"]")}return Zl=function(){return i},i},zp=0,jp=0,Ya=!1,Ai=Object.create(null),Ui=Object.create(null),so=Object.create(null);function pi(i){if((!i||typeof i.init!="function")&&!Ya)throw new Error("requires `options.init` function");var t=i.dependencies,u=i.init,m=i.getTransferables,r=i.workerId,e=Gp(i);r==null&&(r="#default");var a="workerModule"+ ++zp,s=i.name||a,l=null;t=t&&t.map(function(h){return typeof h=="function"&&!h.workerModuleData&&(Ya=!0,h=pi({workerId:r,name:"<"+s+"> function dependency: "+h.name,init:`function(){return (
`+ra(h)+`
)}`}),Ya=!1),h&&h.workerModuleData&&(h=h.workerModuleData),h});function o(){for(var h=[],p=arguments.length;p--;)h[p]=arguments[p];if(!Zl())return e.apply(void 0,h);if(!l){l=tl(r,"registerModule",o.workerModuleData);var v=function(){l=null,Ui[r].delete(v)};(Ui[r]||(Ui[r]=new Set)).add(v)}return l.then(function(g){if(g.isCallable)return tl(r,"callModule",{id:a,args:h});throw new Error("Worker module function was called but `init` did not return a callable function")})}return o.workerModuleData={isWorkerModule:!0,id:a,name:s,dependencies:t,init:ra(u),getTransferables:m&&ra(m)},o.onMainThread=e,o}function Wp(i){Ui[i]&&Ui[i].forEach(function(t){t()}),Ai[i]&&(Ai[i].terminate(),delete Ai[i])}function ra(i){var t=i.toString();return!/^function/.test(t)&&/^\w+\s*\(/.test(t)&&(t="function "+t),t}function Hp(i){var t=Ai[i];if(!t){var u=ra(Vp);t=Ai[i]=new Worker(URL.createObjectURL(new Blob(["/** Worker Module Bootstrap: "+i.replace(/\*/g,"")+` **/

;(`+u+")()"],{type:"application/javascript"}))),t.onmessage=function(m){var r=m.data,e=r.messageId,a=so[e];if(!a)throw new Error("WorkerModule response with empty or unknown messageId");delete so[e],a(r)}}return t}function tl(i,t,u){return new Promise(function(m,r){var e=++jp;so[e]=function(a){a.success?m(a.result):r(new Error("Error in worker "+t+" call: "+a.error))},Hp(i).postMessage({messageId:e,action:t,data:u})})}function Xp(){return(function(i){var t={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},u={},m={};u.L=1,m[1]="L",Object.keys(t).forEach(function(Z,de){u[Z]=1<<de+1,m[u[Z]]=Z}),Object.freeze(u);var r=u.LRI|u.RLI|u.FSI,e=u.L|u.R|u.AL,a=u.B|u.S|u.WS|u.ON|u.FSI|u.LRI|u.RLI|u.PDI,s=u.BN|u.RLE|u.LRE|u.RLO|u.LRO|u.PDF,l=u.S|u.WS|u.B|r|u.PDI|s,o=null;function h(){if(!o){o=new Map;var Z=function(pe){if(t.hasOwnProperty(pe)){var q=0;t[pe].split(",").forEach(function(Ce){var ie=Ce.split("+"),le=ie[0],ce=ie[1];le=parseInt(le,36),ce=ce?parseInt(ce,36):0,o.set(q+=le,u[pe]);for(var ye=0;ye<ce;ye++)o.set(++q,u[pe])})}};for(var de in t)Z(de)}}function p(Z){return h(),o.get(Z.codePointAt(0))||u.L}function v(Z){return m[p(Z)]}var g={pairs:"14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",canonical:"6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"};function _(Z,de){var pe=36,q=0,Ce=new Map,ie=de&&new Map,le;return Z.split(",").forEach(function ce(ye){if(ye.indexOf("+")!==-1)for(var Oe=+ye;Oe--;)ce(le);else{le=ye;var ae=ye.split(">"),be=ae[0],ke=ae[1];be=String.fromCodePoint(q+=parseInt(be,pe)),ke=String.fromCodePoint(q+=parseInt(ke,pe)),Ce.set(be,ke),de&&ie.set(ke,be)}}),{map:Ce,reverseMap:ie}}var b,w,x;function P(){if(!b){var Z=_(g.pairs,!0),de=Z.map,pe=Z.reverseMap;b=de,w=pe,x=_(g.canonical,!1).map}}function C(Z){return P(),b.get(Z)||null}function y(Z){return P(),w.get(Z)||null}function k(Z){return P(),x.get(Z)||null}var E=u.L,T=u.R,D=u.EN,O=u.ES,F=u.ET,J=u.AN,M=u.CS,L=u.B,A=u.S,B=u.ON,I=u.BN,ee=u.NSM,H=u.AL,j=u.LRO,U=u.RLO,R=u.LRE,V=u.RLE,N=u.PDF,G=u.LRI,X=u.RLI,W=u.FSI,Y=u.PDI;function re(Z,de){for(var pe=125,q=new Uint32Array(Z.length),Ce=0;Ce<Z.length;Ce++)q[Ce]=p(Z[Ce]);var ie=new Map;function le(yt,ot){var lt=q[yt];q[yt]=ot,ie.set(lt,ie.get(lt)-1),lt&a&&ie.set(a,ie.get(a)-1),ie.set(ot,(ie.get(ot)||0)+1),ot&a&&ie.set(a,(ie.get(a)||0)+1)}for(var ce=new Uint8Array(Z.length),ye=new Map,Oe=[],ae=null,be=0;be<Z.length;be++)ae||Oe.push(ae={start:be,end:Z.length-1,level:de==="rtl"?1:de==="ltr"?0:Fn(be,!1)}),q[be]&L&&(ae.end=be,ae=null);for(var ke=V|R|U|j|r|Y|N|L,Be=function(yt){return yt+(yt&1?1:2)},Ie=function(yt){return yt+(yt&1?2:1)},Re=0;Re<Oe.length;Re++){ae=Oe[Re];var ve=[{_level:ae.level,_override:0,_isolate:0}],he=void 0,xe=0,Ee=0,De=0;ie.clear();for(var Pe=ae.start;Pe<=ae.end;Pe++){var Ae=q[Pe];if(he=ve[ve.length-1],ie.set(Ae,(ie.get(Ae)||0)+1),Ae&a&&ie.set(a,(ie.get(a)||0)+1),Ae&ke)if(Ae&(V|R)){ce[Pe]=he._level;var Ue=(Ae===V?Ie:Be)(he._level);Ue<=pe&&!xe&&!Ee?ve.push({_level:Ue,_override:0,_isolate:0}):xe||Ee++}else if(Ae&(U|j)){ce[Pe]=he._level;var Ye=(Ae===U?Ie:Be)(he._level);Ye<=pe&&!xe&&!Ee?ve.push({_level:Ye,_override:Ae&U?T:E,_isolate:0}):xe||Ee++}else if(Ae&r){Ae&W&&(Ae=Fn(Pe+1,!0)===1?X:G),ce[Pe]=he._level,he._override&&le(Pe,he._override);var rt=(Ae===X?Ie:Be)(he._level);rt<=pe&&xe===0&&Ee===0?(De++,ve.push({_level:rt,_override:0,_isolate:1,_isolInitIndex:Pe})):xe++}else if(Ae&Y){if(xe>0)xe--;else if(De>0){for(Ee=0;!ve[ve.length-1]._isolate;)ve.pop();var We=ve[ve.length-1]._isolInitIndex;We!=null&&(ye.set(We,Pe),ye.set(Pe,We)),ve.pop(),De--}he=ve[ve.length-1],ce[Pe]=he._level,he._override&&le(Pe,he._override)}else Ae&N?(xe===0&&(Ee>0?Ee--:!he._isolate&&ve.length>1&&(ve.pop(),he=ve[ve.length-1])),ce[Pe]=he._level):Ae&L&&(ce[Pe]=ae.level);else ce[Pe]=he._level,he._override&&Ae!==I&&le(Pe,he._override)}for(var Te=[],Xe=null,Je=ae.start;Je<=ae.end;Je++){var Ve=q[Je];if(!(Ve&s)){var ze=ce[Je],Ne=Ve&r,Fe=Ve===Y;Xe&&ze===Xe._level?(Xe._end=Je,Xe._endsWithIsolInit=Ne):Te.push(Xe={_start:Je,_end:Je,_level:ze,_startsWithPDI:Fe,_endsWithIsolInit:Ne})}}for(var Le=[],Ke=0;Ke<Te.length;Ke++){var nt=Te[Ke];if(!nt._startsWithPDI||nt._startsWithPDI&&!ye.has(nt._start)){for(var je=[Xe=nt],at=void 0;Xe&&Xe._endsWithIsolInit&&(at=ye.get(Xe._end))!=null;)for(var tt=Ke+1;tt<Te.length;tt++)if(Te[tt]._start===at){je.push(Xe=Te[tt]);break}for(var Ze=[],Qe=0;Qe<je.length;Qe++)for(var _t=je[Qe],Zt=_t._start;Zt<=_t._end;Zt++)Ze.push(Zt);for(var ur=ce[Ze[0]],br=ae.level,Ut=Ze[0]-1;Ut>=0;Ut--)if(!(q[Ut]&s)){br=ce[Ut];break}var rr=Ze[Ze.length-1],nr=ce[rr],$t=ae.level;if(!(q[rr]&r)){for(var _r=rr+1;_r<=ae.end;_r++)if(!(q[_r]&s)){$t=ce[_r];break}}Le.push({_seqIndices:Ze,_sosType:Math.max(br,ur)%2?T:E,_eosType:Math.max($t,nr)%2?T:E})}}for(var Jr=0;Jr<Le.length;Jr++){var kr=Le[Jr],oe=kr._seqIndices,Ft=kr._sosType,$n=kr._eosType,ir=ce[oe[0]]&1?T:E;if(ie.get(ee))for(var Qr=0;Qr<oe.length;Qr++){var $r=oe[Qr];if(q[$r]&ee){for(var Vr=Ft,er=Qr-1;er>=0;er--)if(!(q[oe[er]]&s)){Vr=q[oe[er]];break}le($r,Vr&(r|Y)?B:Vr)}}if(ie.get(D))for(var en=0;en<oe.length;en++){var tn=oe[en];if(q[tn]&D)for(var Gr=en-1;Gr>=-1;Gr--){var rn=Gr===-1?Ft:q[oe[Gr]];if(rn&e){rn===H&&le(tn,J);break}}}if(ie.get(H))for(var nn=0;nn<oe.length;nn++){var Pr=oe[nn];q[Pr]&H&&le(Pr,T)}if(ie.get(O)||ie.get(M))for(var Mr=1;Mr<oe.length-1;Mr++){var Jt=oe[Mr];if(q[Jt]&(O|M)){for(var wr=0,zr=0,jr=Mr-1;jr>=0&&(wr=q[oe[jr]],!!(wr&s));jr--);for(var Er=Mr+1;Er<oe.length&&(zr=q[oe[Er]],!!(zr&s));Er++);wr===zr&&(q[Jt]===O?wr===D:wr&(D|J))&&le(Jt,wr)}}if(ie.get(D)){for(var Gt=0;Gt<oe.length;Gt++)if(q[oe[Gt]]&D){for(var Dr=Gt-1;Dr>=0&&q[oe[Dr]]&(F|s);Dr--)le(oe[Dr],D);for(Gt++;Gt<oe.length&&q[oe[Gt]]&(F|s|D);Gt++)q[oe[Gt]]!==D&&le(oe[Gt],D)}}if(ie.get(F)||ie.get(O)||ie.get(M))for(var dr=0;dr<oe.length;dr++){var mn=oe[dr];if(q[mn]&(F|O|M)){le(mn,B);for(var Tr=dr-1;Tr>=0&&q[oe[Tr]]&s;Tr--)le(oe[Tr],B);for(var Ar=dr+1;Ar<oe.length&&q[oe[Ar]]&s;Ar++)le(oe[Ar],B)}}if(ie.get(D))for(var an=0,En=Ft;an<oe.length;an++){var Ur=oe[an],zt=q[Ur];zt&D?En===E&&le(Ur,E):zt&e&&(En=zt)}if(ie.get(a)){for(var Lt=T|D|J,Fr=Lt|E,yr=[],Ot=[],jt=0;jt<oe.length;jt++)if(q[oe[jt]]&a){var hr=Z[oe[jt]],Lr=void 0;if(C(hr)!==null)if(Ot.length<63)Ot.push({char:hr,seqIndex:jt});else break;else if((Lr=y(hr))!==null)for(var ar=Ot.length-1;ar>=0;ar--){var on=Ot[ar].char;if(on===Lr||on===y(k(hr))||C(k(on))===hr){yr.push([Ot[ar].seqIndex,jt]),Ot.length=ar;break}}}yr.sort(function(yt,ot){return yt[0]-ot[0]});for(var Wr=0;Wr<yr.length;Wr++){for(var gn=yr[Wr],xr=gn[0],fr=gn[1],Dn=!1,pt=0,Hr=xr+1;Hr<fr;Hr++){var bn=oe[Hr];if(q[bn]&Fr){Dn=!0;var Tn=q[bn]&Lt?T:E;if(Tn===ir){pt=Tn;break}}}if(Dn&&!pt){pt=Ft;for(var sn=xr-1;sn>=0;sn--){var ln=oe[sn];if(q[ln]&Fr){var An=q[ln]&Lt?T:E;An!==ir?pt=An:pt=ir;break}}}if(pt){if(q[oe[xr]]=q[oe[fr]]=pt,pt!==ir){for(var tr=xr+1;tr<oe.length;tr++)if(!(q[oe[tr]]&s)){p(Z[oe[tr]])&ee&&(q[oe[tr]]=pt);break}}if(pt!==ir){for(var Wt=fr+1;Wt<oe.length;Wt++)if(!(q[oe[Wt]]&s)){p(Z[oe[Wt]])&ee&&(q[oe[Wt]]=pt);break}}}}for(var Mt=0;Mt<oe.length;Mt++)if(q[oe[Mt]]&a){for(var Or=Mt,cn=Mt,Ir=Ft,or=Mt-1;or>=0;or--)if(q[oe[or]]&s)Or=or;else{Ir=q[oe[or]]&Lt?T:E;break}for(var Un=$n,pr=Mt+1;pr<oe.length;pr++)if(q[oe[pr]]&(a|s))cn=pr;else{Un=q[oe[pr]]&Lt?T:E;break}for(var Xr=Or;Xr<=cn;Xr++)q[oe[Xr]]=Ir===Un?Ir:ir;Mt=cn}}}for(var st=ae.start;st<=ae.end;st++){var vi=ce[st],Rr=q[st];if(vi&1?Rr&(E|D|J)&&ce[st]++:Rr&T?ce[st]++:Rr&(J|D)&&(ce[st]+=2),Rr&s&&(ce[st]=st===0?ae.level:ce[st-1]),st===ae.end||p(Z[st])&(A|L))for(var Br=st;Br>=0&&p(Z[Br])&l;Br--)ce[Br]=ae.level}}return{levels:ce,paragraphs:Oe};function Fn(yt,ot){for(var lt=yt;lt<Z.length;lt++){var gt=q[lt];if(gt&(T|H))return 1;if(gt&(L|E)||ot&&gt===Y)return 0;if(gt&r){var vr=mi(lt);lt=vr===-1?Z.length:vr}}return 0}function mi(yt){for(var ot=1,lt=yt+1;lt<Z.length;lt++){var gt=q[lt];if(gt&L)break;if(gt&Y){if(--ot===0)return lt}else gt&r&&ot++}return-1}}var ge="14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",fe;function Q(){if(!fe){var Z=_(ge,!0),de=Z.map;Z.reverseMap.forEach(function(pe,q){de.set(q,pe)}),fe=de}}function _e(Z){return Q(),fe.get(Z)||null}function Me(Z,de,pe,q){var Ce=Z.length;pe=Math.max(0,pe==null?0:+pe),q=Math.min(Ce-1,q==null?Ce-1:+q);for(var ie=new Map,le=pe;le<=q;le++)if(de[le]&1){var ce=_e(Z[le]);ce!==null&&ie.set(le,ce)}return ie}function ue(Z,de,pe,q){var Ce=Z.length;pe=Math.max(0,pe==null?0:+pe),q=Math.min(Ce-1,q==null?Ce-1:+q);var ie=[];return de.paragraphs.forEach(function(le){var ce=Math.max(pe,le.start),ye=Math.min(q,le.end);if(ce<ye){for(var Oe=de.levels.slice(ce,ye+1),ae=ye;ae>=ce&&p(Z[ae])&l;ae--)Oe[ae]=le.level;for(var be=le.level,ke=1/0,Be=0;Be<Oe.length;Be++){var Ie=Oe[Be];Ie>be&&(be=Ie),Ie<ke&&(ke=Ie|1)}for(var Re=be;Re>=ke;Re--)for(var ve=0;ve<Oe.length;ve++)if(Oe[ve]>=Re){for(var he=ve;ve+1<Oe.length&&Oe[ve+1]>=Re;)ve++;ve>he&&ie.push([he+ce,ve+ce])}}}),ie}function we(Z,de,pe,q){var Ce=me(Z,de,pe,q),ie=[].concat(Z);return Ce.forEach(function(le,ce){ie[ce]=(de.levels[le]&1?_e(Z[le]):null)||Z[le]}),ie.join("")}function me(Z,de,pe,q){for(var Ce=ue(Z,de,pe,q),ie=[],le=0;le<Z.length;le++)ie[le]=le;return Ce.forEach(function(ce){for(var ye=ce[0],Oe=ce[1],ae=ie.slice(ye,Oe+1),be=ae.length;be--;)ie[Oe-be]=ae[be]}),ie}return i.closingToOpeningBracket=y,i.getBidiCharType=p,i.getBidiCharTypeName=v,i.getCanonicalBracket=k,i.getEmbeddingLevels=re,i.getMirroredCharacter=_e,i.getMirroredCharactersMap=Me,i.getReorderSegments=ue,i.getReorderedIndices=me,i.getReorderedString=we,i.openingToClosingBracket=C,Object.defineProperty(i,"__esModule",{value:!0}),i})({})}var Jl=/\bvoid\s+main\s*\(\s*\)\s*{/g;function lo(i){const t=/^[ \t]*#include +<([\w\d./]+)>/gm;function u(m,r){let e=Dt[r];return e?lo(e):m}return i.replace(t,u)}var Kt=[];for(let i=0;i<256;i++)Kt[i]=(i<16?"0":"")+i.toString(16);function Kp(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,u=Math.random()*4294967295|0,m=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[u&63|128]+Kt[u>>8&255]+"-"+Kt[u>>16&255]+Kt[u>>24&255]+Kt[m&255]+Kt[m>>8&255]+Kt[m>>16&255]+Kt[m>>24&255]).toUpperCase()}var zn=Object.assign||function(){let i=arguments[0];for(let t=1,u=arguments.length;t<u;t++){let m=arguments[t];if(m)for(let r in m)Object.prototype.hasOwnProperty.call(m,r)&&(i[r]=m[r])}return i},Yp=Date.now(),rl=new WeakMap,nl=new Map,qp=1e10;function co(i,t){const u=$p(t);let m=rl.get(i);if(m||rl.set(i,m=Object.create(null)),m[u])return new m[u];const r=`_onBeforeCompile${u}`,e=function(o,h){i.onBeforeCompile.call(this,o,h);const p=this.customProgramCacheKey()+"|"+o.vertexShader+"|"+o.fragmentShader;let v=nl[p];if(!v){const g=Zp(this,o,t,u);v=nl[p]=g}o.vertexShader=v.vertexShader,o.fragmentShader=v.fragmentShader,zn(o.uniforms,this.uniforms),t.timeUniform&&(o.uniforms[t.timeUniform]={get value(){return Date.now()-Yp}}),this[r]&&this[r](o)},a=function(){return s(t.chained?i:i.clone())},s=function(o){const h=Object.create(o,l);return Object.defineProperty(h,"baseMaterial",{value:i}),Object.defineProperty(h,"id",{value:qp++}),h.uuid=Kp(),h.uniforms=zn({},o.uniforms,t.uniforms),h.defines=zn({},o.defines,t.defines),h.defines[`TROIKA_DERIVED_MATERIAL_${u}`]="",h.extensions=zn({},o.extensions,t.extensions),h._listeners=void 0,h},l={constructor:{value:a},isDerivedMaterial:{value:!0},type:{get:()=>i.type,set:o=>{i.type=o}},isDerivedFrom:{writable:!0,configurable:!0,value:function(o){const h=this.baseMaterial;return o===h||h.isDerivedMaterial&&h.isDerivedFrom(o)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return i.customProgramCacheKey()+"|"+u}},onBeforeCompile:{get(){return e},set(o){this[r]=o}},copy:{writable:!0,configurable:!0,value:function(o){return i.copy.call(this,o),!i.isShaderMaterial&&!i.isDerivedMaterial&&(zn(this.extensions,o.extensions),zn(this.defines,o.defines),zn(this.uniforms,la.clone(o.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){const o=new i.constructor;return s(o).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let o=this._depthMaterial;return o||(o=this._depthMaterial=co(i.isDerivedMaterial?i.getDepthMaterial():new hi({depthPacking:Ri}),t),o.defines.IS_DEPTH_MATERIAL="",o.uniforms=this.uniforms),o}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let o=this._distanceMaterial;return o||(o=this._distanceMaterial=co(i.isDerivedMaterial?i.getDistanceMaterial():new Bi,t),o.defines.IS_DISTANCE_MATERIAL="",o.uniforms=this.uniforms),o}},dispose:{writable:!0,configurable:!0,value(){const{_depthMaterial:o,_distanceMaterial:h}=this;o&&o.dispose(),h&&h.dispose(),i.dispose.call(this)}}};return m[u]=a,new a}function Zp(i,{vertexShader:t,fragmentShader:u},m,r){let{vertexDefs:e,vertexMainIntro:a,vertexMainOutro:s,vertexTransform:l,fragmentDefs:o,fragmentMainIntro:h,fragmentMainOutro:p,fragmentColorTransform:v,customRewriter:g,timeUniform:_}=m;if(e=e||"",a=a||"",s=s||"",o=o||"",h=h||"",p=p||"",(l||g)&&(t=lo(t)),(v||g)&&(u=u.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),u=lo(u)),g){let b=g({vertexShader:t,fragmentShader:u});t=b.vertexShader,u=b.fragmentShader}if(v){let b=[];u=u.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,w=>(b.push(w),"")),p=`${v}
${b.join(`
`)}
${p}`}if(_){const b=`
uniform float ${_};
`;e=b+e,o=b+o}return l&&(t=`vec3 troika_position_${r};
vec3 troika_normal_${r};
vec2 troika_uv_${r};
${t}
`,e=`${e}
void troikaVertexTransform${r}() {
  vec3 position = troika_position_${r};
  vec3 normal = troika_normal_${r};
  vec2 uv = troika_uv_${r};
  ${l}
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
`,t=t.replace(/\b(position|normal|uv)\b/g,(b,w,x,P)=>/\battribute\s+vec[23]\s+$/.test(P.substr(0,x))?w:`troika_${w}_${r}`),i.map&&i.map.channel>0||(t=t.replace(/\bMAP_UV\b/g,`troika_uv_${r}`))),t=il(t,r,e,a,s),u=il(u,r,o,h,p),{vertexShader:t,fragmentShader:u}}function il(i,t,u,m,r){return(m||r||u)&&(i=i.replace(Jl,`
${u}
void troikaOrigMain${t}() {`),i+=`
void main() {
  ${m}
  troikaOrigMain${t}();
  ${r}
}`),i}function Jp(i,t){return i==="uniforms"?void 0:typeof t=="function"?t.toString():t}var Qp=0,al=new Map;function $p(i){const t=JSON.stringify(i,Jp);let u=al.get(t);return u==null&&al.set(t,u=++Qp),u}function ev(){return typeof window>"u"&&(self.window=self),(function(i){var t={parse:function(r){var e=t._bin,a=new Uint8Array(r);if(e.readASCII(a,0,4)=="ttcf"){var s=4;e.readUshort(a,s),s+=2,e.readUshort(a,s),s+=2;var l=e.readUint(a,s);s+=4;for(var o=[],h=0;h<l;h++){var p=e.readUint(a,s);s+=4,o.push(t._readFont(a,p))}return o}return[t._readFont(a,0)]},_readFont:function(r,e){var a=t._bin,s=e;a.readFixed(r,e),e+=4;var l=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2;for(var o=["cmap","head","hhea","maxp","hmtx","name","OS/2","post","loca","glyf","kern","CFF ","GDEF","GPOS","GSUB","SVG "],h={_data:r,_offset:s},p={},v=0;v<l;v++){var g=a.readASCII(r,e,4);e+=4,a.readUint(r,e),e+=4;var _=a.readUint(r,e);e+=4;var b=a.readUint(r,e);e+=4,p[g]={offset:_,length:b}}for(v=0;v<o.length;v++){var w=o[v];p[w]&&(h[w.trim()]=t[w.trim()].parse(r,p[w].offset,p[w].length,h))}return h},_tabOffset:function(r,e,a){for(var s=t._bin,l=s.readUshort(r,a+4),o=a+12,h=0;h<l;h++){var p=s.readASCII(r,o,4);o+=4,s.readUint(r,o),o+=4;var v=s.readUint(r,o);if(o+=4,s.readUint(r,o),o+=4,p==e)return v}return 0}};t._bin={readFixed:function(r,e){return(r[e]<<8|r[e+1])+(r[e+2]<<8|r[e+3])/65540},readF2dot14:function(r,e){return t._bin.readShort(r,e)/16384},readInt:function(r,e){return t._bin._view(r).getInt32(e)},readInt8:function(r,e){return t._bin._view(r).getInt8(e)},readShort:function(r,e){return t._bin._view(r).getInt16(e)},readUshort:function(r,e){return t._bin._view(r).getUint16(e)},readUshorts:function(r,e,a){for(var s=[],l=0;l<a;l++)s.push(t._bin.readUshort(r,e+2*l));return s},readUint:function(r,e){return t._bin._view(r).getUint32(e)},readUint64:function(r,e){return 4294967296*t._bin.readUint(r,e)+t._bin.readUint(r,e+4)},readASCII:function(r,e,a){for(var s="",l=0;l<a;l++)s+=String.fromCharCode(r[e+l]);return s},readUnicode:function(r,e,a){for(var s="",l=0;l<a;l++){var o=r[e++]<<8|r[e++];s+=String.fromCharCode(o)}return s},_tdec:typeof window<"u"&&window.TextDecoder?new window.TextDecoder:null,readUTF8:function(r,e,a){var s=t._bin._tdec;return s&&e==0&&a==r.length?s.decode(r):t._bin.readASCII(r,e,a)},readBytes:function(r,e,a){for(var s=[],l=0;l<a;l++)s.push(r[e+l]);return s},readASCIIArray:function(r,e,a){for(var s=[],l=0;l<a;l++)s.push(String.fromCharCode(r[e+l]));return s},_view:function(r){return r._dataView||(r._dataView=r.buffer?new DataView(r.buffer,r.byteOffset,r.byteLength):new DataView(new Uint8Array(r).buffer))}},t._lctf={},t._lctf.parse=function(r,e,a,s,l){var o=t._bin,h={},p=e;o.readFixed(r,e),e+=4;var v=o.readUshort(r,e);e+=2;var g=o.readUshort(r,e);e+=2;var _=o.readUshort(r,e);return e+=2,h.scriptList=t._lctf.readScriptList(r,p+v),h.featureList=t._lctf.readFeatureList(r,p+g),h.lookupList=t._lctf.readLookupList(r,p+_,l),h},t._lctf.readLookupList=function(r,e,a){var s=t._bin,l=e,o=[],h=s.readUshort(r,e);e+=2;for(var p=0;p<h;p++){var v=s.readUshort(r,e);e+=2;var g=t._lctf.readLookupTable(r,l+v,a);o.push(g)}return o},t._lctf.readLookupTable=function(r,e,a){var s=t._bin,l=e,o={tabs:[]};o.ltype=s.readUshort(r,e),e+=2,o.flag=s.readUshort(r,e),e+=2;var h=s.readUshort(r,e);e+=2;for(var p=o.ltype,v=0;v<h;v++){var g=s.readUshort(r,e);e+=2;var _=a(r,p,l+g,o);o.tabs.push(_)}return o},t._lctf.numOfOnes=function(r){for(var e=0,a=0;a<32;a++)(r>>>a&1)!=0&&e++;return e},t._lctf.readClassDef=function(r,e){var a=t._bin,s=[],l=a.readUshort(r,e);if(e+=2,l==1){var o=a.readUshort(r,e);e+=2;var h=a.readUshort(r,e);e+=2;for(var p=0;p<h;p++)s.push(o+p),s.push(o+p),s.push(a.readUshort(r,e)),e+=2}if(l==2){var v=a.readUshort(r,e);for(e+=2,p=0;p<v;p++)s.push(a.readUshort(r,e)),e+=2,s.push(a.readUshort(r,e)),e+=2,s.push(a.readUshort(r,e)),e+=2}return s},t._lctf.getInterval=function(r,e){for(var a=0;a<r.length;a+=3){var s=r[a],l=r[a+1];if(r[a+2],s<=e&&e<=l)return a}return-1},t._lctf.readCoverage=function(r,e){var a=t._bin,s={};s.fmt=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);return e+=2,s.fmt==1&&(s.tab=a.readUshorts(r,e,l)),s.fmt==2&&(s.tab=a.readUshorts(r,e,3*l)),s},t._lctf.coverageIndex=function(r,e){var a=r.tab;if(r.fmt==1)return a.indexOf(e);if(r.fmt==2){var s=t._lctf.getInterval(a,e);if(s!=-1)return a[s+2]+(e-a[s])}return-1},t._lctf.readFeatureList=function(r,e){var a=t._bin,s=e,l=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readASCII(r,e,4);e+=4;var v=a.readUshort(r,e);e+=2;var g=t._lctf.readFeatureTable(r,s+v);g.tag=p.trim(),l.push(g)}return l},t._lctf.readFeatureTable=function(r,e){var a=t._bin,s=e,l={},o=a.readUshort(r,e);e+=2,o>0&&(l.featureParams=s+o);var h=a.readUshort(r,e);e+=2,l.tab=[];for(var p=0;p<h;p++)l.tab.push(a.readUshort(r,e+2*p));return l},t._lctf.readScriptList=function(r,e){var a=t._bin,s=e,l={},o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readASCII(r,e,4);e+=4;var v=a.readUshort(r,e);e+=2,l[p.trim()]=t._lctf.readScriptTable(r,s+v)}return l},t._lctf.readScriptTable=function(r,e){var a=t._bin,s=e,l={},o=a.readUshort(r,e);e+=2,o>0&&(l.default=t._lctf.readLangSysTable(r,s+o));var h=a.readUshort(r,e);e+=2;for(var p=0;p<h;p++){var v=a.readASCII(r,e,4);e+=4;var g=a.readUshort(r,e);e+=2,l[v.trim()]=t._lctf.readLangSysTable(r,s+g)}return l},t._lctf.readLangSysTable=function(r,e){var a=t._bin,s={};a.readUshort(r,e),e+=2,s.reqFeature=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);return e+=2,s.features=a.readUshorts(r,e,l),s},t.CFF={},t.CFF.parse=function(r,e,a){var s=t._bin;(r=new Uint8Array(r.buffer,e,a))[e=0],r[++e],r[++e],r[++e],e++;var l=[];e=t.CFF.readIndex(r,e,l);for(var o=[],h=0;h<l.length-1;h++)o.push(s.readASCII(r,e+l[h],l[h+1]-l[h]));e+=l[l.length-1];var p=[];e=t.CFF.readIndex(r,e,p);var v=[];for(h=0;h<p.length-1;h++)v.push(t.CFF.readDict(r,e+p[h],e+p[h+1]));e+=p[p.length-1];var g=v[0],_=[];e=t.CFF.readIndex(r,e,_);var b=[];for(h=0;h<_.length-1;h++)b.push(s.readASCII(r,e+_[h],_[h+1]-_[h]));if(e+=_[_.length-1],t.CFF.readSubrs(r,e,g),g.CharStrings){e=g.CharStrings,_=[],e=t.CFF.readIndex(r,e,_);var w=[];for(h=0;h<_.length-1;h++)w.push(s.readBytes(r,e+_[h],_[h+1]-_[h]));g.CharStrings=w}if(g.ROS){e=g.FDArray;var x=[];for(e=t.CFF.readIndex(r,e,x),g.FDArray=[],h=0;h<x.length-1;h++){var P=t.CFF.readDict(r,e+x[h],e+x[h+1]);t.CFF._readFDict(r,P,b),g.FDArray.push(P)}e+=x[x.length-1],e=g.FDSelect,g.FDSelect=[];var C=r[e];if(e++,C!=3)throw C;var y=s.readUshort(r,e);for(e+=2,h=0;h<y+1;h++)g.FDSelect.push(s.readUshort(r,e),r[e+2]),e+=3}return g.Encoding&&(g.Encoding=t.CFF.readEncoding(r,g.Encoding,g.CharStrings.length)),g.charset&&(g.charset=t.CFF.readCharset(r,g.charset,g.CharStrings.length)),t.CFF._readFDict(r,g,b),g},t.CFF._readFDict=function(r,e,a){var s;for(var l in e.Private&&(s=e.Private[1],e.Private=t.CFF.readDict(r,s,s+e.Private[0]),e.Private.Subrs&&t.CFF.readSubrs(r,s+e.Private.Subrs,e.Private)),e)["FamilyName","FontName","FullName","Notice","version","Copyright"].indexOf(l)!=-1&&(e[l]=a[e[l]-426+35])},t.CFF.readSubrs=function(r,e,a){var s=t._bin,l=[];e=t.CFF.readIndex(r,e,l);var o,h=l.length;o=h<1240?107:h<33900?1131:32768,a.Bias=o,a.Subrs=[];for(var p=0;p<l.length-1;p++)a.Subrs.push(s.readBytes(r,e+l[p],l[p+1]-l[p]))},t.CFF.tableSE=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,0,111,112,113,114,0,115,116,117,118,119,120,121,122,0,123,0,124,125,126,127,128,129,130,131,0,132,133,0,134,135,136,137,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,138,0,139,0,0,0,0,140,141,142,143,0,0,0,0,0,144,0,0,0,145,0,0,146,147,148,149,0,0,0,0],t.CFF.glyphByUnicode=function(r,e){for(var a=0;a<r.charset.length;a++)if(r.charset[a]==e)return a;return-1},t.CFF.glyphBySE=function(r,e){return e<0||e>255?-1:t.CFF.glyphByUnicode(r,t.CFF.tableSE[e])},t.CFF.readEncoding=function(r,e,a){t._bin;var s=[".notdef"],l=r[e];if(e++,l!=0)throw"error: unknown encoding format: "+l;var o=r[e];e++;for(var h=0;h<o;h++)s.push(r[e+h]);return s},t.CFF.readCharset=function(r,e,a){var s=t._bin,l=[".notdef"],o=r[e];if(e++,o==0)for(var h=0;h<a;h++){var p=s.readUshort(r,e);e+=2,l.push(p)}else{if(o!=1&&o!=2)throw"error: format: "+o;for(;l.length<a;){p=s.readUshort(r,e),e+=2;var v=0;for(o==1?(v=r[e],e++):(v=s.readUshort(r,e),e+=2),h=0;h<=v;h++)l.push(p),p++}}return l},t.CFF.readIndex=function(r,e,a){var s=t._bin,l=s.readUshort(r,e)+1,o=r[e+=2];if(e++,o==1)for(var h=0;h<l;h++)a.push(r[e+h]);else if(o==2)for(h=0;h<l;h++)a.push(s.readUshort(r,e+2*h));else if(o==3)for(h=0;h<l;h++)a.push(16777215&s.readUint(r,e+3*h-1));else if(l!=1)throw"unsupported offset size: "+o+", count: "+l;return(e+=l*o)-1},t.CFF.getCharString=function(r,e,a){var s=t._bin,l=r[e],o=r[e+1];r[e+2],r[e+3],r[e+4];var h=1,p=null,v=null;l<=20&&(p=l,h=1),l==12&&(p=100*l+o,h=2),21<=l&&l<=27&&(p=l,h=1),l==28&&(v=s.readShort(r,e+1),h=3),29<=l&&l<=31&&(p=l,h=1),32<=l&&l<=246&&(v=l-139,h=1),247<=l&&l<=250&&(v=256*(l-247)+o+108,h=2),251<=l&&l<=254&&(v=256*-(l-251)-o-108,h=2),l==255&&(v=s.readInt(r,e+1)/65535,h=5),a.val=v??"o"+p,a.size=h},t.CFF.readCharString=function(r,e,a){for(var s=e+a,l=t._bin,o=[];e<s;){var h=r[e],p=r[e+1];r[e+2],r[e+3],r[e+4];var v=1,g=null,_=null;h<=20&&(g=h,v=1),h==12&&(g=100*h+p,v=2),h!=19&&h!=20||(g=h,v=2),21<=h&&h<=27&&(g=h,v=1),h==28&&(_=l.readShort(r,e+1),v=3),29<=h&&h<=31&&(g=h,v=1),32<=h&&h<=246&&(_=h-139,v=1),247<=h&&h<=250&&(_=256*(h-247)+p+108,v=2),251<=h&&h<=254&&(_=256*-(h-251)-p-108,v=2),h==255&&(_=l.readInt(r,e+1)/65535,v=5),o.push(_??"o"+g),e+=v}return o},t.CFF.readDict=function(r,e,a){for(var s=t._bin,l={},o=[];e<a;){var h=r[e],p=r[e+1];r[e+2],r[e+3],r[e+4];var v=1,g=null,_=null;if(h==28&&(_=s.readShort(r,e+1),v=3),h==29&&(_=s.readInt(r,e+1),v=5),32<=h&&h<=246&&(_=h-139,v=1),247<=h&&h<=250&&(_=256*(h-247)+p+108,v=2),251<=h&&h<=254&&(_=256*-(h-251)-p-108,v=2),h==255)throw _=s.readInt(r,e+1)/65535,v=5,"unknown number";if(h==30){var b=[];for(v=1;;){var w=r[e+v];v++;var x=w>>4,P=15&w;if(x!=15&&b.push(x),P!=15&&b.push(P),P==15)break}for(var C="",y=[0,1,2,3,4,5,6,7,8,9,".","e","e-","reserved","-","endOfNumber"],k=0;k<b.length;k++)C+=y[b[k]];_=parseFloat(C)}h<=21&&(g=["version","Notice","FullName","FamilyName","Weight","FontBBox","BlueValues","OtherBlues","FamilyBlues","FamilyOtherBlues","StdHW","StdVW","escape","UniqueID","XUID","charset","Encoding","CharStrings","Private","Subrs","defaultWidthX","nominalWidthX"][h],v=1,h==12&&(g=["Copyright","isFixedPitch","ItalicAngle","UnderlinePosition","UnderlineThickness","PaintType","CharstringType","FontMatrix","StrokeWidth","BlueScale","BlueShift","BlueFuzz","StemSnapH","StemSnapV","ForceBold",0,0,"LanguageGroup","ExpansionFactor","initialRandomSeed","SyntheticBase","PostScript","BaseFontName","BaseFontBlend",0,0,0,0,0,0,"ROS","CIDFontVersion","CIDFontRevision","CIDFontType","CIDCount","UIDBase","FDArray","FDSelect","FontName"][p],v=2)),g!=null?(l[g]=o.length==1?o[0]:o,o=[]):o.push(_),e+=v}return l},t.cmap={},t.cmap.parse=function(r,e,a){r=new Uint8Array(r.buffer,e,a),e=0;var s=t._bin,l={};s.readUshort(r,e),e+=2;var o=s.readUshort(r,e);e+=2;var h=[];l.tables=[];for(var p=0;p<o;p++){var v=s.readUshort(r,e);e+=2;var g=s.readUshort(r,e);e+=2;var _=s.readUint(r,e);e+=4;var b="p"+v+"e"+g,w=h.indexOf(_);if(w==-1){var x;w=l.tables.length,h.push(_);var P=s.readUshort(r,_);P==0?x=t.cmap.parse0(r,_):P==4?x=t.cmap.parse4(r,_):P==6?x=t.cmap.parse6(r,_):P==12?x=t.cmap.parse12(r,_):console.debug("unknown format: "+P,v,g,_),l.tables.push(x)}if(l[b]!=null)throw"multiple tables for one platform+encoding";l[b]=w}return l},t.cmap.parse0=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2,s.map=[];for(var o=0;o<l-6;o++)s.map.push(r[e+o]);return s},t.cmap.parse4=function(r,e){var a=t._bin,s=e,l={};l.format=a.readUshort(r,e),e+=2;var o=a.readUshort(r,e);e+=2,a.readUshort(r,e),e+=2;var h=a.readUshort(r,e);e+=2;var p=h/2;l.searchRange=a.readUshort(r,e),e+=2,l.entrySelector=a.readUshort(r,e),e+=2,l.rangeShift=a.readUshort(r,e),e+=2,l.endCount=a.readUshorts(r,e,p),e+=2*p,e+=2,l.startCount=a.readUshorts(r,e,p),e+=2*p,l.idDelta=[];for(var v=0;v<p;v++)l.idDelta.push(a.readShort(r,e)),e+=2;for(l.idRangeOffset=a.readUshorts(r,e,p),e+=2*p,l.glyphIdArray=[];e<s+o;)l.glyphIdArray.push(a.readUshort(r,e)),e+=2;return l},t.cmap.parse6=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,a.readUshort(r,e),e+=2,s.firstCode=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);e+=2,s.glyphIdArray=[];for(var o=0;o<l;o++)s.glyphIdArray.push(a.readUshort(r,e)),e+=2;return s},t.cmap.parse12=function(r,e){var a=t._bin,s={};s.format=a.readUshort(r,e),e+=2,e+=2,a.readUint(r,e),e+=4,a.readUint(r,e),e+=4;var l=a.readUint(r,e);e+=4,s.groups=[];for(var o=0;o<l;o++){var h=e+12*o,p=a.readUint(r,h+0),v=a.readUint(r,h+4),g=a.readUint(r,h+8);s.groups.push([p,v,g])}return s},t.glyf={},t.glyf.parse=function(r,e,a,s){for(var l=[],o=0;o<s.maxp.numGlyphs;o++)l.push(null);return l},t.glyf._parseGlyf=function(r,e){var a=t._bin,s=r._data,l=t._tabOffset(s,"glyf",r._offset)+r.loca[e];if(r.loca[e]==r.loca[e+1])return null;var o={};if(o.noc=a.readShort(s,l),l+=2,o.xMin=a.readShort(s,l),l+=2,o.yMin=a.readShort(s,l),l+=2,o.xMax=a.readShort(s,l),l+=2,o.yMax=a.readShort(s,l),l+=2,o.xMin>=o.xMax||o.yMin>=o.yMax)return null;if(o.noc>0){o.endPts=[];for(var h=0;h<o.noc;h++)o.endPts.push(a.readUshort(s,l)),l+=2;var p=a.readUshort(s,l);if(l+=2,s.length-l<p)return null;o.instructions=a.readBytes(s,l,p),l+=p;var v=o.endPts[o.noc-1]+1;for(o.flags=[],h=0;h<v;h++){var g=s[l];if(l++,o.flags.push(g),(8&g)!=0){var _=s[l];l++;for(var b=0;b<_;b++)o.flags.push(g),h++}}for(o.xs=[],h=0;h<v;h++){var w=(2&o.flags[h])!=0,x=(16&o.flags[h])!=0;w?(o.xs.push(x?s[l]:-s[l]),l++):x?o.xs.push(0):(o.xs.push(a.readShort(s,l)),l+=2)}for(o.ys=[],h=0;h<v;h++)w=(4&o.flags[h])!=0,x=(32&o.flags[h])!=0,w?(o.ys.push(x?s[l]:-s[l]),l++):x?o.ys.push(0):(o.ys.push(a.readShort(s,l)),l+=2);var P=0,C=0;for(h=0;h<v;h++)P+=o.xs[h],C+=o.ys[h],o.xs[h]=P,o.ys[h]=C}else{var y;o.parts=[];do{y=a.readUshort(s,l),l+=2;var k={m:{a:1,b:0,c:0,d:1,tx:0,ty:0},p1:-1,p2:-1};if(o.parts.push(k),k.glyphIndex=a.readUshort(s,l),l+=2,1&y){var E=a.readShort(s,l);l+=2;var T=a.readShort(s,l);l+=2}else E=a.readInt8(s,l),l++,T=a.readInt8(s,l),l++;2&y?(k.m.tx=E,k.m.ty=T):(k.p1=E,k.p2=T),8&y?(k.m.a=k.m.d=a.readF2dot14(s,l),l+=2):64&y?(k.m.a=a.readF2dot14(s,l),l+=2,k.m.d=a.readF2dot14(s,l),l+=2):128&y&&(k.m.a=a.readF2dot14(s,l),l+=2,k.m.b=a.readF2dot14(s,l),l+=2,k.m.c=a.readF2dot14(s,l),l+=2,k.m.d=a.readF2dot14(s,l),l+=2)}while(32&y);if(256&y){var D=a.readUshort(s,l);for(l+=2,o.instr=[],h=0;h<D;h++)o.instr.push(s[l]),l++}}return o},t.GDEF={},t.GDEF.parse=function(r,e,a,s){var l=e;e+=4;var o=t._bin.readUshort(r,e);return{glyphClassDef:o===0?null:t._lctf.readClassDef(r,l+o)}},t.GPOS={},t.GPOS.parse=function(r,e,a,s){return t._lctf.parse(r,e,a,s,t.GPOS.subt)},t.GPOS.subt=function(r,e,a,s){var l=t._bin,o=a,h={};if(h.fmt=l.readUshort(r,a),a+=2,e==1||e==2||e==3||e==7||e==8&&h.fmt<=2){var p=l.readUshort(r,a);a+=2,h.coverage=t._lctf.readCoverage(r,p+o)}if(e==1&&h.fmt==1){var v=l.readUshort(r,a);a+=2,v!=0&&(h.pos=t.GPOS.readValueRecord(r,a,v))}else if(e==2&&h.fmt>=1&&h.fmt<=2){v=l.readUshort(r,a),a+=2;var g=l.readUshort(r,a);a+=2;var _=t._lctf.numOfOnes(v),b=t._lctf.numOfOnes(g);if(h.fmt==1){h.pairsets=[];var w=l.readUshort(r,a);a+=2;for(var x=0;x<w;x++){var P=o+l.readUshort(r,a);a+=2;var C=l.readUshort(r,P);P+=2;for(var y=[],k=0;k<C;k++){var E=l.readUshort(r,P);P+=2,v!=0&&(M=t.GPOS.readValueRecord(r,P,v),P+=2*_),g!=0&&(L=t.GPOS.readValueRecord(r,P,g),P+=2*b),y.push({gid2:E,val1:M,val2:L})}h.pairsets.push(y)}}if(h.fmt==2){var T=l.readUshort(r,a);a+=2;var D=l.readUshort(r,a);a+=2;var O=l.readUshort(r,a);a+=2;var F=l.readUshort(r,a);for(a+=2,h.classDef1=t._lctf.readClassDef(r,o+T),h.classDef2=t._lctf.readClassDef(r,o+D),h.matrix=[],x=0;x<O;x++){var J=[];for(k=0;k<F;k++){var M=null,L=null;v!=0&&(M=t.GPOS.readValueRecord(r,a,v),a+=2*_),g!=0&&(L=t.GPOS.readValueRecord(r,a,g),a+=2*b),J.push({val1:M,val2:L})}h.matrix.push(J)}}}else if(e==4&&h.fmt==1)h.markCoverage=t._lctf.readCoverage(r,l.readUshort(r,a)+o),h.baseCoverage=t._lctf.readCoverage(r,l.readUshort(r,a+2)+o),h.markClassCount=l.readUshort(r,a+4),h.markArray=t.GPOS.readMarkArray(r,l.readUshort(r,a+6)+o),h.baseArray=t.GPOS.readBaseArray(r,l.readUshort(r,a+8)+o,h.markClassCount);else if(e==6&&h.fmt==1)h.mark1Coverage=t._lctf.readCoverage(r,l.readUshort(r,a)+o),h.mark2Coverage=t._lctf.readCoverage(r,l.readUshort(r,a+2)+o),h.markClassCount=l.readUshort(r,a+4),h.mark1Array=t.GPOS.readMarkArray(r,l.readUshort(r,a+6)+o),h.mark2Array=t.GPOS.readBaseArray(r,l.readUshort(r,a+8)+o,h.markClassCount);else{if(e==9&&h.fmt==1){var A=l.readUshort(r,a);a+=2;var B=l.readUint(r,a);if(a+=4,s.ltype==9)s.ltype=A;else if(s.ltype!=A)throw"invalid extension substitution";return t.GPOS.subt(r,s.ltype,o+B)}console.debug("unsupported GPOS table LookupType",e,"format",h.fmt)}return h},t.GPOS.readValueRecord=function(r,e,a){var s=t._bin,l=[];return l.push(1&a?s.readShort(r,e):0),e+=1&a?2:0,l.push(2&a?s.readShort(r,e):0),e+=2&a?2:0,l.push(4&a?s.readShort(r,e):0),e+=4&a?2:0,l.push(8&a?s.readShort(r,e):0),e+=8&a?2:0,l},t.GPOS.readBaseArray=function(r,e,a){var s=t._bin,l=[],o=e,h=s.readUshort(r,e);e+=2;for(var p=0;p<h;p++){for(var v=[],g=0;g<a;g++)v.push(t.GPOS.readAnchorRecord(r,o+s.readUshort(r,e))),e+=2;l.push(v)}return l},t.GPOS.readMarkArray=function(r,e){var a=t._bin,s=[],l=e,o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=t.GPOS.readAnchorRecord(r,a.readUshort(r,e+2)+l);p.markClass=a.readUshort(r,e),s.push(p),e+=4}return s},t.GPOS.readAnchorRecord=function(r,e){var a=t._bin,s={};return s.fmt=a.readUshort(r,e),s.x=a.readShort(r,e+2),s.y=a.readShort(r,e+4),s},t.GSUB={},t.GSUB.parse=function(r,e,a,s){return t._lctf.parse(r,e,a,s,t.GSUB.subt)},t.GSUB.subt=function(r,e,a,s){var l=t._bin,o=a,h={};if(h.fmt=l.readUshort(r,a),a+=2,e!=1&&e!=2&&e!=4&&e!=5&&e!=6)return null;if(e==1||e==2||e==4||e==5&&h.fmt<=2||e==6&&h.fmt<=2){var p=l.readUshort(r,a);a+=2,h.coverage=t._lctf.readCoverage(r,o+p)}if(e==1&&h.fmt>=1&&h.fmt<=2){if(h.fmt==1)h.delta=l.readShort(r,a),a+=2;else if(h.fmt==2){var v=l.readUshort(r,a);a+=2,h.newg=l.readUshorts(r,a,v),a+=2*h.newg.length}}else if(e==2&&h.fmt==1){v=l.readUshort(r,a),a+=2,h.seqs=[];for(var g=0;g<v;g++){var _=l.readUshort(r,a)+o;a+=2;var b=l.readUshort(r,_);h.seqs.push(l.readUshorts(r,_+2,b))}}else if(e==4)for(h.vals=[],v=l.readUshort(r,a),a+=2,g=0;g<v;g++){var w=l.readUshort(r,a);a+=2,h.vals.push(t.GSUB.readLigatureSet(r,o+w))}else if(e==5&&h.fmt==2){if(h.fmt==2){var x=l.readUshort(r,a);a+=2,h.cDef=t._lctf.readClassDef(r,o+x),h.scset=[];var P=l.readUshort(r,a);for(a+=2,g=0;g<P;g++){var C=l.readUshort(r,a);a+=2,h.scset.push(C==0?null:t.GSUB.readSubClassSet(r,o+C))}}}else if(e==6&&h.fmt==3){if(h.fmt==3){for(g=0;g<3;g++){v=l.readUshort(r,a),a+=2;for(var y=[],k=0;k<v;k++)y.push(t._lctf.readCoverage(r,o+l.readUshort(r,a+2*k)));a+=2*v,g==0&&(h.backCvg=y),g==1&&(h.inptCvg=y),g==2&&(h.ahedCvg=y)}v=l.readUshort(r,a),a+=2,h.lookupRec=t.GSUB.readSubstLookupRecords(r,a,v)}}else{if(e==7&&h.fmt==1){var E=l.readUshort(r,a);a+=2;var T=l.readUint(r,a);if(a+=4,s.ltype==9)s.ltype=E;else if(s.ltype!=E)throw"invalid extension substitution";return t.GSUB.subt(r,s.ltype,o+T)}console.debug("unsupported GSUB table LookupType",e,"format",h.fmt)}return h},t.GSUB.readSubClassSet=function(r,e){var a=t._bin.readUshort,s=e,l=[],o=a(r,e);e+=2;for(var h=0;h<o;h++){var p=a(r,e);e+=2,l.push(t.GSUB.readSubClassRule(r,s+p))}return l},t.GSUB.readSubClassRule=function(r,e){var a=t._bin.readUshort,s={},l=a(r,e),o=a(r,e+=2);e+=2,s.input=[];for(var h=0;h<l-1;h++)s.input.push(a(r,e)),e+=2;return s.substLookupRecords=t.GSUB.readSubstLookupRecords(r,e,o),s},t.GSUB.readSubstLookupRecords=function(r,e,a){for(var s=t._bin.readUshort,l=[],o=0;o<a;o++)l.push(s(r,e),s(r,e+2)),e+=4;return l},t.GSUB.readChainSubClassSet=function(r,e){var a=t._bin,s=e,l=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readUshort(r,e);e+=2,l.push(t.GSUB.readChainSubClassRule(r,s+p))}return l},t.GSUB.readChainSubClassRule=function(r,e){for(var a=t._bin,s={},l=["backtrack","input","lookahead"],o=0;o<l.length;o++){var h=a.readUshort(r,e);e+=2,o==1&&h--,s[l[o]]=a.readUshorts(r,e,h),e+=2*s[l[o]].length}return h=a.readUshort(r,e),e+=2,s.subst=a.readUshorts(r,e,2*h),e+=2*s.subst.length,s},t.GSUB.readLigatureSet=function(r,e){var a=t._bin,s=e,l=[],o=a.readUshort(r,e);e+=2;for(var h=0;h<o;h++){var p=a.readUshort(r,e);e+=2,l.push(t.GSUB.readLigature(r,s+p))}return l},t.GSUB.readLigature=function(r,e){var a=t._bin,s={chain:[]};s.nglyph=a.readUshort(r,e),e+=2;var l=a.readUshort(r,e);e+=2;for(var o=0;o<l-1;o++)s.chain.push(a.readUshort(r,e)),e+=2;return s},t.head={},t.head.parse=function(r,e,a){var s=t._bin,l={};return s.readFixed(r,e),e+=4,l.fontRevision=s.readFixed(r,e),e+=4,s.readUint(r,e),e+=4,s.readUint(r,e),e+=4,l.flags=s.readUshort(r,e),e+=2,l.unitsPerEm=s.readUshort(r,e),e+=2,l.created=s.readUint64(r,e),e+=8,l.modified=s.readUint64(r,e),e+=8,l.xMin=s.readShort(r,e),e+=2,l.yMin=s.readShort(r,e),e+=2,l.xMax=s.readShort(r,e),e+=2,l.yMax=s.readShort(r,e),e+=2,l.macStyle=s.readUshort(r,e),e+=2,l.lowestRecPPEM=s.readUshort(r,e),e+=2,l.fontDirectionHint=s.readShort(r,e),e+=2,l.indexToLocFormat=s.readShort(r,e),e+=2,l.glyphDataFormat=s.readShort(r,e),e+=2,l},t.hhea={},t.hhea.parse=function(r,e,a){var s=t._bin,l={};return s.readFixed(r,e),e+=4,l.ascender=s.readShort(r,e),e+=2,l.descender=s.readShort(r,e),e+=2,l.lineGap=s.readShort(r,e),e+=2,l.advanceWidthMax=s.readUshort(r,e),e+=2,l.minLeftSideBearing=s.readShort(r,e),e+=2,l.minRightSideBearing=s.readShort(r,e),e+=2,l.xMaxExtent=s.readShort(r,e),e+=2,l.caretSlopeRise=s.readShort(r,e),e+=2,l.caretSlopeRun=s.readShort(r,e),e+=2,l.caretOffset=s.readShort(r,e),e+=2,e+=8,l.metricDataFormat=s.readShort(r,e),e+=2,l.numberOfHMetrics=s.readUshort(r,e),e+=2,l},t.hmtx={},t.hmtx.parse=function(r,e,a,s){for(var l=t._bin,o={aWidth:[],lsBearing:[]},h=0,p=0,v=0;v<s.maxp.numGlyphs;v++)v<s.hhea.numberOfHMetrics&&(h=l.readUshort(r,e),e+=2,p=l.readShort(r,e),e+=2),o.aWidth.push(h),o.lsBearing.push(p);return o},t.kern={},t.kern.parse=function(r,e,a,s){var l=t._bin,o=l.readUshort(r,e);if(e+=2,o==1)return t.kern.parseV1(r,e-2,a,s);var h=l.readUshort(r,e);e+=2;for(var p={glyph1:[],rval:[]},v=0;v<h;v++){e+=2,a=l.readUshort(r,e),e+=2;var g=l.readUshort(r,e);e+=2;var _=g>>>8;if((_&=15)!=0)throw"unknown kern table format: "+_;e=t.kern.readFormat0(r,e,p)}return p},t.kern.parseV1=function(r,e,a,s){var l=t._bin;l.readFixed(r,e),e+=4;var o=l.readUint(r,e);e+=4;for(var h={glyph1:[],rval:[]},p=0;p<o;p++){l.readUint(r,e),e+=4;var v=l.readUshort(r,e);e+=2,l.readUshort(r,e),e+=2;var g=v>>>8;if((g&=15)!=0)throw"unknown kern table format: "+g;e=t.kern.readFormat0(r,e,h)}return h},t.kern.readFormat0=function(r,e,a){var s=t._bin,l=-1,o=s.readUshort(r,e);e+=2,s.readUshort(r,e),e+=2,s.readUshort(r,e),e+=2,s.readUshort(r,e),e+=2;for(var h=0;h<o;h++){var p=s.readUshort(r,e);e+=2;var v=s.readUshort(r,e);e+=2;var g=s.readShort(r,e);e+=2,p!=l&&(a.glyph1.push(p),a.rval.push({glyph2:[],vals:[]}));var _=a.rval[a.rval.length-1];_.glyph2.push(v),_.vals.push(g),l=p}return e},t.loca={},t.loca.parse=function(r,e,a,s){var l=t._bin,o=[],h=s.head.indexToLocFormat,p=s.maxp.numGlyphs+1;if(h==0)for(var v=0;v<p;v++)o.push(l.readUshort(r,e+(v<<1))<<1);if(h==1)for(v=0;v<p;v++)o.push(l.readUint(r,e+(v<<2)));return o},t.maxp={},t.maxp.parse=function(r,e,a){var s=t._bin,l={},o=s.readUint(r,e);return e+=4,l.numGlyphs=s.readUshort(r,e),e+=2,o==65536&&(l.maxPoints=s.readUshort(r,e),e+=2,l.maxContours=s.readUshort(r,e),e+=2,l.maxCompositePoints=s.readUshort(r,e),e+=2,l.maxCompositeContours=s.readUshort(r,e),e+=2,l.maxZones=s.readUshort(r,e),e+=2,l.maxTwilightPoints=s.readUshort(r,e),e+=2,l.maxStorage=s.readUshort(r,e),e+=2,l.maxFunctionDefs=s.readUshort(r,e),e+=2,l.maxInstructionDefs=s.readUshort(r,e),e+=2,l.maxStackElements=s.readUshort(r,e),e+=2,l.maxSizeOfInstructions=s.readUshort(r,e),e+=2,l.maxComponentElements=s.readUshort(r,e),e+=2,l.maxComponentDepth=s.readUshort(r,e),e+=2),l},t.name={},t.name.parse=function(r,e,a){var s=t._bin,l={};s.readUshort(r,e),e+=2;var o=s.readUshort(r,e);e+=2,s.readUshort(r,e);for(var h,p=["copyright","fontFamily","fontSubfamily","ID","fullName","version","postScriptName","trademark","manufacturer","designer","description","urlVendor","urlDesigner","licence","licenceURL","---","typoFamilyName","typoSubfamilyName","compatibleFull","sampleText","postScriptCID","wwsFamilyName","wwsSubfamilyName","lightPalette","darkPalette"],v=e+=2,g=0;g<o;g++){var _=s.readUshort(r,e);e+=2;var b=s.readUshort(r,e);e+=2;var w=s.readUshort(r,e);e+=2;var x=s.readUshort(r,e);e+=2;var P=s.readUshort(r,e);e+=2;var C=s.readUshort(r,e);e+=2;var y,k=p[x],E=v+12*o+C;if(_==0)y=s.readUnicode(r,E,P/2);else if(_==3&&b==0)y=s.readUnicode(r,E,P/2);else if(b==0)y=s.readASCII(r,E,P);else if(b==1)y=s.readUnicode(r,E,P/2);else if(b==3)y=s.readUnicode(r,E,P/2);else{if(_!=1)throw"unknown encoding "+b+", platformID: "+_;y=s.readASCII(r,E,P),console.debug("reading unknown MAC encoding "+b+" as ASCII")}var T="p"+_+","+w.toString(16);l[T]??(l[T]={}),l[T][k!==void 0?k:x]=y,l[T]._lang=w}for(var D in l)if(l[D].postScriptName!=null&&l[D]._lang==1033)return l[D];for(var D in l)if(l[D].postScriptName!=null&&l[D]._lang==0)return l[D];for(var D in l)if(l[D].postScriptName!=null&&l[D]._lang==3084)return l[D];for(var D in l)if(l[D].postScriptName!=null)return l[D];for(var D in l){h=D;break}return console.debug("returning name table with languageID "+l[h]._lang),l[h]},t["OS/2"]={},t["OS/2"].parse=function(r,e,a){var s=t._bin.readUshort(r,e);e+=2;var l={};if(s==0)t["OS/2"].version0(r,e,l);else if(s==1)t["OS/2"].version1(r,e,l);else if(s==2||s==3||s==4)t["OS/2"].version2(r,e,l);else{if(s!=5)throw"unknown OS/2 table version: "+s;t["OS/2"].version5(r,e,l)}return l},t["OS/2"].version0=function(r,e,a){var s=t._bin;return a.xAvgCharWidth=s.readShort(r,e),e+=2,a.usWeightClass=s.readUshort(r,e),e+=2,a.usWidthClass=s.readUshort(r,e),e+=2,a.fsType=s.readUshort(r,e),e+=2,a.ySubscriptXSize=s.readShort(r,e),e+=2,a.ySubscriptYSize=s.readShort(r,e),e+=2,a.ySubscriptXOffset=s.readShort(r,e),e+=2,a.ySubscriptYOffset=s.readShort(r,e),e+=2,a.ySuperscriptXSize=s.readShort(r,e),e+=2,a.ySuperscriptYSize=s.readShort(r,e),e+=2,a.ySuperscriptXOffset=s.readShort(r,e),e+=2,a.ySuperscriptYOffset=s.readShort(r,e),e+=2,a.yStrikeoutSize=s.readShort(r,e),e+=2,a.yStrikeoutPosition=s.readShort(r,e),e+=2,a.sFamilyClass=s.readShort(r,e),e+=2,a.panose=s.readBytes(r,e,10),e+=10,a.ulUnicodeRange1=s.readUint(r,e),e+=4,a.ulUnicodeRange2=s.readUint(r,e),e+=4,a.ulUnicodeRange3=s.readUint(r,e),e+=4,a.ulUnicodeRange4=s.readUint(r,e),e+=4,a.achVendID=[s.readInt8(r,e),s.readInt8(r,e+1),s.readInt8(r,e+2),s.readInt8(r,e+3)],e+=4,a.fsSelection=s.readUshort(r,e),e+=2,a.usFirstCharIndex=s.readUshort(r,e),e+=2,a.usLastCharIndex=s.readUshort(r,e),e+=2,a.sTypoAscender=s.readShort(r,e),e+=2,a.sTypoDescender=s.readShort(r,e),e+=2,a.sTypoLineGap=s.readShort(r,e),e+=2,a.usWinAscent=s.readUshort(r,e),e+=2,a.usWinDescent=s.readUshort(r,e),e+=2},t["OS/2"].version1=function(r,e,a){var s=t._bin;return e=t["OS/2"].version0(r,e,a),a.ulCodePageRange1=s.readUint(r,e),e+=4,a.ulCodePageRange2=s.readUint(r,e),e+=4},t["OS/2"].version2=function(r,e,a){var s=t._bin;return e=t["OS/2"].version1(r,e,a),a.sxHeight=s.readShort(r,e),e+=2,a.sCapHeight=s.readShort(r,e),e+=2,a.usDefault=s.readUshort(r,e),e+=2,a.usBreak=s.readUshort(r,e),e+=2,a.usMaxContext=s.readUshort(r,e),e+=2},t["OS/2"].version5=function(r,e,a){var s=t._bin;return e=t["OS/2"].version2(r,e,a),a.usLowerOpticalPointSize=s.readUshort(r,e),e+=2,a.usUpperOpticalPointSize=s.readUshort(r,e),e+=2},t.post={},t.post.parse=function(r,e,a){var s=t._bin,l={};return l.version=s.readFixed(r,e),e+=4,l.italicAngle=s.readFixed(r,e),e+=4,l.underlinePosition=s.readShort(r,e),e+=2,l.underlineThickness=s.readShort(r,e),e+=2,l},t??={},t.U??(t.U={}),t.U.codeToGlyph=function(r,e){var a=r.cmap,s=-1;if(a.p0e4!=null?s=a.p0e4:a.p3e1!=null?s=a.p3e1:a.p1e0!=null?s=a.p1e0:a.p0e3!=null&&(s=a.p0e3),s==-1)throw"no familiar platform and encoding!";var l=a.tables[s];if(l.format==0)return e>=l.map.length?0:l.map[e];if(l.format==4){for(var o=-1,h=0;h<l.endCount.length;h++)if(e<=l.endCount[h]){o=h;break}return o==-1||l.startCount[o]>e?0:65535&(l.idRangeOffset[o]!=0?l.glyphIdArray[e-l.startCount[o]+(l.idRangeOffset[o]>>1)-(l.idRangeOffset.length-o)]:e+l.idDelta[o])}if(l.format==12){if(e>l.groups[l.groups.length-1][1])return 0;for(h=0;h<l.groups.length;h++){var p=l.groups[h];if(p[0]<=e&&e<=p[1])return p[2]+(e-p[0])}return 0}throw"unknown cmap table format "+l.format},t.U.glyphToPath=function(r,e){var a={cmds:[],crds:[]};if(r.SVG&&r.SVG.entries[e]){var s=r.SVG.entries[e];return s==null?a:(typeof s=="string"&&(s=t.SVG.toPath(s),r.SVG.entries[e]=s),s)}if(r.CFF){var l={x:0,y:0,stack:[],nStems:0,haveWidth:!1,width:r.CFF.Private?r.CFF.Private.defaultWidthX:0,open:!1},o=r.CFF,h=r.CFF.Private;if(o.ROS){for(var p=0;o.FDSelect[p+2]<=e;)p+=2;h=o.FDArray[o.FDSelect[p+1]].Private}t.U._drawCFF(r.CFF.CharStrings[e],l,o,h,a)}else r.glyf&&t.U._drawGlyf(e,r,a);return a},t.U._drawGlyf=function(r,e,a){var s=e.glyf[r];s??=e.glyf[r]=t.glyf._parseGlyf(e,r),s!=null&&(s.noc>-1?t.U._simpleGlyph(s,a):t.U._compoGlyph(s,e,a))},t.U._simpleGlyph=function(r,e){for(var a=0;a<r.noc;a++){for(var s=a==0?0:r.endPts[a-1]+1,l=r.endPts[a],o=s;o<=l;o++){var h=o==s?l:o-1,p=o==l?s:o+1,v=1&r.flags[o],g=1&r.flags[h],_=1&r.flags[p],b=r.xs[o],w=r.ys[o];if(o==s)if(v){if(!g){t.U.P.moveTo(e,b,w);continue}t.U.P.moveTo(e,r.xs[h],r.ys[h])}else g?t.U.P.moveTo(e,r.xs[h],r.ys[h]):t.U.P.moveTo(e,(r.xs[h]+b)/2,(r.ys[h]+w)/2);v?g&&t.U.P.lineTo(e,b,w):_?t.U.P.qcurveTo(e,b,w,r.xs[p],r.ys[p]):t.U.P.qcurveTo(e,b,w,(b+r.xs[p])/2,(w+r.ys[p])/2)}t.U.P.closePath(e)}},t.U._compoGlyph=function(r,e,a){for(var s=0;s<r.parts.length;s++){var l={cmds:[],crds:[]},o=r.parts[s];t.U._drawGlyf(o.glyphIndex,e,l);for(var h=o.m,p=0;p<l.crds.length;p+=2){var v=l.crds[p],g=l.crds[p+1];a.crds.push(v*h.a+g*h.b+h.tx),a.crds.push(v*h.c+g*h.d+h.ty)}for(p=0;p<l.cmds.length;p++)a.cmds.push(l.cmds[p])}},t.U._getGlyphClass=function(r,e){var a=t._lctf.getInterval(e,r);return a==-1?0:e[a+2]},t.U._applySubs=function(r,e,a,s){for(var l=r.length-e-1,o=0;o<a.tabs.length;o++)if(a.tabs[o]!=null){var h,p=a.tabs[o];if(!p.coverage||(h=t._lctf.coverageIndex(p.coverage,r[e]))!=-1){if(a.ltype==1)r[e],p.fmt==1?r[e]=r[e]+p.delta:r[e]=p.newg[h];else if(a.ltype==4)for(var v=p.vals[h],g=0;g<v.length;g++){var _=v[g],b=_.chain.length;if(!(b>l)){for(var w=!0,x=0,P=0;P<b;P++){for(;r[e+x+(1+P)]==-1;)x++;_.chain[P]!=r[e+x+(1+P)]&&(w=!1)}if(w){for(r[e]=_.nglyph,P=0;P<b+x;P++)r[e+P+1]=-1;break}}}else if(a.ltype==5&&p.fmt==2)for(var C=t._lctf.getInterval(p.cDef,r[e]),y=p.cDef[C+2],k=p.scset[y],E=0;E<k.length;E++){var T=k[E],D=T.input;if(!(D.length>l)){for(w=!0,P=0;P<D.length;P++){var O=t._lctf.getInterval(p.cDef,r[e+1+P]);if(C==-1&&p.cDef[O+2]!=D[P]){w=!1;break}}if(w){var F=T.substLookupRecords;for(g=0;g<F.length;g+=2)F[g],F[g+1]}}}else if(a.ltype==6&&p.fmt==3){if(!t.U._glsCovered(r,p.backCvg,e-p.backCvg.length)||!t.U._glsCovered(r,p.inptCvg,e)||!t.U._glsCovered(r,p.ahedCvg,e+p.inptCvg.length))continue;var J=p.lookupRec;for(E=0;E<J.length;E+=2){C=J[E];var M=s[J[E+1]];t.U._applySubs(r,e+C,M,s)}}}}},t.U._glsCovered=function(r,e,a){for(var s=0;s<e.length;s++)if(t._lctf.coverageIndex(e[s],r[a+s])==-1)return!1;return!0},t.U.glyphsToPath=function(r,e,a){for(var s={cmds:[],crds:[]},l=0,o=0;o<e.length;o++){var h=e[o];if(h!=-1){for(var p=o<e.length-1&&e[o+1]!=-1?e[o+1]:0,v=t.U.glyphToPath(r,h),g=0;g<v.crds.length;g+=2)s.crds.push(v.crds[g]+l),s.crds.push(v.crds[g+1]);for(a&&s.cmds.push(a),g=0;g<v.cmds.length;g++)s.cmds.push(v.cmds[g]);a&&s.cmds.push("X"),l+=r.hmtx.aWidth[h],o<e.length-1&&(l+=t.U.getPairAdjustment(r,h,p))}}return s},t.U.P={},t.U.P.moveTo=function(r,e,a){r.cmds.push("M"),r.crds.push(e,a)},t.U.P.lineTo=function(r,e,a){r.cmds.push("L"),r.crds.push(e,a)},t.U.P.curveTo=function(r,e,a,s,l,o,h){r.cmds.push("C"),r.crds.push(e,a,s,l,o,h)},t.U.P.qcurveTo=function(r,e,a,s,l){r.cmds.push("Q"),r.crds.push(e,a,s,l)},t.U.P.closePath=function(r){r.cmds.push("Z")},t.U._drawCFF=function(r,e,a,s,l){for(var o=e.stack,h=e.nStems,p=e.haveWidth,v=e.width,g=e.open,_=0,b=e.x,w=e.y,x=0,P=0,C=0,y=0,k=0,E=0,T=0,D=0,O=0,F=0,J={val:0,size:0};_<r.length;){t.CFF.getCharString(r,_,J);var M=J.val;if(_+=J.size,M=="o1"||M=="o18")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0;else if(M=="o3"||M=="o23")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0;else if(M=="o4")o.length>1&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),g&&t.U.P.closePath(l),w+=o.pop(),t.U.P.moveTo(l,b,w),g=!0;else if(M=="o5")for(;o.length>0;)b+=o.shift(),w+=o.shift(),t.U.P.lineTo(l,b,w);else if(M=="o6"||M=="o7")for(var L=o.length,A=M=="o6",B=0;B<L;B++){var I=o.shift();A?b+=I:w+=I,A=!A,t.U.P.lineTo(l,b,w)}else if(M=="o8"||M=="o24"){L=o.length;for(var ee=0;ee+6<=L;)x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),b=C+o.shift(),w=y+o.shift(),t.U.P.curveTo(l,x,P,C,y,b,w),ee+=6;M=="o24"&&(b+=o.shift(),w+=o.shift(),t.U.P.lineTo(l,b,w))}else{if(M=="o11")break;if(M=="o1234"||M=="o1235"||M=="o1236"||M=="o1237")M=="o1234"&&(P=w,C=(x=b+o.shift())+o.shift(),F=y=P+o.shift(),E=y,D=w,b=(T=(k=(O=C+o.shift())+o.shift())+o.shift())+o.shift(),t.U.P.curveTo(l,x,P,C,y,O,F),t.U.P.curveTo(l,k,E,T,D,b,w)),M=="o1235"&&(x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),O=C+o.shift(),F=y+o.shift(),k=O+o.shift(),E=F+o.shift(),T=k+o.shift(),D=E+o.shift(),b=T+o.shift(),w=D+o.shift(),o.shift(),t.U.P.curveTo(l,x,P,C,y,O,F),t.U.P.curveTo(l,k,E,T,D,b,w)),M=="o1236"&&(x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),F=y=P+o.shift(),E=y,T=(k=(O=C+o.shift())+o.shift())+o.shift(),D=E+o.shift(),b=T+o.shift(),t.U.P.curveTo(l,x,P,C,y,O,F),t.U.P.curveTo(l,k,E,T,D,b,w)),M=="o1237"&&(x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),O=C+o.shift(),F=y+o.shift(),k=O+o.shift(),E=F+o.shift(),T=k+o.shift(),D=E+o.shift(),Math.abs(T-b)>Math.abs(D-w)?b=T+o.shift():w=D+o.shift(),t.U.P.curveTo(l,x,P,C,y,O,F),t.U.P.curveTo(l,k,E,T,D,b,w));else if(M=="o14"){if(o.length>0&&!p&&(v=o.shift()+a.nominalWidthX,p=!0),o.length==4){var H=o.shift(),j=o.shift(),U=o.shift(),R=o.shift(),V=t.CFF.glyphBySE(a,U),N=t.CFF.glyphBySE(a,R);t.U._drawCFF(a.CharStrings[V],e,a,s,l),e.x=H,e.y=j,t.U._drawCFF(a.CharStrings[N],e,a,s,l)}g&&(t.U.P.closePath(l),g=!1)}else if(M=="o19"||M=="o20")o.length%2!=0&&!p&&(v=o.shift()+s.nominalWidthX),h+=o.length>>1,o.length=0,p=!0,_+=h+7>>3;else if(M=="o21")o.length>2&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),w+=o.pop(),b+=o.pop(),g&&t.U.P.closePath(l),t.U.P.moveTo(l,b,w),g=!0;else if(M=="o22")o.length>1&&!p&&(v=o.shift()+s.nominalWidthX,p=!0),b+=o.pop(),g&&t.U.P.closePath(l),t.U.P.moveTo(l,b,w),g=!0;else if(M=="o25"){for(;o.length>6;)b+=o.shift(),w+=o.shift(),t.U.P.lineTo(l,b,w);x=b+o.shift(),P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),b=C+o.shift(),w=y+o.shift(),t.U.P.curveTo(l,x,P,C,y,b,w)}else if(M=="o26")for(o.length%2&&(b+=o.shift());o.length>0;)x=b,P=w+o.shift(),b=C=x+o.shift(),w=(y=P+o.shift())+o.shift(),t.U.P.curveTo(l,x,P,C,y,b,w);else if(M=="o27")for(o.length%2&&(w+=o.shift());o.length>0;)P=w,C=(x=b+o.shift())+o.shift(),y=P+o.shift(),b=C+o.shift(),w=y,t.U.P.curveTo(l,x,P,C,y,b,w);else if(M=="o10"||M=="o29"){var G=M=="o10"?s:a;if(o.length==0)console.debug("error: empty stack");else{var X=o.pop(),W=G.Subrs[X+G.Bias];e.x=b,e.y=w,e.nStems=h,e.haveWidth=p,e.width=v,e.open=g,t.U._drawCFF(W,e,a,s,l),b=e.x,w=e.y,h=e.nStems,p=e.haveWidth,v=e.width,g=e.open}}else if(M=="o30"||M=="o31"){var Y=o.length,re=(ee=0,M=="o31");for(ee+=Y-(L=-3&Y);ee<L;)re?(P=w,C=(x=b+o.shift())+o.shift(),w=(y=P+o.shift())+o.shift(),L-ee==5?(b=C+o.shift(),ee++):b=C,re=!1):(x=b,P=w+o.shift(),C=x+o.shift(),y=P+o.shift(),b=C+o.shift(),L-ee==5?(w=y+o.shift(),ee++):w=y,re=!0),t.U.P.curveTo(l,x,P,C,y,b,w),ee+=4}else{if((M+"").charAt(0)=="o")throw console.debug("Unknown operation: "+M,r),M;o.push(M)}}}e.x=b,e.y=w,e.nStems=h,e.haveWidth=p,e.width=v,e.open=g};var u=t,m={Typr:u};return i.Typr=u,i.default=m,Object.defineProperty(i,"__esModule",{value:!0}),i})({}).Typr}function tv(){return(function(i){var t=Uint8Array,u=Uint16Array,m=Uint32Array,r=new t([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),e=new t([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new t([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),s=function(M,L){for(var A=new u(31),B=0;B<31;++B)A[B]=L+=1<<M[B-1];var I=new m(A[30]);for(B=1;B<30;++B)for(var ee=A[B];ee<A[B+1];++ee)I[ee]=ee-A[B]<<5|B;return[A,I]},l=s(r,2),o=l[0],h=l[1];o[28]=258,h[258]=28;for(var p=s(e,0)[0],v=new u(32768),g=0;g<32768;++g){var _=(43690&g)>>>1|(21845&g)<<1;_=(61680&(_=(52428&_)>>>2|(13107&_)<<2))>>>4|(3855&_)<<4,v[g]=((65280&_)>>>8|(255&_)<<8)>>>1}var b=function(M,L,A){for(var B=M.length,I=0,ee=new u(L);I<B;++I)++ee[M[I]-1];var H,j=new u(L);for(I=0;I<L;++I)j[I]=j[I-1]+ee[I-1]<<1;if(A){H=new u(1<<L);var U=15-L;for(I=0;I<B;++I)if(M[I])for(var R=I<<4|M[I],V=L-M[I],N=j[M[I]-1]++<<V,G=N|(1<<V)-1;N<=G;++N)H[v[N]>>>U]=R}else for(H=new u(B),I=0;I<B;++I)M[I]&&(H[I]=v[j[M[I]-1]++]>>>15-M[I]);return H},w=new t(288);for(g=0;g<144;++g)w[g]=8;for(g=144;g<256;++g)w[g]=9;for(g=256;g<280;++g)w[g]=7;for(g=280;g<288;++g)w[g]=8;var x=new t(32);for(g=0;g<32;++g)x[g]=5;var P=b(w,9,1),C=b(x,5,1),y=function(M){for(var L=M[0],A=1;A<M.length;++A)M[A]>L&&(L=M[A]);return L},k=function(M,L,A){var B=L/8|0;return(M[B]|M[B+1]<<8)>>(7&L)&A},E=function(M,L){var A=L/8|0;return(M[A]|M[A+1]<<8|M[A+2]<<16)>>(7&L)},T=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],D=function(M,L,A){var B=new Error(L||T[M]);if(B.code=M,Error.captureStackTrace&&Error.captureStackTrace(B,D),!A)throw B;return B},O=function(M,L,A){var B=M.length;if(!B||A&&!A.l&&B<5)return L||new t(0);var I=!L||A,ee=!A||A.i;A||(A={}),L||(L=new t(3*B));var H,j=function(xe){var Ee=L.length;if(xe>Ee){var De=new t(Math.max(2*Ee,xe));De.set(L),L=De}},U=A.f||0,R=A.p||0,V=A.b||0,N=A.l,G=A.d,X=A.m,W=A.n,Y=8*B;do{if(!N){A.f=U=k(M,R,1);var re=k(M,R+1,3);if(R+=3,!re){var ge=M[(q=((H=R)/8|0)+(7&H&&1)+4)-4]|M[q-3]<<8,fe=q+ge;if(fe>B){ee&&D(0);break}I&&j(V+ge),L.set(M.subarray(q,fe),V),A.b=V+=ge,A.p=R=8*fe;continue}if(re==1)N=P,G=C,X=9,W=5;else if(re==2){var Q=k(M,R,31)+257,_e=k(M,R+10,15)+4,Me=Q+k(M,R+5,31)+1;R+=14;for(var ue=new t(Me),we=new t(19),me=0;me<_e;++me)we[a[me]]=k(M,R+3*me,7);R+=3*_e;var Z=y(we),de=(1<<Z)-1,pe=b(we,Z,1);for(me=0;me<Me;){var q,Ce=pe[k(M,R,de)];if(R+=15&Ce,(q=Ce>>>4)<16)ue[me++]=q;else{var ie=0,le=0;for(q==16?(le=3+k(M,R,3),R+=2,ie=ue[me-1]):q==17?(le=3+k(M,R,7),R+=3):q==18&&(le=11+k(M,R,127),R+=7);le--;)ue[me++]=ie}}var ce=ue.subarray(0,Q),ye=ue.subarray(Q);X=y(ce),W=y(ye),N=b(ce,X,1),G=b(ye,W,1)}else D(1);if(R>Y){ee&&D(0);break}}I&&j(V+131072);for(var Oe=(1<<X)-1,ae=(1<<W)-1,be=R;;be=R){var ke=(ie=N[E(M,R)&Oe])>>>4;if((R+=15&ie)>Y){ee&&D(0);break}if(ie||D(2),ke<256)L[V++]=ke;else{if(ke==256){be=R,N=null;break}var Be=ke-254;if(ke>264){var Ie=r[me=ke-257];Be=k(M,R,(1<<Ie)-1)+o[me],R+=Ie}var Re=G[E(M,R)&ae],ve=Re>>>4;if(Re||D(3),R+=15&Re,ye=p[ve],ve>3&&(Ie=e[ve],ye+=E(M,R)&(1<<Ie)-1,R+=Ie),R>Y){ee&&D(0);break}I&&j(V+131072);for(var he=V+Be;V<he;V+=4)L[V]=L[V-ye],L[V+1]=L[V+1-ye],L[V+2]=L[V+2-ye],L[V+3]=L[V+3-ye];V=he}}A.l=N,A.p=be,A.b=V,N&&(U=1,A.m=X,A.d=G,A.n=W)}while(!U);return V==L.length?L:(function(xe,Ee,De){(Ee==null||Ee<0)&&(Ee=0),(De==null||De>xe.length)&&(De=xe.length);var Pe=new(xe instanceof u?u:xe instanceof m?m:t)(De-Ee);return Pe.set(xe.subarray(Ee,De)),Pe})(L,0,V)},F=new t(0),J=typeof TextDecoder<"u"&&new TextDecoder;try{J.decode(F,{stream:!0})}catch{}return i.convert_streams=function(M){var L=new DataView(M),A=0;function B(){var Q=L.getUint16(A);return A+=2,Q}function I(){var Q=L.getUint32(A);return A+=4,Q}function ee(Q){ge.setUint16(fe,Q),fe+=2}function H(Q){ge.setUint32(fe,Q),fe+=4}for(var j={signature:I(),flavor:I(),length:I(),numTables:B(),reserved:B(),totalSfntSize:I(),majorVersion:B(),minorVersion:B(),metaOffset:I(),metaLength:I(),metaOrigLength:I(),privOffset:I(),privLength:I()},U=0;Math.pow(2,U)<=j.numTables;)U++;U--;for(var R=16*Math.pow(2,U),V=16*j.numTables-R,N=12,G=[],X=0;X<j.numTables;X++)G.push({tag:I(),offset:I(),compLength:I(),origLength:I(),origChecksum:I()}),N+=16;var W,Y=new Uint8Array(12+16*G.length+G.reduce((function(Q,_e){return Q+_e.origLength+4}),0)),re=Y.buffer,ge=new DataView(re),fe=0;return H(j.flavor),ee(j.numTables),ee(R),ee(U),ee(V),G.forEach((function(Q){H(Q.tag),H(Q.origChecksum),H(N),H(Q.origLength),Q.outOffset=N,(N+=Q.origLength)%4!=0&&(N+=4-N%4)})),G.forEach((function(Q){var _e,Me=M.slice(Q.offset,Q.offset+Q.compLength);if(Q.compLength!=Q.origLength){var ue=new Uint8Array(Q.origLength);_e=new Uint8Array(Me,2),O(_e,ue)}else ue=new Uint8Array(Me);Y.set(ue,Q.outOffset);var we=0;(N=Q.outOffset+Q.origLength)%4!=0&&(we=4-N%4),Y.set(new Uint8Array(we).buffer,Q.outOffset+Q.origLength),W=N+we})),re.slice(0,W)},Object.defineProperty(i,"__esModule",{value:!0}),i})({}).convert_streams}function rv(i,t){const u={M:2,L:2,Q:4,C:6,Z:0},m={C:"18g,ca,368,1kz",D:"17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v",R:"17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6",L:"x9u,jff,a,fd,jv",T:"4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n"},r=1,e=2,a=4,s=8,l=16,o=32;let h;function p(T){if(!h){const D={R:e,L:r,D:a,C:l,U:o,T:s};h=new Map;for(let O in m){let F=0;m[O].split(",").forEach(J=>{let[M,L]=J.split("+");M=parseInt(M,36),L=L?parseInt(L,36):0,h.set(F+=M,D[O]);for(let A=L;A--;)h.set(++F,D[O])})}}return h.get(T)||o}const v=1,g=2,_=3,b=4,w=[null,"isol","init","fina","medi"];function x(T){const D=new Uint8Array(T.length);let O=o,F=v,J=-1;for(let M=0;M<T.length;M++){const L=T.codePointAt(M);let A=p(L)|0,B=v;A&s||(O&21?A&22?(B=_,(F===v||F===_)&&D[J]++):A&33&&(F===g||F===b)&&D[J]--:O&34&&(F===g||F===b)&&D[J]--,F=D[M]=B,O=A,J=M,L>65535&&M++)}return D}function P(T,D){const O=[];for(let J=0;J<D.length;J++){const M=D.codePointAt(J);M>65535&&J++,O.push(i.U.codeToGlyph(T,M))}const F=T.GSUB;if(F){const{lookupList:J,featureList:M}=F;let L;const A=/^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/,B=[];M.forEach(I=>{if(A.test(I.tag))for(let ee=0;ee<I.tab.length;ee++){if(B[I.tab[ee]])continue;B[I.tab[ee]]=!0;const H=J[I.tab[ee]],j=/^(isol|init|fina|medi)$/.test(I.tag);j&&!L&&(L=x(D));for(let U=0;U<O.length;U++)(!L||!j||w[L[U]]===I.tag)&&i.U._applySubs(O,U,H,J)}})}return O}function C(T,D){const O=new Int16Array(D.length*3);let F=0;for(;F<D.length;F++){const A=D[F];if(A===-1)continue;O[F*3+2]=T.hmtx.aWidth[A];const B=T.GPOS;if(B){const I=B.lookupList;for(let ee=0;ee<I.length;ee++){const H=I[ee];for(let j=0;j<H.tabs.length;j++){const U=H.tabs[j];if(H.ltype===1){if(i._lctf.coverageIndex(U.coverage,A)!==-1&&U.pos){L(U.pos,F);break}}else if(H.ltype===2){let R=null,V=J();if(V!==-1){const N=i._lctf.coverageIndex(U.coverage,D[V]);if(N!==-1){if(U.fmt===1){const G=U.pairsets[N];for(let X=0;X<G.length;X++)G[X].gid2===A&&(R=G[X])}else if(U.fmt===2){const G=i.U._getGlyphClass(D[V],U.classDef1),X=i.U._getGlyphClass(A,U.classDef2);R=U.matrix[G][X]}if(R){R.val1&&L(R.val1,V),R.val2&&L(R.val2,F);break}}}}else if(H.ltype===4){const R=i._lctf.coverageIndex(U.markCoverage,A);if(R!==-1){const V=J(M),N=V===-1?-1:i._lctf.coverageIndex(U.baseCoverage,D[V]);if(N!==-1){const G=U.markArray[R],X=U.baseArray[N][G.markClass];O[F*3]=X.x-G.x+O[V*3]-O[V*3+2],O[F*3+1]=X.y-G.y+O[V*3+1];break}}}else if(H.ltype===6){const R=i._lctf.coverageIndex(U.mark1Coverage,A);if(R!==-1){const V=J();if(V!==-1){const N=D[V];if(y(T,N)===3){const G=i._lctf.coverageIndex(U.mark2Coverage,N);if(G!==-1){const X=U.mark1Array[R],W=U.mark2Array[G][X.markClass];O[F*3]=W.x-X.x+O[V*3]-O[V*3+2],O[F*3+1]=W.y-X.y+O[V*3+1];break}}}}}}}}else if(T.kern&&!T.cff){const I=J();if(I!==-1){const ee=T.kern.glyph1.indexOf(D[I]);if(ee!==-1){const H=T.kern.rval[ee].glyph2.indexOf(A);H!==-1&&(O[I*3+2]+=T.kern.rval[ee].vals[H])}}}}return O;function J(A){for(let B=F-1;B>=0;B--)if(D[B]!==-1&&(!A||A(D[B])))return B;return-1}function M(A){return y(T,A)===1}function L(A,B){for(let I=0;I<3;I++)O[B*3+I]+=A[I]||0}}function y(T,D){const O=T.GDEF&&T.GDEF.glyphClassDef;return O?i.U._getGlyphClass(D,O):0}function k(...T){for(let D=0;D<T.length;D++)if(typeof T[D]=="number")return T[D]}function E(T){const D=Object.create(null),O=T["OS/2"],F=T.hhea,J=T.head.unitsPerEm,M=k(O&&O.sTypoAscender,F&&F.ascender,J),L={unitsPerEm:J,ascender:M,descender:k(O&&O.sTypoDescender,F&&F.descender,0),capHeight:k(O&&O.sCapHeight,M),xHeight:k(O&&O.sxHeight,M),lineGap:k(O&&O.sTypoLineGap,F&&F.lineGap),supportsCodePoint(A){return i.U.codeToGlyph(T,A)>0},forEachGlyph(A,B,I,ee){let H=0;const j=1/L.unitsPerEm*B,U=P(T,A);let R=0;const V=C(T,U);return U.forEach((N,G)=>{if(N!==-1){let X=D[N];if(!X){const{cmds:W,crds:Y}=i.U.glyphToPath(T,N);let re="",ge=0;for(let ue=0,we=W.length;ue<we;ue++){const me=u[W[ue]];re+=W[ue];for(let Z=1;Z<=me;Z++)re+=(Z>1?",":"")+Y[ge++]}let fe,Q,_e,Me;if(Y.length){fe=Q=1/0,_e=Me=-1/0;for(let ue=0,we=Y.length;ue<we;ue+=2){let me=Y[ue],Z=Y[ue+1];me<fe&&(fe=me),Z<Q&&(Q=Z),me>_e&&(_e=me),Z>Me&&(Me=Z)}}else fe=_e=Q=Me=0;X=D[N]={index:N,advanceWidth:T.hmtx.aWidth[N],xMin:fe,yMin:Q,xMax:_e,yMax:Me,path:re}}ee.call(null,X,H+V[G*3]*j,V[G*3+1]*j,R),H+=V[G*3+2]*j,I&&(H+=I*B)}R+=A.codePointAt(R)>65535?2:1}),H}};return L}return function(D){const O=new Uint8Array(D,0,4),F=i._bin.readASCII(O,0,4);if(F==="wOFF")D=t(D);else if(F==="wOF2")throw new Error("woff2 fonts not supported");return E(i.parse(D)[0])}}var nv=pi({name:"Typr Font Parser",dependencies:[ev,tv,rv],init(i,t,u){return u(i(),t())}});function iv(){return(function(i){var t=function(){this.buckets=new Map};t.prototype.add=function(C){var y=C>>5;this.buckets.set(y,(this.buckets.get(y)||0)|1<<(31&C))},t.prototype.has=function(C){var y=this.buckets.get(C>>5);return y!==void 0&&(y&1<<(31&C))!=0},t.prototype.serialize=function(){var C=[];return this.buckets.forEach((function(y,k){C.push((+k).toString(36)+":"+y.toString(36))})),C.join(",")},t.prototype.deserialize=function(C){var y=this;this.buckets.clear(),C.split(",").forEach((function(k){var E=k.split(":");y.buckets.set(parseInt(E[0],36),parseInt(E[1],36))}))};var u=Math.pow(2,8),m=u-1,r=~m;function e(C){var y=(function(E){return E&r})(C).toString(16),k=(function(E){return(E&r)+u-1})(C).toString(16);return"codepoint-index/plane"+(C>>16)+"/"+y+"-"+k+".json"}function a(C,y){var k=C&m,E=y.codePointAt(k/6|0);return((E=(E||48)-48)&1<<k%6)!=0}function s(C,y){var k;(k=C,k.replace(/U\+/gi,"").replace(/^,+|,+$/g,"").split(/,+/).map((function(E){return E.split("-").map((function(T){return parseInt(T.trim(),16)}))}))).forEach((function(E){var T=E[0],D=E[1];D===void 0&&(D=T),y(T,D)}))}function l(C,y){s(C,(function(k,E){for(var T=k;T<=E;T++)y(T)}))}var o={},h={},p=new WeakMap,v="https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";function g(C){var y=p.get(C);return y||(y=new t,l(C.ranges,(function(k){return y.add(k)})),p.set(C,y)),y}var _,b=new Map;function w(C,y,k){return C[y]?y:C[k]?k:(function(E){for(var T in E)return T})(C)}function x(C,y){var k=y;if(!C.includes(k)){k=1/0;for(var E=0;E<C.length;E++)Math.abs(C[E]-y)<Math.abs(k-y)&&(k=C[E])}return k}function P(C){return _||(_=new Set,l("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000",(function(y){_.add(y)}))),_.has(C)}return i.CodePointSet=t,i.clearCache=function(){o={},h={}},i.getFontsForString=function(C,y){y===void 0&&(y={});var k,E=y.lang;E===void 0&&(E=/\p{Script=Hangul}/u.test(k=C)?"ko":/\p{Script=Hiragana}|\p{Script=Katakana}/u.test(k)?"ja":"en");var T=y.category;T===void 0&&(T="sans-serif");var D=y.style;D===void 0&&(D="normal");var O=y.weight;O===void 0&&(O=400);var F=(y.dataUrl||v).replace(/\/$/g,""),J=new Map,M=new Uint8Array(C.length),L={},A={},B=new Array(C.length),I=new Map,ee=!1;function H(R){var V=b.get(R);return V||(V=fetch(F+"/"+R).then((function(N){if(!N.ok)throw new Error(N.statusText);return N.json().then((function(G){if(!Array.isArray(G)||G[0]!==1)throw new Error("Incorrect schema version; need 1, got "+G[0]);return G[1]}))})).catch((function(N){if(F!==v)return ee||(console.error('unicode-font-resolver: Failed loading from dataUrl "'+F+'", trying default CDN. '+N.message),ee=!0),F=v,b.delete(R),H(R);throw N})),b.set(R,V)),V}for(var j=function(R){var V=C.codePointAt(R),N=e(V);B[R]=N,o[N]||I.has(N)||I.set(N,H(N).then((function(G){o[N]=G}))),V>65535&&(R++,U=R)},U=0;U<C.length;U++)j(U);return Promise.all(I.values()).then((function(){I.clear();for(var R=function(N){var G=C.codePointAt(N),X=null,W=o[B[N]],Y=void 0;for(var re in W){var ge=A[re];if(ge===void 0&&(ge=A[re]=new RegExp(re).test(E||"en")),ge){for(var fe in Y=re,W[re])if(a(G,W[re][fe])){X=fe;break}break}}if(!X){e:for(var Q in W)if(Q!==Y){for(var _e in W[Q])if(a(G,W[Q][_e])){X=_e;break e}}}X||(console.debug("No font coverage for U+"+G.toString(16)),X="latin"),B[N]=X,h[X]||I.has(X)||I.set(X,H("font-meta/"+X+".json").then((function(Me){h[X]=Me}))),G>65535&&(N++,V=N)},V=0;V<C.length;V++)R(V);return Promise.all(I.values())})).then((function(){for(var R,V=null,N=0;N<C.length;N++){var G=C.codePointAt(N);if(V&&(P(G)||g(V).has(G)))M[N]=M[N-1];else{V=h[B[N]];var X=L[V.id];if(!X){var W=V.typeforms,Y=w(W,T,"sans-serif"),re=w(W[Y],D,"normal"),ge=x((R=W[Y])===null||R===void 0?void 0:R[re],O);X=L[V.id]=F+"/font-files/"+V.id+"/"+Y+"."+re+"."+ge+".woff"}var fe=J.get(X);fe??(fe=J.size,J.set(X,fe)),M[N]=fe}G>65535&&(N++,M[N]=M[N-1])}return{fontUrls:Array.from(J.keys()),chars:M}}))},Object.defineProperty(i,"__esModule",{value:!0}),i})({})}function av(i,t){const u=Object.create(null),m=Object.create(null);function r(a,s,l){const o=h=>{const p=h instanceof Error?h.message:String(h);h=new Error(`Failure loading font ${a}: ${p}`),console.error(h),l(h)};try{const h=new XMLHttpRequest;h.open("get",a,!0),h.responseType="arraybuffer",h.onload=function(){if(h.status>=400||h.status===0)o(new Error(`HTTP ${h.status} ${h.statusText}`.trim()));else{let p;try{p=i(h.response),p.src=a}catch(v){o(v);return}s(p)}},h.onerror=()=>o(new Error("Network error")),h.send()}catch(h){o(h)}}function e(a,s,l){let o=u[a];const h={onLoad:s,onError:l};o?s(o):m[a]?m[a].push(h):(m[a]=[h],r(a,p=>{p.src=a,u[a]=p;const v=m[a];delete m[a],v.forEach(g=>g.onLoad(p))},p=>{const v=m[a];delete m[a],v.forEach(g=>g.onError(p))}))}return function(a,s,{lang:l,fonts:o=[],style:h="normal",weight:p="normal",styleRanges:v,unicodeFontsURL:g}={},_){let b=!1;function w(D){b||(b=!0,_&&_(D instanceof Error?D:new Error(""+D)))}const x=new Uint8Array(a.length),P=[];a.length||E();const C=new Map,y=[];if(h!=="italic"&&(h="normal"),typeof p!="number"&&(p=p==="bold"?700:400),o&&!Array.isArray(o)&&(o=[o]),o=o.map(D=>typeof D=="string"?{src:D}:D).filter(D=>!D.lang||D.lang.test(l)).reverse(),o.length){let J=0;(function M(L=0){for(let A=L,B=a.length;A<B;A++){const I=a.codePointAt(A);if((J===1&&P[x[A-1]].supportsCodePoint(I)||A>0&&/\s/.test(a[A]))&&!(v&&v[A]&&v[A].font))x[A]=x[A-1],J===2&&(y[y.length-1][1]=A);else{let ee=!1;if(v&&v[A]&&v[A].font){const H=u[v[A].font];if(!H){e(v[A].font,()=>{M(A)},w);return}if(H.supportsCodePoint(I)){let j=C.get(H);typeof j!="number"&&(j=P.length,P.push(H),C.set(H,j)),x[A]=j,J=1,ee=!0}}if(!ee)for(let H=x[A],j=o.length;H<=j;H++)if(H===j){const U=J===2?y[(y.length||1)-1]:y[y.length]=[A,A];U[1]=A,J=2}else{x[A]=H;const{src:U,unicodeRange:R}=o.find(V=>V.label==="default")||o[0]||{};if(U&&(!R||T(I,R))){const V=u[U];if(!V){e(U,()=>{M(A)},w);return}if(V.supportsCodePoint(I)){let N=C.get(V);typeof N!="number"&&(N=P.length,P.push(V),C.set(V,N)),x[A]=N,J=1;break}}}}I>65535&&A+1<B&&(x[A+1]=x[A],A++,J===2&&(y[y.length-1][1]=A))}k()})()}else y.push([0,a.length-1]),k();function k(){if(y.length){const D=y.map(O=>a.substring(O[0],O[1]+1)).join(`
`);t.getFontsForString(D,{lang:l||void 0,style:h,weight:p,dataUrl:g}).then(({fontUrls:O,chars:F})=>{const J=P.length;let M=0;y.forEach(A=>{for(let B=0,I=A[1]-A[0];B<=I;B++)x[A[0]+B]=F[M++]+J;M++});let L=0;O.length?O.forEach((A,B)=>{e(A,I=>{P[B+J]=I,++L===O.length&&E()},w)}):E()},w)}else E()}function E(){b||(b=!0,s({chars:x,fonts:P}))}function T(D,O){for(let F=0;F<O.length;F++){const[J,M=J]=O[F];if(J<=D&&D<=M)return!0}return!1}}}var ov=pi({name:"FontResolver",dependencies:[av,nv,iv],init(i,t,u){return i(t,u())}});function sv(i,t){const m=/[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/,r="[^\\S\\u00A0]",e=new RegExp(`${r}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);function a(b,w){const x=Object.keys(w).map(Number).sort((C,y)=>C-y),P=[];for(const C of b){let y=C.start,k;for(const E of x)if(E<=y)k=w[E];else break;for(const E of x)E>y&&E<=C.end&&(P.push({start:y,end:E-1,fontObj:C.fontObj,fontSize:k}),y=E,k=w[E]);P.push({start:y,end:C.end,fontObj:C.fontObj,fontSize:k})}return P}function s({text:b,lang:w,fonts:x,style:P,weight:C,preResolvedFonts:y,unicodeFontsURL:k,styleRanges:E},T,D){const O=({chars:F,fonts:J})=>{let M,L;const A=[];for(let B=0;B<F.length;B++)F[B]!==L?(L=F[B],A.push(M={start:B,end:B,fontObj:J[F[B]]})):M.end=B;T(A)};y?O(y):i(b,O,{lang:w,fonts:x,style:P,weight:C,styleRanges:E,unicodeFontsURL:k},D)}function l({text:b="",font:w,lang:x,sdfGlyphSize:P=64,fontSize:C=400,fontWeight:y=1,fontStyle:k="normal",letterSpacing:E=0,lineHeight:T="normal",maxWidth:D=1/0,direction:O,textAlign:F="left",textIndent:J=0,whiteSpace:M="normal",overflowWrap:L="normal",anchorX:A=0,anchorY:B=0,metricsOnly:I=!1,unicodeFontsURL:ee,preResolvedFonts:H=null,includeCaretPositions:j=!1,chunkedBoundsSize:U=8192,colorRanges:R=null,styleRanges:V=null,sizeRanges:N=null,valignRanges:G=null},X,W){const Y=v(),re={fontLoad:0,typesetting:0};b.indexOf("\r")>-1&&(console.info("Typesetter: got text with \\r chars; normalizing to \\n"),b=b.replace(/\r\n/g,`
`).replace(/\r/g,`
`)),C=+C,E=+E,D=+D,T=T||"normal",J=+J,s({text:b,lang:x,style:k,weight:y,fonts:typeof w=="string"?[{src:w}]:w,unicodeFontsURL:ee,preResolvedFonts:H,styleRanges:V},ge=>{re.fontLoad=v()-Y;const fe=isFinite(D);let Q=null,_e=null,Me=null,ue=null,we=null,me=null,Z=null,de=null,pe=null,q=0,Ce=0,ie=M!=="nowrap";const le=new Map,ce=v();let ye=J,Oe=0,ae=new g;const be=[ae];let ke=null;if(G){const he=Object.keys(G).map(Number).sort((De,Pe)=>De-Pe);ke=new Array(b.length).fill(null);let xe=null,Ee=0;for(let De=0;De<b.length;De++){for(;Ee<he.length&&he[Ee]<=De;)xe=G[he[Ee++]];ke[De]=xe}}(N?a(ge,N):ge).forEach(he=>{const{fontObj:xe}=he,{ascender:Ee,descender:De,unitsPerEm:Pe,lineGap:Ae,capHeight:Ue,xHeight:Ye}=xe,rt=he.fontSize||C,We=N?`${xe.src}:${rt}`:xe;let Te=le.get(We);if(!Te){const Ne=rt/Pe,Fe=T==="normal"?(Ee-De+Ae)*Ne:T*rt,Le=(Fe-(Ee-De)*Ne)/2,Ke=Math.min(Fe,(Ee-De)*Ne),nt=(Ee+De)/2*Ne+Ke/2;Te={index:le.size,src:xe.src,fontObj:xe,fontSizeMult:Ne,unitsPerEm:Pe,ascender:Ee*Ne,descender:De*Ne,capHeight:Ue*Ne,xHeight:Ye*Ne,lineHeight:Fe,baseline:-Le-Ee*Ne,caretTop:nt,caretBottom:nt-Ke},le.set(We,Te)}const{fontSizeMult:Xe}=Te,Je=b.slice(he.start,he.end+1);let Ve,ze;xe.forEachGlyph(Je,rt,E,(Ne,Fe,Le,Ke)=>{Fe+=Oe,Ke+=he.start,Ve=Fe,ze=Ne;const nt=b.charAt(Ke),je=Ne.advanceWidth*Xe,at=ae.count;let tt;if("isEmpty"in Ne||(Ne.isWhitespace=!!nt&&new RegExp(r).test(nt),Ne.canBreakAfter=!!nt&&e.test(nt),Ne.isEmpty=Ne.xMin===Ne.xMax||Ne.yMin===Ne.yMax||m.test(nt)),!Ne.isWhitespace&&!Ne.isEmpty&&Ce++,ie&&fe&&!Ne.isWhitespace&&Fe+je+ye>D&&at){if(ae.glyphAt(at-1).glyphObj.canBreakAfter)tt=new g,ye=-Fe;else for(let _t=at;_t--;)if(_t===0&&L==="break-word"){tt=new g,ye=-Fe;break}else if(ae.glyphAt(_t).glyphObj.canBreakAfter){tt=ae.splitAt(_t+1);const Zt=tt.glyphAt(0).x;ye-=Zt;for(let ur=tt.count;ur--;)tt.glyphAt(ur).x-=Zt;break}tt&&(ae.isSoftWrapped=!0,ae=tt,be.push(ae),q=D)}let Ze=ae.glyphAt(ae.count);Ze.glyphObj=Ne,Ze.x=Fe+ye;const Qe=ke&&ke[Ke];Ze.y=Le+(typeof Qe=="number"?Qe:0),Ze.width=je,Ze.charIndex=Ke,Ze.fontData=Te,nt===`
`&&(ae=new g,be.push(ae),ye=-(Fe+je+E*rt)+J)}),Oe=Ve+ze.advanceWidth*Xe+E*rt});let Be=0;be.forEach(he=>{let xe=!0;for(let Ee=he.count;Ee--;){const De=he.glyphAt(Ee);xe&&!De.glyphObj.isWhitespace&&(he.width=De.x+De.width,he.width>q&&(q=he.width),xe=!1);let{lineHeight:Pe,capHeight:Ae,xHeight:Ue,baseline:Ye,ascender:rt,descender:We}=De.fontData;Pe>he.lineHeight&&(he.lineHeight=Pe);const Te=Ye-he.baseline;Te<0&&(he.baseline+=Te,he.cap+=Te,he.ex+=Te),he.cap=Math.max(he.cap,he.baseline+Ae),he.ex=Math.max(he.ex,he.baseline+Ue),rt>he.ascender&&(he.ascender=rt),We<he.descender&&(he.descender=We)}he.baseline-=Be,he.cap-=Be,he.ex-=Be,Be+=he.lineHeight});let Ie=0,Re=0;if(A&&(typeof A=="number"?Ie=-A:typeof A=="string"&&(Ie=-q*(A==="left"?0:A==="center"?.5:A==="right"?1:h(A)))),B&&(typeof B=="number"?Re=-B:typeof B=="string"&&(Re=B==="top"?0:B==="top-baseline"?-be[0].baseline:B==="top-cap"?-be[0].cap:B==="top-ex"?-be[0].ex:B==="middle"?Be/2:B==="bottom"?Be:B==="bottom-baseline"?-be[be.length-1].baseline:h(B)*Be)),!I){const he=t.getEmbeddingLevels(b,O);Q=new Uint16Array(Ce),_e=new Uint8Array(Ce),Me=new Float32Array(Ce*2),ue={},de=[1/0,1/0,-1/0,-1/0],pe=[],j&&(Z=new Float32Array(b.length*4)),R&&(we=new Uint8Array(Ce*3)),N&&(me=new Float32Array(Ce));let xe=0,Ee=-1,De=-1,Pe,Ae;if(be.forEach((Ue,Ye)=>{let{count:rt,width:We}=Ue;if(rt>0){let Te=0;for(let Fe=rt;Fe--&&Ue.glyphAt(Fe).glyphObj.isWhitespace;)Te++;let Xe=0,Je=0;if(F==="center")Xe=(q-We)/2;else if(F==="right")Xe=q-We;else if(F==="justify"&&Ue.isSoftWrapped){let Fe=0;for(let Le=rt-Te;Le--;)Ue.glyphAt(Le).glyphObj.isWhitespace&&Fe++;Je=(q-We)/Fe}if(Je||Xe){let Fe=0;for(let Le=0;Le<rt;Le++){let Ke=Ue.glyphAt(Le);const nt=Ke.glyphObj;Ke.x+=Xe+Fe,Je!==0&&nt.isWhitespace&&Le<rt-Te&&(Fe+=Je,Ke.width+=Je)}}const Ve=t.getReorderSegments(b,he,Ue.glyphAt(0).charIndex,Ue.glyphAt(Ue.count-1).charIndex);for(let Fe=0;Fe<Ve.length;Fe++){const[Le,Ke]=Ve[Fe];let nt=1/0,je=-1/0;for(let at=0;at<rt;at++)if(Ue.glyphAt(at).charIndex>=Le){let tt=at,Ze=at;for(;Ze<rt;Ze++){let Qe=Ue.glyphAt(Ze);if(Qe.charIndex>Ke)break;Ze<rt-Te&&(nt=Math.min(nt,Qe.x),je=Math.max(je,Qe.x+Qe.width))}for(let Qe=tt;Qe<Ze;Qe++){const _t=Ue.glyphAt(Qe);_t.x=je-(_t.x+_t.width-nt)}break}}let ze;const Ne=Fe=>ze=Fe;for(let Fe=0;Fe<rt;Fe++){const Le=Ue.glyphAt(Fe);ze=Le.glyphObj;const Ke=ze.index,nt=he.levels[Le.charIndex]&1;if(nt){const je=t.getMirroredCharacter(b[Le.charIndex]);je&&Le.fontData.fontObj.forEachGlyph(je,0,0,Ne)}if(j){const{charIndex:je,fontData:at}=Le,tt=Le.x+Ie,Ze=Le.x+Le.width+Ie;Z[je*4]=nt?Ze:tt,Z[je*4+1]=nt?tt:Ze,Z[je*4+2]=Ue.baseline+at.caretBottom+Re,Z[je*4+3]=Ue.baseline+at.caretTop+Re;const Qe=je-Ee;Qe>1&&p(Z,Ee,Qe),Ee=je}if(R){const{charIndex:je}=Le;for(;je>De;)De++,R.hasOwnProperty(De)&&(Ae=R[De])}if(!ze.isWhitespace&&!ze.isEmpty){const je=xe++,{fontSizeMult:at,src:tt,index:Ze}=Le.fontData,Qe=ue[tt]||(ue[tt]={});Qe[Ke]||(Qe[Ke]={path:ze.path,pathBounds:[ze.xMin,ze.yMin,ze.xMax,ze.yMax]});const _t=Le.x+Ie,Zt=Le.y+Ue.baseline+Re;Me[je*2]=_t,Me[je*2+1]=Zt;const ur=_t+ze.xMin*at,br=Zt+ze.yMin*at,Ut=_t+ze.xMax*at,rr=Zt+ze.yMax*at;ur<de[0]&&(de[0]=ur),br<de[1]&&(de[1]=br),Ut>de[2]&&(de[2]=Ut),rr>de[3]&&(de[3]=rr),je%U===0&&(Pe={start:je,end:je,rect:[1/0,1/0,-1/0,-1/0]},pe.push(Pe)),Pe.end++;const nr=Pe.rect;if(ur<nr[0]&&(nr[0]=ur),br<nr[1]&&(nr[1]=br),Ut>nr[2]&&(nr[2]=Ut),rr>nr[3]&&(nr[3]=rr),Q[je]=Ke,_e[je]=Ze,R){const $t=je*3;we[$t]=Ae>>16&255,we[$t+1]=Ae>>8&255,we[$t+2]=Ae&255}me&&(me[je]=Le.fontData.fontSizeMult)}}}}),Z){const Ue=b.length-Ee;Ue>1&&p(Z,Ee,Ue)}}const ve=[];le.forEach(({index:he,src:xe,unitsPerEm:Ee,ascender:De,descender:Pe,lineHeight:Ae,capHeight:Ue,xHeight:Ye})=>{ve[he]={src:xe,unitsPerEm:Ee,ascender:De,descender:Pe,lineHeight:Ae,capHeight:Ue,xHeight:Ye}}),re.typesetting=v()-ce,X({glyphIds:Q,glyphFontIndices:_e,glyphPositions:Me,glyphData:ue,fontData:ve,caretPositions:Z,glyphColors:we,glyphFontSizeMultipliers:me,chunkedBounds:pe,fontSize:C,topBaseline:Re+be[0].baseline,blockBounds:[Ie,Re-Be,Ie+q,Re],visibleBounds:de,timings:re})},W)}function o(b,w,x){l({...b,metricsOnly:!0},P=>{const[C,y,k,E]=P.blockBounds;w({width:k-C,height:E-y})},x)}function h(b){let w=b.match(/^([\d.]+)%$/),x=w?parseFloat(w[1]):NaN;return isNaN(x)?0:x/100}function p(b,w,x){const P=b[w*4],C=b[w*4+1],y=b[w*4+2],k=b[w*4+3],E=(C-P)/x;for(let T=0;T<x;T++){const D=(w+T)*4;b[D]=P+E*T,b[D+1]=P+E*(T+1),b[D+2]=y,b[D+3]=k}}function v(){return(self.performance||Date).now()}function g(){this.data=[]}const _=["glyphObj","x","y","width","charIndex","fontData"];return g.prototype={width:0,lineHeight:0,baseline:0,cap:0,ex:0,ascender:0,descender:0,isSoftWrapped:!1,get count(){return Math.ceil(this.data.length/_.length)},glyphAt(b){let w=g.flyweight;return w.data=this.data,w.index=b,w},splitAt(b){let w=new g;return w.data=this.data.splice(b*_.length),w}},g.flyweight=_.reduce((b,w,x,P)=>(Object.defineProperty(b,w,{get(){return this.data[this.index*_.length+x]},set(C){this.data[this.index*_.length+x]=C}}),b),{data:null,index:0}),{typeset:l,measure:o}}var Yn=()=>(self.performance||Date).now(),ha=ua(),ol;function lv(i,t,u,m,r,e,a,s,l,o,h=!0){return h?uv(i,t,u,m,r,e,a,s,l,o).then(null,p=>(ol||(console.warn("WebGL SDF generation failed, falling back to JS",p),ol=!0),ll(i,t,u,m,r,e,a,s,l,o))):ll(i,t,u,m,r,e,a,s,l,o)}var na=[],cv=5,uo=0;function Ql(){const i=Yn();for(;na.length&&Yn()-i<cv;)na.shift()();uo=na.length?setTimeout(Ql,0):0}var uv=(...i)=>new Promise((t,u)=>{na.push(()=>{const m=Yn();try{ha.webgl.generateIntoCanvas(...i),t({timing:Yn()-m})}catch(r){u(r)}}),uo||(uo=setTimeout(Ql,0))}),dv=4,hv=2e3,sl={},fv=0;function ll(i,t,u,m,r,e,a,s,l,o){const h="TroikaTextSDFGenerator_JS_"+fv++%dv;let p=sl[h];return p||(p=sl[h]={workerModule:pi({name:h,workerId:h,dependencies:[ua,Yn],init(v,g){const _=v().javascript.generate;return function(...b){const w=g();return{textureData:_(...b),timing:g()-w}}},getTransferables(v){return[v.textureData.buffer]}}),requests:0,idleTimer:null}),p.requests++,clearTimeout(p.idleTimer),p.workerModule(i,t,u,m,r,e).then(({textureData:v,timing:g})=>{const _=Yn(),b=new Uint8Array(v.length*4);for(let w=0;w<v.length;w++)b[w*4+o]=v[w];return ha.webglUtils.renderImageData(a,b,s,l,i,t,1<<3-o),g+=Yn()-_,--p.requests===0&&(p.idleTimer=setTimeout(()=>{Wp(h)},hv)),{timing:g}})}function pv(i){i._warm||(ha.webgl.isSupported(i),i._warm=!0)}var vv=ha.webglUtils.resizeWebGLCanvasWithoutClearing,Hn={defaultFontURL:null,unicodeFontsURL:null,sdfGlyphSize:64,sdfMargin:1/16,sdfExponent:9,textureWidth:2048,useWorker:!0},qa=new St,mv=!1;function li(){return(self.performance||Date).now()}var cl=Object.create(null);function $l(i,t){mv=!0,i=_v({},i);const u=li(),{defaultFontURL:m}=Hn,r=[];if(m&&r.push({label:"system",src:Zi(m)}),i.font&&r.push({label:"default",src:Zi(i.font)}),typeof i.text<"u"?i.text=""+i.text:i.text="",i.sdfGlyphSize=i.sdfGlyphSize||Hn.sdfGlyphSize,i.unicodeFontsURL=i.unicodeFontsURL||Hn.unicodeFontsURL,i.styleRanges){i.colorRanges={0:qa.set(i.color).getHex()};for(let[g,_]of Object.entries(i.styleRanges)){if(_===null&&(_={color:null,font:null,size:null,valign:null},i.styleRanges[g]=_),_.color!==void 0&&_.color!==null){let b=_.color;typeof b!="number"&&(b=qa.set(b).getHex()),i.colorRanges[g]=b}else _.color===null&&(i.colorRanges[g]=qa.set(i.color).getHex());if(_.font){const b=Zi(_.font);i.styleRanges[g].font=b,r.map(w=>w.src).indexOf(b)===-1&&r.push({label:"style",src:b})}else _.font===null&&i.font&&(i.styleRanges[g].font=Zi(i.font));if(_.size!==void 0&&_.size!==null){const b=+_.size;!isNaN(b)&&b>0&&(i.sizeRanges||(i.sizeRanges={}),i.sizeRanges[g]=b)}else _.size===null&&(i.sizeRanges||(i.sizeRanges={}),i.sizeRanges[g]=i.fontSize);_.valign!==void 0&&(i.valignRanges||(i.valignRanges={}),i.valignRanges[g]=_.valign)}}i.font=r,Object.freeze(i);const{textureWidth:e,sdfExponent:a}=Hn,{sdfGlyphSize:s}=i,l=e/s*4;let o=cl[s];if(!o){const g=document.createElement("canvas");g.width=e,g.height=s*256/l,o=cl[s]={glyphCount:0,sdfGlyphSize:s,sdfCanvas:g,sdfTexture:new yo(g,void 0,void 0,void 0,aa,aa),contextLost:!1,glyphsByFont:new Map},o.sdfTexture.generateMipmaps=!1,gv(o)}const{sdfTexture:h,sdfCanvas:p}=o;(Hn.useWorker?rc:yv)(i).then(g=>{const{glyphIds:_,glyphFontIndices:b,fontData:w,glyphPositions:x,fontSize:P,glyphFontSizeMultipliers:C,timings:y}=g,k=[],E=new Float32Array(_.length*4);let T=0,D=0;const O=li(),F=w.map(B=>{let I=o.glyphsByFont.get(B.src);return I||o.glyphsByFont.set(B.src,I=new Map),I});_.forEach((B,I)=>{const ee=b[I],{src:H,unitsPerEm:j}=w[ee];let U=F[ee].get(B);if(!U){const{path:X,pathBounds:W}=g.glyphData[H][B],Y=Math.max(W[2]-W[0],W[3]-W[1])/s*(Hn.sdfMargin*s+.5),re=o.glyphCount++,ge=[W[0]-Y,W[1]-Y,W[2]+Y,W[3]+Y];F[ee].set(B,U={path:X,atlasIndex:re,sdfViewBox:ge}),k.push(U)}const{sdfViewBox:R}=U,V=x[D++],N=x[D++],G=C?C[I]:P/j;E[T++]=V+R[0]*G,E[T++]=N+R[1]*G,E[T++]=V+R[2]*G,E[T++]=N+R[3]*G,_[I]=U.atlasIndex}),y.quads=(y.quads||0)+(li()-O);const J=li();y.sdf={};const M=p.height,L=Math.ceil(o.glyphCount/l),A=Math.pow(2,Math.ceil(Math.log2(L*s)));A>M&&(console.info(`Increasing SDF texture size ${M}->${A}`),vv(p,e,A),h.dispose()),Promise.all(k.map(B=>ec(B,o,i.gpuAccelerateSDF).then(({timing:I})=>{y.sdf[B.atlasIndex]=I}))).then(()=>{k.length&&!o.contextLost&&(tc(o),h.needsUpdate=!0),y.sdfTotal=li()-J,y.total=li()-u,t(Object.freeze({parameters:i,sdfTexture:h,sdfGlyphSize:s,sdfExponent:a,glyphBounds:E,glyphAtlasIndices:_,glyphColors:g.glyphColors,caretPositions:g.caretPositions,chunkedBounds:g.chunkedBounds,ascender:g.ascender,descender:g.descender,lineHeight:g.lineHeight,capHeight:g.capHeight,xHeight:g.xHeight,topBaseline:g.topBaseline,blockBounds:g.blockBounds,visibleBounds:g.visibleBounds,timings:g.timings}))},v)},v);function v(g){t(null,g)}Promise.resolve().then(()=>{o.contextLost||pv(p)})}function ec({path:i,atlasIndex:t,sdfViewBox:u},{sdfGlyphSize:m,sdfCanvas:r,contextLost:e},a){if(e)return Promise.resolve({timing:-1});const{textureWidth:s,sdfExponent:l}=Hn,o=Math.max(u[2]-u[0],u[3]-u[1]),h=Math.floor(t/4);return lv(m,m,i,u,o,l,r,h%(s/m)*m,Math.floor(h/(s/m))*m,t%4,a)}function gv(i){const t=i.sdfCanvas;t.addEventListener("webglcontextlost",u=>{console.log("Context Lost",u),u.preventDefault(),i.contextLost=!0}),t.addEventListener("webglcontextrestored",u=>{console.log("Context Restored",u),i.contextLost=!1;const m=[];i.glyphsByFont.forEach(r=>{r.forEach(e=>{m.push(ec(e,i,!0))})}),Promise.all(m).then(()=>{tc(i),i.sdfTexture.needsUpdate=!0})})}function bv({font:i,characters:t,sdfGlyphSize:u,lang:m},r){$l({font:i,sdfGlyphSize:u,text:Array.isArray(t)?t.join(`
`):""+(typeof t>"u"?"":t),lang:m},r)}function _v(i,t){for(let u in t)t.hasOwnProperty(u)&&(i[u]=t[u]);return i}var qi;function Zi(i){return qi||(qi=typeof document>"u"?{}:document.createElement("a")),qi.href=i,qi.href}function tc(i){if(typeof createImageBitmap!="function"){console.info("Safari<15: applying SDF canvas workaround");const{sdfCanvas:t,sdfTexture:u}=i,{width:m,height:r}=t,e=i.sdfCanvas.getContext("webgl");let a=u.image.data;(!a||a.length!==m*r*4)&&(a=new Uint8Array(m*r*4),u.image={width:m,height:r,data:a},u.flipY=!1,u.isDataTexture=!0),e.readPixels(0,0,m,r,e.RGBA,e.UNSIGNED_BYTE,a)}}var wv=pi({name:"Typesetter",dependencies:[sv,ov,Xp],init(i,t,u){return i(t,u())}}),rc=pi({name:"Typesetter",dependencies:[wv],init(i){return function(t){return new Promise((u,m)=>{i.typeset(t,u,m)})}},getTransferables(i){const t=[];for(let u in i)i[u]&&i[u].buffer&&t.push(i[u].buffer);return t}}),yv=rc.onMainThread,ul={};function xv(i){let t=ul[i];return t||(t=ul[i]=new Mn(1,1,i,i).translate(.5,.5,0)),t}var Sv="aTroikaGlyphBounds",dl="aTroikaGlyphIndex",Cv="aTroikaGlyphColor",kv=class extends kl{constructor(){super(),this.detail=1,this.curveRadius=0,this.groups=[{start:0,count:1/0,materialIndex:0},{start:0,count:1/0,materialIndex:1}],this.boundingSphere=new Dl,this.boundingBox=new Ni,this.instanceCount=0,this.setDrawRange(0,0)}computeBoundingSphere(){}computeBoundingBox(){}set detail(i){if(i!==this._detail){this._detail=i,(typeof i!="number"||i<1)&&(i=1);let t=xv(i);["position","normal","uv"].forEach(u=>{this.attributes[u]=t.attributes[u].clone()}),this.setIndex(t.getIndex().clone())}}get detail(){return this._detail}set curveRadius(i){i!==this._curveRadius&&(this._curveRadius=i,this._updateBounds())}get curveRadius(){return this._curveRadius}updateGlyphs(i,t,u,m,r){this.updateAttributeData(Sv,i,4),this.updateAttributeData(dl,t,1),this.updateAttributeData(Cv,r,3),this._blockBounds=u,this._chunkedBounds=m,this.instanceCount=t.length,this.setDrawRange(0,1/0),this._updateBounds()}_updateBounds(){const i=this._blockBounds;if(i){const{curveRadius:t,boundingBox:u}=this;if(t){const{PI:m,floor:r,min:e,max:a,sin:s,cos:l}=Math,o=m/2,h=m*2,p=Math.abs(t),v=i[0]/p,g=i[2]/p,_=r((v+o)/h)!==r((g+o)/h)?-p:e(s(v)*p,s(g)*p),b=r((v-o)/h)!==r((g-o)/h)?p:a(s(v)*p,s(g)*p),w=r((v+m)/h)!==r((g+m)/h)?p*2:a(p-l(v)*p,p-l(g)*p);u.min.set(_,i[1],t<0?-w:0),u.max.set(b,i[3],t<0?0:w)}else u.min.set(i[0],i[1],0),u.max.set(i[2],i[3],0);u.getBoundingSphere(this.boundingSphere)}}applyClipRect(i){let t=this.getAttribute(dl).count,u=this._chunkedBounds;if(u)for(let m=u.length;m--;){t=u[m].end;let r=u[m].rect;if(r[1]<i.w&&r[3]>i.y&&r[0]<i.z&&r[2]>i.x)break}this.instanceCount=t}updateAttributeData(i,t,u){const m=this.getAttribute(i);if(t)if(m&&m.array.length===t.length)m.array.set(t),m.updateRange===void 0&&(m.updateRange={offset:0,count:-1}),m.needsUpdate=!0;else{const r=new wo(t,u);r.updateRange===void 0&&(r.updateRange={offset:0,count:-1}),this.setAttribute(i,r),delete this._maxInstanceCount,this.dispose()}else m&&this.deleteAttribute(i)}},Pv=`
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
`;function Tv(i){const t=co(i,{chained:!0,extensions:{derivatives:!0},uniforms:{uTroikaSDFTexture:{value:null},uTroikaSDFTextureSize:{value:new At},uTroikaSDFGlyphSize:{value:0},uTroikaSDFExponent:{value:0},uTroikaTotalBounds:{value:new Zn(0,0,0,0)},uTroikaClipRect:{value:new Zn(0,0,0,0)},uTroikaEdgeOffset:{value:0},uTroikaFillOpacity:{value:1},uTroikaPositionOffset:{value:new At},uTroikaCurveRadius:{value:0},uTroikaBlurRadius:{value:0},uTroikaStrokeWidth:{value:0},uTroikaStrokeColor:{value:new St},uTroikaStrokeOpacity:{value:1},uTroikaOrient:{value:new Sl},uTroikaUseGlyphColors:{value:!0},uTroikaSDFDebug:{value:!1}},vertexDefs:Pv,vertexTransform:Mv,fragmentDefs:Ev,fragmentColorTransform:Dv,customRewriter({vertexShader:u,fragmentShader:m}){let r=/\buniform\s+vec3\s+diffuse\b/;return r.test(m)&&(m=m.replace(r,"varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g,"vTroikaGlyphColor"),r.test(u)||(u=u.replace(Jl,`uniform vec3 diffuse;
$&
vTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;
`))),{vertexShader:u,fragmentShader:m}}});return t.transparent=!0,t.forceSinglePass=!0,Object.defineProperties(t,{isTroikaTextMaterial:{value:!0},shadowSide:{get(){return this.side},set(){}}}),t}var ko=new di({color:16777215,side:2,transparent:!0}),hl=8421504,fl=new Pn,Ji=new mt,Za=new mt,Mi=[],Av=new mt,Ja="+x+y";function pl(i){return Array.isArray(i)?i[0]:i}var nc=()=>{const i=new Nr(new Mn(1,1),ko);return nc=()=>i,i},ic=()=>{const i=new Nr(new Mn(1,1,32,1),ko);return ic=()=>i,i},Uv={type:"syncstart"},Fv={type:"synccomplete"},ac=["font","fontSize","fontStyle","fontWeight","lang","letterSpacing","lineHeight","maxWidth","overflowWrap","text","direction","textAlign","textIndent","whiteSpace","anchorX","anchorY","styleRanges","sdfGlyphSize"],Lv=ac.concat("material","color","depthOffset","clipRect","curveRadius","orientation","glyphGeometryDetail"),oc=class extends Nr{constructor(){const i=new kv;super(i,null),this.text="",this.anchorX=0,this.anchorY=0,this.curveRadius=0,this.direction="auto",this.font=null,this.unicodeFontsURL=null,this.fontSize=.1,this.fontWeight="normal",this.fontStyle="normal",this.lang=null,this.letterSpacing=0,this.lineHeight="normal",this.maxWidth=1/0,this.overflowWrap="normal",this.textAlign="left",this.textIndent=0,this.whiteSpace="normal",this.material=null,this.color=null,this.styleRanges=null,this.outlineWidth=0,this.outlineColor=0,this.outlineOpacity=1,this.outlineBlur=0,this.outlineOffsetX=0,this.outlineOffsetY=0,this.strokeWidth=0,this.strokeColor=hl,this.strokeOpacity=1,this.fillOpacity=1,this.depthOffset=0,this.clipRect=null,this.orientation=Ja,this.glyphGeometryDetail=1,this.sdfGlyphSize=null,this.gpuAccelerateSDF=!0,this.debugSDF=!1}sync(i){this._needsSync&&(this._needsSync=!1,this._isSyncing?(this._queuedSyncs||(this._queuedSyncs=[])).push(i):(this._isSyncing=!0,this.dispatchEvent(Uv),$l({text:this.text,font:this.font,lang:this.lang,fontSize:this.fontSize||.1,fontWeight:this.fontWeight||"normal",fontStyle:this.fontStyle||"normal",letterSpacing:this.letterSpacing||0,lineHeight:this.lineHeight||"normal",maxWidth:this.maxWidth,direction:this.direction||"auto",textAlign:this.textAlign,textIndent:this.textIndent,whiteSpace:this.whiteSpace,overflowWrap:this.overflowWrap,anchorX:this.anchorX,anchorY:this.anchorY,color:this.color,styleRanges:this.styleRanges,includeCaretPositions:!0,sdfGlyphSize:this.sdfGlyphSize,gpuAccelerateSDF:this.gpuAccelerateSDF,unicodeFontsURL:this.unicodeFontsURL},(t,u)=>{this._isSyncing=!1,u||(this._textRenderInfo=t,this.geometry.updateGlyphs(t.glyphBounds,t.glyphAtlasIndices,t.blockBounds,t.chunkedBounds,t.glyphColors));const m=this._queuedSyncs;m&&(this._queuedSyncs=null,this._needsSync=!0,this.sync(r=>{m.forEach(e=>e&&e(r))})),u?this.dispatchEvent({type:"syncerror",error:u}):this.dispatchEvent(Fv),i&&i(u)})))}onBeforeRender(i,t,u,m,r,e){this.sync(),r.isTroikaTextMaterial&&this._prepareForRender(r)}dispose(){this.geometry.dispose()}get textRenderInfo(){return this._textRenderInfo||null}createDerivedMaterial(i){return Tv(i)}get material(){let i=this._derivedMaterial;const t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=ko.clone());if((!i||!i.isDerivedFrom(t))&&(i=this._derivedMaterial=this.createDerivedMaterial(t),t.addEventListener("dispose",function u(){t.removeEventListener("dispose",u),i.dispose()})),this.hasOutline()){let u=i._outlineMtl;return u||(u=i._outlineMtl=Object.create(i,{id:{value:i.id+.1}}),u.isTextOutlineMaterial=!0,u.depthWrite=!1,u.map=null,i.addEventListener("dispose",function m(){i.removeEventListener("dispose",m),u.dispose()})),[u,i]}else return i}set material(i){i&&i.isTroikaTextMaterial?(this._derivedMaterial=i,this._baseMaterial=i.baseMaterial):this._baseMaterial=i}hasOutline(){return!!(this.outlineWidth||this.outlineBlur||this.outlineOffsetX||this.outlineOffsetY)}get glyphGeometryDetail(){return this.geometry.detail}set glyphGeometryDetail(i){this.geometry.detail=i}get curveRadius(){return this.geometry.curveRadius}set curveRadius(i){this.geometry.curveRadius=i}get customDepthMaterial(){return pl(this.material).getDepthMaterial()}set customDepthMaterial(i){}get customDistanceMaterial(){return pl(this.material).getDistanceMaterial()}set customDistanceMaterial(i){}_prepareForRender(i){const t=i.isTextOutlineMaterial,u=i.uniforms,m=this.textRenderInfo;if(m){const{sdfTexture:a,blockBounds:s}=m;u.uTroikaSDFTexture.value=a,u.uTroikaSDFTextureSize.value.set(a.image.width,a.image.height),u.uTroikaSDFGlyphSize.value=m.sdfGlyphSize,u.uTroikaSDFExponent.value=m.sdfExponent,u.uTroikaTotalBounds.value.fromArray(s),u.uTroikaUseGlyphColors.value=!t&&!!m.glyphColors;let l=0,o=0,h=0,p,v,g,_=0,b=0;if(t){let{outlineWidth:x,outlineOffsetX:P,outlineOffsetY:C,outlineBlur:y,outlineOpacity:k}=this;l=this._parsePercent(x)||0,o=Math.max(0,this._parsePercent(y)||0),p=k,_=this._parsePercent(P)||0,b=this._parsePercent(C)||0}else h=Math.max(0,this._parsePercent(this.strokeWidth)||0),h&&(g=this.strokeColor,u.uTroikaStrokeColor.value.set(g??hl),v=this.strokeOpacity,v==null&&(v=1)),p=this.fillOpacity;u.uTroikaEdgeOffset.value=l,u.uTroikaPositionOffset.value.set(_,b),u.uTroikaBlurRadius.value=o,u.uTroikaStrokeWidth.value=h,u.uTroikaStrokeOpacity.value=v,u.uTroikaFillOpacity.value=p??1,u.uTroikaCurveRadius.value=this.curveRadius||0;let w=this.clipRect;if(w&&Array.isArray(w)&&w.length===4)u.uTroikaClipRect.value.fromArray(w);else{const x=(this.fontSize||.1)*100;u.uTroikaClipRect.value.set(s[0]-x,s[1]-x,s[2]+x,s[3]+x)}this.geometry.applyClipRect(u.uTroikaClipRect.value)}u.uTroikaSDFDebug.value=!!this.debugSDF,i.polygonOffset=!!this.depthOffset,i.polygonOffsetFactor=i.polygonOffsetUnits=this.depthOffset||0;const r=t?this.outlineColor||0:this.color;if(r==null)delete i.color;else{const a=i.hasOwnProperty("color")?i.color:i.color=new St;(r!==a._input||typeof r=="object")&&a.set(a._input=r)}let e=this.orientation||Ja;if(e!==i._orientation){let a=u.uTroikaOrient.value;e=e.replace(/[^-+xyz]/g,"");let s=e!==Ja&&e.match(/^([-+])([xyz])([-+])([xyz])$/);if(s){let[,l,o,h,p]=s;Ji.set(0,0,0)[o]=l==="-"?1:-1,Za.set(0,0,0)[p]=h==="-"?-1:1,fl.lookAt(Av,Ji.cross(Za),Za),a.setFromMatrix4(fl)}else a.identity();i._orientation=e}}_parsePercent(i){if(typeof i=="string"){let t=i.match(/^(-?[\d.]+)%$/),u=t?parseFloat(t[1]):NaN;i=(isNaN(u)?0:u/100)*this.fontSize}return i}localPositionToTextCoords(i,t=new At){t.copy(i);const u=this.curveRadius;return u&&(t.x=Math.atan2(i.x,Math.abs(u)-Math.abs(i.z))*Math.abs(u)),t}worldPositionToTextCoords(i,t=new At){return Ji.copy(i),this.localPositionToTextCoords(this.worldToLocal(Ji),t)}raycast(i,t){const{textRenderInfo:u,curveRadius:m}=this;if(u){const r=u.blockBounds,e=m?ic():nc(),a=e.geometry,{position:s,uv:l}=a.attributes;for(let o=0;o<l.count;o++){let h=r[0]+l.getX(o)*(r[2]-r[0]);const p=r[1]+l.getY(o)*(r[3]-r[1]);let v=0;m&&(v=m-Math.cos(h/m)*m,h=Math.sin(h/m)*m),s.setXYZ(o,h,p,v)}a.boundingSphere=this.geometry.boundingSphere,a.boundingBox=this.geometry.boundingBox,e.matrixWorld=this.matrixWorld,e.material.side=this.material.side,Mi.length=0,e.raycast(i,Mi);for(let o=0;o<Mi.length;o++)Mi[o].object=this,t.push(Mi[o])}}copy(i){const t=this.geometry;return super.copy(i),this.geometry=t,Lv.forEach(u=>{this[u]=i[u]}),this}clone(){return new this.constructor().copy(this)}};ac.forEach(i=>{const t="_private_"+i;Object.defineProperty(oc.prototype,i,{get(){return this[t]},set(u){u!==this[t]&&(this[t]=u,this._needsSync=!0)}})});var Og=new Ni,Ig=new St,Ov=new Set(["$$slots","$$events","$$legacy","font","characters","sdfGlyphSize","ref","onsync","children"]);function Rg(i,t){ht(t,!0);let u=K(t,"font",3,null),m=K(t,"characters",3,null),r=K(t,"sdfGlyphSize",3,null),e=K(t,"ref",15),a=Pt(t,Ov);const s=new oc,{invalidate:l}=kt(),o=async()=>{await Ad(),s.sync(()=>{l(),t.onsync?.()})},h=["text","anchorX","anchorY","curveRadius","direction","font","fontSize","letterSpacing","lineHeight","maxWidth","overflowWrap","textAlign","textIndent","whiteSpace","material","color","depthOffset","clipRect","glyphGeometryDetail","sdfGlyphSize","outlineWidth","outlineColor","outlineOpacity","outlineBlur","outlineOffsetX","outlineOffsetY","strokeWidth","strokeColor","strokeOpacity","fillOpacity","characters","colorRanges"];ca(()=>h.map(v=>a[v]),()=>{o()});const p=Ol();te(()=>{p(new Promise(v=>bv({font:u(),characters:m(),sdfGlyphSize:r()},v)))}),et(i,Nt({get is(){return s}},()=>a,{get font(){return u()},get characters(){return m()},get sdfGlyphSize(){return r()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/Text/Text.svelte",index:0},get ref(){return e()},set ref(v){e(v)},children:(v,g)=>{var _=Qt(),b=ut(_);Tt(b,()=>t.children??Bt,()=>({ref:s})),dt(v,_)},$$slots:{default:!0}})),ft()}var Iv=Object.defineProperty,Rv=(i,t,u)=>t in i?Iv(i,t,{enumerable:!0,configurable:!0,writable:!0,value:u}):i[t]=u,ct=(i,t,u)=>(Rv(i,typeof t!="symbol"?t+"":t,u),u),sc=/\bvoid\s+main\s*\(\s*\)\s*{/g;function ho(i){const t=/^[ \t]*#include +<([\w\d./]+)>/gm;function u(m,r){let e=Dt[r];return e?ho(e):m}return i.replace(t,u)}var Yt=[];for(let i=0;i<256;i++)Yt[i]=(i<16?"0":"")+i.toString(16);function Bv(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,u=Math.random()*4294967295|0,m=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[t&255]+Yt[t>>8&255]+"-"+Yt[t>>16&15|64]+Yt[t>>24&255]+"-"+Yt[u&63|128]+Yt[u>>8&255]+"-"+Yt[u>>16&255]+Yt[u>>24&255]+Yt[m&255]+Yt[m>>8&255]+Yt[m>>16&255]+Yt[m>>24&255]).toUpperCase()}var jn=Object.assign||function(){let i=arguments[0];for(let t=1,u=arguments.length;t<u;t++){let m=arguments[t];if(m)for(let r in m)Object.prototype.hasOwnProperty.call(m,r)&&(i[r]=m[r])}return i},Nv=Date.now(),vl=new WeakMap,ml=new Map,Vv=1e10;function sa(i,t){const u=Wv(t);let m=vl.get(i);if(m||vl.set(i,m=Object.create(null)),m[u])return new m[u];const r=`_onBeforeCompile${u}`,e=function(o,h){i.onBeforeCompile.call(this,o,h);const p=this.customProgramCacheKey()+"|"+o.vertexShader+"|"+o.fragmentShader;let v=ml[p];if(!v){const g=Gv(this,o,t,u);v=ml[p]=g}o.vertexShader=v.vertexShader,o.fragmentShader=v.fragmentShader,jn(o.uniforms,this.uniforms),t.timeUniform&&(o.uniforms[t.timeUniform]={get value(){return Date.now()-Nv}}),this[r]&&this[r](o)},a=function(){return s(t.chained?i:i.clone())},s=function(o){const h=Object.create(o,l);return Object.defineProperty(h,"baseMaterial",{value:i}),Object.defineProperty(h,"id",{value:Vv++}),h.uuid=Bv(),h.uniforms=jn({},o.uniforms,t.uniforms),h.defines=jn({},o.defines,t.defines),h.defines[`TROIKA_DERIVED_MATERIAL_${u}`]="",h.extensions=jn({},o.extensions,t.extensions),h._listeners=void 0,h},l={constructor:{value:a},isDerivedMaterial:{value:!0},type:{get:()=>i.type,set:o=>{i.type=o}},isDerivedFrom:{writable:!0,configurable:!0,value:function(o){const h=this.baseMaterial;return o===h||h.isDerivedMaterial&&h.isDerivedFrom(o)||!1}},customProgramCacheKey:{writable:!0,configurable:!0,value:function(){return i.customProgramCacheKey()+"|"+u}},onBeforeCompile:{get(){return e},set(o){this[r]=o}},copy:{writable:!0,configurable:!0,value:function(o){return i.copy.call(this,o),!i.isShaderMaterial&&!i.isDerivedMaterial&&(jn(this.extensions,o.extensions),jn(this.defines,o.defines),jn(this.uniforms,la.clone(o.uniforms))),this}},clone:{writable:!0,configurable:!0,value:function(){const o=new i.constructor;return s(o).copy(this)}},getDepthMaterial:{writable:!0,configurable:!0,value:function(){let o=this._depthMaterial;return o||(o=this._depthMaterial=sa(i.isDerivedMaterial?i.getDepthMaterial():new hi({depthPacking:3201}),t),o.defines.IS_DEPTH_MATERIAL="",o.uniforms=this.uniforms),o}},getDistanceMaterial:{writable:!0,configurable:!0,value:function(){let o=this._distanceMaterial;return o||(o=this._distanceMaterial=sa(i.isDerivedMaterial?i.getDistanceMaterial():new Bi,t),o.defines.IS_DISTANCE_MATERIAL="",o.uniforms=this.uniforms),o}},dispose:{writable:!0,configurable:!0,value(){const{_depthMaterial:o,_distanceMaterial:h}=this;o&&o.dispose(),h&&h.dispose(),i.dispose.call(this)}}};return m[u]=a,new a}function Gv(i,{vertexShader:t,fragmentShader:u},m,r){let{vertexDefs:e,vertexMainIntro:a,vertexMainOutro:s,vertexTransform:l,fragmentDefs:o,fragmentMainIntro:h,fragmentMainOutro:p,fragmentColorTransform:v,customRewriter:g,timeUniform:_}=m;if(e=e||"",a=a||"",s=s||"",o=o||"",h=h||"",p=p||"",(l||g)&&(t=ho(t)),(v||g)&&(u=u.replace(/^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,`
//!BEGIN_POST_CHUNK $1
$&
//!END_POST_CHUNK
`),u=ho(u)),g){let b=g({vertexShader:t,fragmentShader:u});t=b.vertexShader,u=b.fragmentShader}if(v){let b=[];u=u.replace(/^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,w=>(b.push(w),"")),p=`${v}
${b.join(`
`)}
${p}`}if(_){const b=`
uniform float ${_};
`;e=b+e,o=b+o}return l&&(t=`vec3 troika_position_${r};
vec3 troika_normal_${r};
vec2 troika_uv_${r};
${t}
`,e=`${e}
void troikaVertexTransform${r}(inout vec3 position, inout vec3 normal, inout vec2 uv) {
  ${l}
}
`,a=`
troika_position_${r} = vec3(position);
troika_normal_${r} = vec3(normal);
troika_uv_${r} = vec2(uv);
troikaVertexTransform${r}(troika_position_${r}, troika_normal_${r}, troika_uv_${r});
${a}
`,t=t.replace(/\b(position|normal|uv)\b/g,(b,w,x,P)=>/\battribute\s+vec[23]\s+$/.test(P.substr(0,x))?w:`troika_${w}_${r}`),i.map&&i.map.channel>0||(t=t.replace(/\bMAP_UV\b/g,`troika_uv_${r}`))),t=gl(t,r,e,a,s),u=gl(u,r,o,h,p),{vertexShader:t,fragmentShader:u}}function gl(i,t,u,m,r){return(m||r||u)&&(i=i.replace(sc,`
${u}
void troikaOrigMain${t}() {`),i+=`
void main() {
  ${m}
  troikaOrigMain${t}();
  ${r}
}`),i}function zv(i,t){return i==="uniforms"?void 0:typeof t=="function"?t.toString():t}var jv=0,bl=new Map;function Wv(i){const t=JSON.stringify(i,zv);let u=bl.get(t);return u??bl.set(t,u=++jv),u}var Hv={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function Xv(i){let t=Hv[i.type];return t?Nd[t]:i}function _l(i){let t=/\buniform\s+(int|float|vec[234]|mat[34])\s+([A-Za-z_][\w]*)/g,u=Object.create(null),m;for(;(m=t.exec(i))!==null;)u[m[2]]=m[1];return u}function Kv(i){let t=[],u="";const m=sa(i,{chained:!0,customRewriter({vertexShader:e,fragmentShader:a}){let s=[],l=[],o=[],h=_l(e),p=_l(a);return t.forEach(v=>{let g=h[v],_=p[v];const b=g||_;if(b){const w=new RegExp(`\\buniform\\s+${b}\\s+${v}\\s*;`,"g"),x=new RegExp(`\\b${v}\\b`,"g"),P=`troika_attr_${v}`,C=`troika_vary_${v}`;if(s.push(`attribute ${b} ${P};`),g&&(e=e.replace(w,""),e=e.replace(x,P)),_){a=a.replace(w,""),a=a.replace(x,C);let y=`varying ${_} ${C};`;s.push(y),o.push(y),l.push(`${C} = ${P};`)}}}),e=`${s.join(`
`)}
${e.replace(sc,`
$&
${l.join(`
`)}`)}`,o.length&&(a=`${o.join(`
`)}
${a}`),{vertexShader:e,fragmentShader:a}}});m.setUniformNames=function(e){t=e||[];const a=t.sort().join("|");a!==u&&(u=a,this.needsUpdate=!0)};const r=m.customProgramCacheKey();return m.customProgramCacheKey=function(){return r+"|"+u},m.isInstancedUniformsMaterial=!0,m}var Yv=class extends El{constructor(i,t,u){super(i,t,u),this._maxCount=u,this._instancedUniformNames=[]}get geometry(){let i=this._derivedGeometry;const t=this._baseGeometry;return(!i||i.baseGeometry!==t)&&(i=this._derivedGeometry=Object.create(t),i.baseGeometry=t,i.attributes=Object.create(t.attributes),t.addEventListener("dispose",function u(){t.removeEventListener("dispose",u),i.dispose()})),i}set geometry(i){this._baseGeometry=i}get material(){let i=this._derivedMaterial;const t=this._baseMaterial||this._defaultMaterial||(this._defaultMaterial=new di);return(!i||i.baseMaterial!==t)&&(i=this._derivedMaterial=Kv(t),t.addEventListener("dispose",function u(){t.removeEventListener("dispose",u),i.dispose()})),i.setUniformNames(this._instancedUniformNames),i}set material(i){if(Array.isArray(i))throw new Error("InstancedUniformsMesh does not support multiple materials");for(;i&&i.isInstancedUniformsMaterial;)i=i.baseMaterial;this._baseMaterial=i}get customDepthMaterial(){return this.material.getDepthMaterial()}set customDepthMaterial(i){}get customDistanceMaterial(){return this.material.getDistanceMaterial()}set customDistanceMaterial(i){}setUniformAt(i,t,u){const m=this.geometry.attributes,r=`troika_attr_${i}`;let e=m[r];if(!e){const a=qv(this._baseMaterial,i),s=Zv(a);if(e=m[r]=new wo(new Float32Array(s*this._maxCount),s),a!==null)for(let l=0;l<this._maxCount;l++)wl(e,l,a);this._instancedUniformNames=[...this._instancedUniformNames,i]}wl(e,t,u),e.needsUpdate=!0}unsetUniform(i){this.geometry.deleteAttribute(`troika_attr_${i}`),this._instancedUniformNames=this._instancedUniformNames.filter(t=>t!==i)}};function wl(i,t,u){let m=i.itemSize;m===1?i.setX(t,u):m===2?i.setXY(t,u.x,u.y):m===3?u.isColor?i.setXYZ(t,u.r,u.g,u.b):i.setXYZ(t,u.x,u.y,u.z):m===4?i.setXYZW(t,u.x,u.y,u.z,u.w):u.toArray?u.toArray(i.array,t*m):i.set(u,t*m)}function qv(i,t){let u=i.uniforms;return u&&u[t]||(u=Xv(i).uniforms,u&&u[t])?u[t].value:null}function Zv(i){return i==null?0:typeof i=="number"?1:i.isVector2?2:i.isVector3||i.isColor?3:i.isVector4||i.isQuaternion?4:i.elements?i.elements.length:Array.isArray(i)?i.length:0}var Jv=(i,t)=>{const u=i.split(`
`),m=/vMapUv|vAlphaMapUv|vNormalMapUv/g;return u.map(r=>!r.includes("varying")&&!r.includes("uniform")?r.replace(m,t):r).join(`
`)},Qv=(i,t)=>{const u={USE_UV:""};return t&&(u.TRI_GEOMETRY=""),sa(i,{defines:u,uniforms:{animationData:{value:null},animationDataSize:{value:0},billboarding:{value:0},flipX:{value:0},flipY:{value:0},spritesheetData:{value:null},dataSize:{value:new At(0,0)},tint:{value:new Zn(0,0,0,0)}},vertexDefs:`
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
      `),r=Jv(r,"spriteUv"),{vertexShader:m,fragmentShader:r})})},$v=i=>{const t=[],u=[],m={},r=[],e=i.meta.size.w,a=i.meta.size.h,s=[i.meta.size.w,i.meta.size.h];for(const l in i.frames){const o=i.frames[l];t.push([o.frame.x/e,o.frame.y/a,o.frame.w/e,o.frame.h/a]),u.push(o.duration)}for(const l of i.meta.frameTags){m[l.name]=[];for(let o=l.from;o<=l.to;o++)m[l.name].push([o,u[o]]);r.push(m[l.name].length)}return{frames:t,animations:m,sheetSize:s,animationLengths:r}},em=i=>{const{frames:t,animationLengths:u,animations:m}=i,r=Math.max(t.length,u.length,...Object.values(m).map(g=>g.length)),e=2+Object.values(m).length,a=t.flat().concat(new Array((r-t.length)*4).fill(0)),s=u.map(g=>[g,0,0,0]).flat().concat(new Array((r-u.length)*4).fill(0)),l=[],o=new Map;for(let g=0;g<Object.keys(m).length;g++){const _=Object.keys(m)[g];o.set(_,g);const b=m[_].map(w=>[...w,0,0]).flat().concat(new Array((r-m[_].length)*4).fill(0));l.push(...b)}const h=[...a,...s,...l],p=new Float32Array(h);p.set(h);const v=new ui(p,r,e,qn,Yr);return v.type=Yr,v.minFilter=lr,v.magFilter=lr,v.wrapS=Fl,v.wrapT=_o,v.needsUpdate=!0,{dataTexture:v,dataWidth:r,dataHeight:e,animMap:o}},tm=()=>{const i=new kn,t=new Float32Array([0,1,0,-1,-1,0,1,-1,0]);i.setAttribute("position",new Ct(t,3));const u=new Float32Array([.5,1,0,0,1,0]);return i.setAttribute("uv",new Ct(u,2)),i.computeVertexNormals(),i},rm=new So(-1,1,1,-1,0,1),nm=class extends kn{constructor(){super(),this.setAttribute("position",new Ss([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ss([0,2,0,0,2,0],2))}},im=new nm,am=class{constructor(i){this._mesh=new Nr(im,i)}dispose(){this._mesh.geometry.dispose()}render(i){i.render(this._mesh,rm)}get material(){return this._mesh.material}set material(i){this._mesh.material=i}},om=class{constructor(i,t,u){this.variables=[],this.currentTextureIndex=0;let m=Yr;const r={passThruTexture:{value:null}},e=l(h(),r),a=new am(e);this.setDataType=function(p){return m=p,this},this.addVariable=function(p,v,g){const _={name:p,initialValueTexture:g,material:this.createShaderMaterial(v),dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:lr,magFilter:lr};return this.variables.push(_),_},this.setVariableDependencies=function(p,v){p.dependencies=v},this.init=function(){if(u.capabilities.maxVertexTextures===0)return"No support for vertex shader textures.";for(let p=0;p<this.variables.length;p++){const v=this.variables[p];v.renderTargets[0]=this.createRenderTarget(i,t,v.wrapS,v.wrapT,v.minFilter,v.magFilter),v.renderTargets[1]=this.createRenderTarget(i,t,v.wrapS,v.wrapT,v.minFilter,v.magFilter),this.renderTexture(v.initialValueTexture,v.renderTargets[0]),this.renderTexture(v.initialValueTexture,v.renderTargets[1]);const g=v.material,_=g.uniforms;if(v.dependencies!==null)for(let b=0;b<v.dependencies.length;b++){const w=v.dependencies[b];if(w.name!==v.name){let x=!1;for(let P=0;P<this.variables.length;P++)if(w.name===this.variables[P].name){x=!0;break}if(!x)return"Variable dependency not found. Variable="+v.name+", dependency="+w.name}_[w.name]={value:null},g.fragmentShader=`
uniform sampler2D `+w.name+`;
`+g.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){const p=this.currentTextureIndex,v=this.currentTextureIndex===0?1:0;for(let g=0,_=this.variables.length;g<_;g++){const b=this.variables[g];if(b.dependencies!==null){const w=b.material.uniforms;for(let x=0,P=b.dependencies.length;x<P;x++){const C=b.dependencies[x];w[C.name].value=C.renderTargets[p].texture}}this.doRenderTarget(b.material,b.renderTargets[v])}this.currentTextureIndex=v},this.getCurrentRenderTarget=function(p){return p.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(p){return p.renderTargets[this.currentTextureIndex===0?1:0]},this.dispose=function(){a.dispose();const p=this.variables;for(let v=0;v<p.length;v++){const g=p[v];g.initialValueTexture&&g.initialValueTexture.dispose();const _=g.renderTargets;for(let b=0;b<_.length;b++)_[b].dispose()}};function s(p){p.defines.resolution="vec2( "+i.toFixed(1)+", "+t.toFixed(1)+" )"}this.addResolutionDefine=s;function l(p,v){v=v||{};const g=new gr({name:"GPUComputationShader",uniforms:v,vertexShader:o(),fragmentShader:p});return s(g),g}this.createShaderMaterial=l,this.createRenderTarget=function(p,v,g,_,b,w){return p=p||i,v=v||t,g=g||1001,_=_||1001,b=b||1003,w=w||1003,new eo(p,v,{wrapS:g,wrapT:_,minFilter:b,magFilter:w,format:qn,type:m,depthBuffer:!1})},this.createTexture=function(){const p=new Float32Array(i*t*4),v=new ui(p,i,t,qn,Yr);return v.needsUpdate=!0,v},this.renderTexture=function(p,v){r.passThruTexture.value=p,this.doRenderTarget(e,v),r.passThruTexture.value=null},this.doRenderTarget=function(p,v){const g=u.getRenderTarget(),_=u.xr.enabled,b=u.shadowMap.autoUpdate;u.xr.enabled=!1,u.shadowMap.autoUpdate=!1,a.material=p,u.setRenderTarget(v),a.render(u),a.material=e,u.xr.enabled=_,u.shadowMap.autoUpdate=b,u.setRenderTarget(g)};function o(){return`void main()	{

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
`,lm=(i=512)=>{const t=new Float32Array(i**2*4);for(let m=0;m<i**2*4;m++)t[m]=0;const u=new ui(t,i,i,qn,Yr);return u.minFilter=lr,u.magFilter=lr,u.wrapS=Fl,u.wrapT=_o,u.needsUpdate=!0,u},cm=i=>{if(i<=0)return 1;let t=1;for(;t<i;)t<<=1;return t},um=(i,t)=>{const u=cm(Math.sqrt(t)),m=new om(u,u,i),r=m.createTexture(),e=m.addVariable("progress",sm,r),a=lm(u);e.material.uniforms.instructionsTexture={value:a},e.material.uniforms.spritesheetData={value:null},e.material.uniforms.fps={value:0},e.material.uniforms.deltaTime={value:0},e.material.uniforms.dataSize={value:new At},m.setVariableDependencies(e,[e]);const s=m.init();s!==null&&console.error(s);let l=!1;return{gpuCompute:m,animationRunner:e,progressDataTexture:a,utils:{updateAnimationAt:(o,h)=>{const p=o*4;a.image.data[p]=h,l=!0},updateOffsetAt:(o,h)=>{const p=o*4;a.image.data[p+1]=h,l=!0},updatePlaymodeAt:(o,h)=>{const p=o*4;a.image.data[p+2]=h,l=!0},updateFrameAt:(o,h)=>{const p=o*4;a.image.data[p+3]=h+10,l=!0}},update:()=>{l&&(a.needsUpdate=!0,l=!1),m.compute()}}},dm=class{constructor(){ct(this,"_previousTime"),ct(this,"_currentTime"),ct(this,"_startTime"),ct(this,"_delta"),ct(this,"_elapsed"),ct(this,"_timescale"),ct(this,"_useFixedDelta"),ct(this,"_fixedDelta"),ct(this,"_usePageVisibilityAPI"),ct(this,"_pageVisibilityHandler"),this._previousTime=0,this._currentTime=0,this._startTime=Qa(),this._delta=0,this._elapsed=0,this._timescale=1,this._useFixedDelta=!1,this._fixedDelta=16.67,this._usePageVisibilityAPI=typeof document<"u"&&document.hidden!==void 0,this._usePageVisibilityAPI===!0&&(this._pageVisibilityHandler=hm.bind(this),document.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disableFixedDelta(){return this._useFixedDelta=!1,this}dispose(){return this._usePageVisibilityAPI===!0&&document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this}enableFixedDelta(){return this._useFixedDelta=!0,this}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getFixedDelta(){return this._fixedDelta/1e3}getTimescale(){return this._timescale}reset(){return this._currentTime=Qa()-this._startTime,this}setFixedDelta(i){return this._fixedDelta=i*1e3,this}setTimescale(i){return this._timescale=i,this}update(){return this._useFixedDelta===!0?this._delta=this._fixedDelta:(this._previousTime=this._currentTime,this._currentTime=Qa()-this._startTime,this._delta=this._currentTime-this._previousTime),this._delta*=this._timescale,this._elapsed+=this._delta,this}};function Qa(){return(typeof performance>"u"?Date:performance).now()}function hm(){document.hidden===!1&&this.reset()}var $a={FORWARD:0,REVERSE:1,PAUSE:2,PINGPONG:3},fm=class extends Yv{constructor(i,t,u,m={geometry:"quad"}){let r;m.geometry||(m.geometry="quad"),m.geometry==="tri"&&(r=tm()),m.geometry==="quad"&&(r=new Mn(1,1)),m.geometry&&typeof m.geometry!="string"&&(r=m.geometry);const e=Qv(i,m?.geometry==="tri");super(r,e,t),ct(this,"_spriteMaterial"),ct(this,"_spritesheet"),ct(this,"_animationMap"),ct(this,"_fps",15),ct(this,"_timer"),ct(this,"compute"),"187">=159?(this.instanceMatrix.clearUpdateRanges(),this.instanceMatrix.addUpdateRange(0,t*16)):this.instanceMatrix.updateRange.count=t*16,this.instanceColor&&("187">=159?(this.instanceColor.clearUpdateRanges(),this.instanceColor.addUpdateRange(0,t*3)):this.instanceColor.updateRange.count=t*3),this.compute=um(u,t),this._spriteMaterial=e,m.spritesheet&&this.updateSpritesheet(m.spritesheet),this._timer=new dm,this._animationMap=new Map,this._spriteMaterial.uniforms.animationData.value=this.compute.gpuCompute.getCurrentRenderTarget(this.compute.animationRunner).texture,this._spriteMaterial.uniforms.animationDataSize.value=this.compute.progressDataTexture.image.width}updateSpritesheet(i){const{dataTexture:t,dataWidth:u,dataHeight:m,animMap:r}=em(i);this._spriteMaterial.uniforms.spritesheetData.value=t,this._spriteMaterial.uniforms.dataSize.value.x=u,this._spriteMaterial.uniforms.dataSize.value.y=m,this.compute.animationRunner.material.uniforms.dataSize.value=new At(u,m),this.compute.animationRunner.material.uniforms.spritesheetData.value=t,this._animationMap=r}get spritesheet(){return this._spritesheet}set spritesheet(i){this.updateSpritesheet(i),this._spritesheet=i}get animationMap(){return this._animationMap}get animation(){return{setAt:(i,t)=>{this.compute.utils.updateAnimationAt(i,this._animationMap.get(t)||0)}}}get frame(){return{setAt:(i,t,u)=>{var m;let r=t;u&&(r=(m=this.spritesheet)==null?void 0:m.animations[u][t][0]),this.compute.utils.updateFrameAt(i,r)},unsetAt:i=>{this.compute.utils.updateFrameAt(i,-10)},unsetAll:()=>{for(let i=0;i<this.count;i++)this.compute.utils.updateFrameAt(i,-10)}}}get playmode(){return{setAt:(i,t)=>{this.compute.utils.updatePlaymodeAt(i,$a[t])},setAll:i=>{for(let t=0;t<this.count;t++){const u=this.compute.progressDataTexture.image.data[t*4+2]>=10?10:0;this.compute.utils.updatePlaymodeAt(t,u+$a[i])}}}}get billboarding(){return{setAt:(i,t)=>{this.setUniformAt("billboarding",i,t?1:0)},setAll:i=>{this._spriteMaterial.uniforms.billboarding.value=i?1:0},unsetAll:()=>{this.unsetUniform("billboarding")}}}get offset(){return{setAt:(i,t)=>{this.compute.utils.updateOffsetAt(i,t)},randomizeAll:(i=1)=>{for(let t=0;t<this.count;t++)this.compute.utils.updateOffsetAt(t,Math.random()*i)}}}get loop(){return{setAt:(i,t)=>{const u=this.compute.progressDataTexture.image.data[i*4+2]%10;this.compute.utils.updatePlaymodeAt(i,u+(t?0:10))},setAll:i=>{for(let t=0;t<this.count;t++){const u=this.compute.progressDataTexture.image.data[t*4+2]%10;this.compute.utils.updatePlaymodeAt(t,u+(i?0:10))}}}}get flipX(){return{setAt:(i,t)=>{this.setUniformAt("flipX",i,t?1:0)},setGlobal:i=>{this._spriteMaterial.uniforms.flipX.value=i?1:0},unsetAll:()=>{this.unsetUniform("flipX")}}}get flipY(){return{setAt:(i,t)=>{this.setUniformAt("flipY",i,t?1:0)},setGlobal:i=>{this._spriteMaterial.uniforms.flipY.value=i?1:0},unsetAll:()=>{this.unsetUniform("flipY")}}}play(i,t=!0,u="FORWARD"){return{at:m=>{this.compute.utils.updateAnimationAt(m,this._animationMap.get(i)||0),this.compute.utils.updatePlaymodeAt(m,$a[u]+(t?0:10))}}}get hueShift(){const i=new Zn;return{setGlobal:t=>{t?i.set(t.h,t.s,t.v,1):i.setW(0),this._spriteMaterial.uniforms.tint.value=i}}}get fps(){return this._fps}set fps(i){this._fps=i,this.compute.animationRunner.material.uniforms.fps.value=i}update(){this._timer.update();const i=this._timer.getDelta();this.compute.animationRunner.material.uniforms.deltaTime.value=i,this.compute.update()}};function pm(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Po={exports:{}};Po.exports=fa;Po.exports.default=fa;function fa(i,t,u){u=u||2;var m=t&&t.length,r=m?t[0]*u:i.length,e=lc(i,0,r,u,!0),a=[];if(!e||e.next===e.prev)return a;var s,l,o,h,p,v,g;if(m&&(e=_m(i,t,e,u)),i.length>80*u){s=o=i[0],l=h=i[1];for(var _=u;_<r;_+=u)p=i[_],v=i[_+1],p<s&&(s=p),v<l&&(l=v),p>o&&(o=p),v>h&&(h=v);g=Math.max(o-s,h-l),g=g!==0?32767/g:0}return Li(e,a,u,s,l,g,0),a}function lc(i,t,u,m,r){var e,a;if(r===vo(i,t,u,m)>0)for(e=t;e<u;e+=m)a=yl(e,i[e],i[e+1],a);else for(e=u-m;e>=t;e-=m)a=yl(e,i[e],i[e+1],a);return a&&pa(a,a.next)&&(Ii(a),a=a.next),a}function Jn(i,t){if(!i)return i;t||(t=i);var u=i,m;do if(m=!1,!u.steiner&&(pa(u,u.next)||xt(u.prev,u,u.next)===0)){if(Ii(u),u=t=u.prev,u===u.next)break;m=!0}else u=u.next;while(m||u!==t);return t}function Li(i,t,u,m,r,e,a){if(i){!a&&e&&Cm(i,m,r,e);for(var s=i,l,o;i.prev!==i.next;){if(l=i.prev,o=i.next,e?mm(i,m,r,e):vm(i)){t.push(l.i/u|0),t.push(i.i/u|0),t.push(o.i/u|0),Ii(i),i=o.next,s=o.next;continue}if(i=o,i===s){a?a===1?(i=gm(Jn(i),t,u),Li(i,t,u,m,r,e,2)):a===2&&bm(i,t,u,m,r,e):Li(Jn(i),t,u,m,r,e,1);break}}}}function vm(i){var t=i.prev,u=i,m=i.next;if(xt(t,u,m)>=0)return!1;for(var r=t.x,e=u.x,a=m.x,s=t.y,l=u.y,o=m.y,h=r<e?r<a?r:a:e<a?e:a,p=s<l?s<o?s:o:l<o?l:o,v=r>e?r>a?r:a:e>a?e:a,g=s>l?s>o?s:o:l>o?l:o,_=m.next;_!==t;){if(_.x>=h&&_.x<=v&&_.y>=p&&_.y<=g&&ci(r,s,e,l,a,o,_.x,_.y)&&xt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function mm(i,t,u,m){var r=i.prev,e=i,a=i.next;if(xt(r,e,a)>=0)return!1;for(var s=r.x,l=e.x,o=a.x,h=r.y,p=e.y,v=a.y,g=s<l?s<o?s:o:l<o?l:o,_=h<p?h<v?h:v:p<v?p:v,b=s>l?s>o?s:o:l>o?l:o,w=h>p?h>v?h:v:p>v?p:v,x=fo(g,_,t,u,m),P=fo(b,w,t,u,m),C=i.prevZ,y=i.nextZ;C&&C.z>=x&&y&&y.z<=P;){if(C.x>=g&&C.x<=b&&C.y>=_&&C.y<=w&&C!==r&&C!==a&&ci(s,h,l,p,o,v,C.x,C.y)&&xt(C.prev,C,C.next)>=0||(C=C.prevZ,y.x>=g&&y.x<=b&&y.y>=_&&y.y<=w&&y!==r&&y!==a&&ci(s,h,l,p,o,v,y.x,y.y)&&xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;C&&C.z>=x;){if(C.x>=g&&C.x<=b&&C.y>=_&&C.y<=w&&C!==r&&C!==a&&ci(s,h,l,p,o,v,C.x,C.y)&&xt(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;y&&y.z<=P;){if(y.x>=g&&y.x<=b&&y.y>=_&&y.y<=w&&y!==r&&y!==a&&ci(s,h,l,p,o,v,y.x,y.y)&&xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gm(i,t,u){var m=i;do{var r=m.prev,e=m.next.next;!pa(r,e)&&cc(r,m,m.next,e)&&Oi(r,e)&&Oi(e,r)&&(t.push(r.i/u|0),t.push(m.i/u|0),t.push(e.i/u|0),Ii(m),Ii(m.next),m=i=e),m=m.next}while(m!==i);return Jn(m)}function bm(i,t,u,m,r,e){var a=i;do{for(var s=a.next.next;s!==a.prev;){if(a.i!==s.i&&Mm(a,s)){var l=uc(a,s);a=Jn(a,a.next),l=Jn(l,l.next),Li(a,t,u,m,r,e,0),Li(l,t,u,m,r,e,0);return}s=s.next}a=a.next}while(a!==i)}function _m(i,t,u,m){for(var r=[],e=0,a=t.length,s,l,o;e<a;e++)s=t[e]*m,l=e<a-1?t[e+1]*m:i.length,o=lc(i,s,l,m,!1),o===o.next&&(o.steiner=!0),r.push(Pm(o));for(r.sort(wm),e=0;e<r.length;e++)u=ym(r[e],u);return u}function wm(i,t){return i.x-t.x}function ym(i,t){var u=xm(i,t);if(!u)return t;var m=uc(u,i);return Jn(m,m.next),Jn(u,u.next)}function xm(i,t){var u=t,m=i.x,r=i.y,e=-1/0,a;do{if(r<=u.y&&r>=u.next.y&&u.next.y!==u.y){var s=u.x+(r-u.y)*(u.next.x-u.x)/(u.next.y-u.y);if(s<=m&&s>e&&(e=s,a=u.x<u.next.x?u:u.next,s===m))return a}u=u.next}while(u!==t);if(!a)return null;var l=a,o=a.x,h=a.y,p=1/0,v;u=a;do m>=u.x&&u.x>=o&&m!==u.x&&ci(r<h?m:e,r,o,h,r<h?e:m,r,u.x,u.y)&&(v=Math.abs(r-u.y)/(m-u.x),Oi(u,i)&&(v<p||v===p&&(u.x>a.x||u.x===a.x&&Sm(a,u)))&&(a=u,p=v)),u=u.next;while(u!==l);return a}function Sm(i,t){return xt(i.prev,i,t.prev)<0&&xt(t.next,i,i.next)<0}function Cm(i,t,u,m){var r=i;do r.z===0&&(r.z=fo(r.x,r.y,t,u,m)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,km(r)}function km(i){var t,u,m,r,e,a,s,l,o=1;do{for(u=i,i=null,e=null,a=0;u;){for(a++,m=u,s=0,t=0;t<o&&(s++,m=m.nextZ,!!m);t++);for(l=o;s>0||l>0&&m;)s!==0&&(l===0||!m||u.z<=m.z)?(r=u,u=u.nextZ,s--):(r=m,m=m.nextZ,l--),e?e.nextZ=r:i=r,r.prevZ=e,e=r;u=m}e.nextZ=null,o*=2}while(a>1);return i}function fo(i,t,u,m,r){return i=(i-u)*r|0,t=(t-m)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pm(i){var t=i,u=i;do(t.x<u.x||t.x===u.x&&t.y<u.y)&&(u=t),t=t.next;while(t!==i);return u}function ci(i,t,u,m,r,e,a,s){return(r-a)*(t-s)>=(i-a)*(e-s)&&(i-a)*(m-s)>=(u-a)*(t-s)&&(u-a)*(e-s)>=(r-a)*(m-s)}function Mm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Em(i,t)&&(Oi(i,t)&&Oi(t,i)&&Dm(i,t)&&(xt(i.prev,i,t.prev)||xt(i,t.prev,t))||pa(i,t)&&xt(i.prev,i,i.next)>0&&xt(t.prev,t,t.next)>0)}function xt(i,t,u){return(t.y-i.y)*(u.x-t.x)-(t.x-i.x)*(u.y-t.y)}function pa(i,t){return i.x===t.x&&i.y===t.y}function cc(i,t,u,m){var r=$i(xt(i,t,u)),e=$i(xt(i,t,m)),a=$i(xt(u,m,i)),s=$i(xt(u,m,t));return!!(r!==e&&a!==s||r===0&&Qi(i,u,t)||e===0&&Qi(i,m,t)||a===0&&Qi(u,i,m)||s===0&&Qi(u,t,m))}function Qi(i,t,u){return t.x<=Math.max(i.x,u.x)&&t.x>=Math.min(i.x,u.x)&&t.y<=Math.max(i.y,u.y)&&t.y>=Math.min(i.y,u.y)}function $i(i){return i>0?1:i<0?-1:0}function Em(i,t){var u=i;do{if(u.i!==i.i&&u.next.i!==i.i&&u.i!==t.i&&u.next.i!==t.i&&cc(u,u.next,i,t))return!0;u=u.next}while(u!==i);return!1}function Oi(i,t){return xt(i.prev,i,i.next)<0?xt(i,t,i.next)>=0&&xt(i,i.prev,t)>=0:xt(i,t,i.prev)<0||xt(i,i.next,t)<0}function Dm(i,t){var u=i,m=!1,r=(i.x+t.x)/2,e=(i.y+t.y)/2;do u.y>e!=u.next.y>e&&u.next.y!==u.y&&r<(u.next.x-u.x)*(e-u.y)/(u.next.y-u.y)+u.x&&(m=!m),u=u.next;while(u!==i);return m}function uc(i,t){var u=new po(i.i,i.x,i.y),m=new po(t.i,t.x,t.y),r=i.next,e=t.prev;return i.next=t,t.prev=i,u.next=r,r.prev=u,m.next=u,u.prev=m,e.next=m,m.prev=e,m}function yl(i,t,u,m){var r=new po(i,t,u);return m?(r.next=m.next,r.prev=m,m.next.prev=r,m.next=r):(r.prev=r,r.next=r),r}function Ii(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function po(i,t,u){this.i=i,this.x=t,this.y=u,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}fa.deviation=function(i,t,u,m){var r=t&&t.length,e=r?t[0]*u:i.length,a=Math.abs(vo(i,0,e,u));if(r)for(var s=0,l=t.length;s<l;s++){var o=t[s]*u,h=s<l-1?t[s+1]*u:i.length;a-=Math.abs(vo(i,o,h,u))}var p=0;for(s=0;s<m.length;s+=3){var v=m[s]*u,g=m[s+1]*u,_=m[s+2]*u;p+=Math.abs((i[v]-i[_])*(i[g+1]-i[v+1])-(i[v]-i[g])*(i[_+1]-i[v+1]))}return a===0&&p===0?0:Math.abs((p-a)/a)};function vo(i,t,u,m){for(var r=0,e=t,a=u-m;e<u;e+=m)r+=(i[a]-i[e])*(i[e+1]+i[a+1]),a=e;return r}fa.flatten=function(i){for(var t=i[0][0].length,u={vertices:[],holes:[],dimensions:t},m=0,r=0;r<i.length;r++){for(var e=0;e<i[r].length;e++)for(var a=0;a<t;a++)u.vertices.push(i[r][e][a]);r>0&&(m+=i[r-1].length,u.holes.push(m))}return u};var Tm=pm(Po.exports);new At;new At;function Am(i,t){return[i%t,Math.floor(i/t)]}function Um(i,t,u){for(var m=0,r=0;m<i.length;m+=t,r++)if(t===3){var e=u([i[m],i[m+1],i[m+2]],r);i.set(e,m)}else i.set(u([i[m],i[m+1]],r),m);return i}function Fm(i,t,u,m){var r=u.x-m.x,e=i.x-t.x,a=u.y-m.y,s=i.y-t.y,l=e*a-s*r;if(l==0)throw new Error("Number of intersection points is zero or infinity.");var o=i.x*t.y-i.y*t.x,h=u.x*m.y-u.y*m.x;return{x:(o*r-e*h)/l,y:(o*a-s*h)/l}}function Lm(i){for(var t=0,u=0,m=i.length;u<m;u++){var r=i[u].x,e=i[u==i.length-1?0:u+1].y,a=i[u==i.length-1?0:u+1].x,s=i[u].y;t+=r*e*.5,t-=a*s*.5}return Math.abs(t)}function Om([i,t,u]){return Math.abs((i.x*(t.y-u.y)+t.x*(u.y-i.y)+u.x*(i.y-t.y))/2)}function Im(i,t=8){const u=i.slice();let m=0;for(;u.length>t&&m<1e3;){m++;let r=1/0,e=null;for(let a=0;a<=u.length-1;a++){const s=u.length,l=[a,(a+1)%s,(a+2)%s,(a+3)%s],o=u[l[0]],h=u[l[1]],p=u[l[2]],v=u[l[3]];try{const g=Fm(o,h,p,v),_=Om([g,h,p]);_<r&&(r=_,e={point:g,area:_,indicesToRemove:[l[1],l[2]]})}catch(g){console.log(g)}}if(e){const a=e.indicesToRemove[0],s=e.indicesToRemove[1];s>a?(u.splice(s,1),u.splice(a,1)):(u.splice(a,1),u.splice(s,1)),u.splice(Math.min(a,s),0,e.point)}}return u}var mo;(i=>{function t(r){let e=r.slice();return e.sort(i.POINT_COMPARATOR),i.makeHullPresorted(e)}i.makeHull=t;function u(r){if(r.length<=1)return r.slice();let e=[];for(let s=0;s<r.length;s++){const l=r[s];for(;e.length>=2;){const o=e[e.length-1],h=e[e.length-2];if((o.x-h.x)*(l.y-h.y)>=(o.y-h.y)*(l.x-h.x))e.pop();else break}e.push(l)}e.pop();let a=[];for(let s=r.length-1;s>=0;s--){const l=r[s];for(;a.length>=2;){const o=a[a.length-1],h=a[a.length-2];if((o.x-h.x)*(l.y-h.y)>=(o.y-h.y)*(l.x-h.x))a.pop();else break}a.push(l)}return a.pop(),e.length==1&&a.length==1&&e[0].x==a[0].x&&e[0].y==a[0].y?e:e.concat(a)}i.makeHullPresorted=u;function m(r,e){return r.x<e.x?-1:r.x>e.x?1:r.y<e.y?-1:r.y>e.y?1:0}i.POINT_COMPARATOR=m})(mo||(mo={}));function Rm(i,t){const u=new Float32Array(i);for(let m=0;m<i;m++)u[m*3]=t[0],u[m*3+1]=t[1],u[m*3+2]=t[2];return u}function Bm(i,t,u=()=>Math.random()){const m=t+1,r=new Float32Array(i.length/t*m);for(let e=0;e<i.length;e+=t){let a=e/t*m;r[a]=i[e],r[a+1]=i[e+1],t===2&&(r[a+2]=u(a)),t===3&&(r[a+2]=i[e+2],r[a+3]=u(a))}return r}function Nm(i){const t=new Float32Array(i.length*2);for(let u=0;u<i.length;u++)t[u*2]=i[u].x,t[u*2+1]=i[u].y;return t}function Vm(i,t,u){const m=[],r=i%(t*4)/4,e=Math.floor(i/(t*4)),a=e-1,s=e+1,l=r-1,o=r+1;return a>=0?m.push(a*t+r):m.push(null),s<u?m.push(s*t+r):m.push(null),l>=0?m.push(e*t+l):m.push(null),o<t?m.push(e*t+o):m.push(null),m}var Gm=i=>(...t)=>t[3]/255>0,zm={threshold:.01,slices:[1,1],indices:[0,0],scale:1,filter:Gm},jm=class{constructor(i,t,u){ct(this,"points",[]),ct(this,"data",{areaReduction:0}),ct(this,"debug",!0),ct(this,"index"),ct(this,"positions"),ct(this,"uv"),ct(this,"defaultSettings",zm),ct(this,"settings"),this.vertices=u,this.settings={...this.defaultSettings,...t};const{slices:m}=this.settings,r=Wm("bvc-image",i.width,i.height);this.points=this.getPoints(i,r);const e=Im(mo.makeHull(this.points),u),a=e.map(h=>{let p=Hm(h,[i.width,i.height],m);return p.y=-1*p.y,p}),{scale:s}=this.settings;this.data.areaReduction=1-Lm(e)/(i.width/m[0]*(i.height/m[1]))*s;const l=Nm(a),o=Tm(l,null,2);this.positions=Bm(l,2,()=>0),this.index=Uint32Array.from(o),this.uv=Um(l.slice(0),2,h=>{let p=h[0]+.5;p=p/this.settings.slices[0]+1/this.settings.slices[0]*this.settings.indices[0];let v=h[1]+.5;return v=v/this.settings.slices[1]+1-1/this.settings.slices[1]*(this.settings.indices[1]+1),[p,v]})}getImageData(i,t){const u=t.getContext("2d");u.drawImage(i,0,0);const[m,r]=this.settings.indices,[e,a]=this.settings.slices,s=t.width/e,l=t.height/a;return u.getImageData(s*m,l*r,s,l)}getPoints(i,t){const u=this.getImageData(i,t),m=u.data,r=[],e=this.settings.filter(this.settings.threshold),a=s=>s!==null&&e(m[s*4],m[s*4+1],m[s*4+2],m[s*4+3]);for(let s=0;s<m.length;s+=4)if(e(m[s+0],m[s+1],m[s+2],m[s+3])){if(Vm(s,t.width,t.height).every(a))continue;const[l,o]=Am(s/4,u.width);r.push({x:l,y:o})}return r}},Wm=(i="debug-canvas",t,u)=>{const m=document.querySelector(`#${i}`)||document.createElement("canvas");return m.id=i,m.width=t,m.height=u,m.id=i,m},Hm=(i,t,u)=>({x:(i.x-t[0]/(2*u[0]))/(t[0]/u[0]),y:(i.y-t[1]/(2*u[1]))/(t[1]/u[1])}),Xm={threshold:.01,slices:[1,1],indices:[1,1]},Km=class extends kn{constructor(i,t=8,u=.01,m=[1,1],r=[0,0]){super(),ct(this,"image"),ct(this,"vertices",8),ct(this,"settings",Xm),this.vertices=t,this.settings={...this.settings,threshold:u,slices:m,indices:r},this.image="image"in i?i.image:i,this.build()}build(){const i=new jm(this.image,this.settings,this.vertices),t=i.positions.length,u=new Ct(i.index,1),m=new Ct(i.positions,3),r=new Ct(Rm(t,[0,0,1]),3),e=new Ct(i.uv,2);this.userData.reduction=i.data.areaReduction,this.setIndex(u),this.setAttribute("position",m),this.setAttribute("normal",r),this.setAttribute("uv",e)}},Ym=()=>new qm,qm=class{constructor(){ct(this,"animations"),this.animations=[]}add(i,t,u){const m={name:"",imageUrl:i};return Array.isArray(u)?m.multiAnimations=u:m.name=u,t.type=="rowColumn"&&(m.auto={type:"rowColumn",width:t.width,height:t.height}),t.type=="frameSize"&&(m.auto={type:"frameSize",width:t.width,height:t.height}),this.animations.push(m),this}async build(i={}){const t=new Rd,u={frames:[],animations:{},sheetSize:[0,0],animationLengths:[]};let m=new yo;const r=[];let e=0,a=0;for(const _ of this.animations){const b=await t.loadAsync(_.imageUrl),w=b.width,x=b.height;e=Math.max(e,w),a+=x,r.push({img:b,w,h:x})}const s=document.createElement("canvas");s.width=e,s.height=a;const l=s.getContext("2d");let o=0;for(const{img:_,h:b}of r)l?.drawImage(_,0,o,_.width,_.height),o+=b;m=new Cs(s),m.needsUpdate=!0;let h=0,p=0,v=0,g=64;for(const _ of this.animations){const b=r[h];let w=0;if(_.auto){let x=0,P=0;_.auto.type=="frameSize"&&(P=b.w/_.auto.width,x=b.h/_.auto.height),_.auto.type=="rowColumn"&&(P=_.auto.width,x=_.auto.height);const C=b.w/P,y=b.h/x;w=x*P,_.multiAnimations||(u.animations[_.name]=[]);const k=new Map;for(let E=0;E<x;E++){v+=y;for(let T=0;T<P;T++){if(u.frames.push([b.w/P*T/e,1-v/a,C/e,y/a]),_.multiAnimations){const D=E*P+T;k.set(D,p)}else u.animations[_.name].push([p,1]);p++}}if(_.multiAnimations)for(const E of _.multiAnimations){u.animations[E.name]=[],u.animationLengths.push(E.frameRange[1]-E.frameRange[0]+1);for(let T=E.frameRange[0];T<=E.frameRange[1];T++)u.animations[E.name].push([k.get(T),1])}else u.animationLengths.push(w)}h++}if(m.matrixAutoUpdate=!1,m.generateMipmaps=!1,m.premultiplyAlpha=!1,m.wrapS=m.wrapT=1e3,m.magFilter=m.minFilter=1003,m.colorSpace="srgb",u.sheetSize=[e,a],i.makeSlimGeometry){const _=document.createElement("canvas");_.width=g,_.height=g;const b=_.getContext("2d"),w=e/g,x=a/g;for(let y=0;y<w;y++)for(let k=0;k<x;k++){const E=y*g,T=k*g;b?.drawImage(s,E,T,g,g,0,0,g,g)}const P=new Cs(_);P.magFilter=m.minFilter=lr,P.colorSpace=Cl;const C=new Km(P,i.slimOptions?i.slimOptions.vertices:8,i.slimOptions?i.slimOptions.alphaThreshold:0);return{spritesheet:u,texture:m,geometry:C}}return{spritesheet:u,texture:m}}};function Zm(i,t){ht(t,!0);let u=K(t,"id",3,0),m=K(t,"position",19,()=>[0,0,0]),r=K(t,"scale",19,()=>[1,1]);const{updatePosition:e,sprite:a}=xl("instanced-sprite-ctx");It(()=>{m()!==void 0&&e(u(),m(),r())}),It(()=>{t.animationName!==void 0&&a.animation.setAt(u(),t.animationName)}),It(()=>{t.playmode!==void 0&&a.playmode.setAt(u(),t.playmode)}),It(()=>{t.billboarding!==void 0&&a.billboarding.setAt(u(),t.billboarding)}),It(()=>{t.offset!==void 0&&a.offset.setAt(u(),t.offset)}),It(()=>{t.loop!==void 0&&a.loop.setAt(u(),t.loop)}),It(()=>{t.flipX!==void 0&&a.flipX.setAt(u(),t.flipX)}),It(()=>{t.flipY!==void 0&&a.flipY.setAt(u(),t.flipY)}),It(()=>{t.frameId!==void 0&&a.frame.setAt(u(),t.frameId,t.animationName)}),ft()}var Jm=new Set(["$$slots","$$events","$$legacy","autoUpdate","baseMaterial","fps","billboarding","playmode","count","alphaTest","transparent","hueShift","randomPlaybackOffset","spritesheet","ref","children"]);function Bg(i,t){ht(t,!0);let u=K(t,"autoUpdate",3,!0),m=K(t,"baseMaterial",3,di),r=K(t,"fps",3,15),e=K(t,"playmode",3,"FORWARD"),a=K(t,"count",3,1e3),s=K(t,"alphaTest",3,.1),l=K(t,"transparent",3,!0),o=K(t,"randomPlaybackOffset",3,!1),h=K(t,"ref",15),p=Pt(t,Jm);const v=pn(()=>({baseMaterial:m(),alphaTest:s(),transparent:l(),count:a()})),g=new v.baseMaterial({transparent:v.transparent,alphaTest:v.alphaTest,side:2}),{renderer:_}=kt(),b=new fm(g,v.count,_),w=Td(new Map);It(()=>{t.spritesheet&&(b.spritesheet=t.spritesheet.spritesheet,w.set(b.animationMap),b.material.map=t.spritesheet.texture,b.material.needsUpdate=!0)}),It(()=>{b.material.alphaTest=s()}),It(()=>{b.material.transparent=l()}),It(()=>{b.fps=r()}),It(()=>b.hueShift.setGlobal(t.hueShift)),It(()=>{if(t.billboarding===void 0){b.billboarding.unsetAll();return}else b.billboarding.setAll(t.billboarding)}),It(()=>{if(e()===void 0){b.playmode.setAll("PAUSE");return}else b.playmode.setAll(e())});let x=vn(!1);It(()=>{if(ne(x)===!1&&o()&&b.offset.randomizeAll(o()===!0?100:o()),ne(x)===!0&&!o())for(let k=0;k<v.count;k++)b.offset.setAt(k,0);qt(x,!!o(),!0)});let P=!1;const C=new Pn,y=(k,E,T=[1,1])=>{C.makeScale(T[0],T[1],1),C.setPosition(...E),b.setMatrixAt(k,C),P=!0};Ud("instanced-sprite-ctx",{sprite:b,count:v.count,animationMap:w,updatePosition:y}),Vt(()=>{u()&&b.update(),P&&(b.instanceMatrix.needsUpdate=!0,P=!1)}),b.update(),et(i,Nt({get is(){return b},frustumCulled:!1},()=>p,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/InstancedSprite/InstancedSprite.svelte",index:0},get ref(){return h()},set ref(k){h(k)},children:(k,E)=>{var T=Qt(),D=ut(T);Tt(D,()=>t.children??Bt,()=>({Instance:Zm})),dt(k,T)},$$slots:{default:!0}})),ft()}var Qm=()=>xl("instanced-sprite-ctx"),$m=i=>{const t=Ym(),u=[];for(const{url:m,type:r,width:e,height:a,animations:s}of i){for(const l of s)u.push(l.name);t.add(m,{type:r,width:e,height:a},s)}return{spritesheet:t.build(),useInstancedSprite:Qm}},eg=(i,t)=>{const u=new Al().load(t,r=>{r.matrixAutoUpdate=!1,r.generateMipmaps=!1,r.premultiplyAlpha=!1,r.wrapS=u.wrapT=_o,r.magFilter=u.minFilter=lr,r.colorSpace=Cl,r.needsUpdate=!0});return(async()=>{const r=await(await fetch(i)).json();return{spritesheet:$v(r),texture:u}})()},Ng={from:$m,fromAseprite:eg};export{pg as C,ug as D,dg as E,cg as O,vg as S,hg as T,wg as _,Lg as a,gg as b,Ag as c,Pg as d,kg as f,yg as g,xg as h,Rg as i,Tg as l,Sg as m,Qm as n,Fg as o,Cg as p,Bg as r,Ug as s,Ng as t,Dg as u,_g as v,fg as w,mg as x,bg as y};
