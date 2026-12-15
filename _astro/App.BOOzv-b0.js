import{Ft as me,Gn as te,X as y,Yt as se,Zt as re,bn as ne,c as Se,d as we,et as Pe,it as n,rn as ae,tr as Re,x as T,yn as he}from"./shared.D_978q6f.js";import"./disclose-version.BxeJT8TC.js";import"./legacy.BjH71FRg.js";import{F as C,W as oe,X as ie,i as ye,lt as Ae,n as Ee,nt as I,o as Be,r as Ue,rt as Q,s as ge,tt as x,z as Fe}from"./client.Ds_bxQMP.js";import{Ao as K,Bo as U,Et as z,Hr as De,Jo as X,M as Ie,Mn as j,Ot as Ne,Ra as N,Rr as ze,Ur as Oe,a as be,ba as ke,l as S,m as Le,mi as Ge,s as ve,va as $e,vo as Qe,zo as b}from"./lib.Cscsby_T.js";import{R as Ve,V as He,vt as Me,xt as We,z as Xe}from"./bvh.svelte.C7DRYakp.js";import{t as je}from"./useDraco.Ck6xeH2I.js";import"./lib.B9eTlq1H.js";import{n as O,t as ue}from"./Pass.Dx06zwJs.js";var Y={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Ye=class extends O{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof N?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=K.clone(e.uniforms),this.material=new N({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ue(this.material)}render(e,t,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},_e=class extends O{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,a){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let l,i;this.inverse?(l=0,i=1):(l=1,i=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,l,4294967295),s.buffers.stencil.setClear(i),s.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Ke=class extends O{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ze=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const a=e.getSize(new b);this._width=a.width,this._height=a.height,t=new X(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:j}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ye(Y),this.copyPass.material.blending=0,this.timer=new Qe}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let a=!1;for(let r=0,s=this.passes.length;r<s;r++){const l=this.passes[r];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),l.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),l.needsSwap){if(a){const i=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(i.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(i.EQUAL,1,4294967295)}this.swapBuffers()}_e!==void 0&&(l instanceof _e?a=!0:l instanceof Ke&&(a=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new b);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const a=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(a,r),this.renderTarget2.setSize(a,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(a,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},W={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},qe=class extends O{constructor(){super(),this.isOutputPass=!0,this.uniforms=K.clone(W.uniforms),this.material=new $e({name:W.name,uniforms:this.uniforms,vertexShader:W.vertexShader,fragmentShader:W.fragmentShader}),this._fsQuad=new ue(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ne.getTransfer(this._outputColorSpace)==="srgb"&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Je=class extends O{constructor(e,t,a=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=a,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new z}render(e,t,a){const r=e.autoClear;e.autoClear=!1;let s,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),e.autoClear=r}},et={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},fe=class le extends O{constructor(t,a=1,r,s){super(),this.strength=a,this.radius=r,this.threshold=s,this.resolution=t!==void 0?new b(t.x,t.y):new b(256,256),this.clearColor=new z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let l=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new X(l,i,{type:j,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let o=0;o<this.nMips;o++){const f=new X(l,i,{type:j,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+o,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const g=new X(l,i,{type:j,depthBuffer:!1});g.texture.name="UnrealBloomPass.v"+o,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),l=Math.round(l/2),i=Math.round(i/2)}const c=et;this.highPassUniforms=K.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new N({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const h=[6,10,14,18,22];l=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let o=0;o<this.nMips;o++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[o])),this.separableBlurMaterials[o].uniforms.invSize.value=new b(1/l,1/i),l=Math.round(l/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const M=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=M,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=K.clone(Y.uniforms),this.blendMaterial=new N({uniforms:this.copyUniforms,vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new z,this._oldClearAlpha=1,this._basic=new Oe,this._fsQuad=new ue(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,a){let r=Math.round(t/2),s=Math.round(a/2);this.renderTargetBright.setSize(r,s);for(let l=0;l<this.nMips;l++)this.renderTargetsHorizontal[l].setSize(r,s),this.renderTargetsVertical[l].setSize(r,s),this.separableBlurMaterials[l].uniforms.invSize.value=new b(1/r,1/s),r=Math.round(r/2),s=Math.round(s/2)}render(t,a,r,s,l){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const i=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),l&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let c=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[h].uniforms.direction.value=le.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[h]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=le.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[h]),t.clear(),this._fsQuad.render(t),c=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,l&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=i}_getSeparableBlurMaterial(t){const a=[],r=t/3;for(let i=0;i<t;i++)a.push(.39894*Math.exp(-.5*i*i/(r*r))/r);const s=[],l=[];for(let i=1;i<t;i+=2){const c=a[i],h=i+1<t?a[i+1]:0,M=c+h;s.push((i*c+(i+1)*h)/M),l.push(M)}return new N({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new b(.5,.5)},direction:{value:new b(.5,.5)},centerWeight:{value:a[0]},gaussianOffsets:{value:s},gaussianWeights:{value:l}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new N({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};fe.BlurDirectionX=new b(1,0);fe.BlurDirectionY=new b(0,1);var tt=new Set(["$$slots","$$events","$$legacy","fallback","error","children","ref"]),xe=Q("<!> <!>",1),st=Q("<!> <!> <!>",1);function rt(e,t){ne(t,!0);let a=Ee(t,"ref",15),r=Ue(t,tt);const s=je(),l=We("/spaceship-tutorial/models/spaceship-transformed.glb",{dracoLoader:s}),i=Me("/spaceship-tutorial/textures/energy-beam-opacity.png");function c(o){o.transparent=!0,o.alphaToCoverage=!0,o.depthFunc=3,o.depthTest=!0,o.depthWrite=!0}l.then(o=>{c(o.materials.spaceship_racer),c(o.materials.cockpit)});var h=I(),M=T(h);C(M,()=>S.Group,(o,f)=>{f(o,ye({dispose:!1},()=>r,{threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/models/spaceship.svelte",index:0},get ref(){return a()},set ref(g){a(g)},children:(g,Z)=>{var w=xe(),_=T(w);oe(_,()=>l,v=>{var u=I(),p=T(u);ie(p,()=>t.fallback??te),x(v,u)},(v,u)=>{var p=I(),R=T(p);C(R,()=>S.Group,(F,k)=>{k(F,{scale:.003,rotation:[0,-Math.PI*.5,0],position:[.95,0,0],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/models/spaceship.svelte",index:1},children:(L,ce)=>{var G=st(),D=T(G);C(D,()=>S.Mesh,(A,E)=>{E(A,{castShadow:!0,receiveShadow:!0,get geometry(){return n(u).nodes.Cube001_spaceship_racer_0.geometry},get material(){return n(u).materials.spaceship_racer},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/models/spaceship.svelte",index:2}})});var V=y(D,2);C(V,()=>S.Mesh,(A,E)=>{E(A,{castShadow:!0,receiveShadow:!0,get geometry(){return n(u).nodes.Cube005_cockpit_0.geometry},get material(){return n(u).materials.cockpit},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/models/spaceship.svelte",index:3}})});var H=y(V,2);oe(H,()=>i,null,(A,E)=>{var $=I(),q=T($);C(q,()=>S.Mesh,(d,m)=>{m(d,{position:[0,0,-1350],"rotation.x":Math.PI*.5,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/models/spaceship.svelte",index:4},children:(B,Te)=>{var pe=xe(),de=T(pe);C(de,()=>S.CylinderGeometry,(J,ee)=>{ee(J,{args:[70,25,1600,15],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/models/spaceship.svelte",index:5}})});var Ce=y(de,2);C(Ce,()=>S.MeshBasicMaterial,(J,ee)=>{ee(J,{color:[1,.4,.02],get alphaMap(){return n(E)},transparent:!0,get blending(){return 5},get blendDst(){return 201},get blendEquation(){return 100},threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/models/spaceship.svelte",index:6}})}),x(B,pe)},$$slots:{default:!0}})}),x(A,$)}),x(L,G)},$$slots:{default:!0}})}),x(v,p)},(v,u)=>{var p=I(),R=T(p);ie(R,()=>t.error??te,()=>({error:n(u)})),x(v,p)});var P=y(_,2);ie(P,()=>t.children??te,()=>({ref:a()})),x(g,w)},$$slots:{default:!0}}))}),x(e,h),he()}var it=Q("<!> <!> <!>",1);function at(e,t){ne(t,!0);let a=350,r=["#fcaa67","#C75D59","#ffffc7","#8CC5C6","#A5898C"],s=Pe([]);const l=Me("/spaceship-tutorial/textures/star.png");function i(o,f){return o+Math.random()*(f-o)}function c(o){i(0,1)>.8?(o.position=[i(-10,-30),i(-5,5),i(6,-6)],o.length=i(1.5,15)):(o.position=[i(-15,-45),i(-10.5,1.5),i(30,-45)],o.length=i(2.5,20)),o.speed=i(19.5,42),o.color.set(r[Math.floor(Math.random()*r.length)]??"white").convertSRGBToLinear().multiplyScalar(1.3)}for(let o=0;o<a;o++){const f={id:ze.generateUUID(),position:[0,0,0],length:0,speed:0,color:new z};c(f),s.push(f)}be(o=>{for(const f of s)f.position[0]+=f.speed*o,f.position[0]>40&&c(f)});var h=I(),M=T(h);oe(M,()=>l,null,(o,f)=>{Xe(o,{limit:a,range:a,children:(g,Z)=>{var w=it(),_=T(w);C(_,()=>S.PlaneGeometry,(u,p)=>{p(u,{args:[1,.05],threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/Stars.svelte",index:0}})});var P=y(_,2);C(P,()=>S.MeshBasicMaterial,(u,p)=>{p(u,{get side(){return 2},get alphaMap(){return n(f)},transparent:!0,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/Stars.svelte",index:1}})});var v=y(P,2);Fe(v,17,()=>s,({id:u,position:p,length:R,color:F})=>u,(u,p)=>{let R=()=>n(p).position,F=()=>n(p).length,k=()=>n(p).color;{let L=ae(()=>[F(),1,1]);Ve(u,{get position(){return R()},get scale(){return n(L)},get color(){return k()}})}}),x(g,w)},$$slots:{default:!0}})}),x(e,h),he()}var ot=Q("<!> <!> <!> <!>",1);function lt(e,t){ne(t,!0);const a=()=>ge(h,"$camera",s),r=()=>ge(c,"$size",s),[s,l]=Be(),{scene:i,size:c,camera:h,renderer:M}=ve();let o,f=0,g=0,Z=new Ie(M),w,_=re(void 0),P=re(0),v=re(0);const u=new Ze(M),p=new Je(i,a()),R=new fe(new b(r().width,r().height),.275,1,0),F=new qe;u.addPass(p),u.addPass(R),u.addPass(F),me(()=>{u.setSize(r().width,r().height),R.resolution.set(r().width,r().height)}),me(()=>{p.camera=a()});const{renderStage:k}=ve();be(()=>{if(o){const d=o?.y||0;f+=(d-n(P))*.002,f*=.95,se(P,n(P)+f);const m=o.clone().sub(new U(0,n(P),0)).normalize().dot(new U(0,1,0)),B=Math.acos(m)-Math.PI*.5;g+=(B-n(v))*.01,g*=.85,se(v,n(v)+g)}w&&w.dispose(),n(_)&&(n(_).visible=!1,i.background=null,w=Z.fromScene(i,0,.1,1e3),i.background=new z("#598889").multiplyScalar(.05),n(_).visible=!0,n(_).traverse(d=>{if("material"in d){const m=d.material;"envMapIntensity"in m&&(m.envMap=w.texture,m.envMapIntensity=100,m.normalScale.set(.3,.3))}})),u.render()},{stage:k});const L=new Ge(20,20),ce=new De(L),G=new ke,D=new b;function V(d){D.x=d.clientX/window.innerWidth*2-1,D.y=-(d.clientY/window.innerHeight)*2+1,G.setFromCamera(D,a()),o=G.intersectObject(ce)[0]?.point,o&&(o.x=3)}var H=ot();Ae("pointermove",Se,V);var A=T(H);C(A,()=>S.PerspectiveCamera,(d,m)=>{m(d,{makeDefault:!0,position:[-10,6,15],fov:25,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/Scene.svelte",index:0},children:(B,Te)=>{He(B,{enableDamping:!0,enableZoom:!1,target:[0,0,0]})},$$slots:{default:!0}})});var E=y(A,2);C(E,()=>S.DirectionalLight,(d,m)=>{m(d,{intensity:1.8,position:[0,10,0],castShadow:!0,"shadow.bias":-1e-4,threlteStudio:{moduleId:"/home/runner/work/threlte/threlte/apps/docs/src/examples/tutorials/animating-a-spaceship/Scene.svelte",index:1}})});var $=y(E,2);{let d=ae(()=>[0,n(P),0]),m=ae(()=>[n(v),0,n(v),"ZXY"]);rt($,{get position(){return n(d)},get rotation(){return n(m)},get ref(){return n(_)},set ref(B){se(_,B,!0)}})}var q=y($,2);at(q,{}),x(e,H),he(),l()}var nt=Q('<div class="svelte-1tcrzz0"><!></div>');function xt(e){var t=nt(),a=we(t);Le(a,{autoRender:!1,children:(r,s)=>{lt(r,{})},$$slots:{default:!0}}),Re(t),x(e,t)}export{xt as default};
