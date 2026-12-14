import"./disclose-version.DsnmJJEf.js";import"./legacy.Br8UvOZB.js";import{p as se,M as ye,L as R,g as e,u as p,f as L,s as u,n as we,a as ne,ac as g,c as Se,r as De}from"./runtime.BL9P01mW.js";import{c as Ue,f as V,a as G}from"./template.EYVujp8Z.js";import{C as Ce}from"./Canvas._LWnFyMi.js";import{G as Me,W as te,H as _e,O as re,h as a,as as Ie,a4 as $e,I as A,aJ as be,ag as ke,bm as Pe,b4 as E,bZ as Te,bS as Be}from"./observe.svelte.BQMZ34aI.js";import{i as Re}from"./lifecycle.BbUQr8BC.js";import{p as Ae}from"./index.D22caVht.js";/* empty css                                                      */import"./raycast.MS06eQDW.js";import{F as H}from"./Float.Bes8uVlW.js";import{a as Ge}from"./index-client.DgHoQvIf.js";import{s as We}from"./snippet.m4xcsRhA.js";import{c as oe}from"./svelte-component.CLo86B6M.js";import{p as o,s as Fe,r as ze}from"./props.BTnslLGk.js";import{s as Oe,a as Ee}from"./store.B72CucCI.js";import{u as He}from"./useThrelte.DAd9b-cX.js";import{u as ae}from"./useTask.svelte.WeDbujuS.js";import{E as Le}from"./Environment.CGoOnomt.js";import{O as Ve}from"./OrbitControls.qf-2NWAy.js";import"./index.U2DSG8bF.js";/* empty css                                                   */import"./if.BZ7wExKp.js";import"./branches.CdUO47UV.js";import"./this.NOLcZ3Wg.js";import"./Context.BtKSDNZg.js";import"./events.D1Ez1qEu.js";import"./create-subscriber.Bt_HpHMW.js";import"./index.CkzRFlLP.js";import"./BufferGeometryUtils.aiTedIKA.js";import"./transitions.D-WpEI2R.js";import"./loop.BGGTUj09.js";import"./render.Dxd6ykE_.js";import"./injectPlugin.Cn2bUbiw.js";import"./RGBELoader.B0XuuKYz.js";import"./HDRLoader.CHzNyZvc.js";import"./useEnvironment.svelte.BOSvGO-o.js";import"./OrbitControls.BvYGN-9A.js";import"./useControlsContext.B24rk069.js";const Ze={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`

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

		}`};var Ne=V("<!> <!> <!>",1);function qe(w,t){se(t,!0);const x=()=>Oe(le,"$colorSpace",y),[y,S]=Ee();let _=o(t,"opacity",3,1),I=o(t,"width",3,1),$=o(t,"height",3,1),D=o(t,"blur",3,1),b=o(t,"far",3,10),k=o(t,"smooth",3,!0),d=o(t,"resolution",3,512),s=o(t,"frames",3,1/0),n=o(t,"scale",3,10),v=o(t,"color",3,"#000000"),m=o(t,"depthWrite",3,!1),Z=o(t,"ref",15),ie=ze(t,["$$slots","$$events","$$legacy","opacity","width","height","blur","far","smooth","resolution","frames","scale","color","depthWrite","ref","children"]);const{scene:f,renderer:i,colorSpace:le}=He(),j=new Me,W=p(()=>I()*(Array.isArray(n())?n()[0]:n()||1)),F=p(()=>$()*(Array.isArray(n())?n()[1]:n()||1)),P=ye(()=>d()),c=new te(P,P);c.texture.generateMipmaps=!1,R(()=>{c.texture.colorSpace=x()});const U=new te(P,P);U.texture.generateMipmaps=!1,R(()=>{c.setSize(d(),d()),U.setSize(d(),d())});const z=p(()=>new Ie(e(W),e(F)).rotateX(Math.PI/2)),h=new _e;R(()=>{h.geometry=e(z)});const N=p(()=>{const l=v(),M=new $e({depthTest:!1,depthWrite:!1});return M.onBeforeCompile=r=>{r.uniforms={...r.uniforms,uColor:{value:new A(l).convertSRGBToLinear()}},r.fragmentShader=`uniform vec3 uColor;
${r.fragmentShader}`,r.fragmentShader=r.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( uColor, ( 1.0 - fragCoordZ ) * 1.0 );"),r.fragmentShader=r.fragmentShader.replace("vec4(vec3(1.0-fragCoordZ),opacity);","vec4(uColor,(1.0-fragCoordZ)*1.0);")},M}),T=new re({...Ze,depthTest:!1}),B=new re({...je,depthTest:!1}),C=p(()=>new be(-e(W)/2,e(W)/2,e(F)/2,-e(F)/2,0,b()));R(()=>{e(C).updateProjectionMatrix()});const q=p(()=>new ke({map:c.texture,transparent:!0,opacity:_(),depthWrite:m()})),J=l=>{h.visible=!0,h.material=T,T.uniforms.tDiffuse.value=c.texture,T.uniforms.h.value=l*1/256,i.setRenderTarget(U),i.render(h,e(C)),h.material=B,B.uniforms.tDiffuse.value=U.texture,B.uniforms.v.value=l*1/256,i.setRenderTarget(c),i.render(h,e(C)),h.visible=!1},O=()=>{const l=f.background;f.background=null;const M=f.overrideMaterial;f.overrideMaterial=e(N);const r=i.getClearAlpha();i.setClearAlpha(0),i.setRenderTarget(c),i.render(f,e(C)),f.overrideMaterial=M,J(D()),k()&&J(D()*.4),i.setRenderTarget(null),f.background=l,i.setClearAlpha(r)},ue=()=>{O()},K=p(()=>s()===Number.POSITIVE_INFINITY);ae(O,{running:()=>e(K)});let X=0;ae(()=>{O(),X+=1},{running:()=>!e(K)&&X<s()}),Ge(()=>{c.dispose(),U.dispose(),e(z).dispose(),e(N).dispose(),T.dispose(),B.dispose(),e(q).dispose()});var ve={refresh:ue};a(w,Fe({get is(){return j}},()=>ie,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:0},get ref(){return Z()},set ref(l){Z(l)},children:(l,M)=>{var r=Ue(),de=L(r);oe(de,()=>a.Group,(me,fe)=>{fe(me,{"rotation.x":Math.PI/2,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:1},children:(he,Ye)=>{var Y=Ne(),Q=L(Y);oe(Q,()=>a.Mesh,(ge,xe)=>{xe(ge,{"scale.y":-1,"rotation.x":-Math.PI/2,get material(){return e(q)},get geometry(){return e(z)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:2}})});var ee=u(Q,2);a(ee,{get is(){return e(C)},manual:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ContactShadows/ContactShadows.svelte",index:3}});var pe=u(ee,2);We(pe,()=>t.children??we,()=>({ref:j})),G(he,Y)},$$slots:{default:!0}})}),G(l,r)},$$slots:{default:!0}}));var ce=ne(ve);return S(),ce}var Je=V("<!> <!> <!> <!> <!> <!> <!> <!> <!>",1);function Ke(w,t){se(t,!1),Re();var x=Je(),y=L(x);Le(y,{url:"/textures/equirectangular/hdr/shanghai_riverside_1k.hdr"});var S=u(y,2);a.PerspectiveCamera(S,{makeDefault:!0,position:[-10,10,10],fov:25,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:0},children:(s,n)=>{{let v=g(()=>!Ae.current);Ve(s,{enabled:!1,get autoRotate(){return e(v)},autoRotateSpeed:.5,"target.y":1})}},$$slots:{default:!0}});var _=u(S,2);a.DirectionalLight(_,{intensity:.8,"position.x":5,"position.y":10,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:1}});var I=u(_,2);a.AmbientLight(I,{intensity:.2,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:2}});var $=u(I,2);a.GridHelper($,{args:[10,10],"position.y":-.001,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:3}});var D=u($,2);qe(D,{frames:200,scale:10,blur:2,far:2.5,opacity:.5});var b=u(D,2);H(b,{floatIntensity:1,floatingRange:[0,1],children:(s,n)=>{{let v=g(()=>new Pe(1,1,1)),m=g(()=>new E({color:new A("#0059BA")}));a.Mesh(s,{"position.y":1.2,"position.z":-.75,get geometry(){return e(v)},get material(){return e(m)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:4}})}},$$slots:{default:!0}});var k=u(b,2);H(k,{floatIntensity:1,floatingRange:[0,1],children:(s,n)=>{{let v=g(()=>new Te(.5,.15,100,12,2,3)),m=g(()=>new E({color:new A("#F85122")}));a.Mesh(s,{position:[1.2,1.5,.75],"rotation.x":5,"rotation.y":71,get geometry(){return e(v)},get material(){return e(m)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:5}})}},$$slots:{default:!0}});var d=u(k,2);H(d,{floatIntensity:1,floatingRange:[0,1],children:(s,n)=>{{let v=g(()=>new Be(1,0)),m=g(()=>new E({color:new A("#F8EBCE")}));a.Mesh(s,{position:[-1.4,1.5,.75],rotation:[-5,128,10],get geometry(){return e(v)},get material(){return e(m)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/contact-shadows/Scene.svelte",index:6}})}},$$slots:{default:!0}}),G(w,x),ne()}var Xe=V('<div class="svelte-sui09f"><!></div>');function Ft(w){var t=Xe(),x=Se(t);Ce(x,{children:(y,S)=>{Ke(y,{})},$$slots:{default:!0}}),De(t),G(w,t)}export{Ft as default};
