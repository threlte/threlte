import"./disclose-version.DsnmJJEf.js";import{p as C,L as s,f as S,n as z,a as b}from"./runtime.BnOdhDPw.js";import{c as L,a as U}from"./template.D64Wc-5Q.js";import{s as V}from"./snippet.xsGDnRje.js";import{p as o,s as k,r as T}from"./props.S7x3pTJe.js";import{a as W,s as F}from"./store.Do8BB5sB.js";import{U as t,Z as I,$ as P,b as Z,a as j}from"./observe.svelte.BEs8kf_C.js";/* empty css                                                      */import{u as q}from"./useThrelte.BsZWdZTJ.js";import{v as B}from"./index.B2K83oTX.js";const E=`
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>

uniform float useDash;
uniform float dashArray;
uniform float dashOffset;
uniform float dashRatio;
uniform sampler2D alphaMap;
uniform float useAlphaMap;

varying vec2 vUV;
varying vec4 vColor;
varying float vCounters;

void main()	{
	#include <logdepthbuf_fragment>

	vec4 c = vColor;

	if( useAlphaMap == 1. ) c.a *= texture2D( alphaMap, vUV ).r;

	if( useDash == 1. ){
		c.a *= ceil(mod(vCounters + dashOffset, dashArray) - (dashArray * dashRatio));
	}

	gl_FragColor = c;

	#include <colorspace_fragment>
	#include <fog_fragment>
}
`;function te(d,e){C(e,!0);const l=()=>W(D,"$size",c),[c,p]=F();let m=o(e,"opacity",3,1),v=o(e,"color",3,"#ffffff"),g=o(e,"dashOffset",3,0),f=o(e,"dashArray",3,0),w=o(e,"dashRatio",3,0),M=o(e,"attenuate",3,!0),y=o(e,"width",3,1),_=o(e,"scaleDown",3,0),h=o(e,"ref",15),A=T(e,["$$slots","$$events","$$legacy","opacity","color","dashOffset","dashArray","dashRatio","attenuate","width","scaleDown","alphaMap","ref","children"]),{invalidate:r,size:D}=q();const a={lineWidth:new t(1),color:new t(new I("#ffffff")),opacity:new t(1),resolution:new t(new j(1,1)),sizeAttenuation:new t(1),dashArray:new t(0),useDash:new t(0),dashOffset:new t(0),dashRatio:new t(0),scaleDown:new t(0),alphaMap:new t(void 0),useAlphaMap:new t(0)},n=new P({uniforms:a});s(()=>{a.lineWidth.value=y(),r()}),s(()=>{a.opacity.value=m(),r()}),s(()=>{a.resolution.value.set(l().width,l().height),r()}),s(()=>{a.sizeAttenuation.value=M()?1:0,r()}),s(()=>{a.dashArray.value=f(),a.useDash.value=f()>0?1:0,r()}),s(()=>{a.dashOffset.value=g(),r()}),s(()=>{a.dashRatio.value=w(),r()}),s(()=>{a.scaleDown.value=_()/10,r()}),s(()=>{a.alphaMap.value=e.alphaMap,a.useAlphaMap.value=e.alphaMap?1:0,r()}),s(()=>{a.color.value.set(v()),r()});var x={material:n};Z(d,k({get is(){return n},get fragmentShader(){return E},get vertexShader(){return B}},()=>A,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/MeshLine/MeshLineMaterial.svelte",index:0},get ref(){return h()},set ref(i){h(i)},children:(i,G)=>{var u=L(),R=S(u);V(R,()=>e.children??z,()=>({ref:n})),U(i,u)},$$slots:{default:!0}}));var O=b(x);return p(),O}export{te as M};
