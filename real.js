// Scanned materials (Poly Haven, CC0) and people (Microsoft Rocketbox, MIT). See CREDITS.md.
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone as skClone} from 'three/addons/utils/SkeletonUtils.js';
const A='assets/',clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
export const RL={tex:{},sky:{},mod:{},ppl:{},anim:{}};
const TL=new THREE.TextureLoader(),GL=new GLTFLoader();
// phones get half-size textures (Alessia keeps the sharp ones) so the page stays inside mobile memory limits
const small=(t,n=512)=>{const i=t.image,w=Math.max(i.width,i.height);if(w<=n)return;const c=document.createElement('canvas');c.width=i.width*n/w;c.height=i.height*n/w;c.getContext('2d').drawImage(i,0,0,c.width,c.height);t.image=c};
const LOW=matchMedia('(pointer:coarse)').matches||Math.min(innerWidth,innerHeight)<500;
const T=async(u,srgb,wrap=true,flip=true)=>{const t=await TL.loadAsync(A+u);if(LOW&&!/Female_Adult_01|mask|head_c/.test(u))small(t);if(wrap)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;t.flipY=flip;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t};
const TEX=['cobble','paving','brick','stone','plaster','slate','wood','ground','rock','bark','wool'];
const MODS={street_lamp_01:['street_lamp_01'],Lantern_01:['Lantern_01'],boulder_01:[],vintage_suitcase:['vintage_suitcase_01','vintage_suitcase_02'],wooden_crate_01:['wooden_crate_01'],painted_wooden_bench:['painted_wooden_bench'],fern_02:['fern_02']};
export const PEOPLE=['Female_Adult_01','Female_Adult_13','Female_Adult_14','Female_Adult_15','Male_Adult_02','Male_Adult_03','Male_Adult_06','Male_Child_01'];
// these heads look better without their loose strand cards
const BARE=['Male_Child_01','Male_Adult_02','Male_Adult_06'];
export async function loadReal(prog){let n=0,N=0;const jobs=[],job=p=>{N++;jobs.push(p.then(v=>{prog?.(++n/N);return v}))},put=(o,k,p)=>job(p.then(v=>o[k]=v));
 for(const k of TEX){const o=RL.tex[k]={};put(o,'c',T(`tex/${k}_c.webp`,1));put(o,'n',T(`tex/${k}_n.webp`));put(o,'r',T(`tex/${k}_r.webp`))}
 for(const k of['dusk','gold','night']){const o=RL.sky[k]={};put(o,'map',TL.loadAsync(A+`sky/${k}.webp`).then(t=>{t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.generateMipmaps=false;t.minFilter=THREE.LinearFilter;return t}));put(o,'env',fetch(A+`sky/${k}.bin`).then(r=>{if(!r.ok)throw Error('sky');return r.arrayBuffer()}).then(b=>{const src=new Uint16Array(b),d=new Uint16Array(src.length),w=256,h=128;for(let y=0;y<h;y++)d.set(src.subarray(y*w*4,(y+1)*w*4),(h-1-y)*w*4);const t=new THREE.DataTexture(d,w,h,THREE.RGBAFormat,THREE.HalfFloatType);t.mapping=THREE.EquirectangularReflectionMapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=THREE.RepeatWrapping;t.needsUpdate=true;return t}))}
 for(const k in MODS){const o=RL.mod[k]={t:{}};put(o,'g',GL.loadAsync(A+`mod/${k}.glb`).then(g=>{const r={};g.scene.traverse(m=>{if(m.isMesh)r[m.name]=m.geometry});return r}));for(const t of MODS[k]){const q=o.t[t]={};put(q,'c',T(`mod/${t}_c.webp`,1,1,false));put(q,'n',T(`mod/${t}_n.webp`,0,1,false));put(q,'r',T(`mod/${t}_r.webp`,0,1,false))}}
 for(const k of PEOPLE){const o=RL.ppl[k]={};put(o,'g',GL.loadAsync(A+`ppl/${k}.glb`).then(g=>g.scene));for(const p of['head','body']){put(o,p+'c',T(`ppl/${k}_${p}_c.webp`,1));put(o,p+'n',T(`ppl/${k}_${p}_n.webp`))}if(!BARE.includes(k))put(o,'hair',T(`ppl/${k}_opacity_c.webp`,1))}
 put(RL,'mask',T('ppl/coatmask.webp'));
 for(const s of['f','m'])put(RL.anim,s,Promise.all([fetch(A+`ppl/anim_${s}.json`).then(r=>r.json()),fetch(A+`ppl/anim_${s}.bin`).then(r=>r.arrayBuffer())]).then(([j,b])=>{const f=new Float32Array(b),o={};for(const c of j)o[c.n]=new THREE.AnimationClip(c.n,c.d,c.t.map(t=>{const times=f.slice(t.o,t.o+t.k),v=f.slice(t.o+t.k,t.o+t.k+t.k*t.z);if(t.z===3)for(let i=0;i<v.length;i+=3){v[i]=0;v[i+2]=0}return new (t.z===3?THREE.VectorKeyframeTrack:THREE.QuaternionKeyframeTrack)(t.n,times,v)}));return o}));
 await Promise.all(jobs)}

