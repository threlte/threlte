import"./disclose-version.DsnmJJEf.js";import"./legacy.Br8UvOZB.js";import{p as g,f as x,s as P,g as w,ac as S,a as y,c as T,b2 as $,r as F}from"./runtime.BL9P01mW.js";import{f as u,a as f}from"./template.EYVujp8Z.js";import{C as b}from"./Canvas._LWnFyMi.js";import{as as _,h as p,V as k}from"./observe.svelte.BQMZ34aI.js";import{i as C}from"./lifecycle.BbUQr8BC.js";import{D as M}from"./MathUtils.XNomTCTI.js";/* empty css                                                      */import"./raycast.MS06eQDW.js";import{O as z}from"./OrbitControls.qf-2NWAy.js";import"./index.U2DSG8bF.js";import{i as G}from"./index.CrdQeIwn.js";import{T as U}from"./tweened.CVbPbUd2.js";import{d as D}from"./index.IuXc8keW.js";import{S as j}from"./SimplexNoise.CP3rPkJS.js";/* empty css                                                   */import"./snippet.m4xcsRhA.js";import"./branches.CdUO47UV.js";import"./if.BZ7wExKp.js";import"./this.NOLcZ3Wg.js";import"./props.BTnslLGk.js";import"./store.B72CucCI.js";import"./index.CkzRFlLP.js";import"./Context.BtKSDNZg.js";import"./events.D1Ez1qEu.js";import"./create-subscriber.Bt_HpHMW.js";import"./svelte-component.CLo86B6M.js";import"./index-client.DgHoQvIf.js";import"./useThrelte.DAd9b-cX.js";import"./BufferGeometryUtils.aiTedIKA.js";import"./transitions.D-WpEI2R.js";import"./loop.BGGTUj09.js";import"./render.Dxd6ykE_.js";import"./injectPlugin.Cn2bUbiw.js";import"./useTask.svelte.WeDbujuS.js";import"./OrbitControls.BvYGN-9A.js";import"./useControlsContext.B24rk069.js";import"./utils.vK_o3JBb.js";const A=`// Credit: https://madebyevan.com/shaders/grid/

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

}`,I=`varying vec2 vUv;
varying vec3 vPosition;

void main() {
  vec4 modelPosition = modelMatrix * vec4(position, 1.0);

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;
  vUv = uv;
  vPosition = (modelMatrix * vec4(position, 1.0)).xyz;
}`;var L=u("<!> <!>",1);function O(s,t){g(t,!1);const i=30,r=new _(i,i,100,100),a=new j,n=r.getAttribute("position");for(let e=0;e<n.count;e+=1){const o=n.getX(e),m=n.getY(e);n.setZ(e,a.noise(o/5,m/5)*2+a.noise(o/40,m/40)*3)}r.computeVertexNormals(),G();const c=new k,l=new U(0,{easing:D});C();var v=L(),d=x(v);p.PerspectiveCamera(d,{makeDefault:!0,position:[-70,50,10],fov:15,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/shaders/interactiveShader/Scene.svelte",index:0},children:(e,o)=>{z(e,{"target.y":1.5,autoRotateSpeed:.2})},$$slots:{default:!0}});var h=P(d,2);{let e=S(()=>M*-90);p.Mesh(h,{get geometry(){return r},get"rotation.x"(){return w(e)},onclick:({point:o})=>{c.copy(o),l.set(0,{duration:0}).then(()=>{l.set(1,{duration:2e3})})},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/shaders/interactiveShader/Scene.svelte",index:1},children:(o,m)=>{p.ShaderMaterial(o,{get fragmentShader(){return A},get vertexShader(){return I},uniforms:{pulseTimer:{value:0},pulsePosition:{value:0}},get"uniforms.pulseTimer.value"(){return l.current},get"uniforms.pulsePosition.value"(){return c},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/shaders/interactiveShader/Scene.svelte",index:2}})},$$slots:{default:!0}})}f(s,v),y()}var V=u('<div class="svelte-y24kuv"><!> <span class="absolute top-4 left-4 z-20 whitespace-nowrap text-white">Click on the terrain</span></div>');function be(s){var t=V(),i=T(t);b(i,{children:(r,a)=>{O(r,{})},$$slots:{default:!0}}),$(2),F(t),f(s,t)}export{be as default};
