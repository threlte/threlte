import{Ft as F,X as g,bn as P,it as o,rn as h,x as R,yn as q}from"./shared.D_978q6f.js";import"./disclose-version.BxeJT8TC.js";import"./legacy.BjH71FRg.js";import{P as y,U as B,et as D,nt as O}from"./client.D3-AfC3B.js";import"./lib.BrYjBNRo.js";import{G,V as I,_t as A,xt as E}from"./bvh.svelte.CPicBwnj.js";import{t as M}from"./Pass.BHOnWjEG.js";import{Oo as _,Ra as Q,a as S,l as x,m as V,s as X}from"./lib.qMYynxoc.js";var j=`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = vec4(position, 1.0);
		}
`,z=O("<!> <!> <!>",1);function H(t,s){P(s,!0);const{camera:i,renderStage:$,renderer:r,scene:T}=X(),u=A(),k=`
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
	`,w=E("/models/spaceships/Bob.gltf"),U=new _(u.texture),l=new _(0);S(e=>{l.value+=e});const c=new Q({fragmentShader:k,uniforms:{uScene:U,uTime:l},vertexShader:j}),d=new M(c);F(()=>()=>{d.dispose(),c.dispose()}),S(()=>{const e=r.getRenderTarget();r.setRenderTarget(u),r.render(T,i.current),r.setRenderTarget(e),d.render(r)},{stage:$});var m=z(),v=R(m);y(v,()=>x.PerspectiveCamera,(e,a)=>{a(e,{makeDefault:!0,position:5,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:0},children:(n,f)=>{I(n,{})},$$slots:{default:!0}})});var p=g(v,2);B(p,()=>w,null,(e,a)=>{var n=h(()=>{var{scene:C}=o(a);return{scene:C}}),f=h(()=>o(n).scene);x(e,{get is(){return o(f)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:1}})});var b=g(p,2);G(b,{url:"/textures/equirectangular/hdr/shanghai_riverside_1k.hdr",isBackground:!0}),D(t,m),q()}function re(t){V(t,{autoRender:!1,children:(s,i)=>{H(s,{})},$$slots:{default:!0}})}export{re as default};