/* ---------- materials ---------- */
export function scan(M){const set=(m,k,o={})=>{const t=RL.tex[k];Object.assign(m,{map:t.c,normalMap:t.n,roughnessMap:t.r,metalness:0,roughness:o.roughness??1});m.color.set(o.color||'#fff');if(o.ns)m.normalScale.setScalar(o.ns);if(o.tile)m.userData.t=o.tile;m.needsUpdate=true};
 set(M.cobble,'cobble',{tile:3,ns:1.3,color:'#97969a',roughness:.95});set(M.paving,'paving',{tile:3.6,ns:1.1,color:'#c9c4bd',roughness:.85});set(M.brick,'brick',{tile:2.6,ns:1.2,color:'#c9b2a6'});set(M.stone,'stone',{tile:3.4,ns:1.3,color:'#d3cdc4'});set(M.plaster,'plaster',{tile:3.5,ns:1.4,color:'#e6dfd2'});set(M.slate,'slate',{tile:3.2,ns:1.4,color:'#8d949e',roughness:.8});set(M.wood,'wood',{tile:2,ns:1.2,color:'#b09a86'});set(M.rock,'rock',{tile:3,ns:1.4,color:'#b5b0a8'});
 set(M.ground,'ground',{ns:1.5});M.ground.vertexColors=true;M.bark=M.wood.clone();set(M.bark,'bark',{tile:1,ns:1.4});M.bark.userData={t:1};M.plaster.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','vec3 pa=texture2D(map,vMapUv).rgb,pb=texture2D(map,vMapUv*.31+.37).rgb;vec3 pc=mix(pa,pb,.4);diffuseColor.rgb*=mix(vec3(.62,.6,.56),pc,.42);')};M.stone2=M.stone.clone();set(M.stone2,'rock',{tile:3.2,ns:.8,color:'#c9c2b6'});M.stone2.userData={t:3.2};
 // greens and rocks are told apart by colour, so the scan is used for its light and dark only
 M.ground.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','vec4 sc=texture2D(map,vMapUv);vec4 sd=texture2D(map,vMapUv*.217);float gk=dot(sc.rgb,vec3(.3,.6,.1))*3.4;float gd=dot(sd.rgb,vec3(.3,.6,.1))*3.4;diffuseColor.rgb*=mix(vec3(gk),sc.rgb*5.,.45)*mix(.75,1.15,clamp(gd,0.,1.));')};
 for(const n in MODS){const o=RL.mod[n];for(const t of MODS[n]){const q=o.t[t];M[t]=new THREE.MeshStandardMaterial({map:q.c,normalMap:q.n,roughnessMap:q.r,roughness:1,metalness:/Lantern/.test(t)?.85:/lamp/.test(t)?.5:0,side:n==='fern_02'?THREE.DoubleSide:THREE.FrontSide});M[t].userData.t=1}}
 M.lampGlass=new THREE.MeshStandardMaterial({color:'#ffdca8',emissive:'#ffb055',emissiveIntensity:2.2,transparent:true,opacity:.75});M.lampGlass.userData.t=1}

