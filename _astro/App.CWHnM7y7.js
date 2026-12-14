import"./disclose-version.DsnmJJEf.js";import{p as Pe,L as i,b as c,d as M,g as t,f as p,n as Ne,a as Ce,u as V,s as m,c as $e,r as Xe,t as Ze}from"./runtime.BnOdhDPw.js";import{c as se,a as g,f as I}from"./template.D64Wc-5Q.js";import{s as We}from"./render.khS9Qu0m.js";import{e as ke,i as Oe}from"./each.BOfMcZjn.js";import{c as q}from"./svelte-component.DKdXFL42.js";import{s as Ye}from"./style.CujfkzmU.js";import{p as n,s as Je,r as Ke}from"./props.S7x3pTJe.js";import{a as Be,s as De}from"./store.Do8BB5sB.js";import{p as Qe}from"./index.BxSt8zzT.js";import{a_ as et,u as tt,U as u,Z as Ae,$ as rt,i as ot,b as S,q as at,a as U,as as nt,O as st,aJ as lt,W as it,a3 as ut,D as ct}from"./observe.svelte.BEs8kf_C.js";import{f as _e}from"./index.IuXc8keW.js";import{T as Se}from"./tweened.DtPOLVmA.js";/* empty css                                                      */import{u as Ve}from"./useThrelte.BsZWdZTJ.js";import{u as qe}from"./useTask.svelte.zOgafrhm.js";import{a as mt,d as ht,h as ft}from"./raycast.BnLeUIkT.js";import{u as gt}from"./useViewport.svelte.CGUn2Brl.js";import{H as vt}from"./HTML.C3wcVScT.js";import{H as dt}from"./HUD.B_Lbqj8K.js";import{s as pt}from"./snippet.xsGDnRje.js";import{g as xt}from"./getImageSize.D3mESmNP.js";import{O as bt}from"./OrbitControls.AKskSxk3.js";import"./index.B2K83oTX.js";import{S as wt}from"./Suspense.j-_NO8-y.js";import{i as _t}from"./index.BU4p9zlH.js";import{C as St}from"./Canvas.DaMEiJBO.js";import"./legacy.CLzmr0r8.js";import{P as Tt}from"./tweakpane-plugin-waveform.4SLzrpIm.js";/* empty css                                                           */import{C as Ee}from"./Checkbox.yBIBEcq_.js";import{C as yt}from"./Color.459IGQBZ.js";import{S as Y}from"./Slider.DIChvNYm.js";import{F as Ge}from"./Folder.3clK3hRc.js";/* empty css                                                       *//* empty css                                                       */import"./events.CAzJJnOf.js";import"./create-subscriber.BkF_wQJ5.js";import"./branches.Cq-grtZy.js";import"./attributes.B79LgCJy.js";import"./index.DavttWq2.js";import"./if.C3Y6rhcK.js";import"./loop.BGGTUj09.js";import"./utils.vK_o3JBb.js";import"./index-client.Nv05_vSY.js";import"./BufferGeometryUtils.DXC4Lrfd.js";import"./transitions.CASfr8Jm.js";import"./injectPlugin.cbEldSbq.js";import"./svelte-element.C-lQsGoT.js";import"./actions.Ch8cSNf3.js";import"./attributes.DnZBZzXW.js";import"./class.5UVW7uR8.js";import"./select.BzSCigUN.js";import"./this.Chjnh-Bf.js";import"./OrbitControls.DbBOVYZS.js";import"./useControlsContext.zrq14e_L.js";import"./Context.B9Zxip8s.js";import"./slot.D1sc6CHW.js";import"./lifecycle.bc7h1Qek.js";/* empty css                                                                     */import"./misc.nof1q2DN.js";import"./GenericInput.BO8MUZxl.js";import"./GenericBinding.BYyd8NJx.js";import"./index.DgAtSlAd.js";import"./GenericInputFolding.C5AQoFpD.js";import"./GenericSlider.ClR6KzH-.js";const Pt=`
varying vec2 vUv;
varying vec2 vPos;
void main () {
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  vUv = uv;
  vPos = position.xy;
}
`,Ct=`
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
`;function Mt(J,e){Pe(e,!0);const z=()=>Be(B,"$size",$),[$,k]=De();let b=n(e,"color",3,"white"),T=n(e,"zoom",3,1),w=n(e,"radius",3,0),O=n(e,"alphaThreshold",3,0),j=n(e,"alphaSmoothing",3,.1),y=n(e,"brightness",3,0),A=n(e,"contrast",3,0),R=n(e,"hue",3,0),X=n(e,"saturation",3,0),Z=n(e,"lightness",3,0),E=n(e,"negative",3,!1),G=n(e,"opacity",3,1),H=n(e,"toneMapped",3,!0),_=n(e,"transparent",3,!1),x=n(e,"ref",15),K=Ke(e,["$$slots","$$events","$$legacy","color","zoom","radius","alphaThreshold","alphaSmoothing","brightness","contrast","hue","saturation","lightness","negative","opacity","toneMapped","transparent","texture","monochromeColor","monochromeStrength","colorProcessingTexture","side","url","ref","children"]);const{invalidate:o,renderer:te,size:B}=Ve(),D=mt(),F=ht(et);let v=M(void 0),d=0;i(()=>{const l=e.url,a=e.texture,P=++d;if(!l){c(v,a,!0);return}const s=F.load(l,{transform:f=>(f.colorSpace=te.outputColorSpace,f.needsUpdate=!0,f)}).catch(f=>{if(P===d)throw f});D(s).then(f=>{P===d&&c(v,f,!0)},()=>{P===d&&c(v,void 0)})});const re=tt(),r={color:new u(new Ae),scale:new u(new U),imageBounds:new u(new U(1,1)),resolution:new u(1024),map:new u(null),zoom:new u(1),radius:new u(0),alphaThreshold:new u(0),alphaSmoothing:new u(.1),brightness:new u(0),contrast:new u(0),monochromeColor:new u(new Ae),monochromeStrength:new u(0),negative:new u(0),opacity:new u(1),hsl:new u(new at),colorProccessingTexture:new u(null),colorProcessingTextureOverride:new u(0),colorProcessingEnabled:new u(1)},L=new rt({uniforms:r,vertexShader:Pt,fragmentShader:Ct});i(()=>{e.side&&(L.side=e.side,o())}),i(()=>{r.color.value.set(b()),o()}),i(()=>{const l=xt(t(v)?.image);r.imageBounds.value.set(l?.width??0,l?.height??0),o()}),i(()=>{r.resolution.value=Math.max(z().width,z().height),o()}),i(()=>{r.zoom.value=T(),o()}),i(()=>{r.radius.value=w(),o()}),i(()=>{r.opacity.value=G(),o()}),i(()=>{r.alphaThreshold.value=O(),o()}),i(()=>{r.alphaSmoothing.value=j(),o()}),i(()=>{r.brightness.value=y(),o()}),i(()=>{r.contrast.value=A(),o()}),i(()=>{r.hsl.value.x=R(),o()}),i(()=>{r.hsl.value.y=X(),o()}),i(()=>{r.hsl.value.z=Z(),o()}),i(()=>{r.negative.value=E()?1:0,o()}),i(()=>{r.map.value=t(v)??null,o()}),i(()=>{r.colorProccessingTexture.value=e.colorProcessingTexture??null,o()}),i(()=>{r.colorProcessingTextureOverride.value=e.colorProcessingTexture?1:0,o()}),i(()=>{e.monochromeColor!==void 0?(r.monochromeColor.value.set(e.monochromeColor),r.monochromeStrength.value=e.monochromeStrength??1):r.monochromeStrength.value=0,o()}),i(()=>{let l=0;const a=(e.monochromeColor?1:0)*(e.monochromeStrength===void 0?1:e.monochromeStrength);for(const P of[y(),A(),R(),X(),Z(),a,e.colorProcessingTexture?1:0])if(P!==0){l=1;break}r.colorProcessingEnabled.value=l,o()}),qe(()=>{const l=re.current;if(!ot(l,"Mesh"))return;r.scale.value.set(l.scale.x,l.scale.y);const a=l.geometry;if(a!==void 0&&"parameters"in a){const{width:P,height:s}=a.parameters;r.scale.value.set(r.scale.value.x*P,r.scale.value.y*s)}},{autoInvalidate:!1}),S(J,Je({get is(){return L},get toneMapped(){return H()},get transparent(){return _()}},()=>K,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ImageMaterial/ImageMaterial.svelte",index:0},get ref(){return x()},set ref(l){x(l)},children:(l,a)=>{var P=se(),s=p(P);pt(s,()=>e.children??Ne,()=>({ref:L})),g(l,P)},$$slots:{default:!0}})),Ce(),k()}const zt=`varying vec2 vUv;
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
`,Rt=`varying vec2 vUv;
void main() {
	gl_Position = vec4(position, 1.0f);
	vUv = uv;
}
`;class Ut extends nt{constructor(e,...z){super(...z);const k=this.parameters.width*.5,b=new U(-k,0),T=new U(0,e),w=new U(k,0),O=new U().subVectors(b,T),j=new U().subVectors(T,w),y=new U().subVectors(b,w),A=O.length()*j.length()*y.length()/(2*Math.abs(O.cross(y))),R=new U(0,e-A),E=(new U().subVectors(b,R).angle()-Math.PI*.5)*2,G=this.getAttribute("uv"),H=this.getAttribute("position"),_=new U;for(let x=0;x<G.count;x+=1){const K=1-G.getX(x),o=H.getY(x);_.copy(w).rotateAround(R,E*K),H.setXYZ(x,_.x,o,-_.y)}H.needsUpdate=!0}}const Te=800;class It{radius=new Se(.1,{duration:Te,easing:_e});scale=new Se(1,{duration:Te,easing:_e});zoom=new Se(1,{duration:Te,easing:_e});url;constructor(e){this.url=e}}const kt=["/textures/paintings/caravaggio.jpg","/textures/paintings/vangogh.jpg","/textures/paintings/klimt.jpg","/textures/paintings/seghers.jpg","/textures/paintings/vollon.jpg","/textures/paintings/swan.jpg"],Ot=5,ye=["Hue(R)","Saturation(G)","Lightness(B)","Alpha(A)"];var At=I("<!> <!>",1),Et=I("<!> <!>",1),Gt=I("<span> </span>"),Bt=I("<!> <!>",1),Dt=I("<!> <!>",1),Vt=I("<!> <!>",1),qt=I("<!> <!> <!> <!>",1);function jt(J,e){Pe(e,!0);const z=()=>Be(G,"$viewport",$),[$,k]=De();let b=n(e,"alphaSmoothing",3,.15),T=n(e,"alphaThreshold",3,.5),w=n(e,"brightness",3,0),O=n(e,"contrast",3,0),j=n(e,"hue",3,0),y=n(e,"lightness",3,0),A=n(e,"monochromeColor",3,"#ed8922"),R=n(e,"monochromeStrength",3,0),X=n(e,"negative",3,!1),Z=n(e,"saturation",3,0),E=n(e,"textureOverrideEnabled",3,!1);const G=gt(),{autoRenderTask:H,renderer:_}=Ve();_t();const x=1.4,K=2*Math.PI,o=V(()=>kt.map(s=>new It(s))),te=new u(0),B=new u(null);ft("/textures/alpha.jpg").then(s=>{B.value=s});const D=new st,F=new lt(-1,1,0,-1,1),v=new it(256,256,{count:Ot}),d=V(()=>{if(E())return v.textures[0]});for(let s=0,f=ye.length;s<f;s+=1){const C=v.textures[s+1];C&&(C.name=ye[s]??"")}qe(s=>{te.value+=s;const f=_.getRenderTarget();_.setRenderTarget(v),_.render(D,F),_.setRenderTarget(f)},{running:()=>E(),before:H});const re=new ut;var r=qt(),L=p(r);S(L,{get is(){return re},makeDefault:!0,fov:20,position:[2,2,10],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:0},children:(s,f)=>{{let C=V(()=>!Qe.current);bt(s,{get autoRotate(){return t(C)},enableDamping:!0,enableZoom:!1,enablePan:!1})}},$$slots:{default:!0}});var l=m(L,2);q(l,()=>S.Mesh,(s,f)=>{f(s,{get attach(){return D},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:1},children:(C,ne)=>{var oe=At(),h=p(oe);q(h,()=>S.PlaneGeometry,(ee,N)=>{N(ee,{args:[2,2],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:2}})});var Q=m(h,2);q(Q,()=>S.ShaderMaterial,(ee,N)=>{N(ee,{get fragmentShader(){return zt},get vertexShader(){return Rt},get"uniforms.uTime"(){return te},get"uniforms.uAlphaTexture"(){return B},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:3}})}),g(C,oe)},$$slots:{default:!0}})});var a=m(l,2);dt(a,{children:(s,f)=>{var C=Dt(),ne=p(C);q(ne,()=>S.OrthographicCamera,(h,Q)=>{Q(h,{makeDefault:!0,"position.z":10,zoom:100,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:4}})});var oe=m(ne,2);{let h=V(()=>-1*z().width+1),Q=V(()=>1*.5*z().height+1);q(oe,()=>S.Group,(ee,N)=>{N(ee,{get"position.x"(){return t(h)},get"position.y"(){return t(Q)},get visible(){return E()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:5},children:(le,Me)=>{var ie=se(),he=p(ie);ke(he,17,()=>ye,Oe,(fe,ge,W)=>{var ve=se(),ue=p(ve);q(ue,()=>S.Group,(ce,de)=>{de(ce,{"position.x":W,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:6},children:(je,$t)=>{var ze=Bt(),Re=p(ze);q(Re,()=>S.Mesh,(pe,Ue)=>{Ue(pe,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:7},children:(ae,xe)=>{var me=Et(),Ie=p(me);{let be=V(()=>v.textures[W+1]??null);q(Ie,()=>S.MeshBasicMaterial,(we,Le)=>{Le(we,{get map(){return t(be)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:8}})})}var Fe=m(Ie,2);q(Fe,()=>S.PlaneGeometry,(be,we)=>{we(be,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:9}})}),g(ae,me)},$$slots:{default:!0}})});var He=m(Re,2);vt(He,{center:!0,children:(pe,Ue)=>{var ae=Gt();let xe;var me=$e(ae,!0);Xe(ae),Ze(()=>{xe=Ye(ae,"",xe,{color:"white",opacity:+E()}),We(me,t(ge))}),g(pe,ae)},$$slots:{default:!0}}),g(je,ze)},$$slots:{default:!0}})}),g(fe,ve)}),g(le,ie)},$$slots:{default:!0}})})}g(s,C)},$$slots:{default:!0}});var P=m(a,2);wt(P,{children:(s,f)=>{var C=se(),ne=p(C);ke(ne,17,()=>t(o),Oe,(oe,h,Q)=>{const ee=V(()=>Q/t(o).length),N=V(()=>t(ee)*K);var le=se(),Me=p(le);{let ie=V(()=>[x*Math.sin(t(N)),0,x*Math.cos(t(N))]),he=V(()=>[0,Math.PI+t(N),0]);q(Me,()=>S.Mesh,(fe,ge)=>{ge(fe,{get scale(){return t(h).scale.current},get position(){return t(ie)},get rotation(){return t(he)},onpointerenter:W=>{W.stopPropagation(),t(h).radius.set(.25),t(h).scale.set(1.3),t(h).zoom.set(1.25)},onpointerleave:W=>{W.stopPropagation(),t(h).radius.set(.1),t(h).scale.set(1),t(h).zoom.set(1)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:10},children:(W,ve)=>{var ue=Vt(),ce=p(ue);S(ce,{get is(){return Ut},args:[.1,1,1,20,20],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:11}});var de=m(ce,2);Mt(de,{get radius(){return t(h).radius.current},get side(){return ct},transparent:!0,get url(){return t(h).url},get zoom(){return t(h).zoom.current},get alphaSmoothing(){return b()},get alphaThreshold(){return T()},get brightness(){return w()},get colorProcessingTexture(){return t(d)},get contrast(){return O()},get hue(){return j()},get lightness(){return y()},get monochromeColor(){return A()},get monochromeStrength(){return R()},get negative(){return X()},get saturation(){return Z()}}),g(W,ue)},$$slots:{default:!0}})})}g(oe,le)}),g(s,C)},$$slots:{default:!0}}),g(J,r),Ce(),k()}var Ht=I("<!> <!> <!> <!> <!> <!> <!> <!>",1),Ft=I("<!> <!> <!>",1),Lt=I("<!> <!>",1),Nt=I("<!> <!>",1);function no(J,e){Pe(e,!0);let z=M(0),$=M(0),k=M(!1),b=M(0),T=M(0),w=M(0),O=M("#ed8922"),j=M(0),y=M(!1),A=M(.5),R=M(.15);i(()=>{c(b,0),c(T,0),c(w,0),t(y)&&(c(b,.2),c(T,-1),c(w,.15))});var X=Nt(),Z=p(X);St(Z,{children:(G,H)=>{jt(G,{get alphaSmoothing(){return t(R)},get alphaThreshold(){return t(A)},get brightness(){return t(z)},get contrast(){return t($)},get hue(){return t(b)},get lightness(){return t(w)},get monochromeColor(){return t(O)},get monochromeStrength(){return t(j)},get negative(){return t(k)},get saturation(){return t(T)},get textureOverrideEnabled(){return t(y)}})},$$slots:{default:!0}});var E=m(Z,2);Tt(E,{title:"Image",position:"fixed",children:(G,H)=>{var _=Lt(),x=p(_);Ge(x,{title:"Color processing",children:(o,te)=>{var B=Ht(),D=p(B);Y(D,{label:"brightness",min:-1,max:1,get value(){return t(z)},set value(a){c(z,a,!0)}});var F=m(D,2);Y(F,{label:"contrast",min:-1,max:1,get value(){return t($)},set value(a){c($,a,!0)}});var v=m(F,2);Y(v,{label:"hue",min:0,max:1,get value(){return t(b)},set value(a){c(b,a,!0)}});var d=m(v,2);Y(d,{label:"saturation",min:-1,max:1,get value(){return t(T)},set value(a){c(T,a,!0)}});var re=m(d,2);Y(re,{label:"lightness",min:-1,max:1,get value(){return t(w)},set value(a){c(w,a,!0)}});var r=m(re,2);Y(r,{label:"monochromeStrength",min:0,max:1,get value(){return t(j)},set value(a){c(j,a,!0)}});var L=m(r,2);yt(L,{label:"monochromeColor",get value(){return t(O)},set value(a){c(O,a,!0)}});var l=m(L,2);Ee(l,{label:"negative",get value(){return t(k)},set value(a){c(k,a,!0)}}),g(o,B)},$$slots:{default:!0}});var K=m(x,2);Ge(K,{title:"Color processing with a texture",children:(o,te)=>{var B=Ft(),D=p(B);Ee(D,{label:"enabled",get value(){return t(y)},set value(d){c(y,d,!0)}});var F=m(D,2);Y(F,{label:"alphaThreshold",min:0,max:1,get value(){return t(A)},set value(d){c(A,d,!0)}});var v=m(F,2);Y(v,{label:"alphaSmoothing",min:0,max:1,get value(){return t(R)},set value(d){c(R,d,!0)}}),g(o,B)},$$slots:{default:!0}}),g(G,_)},$$slots:{default:!0}}),g(J,X),Ce()}export{no as default};
