import{Ft as C,X as g,bn as R,it as o,rn as h,x as q,yn as P}from"./shared.D_978q6f.js";import"./disclose-version.BxeJT8TC.js";import"./legacy.BjH71FRg.js";import{F as y,W as B,rt as D,tt as O}from"./client.Ds_bxQMP.js";import"./lib.CXtyiyQe.js";import{G,V as I,_t as A,xt as E}from"./bvh.svelte.C7DRYakp.js";import{t as M}from"./Pass.Dx06zwJs.js";import{Oo as _,Ra as Q,a as S,l as x,m as V,s as W}from"./lib.Cscsby_T.js";var X=`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = vec4(position, 1.0);
		}
`,j=D("<!> <!> <!>",1);function z(t,s){R(s,!0);const{camera:i,renderStage:$,renderer:r,scene:T}=W(),u=A(),k=`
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
	`,w=E("/models/spaceships/Bob.gltf"),F=new _(u.texture),l=new _(0);S(e=>{l.value+=e});const c=new Q({fragmentShader:k,uniforms:{uScene:F,uTime:l},vertexShader:X}),d=new M(c);C(()=>()=>{d.dispose(),c.dispose()}),S(()=>{const e=r.getRenderTarget();r.setRenderTarget(u),r.render(T,i.current),r.setRenderTarget(e),d.render(r)},{stage:$});var m=j(),v=q(m);y(v,()=>x.PerspectiveCamera,(e,a)=>{a(e,{makeDefault:!0,position:5,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:0},children:(n,f)=>{I(n,{})},$$slots:{default:!0}})});var p=g(v,2);B(p,()=>w,null,(e,a)=>{var n=h(()=>{var{scene:b}=o(a);return{scene:b}}),f=h(()=>o(n).scene);x(e,{get is(){return o(f)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:1}})});var U=g(p,2);G(U,{url:"/textures/equirectangular/hdr/shanghai_riverside_1k.hdr",isBackground:!0}),O(t,m),P()}function re(t){V(t,{autoRender:!1,children:(s,i)=>{z(s,{})},$$slots:{default:!0}})}export{re as default};
