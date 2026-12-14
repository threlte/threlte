import"./disclose-version.DsnmJJEf.js";import{p as c,L as l,f as h,n as x,a as S}from"./runtime.BnOdhDPw.js";import{c as M,a as P}from"./template.D64Wc-5Q.js";import{s as C}from"./snippet.xsGDnRje.js";import{p as r,s as I,r as _}from"./props.S7x3pTJe.js";import{U as t,Z as k,$ as y,bB as R,b}from"./observe.svelte.BEs8kf_C.js";/* empty css                                                      */import{u as F}from"./useThrelte.BsZWdZTJ.js";import{f as N}from"./index.B2K83oTX.js";const A=`varying vec3 vPosition;
varying vec3 vNormal;

void main() {
	vec4 modelPosition = modelMatrix * vec4(position, 1.0);
	gl_Position = projectionMatrix * viewMatrix * modelPosition;
	vec4 modelNormal = modelMatrix * vec4(normal, 0.0);
	vPosition = modelPosition.xyz;
	vNormal = modelNormal.xyz;
}`;function E(m,e){c(e,!0);let f=r(e,"falloff",3,.1),d=r(e,"glowInternalRadius",3,6),u=r(e,"glowColor",3,"green"),g=r(e,"glowSharpness",3,1),s=r(e,"ref",15),p=_(e,["$$slots","$$events","$$legacy","falloff","glowInternalRadius","glowColor","glowSharpness","ref","children"]);const w={falloffAmount:new t(.1),glowInternalRadius:new t(6),glowColor:new t(new k("white")),glowSharpness:new t(1)},o=new y({uniforms:w,fragmentShader:N,vertexShader:A,transparent:!0,blending:R,depthTest:!1}),{invalidate:a}=F();l(()=>{o.uniforms.falloffAmount.value=f(),a()}),l(()=>{o.uniforms.glowInternalRadius.value=d(),a()}),l(()=>{o.uniforms.glowColor.value.set(u()),a()}),l(()=>{o.uniforms.glowSharpness.value=g(),a()}),b(m,I({get is(){return o}},()=>p,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/FakeGlowMaterial/FakeGlowMaterial.svelte",index:0},get ref(){return s()},set ref(n){s(n)},children:(n,G)=>{var i=M(),v=h(i);C(v,()=>e.children??x,()=>({ref:o})),P(n,i)},$$slots:{default:!0}})),S()}export{E as F};
