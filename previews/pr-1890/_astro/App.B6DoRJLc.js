import{F as Ee,Ft as Fe,Pt as Le,X as t,Yt as o,Zt as d,bn as Ge,it as e,rn as p,x as u,yn as Oe}from"./shared.D_978q6f.js";import"./disclose-version.BxeJT8TC.js";import{$ as Xe,B as ke,D as He,F as x,n as v,nt as ue,o as Ye,rt as Y,s as Ze,tt as l,z as Ie}from"./client.Ds_bxQMP.js";import{n as _e,t as Ne}from"./motion.6qJ-Rvd9.js";import{V as Je,et as We,ft as qe,n as Ke,tt as Qe,u as et,vt as tt}from"./bvh.svelte.C7DRYakp.js";import{Jo as rt,La as at,Oo as Me,a as nt,fi as ot,l as c,m as st,mi as lt,s as ut,ui as it,zo as P}from"./lib.Cscsby_T.js";import{a as be}from"./easing.Cjbsr7_s.js";import{C as mt}from"./lib.CXtyiyQe.js";import{t as Ae}from"./Checkbox._RjQ8MEd.js";import{t as ct}from"./Color.X6qXAV0W.js";import{t as Ue}from"./Folder.B_j-SyQb.js";import{t as ht}from"./Pane.BpGlI3tQ.js";import{t as V}from"./Slider.C6MXhNP2.js";var dt=`varying vec2 vUv;
uniform sampler2D uAlphaTexture;
uniform float uTime;

layout (location = 1) out vec4 gR;
layout (location = 2) out vec4 gG;
layout (location = 3) out vec4 gB;
layout (location = 4) out vec4 gA;

float rand(vec2 n) {
	return fract(sin(dot(n, vec2(12.9898f, 4.1414f))) * 43758.5453f);
}

		// https://www.shadertoy.com/view/tljXR1
float noise(vec2 p) {
	vec2 ip = floor(p);
	vec2 u = fract(p);
	u = u * u * (3.0f - 2.0f * u);

	float res = mix(mix(rand(ip), rand(ip + vec2(1.0f, 0.0f)), u.x), mix(rand(ip + vec2(0.0f, 1.0f)), rand(ip + vec2(1.0f, 1.0f)), u.x), u.y);
	return res * res;
}

		#define NUM_OCTAVES 5

float fbm(vec2 x) {
	float v = 0.0f;
	float a = 0.5f;
	vec2 shift = vec2(100);
			// Rotate to reduce axial bias
	mat2 rot = mat2(cos(0.5f), sin(0.5f), -sin(0.5f), cos(0.50f));
	for (int i = 0; i < NUM_OCTAVES; ++i) {
		v += a * noise(x);
		x = rot * x * 2.0f + shift;
		a *= 0.5f;
	}
	return v;
}

float hexGrid(float scale) {
	vec2 u = scale * vUv;
	vec2 s = vec2(1.f, 1.732f);
	vec2 a = mod(u, s) * 2.f - s;
	vec2 b = mod(u + s * .5f, s) * 2.f - s;

	return pow(0.5f * min(dot(a, a), dot(b, b)), 3.f) * 2.f;
}

void main() {
	vec2 p = vUv * 0.5f - 1.f;
	float t = uTime * 0.15f;
	float rad = atan(p.x, p.y) + t * 0.2f;
	float hue = fbm(35.f * vec2(cos(rad), sin(rad)) + 30.f * vec2(fbm(p + t), -fbm(p + t)));
	hue = pow(hue, 2.f);

	float saturation = clamp(pow(distance(0.5f, fract((vUv.x + vUv.y) + uTime * 0.2f)), 2.f) * 10.f, 0.f, 1.f);

	float lightness = clamp(hexGrid(8.f) * pow(distance(0.5f, fract(vUv.x * 16.f + uTime)), 2.f) * 20.f, 0.f, 1.f);

	float alpha = texture2D(uAlphaTexture, vUv).r;

	pc_fragColor = vec4(hue, saturation, lightness, alpha);
	gR = vec4(hue, 0.f, 0.f, 1.f);
	gG = vec4(0.f, saturation, 0.f, 1.f);
	gB = vec4(0.f, 0.f, lightness, 1.f);
	gA = vec4(alpha, alpha, alpha, 1.f);

}
`,vt=`varying vec2 vUv;
void main() {
	gl_Position = vec4(position, 1.0f);
	vUv = uv;
}
`,gt=class extends lt{constructor(y,...s){super(...s);const _=this.parameters.width*.5,b=new P(-_,0),C=new P(0,y),h=new P(_,0),g=new P().subVectors(b,C),w=new P().subVectors(C,h),k=new P().subVectors(b,h),z=g.length()*w.length()*k.length()/(2*Math.abs(g.cross(k))),S=new P(0,y-z),j=(new P().subVectors(b,S).angle()-Math.PI*.5)*2,I=this.getAttribute("uv"),M=this.getAttribute("position"),A=new P;for(let i=0;i<I.count;i+=1){const D=1-I.getX(i),Z=M.getY(i);A.copy(h).rotateAround(S,j*D),M.setXYZ(i,A.x,Z,-A.y)}M.needsUpdate=!0}},we=800,ft=class{radius=new _e(.1,{duration:we,easing:be});scale=new _e(1,{duration:we,easing:be});zoom=new _e(1,{duration:we,easing:be});url;constructor(y){this.url=y}},pt=["/textures/paintings/caravaggio.jpg","/textures/paintings/vangogh.jpg","/textures/paintings/klimt.jpg","/textures/paintings/seghers.jpg","/textures/paintings/vollon.jpg","/textures/paintings/swan.jpg"],xt=5,Se=["Hue(R)","Saturation(G)","Lightness(B)","Alpha(A)"],Q=Y("<!> <!>",1),_t=Y("<span> </span>"),bt=Y("<!> <!> <!> <!>",1);function wt(y,s){Ge(s,!0);const _=()=>Ze(D,"$viewport",b),[b,C]=Ye();let h=v(s,"alphaSmoothing",3,.15),g=v(s,"alphaThreshold",3,.5),w=v(s,"brightness",3,0),k=v(s,"contrast",3,0),z=v(s,"hue",3,0),S=v(s,"lightness",3,0),j=v(s,"monochromeColor",3,"#ed8922"),I=v(s,"monochromeStrength",3,0),M=v(s,"negative",3,!1),A=v(s,"saturation",3,0),i=v(s,"textureOverrideEnabled",3,!1);const D=qe(),{autoRenderTask:Z,renderer:B}=ut();Ke();const N=1.4,ie=2*Math.PI,X=p(()=>pt.map(a=>new ft(a))),ee=new Me(0),U=new Me(null);tt("/textures/alpha.jpg").then(a=>{U.value=a});const R=new at,E=new it(-1,1,0,-1,1),$=new rt(256,256,{count:xt}),f=p(()=>{if(i())return $.textures[0]});for(let a=0,G=Se.length;a<G;a+=1){const m=$.textures[a+1];m&&(m.name=Se[a]??"")}nt(a=>{ee.value+=a;const G=B.getRenderTarget();B.setRenderTarget($),B.render(R,E),B.setRenderTarget(G)},{running:()=>i(),before:Z});const te=new ot;var J=bt(),W=u(J);c(W,{get is(){return te},makeDefault:!0,fov:20,position:[2,2,10],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:0},children:(a,G)=>{{let m=p(()=>!Ne.current);Je(a,{get autoRotate(){return e(m)},enableDamping:!0,enableZoom:!1,enablePan:!1})}},$$slots:{default:!0}});var re=t(W,2);x(re,()=>c.Mesh,(a,G)=>{G(a,{get attach(){return R},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:1},children:(m,q)=>{var H=Q(),n=u(H);x(n,()=>c.PlaneGeometry,(L,T)=>{T(L,{args:[2,2],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:2}})});var F=t(n,2);x(F,()=>c.ShaderMaterial,(L,T)=>{T(L,{get fragmentShader(){return dt},get vertexShader(){return vt},get"uniforms.uTime"(){return ee},get"uniforms.uAlphaTexture"(){return U},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:3}})}),l(m,H)},$$slots:{default:!0}})});var r=t(re,2);We(r,{children:(a,G)=>{var m=Q(),q=u(m);x(q,()=>c.OrthographicCamera,(n,F)=>{F(n,{makeDefault:!0,"position.z":10,zoom:100,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:4}})});var H=t(q,2);{let n=p(()=>-1*_().width+1),F=p(()=>.5*_().height+1);x(H,()=>c.Group,(L,T)=>{T(L,{get"position.x"(){return e(n)},get"position.y"(){return e(F)},get visible(){return i()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:5},children:(ae,$e)=>{var ne=ue(),me=u(ne);Ie(me,17,()=>Se,ke,(ce,he,O)=>{var de=ue(),oe=u(de);x(oe,()=>c.Group,(se,ve)=>{ve(se,{"position.x":O,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:6},children:(ze,Tt)=>{var Te=Q(),Pe=u(Te);x(Pe,()=>c.Mesh,(ge,ye)=>{ye(ge,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:7},children:(K,fe)=>{var le=Q(),Ce=u(le);{let pe=p(()=>$.textures[O+1]??null);x(Ce,()=>c.MeshBasicMaterial,(xe,Be)=>{Be(xe,{get map(){return e(pe)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:8}})})}var De=t(Ce,2);x(De,()=>c.PlaneGeometry,(pe,xe)=>{xe(pe,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:9}})}),l(K,le)},$$slots:{default:!0}})});var je=t(Pe,2);Qe(je,{center:!0,children:(ge,ye)=>{var K=_t();let fe;var le=Ee(K,!0);Le(()=>{fe=He(K,"",fe,{color:"white",opacity:+i()}),Xe(le,e(he))}),l(ge,K)},$$slots:{default:!0}}),l(ze,Te)},$$slots:{default:!0}})}),l(ce,de)}),l(ae,ne)},$$slots:{default:!0}})})}l(a,m)},$$slots:{default:!0}});var Ve=t(r,2);et(Ve,{children:(a,G)=>{var m=ue(),q=u(m);Ie(q,17,()=>e(X),ke,(H,n,F)=>{const L=p(()=>F/e(X).length),T=p(()=>e(L)*ie);var ae=ue(),$e=u(ae);{let ne=p(()=>[N*Math.sin(e(T)),0,N*Math.cos(e(T))]),me=p(()=>[0,Math.PI+e(T),0]);x($e,()=>c.Mesh,(ce,he)=>{he(ce,{get scale(){return e(n).scale.current},get position(){return e(ne)},get rotation(){return e(me)},onpointerenter:O=>{O.stopPropagation(),e(n).radius.set(.25),e(n).scale.set(1.3),e(n).zoom.set(1.25)},onpointerleave:O=>{O.stopPropagation(),e(n).radius.set(.1),e(n).scale.set(1),e(n).zoom.set(1)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:10},children:(O,de)=>{var oe=Q(),se=u(oe);c(se,{get is(){return gt},args:[.1,1,1,20,20],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:11}});var ve=t(se,2);mt(ve,{get radius(){return e(n).radius.current},get side(){return 2},transparent:!0,get url(){return e(n).url},get zoom(){return e(n).zoom.current},get alphaSmoothing(){return h()},get alphaThreshold(){return g()},get brightness(){return w()},get colorProcessingTexture(){return e(f)},get contrast(){return k()},get hue(){return z()},get lightness(){return S()},get monochromeColor(){return j()},get monochromeStrength(){return I()},get negative(){return M()},get saturation(){return A()}}),l(O,oe)},$$slots:{default:!0}})})}l(H,ae)}),l(a,m)},$$slots:{default:!0}}),l(y,J),Oe(),C()}var St=Y("<!> <!> <!> <!> <!> <!> <!> <!>",1),$t=Y("<!> <!> <!>",1),Re=Y("<!> <!>",1);function jt(y,s){Ge(s,!0);let _=d(0),b=d(0),C=d(!1),h=d(0),g=d(0),w=d(0),k=d("#ed8922"),z=d(0),S=d(!1),j=d(.5),I=d(.15);Fe(()=>{o(h,0),o(g,0),o(w,0),e(S)&&(o(h,.2),o(g,-1),o(w,.15))});var M=Re(),A=u(M);st(A,{children:(D,Z)=>{wt(D,{get alphaSmoothing(){return e(I)},get alphaThreshold(){return e(j)},get brightness(){return e(_)},get contrast(){return e(b)},get hue(){return e(h)},get lightness(){return e(w)},get monochromeColor(){return e(k)},get monochromeStrength(){return e(z)},get negative(){return e(C)},get saturation(){return e(g)},get textureOverrideEnabled(){return e(S)}})},$$slots:{default:!0}});var i=t(A,2);ht(i,{title:"Image",position:"fixed",children:(D,Z)=>{var B=Re(),N=u(B);Ue(N,{title:"Color processing",children:(X,ee)=>{var U=St(),R=u(U);V(R,{label:"brightness",min:-1,max:1,get value(){return e(_)},set value(r){o(_,r,!0)}});var E=t(R,2);V(E,{label:"contrast",min:-1,max:1,get value(){return e(b)},set value(r){o(b,r,!0)}});var $=t(E,2);V($,{label:"hue",min:0,max:1,get value(){return e(h)},set value(r){o(h,r,!0)}});var f=t($,2);V(f,{label:"saturation",min:-1,max:1,get value(){return e(g)},set value(r){o(g,r,!0)}});var te=t(f,2);V(te,{label:"lightness",min:-1,max:1,get value(){return e(w)},set value(r){o(w,r,!0)}});var J=t(te,2);V(J,{label:"monochromeStrength",min:0,max:1,get value(){return e(z)},set value(r){o(z,r,!0)}});var W=t(J,2);ct(W,{label:"monochromeColor",get value(){return e(k)},set value(r){o(k,r,!0)}});var re=t(W,2);Ae(re,{label:"negative",get value(){return e(C)},set value(r){o(C,r,!0)}}),l(X,U)},$$slots:{default:!0}});var ie=t(N,2);Ue(ie,{title:"Color processing with a texture",children:(X,ee)=>{var U=$t(),R=u(U);Ae(R,{label:"enabled",get value(){return e(S)},set value(f){o(S,f,!0)}});var E=t(R,2);V(E,{label:"alphaThreshold",min:0,max:1,get value(){return e(j)},set value(f){o(j,f,!0)}});var $=t(E,2);V($,{label:"alphaSmoothing",min:0,max:1,get value(){return e(I)},set value(f){o(I,f,!0)}}),l(X,U)},$$slots:{default:!0}}),l(D,B)},$$slots:{default:!0}}),l(y,M),Oe()}export{jt as default};
