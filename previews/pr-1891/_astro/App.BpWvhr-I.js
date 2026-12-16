import{Ft as oe,Gn as ue,It as rr,X as G,Yt as At,Zt as Ht,bn as _t,c as de,d as nr,et as or,it as O,rn as V,tr as ar,x as L,yn as wt}from"./shared.D_978q6f.js";import"./disclose-version.BxeJT8TC.js";import"./legacy.BjH71FRg.js";import{B as Ns,F as D,H as hr,U as Ps,W as lr,X as Me,lt as me,n as Es,nt as dt,o as cr,p as As,r as ur,rt as ht,s as dr,tt as B,z as Cs}from"./client.Ds_bxQMP.js";import{An as Us,Bo as yt,C as mr,Di as fr,Et as pr,Hn as yr,Hr as ks,N as vr,Oo as pt,Ra as Le,So as gr,Un as xr,Ur as fe,Xn as Rs,Xr as Sr,Yn as Mr,Zr as _r,_ as Di,a as Kt,fi as wr,i as zr,l as k,lr as ae,m as br,mi as Tr,mt as Fs,pt as Or,s as Bs,si as Is,un as Ve}from"./lib.CMUpwUHF.js";import{c as Nr,l as Ls,vt as Pr}from"./bvh.svelte.CDIBPzJK.js";import{a as Er,g as Vs,i as Ar,o as Cr,r as _e,s as Ur}from"./lib.M-ZIcgvm.js";import{i as kr,p as Rr}from"./lib.CvLjx1-J.js";var Gi=ht("<!> <!>",1);function Fr(n,t){var e=dt(),i=L(e);D(i,()=>k.Group,(s,r)=>{r(s,{get position(){return t.position},get rotation(){return t.rotation},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Goal.svelte",index:0},children:(o,h)=>{var a=Gi(),l=L(a);D(l,()=>k.Group,(c,m)=>{m(c,{"position.y":.1,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Goal.svelte",index:1},children:(d,f)=>{Ar(d,{shape:"cuboid",args:[.4,.5,.4],sensor:!0,get onsensorenter(){return t.ongoal}})},$$slots:{default:!0}})});var u=G(l,2);_e(u,{children:(c,m)=>{var d=dt(),f=L(d);D(f,()=>k.Mesh,(p,v)=>{v(p,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Goal.svelte",index:2},children:(y,z)=>{var M=Gi(),g=L(M);D(g,()=>k.BoxGeometry,(w,S)=>{S(w,{args:[1,1,1],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Goal.svelte",index:3}})});var x=G(g,2);D(x,()=>k.MeshStandardMaterial,(w,S)=>{S(w,{color:"green",threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Goal.svelte",index:4}})}),B(y,M)},$$slots:{default:!0}})}),B(c,d)},$$slots:{default:!0}}),B(o,a)},$$slots:{default:!0}})}),B(n,e)}function Br(n,t){_t(t,!0);const e=Vs(),i=new yt,s=(r,o)=>(i.set(r.x,r.y,r.z),i.length()<o);Kt(()=>{s(t.rigidBody.angvel(),t.angularMax)&&s(t.rigidBody.linvel(),t.linearMax)&&t.onstatic()},{after:e.simulationTask}),wt()}var Ee=ht("<!> <!>",1),Ir=ht("<!> <!> <!>",1);function Lr(n,t){_t(t,!0);let e=V(()=>t.color??"red");const i=new Fs,s=new yt,r=new ks,o=new Us;Kt(()=>{const c=new yt(t.origin.x,t.origin.y,t.origin.z);t.length?s.set(t.impulse.x,t.impulse.y,t.impulse.z).normalize().multiplyScalar(t.length):s.set(t.impulse.x,t.impulse.y,t.impulse.z),t.multiplier&&s.multiplyScalar(t.multiplier);const m=c.clone().add(s),d=[];d.push(c),d.push(m),i.setFromPoints(d),!(!r||!o)&&(r.position.copy(c),o.position.copy(m),o.lookAt(c))},{after:t.afterTask??[]});var h=Ir(),a=L(h);D(a,()=>k.Line,(c,m)=>{m(c,{renderOrder:1,frustumCulled:!1,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:0},children:(d,f)=>{var p=Ee(),v=L(p);k(v,{get is(){return i},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:1}});var y=G(v,2);D(y,()=>k.LineBasicMaterial,(z,M)=>{M(z,{get color(){return O(e)},depthTest:!1,depthWrite:!1,get side(){return 2},transparent:!0,opacity:1,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:2}})}),B(d,p)},$$slots:{default:!0}})});var l=G(a,2);k(l,{get is(){return r},frustumCulled:!1,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:3},children:(c,m)=>{var d=Ee(),f=L(d);D(f,()=>k.SphereGeometry,(v,y)=>{y(v,{args:[.03],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:4}})});var p=G(f,2);D(p,()=>k.MeshBasicMaterial,(v,y)=>{y(v,{get color(){return O(e)},depthTest:!1,depthWrite:!1,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:5}})}),B(c,d)},$$slots:{default:!0}});var u=G(l,2);k(u,{get is(){return o},frustumCulled:!1,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:6},children:(c,m)=>{var d=dt(),f=L(d);D(f,()=>k.Mesh,(p,v)=>{v(p,{"rotation.x":-90*Math.PI/180,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:7},children:(y,z)=>{var M=Ee(),g=L(M);D(g,()=>k.ConeGeometry,(w,S)=>{S(w,{args:[.03,.1],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:8}})});var x=G(g,2);D(x,()=>k.MeshBasicMaterial,(w,S)=>{S(w,{get color(){return O(e)},depthTest:!1,depthWrite:!1,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Impulse.svelte",index:9}})}),B(y,M)},$$slots:{default:!0}})}),B(c,d)},$$slots:{default:!0}}),B(n,h),wt()}var Vr=(n,t)=>Math.random()*(t-n)+n,qi=ht("<!> <!>",1);function Jr(n,t){_t(t,!0);const e=Vs();let i=Ht(!1);const s=5,r=new yt(Vr(t.min,t.max),-.5,0),o=new yt,h=new yt,a=new yt,l=new fr,u=Kt(p=>{if(!t.rigidBody)return;const v=t.rigidBody.rotation();l.set(v.x,v.y,v.z,v.w);const y=t.rigidBody.translation();h.set(y.x,y.y,y.z),a.copy(r),a.applyQuaternion(l),h.add(a),o.set(0,s*p,0),o.applyQuaternion(l),O(i)&&t.active&&t.rigidBody.applyImpulseAtPoint(o,h,!0)},{before:e.simulationTask}),c=V(()=>O(i)&&t.active);var m=qi();me("keydown",de,p=>{p.key===t.key&&At(i,!0)}),me("keyup",de,p=>{p.key===t.key&&At(i,!1)});var d=L(m);D(d,()=>k.Group,(p,v)=>{v(p,{"position.y":-.5,get"position.x"(){return r.x},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Player.svelte",index:0},children:(y,z)=>{var M=qi(),g=L(M);kr(g,{"position.y":-.1,get text(){return t.key},renderOrder:1e3});var x=G(g,2);Me(x,()=>t.children??ue,()=>O(c)),B(y,M)},$$slots:{default:!0}})});var f=G(d,2);Ls(f,{id:"scene",children:(p,v)=>{{let y=V(()=>O(i)&&t.active?10:1);Lr(p,{get origin(){return h},get impulse(){return o},get afterTask(){return u.task},get multiplier(){return O(y)}})}},$$slots:{default:!0}}),B(n,m),wt()}var rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xi=1234567,bt=Math.PI/180,Js=180/Math.PI;function Dr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rt[n&255]+rt[n>>8&255]+rt[n>>16&255]+rt[n>>24&255]+"-"+rt[t&255]+rt[t>>8&255]+"-"+rt[t>>16&15|64]+rt[t>>24&255]+"-"+rt[e&63|128]+rt[e>>8&255]+"-"+rt[e>>16&255]+rt[e>>24&255]+rt[i&255]+rt[i>>8&255]+rt[i>>16&255]+rt[i>>24&255]).toLowerCase()}function St(n,t,e){return Math.max(t,Math.min(e,n))}function Ds(n,t){return(n%t+t)%t}function Gr(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function qr(n,t,e){return n!==t?(e-n)/(t-n):0}function Gs(n,t,e){return(1-e)*n+e*t}function Xr(n,t,e,i){return Gs(n,t,1-Math.exp(-e*i))}function Hr(n,t=1){return t-Math.abs(Ds(n,t*2)-t)}function Yr(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $r(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Wr(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Zr(n,t){return n+Math.random()*(t-n)}function Qr(n){return n*(.5-Math.random())}function Kr(n){n!==void 0&&(Xi=n);let t=Xi+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jr(n){return n*bt}function tn(n){return n*Js}function en(n){return(n&n-1)===0&&n!==0}function sn(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rn(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function nn(n,t,e,i,s){const r=Math.cos,o=Math.sin,h=r(e/2),a=o(e/2),l=r((t+i)/2),u=o((t+i)/2),c=r((t-i)/2),m=o((t-i)/2),d=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(h*u,a*c,a*m,h*l);break;case"YZY":n.set(a*m,h*u,a*c,h*l);break;case"ZXZ":n.set(a*c,a*m,h*u,h*l);break;case"XZX":n.set(h*u,a*f,a*d,h*l);break;case"YXY":n.set(a*d,h*u,a*f,h*l);break;case"ZYZ":n.set(a*f,a*d,h*u,h*l);break;default:console.warn("../math.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ut={DEG2RAD:bt,RAD2DEG:Js,generateUUID:Dr,clamp:St,euclideanModulo:Ds,mapLinear:Gr,inverseLerp:qr,lerp:Gs,damp:Xr,pingpong:Hr,smoothstep:Yr,smootherstep:$r,randInt:Wr,randFloat:Zr,randFloatSpread:Qr,seededRandom:Kr,degToRad:jr,radToDeg:tn,isPowerOfTwo:en,ceilPowerOfTwo:sn,floorPowerOfTwo:rn,setQuaternionFromProperEuler:nn,normalize:an,denormalize:on},H=class qs{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,h){let a=i[s+0],l=i[s+1],u=i[s+2],c=i[s+3];const m=r[o+0],d=r[o+1],f=r[o+2],p=r[o+3];if(h===0){t[e+0]=a,t[e+1]=l,t[e+2]=u,t[e+3]=c;return}if(h===1){t[e+0]=m,t[e+1]=d,t[e+2]=f,t[e+3]=p;return}if(c!==p||a!==m||l!==d||u!==f){let v=1-h;const y=a*m+l*d+u*f+c*p,z=y>=0?1:-1,M=1-y*y;if(M>Number.EPSILON){const x=Math.sqrt(M),w=Math.atan2(x,y*z);v=Math.sin(v*w)/x,h=Math.sin(h*w)/x}const g=h*z;if(a=a*v+m*g,l=l*v+d*g,u=u*v+f*g,c=c*v+p*g,v===1-h){const x=1/Math.sqrt(a*a+l*l+u*u+c*c);a*=x,l*=x,u*=x,c*=x}}t[e]=a,t[e+1]=l,t[e+2]=u,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,s,r,o){const h=i[s],a=i[s+1],l=i[s+2],u=i[s+3],c=r[o],m=r[o+1],d=r[o+2],f=r[o+3];return t[e]=h*f+u*c+a*d-l*m,t[e+1]=a*f+u*m+l*c-h*d,t[e+2]=l*f+u*d+h*m-a*c,t[e+3]=u*f-h*c-a*m-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new qs(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,h=Math.cos,a=Math.sin,l=h(i/2),u=h(s/2),c=h(r/2),m=a(i/2),d=a(s/2),f=a(r/2);switch(o){case"XYZ":this._x=m*u*c+l*d*f,this._y=l*d*c-m*u*f,this._z=l*u*f+m*d*c,this._w=l*u*c-m*d*f;break;case"YXZ":this._x=m*u*c+l*d*f,this._y=l*d*c-m*u*f,this._z=l*u*f-m*d*c,this._w=l*u*c+m*d*f;break;case"ZXY":this._x=m*u*c-l*d*f,this._y=l*d*c+m*u*f,this._z=l*u*f+m*d*c,this._w=l*u*c-m*d*f;break;case"ZYX":this._x=m*u*c-l*d*f,this._y=l*d*c+m*u*f,this._z=l*u*f-m*d*c,this._w=l*u*c+m*d*f;break;case"YZX":this._x=m*u*c+l*d*f,this._y=l*d*c+m*u*f,this._z=l*u*f-m*d*c,this._w=l*u*c-m*d*f;break;case"XZY":this._x=m*u*c-l*d*f,this._y=l*d*c-m*u*f,this._z=l*u*f+m*d*c,this._w=l*u*c+m*d*f;break;default:console.warn("../math.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],h=e[5],a=e[9],l=e[2],u=e[6],c=e[10],m=i+h+c;if(m>0){const d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(u-a)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>h&&i>c){const d=2*Math.sqrt(1+i-h-c);this._w=(u-a)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(h>c){const d=2*Math.sqrt(1+h-i-c);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(a+u)/d}else{const d=2*Math.sqrt(1+c-i-h);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(a+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(St(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,h=e._x,a=e._y,l=e._z,u=e._w;return this._x=i*u+o*h+s*l-r*a,this._y=s*u+o*a+r*h-i*l,this._z=r*u+o*l+i*a-s*h,this._w=o*u-i*h-s*a-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let h=o*t._w+i*t._x+s*t._y+r*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const a=1-h*h;if(a<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(a),u=Math.atan2(l,h),c=Math.sin((1-e)*u)/l,m=Math.sin(e*u)/l;return this._w=o*c+this._w*m,this._x=i*c+this._x*m,this._y=s*c+this._y*m,this._z=r*c+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class Je{constructor(t=0,e=0,i=0){this.isVector3=!0,Je.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new Je(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hi.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hi.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,h=t.z,a=t.w,l=2*(o*s-h*i),u=2*(h*e-r*s),c=2*(r*i-o*e);return this.x=e+a*l+o*c-h*u,this.y=i+a*u+h*l-r*c,this.z=s+a*c+r*u-o*l,this}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,h=e.y,a=e.z;return this.x=s*a-r*h,this.y=r*o-i*a,this.z=i*h-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ae.copy(this).projectOnVector(t),this.sub(Ae)}reflect(t){return this.sub(Ae.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(St(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}abs(){return this.x=Math.abs(this.x),this.y=Math.abs(this.y),this.z=Math.abs(this.z),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ae=new _,Hi=new H,Yi=2e3;var Li=class De{constructor(t,e,i,s,r,o,h,a,l,u,c,m,d,f,p,v){this.isMatrix4=!0,De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,h,a,l,u,c,m,d,f,p,v)}extractPosition(t){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(t)}multiplyToArray(t,e,i){return console.error("THREE.Matrix4: .multiplyToArray() has been removed."),this}setRotationFromQuaternion(t){return this.makeRotationFromQuaternion(t)}set(t,e,i,s,r,o,h,a,l,u,c,m,d,f,p,v){const y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=s,y[1]=r,y[5]=o,y[9]=h,y[13]=a,y[2]=l,y[6]=u,y[10]=c,y[14]=m,y[3]=d,y[7]=f,y[11]=p,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Pt.setFromMatrixColumn(t,0).length(),r=1/Pt.setFromMatrixColumn(t,1).length(),o=1/Pt.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),h=Math.sin(i),a=Math.cos(s),l=Math.sin(s),u=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){const m=o*u,d=o*c,f=h*u,p=h*c;e[0]=a*u,e[4]=-a*c,e[8]=l,e[1]=d+f*l,e[5]=m-p*l,e[9]=-h*a,e[2]=p-m*l,e[6]=f+d*l,e[10]=o*a}else if(t.order==="YXZ"){const m=a*u,d=a*c,f=l*u,p=l*c;e[0]=m+p*h,e[4]=f*h-d,e[8]=o*l,e[1]=o*c,e[5]=o*u,e[9]=-h,e[2]=d*h-f,e[6]=p+m*h,e[10]=o*a}else if(t.order==="ZXY"){const m=a*u,d=a*c,f=l*u,p=l*c;e[0]=m-p*h,e[4]=-o*c,e[8]=f+d*h,e[1]=d+f*h,e[5]=o*u,e[9]=p-m*h,e[2]=-o*l,e[6]=h,e[10]=o*a}else if(t.order==="ZYX"){const m=o*u,d=o*c,f=h*u,p=h*c;e[0]=a*u,e[4]=f*l-d,e[8]=m*l+p,e[1]=a*c,e[5]=p*l+m,e[9]=d*l-f,e[2]=-l,e[6]=h*a,e[10]=o*a}else if(t.order==="YZX"){const m=o*a,d=o*l,f=h*a,p=h*l;e[0]=a*u,e[4]=p-m*c,e[8]=f*c+d,e[1]=c,e[5]=o*u,e[9]=-h*u,e[2]=-l*u,e[6]=d*c+f,e[10]=m-p*c}else if(t.order==="XZY"){const m=o*a,d=o*l,f=h*a,p=h*l;e[0]=a*u,e[4]=-c,e[8]=l*u,e[1]=m*c+p,e[5]=o*u,e[9]=d*c-f,e[2]=f*c-d,e[6]=h*u,e[10]=p*c+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hn,t,ln)}lookAt(t,e,i){const s=this.elements;return lt.subVectors(t,e),lt.lengthSq()===0&&(lt.z=1),lt.normalize(),zt.crossVectors(i,lt),zt.lengthSq()===0&&(Math.abs(i.z)===1?lt.x+=1e-4:lt.z+=1e-4,lt.normalize(),zt.crossVectors(i,lt)),zt.normalize(),te.crossVectors(lt,zt),s[0]=zt.x,s[4]=te.x,s[8]=lt.x,s[1]=zt.y,s[5]=te.y,s[9]=lt.y,s[2]=zt.z,s[6]=te.z,s[10]=lt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],h=i[4],a=i[8],l=i[12],u=i[1],c=i[5],m=i[9],d=i[13],f=i[2],p=i[6],v=i[10],y=i[14],z=i[3],M=i[7],g=i[11],x=i[15],w=s[0],S=s[4],P=s[8],C=s[12],E=s[1],R=s[5],Y=s[9],A=s[13],T=s[2],I=s[6],J=s[10],$=s[14],N=s[3],W=s[7],Q=s[11],K=s[15];return r[0]=o*w+h*E+a*T+l*N,r[4]=o*S+h*R+a*I+l*W,r[8]=o*P+h*Y+a*J+l*Q,r[12]=o*C+h*A+a*$+l*K,r[1]=u*w+c*E+m*T+d*N,r[5]=u*S+c*R+m*I+d*W,r[9]=u*P+c*Y+m*J+d*Q,r[13]=u*C+c*A+m*$+d*K,r[2]=f*w+p*E+v*T+y*N,r[6]=f*S+p*R+v*I+y*W,r[10]=f*P+p*Y+v*J+y*Q,r[14]=f*C+p*A+v*$+y*K,r[3]=z*w+M*E+g*T+x*N,r[7]=z*S+M*R+g*I+x*W,r[11]=z*P+M*Y+g*J+x*Q,r[15]=z*C+M*A+g*$+x*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],h=t[5],a=t[9],l=t[13],u=t[2],c=t[6],m=t[10],d=t[14],f=t[3],p=t[7],v=t[11],y=t[15];return f*(+r*a*c-s*l*c-r*h*m+i*l*m+s*h*d-i*a*d)+p*(+e*a*d-e*l*m+r*o*m-s*o*d+s*l*u-r*a*u)+v*(+e*l*c-e*h*d-r*o*c+i*o*d+r*h*u-i*l*u)+y*(-s*h*u-e*a*c+e*h*m+s*o*c-i*o*m+i*a*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],h=t[5],a=t[6],l=t[7],u=t[8],c=t[9],m=t[10],d=t[11],f=t[12],p=t[13],v=t[14],y=t[15],z=c*v*l-p*m*l+p*a*d-h*v*d-c*a*y+h*m*y,M=f*m*l-u*v*l-f*a*d+o*v*d+u*a*y-o*m*y,g=u*p*l-f*c*l+f*h*d-o*p*d-u*h*y+o*c*y,x=f*c*a-u*p*a-f*h*m+o*p*m+u*h*v-o*c*v,w=e*z+i*M+s*g+r*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/w;return t[0]=z*S,t[1]=(p*m*r-c*v*r-p*s*d+i*v*d+c*s*y-i*m*y)*S,t[2]=(h*v*r-p*a*r+p*s*l-i*v*l-h*s*y+i*a*y)*S,t[3]=(c*a*r-h*m*r-c*s*l+i*m*l+h*s*d-i*a*d)*S,t[4]=M*S,t[5]=(u*v*r-f*m*r+f*s*d-e*v*d-u*s*y+e*m*y)*S,t[6]=(f*a*r-o*v*r-f*s*l+e*v*l+o*s*y-e*a*y)*S,t[7]=(o*m*r-u*a*r+u*s*l-e*m*l-o*s*d+e*a*d)*S,t[8]=g*S,t[9]=(f*c*r-u*p*r-f*i*d+e*p*d+u*i*y-e*c*y)*S,t[10]=(o*p*r-f*h*r+f*i*l-e*p*l-o*i*y+e*h*y)*S,t[11]=(u*h*r-o*c*r-u*i*l+e*c*l+o*i*d-e*h*d)*S,t[12]=x*S,t[13]=(u*p*s-f*c*s+f*i*m-e*p*m-u*i*v+e*c*v)*S,t[14]=(f*h*s-o*p*s-f*i*a+e*p*a+o*i*v-e*h*v)*S,t[15]=(o*c*s-u*h*s+u*i*a-e*c*a-o*i*m+e*h*m)*S,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,h=t.y,a=t.z,l=r*o,u=r*h;return this.set(l*o+i,l*h-s*a,l*a+s*h,0,l*h+s*a,u*h+i,u*a-s*o,0,l*a-s*h,u*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,h=e._z,a=e._w,l=r+r,u=o+o,c=h+h,m=r*l,d=r*u,f=r*c,p=o*u,v=o*c,y=h*c,z=a*l,M=a*u,g=a*c,x=i.x,w=i.y,S=i.z;return s[0]=(1-(p+y))*x,s[1]=(d+g)*x,s[2]=(f-M)*x,s[3]=0,s[4]=(d-g)*w,s[5]=(1-(m+y))*w,s[6]=(v+z)*w,s[7]=0,s[8]=(f+M)*S,s[9]=(v-z)*S,s[10]=(1-(m+p))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Pt.set(s[0],s[1],s[2]).length();const o=Pt.set(s[4],s[5],s[6]).length(),h=Pt.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ft.copy(this);const a=1/r,l=1/o,u=1/h;return ft.elements[0]*=a,ft.elements[1]*=a,ft.elements[2]*=a,ft.elements[4]*=l,ft.elements[5]*=l,ft.elements[6]*=l,ft.elements[8]*=u,ft.elements[9]*=u,ft.elements[10]*=u,e.setFromRotationMatrix(ft),i.x=r,i.y=o,i.z=h,this}makePerspective(t,e,i,s,r,o,h=Yi){const a=this.elements,l=2*r/(e-t),u=2*r/(i-s),c=(e+t)/(e-t),m=(i+s)/(i-s);let d,f;if(h===2e3)d=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(h===2001)d=-o/(o-r),f=-o*r/(o-r);else throw new Error("Matrix4.makePerspective(): Invalid coordinate system: "+h);return a[0]=l,a[4]=0,a[8]=c,a[12]=0,a[1]=0,a[5]=u,a[9]=m,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=f,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,i,s,r,o,h=Yi){const a=this.elements,l=1/(e-t),u=1/(i-s),c=1/(o-r),m=(e+t)*l,d=(i+s)*u;let f,p;if(h===2e3)f=(o+r)*c,p=-2*c;else if(h===2001)f=r*c,p=-1*c;else throw new Error("../math.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-m,a[1]=0,a[5]=2*u,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=p,a[14]=-f,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Pt=new _,ft=new Li,hn=new _(0,0,0),ln=new _(1,1,1),zt=new _,te=new _,lt=new _,$i=new Li,Wi=new H,Xs=class Ge{constructor(t=0,e=0,i=0,s=Ge.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new Ge(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],h=s[8],a=s[1],l=s[5],u=s[9],c=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(h,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(h,d));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(h,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("../math.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return $i.makeRotationFromQuaternion(t),this.setFromRotationMatrix($i,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wi.setFromEuler(this),this.setFromQuaternion(Wi,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(t){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xs.DEFAULT_ORDER="XYZ";var Ct=class Hs{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new Hs(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(St(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ct.isVector2=!0;var mt=class qe{constructor(t=0,e=0,i=0,s=1){qe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new qe(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const a=t.elements,l=a[0],u=a[4],c=a[8],m=a[1],d=a[5],f=a[9],p=a[2],v=a[6],y=a[10];if(Math.abs(u-m)<.01&&Math.abs(c-p)<.01&&Math.abs(f-v)<.01){if(Math.abs(u+m)<.1&&Math.abs(c+p)<.1&&Math.abs(f+v)<.1&&Math.abs(l+d+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,g=(d+1)/2,x=(y+1)/2,w=(u+m)/4,S=(c+p)/4,P=(f+v)/4;return M>g&&M>x?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=S/i):g>x?g<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),i=w/s,r=P/s):x<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),i=S/r,s=P/r),this.set(i,s,r,e),this}let z=Math.sqrt((v-f)*(v-f)+(c-p)*(c-p)+(m-u)*(m-u));return Math.abs(z)<.001&&(z=1),this.x=(v-f)/z,this.y=(c-p)/z,this.z=(m-u)/z,this.w=Math.acos((l+d+y-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tt=class Xe{constructor(t,e,i,s,r,o,h,a,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,h,a,l)}set(t,e,i,s,r,o,h,a,l){const u=this.elements;return u[0]=t,u[1]=s,u[2]=h,u[3]=e,u[4]=r,u[5]=a,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],h=i[3],a=i[6],l=i[1],u=i[4],c=i[7],m=i[2],d=i[5],f=i[8],p=s[0],v=s[3],y=s[6],z=s[1],M=s[4],g=s[7],x=s[2],w=s[5],S=s[8];return r[0]=o*p+h*z+a*x,r[3]=o*v+h*M+a*w,r[6]=o*y+h*g+a*S,r[1]=l*p+u*z+c*x,r[4]=l*v+u*M+c*w,r[7]=l*y+u*g+c*S,r[2]=m*p+d*z+f*x,r[5]=m*v+d*M+f*w,r[8]=m*y+d*g+f*S,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],h=t[5],a=t[6],l=t[7],u=t[8];return e*o*u-e*h*l-i*r*u+i*h*a+s*r*l-s*o*a}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],h=t[5],a=t[6],l=t[7],u=t[8],c=u*o-h*l,m=h*a-u*r,d=l*r-o*a,f=e*c+i*m+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/f;return t[0]=c*p,t[1]=(s*l-u*i)*p,t[2]=(h*i-s*o)*p,t[3]=m*p,t[4]=(u*e-s*a)*p,t[5]=(s*r-h*e)*p,t[6]=d*p,t[7]=(i*a-l*e)*p,t[8]=(o*e-i*r)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,h){const a=Math.cos(r),l=Math.sin(r);return this.set(i*a,i*l,-i*(a*o+l*h)+o+t,-s*l,s*a,-s*(-l*o+a*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(Ce.makeScale(t,e)),this}rotate(t){return this.premultiply(Ce.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ce.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new Xe().fromArray(this.elements)}},Ce=new Tt,at;(function(n){n[n.Random=0]="Random",n[n.Loop=1]="Loop",n[n.PingPong=2]="PingPong",n[n.Burst=3]="Burst"})(at||(at={}));function jt(n,t,e,i){let s;switch(at.Random===n?t=Math.random():at.Burst===n&&i.isBursting&&(t=i.burstParticleIndex/i.burstParticleCount),e>0?s=Math.floor(t/e)*e:s=t,n){case at.Loop:s=s%1;break;case at.PingPong:s=Math.abs(s%2-1)}return s}var Yt=class Xt{constructor(t,e,i,s){this.p=[t,e,i,s]}genValue(t){const e=t*t,i=t*t*t,s=1-t,r=s*s,o=r*s;return this.p[0]*o+this.p[1]*r*t*3+this.p[2]*s*e*3+this.p[3]*i}derivativeCoefficients(t){const e=[];for(let i=t,s=i.length-1;s>0;s--){const r=[];for(let o=0;o<s;o++){const h=s*(i[o+1]-i[o]);r.push(h)}e.push(r),i=r}return e}getSlope(t){const e=this.derivativeCoefficients(this.p)[0],i=1-t,s=i*i,r=i*t*2,o=t*t;return s*e[0]+r*e[1]+o*e[2]}controlCurve(t,e){this.p[1]=t/3+this.p[0],this.p[2]=this.p[3]-e/3}hull(t){let e=this.p,i=[],s,r=0,o=0,h=0;const a=[];for(a[r++]=e[0],a[r++]=e[1],a[r++]=e[2],a[r++]=e[3];e.length>1;){for(i=[],o=0,h=e.length-1;o<h;o++)s=t*e[o]+(1-t)*e[o+1],a[r++]=s,i.push(s);e=i}return a}split(t){const e=this.hull(t);return{left:new Xt(e[0],e[4],e[7],e[9]),right:new Xt(e[9],e[8],e[6],e[3]),span:e}}clone(){return new Xt(this.p[0],this.p[1],this.p[2],this.p[3])}toJSON(){return{p0:this.p[0],p1:this.p[1],p2:this.p[2],p3:this.p[3]}}static fromJSON(t){return new Xt(t.p0,t.p1,t.p2,t.p3)}},$t=n=>({r:n.x,g:n.y,b:n.z,a:n.w}),Wt=n=>new mt(n.r,n.g,n.b,n.a),cn=(n,t)=>{switch(t){case"Vector3":return new _(n.x,n.y,n.z);case"Vector4":return new mt(n.x,n.y,n.z,n.w);case"Color":return new _(n.r,n.g,n.b);case"Number":return n;default:return n}},un=(n,t)=>{switch(t){case"Vector3":return{x:n.x,y:n.y,z:n.z};case"Vector4":return{x:n.x,y:n.y,z:n.z,w:n.w};case"Color":return{r:n.x,g:n.y,b:n.z};case"Number":return n;default:return n}},dn=class He{constructor(t,e){this.a=t,this.b=e,this.type="value"}startGen(t){}genColor(t,e){const i=Math.random();return e.copy(this.a).lerp(this.b,i)}toJSON(){return{type:"RandomColor",a:$t(this.a),b:$t(this.b)}}static fromJSON(t){return new He(Wt(t.a),Wt(t.b))}clone(){return new He(this.a.clone(),this.b.clone())}},Ye=class $e{constructor(t,e){this.a=t,this.b=e,this.indexCount=-1,this.type="value"}startGen(t){this.indexCount=t.length,t.push(Math.random())}genColor(t,e){return this.indexCount===-1&&this.startGen(t),e.copy(this.a).lerp(this.b,t[this.indexCount])}toJSON(){return{type:"ColorRange",a:$t(this.a),b:$t(this.b)}}static fromJSON(t){return new $e(Wt(t.a),Wt(t.b))}clone(){return new $e(this.a.clone(),this.b.clone())}},ee=class he{constructor(t,e){this.subType=e,this.type="function",this.keys=t}findKey(t){let e=0,i=0,s=this.keys.length-1;for(;i+1<s;)if(e=Math.floor((i+s)/2),t<this.getStartX(e))s=e-1;else if(t>this.getEndX(e))i=e+1;else return e;for(let r=i;r<=s;r++)if(t>=this.getStartX(r)&&t<=this.getEndX(r))return r;return-1}getStartX(t){return this.keys[t][1]}getEndX(t){return t+1<this.keys.length?this.keys[t+1][1]:1}genValue(t,e){const i=this.findKey(e);return this.subType==="Number"?i===-1?this.keys[0][0]:i+1>=this.keys.length?this.keys[this.keys.length-1][0]:(this.keys[i+1][0]-this.keys[i][0])*((e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))+this.keys[i][0]:i===-1?t.copy(this.keys[0][0]):i+1>=this.keys.length?t.copy(this.keys[this.keys.length-1][0]):t.copy(this.keys[i][0]).lerp(this.keys[i+1][0],(e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toJSON(){return this.keys[0][0].constructor.name,{type:"CLinearFunction",subType:this.subType,keys:this.keys.map(([t,e])=>({value:un(t,this.subType),pos:e}))}}static fromJSON(t){return new he(t.keys.map(e=>[cn(e.value,t.subType),e.pos]),t.subType)}clone(){return this.subType==="Number"?new he(this.keys.map(([t,e])=>[t,e]),this.subType):new he(this.keys.map(([t,e])=>[t.clone(),e]),this.subType)}},ie=new _,Zt=class le{constructor(t=[[new _(0,0,0),0],[new _(1,1,1),0]],e=[[1,0],[1,1]]){this.type="function",this.color=new ee(t,"Color"),this.alpha=new ee(e,"Number")}genColor(t,e,i){return this.color.genValue(ie,i),e.set(ie.x,ie.y,ie.z,this.alpha.genValue(1,i))}toJSON(){return{type:"Gradient",color:this.color.toJSON(),alpha:this.alpha.toJSON()}}static fromJSON(t){if(t.functions){const e=t.functions.map(i=>[Ye.fromJSON(i.function).a,i.start]);return t.functions.length>0&&e.push([Ye.fromJSON(t.functions[t.functions.length-1].function).b,1]),new le(e.map(i=>[new _(i[0].x,i[0].y,i[0].z),i[1]]),e.map(i=>[i[0].w,i[1]]))}else{const e=new le;return e.alpha=ee.fromJSON(t.alpha),e.color=ee.fromJSON(t.color),e}}clone(){const t=new le;return t.alpha=this.alpha.clone(),t.color=this.color.clone(),t}startGen(t){}},Ue=new mt,mn=class We{constructor(t,e){this.indexCount=0,this.type="function",this.gradient1=t,this.gradient2=e}startGen(t){this.indexCount=t.length,t.push(Math.random())}genColor(t,e,i){return this.gradient1.genColor(t,e,i),this.gradient2.genColor(t,Ue,i),t&&t[this.indexCount]!==void 0?e.lerp(Ue,t[this.indexCount]):e.lerp(Ue,Math.random()),e}toJSON(){return{type:"RandomColorBetweenGradient",gradient1:this.gradient1.toJSON(),gradient2:this.gradient2.toJSON()}}static fromJSON(t){return new We(Zt.fromJSON(t.gradient1),Zt.fromJSON(t.gradient2))}clone(){return new We(this.gradient1.clone(),this.gradient2.clone())}},Qt=class Ze{constructor(t){this.color=t,this.type="value"}startGen(t){}genColor(t,e){return e.copy(this.color)}toJSON(){return{type:"ConstantColor",color:$t(this.color)}}static fromJSON(t){return new Ze(Wt(t.color))}clone(){return new Ze(this.color.clone())}};function Vi(n){switch(n.type){case"ConstantColor":return Qt.fromJSON(n);case"ColorRange":return Ye.fromJSON(n);case"RandomColor":return dn.fromJSON(n);case"Gradient":return Zt.fromJSON(n);case"RandomColorBetweenGradient":return mn.fromJSON(n);default:return new Qt(new mt(1,1,1,1))}}var F=class Qe{constructor(t){this.value=t,this.type="value"}startGen(t){}genValue(t){return this.value}toJSON(){return{type:"ConstantValue",value:this.value}}static fromJSON(t){return new Qe(t.value)}clone(){return new Qe(this.value)}},Mt=class Ke{constructor(t,e){this.a=t,this.b=e,this.indexCount=-1,this.type="value"}startGen(t){this.indexCount=t.length,t.push(Math.random())}genValue(t){return this.indexCount===-1&&this.startGen(t),Ut.lerp(this.a,this.b,t[this.indexCount])}toJSON(){return{type:"IntervalValue",a:this.a,b:this.b}}static fromJSON(t){return new Ke(t.a,t.b)}clone(){return new Ke(this.a,this.b)}},fn=class{constructor(){this.functions=new Array}findFunction(n){let t=0,e=0,i=this.functions.length-1;for(;e+1<i;)if(t=Math.floor((e+i)/2),n<this.getStartX(t))i=t-1;else if(n>this.getEndX(t))e=t+1;else return t;for(let s=e;s<=i;s++)if(n>=this.functions[s][1]&&n<=this.getEndX(s))return s;return-1}getStartX(n){return this.functions[n][1]}setStartX(n,t){n>0&&(this.functions[n][1]=t)}getEndX(n){return n+1<this.functions.length?this.functions[n+1][1]:1}setEndX(n,t){n+1<this.functions.length&&(this.functions[n+1][1]=t)}insertFunction(n,t){const e=this.findFunction(n);this.functions.splice(e+1,0,[t,n])}removeFunction(n){return this.functions.splice(n,1)[0][0]}getFunction(n){return this.functions[n][0]}setFunction(n,t){this.functions[n][0]=t}get numOfFunctions(){return this.functions.length}},pe=class je extends fn{constructor(t=[[new Yt(0,1/3,1/3*2,1),0]]){super(),this.type="function",this.functions=t}genValue(t,e=0){const i=this.findFunction(e);return i===-1?0:this.functions[i][0].genValue((e-this.getStartX(i))/(this.getEndX(i)-this.getStartX(i)))}toSVG(t,e){if(e<1)return"";let i=["M",0,this.functions[0][0].p[0]].join(" ");for(let s=1/e;s<=1;s+=1/e)i=[i,"L",s*t,this.genValue(void 0,s)].join(" ");return i}toJSON(){return{type:"PiecewiseBezier",functions:this.functions.map(([t,e])=>({function:t.toJSON(),start:e}))}}static fromJSON(t){return new je(t.functions.map(e=>[Yt.fromJSON(e.function),e.start]))}clone(){return new je(this.functions.map(([t,e])=>[t.clone(),e]))}startGen(t){}};function U(n){switch(n.type){case"ConstantValue":return F.fromJSON(n);case"IntervalValue":return Mt.fromJSON(n);case"PiecewiseBezier":return pe.fromJSON(n);default:return new F(0)}}var Zi=class ti{constructor(){this.indexCount=0,this.type="rotation"}startGen(t){this.indexCount=t.length,t.push(new H);let e,i,s,r,o,h;do e=Math.random()*2-1,i=Math.random()*2-1,s=e*e+i*i;while(s>1);do r=Math.random()*2-1,o=Math.random()*2-1,h=r*r+o*o;while(h>1);const a=Math.sqrt((1-s)/h);t[this.indexCount].set(e,i,a*r,a*o)}genValue(t,e,i,s){return this.indexCount===-1&&this.startGen(t),e.copy(t[this.indexCount]),e}toJSON(){return{type:"RandomQuat"}}static fromJSON(t){return new ti}clone(){return new ti}},Ys=class ei{constructor(t,e){this.axis=t,this.angle=e,this.type="rotation"}startGen(t){this.angle.startGen(t)}genValue(t,e,i,s){return e.setFromAxisAngle(this.axis,this.angle.genValue(t,s)*i)}toJSON(){return{type:"AxisAngle",axis:{x:this.axis.x,y:this.axis.y,z:this.axis.z},angle:this.angle.toJSON()}}static fromJSON(t){return new ei(new _(t.axis.x,t.axis.y,t.axis.z),U(t.angle))}clone(){return new ei(this.axis.clone(),this.angle.clone())}},pn=class ii{constructor(t,e,i,s){this.angleX=t,this.angleY=e,this.angleZ=i,this.type="rotation",this.eular=new Xs(0,0,0,s)}startGen(t){this.angleX.startGen(t),this.angleY.startGen(t),this.angleZ.startGen(t)}genValue(t,e,i,s){return this.eular.set(this.angleX.genValue(t,s)*i,this.angleY.genValue(t,s)*i,this.angleZ.genValue(t,s)*i),e.setFromEuler(this.eular)}toJSON(){return{type:"Euler",angleX:this.angleX.toJSON(),angleY:this.angleY.toJSON(),angleZ:this.angleZ.toJSON(),eulerOrder:this.eular.order}}static fromJSON(t){return new ii(U(t.angleX),U(t.angleY),U(t.angleZ),t.eulerOrder)}clone(){return new ii(this.angleX,this.angleY,this.angleZ,this.eular.order)}};function $s(n){switch(n.type){case"AxisAngle":return Ys.fromJSON(n);case"Euler":return pn.fromJSON(n);case"RandomQuat":return Zi.fromJSON(n);default:return new Zi}}var ye=class si{constructor(t,e,i){this.x=t,this.y=e,this.z=i,this.type="vec3function"}startGen(t){this.x.startGen(t),this.y.startGen(t),this.z.startGen(t)}genValue(t,e,i){return e.set(this.x.genValue(t,i),this.y.genValue(t,i),this.z.genValue(t,i))}toJSON(){return{type:"Vector3Function",x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(t){return new si(U(t.x),U(t.y),U(t.z))}clone(){return new si(this.x,this.y,this.z)}};function yn(n){return n.type==="Vector3Function"?ye.fromJSON(n):new ye(new F(0),new F(0),new F(0))}function ve(n){switch(n.type){case"ConstantValue":case"IntervalValue":case"PiecewiseBezier":return U(n);case"AxisAngle":case"RandomQuat":case"Euler":return $s(n);case"Vector3Function":return yn(n);default:return new F(0)}}var ge=class ri{constructor(t={}){var e,i,s,r,o,h,a;this.type="cone",this.currentValue=0,this.radius=(e=t.radius)!==null&&e!==void 0?e:10,this.arc=(i=t.arc)!==null&&i!==void 0?i:2*Math.PI,this.thickness=(s=t.thickness)!==null&&s!==void 0?s:1,this.angle=(r=t.angle)!==null&&r!==void 0?r:Math.PI/6,this.mode=(o=t.mode)!==null&&o!==void 0?o:at.Random,this.spread=(h=t.spread)!==null&&h!==void 0?h:0,this.speed=(a=t.speed)!==null&&a!==void 0?a:new F(1),this.memory=[]}update(t,e){at.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=jt(this.mode,this.currentValue,this.spread,e),s=Ut.lerp(1-this.thickness,1,Math.random()),r=i*this.arc,o=Math.sqrt(s),h=Math.sin(r),a=Math.cos(r);t.position.x=o*a,t.position.y=o*h,t.position.z=0;const l=this.angle*o;t.velocity.set(0,0,Math.cos(l)).addScaledVector(t.position,Math.sin(l)).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius)}toJSON(){return{type:"cone",radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new ri({radius:t.radius,arc:t.arc,thickness:t.thickness,angle:t.angle,mode:t.mode,speed:t.speed?U(t.speed):void 0,spread:t.spread})}clone(){return new ri({radius:this.radius,arc:this.arc,thickness:this.thickness,angle:this.angle,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},Qi=class ni{constructor(t={}){var e,i,s,r,o,h;this.type="circle",this.currentValue=0,this.radius=(e=t.radius)!==null&&e!==void 0?e:10,this.arc=(i=t.arc)!==null&&i!==void 0?i:2*Math.PI,this.thickness=(s=t.thickness)!==null&&s!==void 0?s:1,this.mode=(r=t.mode)!==null&&r!==void 0?r:at.Random,this.spread=(o=t.spread)!==null&&o!==void 0?o:0,this.speed=(h=t.speed)!==null&&h!==void 0?h:new F(1),this.memory=[]}update(t,e){this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e}initialize(t,e){const i=jt(this.mode,this.currentValue,this.spread,e),s=Ut.lerp(1-this.thickness,1,Math.random()),r=i*this.arc;t.position.x=Math.cos(r),t.position.y=Math.sin(r),t.position.z=0,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*s)}toJSON(){return{type:"circle",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new ni({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?U(t.speed):void 0,spread:t.spread})}clone(){return new ni({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},Ki=class oi{constructor(t={}){var e,i,s,r,o,h,a;this.type="donut",this.currentValue=0,this.radius=(e=t.radius)!==null&&e!==void 0?e:10,this.arc=(i=t.arc)!==null&&i!==void 0?i:2*Math.PI,this.thickness=(s=t.thickness)!==null&&s!==void 0?s:1,this.donutRadius=(r=t.donutRadius)!==null&&r!==void 0?r:this.radius*.2,this.mode=(o=t.mode)!==null&&o!==void 0?o:at.Random,this.spread=(h=t.spread)!==null&&h!==void 0?h:0,this.speed=(a=t.speed)!==null&&a!==void 0?a:new F(1),this.memory=[]}update(t,e){at.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=jt(this.mode,this.currentValue,this.spread,e),s=Math.random(),r=Ut.lerp(1-this.thickness,1,Math.random()),o=i*this.arc,h=s*Math.PI*2,a=Math.sin(o),l=Math.cos(o);t.position.x=this.radius*l,t.position.y=this.radius*a,t.position.z=0,t.velocity.z=this.donutRadius*r*Math.sin(h),t.velocity.x=this.donutRadius*r*Math.cos(h)*l,t.velocity.y=this.donutRadius*r*Math.cos(h)*a,t.position.add(t.velocity),t.velocity.normalize().multiplyScalar(t.startSpeed)}toJSON(){return{type:"donut",radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new oi({radius:t.radius,arc:t.arc,thickness:t.thickness,donutRadius:t.donutRadius,mode:t.mode,speed:t.speed?U(t.speed):void 0,spread:t.spread})}clone(){return new oi({radius:this.radius,arc:this.arc,thickness:this.thickness,donutRadius:this.donutRadius,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},ji=class ai{constructor(){this.type="point"}update(t,e){}initialize(t){const e=Math.random(),i=Math.random(),s=e*Math.PI*2,r=Math.acos(2*i-1),o=Math.cbrt(Math.random()),h=Math.sin(s),a=Math.cos(s),l=Math.sin(r),u=Math.cos(r);t.velocity.x=o*l*a,t.velocity.y=o*l*h,t.velocity.z=o*u,t.velocity.multiplyScalar(t.startSpeed),t.position.setScalar(0)}toJSON(){return{type:"point"}}static fromJSON(t){return new ai}clone(){return new ai}},hi=class li{constructor(t={}){var e,i,s,r,o,h;this.type="sphere",this.currentValue=0,this.radius=(e=t.radius)!==null&&e!==void 0?e:10,this.arc=(i=t.arc)!==null&&i!==void 0?i:2*Math.PI,this.thickness=(s=t.thickness)!==null&&s!==void 0?s:1,this.mode=(r=t.mode)!==null&&r!==void 0?r:at.Random,this.spread=(o=t.spread)!==null&&o!==void 0?o:0,this.speed=(h=t.speed)!==null&&h!==void 0?h:new F(1),this.memory=[]}update(t,e){at.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=jt(this.mode,this.currentValue,this.spread,e),s=Math.random(),r=Ut.lerp(1-this.thickness,1,Math.random()),o=i*this.arc,h=Math.acos(2*s-1),a=Math.sin(o),l=Math.cos(o),u=Math.sin(h),c=Math.cos(h);t.position.x=u*l,t.position.y=u*a,t.position.z=c,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*r)}toJSON(){return{type:"sphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new li({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?U(t.speed):void 0,spread:t.spread})}clone(){return new li({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},ts=class ci{constructor(t={}){var e,i,s,r,o,h;this.type="sphere",this.currentValue=0,this.radius=(e=t.radius)!==null&&e!==void 0?e:10,this.arc=(i=t.arc)!==null&&i!==void 0?i:2*Math.PI,this.thickness=(s=t.thickness)!==null&&s!==void 0?s:1,this.mode=(r=t.mode)!==null&&r!==void 0?r:at.Random,this.spread=(o=t.spread)!==null&&o!==void 0?o:0,this.speed=(h=t.speed)!==null&&h!==void 0?h:new F(1),this.memory=[]}update(t,e){at.Random!=this.mode&&(this.currentValue+=this.speed.genValue(this.memory,t.emissionState.time/t.duration)*e)}initialize(t,e){const i=jt(this.mode,this.currentValue,this.spread,e),s=Math.random(),r=Ut.lerp(1-this.thickness,1,Math.random()),o=i*this.arc,h=Math.acos(s),a=Math.sin(o),l=Math.cos(o),u=Math.sin(h),c=Math.cos(h);t.position.x=u*l,t.position.y=u*a,t.position.z=c,t.velocity.copy(t.position).multiplyScalar(t.startSpeed),t.position.multiplyScalar(this.radius*r)}toJSON(){return{type:"hemisphere",radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,spread:this.spread,speed:this.speed.toJSON()}}static fromJSON(t){return new ci({radius:t.radius,arc:t.arc,thickness:t.thickness,mode:t.mode,speed:t.speed?U(t.speed):void 0,spread:t.spread})}clone(){return new ci({radius:this.radius,arc:this.arc,thickness:this.thickness,mode:this.mode,speed:this.speed.clone(),spread:this.spread})}},es=class ui{constructor(t={}){var e,i,s,r;this.type="grid",this.width=(e=t.width)!==null&&e!==void 0?e:1,this.height=(i=t.height)!==null&&i!==void 0?i:1,this.column=(s=t.column)!==null&&s!==void 0?s:10,this.row=(r=t.row)!==null&&r!==void 0?r:10}initialize(t){const e=Math.floor(Math.random()*this.row),i=Math.floor(Math.random()*this.column);t.position.x=i*this.width/this.column-this.width/2,t.position.y=e*this.height/this.row-this.height/2,t.position.z=0,t.velocity.set(0,0,t.startSpeed)}toJSON(){return{type:"grid",width:this.width,height:this.height,column:this.column,row:this.row}}static fromJSON(t){return new ui(t)}clone(){return new ui({width:this.width,height:this.height,column:this.column,row:this.row})}update(t,e){}},di={circle:{type:"circle",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:Qi,loadJSON:Qi.fromJSON},cone:{type:"cone",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:ge,loadJSON:ge.fromJSON},donut:{type:"donut",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["donutRadius",["number"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:Ki,loadJSON:Ki.fromJSON},point:{type:"point",params:[],constructor:ji,loadJSON:ji.fromJSON},sphere:{type:"sphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:hi,loadJSON:hi.fromJSON},hemisphere:{type:"hemisphere",params:[["radius",["number"]],["arc",["radian"]],["thickness",["number"]],["angle",["radian"]],["mode",["emitterMode"]],["spread",["number"]],["speed",["valueFunc"]]],constructor:ts,loadJSON:ts.fromJSON},grid:{type:"grid",params:[["width",["number"]],["height",["number"]],["rows",["number"]],["column",["number"]]],constructor:es,loadJSON:es.fromJSON}};function vn(n,t){return di[n.type].loadJSON(n,t)}var xe=class mi{constructor(t){this.color=t,this.type="ColorOverLife"}initialize(t){this.color.startGen(t.memory)}update(t,e){this.color.genColor(t.memory,t.color,t.age/t.life),t.color.x*=t.startColor.x,t.color.y*=t.startColor.y,t.color.z*=t.startColor.z,t.color.w*=t.startColor.w}frameUpdate(t){}toJSON(){return{type:this.type,color:this.color.toJSON()}}static fromJSON(t){return new mi(Vi(t.color))}clone(){return new mi(this.color.clone())}reset(){}},is=class fi{constructor(t){this.angularVelocity=t,this.type="RotationOverLife"}initialize(t){typeof t.rotation=="number"&&this.angularVelocity.startGen(t.memory)}update(t,e){typeof t.rotation=="number"&&(t.rotation+=e*this.angularVelocity.genValue(t.memory,t.age/t.life))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(t){return new fi(U(t.angularVelocity))}frameUpdate(t){}clone(){return new fi(this.angularVelocity.clone())}reset(){}},ss=class pi{constructor(t){this.angularVelocity=t,this.type="Rotation3DOverLife",this.tempQuat=new H,this.tempQuat2=new H}initialize(t){t.rotation instanceof H&&(t.angularVelocity=new H,this.angularVelocity.startGen(t.memory))}update(t,e){t.rotation instanceof H&&(this.angularVelocity.genValue(t.memory,this.tempQuat,e,t.age/t.life),t.rotation.multiply(this.tempQuat))}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON()}}static fromJSON(t){return new pi($s(t.angularVelocity))}frameUpdate(t){}clone(){return new pi(this.angularVelocity.clone())}reset(){}},rs=class yi{initialize(t,e){this.ps=e,this.x.startGen(t.memory),this.y.startGen(t.memory),this.z.startGen(t.memory)}constructor(t,e,i){this.x=t,this.y=e,this.z=i,this.type="ForceOverLife",this._temp=new _,this._tempScale=new _,this._tempQ=new H}update(t,e){this._temp.set(this.x.genValue(t.memory,t.age/t.life),this.y.genValue(t.memory,t.age/t.life),this.z.genValue(t.memory,t.age/t.life)),this.ps.worldSpace?t.velocity.addScaledVector(this._temp,e):(this._temp.multiply(this._tempScale).applyQuaternion(this._tempQ),t.velocity.addScaledVector(this._temp,e))}toJSON(){return{type:this.type,x:this.x.toJSON(),y:this.y.toJSON(),z:this.z.toJSON()}}static fromJSON(t){return new yi(U(t.x),U(t.y),U(t.z))}frameUpdate(t){if(this.ps&&!this.ps.worldSpace){const e=this._temp,i=this._tempQ,s=this._tempScale;this.ps.emitter.matrixWorld.decompose(e,i,s),i.invert(),s.set(1/s.x,1/s.y,1/s.z)}}clone(){return new yi(this.x.clone(),this.y.clone(),this.z.clone())}reset(){}},Se=class vi{initialize(t){this.size.startGen(t.memory)}constructor(t){this.size=t,this.type="SizeOverLife"}update(t){this.size instanceof ye?this.size.genValue(t.memory,t.size,t.age/t.life).multiply(t.startSize):t.size.copy(t.startSize).multiplyScalar(this.size.genValue(t.memory,t.age/t.life))}toJSON(){return{type:this.type,size:this.size.toJSON()}}static fromJSON(t){return new vi(ve(t.size))}frameUpdate(t){}clone(){return new vi(this.size.clone())}reset(){}},ns=class gi{initialize(t){this.speed.startGen(t.memory)}constructor(t){this.speed=t,this.type="SpeedOverLife"}update(t){t.speedModifier=this.speed.genValue(t.memory,t.age/t.life)}toJSON(){return{type:this.type,speed:this.speed.toJSON()}}static fromJSON(t){return new gi(U(t.speed))}frameUpdate(t){}clone(){return new gi(this.speed.clone())}reset(){}},os=class xi{constructor(t){this.frame=t,this.type="FrameOverLife"}initialize(t){this.frame.startGen(t.memory)}update(t,e){this.frame instanceof pe&&(t.uvTile=this.frame.genValue(t.memory,t.age/t.life))}frameUpdate(t){}toJSON(){return{type:this.type,frame:this.frame.toJSON()}}static fromJSON(t){return new xi(U(t.frame))}clone(){return new xi(this.frame.clone())}reset(){}};new _(0,0,1);var as=class Si{constructor(t,e=new _(0,1,0)){this.orbitSpeed=t,this.axis=e,this.type="OrbitOverLife",this.temp=new _,this.rotation=new H}initialize(t){this.orbitSpeed.startGen(t.memory)}update(t,e){this.temp.copy(t.position).projectOnVector(this.axis),this.rotation.setFromAxisAngle(this.axis,this.orbitSpeed.genValue(t.memory,t.age/t.life)*e),t.position.sub(this.temp),t.position.applyQuaternion(this.rotation),t.position.add(this.temp)}frameUpdate(t){}toJSON(){return{type:this.type,orbitSpeed:this.orbitSpeed.toJSON(),axis:[this.axis.x,this.axis.y,this.axis.z]}}static fromJSON(t){return new Si(U(t.orbitSpeed),t.axis?new _(t.axis[0],t.axis[1],t.axis[2]):void 0)}clone(){return new Si(this.orbitSpeed.clone())}reset(){}},ke=class{constructor(n){this.data=n,this.next=null,this.prev=null}hasPrev(){return this.prev!==null}hasNext(){return this.next!==null}},gn=class{constructor(){this.length=0,this.head=this.tail=null}isEmpty(){return this.head===null}clear(){this.length=0,this.head=this.tail=null}front(){return this.head===null?null:this.head.data}back(){return this.tail===null?null:this.tail.data}dequeue(){if(this.head){const n=this.head.data;return this.head=this.head.next,this.head?this.head.prev=null:this.tail=null,this.length--,n}}pop(){if(this.tail){const n=this.tail.data;return this.tail=this.tail.prev,this.tail?this.tail.next=null:this.head=null,this.length--,n}}queue(n){const t=new ke(n);this.tail||(this.tail=t),this.head&&(this.head.prev=t,t.next=this.head),this.head=t,this.length++}push(n){const t=new ke(n);this.head||(this.head=t),this.tail&&(this.tail.next=t,t.prev=this.tail),this.tail=t,this.length++}insertBefore(n,t){const e=new ke(t);e.next=n,e.prev=n.prev,e.prev!==null&&(e.prev.next=e),e.next.prev=e,n==this.head&&(this.head=e),this.length++}remove(n){if(this.head===null||this.tail===null)return;let t=this.head;for(n===this.head.data&&(this.head=this.head.next),n===this.tail.data&&(this.tail=this.tail.prev);t.next!==null&&t.data!==n;)t=t.next;t.data===n&&(t.prev!==null&&(t.prev.next=t.next),t.next!==null&&(t.next.prev=t.prev),this.length--)}*values(){let n=this.head;for(;n!==null;)yield n.data,n=n.next}},xn=class{constructor(){this.startSpeed=0,this.startColor=new mt,this.startSize=new _(1,1,1),this.position=new _,this.velocity=new _,this.age=0,this.life=1,this.size=new _(1,1,1),this.speedModifier=1,this.rotation=0,this.color=new mt,this.uvTile=0,this.memory=[]}get died(){return this.age>=this.life}reset(){this.memory.length=0}},Sn=class{constructor(n,t,e){this.position=n,this.size=t,this.color=e}},Mi=class{constructor(){this.startSpeed=0,this.startColor=new mt,this.startSize=new _(1,1,1),this.position=new _,this.velocity=new _,this.age=0,this.life=1,this.size=new _(1,1,1),this.length=100,this.speedModifier=1,this.color=new mt,this.previous=new gn,this.uvTile=0,this.memory=[]}update(){for(this.age<=this.life?this.previous.push(new Sn(this.position.clone(),this.size.x,this.color.clone())):this.previous.length>0&&this.previous.dequeue();this.previous.length>this.length;)this.previous.dequeue()}get died(){return this.age>=this.life}reset(){this.memory.length=0,this.previous.clear()}},hs=class _i{initialize(t){this.width.startGen(t.memory)}constructor(t){this.width=t,this.type="WidthOverLength"}update(t){if(t instanceof Mi){const e=t.previous.values();for(let i=0;i<t.previous.length;i++){const s=e.next();s.value.size=this.width.genValue(t.memory,(t.previous.length-i)/t.length)}}}frameUpdate(t){}toJSON(){return{type:this.type,width:this.width.toJSON()}}static fromJSON(t){return new _i(U(t.width))}clone(){return new _i(this.width.clone())}reset(){}},ls=class wi{constructor(t,e){this.direction=t,this.magnitude=e,this.type="ApplyForce",this.memory={data:[],dataCount:0},this.magnitudeValue=this.magnitude.genValue(this.memory)}initialize(t){}update(t,e){t.velocity.addScaledVector(this.direction,this.magnitudeValue*e)}frameUpdate(t){this.magnitudeValue=this.magnitude.genValue(this.memory)}toJSON(){return{type:this.type,direction:[this.direction.x,this.direction.y,this.direction.z],magnitude:this.magnitude.toJSON()}}static fromJSON(t){var e;return new wi(new _(t.direction[0],t.direction[1],t.direction[2]),U((e=t.magnitude)!==null&&e!==void 0?e:t.force))}clone(){return new wi(this.direction.clone(),this.magnitude.clone())}reset(){}},cs=class zi{constructor(t,e){this.center=t,this.magnitude=e,this.type="GravityForce",this.temp=new _}initialize(t){}update(t,e){this.temp.copy(this.center).sub(t.position).normalize(),t.velocity.addScaledVector(this.temp,this.magnitude/t.position.distanceToSquared(this.center)*e)}frameUpdate(t){}toJSON(){return{type:this.type,center:[this.center.x,this.center.y,this.center.z],magnitude:this.magnitude}}static fromJSON(t){return new zi(new _(t.center[0],t.center[1],t.center[2]),t.magnitude)}clone(){return new zi(this.center.clone(),this.magnitude)}reset(){}};new _(0,0,1);var us=class bi{constructor(t){this.angle=t,this.type="ChangeEmitDirection",this._temp=new _,this._q=new H,this.memory={data:[],dataCount:0}}initialize(t){const e=t.velocity.length();e!=0&&(t.velocity.normalize(),t.velocity.x===0&&t.velocity.y===0?this._temp.set(0,t.velocity.z,0):this._temp.set(-t.velocity.y,t.velocity.x,0),this.angle.startGen(this.memory),this._q.setFromAxisAngle(this._temp.normalize(),this.angle.genValue(this.memory)),this._temp.copy(t.velocity),t.velocity.applyQuaternion(this._q),this._q.setFromAxisAngle(this._temp,Math.random()*Math.PI*2),t.velocity.applyQuaternion(this._q),t.velocity.setLength(e))}update(t,e){}frameUpdate(t){}toJSON(){return{type:this.type,angle:this.angle.toJSON()}}static fromJSON(t){return new bi(U(t.angle))}clone(){return new bi(this.angle)}reset(){}},Mn=new _(1,1,1),ds=new _(0,0,1),Et;(function(n){n[n.Death=0]="Death",n[n.Birth=1]="Birth",n[n.Frame=2]="Frame"})(Et||(Et={}));var ms=class Ti{constructor(t,e,i,s=Et.Frame,r=1){this.particleSystem=t,this.useVelocityAsBasis=e,this.subParticleSystem=i,this.mode=s,this.emitProbability=r,this.type="EmitSubParticleSystem",this.q_=new H,this.v_=new _,this.v2_=new _,this.subEmissions=new Array,this.subParticleSystem&&this.subParticleSystem.system&&(this.subParticleSystem.system.onlyUsedByOther=!0)}initialize(t){}update(t,e){this.mode===Et.Frame?this.emit(t,e):this.mode===Et.Birth&&t.age===0?this.emit(t,e):this.mode===Et.Death&&t.age+e>=t.life&&this.emit(t,e)}emit(t,e){if(!this.subParticleSystem||Math.random()>this.emitProbability)return;const i=new Li;this.setMatrixFromParticle(i,t),this.subEmissions.push({burstParticleCount:0,burstParticleIndex:0,isBursting:!1,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,matrix:i,travelDistance:0,particle:t})}frameUpdate(t){if(this.subParticleSystem)for(let e=0;e<this.subEmissions.length;e++)if(this.subEmissions[e].time>=this.subParticleSystem.system.duration)this.subEmissions[e]=this.subEmissions[this.subEmissions.length-1],this.subEmissions.length=this.subEmissions.length-1,e--;else{const i=this.subEmissions[e];i.particle&&i.particle.age<i.particle.life?this.setMatrixFromParticle(i.matrix,i.particle):i.particle=void 0,this.subParticleSystem.system.emit(t,i,i.matrix)}}toJSON(){return{type:this.type,subParticleSystem:this.subParticleSystem?this.subParticleSystem.uuid:"",useVelocityAsBasis:this.useVelocityAsBasis,mode:this.mode,emitProbability:this.emitProbability}}static fromJSON(t,e){return new Ti(e,t.useVelocityAsBasis,t.subParticleSystem,t.mode,t.emitProbability)}clone(){return new Ti(this.particleSystem,this.useVelocityAsBasis,this.subParticleSystem,this.mode,this.emitProbability)}reset(){}setMatrixFromParticle(t,e){let i;if(e.rotation===void 0||this.useVelocityAsBasis)if(e.velocity.x===0&&e.velocity.y===0&&(e.velocity.z===1||e.velocity.z===0))t.set(1,0,0,e.position.x,0,1,0,e.position.y,0,0,1,e.position.z,0,0,0,1);else{this.v_.copy(ds).cross(e.velocity),this.v2_.copy(e.velocity).cross(this.v_);const s=this.v_.length(),r=this.v2_.length();t.set(this.v_.x/s,this.v2_.x/r,e.velocity.x,e.position.x,this.v_.y/s,this.v2_.y/r,e.velocity.y,e.position.y,this.v_.z/s,this.v2_.z/r,e.velocity.z,e.position.z,0,0,0,1)}else e.rotation instanceof H?i=e.rotation:(this.q_.setFromAxisAngle(ds,e.rotation),i=this.q_),t.compose(e.position,i,Mn);this.particleSystem.worldSpace||t.multiplyMatrices(this.particleSystem.emitter.matrixWorld,t)}},_n=.5*(Math.sqrt(3)-1),qt=(3-Math.sqrt(3))/6,wn=1/3,gt=1/6,zn=(Math.sqrt(5)-1)/4,et=(5-Math.sqrt(5))/20,tt=new Float32Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]),j=new Float32Array([0,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,1,0,1,1,1,0,1,-1,1,0,-1,1,1,0,-1,-1,-1,0,1,1,-1,0,1,-1,-1,0,-1,1,-1,0,-1,-1,1,1,0,1,1,1,0,-1,1,-1,0,1,1,-1,0,-1,-1,1,0,1,-1,1,0,-1,-1,-1,0,1,-1,-1,0,-1,1,1,1,0,1,1,-1,0,1,-1,1,0,1,-1,-1,0,-1,1,1,0,-1,1,-1,0,-1,-1,1,0,-1,-1,-1,0]),Ws=class{constructor(n=Math.random){const t=typeof n=="function"?n:Tn(n);this.p=bn(t),this.perm=new Uint8Array(512),this.permMod12=new Uint8Array(512);for(let e=0;e<512;e++)this.perm[e]=this.p[e&255],this.permMod12[e]=this.perm[e]%12}noise2D(n,t){const e=this.permMod12,i=this.perm;let s=0,r=0,o=0;const h=(n+t)*_n,a=Math.floor(n+h),l=Math.floor(t+h),u=(a+l)*qt,c=a-u,m=l-u,d=n-c,f=t-m;let p,v;d>f?(p=1,v=0):(p=0,v=1);const y=d-p+qt,z=f-v+qt,M=d-1+2*qt,g=f-1+2*qt,x=a&255,w=l&255;let S=.5-d*d-f*f;if(S>=0){const E=e[x+i[w]]*3;S*=S,s=S*S*(tt[E]*d+tt[E+1]*f)}let P=.5-y*y-z*z;if(P>=0){const E=e[x+p+i[w+v]]*3;P*=P,r=P*P*(tt[E]*y+tt[E+1]*z)}let C=.5-M*M-g*g;if(C>=0){const E=e[x+1+i[w+1]]*3;C*=C,o=C*C*(tt[E]*M+tt[E+1]*g)}return 70*(s+r+o)}noise3D(n,t,e){const i=this.permMod12,s=this.perm;let r,o,h,a;const l=(n+t+e)*wn,u=Math.floor(n+l),c=Math.floor(t+l),m=Math.floor(e+l),d=(u+c+m)*gt,f=u-d,p=c-d,v=m-d,y=n-f,z=t-p,M=e-v;let g,x,w,S,P,C;y>=z?z>=M?(g=1,x=0,w=0,S=1,P=1,C=0):y>=M?(g=1,x=0,w=0,S=1,P=0,C=1):(g=0,x=0,w=1,S=1,P=0,C=1):z<M?(g=0,x=0,w=1,S=0,P=1,C=1):y<M?(g=0,x=1,w=0,S=0,P=1,C=1):(g=0,x=1,w=0,S=1,P=1,C=0);const E=y-g+gt,R=z-x+gt,Y=M-w+gt,A=y-S+2*gt,T=z-P+2*gt,I=M-C+2*gt,J=y-1+3*gt,$=z-1+3*gt,N=M-1+3*gt,W=u&255,Q=c&255,K=m&255;let Z=.6-y*y-z*z-M*M;if(Z<0)r=0;else{const q=i[W+s[Q+s[K]]]*3;Z*=Z,r=Z*Z*(tt[q]*y+tt[q+1]*z+tt[q+2]*M)}let ct=.6-E*E-R*R-Y*Y;if(ct<0)o=0;else{const q=i[W+g+s[Q+x+s[K+w]]]*3;ct*=ct,o=ct*ct*(tt[q]*E+tt[q+1]*R+tt[q+2]*Y)}let it=.6-A*A-T*T-I*I;if(it<0)h=0;else{const q=i[W+S+s[Q+P+s[K+C]]]*3;it*=it,h=it*it*(tt[q]*A+tt[q+1]*T+tt[q+2]*I)}let nt=.6-J*J-$*$-N*N;if(nt<0)a=0;else{const q=i[W+1+s[Q+1+s[K+1]]]*3;nt*=nt,a=nt*nt*(tt[q]*J+tt[q+1]*$+tt[q+2]*N)}return 32*(r+o+h+a)}noise4D(n,t,e,i){const s=this.perm;let r,o,h,a,l;const u=(n+t+e+i)*zn,c=Math.floor(n+u),m=Math.floor(t+u),d=Math.floor(e+u),f=Math.floor(i+u),p=(c+m+d+f)*et,v=c-p,y=m-p,z=d-p,M=f-p,g=n-v,x=t-y,w=e-z,S=i-M;let P=0,C=0,E=0,R=0;g>x?P++:C++,g>w?P++:E++,g>S?P++:R++,x>w?C++:E++,x>S?C++:R++,w>S?E++:R++;const Y=P>=3?1:0,A=C>=3?1:0,T=E>=3?1:0,I=R>=3?1:0,J=P>=2?1:0,$=C>=2?1:0,N=E>=2?1:0,W=R>=2?1:0,Q=P>=1?1:0,K=C>=1?1:0,Z=E>=1?1:0,ct=R>=1?1:0,it=g-Y+et,nt=x-A+et,q=w-T+et,st=S-I+et,ot=g-J+2*et,Ot=x-$+2*et,Nt=w-N+2*et,ut=S-W+2*et,vt=g-Q+3*et,we=x-K+3*et,ze=w-Z+3*et,be=S-ct+3*et,Te=g-1+4*et,Oe=x-1+4*et,Ne=w-1+4*et,Pe=S-1+4*et,Rt=c&255,Ft=m&255,Bt=d&255,It=f&255;let Lt=.6-g*g-x*x-w*w-S*S;if(Lt<0)r=0;else{const X=s[Rt+s[Ft+s[Bt+s[It]]]]%32*4;Lt*=Lt,r=Lt*Lt*(j[X]*g+j[X+1]*x+j[X+2]*w+j[X+3]*S)}let Vt=.6-it*it-nt*nt-q*q-st*st;if(Vt<0)o=0;else{const X=s[Rt+Y+s[Ft+A+s[Bt+T+s[It+I]]]]%32*4;Vt*=Vt,o=Vt*Vt*(j[X]*it+j[X+1]*nt+j[X+2]*q+j[X+3]*st)}let Jt=.6-ot*ot-Ot*Ot-Nt*Nt-ut*ut;if(Jt<0)h=0;else{const X=s[Rt+J+s[Ft+$+s[Bt+N+s[It+W]]]]%32*4;Jt*=Jt,h=Jt*Jt*(j[X]*ot+j[X+1]*Ot+j[X+2]*Nt+j[X+3]*ut)}let Dt=.6-vt*vt-we*we-ze*ze-be*be;if(Dt<0)a=0;else{const X=s[Rt+Q+s[Ft+K+s[Bt+Z+s[It+ct]]]]%32*4;Dt*=Dt,a=Dt*Dt*(j[X]*vt+j[X+1]*we+j[X+2]*ze+j[X+3]*be)}let Gt=.6-Te*Te-Oe*Oe-Ne*Ne-Pe*Pe;if(Gt<0)l=0;else{const X=s[Rt+1+s[Ft+1+s[Bt+1+s[It+1]]]]%32*4;Gt*=Gt,l=Gt*Gt*(j[X]*Te+j[X+1]*Oe+j[X+2]*Ne+j[X+3]*Pe)}return 27*(r+o+h+a+l)}};function bn(n){const t=new Uint8Array(256);for(let e=0;e<256;e++)t[e]=e;for(let e=0;e<255;e++){const i=e+~~(n()*(256-e)),s=t[e];t[e]=t[i],t[i]=s}return t}function Tn(n){let t=0,e=0,i=0,s=1;const r=On();return t=r(" "),e=r(" "),i=r(" "),t-=r(n),t<0&&(t+=1),e-=r(n),e<0&&(e+=1),i-=r(n),i<0&&(i+=1),function(){const o=2091639*t+s*23283064365386963e-26;return t=e,e=i,i=o-(s=o|0)}}function On(){let n=4022871197;return function(t){t=t.toString();for(let e=0;e<t.length;e++){n+=t.charCodeAt(e);let i=.02519603282416938*n;n=i>>>0,i-=n,i*=n,n=i>>>0,i-=n,n+=i*4294967296}return(n>>>0)*23283064365386963e-26}}var fs=class Oi{constructor(t,e,i,s){this.scale=t,this.octaves=e,this.velocityMultiplier=i,this.timeScale=s,this.type="TurbulenceField",this.generator=new Ws,this.timeOffset=new _,this.temp=new _,this.temp2=new _,this.timeOffset.x=Math.random()/this.scale.x*this.timeScale.x,this.timeOffset.y=Math.random()/this.scale.y*this.timeScale.y,this.timeOffset.z=Math.random()/this.scale.z*this.timeScale.z}initialize(t){}update(t,e){const i=t.position.x/this.scale.x,s=t.position.y/this.scale.y,r=t.position.z/this.scale.z;this.temp.set(0,0,0);let o=1;for(let h=0;h<this.octaves;h++)this.temp2.set(this.generator.noise4D(i*o,s*o,r*o,this.timeOffset.x*o)/o,this.generator.noise4D(i*o,s*o,r*o,this.timeOffset.y*o)/o,this.generator.noise4D(i*o,s*o,r*o,this.timeOffset.z*o)/o),this.temp.add(this.temp2),o*=2;this.temp.multiply(this.velocityMultiplier),t.velocity.addScaledVector(this.temp,e)}toJSON(){return{type:this.type,scale:[this.scale.x,this.scale.y,this.scale.z],octaves:this.octaves,velocityMultiplier:[this.velocityMultiplier.x,this.velocityMultiplier.y,this.velocityMultiplier.z],timeScale:[this.timeScale.x,this.timeScale.y,this.timeScale.z]}}frameUpdate(t){this.timeOffset.x+=t*this.timeScale.x,this.timeOffset.y+=t*this.timeScale.y,this.timeOffset.z+=t*this.timeScale.z}static fromJSON(t){return new Oi(new _(t.scale[0],t.scale[1],t.scale[2]),t.octaves,new _(t.velocityMultiplier[0],t.velocityMultiplier[1],t.velocityMultiplier[2]),new _(t.timeScale[0],t.timeScale[1],t.timeScale[2]))}clone(){return new Oi(this.scale.clone(),this.octaves,this.velocityMultiplier.clone(),this.timeScale.clone())}reset(){}};function se(n,t){return Math.floor(Math.random()*(t-n))+n}var xt=[],Re=new _,Fe=new H,ps=class Ni{constructor(t,e,i=new F(1),s=new F(0)){if(this.frequency=t,this.power=e,this.positionAmount=i,this.rotationAmount=s,this.type="Noise",this.duration=0,xt.length===0)for(let r=0;r<100;r++)xt.push(new Ws)}initialize(t){t.lastPosNoise=new _,typeof t.rotation=="number"?t.lastRotNoise=0:t.lastRotNoise=new H,t.generatorIndex=[se(0,100),se(0,100),se(0,100),se(0,100)],this.positionAmount.startGen(t.memory),this.rotationAmount.startGen(t.memory),this.frequency.startGen(t.memory),this.power.startGen(t.memory)}update(t,e){let i=this.frequency.genValue(t.memory,t.age/t.life),s=this.power.genValue(t.memory,t.age/t.life),r=this.positionAmount.genValue(t.memory,t.age/t.life),o=this.rotationAmount.genValue(t.memory,t.age/t.life);r>0&&t.lastPosNoise!==void 0&&(t.position.sub(t.lastPosNoise),Re.set(xt[t.generatorIndex[0]].noise2D(0,t.age*i)*s*r,xt[t.generatorIndex[1]].noise2D(0,t.age*i)*s*r,xt[t.generatorIndex[2]].noise2D(0,t.age*i)*s*r),t.position.add(Re),t.lastPosNoise.copy(Re)),o>0&&t.lastRotNoise!==void 0&&(typeof t.rotation=="number"?(t.rotation-=t.lastRotNoise,t.rotation+=xt[t.generatorIndex[3]].noise2D(0,t.age*i)*Math.PI*s*o):(t.lastRotNoise.invert(),t.rotation.multiply(t.lastRotNoise),Fe.set(xt[t.generatorIndex[0]].noise2D(0,t.age*i)*s*o,xt[t.generatorIndex[1]].noise2D(0,t.age*i)*s*o,xt[t.generatorIndex[2]].noise2D(0,t.age*i)*s*o,xt[t.generatorIndex[3]].noise2D(0,t.age*i)*s*o).normalize(),t.rotation.multiply(Fe),t.lastRotNoise.copy(Fe)))}toJSON(){return{type:this.type,frequency:this.frequency.toJSON(),power:this.power.toJSON(),positionAmount:this.positionAmount.toJSON(),rotationAmount:this.rotationAmount.toJSON()}}frameUpdate(t){this.duration+=t}static fromJSON(t){return new Ni(U(t.frequency),U(t.power),U(t.positionAmount),U(t.rotationAmount))}clone(){return new Ni(this.frequency.clone(),this.power.clone(),this.positionAmount.clone(),this.rotationAmount.clone())}reset(){}},ys=class Pi{constructor(t=0,e=0,i=new _){this.scaleX=t,this.scaleY=e,this.position=i,this.locations=[]}transform(t,e){t.x=this.locations[e%this.locations.length].x*this.scaleX+this.position.x,t.y=this.locations[e%this.locations.length].y*this.scaleY+this.position.y,t.z=this.position.z}static fromJSON(t){const e=new Pi(t.scaleX,t.scaleY,new _(t.position[0],t.position[1],t.position[2]));return e.locations=t.locations.map(i=>new Ct(i.x,i.y)),e}clone(){const t=new Pi(this.scaleX,this.scaleY,this.position.clone());return t.locations=this.locations.map(e=>e.clone()),t}toJSON(){return{scaleX:this.scaleX,scaleY:this.scaleY,position:this.position,locations:this.locations.map(t=>({x:t.x,y:t.y}))}}fromImage(t,e){const i=document.createElement("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");if(!s)return;s.drawImage(t,0,0);const r=s.getImageData(0,0,i.width,i.height,{colorSpace:"srgb"});i.remove(),this.locations.length=0;for(let o=0;o<r.height;o++)for(let h=0;h<r.width;h++)r.data[(o*r.width+h)*4+3]>e&&this.locations.push(new Ct(h,r.height-o))}};function Nn(n){return n.type==="TextureSequencer"?ys.fromJSON(n):new ys}var Pn=class ce{constructor(t){this.type="ApplySequences",this.sequencers=[],this.time=0,this.index=0,this.pCount=0,this.tempV=new _,this.delay=t}initialize(t){t.id=this.pCount,t.dst=new _,t.begin=new _,t.inMotion=!1,this.pCount++}reset(){this.time=0,this.index=0,this.pCount=0}update(t,e){const i=this.sequencers[this.index],s=t.id*this.delay;this.time>=i[0].a+s&&this.time<=i[0].b+s?(t.inMotion||(t.inMotion=!0,t.begin.copy(t.position),i[1].transform(t.dst,t.id)),t.position.lerpVectors(t.begin,t.dst,ce.BEZIER.genValue((this.time-i[0].a-s)/(i[0].b-i[0].a)))):this.time>i[0].b+s&&(t.inMotion=!1)}frameUpdate(t){for(;this.index+1<this.sequencers.length&&this.time>=this.sequencers[this.index+1][0].a;)this.index++;this.time+=t}appendSequencer(t,e){this.sequencers.push([t,e])}toJSON(){return{type:this.type,delay:this.delay,sequencers:this.sequencers.map(([t,e])=>({range:t.toJSON(),sequencer:e.toJSON()}))}}static fromJSON(t){const e=new ce(t.delay);return t.sequencers.forEach(i=>{e.sequencers.push([U(i.range),Nn(i.sequencer)])}),e}clone(){const t=new ce(this.delay);return t.sequencers=this.sequencers.map(e=>[e[0].clone(),e[1].clone()]),t}};Pn.BEZIER=new Yt(0,0,1,1);var vs=class Ei{constructor(t,e){this.color=t,this.speedRange=e,this.type="ColorBySpeed"}initialize(t){this.color.startGen(t.memory)}update(t,e){const i=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.color.genColor(t.memory,t.color,i),t.color.x*=t.startColor.x,t.color.y*=t.startColor.y,t.color.z*=t.startColor.z,t.color.w*=t.startColor.w}frameUpdate(t){}toJSON(){return{type:this.type,color:this.color.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new Ei(Vi(t.color),Mt.fromJSON(t.speedRange))}clone(){return new Ei(this.color.clone(),this.speedRange.clone())}reset(){}},gs=class Ai{initialize(t){this.size.startGen(t.memory)}constructor(t,e){this.size=t,this.speedRange=e,this.type="SizeBySpeed"}update(t){const e=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);this.size instanceof ye?this.size.genValue(t.memory,t.size,e).multiply(t.startSize):t.size.copy(t.startSize).multiplyScalar(this.size.genValue(t.memory,e))}toJSON(){return{type:this.type,size:this.size.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new Ai(ve(t.size),Mt.fromJSON(t.speedRange))}frameUpdate(t){}clone(){return new Ai(this.size.clone(),this.speedRange.clone())}reset(){}},xs=class Ci{constructor(t,e){this.angularVelocity=t,this.speedRange=e,this.type="RotationBySpeed",this.tempQuat=new H}initialize(t){typeof t.rotation=="number"&&this.angularVelocity.startGen(t.memory)}update(t,e){if(typeof t.rotation=="number"){const i=(t.startSpeed-this.speedRange.a)/(this.speedRange.b-this.speedRange.a);t.rotation+=e*this.angularVelocity.genValue(t.memory,i)}}toJSON(){return{type:this.type,angularVelocity:this.angularVelocity.toJSON(),speedRange:this.speedRange.toJSON()}}static fromJSON(t){return new Ci(U(t.angularVelocity),Mt.fromJSON(t.speedRange))}frameUpdate(t){}clone(){return new Ci(this.angularVelocity.clone(),this.speedRange.clone())}reset(){}},Ss=class Ui{initialize(t){this.speed.startGen(t.memory)}constructor(t,e){this.speed=t,this.dampen=e,this.type="LimitSpeedOverLife"}update(t,e){let i=t.velocity.length(),s=this.speed.genValue(t.memory,t.age/t.life);if(i>s){const r=(i-s)/i;t.velocity.multiplyScalar(1-r*this.dampen*e*20)}}toJSON(){return{type:this.type,speed:this.speed.toJSON(),dampen:this.dampen}}static fromJSON(t){return new Ui(U(t.speed),t.dampen)}frameUpdate(t){}clone(){return new Ui(this.speed.clone(),this.dampen)}reset(){}},ki={ApplyForce:{type:"ApplyForce",constructor:ls,params:[["direction",["vec3"]],["magnitude",["value"]]],loadJSON:ls.fromJSON},Noise:{type:"Noise",constructor:ps,params:[["frequency",["value"]],["power",["value"]],["positionAmount",["value"]],["rotationAmount",["value"]]],loadJSON:ps.fromJSON},TurbulenceField:{type:"TurbulenceField",constructor:fs,params:[["scale",["vec3"]],["octaves",["number"]],["velocityMultiplier",["vec3"]],["timeScale",["vec3"]]],loadJSON:fs.fromJSON},GravityForce:{type:"GravityForce",constructor:cs,params:[["center",["vec3"]],["magnitude",["number"]]],loadJSON:cs.fromJSON},ColorOverLife:{type:"ColorOverLife",constructor:xe,params:[["color",["colorFunc"]]],loadJSON:xe.fromJSON},RotationOverLife:{type:"RotationOverLife",constructor:is,params:[["angularVelocity",["value","valueFunc"]]],loadJSON:is.fromJSON},Rotation3DOverLife:{type:"Rotation3DOverLife",constructor:ss,params:[["angularVelocity",["rotationFunc"]]],loadJSON:ss.fromJSON},SizeOverLife:{type:"SizeOverLife",constructor:Se,params:[["size",["value","valueFunc","vec3Func"]]],loadJSON:Se.fromJSON},ColorBySpeed:{type:"ColorBySpeed",constructor:vs,params:[["color",["colorFunc"]],["speedRange",["range"]]],loadJSON:vs.fromJSON},RotationBySpeed:{type:"RotationBySpeed",constructor:xs,params:[["angularVelocity",["value","valueFunc"]],["speedRange",["range"]]],loadJSON:xs.fromJSON},SizeBySpeed:{type:"SizeBySpeed",constructor:gs,params:[["size",["value","valueFunc","vec3Func"]],["speedRange",["range"]]],loadJSON:gs.fromJSON},SpeedOverLife:{type:"SpeedOverLife",constructor:ns,params:[["speed",["value","valueFunc"]]],loadJSON:ns.fromJSON},FrameOverLife:{type:"FrameOverLife",constructor:os,params:[["frame",["value","valueFunc"]]],loadJSON:os.fromJSON},ForceOverLife:{type:"ForceOverLife",constructor:rs,params:[["x",["value","valueFunc"]],["y",["value","valueFunc"]],["z",["value","valueFunc"]]],loadJSON:rs.fromJSON},OrbitOverLife:{type:"OrbitOverLife",constructor:as,params:[["orbitSpeed",["value","valueFunc"]],["axis",["vec3"]]],loadJSON:as.fromJSON},WidthOverLength:{type:"WidthOverLength",constructor:hs,params:[["width",["value","valueFunc"]]],loadJSON:hs.fromJSON},ChangeEmitDirection:{type:"ChangeEmitDirection",constructor:us,params:[["angle",["value"]]],loadJSON:us.fromJSON},EmitSubParticleSystem:{type:"EmitSubParticleSystem",constructor:ms,params:[["particleSystem",["self"]],["useVelocityAsBasis",["boolean"]],["subParticleSystem",["particleSystem"]],["mode",["number"]],["emitProbability",["number"]]],loadJSON:ms.fromJSON},LimitSpeedOverLife:{type:"LimitSpeedOverLife",constructor:Ss,params:[["speed",["value","valueFunc"]],["dampen",["number"]]],loadJSON:Ss.fromJSON}};function En(n,t){return ki[n.type].loadJSON(n,t)}var An=[];function Cn(n){if(!An.find(t=>t.id===n.id)){n.initialize();for(const t of n.emitterShapes)di[t.type]||(di[t.type]=t);for(const t of n.behaviors)ki[t.type]||(ki[t.type]=t)}}var Ms=class Ri{get geometry(){return this._geometry}set geometry(t){if(this._geometry=t,t===void 0||typeof t=="string")return;const e=new gr;this._triangleIndexToArea.length=0;let i=0;if(!t.getIndex())return;const s=t.getIndex().array,r=s.length/3;this._triangleIndexToArea.push(0);for(let o=0;o<r;o++)e.setFromAttributeAndIndices(t.getAttribute("position"),s[o*3],s[o*3+1],s[o*3+2]),i+=e.getArea(),this._triangleIndexToArea.push(i);t.userData.triangleIndexToArea=this._triangleIndexToArea}constructor(t){this.type="mesh_surface",this._triangleIndexToArea=[],this._tempA=new yt,this._tempB=new yt,this._tempC=new yt,t&&(this.geometry=t)}initialize(t){const e=this._geometry;if(!e||e.getIndex()===null){t.position.set(0,0,0),t.velocity.set(0,0,1).multiplyScalar(t.startSpeed);return}const i=this._triangleIndexToArea.length-1;let s=0,r=i;const o=Math.random()*this._triangleIndexToArea[i];for(;s+1<r;){const d=Math.floor((s+r)/2);o<this._triangleIndexToArea[d]?r=d:s=d}let h=Math.random(),a=Math.random();h+a>1&&(h=1-h,a=1-a);const l=e.getIndex().array[s*3],u=e.getIndex().array[s*3+1],c=e.getIndex().array[s*3+2],m=e.getAttribute("position");this._tempA.fromBufferAttribute(m,l),this._tempB.fromBufferAttribute(m,u),this._tempC.fromBufferAttribute(m,c),this._tempB.sub(this._tempA),this._tempC.sub(this._tempA),this._tempA.addScaledVector(this._tempB,h).addScaledVector(this._tempC,a),t.position.copy(this._tempA),this._tempA.copy(this._tempB).cross(this._tempC).normalize(),t.velocity.copy(this._tempA).normalize().multiplyScalar(t.startSpeed)}toJSON(){return{type:"mesh_surface",mesh:this._geometry?this._geometry.uuid:""}}static fromJSON(t,e){return new Ri(e.geometries[t.geometry])}clone(){return new Ri(this._geometry)}update(t,e){}},Un={id:"three.quarks",initialize:()=>{},emitterShapes:[{type:"mesh_surface",params:[["geometry",["geometry"]]],constructor:Ms,loadJSON:Ms.fromJSON}],behaviors:[]},kn=`
#ifdef SOFT_PARTICLES

    /* #ifdef LOGDEPTH
    float distSample = linearize_depth_log(sampleDepth, near, far);
    #else
    float distSample = ortho ? linearize_depth_ortho(sampleDepth, near, far) : linearize_depth(sampleDepth, near, far);
    #endif */

    vec2 p2 = projPosition.xy / projPosition.w;
    
    p2 = 0.5 * p2 + 0.5;

    float readDepth = texture2D(depthTexture, p2.xy).r;
    float viewDepth = linearize_depth(readDepth);

    float softParticlesFade = saturate(SOFT_INV_FADE_DISTANCE * ((viewDepth - SOFT_NEAR_FADE) - linearDepth));
    
    gl_FragColor *= softParticlesFade;

    //gl_FragColor = vec4(softParticlesFade , 0, 0, 1);
#endif
`,Rn=`
#ifdef SOFT_PARTICLES

    uniform sampler2D depthTexture;
    uniform vec4 projParams;
    uniform vec2 softParams;

    varying vec4 projPosition;
    varying float linearDepth;

    #define SOFT_NEAR_FADE softParams.x
    #define SOFT_INV_FADE_DISTANCE softParams.y

    #define zNear projParams.x
    #define zFar projParams.y

    float linearize_depth(float d)
    {
        return (zFar * zNear) / (zFar - d * (zFar - zNear));
    }

#endif
`,Fn=`
#ifdef SOFT_PARTICLES
    varying vec4 projPosition;
    varying float linearDepth;
#endif
`,Bn=`
#ifdef SOFT_PARTICLES
    projPosition = gl_Position;
    linearDepth = -mvPosition.z;
#endif
`,In=`
#ifdef USE_MAP
    vec4 texelColor = texture2D( map, vUv);
    #ifdef TILE_BLEND
        texelColor = mix( texelColor, texture2D( map, vUvNext ), vUvBlend );
    #endif
    diffuseColor *= texelColor;
#endif
`,Ln=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`,Vn=`
#ifdef UV_TILE
    attribute float uvTile;
    uniform vec2 tileCount;
    
    mat3 makeTileTransform(float uvTile) {
        float col = mod(uvTile, tileCount.x);
        float row = (tileCount.y - floor(uvTile / tileCount.x) - 1.0);
        
        return mat3(
          1.0 / tileCount.x, 0.0, 0.0,
          0.0, 1.0 / tileCount.y, 0.0, 
          col / tileCount.x, row / tileCount.y, 1.0);
    }
#else
    mat3 makeTileTransform(float uvTile) {
        return mat3(1.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0);
    }
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

	varying vec2 vUv;
#ifdef TILE_BLEND
    varying vec2 vUvNext;
    varying float vUvBlend;
#endif

#endif
#ifdef USE_MAP

	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#ifdef TILE_BLEND
    varying vec2 vMapUvNext;
#endif

#endif
#ifdef USE_ALPHAMAP

	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;

#endif
#ifdef USE_LIGHTMAP

	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;

#endif
#ifdef USE_AOMAP

	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;

#endif
#ifdef USE_BUMPMAP

	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;

#endif
#ifdef USE_NORMALMAP

	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;

#endif
#ifdef USE_DISPLACEMENTMAP

	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;

#endif
#ifdef USE_EMISSIVEMAP

	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;

#endif
#ifdef USE_METALNESSMAP

	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;

#endif
#ifdef USE_ROUGHNESSMAP

	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;

#endif
#ifdef USE_ANISOTROPYMAP

	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;

#endif
#ifdef USE_CLEARCOATMAP

	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;

#endif
#ifdef USE_SHEEN_COLORMAP

	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;

#endif
#ifdef USE_IRIDESCENCEMAP

	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;

#endif
#ifdef USE_SPECULARMAP

	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;

#endif
#ifdef USE_SPECULAR_COLORMAP

	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;

#endif
#ifdef USE_TRANSMISSIONMAP

	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;

#endif
#ifdef USE_THICKNESSMAP

	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;

#endif
`,Jn=`
#ifdef UV_TILE
    mat3 tileTransform = makeTileTransform(floor(uvTile));
    #ifdef TILE_BLEND
        mat3 nextTileTransform = makeTileTransform(ceil(uvTile));
        vUvBlend = fract(uvTile);
    #endif
#else
    mat3 tileTransform = makeTileTransform(0.0);
#endif

#if defined( USE_UV ) || defined( USE_ANISOTROPY )

vUv = (tileTransform *vec3( uv, 1 )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vUvNext = (nextTileTransform *vec3( uv, 1 )).xy;
#endif

#endif
#ifdef USE_MAP

vMapUv = ( tileTransform * (mapTransform * vec3( MAP_UV, 1 ) )).xy;
#if defined( TILE_BLEND ) && defined( UV_TILE )
    vMapUvNext = (nextTileTransform * (mapTransform * vec3( MAP_UV, 1 ))).xy;
#endif

#endif
#ifdef USE_ALPHAMAP

vAlphaMapUv = ( tileTransform * (alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) )).xy;
    
#endif
#ifdef USE_LIGHTMAP

vLightMapUv = ( tileTransform * (lightMapTransform * vec3( LIGHTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_AOMAP

vAoMapUv = ( tileTransform * (aoMapTransform * vec3( AOMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_BUMPMAP

vBumpMapUv = ( tileTransform * (bumpMapTransform * vec3( BUMPMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_NORMALMAP

vNormalMapUv = ( tileTransform * (normalMapTransform * vec3( NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_DISPLACEMENTMAP

vDisplacementMapUv = ( tileTransform * (displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_EMISSIVEMAP

vEmissiveMapUv = ( tileTransform * (emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_METALNESSMAP

vMetalnessMapUv = ( tileTransform * (metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ROUGHNESSMAP

vRoughnessMapUv = ( tileTransform * (roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_ANISOTROPYMAP

vAnisotropyMapUv = ( tileTransform * (anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOATMAP

vClearcoatMapUv = ( tileTransform * (clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_NORMALMAP

vClearcoatNormalMapUv = ( tileTransform * (clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP

vClearcoatRoughnessMapUv = ( tileTransform * (clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCEMAP

vIridescenceMapUv = ( tileTransform * (iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP

vIridescenceThicknessMapUv = ( tileTransform * (iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_COLORMAP

vSheenColorMapUv = ( tileTransform * (sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SHEEN_ROUGHNESSMAP

vSheenRoughnessMapUv = ( tileTransform * (sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULARMAP

vSpecularMapUv = ( tileTransform * (specularMapTransform * vec3( SPECULARMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_COLORMAP

vSpecularColorMapUv = ( tileTransform * (specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_SPECULAR_INTENSITYMAP

vSpecularIntensityMapUv = ( tileTransform * (specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_TRANSMISSIONMAP

vTransmissionMapUv = ( tileTransform * transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) )).xy;

#endif
#ifdef USE_THICKNESSMAP

vThicknessMapUv = ( tileTransform * thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) )).xy;

#endif

`;function Dn(){const n=vr;n&&(n.tile_pars_vertex=Vn,n.tile_vertex=Jn,n.tile_pars_fragment=Ln,n.tile_fragment=In,n.soft_pars_vertex=Fn,n.soft_vertex=Bn,n.soft_pars_fragment=Rn,n.soft_fragment=kn)}var Gn=class extends Is{constructor(n){super(),this.type="ParticleEmitter",this.system=n}clone(){const n=this.system.clone();return n.emitter.copy(this,!0),n.emitter}dispose(){}extractFromCache(n){const t=[];for(const e in n){const i=n[e];delete i.metadata,t.push(i)}return t}toJSON(n,t={}){const e=this.children;this.children=this.children.filter(s=>s.type!=="ParticleSystemPreview");const i=super.toJSON(n);return this.children=e,this.system!==null&&(i.object.ps=this.system.toJSON(n,t)),i}},b;(function(n){n[n.BillBoard=0]="BillBoard",n[n.StretchedBillBoard=1]="StretchedBillBoard",n[n.Mesh=2]="Mesh",n[n.Trail=3]="Trail",n[n.HorizontalBillBoard=4]="HorizontalBillBoard",n[n.VerticalBillBoard=5]="VerticalBillBoard"})(b||(b={}));var Zs=class extends ks{constructor(n){super(),this.type="VFXBatch",this.visibleSystems_=[],this.maxParticles=1e3,this.systems=new Set;const t=new ae;t.mask=n.layers.mask;const e=n.material.clone();e.defines={},Object.assign(e.defines,n.material.defines),this.settings={instancingGeometry:n.instancingGeometry,renderMode:n.renderMode,renderOrder:n.renderOrder,material:e,uTileCount:n.uTileCount,vTileCount:n.vTileCount,blendTiles:n.blendTiles,softParticles:n.softParticles,softNearFade:n.softNearFade,softFarFade:n.softFarFade,layers:t},this.frustumCulled=!1,this.renderOrder=this.settings.renderOrder}addSystem(n){this.systems.add(n)}removeSystem(n){this.systems.delete(n)}applyDepthTexture(n){const t=this.material.uniforms.depthTexture;t&&t.value!==n&&(t.value=n,this.material.needsUpdate=!0)}getVisibleSystems(){return Array.from(this.systems).filter(n=>n.emitter.visible)}collectVisibleSystems(){const n=this.visibleSystems_;n.length=0;for(const t of this.systems)t.emitter.visible&&n.push(t);return n}},qn=new _(0,0,1),Be=new H,Xn=new _,Hn=new _;new _;var _s=60,re=new Tr(1,1,1,1),Yn=class Fi{set time(t){this.emissionState.time=t}get time(){return this.emissionState.time}get layers(){return this.rendererSettings.layers}get texture(){return this.rendererSettings.material.map}set texture(t){this.rendererSettings.material.map=t,this.neededToUpdateRender=!0}get material(){return this.rendererSettings.material}set material(t){this.rendererSettings.material=t,this.neededToUpdateRender=!0}get uTileCount(){return this.rendererSettings.uTileCount}set uTileCount(t){this.rendererSettings.uTileCount=t,this.neededToUpdateRender=!0}get vTileCount(){return this.rendererSettings.vTileCount}set vTileCount(t){this.rendererSettings.vTileCount=t,this.neededToUpdateRender=!0}get blendTiles(){return this.rendererSettings.blendTiles}set blendTiles(t){this.rendererSettings.blendTiles=t,this.neededToUpdateRender=!0}get softParticles(){return this.rendererSettings.softParticles}set softParticles(t){this.rendererSettings.softParticles=t,this.neededToUpdateRender=!0}get softNearFade(){return this.rendererSettings.softNearFade}set softNearFade(t){this.rendererSettings.softNearFade=t,this.neededToUpdateRender=!0}get softFarFade(){return this.rendererSettings.softFarFade}set softFarFade(t){this.rendererSettings.softFarFade=t,this.neededToUpdateRender=!0}get instancingGeometry(){return this.rendererSettings.instancingGeometry}set instancingGeometry(t){this.restart(),this.particles.length=0,this.rendererSettings.instancingGeometry=t,this.neededToUpdateRender=!0}get renderMode(){return this.rendererSettings.renderMode}set renderMode(t){if(this.rendererSettings.renderMode!==t){let e=!1;switch(this.rendererSettings.renderMode===b.Trail&&(e=!0),this.rendererSettings.renderMode===b.Mesh&&(this.startRotation=new F(0)),t){case b.Trail:this.rendererEmitterSettings={startLength:new F(30),followLocalOrigin:!1},e=!0;break;case b.Mesh:this.rendererEmitterSettings={geometry:re},this.startRotation=new Ys(new _(0,1,0),new F(0));break;case b.StretchedBillBoard:this.rendererEmitterSettings={speedFactor:0,lengthFactor:2},this.rendererSettings.instancingGeometry=re;break;case b.BillBoard:case b.VerticalBillBoard:case b.HorizontalBillBoard:this.rendererEmitterSettings={},this.rendererSettings.instancingGeometry=re}this.rendererSettings.renderMode=t,e&&(this.restart(),this.particles.length=0),this.neededToUpdateRender=!0}}get renderOrder(){return this.rendererSettings.renderOrder}set renderOrder(t){this.rendererSettings.renderOrder=t,this.neededToUpdateRender=!0}get blending(){return this.rendererSettings.material.blending}set blending(t){this.rendererSettings.material.blending=t,this.neededToUpdateRender=!0}constructor(t){if(this.temp=new _,this.travelDistance=0,this.normalMatrix=new Tt,this.memory=[],this.listeners={},this.firstTimeUpdate=!0,this.autoDestroy=t.autoDestroy===void 0?!1:t.autoDestroy,this.duration=t.duration??1,this.looping=t.looping===void 0?!0:t.looping,this.prewarm=t.prewarm===void 0?!1:t.prewarm,this.startLife=t.startLife??new F(5),this.startSpeed=t.startSpeed??new F(0),this.startRotation=t.startRotation??new F(0),this.startSize=t.startSize??new F(1),this.startColor=t.startColor??new Qt(new mt(1,1,1,1)),this.emissionOverTime=t.emissionOverTime??new F(10),this.emissionOverDistance=t.emissionOverDistance??new F(0),this.emissionBursts=t.emissionBursts??[],this.onlyUsedByOther=t.onlyUsedByOther??!1,this.emitterShape=t.shape??new hi,this.behaviors=t.behaviors??new Array,this.worldSpace=t.worldSpace??!1,this.rendererEmitterSettings=t.rendererEmitterSettings??{},t.renderMode===b.StretchedBillBoard){const e=this.rendererEmitterSettings;t.speedFactor!==void 0&&(e.speedFactor=t.speedFactor),e.speedFactor=e.speedFactor??0,e.lengthFactor=e.lengthFactor??0}this.rendererSettings={instancingGeometry:t.instancingGeometry??re,renderMode:t.renderMode??b.BillBoard,renderOrder:t.renderOrder??0,material:t.material,uTileCount:t.uTileCount??1,vTileCount:t.vTileCount??1,blendTiles:t.blendTiles??!1,softParticles:t.softParticles??!1,softNearFade:t.softNearFade??0,softFarFade:t.softFarFade??0,layers:t.layers??new ae},this.neededToUpdateRender=!0,this.particles=new Array,this.startTileIndex=t.startTileIndex||new F(0),this.emitter=new Gn(this),this.paused=!1,this.particleNum=0,this.emissionState={isBursting:!1,burstParticleIndex:0,burstParticleCount:0,burstIndex:0,burstWaveIndex:0,time:0,waitEmiting:0,travelDistance:0},this.emissionBursts.forEach(e=>e.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1}pause(){this.paused=!0}play(){this.paused=!1}stop(){this.restart(),this.pause()}spawn(t,e,i){Be.setFromRotationMatrix(i);const s=Xn,r=Be,o=Hn;i.decompose(s,r,o);for(let h=0;h<t;h++){for(e.burstParticleIndex=h,this.particleNum++;this.particles.length<this.particleNum;)this.rendererSettings.renderMode===b.Trail?this.particles.push(new Mi):this.particles.push(new xn);const a=this.particles[this.particleNum-1];if(a.reset(),a.speedModifier=1,this.startColor.startGen(a.memory),this.startColor.genColor(a.memory,a.startColor,this.emissionState.time),a.color.copy(a.startColor),this.startSpeed.startGen(a.memory),a.startSpeed=this.startSpeed.genValue(a.memory,e.time/this.duration),this.startLife.startGen(a.memory),a.life=this.startLife.genValue(a.memory,e.time/this.duration),a.age=0,this.startSize.startGen(a.memory),this.startSize.type==="vec3function")this.startSize.genValue(a.memory,a.startSize,e.time/this.duration);else{const l=this.startSize.genValue(a.memory,e.time/this.duration);a.startSize.set(l,l,l)}if(this.startTileIndex.startGen(a.memory),a.uvTile=this.startTileIndex.genValue(a.memory),a.size.copy(a.startSize),this.rendererSettings.renderMode===b.Mesh||this.rendererSettings.renderMode===b.BillBoard||this.rendererSettings.renderMode===b.VerticalBillBoard||this.rendererSettings.renderMode===b.HorizontalBillBoard||this.rendererSettings.renderMode===b.StretchedBillBoard){const l=a;this.startRotation.startGen(a.memory),this.rendererSettings.renderMode===b.Mesh?(l.rotation instanceof H||(l.rotation=new H),this.startRotation.type==="rotation"?this.startRotation.genValue(a.memory,l.rotation,1,e.time/this.duration):l.rotation.setFromAxisAngle(qn,this.startRotation.genValue(l.memory,e.time/this.duration))):this.startRotation.type==="rotation"?l.rotation=0:l.rotation=this.startRotation.genValue(l.memory,e.time/this.duration)}else if(this.rendererSettings.renderMode===b.Trail){const l=a;this.rendererEmitterSettings.startLength.startGen(l.memory),l.length=this.rendererEmitterSettings.startLength.genValue(l.memory,e.time/this.duration)}if(this.emitterShape.initialize(a,e),this.rendererSettings.renderMode===b.Trail&&this.rendererEmitterSettings.followLocalOrigin){const l=a;l.localPosition=new _().copy(l.position)}this.worldSpace?(a.position.applyMatrix4(i),a.startSize.multiply(o).abs(),a.size.copy(a.startSize),a.velocity.multiply(o).applyMatrix3(this.normalMatrix),a.rotation&&a.rotation instanceof H&&a.rotation.multiplyQuaternions(Be,a.rotation)):this.onlyUsedByOther&&(a.parentMatrix=i);for(let l=0;l<this.behaviors.length;l++)this.behaviors[l].initialize(a,this)}}endEmit(){this.emitEnded=!0,this.autoDestroy&&(this.markForDestroy=!0),this.fire({type:"emitEnd",particleSystem:this})}dispose(){this._renderer&&this._renderer.deleteSystem(this),this.emitter.dispose(),this.emitter.parent&&this.emitter.parent.remove(this.emitter),this.fire({type:"destroy",particleSystem:this})}restart(){this.memory.length=0,this.paused=!1,this.particleNum=0,this.emissionState.isBursting=!1,this.emissionState.burstIndex=0,this.emissionState.burstWaveIndex=0,this.emissionState.time=0,this.emissionState.waitEmiting=0,this.behaviors.forEach(t=>{t.reset()}),this.emitEnded=!1,this.markForDestroy=!1,this.prewarmed=!1,this.emissionBursts.forEach(t=>t.count.startGen(this.memory)),this.emissionOverDistance.startGen(this.memory)}update(t){if(this.paused)return;let e=this.emitter;for(;e.parent;)e=e.parent;if(e.type!=="Scene"){this.dispose();return}if(this.firstTimeUpdate&&(this.firstTimeUpdate=!1,this.emitter.updateWorldMatrix(!0,!1)),this.emitEnded&&this.particleNum===0){this.markForDestroy&&this.emitter.parent&&this.dispose();return}if(this.looping&&this.prewarm&&!this.prewarmed){this.prewarmed=!0;for(let i=0;i<this.duration*_s;i++)this.update(1/_s)}t>.1&&(t=.1),this.neededToUpdateRender&&(this._renderer&&this._renderer.updateSystem(this),this.neededToUpdateRender=!1),this.onlyUsedByOther||this.emit(t,this.emissionState,this.emitter.matrixWorld),this.emitterShape.update(this,t);for(let i=0;i<this.behaviors.length;i++){this.behaviors[i].frameUpdate(t);for(let s=0;s<this.particleNum;s++)this.particles[s].died||this.behaviors[i].update(this.particles[s],t)}for(let i=0;i<this.particleNum;i++)this.rendererEmitterSettings.followLocalOrigin&&this.particles[i].localPosition?(this.particles[i].position.copy(this.particles[i].localPosition),this.particles[i].parentMatrix?this.particles[i].position.applyMatrix4(this.particles[i].parentMatrix):this.particles[i].position.applyMatrix4(this.emitter.matrixWorld)):this.particles[i].position.addScaledVector(this.particles[i].velocity,t*this.particles[i].speedModifier),this.particles[i].age+=t;if(this.rendererSettings.renderMode===b.Trail)for(let i=0;i<this.particleNum;i++)this.particles[i].update();for(let i=0;i<this.particleNum;i++){const s=this.particles[i];s.died&&(!(s instanceof Mi)||s.previous.length===0)&&(this.particles[i]=this.particles[this.particleNum-1],this.particles[this.particleNum-1]=s,this.particleNum--,i--,this.fire({type:"particleDied",particleSystem:this,particle:s}))}}emit(t,e,i){e.time>this.duration&&(this.looping?(e.time-=this.duration,e.burstIndex=0,this.behaviors.forEach(r=>{r.reset()})):!this.emitEnded&&!this.onlyUsedByOther&&this.endEmit()),this.normalMatrix.getNormalMatrix(i);const s=Math.ceil(e.waitEmiting);for(this.spawn(s,e,i),e.waitEmiting-=s;e.burstIndex<this.emissionBursts.length&&this.emissionBursts[e.burstIndex].time<=e.time;){if(Math.random()<this.emissionBursts[e.burstIndex].probability){const r=this.emissionBursts[e.burstIndex].count.genValue(this.memory,this.time);e.isBursting=!0,e.burstParticleCount=r,this.spawn(r,e,i),e.isBursting=!1}e.burstIndex++}if(!this.emitEnded&&(e.waitEmiting+=t*this.emissionOverTime.genValue(this.memory,e.time/this.duration),e.previousWorldPos!=null)){this.temp.set(i.elements[12],i.elements[13],i.elements[14]),e.travelDistance+=e.previousWorldPos.distanceTo(this.temp);const r=this.emissionOverDistance.genValue(this.memory,e.time/this.duration);if(e.travelDistance*r>0){const o=Math.floor(e.travelDistance*r);e.travelDistance-=o/r,e.waitEmiting+=o}}e.previousWorldPos===void 0&&(e.previousWorldPos=new _),e.previousWorldPos.set(i.elements[12],i.elements[13],i.elements[14]),e.time+=t}toJSON(t,e={}){if((t===void 0||typeof t=="string")&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}}),t.materials[this.rendererSettings.material.uuid]=this.rendererSettings.material.toJSON(t),e.useUrlForImage&&this.texture?.source!==void 0){const r=this.texture.source;t.images[r.uuid]={uuid:r.uuid,url:this.texture.image.url}}let i;this.renderMode===b.Trail?i={startLength:this.rendererEmitterSettings.startLength.toJSON(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===b.Mesh?i={}:this.renderMode===b.StretchedBillBoard?i={speedFactor:this.rendererEmitterSettings.speedFactor,lengthFactor:this.rendererEmitterSettings.lengthFactor}:i={};const s=this.rendererSettings.instancingGeometry;return t.geometries&&!t.geometries[s.uuid]&&(t.geometries[s.uuid]=s.toJSON()),{version:"3.0",autoDestroy:this.autoDestroy,looping:this.looping,prewarm:this.prewarm,duration:this.duration,shape:this.emitterShape.toJSON(),startLife:this.startLife.toJSON(),startSpeed:this.startSpeed.toJSON(),startRotation:this.startRotation.toJSON(),startSize:this.startSize.toJSON(),startColor:this.startColor.toJSON(),emissionOverTime:this.emissionOverTime.toJSON(),emissionOverDistance:this.emissionOverDistance.toJSON(),emissionBursts:this.emissionBursts.map(r=>({time:r.time,count:r.count.toJSON(),probability:r.probability,interval:r.interval,cycle:r.cycle})),onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry.uuid,renderOrder:this.renderOrder,renderMode:this.renderMode,rendererEmitterSettings:i,material:this.rendererSettings.material.uuid,layers:this.layers.mask,startTileIndex:this.startTileIndex.toJSON(),uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.rendererSettings.softParticles,softFarFade:this.rendererSettings.softFarFade,softNearFade:this.rendererSettings.softNearFade,behaviors:this.behaviors.map(r=>r.toJSON()),worldSpace:this.worldSpace}}static fromJSON(t,e,i){const s=vn(t.shape,e);let r;if(t.renderMode===b.Trail){const a=t.rendererEmitterSettings;r={startLength:a.startLength!=null?U(a.startLength):new F(30),followLocalOrigin:a.followLocalOrigin}}else t.renderMode===b.Mesh?r={}:t.renderMode===b.StretchedBillBoard?(r=t.rendererEmitterSettings,t.speedFactor!=null&&(r.speedFactor=t.speedFactor)):r={};const o=new ae;t.layers&&(o.mask=t.layers);const h=new Fi({autoDestroy:t.autoDestroy,looping:t.looping,prewarm:t.prewarm,duration:t.duration,shape:s,startLife:U(t.startLife),startSpeed:U(t.startSpeed),startRotation:ve(t.startRotation),startSize:ve(t.startSize),startColor:Vi(t.startColor),emissionOverTime:U(t.emissionOverTime),emissionOverDistance:U(t.emissionOverDistance),emissionBursts:t.emissionBursts?.map(a=>({time:a.time,count:typeof a.count=="number"?new F(a.count):U(a.count),probability:a.probability??1,interval:a.interval??.1,cycle:a.cycle??1})),onlyUsedByOther:t.onlyUsedByOther,instancingGeometry:e.geometries[t.instancingGeometry],renderMode:t.renderMode,rendererEmitterSettings:r,renderOrder:t.renderOrder,layers:o,material:t.material?e.materials[t.material]:t.texture?new fe({map:e.textures[t.texture],transparent:t.transparent??!0,blending:t.blending,side:2}):new fe({color:16777215,transparent:!0,blending:2,side:2}),startTileIndex:typeof t.startTileIndex=="number"?new F(t.startTileIndex):U(t.startTileIndex),uTileCount:t.uTileCount,vTileCount:t.vTileCount,blendTiles:t.blendTiles,softParticles:t.softParticles,softFarFade:t.softFarFade,softNearFade:t.softNearFade,behaviors:[],worldSpace:t.worldSpace});return h.behaviors=t.behaviors.map(a=>{const l=En(a,h);return l&&l.type==="EmitSubParticleSystem"&&(i[a.subParticleSystem]=l),l}).filter(a=>a!==null),h}addBehavior(t){this.behaviors.push(t)}getRendererSettings(){return this.rendererSettings}addEventListener(t,e){this.listeners[t]||(this.listeners[t]=[]),this.listeners[t].push(e)}removeAllEventListeners(t){this.listeners[t]&&(this.listeners[t]=[])}removeEventListener(t,e){if(this.listeners[t]){const i=this.listeners[t].indexOf(e);i!==-1&&this.listeners[t].splice(i,1)}}fire(t){this.listeners[t.type]&&this.listeners[t.type].forEach(e=>e(t))}clone(){const t=[];for(const r of this.emissionBursts){const o={};Object.assign(o,r),t.push(o)}const e=[];for(const r of this.behaviors)e.push(r.clone());let i;this.renderMode===b.Trail?i={startLength:this.rendererEmitterSettings.startLength.clone(),followLocalOrigin:this.rendererEmitterSettings.followLocalOrigin}:this.renderMode===b.StretchedBillBoard?i={lengthFactor:this.rendererEmitterSettings.lengthFactor,speedFactor:this.rendererEmitterSettings.speedFactor}:i={};const s=new ae;return s.mask=this.layers.mask,new Fi({autoDestroy:this.autoDestroy,looping:this.looping,duration:this.duration,shape:this.emitterShape.clone(),startLife:this.startLife.clone(),startSpeed:this.startSpeed.clone(),startRotation:this.startRotation.clone(),startSize:this.startSize.clone(),startColor:this.startColor.clone(),emissionOverTime:this.emissionOverTime.clone(),emissionOverDistance:this.emissionOverDistance.clone(),emissionBursts:t,onlyUsedByOther:this.onlyUsedByOther,instancingGeometry:this.rendererSettings.instancingGeometry,renderMode:this.renderMode,renderOrder:this.renderOrder,rendererEmitterSettings:i,material:this.rendererSettings.material,startTileIndex:this.startTileIndex,uTileCount:this.uTileCount,vTileCount:this.vTileCount,blendTiles:this.blendTiles,softParticles:this.softParticles,softFarFade:this.softFarFade,softNearFade:this.softNearFade,behaviors:e,worldSpace:this.worldSpace,layers:s})}};function kt(n,t){return{buffers:n,bytesPerInstance:n.reduce((e,i)=>e+i.stride*(i.half?2:4),0),...t}}var Qs=kt([{stride:12,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"rotation",itemSize:1,offset:3},{name:"size",itemSize:3,offset:4},{name:"uvTile",itemSize:1,offset:7},{name:"color",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,size:{buffer:0,offset:4},uvTile:{buffer:0,offset:7},color:{buffer:0,offset:8},velocity:null}),$n=kt([{stride:16,half:!1,attributes:[...Qs.buffers[0].attributes,{name:"velocity",itemSize:4,offset:12}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,size:{buffer:0,offset:4},uvTile:{buffer:0,offset:7},color:{buffer:0,offset:8},velocity:{buffer:0,offset:12}}),Wn=kt([{stride:16,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"uvTile",itemSize:1,offset:3},{name:"rotation",itemSize:4,offset:4},{name:"size",itemSize:3,offset:8},{name:"color",itemSize:4,offset:12}]}],{offset:{buffer:0,offset:0},uvTile:{buffer:0,offset:3},rotation:{buffer:0,offset:4},rotationSize:4,size:{buffer:0,offset:8},color:{buffer:0,offset:12},velocity:null}),Bi=kt([{stride:5,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"rotation",itemSize:1,offset:3},{name:"uvTile",itemSize:1,offset:4}]},{stride:8,half:!0,attributes:[{name:"color",itemSize:4,offset:0},{name:"size",itemSize:4,offset:4}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,uvTile:{buffer:0,offset:4},color:{buffer:1,offset:0},size:{buffer:1,offset:4},velocity:null}),Zn=kt([Bi.buffers[0],{stride:12,half:!0,attributes:[...Bi.buffers[1].attributes,{name:"velocity",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},rotation:{buffer:0,offset:3},rotationSize:1,uvTile:{buffer:0,offset:4},color:{buffer:1,offset:0},size:{buffer:1,offset:4},velocity:{buffer:1,offset:8}}),Qn=kt([{stride:4,half:!1,attributes:[{name:"offset",itemSize:3,offset:0},{name:"uvTile",itemSize:1,offset:3}]},{stride:12,half:!0,attributes:[{name:"rotation",itemSize:4,offset:0},{name:"color",itemSize:4,offset:4},{name:"size",itemSize:4,offset:8}]}],{offset:{buffer:0,offset:0},uvTile:{buffer:0,offset:3},rotation:{buffer:1,offset:0},rotationSize:4,color:{buffer:1,offset:4},size:{buffer:1,offset:8},velocity:null});function Kn(){return typeof globalThis.Float16Array=="function"}function ws(n,t={}){const e=t.halfFloat===!0&&Kn();switch(n){case b.Mesh:return e?Qn:Wn;case b.StretchedBillBoard:return e?Zn:$n;case b.BillBoard:case b.HorizontalBillBoard:case b.VerticalBillBoard:return e?Bi:Qs;default:throw new Error("render mode unavailable")}}var zs={stride:17,position:0,previous:3,next:6,side:9,width:10,uv:11,color:13,attributes:[{name:"position",itemSize:3,offset:0},{name:"previous",itemSize:3,offset:3},{name:"next",itemSize:3,offset:6},{name:"side",itemSize:1,offset:9},{name:"width",itemSize:1,offset:10},{name:"uv",itemSize:2,offset:11},{name:"color",itemSize:4,offset:13}]},jn=class extends Zs{get instanceBuffer(){return this.instanceBuffers[0]}constructor(n){super(n),this.instanceBuffers=[],this.scratch_=null,this.repack_=null,this.vector_=new _,this.vector2_=new _,this.vector3_=new _,this.quaternion_=new H,this.quaternion2_=new H,this.quaternion3_=new H,this.rotationMat_=new Tt,this.rotationMat2_=new Tt,this.maxParticles=1e3,this.layout=ws(n.renderMode)}get fullLayout(){return ws(this.settings.renderMode)}buildExpandableBuffers(){this.instanceBuffers=this.layout.buffers.map(t=>{const e=this.maxParticles*t.stride,i=t.half?new globalThis.Float16Array(e):new Float32Array(e),s=new xr(i,t.stride,1);s.setUsage(Ve);for(const r of t.attributes)this.geometry.setAttribute(r.name,new Rs(s,r.itemSize,r.offset));return s});const n=this.fullLayout;if(this.layout!==n){this.scratch_=new Float32Array(this.maxParticles*n.buffers[0].stride);const t=n.buffers[0].attributes,e=[];this.layout.buffers.forEach((i,s)=>{for(const r of i.attributes){const o=t.find(h=>h.name===r.name);e.push(s,r.offset,o.offset,Math.min(r.itemSize,o.itemSize))}}),this.repack_=new Int32Array(e)}else this.scratch_=null,this.repack_=null}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new yr,this.geometry.instanceCount=0,this.geometry.setIndex(this.settings.instancingGeometry.getIndex()),this.settings.instancingGeometry.hasAttribute("normal")&&this.geometry.setAttribute("normal",this.settings.instancingGeometry.getAttribute("normal")),this.geometry.setAttribute("position",this.settings.instancingGeometry.getAttribute("position")),this.settings.instancingGeometry.hasAttribute("uv")&&this.geometry.setAttribute("uv",this.settings.instancingGeometry.getAttribute("uv")),this.buildExpandableBuffers()}expandBuffers(n){for(;n>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}update(){const n=this.collectVisibleSystems();let t=0;for(let d=0;d<n.length;d++)t+=n[d].particleNum;t>this.maxParticles&&this.expandBuffers(t);const e=this.fullLayout,i=e.buffers[0].stride,s=e.offset.offset,r=e.rotation.offset,o=e.size.offset,h=e.uvTile.offset,a=e.color.offset,l=e.velocity?e.velocity.offset:-1,u=this.settings.renderMode===b.Mesh,c=this.scratch_??this.instanceBuffers[0].array;let m=0;for(let d=0;d<n.length;d++){const f=n[d],p=f.emitter;p.updateMatrixWorld&&(p.updateWorldMatrix(!0,!1),p.updateMatrixWorld(!0));const v=f.particles,y=f.particleNum,z=this.quaternion2_,M=this.vector2_,g=this.vector3_;f.emitter.matrixWorld.decompose(M,z,g),this.rotationMat_.setFromMatrix4(f.emitter.matrixWorld);const x=f.worldSpace,w=f.emitter.matrixWorld.elements,S=Math.abs(g.x),P=Math.abs(g.y),C=Math.abs(g.z);let E=0,R=0;l>=0&&(E=f.rendererEmitterSettings.speedFactor,E===0&&(E=.001),R=f.rendererEmitterSettings.lengthFactor);for(let Y=0;Y<y;Y++,m++){const A=v[Y],T=m*i;if(u){let N;if(x)N=A.rotation;else{let W;A.parentMatrix?W=this.quaternion3_.setFromRotationMatrix(A.parentMatrix):W=z,N=this.quaternion_,N.copy(W).multiply(A.rotation)}c[T+r]=N.x,c[T+r+1]=N.y,c[T+r+2]=N.z,c[T+r+3]=N.w}else c[T+r]=A.rotation;const I=A.position,J=A.size;if(x)c[T+s]=I.x,c[T+s+1]=I.y,c[T+s+2]=I.z,c[T+o]=J.x,c[T+o+1]=J.y,c[T+o+2]=J.z;else{const N=A.parentMatrix?A.parentMatrix.elements:w,W=I.x,Q=I.y,K=I.z,Z=1/(N[3]*W+N[7]*Q+N[11]*K+N[15]);c[T+s]=(N[0]*W+N[4]*Q+N[8]*K+N[12])*Z,c[T+s+1]=(N[1]*W+N[5]*Q+N[9]*K+N[13])*Z,c[T+s+2]=(N[2]*W+N[6]*Q+N[10]*K+N[14])*Z,A.parentMatrix?(c[T+o]=J.x,c[T+o+1]=J.y,c[T+o+2]=J.z):(c[T+o]=J.x*S,c[T+o+1]=J.y*P,c[T+o+2]=J.z*C)}const $=A.color;if(c[T+a]=$.x,c[T+a+1]=$.y,c[T+a+2]=$.z,c[T+a+3]=$.w,c[T+h]=A.uvTile,l>=0){let N;x?N=A.velocity:(N=this.vector_,A.parentMatrix?(this.rotationMat2_.setFromMatrix4(A.parentMatrix),N.copy(A.velocity).applyMatrix3(this.rotationMat2_)):N.copy(A.velocity).applyMatrix3(this.rotationMat_)),c[T+l]=N.x*E,c[T+l+1]=N.y*E,c[T+l+2]=N.z*E,c[T+l+3]=R}}}if(this.geometry.instanceCount=m,this.repack_!==null&&this.repack(m,i),m>0)for(let d=0;d<this.instanceBuffers.length;d++){const f=this.instanceBuffers[d];f.clearUpdateRanges(),f.addUpdateRange(0,m*this.layout.buffers[d].stride),f.needsUpdate=!0}}repack(n,t){const e=this.scratch_,i=this.repack_,s=this.layout.buffers;for(let r=0;r<i.length;r+=4){const o=i[r],h=this.instanceBuffers[o].array,a=s[o].stride,l=i[r+1],u=i[r+2],c=i[r+3];for(let m=0;m<n;m++){const d=m*a+l,f=m*t+u;for(let p=0;p<c;p++)h[d+p]=e[f+p]}}}dispose(){this.geometry.dispose()}},to=class extends Zs{constructor(n){super(n),this.vector_=new _,this.vector2_=new _,this.vector3_=new _,this.quaternion_=new H,this.maxParticles=1e4}setupBuffers(){this.geometry&&this.geometry.dispose(),this.geometry=new Fs,this.geometry.setDrawRange(0,0);const n=this.maxParticles*2,t=n<=65536?new Uint16Array(this.maxParticles*6):new Uint32Array(this.maxParticles*6);this.indexBuffer=new Or(t,1),this.indexBuffer.setUsage(Ve),this.geometry.setIndex(this.indexBuffer);const e=zs;this.vertexBuffer=new Mr(new Float32Array(n*e.stride),e.stride),this.vertexBuffer.setUsage(Ve);for(const i of e.attributes)this.geometry.setAttribute(i.name,new Rs(this.vertexBuffer,i.itemSize,i.offset))}expandBuffers(n){for(;n>=this.maxParticles;)this.maxParticles*=2;this.setupBuffers()}update(){let n=0,t=0,e=0;const i=this.collectVisibleSystems();for(let M=0;M<i.length;M++){const g=i[M];for(let x=0;x<g.particleNum;x++)e+=g.particles[x].previous.length*2}e>this.maxParticles&&this.expandBuffers(e);const s=zs,r=s.stride,o=s.position,h=s.previous,a=s.next,l=s.side,u=s.width,c=s.uv,m=s.color,d=this.vertexBuffer.array,f=this.indexBuffer.array,p=this.settings.uTileCount,v=this.settings.vTileCount,y=1/p,z=1/v;for(let M=0;M<i.length;M++){const g=i[M],x=g.emitter;x.updateMatrixWorld&&(x.updateWorldMatrix(!0,!1),x.updateMatrixWorld(!0));const w=this.quaternion_,S=this.vector2_,P=this.vector3_;g.emitter.matrixWorld.decompose(S,w,P);const C=(Math.abs(P.x)+Math.abs(P.y)+Math.abs(P.z))/3,E=g.worldSpace,R=g.emitter.matrixWorld.elements,Y=g.particles,A=g.particleNum;for(let T=0;T<A;T++){const I=Y[T],J=I.uvTile%v,$=Math.floor(I.uvTile/v+.001),N=E?null:I.parentMatrix?I.parentMatrix.elements:R,W=E||I.parentMatrix?1:C,Q=I.previous.length,K=I.previous.values();let Z=K.next(),ct=Z.value,it=ct;Z.done||(Z=K.next());let nt;Z.value!==void 0?nt=Z.value:nt=it;for(let q=0;q<Q;q++,n+=2){const st=n*r,ot=st+r;Ie(d,st+o,ot+o,it.position,N),Ie(d,st+h,ot+h,ct.position,N),Ie(d,st+a,ot+a,nt.position,N),d[st+l]=1,d[ot+l]=-1;const Ot=it.size*W;d[st+u]=Ot,d[ot+u]=Ot;const Nt=(q/Q+J)*y;d[st+c]=Nt,d[st+c+1]=(v-$-1)*z,d[ot+c]=Nt,d[ot+c+1]=(v-$)*z;const ut=it.color;if(d[st+m]=ut.x,d[st+m+1]=ut.y,d[st+m+2]=ut.z,d[st+m+3]=ut.w,d[ot+m]=ut.x,d[ot+m+1]=ut.y,d[ot+m+2]=ut.z,d[ot+m+3]=ut.w,q+1<Q){const vt=t*3;f[vt]=n,f[vt+1]=n+1,f[vt+2]=n+2,f[vt+3]=n+2,f[vt+4]=n+1,f[vt+5]=n+3,t+=2}ct=it,it=nt,Z.done||(Z=K.next(),Z.value!==void 0&&(nt=Z.value))}}}this.vertexBuffer.clearUpdateRanges(),this.vertexBuffer.addUpdateRange(0,n*r),this.vertexBuffer.needsUpdate=!0,this.indexBuffer.clearUpdateRanges(),this.indexBuffer.addUpdateRange(0,t*3),this.indexBuffer.needsUpdate=!0,this.geometry.setDrawRange(0,t*3)}dispose(){this.geometry.dispose()}};function Ie(n,t,e,i,s){let r=i.x,o=i.y,h=i.z;if(s!==null){const a=1/(s[3]*r+s[7]*o+s[11]*h+s[15]),l=(s[0]*r+s[4]*o+s[8]*h+s[12])*a,u=(s[1]*r+s[5]*o+s[9]*h+s[13])*a,c=(s[2]*r+s[6]*o+s[10]*h+s[14])*a;r=l,o=u,h=c}n[t]=r,n[t+1]=o,n[t+2]=h,n[e]=r,n[e+1]=o,n[e+2]=h}var ne=`

#include <common>
#include <color_pars_fragment>
#include <map_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
#include <alphatest_pars_fragment>

#include <tile_pars_fragment>
#include <soft_pars_fragment>

void main() {

    #include <clipping_planes_fragment>
    
    vec3 outgoingLight = vec3( 0.0 );
    vec4 diffuseColor = vColor;
    
    #include <logdepthbuf_fragment>
    
    #include <tile_fragment>
    #include <alphatest_fragment>

    outgoingLight = diffuseColor.rgb;
    
    #ifdef USE_COLOR_AS_ALPHA
    gl_FragColor = vec4( outgoingLight, diffuseColor.r );
    #else
    gl_FragColor = vec4( outgoingLight, diffuseColor.a );
    #endif
    
    #include <soft_fragment>
    #include <tonemapping_fragment>
}
`,eo=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;

void main() {
	
    vec2 alignedPosition = position.xy * size.xy;
    
    vec2 rotatedPosition;
    rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
    rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
#ifdef HORIZONTAL
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.x += rotatedPosition.x;
    mvPosition.z -= rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
#elif defined(VERTICAL)
    vec4 mvPosition = modelMatrix * vec4( offset, 1.0 );
    mvPosition.y += rotatedPosition.y;
    mvPosition = viewMatrix * mvPosition;
    mvPosition.x += rotatedPosition.x;
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    mvPosition.xy += rotatedPosition;
#endif

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>

	#include <clipping_planes_vertex>

	#include <tile_vertex>
	#include <soft_vertex>
}
`,io=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
// attribute vec4 color;

void main() {

    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;
    
    mat4 matrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);
    
    vec4 mvPosition = modelViewMatrix * (matrix * vec4( position, 1.0 ));

	vColor = color;

	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
    #include <tile_vertex>
    #include <soft_vertex>
}
`,Ji=`
#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>

attribute vec3 offset;
attribute vec4 rotation;
attribute vec3 size;
#include <tile_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

void main() {

    #include <tile_vertex>
    float x2 = rotation.x + rotation.x, y2 = rotation.y + rotation.y, z2 = rotation.z + rotation.z;
    float xx = rotation.x * x2, xy = rotation.x * y2, xz = rotation.x * z2;
    float yy = rotation.y * y2, yz = rotation.y * z2, zz = rotation.z * z2;
    float wx = rotation.w * x2, wy = rotation.w * y2, wz = rotation.w * z2;
    float sx = size.x, sy = size.y, sz = size.z;

    mat4 particleMatrix = mat4(( 1.0 - ( yy + zz ) ) * sx, ( xy + wz ) * sx, ( xz - wy ) * sx, 0.0,  // 1. column
                      ( xy - wz ) * sy, ( 1.0 - ( xx + zz ) ) * sy, ( yz + wx ) * sy, 0.0,  // 2. column
                      ( xz + wy ) * sz, ( yz - wx ) * sz, ( 1.0 - ( xx + yy ) ) * sz, 0.0,  // 3. column
                      offset.x, offset.y, offset.z, 1.0);

#include <color_vertex>
#include <morphinstance_vertex>
#include <morphcolor_vertex>
#include <batching_vertex>

#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>

	// replace defaultnormal_vertex
	vec3 transformedNormal = objectNormal;
    mat3 m = mat3( particleMatrix );
    transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
    transformedNormal = m * transformedNormal;
    transformedNormal = normalMatrix * transformedNormal;
    #ifdef FLIP_SIDED
        transformedNormal = - transformedNormal;
    #endif
    #ifdef USE_TANGENT
        vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
        #ifdef FLIP_SIDED
        transformedTangent = - transformedTangent;
        #endif
    #endif

	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>

	// replace include <project_vertex>
  vec4 mvPosition = vec4( transformed, 1.0 );
  mvPosition = modelViewMatrix * (particleMatrix * mvPosition);
	gl_Position = projectionMatrix * mvPosition;

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	
	vViewPosition = - mvPosition.xyz;
	
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
    vWorldPosition = worldPosition.xyz;
#endif
}
`,so=`
#include <common>
#include <color_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#include <tile_pars_vertex>
#include <soft_pars_vertex>

attribute vec3 offset;
attribute float rotation;
attribute vec3 size;
attribute vec4 velocity;

uniform float speedFactor;

void main() {
    float lengthFactor = velocity.w;
    float avgSize = (size.x + size.y) * 0.5;
#ifdef USE_SKEW
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;

    vec3 scaledPos = vec3(position.xy * size.xy, position.z);
    float vlength = length(viewVelocity);
    vec3 projVelocity =  dot(scaledPos, viewVelocity) * viewVelocity / vlength;
    mvPosition.xyz += scaledPos + projVelocity * (speedFactor / avgSize + lengthFactor / vlength);
#else
    vec4 mvPosition = modelViewMatrix * vec4( offset, 1.0 );
    vec3 viewVelocity = normalMatrix * velocity.xyz;
    float vlength = length(viewVelocity); 
    mvPosition.xyz += position.y * normalize(cross(mvPosition.xyz, viewVelocity)) * avgSize; // switch the cross to  match unity implementation
    mvPosition.xyz -= (position.x + 0.5) * viewVelocity * (1.0 + lengthFactor / vlength) * avgSize; // minus position.x to match unity implementation
#endif
	vColor = color;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <tile_vertex>
	#include <soft_vertex>
}
`;function Ii(n){return n===0?"uv":`uv${n}`}var ro=class extends _r{constructor(n){super(n)}onBeforeCompile(n,t){super.onBeforeCompile(n,t),n.vertexShader=Ji}},no=class extends Sr{constructor(n){super(n)}onBeforeCompile(n,t){super.onBeforeCompile(n,t),n.vertexShader=Ji}},oo=class extends jn{constructor(n){super(n),this.setupBuffers(),this.rebuildMaterial()}rebuildMaterial(){this.layers.mask=this.settings.layers.mask;const n={},t={};this.settings.material.type!=="MeshStandardMaterial"&&this.settings.material.type!=="MeshPhysicalMaterial"&&(n.map=new pt(this.settings.material.map)),this.settings.material.alphaTest&&(t.USE_ALPHATEST="",n.alphaTest=new pt(this.settings.material.alphaTest)),t.USE_UV="";const e=this.settings.uTileCount,i=this.settings.vTileCount;(e>1||i>1)&&(t.UV_TILE="",n.tileCount=new pt(new Ct(e,i))),this.settings.material.defines&&this.settings.material.defines.USE_COLOR_AS_ALPHA!==void 0&&(t.USE_COLOR_AS_ALPHA=""),this.settings.material.normalMap&&(t.USE_NORMALMAP="",t.NORMALMAP_UV=Ii(this.settings.material.normalMap.channel),n.normalMapTransform=new pt(new Tt().copy(this.settings.material.normalMap.matrix))),this.settings.material.map&&(t.USE_MAP="",this.settings.blendTiles&&(t.TILE_BLEND=""),t.MAP_UV=Ii(this.settings.material.map.channel),n.mapTransform=new pt(new Tt().copy(this.settings.material.map.matrix))),t.USE_COLOR_ALPHA="";let s;if(this.settings.softParticles){t.SOFT_PARTICLES="";const o=this.settings.softNearFade,h=1/(this.settings.softFarFade-this.settings.softNearFade);n.softParams=new pt(new Ct(o,h)),n.depthTexture=new pt(null);const a=n.projParams=new pt(new mt);s=(l,u,c)=>{a.value.set(c.near,c.far,0,0)}}let r=!1;if(this.settings.renderMode===b.BillBoard||this.settings.renderMode===b.VerticalBillBoard||this.settings.renderMode===b.HorizontalBillBoard||this.settings.renderMode===b.Mesh){let o,h;this.settings.renderMode===b.Mesh?this.settings.material.type==="MeshStandardMaterial"||this.settings.material.type==="MeshPhysicalMaterial"?(t.USE_COLOR="",o=Ji,h=ne,r=!0):(o=io,h=ne):(o=eo,h=ne),this.settings.renderMode===b.VerticalBillBoard?t.VERTICAL="":this.settings.renderMode===b.HorizontalBillBoard&&(t.HORIZONTAL="");let a=!1;this.settings.renderMode===b.Mesh&&(this.settings.material.type==="MeshStandardMaterial"?(this.material=new ro({}),this.material.copy(this.settings.material),this.material.uniforms=n,this.material.defines=t,a=!0):this.settings.material.type==="MeshPhysicalMaterial"&&(this.material=new no({}),this.material.copy(this.settings.material),this.material.uniforms=n,this.material.defines=t,a=!0)),a||(this.material=new Le({uniforms:n,defines:t,vertexShader:o,fragmentShader:h,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest,lights:r}))}else if(this.settings.renderMode===b.StretchedBillBoard)n.speedFactor=new pt(1),this.material=new Le({uniforms:n,defines:t,vertexShader:so,fragmentShader:ne,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,blending:this.settings.material.blending,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha,side:this.settings.material.side,alphaTest:this.settings.material.alphaTest,depthTest:this.settings.material.depthTest});else throw new Error("render mode unavailable");this.material&&s&&(this.material.onBeforeRender=s)}},ao=`

#include <common>
#include <tile_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

uniform sampler2D alphaMap;
uniform float useAlphaMap;
uniform float visibility;
uniform float alphaTest;

varying vec4 vColor;
    
void main() {
    #include <clipping_planes_fragment>
    #include <logdepthbuf_fragment>

    vec4 diffuseColor = vColor;
    
    #ifdef USE_MAP
    #include <tile_fragment>
    #ifndef USE_COLOR_AS_ALPHA
    #endif
    #endif
    if( useAlphaMap == 1. ) diffuseColor.a *= texture2D( alphaMap, vUv).a;
    if( diffuseColor.a < alphaTest ) discard;
    gl_FragColor = diffuseColor;

    #include <fog_fragment>
    #include <tonemapping_fragment>
}`,ho=`
#include <common>
#include <tile_pars_vertex>
#include <color_pars_vertex>
#include <clipping_planes_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <fog_pars_vertex>

attribute vec3 previous;
attribute vec3 next;
attribute float side;
attribute float width;

uniform vec2 resolution;
uniform float lineWidth;
uniform float sizeAttenuation;
    
vec2 fix(vec4 i, float aspect) {
    vec2 res = i.xy / i.w;
    res.x *= aspect;
    return res;
}
    
void main() {

    #include <tile_vertex>
    
    float aspect = resolution.x / resolution.y;

    vColor = color;

    mat4 m = projectionMatrix * modelViewMatrix;
    vec4 finalPosition = m * vec4( position, 1.0 );
    vec4 prevPos = m * vec4( previous, 1.0 );
    vec4 nextPos = m * vec4( next, 1.0 );

    vec2 currentP = fix( finalPosition, aspect );
    vec2 prevP = fix( prevPos, aspect );
    vec2 nextP = fix( nextPos, aspect );

    float w = lineWidth * width;

    vec2 dir;
    if( nextP == currentP ) dir = normalize( currentP - prevP );
    else if( prevP == currentP ) dir = normalize( nextP - currentP );
    else {
        vec2 dir1 = normalize( currentP - prevP );
        vec2 dir2 = normalize( nextP - currentP );
        dir = normalize( dir1 + dir2 );

        vec2 perp = vec2( -dir1.y, dir1.x );
        vec2 miter = vec2( -dir.y, dir.x );
        //w = clamp( w / dot( miter, perp ), 0., 4., * lineWidth * width );

    }

    //vec2 normal = ( cross( vec3( dir, 0. ) vec3( 0., 0., 1. ) ) ).xy;
    vec4 normal = vec4( -dir.y, dir.x, 0., 1. );
    normal.xy *= .5 * w;
    normal *= projectionMatrix;
    if( sizeAttenuation == 0. ) {
        normal.xy *= finalPosition.w;
        normal.xy /= ( vec4( resolution, 0., 1. ) * projectionMatrix ).xy;
    }

    finalPosition.xy += normal.xy * side;

    gl_Position = finalPosition;

    vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );

	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lo=class extends to{constructor(n){super(n),this.setupBuffers(),this.rebuildMaterial()}rebuildMaterial(){this.layers.mask=this.settings.layers.mask;const n={lineWidth:{value:1},map:{value:null},useMap:{value:0},alphaMap:{value:null},useAlphaMap:{value:0},resolution:{value:new Ct(1,1)},sizeAttenuation:{value:1},visibility:{value:1},alphaTest:{value:0}},t={};if(t.USE_UV="",t.USE_COLOR_ALPHA="",this.settings.material.map&&(t.USE_MAP="",t.MAP_UV=Ii(this.settings.material.map.channel),n.map=new pt(this.settings.material.map),n.mapTransform=new pt(new Tt().copy(this.settings.material.map.matrix))),this.settings.material.defines&&this.settings.material.defines.USE_COLOR_AS_ALPHA!==void 0&&(t.USE_COLOR_AS_ALPHA=""),this.settings.renderMode===b.Trail)this.material=new Le({uniforms:n,defines:t,vertexShader:ho,fragmentShader:ao,transparent:this.settings.material.transparent,depthWrite:!this.settings.material.transparent,side:this.settings.material.side,blending:this.settings.material.blending||2,blendDst:this.settings.material.blendDst,blendSrc:this.settings.material.blendSrc,blendEquation:this.settings.material.blendEquation,premultipliedAlpha:this.settings.material.premultipliedAlpha});else throw new Error("render mode unavailable")}},co=class Ks extends Is{constructor(){super(),this.batches=[],this.systemToBatchIndex=new Map,this.type="BatchedRenderer",this.depthTexture=null}static equals(t,e){return t.material.side===e.material.side&&t.material.blending===e.material.blending&&t.material.blendSrc===e.material.blendSrc&&t.material.blendDst===e.material.blendDst&&t.material.blendEquation===e.material.blendEquation&&t.material.premultipliedAlpha===e.material.premultipliedAlpha&&t.material.transparent===e.material.transparent&&t.material.depthTest===e.material.depthTest&&t.material.type===e.material.type&&t.material.alphaTest===e.material.alphaTest&&t.material.map===e.material.map&&t.renderMode===e.renderMode&&t.blendTiles===e.blendTiles&&t.softParticles===e.softParticles&&t.softFarFade===e.softFarFade&&t.softNearFade===e.softNearFade&&t.uTileCount===e.uTileCount&&t.vTileCount===e.vTileCount&&t.instancingGeometry===e.instancingGeometry&&t.renderOrder===e.renderOrder&&t.layers.mask===e.layers.mask}addSystem(t){t._renderer=this;const e=t.getRendererSettings();for(let s=0;s<this.batches.length;s++)if(Ks.equals(this.batches[s].settings,e)){this.batches[s].addSystem(t),this.systemToBatchIndex.set(t,s);return}const i=this.createBatch(e);this.depthTexture&&i.applyDepthTexture(this.depthTexture),i.addSystem(t),this.batches.push(i),this.systemToBatchIndex.set(t,this.batches.length-1),this.add(i)}deleteSystem(t){const e=this.systemToBatchIndex.get(t);e!=null&&(this.batches[e].removeSystem(t),this.systemToBatchIndex.delete(t))}setDepthTexture(t){this.depthTexture=t;for(const e of this.batches)e.applyDepthTexture(t)}updateSystem(t){this.deleteSystem(t),this.addSystem(t)}update(t){this.systemToBatchIndex.forEach((e,i)=>{i.update(t)});for(let e=0;e<this.batches.length;e++)this.batches[e].update()}},uo=class extends co{constructor(){super()}createBatch(n){switch(n.renderMode){case b.Trail:return new lo(n);case b.Mesh:case b.BillBoard:case b.VerticalBillBoard:case b.HorizontalBillBoard:case b.StretchedBillBoard:return new oo(n)}throw new Error("render mode unavailable")}};Dn();Cn(Un);console.log("%c Particle system powered by three.quarks. https://quarks.art/","font-size: 14px; font-weight: bold;");var mo="/previews/pr-1891/_astro/fire3.lFy7OwnQ.png",fo="/previews/pr-1891/_astro/smoke.DKJcQUg-.png",js=()=>zr("quarks-renderer",()=>{console.log("RENDERER");const{autoRenderTask:n,scene:t}=Bs(),e=new uo;return t.add(e),Kt(i=>{e.update(i)},{before:n}),{renderer:e}}),po=new Set(["$$slots","$$events","$$legacy","name","children","system"]);function bs(n,t){_t(t,!0);const e=()=>dr(a,"$parent",i),[i,s]=cr();let r=Es(t,"system",15),o=ur(t,po);const{renderer:h}=js();r(new Yn({...o}));const a=mr();oe(()=>(Di(e(),"Object3D")&&e().add(r().emitter),()=>{Di(e(),"Object3D")&&e().remove(r().emitter)})),oe(()=>{t.name&&r(r().emitter.name=t.name,!0)}),oe(()=>(h.addSystem(r()),()=>{h.deleteSystem(r())}));var l=dt(),u=L(l);Me(u,()=>t.children??ue,()=>({system:r()})),B(n,l),wt(),s()}function Ts(n,t){_t(t,!0);let e=Es(t,"system",7);const i=e().emissionOverTime,s=new F(0);rr(()=>{t.active?e().emissionOverTime=i:e().emissionOverTime=s}),wt()}var yo=ht("<!> <!>",1);function vo(n,t){_t(t,!0);const e=(o,h,a)=>[o/255,h/255,a/255],i=o=>{o=o.replace(/^#/,"");const h=parseInt(o,16),a=h>>16&255,l=h>>8&255,u=h&255;return[a/255,l/255,u/255]};var s=dt(),r=L(s);lr(r,()=>Pr([fo,mo]),null,(o,h)=>{var a=V(()=>{var[d,f]=O(h);return{smokeMap:d,fireMap:f}}),l=V(()=>O(a).smokeMap),u=V(()=>O(a).fireMap),c=dt(),m=L(c);{let d=V(()=>90*bt);D(m,()=>k.Group,(f,p)=>{p(f,{get"rotation.x"(){return O(d)},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Thruster.svelte",index:0},children:(v,y)=>{var z=yo(),M=L(z);{const x=(I,J)=>{let $=()=>(J?.()).system;Ts(I,{get system(){return $()},get active(){return t.active}})};let w=V(()=>new fe({map:O(l),transparent:!0})),S=V(()=>new Mt(1,3)),P=V(()=>new F(2)),C=V(()=>new Mt(.2,.4)),E=V(()=>new Mt(0,360*bt)),R=V(()=>new Qt(new mt(1,1,1,1))),Y=V(()=>new F(200)),A=V(()=>new ge({radius:.05,angle:10*bt})),T=V(()=>[new xe(new Zt([[new _(...i("#493B32")),0],[new _(...e(38,38,38)),.2],[new _(1,1,1),1]],[[1,0],[0,1]])),new Se(new pe([[new Yt(1,1.1,2.1,5),0]]))]);bs(M,{get material(){return O(w)},duration:1,looping:!0,get startLife(){return O(S)},get startSpeed(){return O(P)},get startSize(){return O(C)},get startRotation(){return O(E)},get startColor(){return O(R)},worldSpace:!0,get emissionOverTime(){return O(Y)},get shape(){return O(A)},uTileCount:1,vTileCount:1,get renderMode(){return b.BillBoard},rendererEmitterSettings:{followLocalOrigin:!0},get behaviors(){return O(T)},children:x,$$slots:{default:!0}})}var g=G(M,2);{const x=(I,J)=>{let $=()=>(J?.()).system;Ts(I,{get system(){return $()},get active(){return t.active}})};let w=V(()=>new fe({map:O(u),transparent:!0,blending:2})),S=V(()=>new Mt(.2,.4)),P=V(()=>new F(2)),C=V(()=>new Mt(.2,.3)),E=V(()=>new Mt(0,360*bt)),R=V(()=>new Qt(new mt(...i("#FFFFFF"),1))),Y=V(()=>new F(150)),A=V(()=>new ge({radius:.05,angle:10*bt})),T=V(()=>[new xe(new Zt([[new _(...i("#FFFFFF")),0],[new _(...i("#FFFFFF")),1]],[[1,0],[0,1]])),new Se(new pe([[new Yt(1,1.1,1.2,3),0]]))]);bs(g,{get material(){return O(w)},duration:1,looping:!0,get startLife(){return O(S)},get startSpeed(){return O(P)},get startSize(){return O(C)},get startRotation(){return O(E)},get startColor(){return O(R)},worldSpace:!0,get emissionOverTime(){return O(Y)},get shape(){return O(A)},uTileCount:1,vTileCount:1,get renderMode(){return b.BillBoard},rendererEmitterSettings:{followLocalOrigin:!0},get behaviors(){return O(T)},children:x,$$slots:{default:!0}})}B(v,z)},$$slots:{default:!0}})})}B(o,c)}),B(n,s),wt()}var go=ht("<!> <!>",1),xo=ht("<!> <!> <!> <!>",1);function So(n,t){let e=Ht("left");const i=r=>s.find(o=>o.key===r);let s=or([]);me("keydown",de,r=>{const o=r.key;if(i(o)||!o.match(/^[a-z]$/)||r.ctrlKey||r.shiftKey||r.altKey||r.metaKey)return;const h={side:O(e),key:o,active:!1};s.push(h),At(e,O(e)==="left"?"right":"left",!0)}),me("keyup",de,r=>{const o=r.key,h=i(o);h&&(h.active=!0)}),Cr(n,{canSleep:!1,linearDamping:.4,angularDamping:5,enabledRotations:[!1,!1,!0],type:"dynamic",children:(o,h)=>{let a=()=>(h?.()).rigidBody;var l=xo(),u=L(l);Me(u,()=>t.children??ue);var c=G(u,2),m=p=>{Br(p,{get rigidBody(){return a()},linearMax:1e-5,angularMax:1e-5,get onstatic(){return t.onsleep}})};Ps(c,p=>{t.checkIsStatic&&p(m)});var d=G(c,2);Cs(d,17,()=>s,Ns,(p,v)=>{{const y=(g,x=ue)=>{vo(g,{get active(){return x()}})};let z=V(()=>O(v).side==="left"?-.5:.25),M=V(()=>O(v).side==="left"?-.25:.5);Jr(p,{get rigidBody(){return a()},get key(){return O(v).key},get min(){return O(z)},get max(){return O(M)},get active(){return O(v).active},children:y,$$slots:{default:!0}})}});var f=G(d,2);_e(f,{children:(p,v)=>{var y=dt(),z=L(y);D(z,()=>k.Mesh,(M,g)=>{g(M,{castShadow:!0,receiveShadow:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Rocket.svelte",index:0},children:(x,w)=>{var S=go(),P=L(S);D(P,()=>k.MeshStandardMaterial,(E,R)=>{R(E,{color:"red",transparent:!0,opacity:.4,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Rocket.svelte",index:1}})});var C=G(P,2);D(C,()=>k.BoxGeometry,(E,R)=>{R(E,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Rocket.svelte",index:2}})}),B(x,S)},$$slots:{default:!0}})}),B(p,y)},$$slots:{default:!0}}),B(o,l)},$$slots:{default:!0}})}var Os=ht("<!> <!>",1);function Mo(n,t){var e=dt(),i=L(e);D(i,()=>k.Group,(s,r)=>{r(s,{get position(){return t.position},get rotation(){return t.rotation},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Start.svelte",index:0},children:(o,h)=>{var a=Os(),l=L(a);Me(l,()=>t.children);var u=G(l,2);_e(u,{children:(c,m)=>{var d=dt(),f=L(d);D(f,()=>k.Mesh,(p,v)=>{v(p,{position:[0,-1.1,0],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Start.svelte",index:1},children:(y,z)=>{var M=Os(),g=L(M);D(g,()=>k.BoxGeometry,(w,S)=>{S(w,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Start.svelte",index:2}})});var x=G(g,2);D(x,()=>k.MeshStandardMaterial,(w,S)=>{S(w,{color:"red",threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Start.svelte",index:3}})}),B(y,M)},$$slots:{default:!0}})}),B(c,d)},$$slots:{default:!0}}),B(o,a)},$$slots:{default:!0}})}),B(n,e)}var _o=ht("<!> <!>",1);function wo(n,t){_t(t,!1);const e=new yt;let i=!1,s=new Us,r=new wr;Kt(()=>{s.getWorldPosition(e),e.z=r.position.z,i?r.position.lerp(e,.05):(i=!0,r.position.copy(e))}),As();var o=_o(),h=L(o);k(h,{get is(){return s},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/FollowCamera.svelte",index:0}});var a=G(h,2);Ls(a,{id:"scene",children:(l,u)=>{k(l,{get is(){return r},makeDefault:!0,position:[0,0,10],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/FollowCamera.svelte",index:1}})},$$slots:{default:!0}}),B(n,o),wt()}var zo=ht("<!> <!>",1),bo=ht("<!> <!> <!> <!> <!>",1);function To(n,t){_t(t,!0);let e=Ht(!1),i=Ht(!1);oe(()=>{O(e)&&O(i)&&t.levelcomplete()});var s=bo(),r=L(s);Mo(r,{get position(){return t.level.start.position},get rotation(){return t.level.start.rotation},children:(u,c)=>{So(u,{get checkIsStatic(){return O(e)},onsleep:()=>At(i,!0),children:d=>{wo(d,{})},$$slots:{default:!0}})},$$slots:{default:!0}});var o=G(r,2);Fr(o,{get position(){return t.level.goal.position},get rotation(){return t.level.goal.rotation},ongoal:()=>{At(e,!0)}});var h=G(o,2);Cs(h,17,()=>t.level.blocks,Ns,(u,c)=>{var m=dt(),d=L(m);D(d,()=>k.Group,(f,p)=>{p(f,{get position(){return O(c).position},get rotation(){return O(c).rotation},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Level.svelte",index:0},children:(v,y)=>{_e(v,{children:(z,M)=>{var g=dt(),x=L(g);D(x,()=>k.Mesh,(w,S)=>{S(w,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Level.svelte",index:1},children:(P,C)=>{var E=zo(),R=L(E);D(R,()=>k.BoxGeometry,(A,T)=>{T(A,{args:[1,1,1],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Level.svelte",index:2}})});var Y=G(R,2);D(Y,()=>k.MeshStandardMaterial,(A,T)=>{T(A,{color:"blue",transparent:!0,opacity:.4,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Level.svelte",index:3}})}),B(P,E)},$$slots:{default:!0}})}),B(z,g)},$$slots:{default:!0}})},$$slots:{default:!0}})}),B(u,m)});var a=G(h,2);D(a,()=>k.AmbientLight,(u,c)=>{c(u,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Level.svelte",index:4}})});var l=G(a,2);D(l,()=>k.DirectionalLight,(u,c)=>{c(u,{position:[4,10,0],castShadow:!0,"shadow.mapSize":1024,"shadow.camera.left":-10,"shadow.camera.right":10,"shadow.camera.top":10,"shadow.camera.bottom":-10,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/rapier/rocketry/Level.svelte",index:5}})}),B(n,s),wt()}var tr=class{type;position;rotation;constructor(n,t,e){this.type=n,this.position=t,this.rotation=e}},er=class{position;rotation;constructor(n,t){this.position=n,this.rotation=t}},ir=class{position;rotation;constructor(n,t){this.position=n,this.rotation=t}},sr=class{start;goal;blocks;constructor(n,t,e){this.start=n,this.goal=t,this.blocks=e}},Oo=new sr(new er([0,-1,0],[0,0,0]),new ir([3,0,0],[0,0,0]),[new tr("Box",[-3,0,0],[0,0,0])]),No=new sr(new er([0,-2,0],[0,0,0]),new ir([2,0,0],[0,0,0]),[new tr("Box",[-2,0,0],[0,0,0])]),Po=ht("<!> <!> <!>",1);function Eo(n,t){_t(t,!0);const e=[Oo,No];let i=Ht(0);const s=V(()=>e[O(i)]),r=()=>{O(i)<e.length-1&&At(i,O(i)+1)},{scene:o}=Bs();o.background=new pr("black");var h=Po(),a=L(h);Nr(a,{id:"scene"});var l=G(a,2);hr(l,()=>O(i),c=>{var m=dt(),d=L(m),f=p=>{To(p,{get level(){return O(s)},levelcomplete:r})};Ps(d,p=>{O(s)&&p(f)}),B(c,m)});var u=G(l,2);Rr(u,{}),B(n,h),wt()}function Ao(n,t){_t(t,!1),js(),As(),wt()}var Co=ht("<!> <!> <!>",1),Uo=ht('<main class="svelte-1e2szb4"><!></main>');function Do(n){var t=Uo(),e=nr(t);br(e,{children:(i,s)=>{Ur(i,{gravity:[0,-1,0],framerate:120,children:(r,o)=>{var h=Co(),a=L(h);Er(a,{});var l=G(a,2);Ao(l,{});var u=G(l,2);Eo(u,{}),B(r,h)},$$slots:{default:!0}})},$$slots:{default:!0}}),ar(t),B(n,t)}export{Do as default};
