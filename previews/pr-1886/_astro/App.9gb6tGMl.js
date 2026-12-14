import"./disclose-version.DsnmJJEf.js";import"./legacy.Br8UvOZB.js";import{p as b,L as q,f as O,s as g,g as i,u as h,a as P}from"./runtime.BL9P01mW.js";import{f as R,a as B}from"./template.EYVujp8Z.js";import{a as D}from"./await.CAv5olv6.js";import{c as y}from"./svelte-component.CLo86B6M.js";import{U as S,O as E,h as _}from"./observe.svelte.BQMZ34aI.js";/* empty css                                                      */import{u as I}from"./useThrelte.DAd9b-cX.js";import{u as $}from"./useTask.svelte.WeDbujuS.js";import{u as A}from"./useGltf.B7fRHQ4Z.js";import"./raycast.MS06eQDW.js";import{u as G}from"./useFBO.svelte.C9J3PAbt.js";import{E as L}from"./Environment.CGoOnomt.js";import{O as M}from"./OrbitControls.qf-2NWAy.js";import"./index.U2DSG8bF.js";import{F as Q}from"./Pass.Dr9HV1w7.js";import{C as j}from"./Canvas._LWnFyMi.js";import"./branches.CdUO47UV.js";import"./events.D1Ez1qEu.js";import"./create-subscriber.Bt_HpHMW.js";import"./snippet.m4xcsRhA.js";import"./if.BZ7wExKp.js";import"./props.BTnslLGk.js";import"./store.B72CucCI.js";import"./index.CkzRFlLP.js";import"./GLTFLoader.DcBmnhnd.js";import"./BufferGeometryUtils.aiTedIKA.js";import"./index-client.DgHoQvIf.js";import"./transitions.D-WpEI2R.js";import"./loop.BGGTUj09.js";import"./render.Dxd6ykE_.js";import"./injectPlugin.Cn2bUbiw.js";import"./RGBELoader.B0XuuKYz.js";import"./HDRLoader.CHzNyZvc.js";import"./useEnvironment.svelte.BOSvGO-o.js";import"./OrbitControls.BvYGN-9A.js";import"./useControlsContext.B24rk069.js";import"./this.NOLcZ3Wg.js";import"./Context.BtKSDNZg.js";const z=`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = vec4(position, 1.0);
		}
`;var H=R("<!> <!> <!>",1);function J(t,o){b(o,!0);const{camera:n,renderStage:x,renderer:r,scene:T}=I(),m=G(),k=`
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
	`,w=A("/models/spaceships/Bob.gltf"),U=new S(m.texture),p=new S(0);$(e=>{p.value+=e});const u=new E({fragmentShader:k,uniforms:{uScene:U,uTime:p},vertexShader:z}),l=new Q(u);q(()=>()=>{l.dispose(),u.dispose()}),$(()=>{const e=r.getRenderTarget();r.setRenderTarget(m),r.render(T,n.current),r.setRenderTarget(e),l.render(r)},{stage:x});var c=H(),d=O(c);y(d,()=>_.PerspectiveCamera,(e,s)=>{s(e,{makeDefault:!0,position:5,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:0},children:(a,f)=>{M(a,{})},$$slots:{default:!0}})});var v=g(d,2);D(v,()=>w,null,(e,s)=>{var a=h(()=>{var{scene:F}=i(s);return{scene:F}}),f=h(()=>i(a).scene);_(e,{get is(){return i(f)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:1}})});var C=g(v,2);L(C,{url:"/textures/equirectangular/hdr/shanghai_riverside_1k.hdr",isBackground:!0}),B(t,c),P()}function Be(t){j(t,{autoRender:!1,children:(o,n)=>{J(o,{})},$$slots:{default:!0}})}export{Be as default};
