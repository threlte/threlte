import{$n as g,X as x,bn as P,d as w,it as y,nn as S,tr as $,x as T,yn as _}from"./shared.D_978q6f.js";import"./disclose-version.BxeJT8TC.js";import"./legacy.BjH71FRg.js";import{et as u,nt as f,p as F}from"./client.D3-AfC3B.js";import{Lo as b,l as v,m as k,pi as C}from"./lib.DaCj7Ksm.js";import{t as M}from"./MathUtils.Czpk-1Bf.js";import{V as z,n as G}from"./bvh.svelte.C7ZeVhNw.js";import"./lib.CG50VkOR.js";import{t as U}from"./SimplexNoise.CEG7kKfZ.js";import{n as L}from"./motion.D1gx8lvH.js";import{c as j}from"./easing.Cjbsr7_s.js";var A=`// Credit: https://madebyevan.com/shaders/grid/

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

}`,D=`varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;
  vUv = uv;
  vPosition = (modelMatrix * vec4(position, 1.0)).xyz;
}`,I=f("<!> <!>",1);function V(s,o){P(o,!1);const i=30,r=new C(i,i,100,100),a=new U,n=r.getAttribute("position");for(let e=0;e<n.count;e+=1){const t=n.getX(e),c=n.getY(e);n.setZ(e,a.noise(t/5,c/5)*2+a.noise(t/40,c/40)*3)}r.computeVertexNormals(),G();const d=new b,l=new L(0,{easing:j});F();var m=I(),p=T(m);v.PerspectiveCamera(p,{makeDefault:!0,position:[-70,50,10],fov:15,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/shaders/interactiveShader/Scene.svelte",index:0},children:(e,t)=>{z(e,{"target.y":1.5,autoRotateSpeed:.2})},$$slots:{default:!0}});var h=x(p,2);{let e=S(()=>M*-90);v.Mesh(h,{get geometry(){return r},get"rotation.x"(){return y(e)},onclick:({point:t})=>{d.copy(t),l.set(0,{duration:0}).then(()=>{l.set(1,{duration:2e3})})},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/shaders/interactiveShader/Scene.svelte",index:1},children:(t,c)=>{v.ShaderMaterial(t,{get fragmentShader(){return A},get vertexShader(){return D},uniforms:{pulseTimer:{value:0},pulsePosition:{value:0}},get"uniforms.pulseTimer.value"(){return l.current},get"uniforms.pulsePosition.value"(){return d},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/shaders/interactiveShader/Scene.svelte",index:2}})},$$slots:{default:!0}})}u(s,m),_()}var q=f('<div class="svelte-y24kuv"><!> <span class="absolute top-4 left-4 z-20 whitespace-nowrap text-white">Click on the terrain</span></div>');function Q(s){var o=q(),i=w(o);k(i,{children:(r,a)=>{V(r,{})},$$slots:{default:!0}}),g(2),$(o),u(s,o)}export{Q as default};
