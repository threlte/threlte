import"./disclose-version.DsnmJJEf.js";import"./legacy.Bo3sEplC.js";import{p as se,M as ye,L as R,g as e,u as p,f as O,s as u,n as we,a as ne,ac as x,c as Se,r as De}from"./runtime.DLdkg5Kz.js";import{c as Ue,f as V,a as G}from"./template.B2QqRX6L.js";import{C as Ce}from"./Canvas.6EE1rp88.js";import{G as Me,W as te,Z as _e,a0 as re,a,au as $e,a9 as be,_ as A,aK as Ie,M as ke,bm as Pe,b4 as E,bZ as Te,bS as Be}from"./observe.svelte.BU_01ud5.js";import{i as Re}from"./lifecycle.BWFflPdz.js";import{p as Ae}from"./index.DrVLfy33.js";/* empty css                                                      */import"./raycast.BNEy6H-S.js";import{F as L}from"./Float.b8kocceF.js";import{a as Ge}from"./index-client.Bk7KcdZe.js";import{s as We}from"./snippet.CCzzTW4D.js";import{c as oe}from"./svelte-component.E5E5S4yf.js";import{p as o,s as Fe,r as ze}from"./props.BNYK5s9I.js";import{a as Ze,s as Ee}from"./store.Dey8hlVV.js";import{u as Le}from"./useThrelte.B8dCvguu.js";import{u as ae}from"./useTask.svelte.BddroInQ.js";import{E as Oe}from"./Environment.jk2a4dw6.js";import{O as Ve}from"./OrbitControls.Dmy2g2Ig.js";import"./index.DyLh4jS_.js";/* empty css                                                   */import"./if.CWhf68p6.js";import"./branches.2gxZijTC.js";import"./this.C9eRW5mT.js";import"./Context.DapMdJMf.js";import"./events.BHDVKm3g.js";import"./create-subscriber.CY3q5QYX.js";import"./index.DoIdvkJn.js";import"./BufferGeometryUtils.DdNsbCFD.js";import"./transitions._xWTTcFI.js";import"./loop.BGGTUj09.js";import"./render.jaBnYzsZ.js";import"./injectPlugin.DnQt5oC4.js";import"./RGBELoader.C_jpr87u.js";import"./HDRLoader.CsDQ59G4.js";import"./useEnvironment.svelte.zZ8NJcS1.js";import"./OrbitControls.D4goTdWQ.js";import"./useControlsContext.BtQ0Q9ct.js";const He={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`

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

		}`},je={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`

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

		}`};var Ne=V("<!> <!> <!>",1);function qe(w,t){se(t,!0);const g=()=>Ze(le,"$colorSpace",y),[y,S]=Ee();let _=o(t,"opacity",3,1),$=o(t,"width",3,1),b=o(t,"height",3,1),D=o(t,"blur",3,1),I=o(t,"far",3,10),k=o(t,"smooth",3,!0),d=o(t,"resolution",3,512),s=o(t,"frames",3,1/0),n=o(t,"scale",3,10),v=o(t,"color",3,"#000000"),m=o(t,"depthWrite",3,!1),H=o(t,"ref",15),ie=ze(t,["$$slots","$$events","$$legacy","opacity","width","height","blur","far","smooth","resolution","frames","scale","color","depthWrite","ref","children"]);const{scene:f,renderer:i,colorSpace:le}=Le(),j=new Me,W=p(()=>$()*(Array.isArray(n())?n()[0]:n()||1)),F=p(()=>b()*(Array.isArray(n())?n()[1]:n()||1)),P=ye(()=>d()),c=new te(P,P);c.texture.generateMipmaps=!1,R(()=>{c.texture.colorSpace=g()});const U=new te(P,P);U.texture.generateMipmaps=!1,R(()=>{c.setSize(d(),d()),U.setSize(d(),d())});const z=p(()=>new $e(e(W),e(F)).rotateX(Math.PI/2)),h=new _e;R(()=>{h.geometry=e(z)});const N=p(()=>{const l=v(),M=new be({depthTest:!1,depthWrite:!1});return M.onBeforeCompile=r=>{r.uniforms={...r.uniforms,uColor:{value:new A(l).convertSRGBToLinear()}},r.fragmentShader=`uniform vec3 uColor;
${r.fragmentShader}`,r.fragmentShader=r.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( uColor, ( 1.0 - fragCoordZ ) * 1.0 );"),r.fragmentShader=r.fragmentShader.replace("vec4(vec3(1.0-fragCoordZ),opacity);","vec4(uColor,(1.0-fragCoordZ)*1.0);")},M}),T=new re({...He,depthTest:!1}),B=new re({...je,depthTest:!1}),C=p(()=>new Ie(-e(W)/2,e(W)/2,e(F)/2,-e(F)/2,0,I()));R(()=>{e(C).updateProjectionMatrix()});const q=p(()=>new ke({map:c.texture,transparent:!0,opacity:_(),depthWrite:m()})),K=l=>{h.visible=!0,h.material=T,T.uniforms.tDiffuse.value=c.texture,T.uniforms.h.value=l*1/256,i.setRenderTarget(U),i.render(h,e(C)),h.material=B,B.uniforms.tDiffuse.value=U.texture,B.uniforms.v.value=l*1/256,i.setRenderTarget(c),i.render(h,e(C)),h.visible=!1},Z=()=>{const l=f.background;f.background=null;const M=f.overrideMaterial;f.overrideMaterial=e(N);const r=i.getClearAlpha();i.setClearAlpha(0),i.setRenderTarget(c),i.render(f,e(C)),f.overrideMaterial=M,K(D()),k()&&K(D()*.4),i.setRenderTarget(null),f.background=l,i.setClearAlpha(r)},ue=()=>{Z()},X=p(()=>s()===Number.POSITIVE_INFINITY);ae(Z,{running:()=>e(X)});let Y=0;ae(()=>{Z(),Y+=1},{running:()=>!e(X)&&Y<s()}),Ge(()=>{c.dispose(),U.dispose(),e(z).dispose(),e(N).dispose(),T.dispose(),B.dispose(),e(q).dispose()});var ve={refresh:ue};a(w,Fe({get is(){return j}},()=>ie,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:0},get ref(){return H()},set ref(l){H(l)},children:(l,M)=>{var r=Ue(),de=O(r);oe(de,()=>a.Group,(me,fe)=>{fe(me,{"rotation.x":Math.PI/2,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:1},children:(he,Je)=>{var J=Ne(),Q=O(J);oe(Q,()=>a.Mesh,(xe,ge)=>{ge(xe,{"scale.y":-1,"rotation.x":-Math.PI/2,get material(){return e(q)},get geometry(){return e(z)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:2}})});var ee=u(Q,2);a(ee,{get is(){return e(C)},manual:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:3}});var pe=u(ee,2);We(pe,()=>t.children??we,()=>({ref:j})),G(he,J)},$$slots:{default:!0}})}),G(l,r)},$$slots:{default:!0}}));var ce=ne(ve);return S(),ce}var Ke=V("<!> <!> <!> <!> <!> <!> <!> <!> <!>",1);function Xe(w,t){se(t,!1),Re();var g=Ke(),y=O(g);Oe(y,{url:"/textures/equirectangular/hdr/shanghai_riverside_1k.hdr"});var S=u(y,2);a.PerspectiveCamera(S,{makeDefault:!0,position:[-10,10,10],fov:25,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:0},children:(s,n)=>{{let v=x(()=>!Ae.current);Ve(s,{enabled:!1,get autoRotate(){return e(v)},autoRotateSpeed:.5,"target.y":1})}},$$slots:{default:!0}});var _=u(S,2);a.DirectionalLight(_,{intensity:.8,"position.x":5,"position.y":10,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:1}});var $=u(_,2);a.AmbientLight($,{intensity:.2,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:2}});var b=u($,2);a.GridHelper(b,{args:[10,10],"position.y":-.001,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:3}});var D=u(b,2);qe(D,{frames:200,scale:10,blur:2,far:2.5,opacity:.5});var I=u(D,2);L(I,{floatIntensity:1,floatingRange:[0,1],children:(s,n)=>{{let v=x(()=>new Pe(1,1,1)),m=x(()=>new E({color:new A("#0059BA")}));a.Mesh(s,{"position.y":1.2,"position.z":-.75,get geometry(){return e(v)},get material(){return e(m)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:4}})}},$$slots:{default:!0}});var k=u(I,2);L(k,{floatIntensity:1,floatingRange:[0,1],children:(s,n)=>{{let v=x(()=>new Te(.5,.15,100,12,2,3)),m=x(()=>new E({color:new A("#F85122")}));a.Mesh(s,{position:[1.2,1.5,.75],"rotation.x":5,"rotation.y":71,get geometry(){return e(v)},get material(){return e(m)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:5}})}},$$slots:{default:!0}});var d=u(k,2);L(d,{floatIntensity:1,floatingRange:[0,1],children:(s,n)=>{{let v=x(()=>new Be(1,0)),m=x(()=>new E({color:new A("#F8EBCE")}));a.Mesh(s,{position:[-1.4,1.5,.75],rotation:[-5,128,10],get geometry(){return e(v)},get material(){return e(m)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:6}})}},$$slots:{default:!0}}),G(w,g),ne()}var Ye=V('<div class="svelte-sui09f"><!></div>');function Ft(w){var t=Ye(),g=Se(t);Ce(g,{children:(y,S)=>{Xe(y,{})},$$slots:{default:!0}}),De(t),G(w,t)}export{Ft as default};
