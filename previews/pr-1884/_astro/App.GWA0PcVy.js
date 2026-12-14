import"./disclose-version.DwdwGuwu.js";import{A as De,At as Ee,Ft as Be,H as Ce,Ht as o,It as u,Lt as t,R as x,V as ke,Wt as v,Xt as Re,Zt as Ue,et as He,gt as e,it as g,kt as Le,n as d,nt as l,o as Xe,qt as _,rt as le,s as Fe,tn as Ze}from"./client.3GJWLsru.js";import{n as xe,t as Ne}from"./motion.DZwpevHY.js";import{V as We,et as Ye,ft as qe,n as Je,tt as Ke,u as Qe,vt as et}from"./bvh.svelte.BpzUCNfR.js";import{Fa as tt,Go as rt,Io as y,To as Ie,a as at,di as nt,l as m,li as ot,m as st,pi as lt,s as ut}from"./lib.CGiXTBXd.js";import{a as _e}from"./easing.Cjbsr7_s.js";import{C as it}from"./lib.D7osxAJA.js";import{_ as ct,c as mt,l as Ae,p as j,v as Me}from"./dist.2TU5tTcv.js";var ht=`varying vec2 vUv;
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
`,dt=class extends lt{constructor(C,...s){super(...s);const b=this.parameters.width*.5,w=new y(-b,0),k=new y(0,C),h=new y(b,0),f=new y().subVectors(w,k),S=new y().subVectors(k,h),I=new y().subVectors(w,h),z=f.length()*S.length()*I.length()/(2*Math.abs(f.cross(I))),$=new y(0,C-z),D=(new y().subVectors(w,$).angle()-Math.PI*.5)*2,A=this.getAttribute("uv"),M=this.getAttribute("position"),R=new y;for(let i=0;i<A.count;i+=1){const E=1-A.getX(i),W=M.getY(i);R.copy(h).rotateAround($,D*E),M.setXYZ(i,R.x,W,-R.y)}M.needsUpdate=!0}},be=800,gt=class{radius=new xe(.1,{duration:be,easing:_e});scale=new xe(1,{duration:be,easing:_e});zoom=new xe(1,{duration:be,easing:_e});url;constructor(C){this.url=C}},ft=["/textures/paintings/caravaggio.jpg","/textures/paintings/vangogh.jpg","/textures/paintings/klimt.jpg","/textures/paintings/seghers.jpg","/textures/paintings/vollon.jpg","/textures/paintings/swan.jpg"],pt=5,we=["Hue(R)","Saturation(G)","Lightness(B)","Alpha(A)"],xt=g("<!> <!>",1),_t=g("<!> <!>",1),bt=g("<span> </span>"),wt=g("<!> <!>",1),St=g("<!> <!>",1),$t=g("<!> <!>",1),Tt=g("<!> <!> <!> <!>",1);function Pt(C,s){Ue(s,!0);const b=()=>Fe(E,"$viewport",w),[w,k]=Xe();let h=d(s,"alphaSmoothing",3,.15),f=d(s,"alphaThreshold",3,.5),S=d(s,"brightness",3,0),I=d(s,"contrast",3,0),z=d(s,"hue",3,0),$=d(s,"lightness",3,0),D=d(s,"monochromeColor",3,"#ed8922"),A=d(s,"monochromeStrength",3,0),M=d(s,"negative",3,!1),R=d(s,"saturation",3,0),i=d(s,"textureOverrideEnabled",3,!1);const E=qe(),{autoRenderTask:W,renderer:B}=ut();Je();const Y=1.4,ue=2*Math.PI,F=_(()=>ft.map(a=>new gt(a))),Q=new Ie(0),U=new Ie(null);et("/textures/alpha.jpg").then(a=>{U.value=a});const G=new tt,H=new ot(-1,1,0,-1,1),T=new rt(256,256,{count:pt}),p=_(()=>{if(i())return T.textures[0]});for(let a=0,V=we.length;a<V;a+=1){const c=T.textures[a+1];c&&(c.name=we[a]??"")}at(a=>{Q.value+=a;const V=B.getRenderTarget();B.setRenderTarget(T),B.render(G,H),B.setRenderTarget(V)},{running:()=>i(),before:W});const ee=new nt;var q=Tt(),J=u(q);m(J,{get is(){return ee},makeDefault:!0,fov:20,position:[2,2,10],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:0},children:(a,V)=>{{let c=_(()=>!Ne.current);We(a,{get autoRotate(){return e(c)},enableDamping:!0,enableZoom:!1,enablePan:!1})}},$$slots:{default:!0}});var te=t(J,2);x(te,()=>m.Mesh,(a,V)=>{V(a,{get attach(){return G},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:1},children:(c,K)=>{var Z=xt(),n=u(Z);x(n,()=>m.PlaneGeometry,(X,P)=>{P(X,{args:[2,2],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:2}})});var L=t(n,2);x(L,()=>m.ShaderMaterial,(X,P)=>{P(X,{get fragmentShader(){return ht},get vertexShader(){return vt},get"uniforms.uTime"(){return Q},get"uniforms.uAlphaTexture"(){return U},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:3}})}),l(c,Z)},$$slots:{default:!0}})});var r=t(te,2);Ye(r,{children:(a,V)=>{var c=St(),K=u(c);x(K,()=>m.OrthographicCamera,(n,L)=>{L(n,{makeDefault:!0,"position.z":10,zoom:100,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:4}})});var Z=t(K,2);{let n=_(()=>-1*b().width+1),L=_(()=>.5*b().height+1);x(Z,()=>m.Group,(X,P)=>{P(X,{get"position.x"(){return e(n)},get"position.y"(){return e(L)},get visible(){return i()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:5},children:(re,Se)=>{var ae=le(),ie=u(ae);ke(ie,17,()=>we,Ce,(ce,me,O)=>{var he=le(),ne=u(he);x(ne,()=>m.Group,(oe,ve)=>{ve(oe,{"position.x":O,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:6},children:(Ve,At)=>{var $e=wt(),Te=u($e);x(Te,()=>m.Mesh,(de,Pe)=>{Pe(de,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:7},children:(N,ge)=>{var se=_t(),ye=u(se);{let fe=_(()=>T.textures[O+1]??null);x(ye,()=>m.MeshBasicMaterial,(pe,ze)=>{ze(pe,{get map(){return e(fe)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:8}})})}var je=t(ye,2);x(je,()=>m.PlaneGeometry,(fe,pe)=>{pe(fe,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:9}})}),l(N,se)},$$slots:{default:!0}})});var Oe=t(Te,2);Ke(Oe,{center:!0,children:(de,Pe)=>{var N=bt();let ge;var se=Be(N,!0);Ze(N),Le(()=>{ge=De(N,"",ge,{color:"white",opacity:+i()}),He(se,e(me))}),l(de,N)},$$slots:{default:!0}}),l(Ve,$e)},$$slots:{default:!0}})}),l(ce,he)}),l(re,ae)},$$slots:{default:!0}})})}l(a,c)},$$slots:{default:!0}});var Ge=t(r,2);Qe(Ge,{children:(a,V)=>{var c=le(),K=u(c);ke(K,17,()=>e(F),Ce,(Z,n,L)=>{const X=_(()=>L/e(F).length),P=_(()=>e(X)*ue);var re=le(),Se=u(re);{let ae=_(()=>[Y*Math.sin(e(P)),0,Y*Math.cos(e(P))]),ie=_(()=>[0,Math.PI+e(P),0]);x(Se,()=>m.Mesh,(ce,me)=>{me(ce,{get scale(){return e(n).scale.current},get position(){return e(ae)},get rotation(){return e(ie)},onpointerenter:O=>{O.stopPropagation(),e(n).radius.set(.25),e(n).scale.set(1.3),e(n).zoom.set(1.25)},onpointerleave:O=>{O.stopPropagation(),e(n).radius.set(.1),e(n).scale.set(1),e(n).zoom.set(1)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:10},children:(O,he)=>{var ne=$t(),oe=u(ne);m(oe,{get is(){return dt},args:[.1,1,1,20,20],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:11}});var ve=t(oe,2);it(ve,{get radius(){return e(n).radius.current},get side(){return 2},transparent:!0,get url(){return e(n).url},get zoom(){return e(n).zoom.current},get alphaSmoothing(){return h()},get alphaThreshold(){return f()},get brightness(){return S()},get colorProcessingTexture(){return e(p)},get contrast(){return I()},get hue(){return z()},get lightness(){return $()},get monochromeColor(){return D()},get monochromeStrength(){return A()},get negative(){return M()},get saturation(){return R()}}),l(O,ne)},$$slots:{default:!0}})})}l(Z,re)}),l(a,c)},$$slots:{default:!0}}),l(C,q),Re(),k()}var yt=g("<!> <!> <!> <!> <!> <!> <!> <!>",1),Ct=g("<!> <!> <!>",1),kt=g("<!> <!>",1),It=g("<!> <!>",1);function Dt(C,s){Ue(s,!0);let b=v(0),w=v(0),k=v(!1),h=v(0),f=v(0),S=v(0),I=v("#ed8922"),z=v(0),$=v(!1),D=v(.5),A=v(.15);Ee(()=>{o(h,0),o(f,0),o(S,0),e($)&&(o(h,.2),o(f,-1),o(S,.15))});var M=It(),R=u(M);st(R,{children:(E,W)=>{Pt(E,{get alphaSmoothing(){return e(A)},get alphaThreshold(){return e(D)},get brightness(){return e(b)},get contrast(){return e(w)},get hue(){return e(h)},get lightness(){return e(S)},get monochromeColor(){return e(I)},get monochromeStrength(){return e(z)},get negative(){return e(k)},get saturation(){return e(f)},get textureOverrideEnabled(){return e($)}})},$$slots:{default:!0}});var i=t(R,2);mt(i,{title:"Image",position:"fixed",children:(E,W)=>{var B=kt(),Y=u(B);Ae(Y,{title:"Color processing",children:(F,Q)=>{var U=yt(),G=u(U);j(G,{label:"brightness",min:-1,max:1,get value(){return e(b)},set value(r){o(b,r,!0)}});var H=t(G,2);j(H,{label:"contrast",min:-1,max:1,get value(){return e(w)},set value(r){o(w,r,!0)}});var T=t(H,2);j(T,{label:"hue",min:0,max:1,get value(){return e(h)},set value(r){o(h,r,!0)}});var p=t(T,2);j(p,{label:"saturation",min:-1,max:1,get value(){return e(f)},set value(r){o(f,r,!0)}});var ee=t(p,2);j(ee,{label:"lightness",min:-1,max:1,get value(){return e(S)},set value(r){o(S,r,!0)}});var q=t(ee,2);j(q,{label:"monochromeStrength",min:0,max:1,get value(){return e(z)},set value(r){o(z,r,!0)}});var J=t(q,2);ct(J,{label:"monochromeColor",get value(){return e(I)},set value(r){o(I,r,!0)}});var te=t(J,2);Me(te,{label:"negative",get value(){return e(k)},set value(r){o(k,r,!0)}}),l(F,U)},$$slots:{default:!0}});var ue=t(Y,2);Ae(ue,{title:"Color processing with a texture",children:(F,Q)=>{var U=Ct(),G=u(U);Me(G,{label:"enabled",get value(){return e($)},set value(p){o($,p,!0)}});var H=t(G,2);j(H,{label:"alphaThreshold",min:0,max:1,get value(){return e(D)},set value(p){o(D,p,!0)}});var T=t(H,2);j(T,{label:"alphaSmoothing",min:0,max:1,get value(){return e(A)},set value(p){o(A,p,!0)}}),l(F,U)},$$slots:{default:!0}}),l(E,B)},$$slots:{default:!0}}),l(C,M),Re()}export{Dt as default};
