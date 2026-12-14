import"./disclose-version.DwdwGuwu.js";import"./legacy.BCN-9OS3.js";import{At as R,G as b,It as F,Lt as f,R as I,Xt as P,Zt as B,gt as o,it as D,nt as G,qt as h}from"./client.AIsg73SF.js";import"./lib.CC7xhzNB.js";import{G as y,V as A,_t as O,xt as E}from"./bvh.svelte.BXamBgNE.js";import{t as L}from"./Pass.taB8-7Kf.js";import{Ia as M,To as _,a as S,l as x,m as Q,s as V}from"./lib.BJOm137w.js";var X=`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = vec4(position, 1.0);
		}
`,Z=D("<!> <!> <!>",1);function j(t,s){B(s,!0);const{camera:i,renderStage:T,renderer:r,scene:$}=V(),u=O(),k=`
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
	`,w=E("/models/spaceships/Bob.gltf"),U=new _(u.texture),l=new _(0);S(e=>{l.value+=e});const c=new M({fragmentShader:k,uniforms:{uScene:U,uTime:l},vertexShader:X}),d=new L(c);R(()=>()=>{d.dispose(),c.dispose()}),S(()=>{const e=r.getRenderTarget();r.setRenderTarget(u),r.render($,i.current),r.setRenderTarget(e),d.render(r)},{stage:T});var v=Z(),m=F(v);I(m,()=>x.PerspectiveCamera,(e,a)=>{a(e,{makeDefault:!0,position:5,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:0},children:(n,g)=>{A(n,{})},$$slots:{default:!0}})});var p=f(m,2);b(p,()=>w,null,(e,a)=>{var n=h(()=>{var{scene:C}=o(a);return{scene:C}}),g=h(()=>o(n).scene);x(e,{get is(){return o(g)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/postprocessing/screen-quad/Scene.svelte",index:1}})});var q=f(p,2);y(q,{url:"/textures/equirectangular/hdr/shanghai_riverside_1k.hdr",isBackground:!0}),G(t,v),P()}function ee(t){Q(t,{autoRender:!1,children:(s,i)=>{j(s,{})},$$slots:{default:!0}})}export{ee as default};
