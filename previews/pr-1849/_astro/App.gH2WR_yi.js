import"./disclose-version.DsnmJJEf.js";import{p as _e,L as i,b as c,d as R,g as t,f as p,n as He,a as Te,u as B,s as m,c as je,r as qe,t as Fe}from"./runtime.DLdkg5Kz.js";import{c as oe,a as g,f as k}from"./template.B2QqRX6L.js";import{s as Le}from"./render.jaBnYzsZ.js";import{e as Re,i as Ue}from"./each.B2A49HXT.js";import{c as D}from"./svelte-component.E5E5S4yf.js";import{s as Ne}from"./style.I25_llyR.js";import{p as s,s as Xe,r as We}from"./props.Dt84Ixko.js";import{p as Ye}from"./index.DNwmmpIp.js";import{T as Ze,u as Je,U as u,_ as Ie,a0 as Ke,i as Qe,a as T,V as $e,t as I,as as et,X as tt,aH as rt,W as ot,a4 as at,D as nt}from"./observe.svelte.Dla3CM2f.js";import{f as xe}from"./index.IuXc8keW.js";import{T as be}from"./tweened.L7E2Iz8A.js";/* empty css                                                      */import{u as Oe}from"./useThrelte.DuH6LCRE.js";import{u as Ee}from"./useTask.svelte.C8rhfBg0.js";import{a as st,u as lt,h as it}from"./raycast.XOROEHCt.js";import{u as ut}from"./useViewport.svelte.lONTZV_u.js";import{H as ct}from"./HTML.M_OMzMXX.js";import{H as mt}from"./HUD.D22aMIVl.js";import{s as ht}from"./snippet.CCzzTW4D.js";import{g as ft}from"./getImageSize.D3mESmNP.js";import{O as gt}from"./OrbitControls.BDZ8XTUD.js";import"./index.BGTbud2L.js";import{S as vt}from"./Suspense.bBVGrWaO.js";import{i as dt}from"./index.CfAAuwK-.js";import{C as pt}from"./Canvas.otqEEaoR.js";import"./legacy.Bo3sEplC.js";import{P as xt}from"./tweakpane-plugin-waveform.mbQs8BWq.js";/* empty css                                                           */import{C as ke}from"./Checkbox.BMMD1i7o.js";import{C as bt}from"./Color.C2vBVxbC.js";import{S as Y}from"./Slider.CBAWgpCt.js";import{F as Ae}from"./Folder.CZ9OLp2W.js";/* empty css                                                       *//* empty css                                                       */import"./events.BHDVKm3g.js";import"./create-subscriber.CY3q5QYX.js";import"./branches.2gxZijTC.js";import"./attributes.B79LgCJy.js";import"./store.qmFiJ8xo.js";import"./index.Dye25RjK.js";import"./if.CWhf68p6.js";import"./loop.BGGTUj09.js";import"./utils.vK_o3JBb.js";import"./index-client.Bk7KcdZe.js";import"./BufferGeometryUtils.C8ndGf_X.js";import"./transitions._xWTTcFI.js";import"./injectPlugin.BsOQuogx.js";import"./svelte-element.CFFYiwVE.js";import"./actions.BxTbXuJk.js";import"./attributes.C7Ridz34.js";import"./class.CI1Al7aT.js";import"./select.Dsc9dldY.js";import"./this.C9eRW5mT.js";import"./OrbitControls.9UNq1X0M.js";import"./useControlsContext.svelte.C_NNT972.js";import"./Context.B9n37fdG.js";import"./slot.Diimbhkj.js";import"./lifecycle.BWFflPdz.js";/* empty css                                                                     */import"./misc.DTcM20e1.js";import"./GenericInput.iELHUhko.js";import"./GenericBinding.C4sa0zvy.js";import"./index.DgAtSlAd.js";import"./GenericInputFolding.ddAAXbWB.js";import"./GenericSlider.BExrcMdr.js";const wt=`
varying vec2 vUv;
varying vec2 vPos;
void main () {
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
  vUv = uv;
  vPos = position.xy;
}
`,St=`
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
`;function _t(Z,e){_e(e,!0);let H=s(e,"color",3,"white"),N=s(e,"zoom",3,1),A=s(e,"radius",3,0),w=s(e,"alphaThreshold",3,0),y=s(e,"alphaSmoothing",3,.1),x=s(e,"brightness",3,0),U=s(e,"contrast",3,0),O=s(e,"hue",3,0),P=s(e,"saturation",3,0),E=s(e,"lightness",3,0),S=s(e,"negative",3,!1),X=s(e,"opacity",3,1),J=s(e,"toneMapped",3,!0),G=s(e,"transparent",3,!1),C=s(e,"ref",15),j=We(e,["$$slots","$$events","$$legacy","color","zoom","radius","alphaThreshold","alphaSmoothing","brightness","contrast","hue","saturation","lightness","negative","opacity","toneMapped","transparent","texture","monochromeColor","monochromeStrength","colorProcessingTexture","side","url","ref","children"]);const{invalidate:a,renderer:_,size:q}=Oe(),V=st(),te=lt(Ze);let f=R(void 0),M=0;i(()=>{const l=e.url,b=e.texture,d=++M;if(!l){c(f,b,!0);return}const n=te.load(l,{transform:o=>(o.colorSpace=_.outputColorSpace,o.needsUpdate=!0,o)}).catch(o=>{if(d===M)throw o});V(n).then(o=>{d===M&&c(f,o,!0)},()=>{d===M&&c(f,void 0)})});const F=Je(),r={color:new u(new Ie),scale:new u(new I),imageBounds:new u(new I(1,1)),resolution:new u(1024),map:new u(null),zoom:new u(1),radius:new u(0),alphaThreshold:new u(0),alphaSmoothing:new u(.1),brightness:new u(0),contrast:new u(0),monochromeColor:new u(new Ie),monochromeStrength:new u(0),negative:new u(0),opacity:new u(1),hsl:new u(new $e),colorProccessingTexture:new u(null),colorProcessingTextureOverride:new u(0),colorProcessingEnabled:new u(1)},v=new Ke({uniforms:r,vertexShader:wt,fragmentShader:St});i(()=>{e.side&&(v.side=e.side,a())}),i(()=>{r.color.value.set(H()),a()}),i(()=>{const l=ft(t(f)?.image);r.imageBounds.value.set(l?.width??0,l?.height??0),a()}),i(()=>{r.resolution.value=Math.max(q.current.width,q.current.height),a()}),i(()=>{r.zoom.value=N(),a()}),i(()=>{r.radius.value=A(),a()}),i(()=>{r.opacity.value=X(),a()}),i(()=>{r.alphaThreshold.value=w(),a()}),i(()=>{r.alphaSmoothing.value=y(),a()}),i(()=>{r.brightness.value=x(),a()}),i(()=>{r.contrast.value=U(),a()}),i(()=>{r.hsl.value.x=O(),a()}),i(()=>{r.hsl.value.y=P(),a()}),i(()=>{r.hsl.value.z=E(),a()}),i(()=>{r.negative.value=S()?1:0,a()}),i(()=>{r.map.value=t(f)??null,a()}),i(()=>{r.colorProccessingTexture.value=e.colorProcessingTexture??null,a()}),i(()=>{r.colorProcessingTextureOverride.value=e.colorProcessingTexture?1:0,a()}),i(()=>{e.monochromeColor!==void 0?(r.monochromeColor.value.set(e.monochromeColor),r.monochromeStrength.value=e.monochromeStrength??1):r.monochromeStrength.value=0,a()}),i(()=>{let l=0;const b=(e.monochromeColor?1:0)*(e.monochromeStrength===void 0?1:e.monochromeStrength);for(const d of[x(),U(),O(),P(),E(),b,e.colorProcessingTexture?1:0])if(d!==0){l=1;break}r.colorProcessingEnabled.value=l,a()}),Ee(()=>{const l=F.current;if(!Qe(l,"Mesh"))return;r.scale.value.set(l.scale.x,l.scale.y);const b=l.geometry;if(b!==void 0&&"parameters"in b){const{width:d,height:n}=b.parameters;r.scale.value.set(r.scale.value.x*d,r.scale.value.y*n)}},{autoInvalidate:!1}),T(Z,Xe({get is(){return v},get toneMapped(){return J()},get transparent(){return G()}},()=>j,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/ImageMaterial/ImageMaterial.svelte",index:0},get ref(){return C()},set ref(l){C(l)},children:(l,b)=>{var d=oe(),n=p(d);ht(n,()=>e.children??He,()=>({ref:v})),g(l,d)},$$slots:{default:!0}})),Te()}const Tt=`varying vec2 vUv;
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
`,yt=`varying vec2 vUv;
void main() {
	gl_Position = vec4(position, 1.0f);
	vUv = uv;
}
`;class Pt extends et{constructor(e,...H){super(...H);const A=this.parameters.width*.5,w=new I(-A,0),y=new I(0,e),x=new I(A,0),U=new I().subVectors(w,y),O=new I().subVectors(y,x),P=new I().subVectors(w,x),E=U.length()*O.length()*P.length()/(2*Math.abs(U.cross(P))),S=new I(0,e-E),G=(new I().subVectors(w,S).angle()-Math.PI*.5)*2,C=this.getAttribute("uv"),j=this.getAttribute("position"),a=new I;for(let _=0;_<C.count;_+=1){const q=1-C.getX(_),V=j.getY(_);a.copy(x).rotateAround(S,G*q),j.setXYZ(_,a.x,V,-a.y)}j.needsUpdate=!0}}const we=800;class Ct{radius=new be(.1,{duration:we,easing:xe});scale=new be(1,{duration:we,easing:xe});zoom=new be(1,{duration:we,easing:xe});url;constructor(e){this.url=e}}const Mt=["/textures/paintings/caravaggio.jpg","/textures/paintings/vangogh.jpg","/textures/paintings/klimt.jpg","/textures/paintings/seghers.jpg","/textures/paintings/vollon.jpg","/textures/paintings/swan.jpg"],zt=5,Se=["Hue(R)","Saturation(G)","Lightness(B)","Alpha(A)"];var Rt=k("<!> <!>",1),Ut=k("<!> <!>",1),It=k("<span> </span>"),kt=k("<!> <!>",1),At=k("<!> <!>",1),Ot=k("<!> <!>",1),Et=k("<!> <!> <!> <!>",1);function Gt(Z,e){_e(e,!0);let H=s(e,"alphaSmoothing",3,.15),N=s(e,"alphaThreshold",3,.5),A=s(e,"brightness",3,0),w=s(e,"contrast",3,0),y=s(e,"hue",3,0),x=s(e,"lightness",3,0),U=s(e,"monochromeColor",3,"#ed8922"),O=s(e,"monochromeStrength",3,0),P=s(e,"negative",3,!1),E=s(e,"saturation",3,0),S=s(e,"textureOverrideEnabled",3,!1);const X=ut(),{autoRenderTask:J,renderer:G}=Oe();dt();const C=1.4,j=2*Math.PI,a=B(()=>Mt.map(n=>new Ct(n))),_=new u(0),q=new u(null);it("/textures/alpha.jpg").then(n=>{q.value=n});const V=new tt,te=new rt(-1,1,0,-1,1),f=new ot(256,256,{count:zt}),M=B(()=>{if(S())return f.textures[0]});for(let n=0,o=Se.length;n<o;n+=1){const z=f.textures[n+1];z&&(z.name=Se[n]??"")}Ee(n=>{_.value+=n;const o=G.getRenderTarget();G.setRenderTarget(f),G.render(V,te),G.setRenderTarget(o)},{running:()=>S(),before:J});const F=new at;var r=Et(),v=p(r);T(v,{get is(){return F},makeDefault:!0,fov:20,position:[2,2,10],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:0},children:(n,o)=>{{let z=B(()=>!Ye.current);gt(n,{get autoRotate(){return t(z)},enableDamping:!0,enableZoom:!1,enablePan:!1})}},$$slots:{default:!0}});var l=m(v,2);D(l,()=>T.Mesh,(n,o)=>{o(n,{get attach(){return V},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:1},children:(z,re)=>{var $=Rt(),h=p($);D(h,()=>T.PlaneGeometry,(Q,L)=>{L(Q,{args:[2,2],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:2}})});var K=m(h,2);D(K,()=>T.ShaderMaterial,(Q,L)=>{L(Q,{get fragmentShader(){return Tt},get vertexShader(){return yt},get"uniforms.uTime"(){return _},get"uniforms.uAlphaTexture"(){return q},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:3}})}),g(z,$)},$$slots:{default:!0}})});var b=m(l,2);mt(b,{children:(n,o)=>{var z=At(),re=p(z);D(re,()=>T.OrthographicCamera,(h,K)=>{K(h,{makeDefault:!0,"position.z":10,zoom:100,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:4}})});var $=m(re,2);{let h=B(()=>-1*X.current.width+1),K=B(()=>1*.5*X.current.height+1);D($,()=>T.Group,(Q,L)=>{L(Q,{get"position.x"(){return t(h)},get"position.y"(){return t(K)},get visible(){return S()},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:5},children:(ae,ye)=>{var ne=oe(),ue=p(ne);Re(ue,17,()=>Se,Ue,(ce,me,W)=>{var he=oe(),se=p(he);D(se,()=>T.Group,(le,fe)=>{fe(le,{"position.x":W,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:6},children:(Ge,jt)=>{var Pe=kt(),Ce=p(Pe);D(Ce,()=>T.Mesh,(ge,Me)=>{Me(ge,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:7},children:(ee,ve)=>{var ie=Ut(),ze=p(ie);{let de=B(()=>f.textures[W+1]??null);D(ze,()=>T.MeshBasicMaterial,(pe,De)=>{De(pe,{get map(){return t(de)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:8}})})}var Be=m(ze,2);D(Be,()=>T.PlaneGeometry,(de,pe)=>{pe(de,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:9}})}),g(ee,ie)},$$slots:{default:!0}})});var Ve=m(Ce,2);ct(Ve,{center:!0,children:(ge,Me)=>{var ee=It();let ve;var ie=je(ee,!0);qe(ee),Fe(()=>{ve=Ne(ee,"",ve,{color:"white",opacity:+S()}),Le(ie,t(me))}),g(ge,ee)},$$slots:{default:!0}}),g(Ge,Pe)},$$slots:{default:!0}})}),g(ce,he)}),g(ae,ne)},$$slots:{default:!0}})})}g(n,z)},$$slots:{default:!0}});var d=m(b,2);vt(d,{children:(n,o)=>{var z=oe(),re=p(z);Re(re,17,()=>t(a),Ue,($,h,K)=>{const Q=B(()=>K/t(a).length),L=B(()=>t(Q)*j);var ae=oe(),ye=p(ae);{let ne=B(()=>[C*Math.sin(t(L)),0,C*Math.cos(t(L))]),ue=B(()=>[0,Math.PI+t(L),0]);D(ye,()=>T.Mesh,(ce,me)=>{me(ce,{get scale(){return t(h).scale.current},get position(){return t(ne)},get rotation(){return t(ue)},onpointerenter:W=>{W.stopPropagation(),t(h).radius.set(.25),t(h).scale.set(1.3),t(h).zoom.set(1.25)},onpointerleave:W=>{W.stopPropagation(),t(h).radius.set(.1),t(h).scale.set(1),t(h).zoom.set(1)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:10},children:(W,he)=>{var se=Ot(),le=p(se);T(le,{get is(){return Pt},args:[.1,1,1,20,20],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/extras/image-material/Scene.svelte",index:11}});var fe=m(le,2);_t(fe,{get radius(){return t(h).radius.current},get side(){return nt},transparent:!0,get url(){return t(h).url},get zoom(){return t(h).zoom.current},get alphaSmoothing(){return H()},get alphaThreshold(){return N()},get brightness(){return A()},get colorProcessingTexture(){return t(M)},get contrast(){return w()},get hue(){return y()},get lightness(){return x()},get monochromeColor(){return U()},get monochromeStrength(){return O()},get negative(){return P()},get saturation(){return E()}}),g(W,se)},$$slots:{default:!0}})})}g($,ae)}),g(n,z)},$$slots:{default:!0}}),g(Z,r),Te()}var Vt=k("<!> <!> <!> <!> <!> <!> <!> <!>",1),Bt=k("<!> <!> <!>",1),Dt=k("<!> <!>",1),Ht=k("<!> <!>",1);function eo(Z,e){_e(e,!0);let H=R(0),N=R(0),A=R(!1),w=R(0),y=R(0),x=R(0),U=R("#ed8922"),O=R(0),P=R(!1),E=R(.5),S=R(.15);i(()=>{c(w,0),c(y,0),c(x,0),t(P)&&(c(w,.2),c(y,-1),c(x,.15))});var X=Ht(),J=p(X);pt(J,{children:(C,j)=>{Gt(C,{get alphaSmoothing(){return t(S)},get alphaThreshold(){return t(E)},get brightness(){return t(H)},get contrast(){return t(N)},get hue(){return t(w)},get lightness(){return t(x)},get monochromeColor(){return t(U)},get monochromeStrength(){return t(O)},get negative(){return t(A)},get saturation(){return t(y)},get textureOverrideEnabled(){return t(P)}})},$$slots:{default:!0}});var G=m(J,2);xt(G,{title:"Image",position:"fixed",children:(C,j)=>{var a=Dt(),_=p(a);Ae(_,{title:"Color processing",children:(V,te)=>{var f=Vt(),M=p(f);Y(M,{label:"brightness",min:-1,max:1,get value(){return t(H)},set value(o){c(H,o,!0)}});var F=m(M,2);Y(F,{label:"contrast",min:-1,max:1,get value(){return t(N)},set value(o){c(N,o,!0)}});var r=m(F,2);Y(r,{label:"hue",min:0,max:1,get value(){return t(w)},set value(o){c(w,o,!0)}});var v=m(r,2);Y(v,{label:"saturation",min:-1,max:1,get value(){return t(y)},set value(o){c(y,o,!0)}});var l=m(v,2);Y(l,{label:"lightness",min:-1,max:1,get value(){return t(x)},set value(o){c(x,o,!0)}});var b=m(l,2);Y(b,{label:"monochromeStrength",min:0,max:1,get value(){return t(O)},set value(o){c(O,o,!0)}});var d=m(b,2);bt(d,{label:"monochromeColor",get value(){return t(U)},set value(o){c(U,o,!0)}});var n=m(d,2);ke(n,{label:"negative",get value(){return t(A)},set value(o){c(A,o,!0)}}),g(V,f)},$$slots:{default:!0}});var q=m(_,2);Ae(q,{title:"Color processing with a texture",children:(V,te)=>{var f=Bt(),M=p(f);ke(M,{label:"enabled",get value(){return t(P)},set value(v){c(P,v,!0)}});var F=m(M,2);Y(F,{label:"alphaThreshold",min:0,max:1,get value(){return t(E)},set value(v){c(E,v,!0)}});var r=m(F,2);Y(r,{label:"alphaSmoothing",min:0,max:1,get value(){return t(S)},set value(v){c(S,v,!0)}}),g(V,f)},$$slots:{default:!0}}),g(C,a)},$$slots:{default:!0}}),g(Z,X),Te()}export{eo as default};
