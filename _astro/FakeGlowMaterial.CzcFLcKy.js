import"./disclose-version.DsnmJJEf.js";import{p as c,L as l,f as h,n as x,a as S}from"./runtime.BL9P01mW.js";import{c as M,a as I}from"./template.EYVujp8Z.js";import{s as P}from"./snippet.m4xcsRhA.js";import{p as r,s as C,r as _}from"./props.BTnslLGk.js";import{U as t,I as k,O as y,bB as R,h as F}from"./observe.svelte.BQMZ34aI.js";/* empty css                                                      */import{u as N}from"./useThrelte.DAd9b-cX.js";import{f as b}from"./index.U2DSG8bF.js";const A=`varying vec3 vPosition;
varying vec3 vNormal;

void main() {
	vec4 modelPosition = modelMatrix * vec4(position, 1.0);
	gl_Position = projectionMatrix * viewMatrix * modelPosition;
	vec4 modelNormal = modelMatrix * vec4(normal, 0.0);
	vPosition = modelPosition.xyz;
	vNormal = modelNormal.xyz;
}`;function E(m,e){c(e,!0);let f=r(e,"falloff",3,.1),d=r(e,"glowInternalRadius",3,6),u=r(e,"glowColor",3,"green"),g=r(e,"glowSharpness",3,1),s=r(e,"ref",15),p=_(e,["$$slots","$$events","$$legacy","falloff","glowInternalRadius","glowColor","glowSharpness","ref","children"]);const w={falloffAmount:new t(.1),glowInternalRadius:new t(6),glowColor:new t(new k("white")),glowSharpness:new t(1)},o=new y({uniforms:w,fragmentShader:b,vertexShader:A,transparent:!0,blending:R,depthTest:!1}),{invalidate:a}=N();l(()=>{o.uniforms.falloffAmount.value=f(),a()}),l(()=>{o.uniforms.glowInternalRadius.value=d(),a()}),l(()=>{o.uniforms.glowColor.value.set(u()),a()}),l(()=>{o.uniforms.glowSharpness.value=g(),a()}),F(m,C({get is(){return o}},()=>p,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/packages/extras/src/lib/components/FakeGlowMaterial/FakeGlowMaterial.svelte",index:0},get ref(){return s()},set ref(n){s(n)},children:(n,G)=>{var i=M(),v=h(i);P(v,()=>e.children??x,()=>({ref:o})),I(n,i)},$$slots:{default:!0}})),S()}export{E as F};
