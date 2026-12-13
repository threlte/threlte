import"./disclose-version.DsnmJJEf.js";import"./legacy.CLzmr0r8.js";import{p as F,L as q,f as P,s as g,g as i,u as h,a as R}from"./runtime.BnOdhDPw.js";import{f as B,a as D}from"./template.D64Wc-5Q.js";import{a as O}from"./await.Yz3GaV8B.js";import{c as y}from"./svelte-component.DKdXFL42.js";import{U as S,$ as E,b as _}from"./observe.svelte.BEs8kf_C.js";/* empty css                                                      */import{u as I}from"./useThrelte.BsZWdZTJ.js";import{u as $}from"./useTask.svelte.zOgafrhm.js";import{u as A}from"./useGltf.7VcqNmA6.js";import"./raycast.BnLeUIkT.js";import{u as G}from"./useFBO.svelte.gbZQ9FI-.js";import{E as L}from"./Environment.BbjiFnby.js";import{O as M}from"./OrbitControls.AKskSxk3.js";import"./index.B2K83oTX.js";import{F as Q}from"./Pass.DhAHsH56.js";import{C as j}from"./Canvas.DaMEiJBO.js";import"./branches.Cq-grtZy.js";import"./events.CAzJJnOf.js";import"./create-subscriber.BkF_wQJ5.js";import"./snippet.xsGDnRje.js";import"./if.C3Y6rhcK.js";import"./props.S7x3pTJe.js";import"./store.Do8BB5sB.js";import"./index.DavttWq2.js";import"./GLTFLoader.CIsYArrK.js";import"./BufferGeometryUtils.DXC4Lrfd.js";import"./index-client.Nv05_vSY.js";import"./transitions.CASfr8Jm.js";import"./loop.BGGTUj09.js";import"./render.khS9Qu0m.js";import"./injectPlugin.cbEldSbq.js";import"./RGBELoader.BWDxed0m.js";import"./HDRLoader.Bwx1ASEA.js";import"./useEnvironment.svelte.CE9EE1Sw.js";import"./OrbitControls.DbBOVYZS.js";import"./useControlsContext.zrq14e_L.js";import"./this.Chjnh-Bf.js";import"./Context.B9Zxip8s.js";const z=`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = vec4(position, 1.0);
		}
`;var H=B("<!> <!> <!>",1);function J(t,o){F(o,!0);const{camera:n,renderStage:x,renderer:r,scene:T}=I(),m=G(),k=`
		uniform sampler2D uScene;
		uniform float uTime;

		varying vec2 vUv;

		void main() {

			gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);

			vec2 center = vec2(0.5, 0.5);

			float radius = 1.0 - 0.5 * (1.0 + sin(uTime));

			if (length(center - vUv) - radius < 0.0) {
				gl_FragColor = texture2D(uScene, vUv);
			}
		}
	`,w=A("/models/spaceships/Bob.gltf"),U=new S(m.texture),p=new S(0);$(e=>{p.value+=e});const u=new E({fragmentShader:k,uniforms:{uScene:U,uTime:p},vertexShader:z}),l=new Q(u);q(()=>()=>{l.dispose(),u.dispose()}),$(()=>{const e=r.getRenderTarget();r.setRenderTarget(m),r.render(T,n.current),r.setRenderTarget(e),l.render(r)},{stage:x});var c=H(),d=P(c);y(d,()=>_.PerspectiveCamera,(e,s)=>{s(e,{makeDefault:!0,position:5,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:0},children:(a,f)=>{M(a,{})},$$slots:{default:!0}})});var v=g(d,2);O(v,()=>w,null,(e,s)=>{var a=h(()=>{var{scene:b}=i(s);return{scene:b}}),f=h(()=>i(a).scene);_(e,{get is(){return i(f)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:1}})});var C=g(v,2);L(C,{url:"/textures/equirectangular/hdr/shanghai_riverside_1k.hdr",isBackground:!0}),D(t,c),R()}function De(t){j(t,{autoRender:!1,children:(o,n)=>{J(o,{})},$$slots:{default:!0}})}export{De as default};
