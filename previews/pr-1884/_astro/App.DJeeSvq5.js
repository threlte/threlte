import"./disclose-version.DwdwGuwu.js";import"./legacy.DfXZyJmP.js";import{Ft as g,It as x,Kt as P,Lt as w,Xt as y,Zt as S,_ as T,en as $,gt as _,it as u,nt as f,tn as F}from"./client.3GJWLsru.js";import{Lo as b,l as v,m as k,pi as C}from"./lib.CGiXTBXd.js";import{t as M}from"./MathUtils.Czpk-1Bf.js";import{V as z,n as G}from"./bvh.svelte.BpzUCNfR.js";import"./lib.D7osxAJA.js";import{t as L}from"./SimplexNoise.CEG7kKfZ.js";import{n as U}from"./motion.DZwpevHY.js";import{c as I}from"./easing.Cjbsr7_s.js";var j=`// Credit: https://madebyevan.com/shaders/grid/

varying vec2 vUv;
varying vec3 vPosition;
uniform vec3 pulsePosition;
uniform float pulseTimer;

void main() {

  float coord = vPosition.y * 2.;
  float line = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
  float lineFill = 1.0 - min(line, 1.0);
  lineFill = pow(lineFill, 1.0 / 2.2);

  float circleGrowTimer = min(pulseTimer * 2., 1.);
  float colorFadeTimer = 1. - pulseTimer;

  float circle = 1.0 - smoothstep(0.9 * circleGrowTimer, 1. * circleGrowTimer, length(pulsePosition.xz - vPosition.xz) * 0.05);

  // bright colors
  vec3 color = vec3(vPosition.y * 1.5, vUv.x, vUv.y) * 2.5;
  vec3 coloredLines = (color * colorFadeTimer * lineFill);

  vec3 final = coloredLines = mix(coloredLines, vec3(lineFill * 0.1), 1. - circle * colorFadeTimer);

  gl_FragColor = vec4(final, 1.);

}`,A=`varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;
  vUv = uv;
  vPosition = (modelMatrix * vec4(position, 1.0)).xyz;
}`,D=u("<!> <!>",1);function V(s,o){S(o,!1);const i=30,r=new C(i,i,100,100),a=new L,n=r.getAttribute("position");for(let e=0;e<n.count;e+=1){const t=n.getX(e),c=n.getY(e);n.setZ(e,a.noise(t/5,c/5)*2+a.noise(t/40,c/40)*3)}r.computeVertexNormals(),G();const d=new b,l=new U(0,{easing:I});T();var m=D(),p=x(m);v.PerspectiveCamera(p,{makeDefault:!0,position:[-70,50,10],fov:15,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/shaders/interactiveShader/Scene.svelte",index:0},children:(e,t)=>{z(e,{"target.y":1.5,autoRotateSpeed:.2})},$$slots:{default:!0}});var h=w(p,2);{let e=P(()=>M*-90);v.Mesh(h,{get geometry(){return r},get"rotation.x"(){return _(e)},onclick:({point:t})=>{d.copy(t),l.set(0,{duration:0}).then(()=>{l.set(1,{duration:2e3})})},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/shaders/interactiveShader/Scene.svelte",index:1},children:(t,c)=>{v.ShaderMaterial(t,{get fragmentShader(){return j},get vertexShader(){return A},uniforms:{pulseTimer:{value:0},pulsePosition:{value:0}},get"uniforms.pulseTimer.value"(){return l.current},get"uniforms.pulsePosition.value"(){return d},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/shaders/interactiveShader/Scene.svelte",index:2}})},$$slots:{default:!0}})}f(s,m),y()}var q=u('<div class="svelte-y24kuv"><!> <span class="absolute top-4 left-4 z-20 whitespace-nowrap text-white">Click on the terrain</span></div>');function J(s){var o=q(),i=g(o);k(i,{children:(r,a)=>{V(r,{})},$$slots:{default:!0}}),$(2),F(o),f(s,o)}export{J as default};