/* ---------- sky: photographed clouds ---------- */
export const skyU={map:{value:null},rot:{value:0},gain:{value:new THREE.Color(1,1,1)}};
export const skyM=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:skyU,vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;gl_Position.z=p.w*.99999;}',
 fragmentShader:`varying vec3 d;uniform sampler2D map;uniform float rot;uniform vec3 gain;void main(){vec3 v=normalize(d);float u=atan(v.z,v.x)/6.2831853+.5+rot;float w=acos(clamp(max(v.y,-.03),-1.,1.))/3.1415926;vec3 c=textureLod(map,vec2(fract(u),1.-w/.546875),0.).rgb;gl_FragColor=vec4(c*gain,1.);
 #include <colorspace_fragment>
 }`});

/* ---------- people ---------- */
const B='Bip01_',q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),q3=new THREE.Quaternion(),v1=new THREE.Vector3(),v2=new THREE.Vector3(),v3=new THREE.Vector3();
const SKIN=(m,o={})=>new THREE.MeshPhysicalMaterial({roughness:.58,sheen:.06,sheenRoughness:.6,sheenColor:new THREE.Color('#ff8f6a'),specularIntensity:.45,...m,...o});
function mats(k,o){const p=RL.ppl[k],id=k+(o.top||'')+(o.hairC||'')+(o.skinC||'');const c=mats.c??={};if(!o.own&&c[id])return c[id];
 const uC={value:new THREE.Color('#d29a24')},body=new THREE.MeshStandardMaterial({map:p.bodyc,normalMap:p.bodyn,roughness:.86});if(o.top)body.color.set(o.top);
 if(o.own)body.onBeforeCompile=s=>{s.uniforms.uC=uC;s.uniforms.uM={value:RL.mask};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uC;uniform sampler2D uM;').replace('#include <map_fragment>','#include <map_fragment>\nfloat cm=texture2D(uM,vMapUv).r;float cl=dot(diffuseColor.rgb,vec3(.4,.5,.1));diffuseColor.rgb=mix(diffuseColor.rgb,uC*clamp(cl*2.5,0.,1.35),cm);')};
 const head=SKIN({map:p.headc,normalMap:p.headn});if(o.skinC)head.color.set(o.skinC);
 const hair=p.hair&&new THREE.MeshStandardMaterial({map:p.hair,roughness:.62,alphaTest:.42,side:THREE.DoubleSide});if(hair&&o.hairC)hair.color.set(o.hairC);
 return c[id]={body,head,opacity:hair,uC}}
export function realPerson(o,extra){const k=o.model,child=k==='Male_Child_01',fem=k[0]==='F',tpl=RL.ppl[k].g,body=skClone(tpl),g=new THREE.Group(),piv=new THREE.Group(),MM=mats(k,o),bn={};body.scale.setScalar(.01);piv.add(body);g.add(piv);g.scale.setScalar(o.h||1);
 body.traverse(m=>{if(m.isBone)bn[m.name.replace(B,'')]=m;if(m.isSkinnedMesh){if(m.name==='opacity'&&!MM.opacity){m.visible=false;return}m.material=MM[m.name]||MM.body;m.castShadow=m.receiveShadow=true;m.frustumCulled=false}});
 const mx=new THREE.AnimationMixer(body),clips=RL.anim[fem?'f':'m'],hipH=bn.Bip01?.position.y||92,rest=clips.idle.tracks.find(t=>t.name==='Bip01.position').values[1],act={};
 for(const n of['idle','walk','run']){let c=clips[n];if(Math.abs(hipH-rest)>1){c=(realPerson.cc??={})[k+n]??=(()=>{const q=c.clone();for(const t of q.tracks)if(t.name==='Bip01.position')for(let i=1;i<t.values.length;i+=3)t.values[i]*=hipH/rest;return q})()}const a=act[n]=mx.clipAction(c);a.play();a.setEffectiveWeight(n==='idle'?1:0);a.time=Math.random()*c.duration}
 const hand=new THREE.Group();g.add(hand);const W=(b,v)=>b.getWorldPosition(v);
 // turn a bone so that its child points along dir (given in the character's own space)
 const aim=(b,ch,dir,w)=>{if(w<=.001)return;b.updateWorldMatrix(true,false);ch.updateWorldMatrix(false,false);W(b,v1);W(ch,v2);v2.sub(v1).normalize();g.getWorldQuaternion(q3);v3.copy(dir).normalize().applyQuaternion(q3);q1.setFromUnitVectors(v2,v3);b.parent.getWorldQuaternion(q2);const wq=b.getWorldQuaternion(q3);wq.premultiply(q1);q2.invert().multiply(wq);b.quaternion.slerp(q2,w);b.updateWorldMatrix(false,true)};
 const D=(x,y,z)=>new THREE.Vector3(x,y,z),d={ld:D(.22,-1,.12),lf:D(.12,.05,1),ru:D(-.25,.35,1),rf:D(-.1,.75,1),fl:D(.35,.1,1),fr:D(-.35,.1,1)},P={g,J:{elL:hand},bones:bn,o,cast:0,look:0,lk:0,sp:0,lampW:0,air:0,ph:0,bl:1+Math.random()*4,
  setCoat(f){MM.uC?.value.set(f)},
  tick(dt,sp=0,m={}){this.sp=lerp(this.sp,sp,1-Math.exp(-dt*9));const s=this.sp,ws=fem?1.25:1.1,rs=2.8,r=ss(1.9,3.6,s),w=clamp(s/.8,0,1)*(1-r);act.idle.setEffectiveWeight(Math.max(0,1-w-r)*(m.fly?0:1)+(m.fly?1:0));act.walk.setEffectiveWeight(m.fly?0:w);act.run.setEffectiveWeight(m.fly?0:r);act.walk.timeScale=clamp(s/ws,.6,1.9)/(o.h||1);act.run.timeScale=clamp(s/rs,.7,1.75)/(o.h||1);
   this.ph+=dt*s*Math.PI/(.72+r*.5);mx.update(dt);this.air=lerp(this.air,m.air?1:0,1-Math.exp(-dt*12));this.lampW=lerp(this.lampW,m.lamp?1:0,1-Math.exp(-dt*8));
   if(m.fly){piv.rotation.x=1.05;piv.position.set(0,.75,-.55)}else{piv.rotation.x=0;piv.position.set(0,0,0)}
   if(this.lampW>.01&&!m.fly){aim(bn.L_UpperArm,bn.L_Forearm,d.ld,this.lampW);aim(bn.L_Forearm,bn.L_Hand,d.lf,this.lampW)}
   if(this.cast>0){this.cast-=dt;const u=clamp(this.cast*5,0,1);aim(bn.R_UpperArm,bn.R_Forearm,d.ru,u);aim(bn.R_Forearm,bn.R_Hand,d.rf,u)}
   if(m.fly){aim(bn.L_UpperArm,bn.L_Forearm,d.fl,1);aim(bn.L_Forearm,bn.L_Hand,d.fl,1);aim(bn.R_UpperArm,bn.R_Forearm,d.fr,1);aim(bn.R_Forearm,bn.R_Hand,d.fr,1)}
   if(this.air>.02){aim(bn.L_Thigh,bn.L_Calf,v3.clone().set(.1,-1,.75),this.air*.7);aim(bn.L_Calf,bn.L_Foot,v3.clone().set(0,-1,-.6),this.air*.7);aim(bn.R_Calf,bn.R_Foot,v3.clone().set(0,-.7,-1),this.air*.6)}
   this.lk=lerp(this.lk,this.look||0,1-Math.exp(-dt*5));if(Math.abs(this.lk)>.01){for(const[b,f]of[[bn.Neck,.4],[bn.Head,.5]]){b.parent.getWorldQuaternion(q2);v3.set(0,1,0).applyQuaternion(q2.invert());q1.setFromAxisAngle(v3,this.lk*f);b.quaternion.premultiply(q1)}}
   this.bl-=dt;if(this.bl<0)this.bl=2+Math.random()*4;
   bn.L_Hand.updateWorldMatrix(true,false);W(bn.L_Finger1||bn.L_Hand,v1);hand.position.copy(g.worldToLocal(v1))}};
 extra?.(P);P.tick(.01);return P}
