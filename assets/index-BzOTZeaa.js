import{u as $r,a as Ta,T as _a,D as Ga,C as Ge,V as ke,M as V,r as f,b as co,j as l,c as bt,W as Io,L as mr,H as sr,O as is,P as Dt,S as Je,d as Ct,e as qo,f as Xt,g as It,h as cs,i as ls,I as ir,A as Pt,k as gr,l as vr,F as Yr,m as kr,R as Et,n as lo,o as qt,B as Da,p as ja,q as us,s as zt,t as Lo,v as fs,w as Yt,N as br,x as Ia,y as Zt,z as ds,E as za,G as ps,J as Xr,K as hs,Q as Nr,U as _n,X as Cr,Y as Xa,Z as uo,_ as xa,$ as Dn,a0 as La,a1 as In,a2 as ms,a3 as yr,a4 as vs,a5 as Jr,a6 as _r,a7 as yo,a8 as Ko,a9 as gs,aa as xs,ab as ys,ac as jo,ad as zo,ae as Zo,af as ws,ag as Va,ah as bs,ai as Ms,aj as $o,ak as Ss,al as Rs,am as As}from"./three-Bckvgw1Z.js";import{g as ao}from"./gsap-DdEiTQuA.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(o){if(o.ep)return;o.ep=!0;const n=t(o);fetch(o.href,n)}})();const Cs={BASE_URL:"./"};function ur(e){const r=e.replace(/^\/+/,""),o=`${Cs?.BASE_URL}${r}`;if(typeof window<"u"&&typeof document<"u")try{return new URL(o,document.baseURI).href}catch{return o}return o}const Ot={expectedModelUrl:ur("/models/porsche-911-gt3-rs.glb"),dracoDecoderPath:ur("/draco/"),studioPreviewUrl:ur("/collection/slate-metallic-0.webp"),targetScale:1,targetPosition:[0,0,0],targetRotationY:0},Ln=[Ot.expectedModelUrl,ur("/models/apex-stone-monolith.glb")],ks=ur("/models/apex-brick-meta.json"),Ps=ur("/hall/apex_studio_vault.exr"),Fn={floor:"concrete_floor_02_Diffuse.jpg",floorNormal:"concrete_floor_02_nor_gl.jpg",floorRough:"concrete_floor_02_Rough.jpg",wall:"concrete_wall_007_Diffuse.jpg",wallNormal:"concrete_wall_007_nor_gl.jpg",wallRough:"concrete_wall_007_Rough.jpg",wallGi:"hall_wall_neutral_gi.jpg",ceiling:"hall_ceiling_gi.jpg",outerCeiling:"hall_outer_ceiling_gi.jpg",floorGi:"hall_floor_neutral_gi.jpg",floorCove:"hall_floor_cove_gi.jpg",shadow:"porsche_cycles_shadow.png"},Nn=Object.keys(Fn),Fa=Nn.map(e=>ur("/hall/"+Fn[e]));function Br(){const e=Ta(_a,Fa);return Object.fromEntries(Nn.map((r,t)=>[r,e[t]]))}let Za=!1,Fo=null;function Es(){if(typeof window>"u")return null;const e=window.location.hostname;if(e!=="127.0.0.1"&&e!=="localhost")return null;const r=new URLSearchParams(window.location.search).get("loaderPreview");if(r===null)return null;const t=Number(r);return Number.isFinite(t)?Math.max(0,Math.min(1,t>1?t/100:t)):null}const be={loaderProgress:0,vehicleMounted:!1,monolithMounted:!1,deconstructionMounted:!1,trackMounted:!1,brickMetaReady:!1,hdriProgress:0,hdriReady:!1,shaderWarmupProgress:0,shadersWarmed:!1,stageCalibrationProgress:0,stageCalibrated:!1,experienceReady:!1,maxReportedPercent:0},ya=new Set;let no=null;function On(){const e=(be.vehicleMounted?.45:0)+(be.monolithMounted?.25:0)+(be.brickMetaReady?.1:0)+(be.deconstructionMounted?.1:0)+(be.trackMounted?.1:0),r=be.vehicleMounted&&be.monolithMounted&&be.deconstructionMounted&&be.trackMounted&&be.brickMetaReady,t=r?1:Math.max(e,Math.min(.86,be.loaderProgress*.86)),a=be.hdriReady&&r,o=a?1:Math.min(.95,be.hdriProgress*.65+be.loaderProgress*.35),n=r&&be.hdriReady,c=be.shadersWarmed?1:be.shaderWarmupProgress,d=be.stageCalibrated?1:be.stageCalibrationProgress,u=be.experienceReady?100:Math.min(99,Math.round(t*42+o*28+c*22+d*8));u>be.maxReportedPercent&&(be.maxReportedPercent=u);const v=be.experienceReady?100:be.maxReportedPercent,b=r?"done":"active",g=a?"done":r||be.hdriProgress>.05?"active":"pending",p=be.shadersWarmed?"done":n?"active":"pending",h=be.experienceReady?"done":be.shadersWarmed?"active":"pending";return{percent:v,experienceReady:be.experienceReady,assetsReadyForWarmup:n,stages:[{id:"models",index:"01",label:"CHASSIS & CABIN GLB",status:b},{id:"textures",index:"02",label:"CYCLES HDRI & MAPS",status:g},{id:"shaders",index:"03",label:"GPU SHADER WARMUP",status:p},{id:"stage",index:"04",label:"CALIBRATING STAGE",status:h}],flags:{vehicleMounted:be.vehicleMounted,monolithMounted:be.monolithMounted,deconstructionMounted:be.deconstructionMounted,trackMounted:be.trackMounted,brickMetaReady:be.brickMetaReady,hdriReady:be.hdriReady,shadersWarmed:be.shadersWarmed,stageCalibrated:be.stageCalibrated}}}function Kt(){no=On(),ya.forEach(e=>e(no))}function fo(){return no||(no=On()),no}function Bn(e){return ya.add(e),e(fo()),()=>{ya.delete(e)}}function Na(){return Fo||(Fo=fetch(ks).then(e=>e.ok?e.json():null).then(e=>(be.brickMetaReady||(be.brickMetaReady=!0,Kt()),e?.letters?e:null)).catch(()=>(be.brickMetaReady||(be.brickMetaReady=!0,Kt()),null))),Fo}function Ts(){if(Za||typeof window>"u")return;Za=!0;const e=Ga.onProgress;Ga.onProgress=(r,t,a)=>{e?.(r,t,a),a>0&&_s(t/a*100)};for(const r of Ln)$r.preload(r,Ot.dracoDecoderPath);Ta.preload(_a,Fa),Na()}function _s(e){const r=Math.max(0,Math.min(1,e/100));Math.abs(r-be.loaderProgress)<.01||(be.loaderProgress=Math.max(be.loaderProgress,r),Kt())}function Ya(e=!1){if(e){for(const r of Ln)$r.clear(r);Ta.clear(_a,Fa),be.brickMetaReady=!1,Fo=null,Na()}be.vehicleMounted=be.monolithMounted=be.deconstructionMounted=be.trackMounted=!1,be.hdriReady=be.shadersWarmed=be.stageCalibrated=be.experienceReady=!1,be.hdriProgress=be.shaderWarmupProgress=be.stageCalibrationProgress=0,be.maxReportedPercent=Math.min(be.maxReportedPercent,69),Kt()}function Ds(){be.vehicleMounted||(be.vehicleMounted=!0,Kt())}function qa(){be.monolithMounted||(be.monolithMounted=!0,Kt())}function Is(){be.deconstructionMounted||(be.deconstructionMounted=!0,Kt())}function Ls(){be.trackMounted||(be.trackMounted=!0,Kt())}function Ka(e){const r=Math.max(0,Math.min(1,e));r<=be.hdriProgress+.02&&r<1||(be.hdriProgress=r,Kt())}function $a(){be.hdriReady||(be.hdriProgress=1,be.hdriReady=!0,Kt())}function wo(e){const r=Math.max(0,Math.min(1,e));r<=be.shaderWarmupProgress&&r<1||(be.shaderWarmupProgress=r,r>=1&&(be.shadersWarmed=!0),Kt())}function Jo(e){const r=Math.max(0,Math.min(1,e));r<=be.stageCalibrationProgress&&r<1||(be.stageCalibrationProgress=r,r>=1&&(be.stageCalibrated=!0),Kt())}function Fs(){be.experienceReady||!fo().assetsReadyForWarmup||!be.shadersWarmed||!be.stageCalibrated||(be.experienceReady=!0,be.maxReportedPercent=100,Kt())}const We={active:!1,version:0,progress:1,energy:0,fromIndex:2,toIndex:2,origin:new ke(.62,.56,1.52),color:new Ge("#c2c1b9"),highlightColor:new Ge("#e4e3dc"),prevColor:new Ge("#c2c1b9"),direction:1};function Oa(){if(typeof window>"u")return null;const e=window.location.hostname;if(e!=="127.0.0.1"&&e!=="localhost")return null;const r=new URLSearchParams(window.location.search),t=r.get("paintSplash"),a=r.get("paint");if(t===null&&a===null)return null;const o=t!==null&&Number.isFinite(Number(t))?V.clamp(Number(t),0,1):1,n=a!==null&&Number.isFinite(Number(a))?Math.max(0,Math.min(5,Math.floor(Number(a)))):null,c=r.get("fromPaint"),d=c!==null&&Number.isFinite(Number(c))?Math.max(0,Math.min(5,Math.floor(Number(c)))):null;return{progress:o,paintIndex:n,fromIndex:d}}function Ns(e,r,t,a,o){const n=r>e||e===5&&r===0?1:-1;We.active=!0,We.version+=1,We.progress=0,We.energy=1,We.fromIndex=e,We.toIndex=r,We.direction=n,We.origin.set(n*.56,.58,1.48),We.prevColor.set(t),We.color.set(a),We.highlightColor.set(o),typeof window<"u"&&window.dispatchEvent(new CustomEvent("apex:paint-splash",{detail:{fromIndex:e,toIndex:r,direction:n}}))}const yt={paint:[["Vanadium Grey Metallic","#525b68"],["Carmine Red","#8c0c14"],["Chalk","#c2c1b9"],["Gentian Blue Metallic","#0d2e6e"],["Oak Green Metallic","#163f2a"],["Jet Black Metallic","#0b0d12"]],wheels:[["Titanium","#7e8694"],["Aurum","#c29650"],["Silver","#d8dee6"],["Graphite","#32363d"]],brakes:[["Red","#e8161e"],["Yellow","#eab614"],["Black","#222429"]],carbon:[["Gloss",""],["Satin",""]]},_t=[{category:"METALLIC · M7F",flopHighlight:"#96a5b8",flopShadow:"#1b2029",flakeSparkle:.56,swatchGradient:"radial-gradient(circle at 32% 28%, #b3c0d1 0%, #5b6574 44%, #1e232c 100%)",metalness:.78,roughness:.165,clearcoat:1,clearcoatRoughness:.022,envMapIntensity:1.62,flakeScale:.022},{category:"SPECIAL COLOUR · M3C",flopHighlight:"#df1c24",flopShadow:"#2b0205",flakeSparkle:.24,swatchGradient:"radial-gradient(circle at 32% 28%, #f03c42 0%, #9b0c15 48%, #2e0306 100%)",metalness:.34,roughness:.118,clearcoat:1,clearcoatRoughness:.016,envMapIntensity:1.56,flakeScale:.008},{category:"SPECIAL COLOUR · M9A",flopHighlight:"#e4e3db",flopShadow:"#5b5d5a",flakeSparkle:.08,swatchGradient:"radial-gradient(circle at 32% 28%, #f2f1ea 0%, #c4c3bb 52%, #595b58 100%)",metalness:.32,roughness:.125,clearcoat:1,clearcoatRoughness:.016,envMapIntensity:1.5,flakeScale:.004},{category:"METALLIC · M5D",flopHighlight:"#2b74eb",flopShadow:"#040d26",flakeSparkle:.64,swatchGradient:"radial-gradient(circle at 32% 28%, #4b8ff7 0%, #103784 48%, #040d24 100%)",metalness:.72,roughness:.145,clearcoat:1,clearcoatRoughness:.018,envMapIntensity:1.62,flakeScale:.022},{category:"PAINT TO SAMPLE · 22L",flopHighlight:"#4a8c57",flopShadow:"#05140b",flakeSparkle:.6,swatchGradient:"radial-gradient(circle at 32% 28%, #63ab6e 0%, #1a4d32 48%, #06150c 100%)",metalness:.68,roughness:.148,clearcoat:1,clearcoatRoughness:.018,envMapIntensity:1.6,flakeScale:.02},{category:"METALLIC · C9X",flopHighlight:"#323947",flopShadow:"#020305",flakeSparkle:.5,swatchGradient:"radial-gradient(circle at 32% 28%, #4c5566 0%, #14171f 48%, #020305 100%)",metalness:.56,roughness:.108,clearcoat:1,clearcoatRoughness:.015,envMapIntensity:1.72,flakeScale:.018}],Hn={paint:2,wheels:0,brakes:0,carbon:0},Ba=f.createContext(Hn),qr=[],lt={offsetY:0,pitch:0,roll:0,fovKick:0,shockEnergy:0,timeSinceHit:99,hitX:-2,hitZ:-2.9};function Wn(e,r,t=1,a=0,o=!0){qr.push({age:0,duration:.56+t*.14,strength:t,seed:e*3.17+r*1.91+qr.length*7.3,pan:a}),lt.hitX=e,lt.hitZ=r,lt.timeSinceHit=0,lt.shockEnergy=Math.min(1.5,lt.shockEnergy+.85*t),o&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("apex:stone-impact",{detail:{pan:Math.max(-.85,Math.min(.85,a)),weight:t}}))}function Ja(){qr.length=0,lt.offsetY=0,lt.pitch=0,lt.roll=0,lt.fovKick=0,lt.shockEnergy=0,lt.timeSinceHit=99}function Qa(e){const r=Math.min(e,.05);lt.timeSinceHit+=r,lt.shockEnergy=Math.max(0,lt.shockEnergy-r*1.45);let t=0,a=0,o=0,n=0;for(let c=qr.length-1;c>=0;c--){const d=qr[c];if(d.age+=r,d.age>=d.duration){qr.splice(c,1);continue}const u=d.age,v=Math.exp(-u*8.2)*(1-u/d.duration),b=Math.sin(u*28)*Math.exp(-u*11.5),g=Math.sin(u*54+d.seed)*.45+Math.cos(u*86+d.seed*1.7)*.25;t+=(-.048*Math.exp(-u*16)+.022*b+.008*g*v)*d.strength,a+=(.0068*b+.0026*g*v)*d.strength,o+=(.0038*Math.cos(u*42+d.seed)*v+.0018*d.pan*b)*d.strength,n+=.28*Math.exp(-u*14)*d.strength}lt.offsetY=t,lt.pitch=a,lt.roll=o,lt.fovKick=n}const Os=[{id:"monolith",index:"01",label:"STUDIO",targetJourney:0},{id:"shatter",index:"02",label:"BREAKOUT",targetJourney:.095},{id:"front-aero",index:"03",label:"FRONT AERO",targetJourney:.23},{id:"pccb",index:"04",label:"PCCB BRAKES",targetJourney:.34},{id:"drs",index:"05",label:"ACTIVE DRS",targetJourney:.45},{id:"flatsix",index:"06",label:"4.0L FLAT-SIX",targetJourney:.56},{id:"cockpit-wheel",index:"07",label:"COCKPIT",targetJourney:.708},{id:"return",index:"08",label:"RETURN ↻",targetJourney:.945}],Xo=[{id:"front-aero",index:"01",eyebrow:"FRONT AERODYNAMICS",title:"WEISSACH CFRP & PDLS+",metric:"2× NACA DUCTS · ACTIVE DIFFUSER",detail:"Exposed Weissach carbon hood vents central radiator airflow while 4-point matrix LEDs carve the midnight circuit.",anchor3D:[.18,.76,1.48],focusLightLocal:[.55,1.55,2.35],labelSide:"left",labelOffsetX:-.27,labelOffsetY:-.2,window:[.175,.202,.262,.285],shaderZone:1},{id:"pccb",index:"02",eyebrow:"BRAKING SYSTEM",title:"PCCB · 410 MM CARBON-CERAMIC",metric:"6-PISTON MONOBLOC · 750°C",detail:"Cross-drilled ceramic composite rotors and forged center-lock hubs resist fade under relentless 285 km/h braking.",anchor3D:[.78,.46,1.09],focusLightLocal:[2.15,.85,1.85],labelSide:"right",labelOffsetX:.28,labelOffsetY:-.22,window:[.285,.312,.372,.395],shaderZone:2},{id:"drs",index:"03",eyebrow:"ACTIVE AERODYNAMICS",title:"SWAN-NECK DRS · 860 KG",metric:"HYDRAULIC DUAL-PLANE · 0.4S",detail:"Top-mounted carbon pylons preserve under-wing suction, cutting clean condensation vortices at GT3 Cup downforce.",anchor3D:[.46,1.24,-2.06],focusLightLocal:[1.35,2.25,-2.65],labelSide:"left",labelOffsetX:-.29,labelOffsetY:-.24,window:[.395,.422,.482,.505],shaderZone:3},{id:"flatsix",index:"04",eyebrow:"POWERTRAIN",title:"4.0L FLAT-SIX · 9,000 RPM",metric:"525 PS · BRUSHED TITANIUM EXHAUST",detail:"Six individual throttle bodies, rigid motorsport valvetrain and center-exit titanium pipes at full song.",anchor3D:[0,.295,-2.28],focusLightLocal:[.25,1.15,-3.15],labelSide:"left",labelOffsetX:-.35,labelOffsetY:-.22,window:[.505,.53,.59,.615],shaderZone:4},{id:"cockpit-wheel",index:"05",eyebrow:"DRIVER INTERFACE",title:"GT3 RS WHEEL & 9,000 RPM",metric:"4× ROTARY CHASSIS DIALS · TRACK SCREEN",detail:"Fingertip control over rebound damping, differential lock, traction and active DRS without lifting off the Race-Tex rim.",anchor3D:[.34,.735,.16],focusLightLocal:[.25,1.05,-.05],labelSide:"left",labelOffsetX:-.22,labelOffsetY:.16,window:[.665,.688,.728,.748],shaderZone:0,isInterior:!0},{id:"cockpit-console",index:"06",eyebrow:"TRACK TELEMETRY",title:"7-SPEED PDK & SPORT CHRONO",metric:"50 MS SHIFTS · NÜRBURGRING 6:49.328",detail:'Short-ratio motorsport PDK selector paired with high-contrast 10.9" OLED telemetry and dash-mounted lap chrono.',anchor3D:[0,.67,.18],focusLightLocal:[-.08,1.02,.12],labelSide:"right",labelOffsetX:.22,labelOffsetY:.15,window:[.748,.77,.806,.824],shaderZone:0,isInterior:!0},{id:"cockpit-seats",index:"07",eyebrow:"WEISSACH COCKPIT",title:"CFRP FULL BUCKET SEATS",metric:"CARBON MONOCOQUE SHELL · RACE-TEX",detail:"Molded carbon-fiber bucket seats in perforated Guards Red Race-Tex save 11 kg while locking the driver at 1.9G.",anchor3D:[.34,.74,-.28],focusLightLocal:[.12,1.08,-.18],labelSide:"left",labelOffsetX:-.24,labelOffsetY:.16,window:[.824,.844,.876,.896],shaderZone:0,isInterior:!0}];function ct(e,r,t){const a=V.clamp((t-e)/(r-e),0,1);return a*a*(3-2*a)}function Tt(e,r,t,a,o){return ct(r,t,e)*(1-ct(a,o,e))}function Un(){if(typeof window>"u")return null;const e=window.location.hostname;if(e!=="127.0.0.1"&&e!=="localhost")return null;const r=new URLSearchParams(window.location.search).get("scroll");if(r===null)return null;const t=Number(r);return Number.isFinite(t)?V.clamp(t,0,1):null}const Wt={activeId:null,opacity:0,screenX:.5,screenY:.5,inFront:!0},Bs=Un(),Hs=new Ge("#fff5e6"),Ws=new Ge("#c6e4ff"),jt={matrixWorld:new co,matrixWorldInverse:new co,position:new ke},S={targetJourney:0,journey:0,velocity:0,speed:0,brakeFlash:0,sceneId:"monolith",brickCrackWave:0,brickShatter:0,studioBreakup:0,intactStudioAlpha:1,floorFracture:0,studioReturnProgress:0,returnLockArmed:!1,returnDropArmed:!1,returnDropPhase:0,trackReveal:0,trackDistance:0,trackSpeed:0,wheelSpin:0,trackCurve:0,cabinFocus:0,tachoRpm:.12,carX:0,carZ:0,carYaw:0,carRoll:0,carPitch:0,steerAngle:0,focusZone:0,focusIntensity:0,focusSweepProgress:1.5,focusLightLocal:new ke(2.15,.85,1.85),scrollHoodOpen:0,scrollWheelFrontPeek:0,scrollOptics:0,trackBrakeHeat:0,scrollDrs:0,scrollEngineGlow:0,wingVortexOpacity:0,exhaustFlame:0,activeCalloutId:null,activeCalloutOpacity:0,ringColor:new Ge("#fff5e6"),ringIntensity:1,coveBrightness:1,keyIntensityMul:1,fovKick:0,qaScrollActive:!1};let en=0,tn=0;function rn(e,r){const t=Math.max(.001,Math.min(e,.08)),a=Bs;if(a!==null)S.qaScrollActive=!0,S.targetJourney=a,S.journey=a,S.velocity=a>.04&&a<.9?.35:0;else{S.qaScrollActive=!1;const M=S.journey;if(r)S.journey=S.targetJourney;else{const w=1-Math.exp(-t*13.5);S.journey+=(S.targetJourney-S.journey)*w,Math.abs(S.targetJourney-S.journey)<18e-5&&(S.journey=S.targetJourney)}const _=(S.journey-M)/t;S.velocity=V.damp(S.velocity,_,9.5,t)}const o=S.journey,n=Math.min(2.8,Math.abs(S.velocity)*5.2);S.speed=V.damp(S.speed,Math.min(1.6,n*.72),8,t);const c=en-n;c>.42&&o>.12&&o<.62?S.brakeFlash=Math.min(1,S.brakeFlash+c*.45):S.brakeFlash=V.damp(S.brakeFlash,0,2.2,t),en=n,o<.024||o>=.992?S.sceneId="monolith":o<.175?S.sceneId="shatter":o<.285?S.sceneId="front-aero":o<.395?S.sceneId="pccb":o<.505?S.sceneId="drs":o<.615?S.sceneId="flatsix":o<.748?S.sceneId="cockpit-wheel":o<.824?S.sceneId="cockpit-console":o<.896?S.sceneId="cockpit-seats":S.sceneId="return";const d=ct(.028,.165,o),u=1-ct(.896,.954,o);S.studioBreakup=d*u;const v=ct(.018,.148,o);S.brickShatter=o>=.95?0:v,S.returnDropPhase=ct(.95,.992,o),S.brickCrackWave=ct(.008,.062,o)*(1-ct(.135,.168,o));const b=ct(.028,.142,o),g=1-ct(.898,.948,o);S.floorFracture=b*g,S.intactStudioAlpha=Math.max(1-ct(.026,.05,o),ct(.936,.954,o)),S.studioReturnProgress=Tt(o,.896,.924,.954,.974);const p=ct(.03,.135,o),h=1-ct(.902,.95,o);S.trackReveal=p*h;const y=Tt(o,.625,.668,.886,.922);S.cabinFocus=y;const L=Tt(o,.896,.916,.936,.952),R=ct(.02,.148,o)*(1-ct(.892,.944,o))*V.lerp(1,.78,y),i=R*(1+.58*Math.min(1,S.speed));S.trackSpeed=i;const E=.12+R*.66+Tt(o,.505,.56,.74,.82)*.18+Math.min(.12,S.speed*.1);if(S.tachoRpm=V.clamp(E,.1,.96),S.qaScrollActive)S.trackDistance=o<.975?o*210:0,S.wheelSpin=o<.965?o*56:0;else if(!r&&R>.002){const M=i*38;S.trackDistance+=M*t,S.wheelSpin+=M/.34*t}else(o>=.965||o<.015)&&(S.wheelSpin=0);const G=Tt(o,.12,.22,.37,.44)*.95,T=Tt(o,.41,.49,.6,.66)*-1.02,J=Tt(o,.66,.72,.83,.89)*.72;S.trackCurve=r?0:(G+T+J)*S.trackReveal;const A=r?0:ct(.025,.088,o)*(1-ct(.605,.665,o)),Y=Tt(o,.175,.205,.262,.285),O=Tt(o,.285,.312,.372,.395),j=Tt(o,.395,.422,.482,.505),U=Tt(o,.505,.53,.59,.615);if(A>.001){const M=V.clamp((o-.07)/.54,0,1),_=Math.sin(M*Math.PI*3.1)*1.05*ct(.1,.2,o),w=Math.cos(M*Math.PI*3.1)*ct(.1,.2,o),P=Tt(o,.025,.075,.15,.2),k=-.036*P,z=.034*O+.02*S.brakeFlash,$=-.03*(j*.5+U),ne=.32*P-.18*O+.32*U;S.carX=_*A,S.carZ=ne*A,S.carYaw=(w*.082+S.trackCurve*.045)*A,S.carRoll=(-w*.036-S.trackCurve*.02)*A,S.carPitch=(k+z+$)*A;const ie=1-O*.88;S.steerAngle=V.clamp(w*.19+S.trackCurve*.12,-.24,.24)*A*ie}else S.carX=0,S.carZ=0,S.carYaw=0,S.carRoll=0,S.carPitch=r?0:L*.024,S.steerAngle=r?0:S.trackCurve*.14*y;let C=null,D=0;for(let M=0;M<Xo.length;M++){const _=Xo[M],[w,P,k,z]=_.window,$=Tt(o,w,P,k,z);$>D&&(D=$,C=_)}const Q=D>.035&&C?C.shaderZone:0;Q!==tn?(tn=Q,S.focusSweepProgress=Q>0?S.qaScrollActive?.52:0:1.5):Q>0&&!S.qaScrollActive&&S.focusSweepProgress<1.35&&(S.focusSweepProgress=Math.min(1.5,S.focusSweepProgress+t*1.15)),S.activeCalloutId=D>.035&&C?C.id:null,S.activeCalloutOpacity=D,S.focusZone=r?0:Q,S.focusIntensity=r||Q===0?0:D,C&&S.focusLightLocal.set(C.focusLightLocal[0],C.focusLightLocal[1],C.focusLightLocal[2]),S.scrollHoodOpen=r?0:Y*1.05,S.scrollWheelFrontPeek=r?0:O*.96,S.trackBrakeHeat=V.clamp(Math.max(O*1.05,S.brakeFlash*.95,L*.82),0,1),S.scrollDrs=Math.max(j*1,U*.45,ct(.085,.155,o)*(1-ct(.175,.215,o))*.48),S.scrollEngineGlow=Math.max(j*.62,U*1),S.wingVortexOpacity=r?0:Math.max(j*1,U*.72),S.exhaustFlame=r?0:Math.max(U*1,Tt(o,.062,.098,.138,.172)*.55),S.scrollOptics=Math.max(S.trackReveal*.92,Y*1.28);const K=Math.max(ct(.018,.095,o)*(1-ct(.16,.2,o)),Tt(o,.896,.924,.946,.962)),B=Tt(o,.942,.954,.97,.988)*.32;S.ringColor.copy(Hs).lerp(Ws,K),S.ringIntensity=Math.max(1-ct(.115,.175,o),ct(.932,.952,o))+B,S.coveBrightness=Math.max(1-ct(.026,.125,o),ct(.934,.956,o)),S.keyIntensityMul=V.lerp(1,.74,S.trackReveal);const H=r||y>.05||o>.89?0:Math.min(5.8,S.speed*3.5);S.fovKick=V.damp(S.fovKick,H,7.5,t)}const Wr={reveal:.23,engineering:.708};function ho(){const e=document.getElementById("hero");return Math.max(1,(e?.parentElement?.offsetHeight??0)-(e?.offsetHeight??0))}function Gn(){Lr(.708)}function Qo(e){return Math.round(ho()*Math.max(0,Math.min(1,e)))}let xr;function Lr(e,r=1550){xr?.();const t=Math.max(0,Math.min(1,e)),a=Math.round(ho()*t),o=window.scrollY;if(matchMedia("(prefers-reduced-motion: reduce)").matches||Math.abs(a-o)<8){window.scrollTo({top:a,behavior:"instant"});return}const c=Math.min(1.5,Math.max(.55,Math.abs(a-o)/(window.innerHeight*2))),d=Math.round(r*c),u=performance.now(),v=new AbortController;let b=0;const g=()=>{cancelAnimationFrame(b),v.abort(),xr=void 0};xr=g;const p=()=>g();for(const y of["wheel","touchstart","keydown","resize","pagehide"])window.addEventListener(y,p,{passive:!0,signal:v.signal});const h=y=>{const L=Math.min(1,Math.max(0,(y-u)/d)),R=L<.5?4*L*L*L:1-Math.pow(-2*L+2,3)/2;window.scrollTo({top:Math.round(o+(a-o)*R),behavior:"instant"}),L<1?b=requestAnimationFrame(h):g()};b=requestAnimationFrame(h)}function Us(e){if(xr){xr();return}const r=window.scrollY,t=ho();if(matchMedia("(prefers-reduced-motion: reduce)").matches){window.scrollTo({top:0,behavior:"instant"});return}const a=Math.max(.08,1-r/Math.max(1,t)),o=Math.max(2400,28e3*a);e(!0);const n=performance.now(),c=new AbortController;let d=0;const u=()=>{cancelAnimationFrame(d),c.abort(),xr=void 0,e(!1)};xr=u;const v=g=>{const p=g instanceof KeyboardEvent?g.key:null;g.type!=="wheel"&&g.target instanceof Element&&g.target.closest(".assembly-control, .sound-switch")&&(!p||p==="Enter"||p===" ")||u()};for(const g of["wheel","touchstart","pointerdown","keydown","resize","pagehide"])window.addEventListener(g,v,{passive:!0,signal:c.signal});document.addEventListener("visibilitychange",u,{signal:c.signal});const b=g=>{const p=Math.min(1,Math.max(0,(g-n)/o)),h=.55*p+.45*p*p*(3-2*p),y=r+(t-r)*h;window.scrollTo({top:y,behavior:"instant"}),p<1?d=requestAnimationFrame(b):(S.returnDropArmed&&(S.returnDropArmed=!1,window.dispatchEvent(new Event("apex:return-drop"))),window.scrollTo({top:0,behavior:"instant"}),S.targetJourney=0,S.journey=0,wr.current=0,u())};d=requestAnimationFrame(b)}const to=new Set;let Ha=1,jn=null;function zn(){return jn??Math.min(1,Math.max(0,window.scrollY/Ha))}function wa(){const e=zn();to.forEach(r=>r(e))}function on(){Ha=ho(),wa()}function mo(e){return to.size||(jn=Un(),Ha=ho(),window.addEventListener("scroll",wa,{passive:!0}),window.addEventListener("resize",on)),to.add(e),e(zn()),()=>{to.delete(e),to.size||(window.removeEventListener("scroll",wa),window.removeEventListener("resize",on))}}const wr={current:0};function Gs(e){return-8}function vo(e){return{split:0,lift:0,ignition:1}}function js(){const[e,r]=f.useState("hero");return f.useEffect(()=>{const t=document.getElementById("hero"),a=t.querySelector("output"),o=matchMedia("(prefers-reduced-motion: reduce)");let n=0,c=performance.now(),d=0;const u=g=>{const p=Math.min(.1,Math.max(.001,(g-c)/1e3));c=g,rn(p,o.matches),!S.qaScrollActive&&!o.matches&&(S.journey>.24&&S.journey<.92&&(S.returnDropArmed=!0),S.journey>.72&&S.journey<.92?S.returnLockArmed=!0:S.returnLockArmed&&S.journey>=.944&&S.studioBreakup<.08&&(S.returnLockArmed=!1,Wn(0,0,.44,0,!0))),!S.qaScrollActive&&!xr&&g>d&&S.targetJourney>=.994&&S.journey>=.989&&(d=g+750,S.returnDropArmed&&!o.matches&&(S.returnDropArmed=!1,window.dispatchEvent(new Event("apex:return-drop"))),S.targetJourney=2e-4,S.journey=2e-4,S.velocity=0,S.speed=0,wr.current=2e-4,window.scrollTo({top:2,behavior:"instant"}));const h=S.journey;wr.current=h;const y=h>=.992?1:Math.min(8,Math.floor(h*7.999)+1);t.dataset.step!==String(y)&&(a&&(a.textContent=String(y).padStart(2,"0")),t.dataset.step=String(y)),t.dataset.scene!==S.sceneId&&(t.dataset.scene=S.sceneId),t.toggleAttribute("data-in-motion",h>.012&&h<.99),n=Math.abs(S.targetJourney-S.journey)>2e-4||S.speed>.005||S.brakeFlash>.005||S.trackReveal>.01||S.cabinFocus>.01?requestAnimationFrame(u):0},v=()=>{n||(c=performance.now(),n=requestAnimationFrame(u))},b=mo(g=>{S.targetJourney=g,v(),r("hero")});return rn(.016,o.matches),wr.current=S.journey,v(),()=>{xr?.(),b(),cancelAnimationFrame(n)}},[]),e}const Xn=f.createContext(null);function zs({paint:e,onChange:r,disabled:t}){const a=f.useContext(Xn),o=yt.paint;return f.useEffect(()=>{if(t)return;const n=c=>{if(c.defaultPrevented||c.altKey||c.ctrlKey||c.metaKey||c.shiftKey||c.key!=="ArrowLeft"&&c.key!=="ArrowRight"||document.querySelector('[role="dialog"]')||c.target instanceof HTMLElement&&c.target.closest('input, textarea, select, [contenteditable], [role="slider"], [role="dialog"]'))return;c.preventDefault();const d=(e+(c.key==="ArrowRight"?1:-1)+o.length)%o.length;r(d),c.target instanceof HTMLElement&&c.target.closest(".paint-chips")&&a?.current?.querySelectorAll(".paint-chips button")[d]?.focus({preventScroll:!0})};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)},[e,o,r,t,a]),l.jsxs("div",{className:"paint-select",role:"group","aria-label":"Exterior paint",ref:a,children:[l.jsx("button",{type:"button",className:"paint-arrow paint-prev","aria-label":"Previous paint",onClick:()=>r((e+o.length-1)%o.length),children:l.jsx("svg",{viewBox:"0 0 20 20",width:"18",height:"18",fill:"none","aria-hidden":"true",children:l.jsx("path",{d:"M15.5 10H4.5M4.5 10L9.2 5.3M4.5 10L9.2 14.7",stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"round",strokeLinejoin:"round"})})}),l.jsxs("div",{className:"paint-options",children:[l.jsxs("div",{className:"paint-name","aria-live":"polite","aria-atomic":"true",children:[l.jsx("span",{children:o[e][0]},e),l.jsx("em",{className:"paint-category",children:(_t[e]??_t[2]).category},`cat-${e}`)]}),l.jsx("div",{className:"paint-chips",children:o.map(([n,c],d)=>{const u=_t[d]??_t[2];return l.jsx("button",{type:"button","aria-label":n,title:`${n} · ${u.category}`,"aria-pressed":e===d,tabIndex:e===d?0:-1,style:{"--chip-accent":u.flopHighlight},onClick:()=>r(d),children:l.jsx("i",{style:{background:u.swatchGradient,backgroundColor:c}})},n)})})]}),l.jsx("button",{type:"button",className:"paint-arrow paint-next","aria-label":"Next paint",onClick:()=>r((e+1)%o.length),children:l.jsx("svg",{viewBox:"0 0 20 20",width:"18",height:"18",fill:"none","aria-hidden":"true",children:l.jsx("path",{d:"M4.5 10H15.5M15.5 10L10.8 5.3M15.5 10L10.8 14.7",stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"round",strokeLinejoin:"round"})})})]})}function Xs(){if(typeof window>"u")return null;const e=window.location.hostname;if(e!=="127.0.0.1"&&e!=="localhost")return null;const r=new URLSearchParams(window.location.search),t=r.get("hover");if(!t)return null;const a=r.get("hoverAmt"),o=a!==null&&Number.isFinite(Number(a))?V.clamp(Number(a),0,1):1,n=r.get("hx"),c=r.get("hy"),d=n!==null&&Number.isFinite(Number(n))?Number(n):-.34,u=c!==null&&Number.isFinite(Number(c))?Number(c):1.18,b={car:"body",carWheelFL:"wheel-front-l",carWheelFR:"wheel-front-r",carWheelRL:"wheel-rear-l",carWheelRR:"wheel-rear-r",carHood:"hood",carDoor:"door-l",carDoorR:"door-r",carDrs:"drs-engine",carOptics:"optics-front"}[t];if(b)return{mode:"car",carZone:b,stoneIndices:[],amount:o,cursorLocalX:d,cursorLocalY:u};const p={stoneA:[0],stoneP:[1],stoneE:[2],stoneX:[3],stoneAX:[0,3],stoneALL:[0,1,2,3]}[t];return p?{mode:"stone",carZone:"none",stoneIndices:p,amount:o,cursorLocalX:d,cursorLocalY:u}:null}const Ut={carRoot:null,stoneMeshes:[null,null,null,null]},ee={overUI:!1,pointerInside:!1,isDragging:!1,target:"none",carHovered:!1,carEnergy:0,carZone:"none",carZoneEnergy:{"wheel-front-l":0,"wheel-front-r":0,"wheel-rear-l":0,"wheel-rear-r":0,hood:0,"door-l":0,"door-r":0,"drs-engine":0,"optics-front":0},carOpticsEnergy:0,carSweepProgress:1.5,carHitWorld:new ke(.42,.78,1.05),carHitRaw:new ke(.42,.78,1.05),carHitAngle:.4,hoveredStoneIndex:-1,qaStoneMask:[!1,!1,!1,!1],qaOverrideActive:!1,qaAmount:0,stoneLanded:[!1,!1,!1,!1],stoneEnergy:[0,0,0,0],stoneCursorLocal:[new ke(-.34,1.18,.22),new ke(.16,1.24,.22),new ke(0,1.12,.22),new ke(.32,1.22,.22)],stoneHitLocal:[new ke(-.34,1.18,.22),new ke(.16,1.24,.22),new ke(0,1.12,.22),new ke(.32,1.22,.22)],stoneHitWorld:new ke(0,1.2,-5)},Gt=["wheel-front-l","wheel-front-r","wheel-rear-l","wheel-rear-r","hood","door-l","door-r","drs-engine","optics-front"];function Vs(){ee.target="none",ee.carHovered=!1,ee.carEnergy=0,ee.carZone="none",ee.carOpticsEnergy=0,ee.carSweepProgress=1.5;for(let e=0;e<Gt.length;e++)ee.carZoneEnergy[Gt[e]]=0;ee.hoveredStoneIndex=-1,ee.qaOverrideActive=!1,ee.qaAmount=0;for(let e=0;e<4;e++)ee.stoneEnergy[e]=0,ee.qaStoneMask[e]=!1}function bo(e,r=0){typeof window>"u"||window.dispatchEvent(new CustomEvent("apex:hover-fx",{detail:{kind:e,pan:V.clamp(r,-.85,.85)}}))}const ba=[{id:"hero",index:"01",shortLabel:"HERO",railLabel:"THE MACHINE",title:"ESTABLISHING STUDIO THREE-QUARTER",lensSpec:"50MM PRIME · F/2.0 · 34° FOV",caption:"Commanding studio establishing angle framing the Weissach carbon hood, forged center-lock wheels, and swan-neck DRS wing.",target:[0,.56,.04],azimuth:Math.atan2(3.95,4.35),polar:Math.acos(1.14/Math.hypot(3.95,1.14,4.35)),subjectSpan:4.48,desktopFill:.515,mobileFill:.76,desktopFov:34,mobileFov:38,desktopShiftX:-.168,desktopShiftY:.02,mobileShiftY:.275,minDistance:4.1,maxDistance:10.5,duration:1.45,lighting:{keyIntensity:.72,keyPosition:[1.4,11.4,1.4],rimAccentIntensity:1.1,rimAccentPosition:[4.2,3.2,3.6],rimAccentColor:"#eef4ff",atmosphereIntensity:.042}},{id:"front-aero",index:"02",shortLabel:"FRONT AERO",railLabel:"FRONT AERO",title:"ACTIVE FRONT DIFFUSER & MATRIX OPTICS",lensSpec:"65MM ANAMORPHIC · F/1.8",caption:"Twin NACA radiator extractors channel turbulent air across the exposed carbon hood while PDLS+ quad-point LEDs cut the obsidian vault.",target:[.02,.46,1.08],azimuth:.34,polar:1.41,subjectSpan:2.85,desktopFill:.54,mobileFill:.78,desktopFov:30,mobileFov:34,desktopShiftX:-.15,desktopShiftY:.03,mobileShiftY:.265,minDistance:3.1,maxDistance:8.5,duration:1.55,lighting:{keyIntensity:.78,keyPosition:[.8,10.8,3.2],rimAccentIntensity:1.45,rimAccentPosition:[2.4,2.4,5.2],rimAccentColor:"#f2f6ff",atmosphereIntensity:.052}},{id:"profile",index:"03",shortLabel:"PROFILE",railLabel:"SILHOUETTE",title:"MOTORSPORT FLYLINE & FENDER LOUVERS",lensSpec:"85MM TELEPHOTO · F/2.2",caption:"Pure side elevation tracing the widebody 992 roofline, front-arch pressure-relief louvers, and 860 kg aero balance.",target:[0,.54,-.06],azimuth:Math.PI/2,polar:1.45,subjectSpan:4.68,desktopFill:.55,mobileFill:.82,desktopFov:28,mobileFov:36,desktopShiftX:-.148,desktopShiftY:.03,mobileShiftY:.275,minDistance:4.5,maxDistance:12.8,duration:1.65,lighting:{keyIntensity:.74,keyPosition:[2.6,11.2,.2],rimAccentIntensity:1.25,rimAccentPosition:[5.5,2.8,.4],rimAccentColor:"#e8effa",atmosphereIntensity:.045}},{id:"rear-drs",index:"04",shortLabel:"REAR DRS",railLabel:"REAR DRS",title:"SWAN-NECK DRS WING & 992 LIGHT BAR",lensSpec:"58MM CINEMA · F/2.0",caption:"Hydraulically actuated dual-plane carbon wing suspended over the continuous laser-red 992 light strip and brushed titanium exhausts.",target:[0,.58,-.46],azimuth:2.52,polar:1.36,subjectSpan:3.95,desktopFill:.55,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.15,desktopShiftY:.025,mobileShiftY:.27,minDistance:3.8,maxDistance:10.6,duration:1.85,lighting:{keyIntensity:.7,keyPosition:[-1.2,11.2,-2.4],rimAccentIntensity:1.75,rimAccentPosition:[-3.4,3.8,-4.8],rimAccentColor:"#e8effc",atmosphereIntensity:.056}},{id:"wheel-macro",index:"05",shortLabel:"MACRO",railLabel:"PCCB MACRO",title:"FORGED CENTER-LOCK & PCCB CALIPERS",lensSpec:"100MM MACRO · F/2.8",caption:"Lightweight forged Y-spoke wheel housing 410 mm perforated carbon-ceramic rotors and six-piston monobloc calipers.",target:[.78,.37,1.15],azimuth:1.54,polar:1.43,subjectSpan:1.48,desktopFill:.47,mobileFill:.76,desktopFov:26,mobileFov:30,desktopShiftX:-.175,desktopShiftY:.015,mobileShiftY:.265,minDistance:1.9,maxDistance:6.2,duration:1.5,lighting:{keyIntensity:.82,keyPosition:[3.2,9.6,2.2],rimAccentIntensity:1.85,rimAccentPosition:[3.6,1.6,2.4],rimAccentColor:"#f5f8ff",atmosphereIntensity:.035}},{id:"weissach-top",index:"06",shortLabel:"WEISSACH",railLabel:"WEISSACH",title:"EXPOSED 2×2 CARBON WEAVE & COCKPIT",lensSpec:"55MM CRANE · F/2.4",caption:"Elevated overhead crane inspection revealing the full-length Weissach carbon hood and roof panels above the race-spec cockpit.",target:[0,.48,-.08],azimuth:.96,polar:.86,subjectSpan:4.55,desktopFill:.51,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.155,desktopShiftY:.015,mobileShiftY:.27,minDistance:4.2,maxDistance:11.4,duration:1.7,lighting:{keyIntensity:.85,keyPosition:[1.6,11.8,1.2],rimAccentIntensity:1.35,rimAccentPosition:[3.4,5.2,2.2],rimAccentColor:"#f0f5ff",atmosphereIntensity:.048}}],Kr=ba.reduce((e,r)=>(e[r.id]=r,e),{});function No(e,r,t,a=!1){const o=Math.max(.35,r/Math.max(1,t)),n=r<=900,c=r>900&&r<=1200;if(a&&e.id==="hero"){const E=n?34:31,T=Math.max(n?4.85:6.95,4.4*o)/(2*o*Math.tan(V.degToRad(E/2)));return{azimuth:n?.89:.99,polar:1.38,distance:T,fov:E,target:new ke(0,.61,0),shiftX:0,shiftY:t*(n&&o<1.1?-.018:-.065),minDistance:T*.62,maxDistance:T*1.65,fogNear:T+2,fogFar:T+10}}const d=n?e.mobileFov:e.desktopFov,u=Math.tan(V.degToRad(d*.5)),v=n&&e.id==="hero"?Math.atan2(3.15,4.95):e.azimuth,b=n&&e.id==="hero"?Math.acos(1.38/Math.hypot(3.15,1.38,4.95)):e.polar,g=n&&e.id==="hero"?4.15:e.subjectSpan,p=n?e.mobileFill:c?e.desktopFill*.96:e.desktopFill,y=g*.5/p/(u*o),L=n?V.clamp(y,e.minDistance*1.15,17.8):V.clamp(y,e.minDistance,e.maxDistance),R=n?0:r*(c?e.desktopShiftX*.92:e.desktopShiftX),i=t*(n?e.mobileShiftY:e.desktopShiftY);return{target:new ke(...e.target),azimuth:v,polar:b,distance:L,fov:d,shiftX:R,shiftY:i,minDistance:n?Math.max(2.6,L*.58):Math.max(1.85,e.minDistance*.82),maxDistance:Math.max(L*1.38,e.maxDistance),fogNear:L+2.2,fogFar:L+10.2}}function an(e,r,t,a,o=new ke){const n=Math.sin(t);return o.set(e.x+r*n*Math.sin(a),e.y+r*Math.cos(t),e.z+r*n*Math.cos(a)),o}function Zs(e,r){let t=(r-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<=-Math.PI&&(t+=Math.PI*2),t}function nn(){if(typeof window>"u")return Mo.high;const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,r=window.innerWidth<768,t=navigator.hardwareConcurrency||4,a=navigator.deviceMemory;return e||t<=4||(a??8)<=4?Mo.low:r||t<=8?Mo.medium:Mo.high}const Mo={high:{tier:"high",dpr:[1,2],antialias:!0,enableAtmosphericShader:!0,enableReflectiveFloor:!0,reflectorResolution:1024,contactShadowResolution:512,envResolution:512,anisotropy:16,dustParticleCount:380,shadowMapSize:1536},medium:{tier:"medium",dpr:[1,1.5],antialias:!0,enableAtmosphericShader:!0,enableReflectiveFloor:!0,reflectorResolution:512,contactShadowResolution:256,envResolution:256,anisotropy:8,dustParticleCount:200,shadowMapSize:1024},low:{tier:"low",dpr:[.65,1],antialias:!1,enableAtmosphericShader:!1,enableReflectiveFloor:!1,reflectorResolution:0,contactShadowResolution:256,envResolution:128,anisotropy:4,dustParticleCount:0,shadowMapSize:512}},Ma={"Vanadium Grey Metallic":"#9eb4cc","Carmine Red":"#de3b32",Chalk:"#e0a25e","Gentian Blue Metallic":"#3d86e8","Oak Green Metallic":"#5ea86b","Jet Black Metallic":"#c4a987"};function Sa(e){const r=yt.paint[e]??yt.paint[2];return{accent:{value:new Ge(Ma[r[0]])},wave:{value:1}}}const Pr=f.createContext(Sa(2)),Ys=1.18;function qs({reduced:e,children:r}){const{paint:t}=f.useContext(Ba),[a]=f.useState(()=>Sa(t)),o=f.useMemo(()=>Sa(t).accent.value,[t]),[n]=f.useState(()=>({paint:t,from:a.accent.value.clone(),qaApplied:!1}));f.useEffect(()=>{const d=_t[t]??_t[2],u=(yt.paint[t]??yt.paint[2])[1];We.color.set(u),We.highlightColor.set(d.flopHighlight),We.toIndex=t},[t]);const c=f.useMemo(Oa,[]);return bt((d,u)=>{const v=Math.min(u,.05),{accent:b,wave:g}=a;if(c&&c.progress<.999){const E=c.paintIndex??t,G=c.fromIndex??(E===2?0:2),T=yt.paint[G]??yt.paint[2],J=yt.paint[E]??yt.paint[2],A=_t[E]??_t[2];g.value=c.progress,We.active=!0,We.progress=c.progress,We.energy=Math.sin(Math.min(1,c.progress*1.25)*Math.PI),We.fromIndex=G,We.toIndex=E,We.prevColor.set(T[1]),We.color.set(J[1]),We.highlightColor.set(A.flopHighlight),We.origin.set(.56,.58,1.48);const Y=Math.min(1,c.progress/.78);b.value.lerpColors(new Ge(Ma[T[0]]),new Ge(Ma[J[0]]),Y*Y*(3-2*Y));return}if(n.paint!==t){const E=n.paint;n.paint=t,n.from.copy(b.value),g.value=e?1:0;const G=yt.paint[E]??yt.paint[2],T=yt.paint[t]??yt.paint[2],J=_t[t]??_t[2];e?(We.active=!1,We.progress=1,We.energy=0,We.color.set(T[1]),We.highlightColor.set(J.flopHighlight)):Ns(E,t,G[1],T[1],J.flopHighlight)}if(g.value>=1){We.active&&(We.active=!1,We.progress=1,We.energy=0);return}g.value=e?1:Math.min(1,g.value+v/Ys);const p=g.value;We.progress=p;const h=Math.min(1,p/.12),y=Math.pow(Math.max(0,1-p),1.55);We.energy=h*y;const L=Math.min(1,p/.72),R=L*L*(3-2*L);b.value.lerpColors(n.from,o,R);const i=1+We.energy*.42;b.value.multiplyScalar(i)},-2),l.jsx(Pr.Provider,{value:a,children:r})}const ea=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function Ks({renderFrame:e,active:r,tier:t}){const a=t==="high"?4:0,o=t==="low",n=f.useMemo(()=>{const c=new Io(2,2,{samples:a,type:sr,minFilter:mr,magFilter:mr}),d=new Io(2,2,{type:sr,minFilter:mr,magFilter:mr}),u=new Io(2,2,{type:sr,minFilter:mr,magFilter:mr}),v=new is(-1,1,1,-1,0,1),b=new Dt(2,2),g=new Je({uniforms:{tScene:{value:c.texture}},depthTest:!1,depthWrite:!1,vertexShader:ea,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D tScene;
        void main() {
          vec3 c = texture2D(tScene, vUv).rgb;
          float lum = max(c.r, max(c.g, c.b));
          float soft = smoothstep(1.05, 2.4, lum);
          gl_FragColor = vec4(min(c, vec3(4.5)) * soft, 1.0);
        }
      `}),p=new Je({uniforms:{tInput:{value:null},uTexel:{value:new Ct(1/512,1/512)},uDir:{value:new Ct(1,0)}},depthTest:!1,depthWrite:!1,vertexShader:ea,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D tInput;
        uniform vec2 uTexel;
        uniform vec2 uDir;
        void main() {
          vec2 stepUv = uTexel * uDir * 1.48;
          vec3 acc = texture2D(tInput, vUv).rgb * 0.227027;
          acc += texture2D(tInput, vUv + stepUv * 1.0).rgb * 0.1945946;
          acc += texture2D(tInput, vUv - stepUv * 1.0).rgb * 0.1945946;
          acc += texture2D(tInput, vUv + stepUv * 2.0).rgb * 0.1216216;
          acc += texture2D(tInput, vUv - stepUv * 2.0).rgb * 0.1216216;
          acc += texture2D(tInput, vUv + stepUv * 3.0).rgb * 0.054054;
          acc += texture2D(tInput, vUv - stepUv * 3.0).rgb * 0.054054;
          acc += texture2D(tInput, vUv + stepUv * 4.0).rgb * 0.016216;
          acc += texture2D(tInput, vUv - stepUv * 4.0).rgb * 0.016216;
          gl_FragColor = vec4(acc, 1.0);
        }
      `}),h=new Je({uniforms:{tScene:{value:c.texture},tBloom:{value:d.texture}},depthTest:!1,depthWrite:!1,vertexShader:ea,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D tScene;
        uniform sampler2D tBloom;

        void main() {
          vec3 source = texture2D(tScene, vUv).rgb;
          vec3 bloom = texture2D(tBloom, vUv).rgb;

          vec3 film = source + bloom * 0.25;

          // Subtle photographic lens vignette preserving edge depth without muddying the top ring
          vec2 centred = (vUv - 0.5) * vec2(1.05, 0.92);
          float edge = dot(centred, centred);
          film *= 1.0 - 0.44 * edge;

          gl_FragColor = vec4(film, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>

          // Gentle cinema S-curve toe for rich velvet obsidian blacks and crisp sculptural highlights
          vec3 c = gl_FragColor.rgb;
          vec3 curved = c * c * (3.0 - 2.0 * c);
          c = mix(c, curved, 0.14);

          // Whisper-fine analog grain to prevent banding in dark concrete gradients
          float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584))));
          gl_FragColor.rgb = c + (grain - 0.5) * 0.007;
        }
      `}),y=new qo;y.add(new Xt(b,g));const L=new qo;L.add(new Xt(b,p));const R=new qo;return R.add(new Xt(b,h)),{sceneTarget:c,blurA:d,blurB:u,orthoCam:v,quadGeo:b,extractMat:g,blurMat:p,compositeMat:h,extractScene:y,blurScene:L,compositeScene:R,size:new Ct}},[a]);return f.useEffect(()=>()=>{n.sceneTarget.dispose(),n.blurA.dispose(),n.blurB.dispose(),n.quadGeo.dispose(),n.extractMat.dispose(),n.blurMat.dispose(),n.compositeMat.dispose()},[n]),bt(({gl:c,scene:d,camera:u})=>{if(!r&&!e.current)return;if(!c.extensions.has("EXT_color_buffer_float")){c.render(d,u);return}c.getDrawingBufferSize(n.size);const v=Math.max(2,n.size.x),b=Math.max(2,n.size.y),g=o?.22:.35,p=Math.max(2,Math.floor(v*g)),h=Math.max(2,Math.floor(b*g));(n.sceneTarget.width!==v||n.sceneTarget.height!==b)&&n.sceneTarget.setSize(v,b),(n.blurA.width!==p||n.blurA.height!==h)&&(n.blurA.setSize(p,h),n.blurB.setSize(p,h)),n.blurMat.uniforms.uTexel.value.set(1/p,1/h),c.setRenderTarget(n.sceneTarget),c.render(d,u),c.setRenderTarget(n.blurA),c.render(n.extractScene,n.orthoCam);for(let y=0;y<(o?1:2);y++)n.blurMat.uniforms.tInput.value=n.blurA.texture,n.blurMat.uniforms.uDir.value.set(1,0),c.setRenderTarget(n.blurB),c.render(n.blurScene,n.orthoCam),n.blurMat.uniforms.tInput.value=n.blurB.texture,n.blurMat.uniforms.uDir.value.set(0,1),c.setRenderTarget(n.blurA),c.render(n.blurScene,n.orthoCam);c.setRenderTarget(null),c.render(n.compositeScene,n.orthoCam)},1),null}function $s(e){const r=new Set,t=[],a=o=>{o instanceof ls&&!o.isRenderTargetTexture&&!r.has(o)&&(r.add(o),t.push(o))};return a(e.environment),e.traverse(o=>{const c=o.material;if(!c)return;const d=Array.isArray(c)?c:[c];for(const u of d)if(u){for(const v of Object.values(u))a(v);if(u instanceof Je&&u.uniforms)for(const v of Object.values(u.uniforms))v&&a(v.value)}}),t}function sn(e){const r=[];return e.traverse(t=>{t instanceof cs||(!t.visible||t.frustumCulled)&&(r.push({obj:t,visible:t.visible,frustumCulled:t.frustumCulled}),t.visible=!0,t.frustumCulled=!1)}),r}function cn(e){for(let r=0;r<e.length;r++){const t=e[r];t.obj.visible=t.visible,t.obj.frustumCulled=t.frustumCulled}}function Js({renderFrame:e,onExperienceReady:r,anisotropy:t}){const{gl:a,scene:o,camera:n}=It(),c=f.useRef("waiting"),d=f.useRef([]),u=f.useRef(0),v=f.useRef(0),b=f.useRef(null),g=f.useRef(null);return f.useEffect(()=>()=>{g.current?.dispose(),b.current&&a.getContext().deleteSync(b.current)},[a]),bt(()=>{if(c.current==="done")return;if(c.current==="compiling"){if(performance.now()-v.current<3e4)return;c.current="draw"}if(c.current==="waiting"){if(!fo().assetsReadyForWarmup)return;d.current=$s(o),u.current=d.current.length,c.current="upload",wo(.04);return}if(c.current==="upload"){const h=performance.now();for(let i=0;i<4&&d.current.length;i++){const E=d.current.pop();if(E.anisotropy>t&&(E.anisotropy=t,E.needsUpdate=!0),a.initTexture(E),performance.now()-h>5)break}if(wo(.4-.36*d.current.length/Math.max(1,u.current)),d.current.length)return;a.extensions.has("EXT_color_buffer_float")&&(g.current=new Io(48,48,{type:sr}));const L=sn(o),R=a.getRenderTarget();c.current="compiling",v.current=performance.now();try{a.setRenderTarget(g.current),o.updateMatrixWorld(!0),a.compileAsync(o,n).catch(i=>{console.warn("Parallel shader warmup unavailable. Using the draw pass.",i)}).finally(()=>{c.current==="compiling"&&(c.current="draw")}),wo(.63)}finally{a.setRenderTarget(R),cn(L)}return}if(c.current==="draw"){const h=a.getRenderTarget(),y=sn(o);try{a.setRenderTarget(g.current),a.shadowMap.needsUpdate=!0,a.render(o,n)}finally{a.setRenderTarget(h),cn(y),g.current?.dispose(),g.current=null}wo(1),Jo(.2),a.shadowMap.needsUpdate=!0,e.current=!0,c.current="settle";return}const p=a.getContext();if(c.current==="settle"){b.current=p.fenceSync(p.SYNC_GPU_COMMANDS_COMPLETE,0),p.flush(),e.current=!1,c.current="fence",Jo(.75);return}if(b.current){if(p.clientWaitSync(b.current,0,0)===p.TIMEOUT_EXPIRED)return;p.deleteSync(b.current),b.current=null}c.current="done",Jo(1),Fs(),r()},.9),null}const Ur=32;function So(e){const r=Math.sin(e*127.1+311.7)*43758.5453123;return r-Math.floor(r)}const nr={intensity:0,x:.84,z:1.17};function Qs({actuatorRef:e,groundingOffset:r,active:t}){const{camera:a}=It(),o=f.useRef(null),n=f.useRef(null),c=f.useRef(null),d=f.useRef(null),u=f.useRef(null),v=f.useRef(null),b=f.useRef(-1),g=f.useRef(Array.from({length:Ur},(C,D)=>({active:!1,x:0,y:-10,z:0,vx:0,vy:0,vz:0,age:0,life:.6,size:.01,seed:So(D*19.3+5.7)}))),p=f.useRef(0),h=f.useRef(0),{emberGeo:y,emberMat:L}=f.useMemo(()=>{const C=new Dt(1,1),D=new Float32Array(Ur);C.setAttribute("aEmberAlpha",new ir(D,1));const Q=new Je({transparent:!0,depthWrite:!1,blending:Pt,vertexShader:`
        attribute float aEmberAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aEmberAlpha;
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          float d = length((vUv - 0.5) * 2.0);
          if (d > 1.0) discard;
          float core = exp(-d * d * 11.5);
          float halo = pow(max(0.0, 1.0 - d), 2.5);
          vec3 col = mix(vec3(2.2, 0.28, 0.025), vec3(4.8, 1.85, 0.42), core);
          float a = clamp((core * 1.15 + halo * 0.45) * vAlpha, 0.0, 1.0);
          gl_FragColor = vec4(col * a, a);
        }
      `});return{emberGeo:C,emberMat:Q}},[]),{engineCoreGeo:R,engineCoreMat:i}=f.useMemo(()=>{const C=new Dt(.84,.2,1,1),D=new Je({transparent:!0,depthWrite:!1,blending:Pt,side:gr,uniforms:{uEnergy:{value:0},uTime:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        uniform float uEnergy;
        uniform float uTime;
        void main() {
          if (uEnergy <= 0.002) discard;
          // Recessed twin-bank longitudinal motorsport heat louver slats matching concept bottom-left!
          float xCentered = (vUv.x - 0.5) * 2.0;
          float yCentered = (vUv.y - 0.5) * 2.0;

          float edgeMask = (1.0 - smoothstep(0.68, 1.0, abs(xCentered)))
                         * (1.0 - smoothstep(0.55, 1.0, abs(yCentered)));

          // Crisp twin hot louver banks around center spine (3 blazing central slots + dimmer outer gills)
          float centerBank = exp(-pow(xCentered / 0.34, 2.0));
          float outerGills = exp(-pow((abs(xCentered) - 0.56) / 0.24, 2.0)) * 0.42;
          float bankMask = clamp(centerBank + outerGills, 0.0, 1.0);

          // Razor-sharp slatted longitudinal exhaust/intake ribs
          float slatPhase = abs(sin((xCentered * 9.5 + 0.5) * 3.14159265));
          float ribCore = pow(smoothstep(0.45, 0.96, slatPhase), 2.2);
          float ribHalo = smoothstep(0.15, 0.85, slatPhase) * 0.45;

          float pulse = 0.93 + 0.07 * sin(uTime * 3.8 + xCentered * 6.0);
          float heat = edgeMask * bankMask * (ribCore * 1.15 + ribHalo * 0.45) * uEnergy * pulse;

          vec3 deepEmber = vec3(1.45, 0.14, 0.015);
          vec3 moltenSlot = vec3(3.15, 0.72, 0.09);
          vec3 col = mix(deepEmber, moltenSlot, smoothstep(0.28, 0.92, ribCore * bankMask));
          float a = clamp(heat, 0.0, 1.0);
          gl_FragColor = vec4(col * a, a);
        }
      `});return{engineCoreGeo:C,engineCoreMat:D}},[]),{beamGeo:E,beamMat:G}=f.useMemo(()=>{const D=new vr(.07,.74,3.15,28,1,!0);D.translate(0,-3.15*.5,0),D.rotateX(-Math.PI*.5);const Q=new Je({transparent:!0,depthWrite:!1,blending:Pt,side:Yr,uniforms:{uEnergy:{value:0},uTime:{value:0}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        uniform float uEnergy;
        uniform float uTime;
        void main() {
          if (uEnergy <= 0.002) discard;
          // vUv.y = 1 at lens origin, 0 at far end of beam
          float along = 1.0 - vUv.y;
          float nearFade = smoothstep(0.0, 0.08, along);
          float farFade = pow(max(0.0, 1.0 - along), 1.65);
          // Smooth grazing edge falloff eliminates any polygonal silhouette!
          float ndv = abs(dot(normalize(vNormalV), normalize(vViewDir)));
          float edgeSoft = pow(smoothstep(0.06, 0.84, ndv), 1.9);
          float dustBreath = 0.92 + 0.08 * sin(along * 11.0 - uTime * 0.9 + vUv.x * 12.56);
          float alpha = nearFade * farFade * edgeSoft * dustBreath * uEnergy * 0.135;
          vec3 col = vec3(0.94, 0.97, 1.0) * 1.42;
          gl_FragColor = vec4(col * alpha, alpha);
        }
      `});return{beamGeo:D,beamMat:Q}},[]);f.useEffect(()=>{const C=[c.current,d.current,u.current,v.current];for(const D of C)D&&(D.userData.ignoreHoverRaycast=!0)},[]),f.useEffect(()=>()=>{nr.intensity=0,y.dispose(),L.dispose(),R.dispose(),i.dispose(),E.dispose(),G.dispose()},[y,L,R,i,E,G]);const T=f.useMemo(()=>new kr,[]),J=f.useMemo(()=>new ke,[]),A=f.useMemo(()=>new ke,[]),Y=f.useMemo(()=>new co,[]),O=r[0],j=r[1],U=r[2];return bt((C,D)=>{const Q=Math.min(D,.05),K=C.clock.elapsedTime,B=e.current;if(!t||!B){o.current&&(o.current.intensity=0),n.current&&(n.current.intensity=0),c.current&&(c.current.visible=!1),d.current&&(d.current.visible=!1),u.current&&(u.current.visible=!1),v.current&&(v.current.visible=!1),nr.intensity=0;return}const H=B.wheelHeat,M=[H.x,H.y,H.z,H.w];let _=0,w=0;for(let q=0;q<4;q++)M[q]>_&&(_=M[q],w=q);const P=Math.max(0,B.springs.hood.value),k=Math.max(0,B.springs["door-l"].value),z=Math.max(0,B.springs["door-r"].value),$=Math.max(k,z),ne=Math.max(0,B.springs["drs-engine"].value,S.scrollEngineGlow),ie=1-V.smoothstep(S.cabinFocus,.04,.36),Z=Math.max(0,ee.carOpticsEnergy,S.scrollOptics)*ie,ae=B.discCentersWorld[w],xe=w===0||w===2?1:-1;Y.copy(jt.matrixWorld).invert();const F=A.copy(ae).applyMatrix4(Y);o.current&&(_>.005?(J.set(F.x+xe*.07,Math.max(.24,F.y+.01),F.z+(w<2?.02:-.02)),b.current!==w||o.current.intensity<.05?(o.current.position.copy(J),b.current=w):o.current.position.lerp(J,1-Math.exp(-Q*24)),o.current.intensity=_*.62):o.current.intensity=V.damp(o.current.intensity,0,12,Q)),nr.intensity=_,nr.x=ae.x+xe*.14,nr.z=ae.z;const I=c.current;if(I){const q=y.getAttribute("aEmberAlpha");if(ee.qaOverrideActive&&(ee.carZone==="wheel-front-l"||ee.carZone==="wheel-front-r"||ee.carZone==="wheel-rear-l"||ee.carZone==="wheel-rear-r")&&_>.05){for(let le=0;le<Ur;le++){if(le>=15){q.setX(le,0),T.position.set(0,-10,0),T.scale.setScalar(1e-4),T.updateMatrix(),I.setMatrixAt(le,T.matrix);continue}const X=So(le*9.7+1.3),pe=So(le*15.1+4.7),ye=So(le*23.3+8.9),Ce=-1.75+X*3.8,ge=.145+pe*.135,Oe=F.x+xe*(.04+ye*.18),Ue=Math.max(.05,F.y+Math.sin(Ce)*ge-ye*.05),fe=F.z+Math.cos(Ce)*ge,Se=.0095+X*.0105;q.setX(le,(.58+.42*(1-pe))*_),T.position.set(Oe,Ue,fe),T.quaternion.copy(a.quaternion),T.scale.set(Se,Se,1),T.updateMatrix(),I.setMatrixAt(le,T.matrix)}I.visible=!0,q.needsUpdate=!0,I.instanceMatrix.needsUpdate=!0}else{const Re=g.current;if(_>.25)for(p.current+=Q*(10+_*14);p.current>=1;){p.current-=1;const X=Re[h.current];h.current=(h.current+1)%Ur;const pe=Math.random()*Math.PI*2,ye=.12+Math.random()*.085;X.active=!0,X.x=F.x+xe*(.02+Math.random()*.06),X.y=Math.max(.08,F.y+Math.sin(pe)*ye),X.z=F.z+Math.cos(pe)*ye,X.vx=xe*(.06+Math.random()*.14),X.vy=-.05+Math.random()*.16,X.vz=(Math.random()-.5)*.14,X.age=0,X.life=.42+Math.random()*.55,X.size=.009+Math.random()*.01}let le=!1;for(let X=0;X<Ur;X++){const pe=Re[X];if(!pe.active){q.setX(X,0),T.position.set(0,-10,0),T.scale.setScalar(1e-4),T.updateMatrix(),I.setMatrixAt(X,T.matrix);continue}if(pe.age+=Q,pe.age>=pe.life){pe.active=!1,q.setX(X,0),T.position.set(0,-10,0),T.scale.setScalar(1e-4),T.updateMatrix(),I.setMatrixAt(X,T.matrix);continue}le=!0;const ye=pe.age/pe.life;pe.vy-=.14*Q,pe.x+=pe.vx*Q,pe.y=Math.max(.02,pe.y+pe.vy*Q),pe.z+=(pe.vz+Math.sin(K*5+pe.seed*19)*.04)*Q,pe.vx*=Math.exp(-Q*1.9);const Ce=V.smoothstep(ye,0,.12)*Math.pow(1-ye,1.7)*(.75+.25*Math.sin(K*14+pe.seed*31)),ge=pe.size*(.65+.45*(1-ye));q.setX(X,Ce),T.position.set(pe.x,pe.y,pe.z),T.quaternion.copy(a.quaternion),T.scale.set(ge,ge,1),T.updateMatrix(),I.setMatrixAt(X,T.matrix)}I.visible=le,le&&(q.needsUpdate=!0,I.instanceMatrix.needsUpdate=!0)}}if(n.current){const q=n.current,oe=S.cabinFocus;if(oe>.02)q.color.set("#f4eadf"),q.distance=2.8,q.position.set(O+.02,j+1.09,U-.36),q.intensity=oe*.95;else if(P>=$&&P>=ne&&P>.005)q.color.set("#cfe4ff"),q.distance=.92,q.position.set(O+0,j+.58,U+1.56),q.intensity=P*1.15;else if($>=ne&&$>.005){const Re=k>=z?1:-1;q.color.set("#d92410"),q.distance=1.15,q.position.set(O+Re*.18,j+.72,U-.14),q.intensity=$*1.55}else ne>.005?(q.color.set("#ff5010"),q.distance=.92,q.position.set(O+0,j+.82,U-1.92),q.intensity=ne*.95):q.intensity=0}d.current&&(d.current.visible=ne>.01,i.uniforms.uEnergy.value=ne,i.uniforms.uTime.value=K);const re=Z>.01;G.uniforms.uEnergy.value=Z,G.uniforms.uTime.value=K,u.current&&(u.current.visible=re),v.current&&(v.current.visible=re)}),l.jsxs("group",{name:"porsche-localized-hover-effects",children:[l.jsx("pointLight",{ref:o,color:"#ff3d08",intensity:0,distance:.86,decay:2,position:[.82,.32,1.17]}),l.jsx("instancedMesh",{ref:c,args:[y,L,Ur],visible:!1,renderOrder:7,frustumCulled:!1}),l.jsx("pointLight",{ref:n,color:"#f4eadf",intensity:0,distance:2.8,decay:2,position:[O+.02,j+1.09,U-.36]}),l.jsx("mesh",{ref:d,geometry:R,material:i,position:[O+0,j+.792,U-1.89],rotation:[-Math.PI*.5+.11,0,0],visible:!1,renderOrder:4}),l.jsx("mesh",{ref:u,geometry:E,material:G,position:[O+.69,j+.655,U+1.66],rotation:[.165,.03,0],visible:!1,renderOrder:6}),l.jsx("mesh",{ref:v,geometry:E,material:G,position:[O-.69,j+.655,U+1.66],rotation:[.165,-.03,0],visible:!1,renderOrder:6})]})}function ei(e){const r=f.useContext(Pr),{floor:t,floorNormal:a,floorRough:o,floorGi:n,floorCove:c}=Br(),d=f.useMemo(()=>{for(const g of[t,a,o])g.wrapS=g.wrapT=Et,g.anisotropy=8,g.needsUpdate=!0;n.wrapS=n.wrapT=lo,c.wrapS=c.wrapT=lo,n.colorSpace=qt,c.colorSpace=qt;const u=new Dt(34,34),v=new Je({uniforms:{...r,albedo:{value:t},normalTex:{value:a},rough:{value:o},floorNeutralGi:{value:n},floorCoveGi:{value:c},uCarHover:{value:0},uCarAngle:{value:.4},uOpticsHover:{value:0},uWheelGlowPos:{value:new Ct(.88,1.17)},uWheelGlowIntensity:{value:0},uFloorFracture:{value:0},uCoveBright:{value:1}},vertexShader:`
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        varying vec3 vWorld;
        uniform sampler2D albedo;
        uniform sampler2D normalTex;
        uniform sampler2D rough;
        uniform sampler2D floorNeutralGi;
        uniform sampler2D floorCoveGi;
        uniform float wave;
        uniform vec3 accent;
        uniform float uCarHover;
        uniform float uCarAngle;
        uniform float uOpticsHover;
        uniform vec2 uWheelGlowPos;
        uniform float uWheelGlowIntensity;
        uniform float uFloorFracture;
        uniform float uCoveBright;

        float crispLine(float v, float width) {
          float edge = max(0.0016, fwidth(v) * 0.9);
          return 1.0 - smoothstep(width - edge, width + edge, abs(v));
        }

        // GGX normal distribution for authentic dry matte concrete grazing sheen
        float ggxD(float ndh, float alpha) {
          float a2 = alpha * alpha;
          float d = ndh * ndh * (a2 - 1.0) + 1.0;
          return a2 / max(0.0001, 3.14159265 * d * d);
        }

        // Hash micro-mineral concrete pore grain (eliminates smooth plastic CG look)
        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        void main() {
          vec2 p = vWorld.xz;
          float dOrigin = length(p);

          // Expanding sharp angular concrete fracture aperture revealing the wet midnight tarmac underneath!
          float fractureRim = 0.0;
          if (uFloorFracture > 0.002) {
            float ang = atan(p.y, p.x);
            // Multi-octave faceted rocky crack silhouette (sharp broken slab edges, never smooth blobs!)
            float j1 = abs(fract(ang * 2.2 + 0.17) - 0.5) * 1.35;
            float j2 = sin(ang * 11.0 - 0.7) * 0.28 + cos(ang * 23.0 + p.x * 0.75) * 0.16;
            float j3 = (hash21(floor(p * 1.8)) - 0.5) * 0.28;
            float crackRad = uFloorFracture * 14.2 + (j1 + j2 + j3) * (0.52 + uFloorFracture * 0.65);
            float distEdge = dOrigin - crackRad;
            if (distEdge < 0.0) discard;
            fractureRim = exp(-distEdge * 5.5) * smoothstep(0.0, 0.06, uFloorFracture);
          }

          // Turntable groove centered cleanly so front arc frames the car above the Chalk swatches
          vec2 pDeck = p - vec2(0.0, -0.22);
          float dDeck = length(pDeck);

          // 1. Multi-scale hand-troweled matte micro-cement concrete sampling
          vec2 uvFine = p * 0.42;
          vec2 uvMid  = p * 0.145 + vec2(0.37, 0.71);
          vec2 uvCloud = p * 0.048 + vec2(0.19, 0.44);

          float fineDiff = texture2D(albedo, uvFine).r;
          float midDiff  = texture2D(albedo, uvMid).r;
          float cloudDiff = texture2D(albedo, uvCloud).r;

          float fineRough = texture2D(rough, uvFine).r;
          float midRough  = texture2D(rough, uvMid).r;
          float cloudRough = texture2D(rough, uvCloud).r;

          // Tactile fine stone aggregate micro-grain (fades smoothly with distance to avoid shimmer)
          float grainDistFade = 1.0 - smoothstep(5.0, 14.0, length(cameraPosition - vWorld));
          float microPore = (hash21(floor(p * 110.0)) - 0.5) * 0.065 * grainDistFade;

          // Rich organic troweled micro-cement tonal contrast (deep anthracite-charcoal matte clouds)
          float concreteAlbedo = mix(mix(fineDiff, midDiff, 0.46), cloudDiff, 0.36);
          concreteAlbedo = pow(clamp(smoothstep(0.14, 0.90, concreteAlbedo), 0.05, 1.0), 1.38);
          concreteAlbedo = clamp(concreteAlbedo + microPore, 0.04, 1.0);

          // True DRY MATTE / VELVETY SATIN-MATTE micro-cement roughness [0.37 .. 0.65] — ZERO mirror reflection!
          float rawRough = mix(mix(fineRough, midRough, 0.48), cloudRough, 0.34);
          float roughness = mix(0.37, 0.65, clamp(rawRough, 0.0, 1.0));

          // Tactile dry concrete micro-bump normal
          vec2 nFine = (texture2D(normalTex, uvFine).xy - 0.5) * 0.28;
          vec2 nMid  = (texture2D(normalTex, uvMid).xy - 0.5) * 0.18;
          vec3 N = normalize(vec3(nFine.x + nMid.x, 1.0, nFine.y + nMid.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float ndv = max(0.02, dot(N, V));

          // 2. Sample real Blender Cycles multi-bounce GI lightmaps ([-12..+12m] -> [0..1])
          vec2 giUv = clamp((p + 12.0) / 24.0, 0.002, 0.998);
          vec3 cyclesNeutral = texture2D(floorNeutralGi, giUv).rgb;
          vec3 cyclesCove = texture2D(floorCoveGi, giUv).rgb;

          // Deep moody dark charcoal concrete base with natural studio pool under the car
          float centerDiffuse = exp(-0.082 * dOrigin * dOrigin);
          vec3 diffuseBase = vec3(0.011, 0.0116, 0.013) * (0.22 + 0.96 * concreteAlbedo)
            * (0.14 + 0.86 * centerDiffuse);
          vec3 giDiffuse = cyclesNeutral * 0.105 * (0.32 + 0.78 * concreteAlbedo);

          // 3. Physically accurate DRY MATTE-SATIN rough-GGX sheen from overhead ceiling cove
          //    + subtle path-traced diffused light bounce from front Chalk bumper & white DRLs!
          vec3 R = reflect(-V, N);
          float tHit = max(0.01, (2.40 - vWorld.y) / max(0.08, R.y));
          vec2 hitXZ = p + R.xz * tHit;
          vec2 cCenter = vec2(0.20, -1.80);
          vec2 toHit = hitXZ - cCenter;
          float hitDist = max(0.001, length(toHit));
          vec2 closestRingXZ = cCenter + (toHit / hitDist) * 3.60;
          vec3 Lring = normalize(vec3(closestRingXZ.x, 2.40, closestRingXZ.y) - vWorld);
          vec3 Hring = normalize(Lring + V);
          float ndhRing = max(0.0, dot(N, Hring));

          // Rough microfacet GGX lobe tuned for dry honed micro-cement grazing sheen
          float alpha = roughness * roughness;
          float F0 = 0.034;
          float fresnel = F0 + (1.0 - F0) * pow(1.0 - ndv, 3.9);
          float ringSpec = ggxD(ndhRing, max(0.18, alpha)) * fresnel * 0.24;

          // Subtle path-traced diffused bounce directly ahead of front bumper & white DRL LEDs
          // (wide powdery rough-concrete light scatter — zero mirror reflection of wheels or edges!)
          vec3 LdrlL = normalize(vec3(0.68, 0.44, 2.08) - vWorld);
          vec3 LdrlR = normalize(vec3(-0.68, 0.44, 2.08) - vWorld);
          float drlSpecL = ggxD(max(0.0, dot(N, normalize(LdrlL + V))), max(0.24, alpha))
            * exp(-dot(p - vec2(0.72, 2.45), p - vec2(0.72, 2.45)) * 0.34);
          float drlSpecR = ggxD(max(0.0, dot(N, normalize(LdrlR + V))), max(0.24, alpha))
            * exp(-dot(p - vec2(-0.62, 2.45), p - vec2(-0.62, 2.45)) * 0.34);
          float noseBounce = (drlSpecL + drlSpecR * 0.85) * fresnel * (0.28 + 0.18 * uCarHover);

          // Broad soft overhead ceiling dome bounce positioned naturally ahead of the front bumper
          vec3 Ldome = normalize(vec3(-0.28, 2.42, 0.95) - vWorld);
          vec3 Hdome = normalize(Ldome + V);
          float domeSpec = ggxD(max(0.0, dot(N, Hdome)), max(0.28, alpha * 1.12)) * fresnel * 0.16;

          // Modulate sheen by concrete trowel variation so burnished micro-cement clouds catch powdery satin sheen
          float sheenFocus = 0.32 + 0.68 * exp(-0.048 * dOrigin * dOrigin);
          float sheenMask = (0.30 + 0.96 * concreteAlbedo * (1.22 - 0.52 * rawRough)) * sheenFocus;
          vec3 matteSheen = vec3(0.95, 0.95, 0.94) * (ringSpec + domeSpec + noseBounce) * sheenMask;

          // 4. Warm golden diffuse + satin-matte grazing bounce spilling gracefully across the concrete from left & right coves
          float angle = atan(p.x, p.y);
          float relAngle = atan(sin(angle + 2.526), cos(angle + 2.526));
          float leftWarm = exp(-pow((relAngle - 0.34) * 3.8, 2.0));
          float rightWarm = exp(-pow((relAngle + 0.25) * 3.2, 2.0));
          float rearFocus = (0.26 * exp(-relAngle * relAngle * 4.4) + 0.78 * leftWarm + 1.38 * rightWarm)
            * exp(-relAngle * relAngle * 1.15);
          float wallSpill = exp(-max(0.0, 10.6 - dOrigin) * 0.24) * 0.62 * rearFocus;
          // Warm grazing sheen strictly along right rear-flank concrete toward turntable groove (matches reference right floor glow!)
          float rightGraze = exp(-dot(p - vec2(-2.2, -2.6), p - vec2(-2.2, -2.6)) * 0.14) * 0.18 * (0.4 + 0.8 * concreteAlbedo);
          vec3 sceneAccent = accent * uCoveBright;
          vec3 coveBounce = sceneAccent * (wallSpill + rightGraze + dot(cyclesCove, vec3(0.333)) * 0.32)
            * (0.34 + 0.82 * concreteAlbedo);

          vec3 base = diffuseBase * (0.45 + 0.55 * uCoveBright) + giDiffuse * (0.45 + 0.55 * uCoveBright) + matteSheen * (0.55 + 0.45 * uCoveBright) + coveBounce;

          // Subtle moody foreground & side dark vignette so bottom HUD floats over velvety dark honed slate
          float foreVignette = 1.0 - smoothstep(2.65, 5.8, dOrigin) * 0.52;
          base *= foreVignette;

          // 5. Crisp recessed circular architectural turntable expansion groove (r = 2.64m)
          float seamRadius = 2.64;
          float groove = crispLine(dDeck - seamRadius, 0.0115);
          float innerBevel = crispLine(dDeck - (seamRadius - 0.015), 0.0045);
          float outerBevel = crispLine(dDeck - (seamRadius + 0.015), 0.0045);
          base *= 1.0 - groove * 0.95;
          base += vec3(0.085, 0.088, 0.094) * (innerBevel * 0.56 + outerBevel * 0.34) * (0.42 + 0.58 * concreteAlbedo);

          // Recessed turntable LED precision filament awakens subtly right along the hovered arc
          if (uCarHover > 0.002) {
            float deckAng = atan(pDeck.x, pDeck.y);
            float dHoverAng = atan(sin(deckAng - uCarAngle), cos(deckAng - uCarAngle));
            float cursorArc = 0.14 + 0.86 * exp(-dHoverAng * dHoverAng * 2.2);
            vec3 grooveCol = mix(vec3(0.95, 0.96, 1.0), accent * 1.2, 0.44);
            float seamFilament = crispLine(dDeck - seamRadius, 0.0075) * cursorArc * uCarHover;
            float seamSpill = exp(-abs(dDeck - seamRadius) * 9.5) * cursorArc * uCarHover * (0.36 + 0.64 * concreteAlbedo);
            base += grooveCol * (seamFilament * 0.44 + seamSpill * 0.052);
          }

          // PDLS+ Matrix LED forward optical beam pools across dry matte concrete ahead of front splitter
          if (uOpticsHover > 0.002) {
            float fwdZ = max(0.0, p.y - 1.66);
            float spread = 0.36 + fwdZ * 0.36;
            float beamL = exp(-pow((p.x - 0.68 - fwdZ * 0.07) / spread, 2.0));
            float beamR = exp(-pow((p.x + 0.68 + fwdZ * 0.07) / spread, 2.0));
            float alongEnv = smoothstep(0.0, 0.36, fwdZ) * exp(-fwdZ * 0.48);
            float floorPool = (beamL + beamR) * alongEnv * uOpticsHover;
            float opticalSheen = 0.38 + 0.92 * concreteAlbedo * (1.22 - 0.44 * rawRough);
            base += vec3(0.92, 0.96, 1.0) * floorPool * (0.24 + 0.34 * fresnel) * opticalSheen;
          }

          // Molten PCCB brake rotor warm orange radiosity spill onto concrete slab right beneath stepped-out wheel arch
          if (uWheelGlowIntensity > 0.002) {
            vec2 dw = p - uWheelGlowPos;
            float wDist2 = dot(dw, dw);
            float wheelPool = exp(-wDist2 * 4.2) * uWheelGlowIntensity;
            float concreteCatch = 0.34 + 0.78 * concreteAlbedo;
            base += vec3(0.88, 0.18, 0.025) * wheelPool * (0.14 + 0.10 * fresnel) * concreteCatch;
          }

          // Crisp dark rocky concrete fracture edge + subtle dry pulverized dust rim (matches concept top panel!)
          if (fractureRim > 0.005) {
            base = mix(base, vec3(0.006, 0.007, 0.009), fractureRim * 0.82);
            base += vec3(0.22, 0.24, 0.27) * pow(fractureRim, 3.6) * 0.24;
          }

          // Subtle dry troweling finish distinction between turntable disk and surrounding gallery slab
          float insideDisk = 1.0 - smoothstep(seamRadius - 0.02, seamRadius + 0.02, dDeck);
          base *= mix(0.92, 1.05, insideDisk);

          // Dynamic dual-ring liquid paint splash shockwave + wet sheen surge across matte concrete!
          if (wave < 0.995) {
            float splashEnv = smoothstep(0.0, 0.06, wave) * pow(max(0.0, 1.0 - wave), 1.35);
            float rPrimary = 1.15 + 9.2 * (1.0 - exp(-wave * 2.85));
            float rSecondary = max(0.4, rPrimary - 1.35);
            float dP = (dOrigin - rPrimary) / 0.42;
            float dS = (dOrigin - rSecondary) / 0.34;
            float primaryBand = exp(-(dP * dP));
            float secondaryBand = exp(-(dS * dS)) * 0.45;
            float wetWake = (1.0 - smoothstep(rPrimary - 0.15, rPrimary + 0.15, dOrigin))
              * exp(-max(0.0, rPrimary - dOrigin) * 0.55) * splashEnv;
            float mineralCatch = 0.42 + 0.88 * concreteAlbedo;
            base += accent * (primaryBand * 0.48 + secondaryBand * 0.24) * splashEnv * mineralCatch;
            base += mix(accent, vec3(0.96, 0.98, 1.0), 0.58) * primaryBand * splashEnv * fresnel * 0.36;
            base += vec3(0.20, 0.21, 0.23) * wetWake * fresnel * mineralCatch * 0.42;
          }

          // Smooth dark architectural perimeter fade beyond gallery wall
          float farFade = 1.0 - smoothstep(10.2, 14.5, dOrigin);
          base *= farFade;

          gl_FragColor = vec4(base, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),b=new Xt(u,v);return b.rotation.x=-Math.PI/2,b.position.y=-.004,b.receiveShadow=!0,b},[t,a,o,n,c,r]);return bt(()=>{const u=S.floorFracture;if(d.visible=u<.985,!d.visible)return;const v=d.material;v.uniforms.uCarHover.value=ee.carEnergy,v.uniforms.uCarAngle.value=ee.carHitAngle,v.uniforms.uOpticsHover.value=Math.max(ee.carOpticsEnergy,S.scrollOptics),v.uniforms.uWheelGlowPos.value.set(nr.x,nr.z),v.uniforms.uWheelGlowIntensity.value=nr.intensity,v.uniforms.uFloorFracture.value=u,v.uniforms.uCoveBright.value=S.coveBrightness}),f.useEffect(()=>()=>{d.geometry.dispose(),d.material.dispose()},[d]),l.jsx("primitive",{object:d})}const Fr=10.6,Vo=3.78,Ra=540,ln=.036,un=.055;function ti(){const r=Ra*4,t=2,a=r+1,o=new Float32Array(a*(t+1)*3),n=new Float32Array(a*(t+1)*3),c=new Float32Array(a*(t+1)*2),d=new Float32Array(a*(t+1)),u=new Float32Array(a*(t+1)),v=[0,.22,.78,.96],b=[Fr,Fr-ln,Fr-ln,Fr],g=[0,1,1,0],p=[-.72,-.18,.18,.72];let h=0,y=0,L=0;for(let E=0;E<=t;E++){const G=E/t,T=un+G*(Vo-un);for(let J=0;J<=r;J++){const A=Math.floor(J/4),Y=J%4,O=(A+v[Y])/Ra,j=O*Math.PI*2,U=b[Y],C=Math.sin(j),D=Math.cos(j);o[h]=U*C,o[h+1]=T,o[h+2]=U*D;const Q=D,K=-C,B=p[Y]*.55;let H=-C+Q*B,M=-D+K*B;const _=Math.hypot(H,M)||1;H/=_,M/=_,n[h]=H,n[h+1]=0,n[h+2]=M,h+=3,c[y]=O,c[y+1]=T/Vo,y+=2,d[L]=g[Y],u[L]=p[Y],L+=1}}const R=[];for(let E=0;E<t;E++)for(let G=0;G<r;G++){const T=E*a+G,J=T+1,A=(E+1)*a+G,Y=A+1;R.push(T,A,Y,T,Y,J)}const i=new Ia;return i.setAttribute("position",new Zt(o,3)),i.setAttribute("normal",new Zt(n,3)),i.setAttribute("uv",new Zt(c,2)),i.setAttribute("aRibDepth",new Zt(d,1)),i.setAttribute("aRibSide",new Zt(u,1)),i.setIndex(R),i}function ri(e){const r=document.createElement("canvas");r.width=512,r.height=512;const t=r.getContext("2d");t.clearRect(0,0,512,512),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ffffff",t.font='700 315px "Archivo", "Arial Black", sans-serif',t.fillText(e,256,266);const a=new Yt(r);return a.colorSpace=br,a.anisotropy=4,a.needsUpdate=!0,a}function oi({bay01Angle:e,bay01Y:r}){const t=f.useContext(Pr),{wall:a,wallRough:o,wallGi:n}=Br(),c=f.useRef(null),d=f.useMemo(()=>ri("01"),[]),u=f.useMemo(()=>{a.wrapS=a.wrapT=Et,o.wrapS=o.wrapT=Et,n.wrapS=Et,n.wrapT=lo,n.colorSpace=qt;const v=ti(),b=new Je({side:Yr,uniforms:{...t,concrete:{value:a},rough:{value:o},wallNeutralGi:{value:n},stencil01:{value:d},uBayAngle:{value:e},uBayY:{value:r},uCoveBright:{value:1}},vertexShader:`
        attribute float aRibDepth;
        attribute float aRibSide;
        varying vec2 vUv;
        varying vec3 vWorld;
        varying float vRibDepth;
        varying float vRibSide;
        void main() {
          vUv = uv;
          vRibDepth = aRibDepth;
          vRibSide = aRibSide;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 accent;
        uniform sampler2D concrete;
        uniform sampler2D rough;
        uniform sampler2D wallNeutralGi;
        uniform sampler2D stencil01;
        uniform float uBayAngle;
        uniform float uBayY;
        uniform float uCoveBright;
        varying vec2 vUv;
        varying vec3 vWorld;
        varying float vRibDepth;
        varying float vRibSide;

        void main() {
          float y = vWorld.y;
          float angle = atan(vWorld.x, vWorld.z);

          // Real 3D fluted rib depth + quiet understated architectural micro-flute contrast (never loud wooden slats!)
          float flutePhase = vUv.x * ${Ra.toFixed(1)};
          float fluteAA = 1.0 - smoothstep(0.22, 0.65, fwidth(flutePhase));
          float ribCrevice = mix(0.56, 1.0, smoothstep(0.05, 0.92, vRibDepth));
          float ribBevel = 0.95 + 0.08 * (1.0 - abs(vRibSide));
          float fluteShade = mix(0.82, ribCrevice * ribBevel, fluteAA);

          // Real tactile matte cast-concrete grain & subtle architectural formwork variation
          vec2 texUv1 = vec2(vUv.x * 26.0, vUv.y * 2.4);
          vec2 texUv2 = vec2(vUv.x * 7.5 + 0.31, vUv.y * 0.85 + 0.17);
          float gritFine = texture2D(concrete, texUv1).r;
          float gritMacro = texture2D(concrete, texUv2).r;
          float matteGrain = texture2D(rough, texUv1).r;
          float concreteSurface = 0.72 + 0.24 * mix(gritFine, gritMacro, 0.45) + 0.08 * (matteGrain - 0.5);

          // Hero back-wall relative angle: relAngle > 0 is LEFT ("01"), relAngle < 0 is RIGHT (rear wing)
          float relAngle = atan(sin(angle + 2.526), cos(angle + 2.526));
          float edgeVignette = exp(-relAngle * relAngle * 3.15);

          // 1. Deep moody dark obsidian-charcoal architectural wall (matches reference dark upper flanks & center!)
          vec3 cyclesNeutral = texture2D(wallNeutralGi, vUv).rgb;
          float neutralLum = dot(cyclesNeutral, vec3(0.299, 0.587, 0.114));
          float topCoveSpill = exp(-max(0.0, 3.25 - y) * 1.95) * 0.0075 * exp(-relAngle * relAngle * 2.6);
          float midCharcoal = exp(-pow((y - 1.75) * 0.78, 2.0)) * 0.0048 * exp(-relAngle * relAngle * 2.1);
          vec3 neutralLight = vec3(0.88, 0.90, 0.94) * (neutralLum * 0.105 + topCoveSpill + midCharcoal)
            + vec3(0.0020, 0.0022, 0.0026);

          // 2. Dramatic sculpted asymmetric architectural floor-cove uplight matching reference:
          // - Crisp focused golden base pool low along floor seam under "01" (decays sharply so "01" sits on dark charcoal)
          // - Rich tall golden-amber column rising cleanly behind the rear quarter & wing (right)
          // - Far-left and far-right flanks plunge into deep obsidian charcoal!
          float centerGlow = exp(-relAngle * relAngle * 9.0);
          float leftPool = exp(-pow((relAngle - 0.34) * 5.8, 2.0));
          float rightCol = exp(-pow((relAngle + 0.25) * 5.2, 2.0));

          float leftMask = (0.14 * centerGlow + 0.72 * leftPool) * edgeVignette;
          float rightMask = (0.20 * centerGlow + 1.42 * rightCol) * edgeVignette;

          float lowSeam = exp(-max(0.0, y - 0.055) * 3.85) * (leftMask * 1.02 + rightMask * 0.96);
          float midRight = exp(-max(0.0, y - 0.055) * 1.28) * rightMask;
          float highRight = exp(-max(0.0, y - 0.055) * 0.78) * rightCol * edgeVignette;

          vec3 sceneAccent = accent * uCoveBright;
          vec3 warmCove = sceneAccent * (lowSeam * 1.15 + midRight * 0.58 + highRight * 0.20);

          // Crisp hot recessed architectural baseboard LED line tucked cleanly into the bottom reveal
          float seamHoriz = (0.28 * centerGlow + 0.74 * leftPool + 1.18 * rightCol) * edgeVignette;
          vec3 coveCore = mix(sceneAccent, vec3(1.0, 0.96, 0.88), 0.72)
            * exp(-max(0.0, y - 0.055) * 32.0) * 1.95 * seamHoriz * uCoveBright;

          // 3. Matte architectural "01" stenciled PHYSICALLY onto the 3D concrete ribs
          float targetAngle = uBayAngle - 3.14159265;
          float dAng = atan(sin(angle - targetAngle), cos(angle - targetAngle));
          // Decreasing dAng moves RIGHT across the back wall when viewed from showroom center
          vec2 stUv = vec2(0.5 - dAng / 0.185, (y - uBayY) / 2.42 + 0.5);
          float stencilMask = 0.0;
          if (stUv.x > 0.0 && stUv.x < 1.0 && stUv.y > 0.0 && stUv.y < 1.0) {
            stencilMask = texture2D(stencil01, stUv).r;
          }

          // Matte painted architectural numeral: reads clean light-graphite over deep obsidian flutes
          vec3 wallAlbedo = mix(vec3(1.0), vec3(6.8, 7.0, 7.3), stencilMask * 0.72);

          vec3 color = (neutralLight * wallAlbedo * (0.35 + 0.65 * uCoveBright) + warmCove * mix(1.0, 1.18, stencilMask * 0.25)) * fluteShade * concreteSurface;
          color += coveCore * (0.48 + 0.52 * fluteShade);

          // Deep velvety architectural shadow pocket where upper flutes tuck behind the ceiling soffit
          float topShadow = 1.0 - smoothstep(2.35, 3.55, y) * 0.80;
          color *= topShadow;

          gl_FragColor = vec4(color, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});return new Xt(v,b)},[a,o,n,d,t,e,r]);return f.useEffect(()=>{const v=u.material;v.uniforms.uBayAngle.value=e,v.uniforms.uBayY.value=r},[u,e,r]),bt(()=>{const v=S.intactStudioAlpha>.02;if(c.current&&(c.current.visible=v),!v)return;const b=u.material;b.uniforms.uCoveBright.value=S.coveBrightness}),f.useEffect(()=>()=>{u.geometry.dispose(),u.material.dispose(),d.dispose()},[u,d]),l.jsxs("group",{ref:c,name:"fluted-concrete-wall",children:[l.jsx("primitive",{object:u}),l.jsxs("mesh",{"position-y":.045,children:[l.jsx("cylinderGeometry",{args:[Fr+.06,Fr+.06,.12,96,1,!0]}),l.jsx("meshBasicMaterial",{color:"#050507",side:Da})]})]})}function ai(){const e=f.useRef(null),r=f.useRef(null),t=f.useRef(null),{size:a}=It(),o=a.width/Math.max(1,a.height)<.85,n=o?6.2:3.6,c=o?3.55:2.4,d=o?0:.2,u=o?0:-1.8,{ceiling:v,outerCeiling:b,wall:g,wallRough:p}=Br(),h=f.useMemo(()=>{v.colorSpace=qt,b.colorSpace=qt,g.wrapS=g.wrapT=Et,p.wrapS=p.wrapT=Et;const y=new ja(n,128);y.rotateX(Math.PI/2);const L=y.attributes.position,R=y.attributes.uv;for(let K=0;K<L.count;K++){const B=L.getX(K),H=L.getZ(K);R.setXY(K,.5+B/(2*n),.5+H/(2*n))}R.needsUpdate=!0;const i=new Je({side:Yr,uniforms:{ceilingGi:{value:v},plaster:{value:g},rough:{value:p}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vLocal;
        void main() {
          vUv = uv;
          vLocal = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D ceilingGi;
        uniform sampler2D plaster;
        uniform sampler2D rough;
        varying vec2 vUv;
        varying vec3 vLocal;

        void main() {
          // Sample real Cycles multi-bounce matte acoustic plaster ceiling GI
          vec3 gi = texture2D(ceilingGi, vUv).rgb;
          vec2 pUv = vLocal.xz * 0.55;
          float grain = texture2D(plaster, pUv).r;
          float micro = texture2D(rough, pUv * 2.1).r;
          float matteTex = 0.8 + 0.2 * grain + 0.06 * (micro - 0.5);

          // Radial distance inside canopy (0 = center, 1 = cove lip)
          float rNorm = clamp(length(vUv - 0.5) * 2.0, 0.0, 1.0);
          // Deep velvety obsidian matte plaster canopy — zero pale grey rim edge next to APEX
          vec3 basePlaster = vec3(0.0011, 0.0012, 0.0015) * matteTex;
          float softRimWash = pow(smoothstep(0.82, 0.98, rNorm), 3.6) * 0.007;
          // Crisp architectural recessed shadow reveal groove directly behind the glowing LED diffuser
          float shadowReveal = 1.0 - smoothstep(0.935, 0.995, rNorm) * 0.85;
          vec3 color = (basePlaster + gi * 0.024 * matteTex + vec3(1.0, 0.97, 0.91) * softRimWash * matteTex) * shadowReveal;

          gl_FragColor = vec4(color, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),E=[new Ct(n-.035,.03),new Ct(n-.01,0),new Ct(n+.045,0),new Ct(n+.06,.04),new Ct(n+.06,.34),new Ct(n-.035,.34)],G=new us(E,128),T=new zt({color:"#030305",roughness:.92,metalness:.04}),J=new Lo(n,.0165,24,240);J.rotateX(Math.PI/2);const A=new Je({transparent:!0,depthWrite:!1,blending:Pt,uniforms:{uRingColor:{value:new Ge("#fff5e6")},uRingIntensity:{value:1}},vertexShader:`
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        uniform vec3 uRingColor;
        uniform float uRingIntensity;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float ndv = abs(dot(normalize(vNormal), normalize(vViewDir)));
          float alpha = pow(smoothstep(0.05, 0.88, ndv), 1.25);
          vec3 col = uRingColor * (6.1 * uRingIntensity) * alpha;
          gl_FragColor = vec4(col, alpha);
        }
      `}),Y=new fs(n-.72,n+1.05,160);Y.rotateX(Math.PI/2);const O=new Je({transparent:!0,depthWrite:!1,blending:Pt,side:Yr,uniforms:{uRadius:{value:n},uRingColor:{value:new Ge("#fff5e6")},uRingIntensity:{value:1}},vertexShader:`
        varying vec3 vPos;
        void main() {
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uRadius;
        uniform vec3 uRingColor;
        uniform float uRingIntensity;
        varying vec3 vPos;
        void main() {
          float r = length(vPos.xz);
          float d = abs(r - uRadius);
          float soft = (exp(-d * 4.2) * 0.16 + exp(-d * 1.45) * 0.048) * uRingIntensity;
          vec3 col = uRingColor * soft;
          gl_FragColor = vec4(col, min(1.0, soft));
        }
      `}),j=Fr+.2,U=new ja(j,96);U.rotateX(Math.PI/2);const C=U.attributes.position,D=U.attributes.uv;for(let K=0;K<C.count;K++)D.setXY(K,.5+C.getX(K)/(2*j),.5+C.getZ(K)/(2*j));D.needsUpdate=!0;const Q=new Je({side:Yr,uniforms:{outerCeilingGi:{value:b},plaster:{value:g}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform sampler2D outerCeilingGi;
        uniform sampler2D plaster;
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          vec3 gi = texture2D(outerCeilingGi, vUv).rgb;
          float grain = texture2D(plaster, vWorld.xz * 0.35).r;
          vec3 col = (vec3(0.0028, 0.003, 0.0035) + gi * 0.28) * (0.82 + 0.18 * grain);
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});return{canopyGeo:y,canopyMat:i,fasciaGeo:G,fasciaMat:T,diffuserGeo:J,diffuserMat:A,haloGeo:Y,haloMat:O,outerGeo:U,outerMat:Q}},[n,v,b,g,p]);return f.useEffect(()=>()=>{h.canopyGeo.dispose(),h.canopyMat.dispose(),h.fasciaGeo.dispose(),h.fasciaMat.dispose(),h.diffuserGeo.dispose(),h.diffuserMat.dispose(),h.haloGeo.dispose(),h.haloMat.dispose(),h.outerGeo.dispose(),h.outerMat.dispose()},[h]),bt(()=>{const y=S.intactStudioAlpha>.02;if(e.current&&(e.current.visible=y),!y)return;r.current&&(r.current.position.y=c),t.current&&(t.current.position.y=Vo);const L=1+We.energy*.42;h.diffuserMat.uniforms.uRingColor.value.copy(S.ringColor).lerp(We.highlightColor,We.energy*.35),h.diffuserMat.uniforms.uRingIntensity.value=S.ringIntensity*L,h.haloMat.uniforms.uRingColor.value.copy(h.diffuserMat.uniforms.uRingColor.value),h.haloMat.uniforms.uRingIntensity.value=S.ringIntensity*L}),l.jsxs("group",{ref:e,name:"architectural-showroom-ceiling",children:[l.jsxs("group",{ref:r,position:[d,c,u],children:[l.jsx("mesh",{"position-y":.03,geometry:h.canopyGeo,material:h.canopyMat}),l.jsx("mesh",{geometry:h.fasciaGeo,material:h.fasciaMat}),l.jsx("mesh",{"position-y":-.004,geometry:h.diffuserGeo,material:h.diffuserMat}),l.jsx("mesh",{"position-y":-.012,geometry:h.haloGeo,material:h.haloMat})]}),l.jsx("mesh",{ref:t,position:[0,Vo,0],geometry:h.outerGeo,material:h.outerMat})]})}function ni({resolution:e,reduced:r}){const{size:t}=It(),a=t.width/Math.max(1,t.height)<.85,o=a?.86:1.145,n=a?2.66:1.84;return l.jsxs("group",{name:"APEX architectural gallery",children:[l.jsx(oi,{bay01Angle:o,bay01Y:n}),l.jsx(ai,{}),l.jsx(ei,{resolution:e,reduced:r})]})}const si={target:[0,.58,-.02],azimuth:.84,polar:1.18,subjectSpan:4.9,desktopFill:.51,mobileFill:.78,desktopFov:33,mobileFov:38,desktopShiftX:-.155,desktopShiftY:.015,mobileShiftY:.255},ii={keyIntensity:.84,keyPosition:[1.8,11.6,1.8],rimAccentIntensity:1.55,rimAccentPosition:[4.6,4.2,3.8],rimAccentColor:"#eef4ff",atmosphereIntensity:.045},Oo=[{id:"aerodynamics",index:"01",shortLabel:"DRS AERO",railLabel:"01 · DRS AERO",eyebrow:"SUBSYSTEM 01 · AERODYNAMICS",title:"ACTIVE SWAN-NECK DRS WING",subtitle:"HYDRAULIC DUAL-PLANE CFRP · 860 KG DOWNFORCE",description:"Top-mounted swan-neck pylons preserve undisturbed under-wing airflow. Hydraulically actuated upper element flattens via DRS on straights and locks at full attack under braking.",metrics:[{label:"PEAK DOWNFORCE",value:860,unit:"KG",decimals:0,sub:"AT 285 KM/H"},{label:"AERO BALANCE",value:33,unit:"%",decimals:0,sub:"FRONT BIAS"},{label:"DRS ACTUATION",value:.4,unit:"SEC",decimals:1,sub:"HYDRAULIC FLAP"}],hotspotBase:[0,1.31,-2.18],hotspotExplodeOffset:[0,.72,-.42],hotspotWindow:[.06,.44],supportsDrsDemo:!0,macroCamera:{target:[0,1.02,-1.78],azimuth:2.38,polar:1.18,subjectSpan:2.8,desktopFill:.52,mobileFill:.78,desktopFov:31,mobileFov:36,desktopShiftX:-.14,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.35,lighting:{keyIntensity:.78,keyPosition:[-1.4,11.2,-2.8],rimAccentIntensity:1.85,rimAccentPosition:[-2.8,4.4,-4.6],rimAccentColor:"#ecf3ff",atmosphereIntensity:.052}},{id:"weissach-body",index:"02",shortLabel:"WEISSACH",railLabel:"02 · WEISSACH",eyebrow:"SUBSYSTEM 02 · COMPOSITE SHELL",title:"WEISSACH CARBON BODYWORK",subtitle:"EXPOSED 2×2 CFRP HOOD, ROOF & DOORS · -22 KG",description:"Replacing the front luggage bay with a central motorsport radiator enables twin NACA carbon hood extractors, paired with exposed 2×2 weave CFRP roof and featherweight doors.",metrics:[{label:"CURB MASS",value:1450,unit:"KG",decimals:0,sub:"DIN UNLADEN"},{label:"WEISSACH SAVE",value:22,unit:"KG",decimals:0,sub:"CFRP PACKAGE"},{label:"CARBON PANELS",value:14,unit:"PCS",decimals:0,sub:"STRUCTURAL CFRP"}],hotspotBase:[0,1.29,-.35],hotspotExplodeOffset:[0,.92,-.02],hotspotWindow:[.04,.4],macroCamera:{target:[0,.94,.16],azimuth:.76,polar:.92,subjectSpan:4.2,desktopFill:.52,mobileFill:.8,desktopFov:32,mobileFov:36,desktopShiftX:-.15,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.65,lighting:{keyIntensity:.9,keyPosition:[1.6,12,1.6],rimAccentIntensity:1.55,rimAccentPosition:[3.6,5.4,2.6],rimAccentColor:"#f2f7ff",atmosphereIntensity:.048}},{id:"wheels-pccb",index:"03",shortLabel:"WHEELS & PCCB",railLabel:"03 · PCCB BRAKES",eyebrow:"SUBSYSTEM 03 · UNSPRUNG MASS",title:"FORGED MAGNESIUM & PCCB",subtitle:"CENTER-LOCK Y-SPOKE · 410MM CERAMIC ROTORS",description:"20/21-inch forged magnesium center-lock wheels cut 8 kg of rotational mass. Behind them sit 410 mm perforated carbon-ceramic discs and six-piston monobloc calipers.",metrics:[{label:"FRONT ROTOR",value:410,unit:"MM",decimals:0,sub:"CARBON CERAMIC"},{label:"CALIPER PISTONS",value:6,unit:"PISTONS",decimals:0,sub:"FIXED MONOBLOC"},{label:"MASS SAVED",value:8,unit:"KG",decimals:1,sub:"ROTATIONAL INERTIA"}],hotspotBase:[.92,.36,1.17],hotspotExplodeOffset:[.84,.04,0],hotspotWindow:[.22,.68],macroCamera:{target:[.88,.38,1.16],azimuth:1.14,polar:1.32,subjectSpan:1.95,desktopFill:.48,mobileFill:.76,desktopFov:28,mobileFov:33,desktopShiftX:-.15,desktopShiftY:.015,mobileShiftY:.25},explodedDistanceBoost:1.45,lighting:{keyIntensity:.86,keyPosition:[3.4,10.2,2.4],rimAccentIntensity:1.95,rimAccentPosition:[4.2,1.8,2.8],rimAccentColor:"#f5f8ff",atmosphereIntensity:.038}},{id:"powertrain",index:"04",shortLabel:"FLAT-SIX",railLabel:"04 · POWERTRAIN",eyebrow:"SUBSYSTEM 04 · POWERTRAIN",title:"4.0L NATURALLY ASPIRATED FLAT-SIX",subtitle:"INDIVIDUAL THROTTLE BODIES · 9,000 RPM · TITANIUM EXHAUST",description:"Motorsport-bred 4.0-liter naturally aspirated boxer engine with six individual throttle bodies, high-lift camshafts, short-ratio 7-speed PDK, and brushed titanium center exhaust.",metrics:[{label:"PEAK OUTPUT",value:525,unit:"PS",decimals:0,sub:"AT 8,500 RPM"},{label:"ENGINE REDLINE",value:9e3,unit:"RPM",decimals:0,sub:"NATURALLY ASPIRATED"},{label:"0–100 KM/H",value:3.2,unit:"SEC",decimals:1,sub:"7-SPEED PDK"}],hotspotBase:[0,.34,-2.28],hotspotExplodeOffset:[0,.02,-.78],hotspotWindow:[.46,.92],macroCamera:{target:[0,.38,-1.96],azimuth:2.74,polar:1.36,subjectSpan:2.6,desktopFill:.5,mobileFill:.78,desktopFov:30,mobileFov:35,desktopShiftX:-.14,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.25,lighting:{keyIntensity:.78,keyPosition:[.4,10.6,-3.2],rimAccentIntensity:1.9,rimAccentPosition:[1.8,1.9,-5.2],rimAccentColor:"#eef4ff",atmosphereIntensity:.05}},{id:"cockpit",index:"05",shortLabel:"COCKPIT",railLabel:"05 · COCKPIT",eyebrow:"SUBSYSTEM 05 · INTERIOR",title:"CFRP BUCKETS & TRACK COCKPIT",subtitle:"RACE-TEX FULL BUCKET SEATS · 4 ROTARY TRACK DIALS",description:"Full carbon-fiber bucket shells anchor the driver low inside the 992 cell. Four steering-wheel rotary dials allow live trackside adjustment of PASM damping, PTV+, traction, and DRS.",metrics:[{label:"ROTARY MODES",value:4,unit:"DIALS",decimals:0,sub:"PASM · PTV · TC · DRS"},{label:"LATERAL HOLD",value:2.1,unit:"G",decimals:1,sub:"CFRP BUCKET SHELL"},{label:"CARBON CAGE",value:6,unit:"KG",decimals:1,sub:"WEISSACH SPEC"}],hotspotBase:[.34,.92,-.16],hotspotExplodeOffset:[0,.42,-.04],hotspotWindow:[.42,.88],macroCamera:{target:[.16,.84,-.12],azimuth:1.18,polar:.98,subjectSpan:2.75,desktopFill:.52,mobileFill:.78,desktopFov:30,mobileFov:35,desktopShiftX:-.145,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.55,lighting:{keyIntensity:.92,keyPosition:[2.4,11.4,.4],rimAccentIntensity:1.65,rimAccentPosition:[3.8,3.8,.6],rimAccentColor:"#f5f8ff",atmosphereIntensity:.04}},{id:"chassis-optics",index:"06",shortLabel:"CHASSIS",railLabel:"06 · CHASSIS",eyebrow:"SUBSYSTEM 06 · ARCHITECTURE",title:"992 WIDEBODY & DOUBLE-WISHBONE",subtitle:"TEARDROP FRONT AXLE · AERO UNDERBODY · PDLS+ OPTICS",description:"Aluminum-steel composite widebody paired with a motorsport teardrop double-wishbone front suspension that generates 40 kg of pure axle downforce behind quad-point PDLS+ optics.",metrics:[{label:"WIDEBODY WIDTH",value:1900,unit:"MM",decimals:0,sub:"+29MM FRONT TRACK"},{label:"WISHBONE AERO",value:40,unit:"KG",decimals:0,sub:"TEARDROP LINKS"},{label:"RIGIDITY",value:38.5,unit:"KNM",decimals:1,sub:"992 MONOCOQUE"}],hotspotBase:[.68,.68,1.62],hotspotExplodeOffset:[0,.26,.34],hotspotWindow:[.44,.88],macroCamera:{target:[.06,.52,.88],azimuth:.52,polar:1.32,subjectSpan:3.4,desktopFill:.52,mobileFill:.78,desktopFov:31,mobileFov:35,desktopShiftX:-.14,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.4,lighting:{keyIntensity:.82,keyPosition:[1,11,3.2],rimAccentIntensity:1.6,rimAccentPosition:[2.8,2.5,5],rimAccentColor:"#f2f6ff",atmosphereIntensity:.048}}],Vn=Oo.reduce((e,r)=>(e[r.id]=r,e),{});function po(e,r,t){if(t<=r)return e>=t?1:0;const a=Math.max(0,Math.min(1,(e-r)/(t-r)));return a*a*a*(a*(a*6-15)+10)}const Nt=[{id:"front",actNumber:"01",shortLabel:"FRONT",railLabel:"ACT 01 · FRONT",slate:"ACT 01 · 65MM LOW DOLLY SWEEP",title:"Front aero",narrative:"Air enters the central radiator through the nose and escapes through two openings in the bonnet.",telemetry:[{label:"FRONT AERO",value:"ACTIVE DIFFUSER"},{label:"HOOD DUCTS",value:"2× CARBON NACA"},{label:"OPTICS",value:"PDLS+ MATRIX"}],duration:3.2,entryDuration:1.55,start:{target:[.02,.46,1.05],azimuth:.56,polar:1.43,subjectSpan:3.15,desktopFill:.52,mobileFill:.78,desktopFov:31,mobileFov:35,desktopShiftX:-.12,desktopShiftY:.025,mobileShiftY:.27},end:{target:[0,.48,1.12],azimuth:.18,polar:1.38,subjectSpan:2.75,desktopFill:.53,mobileFill:.79,desktopFov:29,mobileFov:34,desktopShiftX:-.095,desktopShiftY:.025,mobileShiftY:.27},lighting:{keyIntensity:.78,keyPosition:[.8,10.8,3.2],rimAccentIntensity:1.55,rimAccentPosition:[2.4,2.4,5.2],rimAccentColor:"#f2f6ff",atmosphereIntensity:.05}},{id:"silhouette",actNumber:"02",shortLabel:"SILHOUETTE",railLabel:"ACT 02 · PROFILE",slate:"ACT 02 · 85MM LATERAL TRACKING",title:"In profile",narrative:"Louvers above the wheels release pressure from the front arches. Side blades guide air along the doors.",telemetry:[{label:"LENGTH",value:"4,572 MM"},{label:"WIDTH",value:"1,900 MM"},{label:"CURB MASS",value:"1,450 KG"}],duration:3.5,entryDuration:1.65,start:{target:[0,.54,.04],azimuth:1.36,polar:1.46,subjectSpan:4.72,desktopFill:.53,mobileFill:.8,desktopFov:29,mobileFov:36,desktopShiftX:-.155,desktopShiftY:.03,mobileShiftY:.275},end:{target:[0,.54,-.12],azimuth:1.72,polar:1.44,subjectSpan:4.62,desktopFill:.54,mobileFill:.81,desktopFov:28,mobileFov:36,desktopShiftX:-.15,desktopShiftY:.03,mobileShiftY:.275},lighting:{keyIntensity:.74,keyPosition:[2.6,11.2,.2],rimAccentIntensity:1.3,rimAccentPosition:[5.6,2.7,.2],rimAccentColor:"#e8effa",atmosphereIntensity:.045}},{id:"rear",actNumber:"03",shortLabel:"REAR",railLabel:"ACT 03 · REAR",slate:"ACT 03 · 58MM REAR ORBIT",title:"Rear diffuser",narrative:"A full-width light strip runs above the twin exhaust outlets and the fins of the rear diffuser.",telemetry:[{label:"POWERTRAIN",value:"4.0L FLAT-SIX"},{label:"REDLINE",value:"9,000 RPM"},{label:"EXHAUST",value:"TITANIUM DUAL"}],duration:3.4,entryDuration:1.75,start:{target:[0,.56,-.45],azimuth:2.34,polar:1.4,subjectSpan:4.05,desktopFill:.54,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.11,desktopShiftY:.025,mobileShiftY:.27},end:{target:[0,.58,-.52],azimuth:2.76,polar:1.35,subjectSpan:3.78,desktopFill:.55,mobileFill:.79,desktopFov:31,mobileFov:35,desktopShiftX:-.105,desktopShiftY:.025,mobileShiftY:.27},lighting:{keyIntensity:.7,keyPosition:[-1.2,11.2,-2.4],rimAccentIntensity:1.75,rimAccentPosition:[-3.2,3.4,-4.8],rimAccentColor:"#e8effc",atmosphereIntensity:.055}},{id:"aerodynamics",actNumber:"04",shortLabel:"AERO & DRS",railLabel:"ACT 04 · DRS",slate:"ACT 04 · ACTIVE AERO CRANE",title:"Active wing",narrative:"Open the upper flap to reduce drag. Close it to bring back the downforce.",telemetry:[{label:"PEAK LOAD",value:"860 KG @ 285"},{label:"REAR WING",value:"SWAN-NECK DRS"},{label:"BALANCE",value:"29% / 71% F·R"}],duration:4.1,entryDuration:1.6,supportsDrsDemo:!0,start:{target:[0,.94,-1.28],azimuth:2.24,polar:1.24,subjectSpan:3.15,desktopFill:.465,mobileFill:.76,desktopFov:31,mobileFov:35,desktopShiftX:-.195,desktopShiftY:.02,mobileShiftY:.265},end:{target:[0,.98,-1.36],azimuth:2.68,polar:1.08,subjectSpan:2.95,desktopFill:.48,mobileFill:.78,desktopFov:29,mobileFov:34,desktopShiftX:-.185,desktopShiftY:.02,mobileShiftY:.265},lighting:{keyIntensity:.78,keyPosition:[-.8,11.6,-2.6],rimAccentIntensity:2.1,rimAccentPosition:[-2.4,4.4,-4.6],rimAccentColor:"#eef4ff",atmosphereIntensity:.06}},{id:"wheels",actNumber:"05",shortLabel:"WHEELS",railLabel:"ACT 05 · WHEELS",slate:"ACT 05 · 100MM MACRO TRACK",title:"Centre lock",narrative:"A single centre nut secures each forged wheel. Behind the spokes, six pistons grip the front ceramic disc.",telemetry:[{label:"WHEELS",value:'20" / 21" FORGED'},{label:"FRONT ROTOR",value:"410 MM PCCB"},{label:"CALIPERS",value:"6-PISTON MONO"}],duration:3.6,entryDuration:1.7,start:{target:[.78,.37,1.15],azimuth:1.44,polar:1.45,subjectSpan:1.54,desktopFill:.46,mobileFill:.75,desktopFov:26,mobileFov:30,desktopShiftX:-.18,desktopShiftY:.015,mobileShiftY:.265},end:{target:[.78,.38,1.12],azimuth:1.72,polar:1.39,subjectSpan:1.42,desktopFill:.47,mobileFill:.76,desktopFov:25,mobileFov:29,desktopShiftX:-.185,desktopShiftY:.015,mobileShiftY:.265},lighting:{keyIntensity:.82,keyPosition:[3.2,9.6,2.2],rimAccentIntensity:1.9,rimAccentPosition:[3.6,1.55,2.3],rimAccentColor:"#f5f8ff",atmosphereIntensity:.036}},{id:"bodywork",actNumber:"06",shortLabel:"BODYWORK",railLabel:"ACT 06 · WEISSACH",slate:"ACT 06 · 55MM OVERHEAD CRANE",title:"Weissach",narrative:"Follow the exposed carbon weave from the bonnet to the roof and mirror caps.",telemetry:[{label:"PACKAGE",value:"WEISSACH CFRP"},{label:"ROOF & HOOD",value:"EXPOSED 2×2"},{label:"WEIGHT SAVED",value:"−15 KG CHASSIS"}],duration:3.9,entryDuration:1.7,start:{target:[0,.5,-.1],azimuth:1.14,polar:.78,subjectSpan:4.55,desktopFill:.54,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.115,desktopShiftY:.015,mobileShiftY:.27},end:{target:[0,.52,.02],azimuth:.72,polar:1.04,subjectSpan:4.42,desktopFill:.53,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.14,desktopShiftY:.02,mobileShiftY:.27},lighting:{keyIntensity:.86,keyPosition:[1.6,11.8,1.2],rimAccentIntensity:1.45,rimAccentPosition:[3.4,5.2,2.2],rimAccentColor:"#f0f5ff",atmosphereIntensity:.048}}];function fn(e,r,t){const a=Math.max(.35,r/Math.max(1,t)),o=r<=900,n=r>900&&r<=1200,c=o?e.mobileFov:e.desktopFov,d=Math.tan(V.degToRad(c*.5)),u=o?e.mobileFill:n?e.desktopFill*.95:e.desktopFill,b=e.subjectSpan*.5/u/(d*a),g=e.subjectSpan<2?1.9:3.2,p=o?17.8:12.6,h=V.clamp(b,g,p),y=o?0:r*(n?e.desktopShiftX*.92:e.desktopShiftX),L=t*(o?e.mobileShiftY:e.desktopShiftY);return{target:new ke(...e.target),azimuth:e.azimuth,polar:e.polar,distance:h,fov:c,shiftX:y,shiftY:L,minDistance:Math.max(1.8,h*.58),maxDistance:Math.max(h*1.42,10.5)}}const ci=[[.73,1.37,0,.56,.04,8.7,34,.168],[.06,1.49,0,.49,1.28,4.65,28,.157],[.85,1.3,.25,.55,.69,6.84,38,.165],[1.57,1.47,0,.56,0,8.35,26,.16],[2.24,1.23,0,.64,-.18,8.52,34,.16],[3.08,1.48,0,.59,-.78,5.32,31,.16],[2.78,1.18,0,.94,-1.28,5.4,34,.174],[2.26,.98,.06,1.12,-1.68,5.25,29,.205],[1.77,1.25,.46,.69,.05,7.75,42,.17],[1.06,1.48,.86,.37,1.17,3.22,26,.192],[1.12,1.13,.56,.62,1.02,5.1,38,.18],[.55,.39,0,.57,0,8.85,36,.16],[.84,1.18,0,.58,-.02,9.61,33,.155]];function li(e,r){const t=e<=900,a=e/Math.max(r,1),o=No(Kr.hero,e,r,!0),n=ci.map(([d,u,v,b,g,p,h,y],L)=>{const R=t?h+5:h,i=t?p*(L===11?.83:.68):p,E=Math.max(i/a,L===11?6.55:L===7?3.5:0),G=Math.max(L===9?1.92:3.15,E/(2*Math.tan(V.degToRad(R/2))));return[d,u,v,b,g,G,R,t?0:-e*y,r*(t?.255:.014)]});n[0]=[o.azimuth,o.polar,o.target.x,o.target.y,o.target.z,o.distance,o.fov,o.shiftX,o.shiftY];const c=n.map((d,u)=>d.map((v,b)=>{const g=v-(n[u-1]?.[b]??v),p=(n[u+1]?.[b]??v)-v;return g*p>0?2*g*p/(g+p):0}));return d=>{const u=V.clamp(d*2,0,n.length-1),v=Math.min(n.length-2,Math.floor(u)),b=u-v,g=b*b*(3-2*b),p=h=>V.lerp(n[v][h],n[v+1][h],g)+b*(1-b)*((1-b)*c[v][h]-b*c[v+1][h]);return{azimuth:p(0),polar:p(1),targetX:p(2),targetY:p(3),targetZ:p(4),distance:p(5),fov:p(6),shiftX:p(7),shiftY:p(8)}}}function Zn(e){const r=e?.84:1,t=e?7:0,a=e?.095:0;return{knots:[[0,.615,1.476,1,0,.57,.02,0,0,e?-.015:-.012,0],[.095,.34,1.522,.77*r,.02,.52,.45,12.5+t,0,e?.04:-.01,-.074],[.155,-.26,1.05,1.06*r,.04,.54,.28,14.5+t,0,a*.6,.068],[.23,.38,1.385,.7*r,.06,.56,1.15,6.2+t,e?0:-.108,e?a:.032,.052],[.34,.54,1.495,.74*r,.34,.44,.76,8+t,e?0:.128,e?a:-.012,-.058],[.45,2.3,1.285,.81*r,.06,.76,-1.02,9.6+t,e?0:-.125,e?a:.088,.065],[.56,2.66,1.462,.78*r,.06,.52,-1.04,11.4+t,e?0:-.172,e?a:.022,-.048],[.64,1.92,1.38,.58*r,.16,.74,-.22,12+t,0,0,-.02],[.934,.79,1.448,.83*r,0,.56,.08,9.2+t,0,-.012,-.026],[.96,.635,1.472,.97,0,.57,.03,1.8,0,e?-.015:-.012,0],[.988,.615,1.476,1,0,.57,.02,0,0,e?-.015:-.012,0],[1,.615,1.476,1,0,.57,.02,0,0,e?-.015:-.012,0]],cabinKnots:[[.618,1.42,1.09,-.48,.16,.8,.3,e?54:44,-.02],[.662,.56,1.03,-.34,.22,.8,.4,e?58:48,0],[.708,.31,.96,e?-.42:-.35,.2,.79,.48,e?66:52,0],[.748,-.08,.965,-.3,.14,.76,.38,e?60:50,.015],[.785,-.41,.97,e?-.28:-.24,.05,.735,.32,e?58:48,.018],[.824,-.44,.985,.06,.18,.73,-.18,e?60:50,0],[.86,e?-.42:-.46,.99,e?.28:.24,.22,.71,-.28,e?62:52,-.014],[.904,.74,1.09,.18,.02,.68,-.04,e?52:44,0],[.932,2.5,1.18,2.55,0,.6,.04,e?50:38,0]]}}const ui=Zn(!0),fi=Zn(!1),dn=(e,r)=>{let t=0;for(;t<e.length-2&&r>e[t+1][0];)t++;const a=e[Math.max(0,t-1)],o=e[t],n=e[t+1],c=e[Math.min(e.length-1,t+2)],d=Math.max(1e-4,n[0]-o[0]),u=V.clamp((r-o[0])/d,0,1),v=u*u,b=v*u;return g=>{const p=a[g],h=o[g],y=n[g],L=c[g],R=.5*(y-p),i=.5*(L-h);return(2*b-3*v+1)*h+(b-2*v+u)*R+(-2*b+3*v)*y+(b-v)*i}};function di({cover:e,activeShot:r,orbitMode:t,vehicleReady:a,pointerRef:o,reducedMotion:n,resetSignal:c,reveal:d,engineering:u,onOrbitStateChange:v,onAutoOrbitPause:b}){const{camera:g,size:p,scene:h}=It(),y=f.useRef(null),L=f.useRef(!1),R=f.useRef(!1),i=f.useRef(!1),E=f.useRef(0),G=f.useRef(!1),T=f.useRef(d.active),J=f.useRef(u.active),A=f.useRef({azimuth:.74,polar:1.38,distance:7.4,targetX:0,targetY:.56,targetZ:.04,fov:34,shiftX:0,shiftY:0}),Y=f.useRef(null),O=f.useRef({az:0,pol:0,dolly:0}),j=f.useRef(new ke),U=f.useRef(new ke),C=f.useRef(new ke),D=f.useRef(new ke),Q=f.useRef(new ke),K=f.useRef(new Ge("#070709")),B=f.useRef(new Ge("#070f1c")),H=f.useRef(new Ge("#060608")),M=f.useRef(new Ge("#040914")),[_,w]=f.useState({min:1.85,max:24}),P=()=>{const F=S.activeCalloutId,I=S.activeCalloutOpacity;if(!F||I<=.02){Wt.activeId=null,Wt.opacity=0;return}const re=Xo.find(oe=>oe.id===F);if(!re){Wt.activeId=null,Wt.opacity=0;return}g.updateMatrixWorld();const q=Q.current.set(re.anchor3D[0],re.anchor3D[1],re.anchor3D[2]).applyMatrix4(jt.matrixWorld);q.project(g),Wt.activeId=F,Wt.opacity=I,Wt.screenX=(q.x+1)*.5,Wt.screenY=(1-q.y)*.5,Wt.inFront=q.z>=-1&&q.z<=1},k=(F,I,re,q,oe,Re)=>{const le=g;if(!le.isPerspectiveCamera)return;const X=V.clamp(F.polar+re,.34,Math.PI/2-.032),pe=Math.max(1.8,F.distance+q),Ce=(V.lerp(9.8,28,S.studioBreakup)-Math.hypot(F.targetX,F.targetZ))/Math.sin(X),ge=(V.lerp(7.4,24,S.studioBreakup)-F.targetY)/Math.cos(X),Oe=Math.min(pe,Ce,ge),Ue=V.radToDeg(2*Math.atan(Math.tan(V.degToRad(F.fov/2))*pe/Oe));j.current.set(F.targetX,F.targetY,F.targetZ),an(j.current,Oe,X,F.azimuth+I,U.current),g.position.copy(U.current),Math.abs(le.fov-Ue)>.005&&(le.fov=Ue),Math.abs(le.near-.15)>.002&&(le.near=.15),le.setViewOffset(oe,Re,F.shiftX,F.shiftY,oe,Re),le.updateProjectionMatrix(),y.current?(y.current.minDistance=Math.min(y.current.minDistance,Oe),y.current.target.copy(j.current),y.current.update()):g.lookAt(j.current),F.roll&&Math.abs(F.roll)>2e-4&&(g.rotateZ(F.roll),g.updateMatrixWorld());const fe=S.trackReveal,Se=Math.max(fe,S.studioBreakup);h.fog instanceof za&&(h.fog.color.copy(K.current).lerp(B.current,fe),h.fog.near=V.lerp(Oe+2.6,26,Se),h.fog.far=V.lerp(Oe+21,140,Se)),h.background instanceof Ge&&h.background.copy(H.current).lerp(M.current,fe),P()},z=()=>{const F=y.current,I=F?F.target:j.current.set(0,.56,.04),re=g.position.clone().sub(I),q=new ps().setFromVector3(re),oe=g;A.current.azimuth=q.theta,A.current.polar=q.phi,A.current.distance=q.radius,A.current.targetX=I.x,A.current.targetY=I.y,A.current.targetZ=I.z,oe.isPerspectiveCamera&&(A.current.fov=oe.fov)},$=f.useMemo(()=>li(p.width,p.height),[p.width,p.height]),ne=(F,I)=>({rig:$(F+I),minDistance:1.8,maxDistance:Math.max(28,14*p.height/p.width)}),ie=(F,I,re,q)=>{const oe=V.clamp(I,0,1),Re=re<=900;if(!F){const Ce=fn(si,re,q),ge=oe*(Re?Math.max(3.2,Ce.distance*.42):2.65);return{rig:{azimuth:Ce.azimuth+(n?0:oe*.47),polar:Ce.polar-(n?0:.36*Math.sin(oe*Math.PI)+oe*.27),distance:Ce.distance+ge,targetX:Ce.target.x,targetY:Ce.target.y+oe*.28,targetZ:Ce.target.z-oe*.04,fov:Ce.fov,shiftX:Ce.shiftX,shiftY:Ce.shiftY+(Re?0:q*.024*oe)},minDistance:Math.max(2.6,Ce.minDistance*.72),maxDistance:Math.max(Ce.maxDistance+4.5,18)}}const le=Vn[F],X=fn(le.macroCamera,re,q),pe=po(oe,le.hotspotWindow[0],le.hotspotWindow[1]),ye=pe*le.explodedDistanceBoost*(Re?1.3:1);return{rig:{azimuth:X.azimuth,polar:X.polar,distance:X.distance+ye,targetX:X.target.x+le.hotspotExplodeOffset[0]*pe*.65,targetY:X.target.y+le.hotspotExplodeOffset[1]*pe*.75,targetZ:X.target.z+le.hotspotExplodeOffset[2]*pe*.75,fov:X.fov,shiftX:X.shiftX,shiftY:X.shiftY},minDistance:Math.max(1.8,X.minDistance*.75),maxDistance:Math.max(X.maxDistance+4,15)}},Z=(F,I,re,q,oe="power3.inOut")=>{if(w({min:I,max:re}),y.current&&(y.current.minDistance=I,y.current.maxDistance=re),Y.current?.kill(),n||q<=0){A.current={...F},O.current={az:0,pol:0,dolly:0},i.current=!1,R.current=!1,v?.(!1),k(A.current,0,0,0,p.width,p.height);return}z();const Re={...A.current},le=Zs(Re.azimuth,F.azimuth),X=Re.azimuth+le,pe=Math.min(1.15,Math.abs(le)*.42);i.current=!0,R.current=!1,v?.(!1);const ye={t:0};Y.current=ao.to(ye,{t:1,duration:q,ease:oe,onUpdate:()=>{const Ce=ye.t,ge=Math.sin(Ce*Math.PI)*pe;A.current.azimuth=V.lerp(Re.azimuth,X,Ce),A.current.polar=V.lerp(Re.polar,F.polar,Ce),A.current.distance=V.lerp(Re.distance,F.distance,Ce)+ge,A.current.targetX=V.lerp(Re.targetX,F.targetX,Ce),A.current.targetY=V.lerp(Re.targetY,F.targetY,Ce),A.current.targetZ=V.lerp(Re.targetZ,F.targetZ,Ce),A.current.fov=V.lerp(Re.fov,F.fov,Ce),A.current.shiftX=V.lerp(Re.shiftX,F.shiftX,Ce),A.current.shiftY=V.lerp(Re.shiftY,F.shiftY,Ce),O.current.az*=.9,O.current.pol*=.9,O.current.dolly*=.9,k(A.current,O.current.az,O.current.pol,O.current.dolly,p.width,p.height)},onComplete:()=>{A.current={...F},i.current=!1,k(A.current,0,0,0,p.width,p.height)}})},ae=(F,I,re="power3.inOut")=>{const q=Kr[F],oe=No(q,p.width,p.height,e);Z({azimuth:oe.azimuth,polar:oe.polar,distance:oe.distance,targetX:oe.target.x,targetY:oe.target.y,targetZ:oe.target.z,fov:oe.fov,shiftX:oe.shiftX,shiftY:oe.shiftY},oe.minDistance,oe.maxDistance,I??q.duration,re)};f.useEffect(()=>{if(!a||G.current)return;if(G.current=!0,u.active){const{rig:q,minDistance:oe,maxDistance:Re}=ie(u.selectedSubsystem,u.explodeProgressRef.current,p.width,p.height);Z(q,oe,Re,n?0:1.35);return}if(d.active){const q=Nt[d.actIndex]??Nt[0],{rig:oe,minDistance:Re,maxDistance:le}=ne(d.actIndex,d.actProgressRef.current);Z(oe,Re,le,n?0:q.entryDuration);return}const F=Kr[r],I=No(F,p.width,p.height,e);if(w({min:I.minDistance,max:I.maxDistance}),y.current&&(y.current.minDistance=I.minDistance,y.current.maxDistance=I.maxDistance),n){ae(r,0);return}const re={azimuth:I.azimuth-.58,polar:1.48,distance:I.distance*.8,targetX:I.target.x,targetY:I.target.y+.06,targetZ:I.target.z+.7,fov:I.fov+3.5,shiftX:I.shiftX,shiftY:I.shiftY};A.current={...re},k(re,0,0,0,p.width,p.height),ae(r,2.35,"power3.out")},[a]),f.useEffect(()=>{!G.current||d.active||u.active||ae(r)},[r,e]),f.useEffect(()=>{G.current&&(d.active?(Y.current?.kill(),i.current=!1,R.current=!1,v?.(!1),w({min:1.8,max:Math.max(28,14*p.height/p.width)})):T.current&&!u.active&&ae(r,1.05,"power2.inOut"),T.current=d.active)},[d.active]),f.useEffect(()=>{if(G.current){if(u.active){const{rig:F,minDistance:I,maxDistance:re}=ie(u.selectedSubsystem,u.explodeProgressRef.current,p.width,p.height),q=!J.current;Z(F,I,re,q?.42:1.2,q?"power2.out":"power3.inOut")}else J.current&&!d.active&&ae(r,1.45,"power3.inOut");J.current=u.active}},[u.active,u.selectedSubsystem]),f.useEffect(()=>{if(!e&&!d.active&&!u.active)return;const F=()=>{L.current||(R.current&&v?.(!1),R.current=!1,Y.current?.kill(),i.current=!1)};return window.addEventListener("scroll",F,{passive:!0}),()=>window.removeEventListener("scroll",F)},[e,u.active,d.active,v]),f.useEffect(()=>{if(!d.active||!d.isPlaying||!R.current)return;const{rig:F,minDistance:I,maxDistance:re}=ne(d.actIndex,d.actProgressRef.current);Z(F,I,re,.95,"power2.inOut")},[d.isPlaying]),f.useEffect(()=>{if(c!==0)if(u.active){const{rig:F,minDistance:I,maxDistance:re}=ie(u.selectedSubsystem,u.explodeProgressRef.current,p.width,p.height);Z(F,I,re,1,"power3.inOut")}else if(d.active){const{rig:F,minDistance:I,maxDistance:re}=ne(d.actIndex,d.actProgressRef.current);Z(F,I,re,1,"power3.inOut")}else ae(r,1.15,"power3.inOut")},[c]);const xe=f.useRef(p);return f.useEffect(()=>{if((xe.current.width!==p.width||xe.current.height!==p.height)&&(xe.current=p,Y.current?.kill(),i.current=!1,R.current=!1,v?.(!1)),u.active){const{rig:F,minDistance:I,maxDistance:re}=ie(u.selectedSubsystem,u.explodeProgressRef.current,p.width,p.height);w({min:I,max:re}),y.current&&(y.current.minDistance=I,y.current.maxDistance=re),!i.current&&!R.current&&(A.current=F,k(A.current,O.current.az,O.current.pol,O.current.dolly,p.width,p.height))}else if(d.active){const{rig:F,minDistance:I,maxDistance:re}=ne(d.actIndex,d.actProgressRef.current);w({min:I,max:re}),y.current&&(y.current.minDistance=I,y.current.maxDistance=re),!i.current&&!R.current&&(A.current=F,k(A.current,O.current.az,O.current.pol,O.current.dolly,p.width,p.height))}else{const F=Kr[r],I=No(F,p.width,p.height,e);w({min:I.minDistance,max:I.maxDistance}),y.current&&(y.current.minDistance=I.minDistance,y.current.maxDistance=I.maxDistance),!i.current&&!R.current&&(A.current={azimuth:t?A.current.azimuth:I.azimuth,polar:I.polar,distance:I.distance,targetX:I.target.x,targetY:I.target.y,targetZ:I.target.z,fov:I.fov,shiftX:I.shiftX,shiftY:I.shiftY},k(A.current,O.current.az,O.current.pol,O.current.dolly,p.width,p.height))}return()=>{const F=g;F.isPerspectiveCamera&&(F.clearViewOffset(),F.updateProjectionMatrix())}},[p.width,p.height]),f.useEffect(()=>()=>{Y.current?.kill()},[]),bt((F,I)=>{if(e&&!t&&!L.current&&!R.current){Y.current?.kill(),Y.current=null,i.current=!1;const ge=wr.current,Oe=p.width/p.height,Ue=Oe<.85,{smoothstep:fe,lerp:Se}=V;a&&(E.current+=Math.min(.4,I));const Pe=n?0:E.current,me=n||S.qaScrollActive?0:1-fe(Pe,0,2.1),Ve=S.qaScrollActive?0:(1-fe(ge,0,.05))*Math.sin(Pe*.2),Ie=A.current,rt=Ue?50:30,Lt=Math.max(Ue?4.95:5.92,Oe*3.28)/(2*Oe*Math.tan(V.degToRad(rt/2)));if(n||ge<=.001||ge>=.994){const ft=n?0:1,Mt=n?0:We.energy;Ie.azimuth=.615+.032*Ve-me*.14,Ie.polar=1.476+me*.025,Ie.distance=Lt*(1+me*.11+.015*Ve-Mt*.016),Ie.targetX=0,Ie.targetY=.57+lt.offsetY*ft,Ie.targetZ=.02,Ie.fov=rt+lt.fovKick*ft+Mt*1.15,Ie.shiftX=0,Ie.shiftY=-p.height*(Ue?.015:.012),Ie.roll=0}else{const{knots:ft,cabinKnots:Mt}=Ue?ui:fi,ot=dn(ft,ge),nt=Math.max(1-fe(ge,.02,.14),fe(ge,.946,.956)),qe=fe(ge,.618,.668)*(1-fe(ge,.888,.926)),fr=S.qaScrollActive?0:(S.trackSpeed*(.38+.72*Math.min(1,S.speed))+S.exhaustFlame*.45)*(1-qe*.82),Te=fr*Math.sin(Pe*26)*.0052,Bt=fr*Math.cos(Pe*19.5)*.002,Ne=fr*Math.sin(Pe*23)*.0042,De=jt.position.x*.82,ze=jt.position.z*.74;if(Ie.azimuth=ot(1)+.032*Ve-me*.14+Bt,Ie.polar=ot(2)+me*.025,Ie.distance=Math.max(2.05,Lt*ot(3)*(1+me*.11)),Ie.targetX=ot(4)+De,Ie.targetY=ot(5)+lt.offsetY*nt+Te,Ie.targetZ=ot(6)+ze,Ie.fov=rt+ot(7)+S.fovKick+lt.fovKick*nt,Ie.shiftX=ot(8)*p.width*(1-qe),Ie.shiftY=ot(9)*p.height*(1-qe),Ie.roll=ot(10)+Ne,qe>.002){const Be=g,Xe=1-Math.exp(-I*3.6),we=O.current;we.az=Se(we.az,-o.current.x*.042,Xe),we.pol=Se(we.pol,-o.current.y*.022,Xe);const Ye=V.clamp(Ie.polar+we.pol,.34,Math.PI/2-.032),Qe=Math.max(1.8,Ie.distance),mt=(V.lerp(9.8,28,S.studioBreakup)-Math.hypot(Ie.targetX,Ie.targetZ))/Math.sin(Ye),St=(V.lerp(7.4,24,S.studioBreakup)-Ie.targetY)/Math.cos(Ye),Rt=Math.min(Qe,mt,St),gt=V.radToDeg(2*Math.atan(Math.tan(V.degToRad(Ie.fov/2))*Qe/Rt));j.current.set(Ie.targetX,Ie.targetY,Ie.targetZ),an(j.current,Rt,Ye,Ie.azimuth+we.az,U.current);const it=dn(Mt,ge),kt=S.qaScrollActive?0:Math.sin(Pe*22)*.0014*S.trackSpeed;C.current.set(it(1),it(2)+kt,it(3)).applyMatrix4(jt.matrixWorld),D.current.set(it(4)-o.current.x*.06,it(5)+o.current.y*.04,it(6)).applyMatrix4(jt.matrixWorld),U.current.lerp(C.current,qe),j.current.lerp(D.current,qe);const Ht=Se(gt,it(7),qe),dr=Se(Ie.roll??0,it(8),qe);g.position.copy(U.current),Be.isPerspectiveCamera&&(Be.fov=Ht,Be.near=Se(.15,.035,qe),Be.setViewOffset(p.width,p.height,Ie.shiftX,Ie.shiftY,p.width,p.height),Be.updateProjectionMatrix()),y.current?(y.current.minDistance=.2,y.current.target.copy(j.current),y.current.update()):g.lookAt(j.current),Math.abs(dr)>2e-4&&(g.rotateZ(dr),g.updateMatrixWorld());const tr=S.trackReveal;h.fog instanceof za&&(h.fog.color.copy(K.current).lerp(B.current,tr),h.fog.near=Se(14,26,tr),h.fog.far=Se(34,140,tr)),h.background instanceof Ge&&h.background.copy(H.current).lerp(M.current,tr),P();return}}const er=n?0:Math.max(1-fe(ge,.02,.14),fe(ge,.946,.956)),ut=n?1:1-Math.exp(-I*3.6),He=O.current;He.az=Se(He.az,n?0:-o.current.x*.042,ut),He.pol=Se(He.pol,n?0:-o.current.y*.022,ut),y.current&&(y.current.minDistance=1.8,y.current.maxDistance=32),k(Ie,He.az+lt.roll*er,He.pol+lt.pitch*er,0,p.width,p.height);return}if(i.current||L.current)return;const re=Math.min(I,.05),q=F.clock.elapsedTime;if(u.active){if(R.current)return;const{rig:ge}=ie(u.selectedSubsystem,u.explodeProgressRef.current,p.width,p.height),Oe=1-Math.exp(-re*4.8);if(A.current.azimuth=V.lerp(A.current.azimuth,ge.azimuth,Oe),A.current.polar=V.lerp(A.current.polar,ge.polar,Oe),A.current.distance=V.lerp(A.current.distance,ge.distance,Oe),A.current.targetX=V.lerp(A.current.targetX,ge.targetX,Oe),A.current.targetY=V.lerp(A.current.targetY,ge.targetY,Oe),A.current.targetZ=V.lerp(A.current.targetZ,ge.targetZ,Oe),A.current.fov=V.lerp(A.current.fov,ge.fov,Oe),A.current.shiftX=V.lerp(A.current.shiftX,ge.shiftX,Oe),A.current.shiftY=V.lerp(A.current.shiftY,ge.shiftY,Oe),!n){const Ue=1-Math.exp(-re*2.8),fe=u.selectedSubsystem!==null,Se=-o.current.x*(fe?.04:.065),Pe=-o.current.y*(fe?.018:.028),me=Math.sin(q*.25)*(fe?.02:.045);O.current.az+=(Se-O.current.az)*Ue,O.current.pol+=(Pe-O.current.pol)*Ue,O.current.dolly+=(me-O.current.dolly)*Ue}k(A.current,O.current.az,O.current.pol,O.current.dolly,p.width,p.height);return}if(d.active){if(R.current)return;const{rig:ge}=ne(d.actIndex,d.actProgressRef.current),Oe=n?1:1-Math.exp(-re*9.4);if(A.current.azimuth=V.lerp(A.current.azimuth,ge.azimuth,Oe),A.current.polar=V.lerp(A.current.polar,ge.polar,Oe),A.current.distance=V.lerp(A.current.distance,ge.distance,Oe),A.current.targetX=V.lerp(A.current.targetX,ge.targetX,Oe),A.current.targetY=V.lerp(A.current.targetY,ge.targetY,Oe),A.current.targetZ=V.lerp(A.current.targetZ,ge.targetZ,Oe),A.current.fov=V.lerp(A.current.fov,ge.fov,Oe),A.current.shiftX=V.lerp(A.current.shiftX,ge.shiftX,Oe),A.current.shiftY=V.lerp(A.current.shiftY,ge.shiftY,Oe),!n){const Ue=1-Math.exp(-re*2.8),fe=-o.current.x*.045,Se=-o.current.y*.02;O.current.az+=(fe-O.current.az)*Ue,O.current.pol+=(Se-O.current.pol)*Ue,O.current.dolly*=.92}k(A.current,O.current.az,O.current.pol,O.current.dolly,p.width,p.height);return}if(n)return;if(t){R.current&&(z(),R.current=!1),A.current.azimuth+=re*.14;const ge=Math.sin(q*.32)*.018;k(A.current,0,ge,0,p.width,p.height);return}if(R.current)return;const oe=1-Math.exp(-re*3.1),Re=r==="wheel-macro",le=Re?.055:.095,X=Re?.025:.04,pe=-o.current.x*le+Math.sin(q*.34)*.014,ye=-o.current.y*X+Math.cos(q*.26)*.007,Ce=Math.sin(q*.22)*(Re?.025:.06);O.current.az+=(pe-O.current.az)*oe,O.current.pol+=(ye-O.current.pol)*oe,O.current.dolly+=(Ce-O.current.dolly)*oe,k(A.current,O.current.az,O.current.pol,O.current.dolly,p.width,p.height)}),l.jsx(ds,{ref:y,makeDefault:!0,target:[0,.56,.04],enableZoom:!1,enablePan:!1,enableDamping:!0,dampingFactor:.055,rotateSpeed:.62,zoomSpeed:.75,minDistance:_.min,maxDistance:_.max,minPolarAngle:.28,maxPolarAngle:Math.PI/2-.045,onStart:()=>{L.current=!0,ee.isDragging=!0,Y.current?.kill(),i.current=!1,d.active&&d.isPlaying&&d.onUserInterrupt?.(),t&&b?.(),R.current||(R.current=!0,v?.(!0))},onEnd:()=>{L.current=!1,ee.isDragging=!1,z()}})}const Yn=ur("/models/apex-stone-monolith.glb");$r.preload(Yn,Ot.dracoDecoderPath);const wt=[{id:"A",nodeName:"Stone_A",offsetX:-2.86,releaseAt:.34,dropHeight:4.75,gravity:30,cantZ:-.038,cantX:.022,weight:.96,pan:-.55},{id:"P",nodeName:"Stone_P",offsetX:-.96,releaseAt:.5,dropHeight:4.95,gravity:31,cantZ:.032,cantX:-.018,weight:1,pan:-.18},{id:"E",nodeName:"Stone_E",offsetX:.96,releaseAt:.66,dropHeight:5.15,gravity:32,cantZ:-.03,cantX:.02,weight:1.06,pan:.18},{id:"X",nodeName:"Stone_X",offsetX:2.86,releaseAt:.84,dropHeight:5.45,gravity:33.5,cantZ:.042,cantX:-.024,weight:1.26,pan:.55}],Ir=.615,qn=5.45,ta=-Math.sin(Ir)*qn,ra=-Math.cos(Ir)*qn,pn=1.16,pi=.94,hi=.74,so=128,hn=3,Aa=64,Ro=wt.length*Aa,Bo=44,mn=wt.length*Bo,Gr=72;function Ca(e){return e.releaseAt+Math.sqrt(2*e.dropHeight/e.gravity)}function Jt(e){const r=Math.sin(e*127.1+311.7)*43758.5453123;return r-Math.floor(r)}function mi(e,r){const t=Ca(e);if(r<e.releaseAt)return{y:e.dropHeight,rotZ:e.cantZ,rotX:e.cantX,ageSinceHit:-1,visible:!1};if(r<t){const d=r-e.releaseAt;return{y:Math.max(0,e.dropHeight-.5*e.gravity*d*d),rotZ:e.cantZ,rotX:e.cantX,ageSinceHit:-1,visible:!0}}const a=r-t;let o=0,n=0,c=0;if(a<.036){const d=a/.036;o=-.016*Math.sin(d*Math.PI),n=V.lerp(e.cantZ,-e.cantZ*.38,d*d),c=V.lerp(e.cantX,-e.cantX*.34,d*d)}else if(a<.118){const d=(a-.036)/.082;o=.017*Math.sin(d*Math.PI),n=V.lerp(-e.cantZ*.38,e.cantZ*.14,d),c=V.lerp(-e.cantX*.34,e.cantX*.12,d)}else if(a<.36){const d=a-.118,u=Math.exp(-d*15.5);o=.0034*Math.abs(Math.sin(d*64))*u,n=e.cantZ*.14*Math.cos(d*46)*u,c=e.cantX*.12*Math.cos(d*42)*u}return{y:o,rotZ:n,rotX:c,ageSinceHit:a,visible:!0}}function vi(e,r){const a=e.radius*.62;let o=r,n=e.originX,c=e.originY,d=e.originZ,u=e.vx,v=e.vy,b=e.vz,g=e.rot0X,p=e.rot0Y,h=e.rot0Z,y=e.angX,L=e.angY,R=e.angZ;for(let i=0;i<4;i++){const E=Math.max(0,c-a),G=v*v+2*16.5*E,T=(v+Math.sqrt(Math.max(0,G)))/16.5;if(o<=T||T<.001)return n+=u*o,c=Math.max(a,c+v*o-.5*16.5*o*o),d+=b*o,g+=y*o,p+=L*o,h+=R*o,{x:n,y:c,z:d,rx:g,ry:p,rz:h};if(n+=u*T,c=a,d+=b*T,g+=y*T,p+=L*T,h+=R*T,o-=T,v=-(v-16.5*T)*e.restitution,u*=.52,b*=.52,y*=.44,L*=.44,R*=.44,v<.24){const A=Math.min(o,.26),Y=(1-Math.exp(-A*10.5))/10.5;return n+=u*Y,d+=b*Y,g+=y*Y*.35,p+=L*Y*.35,h+=R*Y*.35,{x:n,y:a,z:d,rx:g,ry:p,rz:h}}}return{x:n,y:a,z:d,rx:g,ry:p,rz:h}}function gi(){const e=new Uint16Array(so*hn*4),r=new _n(e,so,hn,Cr,sr);return r.minFilter=Xa,r.magFilter=Xa,r.wrapS=lo,r.wrapT=lo,r.generateMipmaps=!1,r.flipY=!1,r.needsUpdate=!0,{tex:r,data:e}}function xi(e,r,t,a,o){const n=new zt({name:"APEX_Stone_Brick_Masonry_v6",color:"#767a82",map:e,normalMap:r,normalScale:new Ct(2.35,2.35),roughnessMap:t,roughness:.8,metalness:.06,envMapIntensity:1.32,vertexColors:!1,side:Yr});return n.customProgramCacheKey=()=>"apex-stone-brick-masonry-v7-shatter",n.onBeforeCompile=c=>{c.uniforms.uAccent=a,c.uniforms.uPowder=o.powder,c.uniforms.uBrickTex=o.brickTex,c.uniforms.uCursorLocal=o.cursorLocal,c.uniforms.uCursorEnergy=o.cursorEnergy,c.uniforms.uBreachWave=o.breachWave,c.uniforms.uTime=o.time,c.vertexShader=`
      #ifndef USE_COLOR
        attribute vec4 color;
      #endif
      #ifndef USE_UV1
        attribute vec2 uv1;
      #endif
      uniform sampler2D uBrickTex;
      varying vec3 vStoneGi;
      varying vec3 vBrickRestLocal;
      varying vec3 vBrickDispLocal;
      varying vec3 vStoneWorldPos;
      varying vec3 vStoneWorldNorm;
      varying float vBrickEnergy;
      varying float vBrickDisp;
      varying float vBrickSeed;

      mat3 brickEulerMat(vec3 r) {
        vec3 c = cos(r);
        vec3 s = sin(r);
        mat3 rx = mat3(1.0, 0.0, 0.0, 0.0, c.x, -s.x, 0.0, s.x, c.x);
        mat3 ry = mat3(c.y, 0.0, s.y, 0.0, 1.0, 0.0, -s.y, 0.0, c.y);
        mat3 rz = mat3(c.z, -s.z, 0.0, s.z, c.z, 0.0, 0.0, 0.0, 1.0);
        return rz * ry * rx;
      }

      ${c.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
          float bU = clamp(uv1.x, 0.002, 0.998);
          vec4 bRow0 = texture2D(uBrickTex, vec2(bU, 0.1666667));
          vec4 bRow1 = texture2D(uBrickTex, vec2(bU, 0.5000000));
          vec4 bRow2 = texture2D(uBrickTex, vec2(bU, 0.8333333));
          mat3 bRotM = brickEulerMat(bRow2.xyz);
          objectNormal = normalize(bRotM * objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vBrickRestLocal = position;
          vec3 bPivot = bRow0.xyz;
          transformed = bPivot + bRotM * (transformed - bPivot) + bRow1.xyz;
          vBrickDispLocal = transformed;
          vBrickEnergy = bRow1.w;
          vBrickDisp = bRow2.w;
          vBrickSeed = uv1.y;`).replace("#include <project_vertex>",`#include <project_vertex>
          vStoneGi = color.rgb;
          vStoneWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vStoneWorldNorm = normalize(mat3(modelMatrix) * objectNormal);`)}
    `,c.fragmentShader=`
      varying vec3 vStoneGi;
      varying vec3 vBrickRestLocal;
      varying vec3 vBrickDispLocal;
      varying vec3 vStoneWorldPos;
      varying vec3 vStoneWorldNorm;
      varying float vBrickEnergy;
      varying float vBrickDisp;
      varying float vBrickSeed;

      uniform vec3 uAccent;
      uniform float uPowder;
      uniform vec3 uCursorLocal;
      uniform float uCursorEnergy;
      uniform float uBreachWave;
      uniform float uTime;

      float stHash3(vec3 p) {
        p = fract(p * vec3(127.1, 311.7, 74.7));
        p += dot(p, p.yzx + 33.33);
        return fract((p.x + p.y) * p.z);
      }

      vec3 stHash33(vec3 p) {
        p = vec3(
          dot(p, vec3(127.1, 311.7, 74.7)),
          dot(p, vec3(269.5, 183.3, 246.1)),
          dot(p, vec3(113.5, 271.9, 124.6))
        );
        return fract(sin(p) * 43758.5453123);
      }

      float stNoise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(
            mix(stHash3(i), stHash3(i + vec3(1, 0, 0)), f.x),
            mix(stHash3(i + vec3(0, 1, 0)), stHash3(i + vec3(1, 1, 0)), f.x),
            f.y
          ),
          mix(
            mix(stHash3(i + vec3(0, 0, 1)), stHash3(i + vec3(1, 0, 1)), f.x),
            mix(stHash3(i + vec3(0, 1, 1)), stHash3(i + vec3(1, 1, 1)), f.x),
            f.y
          ),
          f.z
        );
      }

      // True 3D Voronoi cell-border distance (F2 - F1) for razor-sharp angular polygonal Y-cracks (aengel.io!)
      // Returns vec2(borderDist, cellHash)
      vec2 voronoiCrack3D(vec3 x) {
        vec3 n = floor(x);
        vec3 f = fract(x);
        float md1 = 8.0;
        float md2 = 8.0;
        float cellId = 0.0;
        for (int k = -1; k <= 1; k++) {
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec3 g = vec3(float(i), float(j), float(k));
              vec3 o = stHash33(n + g);
              vec3 r = g + (0.14 + 0.72 * o) - f;
              float d = dot(r, r);
              if (d < md1) {
                md2 = md1;
                md1 = d;
                cellId = o.x;
              } else if (d < md2) {
                md2 = d;
              }
            }
          }
        }
        return vec2(sqrt(md2) - sqrt(md1), cellId);
      }

      ${c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          // Unpack Blender 5.1 Cycles 3-channel Brick GI:
          // R = Macro Studio AO, G = Deep Mortar Joint Cavity AO, B = Chiseled Brick Bevel Pointiness
          float edgeWear = smoothstep(0.06, 0.76, vStoneGi.b);
          float mortarCavity = smoothstep(0.06, 0.84, vStoneGi.g);

          // Unique per-brick mineral stone tone & warmth variation so stacked courses read unmistakably!
          float brickShade = 0.76 + 0.44 * fract(vBrickSeed * 13.37);
          float brickWarmth = fract(vBrickSeed * 29.71) - 0.5;

          // Multi-scale weathered porous quarry stone grain + dark volcanic micro-pits (just like reference arch!)
          float macroRock = stNoise3(vBrickRestLocal * 2.1 + vec3(vBrickSeed * 7.0));
          float fineRock = stNoise3(vBrickRestLocal * 8.6 + vec3(macroRock * 1.4));
          float pitNoise = stNoise3(vBrickRestLocal * 27.0 + vec3(vBrickSeed * 19.0));
          float microSpeck = stNoise3(vBrickRestLocal * 56.0 - vec3(vBrickSeed * 11.0));
          float stonePits = smoothstep(0.67, 0.86, pitNoise) * 0.55 + smoothstep(0.74, 0.90, microSpeck) * 0.35;

          vec3 stoneTint = vec3(0.56 + brickWarmth * 0.07, 0.57 + brickWarmth * 0.04, 0.60 - brickWarmth * 0.05);
          vec3 brickCore = diffuseColor.rgb * stoneTint * brickShade * (0.82 + 0.34 * macroRock + 0.14 * (fineRock - 0.5));
          vec3 chiseledEdge = diffuseColor.rgb * vec3(1.62, 1.62, 1.66) * (0.82 + 0.24 * brickShade);
          diffuseColor.rgb = mix(brickCore, chiseledEdge, edgeWear * 0.70);
          // Carve deep dark pores and dark recessed mortar crevices into the quarry stone
          diffuseColor.rgb *= (1.0 - stonePits * 0.62);
          diffuseColor.rgb *= mix(0.24, 1.0, mortarCavity);

          // Subtle pulverized concrete dust strictly along the bottom seating edge (preserves deep grounded dark stone!)
          float baseDust = exp(-max(0.0, vStoneWorldPos.y) * 5.8) * (0.45 + 0.55 * (1.0 - mortarCavity)) * uPowder;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.13, 0.135, 0.145), baseDust * 0.24);

          // Pre-compute localized aengel.io ice-blue arcane crack & mortar ignition state (zero cost when idle!)
          vec3 arcaneCrackEmit = vec3(0.0);
          float arcaneSurfaceGlow = 0.0;
          float maxHoverSignal = max(max(vBrickEnergy, uCursorEnergy), uBreachWave);
          if (maxHoverSignal > 0.004) {
            float dCur = length(vBrickDispLocal - uCursorLocal);
            // Tight localized cursor aura (~0.38m core) + smooth trailing wake + full-brick scroll shatter breach!
            float cursorPool = exp(-pow(dCur / 0.39, 2.0)) * uCursorEnergy;
            float brickWake = vBrickEnergy * (0.28 + 0.72 * exp(-dCur * 1.45));
            float breachField = vBrickEnergy * uBreachWave * 1.08;
            float localField = clamp(max(max(cursorPool * 1.08, brickWake * 0.94), breachField), 0.0, 1.0);

            if (localField > 0.015) {
              // Domain-warped brick-locked 3D coordinates (cracks ride rigidly WITH each shifting brick!)
              vec3 warp = vec3(
                stNoise3(vBrickRestLocal * 8.5 + vec3(1.7)) - 0.5,
                stNoise3(vBrickRestLocal * 8.5 + vec3(5.3)) - 0.5,
                stNoise3(vBrickRestLocal * 8.5 + vec3(9.1)) - 0.5
              ) * 0.16;

              // Primary bold angular Y-junction fractures across brick faces (matching aengel.io scale!)
              vec2 v1 = voronoiCrack3D(vBrickRestLocal * 3.7 + warp + vec3(vBrickSeed * 1.9));
              // Secondary finer branching rune-fissures near the brightest cursor center
              vec2 v2 = voronoiCrack3D(vBrickRestLocal * 7.2 - warp * 0.75 + vec3(vBrickSeed * 4.3));

              // Intermittent fracture gate breaks closed Voronoi loops into jagged broken rune/fault lines (exact aengel.io look!)
              float faultBreak1 = stNoise3(vBrickRestLocal * 5.2 + vec3(vBrickSeed * 11.3, 2.7, 4.1));
              float faultBreak2 = stNoise3(vBrickRestLocal * 9.8 - vec3(3.1, vBrickSeed * 7.9, 6.4));
              float segmentMask1 = smoothstep(0.24, 0.56, faultBreak1 + localField * 0.28);
              float segmentMask2 = smoothstep(0.38, 0.70, faultBreak2 + localField * 0.18);

              // Organic progressive crack creep as localField ramps 0 -> 1
              float creepNoise = stNoise3(vBrickRestLocal * 3.8 + vec3(vBrickSeed * 6.0));
              float spread1 = smoothstep(0.10, 0.74, localField * 1.32 - creepNoise * 0.44) * segmentMask1;
              float spread2 = smoothstep(0.36, 0.94, localField * 1.24 - v2.y * 0.46) * segmentMask2;

              // Subtle crystalline shimmer along active fissures
              float pulse = 0.91 + 0.09 * sin(uTime * 3.2 + v1.y * 12.0 + vBrickSeed * 9.0);

              // Razor-sharp 1-2px hairline core + crisp narrow electric-blue edge glow (stone between cracks stays dark!)
              float core1 = (1.0 - smoothstep(0.002, 0.020, v1.x)) * spread1;
              float halo1 = (1.0 - smoothstep(0.008, 0.064, v1.x)) * spread1;

              float core2 = (1.0 - smoothstep(0.002, 0.015, v2.x)) * spread2 * 0.72;
              float halo2 = (1.0 - smoothstep(0.006, 0.046, v2.x)) * spread2 * 0.54;

              // Deep recessed mortar seams & exposed side walls of stepped bricks ignite in organic broken arcane pockets!
              float mortarDepth = 1.0 - smoothstep(0.08, 0.56, vStoneGi.g);
              float sideExpose = (1.0 - abs(normalize(vStoneWorldNorm).z)) * 0.72;
              float seamReveal = smoothstep(0.03, 0.50, localField * 1.15 + vBrickDisp * 0.45);
              float seamNoiseRaw = stNoise3(vBrickRestLocal * 6.8 + vec3(vBrickSeed * 5.0));
              float seamPocket = pow(clamp(smoothstep(0.18, 0.88, seamNoiseRaw + localField * 0.25), 0.0, 1.0), 1.55);
              float mortarGlow = clamp(mortarDepth * (0.72 + sideExpose * 0.90), 0.0, 1.0) * seamReveal * seamPocket * (0.24 + 0.76 * localField);
              float mortarCore = pow(clamp(mortarDepth, 0.0, 1.0), 3.0) * seamReveal * seamPocket * localField * 0.44;

              // Darken the carved fissure groove directly beneath the glowing filament for crisp depth contrast
              float fissureCarve = clamp((core1 + core2 * 0.8) * 0.92, 0.0, 0.92);
              diffuseColor.rgb *= (1.0 - fissureCarve * 0.80);

              // Saturated glacial electric-blue -> ice-cyan HDR palette (crisp neon-ice veins on rich dark quarry stone!)
              vec3 iceCyanCore  = vec3(1.18, 2.68, 4.48);
              vec3 electricBlue = vec3(0.11, 0.68, 2.28);
              vec3 deepSapphire = vec3(0.025, 0.18, 0.74);

              float totalCore = clamp(core1 + core2 + mortarCore, 0.0, 1.18);
              float totalMid  = clamp(halo1 * 0.72 + halo2 * 0.50 + mortarGlow * 0.64, 0.0, 1.08);

              arcaneCrackEmit = (
                iceCyanCore * totalCore * 0.82 +
                electricBlue * totalMid * 0.58 +
                deepSapphire * localField * localField * (0.045 + 0.22 * mortarDepth)
              ) * pulse * smoothstep(0.015, 0.16, localField);

              // Restrained cool sapphire light bounce illuminating dark stone pores right next to active cracks!
              arcaneSurfaceGlow = clamp(localField * (0.20 + 0.44 * totalMid) * pulse, 0.0, 0.72);
            }
          }`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
          float stMacro = mix(0.20, 1.0, smoothstep(0.02, 0.85, vStoneGi.r));
          float stMicro = mix(0.22, 1.0, smoothstep(0.04, 0.82, vStoneGi.g));
          float stEdge = smoothstep(0.08, 0.80, vStoneGi.b);

          float floorContactAO = mix(0.42, 1.0, smoothstep(0.0, 0.14, vStoneWorldPos.y));
          float soffitPlunge = 1.0 - smoothstep(2.42, 3.60, vStoneWorldPos.y) * 0.86;
          float envMul = stMacro * stMicro * soffitPlunge * floorContactAO;

          reflectedLight.indirectDiffuse *= envMul;
          reflectedLight.indirectSpecular *= mix(0.26, 1.0, envMul);

          // 1) ANALYTICAL NEAREST-POINT OVERHEAD CEILING LED RING RAKING LIGHT
          vec2 ringRel = vStoneWorldPos.xz - vec2(0.2, -1.8);
          vec2 ringDir = normalize(ringRel + vec2(1e-5));
          vec3 nearestRingPt = vec3(0.2 + ringDir.x * 3.6, 2.42, -1.8 + ringDir.y * 3.6);
          vec3 toRingW = nearestRingPt - vStoneWorldPos;
          float ringDist = length(toRingW);
          vec3 ringLW = toRingW / max(ringDist, 0.01);
          vec3 ringLV = normalize(mat3(viewMatrix) * ringLW);
          vec3 viewDirV = normalize(vViewPosition);
          vec3 bumpNV = normalize(normal);

          float ringAtten = (1.0 / (1.0 + ringDist * ringDist * 0.26)) * soffitPlunge * floorContactAO;
          float ringNdl = max(0.0, dot(bumpNV, ringLV));
          vec3 ringHV = normalize(ringLV + viewDirV);
          float ringSpec = pow(max(0.0, dot(bumpNV, ringHV)), mix(14.0, 32.0, stEdge)) * (0.22 + 0.56 * stEdge);

          vec3 ringColor = vec3(1.0, 0.985, 0.955);
          reflectedLight.directDiffuse += diffuseColor.rgb * ringColor * ringNdl * 0.72 * ringAtten * stMacro;
          reflectedLight.directSpecular += ringColor * ringSpec * 0.34 * ringAtten * stMacro;

          // 2) ANALYTICAL REAR FLUTED-WALL WARM GOLDEN FLOOR-COVE UPLIGHT
          vec3 wallDirXZ = normalize(vec3(vStoneWorldPos.x, 0.0, vStoneWorldPos.z));
          vec3 covePt = vec3(wallDirXZ.x * 9.8, 0.08, wallDirXZ.z * 9.8);
          vec3 toCoveW = covePt - vStoneWorldPos;
          vec3 coveLV = normalize(mat3(viewMatrix) * normalize(toCoveW));
          float lowWarm = exp(-max(0.0, vStoneWorldPos.y) * 0.85);
          float coveNdl = max(0.0, dot(bumpNV, coveLV));
          float rimFresnel = pow(1.0 - max(0.0, dot(bumpNV, viewDirV)), 2.8);

          reflectedLight.directDiffuse += diffuseColor.rgb * uAccent * (coveNdl * 0.56 + 0.25 * rimFresnel) * lowWarm * stMacro * soffitPlunge;
          reflectedLight.directSpecular += uAccent * pow(max(0.0, dot(bumpNV, normalize(coveLV + viewDirV))), 18.0) * 0.22 * lowWarm * stMacro * soffitPlunge;

          // 3) Subtle cool architectural gallery front-fill grazing chiseled brick planes
          vec3 frontFillLV = normalize(mat3(viewMatrix) * normalize(vec3(0.45, 0.55, 0.70)));
          float fillNdl = max(0.0, dot(bumpNV, frontFillLV));
          reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(0.86, 0.89, 0.96) * fillNdl * 0.16 * envMul;

          // Crisp top-crest specular catch on upper brick courses
          float topCrest = smoothstep(0.32, 0.94, normalize(vStoneWorldNorm).y) * (0.45 + 0.55 * stEdge);
          reflectedLight.indirectSpecular += vec3(0.98, 0.98, 1.0) * topCrest * 0.16 * stMacro * soffitPlunge;

          // 4) Restrained cool sapphire bounce illuminating dark stone pores & chiseled arrises right around glowing fissures!
          if (arcaneSurfaceGlow > 0.004) {
            vec3 blueBounce = vec3(0.14, 0.50, 1.15);
            reflectedLight.directDiffuse += diffuseColor.rgb * blueBounce * arcaneSurfaceGlow * (0.28 + 0.42 * stEdge);
            reflectedLight.directSpecular += vec3(0.32, 0.76, 1.40) * arcaneSurfaceGlow * (0.08 + 0.28 * stEdge + 0.18 * rimFresnel);
          }`).replace("#include <opaque_fragment>",`outgoingLight += arcaneCrackEmit;
          #include <opaque_fragment>`)}
    `},n}function yi({cover:e,experienceReady:r,reducedMotion:t}){const a=$r(Yn,Ot.dracoDecoderPath),o=f.useContext(Pr),{camera:n,size:c}=It(),d=c.width/Math.max(1,c.height)<.85,u=d?pi:pn,v=d?hi:1,{wall:b,wallNormal:g,wallRough:p}=Br(),h=f.useMemo(()=>b.clone(),[b]);f.useEffect(()=>()=>h.dispose(),[h]);const[y,L]=f.useState(null);f.useEffect(()=>{let fe=!1;return Na().then(Se=>{!fe&&Se?.letters?L(Se):fe||qa()}),()=>{fe=!0}},[]);const R=f.useRef(null),i=f.useRef([null,null,null,null]),E=f.useRef([null,null,null,null]),G=f.useRef(null),T=f.useRef(null),J=f.useRef(null),A=f.useRef(null),Y=f.useRef(0),O=f.useRef(null),j=f.useRef([!1,!1,!1,!1]),U=f.useRef(!1),C=f.useRef(!1),D=f.useRef({fade:-1,spread:-1,scale:-1}),Q=f.useRef([{value:0},{value:0},{value:0},{value:0}]),K=f.useRef([[],[],[],[]]),B=f.useRef(null),H=f.useRef(Array.from({length:Gr},(fe,Se)=>({active:!1,letterIdx:0,x:0,y:-10,z:0,vx:0,vy:0,vz:0,age:0,life:1,size:.025,seed:Jt(Se*17.3+5.1)}))),M=f.useRef(0),_=f.useRef(0);f.useEffect(()=>{for(let fe=0;fe<4;fe++)Ut.stoneMeshes[fe]=E.current[fe];return()=>{for(let fe=0;fe<4;fe++)Ut.stoneMeshes[fe]===E.current[fe]&&(Ut.stoneMeshes[fe]=null),ee.stoneLanded[fe]=!1}},[]);const w=f.useMemo(()=>{if(typeof window>"u")return null;const fe=window.location.hostname;if(fe!=="127.0.0.1"&&fe!=="localhost")return null;const Se=new URLSearchParams(window.location.search).get("stoneT");if(Se===null)return null;const Pe=Number(Se);return Number.isFinite(Pe)?Pe:null},[]);f.useEffect(()=>{const fe=Ie=>{Y.current=Ie,O.current=null,j.current=[!1,!1,!1,!1],U.current=!1,C.current=!1;for(let rt=0;rt<4;rt++){ee.stoneEnergy[rt]=0,ee.stoneLanded[rt]=!1;for(const $e of K.current[rt])$e.energy=0,$e.disp=0,$e.vel=0}Ja()},Se=()=>fe(0),Pe=()=>fe(.26),me=Ie=>{const rt=Ie.target?.tagName;rt==="INPUT"||rt==="TEXTAREA"||rt==="SELECT"||Ie.key.toLowerCase()==="g"&&!Ie.ctrlKey&&!Ie.metaKey&&!Ie.altKey&&Se()},Ve=()=>{document.hidden&&(O.current=null)};return window.addEventListener("apex:replay-drop",Se),window.addEventListener("apex:return-drop",Pe),window.addEventListener("keydown",me),document.addEventListener("visibilitychange",Ve),()=>{window.removeEventListener("apex:replay-drop",Se),window.removeEventListener("apex:return-drop",Pe),window.removeEventListener("keydown",me),document.removeEventListener("visibilitychange",Ve)}},[]);const{letterGeos:P,shardGeo:k,letterMats:z,letterUniforms:$,brickTexBuffers:ne,shardMat:ie,decalGeo:Z,decalMats:ae,waveGeo:xe,waveMats:F,puffGeo:I,puffMat:re,sparkGeo:q,sparkMat:oe,puffsData:Re,shardsData:le}=f.useMemo(()=>{for(const De of[h,g,p])De.wrapS=De.wrapT=Et,De.anisotropy=8,De.needsUpdate=!0;h.colorSpace=qt,g.colorSpace=br,p.colorSpace=br;const fe={};a.scene.traverse(De=>{De instanceof Xt&&De.name&&(fe[De.name]=De.geometry)});const Se=new Xr(1.1,1.9,.44),Pe=wt.map(De=>fe[De.nodeName]??Se),me=fe.Stone_Shard??new hs(.05,0),Ve=wt.map(()=>gi()),Ie=wt.map((De,ze)=>({powder:{value:0},brickTex:{value:Ve[ze].tex},cursorLocal:{value:new ke(0,1.1,.22)},cursorEnergy:{value:0},breachWave:{value:0},time:{value:0}})),rt=Ie.map(De=>xi(h,g,p,o.accent,De)),$e=new zt({name:"APEX_Basalt_Debris_Shards_v6",color:"#525761",map:h,normalMap:g,normalScale:new Ct(1.9,1.9),roughnessMap:p,roughness:.8,metalness:.06,envMapIntensity:1.25});$e.customProgramCacheKey=()=>"apex-basalt-shards-v6",$e.onBeforeCompile=De=>{De.uniforms.uAccent=o.accent,De.fragmentShader=`
        uniform vec3 uAccent;
        ${De.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
          vec3 shN = normalize(normal);
          vec3 shV = normalize(vViewPosition);
          vec3 upV = normalize(mat3(viewMatrix) * vec3(0.15, 0.95, 0.25));
          vec3 backV = normalize(mat3(viewMatrix) * vec3(-0.55, 0.25, -0.80));
          float topCatch = max(0.0, dot(shN, upV));
          float rimCatch = pow(1.0 - max(0.0, dot(shN, shV)), 2.2) * (0.35 + 0.65 * max(0.0, dot(shN, backV)));
          reflectedLight.directDiffuse += diffuseColor.rgb * vec3(0.98, 0.97, 0.94) * topCatch * 0.58;
          reflectedLight.directDiffuse += diffuseColor.rgb * uAccent * rimCatch * 0.85;`)}
      `};const Lt=new Dt(5.2,4.8);Lt.rotateX(-Math.PI/2);const er=wt.map((De,ze)=>new Je({transparent:!0,depthWrite:!1,uniforms:{uStoneY:{value:De.dropHeight},uCrackSpread:{value:0},uFade:{value:1},uSeed:{value:ze*17.3+3.1},uAccent:o.accent},vertexShader:`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,fragmentShader:`
            uniform float uStoneY;
            uniform float uCrackSpread;
            uniform float uFade;
            uniform float uSeed;
            uniform vec3 uAccent;
            varying vec2 vUv;

            float hash11(float p) {
              p = fract(p * 0.1031);
              p *= p + 33.33;
              return fract(p * (p + p));
            }

            float hash21(vec2 p) {
              p = fract(p * vec2(123.34, 456.21));
              p += dot(p, p + 45.32);
              return fract(p.x * p.y);
            }

            float vnoise(vec2 p) {
              vec2 i = floor(p);
              vec2 f = fract(p);
              f = f * f * (3.0 - 2.0 * f);
              return mix(
                mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
                f.y
              );
            }

            void main() {
              vec2 p = vec2((vUv.x - 0.5) * 2.0, (0.629 - vUv.y) * 2.0);
              float edgeFade = (1.0 - smoothstep(0.76, 1.0, abs(vUv.x - 0.5) * 2.0))
                * (1.0 - smoothstep(0.76, 1.0, abs(vUv.y - 0.5) * 2.0));
              if (edgeFade < 0.002) discard;

              float hNorm = clamp(uStoneY / 5.4, 0.0, 1.0);
              vec2 boxDistVec = max(abs(p) - vec2(0.24, 0.085), vec2(0.0));
              float boxDist = length(boxDistVec * vec2(1.0, 1.35));
              float penumbra = mix(0.20, 0.68, hNorm);
              float contactShadow = (1.0 - smoothstep(0.02, penumbra, boxDist)) * mix(0.95, 0.22, hNorm);
              float baseSeam = (1.0 - smoothstep(0.0, 0.085, boxDist)) * (1.0 - smoothstep(0.0, 0.32, uStoneY)) * 0.98;
              contactShadow = max(contactShadow, baseSeam);

              float crackDark = 0.0;
              float crackBevel = 0.0;
              float dustRing = 0.0;

              if (uCrackSpread > 0.001) {
                float ang = atan(p.y, p.x);
                float rad = length(p * vec2(0.92, 0.86));
                float maxRad = uCrackSpread * 1.12;

                for (int i = 0; i < 12; i++) {
                  float fi = float(i);
                  float rayAng = -3.14159 + (fi + 0.22 + 0.56 * hash11(fi + uSeed)) * (6.28318 / 12.0);
                  float dAng = atan(sin(ang - rayAng), cos(ang - rayAng));
                  float jag = (vnoise(vec2(rad * 12.0 + uSeed, fi * 5.7)) - 0.5) * 0.28
                    + (vnoise(vec2(rad * 28.0 - uSeed, fi * 11.3)) - 0.5) * 0.11;
                  float arcDist = abs(dAng + jag) * max(0.05, rad);

                  float fwdBoost = 1.0 + 0.34 * smoothstep(-0.15, 0.92, sin(rayAng));
                  float rayLen = maxRad * (0.60 + 0.42 * hash11(fi * 3.1 + uSeed)) * fwdBoost;
                  float along = smoothstep(0.06, 0.15, rad) * (1.0 - smoothstep(rayLen * 0.62, rayLen, rad));
                  float width = mix(0.026, 0.0052, pow(clamp(rad / max(0.01, rayLen), 0.0, 1.0), 0.78));

                  float line = (1.0 - smoothstep(width * 0.36, width * 1.48, arcDist)) * along;
                  float sideSign = step(0.0, dAng + jag);
                  float edge = (1.0 - smoothstep(width * 1.10, width * 2.55, abs(arcDist - width * 1.32))) * along * (0.28 + 0.72 * sideSign);
                  crackDark = max(crackDark, line);
                  crackBevel = max(crackBevel, edge * 0.68);

                  if (mod(fi, 2.0) < 0.5 && rad > 0.24) {
                    float forkAng = rayAng + (hash11(fi * 9.3 + uSeed) > 0.5 ? 0.38 : -0.38);
                    float dFork = atan(sin(ang - forkAng), cos(ang - forkAng));
                    float forkJag = (vnoise(vec2(rad * 18.0 - uSeed, fi * 7.1)) - 0.5) * 0.20;
                    float forkDist = abs(dFork + forkJag) * max(0.08, rad - 0.16);
                    float forkAlong = smoothstep(0.25, 0.34, rad) * (1.0 - smoothstep(rayLen * 0.58, rayLen * 0.90, rad));
                    float forkLine = (1.0 - smoothstep(0.0042, 0.0135, forkDist)) * forkAlong * 0.92;
                    crackDark = max(crackDark, forkLine);
                  }
                }

                float nRing = vnoise(p * 5.8 + uSeed);
                float spallDist = abs(rad - (0.34 + 0.15 * nRing));
                float spallMask = smoothstep(0.20, 0.60, uCrackSpread) * (0.45 + 0.55 * vnoise(p * 10.5 - uSeed));
                float spallLine = (1.0 - smoothstep(0.0055, 0.0185, spallDist)) * spallMask * 0.94;
                crackDark = max(crackDark, spallLine);

                float dustNoise = vnoise(p * 5.2 + uSeed) * 0.62 + vnoise(p * 14.0 - uSeed) * 0.38;
                dustRing = smoothstep(0.18, 0.42, rad) * (1.0 - smoothstep(0.45, maxRad * 0.92, rad))
                  * smoothstep(0.34, 0.88, dustNoise) * uCrackSpread * 0.18;
              }

              vec3 dustCol = mix(vec3(0.12, 0.125, 0.135), uAccent * 0.22, 0.25);
              vec3 bevelCol = mix(vec3(0.26, 0.27, 0.29), uAccent * 0.42, 0.32);

              float darkAlpha = clamp(contactShadow + crackDark * 0.99, 0.0, 0.99);
              vec3 col = vec3(0.0015, 0.002, 0.0025);
              float lightMix = clamp(dustRing + crackBevel * 0.46, 0.0, 0.62);
              float fissureCore = smoothstep(0.35, 0.85, crackDark);
              col = mix(col, mix(dustCol, bevelCol, clamp(crackBevel * 1.15, 0.0, 1.0)), (1.0 - fissureCore) * (lightMix / max(0.001, darkAlpha + lightMix)));
              float alpha = clamp(darkAlpha + lightMix * 0.68, 0.0, 0.99) * edgeFade * uFade;

              if (alpha < 0.004) discard;
              gl_FragColor = vec4(col, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `})),ut=new Dt(9.6,9.6);ut.rotateX(-Math.PI/2);const He=wt.map((De,ze)=>new Je({transparent:!0,depthWrite:!1,uniforms:{uAge:Q.current[ze],uSeed:{value:ze*23.7+9.4},uAccent:o.accent,uFade:{value:1}},vertexShader:`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,fragmentShader:`
            uniform float uAge;
            uniform float uSeed;
            uniform vec3 uAccent;
            uniform float uFade;
            varying vec2 vUv;

            float hash21(vec2 p) {
              p = fract(p * vec2(123.34, 456.21));
              p += dot(p, p + 45.32);
              return fract(p.x * p.y);
            }

            float vnoise(vec2 p) {
              vec2 i = floor(p);
              vec2 f = fract(p);
              f = f * f * (3.0 - 2.0 * f);
              return mix(
                mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
                mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
                f.y
              );
            }

            float fbm(vec2 p) {
              float v = 0.0;
              float a = 0.54;
              for (int i = 0; i < 4; i++) {
                v += a * vnoise(p);
                p = p * 2.12 + vec2(13.7, 7.3);
                a *= 0.48;
              }
              return v;
            }

            void main() {
              if (uAge <= 0.001 || uAge > 3.2) discard;
              vec2 p = (vUv - 0.5) * 2.0;
              float r = length(p);
              if (r > 1.0) discard;

              float waveR = 0.12 + 0.82 * (1.0 - exp(-uAge * 3.25));
              float thickness = 0.095 + 0.17 * smoothstep(0.0, 1.7, uAge);

              float ang = atan(p.y, p.x);
              float turb = fbm(vec2(ang * 2.8 + uSeed, r * 5.0 - uAge * 1.65));
              float billow = fbm(p * 5.2 + vec2(uSeed, -uAge * 0.92));

              float rPerturb = r + (turb - 0.5) * 0.16;
              float ring = exp(-pow((rPerturb - waveR) / thickness, 2.0));
              float innerTrail = (1.0 - smoothstep(0.08, waveR, rPerturb)) * 0.42 * exp(-uAge * 1.22);

              float env = smoothstep(0.0, 0.05, uAge) * exp(-uAge * 1.08) * (1.0 - smoothstep(2.25, 3.2, uAge));
              float alpha = (ring * (0.50 + 0.94 * billow) + innerTrail * billow) * env * (1.0 - smoothstep(0.80, 1.0, r)) * 0.60 * uFade;
              if (alpha < 0.004) discard;

              float rearWarm = smoothstep(-0.6, 0.7, -p.y);
              vec3 coolDust = vec3(0.28, 0.29, 0.32);
              vec3 warmDust = mix(vec3(0.48, 0.41, 0.34), uAccent * 0.98, 0.66);
              vec3 dustLit = mix(coolDust, warmDust, (0.40 + 0.45 * billow) * (0.55 + 0.45 * rearWarm));
              gl_FragColor = vec4(dustLit, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `})),ft=new Dt(1,1),Mt=new Float32Array(Ro),ot=new Float32Array(Ro),nt=[];for(let De=0;De<wt.length;De++){const ze=wt[De];for(let Be=0;Be<Aa;Be++){const Xe=De*Aa+Be,we=Be<26,Ye=Jt(Xe*3.1+1.1),Qe=Jt(Xe*5.7+2.3),dt=Jt(Xe*7.9+4.7),mt=Jt(Xe*11.3+8.9),St=Be/(we?26:38)*Math.PI*2+(Ye-.5)*.42,Rt=Math.cos(St),gt=Math.sin(St)*(Math.sin(St)>0?.65:.85);nt.push({letterIdx:De,baseX:ze.offsetX+Rt*(.42+Qe*.36),baseZ:gt*(.24+dt*.18),dirX:Rt,dirZ:gt,speed:we?4.2+Qe*4.6:1.7+Qe*3.2,drag:we?3.5+dt*1.4:1.9+dt*1.1,riseSpeed:we?.14+mt*.3:.34+mt*.76,maxLife:we?1.15+dt*.7:2.55+dt*2.25,baseScale:we?.32+Ye*.28:.38+Ye*.32,growScale:we?.92+mt*.92:1.18+mt*1.4,rot0:Ye*Math.PI*2,rotSpeed:(Qe-.5)*(we?2.2:1.15),seed:mt*42+Xe*.37,isSkirt:we}),Mt[Xe]=mt*42+Xe*.37,ot[Xe]=0}}ft.setAttribute("aSeed",new ir(Mt,1)),ft.setAttribute("aPuffAlpha",new ir(ot,1));const qe=new Je({transparent:!0,depthWrite:!1,uniforms:{uAccent:o.accent},vertexShader:`
        attribute float aSeed;
        attribute float aPuffAlpha;
        varying vec2 vUv;
        varying float vSeed;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vSeed = aSeed;
          vAlpha = aPuffAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uAccent;
        varying vec2 vUv;
        varying float vSeed;
        varying float vAlpha;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.52;
          for (int i = 0; i < 4; i++) {
            v += a * vnoise(p);
            p = p * 2.06 + vec2(9.1, 5.4);
            a *= 0.49;
          }
          return v;
        }

        void main() {
          if (vAlpha < 0.004) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r2 = dot(p, p);
          if (r2 > 1.0) discard;

          float cloud = fbm(p * 2.25 + vec2(vSeed, vSeed * 0.7));
          float radial = pow(1.0 - r2, 1.72);
          float density = radial * smoothstep(0.16, 0.84, cloud);
          float alpha = density * vAlpha;
          if (alpha < 0.004) discard;

          float topLit = clamp(0.5 + 0.52 * p.y, 0.0, 1.0);
          float rimLit = pow(smoothstep(0.18, 0.94, sqrt(r2)), 1.35) * (0.45 + 0.55 * (1.0 - density));
          vec3 shadowCore = vec3(0.085, 0.090, 0.102);
          vec3 topRingCol = vec3(0.36, 0.37, 0.40);
          vec3 warmBackRim = mix(vec3(0.49, 0.40, 0.30), uAccent * 1.22, 0.68);
          vec3 col = mix(shadowCore, topRingCol, topLit * (0.42 + 0.58 * cloud));
          col = mix(col, warmBackRim, clamp(rimLit * 0.64, 0.0, 0.78));

          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),fr=new Dt(1,1),Te=new Float32Array(Gr);fr.setAttribute("aSparkAlpha",new ir(Te,1));const Bt=new Je({transparent:!0,depthWrite:!1,blending:Pt,toneMapped:!1,vertexShader:`
        attribute float aSparkAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aSparkAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha < 0.004) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;
          // Razor-crisp bright ice-white pinpoint core with tiny glacial sapphire halo
          float core = exp(-r * r * 14.0);
          float halo = exp(-r * r * 3.4) * 0.55;
          vec3 col = vec3(1.85, 2.75, 3.85) * core + vec3(0.28, 0.85, 1.95) * halo;
          gl_FragColor = vec4(col * vAlpha, clamp((core + halo) * vAlpha, 0.0, 1.0));
        }
      `}),Ne=[];for(let De=0;De<wt.length;De++){const ze=wt[De];for(let Be=0;Be<Bo;Be++){const Xe=De*Bo+Be,we=Jt(Xe*4.3+11.7),Ye=Jt(Xe*6.9+19.3),Qe=Jt(Xe*9.1+29.7),dt=Jt(Xe*13.7+41.1),mt=Be/Bo*Math.PI*2+(we-.5)*.52,St=Math.cos(mt),Rt=Math.sin(mt),gt=Rt>0?Rt*1.12:Rt*.52;let it,kt,Ht;dt>.85?(it=.8+Qe*.38,kt=.85+Ye*1.45,Ht=1.45+Qe*1.85):dt>.5?(it=.46+Qe*.32,kt=1.15+Ye*2.1,Ht=1.85+Qe*2.35):(it=.24+Qe*.22,kt=1.25+Ye*2.45,Ht=1.6+Qe*2.5),Ne.push({letterIdx:De,originX:ze.offsetX+St*(.42+we*.44),originY:.05+Qe*.14,originZ:Math.max(-.25,gt*(.28+Ye*.24)),vx:St*kt,vy:Ht,vz:gt*kt,scaleX:it*(.82+we*.45),scaleY:it*(.52+Ye*.4),scaleZ:it*(.78+dt*.45),radius:Math.max(.012,it*.036),rot0X:we*Math.PI*2,rot0Y:Ye*Math.PI*2,rot0Z:Qe*Math.PI*2,angX:(we-.5)*24,angY:(Ye-.5)*24,angZ:(Qe-.5)*24,restitution:.2+dt*.14})}}return{letterGeos:Pe,shardGeo:me,letterMats:rt,letterUniforms:Ie,brickTexBuffers:Ve,shardMat:$e,decalGeo:Lt,decalMats:er,waveGeo:ut,waveMats:He,puffGeo:ft,puffMat:qe,sparkGeo:fr,sparkMat:Bt,puffsData:nt,shardsData:Ne}},[a.scene,h,g,p,o.accent]);B.current=ne,f.useEffect(()=>{if(!y)return;const{toHalfFloat:fe}=uo;for(let Se=0;Se<wt.length;Se++){const Pe=wt[Se].id,me=y.letters[Pe]??[],Ve=[],Ie=ne[Se],rt=Ie.data;for(let $e=0;$e<Math.min(me.length,so);$e++){const[Lt,er,ut,He,ft,Mt,ot]=me[$e];Ve.push({cx:Lt,cy:er,cz:ut,ox:He,oy:ft,oz:Mt,seed:ot,energy:0,disp:0,vel:0,pushX:He,pushY:ft,pushZ:Mt});const nt=$e*4;rt[nt]=fe(Lt),rt[nt+1]=fe(er),rt[nt+2]=fe(ut),rt[nt+3]=fe(ot)}K.current[Se]=Ve,Ie.tex.needsUpdate=!0}qa()},[y,ne]),f.useEffect(()=>()=>{z.forEach(fe=>fe.dispose()),ne.forEach(fe=>fe.tex.dispose()),ie.dispose(),Z.dispose(),ae.forEach(fe=>fe.dispose()),xe.dispose(),F.forEach(fe=>fe.dispose()),I.dispose(),re.dispose(),q.dispose(),oe.dispose()},[z,ne,ie,Z,ae,xe,F,I,re,q,oe]);const X=f.useMemo(()=>new kr,[]),pe=f.useMemo(()=>new Nr().setFromAxisAngle(new ke(0,1,0),-Ir),[]),ye=f.useMemo(()=>new Nr,[]),Ce=f.useMemo(()=>new Nr,[]),ge=f.useMemo(()=>new ke(0,0,1),[]),Oe=f.useMemo(()=>new ke,[]),Ue=f.useRef(!1);return bt((fe,Se)=>{const Pe=Math.min(Se,.05),me=t?0:S.brickCrackWave,Ve=t?V.smoothstep(S.journey,.04,.25):S.brickShatter,Ie=e&&Ve<.992;if(R.current&&(R.current.visible=Ie,R.current.position.y=t?-2.85*Ve:0),!Ie){A.current&&(A.current.intensity=0),O.current=null,Qa(Pe);return}if(!t&&!S.qaScrollActive&&w===null&&S.journey>=.95&&S.returnDropArmed){S.returnDropArmed=!1,Y.current=.26,O.current=fe.clock.elapsedTime,j.current=[!1,!1,!1,!1],U.current=!1,C.current=!1;for(let Ne=0;Ne<4;Ne++){ee.stoneEnergy[Ne]=0,ee.stoneLanded[Ne]=!1;for(const De of K.current[Ne])De.energy=0,De.disp=0,De.vel=0}Ja()}if(w!==null)Y.current=w;else if(t)Y.current=12;else if(S.qaScrollActive){const Ne=S.journey;if(Ne>=.95&&Ne<.991){const De=V.clamp((Ne-.95)/.041,0,1);Y.current=V.lerp(.48,1.84,De),U.current=!1,C.current=!1}else Y.current=12}else if(r&&!document.hidden){const Ne=fe.clock.elapsedTime;if(O.current===null)O.current=Ne;else{const De=Math.max(0,Math.min(.12,Ne-O.current));O.current=Ne,Y.current+=De}}const rt=Y.current,$e=fe.clock.elapsedTime,Lt=Math.sin(Ir),er=Math.cos(Ir),ut=1-V.smoothstep(Ve,.25,.92),He=me>.002||Ve>.002,ft=Ue.current&&!He;Ue.current=He;const{toHalfFloat:Mt}=uo;let ot=0,nt=-1;for(let Ne=0;Ne<wt.length;Ne++){const De=wt[Ne],ze=mi(De,rt),Be=i.current[Ne],Xe=De.offsetX*v;if(ee.stoneLanded[Ne]=ze.ageSinceHit>.36||w!==null&&ze.ageSinceHit>=0||S.qaScrollActive,Be&&(Be.visible=ze.visible,Be.position.set(Xe,ze.y,0),Be.rotation.set(ze.rotX,0,ze.rotZ),Be.scale.setScalar(u)),ze.ageSinceHit>=0&&!j.current[Ne]&&w===null&&!S.qaScrollActive&&!t){j.current[Ne]=!0;const m=ta+er*Xe,x=ra-Lt*Xe;Wn(m,x,De.weight,De.pan,!0)}const we=Math.max(0,ze.ageSinceHit),Ye=ze.ageSinceHit>=0?V.smoothstep(we,0,.28):0,Qe=$[Ne];Qe.powder.value=Ye,Qe.time.value=$e,Qe.cursorLocal.value.copy(ee.stoneCursorLocal[Ne]),Qe.breachWave.value=me*(1-V.smoothstep(Ve,.68,.98));const dt=!t&&!He&&ee.stoneLanded[Ne]&&(ee.hoveredStoneIndex===Ne||ee.qaStoneMask[Ne]),mt=dt?ee.qaOverrideActive?ee.qaAmount:ee.stoneEnergy[Ne]:He?me:ee.stoneEnergy[Ne];Qe.cursorEnergy.value=He?0:mt;const St=K.current[Ne],Rt=ne[Ne],gt=Rt.data,it=ee.stoneCursorLocal[Ne],kt=ee.qaOverrideActive&&ee.qaStoneMask[Ne];let Ht=0,dr=He||ft;const tr=.52,Er=so*4,Hr=so*2*4,xo=Math.sign(De.offsetX)||1,pr=Math.abs(De.offsetX)/2.86*.26;for(let m=0;m<St.length;m++){const x=St[m],W=x.energy>0||Math.abs(x.disp)>0;let te=0,de=0,N=0,he=0,ce=0,se=0,ue=0,Ae=0;if(He){const Le=pr+x.seed*.24+(1-Math.min(1,x.cy/1.9))*.14,Me=V.smoothstep(me,Le*.65,Le*.65+.34),_e=V.smoothstep(Ve,Le*.45,Math.min(1,.56+Le*.44)),Fe=_e*_e*(2.4-1.4*_e),Ze=xo*(1.85+x.seed*2.55)+x.ox*(1.45+x.seed*1.15),et=1.65+x.cy*1.35+x.seed*2.85,pt=-(1.95+x.seed*2.75)+x.oz*.55,tt=Me*(1-_e)*.085;te=Ze*Fe+x.ox*tt,de=et*Fe+(.04+x.seed*.06)*Me,N=pt*Fe+x.oz*tt*.7,he=(x.seed-.5)*4.2*Fe+(x.seed-.5)*.12*Me,ce=xo*(1.45+x.seed*2.8)*Fe,se=(x.seed*5.3%1-.5)*3.8*Fe,ue=Me*(1-V.smoothstep(_e,.55,.98)),Ae=Math.min(1,_e*1.3+Me*.35),x.energy=0,x.disp=0,x.vel=0}else{const Le=x.cx-it.x,Me=x.cy-it.y,_e=(x.cz-it.z)*.45,Fe=Math.hypot(Le,Me,_e);let Ze=0;if(dt&&Fe<tr){const Ke=1-V.smoothstep(Fe,.04,tr);Ze=V.clamp(Ke*(.84+.32*x.seed)*(kt?ee.qaAmount:1),0,1);const at=1/Math.max(.14,Fe),$t=Le*at,Mr=Me*at,Ft=x.ox*.8+$t*.2,Tr=x.oy*.48+Mr*.14,Ua=x.oz*.82+.28,Yo=Math.hypot(Ft,Tr,Ua)||1;x.pushX=Ft/Yo,x.pushY=Tr/Yo,x.pushZ=Ua/Yo}if(kt)x.energy=Ze,x.disp=Math.pow(Ze,.86),x.vel=0;else{const Ke=Ze>x.energy?6.4:4.4;x.energy=V.damp(x.energy,Ze,Ke,Pe),x.energy<.001&&Ze===0&&(x.energy=0);const at=Math.pow(x.energy,.86),Ft=(at-x.disp)*70-x.vel*15.6;x.vel+=Ft*Pe,x.disp+=x.vel*Pe,Math.abs(x.disp)<5e-4&&Math.abs(x.vel)<.001&&at===0&&(x.disp=0,x.vel=0)}(W||x.energy>0||Math.abs(x.disp)>0||kt)&&(dr=!0);const et=V.clamp(x.disp,-.05,1.15),pt=(m*7+Ne*3)%5,tt=pt===0||pt===2?.175+x.seed*.068:pt===1||pt===4?.095+x.seed*.048:.036+x.seed*.028,je=et*tt,ht=x.energy>.18?Math.sin($e*(2.1+x.seed*1.5)+x.seed*25)*.0038*x.energy:0,At=Math.abs(x.cx)>.22?1.24:1;te=x.pushX*je*At+ht*.45,de=x.pushY*je*.42+ht,N=x.pushZ*je;const st=et*(.018+.042*x.seed);he=(x.seed-.5)*1.2*st,ce=Math.sign(x.pushX||1)*st*.88,se=(x.seed*3.7%1-.5)*1.1*st,ue=x.energy,Ae=V.clamp(et,0,1)}ue>Ht&&(Ht=ue);const ve=Er+m*4;gt[ve]=Mt(te),gt[ve+1]=Mt(de),gt[ve+2]=Mt(N),gt[ve+3]=Mt(ue);const Ee=Hr+m*4;gt[Ee]=Mt(he),gt[Ee+1]=Mt(ce),gt[Ee+2]=Mt(se),gt[Ee+3]=Mt(Ae)}(dr||ee.stoneEnergy[Ne]>.001)&&(Rt.tex.needsUpdate=!0);const rr=Math.max(mt,Ht);rr>ot&&(ot=rr,nt=Ne);const s=ae[Ne];s.uniforms.uStoneY.value=ze.visible?ze.y:12,s.uniforms.uCrackSpread.value=ze.ageSinceHit>=0?V.smoothstep(we,0,.095):0,s.uniforms.uFade.value=ut,Q.current[Ne].value=ze.ageSinceHit>=0?we:0,F[Ne].uniforms.uFade.value=ut}if(A.current)if(He&&ut>.05)Oe.set(0,1.55+Ve*.9,.72),A.current.position.lerp(Oe,1-Math.exp(-Pe*12)),A.current.intensity=me*(1-Ve*.72)*3.4*ut;else if(ot>.01&&nt!==-1&&ut>.05){const Ne=wt[nt],De=ee.stoneCursorLocal[nt];Oe.set(Ne.offsetX*v+De.x*u,Math.max(.28,De.y*u),(De.z+.52)*u),A.current.position.lerp(Oe,1-Math.exp(-Pe*16)),A.current.intensity=ot*1.05*ut}else A.current.intensity=V.damp(A.current.intensity,0,8,Pe);Qa(Pe);const qe=J.current;if(qe){const Ne=H.current;if(ee.qaOverrideActive&&ee.target==="stone"||S.qaScrollActive&&He){let ze=0;ye.copy(pe).multiply(n.quaternion);const Be=q.getAttribute("aSparkAlpha"),Xe=He?56:22;for(let we=0;we<Gr;we++){const Ye=we%4;if(!(He?!0:ee.qaStoneMask[Ye])||ze>=Xe){Be.setX(we,0),X.position.set(0,-12,0),X.scale.setScalar(1e-4),X.updateMatrix(),qe.setMatrixAt(we,X.matrix);continue}const dt=wt[Ye],mt=ee.stoneCursorLocal[Ye],St=Jt(we*7.3+1.9),Rt=Jt(we*13.1+4.3),gt=Jt(we*19.7+8.1),it=St*Math.PI*2,kt=He?.12+Rt*1.15:.06+Rt*.42,Ht=dt.offsetX*v*(1+Ve*.55)+((He?0:mt.x)+Math.cos(it)*kt)*u,dr=Math.max(.12,((He?1.1+Ve*1.35:mt.y)+Math.sin(it)*kt*.92+gt*.25)*u),tr=(.24+gt*.28-Ve*.85)*u,Er=(He?.02+St*.024:.014+St*.017)*u,Hr=He?me*(1-Ve*.55):ee.qaAmount;Be.setX(we,(.48+.52*(1-Rt))*Hr*ut),X.position.set(Ht,dr,tr),X.quaternion.copy(ye),X.scale.set(Er,Er,1),X.updateMatrix(),qe.setMatrixAt(we,X.matrix),ze++}qe.visible=ze>0&&ut>.02,Be.needsUpdate=!0,qe.instanceMatrix.needsUpdate=!0}else{if((ot>.18||He&&me>.15)&&ut>.05){const Xe=He?54*me:15+ot*20;for(M.current+=Pe*Xe;M.current>=1;){M.current-=1;const we=Ne[_.current];_.current=(_.current+1)%Gr;const Ye=He?Math.floor(Math.random()*4):Math.max(0,nt),Qe=wt[Ye],dt=ee.stoneCursorLocal[Ye],mt=Math.random()*Math.PI*2,St=He?.1+Math.random()*.95:.04+Math.random()*.38;we.active=!0,we.letterIdx=Ye,we.x=Qe.offsetX*v*(1+Ve*.4)+((He?0:dt.x)+Math.cos(mt)*St)*u,we.y=Math.max(.1,((He?.95+Ve*1.1:dt.y)+Math.sin(mt)*St*.95)*u),we.z=(.22+Math.random()*.12-Ve*.65)*u,we.vx=Math.cos(mt)*(He?.32+Math.random()*.45:.05+Math.random()*.12),we.vy=He?.35+Math.random()*.65:.08+Math.random()*.24,we.vz=(He?-.15:.06)+Math.random()*.18,we.age=0,we.life=.5+Math.random()*.72,we.size=(He?.018+Math.random()*.022:.014+Math.random()*.017)*u}}let ze=!1;const Be=q.getAttribute("aSparkAlpha");ye.copy(pe).multiply(n.quaternion);for(let Xe=0;Xe<Gr;Xe++){const we=Ne[Xe];if(!we.active){Be.setX(Xe,0),X.position.set(0,-12,0),X.scale.setScalar(1e-4),X.updateMatrix(),qe.setMatrixAt(Xe,X.matrix);continue}if(we.age+=Pe,we.age>=we.life){we.active=!1,Be.setX(Xe,0),X.position.set(0,-12,0),X.scale.setScalar(1e-4),X.updateMatrix(),qe.setMatrixAt(Xe,X.matrix);continue}ze=!0;const Ye=we.age/we.life;we.x+=(we.vx+Math.sin($e*4+we.seed*20)*.08)*Pe,we.y+=we.vy*Pe,we.z+=we.vz*Pe,we.vx*=Math.exp(-Pe*1.4),we.vz*=Math.exp(-Pe*1.6);const Qe=V.smoothstep(Ye,0,.14)*Math.pow(1-Ye,1.55)*(.75+.25*Math.sin($e*11+we.seed*31))*ut,dt=we.size*(.75+.45*(1-Ye));Be.setX(Xe,Qe),X.position.set(we.x,we.y,we.z),X.quaternion.copy(ye),X.scale.set(dt,dt,1),X.updateMatrix(),qe.setMatrixAt(Xe,X.matrix)}qe.visible=ze&&ut>.02,ze&&(Be.needsUpdate=!0,qe.instanceMatrix.needsUpdate=!0)}}(Math.abs(D.current.fade-ut)>.001||D.current.spread!==v||D.current.scale!==u)&&(U.current=!1,C.current=!1,D.current.fade=ut,D.current.spread=v,D.current.scale=u);const Te=G.current;if(Te&&(!U.current||rt<5.6)){for(let Ne=0;Ne<mn;Ne++){const De=le[Ne],ze=wt[De.letterIdx],Be=rt-Ca(ze);if(Be<0)X.position.set(0,-10,0),X.scale.setScalar(1e-4);else{const Xe=vi(De,Be),we=ze.offsetX*(v-1);X.position.set(Xe.x+we,Xe.y,Xe.z),X.rotation.set(Xe.rx,Xe.ry,Xe.rz);const Ye=ut*(u/pn);X.scale.set(De.scaleX*Ye,De.scaleY*Ye,De.scaleZ*Ye)}X.updateMatrix(),Te.setMatrixAt(Ne,X.matrix)}Te.instanceMatrix.needsUpdate=!0,rt>=5.6&&(U.current=!0)}const Bt=T.current;if(Bt&&(!C.current||rt<6.8)){const Ne=I.getAttribute("aPuffAlpha");ye.copy(pe).multiply(n.quaternion);let De=!1;for(let ze=0;ze<Ro;ze++){const Be=Re[ze],Xe=wt[Be.letterIdx],we=rt-Ca(Xe);if(we<=0||we>=Be.maxLife||ut<.02)Ne.setX(ze,0),X.position.set(0,-10,0),X.scale.setScalar(1e-4);else{De=!0;const Ye=we/Be.maxLife,Qe=Be.speed/Be.drag*(1-Math.exp(-Be.drag*we)),dt=Xe.offsetX*(v-1),mt=Be.baseX+dt+Be.dirX*Qe,St=Be.baseZ+Be.dirZ*Qe,Rt=(Be.isSkirt?.07:.11)+Be.riseSpeed*Math.pow(we,.72)*(.45+.55*Ye),gt=(Be.baseScale+Be.growScale*Math.pow(Ye,.56))*(d?.8:1),it=Be.isSkirt?.4:.31,kt=V.smoothstep(we,0,Be.isSkirt?.04:.085)*Math.pow(1-Ye,Be.isSkirt?1.85:1.55)*it*ut;Ne.setX(ze,kt),X.position.set(mt,Rt,St),Ce.setFromAxisAngle(ge,Be.rot0+Be.rotSpeed*we),X.quaternion.copy(ye).multiply(Ce),X.scale.set(gt,gt,1)}X.updateMatrix(),Bt.setMatrixAt(ze,X.matrix)}Bt.visible=De,Ne.needsUpdate=!0,Bt.instanceMatrix.needsUpdate=!0,rt>=6.8&&!De&&(C.current=!0)}}),l.jsxs(l.Fragment,{children:[l.jsx("group",{position:[ta,0,ra],rotation:[0,Ir,0],children:l.jsx("pointLight",{ref:A,color:"#2e96ff",intensity:0,distance:3.6,decay:2,position:[0,1.2,.6]})}),l.jsxs("group",{ref:R,name:"apex-stone-monolith-stage",position:[ta,0,ra],rotation:[0,Ir,0],children:[wt.map((fe,Se)=>l.jsx("group",{ref:Pe=>{i.current[Se]=Pe},position:[fe.offsetX*v,fe.dropHeight,0],scale:u,visible:!1,children:l.jsx("mesh",{ref:Pe=>{E.current[Se]=Pe,Ut.stoneMeshes[Se]=Pe},geometry:P[Se],material:z[Se],castShadow:!0,receiveShadow:!0,frustumCulled:!1})},fe.id)),l.jsx("instancedMesh",{ref:J,args:[q,oe,Gr],visible:!1,renderOrder:6,frustumCulled:!1}),wt.map((fe,Se)=>l.jsx("mesh",{geometry:Z,material:ae[Se],position:[fe.offsetX*v,.0045+Se*3e-4,.62],renderOrder:2},`decal-${fe.id}`)),wt.map((fe,Se)=>l.jsx("mesh",{geometry:xe,material:F[Se],position:[fe.offsetX*v,.032+Se*.004,0],renderOrder:3},`wave-${fe.id}`)),l.jsx("instancedMesh",{ref:G,args:[k,ie,mn],castShadow:!0,receiveShadow:!0,frustumCulled:!1}),l.jsx("instancedMesh",{ref:T,args:[I,re,Ro],renderOrder:5,frustumCulled:!1})]})]})}function Vt(e){const r=Math.sin(e*127.1+311.7)*43758.5453123;return r-Math.floor(r)}const Ho=20,Kn=2,vn=Ho*Kn,gn=10.55,Ao=54,oa=12,aa=52;function wi({reducedMotion:e}){const{size:r}=It(),t=r.width/Math.max(1,r.height)<.85,a=t?5.6:3.6,o=t?3.45:2.4,n=t?0:.2,c=t?0:-1.8,{wall:d,wallNormal:u,floor:v,floorNormal:b,floorRough:g}=Br(),p=f.useRef(null),h=f.useRef(null),y=f.useRef(null),L=f.useRef(null),R=f.useRef([]),{wallGeo:i,wallMat:E,wallSpecs:G,floorGeo:T,floorMat:J,floorSpecs:A,arcGeo:Y,arcGlowGeo:O,arcFasciaGeo:j,arcMat:U,arcGlowMat:C,arcFasciaMat:D,arcSpecs:Q,blastSparkGeo:K,blastSparkMat:B}=f.useMemo(()=>{for(const X of[d,u,v,b,g])X.wrapS=X.wrapT=Et,X.needsUpdate=!0;const M=new Xr(1,1,.24),_=new zt({color:"#2c313b",map:d,normalMap:u,normalScale:new Ct(1.1,1.1),roughness:.84,metalness:.08,envMapIntensity:1.15,transparent:!0,opacity:1}),w=[],P=Math.PI*2/Ho;for(let X=0;X<Kn;X++)for(let pe=0;pe<Ho;pe++){const ye=X*Ho+pe,Ce=(pe+.5)*P,ge=Vt(ye*7.3+1.1),Oe=Vt(ye*13.7+4.9),Ue=Vt(ye*21.1+9.3),fe=Math.sin(Ce),Se=Math.cos(Ce),Pe=fe>.12&&Se>.25,me=(1-Se)*.14;w.push({angle:Ce,yBase:X===0?.98:2.86,width:gn*P*.93,height:1.82,delay:Pe?0:me+X*.05+ge*.09,seed:ge,outDirX:fe,outDirZ:Se,tanX:Se,tanZ:-fe,inCameraSector:Pe,spinX:(Oe-.5)*1.15,spinY:(Ue-.5)*1.35,spinZ:(ge-.5)*.95})}const k=new vr(.46,.52,.068,7,1),z=k.attributes.position;for(let X=0;X<z.count;X++){const pe=z.getX(X),ye=z.getZ(X),Ce=Math.atan2(ye,pe),ge=.78+.42*Vt(Math.round(Ce*10)*11.3+3.7);z.setX(X,pe*ge),z.setZ(X,ye*ge)}k.computeVertexNormals();const $=new zt({color:"#464c58",map:v,normalMap:b,normalScale:new Ct(1.4,1.4),roughnessMap:g,roughness:.74,metalness:.08,envMapIntensity:1.35,transparent:!0,opacity:1}),ne=[];for(let X=0;X<Ao;X++){const pe=Vt(X*5.9+2.1),ye=Vt(X*11.7+6.3),Ce=Vt(X*17.3+8.7),ge=Vt(X*29.1+1.9),Oe=X/Ao,Ue=2.15+Math.pow(Oe,.76)*5.4,fe=X*2.39996+pe*.42;let Se=Math.cos(fe)*Ue,Pe=Math.sin(fe)*Ue;if(Math.abs(Se)<1.85&&Math.abs(Pe)<3.05){const Ie=Math.atan2(Pe,Se||1);Se=Math.cos(Ie)*2.35,Pe=Math.sin(Ie)*3.35}const me=Math.max(.01,Math.hypot(Se,Pe)),Ve=Pe>-.5;ne.push({x0:Se,z0:Pe,sx:.45+ye*.72,sy:.65+Ce*.65,sz:.45+ge*.76,rotY0:pe*Math.PI*2,delay:Math.min(.36,(me-2)*.048+ye*.06),seed:pe,outX:Se/me*(2.6+Ce*2.8),outZ:Pe/me*(1.2+ge*1.4),lowZone:Ve,spinX:(ye-.5)*(Ve?.85:1.65),spinY:(Ce-.5)*1.4,spinZ:(ge-.5)*(Ve?.75:1.55)})}const ie=Math.PI*2/oa,Z=new Lo(a,.028,12,26,ie*.82);Z.rotateX(Math.PI/2);const ae=new Lo(a,.072,10,26,ie*.84);ae.rotateX(Math.PI/2);const xe=new Lo(a,.042,8,26,ie*.86);xe.rotateX(Math.PI/2);const F=new xa({color:new Ge(3.6,3.85,4.35),transparent:!0,opacity:1,toneMapped:!1}),I=new xa({color:new Ge("#b8dcff"),transparent:!0,opacity:.24,blending:Pt,depthWrite:!1,toneMapped:!1}),re=new zt({color:"#1b1f29",roughness:.72,metalness:.24,transparent:!0,opacity:1}),q=[];for(let X=0;X<oa;X++){const pe=X*ie,ye=pe+ie*.41,Ce=Vt(X*13.3+5.1),ge=Vt(X*23.7+2.9);q.push({theta0:pe,delay:Ce*.14,seed:Ce,dirX:Math.cos(ye),dirZ:-Math.sin(ye),liftMul:1.05+ge*2.1,tiltX:(Ce-.5)*.72,tiltZ:(ge-.5)*.72})}const oe=new Dt(1,1),Re=new Float32Array(aa);oe.setAttribute("aSparkAlpha",new ir(Re,1));const le=new Je({transparent:!0,depthWrite:!1,blending:Pt,side:gr,toneMapped:!1,vertexShader:`
        attribute float aSparkAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aSparkAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          float ySoft = exp(-pow((vUv.y - 0.5) * 5.2, 2.0));
          float xEnv = smoothstep(0.0, 0.25, vUv.x) * (1.0 - smoothstep(0.6, 1.0, vUv.x));
          vec3 col = mix(vec3(0.45, 1.45, 3.2), vec3(3.4, 4.2, 5.2), vUv.x);
          float a = ySoft * xEnv * vAlpha;
          gl_FragColor = vec4(col * a, a);
        }
      `});return{wallGeo:M,wallMat:_,wallSpecs:w,floorGeo:k,floorMat:$,floorSpecs:ne,arcGeo:Z,arcGlowGeo:ae,arcFasciaGeo:xe,arcMat:F,arcGlowMat:I,arcFasciaMat:re,arcSpecs:q,blastSparkGeo:oe,blastSparkMat:le}},[d,u,v,b,g,a]);f.useEffect(()=>(Is(),h.current&&(h.current.userData.ignoreHoverRaycast=!0),y.current&&(y.current.userData.ignoreHoverRaycast=!0),()=>{i.dispose(),E.dispose(),T.dispose(),J.dispose(),Y.dispose(),O.dispose(),j.dispose(),U.dispose(),C.dispose(),D.dispose(),K.dispose(),B.dispose()}),[i,E,T,J,Y,O,j,U,C,D,K,B]);const H=f.useMemo(()=>new kr,[]);return bt(M=>{const _=p.current;if(!_)return;const w=e?0:S.studioBreakup,P=w>.002&&w<.96;if(_.visible=P,!P)return;const k=M.clock.elapsedTime,z=V.smoothstep(w,.002,.055),$=1-V.smoothstep(w,.64,.96),ne=z*$,ie=S.qaScrollActive?1:.86+.24*Math.sin(k*42)*(1-w);E.opacity=ne,J.opacity=ne,U.opacity=ne*ie,C.opacity=ne*.3*ie,D.opacity=ne;const Z=h.current;if(Z){for(let F=0;F<vn;F++){const I=G[F];if(I.inCameraSector&&w>.12){H.position.set(0,50,0),H.scale.setScalar(1e-4),H.updateMatrix(),Z.setMatrixAt(F,H.matrix);continue}const re=V.smoothstep(w,I.delay,Math.min(1,I.delay+.58)),q=1-Math.exp(-re*4.1),oe=I.inCameraSector?17.5:8.5+I.seed*9.5,Re=gn+q*oe,le=I.outDirX*Re+(I.inCameraSector?I.tanX*q*5.5:0),X=I.yBase+q*(I.inCameraSector?8.5:2.1+I.seed*4.4),pe=I.outDirZ*Re-(I.inCameraSector?0:q*(5.8+I.seed*6.5));H.position.set(le,X,pe),H.rotation.set(I.spinX*q*1.45,I.angle+Math.PI+I.spinY*q*1.35,I.spinZ*q*1.35);const ye=(1-q*.42)*$;H.scale.set(I.width*ye,I.height*ye,ye),H.updateMatrix(),Z.setMatrixAt(F,H.matrix)}Z.instanceMatrix.needsUpdate=!0}const ae=y.current;if(ae){for(let F=0;F<Ao;F++){const I=A[F],re=V.smoothstep(w,I.delay,Math.min(1,I.delay+.52));if(re<=.001){H.position.set(0,-10,0),H.scale.setScalar(1e-4),H.updateMatrix(),ae.setMatrixAt(F,H.matrix);continue}const q=1-Math.exp(-re*4.2),oe=I.lowZone?Math.sin(Math.min(1,re*1.35)*Math.PI)*(.2+I.seed*.28)+q*.14:Math.sin(Math.min(1,re*1.45)*Math.PI)*(.36+I.seed*.54)+q*(.55+I.seed*.85),Re=I.x0+I.outX*q*1.15,le=.015+oe,X=I.z0+I.outZ*q*.45-q*(6.8+I.seed*7.8);H.position.set(Re,le,X),H.rotation.set(I.spinX*q*1.6,I.rotY0+I.spinY*q*1.5,I.spinZ*q*1.6);const pe=V.smoothstep(re,0,.1)*(1-q*.42)*$;H.scale.set(I.sx*pe,I.sy*pe,I.sz*pe),H.updateMatrix(),ae.setMatrixAt(F,H.matrix)}ae.instanceMatrix.needsUpdate=!0}for(let F=0;F<oa;F++){const I=R.current[F];if(!I)continue;const re=Q[F],q=V.smoothstep(w,re.delay,Math.min(1,re.delay+.62)),oe=1-Math.exp(-q*3.8);I.position.set(n+re.dirX*oe*(2.1+re.seed*2.6),o+oe*re.liftMul*1.15,c+re.dirZ*oe*1.8-oe*(5.4+re.seed*5.8)),I.rotation.set(re.tiltX*oe*1.3,re.theta0+re.seed*oe*.35,re.tiltZ*oe*1.3)}const xe=L.current;if(xe){const F=K.getAttribute("aSparkAlpha");for(let I=0;I<aa;I++){const re=Vt(I*7.7+1.3),q=Vt(I*13.1+4.9),oe=Vt(I*19.9+8.1),Re=re*Math.PI*2,le=1.9+q*4.8+w*(4.5+oe*6.5),X=Math.cos(Re)*le,pe=.25+oe*2.8+w*(.8+re*1.6),ye=Math.sin(Re)*le*.7-w*(8.5+q*10),Ce=.32+q*.65,ge=.012+oe*.014,Oe=Math.sin(Math.min(1,w*1.3)*Math.PI)*(.45+.55*re)*$;F.setX(I,Oe),H.position.set(X,pe,ye),H.rotation.set(0,Math.PI*.5,(oe-.5)*.3),H.scale.set(Ce,ge,1),H.updateMatrix(),xe.setMatrixAt(I,H.matrix)}F.needsUpdate=!0,xe.instanceMatrix.needsUpdate=!0}}),l.jsxs("group",{ref:p,name:"studio-deconstruction-shatter",visible:!1,children:[l.jsx("instancedMesh",{ref:h,args:[i,E,vn],frustumCulled:!1,renderOrder:3}),l.jsx("instancedMesh",{ref:y,args:[T,J,Ao],castShadow:!0,receiveShadow:!0,frustumCulled:!1,renderOrder:3}),l.jsx("instancedMesh",{ref:L,args:[K,B,aa],frustumCulled:!1,renderOrder:7}),Q.map((M,_)=>l.jsxs("group",{ref:w=>{R.current[_]=w},position:[n,o,c],rotation:[0,M.theta0,0],children:[l.jsx("mesh",{geometry:j,material:D,"position-y":.052}),l.jsx("mesh",{geometry:Y,material:U,"position-y":-.012,renderOrder:5}),l.jsx("mesh",{geometry:O,material:C,"position-y":-.012,renderOrder:6})]},_))]})}const Or=200,Vr=-70,ka=2,Wo=Math.floor(Or/ka),xn=Wo*2,Wa=80,yn=Or/Wa,bi=Wa*4,$n=4,Pa=Math.floor(Or/$n),Mi=Pa*2,Uo=18,Go=Math.floor(Or/Uo),Co=Go*2,na=44,sa=72;function Qr(e){const r=Math.sin(e*127.1+311.7)*43758.5453123;return r-Math.floor(r)}function ia(e,r){const t=((e-r-Vr)%Or+Or)%Or;return Vr+t}function Dr(e,r){const a=Math.max(0,Math.abs(e)-5.5)/82;return r*21*Math.pow(a,1.65)}function wn(e,r){const t=Math.abs(e);if(t<=5.5)return 0;const o=(t-5.5)/82,n=r*21*1.65*Math.pow(o,.65)/82;return e>=0?n:-n}function Si({reducedMotion:e}){const{camera:r}=It(),{floor:t,floorNormal:a,floorRough:o}=Br(),n=f.useRef(null),c=f.useRef(null),d=f.useRef(null),u=f.useRef(null),v=f.useRef(null),b=f.useRef(null),g=f.useRef(null),p=f.useRef(null),h=f.useRef(null),y=f.useRef(null),L=f.useRef(null),R=f.useMemo(()=>{for(const Z of[t,a,o])Z.wrapS=Z.wrapT=Et,Z.anisotropy=8,Z.needsUpdate=!0;const T=new Dt(76,230);T.rotateX(-Math.PI/2);const J=new Je({uniforms:{uAlbedo:{value:t},uNormal:{value:a},uRough:{value:o},uTrackDist:{value:0},uReveal:{value:0},uOptics:{value:.85},uCurve:{value:0},uCarPos:{value:new Ct(0,0)},uWheelGlowPos:{value:new Ct(.84,1.17)},uWheelGlowInt:{value:0}},vertexShader:`
        varying vec3 vWorld;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorld = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform sampler2D uAlbedo;
        uniform sampler2D uNormal;
        uniform sampler2D uRough;
        uniform float uTrackDist;
        uniform float uReveal;
        uniform float uOptics;
        uniform float uCurve;
        uniform vec2 uCarPos;
        uniform vec2 uWheelGlowPos;
        uniform float uWheelGlowInt;
        varying vec3 vWorld;

        float ggxD(float ndh, float alpha) {
          float a2 = alpha * alpha;
          float d = ndh * ndh * (a2 - 1.0) + 1.0;
          return a2 / max(0.0001, 3.14159265 * d * d);
        }

        float trackBend(float z, float curve) {
          float dz = max(0.0, abs(z) - 5.5);
          float t = dz / 82.0;
          return curve * 21.0 * pow(t, 1.65);
        }

        void main() {
          vec2 p = vWorld.xz;
          float z = p.y;
          float bendX = trackBend(z, uCurve);
          // Track-local lateral coordinate curves gracefully into the Eifel mountain horizon!
          float x = p.x - bendX;
          float zScroll = z + uTrackDist;

          // Multi-scale aggregate tarmac + damp puddle macro variation
          vec2 uvFine = vec2(x * 0.55, zScroll * 0.55);
          vec2 uvMid  = vec2(x * 0.16 + 0.21, zScroll * 0.16 + 0.37);
          vec2 uvPuddle = vec2(x * 0.085 - 0.14, zScroll * 0.042 + 0.61);

          float diffFine = texture2D(uAlbedo, uvFine).r;
          float diffMid  = texture2D(uAlbedo, uvMid).r;
          float roughRaw = mix(texture2D(uRough, uvFine).r, texture2D(uRough, uvMid).r, 0.45);
          float puddleNoise = texture2D(uAlbedo, uvPuddle).r;

          float asphalt = mix(diffFine, diffMid, 0.44);
          asphalt = pow(clamp(smoothstep(0.12, 0.90, asphalt), 0.05, 1.0), 1.35);

          // Rubbered-in racing line tracks + realistic damp wet patches
          float racingLine = exp(-pow((abs(x) - 1.35) / 1.25, 2.0));
          float wetness = smoothstep(0.34, 0.74, puddleNoise + racingLine * 0.16);
          float roughness = mix(mix(0.38, 0.58, roughRaw), mix(0.085, 0.19, roughRaw), wetness);
          float alpha = roughness * roughness;

          // Damp tarmac normal
          vec2 nFine = (texture2D(uNormal, uvFine).xy - 0.5) * mix(0.28, 0.065, wetness);
          vec3 N = normalize(vec3(nFine.x, 1.0, nFine.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float ndv = max(0.02, dot(N, V));
          float fresnel = 0.03 + 0.97 * pow(1.0 - ndv, 4.6);

          // Widened FIA Grade-1 curving circuit boundaries
          float trackMask = 1.0 - smoothstep(5.48, 5.95, abs(x));
          float edgeLine = (1.0 - smoothstep(0.045, 0.09, abs(abs(x) - 5.26))) * (0.72 + 0.28 * asphalt);
          float vergeMask = smoothstep(5.95, 6.65, abs(x));

          // Deep velvety obsidian wet midnight tarmac base
          vec3 tarmacBase = mix(vec3(0.0045, 0.0056, 0.0076), vec3(0.0024, 0.0030, 0.0042), vergeMask);
          tarmacBase *= (0.45 + 0.72 * asphalt);
          tarmacBase = mix(tarmacBase, vec3(0.11, 0.12, 0.135) * (0.65 + 0.35 * asphalt), edgeLine * 0.72);

          // Restrained moody midnight-navy sky reflection gliding strictly in wet puddles
          vec3 skyRefl = vec3(0.015, 0.030, 0.056) * fresnel * (0.20 + 0.85 * wetness) * trackMask;
          vec3 col = tarmacBase + skyRefl;

          // =========================================================================
          // LIVE PASSING TRACKSIDE FLOODLIGHT REFLECTIONS FOLLOWING THE CURVE!
          // =========================================================================
          float lampStep = ${Uo.toFixed(1)};
          float baseIdxA = floor((z + uTrackDist) / lampStep);
          float baseIdxB = floor((z + uTrackDist - lampStep * 0.5) / lampStep);

          for (int k = -1; k <= 2; k++) {
            float zLampA = (baseIdxA + float(k)) * lampStep - uTrackDist;
            float bendA = trackBend(zLampA, uCurve);
            vec3 posA = vec3(8.5 + bendA, 6.3, zLampA);
            vec3 toA = posA - vWorld;
            float dA2 = dot(toA, toA);
            vec3 LA = toA * inversesqrt(max(0.1, dA2));
            vec3 HA = normalize(LA + V);
            float specA = min(7.5, ggxD(max(0.0, dot(N, HA)), max(0.055, alpha))) * fresnel;
            float diffA = max(0.0, dot(N, LA)) * 0.042;
            float attenA = 1.0 / (1.0 + dA2 * 0.015);
            col += vec3(1.0, 0.52, 0.15) * (specA * 0.16 + diffA) * attenA * (0.28 + 1.05 * wetness);

            float zLampB = (baseIdxB + float(k) + 0.5) * lampStep - uTrackDist;
            float bendB = trackBend(zLampB, uCurve);
            vec3 posB = vec3(-8.5 + bendB, 6.1, zLampB);
            vec3 toB = posB - vWorld;
            float dB2 = dot(toB, toB);
            vec3 LB = toB * inversesqrt(max(0.1, dB2));
            vec3 HB = normalize(LB + V);
            float specB = min(7.5, ggxD(max(0.0, dot(N, HB)), max(0.055, alpha))) * fresnel;
            float diffB = max(0.0, dot(N, LB)) * 0.036;
            float attenB = 1.0 / (1.0 + dB2 * 0.016);
            col += vec3(0.74, 0.88, 1.0) * (specB * 0.14 + diffB) * attenB * (0.28 + 1.05 * wetness);
          }

          // =========================================================================
          // CAR-TRACKED PDLS+ HEADLIGHT BEAMS, RED 992 TAILLIGHT STREAK & CONTACT SHADOW!
          // =========================================================================
          float cx = p.x - uCarPos.x;
          float cz = p.y - uCarPos.y;

          // 1. Focused dual PDLS+ matrix beams slicing cleanly across dark wet tarmac!
          float fwdZ = max(0.0, cz - 1.55);
          if (fwdZ > 0.0) {
            float spread = 0.36 + fwdZ * 0.24;
            float bL = exp(-pow((cx - 0.68 - fwdZ * 0.035) / spread, 2.0));
            float bR = exp(-pow((cx + 0.68 + fwdZ * 0.035) / spread, 2.0));
            float env = smoothstep(0.0, 0.42, fwdZ) * exp(-fwdZ * 0.16);
            vec3 Lhl = normalize(vec3(uCarPos.x + cx * 0.32, 0.64, uCarPos.y + 1.75) - vWorld);
            float hlSpec = min(5.0, ggxD(max(0.0, dot(N, normalize(Lhl + V))), max(0.12, alpha))) * fresnel;
            col += vec3(0.88, 0.94, 1.0) * (bL + bR) * env * (0.095 + 0.24 * wetness + hlSpec * 0.08) * uOptics;
          }

          // 2. Glossy wet crimson 992 rear light-bar reflection trailing behind the diffuser!
          float rearZ = max(0.0, -cz - 2.05);
          if (rearZ > 0.0) {
            float rSpread = 0.78 + rearZ * 0.12;
            float rBand = exp(-pow(cx / rSpread, 2.0));
            float rEnv = smoothstep(0.0, 0.32, rearZ) * exp(-rearZ * 0.26);
            col += vec3(1.05, 0.075, 0.04) * rBand * rEnv * (0.08 + 0.36 * wetness);
          }

          // 3. Deep grounded car contact shadow under Porsche chassis on wet tarmac
          float carShadow = 1.0 - (1.0 - smoothstep(0.62, 1.28, length(vec2(cx / 1.04, cz / 2.30)))) * 0.92;
          col *= carShadow;

          // 4. Restrained molten PCCB rotor crimson-orange specular reflection strictly beneath wheel arch!
          if (uWheelGlowInt > 0.002) {
            vec2 dw = p - uWheelGlowPos;
            float wPool = exp(-dot(dw, dw) * 5.2) * uWheelGlowInt;
            col += vec3(0.95, 0.18, 0.02) * wPool * (0.075 + 0.26 * wetness);
          }

          // Seamless atmospheric midnight horizon mist fade
          float distCam = length(vWorld - cameraPosition);
          float fogT = smoothstep(30.0, 114.0, distCam);
          vec3 nightFog = vec3(0.018, 0.032, 0.056);
          col = mix(col, nightFog, fogT);

          gl_FragColor = vec4(col * uReveal, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),A=new Xr(.8,.068,ka*1.02),Y=new zt({color:"#ffffff",roughness:.62,metalness:.06,envMapIntensity:.85}),O=new Xr(.14,.28,yn*1.06),j=new zt({color:"#5a6372",roughness:.38,metalness:.78,envMapIntensity:1.25}),U=new Xr(.055,2.25,.055),C=new zt({color:"#323946",roughness:.52,metalness:.72,envMapIntensity:.95}),D=new vr(.055,.095,6.4,8),Q=new zt({color:"#1b2029",roughness:.52,metalness:.76}),K=new Xr(.72,.14,.32),B=new xa({color:"#ffffff",toneMapped:!1}),H=new Dt(5.6,5.6),M=new Je({transparent:!0,depthWrite:!1,blending:Pt,vertexShader:`
        varying vec2 vUv;
        varying vec3 vColor;
        void main() {
          vUv = uv;
          #ifdef USE_INSTANCING_COLOR
            vColor = instanceColor;
          #else
            vColor = vec3(1.0);
          #endif
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPos;
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying vec3 vColor;
        void main() {
          float d = length((vUv - 0.5) * 2.0);
          if (d > 1.0) discard;
          float glow = exp(-d * d * 5.2) * 0.34 + pow(max(0.0, 1.0 - d), 2.8) * 0.16;
          gl_FragColor = vec4(vColor * glow, glow);
        }
      `}),_=new Dn(142,48,28),w=new Je({side:Da,depthWrite:!1,uniforms:{uReveal:{value:0},uTime:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uReveal;
        uniform float uTime;
        varying vec3 vDir;

        float h1(float n) { return fract(sin(n) * 43758.5453123); }
        float noise1D(float x) {
          float i = floor(x);
          float f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(h1(i), h1(i + 1.0), f);
        }

        void main() {
          vec3 d = normalize(vDir);
          float elev = max(0.0, d.y);
          float ang = atan(d.x, d.z);

          vec3 zenith  = vec3(0.006, 0.011, 0.022);
          vec3 midSky  = vec3(0.016, 0.032, 0.058);
          vec3 horizon = vec3(0.044, 0.074, 0.120);

          vec3 sky = mix(horizon, midSky, smoothstep(0.0, 0.24, elev));
          sky = mix(sky, zenith, smoothstep(0.18, 0.72, elev));

          float straightGlow = exp(-pow(sin(ang) * 2.4, 2.0)) * exp(-elev * 9.5);
          sky += vec3(0.14, 0.12, 0.10) * straightGlow * 0.36;

          float ridgeFar = 0.062
            + 0.048 * sin(ang * 2.0 + 0.6) * 0.5
            + 0.042 * noise1D(ang * 2.4 + 1.2)
            + 0.022 * noise1D(ang * 5.8 + 4.7);
          float pinesMid = 0.038
            + 0.038 * noise1D(ang * 3.1 + 2.8)
            + 0.015 * noise1D(ang * 9.5 + 6.3)
            + 0.010 * noise1D(ang * 44.0 + 9.1)
            + 0.006 * noise1D(ang * 118.0);
          float pinesNear = 0.024
            + 0.026 * noise1D(ang * 4.2 + 5.1)
            + 0.013 * noise1D(ang * 56.0 + 3.4)
            + 0.007 * noise1D(ang * 145.0);

          float farMask = 1.0 - smoothstep(ridgeFar - 0.008, ridgeFar + 0.008, d.y);
          float midMask = 1.0 - smoothstep(pinesMid - 0.004, pinesMid + 0.004, d.y);
          float nearMask = 1.0 - smoothstep(pinesNear - 0.003, pinesNear + 0.003, d.y);

          vec3 farMountainCol = vec3(0.022, 0.038, 0.062);
          vec3 midPineCol     = vec3(0.012, 0.021, 0.034);
          vec3 nearPineCol    = vec3(0.006, 0.011, 0.018);
          sky = mix(sky, farMountainCol, farMask * 0.82);
          sky = mix(sky, midPineCol, midMask * 0.90);
          sky = mix(sky, nearPineCol, nearMask * 0.96);

          float lowMist = exp(-abs(d.y - 0.016) * 28.0) * 0.28;
          sky += vec3(0.055, 0.088, 0.132) * lowMist;

          gl_FragColor = vec4(sky * uReveal, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),P=new Dt(1,1),k=new Float32Array(na);P.setAttribute("aSprayAlpha",new ir(k,1));const z=new Je({transparent:!0,depthWrite:!1,blending:Pt,vertexShader:`
        attribute float aSprayAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aSprayAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          float d = length((vUv - 0.5) * 2.0);
          if (d > 1.0) discard;
          float puff = pow(max(0.0, 1.0 - d), 2.2) * vAlpha;
          vec3 col = vec3(0.45, 0.54, 0.66);
          gl_FragColor = vec4(col * puff, puff);
        }
      `}),$=new Dt(1,1),ne=new Float32Array(sa);$.setAttribute("aStreakAlpha",new ir(ne,1));const ie=new Je({transparent:!0,depthWrite:!1,blending:Pt,side:gr,toneMapped:!1,vertexShader:`
        attribute float aStreakAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aStreakAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          float ySoft = exp(-pow((vUv.y - 0.5) * 5.0, 2.0));
          float xEnv = smoothstep(0.0, 0.28, vUv.x) * (1.0 - smoothstep(0.68, 1.0, vUv.x));
          vec3 col = vec3(0.62, 0.84, 1.15);
          float a = ySoft * xEnv * vAlpha;
          gl_FragColor = vec4(col * a, a);
        }
      `});return{roadGeo:T,roadMat:J,kGeo:A,kMat:Y,railGeo:O,railMat:j,pGeo:U,pMat:C,lpGeo:D,lpMat:Q,lhGeo:K,lhMat:B,lHaloGeo:H,lHaloMat:M,skyGeo:_,skyMat:w,sprayGeo:P,sprayMat:z,streakGeo:$,streakMat:ie}},[t,a,o]);f.useEffect(()=>{Ls();const T=c.current;if(T){T.userData.ignoreHoverRaycast=!0;const D=new Ge("#b61e24"),Q=new Ge("#cfd5de");for(let K=0;K<xn;K++){const B=K%Wo;T.setColorAt(K,B%2===0?D:Q)}T.instanceColor&&(T.instanceColor.needsUpdate=!0)}const J=b.current,A=g.current,Y=new Ge("#ffbe6e").multiplyScalar(4.2),O=new Ge("#e2f0ff").multiplyScalar(4),j=new Ge("#ff9432"),U=new Ge("#9ecbff");for(let D=0;D<Co;D++){const Q=D<Go;J?.setColorAt(D,Q?Y:O),A?.setColorAt(D,Q?j:U)}J?.instanceColor&&(J.instanceColor.needsUpdate=!0),A?.instanceColor&&(A.instanceColor.needsUpdate=!0);const C=[d.current,u.current,v.current,b.current,g.current,p.current,h.current];for(const D of C)D&&(D.userData.ignoreHoverRaycast=!0)},[]),f.useEffect(()=>()=>{R.roadGeo.dispose(),R.roadMat.dispose(),R.kGeo.dispose(),R.kMat.dispose(),R.railGeo.dispose(),R.railMat.dispose(),R.pGeo.dispose(),R.pMat.dispose(),R.lpGeo.dispose(),R.lpMat.dispose(),R.lhGeo.dispose(),R.lhMat.dispose(),R.lHaloGeo.dispose(),R.lHaloMat.dispose(),R.skyGeo.dispose(),R.skyMat.dispose(),R.sprayGeo.dispose(),R.sprayMat.dispose(),R.streakGeo.dispose(),R.streakMat.dispose()},[R]);const i=f.useMemo(()=>new kr,[]),E=f.useRef({ready:!1,dist:0,curve:0,reveal:0}),G=f.useRef({ready:!1,curve:0,reveal:0});return bt(T=>{const J=n.current;if(!J)return;const A=S.trackReveal,Y=A>.002;if(J.visible=Y,!Y){y.current&&(y.current.intensity=0),L.current&&(L.current.intensity=0);return}const O=S.trackDistance,j=S.trackSpeed,U=S.trackCurve,C=T.clock.elapsedTime,D=jt.position.x,Q=jt.position.z;R.roadMat.uniforms.uTrackDist.value=O,R.roadMat.uniforms.uReveal.value=A,R.roadMat.uniforms.uOptics.value=Math.max(.55,S.scrollOptics),R.roadMat.uniforms.uCurve.value=U,R.roadMat.uniforms.uCarPos.value.set(D,Q),R.roadMat.uniforms.uWheelGlowPos.value.set(nr.x,nr.z),R.roadMat.uniforms.uWheelGlowInt.value=nr.intensity,R.skyMat.uniforms.uReveal.value=A,R.skyMat.uniforms.uTime.value=C;const K=!E.current.ready||Math.abs(E.current.dist-O)>.002||Math.abs(E.current.curve-U)>5e-4||Math.abs(E.current.reveal-A)>.001;K&&(E.current.ready=!0,E.current.dist=O,E.current.curve=U,E.current.reveal=A);const B=c.current;if(B&&K){for(let Z=0;Z<2;Z++){const ae=Z===0?1:-1,xe=ae*5.76,F=ae*.045;for(let I=0;I<Wo;I++){const re=Z*Wo+I,q=ia(Vr+I*ka,O),oe=Dr(q,U),Re=Math.atan(wn(q,U));i.position.set(xe+oe,.015,q),i.rotation.set(0,Re,F),i.scale.setScalar(A),i.updateMatrix(),B.setMatrixAt(re,i.matrix)}}B.instanceMatrix.needsUpdate=!0}const H=!G.current.ready||Math.abs(G.current.curve-U)>5e-4||Math.abs(G.current.reveal-A)>.001,M=d.current;if(M&&H){G.current.ready=!0,G.current.curve=U,G.current.reveal=A;let Z=0;for(let ae=0;ae<2;ae++){const F=(ae===0?1:-1)*8.45;for(let I=0;I<2;I++){const re=I===0?.38:.78;for(let q=0;q<Wa;q++){const oe=Vr+(q+.5)*yn,Re=Dr(oe,U),le=Math.atan(wn(oe,U));i.position.set(F+Re,re,oe),i.rotation.set(0,le,0),i.scale.setScalar(A),i.updateMatrix(),M.setMatrixAt(Z++,i.matrix)}}}M.instanceMatrix.needsUpdate=!0}const _=u.current;if(_&&K){for(let Z=0;Z<2;Z++){const xe=(Z===0?1:-1)*8.65;for(let F=0;F<Pa;F++){const I=Z*Pa+F,re=ia(Vr+F*$n,O),q=Dr(re,U);i.position.set(xe+q,1.12,re),i.rotation.set(0,0,0),i.scale.setScalar(A),i.updateMatrix(),_.setMatrixAt(I,i.matrix)}}_.instanceMatrix.needsUpdate=!0}const w=v.current,P=b.current,k=g.current;let z=999,$=999;for(let Z=0;Z<2;Z++){const ae=Z===0,xe=ae?9.15:-9.15,F=ae?8.45:-8.45,I=ae?.09:-.09,re=ae?0:Uo*.5;for(let q=0;q<Go;q++){const oe=Z*Go+q,Re=ia(Vr+q*Uo+re,O),le=Dr(Re,U);ae&&Math.abs(Re)<Math.abs(z)&&(z=Re),!ae&&Math.abs(Re)<Math.abs($)&&($=Re),w&&K&&(i.position.set(xe+le,3.15,Re),i.rotation.set(0,0,I),i.scale.setScalar(A),i.updateMatrix(),w.setMatrixAt(oe,i.matrix)),P&&K&&(i.position.set(F+le,6.22,Re),i.rotation.set(0,0,ae?.25:-.25),i.scale.setScalar(A),i.updateMatrix(),P.setMatrixAt(oe,i.matrix)),k&&(i.position.set(F+le,6.18,Re),i.quaternion.copy(r.quaternion),i.scale.setScalar(A),i.updateMatrix(),k.setMatrixAt(oe,i.matrix))}}if(w&&K&&(w.instanceMatrix.needsUpdate=!0),P&&K&&(P.instanceMatrix.needsUpdate=!0),k&&(k.instanceMatrix.needsUpdate=!0),y.current){y.current.position.set(5.4+Dr(z,U),4.6,z);const Z=Math.exp(-z*z*.018);y.current.intensity=A*(1.8+4.4*Z)}if(L.current){L.current.position.set(-5.4+Dr($,U),4.4,$);const Z=Math.exp(-$*$*.018);L.current.intensity=A*(1.6+4*Z)}const ne=p.current;if(ne){const Z=R.sprayGeo.getAttribute("aSprayAlpha"),ae=!e&&j>.15&&A>.15;if(ne.visible=ae,ae){for(let xe=0;xe<na;xe++){const F=xe%2===0?1:-1,I=Qr(xe*7.1+1.3),re=Qr(xe*13.9+5.7),q=((O*.22+I*1)%1+1)%1,oe=Q-1.48-q*6.8,Re=D+F*(.82+q*.55+(re-.5)*.28),le=.06+Math.pow(q,.72)*(.48+re*.36),X=.34+q*1.15,pe=V.smoothstep(q,0,.14)*Math.pow(1-q,1.8)*.105*A*Math.min(1,j);Z.setX(xe,pe),i.position.set(Re,le,oe),i.quaternion.copy(r.quaternion),i.scale.set(X,X*.72,1),i.updateMatrix(),ne.setMatrixAt(xe,i.matrix)}Z.needsUpdate=!0,ne.instanceMatrix.needsUpdate=!0}}const ie=h.current;if(ie){const Z=R.streakGeo.getAttribute("aStreakAlpha"),ae=!e&&j>.25&&A>.18;if(ie.visible=ae,ae){const F=.45+.55*Math.min(1.4,j);for(let I=0;I<sa;I++){const re=Qr(I*11.3+2.7),q=Qr(I*19.7+6.1),oe=Qr(I*29.3+4.3),le=((re*38-O*1.85)%38+38)%38-16,pe=(I%2===0?1:-1)*(2.15+q*5.8)+Dr(le,U),ye=.22+oe*3.1,Ce=(.95+q*2.15)*F,ge=.01+oe*.012,Oe=V.smoothstep(le,-16,-9)*(1-V.smoothstep(le,14,22))*(.14+.22*re)*A*Math.min(1,j);Z.setX(I,Oe),i.position.set(pe,ye,le),i.rotation.set(0,Math.PI*.5,0),i.scale.set(Ce,ge,1),i.updateMatrix(),ie.setMatrixAt(I,i.matrix)}Z.needsUpdate=!0,ie.instanceMatrix.needsUpdate=!0}}}),l.jsxs(l.Fragment,{children:[l.jsx("pointLight",{ref:y,color:"#ff9c42",intensity:0,distance:21,decay:2,position:[5.4,4.6,8]}),l.jsx("pointLight",{ref:L,color:"#cbe6ff",intensity:0,distance:21,decay:2,position:[-5.4,4.4,-2]}),l.jsxs("group",{ref:n,name:"midnight-race-track",visible:!1,children:[l.jsx("mesh",{geometry:R.skyGeo,material:R.skyMat,renderOrder:-2,frustumCulled:!1}),l.jsx("mesh",{position:[0,-.009,24],geometry:R.roadGeo,material:R.roadMat,receiveShadow:!0}),l.jsx("instancedMesh",{ref:c,args:[R.kGeo,R.kMat,xn],frustumCulled:!1}),l.jsx("instancedMesh",{ref:d,args:[R.railGeo,R.railMat,bi],frustumCulled:!1}),l.jsx("instancedMesh",{ref:u,args:[R.pGeo,R.pMat,Mi],frustumCulled:!1}),l.jsx("instancedMesh",{ref:v,args:[R.lpGeo,R.lpMat,Co],frustumCulled:!1}),l.jsx("instancedMesh",{ref:b,args:[R.lhGeo,R.lhMat,Co],frustumCulled:!1}),l.jsx("instancedMesh",{ref:g,args:[R.lHaloGeo,R.lHaloMat,Co],frustumCulled:!1,renderOrder:5}),l.jsx("instancedMesh",{ref:p,args:[R.sprayGeo,R.sprayMat,na],visible:!1,frustumCulled:!1,renderOrder:6}),l.jsx("instancedMesh",{ref:h,args:[R.streakGeo,R.streakMat,sa],visible:!1,frustumCulled:!1,renderOrder:7})]})]})}const ko=340,jr=64;function Sr(e){const r=Math.sin(e*127.1+311.7)*43758.5453123;return r-Math.floor(r)}const cr=[{pts:[[.72,.52,1.72],[1.04,.78,1.38],[1.24,.94,.78],[1.36,.8,.08],[1.44,.44,-.58]],radius:.036,startT:.02,endT:.56,freq:5.5,seed:1.1},{pts:[[.42,.34,2.02],[.86,.56,1.76],[1.16,.68,1.12],[1.34,.5,.36]],radius:.028,startT:0,endT:.48,freq:6.2,seed:2.3},{pts:[[.18,.68,1.48],[.1,.98,.92],[-.08,1.34,.22],[-.24,1.46,-.58],[-.36,1.24,-1.35]],radius:.032,startT:.08,endT:.66,freq:4.8,seed:3.7},{pts:[[-.56,.56,1.66],[-.98,.84,1.22],[-1.24,.96,.52],[-1.38,.74,-.28]],radius:.032,startT:.06,endT:.58,freq:5.1,seed:4.9},{pts:[[.92,.42,.92],[1.32,.54,.42],[1.54,.48,-.26],[1.62,.22,-.96]],radius:.03,startT:.14,endT:.68,freq:6.8,seed:6.1},{pts:[[.88,.78,.54],[1.18,1.06,-.08],[1.34,1.12,-.82],[1.46,.84,-1.56]],radius:.034,startT:.18,endT:.74,freq:5.4,seed:7.4},{pts:[[.96,.76,-.78],[1.34,1.04,-1.26],[1.56,1.08,-1.82],[1.72,.72,-2.38]],radius:.038,startT:.3,endT:.86,freq:5.9,seed:8.8},{pts:[[.84,1.24,-1.84],[1.14,1.44,-2.26],[1.36,1.38,-2.76],[1.52,1.04,-3.22]],radius:.026,startT:.42,endT:.94,freq:7.1,seed:10.2},{pts:[[-.94,.78,-.68],[-1.32,1.08,-1.22],[-1.54,1.06,-1.84],[-1.68,.68,-2.42]],radius:.03,startT:.32,endT:.88,freq:5.6,seed:11.7},{pts:[[.24,1.28,-.28],[.36,1.54,-.96],[.44,1.58,-1.66],[.54,1.34,-2.36]],radius:.025,startT:.24,endT:.82,freq:6.4,seed:13.3}];function Ri(e){const r=new La(e.pts.map(([v,b,g])=>new ke(v,b,g))),t=44,a=10,o=new In(r,t,e.radius,a,!1),n=o.attributes.position,c=o.attributes.uv,d=new ke,u=new ke;for(let v=0;v<n.count;v++){const b=c.getX(v),g=c.getY(v);r.getPointAt(V.clamp(b,0,1),d);const p=Math.sin(Math.pow(b,.72)*Math.PI),h=.76+.34*Math.sin(b*e.freq*Math.PI+e.seed)*Math.sin(b*Math.PI),y=.84+.28*Math.cos(g*Math.PI*2+b*6),L=Math.max(.06,p*h*y);u.set(n.getX(v)-d.x,n.getY(v)-d.y,n.getZ(v)-d.z),u.multiplyScalar(L),n.setXYZ(v,d.x+u.x,d.y+u.y,d.z+u.z)}return o.computeVertexNormals(),o}function Ai({cover:e,reducedMotion:r}){const{camera:t}=It(),a=f.useRef(null),o=f.useRef(null),n=f.useRef(null),c=f.useRef(null),d=f.useRef([]),u=f.useMemo(()=>{const L=cr.map(B=>Ri(B)),R=cr.map(B=>new Je({transparent:!0,depthWrite:!0,side:gr,uniforms:{uHead:{value:0},uTail:{value:0},uAlpha:{value:0},uColor:{value:new Ge("#c2c1b9")},uHighlight:{value:new Ge("#e4e3db")},uSeed:{value:B.seed}},vertexShader:`
            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;
            void main() {
              vUv = uv;
              vec4 wp = modelMatrix * vec4(position, 1.0);
              vWorldPos = wp.xyz;
              vWorldNormal = normalize(mat3(modelMatrix) * normal);
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `,fragmentShader:`
            uniform float uHead;
            uniform float uTail;
            uniform float uAlpha;
            uniform vec3 uColor;
            uniform vec3 uHighlight;
            uniform float uSeed;
            varying vec2 vUv;
            varying vec3 vWorldNormal;
            varying vec3 vWorldPos;

            void main() {
              if (uAlpha < 0.01) discard;
              // Organic travelling fluid packet along the ribbon curve (head whips out, tail detaches!)
              float ripple = sin(vUv.x * 22.0 + uSeed) * 0.025 + cos(vUv.y * 12.5 + vUv.x * 9.0) * 0.018;
              float u = vUv.x + ripple;
              float inHead = 1.0 - smoothstep(uHead - 0.06, uHead + 0.015, u);
              float inTail = smoothstep(uTail - 0.02, uTail + 0.09, u);
              float streamMask = inHead * inTail;
              if (streamMask < 0.04) discard;

              // Glossy dark-studio automotive liquid lacquer shading (deep rich core + sharp white-silver studio specular!)
              vec3 N = normalize(vWorldNormal);
              if (!gl_FrontFacing) N = -N;
              vec3 V = normalize(cameraPosition - vWorldPos);
              vec3 Lkey = normalize(vec3(0.22, 0.94, 0.28));
              vec3 Lrim = normalize(vec3(-0.62, 0.42, -0.66));

              float ndv = clamp(dot(N, V), 0.0, 1.0);
              float fresnel = 0.04 + 0.96 * pow(max(0.0, 1.0 - ndv), 3.6);
              float diffKey = clamp(dot(N, Lkey) * 0.58 + 0.42, 0.0, 1.0);

              float specTight = pow(max(0.0, dot(N, normalize(Lkey + V))), 110.0);
              float specBroad = pow(max(0.0, dot(N, normalize(Lkey + V))), 24.0);
              float specRim = pow(max(0.0, dot(N, normalize(Lrim + V))), 38.0);

              // Deep rich lacquer pigment in center, metallic flop along lit facets, sharp studio chrome glints!
              vec3 deepCore = uColor * 0.28;
              vec3 litBody = mix(uColor * 0.95, uHighlight * 1.08, smoothstep(0.35, 0.95, ndv) * diffKey);
              vec3 col = mix(deepCore, litBody, 0.25 + 0.75 * diffKey);
              col += uHighlight * (specBroad * 0.52 + fresnel * 0.42);
              col += vec3(1.0, 0.99, 0.97) * (specTight * 2.6 + specRim * 0.72 + fresnel * 0.48);

              float alpha = smoothstep(0.04, 0.32, streamMask) * uAlpha;
              gl_FragColor = vec4(col, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `})),i=new Dn(1,8,6),E=new Float32Array(ko);i.setAttribute("aDropAlpha",new ir(E,1));const G=new Je({transparent:!0,depthWrite:!0,uniforms:{uColor:{value:new Ge("#c2c1b9")},uHighlight:{value:new Ge("#e4e3db")}},vertexShader:`
        attribute float aDropAlpha;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying float vAlpha;
        void main() {
          vAlpha = aDropAlpha;
          mat4 instM = modelMatrix * instanceMatrix;
          vec4 wp = instM * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vWorldNormal = normalize(mat3(instM) * normal);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform vec3 uHighlight;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying float vAlpha;
        void main() {
          if (vAlpha < 0.01) discard;
          vec3 N = normalize(vWorldNormal);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 Lkey = normalize(vec3(0.24, 0.94, 0.26));

          float ndv = clamp(dot(N, V), 0.0, 1.0);
          float fresnel = 0.05 + 0.95 * pow(max(0.0, 1.0 - ndv), 3.4);
          float diff = clamp(dot(N, Lkey) * 0.62 + 0.38, 0.0, 1.0);
          float spec = pow(max(0.0, dot(N, normalize(Lkey + V))), 92.0);

          // Rich deep saturated lacquer droplet with sharp crisp studio highlight (ZERO pastel washout!)
          vec3 body = mix(uColor * 0.34, uHighlight * 1.02, diff * (0.35 + 0.65 * ndv));
          vec3 col = body + vec3(1.0, 0.99, 0.97) * (spec * 2.4 + fresnel * 0.55) + uHighlight * fresnel * 0.35;
          gl_FragColor = vec4(col, vAlpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),T=cr.map(B=>new La(B.pts.map(([H,M,_])=>new ke(H,M,_)))),J=new ke,A=new ke,Y=[];for(let B=0;B<ko;B++){const H=B%cr.length,M=cr[H],_=T[H],w=Sr(B*5.3+1.1),P=Sr(B*11.7+4.7),k=Sr(B*17.3+9.3),z=Sr(B*23.9+2.5),$=.14+w*.84;_.getPointAt($,J),_.getTangentAt($,A).normalize();const ne=.04+P*.11,ie=Math.sign(J.x)||1,Z=.95+k*2.35,ae=z<.68;Y.push({sx:J.x+(P-.5)*ne,sy:J.y+(k-.5)*ne,sz:J.z+(z-.5)*ne,vx:A.x*Z+ie*(.45+P*1.15)+(w-.5)*.65,vy:A.y*Z+.55+k*1.45,vz:A.z*Z-.35+(z-.5)*.55,radius:ae?.0032+k*.0042:.0068+k*.0048,spawnT:V.lerp(M.startT,M.endT-.14,$*.85),lifeT:.26+z*.32})}const O=new Dt(1,1),j=new Float32Array(jr),U=new Float32Array(jr);for(let B=0;B<jr;B++)U[B]=Sr(B*19.3+5.7)*40;O.setAttribute("aMistAlpha",new ir(j,1)),O.setAttribute("aMistSeed",new ir(U,1));const C=new Je({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new Ge("#c2c1b9")},uHighlight:{value:new Ge("#e4e3db")}},vertexShader:`
        attribute float aMistAlpha;
        attribute float aMistSeed;
        varying vec2 vUv;
        varying float vAlpha;
        varying float vSeed;
        void main() {
          vUv = uv;
          vAlpha = aMistAlpha;
          vSeed = aMistSeed;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        uniform vec3 uHighlight;
        varying vec2 vUv;
        varying float vAlpha;
        varying float vSeed;

        float h21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
            mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.54;
          for (int i = 0; i < 3; i++) {
            v += a * vnoise(p);
            p = p * 2.1 + vec2(7.3, 11.9);
            a *= 0.48;
          }
          return v;
        }

        void main() {
          if (vAlpha < 0.004) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r2 = dot(p, p);
          if (r2 > 1.0) discard;

          float cloud = fbm(p * 2.4 + vec2(vSeed, vSeed * 0.6));
          float radial = pow(max(0.0, 1.0 - r2), 1.95);
          float alpha = radial * smoothstep(0.20, 0.88, cloud) * vAlpha;
          if (alpha < 0.004) discard;

          float topCatch = clamp(0.5 + 0.5 * p.y, 0.0, 1.0);
          vec3 col = mix(uColor * 0.48, uHighlight * 0.96, topCatch * 0.68 + cloud * 0.32);
          gl_FragColor = vec4(col, alpha);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `}),D=[];for(let B=0;B<jr;B++){const H=B%cr.length,M=cr[H],_=T[H],w=Sr(B*7.1+3.1),P=Sr(B*13.7+5.9),k=Sr(B*21.3+2.3),z=.2+w*.72;_.getPointAt(z,J);const $=Math.sign(J.x)||1;D.push({sx:J.x,sy:Math.max(.18,J.y),sz:J.z,vx:$*(.65+P*.95),vy:.25+k*.55,vz:-.45-w*.55,baseScale:.24+P*.24,growScale:.52+k*.62,spawnT:V.lerp(M.startT,M.endT-.16,z*.8),lifeT:.3+w*.3,rot0:P*Math.PI*2,rotSpeed:(k-.5)*2,seed:w*37})}const Q=new Dt(14.5,14.5);Q.rotateX(-Math.PI/2);const K=new Je({transparent:!0,depthWrite:!1,blending:Pt,uniforms:{uProgress:{value:1},uColor:{value:new Ge("#c2c1b9")},uHighlight:{value:new Ge("#e4e3db")}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uProgress;
        uniform vec3 uColor;
        uniform vec3 uHighlight;
        varying vec2 vUv;

        float h21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x),
            mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          if (uProgress <= 0.002 || uProgress >= 0.995) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;

          float ang = atan(p.y, p.x);
          float lobes =
            (vnoise(vec2(ang * 4.5 + 1.2, r * 5.0 - uProgress * 2.2)) - 0.5) * 0.14 +
            (vnoise(vec2(ang * 11.0 - 3.4, r * 9.0)) - 0.5) * 0.06;

          float waveR = 0.16 + 0.78 * (1.0 - exp(-uProgress * 3.1));
          float rPert = r + lobes;
          float dr1 = (rPert - waveR) / (0.042 + 0.058 * uProgress);
          float mainCrest = exp(-(dr1 * dr1));

          float waveR2 = max(0.08, waveR - 0.14);
          float dr2 = (rPert - waveR2) / (0.032 + 0.044 * uProgress);
          float subCrest = exp(-(dr2 * dr2)) * 0.52;

          float streaks = smoothstep(0.45, 0.92, vnoise(vec2(ang * 20.0, r * 14.0 - uProgress * 4.2)));
          float env = smoothstep(0.0, 0.07, uProgress) * pow(max(0.0, 1.0 - uProgress), 1.45);
          float mask = (mainCrest * (0.68 + 0.52 * streaks) + subCrest) * env * (1.0 - smoothstep(0.82, 1.0, r));
          if (mask < 0.004) discard;

          vec3 col = mix(uColor * 0.85, uHighlight * 1.4, mainCrest * 0.85) + vec3(0.32) * mainCrest * streaks;
          gl_FragColor = vec4(col * mask * 0.46, mask * 0.46);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `});return{ribbonGeos:L,ribbonMats:R,dropGeo:i,dropMat:G,mistGeo:O,mistMat:C,ringGeo:Q,ringMat:K,droplets:Y,mists:D}},[]);f.useEffect(()=>{o.current&&(o.current.userData.ignoreHoverRaycast=!0),n.current&&(n.current.userData.ignoreHoverRaycast=!0),c.current&&(c.current.userData.ignoreHoverRaycast=!0);for(const L of d.current)L&&(L.userData.ignoreHoverRaycast=!0);return()=>{u.ribbonGeos.forEach(L=>L.dispose()),u.ribbonMats.forEach(L=>L.dispose()),u.dropGeo.dispose(),u.dropMat.dispose(),u.mistGeo.dispose(),u.mistMat.dispose(),u.ringGeo.dispose(),u.ringMat.dispose()}},[u]);const v=f.useMemo(()=>new kr,[]),b=f.useMemo(()=>new ke(0,1,0),[]),g=f.useMemo(()=>new ke,[]),p=f.useMemo(()=>new Nr,[]),h=f.useMemo(()=>new Nr,[]),y=f.useMemo(()=>new ke(0,0,1),[]);return bt(()=>{const L=a.current;if(!L)return;const R=We.progress,i=e&&!r&&We.active&&R>.001&&R<.995&&S.cabinFocus<.15;if(L.visible=i,!i)return;L.position.copy(jt.position);const E=We.color,G=We.highlightColor;u.dropMat.uniforms.uColor.value.copy(E),u.dropMat.uniforms.uHighlight.value.copy(G),u.mistMat.uniforms.uColor.value.copy(E),u.mistMat.uniforms.uHighlight.value.copy(G),u.ringMat.uniforms.uProgress.value=R,u.ringMat.uniforms.uColor.value.copy(E),u.ringMat.uniforms.uHighlight.value.copy(G);const T=We.direction;for(let O=0;O<cr.length;O++){const j=cr[O],U=d.current[O],C=u.ribbonMats[O];if(!U)continue;const D=(R-j.startT)/Math.max(.01,j.endT-j.startT);if(D<=.001||D>=1){U.visible=!1;continue}U.visible=!0,U.scale.set(T,1,1);const Q=Math.min(1.06,Math.pow(D,.56)*1.48),K=Math.max(0,(D-.24)*1.38),B=V.smoothstep(D,0,.1)*(1-V.smoothstep(D,.72,1));C.uniforms.uHead.value=Q,C.uniforms.uTail.value=K,C.uniforms.uAlpha.value=B,C.uniforms.uColor.value.copy(E),C.uniforms.uHighlight.value.copy(G)}const J=8.6,A=o.current;if(A){const O=u.dropGeo.getAttribute("aDropAlpha");for(let j=0;j<ko;j++){const U=u.droplets[j],C=(R-U.spawnT)/U.lifeT;if(C<=0||C>=1){O.setX(j,0),v.position.set(0,-10,0),v.scale.setScalar(1e-4),v.updateMatrix(),A.setMatrixAt(j,v.matrix);continue}const D=C*.68,Q=Math.exp(-D*1.35),K=(1-Q)/1.35,B=U.sx*T+U.vx*T*K,H=U.sy+U.vy*D-.5*J*D*D,M=U.sz+U.vz*K,_=V.smoothstep(C,0,.06)*(1-V.smoothstep(C,.65,1));if(O.setX(j,_),H<=.012){v.position.set(B,.009,M),v.rotation.set(0,0,0);const w=U.radius*(1.85+C*.7);v.scale.set(w,U.radius*.24,w)}else{const w=U.vx*T*Q,P=U.vy-J*D,k=U.vz*Q,z=Math.hypot(w,P,k);v.position.set(B,H,M),z>.05?(g.set(w/z,P/z,k/z),p.setFromUnitVectors(b,g),v.quaternion.copy(p)):v.rotation.set(0,0,0);const $=Math.min(2.35,1+z*.28),ne=U.radius*(1.1-C*.32);v.scale.set(ne,ne*$,ne)}v.updateMatrix(),A.setMatrixAt(j,v.matrix)}O.needsUpdate=!0,A.instanceMatrix.needsUpdate=!0}const Y=n.current;if(Y){const O=u.mistGeo.getAttribute("aMistAlpha");for(let j=0;j<jr;j++){const U=u.mists[j],C=(R-U.spawnT)/U.lifeT;if(C<=0||C>=1){O.setX(j,0),v.position.set(0,-10,0),v.scale.setScalar(1e-4),v.updateMatrix(),Y.setMatrixAt(j,v.matrix);continue}const D=C*.62,Q=(1-Math.exp(-D*2.5))/2.5,K=U.sx*T+U.vx*T*Q,B=Math.max(.08,U.sy+U.vy*Q),H=U.sz+U.vz*Q,M=U.baseScale+U.growScale*Math.pow(C,.56),_=V.smoothstep(C,0,.14)*Math.pow(1-C,1.75)*.22;O.setX(j,_),v.position.set(K,B,H),h.setFromAxisAngle(y,U.rot0+U.rotSpeed*D),v.quaternion.copy(t.quaternion).multiply(h),v.scale.set(M,M,1),v.updateMatrix(),Y.setMatrixAt(j,v.matrix)}O.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0}}),l.jsxs("group",{ref:a,name:"paint-liquid-splash-fx",visible:!1,children:[cr.map((L,R)=>l.jsx("mesh",{ref:i=>{d.current[R]=i},geometry:u.ribbonGeos[R],material:u.ribbonMats[R],visible:!1,frustumCulled:!1,renderOrder:7},`ribbon-${R}`)),l.jsx("instancedMesh",{ref:o,args:[u.dropGeo,u.dropMat,ko],frustumCulled:!1,renderOrder:8}),l.jsx("instancedMesh",{ref:n,args:[u.mistGeo,u.mistMat,jr],frustumCulled:!1,renderOrder:6}),l.jsx("mesh",{ref:c,geometry:u.ringGeo,material:u.ringMat,position:[0,.011,0],renderOrder:4})]})}const bn=[-.55,-.18,.18,.55],Mn={none:[.48,.76,1.12],body:[.58,.76,.62],"wheel-front-l":[.84,.34,1.17],"wheel-front-r":[-.84,.34,1.17],"wheel-rear-l":[.84,.34,-1.28],"wheel-rear-r":[-.84,.34,-1.28],hood:[.02,.78,1.48],"door-l":[.86,.66,.04],"door-r":[-.86,.66,.04],"drs-engine":[.04,1.18,-2.02],"optics-front":[.68,.64,1.72]};function Ci(e){const r=e.name||"",t=new Set;let a=e;for(;a;)a.name&&t.add(a.name),a=a.parent;return t.has("Wheel_Node_FR")?"wheel-front-l":t.has("Wheel_Node_FL")?"wheel-front-r":r.startsWith("Wheel_RL_")?"wheel-rear-l":r.startsWith("Wheel_RR_")?"wheel-rear-r":t.has("Node_Hood")?"hood":t.has("Node_Door_L")?"door-l":t.has("Node_Door_R")?"door-r":t.has("Node_Wind_DRS")||t.has("Aero_Engine_Fans_Carbon")||t.has("Node_Light_Rear")||t.has("Exterior_ExhaustTips_Dynamic")||r.startsWith("Aero_Wing_Upper_")||r.startsWith("Exterior_Badges_Wing_")?"drs-engine":t.has("Node_Light_Front")?"optics-front":"none"}function ki(e,r,t,a){const o=r.get(e)??"none";if(o!=="none")return o;const{x:n,y:c,z:d}=t,u=Math.abs(n),v=e.name||"";if(d>1.46&&u>.44&&c>.32&&c<.88)return"optics-front";const b=v.includes("Underbody")||v.includes("Suspension")||v.includes("Powertrain")||v.includes("LowerAero");if(u>.42&&c<.68){const g=Math.hypot(d-1.168,c-.315),p=Math.hypot(d+1.287,c-.31);if(g<(b?.42:.36))return n>=0?"wheel-front-l":"wheel-front-r";if(p<(b?.42:.36))return n>=0?"wheel-rear-l":"wheel-rear-r"}return u<.68&&d>.72&&d<2.12&&c>.46?"hood":d<-1.52&&(c>.62||u<.42)?"drs-engine":v.includes("Interior")||v.includes("Seats")||v.includes("Windows_Cabin")||v.includes("SteeringWheel")?a==="door-l"||a==="door-r"?a:n>=0?"door-l":"door-r":d>-.78&&d<.66&&u>.64&&c>.22&&c<1.08?n>=0?"door-l":"door-r":"body"}function Pi(e){switch(e){case"wheel-front-l":case"wheel-rear-l":return{kind:"car-wheel",pan:.24};case"wheel-front-r":case"wheel-rear-r":return{kind:"car-wheel",pan:-.24};case"hood":return{kind:"car-hood",pan:-.06};case"door-l":return{kind:"car-door",pan:.26};case"door-r":return{kind:"car-door",pan:-.26};case"drs-engine":return{kind:"car-drs",pan:.32};case"optics-front":return{kind:"car-optics",pan:-.18};default:return{kind:"car-enter",pan:0}}}function Ei({cover:e,vehicleReady:r,pointerRef:t,reducedMotion:a}){const{camera:o,gl:n}=It(),c=f.useMemo(()=>Xs(),[]),d=f.useMemo(()=>new ms,[]),u=f.useMemo(()=>new Ct,[]),v=f.useMemo(()=>new yr,[]),b=f.useMemo(()=>new yr,[]),g=f.useMemo(()=>new yr,[]),p=f.useMemo(()=>new ke,[]),h=f.useMemo(()=>new ke,[]),y=f.useMemo(()=>[],[]),L=f.useRef([]),R=f.useRef(new Map),i=f.useRef(null),E=f.useRef({x:99,y:99,elapsed:0}),G=f.useRef(!1),T=f.useRef("none"),J=f.useRef(-1),A=f.useRef("");return f.useEffect(()=>()=>{Vs(),n.domElement.style.cursor==="pointer"&&(n.domElement.style.cursor="")},[n]),bt((Y,O)=>{const j=Math.min(O,.05),U=e&&r&&wr.current<.032;if(c&&U){if(ee.qaOverrideActive=!0,ee.qaAmount=c.amount,c.mode==="car"){ee.target="car",ee.carHovered=!0,ee.carEnergy=c.amount,ee.carZone=c.carZone,ee.carSweepProgress=1.5;const[_,w,P]=Mn[c.carZone]??Mn.body;ee.carHitWorld.set(_,w,P),ee.carHitRaw.set(_,w,P),ee.carHitAngle=Math.atan2(_,P);for(let k=0;k<Gt.length;k++){const z=Gt[k];ee.carZoneEnergy[z]=c.carZone===z?c.amount:0}ee.carOpticsEnergy=c.carZone==="optics-front"?c.amount:0,ee.hoveredStoneIndex=-1;for(let k=0;k<4;k++)ee.qaStoneMask[k]=!1,ee.stoneEnergy[k]=0}else{ee.target="stone",ee.carHovered=!1,ee.carEnergy=0,ee.carZone="none",ee.carOpticsEnergy=0,ee.carSweepProgress=1.5;for(let k=0;k<Gt.length;k++)ee.carZoneEnergy[Gt[k]]=0;const _=c.stoneIndices[0]??-1;ee.hoveredStoneIndex=_;const w=[[-.36,1.16],[.24,1.38],[.18,1.58],[.36,1.32]],P=new URLSearchParams(window.location.search).has("hx");for(let k=0;k<4;k++){const z=c.stoneIndices.includes(k);ee.qaStoneMask[k]=z,ee.stoneEnergy[k]=z?c.amount:0;const[$,ne]=w[k],ie=P?c.cursorLocalX:$,Z=P?c.cursorLocalY:ne;ee.stoneHitLocal[k].set(ie,Z,.22),ee.stoneCursorLocal[k].set(ie,Z,.22)}if(_!==-1){const k=Ut.stoneMeshes[_];k&&(h.copy(ee.stoneCursorLocal[_]),k.localToWorld(h),ee.stoneHitWorld.copy(h))}}return}if(ee.qaOverrideActive=!1,Ut.carRoot!==i.current){i.current=Ut.carRoot,L.current=[];const _=new Map;Ut.carRoot&&Ut.carRoot.traverse(w=>{w instanceof Xt&&w.visible&&!w.userData?.ignoreHoverRaycast&&(L.current.push(w),_.set(w,Ci(w)))}),R.current=_}let C=!1,D="none",Q=-1;if(U&&!a&&ee.pointerInside&&!ee.overUI&&!ee.isDragging){const _=t.current.x,w=t.current.y,P=Y.clock.elapsedTime;if(Math.abs(_-E.current.x)>.0012||Math.abs(w-E.current.y)>.0012||P-E.current.elapsed>.05){E.current.x=_,E.current.y=w,E.current.elapsed=P,u.set(_,w),d.setFromCamera(u,o);const $=Ut.carRoot;if($&&L.current.length>0&&(v.setFromObject($),v.expandByScalar(.08),d.ray.intersectsBox(v))){if(y.length=0,d.intersectObjects(L.current,!1,y),y.length>0){C=!0;const ne=y[0];ee.carHitRaw.copy(ne.point),ee.carHitAngle=Math.atan2(ne.point.x,ne.point.z),p.copy(ne.point),$.worldToLocal(p),D=ki(ne.object,R.current,p,T.current)}else if(T.current==="wheel-front-l"||T.current==="wheel-front-r"||T.current==="wheel-rear-l"||T.current==="wheel-rear-r"){const ne=T.current==="wheel-front-l"||T.current==="wheel-front-r",ie=T.current==="wheel-front-l"||T.current==="wheel-rear-l",Z=ie?1:-1,ae=ne?1.168:-1.287;b.min.set(ie?.56:-1.28,.02,ae-.36),b.max.set(ie?1.28:-.56,.7,ae+.36),b.applyMatrix4($.matrixWorld),d.ray.intersectsBox(b)&&(C=!0,D=T.current,ee.carHitRaw.set(Z*.88,.34,ae),ee.carHitAngle=Math.atan2(Z*.88,ae))}}if(!C){const ne=Ut.stoneMeshes;let ie=1/0,Z=-1,ae=null;for(let xe=0;xe<4;xe++){const F=ne[xe];!F||!F.visible||!ee.stoneLanded[xe]||(F.geometry.boundingBox||F.geometry.computeBoundingBox(),!(F.geometry.boundingBox&&(g.copy(F.geometry.boundingBox).applyMatrix4(F.matrixWorld),g.expandByScalar(.06),!d.ray.intersectsBox(g)))&&(y.length=0,d.intersectObject(F,!1,y),y.length>0&&y[0].distance<ie&&(ie=y[0].distance,Z=xe,ae=y[0].point)))}if(Z!==-1&&ae){Q=Z;const xe=ne[Z];p.copy(ae),xe.worldToLocal(p),ee.stoneHitLocal[Z].copy(p),ee.stoneEnergy[Z]<.05&&ee.stoneCursorLocal[Z].copy(p),ee.stoneHitWorld.lerp(ae,.35)}}}else C=ee.carHovered,D=ee.carZone,Q=ee.hoveredStoneIndex}if(ee.carHovered=C,ee.carZone=C?D:"none",ee.hoveredStoneIndex=Q,ee.target=C?"car":Q!==-1?"stone":"none",C&&!G.current&&(ee.carSweepProgress=0,ee.carHitWorld.copy(ee.carHitRaw)),D!==T.current)if(C&&D!=="none"){const _=Pi(D);(D!=="body"||!G.current)&&bo(_.kind,_.pan)}else!C&&G.current&&bo("car-settle",0);G.current=C,T.current=C?D:"none",Q!==-1&&J.current!==Q?bo("stone-crack",bn[Q]??0):Q===-1&&J.current!==-1&&bo("stone-settle",bn[J.current]??0),J.current=Q;const B=C?1:0,H=C?4.8:3.2;ee.carEnergy=V.damp(ee.carEnergy,B,H,j),ee.carSweepProgress<1.35&&(ee.carSweepProgress+=j*1.32),ee.carHitWorld.lerp(ee.carHitRaw,1-Math.exp(-j*11));for(let _=0;_<Gt.length;_++){const w=Gt[_],P=C&&D===w&&U&&!a,k=P?1:0,z=P?6.2:4.2,$=V.damp(ee.carZoneEnergy[w],k,z,j);ee.carZoneEnergy[w]=$<5e-4&&!P?0:$}ee.carOpticsEnergy=ee.carZoneEnergy["optics-front"];for(let _=0;_<4;_++){ee.qaStoneMask[_]=!1;const w=Q===_&&U&&!a,P=w?1:0,k=w?5.6:4.2;ee.stoneEnergy[_]=V.damp(ee.stoneEnergy[_],P,k,j),w&&ee.stoneCursorLocal[_].lerp(ee.stoneHitLocal[_],1-Math.exp(-j*20))}const M=!U||ee.isDragging?"":Q!==-1||C?"pointer":"";M!==A.current&&(A.current=M,n.domElement.style.cursor=M)}),null}const Ti=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  uniform vec3 uAccent;
  uniform float uRingY;
  uniform float uIgnition;
  uniform vec3 uShockOrigin;
  uniform float uShockEnergy;
  uniform float uWindPhase;
  uniform float uWindStrength;

  attribute float aScale;
  attribute float aPhase;

  varying vec3 vLightColor;
  varying float vSoftness;

  // Henyey-Greenstein scattering phase function (realistic forward-scattering dust glints!)
  float hgPhase(float cosTheta, float g) {
    float g2 = g * g;
    float denom = max(0.08, 1.0 + g2 - 2.0 * g * cosTheta);
    return (1.0 - g2) / (4.0 * 3.14159265 * pow(denom, 1.5));
  }

  void main() {
    vec3 pos = position;

    // Organic slow thermal convection drift inside the climate-controlled dark studio
    float t = uTime;
    pos.x += sin(t * 0.19 + aPhase) * 0.22 + cos(t * 0.11 + aPhase * 1.7) * 0.10 + uPointer.x * 0.08 * aScale;
    pos.y += sin(t * 0.14 + aPhase * 1.31) * 0.13 + mod(t * 0.018 * (0.6 + 0.5 * aScale) + aPhase, 2.55) * 0.06;
    pos.z += cos(t * 0.16 + aPhase * 0.83) * 0.20 + sin(t * 0.09 + aPhase * 2.1) * 0.08;

    // High-speed Midnight Wind-Tunnel laminar airflow streaming particles smoothly backward (-Z)!
    if (uWindStrength > 0.005) {
      float zFlow = mod(pos.z - uWindPhase * (1.4 + 0.9 * aScale) + 6.0, 12.0) - 6.0;
      pos.z = mix(pos.z, zFlow, smoothstep(0.0, 0.35, uWindStrength));
      pos.y += sin(pos.z * 0.6 + aPhase) * 0.06 * uWindStrength;
    }

    // Acoustic pressure shockwave displacement from heavy falling basalt monoliths!
    if (uShockEnergy > 0.005) {
      vec3 fromHit = pos - uShockOrigin;
      float dHit = max(0.35, length(fromHit));
      float wavePush = uShockEnergy * exp(-dHit * 0.34);
      pos += (fromHit / dHit) * wavePush * 0.38;
      pos.y += wavePush * 0.22 * aScale;
    }

    vec4 worldPos4 = modelMatrix * vec4(pos, 1.0);
    vec3 wp = worldPos4.xyz;
    vec4 mvPosition = viewMatrix * worldPos4;
    float viewDist = max(0.8, -mvPosition.z);

    // Direction from camera to mote for physical forward scattering
    vec3 viewDir = normalize(wp - cameraPosition);

    // =========================================================================
    // 1. OVERHEAD ARCHITECTURAL RECESSED CEILING RING LIGHT SCATTERING
    //    Closest point on 3D circular cove ring (center = (0.20, uRingY, -1.80), r = 3.60)
    // =========================================================================
    vec2 ringCenterXZ = vec2(0.20, -1.80);
    vec2 toMoteXZ = wp.xz - ringCenterXZ;
    float rDistXZ = max(0.001, length(toMoteXZ));
    vec2 closestRingXZ = ringCenterXZ + (toMoteXZ / rDistXZ) * 3.60;
    vec3 ringPos = vec3(closestRingXZ.x, uRingY, closestRingXZ.y);
    vec3 toRing = ringPos - wp;
    float dRing = length(toRing);
    vec3 ringLightDir = -normalize(toRing); // direction light travels toward mote
    // Overhead ring casts light strictly into the tight downward curtain directly under the recessed ring
    float downwardCone = smoothstep(0.06, 0.72, -ringLightDir.y);
    float ringProximity = exp(-abs(rDistXZ - 3.60) * 0.72);
    float ringAtten = (downwardCone * (0.28 + 0.72 * ringProximity)) / (1.0 + dRing * dRing * 0.62);
    // Forward Mie scattering peaks when viewing ray points toward light source (-ringLightDir)
    float ringPhase = 0.24 + 1.10 * hgPhase(dot(viewDir, -ringLightDir), 0.60);
    vec3 ringScatter = vec3(1.0, 0.97, 0.93) * ringAtten * ringPhase * 0.85;

    // Gentle overhead canopy core glow strictly directly above the car
    float insideCanopy = 1.0 - smoothstep(1.8, 3.8, rDistXZ);
    float belowCanopy = smoothstep(uRingY + 0.05, uRingY - 0.38, wp.y) * smoothstep(0.25, 1.15, wp.y);
    ringScatter += vec3(0.95, 0.96, 1.0) * insideCanopy * belowCanopy * 0.12;

    // =========================================================================
    // 2. TWIN ASYMMETRIC FLOOR-WALL COVE LIGHTS (DYNAMICALLY TINTED BY uAccent!)
    // =========================================================================
    vec3 rightCovePos = vec3(-3.3, 0.35, -8.8);
    vec3 toRC = rightCovePos - wp;
    float dRC = length(toRC);
    float rcPhase = 0.25 + 1.20 * hgPhase(dot(viewDir, normalize(toRC)), 0.60);
    float rcHeight = exp(-max(0.0, wp.y - 0.10) * 0.85);
    float rcAtten = rcHeight / (1.0 + dRC * dRC * 0.13);

    vec3 leftCovePos = vec3(-7.6, 0.25, -5.8);
    vec3 toLC = leftCovePos - wp;
    float dLC = length(toLC);
    float lcPhase = 0.25 + 1.00 * hgPhase(dot(viewDir, normalize(toLC)), 0.54);
    float lcHeight = exp(-max(0.0, wp.y - 0.08) * 1.25);
    float lcAtten = lcHeight / (1.0 + dLC * dLC * 0.18);

    vec3 coveScatter = uAccent * (rcAtten * rcPhase * 1.45 + lcAtten * lcPhase * 0.72);

    // =========================================================================
    // 3. PORSCHE PDLS+ HEADLIGHTS & FRONT DRL FORWARD SCATTER CONES
    // =========================================================================
    vec3 hlL = vec3(0.70, 0.76, 1.66);
    vec3 hlR = vec3(-0.70, 0.76, 1.66);
    vec3 hlDir = normalize(vec3(0.0, -0.16, 1.0));

    vec3 dL = wp - hlL;
    float distL = max(0.15, length(dL));
    float alignL = max(0.0, dot(dL / distL, hlDir));
    float beamL = smoothstep(0.35, 0.75, distL) * pow(smoothstep(0.72, 0.99, alignL), 2.4) * exp(-distL * 0.68);

    vec3 dR = wp - hlR;
    float distR = max(0.15, length(dR));
    float alignR = max(0.0, dot(dR / distR, hlDir));
    float beamR = smoothstep(0.35, 0.75, distR) * pow(smoothstep(0.72, 0.99, alignR), 2.4) * exp(-distR * 0.68);

    float hlPhase = 0.28 + 1.25 * hgPhase(dot(viewDir, -hlDir), 0.62);
    vec3 headScatter = vec3(0.92, 0.96, 1.0) * (beamL + beamR) * hlPhase * uIgnition * 1.35;

    // Combine physical irradiance — motes outside light beams stay practically invisible!
    vec3 totalLight = ringScatter + coveScatter + headScatter;

    // Clean car chassis exclusion so dust never flickers directly in front of the black grille or hood
    vec3 carLocal = (wp - vec3(0.0, 0.64, 0.18)) / vec3(1.22, 0.74, 2.55);
    float outsideCar = smoothstep(0.92, 1.32, length(carLocal));

    // Organic asymmetric facet rotation glint (delicate microscopic studio dust sparkle)
    float tumble = 0.42 + 0.58 * pow(0.5 + 0.5 * sin(t * (0.85 + 0.65 * aScale) + aPhase * 3.7), 1.6);
    float heightMask = smoothstep(0.08, 0.34, wp.y) * smoothstep(uRingY + 0.08, uRingY - 0.18, wp.y);
    float distMask = smoothstep(1.6, 3.2, viewDist) * smoothstep(15.5, 9.2, viewDist);

    // Subtle telephoto Depth-of-Field Circle-of-Confusion (focal plane ~ 6.2m around Porsche)
    float coc = clamp(abs(viewDist - 6.2) / 5.4, 0.0, 1.0);
    float dofDim = mix(1.0, 0.36, coc);
    vSoftness = mix(22.0, 7.5, coc);

    vLightColor = totalLight * outsideCar * heightMask * distMask * tumble * dofDim * 0.64;

    // Whisper-fine microscopic specks in focus (1.2..3.2px); soft airy bokeh near camera (max 4.6px)
    float baseSize = (7.8 * aScale + coc * 10.5 * aScale) * uPixelRatio / viewDist;
    gl_PointSize = clamp(baseSize, 1.15, 4.6);
    gl_Position = projectionMatrix * mvPosition;
  }
`,_i=`
  varying vec3 vLightColor;
  varying float vSoftness;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float r2 = dot(uv, uv);
    if (r2 > 0.25) discard;

    // Smooth optical bokeh disc (sharp Gaussian core in focus, soft airy orb out of focus)
    float disc = exp(-r2 * vSoftness);
    vec3 col = vLightColor * disc;
    float lum = max(col.r, max(col.g, col.b));
    if (lum < 0.002) discard;

    gl_FragColor = vec4(col, 1.0);
  }
`;function Di(e,r){return new Je({vertexShader:Ti,fragmentShader:_i,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(2,e)},uPointer:{value:new Ct(0,0)},uAccent:r??{value:new Ge("#e0a25e")},uRingY:{value:2.4},uIgnition:{value:1},uShockOrigin:{value:new ke(-2,.1,-2.9)},uShockEnergy:{value:0},uWindPhase:{value:0},uWindStrength:{value:0}},transparent:!0,depthWrite:!1,blending:Pt,fog:!1})}function Ii(){const e=f.useMemo(()=>({front:{value:0},rear:{value:0},lift:{value:1}}),[]);return bt(()=>{const{split:r,lift:t}=vo();e.front.value=1.22*1.22*po(r,.3,.72),e.rear.value=1.22*1.22*po(r,.34,.76),e.lift.value=t}),l.jsxs("mesh",{"rotation-x":-Math.PI/2,renderOrder:-1,children:[l.jsx("planeGeometry",{args:[12,12]}),l.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
        varying vec2 floorPos;
        void main(){
          floorPos = vec2(position.x,-position.y);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        }
      `,fragmentShader:`
        varying vec2 floorPos;
        uniform float front, rear, lift;
        float soft(vec2 d, vec2 spread) {
          vec2 r = d / spread;
          return exp(-dot(r,r));
        }
        void main(){
          vec2 p = floorPos;
          float body = soft(p + vec2(.06,.04), vec2(1.22,2.28) + lift * .24);
          float base = soft(p, vec2(.88,1.92) + lift * .18);
          vec2 hub = vec2(abs(p.x), p.y);
          vec2 blur = vec2(.24,.34) + lift * .22;
          float tyres = soft(hub - vec2(.82+front,1.17),blur)
                      + soft(hub - vec2(.82+rear,-1.29),blur);
          float density = clamp(body * .24 + base * (.52 - .24 * lift) + tyres * (.56 - .28 * lift), 0., .88);
          // Fade in cleanly only as the car lifts; grounded rest uses the 2K Blender Cycles shadow map
          density *= smoothstep(0.015, 0.22, lift);
          gl_FragColor = vec4(.015,.017,.02, density);
        }
      `})]})}const Li=`
  varying vec2 floorPoint;
  void main() {
    floorPoint = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,Fi=`
  varying vec2 floorPoint;
  uniform float progress;
  float line(float d, float width, float aa) {
    return 1. - smoothstep(width, width + aa, abs(d));
  }
  void main() {
    float radius = length(floorPoint);
    float aa = max(fwidth(radius), 0.001);
    float rim = 2.45 + progress * 0.57;
    float distanceToRim = radius - rim;
    float angle = atan(floorPoint.y, floorPoint.x) / 6.2831853 + 0.5;
    float ticks = angle * 120.;
    float major = step(mod(floor(ticks + 0.5), 10.), 0.1);
    float radial = line(distanceToRim, 0.004, aa);
    float mark = line(fract(ticks + 0.5) - 0.5, 0.028, min(0.3, fwidth(ticks)));
    mark *= step(0.025, distanceToRim) * step(distanceToRim, 0.078 + major * 0.1);
    float arc = smoothstep(angle - 0.025, angle + 0.025, progress);
    float gauge = line(distanceToRim + 0.055, 0.009, aa) * arc;
    float axes = line(min(abs(floorPoint.x), abs(floorPoint.y)), 0.003, aa)
      * smoothstep(1.4, 2.6, radius) * step(distanceToRim, 0.);
    vec3 ink = mix(vec3(0.64,0.72,0.84), vec3(1.,0.035,0.045), gauge);
    float a = 0.34 * radial + 0.56 * mark + 0.84 * gauge + 0.18 * axes;
    gl_FragColor = vec4(ink, a * smoothstep(0.,0.22,progress));
  }
`;function Ni({progress:e}){const r=f.useRef(null),t=f.useRef(null),a=f.useMemo(()=>({progress:{value:0}}),[]);return bt(()=>{r.current&&(r.current.uniforms.progress.value=e.current),t.current&&(t.current.visible=e.current>.001)}),l.jsxs("mesh",{ref:t,rotation:[-Math.PI/2,0,0],position:[0,.007,0],renderOrder:3,children:[l.jsx("planeGeometry",{args:[7.1,7.1]}),l.jsx("shaderMaterial",{ref:r,transparent:!0,depthWrite:!1,uniforms:a,vertexShader:Li,fragmentShader:Fi})]})}function Oi(e){const r=new Ia,t=new Float32Array(e*3),a=new Float32Array(e),o=new Float32Array(e);for(let n=0;n<e;n++){const c=Math.sin(n*12.9898+1.1)*43758.5453,d=Math.sin(n*78.233+2.3)*43758.5453,u=Math.sin(n*39.425+3.7)*43758.5453,v=Math.sin(n*91.117+5.1)*43758.5453,b=c-Math.floor(c),g=d-Math.floor(d),p=u-Math.floor(u),h=v-Math.floor(v);if(n<e*.5){const y=b*Math.PI*2,L=1.2+Math.sqrt(p)*4.8;t[n*3]=.2+Math.cos(y)*L,t[n*3+1]=.25+g*2.35,t[n*3+2]=-1.1+Math.sin(y)*L}else n<e*.8?(t[n*3]=-6.8+b*8.2,t[n*3+1]=.16+g*2.1,t[n*3+2]=-8.6+p*6.8):(t[n*3]=-2.4+b*4.8,t[n*3+1]=.14+g*1.45,t[n*3+2]=1.6+p*3.8);a[n]=.55+h*1.05,o[n]=b*Math.PI*2}return r.setAttribute("position",new Zt(t,3)),r.setAttribute("aScale",new Zt(a,1)),r.setAttribute("aPhase",new Zt(o,1)),r}function Bi({cover:e,explodeProgressRef:r}){const{shadow:t}=Br(),a=f.useRef(null),o=f.useRef(null);return f.useEffect(()=>{t.colorSpace=qt,t.anisotropy=4,t.needsUpdate=!0},[t]),bt(()=>{if(!o.current||!a.current)return;const n=e?vo().lift:r.current,c=Math.max(S.trackReveal,S.studioBreakup),d=1-V.smoothstep(c,.05,.72),u=V.lerp(.99,.16,n)*d;a.current.visible=u>.01,Math.abs(o.current.opacity-u)>.002&&(o.current.opacity=u)}),l.jsxs("mesh",{ref:a,rotation:[-Math.PI/2,0,0],position:[0,.002,0],renderOrder:2,children:[l.jsx("planeGeometry",{args:[7.4,7.4]}),l.jsx("meshBasicMaterial",{ref:o,map:t,transparent:!0,opacity:.96,depthWrite:!1,fog:!1})]})}function Hi({cover:e,quality:r,vehicleReady:t,explodeProgressRef:a,pointerRef:o,reducedMotion:n}){const{gl:c,size:d}=It(),u=f.useContext(Pr),[v,b]=f.useState(null),p=d.width/Math.max(1,d.height)<.85?3.55:2.4;return f.useEffect(()=>{if(!r.dustParticleCount)return;const h={dustMaterial:Di(c.getPixelRatio(),u.accent),dustGeometry:Oi(r.dustParticleCount)};return b(h),()=>{h.dustMaterial.dispose(),h.dustGeometry.dispose()}},[c,r.dustParticleCount,u.accent]),bt(h=>{if(!v||!r.dustParticleCount)return;const{ignition:y}=vo();v.dustMaterial.uniforms.uRingY.value=p,v.dustMaterial.uniforms.uIgnition.value=e?Math.max(y,S.scrollOptics):1,v.dustMaterial.uniforms.uShockOrigin.value.set(lt.hitX,.12,lt.hitZ),v.dustMaterial.uniforms.uShockEnergy.value=n?0:lt.shockEnergy,v.dustMaterial.uniforms.uWindPhase.value=n?0:S.trackDistance*.42,v.dustMaterial.uniforms.uWindStrength.value=n?0:Math.min(1,S.trackSpeed*.85),n||(v.dustMaterial.uniforms.uTime.value=h.clock.elapsedTime,v.dustMaterial.uniforms.uPointer.value.set(o.current.x,o.current.y))}),l.jsxs("group",{name:"studio-environment",children:[e&&l.jsx(Ii,{}),!e&&l.jsx(Ni,{progress:a}),l.jsx(f.Suspense,{fallback:null,children:l.jsx("group",{visible:t,children:l.jsx(Bi,{cover:e,explodeProgressRef:a})})}),r.dustParticleCount>0&&v&&l.jsx("points",{geometry:v.dustGeometry,material:v.dustMaterial,renderOrder:6,frustumCulled:!1})]})}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var Qt=Uint8Array,Zr=Uint16Array,Wi=Int32Array,Jn=new Qt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qn=new Qt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ui=new Qt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),es=function(e,r){for(var t=new Zr(31),a=0;a<31;++a)t[a]=r+=1<<e[a-1];for(var o=new Wi(t[30]),a=1;a<30;++a)for(var n=t[a];n<t[a+1];++n)o[n]=n-t[a]<<5|a;return{b:t,r:o}},ts=es(Jn,2),rs=ts.b,Gi=ts.r;rs[28]=258,Gi[258]=28;var ji=es(Qn,0),zi=ji.b,Ea=new Zr(32768);for(var vt=0;vt<32768;++vt){var Rr=(vt&43690)>>1|(vt&21845)<<1;Rr=(Rr&52428)>>2|(Rr&13107)<<2,Rr=(Rr&61680)>>4|(Rr&3855)<<4,Ea[vt]=((Rr&65280)>>8|(Rr&255)<<8)>>1}var io=(function(e,r,t){for(var a=e.length,o=0,n=new Zr(r);o<a;++o)e[o]&&++n[e[o]-1];var c=new Zr(r);for(o=1;o<r;++o)c[o]=c[o-1]+n[o-1]<<1;var d;if(t){d=new Zr(1<<r);var u=15-r;for(o=0;o<a;++o)if(e[o])for(var v=o<<4|e[o],b=r-e[o],g=c[e[o]-1]++<<b,p=g|(1<<b)-1;g<=p;++g)d[Ea[g]>>u]=v}else for(d=new Zr(a),o=0;o<a;++o)e[o]&&(d[o]=Ea[c[e[o]-1]++]>>15-e[o]);return d}),go=new Qt(288);for(var vt=0;vt<144;++vt)go[vt]=8;for(var vt=144;vt<256;++vt)go[vt]=9;for(var vt=256;vt<280;++vt)go[vt]=7;for(var vt=280;vt<288;++vt)go[vt]=8;var os=new Qt(32);for(var vt=0;vt<32;++vt)os[vt]=5;var Xi=io(go,9,1),Vi=io(os,5,1),ca=function(e){for(var r=e[0],t=1;t<e.length;++t)e[t]>r&&(r=e[t]);return r},or=function(e,r,t){var a=r/8|0;return(e[a]|e[a+1]<<8)>>(r&7)&t},la=function(e,r){var t=r/8|0;return(e[t]|e[t+1]<<8|e[t+2]<<16)>>(r&7)},Zi=function(e){return(e+7)/8|0},Yi=function(e,r,t){return(t==null||t>e.length)&&(t=e.length),new Qt(e.subarray(r,t))},qi=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ar=function(e,r,t){var a=new Error(r||qi[e]);if(a.code=e,Error.captureStackTrace&&Error.captureStackTrace(a,ar),!t)throw a;return a},Ki=function(e,r,t,a){var o=e.length,n=0;if(!o||r.f&&!r.l)return t||new Qt(0);var c=!t,d=c||r.i!=2,u=r.i;c&&(t=new Qt(o*3));var v=function(re){var q=t.length;if(re>q){var oe=new Qt(Math.max(q*2,re));oe.set(t),t=oe}},b=r.f||0,g=r.p||0,p=r.b||0,h=r.l,y=r.d,L=r.m,R=r.n,i=o*8;do{if(!h){b=or(e,g,1);var E=or(e,g+1,3);if(g+=3,E)if(E==1)h=Xi,y=Vi,L=9,R=5;else if(E==2){var A=or(e,g,31)+257,Y=or(e,g+10,15)+4,O=A+or(e,g+5,31)+1;g+=14;for(var j=new Qt(O),U=new Qt(19),C=0;C<Y;++C)U[Ui[C]]=or(e,g+C*3,7);g+=Y*3;for(var D=ca(U),Q=(1<<D)-1,K=io(U,D,1),C=0;C<O;){var B=K[or(e,g,Q)];g+=B&15;var G=B>>4;if(G<16)j[C++]=G;else{var H=0,M=0;for(G==16?(M=3+or(e,g,3),g+=2,H=j[C-1]):G==17?(M=3+or(e,g,7),g+=3):G==18&&(M=11+or(e,g,127),g+=7);M--;)j[C++]=H}}var _=j.subarray(0,A),w=j.subarray(A);L=ca(_),R=ca(w),h=io(_,L,1),y=io(w,R,1)}else ar(1);else{var G=Zi(g)+4,T=e[G-4]|e[G-3]<<8,J=G+T;if(J>o){u&&ar(0);break}d&&v(p+T),t.set(e.subarray(G,J),p),r.b=p+=T,r.p=g=J*8,r.f=b;continue}if(g>i){u&&ar(0);break}}d&&v(p+131072);for(var P=(1<<L)-1,k=(1<<R)-1,z=g;;z=g){var H=h[la(e,g)&P],$=H>>4;if(g+=H&15,g>i){u&&ar(0);break}if(H||ar(2),$<256)t[p++]=$;else if($==256){z=g,h=null;break}else{var ne=$-254;if($>264){var C=$-257,ie=Jn[C];ne=or(e,g,(1<<ie)-1)+rs[C],g+=ie}var Z=y[la(e,g)&k],ae=Z>>4;Z||ar(3),g+=Z&15;var w=zi[ae];if(ae>3){var ie=Qn[ae];w+=la(e,g)&(1<<ie)-1,g+=ie}if(g>i){u&&ar(0);break}d&&v(p+131072);var xe=p+ne;if(p<w){var F=n-w,I=Math.min(w,xe);for(F+p<0&&ar(3);p<I;++p)t[p]=a[F+p]}for(;p<xe;++p)t[p]=t[p-w]}}r.l=h,r.p=z,r.b=p,r.f=b,h&&(b=1,r.m=L,r.d=y,r.n=R)}while(!b);return p!=t.length&&c?Yi(t,0,p):t.subarray(0,p)},$i=new Qt(0),Ji=function(e,r){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&ar(6,"invalid zlib data"),(e[1]>>5&1)==1&&ar(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function Po(e,r){return Ki(e.subarray(Ji(e),-4),{i:2},r,r)}var Qi=typeof TextDecoder<"u"&&new TextDecoder,ec=0;try{Qi.decode($i,{stream:!0}),ec=1}catch{}class tc extends vs{constructor(r){super(r),this.type=sr,this.outputFormat=Cr}parse(r){const j=Math.pow(2.7182818,2.2);function U(s,m){let x=0;for(let te=0;te<65536;++te)(te==0||s[te>>3]&1<<(te&7))&&(m[x++]=te);const W=x-1;for(;x<65536;)m[x++]=0;return W}function C(s){for(let m=0;m<16384;m++)s[m]={},s[m].len=0,s[m].lit=0,s[m].p=null}const D={l:0,c:0,lc:0};function Q(s,m,x,W,te){for(;x<s;)m=m<<8|Mt(W,te),x+=8;x-=s,D.l=m>>x&(1<<s)-1,D.c=m,D.lc=x}const K=new Array(59);function B(s){for(let x=0;x<=58;++x)K[x]=0;for(let x=0;x<65537;++x)K[s[x]]+=1;let m=0;for(let x=58;x>0;--x){const W=m+K[x]>>1;K[x]=m,m=W}for(let x=0;x<65537;++x){const W=s[x];W>0&&(s[x]=W|K[W]++<<6)}}function H(s,m,x,W,te,de){const N=m;let he=0,ce=0;for(;W<=te;W++){if(N.value-m.value>x)return!1;Q(6,he,ce,s,N);const se=D.l;if(he=D.c,ce=D.lc,de[W]=se,se==63){if(N.value-m.value>x)throw new Error("Something wrong with hufUnpackEncTable");Q(8,he,ce,s,N);let ue=D.l+6;if(he=D.c,ce=D.lc,W+ue>te+1)throw new Error("Something wrong with hufUnpackEncTable");for(;ue--;)de[W++]=0;W--}else if(se>=59){let ue=se-59+2;if(W+ue>te+1)throw new Error("Something wrong with hufUnpackEncTable");for(;ue--;)de[W++]=0;W--}}B(de)}function M(s){return s&63}function _(s){return s>>6}function w(s,m,x,W){for(;m<=x;m++){const te=_(s[m]),de=M(s[m]);if(te>>de)throw new Error("Invalid table entry");if(de>14){const N=W[te>>de-14];if(N.len)throw new Error("Invalid table entry");if(N.lit++,N.p){const he=N.p;N.p=new Array(N.lit);for(let ce=0;ce<N.lit-1;++ce)N.p[ce]=he[ce]}else N.p=new Array(1);N.p[N.lit-1]=m}else if(de){let N=0;for(let he=1<<14-de;he>0;he--){const ce=W[(te<<14-de)+N];if(ce.len||ce.p)throw new Error("Invalid table entry");ce.len=de,ce.lit=m,N++}}}return!0}const P={c:0,lc:0};function k(s,m,x,W){s=s<<8|Mt(x,W),m+=8,P.c=s,P.lc=m}const z={c:0,lc:0};function $(s,m,x,W,te,de,N,he,ce){if(s==m){W<8&&(k(x,W,te,de),x=P.c,W=P.lc),W-=8;let se=x>>W;if(se=new Uint8Array([se])[0],he.value+se>ce)return!1;const ue=N[he.value-1];for(;se-- >0;)N[he.value++]=ue}else if(he.value<ce)N[he.value++]=s;else return!1;z.c=x,z.lc=W}function ne(s){return s&65535}function ie(s){const m=ne(s);return m>32767?m-65536:m}const Z={a:0,b:0};function ae(s,m){const x=ie(s),te=ie(m),de=x+(te&1)+(te>>1),N=de,he=de-te;Z.a=N,Z.b=he}function xe(s,m){const x=ne(s),W=ne(m),te=x-(W>>1)&65535,de=W+te-32768&65535;Z.a=de,Z.b=te}function F(s,m,x,W,te,de,N){const he=N<16384,ce=x>te?te:x;let se=1,ue,Ae;for(;se<=ce;)se<<=1;for(se>>=1,ue=se,se>>=1;se>=1;){Ae=0;const ve=Ae+de*(te-ue),Ee=de*se,Le=de*ue,Me=W*se,_e=W*ue;let Fe,Ze,et,pt;for(;Ae<=ve;Ae+=Le){let tt=Ae;const je=Ae+W*(x-ue);for(;tt<=je;tt+=_e){const ht=tt+Me,At=tt+Ee,st=At+Me;he?(ae(s[tt+m],s[At+m]),Fe=Z.a,et=Z.b,ae(s[ht+m],s[st+m]),Ze=Z.a,pt=Z.b,ae(Fe,Ze),s[tt+m]=Z.a,s[ht+m]=Z.b,ae(et,pt),s[At+m]=Z.a,s[st+m]=Z.b):(xe(s[tt+m],s[At+m]),Fe=Z.a,et=Z.b,xe(s[ht+m],s[st+m]),Ze=Z.a,pt=Z.b,xe(Fe,Ze),s[tt+m]=Z.a,s[ht+m]=Z.b,xe(et,pt),s[At+m]=Z.a,s[st+m]=Z.b)}if(x&se){const ht=tt+Ee;he?ae(s[tt+m],s[ht+m]):xe(s[tt+m],s[ht+m]),Fe=Z.a,s[ht+m]=Z.b,s[tt+m]=Fe}}if(te&se){let tt=Ae;const je=Ae+W*(x-ue);for(;tt<=je;tt+=_e){const ht=tt+Me;he?ae(s[tt+m],s[ht+m]):xe(s[tt+m],s[ht+m]),Fe=Z.a,s[ht+m]=Z.b,s[tt+m]=Fe}}ue=se,se>>=1}return Ae}function I(s,m,x,W,te,de,N,he,ce){let se=0,ue=0;const Ae=N,ve=Math.trunc(W.value+(te+7)/8);for(;W.value<ve;)for(k(se,ue,x,W),se=P.c,ue=P.lc;ue>=14;){const Le=se>>ue-14&16383,Me=m[Le];if(Me.len)ue-=Me.len,$(Me.lit,de,se,ue,x,W,he,ce,Ae),se=z.c,ue=z.lc;else{if(!Me.p)throw new Error("hufDecode issues");let _e;for(_e=0;_e<Me.lit;_e++){const Fe=M(s[Me.p[_e]]);for(;ue<Fe&&W.value<ve;)k(se,ue,x,W),se=P.c,ue=P.lc;if(ue>=Fe&&_(s[Me.p[_e]])==(se>>ue-Fe&(1<<Fe)-1)){ue-=Fe,$(Me.p[_e],de,se,ue,x,W,he,ce,Ae),se=z.c,ue=z.lc;break}}if(_e==Me.lit)throw new Error("hufDecode issues")}}const Ee=8-te&7;for(se>>=Ee,ue-=Ee;ue>0;){const Le=m[se<<14-ue&16383];if(Le.len)ue-=Le.len,$(Le.lit,de,se,ue,x,W,he,ce,Ae),se=z.c,ue=z.lc;else throw new Error("hufDecode issues")}return!0}function re(s,m,x,W,te,de){const N={value:0},he=x.value,ce=ft(m,x),se=ft(m,x);x.value+=4;const ue=ft(m,x);if(x.value+=4,ce<0||ce>=65537||se<0||se>=65537)throw new Error("Something wrong with HUF_ENCSIZE");const Ae=new Array(65537),ve=new Array(16384);C(ve);const Ee=W-(x.value-he);if(H(s,x,Ee,ce,se,Ae),ue>8*(W-(x.value-he)))throw new Error("Something wrong with hufUncompress");w(Ae,ce,se,ve),I(Ae,ve,s,x,ue,se,de,te,N)}function q(s,m,x){for(let W=0;W<x;++W)m[W]=s[m[W]]}function oe(s){for(let m=1;m<s.length;m++){const x=s[m-1]+s[m]-128;s[m]=x}}function Re(s,m){let x=0,W=Math.floor((s.length+1)/2),te=0;const de=s.length-1;for(;!(te>de||(m[te++]=s[x++],te>de));)m[te++]=s[W++]}function le(s){let m=s.byteLength;const x=new Array;let W=0;const te=new DataView(s);for(;m>0;){const de=te.getInt8(W++);if(de<0){const N=-de;m-=N+1;for(let he=0;he<N;he++)x.push(te.getUint8(W++))}else{const N=de;m-=2;const he=te.getUint8(W++);for(let ce=0;ce<N+1;ce++)x.push(he)}}return x}function X(s,m,x,W,te,de){let N=new DataView(de.buffer);const he=x[s.idx[0]].width,ce=x[s.idx[0]].height,se=3,ue=Math.floor(he/8),Ae=Math.ceil(he/8),ve=Math.ceil(ce/8),Ee=he-(Ae-1)*8,Le=ce-(ve-1)*8,Me={value:0},_e=new Array(se),Fe=new Array(se),Ze=new Array(se),et=new Array(se),pt=new Array(se);for(let je=0;je<se;++je)pt[je]=m[s.idx[je]],_e[je]=je<1?0:_e[je-1]+Ae*ve,Fe[je]=new Float32Array(64),Ze[je]=new Uint16Array(64),et[je]=new Uint16Array(Ae*64);for(let je=0;je<ve;++je){let ht=8;je==ve-1&&(ht=Le);let At=8;for(let Ke=0;Ke<Ae;++Ke){Ke==Ae-1&&(At=Ee);for(let at=0;at<se;++at)Ze[at].fill(0),Ze[at][0]=te[_e[at]++],ye(Me,W,Ze[at]),Ce(Ze[at],Fe[at]),ge(Fe[at]);Oe(Fe);for(let at=0;at<se;++at)Ue(Fe[at],et[at],Ke*64)}let st=0;for(let Ke=0;Ke<se;++Ke){const at=x[s.idx[Ke]].type;for(let $t=8*je;$t<8*je+ht;++$t){st=pt[Ke][$t];for(let Mr=0;Mr<ue;++Mr){const Ft=Mr*64+($t&7)*8;N.setUint16(st+0*at,et[Ke][Ft+0],!0),N.setUint16(st+2*at,et[Ke][Ft+1],!0),N.setUint16(st+4*at,et[Ke][Ft+2],!0),N.setUint16(st+6*at,et[Ke][Ft+3],!0),N.setUint16(st+8*at,et[Ke][Ft+4],!0),N.setUint16(st+10*at,et[Ke][Ft+5],!0),N.setUint16(st+12*at,et[Ke][Ft+6],!0),N.setUint16(st+14*at,et[Ke][Ft+7],!0),st+=16*at}}if(ue!=Ae)for(let $t=8*je;$t<8*je+ht;++$t){const Mr=pt[Ke][$t]+8*ue*2*at,Ft=ue*64+($t&7)*8;for(let Tr=0;Tr<At;++Tr)N.setUint16(Mr+Tr*2*at,et[Ke][Ft+Tr],!0)}}}const tt=new Uint16Array(he);N=new DataView(de.buffer);for(let je=0;je<se;++je){x[s.idx[je]].decoded=!0;const ht=x[s.idx[je]].type;if(x[je].type==2)for(let At=0;At<ce;++At){const st=pt[je][At];for(let Ke=0;Ke<he;++Ke)tt[Ke]=N.getUint16(st+Ke*2*ht,!0);for(let Ke=0;Ke<he;++Ke)N.setFloat32(st+Ke*2*ht,Te(tt[Ke]),!0)}}}function pe(s,m,x,W,te,de){const N=new DataView(de.buffer),he=x[s],ce=he.width,se=he.height,ue=Math.ceil(ce/8),Ae=Math.ceil(se/8),ve=Math.floor(ce/8),Ee=ce-(ue-1)*8,Le=se-(Ae-1)*8,Me={value:0};let _e=0;const Fe=new Float32Array(64),Ze=new Uint16Array(64),et=new Uint16Array(ue*64);for(let pt=0;pt<Ae;++pt){let tt=8;pt==Ae-1&&(tt=Le);for(let je=0;je<ue;++je)Ze.fill(0),Ze[0]=te[_e++],ye(Me,W,Ze),Ce(Ze,Fe),ge(Fe),Ue(Fe,et,je*64);for(let je=8*pt;je<8*pt+tt;++je){let ht=m[s][je];for(let At=0;At<ve;++At){const st=At*64+(je&7)*8;for(let Ke=0;Ke<8;++Ke)N.setUint16(ht+Ke*2*he.type,et[st+Ke],!0);ht+=16*he.type}if(ue!=ve){const At=ve*64+(je&7)*8;for(let st=0;st<Ee;++st)N.setUint16(ht+st*2*he.type,et[At+st],!0)}}}he.decoded=!0}function ye(s,m,x){let W,te=1;for(;te<64;)W=m[s.value],W==65280?te=64:W>>8==255?te+=W&255:(x[te]=W,te++),s.value++}function Ce(s,m){m[0]=Te(s[0]),m[1]=Te(s[1]),m[2]=Te(s[5]),m[3]=Te(s[6]),m[4]=Te(s[14]),m[5]=Te(s[15]),m[6]=Te(s[27]),m[7]=Te(s[28]),m[8]=Te(s[2]),m[9]=Te(s[4]),m[10]=Te(s[7]),m[11]=Te(s[13]),m[12]=Te(s[16]),m[13]=Te(s[26]),m[14]=Te(s[29]),m[15]=Te(s[42]),m[16]=Te(s[3]),m[17]=Te(s[8]),m[18]=Te(s[12]),m[19]=Te(s[17]),m[20]=Te(s[25]),m[21]=Te(s[30]),m[22]=Te(s[41]),m[23]=Te(s[43]),m[24]=Te(s[9]),m[25]=Te(s[11]),m[26]=Te(s[18]),m[27]=Te(s[24]),m[28]=Te(s[31]),m[29]=Te(s[40]),m[30]=Te(s[44]),m[31]=Te(s[53]),m[32]=Te(s[10]),m[33]=Te(s[19]),m[34]=Te(s[23]),m[35]=Te(s[32]),m[36]=Te(s[39]),m[37]=Te(s[45]),m[38]=Te(s[52]),m[39]=Te(s[54]),m[40]=Te(s[20]),m[41]=Te(s[22]),m[42]=Te(s[33]),m[43]=Te(s[38]),m[44]=Te(s[46]),m[45]=Te(s[51]),m[46]=Te(s[55]),m[47]=Te(s[60]),m[48]=Te(s[21]),m[49]=Te(s[34]),m[50]=Te(s[37]),m[51]=Te(s[47]),m[52]=Te(s[50]),m[53]=Te(s[56]),m[54]=Te(s[59]),m[55]=Te(s[61]),m[56]=Te(s[35]),m[57]=Te(s[36]),m[58]=Te(s[48]),m[59]=Te(s[49]),m[60]=Te(s[57]),m[61]=Te(s[58]),m[62]=Te(s[62]),m[63]=Te(s[63])}function ge(s){const m=.5*Math.cos(.7853975),x=.5*Math.cos(3.14159/16),W=.5*Math.cos(3.14159/8),te=.5*Math.cos(3*3.14159/16),de=.5*Math.cos(5*3.14159/16),N=.5*Math.cos(3*3.14159/8),he=.5*Math.cos(7*3.14159/16),ce=new Array(4),se=new Array(4),ue=new Array(4),Ae=new Array(4);for(let ve=0;ve<8;++ve){const Ee=ve*8;ce[0]=W*s[Ee+2],ce[1]=N*s[Ee+2],ce[2]=W*s[Ee+6],ce[3]=N*s[Ee+6],se[0]=x*s[Ee+1]+te*s[Ee+3]+de*s[Ee+5]+he*s[Ee+7],se[1]=te*s[Ee+1]-he*s[Ee+3]-x*s[Ee+5]-de*s[Ee+7],se[2]=de*s[Ee+1]-x*s[Ee+3]+he*s[Ee+5]+te*s[Ee+7],se[3]=he*s[Ee+1]-de*s[Ee+3]+te*s[Ee+5]-x*s[Ee+7],ue[0]=m*(s[Ee+0]+s[Ee+4]),ue[3]=m*(s[Ee+0]-s[Ee+4]),ue[1]=ce[0]+ce[3],ue[2]=ce[1]-ce[2],Ae[0]=ue[0]+ue[1],Ae[1]=ue[3]+ue[2],Ae[2]=ue[3]-ue[2],Ae[3]=ue[0]-ue[1],s[Ee+0]=Ae[0]+se[0],s[Ee+1]=Ae[1]+se[1],s[Ee+2]=Ae[2]+se[2],s[Ee+3]=Ae[3]+se[3],s[Ee+4]=Ae[3]-se[3],s[Ee+5]=Ae[2]-se[2],s[Ee+6]=Ae[1]-se[1],s[Ee+7]=Ae[0]-se[0]}for(let ve=0;ve<8;++ve)ce[0]=W*s[16+ve],ce[1]=N*s[16+ve],ce[2]=W*s[48+ve],ce[3]=N*s[48+ve],se[0]=x*s[8+ve]+te*s[24+ve]+de*s[40+ve]+he*s[56+ve],se[1]=te*s[8+ve]-he*s[24+ve]-x*s[40+ve]-de*s[56+ve],se[2]=de*s[8+ve]-x*s[24+ve]+he*s[40+ve]+te*s[56+ve],se[3]=he*s[8+ve]-de*s[24+ve]+te*s[40+ve]-x*s[56+ve],ue[0]=m*(s[ve]+s[32+ve]),ue[3]=m*(s[ve]-s[32+ve]),ue[1]=ce[0]+ce[3],ue[2]=ce[1]-ce[2],Ae[0]=ue[0]+ue[1],Ae[1]=ue[3]+ue[2],Ae[2]=ue[3]-ue[2],Ae[3]=ue[0]-ue[1],s[0+ve]=Ae[0]+se[0],s[8+ve]=Ae[1]+se[1],s[16+ve]=Ae[2]+se[2],s[24+ve]=Ae[3]+se[3],s[32+ve]=Ae[3]-se[3],s[40+ve]=Ae[2]-se[2],s[48+ve]=Ae[1]-se[1],s[56+ve]=Ae[0]-se[0]}function Oe(s){for(let m=0;m<64;++m){const x=s[0][m],W=s[1][m],te=s[2][m];s[0][m]=x+1.5747*te,s[1][m]=x-.1873*W-.4682*te,s[2][m]=x+1.8556*W}}function Ue(s,m,x){for(let W=0;W<64;++W)m[x+W]=uo.toHalfFloat(fe(s[W]))}function fe(s){return s<=1?Math.sign(s)*Math.pow(Math.abs(s),2.2):Math.sign(s)*Math.pow(j,Math.abs(s)-1)}function Se(s){return new DataView(s.array.buffer,s.offset.value,s.size)}function Pe(s){const m=s.viewer.buffer.slice(s.offset.value,s.offset.value+s.size),x=new Uint8Array(le(m)),W=new Uint8Array(x.length);return oe(x),Re(x,W),new DataView(W.buffer)}function me(s){const m=s.array.slice(s.offset.value,s.offset.value+s.size),x=Po(m),W=new Uint8Array(x.length);return oe(x),Re(x,W),new DataView(W.buffer)}function Ve(s){const m=s.viewer,x={value:s.offset.value},W=new Uint16Array(s.columns*s.lines*(s.inputChannels.length*s.type)),te=new Uint8Array(8192);let de=0;const N=new Array(s.inputChannels.length);for(let Le=0,Me=s.inputChannels.length;Le<Me;Le++)N[Le]={},N[Le].start=de,N[Le].end=N[Le].start,N[Le].nx=s.columns,N[Le].ny=s.lines,N[Le].size=s.type,de+=N[Le].nx*N[Le].ny*N[Le].size;const he=Bt(m,x),ce=Bt(m,x);if(ce>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(he<=ce)for(let Le=0;Le<ce-he+1;Le++)te[Le+he]=ot(m,x);const se=new Uint16Array(65536),ue=U(te,se),Ae=ft(m,x);re(s.array,m,x,Ae,W,de);for(let Le=0;Le<s.inputChannels.length;++Le){const Me=N[Le];for(let _e=0;_e<N[Le].size;++_e)F(W,Me.start+_e,Me.nx,Me.size,Me.ny,Me.nx*Me.size,ue)}q(se,W,de);let ve=0;const Ee=new Uint8Array(W.buffer.byteLength);for(let Le=0;Le<s.lines;Le++)for(let Me=0;Me<s.inputChannels.length;Me++){const _e=N[Me],Fe=_e.nx*_e.size,Ze=new Uint8Array(W.buffer,_e.end*2,Fe*2);Ee.set(Ze,ve),ve+=Fe*2,_e.end+=Fe}return new DataView(Ee.buffer)}function Ie(s){const m=s.array.slice(s.offset.value,s.offset.value+s.size),x=Po(m),W=s.inputChannels.length*s.lines*s.columns*s.totalBytes,te=new ArrayBuffer(W),de=new DataView(te);let N=0,he=0;const ce=new Array(4);for(let se=0;se<s.lines;se++)for(let ue=0;ue<s.inputChannels.length;ue++){let Ae=0;switch(s.inputChannels[ue].pixelType){case 1:ce[0]=N,ce[1]=ce[0]+s.columns,N=ce[1]+s.columns;for(let Ee=0;Ee<s.columns;++Ee){const Le=x[ce[0]++]<<8|x[ce[1]++];Ae+=Le,de.setUint16(he,Ae,!0),he+=2}break;case 2:ce[0]=N,ce[1]=ce[0]+s.columns,ce[2]=ce[1]+s.columns,N=ce[2]+s.columns;for(let Ee=0;Ee<s.columns;++Ee){const Le=x[ce[0]++]<<24|x[ce[1]++]<<16|x[ce[2]++]<<8;Ae+=Le,de.setUint32(he,Ae,!0),he+=4}break}}return de}function rt(s){const m=s.viewer,x={value:s.offset.value},W=new Uint8Array(s.columns*s.lines*(s.inputChannels.length*s.type*2)),te={version:nt(m,x),unknownUncompressedSize:nt(m,x),unknownCompressedSize:nt(m,x),acCompressedSize:nt(m,x),dcCompressedSize:nt(m,x),rleCompressedSize:nt(m,x),rleUncompressedSize:nt(m,x),rleRawSize:nt(m,x),totalAcUncompressedCount:nt(m,x),totalDcUncompressedCount:nt(m,x),acCompression:nt(m,x)};if(te.version<2)throw new Error("EXRLoader.parse: "+pr.compression+" version "+te.version+" is unsupported");const de=new Array;let N=Bt(m,x)-2;for(;N>0;){const Me=$e(m.buffer,x),_e=ot(m,x),Fe=_e>>2&3,Ze=(_e>>4)-1,et=new Int8Array([Ze])[0],pt=ot(m,x);de.push({name:Me,index:et,type:pt,compression:Fe}),N-=Me.length+3}const he=pr.channels,ce=new Array(s.inputChannels.length);for(let Me=0;Me<s.inputChannels.length;++Me){const _e=ce[Me]={},Fe=he[Me];_e.name=Fe.name,_e.compression=0,_e.decoded=!1,_e.type=Fe.pixelType,_e.pLinear=Fe.pLinear,_e.width=s.columns,_e.height=s.lines}const se={idx:new Array(3)};for(let Me=0;Me<s.inputChannels.length;++Me){const _e=ce[Me];for(let Fe=0;Fe<de.length;++Fe){const Ze=de[Fe];_e.name==Ze.name&&(_e.compression=Ze.compression,Ze.index>=0&&(se.idx[Ze.index]=Me),_e.offset=Me)}}let ue,Ae,ve;if(te.acCompressedSize>0)switch(te.acCompression){case 0:ue=new Uint16Array(te.totalAcUncompressedCount),re(s.array,m,x,te.acCompressedSize,ue,te.totalAcUncompressedCount);break;case 1:const Me=s.array.slice(x.value,x.value+te.totalAcUncompressedCount),_e=Po(Me);ue=new Uint16Array(_e.buffer),x.value+=te.totalAcUncompressedCount;break}if(te.dcCompressedSize>0){const Me={array:s.array,offset:x,size:te.dcCompressedSize};Ae=new Uint16Array(me(Me).buffer),x.value+=te.dcCompressedSize}if(te.rleRawSize>0){const Me=s.array.slice(x.value,x.value+te.rleCompressedSize),_e=Po(Me);ve=le(_e.buffer),x.value+=te.rleCompressedSize}let Ee=0;const Le=new Array(ce.length);for(let Me=0;Me<Le.length;++Me)Le[Me]=new Array;for(let Me=0;Me<s.lines;++Me)for(let _e=0;_e<ce.length;++_e)Le[_e].push(Ee),Ee+=ce[_e].width*s.type*2;se.idx[0]!==void 0&&ce[se.idx[0]]&&X(se,Le,ce,ue,Ae,W);for(let Me=0;Me<ce.length;++Me){const _e=ce[Me];if(!_e.decoded)switch(_e.compression){case 2:let Fe=0,Ze=0;for(let et=0;et<s.lines;++et){let pt=Le[Me][Fe];for(let tt=0;tt<_e.width;++tt){for(let je=0;je<2*_e.type;++je)W[pt++]=ve[Ze+je*_e.width*_e.height];Ze++}Fe++}break;case 1:pe(Me,Le,ce,ue,Ae,W);break;default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(W.buffer)}function $e(s,m){const x=new Uint8Array(s);let W=0;for(;x[m.value+W]!=0;)W+=1;const te=new TextDecoder().decode(x.slice(m.value,m.value+W));return m.value=m.value+W+1,te}function Lt(s,m,x){const W=new TextDecoder().decode(new Uint8Array(s).slice(m.value,m.value+x));return m.value=m.value+x,W}function er(s,m){const x=He(s,m),W=ft(s,m);return[x,W]}function ut(s,m){const x=ft(s,m),W=ft(s,m);return[x,W]}function He(s,m){const x=s.getInt32(m.value,!0);return m.value=m.value+4,x}function ft(s,m){const x=s.getUint32(m.value,!0);return m.value=m.value+4,x}function Mt(s,m){const x=s[m.value];return m.value=m.value+1,x}function ot(s,m){const x=s.getUint8(m.value);return m.value=m.value+1,x}const nt=function(s,m){let x;return"getBigInt64"in DataView.prototype?x=Number(s.getBigInt64(m.value,!0)):x=s.getUint32(m.value+4,!0)+Number(s.getUint32(m.value,!0)<<32),m.value+=8,x};function qe(s,m){const x=s.getFloat32(m.value,!0);return m.value+=4,x}function fr(s,m){return uo.toHalfFloat(qe(s,m))}function Te(s){const m=(s&31744)>>10,x=s&1023;return(s>>15?-1:1)*(m?m===31?x?NaN:1/0:Math.pow(2,m-15)*(1+x/1024):6103515625e-14*(x/1024))}function Bt(s,m){const x=s.getUint16(m.value,!0);return m.value+=2,x}function Ne(s,m){return Te(Bt(s,m))}function De(s,m,x,W){const te=x.value,de=[];for(;x.value<te+W-1;){const N=$e(m,x),he=He(s,x),ce=ot(s,x);x.value+=3;const se=He(s,x),ue=He(s,x);de.push({name:N,pixelType:he,pLinear:ce,xSampling:se,ySampling:ue})}return x.value+=1,de}function ze(s,m){const x=qe(s,m),W=qe(s,m),te=qe(s,m),de=qe(s,m),N=qe(s,m),he=qe(s,m),ce=qe(s,m),se=qe(s,m);return{redX:x,redY:W,greenX:te,greenY:de,blueX:N,blueY:he,whiteX:ce,whiteY:se}}function Be(s,m){const x=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],W=ot(s,m);return x[W]}function Xe(s,m){const x=He(s,m),W=He(s,m),te=He(s,m),de=He(s,m);return{xMin:x,yMin:W,xMax:te,yMax:de}}function we(s,m){const x=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],W=ot(s,m);return x[W]}function Ye(s,m){const x=["ENVMAP_LATLONG","ENVMAP_CUBE"],W=ot(s,m);return x[W]}function Qe(s,m){const x=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],W=["ROUND_DOWN","ROUND_UP"],te=ft(s,m),de=ft(s,m),N=ot(s,m);return{xSize:te,ySize:de,levelMode:x[N&15],roundingMode:W[N>>4]}}function dt(s,m){const x=qe(s,m),W=qe(s,m);return[x,W]}function mt(s,m){const x=qe(s,m),W=qe(s,m),te=qe(s,m);return[x,W,te]}function St(s,m,x,W,te){if(W==="string"||W==="stringvector"||W==="iccProfile")return Lt(m,x,te);if(W==="chlist")return De(s,m,x,te);if(W==="chromaticities")return ze(s,x);if(W==="compression")return Be(s,x);if(W==="box2i")return Xe(s,x);if(W==="envmap")return Ye(s,x);if(W==="tiledesc")return Qe(s,x);if(W==="lineOrder")return we(s,x);if(W==="float")return qe(s,x);if(W==="v2f")return dt(s,x);if(W==="v3f")return mt(s,x);if(W==="int")return He(s,x);if(W==="rational")return er(s,x);if(W==="timecode")return ut(s,x);if(W==="preview")return x.value+=te,"skipped";x.value+=te}function Rt(s,m){const x=Math.log2(s);return m=="ROUND_DOWN"?Math.floor(x):Math.ceil(x)}function gt(s,m,x){let W=0;switch(s.levelMode){case"ONE_LEVEL":W=1;break;case"MIPMAP_LEVELS":W=Rt(Math.max(m,x),s.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return W}function it(s,m,x,W){const te=new Array(s);for(let de=0;de<s;de++){const N=1<<de;let he=m/N|0;W=="ROUND_UP"&&he*N<m&&(he+=1);const ce=Math.max(he,1);te[de]=(ce+x-1)/x|0}return te}function kt(){const s=this,m=s.offset,x={value:0};for(let W=0;W<s.tileCount;W++){const te=He(s.viewer,m),de=He(s.viewer,m);m.value+=8,s.size=ft(s.viewer,m);const N=te*s.blockWidth,he=de*s.blockHeight;s.columns=N+s.blockWidth>s.width?s.width-N:s.blockWidth,s.lines=he+s.blockHeight>s.height?s.height-he:s.blockHeight;const ce=s.columns*s.totalBytes,ue=s.size<s.lines*ce?s.uncompress(s):Se(s);m.value+=s.size;for(let Ae=0;Ae<s.lines;Ae++){const ve=Ae*s.columns*s.totalBytes;for(let Ee=0;Ee<s.inputChannels.length;Ee++){const Le=pr.channels[Ee].name,Me=s.channelByteOffsets[Le]*s.columns,_e=s.decodeChannels[Le];if(_e===void 0)continue;x.value=ve+Me;const Fe=(s.height-(1+he+Ae))*s.outLineWidth;for(let Ze=0;Ze<s.columns;Ze++){const et=Fe+(Ze+N)*s.outputChannels+_e;s.byteArray[et]=s.getter(ue,x)}}}}}function Ht(){const s=this,m=s.offset,x={value:0};for(let W=0;W<s.height/s.blockHeight;W++){const te=He(s.viewer,m)-pr.dataWindow.yMin;s.size=ft(s.viewer,m),s.lines=te+s.blockHeight>s.height?s.height-te:s.blockHeight;const de=s.columns*s.totalBytes,he=s.size<s.lines*de?s.uncompress(s):Se(s);m.value+=s.size;for(let ce=0;ce<s.blockHeight;ce++){const se=W*s.blockHeight,ue=ce+s.scanOrder(se);if(ue>=s.height)continue;const Ae=ce*de,ve=(s.height-1-ue)*s.outLineWidth;for(let Ee=0;Ee<s.inputChannels.length;Ee++){const Le=pr.channels[Ee].name,Me=s.channelByteOffsets[Le]*s.columns,_e=s.decodeChannels[Le];if(_e!==void 0){x.value=Ae+Me;for(let Fe=0;Fe<s.columns;Fe++){const Ze=ve+Fe*s.outputChannels+_e;s.byteArray[Ze]=s.getter(he,x)}}}}}}function dr(s,m,x){const W={};if(s.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");W.version=s.getUint8(4);const te=s.getUint8(5);W.spec={singleTile:!!(te&2),longName:!!(te&4),deepFormat:!!(te&8),multiPart:!!(te&16)},x.value=8;let de=!0;for(;de;){const N=$e(m,x);if(N==="")de=!1;else{const he=$e(m,x),ce=ft(s,x),se=St(s,m,x,he,ce);se===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${he}'.`):W[N]=se}}if((te&-7)!=0)throw console.error("THREE.EXRHeader:",W),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return W}function tr(s,m,x,W,te,de){const N={size:0,viewer:m,array:x,offset:W,width:s.dataWindow.xMax-s.dataWindow.xMin+1,height:s.dataWindow.yMax-s.dataWindow.yMin+1,inputChannels:s.channels,channelByteOffsets:{},shouldExpand:!1,scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:_r};switch(s.compression){case"NO_COMPRESSION":N.blockHeight=1,N.uncompress=Se;break;case"RLE_COMPRESSION":N.blockHeight=1,N.uncompress=Pe;break;case"ZIPS_COMPRESSION":N.blockHeight=1,N.uncompress=me;break;case"ZIP_COMPRESSION":N.blockHeight=16,N.uncompress=me;break;case"PIZ_COMPRESSION":N.blockHeight=32,N.uncompress=Ve;break;case"PXR24_COMPRESSION":N.blockHeight=16,N.uncompress=Ie;break;case"DWAA_COMPRESSION":N.blockHeight=32,N.uncompress=rt;break;case"DWAB_COMPRESSION":N.blockHeight=256,N.uncompress=rt;break;default:throw new Error("EXRLoader.parse: "+s.compression+" is unsupported")}const he={};for(const ve of s.channels)switch(ve.name){case"Y":case"R":case"G":case"B":case"A":he[ve.name]=!0,N.type=ve.pixelType}let ce=!1,se=!1;if(he.R&&he.G&&he.B)N.outputChannels=4;else if(he.Y)N.outputChannels=1;else throw new Error("EXRLoader.parse: file contains unsupported data channels.");switch(N.outputChannels){case 4:de==Cr?(ce=!he.A,N.format=Cr,N.colorSpace=_r,N.outputChannels=4,N.decodeChannels={R:0,G:1,B:2,A:3}):de==Jr?(N.format=Jr,N.colorSpace=_r,N.outputChannels=2,N.decodeChannels={R:0,G:1}):de==yo?(N.format=yo,N.colorSpace=_r,N.outputChannels=1,N.decodeChannels={R:0}):se=!0;break;case 1:de==Cr?(ce=!0,N.format=Cr,N.colorSpace=_r,N.outputChannels=4,N.shouldExpand=!0,N.decodeChannels={Y:0}):de==Jr?(N.format=Jr,N.colorSpace=_r,N.outputChannels=2,N.shouldExpand=!0,N.decodeChannels={Y:0}):de==yo?(N.format=yo,N.colorSpace=_r,N.outputChannels=1,N.decodeChannels={Y:0}):se=!0;break;default:se=!0}if(se)throw new Error("EXRLoader.parse: invalid output format for specified file.");if(N.type==1)switch(te){case Ko:N.getter=Ne;break;case sr:N.getter=Bt;break}else if(N.type==2)switch(te){case Ko:N.getter=qe;break;case sr:N.getter=fr}else throw new Error("EXRLoader.parse: unsupported pixelType "+N.type+" for "+s.compression+".");N.columns=N.width;const ue=N.width*N.height*N.outputChannels;switch(te){case Ko:N.byteArray=new Float32Array(ue),ce&&N.byteArray.fill(1,0,ue);break;case sr:N.byteArray=new Uint16Array(ue),ce&&N.byteArray.fill(15360,0,ue);break;default:console.error("THREE.EXRLoader: unsupported type: ",te);break}let Ae=0;for(const ve of s.channels)N.decodeChannels[ve.name]!==void 0&&(N.channelByteOffsets[ve.name]=Ae),Ae+=ve.pixelType*2;if(N.totalBytes=Ae,N.outLineWidth=N.width*N.outputChannels,s.lineOrder==="INCREASING_Y"?N.scanOrder=ve=>ve:N.scanOrder=ve=>N.height-1-ve,s.spec.singleTile){N.blockHeight=s.tiles.ySize,N.blockWidth=s.tiles.xSize;const ve=gt(s.tiles,N.width,N.height),Ee=it(ve,N.width,s.tiles.xSize,s.tiles.roundingMode),Le=it(ve,N.height,s.tiles.ySize,s.tiles.roundingMode);N.tileCount=Ee[0]*Le[0];for(let Me=0;Me<ve;Me++)for(let _e=0;_e<Le[Me];_e++)for(let Fe=0;Fe<Ee[Me];Fe++)nt(m,W);N.decode=kt.bind(N)}else{N.blockWidth=N.width;const ve=Math.ceil(N.height/N.blockHeight);for(let Ee=0;Ee<ve;Ee++)nt(m,W);N.decode=Ht.bind(N)}return N}const Er={value:0},Hr=new DataView(r),xo=new Uint8Array(r),pr=dr(Hr,r,Er),rr=tr(pr,Hr,xo,Er,this.type,this.outputFormat);if(rr.decode(),rr.shouldExpand){const s=rr.byteArray;if(this.outputFormat==Cr)for(let m=0;m<s.length;m+=4)s[m+2]=s[m+1]=s[m];else if(this.outputFormat==Jr)for(let m=0;m<s.length;m+=2)s[m+1]=s[m]}return{header:pr,width:rr.width,height:rr.height,data:rr.byteArray,format:rr.format,colorSpace:rr.colorSpace,type:this.type}}setDataType(r){return this.type=r,this}setOutputFormat(r){return this.outputFormat=r,this}load(r,t,a,o){function n(c,d){c.colorSpace=d.colorSpace,c.minFilter=mr,c.magFilter=mr,c.generateMipmaps=!1,c.flipY=!1,t&&t(c,d)}return super.load(r,n,a,o)}}function rc(){const{gl:e,scene:r}=It();return f.useEffect(()=>{let t=!1;const a=new gs(e);a.compileEquirectangularShader();let o=null;const n=new tc;return n.setDataType(sr),n.load(Ps,c=>{if(t){c.dispose();return}c.mapping=xs,o=a.fromEquirectangular(c),c.dispose(),r.environment=o.texture,r.environmentRotation.set(0,Math.PI*.5,0),$a()},c=>{t||(c.lengthComputable&&c.total>0?Ka(Math.min(.95,c.loaded/c.total)):Ka(.45))},c=>{t||(console.error("[APEX Studio] Failed to load Cycles HDRI:",c),$a())}),()=>{t=!0,r.environment&&o&&r.environment===o.texture&&(r.environment=null),o?.dispose(),a.dispose()}},[e,r]),null}function oc({cover:e,quality:r,activeShot:t,overrideLighting:a,pointerRef:o,reducedMotion:n}){const{accent:c}=f.useContext(Pr),d=f.useRef(null),u=f.useRef(null),v=f.useRef(null),b=f.useMemo(()=>{const T=new kr;return T.position.set(.88,.34,1.34),T},[]),g=f.useMemo(()=>{const T=new kr;return T.position.set(.88,.36,-1.24),T},[]),p=f.useRef(new ke(2.4,9.8,3.2)),h=f.useRef(new ke(4.6,2.2,4.4)),y=f.useRef(new Ge("#faf6ef")),L=f.useMemo(()=>new Ge("#eef4ff"),[]),R=f.useMemo(()=>new Ge("#ffd8b8"),[]),i=f.useRef(new ke(999,999,999)),E=f.useRef(-1),{gl:G}=It();return f.useEffect(()=>{const T=G.shadowMap.autoUpdate;return G.shadowMap.autoUpdate=!1,G.shadowMap.needsUpdate=!0,()=>{G.shadowMap.autoUpdate=T}},[G]),bt((T,J)=>{const A=S.cabinFocus;d.current&&(d.current.color.copy(c.value).lerp(R,A),d.current.position.set(V.lerp(-2.9,-.22,A),V.lerp(.92,1.12,A),V.lerp(-4.8,-.24,A)),d.current.distance=V.lerp(8.8,3,A),d.current.intensity=1.25*S.coveBrightness+A*.92);const Y=Math.min(J,.05),O=1-Math.exp(-Y*2.4),j=a??Kr[t].lighting,U=T.clock.elapsedTime,C=T.camera.position,D=Math.atan2(C.x,C.z),Q=Math.PI*.5,K=n?Q:Q+.16*Math.sin(D-.62)+.015*Math.sin(U*.4);T.scene.environmentRotation.y=V.damp(T.scene.environmentRotation.y,K,4,Y);const B=n?0:o.current.x,H=n?0:o.current.y;if(u.current){const M=(e?.88:j.keyIntensity)*S.keyIntensityMul,_=e?2.4:j.keyPosition[0],w=e?9.8:j.keyPosition[1],P=e?3.2:j.keyPosition[2];p.current.set(_+B*.45,w+H*.25,P-B*.25),u.current.position.lerp(p.current,O),u.current.intensity=V.lerp(u.current.intensity,M,O)}if(v.current){const M=n?1:.98+.02*Math.sin(U*.5),_=e?V.lerp(4.6,.16,A):j.rimAccentPosition[0],w=e?V.lerp(1.85,1.14,A):j.rimAccentPosition[1],P=e?V.lerp(4.4,-.48,A):j.rimAccentPosition[2],k=e?V.lerp(.16,.76,A):j.rimAccentIntensity;h.current.set(_+B*.3*(1-A),w+H*.15*(1-A),P),y.current.set(e?"#fbf7f1":j.rimAccentColor).lerp(L,A),v.current.distance=V.lerp(9.5,2.6,A),v.current.position.lerp(h.current,A>.05?.35:O),v.current.color.lerp(y.current,O),v.current.intensity=V.lerp(v.current.intensity,k*M,A>.05?.35:O)}if(r.tier!=="low"){const M=u.current!==null&&u.current.position.distanceToSquared(i.current)>4e-4,_=!e||S.studioBreakup>.004||S.floorFracture>.004||S.trackReveal>.004||S.brickShatter>.004||S.journey>.94||!ee.stoneLanded[3]||We.active||ee.carEnergy>.004||lt.shockEnergy>.004||M,w=r.tier==="medium"?1/30:1/60;A<.56&&_&&(U-E.current>=w-.001||U<E.current)&&(E.current=U,G.shadowMap.needsUpdate=!0,u.current&&i.current.copy(u.current.position))}}),l.jsxs(l.Fragment,{children:[l.jsx(rc,{}),l.jsx("ambientLight",{intensity:.035,color:"#d6d3ce"}),l.jsx("directionalLight",{ref:u,position:[2.4,9.8,3.2],intensity:.86,color:"#fbfdff",castShadow:r.tier!=="low","shadow-mapSize-width":r.shadowMapSize,"shadow-mapSize-height":r.shadowMapSize,"shadow-camera-left":-7.8,"shadow-camera-right":7.8,"shadow-camera-top":7.8,"shadow-camera-bottom":-7.8,"shadow-camera-near":2,"shadow-camera-far":23,"shadow-bias":-22e-5,"shadow-normalBias":.025,"shadow-radius":3.5}),l.jsx("pointLight",{ref:v,position:[4.6,1.85,4.4],intensity:.16,distance:9.5,decay:2,color:"#fbf7f1"}),l.jsx("primitive",{object:b}),l.jsx("primitive",{object:g}),l.jsx("spotLight",{position:[2.75,.4,1.36],target:b,angle:.27,penumbra:.85,intensity:2.65,distance:3.6,decay:2,color:"#f3f6fb"}),l.jsx("spotLight",{position:[2.75,.42,-1.24],target:g,angle:.27,penumbra:.85,intensity:2.9,distance:3.8,decay:2,color:"#f3f6fb"}),l.jsx("pointLight",{ref:d,position:[-2.9,.92,-4.8],intensity:1.25,distance:8.8,decay:2})]})}function ac({engineering:e}){const r=f.useRef([]);return bt(()=>{if(!e.active||!e.showHotspots)return;const t=e.explodeProgressRef.current;for(let a=0;a<Oo.length;a++){const o=r.current[a];if(!o)continue;const n=Oo[a],c=po(t,n.hotspotWindow[0],n.hotspotWindow[1]);o.position.set(n.hotspotBase[0]+n.hotspotExplodeOffset[0]*c,n.hotspotBase[1]+n.hotspotExplodeOffset[1]*c,n.hotspotBase[2]+n.hotspotExplodeOffset[2]*c)}}),!e.active||!e.showHotspots?null:l.jsx("group",{name:"engineering-3d-hotspots",children:Oo.map((t,a)=>{const o=e.selectedSubsystem===t.id,n=e.hoveredSubsystem===t.id,c=e.selectedSubsystem!==null&&!o&&!n;return l.jsx("group",{ref:d=>{r.current[a]=d},position:t.hotspotBase,children:l.jsx(ys,{center:!0,zIndexRange:[8,2],style:{pointerEvents:"none"},children:l.jsxs("button",{type:"button",className:["eng-pin",o?"eng-pin--active":"",n?"eng-pin--hovered":"",c?"eng-pin--dimmed":""].filter(Boolean).join(" "),"aria-label":`Inspect ${t.title}`,"aria-pressed":o,onClick:d=>{d.stopPropagation(),e.onSelectSubsystem(o?null:t.id)},onMouseEnter:()=>e.onHoverSubsystem(t.id),onMouseLeave:()=>e.onHoverSubsystem(null),onFocus:()=>e.onHoverSubsystem(t.id),onBlur:()=>e.onHoverSubsystem(null),children:[l.jsx("span",{className:"eng-pin__ring","aria-hidden":"true"}),l.jsx("span",{className:"eng-pin__dot","aria-hidden":"true"}),l.jsxs("span",{className:"eng-pin__tag",children:[l.jsx("span",{className:"eng-pin__index",children:t.index}),l.jsx("span",{className:"eng-pin__label",children:t.shortLabel})]})]})})},t.id)})})}function nc(e,r){const t={value:-4},a={value:1},o={value:0},n={value:new ke(.56,.58,1.48)},c={value:new Ge("#c2c1b9")},d={value:new Ge("#e4e3db")},u={value:new Ge("#5b5d5a")},v={value:new Ge("#e4e3db")},b={value:new Ge("#5b5d5a")},g={value:.08},p={value:-8},h={value:1},y={value:new ke(.45,.75,1.15)},L={value:0},R={value:1.5},i={value:0},E={value:new jo(0,0,0,0)},G={value:[new ke(.76,.31,1.17),new ke(-.76,.31,1.17),new ke(.76,.31,-1.28),new ke(-.76,.31,-1.28)]},T={value:new jo(.205,.205,.195,.195)},J={value:0},A={value:0},Y={value:0},O={value:0},j={value:1.5},U={value:new co},C=r??{value:new Ge("#e0a25e")},D=256,Q=new Uint16Array(D*4),K=new _n(Q,D,1,Cr,sr);K.minFilter=K.magFilter=mr,K.needsUpdate=!0;const B=new Ge,{toHalfFloat:H,fromHalfFloat:M}=uo;for(const _ of e.materialRecords){const{material:w,isOpticalEmissive:P,subsystemId:k}=_,z=w.name==="Material_Chassis_Paint",$=w.name.includes("Glass")||w.name.includes("Taillight_Housing")||w.transparent,ne=w.name==="Material_Disc_Static",ie=w.name==="Material_Caliper_Dynamic",Z=ne||ie,ae=w.name==="Material_Rim_Primary"||w.name==="Material_Rim_Centerlock",xe=w.name==="Material_Exterior_Weissach_Dynamic",F=w.name==="Material_Exterior_LowerAero_Dynamic",I=w.name==="Material_Tire_Static",re=w.name==="Material_Exterior_ExhaustTips_Dynamic",q=w.name==="Material_Headlight_Emissive",oe=!P&&!$,Re=k==="wheels-pccb",le=k==="aerodynamics",X=k==="weissach-body",pe=k==="powertrain"||re,ye=Re?"sw":le?"sa":X?"sb":pe?"sp":"sc",Ce=Z?.86:ae?.74:xe?.44:I?.22:F?.08:.14,ge=Z?.18:ae?.34:F?.92:z?.86:.68,Oe=Z?.16:ae?.32:F?.88:xe?.56:.78,Ue=z?1:F?.22:xe?.35:0,fe=z||xe,Se=ne||ie||ae||I,Pe=ne?"giDisc":ie?"giCal":ae?"giRim":re?"giExh":F?"giAero":xe?"giWss":I?"giT":"giB";w.customProgramCacheKey=()=>`apex-pt-v14-${z?"paint":q?"pdls":"std"}-${oe?Pe:"nogi"}-${ye}${fe?"-hov":""}`,w.onBeforeCompile=me=>{me.uniforms.uScan=p,z&&(me.uniforms.uPaintEdge=t,me.uniforms.uOldPaint={value:K},me.uniforms.uSplashProgress=a,me.uniforms.uSplashActive=o,me.uniforms.uSplashOrigin=n,me.uniforms.uOldColor=c,me.uniforms.uOldFlopHighlight=d,me.uniforms.uOldFlopShadow=u,me.uniforms.uFlopHighlight=v,me.uniforms.uFlopShadow=b,me.uniforms.uFlakeSparkle=g),oe&&(me.uniforms.uAoStrength=h,me.uniforms.uAccent=C,me.uniforms.uHoverTime=i,me.uniforms.uFocusZone=Y,me.uniforms.uFocusIntensity=O,me.uniforms.uFocusSweep=j,me.uniforms.uCarInvMatrix=U),fe&&(me.uniforms.uHoverPos=y,me.uniforms.uHoverEnergy=L,me.uniforms.uHoverSweep=R,me.uniforms.uHoodHover=J),Se&&(me.uniforms.uWheelHeat=E,me.uniforms.uDiscCenters=G,me.uniforms.uDiscRadii=T),re&&(me.uniforms.uDrsHeat=A);const Ve=["varying float vHeight;",z?"varying float vPanel;":"",q?`#ifndef USE_COLOR
  attribute vec4 color;
#endif
varying vec3 vPdlsWeight;`:"",oe?`#ifndef USE_COLOR
  attribute vec4 color;
#endif
varying vec3 vCyclesGi;
varying vec3 vApexWorldNormal;
varying vec3 vApexWorldPos;`:""].filter(Boolean).join(`
`),Ie=["#include <project_vertex>","vec3 apexWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;","vHeight = apexWorldPos.y;",z?"vPanel = apexWorldPos.z + 0.36 * apexWorldPos.y;":"",q?"vPdlsWeight = color.rgb;":"",oe?`vCyclesGi = color.rgb;
vApexWorldPos = apexWorldPos;
vApexWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`:""].filter(Boolean).join(`
`);me.vertexShader=`${Ve}
${me.vertexShader.replace("#include <project_vertex>",Ie)}`;let $e=`${["varying float vHeight;","uniform float uScan;",z?`varying float vPanel;
uniform float uPaintEdge;
uniform sampler2D uOldPaint;
uniform float uSplashProgress;
uniform float uSplashActive;
uniform vec3 uSplashOrigin;
uniform vec3 uOldColor;
uniform vec3 uOldFlopHighlight;
uniform vec3 uOldFlopShadow;
uniform vec3 uFlopHighlight;
uniform vec3 uFlopShadow;
uniform float uFlakeSparkle;

float apexPaintHash3(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float apexPaintNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = apexPaintHash3(i);
  float n100 = apexPaintHash3(i + vec3(1.0, 0.0, 0.0));
  float n010 = apexPaintHash3(i + vec3(0.0, 1.0, 0.0));
  float n110 = apexPaintHash3(i + vec3(1.0, 1.0, 0.0));
  float n001 = apexPaintHash3(i + vec3(0.0, 0.0, 1.0));
  float n101 = apexPaintHash3(i + vec3(1.0, 0.0, 1.0));
  float n011 = apexPaintHash3(i + vec3(0.0, 1.0, 1.0));
  float n111 = apexPaintHash3(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}`:"",q?"varying vec3 vPdlsWeight;":"",oe?`varying vec3 vCyclesGi;
varying vec3 vApexWorldNormal;
varying vec3 vApexWorldPos;
uniform float uAoStrength;
uniform vec3 uAccent;
uniform float uHoverTime;
uniform float uFocusZone;
uniform float uFocusIntensity;
uniform float uFocusSweep;
uniform mat4 uCarInvMatrix;
${fe?`uniform vec3 uHoverPos;
uniform float uHoverEnergy;
uniform float uHoverSweep;
uniform float uHoodHover;`:""}
${Se?`uniform vec4 uWheelHeat;
uniform vec3 uDiscCenters[4];
uniform vec4 uDiscRadii;`:""}
${re?"uniform float uDrsHeat;":""}

// Jimenez Multi-Bounce Path-Traced Diffuse AO: preserves chromatic luminosity on light paint curves
vec3 apexMultiBounceAO(float ao, vec3 albedo) {
  vec3 a = 2.0404 * albedo - 0.3324;
  vec3 b = -4.7951 * albedo + 0.6417;
  vec3 c = 2.7552 * albedo + 0.6903;
  return max(vec3(ao), ((ao * a + b) * ao + c) * ao);
}
${ne?`float pccbHash2(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float pccbNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(pccbHash2(i), pccbHash2(i + vec2(1.0, 0.0)), f.x),
    mix(pccbHash2(i + vec2(0.0, 1.0)), pccbHash2(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}`:""}`:""].filter(Boolean).join(`
`)}
${me.fragmentShader}`;if(q&&($e=$e.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          totalEmissiveRadiance *= vPdlsWeight;`)),z&&($e=$e.replace("#include <map_fragment>",`// 1. Authentic 3-Tone Porsche Metallic Flop (facing brilliance -> core -> deep grazing lacquer)
          vec3 pWn = normalize(vApexWorldNormal);
          vec3 pView = normalize(cameraPosition - vApexWorldPos);
          float pNdv = clamp(dot(pWn, pView), 0.0, 1.0);
          float flopBright = smoothstep(0.42, 0.94, pNdv);
          float flopDeep = pow(max(0.0, 1.0 - pNdv), 2.15);

          vec3 newPigment = mix(diffuseColor.rgb, uFlopHighlight, flopBright * 0.42);
          newPigment = mix(newPigment, uFlopShadow, flopDeep * 0.56);

          float splashCrestMask = 0.0;
          float splashWetWake = 0.0;
          if (uSplashActive > 0.002 && uSplashProgress < 0.999) {
            vec3 oldPigment = mix(uOldColor, uOldFlopHighlight, flopBright * 0.42);
            oldPigment = mix(oldPigment, uOldFlopShadow, flopDeep * 0.56);

            // Explosive 3D turbulent organic liquid splash front expanding from front fender crest!
            vec3 pRel = vApexWorldPos - uSplashOrigin;
            float rSplash = length(pRel * vec3(1.08, 1.24, 0.86));
            float nMacro = apexPaintNoise3(vApexWorldPos * 2.35 + vec3(0.0, uSplashProgress * 1.1, -uSplashProgress * 1.6));
            float nFine  = apexPaintNoise3(vApexWorldPos * 6.4 - vec3(uSplashProgress * 1.8, 0.0, 0.0));
            float liquidFingers = (nMacro - 0.5) * 0.62 + (nFine - 0.5) * 0.24;

            float frontR = mix(-0.28, 5.25, smoothstep(0.0, 0.84, uSplashProgress));
            float band = frontR - (rSplash + liquidFingers);

            // Organic pre-splash splatter droplets racing slightly ahead of the liquid front!
            float aheadZone = smoothstep(-0.46, -0.10, band) * (1.0 - smoothstep(-0.08, 0.04, band));
            float dropField = apexPaintNoise3(vApexWorldPos * 16.5 + vec3(2.3, 4.1, 1.7));
            float leadBeads = smoothstep(0.68, 0.84, dropField) * aheadZone;

            float coatMask = clamp(max(smoothstep(-0.14, 0.10, band), leadBeads), 0.0, 1.0);
            diffuseColor.rgb = mix(oldPigment, newPigment, coatMask);

            // Razor-crisp wet liquid meniscus crest + freshly poured glossy lacquer wake (ZERO milky washout!)
            float envFade = 1.0 - smoothstep(0.76, 0.98, uSplashProgress);
            float crestNorm = band / 0.038;
            splashCrestMask = (exp(-(crestNorm * crestNorm)) + leadBeads * 0.45) * envFade;
            splashWetWake = smoothstep(-0.04, 0.14, band) * exp(-max(0.0, band) * 1.65) * envFade;
          } else {
            diffuseColor.rgb = newPigment;
          }
          #include <map_fragment>`)),oe){const Lt=ne?`
          // 5. Photorealistic Nürburgring Blackbody Thermal PCCB Carbon-Ceramic Brake Rotor Glow!
          vec3 pccbThermalEmit = vec3(0.0);
          float maxWH = max(max(uWheelHeat.x, uWheelHeat.y), max(uWheelHeat.z, uWheelHeat.w));
          if (maxWH > 0.002) {
            float d0 = dot(vApexWorldPos - uDiscCenters[0], vApexWorldPos - uDiscCenters[0]);
            float d1 = dot(vApexWorldPos - uDiscCenters[1], vApexWorldPos - uDiscCenters[1]);
            float d2 = dot(vApexWorldPos - uDiscCenters[2], vApexWorldPos - uDiscCenters[2]);
            float d3 = dot(vApexWorldPos - uDiscCenters[3], vApexWorldPos - uDiscCenters[3]);

            vec3 discCenter = uDiscCenters[0];
            float discRad = uDiscRadii.x;
            float cornerHeat = uWheelHeat.x;
            float bestD = d0;
            if (d1 < bestD) { bestD = d1; discCenter = uDiscCenters[1]; discRad = uDiscRadii.y; cornerHeat = uWheelHeat.y; }
            if (d2 < bestD) { bestD = d2; discCenter = uDiscCenters[2]; discRad = uDiscRadii.z; cornerHeat = uWheelHeat.z; }
            if (d3 < bestD) { bestD = d3; discCenter = uDiscCenters[3]; discRad = uDiscRadii.w; cornerHeat = uWheelHeat.w; }

            if (cornerHeat > 0.002) {
              vec2 dYZ = vApexWorldPos.yz - discCenter.yz;
              float rNorm = length(dYZ) / max(0.08, discRad);
              float ang = atan(dYZ.y, dYZ.x);

              // Cool dark titanium center bell (rNorm < 0.50); blazing swept carbon-ceramic friction band (0.55..0.97)
              float innerBellFade = smoothstep(0.47, 0.59, rNorm);
              float outerRimCool = 1.0 - smoothstep(0.92, 1.03, rNorm) * 0.32;
              float corePeakBand = exp(-pow((rNorm - 0.76) / 0.165, 2.0));

              // Real Porsche cross-drilled curved 4-hole spiral cooling clusters (18 sectors around rotor!)
              float spiralAng = ang + rNorm * 0.62;
              float sectorCoord = fract((spiralAng / 6.2831853 + 1.0) * 18.0) - 0.5;
              float ringCoord = fract(clamp((rNorm - 0.54) / 0.40, 0.0, 0.999) * 4.0) - 0.5;
              float holeDist = length(vec2(sectorCoord * 1.18, ringCoord * 1.05));
              float drillHole = 1.0 - smoothstep(0.16, 0.24, holeDist);
              float holeRimSuperheat = (1.0 - smoothstep(0.21, 0.34, holeDist)) * (1.0 - drillHole);

              // Fine concentric carbon-ceramic pad scoring grooves + organic ceramic mineral heat mottle
              float grooves = 0.88 + 0.12 * sin(rNorm * 135.0 + pccbNoise(vec2(rNorm * 22.0, ang * 4.0)) * 2.4);
              float mottle = 0.84 + 0.26 * pccbNoise(dYZ * 26.0 + vec2(uHoverTime * 0.18, -uHoverTime * 0.12));
              // Slight pad-wake thermal hotspot sweeping clockwise out of caliper contact zone
              float caliperWake = 0.88 + 0.16 * cos(ang - 0.55);
              float thermalShimmer = 0.96 + 0.04 * sin(uHoverTime * 5.2 + rNorm * 16.0);

              float localTemp = cornerHeat * innerBellFade * outerRimCool * (0.64 + 0.46 * corePeakBand) * grooves * mottle * caliperWake;
              localTemp = clamp(localTemp + holeRimSuperheat * cornerHeat * innerBellFade * 0.14, 0.0, 1.18);

              // Physically grounded Nürburgring blackbody ramp: deep iron-cherry -> fiery crimson -> molten orange-amber
              // Darken cool bright-metallic rotor reflection across the heated band first so AgX renders true rich incandescent red-orange!
              vec3 darkCherry  = vec3(0.58, 0.014, 0.001);
              vec3 trackRed    = vec3(2.28, 0.095, 0.004);
              vec3 moltenAmber = vec3(3.65, 0.44, 0.022);

              vec3 blackbody = mix(vec3(0.0), darkCherry, smoothstep(0.02, 0.34, localTemp));
              blackbody = mix(blackbody, trackRed, smoothstep(0.28, 0.68, localTemp));
              blackbody = mix(blackbody, moltenAmber, smoothstep(0.62, 1.08, localTemp));

              // Punch crisp jet-black cross-drilled cooling channels straight through the glowing ceramic face!
              float holeMask = mix(1.0, 0.06, drillHole * innerBellFade);
              pccbThermalEmit = blackbody * holeMask * thermalShimmer;

              // Suppress cold grey metallic specular across incandescent band + deepen cross-drilled cooling holes
              float bandSuppress = mix(1.0, 0.14, cornerHeat * innerBellFade);
              outgoingLight *= bandSuppress * mix(1.0, 0.24, drillHole * innerBellFade * cornerHeat);
            }
          }`:ie||ae||I?`
          // 5. Restrained per-corner warm molten-orange bounce strictly on inward rotor-facing faces!
          //    Keeps outer forged magnesium spokes crisp metallic gunmetal just like the concept render.
          float maxWH = max(max(uWheelHeat.x, uWheelHeat.y), max(uWheelHeat.z, uWheelHeat.w));
          if (maxWH > 0.002) {
            float d0 = length(vApexWorldPos - uDiscCenters[0]);
            float d1 = length(vApexWorldPos - uDiscCenters[1]);
            float d2 = length(vApexWorldPos - uDiscCenters[2]);
            float d3 = length(vApexWorldPos - uDiscCenters[3]);

            vec3 nearCenter = uDiscCenters[0];
            float nearDist = d0;
            float nearHeat = uWheelHeat.x;
            if (d1 < nearDist) { nearDist = d1; nearCenter = uDiscCenters[1]; nearHeat = uWheelHeat.y; }
            if (d2 < nearDist) { nearDist = d2; nearCenter = uDiscCenters[2]; nearHeat = uWheelHeat.z; }
            if (d3 < nearDist) { nearDist = d3; nearCenter = uDiscCenters[3]; nearHeat = uWheelHeat.w; }

            if (nearHeat > 0.002 && nearDist < 0.66) {
              vec3 toRotor = normalize(nearCenter - vApexWorldPos);
              vec3 wnThermal = normalize(vApexWorldNormal);
              float faceRotor = ${ie?"saturate(dot(wnThermal, toRotor) * 0.65 + 0.35)":"smoothstep(0.18, 0.92, dot(wnThermal, toRotor))"};
              float radAtten = exp(-nearDist * nearDist * ${ie?"9.5":ae?"8.5":"7.5"}) * nearHeat;
              vec3 moltenBounce = vec3(1.55, 0.26, 0.028);
              reflectedLight.directDiffuse += diffuseColor.rgb * moltenBounce * faceRotor * radAtten * ${ie?"0.46":ae?"0.12":"0.09"};
              reflectedLight.directSpecular += moltenBounce * faceRotor * radAtten * ${ie?"0.28":ae?"0.10":"0.04"};
            }
          }`:re?`
          // 5. Authentic Titanium Exhaust Thermal Bluing / Violet-Gold Heat-Tint Iridescence on DRS/Engine Hover
          if (uDrsHeat > 0.002) {
            vec3 exWn = normalize(vApexWorldNormal);
            vec3 exView = normalize(cameraPosition - vApexWorldPos);
            float exFr = pow(1.0 - saturate(dot(exWn, exView)), 2.2);
            vec3 tiHeatTint = mix(vec3(0.88, 0.42, 0.14), vec3(0.28, 0.34, 0.96), smoothstep(0.18, 0.78, exFr));
            reflectedLight.directSpecular += tiHeatTint * (0.28 + 0.55 * exFr) * uDrsHeat;
            reflectedLight.directDiffuse += vec3(0.95, 0.24, 0.04) * 0.16 * uDrsHeat;
          }`:"";$e=$e.replace("#include <aomap_fragment>",`#include <aomap_fragment>
          {
            // Unpack 3-channel Blender Cycles Path-Traced GI:
            // x = Macro Studio AO (0.85m), y = Micro-Cavity Crevice AO (0.14m), z = Overhead Sky Visibility
            float macroRaw = smoothstep(0.02, 0.84, vCyclesGi.x);
            float microRaw = smoothstep(0.04, 0.78, vCyclesGi.y);
            float skyRaw   = smoothstep(0.03, 0.82, vCyclesGi.z);

            float macroOcc = mix(1.0, mix(${Ce.toFixed(2)}, 1.0, macroRaw), uAoStrength);
            float microOcc = mix(1.0, mix(0.28, 1.0, microRaw), uAoStrength * ${ge.toFixed(2)});
            float skyOcc   = mix(1.0, mix(${Math.min(.86,Ce+.06).toFixed(2)}, 1.0, skyRaw), uAoStrength * ${Oe.toFixed(2)});

            float combinedOcc = macroOcc * microOcc;

            // 1. Multi-Bounce Path-Traced Indirect Diffuse
            vec3 multiBounce = apexMultiBounceAO(macroOcc, diffuseColor.rgb) * microOcc;
            reflectedLight.indirectDiffuse *= multiBounce;

            // 2. Directional Overhead Specular & Clearcoat Occlusion
            #if defined( USE_CLEARCOAT )
              clearcoatSpecularIndirect *= mix(1.0, skyOcc * microOcc, ${Oe.toFixed(2)});
            #endif
            #if defined( USE_ENVMAP ) && defined( STANDARD )
              float bakedDotNV = saturate( dot( geometryNormal, geometryViewDir ) );
              float specOcc = computeSpecularOcclusion( bakedDotNV, combinedOcc, material.roughness );
              reflectedLight.indirectSpecular *= mix(1.0, specOcc * skyOcc, ${Oe.toFixed(2)});
            #endif

            // 3. Real-Time Path-Traced Floor-to-Body Indirect Radiosity Bounce
            float bounceW = ${Ue.toFixed(2)} * uAoStrength;
            if (bounceW > 0.01) {
              vec3 wn = normalize(vApexWorldNormal);
              float downFace = saturate(-wn.y * 0.78 + 0.24);
              float nearFloor = exp(-max(0.0, vHeight) * 2.35);
              float rearBias = smoothstep(0.85, -1.65, vApexWorldPos.z);
              vec3 floorBounceCol = mix(vec3(0.038, 0.040, 0.044), uAccent * 0.085, 0.16 + 0.36 * rearBias);
              reflectedLight.indirectDiffuse += diffuseColor.rgb * floorBounceCol * downFace * nearFloor * macroOcc * bounceW;
            }
            ${fe?`
            // 4. Pure Automotive Studio Hover Awakening + Crisp Titanium Lip Catch near Lifted Weissach Hood
            if (uHoverEnergy > 0.002 || uHoverSweep < 1.32 || uHoodHover > 0.002) {
              vec3 hWn = normalize(vApexWorldNormal);
              vec3 hView = normalize(cameraPosition - vApexWorldPos);
              float hNdv = saturate(dot(hWn, hView));
              float hFresnel = pow(1.0 - hNdv, 3.0);

              float hDist = length(vApexWorldPos - uHoverPos);
              float hSoftPool = exp(-hDist * hDist * 0.85) * uHoverEnergy;
              vec3 wandPos = uHoverPos + hView * 1.45 + vec3(0.0, 1.25, 0.0);
              vec3 wandL = normalize(wandPos - vApexWorldPos);
              vec3 wandH = normalize(wandL + hView);
              float wandBroad = pow(saturate(dot(hWn, wandH)), ${z?"22.0":"16.0"});
              float wandSharp = pow(saturate(dot(hWn, wandH)), ${z?"96.0":"52.0"});
              vec3 studioTint = mix(vec3(0.98, 0.99, 1.0), uAccent, 0.16);

              reflectedLight.directSpecular += studioTint * (wandBroad * 0.20 * hSoftPool + wandSharp * 0.30 * hSoftPool + hFresnel * (0.09 * uHoverEnergy + 0.13 * hSoftPool)) * macroOcc;
              reflectedLight.indirectDiffuse += diffuseColor.rgb * studioTint * 0.04 * hSoftPool * macroOcc;

              // Subtle cool titanium-white precision specular rim catching front fender/hood bevels when hood lifts
              if (uHoodHover > 0.002 && vApexWorldPos.z > 0.72 && abs(vApexWorldPos.x) < 0.78) {
                float hoodBayProx = exp(-pow((vApexWorldPos.z - 1.56) / 0.62, 2.0)) * smoothstep(0.48, 0.76, vApexWorldPos.y);
                reflectedLight.directSpecular += vec3(0.84, 0.92, 1.0) * hFresnel * hoodBayProx * uHoodHover * 0.34;
              }

              if (uHoverSweep < 1.32) {
                float diagCoord = vApexWorldPos.z + vApexWorldPos.y * 0.65;
                float sweepPos = mix(3.2, -2.4, clamp(uHoverSweep, 0.0, 1.0));
                float sweepEnv = smoothstep(0.0, 0.20, uHoverSweep) * (1.0 - smoothstep(0.75, 1.22, uHoverSweep));
                float sweepBroad = exp(-pow((diagCoord - sweepPos) * 1.35, 2.0)) * sweepEnv;
                reflectedLight.directSpecular += studioTint * sweepBroad * (0.06 + 0.22 * hFresnel) * macroOcc;
              }
            }
            ${z?`
            // 4b. Directional Metallic/Mica Micro-Flake Glint + Liquid-Paint Splash Meniscus Specular Crest!
            {
              vec3 flkWn = normalize(vApexWorldNormal);
              vec3 flkView = normalize(cameraPosition - vApexWorldPos);
              float flkFr = pow(max(0.0, 1.0 - saturate(dot(flkWn, flkView))), 2.8);

              if (uFlakeSparkle > 0.01) {
                vec3 flakeCell = floor(vApexWorldPos * 310.0);
                float f1 = apexPaintHash3(flakeCell);
                float f2 = apexPaintHash3(flakeCell + vec3(19.7, 7.3, 41.1));
                vec3 flakeN = normalize(flkWn + (vec3(f1, f2, fract(f1 * 7.3)) - 0.5) * 0.28);
                vec3 keyDir = normalize(vec3(0.24, 0.92, 0.30));
                float glint = pow(saturate(dot(flakeN, normalize(keyDir + flkView))), 42.0);
                float sparkle = smoothstep(0.66, 0.98, f1) * glint * uFlakeSparkle;
                vec3 flakeTint = mix(uFlopHighlight, vec3(1.0), 0.52);
                reflectedLight.directSpecular += flakeTint * sparkle * 0.42 * macroOcc;
              }

              // Rich glossy clearcoat meniscus specular ridge + freshly-poured wet lacquer sheen!
              if (splashCrestMask > 0.002 || splashWetWake > 0.002) {
                vec3 liquidSpecCol = mix(uFlopHighlight * 1.55, vec3(1.0, 0.99, 0.98), 0.36);
                reflectedLight.directSpecular += liquidSpecCol * (splashCrestMask * (0.72 + 1.25 * flkFr) + splashWetWake * (0.22 + 0.48 * flkFr));
                reflectedLight.indirectDiffuse += uFlopHighlight * splashCrestMask * 0.18;
              }
            }`:""}`:""}
            ${ie||ae||I||re?Lt:""}

            // 6. Photographic Chiaroscuro Spotlight Isolation + Sculpted Studio Rim-Blade Highlight!
            //    Dims non-focused bodywork gracefully into deep obsidian twilight while the active
            //    real Porsche GLB subsystem gleams at 100% with crisp silver-titanium studio edge polish.
            if (uFocusIntensity > 0.005 && uFocusZone > 0.5) {
              vec3 carPos = (uCarInvMatrix * vec4(vApexWorldPos, 1.0)).xyz;
              vec3 fWn = normalize(vApexWorldNormal);
              vec3 fView = normalize(cameraPosition - vApexWorldPos);
              float fNdv = saturate(dot(fWn, fView));
              float fRim = pow(max(0.0, 1.0 - fNdv), 2.85);
              float focusMask = 0.0;
              vec3 rimTint = vec3(0.92, 0.96, 1.0);
              float rimGain = 0.36;

              if (uFocusZone < 1.5) {
                // Zone 1: Weissach CFRP Hood, Front Carbon Splitter & PDLS+ Nose
                float frontHood = ${X?"smoothstep(0.32, 0.72, carPos.z)":"0.0"};
                float frontNose = smoothstep(1.18, 1.62, carPos.z) * (1.0 - smoothstep(0.72, 0.98, carPos.y));
                focusMask = max(frontHood, frontNose);
                rimTint = vec3(0.92, 0.96, 1.0);
                rimGain = ${xe?"0.68":F?"0.45":"0.32"};
              } else if (uFocusZone < 2.5) {
                // Zone 2: Telescoped Front-Left Forged Wheel, Guards Red Caliper & Blazing 750°C PCCB Rotor
                float isFrontLeftWheel = ${Re?"smoothstep(0.18, 0.42, carPos.x) * smoothstep(0.18, 0.48, carPos.z)":"0.0"};
                float archLip = (1.0 - smoothstep(0.38, 0.76, length(carPos - vec3(0.84, 0.44, 1.18)))) * 0.45;
                focusMask = max(isFrontLeftWheel, archLip);
                rimTint = ${ie?"vec3(1.0, 0.42, 0.16)":"vec3(0.94, 0.97, 1.0)"};
                rimGain = ${ae?"0.48":ie?"0.55":I?"0.26":"0.16"};
              } else if (uFocusZone < 3.5) {
                // Zone 3: Active Carbon Swan-Neck DRS Wing & Rear Engine Louver Deck
                float isWingDeck = ${le?"1.0":"0.0"};
                float rearDeckHalo = smoothstep(-1.35, -1.78, carPos.z) * smoothstep(0.66, 0.96, carPos.y) * 0.55;
                focusMask = max(isWingDeck, rearDeckHalo);
                rimTint = vec3(0.94, 0.97, 1.0);
                rimGain = ${le?"0.64":"0.22"};
              } else {
                // Zone 4: 4.0L Flat-Six Brushed Titanium Twin Exhausts, Carbon Diffuser & Molten Engine Louvers
                float isPower = ${pe?"1.0":"0.0"};
                float isRearDiffuser = ${F?"smoothstep(-1.38, -1.86, carPos.z) * (1.0 - smoothstep(0.46, 0.74, carPos.y))":"0.0"};
                float isEngineDeck = ${le?"1.0 - smoothstep(0.86, 1.06, carPos.y)":"0.0"};
                float tailGlowZone = smoothstep(-1.72, -2.12, carPos.z) * (1.0 - smoothstep(0.68, 0.94, carPos.y)) * 0.48;
                focusMask = max(max(isPower, isRearDiffuser), max(isEngineDeck, tailGlowZone));
                rimTint = ${re?"vec3(1.0, 0.78, 0.48)":"vec3(1.0, 0.56, 0.28)"};
                rimGain = ${re?"0.88":F?"0.46":"0.24"};
              }

              // Chiaroscuro Dimming on non-focused car bodywork (moody obsidian twilight, keeps rich clearcoat depth!)
              float dimT = (1.0 - focusMask) * uFocusIntensity;
              float diffKeep = mix(1.0, 0.36, dimT);
              float specKeep = mix(1.0, 0.56, dimT);
              reflectedLight.directDiffuse *= diffKeep;
              reflectedLight.indirectDiffuse *= diffKeep;
              reflectedLight.directSpecular *= specKeep;
              reflectedLight.indirectSpecular *= specKeep;
              #if defined( USE_CLEARCOAT )
                clearcoatSpecularIndirect *= specKeep;
                clearcoatSpecularDirect *= specKeep;
              #endif

              // Crisp Photographic Studio Rim-Blade & One-Shot Optical Glint strictly on the isolated subsystem!
              if (focusMask > 0.01) {
                float fPow = focusMask * uFocusIntensity;
                float glint = 0.0;
                if (uFocusSweep < 1.32) {
                  float sweepCoord = (carPos.z + carPos.y * 0.65 + carPos.x * 0.45) * 0.25 + 0.5;
                  float sDist = (sweepCoord - clamp(uFocusSweep, 0.0, 1.0)) * 7.5;
                  float sEnv = smoothstep(0.0, 0.16, uFocusSweep) * (1.0 - smoothstep(0.76, 1.24, uFocusSweep));
                  glint = exp(-sDist * sDist) * sEnv * 0.65;
                }
                reflectedLight.directSpecular += rimTint * (fRim * rimGain + glint) * fPow * (0.45 + 0.55 * macroOcc);
                reflectedLight.indirectDiffuse += diffuseColor.rgb * rimTint * 0.08 * fPow * macroOcc;
              }
            }
          }`),ne?$e=$e.replace("#include <opaque_fragment>",`{
              ${Lt}
              outgoingLight += pccbThermalEmit;
            }
            float gap = abs(vHeight - uScan);
            outgoingLight += vec3(1.0, 0.043, 0.009) * (6.0 * exp(-gap * 126.0) + 0.36 * exp(-gap * 13.0));
            #include <opaque_fragment>`):$e=$e.replace("#include <opaque_fragment>",`float gap = abs(vHeight - uScan);
            outgoingLight += vec3(1.0, 0.043, 0.009) * (6.0 * exp(-gap * 126.0) + 0.36 * exp(-gap * 13.0));
            #include <opaque_fragment>`)}else $e=$e.replace("#include <opaque_fragment>",`float gap = abs(vHeight - uScan);
          outgoingLight += vec3(1.0, 0.043, 0.009) * (6.0 * exp(-gap * 126.0) + 0.36 * exp(-gap * 13.0));
          #include <opaque_fragment>`);me.fragmentShader=$e},w.needsUpdate=!0}return{scan:p,aoStrength:h,hoverPos:y,hoverEnergy:L,hoverSweep:R,hoverTime:i,wheelHeat:E,discCenters:G,discRadii:T,hoodHover:J,drsHeat:A,focusZone:Y,focusIntensity:O,focusSweep:j,carInvMatrix:U,splashProgress:a,splashActive:o,splashOrigin:n,flopHighlight:v,flopShadow:b,flakeSparkle:g,oldColor:c,oldFlopHighlight:d,oldFlopShadow:u,setFinishColors(_,w,P){v.value.set(_),b.value.set(w),g.value=P},run(_,w,P){c.value.set(_),d.value.set(w??_),u.value.set(P??_),a.value=0,o.value=1;const k=B.set(_).toArray();for(let z=0;z<D;z++){const $=(z+.5)/D*8-4,ne=V.smoothstep($-t.value,-.21,.21);for(let ie=0;ie<3;ie++){const Z=z*4+ie;Q[Z]=H(V.lerp(M(Q[Z]),k[ie],ne))}}K.needsUpdate=!0,t.value=3.4},advance(_){if(a.value=_,o.value=_<.999?1:0,t.value===-4)return;const w=V.smoothstep(_,0,.76);t.value=V.lerp(3.4,-4,w)},dispose(){K.dispose()},stop(){t.value=-4,a.value=1,o.value=0}}}function lr(e,r){const t=Math.sin(e*127.1+r*311.7)*43758.5453123;return t-Math.floor(t)}function sc(e=256){const r=document.createElement("canvas");r.width=e,r.height=e;const t=r.getContext("2d");if(t){const o=t.createImageData(e,e),n=o.data;for(let c=0;c<e;c++)for(let d=0;d<e;d++){const u=(c*e+d)*4,v=lr(d,c)*2-1,b=lr(d+73,c+151)*2-1;n[u]=Math.round(128+v*18),n[u+1]=Math.round(128+b*18),n[u+2]=250,n[u+3]=255}t.putImageData(o,0,0)}const a=new Yt(r);return a.wrapS=Et,a.wrapT=Et,a.repeat.set(28,28),a.colorSpace=br,a.needsUpdate=!0,a}function ic(e=256){const r=document.createElement("canvas");r.width=e,r.height=e;const t=r.getContext("2d"),a=document.createElement("canvas");a.width=e,a.height=e;const o=a.getContext("2d"),n=document.createElement("canvas");n.width=e,n.height=e;const c=n.getContext("2d");if(t&&o&&c){const b=t.createImageData(e,e),g=o.createImageData(e,e),p=c.createImageData(e,e),h=b.data,y=g.data,L=p.data,R=e/8;for(let i=0;i<e;i++)for(let E=0;E<e;E++){const G=Math.floor(E/R),T=Math.floor(i/R),J=E%R/R,A=i%R/R,O=(G+T&3)<2,j=O?J:A,U=O?A:J,C=Math.sin(j*Math.PI),D=.72+.28*Math.sin(U*Math.PI),Q=.94+.06*Math.sin(U*Math.PI*10),K=O?24+54*Math.pow(C,.75)*D*Q:15+22*Math.pow(C,.85)*D*Q,B=Math.max(10,Math.min(115,Math.round(K*.98))),H=Math.max(10,Math.min(118,Math.round(K*1))),M=Math.max(12,Math.min(126,Math.round(K*1.05))),_=Math.round(O?92+(1-C)*76:142+(1-C)*74),w=O?Math.cos(J*Math.PI)*38:Math.cos(A*Math.PI)*10,P=O?Math.cos(A*Math.PI)*10:Math.cos(J*Math.PI)*38,k=(i*e+E)*4;h[k]=B,h[k+1]=H,h[k+2]=M,h[k+3]=255,y[k]=_,y[k+1]=_,y[k+2]=_,y[k+3]=255,L[k]=Math.max(0,Math.min(255,Math.round(128+w))),L[k+1]=Math.max(0,Math.min(255,Math.round(128+P))),L[k+2]=242,L[k+3]=255}t.putImageData(b,0,0),o.putImageData(g,0,0),c.putImageData(p,0,0)}const d=new Yt(r),u=new Yt(a),v=new Yt(n);for(const b of[d,u,v])b.wrapS=Et,b.wrapT=Et,b.repeat.set(2.4,2.4),b.anisotropy=8,b.needsUpdate=!0;return d.colorSpace=qt,u.colorSpace=br,v.colorSpace=br,{albedo:d,roughness:u,normal:v}}function cc(e=256){const r=document.createElement("canvas");r.width=e,r.height=e;const t=r.getContext("2d");if(t){const o=t.createImageData(e,e),n=o.data;for(let c=0;c<e;c++)for(let d=0;d<e;d++){const u=(c*e+d)*4,v=(lr(d,c)-.5)*26,b=(lr(d+41,c+97)-.5)*26,g=Math.sin(c/e*Math.PI*32)*10;n[u]=Math.max(0,Math.min(255,Math.round(128+v))),n[u+1]=Math.max(0,Math.min(255,Math.round(128+b+g))),n[u+2]=246,n[u+3]=255}t.putImageData(o,0,0)}const a=new Yt(r);return a.wrapS=Et,a.wrapT=Et,a.repeat.set(10,10),a.colorSpace=br,a.needsUpdate=!0,a}function lc(e=512){const r=document.createElement("canvas");r.width=e,r.height=e;const t=r.getContext("2d");if(t){t.fillStyle="#747474",t.fillRect(0,0,e,e);for(let c=0;c<160;c++){const d=lr(c,1.3)*e,u=lr(c,7.9)*e,v=26+lr(c,19.7)*84,b=Math.round(114+(lr(c,41.1)-.5)*52),g=t.createRadialGradient(d,u,2,d,u,v);g.addColorStop(0,`rgba(${b}, ${b}, ${b}, 0.24)`),g.addColorStop(1,`rgba(${b}, ${b}, ${b}, 0)`),t.fillStyle=g,t.beginPath(),t.arc(d,u,v,0,Math.PI*2),t.fill()}const o=t.getImageData(0,0,e,e),n=o.data;for(let c=0;c<n.length;c+=4){const d=(lr(c*.13,c*.29)-.5)*14,u=Math.max(78,Math.min(156,Math.round(n[c]+d)));n[c]=u,n[c+1]=u,n[c+2]=u}t.putImageData(o,0,0)}const a=new Yt(r);return a.wrapS=Et,a.wrapT=Et,a.repeat.set(5,5),a.colorSpace=br,a.needsUpdate=!0,a}function uc(e=512,r=1024){const t=document.createElement("canvas");t.width=e,t.height=r;const a=t.getContext("2d");if(a){a.clearRect(0,0,e,r),a.save(),a.translate(e*.5,r*.5),a.scale(1,r/e);const n=a.createRadialGradient(0,0,e*.08,0,0,e*.43);n.addColorStop(0,"rgba(0, 0, 0, 0.94)"),n.addColorStop(.52,"rgba(0, 0, 0, 0.74)"),n.addColorStop(.78,"rgba(0, 0, 0, 0.24)"),n.addColorStop(1,"rgba(0, 0, 0, 0.0)"),a.fillStyle=n,a.beginPath(),a.arc(0,0,e*.44,0,Math.PI*2),a.fill(),a.restore()}const o=new Yt(t);return o.colorSpace=qt,o.needsUpdate=!0,o}function fc(e=1024){const r=document.createElement("canvas");r.width=e,r.height=e;const t=r.getContext("2d"),a=document.createElement("canvas");a.width=e,a.height=e;const o=a.getContext("2d"),n=e*.5,c=e*.5,d=e*.49;if(t&&o){t.fillStyle="#aeb5c0",t.fillRect(0,0,e,e),o.fillStyle="#5a5a5a",o.fillRect(0,0,e,e);for(let h=d*.46;h<d*.99;h+=1.5){const y=(lr(h*.7,5.1)-.5)*44,L=Math.sin(h*.16)*16,R=Math.max(115,Math.min(228,Math.round(172+y+L)));t.strokeStyle=`rgb(${R}, ${R+2}, ${R+6})`,t.lineWidth=1.6,t.beginPath(),t.arc(n,c,h,0,Math.PI*2),t.stroke();const i=Math.max(54,Math.min(132,Math.round(84-y*.55)));o.strokeStyle=`rgb(${i}, ${i}, ${i})`,o.lineWidth=1.6,o.beginPath(),o.arc(n,c,h,0,Math.PI*2),o.stroke()}for(let h=0;h<16;h++){const y=h/16*Math.PI*2,L=(h+.55)/16*Math.PI*2;t.fillStyle=h%2===0?"rgba(255, 255, 255, 0.045)":"rgba(18, 20, 26, 0.05)",t.beginPath(),t.moveTo(n,c),t.arc(n,c,d,y,L),t.closePath(),t.fill()}const b=14;for(let h=0;h<b;h++){const y=h/b*Math.PI*2;for(let L=0;L<5;L++){const R=L/4,i=d*(.55+R*.36),E=y+R*.24,G=n+Math.cos(E)*i,T=c+Math.sin(E)*i,J=e*.0085;t.fillStyle="#c4cbd6",t.beginPath(),t.arc(G,T,J*1.28,0,Math.PI*2),t.fill(),t.fillStyle="#090a0d",t.beginPath(),t.arc(G,T,J,0,Math.PI*2),t.fill(),o.fillStyle="#e8e8e8",o.beginPath(),o.arc(G,T,J*1.05,0,Math.PI*2),o.fill()}}const g=d*.48,p=t.createRadialGradient(n,c,g*.2,n,c,g);p.addColorStop(0,"#1e2127"),p.addColorStop(.84,"#2c3038"),p.addColorStop(1,"#101216"),t.fillStyle=p,t.beginPath(),t.arc(n,c,g,0,Math.PI*2),t.fill(),o.fillStyle="#9a9a9a",o.beginPath(),o.arc(n,c,g,0,Math.PI*2),o.fill();for(let h=0;h<10;h++){const y=h/10*Math.PI*2,L=n+Math.cos(y)*(g*.94),R=c+Math.sin(y)*(g*.94);t.fillStyle="#adb4bf",t.beginPath(),t.arc(L,R,e*.012,0,Math.PI*2),t.fill(),t.fillStyle="#191c22",t.beginPath(),t.arc(L,R,e*.0055,0,Math.PI*2),t.fill()}t.strokeStyle="#3c4048",t.lineWidth=e*.012,t.beginPath(),t.arc(n,c,d*.99,0,Math.PI*2),t.stroke()}const u=new Yt(r);u.colorSpace=qt,u.anisotropy=8,u.needsUpdate=!0;const v=new Yt(a);return v.colorSpace=br,v.anisotropy=8,v.needsUpdate=!0,{diffuse:u,roughness:v}}function dc(){const t=document.createElement("canvas");t.width=1024,t.height=384;const a=t.getContext("2d");if(a){a.fillStyle="#040609",a.fillRect(0,0,1024,384);const n=a.createLinearGradient(0,0,0,384);n.addColorStop(0,"#0a0f18"),n.addColorStop(.18,"#05070b"),n.addColorStop(1,"#030406"),a.fillStyle=n,a.fillRect(0,0,1024,384),a.strokeStyle="rgba(255, 255, 255, 0.14)",a.lineWidth=1.5,a.beginPath(),a.moveTo(28,62),a.lineTo(996,62),a.moveTo(318,82),a.lineTo(318,354),a.moveTo(712,82),a.lineTo(712,354),a.stroke(),a.font='600 18px "JetBrains Mono", monospace',a.fillStyle="#8cbef5",a.textAlign="left",a.fillText("TRACK PRECISION · WEISSACH",34,42),a.font='700 26px "JetBrains Mono", monospace',a.fillStyle="#f5f8fc",a.textAlign="center",a.fillText("LAP 01   6:49.328",1024*.5,44),a.font='600 17px "JetBrains Mono", monospace',a.fillStyle="#ff3d3d",a.textAlign="right",a.fillText("DRS ACTIVE",990,42),a.strokeStyle="rgba(180, 206, 240, 0.34)",a.lineWidth=2,a.beginPath(),a.roundRect(126,118,88,186,26),a.stroke(),a.strokeStyle="rgba(255, 255, 255, 0.14)",a.beginPath(),a.roundRect(142,158,56,84,14),a.stroke();const c=[{x:108,y:152,bar:"2.0",temp:"88°C",align:"right"},{x:232,y:152,bar:"2.0",temp:"87°C",align:"left"},{x:108,y:274,bar:"2.1",temp:"92°C",align:"right"},{x:232,y:274,bar:"2.1",temp:"91°C",align:"left"}];for(const b of c)a.fillStyle="#3890f5",a.fillRect(b.align==="right"?115:217,b.y-24,9,44),a.textAlign=b.align,a.font='700 24px "JetBrains Mono", monospace',a.fillStyle="#ffffff",a.fillText(b.bar,b.x-(b.align==="right"?6:-6),b.y-4),a.font='500 16px "JetBrains Mono", monospace',a.fillStyle="#89c0ff",a.fillText(b.temp,b.x-(b.align==="right"?6:-6),b.y+18);a.textAlign="center",a.font='500 14px "JetBrains Mono", monospace',a.fillStyle="rgba(220, 230, 245, 0.58)",a.fillText("MICHELIN CUP 2 R · BAR / °C",170,344);const d=[[412,296],[374,266],[362,224],[386,178],[438,152],[486,122],[546,108],[608,122],[652,156],[662,198],[626,222],[588,206],[562,246],[526,274],[472,294],[412,296]];a.strokeStyle="rgba(232, 240, 252, 0.88)",a.lineWidth=4.5,a.lineJoin="round",a.lineCap="round",a.beginPath(),d.forEach(([b,g],p)=>p===0?a.moveTo(b,g):a.lineTo(b,g)),a.stroke(),a.strokeStyle="#ff3838",a.lineWidth=5.5,a.beginPath();for(let b=4;b<=8;b++){const[g,p]=d[b];b===4?a.moveTo(g,p):a.lineTo(g,p)}a.stroke(),a.fillStyle="#ffffff",a.beginPath(),a.arc(608,122,8.5,0,Math.PI*2),a.fill(),a.strokeStyle="#ff3838",a.lineWidth=3,a.stroke(),a.textAlign="center",a.font='600 15px "JetBrains Mono", monospace',a.fillStyle="rgba(220, 232, 248, 0.72)",a.fillText("NÜRBURGRING NORDSCHLEIFE · 20.8 KM",515,344);const u=868,v=204;for(const b of[34,68,100])a.strokeStyle=b===100?"rgba(255, 255, 255, 0.34)":"rgba(255, 255, 255, 0.14)",a.lineWidth=1.5,a.beginPath(),a.arc(u,v,b,0,Math.PI*2),a.stroke();a.strokeStyle="rgba(255, 255, 255, 0.16)",a.beginPath(),a.moveTo(u-106,v),a.lineTo(u+106,v),a.moveTo(u,v-106),a.lineTo(u,v+106),a.stroke(),a.fillStyle="rgba(255, 56, 56, 0.24)",a.beginPath(),a.arc(u+42,v-26,22,0,Math.PI*2),a.fill(),a.fillStyle="#ff3838",a.beginPath(),a.arc(u+42,v-26,7.5,0,Math.PI*2),a.fill(),a.font='700 20px "JetBrains Mono", monospace',a.fillStyle="#f5f8fc",a.fillText("1.72 G  MAX",u,344)}const o=new Yt(t);return o.colorSpace=qt,o.anisotropy=8,o.needsUpdate=!0,o}function pc(){const t=document.createElement("canvas");t.width=1024,t.height=288;const a=t.getContext("2d");a&&(a.fillStyle="#030508",a.fillRect(0,0,1024,288),a.strokeStyle="rgba(235, 242, 255, 0.22)",a.lineWidth=2,a.beginPath(),a.arc(178,152,98,Math.PI*.78,Math.PI*2.22),a.stroke(),a.strokeStyle="#5eb0ff",a.lineWidth=5,a.beginPath(),a.arc(178,152,98,Math.PI*.78,Math.PI*1.72),a.stroke(),a.textAlign="center",a.font='700 44px "JetBrains Mono", monospace',a.fillStyle="#ffffff",a.fillText("94°C",178,158),a.font='600 15px "JetBrains Mono", monospace',a.fillStyle="#8cc2ff",a.fillText("OIL TEMP",178,186),a.fillStyle="rgba(230, 238, 250, 0.65)",a.fillText("H2O 89°C · 4.2 BAR",178,224),["#3ad96a","#3ad96a","#3ad96a","#f2c94c","#f2c94c","#ff3b30","#ff3b30","#ff3b30"].forEach((c,d)=>{a.fillStyle=c,a.beginPath(),a.roundRect(708+d*32,34,22,10,4),a.fill()}),a.strokeStyle="rgba(235, 242, 255, 0.22)",a.lineWidth=2,a.beginPath(),a.arc(844,158,98,Math.PI*.78,Math.PI*2.22),a.stroke(),a.strokeStyle="#ff3838",a.lineWidth=5,a.beginPath(),a.arc(844,158,98,Math.PI*.78,Math.PI*1.94),a.stroke(),a.textAlign="center",a.font='800 54px "JetBrains Mono", monospace',a.fillStyle="#ffffff",a.fillText("284",844,162),a.font='600 16px "JetBrains Mono", monospace',a.fillStyle="rgba(220, 232, 248, 0.72)",a.fillText("KM/H · PDK 4",844,192),a.fillStyle="#ff4646",a.font='700 16px "JetBrains Mono", monospace',a.fillText("TRACK · DRS",844,224));const o=new Yt(t);return o.colorSpace=qt,o.anisotropy=8,o.needsUpdate=!0,o}function hc(){const r=document.createElement("canvas");r.width=512,r.height=512;const t=r.getContext("2d"),a=512*.5,o=512*.5;if(t){t.fillStyle="#08090c",t.fillRect(0,0,512,512),t.strokeStyle="rgba(235, 240, 248, 0.35)",t.lineWidth=6,t.beginPath(),t.arc(a,o,220,0,Math.PI*2),t.stroke();for(let c=0;c<60;c++){const d=c/60*Math.PI*2-Math.PI*.5,u=c%5===0,v=u?176:196,b=214;t.strokeStyle=c===0?"#ff3232":u?"#f4f7fc":"rgba(220, 228, 240, 0.48)",t.lineWidth=c===0?8:u?5:2,t.beginPath(),t.moveTo(a+Math.cos(d)*v,o+Math.sin(d)*v),t.lineTo(a+Math.cos(d)*b,o+Math.sin(d)*b),t.stroke()}t.strokeStyle="#ff3030",t.lineWidth=7,t.lineCap="round",t.beginPath(),t.moveTo(a-28,o+16),t.lineTo(a+148,o-86),t.stroke(),t.fillStyle="#d8dee8",t.beginPath(),t.arc(a,o,14,0,Math.PI*2),t.fill()}const n=new Yt(r);return n.colorSpace=qt,n.anisotropy=4,n.needsUpdate=!0,n}function mc(){const e=sc(),r=ic(),t=cc(),a=lc(),o=uc(),n=fc(),c=dc(),d=pc(),u=hc();return{metallicFlakeNormal:e,carbonWeaveAlbedo:r.albedo,carbonWeaveRoughness:r.roughness,carbonWeaveNormal:r.normal,tireRubberNormal:t,studioFloorRoughness:a,chassisContactShadow:o,brakeDiscBrushed:n.diffuse,brakeDiscRoughness:n.roughness,pcmTelemetryScreen:c,clusterDigitalScreen:d,sportChronoDial:u,dispose:()=>{e.dispose(),r.albedo.dispose(),r.roughness.dispose(),r.normal.dispose(),t.dispose(),a.dispose(),o.dispose(),n.diffuse.dispose(),n.roughness.dispose(),c.dispose(),d.dispose(),u.dispose()}}}const vc={exhaustTitanium:"#b8c0cd"};function gc(e){if(e instanceof zo){const t=e.clone();return t.vertexColors=!1,t}const r=e;return new zo({name:e.name,color:r.color?r.color.clone():new Ge("#ffffff"),map:r.map??null,normalMap:r.normalMap??null,normalScale:r.normalScale?r.normalScale.clone():new Ct(1,1),roughnessMap:r.roughnessMap??null,metalnessMap:r.metalnessMap??null,aoMap:r.aoMap??null,alphaMap:r.alphaMap??null,metalness:r.metalness??.5,roughness:r.roughness??.5,transparent:e.transparent,opacity:e.opacity,alphaTest:e.alphaTest,side:e.side,vertexColors:!1})}function xc(e,r){const t=e,a=[t.map,t.normalMap,t.roughnessMap,t.metalnessMap,t.emissiveMap];for(const o of a)o&&(o.anisotropy=r,o.needsUpdate=!0)}function yc(e,r){const t={chassisPaint:[],weissachCarbon:[],lowerAero:[],rims:[],calipers:[],headlights:[],taillights:[],cabinGlass:[],doorGlassL:[],cockpitScreens:[],tachoDials:[]},a=new Map,o=new Map,n={};let c=0;const d=new Set(["Group_Exterior","Group_Dynamics","Group_Interior","Group_PowerTrain","Group_Suspension","Node_Hood","Node_Door_L","Node_Door_R","Node_Wind_DRS","Wheel_Node_FL","Wheel_Node_FR","Wheel_R"]);return e.traverse(u=>{if(u.name&&d.has(u.name)&&(n[u.name]=u),!(u instanceof Xt)||u.userData.isXrayGhost)return;c+=1;const v=u.name||"";o.set(u,u.material);const g=(Array.isArray(u.material)?u.material:[u.material]).map(h=>{if(!h)return h;const y=h.name||"",L=v==="Signal_Front_Emissive"?"front-drl":v.includes("Signal_Side")?"side-signal":v==="Door_Glass_L"?"door-glass-l":v==="Interior_Tacho_Needle"?"tacho-needle":"std",R=`${y}::${L}`;if(a.has(R))return a.get(R);const i=gc(h);if(xc(i,r.anisotropy),L==="front-drl")i.map=null,i.color.set("#ffffff"),i.emissive.set("#f4f7fc"),i.emissiveIntensity=2.6,i.metalness=0,i.roughness=.06,i.toneMapped=!1,t.headlights.push(i);else if(L==="tacho-needle")i.color.set("#ef1c26"),i.emissive.set("#c4121a"),i.emissiveIntensity=.72,i.metalness=.1,i.roughness=.25,t.tachoDials.push(i);else if(y==="Material_Chassis_Paint")i.color.set("#bfc0b9"),i.metalness=.34,i.roughness=.135,i.clearcoat=1,i.clearcoatRoughness=.018,i.ior=1.52,i.reflectivity=.98,i.envMapIntensity=1.48,i.normalMap=r.textures.metallicFlakeNormal,i.normalScale.set(.003,.003),t.chassisPaint.push(i);else if(y==="Material_Exterior_Weissach_Dynamic"||y==="Material_Carbon_Trim_Static")i.map=r.textures.carbonWeaveAlbedo,i.roughnessMap=r.textures.carbonWeaveRoughness,i.normalMap=r.textures.carbonWeaveNormal,i.normalScale.set(.34,.34),i.color.set(y==="Material_Exterior_Weissach_Dynamic"?"#d8dde6":"#aeb4bf"),i.metalness=.2,i.roughness=.42,i.clearcoat=.96,i.clearcoatRoughness=.055,i.ior=1.52,i.envMapIntensity=1.58,t.weissachCarbon.push(i);else if(y==="Material_Exterior_LowerAero_Dynamic")i.map=null,i.color.set("#08090c"),i.metalness=.08,i.roughness=.38,i.clearcoat=.22,i.clearcoatRoughness=.24,i.envMapIntensity=.56,i.normalMap=r.textures.carbonWeaveNormal,i.normalScale.set(.22,.22),t.lowerAero.push(i);else if(y==="Material_Rim_Primary")i.color.set("#7e8694"),i.metalness=.72,i.roughness=.26,i.clearcoat=.32,i.clearcoatRoughness=.14,i.envMapIntensity=2.35,t.rims.push(i);else if(y==="Material_Rim_Centerlock")i.color.set("#4c525e"),i.metalness=.78,i.roughness=.24,i.clearcoat=.24,i.envMapIntensity=1.9,t.rims.push(i);else if(y==="Material_Caliper_Dynamic")i.color.set("#e8161e"),i.emissive.set("#580508"),i.emissiveIntensity=.48,i.metalness=.14,i.roughness=.18,i.clearcoat=1,i.clearcoatRoughness=.035,i.envMapIntensity=2,t.calipers.push(i);else if(y==="Material_Disc_Static")i.color.set("#eef3fc"),i.map=r.textures.brakeDiscBrushed,i.roughnessMap=r.textures.brakeDiscRoughness,i.metalness=.45,i.roughness=.44,i.clearcoat=.16,i.envMapIntensity=2.6;else if(y==="Material_Tire_Static")i.color.set("#1f2228"),i.metalness=.04,i.roughness=.72,i.clearcoat=.03,i.envMapIntensity=.72,i.normalMap=r.textures.tireRubberNormal,i.normalScale.set(.36,.36);else if(y==="Material_Glass_Cabin_Static")i.color.set("#06070a"),i.transparent=!0,i.opacity=.25,i.transmission=0,i.metalness=.1,i.roughness=.015,i.clearcoat=1,i.clearcoatRoughness=.015,i.ior=1.52,i.reflectivity=.96,i.envMapIntensity=1.32,i.depthWrite=!1,L==="door-glass-l"?t.doorGlassL.push(i):t.cabinGlass.push(i);else if(y==="Material_Glass_Lights_Static"||y==="Material_Taillight_Housing_Static")i.color.set("#14171d"),i.transparent=!0,i.opacity=y==="Material_Glass_Lights_Static"?.15:.24,i.transmission=0,i.metalness=.12,i.roughness=.015,i.clearcoat=1,i.clearcoatRoughness=.015,i.ior=1.52,i.envMapIntensity=1.55,i.depthWrite=!1;else if(y==="Material_Glass_Black_Static"||y==="Material_Plastic_Smooth_Static"||y==="Material_Structure_Lucid_Static")i.color.set("#050608"),i.metalness=.14,i.roughness=.12,i.clearcoat=.85,i.clearcoatRoughness=.05,i.envMapIntensity=.88;else if(y==="Material_Headlight_Emissive")i.color.set("#ffffff"),i.emissive.set("#f4f8ff"),i.emissiveIntensity=2.55,i.roughness=.04,i.metalness=0,i.toneMapped=!1,t.headlights.push(i);else if(y==="Material_Signal_Emissive"){const E=L==="side-signal";i.color.set(E?"#3c2110":"#ffffff"),i.emissive.set(E?"#ff6a00":"#f2f6ff"),i.emissiveIntensity=E?.45:2.5,i.roughness=.08,i.metalness=0,i.toneMapped=E,t.headlights.push(i)}else y==="Material_Taillight_Emissive"||y==="Material_Taillight_Brake_Emissive"?(i.color.set("#ff2626"),i.emissive.set("#e81218"),i.emissiveIntensity=y==="Material_Taillight_Emissive"?2.8:2,i.roughness=.12,i.metalness=0,i.toneMapped=!1,t.taillights.push(i)):y==="Material_Reflector_Red_Static"?(i.color.set("#960e14"),i.metalness=.25,i.roughness=.18,i.clearcoat=.85,i.envMapIntensity=1.25):y==="Material_Exterior_ExhaustTips_Dynamic"?(i.map=null,i.color.set(vc.exhaustTitanium),i.metalness=.94,i.roughness=.22,i.clearcoat=.12,i.envMapIntensity=2):y==="Exterior_Badges"||y==="Material_Logo_Static"||y==="Material_Exterior_Badges_Dynamic"?(i.map||i.color.set("#a8b0bc"),i.metalness=y==="Exterior_Badges"?.55:.8,i.roughness=.2,i.clearcoat=.65,i.envMapIntensity=y==="Exterior_Badges"?2.2:1.65,y==="Exterior_Badges"&&(i.emissive.set("#2a1d08"),i.emissiveIntensity=.22)):y==="Material_RubberTrim_Static"||y==="Material_RubberTrim2_Staitc"||y==="Material_Wheels_Bolts_Static"?(i.color.set("#121418"),i.metalness=.04,i.roughness=.78,i.clearcoat=0,i.envMapIntensity=.5):y==="Material_Mirror_Glass_Static"?(i.color.set("#68717e"),i.metalness=.92,i.roughness=.08,i.envMapIntensity=.85):y==="Material_Radiator_Static"||y==="Material_Behind_Vents_Static"||y==="Material_Structure_Opaque_Static"||y==="Material_Warning_Triangle_Static"?(i.color.set("#14171d"),i.metalness=.42,i.roughness=.66,i.envMapIntensity=.5):y==="Material_Leather_Primary"||y==="Material_Upper_Leather_Dynamic"||y==="Material_Wheel_Leather_Dynamic"?(i.color.set(y==="Material_Leather_Primary"?"#1c1f26":"#181b22"),i.metalness=.02,i.roughness=.72,i.clearcoat=.05,i.envMapIntensity=.82):y==="Material_Leather_Secondary"||y==="Material_Interior_Accent_Dynamic"||y==="Material_Interior_Stitching_Dynamic"?(i.color.set("#c4161e"),i.emissive.set("#1a0204"),i.emissiveIntensity=.08,i.metalness=.04,i.roughness=.62,i.clearcoat=.06,i.envMapIntensity=.72):y==="Material_Interior_Screen_Digital"?(i.color.set("#0e1117"),i.map=r.textures.pcmTelemetryScreen,i.emissive.set("#ffffff"),i.emissiveMap=r.textures.pcmTelemetryScreen,i.emissiveIntensity=1.05,i.roughness=.24,i.metalness=.04,i.clearcoat=.16,i.clearcoatRoughness=.22,i.envMapIntensity=.14,t.cockpitScreens.push(i)):y==="Material_Interior_Screen_GPS_Digital"?(i.color.set("#0e1117"),i.map=r.textures.clusterDigitalScreen,i.emissive.set("#ffffff"),i.emissiveMap=r.textures.clusterDigitalScreen,i.emissiveIntensity=1.08,i.roughness=.24,i.metalness=.04,i.clearcoat=.16,i.clearcoatRoughness=.22,i.envMapIntensity=.14,t.cockpitScreens.push(i)):y==="Material_Sticker_Tacho_Dynamic"?(i.emissive.set("#fff4e4"),i.map&&(i.emissiveMap=i.map),i.emissiveIntensity=.42,i.roughness=.24,i.metalness=.05,t.tachoDials.push(i)):y==="Material_DashClock_Dynamic"?(i.color.set("#ffffff"),i.map=r.textures.sportChronoDial,i.emissive.set("#ffeed8"),i.emissiveMap=r.textures.sportChronoDial,i.emissiveIntensity=.35,i.roughness=.16,i.metalness=.12,t.tachoDials.push(i)):y==="Material_Interior_Metal_Static"||y==="Material_Interior_Metal_Lucid_Static"||y==="Material_Interior_Padel_Metal_Static"||y==="Material_Interior_Metallic_Structure_Static"?(i.color.set("#8c94a2"),i.metalness=.82,i.roughness=.28,i.envMapIntensity=1.45):(y.includes("Interior")||y.includes("SteeringWheel"))&&(i.envMapIntensity=Math.max(.75,Math.min(i.envMapIntensity??1,1.15)),i.roughness<.08&&!y.includes("Glass")&&!y.includes("Lucid")&&(i.roughness=.52));return i.fog=!1,i.needsUpdate=!0,a.set(R,i),i});u.material=Array.isArray(u.material)?g:g[0];const p=v.includes("Glass")||v.includes("Windows")||v.includes("Emissive");u.castShadow=!p,u.receiveShadow=!v.includes("Emissive")}),{handles:t,meshCount:c,materialCount:a.size,dispose(){o.forEach((u,v)=>{v.material=u}),a.forEach(u=>u.dispose()),o.clear(),a.clear()},namedAssemblies:n}}const wc=new Ge("#13161d"),bc=new Ge("#c7d6ec"),eo=new Nr,Sn=new Zo;function ua(e,r){const t=e.parent;if(!t)return new ke(...r);const a=t.worldToLocal(new ke(0,0,0));return t.worldToLocal(new ke(r[0],r[1],r[2])).sub(a)}function Mc(e,r){const t=e.name||"",a=new Set;let o=e;for(;o;)o.name&&a.add(o.name),o=o.parent;return a.has("Node_Wind_DRS")||a.has("Aero_Engine_Fans_Carbon")||r.upperWingAero.includes(e)||r.wingBadges.includes(e)?"aerodynamics":a.has("Group_Dynamics")||a.has("Wheel_Node_FL")||a.has("Wheel_Node_FR")||a.has("Wheel_R")||t.startsWith("Wheel_RL_")||t.startsWith("Wheel_RR_")?"wheels-pccb":a.has("Node_Hood")||a.has("Aero_Roof_Panel")||a.has("Node_Door_L")||a.has("Node_Door_R")||a.has("Windows_Cabin_Static")||a.has("Chassis_Window_Trims_Static")?"weissach-body":a.has("Group_PowerTrain")||a.has("Chassis_Powertrain_Static")||a.has("Exterior_ExhaustTips_Dynamic")?"powertrain":a.has("Group_Interior")?"cockpit":"chassis-optics"}function Sc(e,r){e.updateMatrixWorld(!0);const t=[],a=new Set,o=(p,h,y,L,R)=>{if(!p||a.has(p))return;a.add(p);const[i,E,G]=h,T=y<.2,A=ua(p,[i*(T?1.42:1.22),E*(T?1.54:1.14),G*1.35]),O=/^(Tire_|Rim_|Wheel_R[LR]_(rim|tire)_)/.test(p.name)&&p.parent?{centre:p.parent.worldToLocal(new yr().setFromObject(p).getCenter(new ke)),axis:ua(p,[1,0,0]).normalize()}:void 0;t.push({axle:O,studioOffset:A,object:p,basePosition:p.position.clone(),baseQuaternion:p.quaternion.clone(),localOffset:ua(p,h),rotationDelta:R?new Zo(R[0],R[1],R[2],"XYZ"):void 0,startT:y,endT:L})},n=p=>e.getObjectByName(p);o(n("Aero_Roof_Panel"),[0,.92,-.02],.04,.4),o(n("Interior_Headliner"),[0,.72,-.02],.08,.42),o(n("Windows_Cabin_Static"),[0,.56,.02],.08,.42),o(n("Chassis_Window_Trims_Static"),[0,.42,0],.1,.44),o(n("Node_Hood"),[0,.62,.44],.02,.38,[-.11,0,0]),o(n("Node_Door_L"),[.92,.1,.04],.04,.42,[0,.09,0]),o(n("Node_Door_R"),[-.92,.1,.04],.04,.42,[0,-.09,0]),o(n("Node_Wind_DRS"),[0,.72,-.42],.06,.44),r.upperWingAero.forEach(p=>o(p,[0,.72,-.42],.06,.44)),r.wingBadges.forEach(p=>o(p,[0,.72,-.42],.06,.44)),o(n("Aero_Engine_Fans_Carbon"),[0,.5,-.24],.1,.46),o(n("Hub_FR"),[.14,.01,0],.22,.56),o(n("Brake_Static_FR"),[.28,.02,0],.22,.58),o(n("Caliper_Paint_FR"),[.28,.02,0],.22,.58),o(n("Disc_FR"),[.52,.03,0],.25,.64),o(n("Rim_Center_FR"),[.86,.04,0],.28,.68),o(n("Rim_Outer_FR"),[.86,.04,0],.28,.68),o(n("Tire_FR"),[1.22,.05,0],.3,.72),o(n("Hub_FL"),[-.14,.01,0],.22,.56),o(n("Brake_Static_FL"),[-.28,.02,0],.22,.58),o(n("Caliper_Paint_FL"),[-.28,.02,0],.22,.58),o(n("Disc_FL"),[-.52,.03,0],.25,.64),o(n("Rim_Center_FL"),[-.86,.04,0],.28,.68),o(n("Rim_Outer_FL"),[-.86,.04,0],.28,.68),o(n("Tire_FL"),[-1.22,.05,0],.3,.72),r.rearLeftParts.caliper.forEach(p=>o(p,[.28,.02,0],.26,.62)),r.rearLeftParts.disc.forEach(p=>o(p,[.52,.03,0],.29,.68)),r.rearLeftParts.rim.forEach(p=>o(p,[.86,.04,0],.32,.72)),r.rearLeftParts.tire.forEach(p=>o(p,[1.22,.05,0],.34,.76)),r.rearRightParts.caliper.forEach(p=>o(p,[-.28,.02,0],.26,.62)),r.rearRightParts.disc.forEach(p=>o(p,[-.52,.03,0],.29,.68)),r.rearRightParts.rim.forEach(p=>o(p,[-.86,.04,0],.32,.72)),r.rearRightParts.tire.forEach(p=>o(p,[-1.22,.05,0],.34,.76)),o(n("Chassis_Paint"),[0,.26,0],.4,.84),o(n("Badge_Rear_Lettering"),[0,.26,0],.4,.84),r.bodyBadges.forEach(p=>o(p,[0,.26,0],.4,.84)),o(n("Node_Light_Front"),[0,.26,.34],.44,.88),o(n("Node_Light_Rear"),[0,.26,-.34],.44,.88),o(n("Seats_Leather_Primary"),[0,.42,-.04],.42,.88),o(n("Seats_Leather_Secondary"),[0,.42,-.04],.42,.88),o(n("Seats_Structure_Static"),[0,.42,-.04],.42,.88),o(n("Node_SteeringWheel"),[0,.28,-.22],.46,.9);const c=n("Group_Interior");if(c)for(const p of c.children)a.has(p)||o(p,[0,.12,0],.46,.9);o(n("Chassis_Powertrain_Static"),[0,.02,-.26],.48,.94),o(n("Exterior_ExhaustTips_Dynamic"),[0,.02,-.78],.46,.96),r.lowerAeroPackage.forEach(p=>o(p,[0,-.045,0],.44,.92)),o(n("Chassis_Underbody_Static"),[0,-.055,0],.46,.94),o(n("Group_Suspension"),[0,-.025,0],.5,.96);const d=new Map,u=[];e.traverse(p=>{if(!(p instanceof Xt)||p.userData.isXrayGhost)return;const h=Mc(p,r);u.push({mesh:p,subsystemId:h});const y=Array.isArray(p.material)?p.material:[p.material];for(const L of y){if(!(L instanceof zt))continue;let R=d.get(L.uuid);R||(R=new Set,d.set(L.uuid,R)),R.add(h)}});const v=new Map,b=[],g=[];for(const{mesh:p,subsystemId:h}of u){const L=(Array.isArray(p.material)?p.material:[p.material]).map(R=>{if(!(R instanceof zt))return R;const i=`${R.uuid}::${h}`;let E=v.get(i);if(!E){(d.get(R.uuid)?.size??1)>1?(E=R.clone(),g.push(E)):E=R,v.set(i,E);const T=E.emissiveIntensity>=.4&&(E.name.includes("Emissive")||E.name.includes("Headlight")||E.name.includes("Taillight")||E.name.includes("Signal")||E.name.includes("Screen"));b.push({material:E,subsystemId:h,baseColor:E.color.clone(),dimmedColor:E.color.clone().lerp(wc,.58),baseEnvIntensity:E.envMapIntensity,baseEmissive:E.emissive.clone(),baseEmissiveIntensity:E.emissiveIntensity,isOpticalEmissive:T})}return E});p.material=Array.isArray(p.material)?L:L[0]}return{tracks:t,materialRecords:b,clonedMaterials:g,dispose:()=>{g.forEach(p=>p.dispose())}}}function Eo(e,r,t=!1){const a=V.clamp(r,0,1);for(let o=0;o<e.tracks.length;o++){const n=e.tracks[o],c=po(a,n.startT,n.endT),d=t?n.studioOffset:n.localOffset;if(n.object.position.set(n.basePosition.x+d.x*c,n.basePosition.y+d.y*c,n.basePosition.z+d.z*c),n.axle){const{centre:u,axis:v}=n.axle;eo.setFromAxisAngle(v,t?-c*Math.PI*.85:0),n.object.quaternion.copy(n.baseQuaternion).premultiply(eo),t&&c>0&&n.object.position.copy(n.basePosition).sub(u).applyQuaternion(eo).add(u).addScaledVector(d,c)}n.rotationDelta&&(c<=1e-4?n.object.quaternion.copy(n.baseQuaternion):(Sn.set(n.rotationDelta.x*c,n.rotationDelta.y*c,n.rotationDelta.z*c,"XYZ"),eo.setFromEuler(Sn),n.object.quaternion.copy(n.baseQuaternion).multiply(eo)))}}function Rc(e,r,t){for(let a=0;a<e.materialRecords.length;a++){const o=e.materialRecords[a],n=o.material;if(!r){n.color.lerp(o.baseColor,t),n.envMapIntensity=V.lerp(n.envMapIntensity,o.baseEnvIntensity,t),o.isOpticalEmissive||(n.emissive.lerp(o.baseEmissive,t),n.emissiveIntensity=V.lerp(n.emissiveIntensity,o.baseEmissiveIntensity,t));continue}o.subsystemId===r?(n.color.lerp(o.baseColor,t),n.envMapIntensity=V.lerp(n.envMapIntensity,Math.min(2.6,o.baseEnvIntensity*1.28),t),o.isOpticalEmissive||(n.emissive.lerp(bc,t),n.emissiveIntensity=V.lerp(n.emissiveIntensity,.075,t))):(n.color.lerp(o.dimmedColor,t),n.envMapIntensity=V.lerp(n.envMapIntensity,o.baseEnvIntensity*.3,t),o.isOpticalEmissive||(n.emissive.lerp(o.baseEmissive,t),n.emissiveIntensity=V.lerp(n.emissiveIntensity,o.baseEmissiveIntensity,t)))}}const Ar=new Nr,Rn=new Zo,hr=new yr,To=new ke,fa=new ke;function da(e,r){const t=e.parent;if(!t)return new ke(...r);const a=t.worldToLocal(new ke(0,0,0));return t.worldToLocal(new ke(r[0],r[1],r[2])).sub(a)}function Ac(e,r){e.updateMatrixWorld(!0);const t=[],a=new Set,o=(i,E,G,T)=>{if(!i||a.has(i))return;a.add(i);let J;(T?.wheelRoll||T?.spinsInTunnel)&&i.parent&&(hr.setFromObject(i),hr.getCenter(To),J={centre:i.parent.worldToLocal(To.clone()),axis:da(i,[1,0,0]).normalize(),rollRadians:T.wheelRoll??0,spinsInTunnel:T.spinsInTunnel}),t.push({object:i,zone:E,basePosition:i.position.clone(),baseQuaternion:i.quaternion.clone(),localOffset:da(i,G),rotationDelta:T?.rotationDelta?new Zo(T.rotationDelta[0],T.rotationDelta[1],T.rotationDelta[2],"XYZ"):void 0,axle:J})},n=i=>e.getObjectByName(i),c=[];for(const i of["Wheel_Node_FR","Wheel_Node_FL"]){const E=n(i);E&&E.parent&&(hr.setFromObject(E),hr.getCenter(To),c.push({object:E,basePosition:E.position.clone(),baseQuaternion:E.quaternion.clone(),pivot:E.parent.worldToLocal(To.clone()),axis:da(E,[0,1,0]).normalize()}))}o(n("Tire_FR"),"wheel-front-l",[.45,.006,0],{wheelRoll:-.18,spinsInTunnel:!0}),o(n("Rim_Outer_FR"),"wheel-front-l",[.45,.006,0],{wheelRoll:-.18,spinsInTunnel:!0}),o(n("Rim_Center_FR"),"wheel-front-l",[.45,.006,0],{wheelRoll:-.18,spinsInTunnel:!0}),o(n("Disc_FR"),"wheel-front-l",[.052,0,0],{spinsInTunnel:!0}),o(n("Caliper_Paint_FR"),"wheel-front-l",[.052,0,0]),o(n("Brake_Static_FR"),"wheel-front-l",[.052,0,0]),o(n("Tire_FL"),"wheel-front-r",[-.435,.012,-.024],{wheelRoll:-.18,spinsInTunnel:!0}),o(n("Rim_Outer_FL"),"wheel-front-r",[-.435,.012,-.024],{wheelRoll:-.18,spinsInTunnel:!0}),o(n("Rim_Center_FL"),"wheel-front-r",[-.435,.012,-.024],{wheelRoll:-.18,spinsInTunnel:!0}),o(n("Disc_FL"),"wheel-front-r",[-.052,0,0],{spinsInTunnel:!0}),o(n("Caliper_Paint_FL"),"wheel-front-r",[-.052,0,0]),o(n("Brake_Static_FL"),"wheel-front-r",[-.052,0,0]),r.rearLeftParts.tire.forEach(i=>o(i,"wheel-rear-l",[.42,.012,-.032],{wheelRoll:-.16,spinsInTunnel:!0})),r.rearLeftParts.rim.forEach(i=>o(i,"wheel-rear-l",[.42,.012,-.032],{wheelRoll:-.16,spinsInTunnel:!0})),r.rearLeftParts.disc.forEach(i=>o(i,"wheel-rear-l",[.048,0,0],{spinsInTunnel:!0})),r.rearLeftParts.caliper.forEach(i=>o(i,"wheel-rear-l",[.048,0,0])),r.rearRightParts.tire.forEach(i=>o(i,"wheel-rear-r",[-.42,.012,-.032],{wheelRoll:-.16,spinsInTunnel:!0})),r.rearRightParts.rim.forEach(i=>o(i,"wheel-rear-r",[-.42,.012,-.032],{wheelRoll:-.16,spinsInTunnel:!0})),r.rearRightParts.disc.forEach(i=>o(i,"wheel-rear-r",[-.048,0,0],{spinsInTunnel:!0})),r.rearRightParts.caliper.forEach(i=>o(i,"wheel-rear-r",[-.048,0,0])),o(n("Node_Hood"),"hood",[0,.008,.01],{rotationDelta:[-.068,0,0]}),o(n("Node_Door_L"),"door-l",[.076,.006,0],{rotationDelta:[0,-.018,0]}),o(n("Node_Door_R"),"door-r",[-.076,.006,0],{rotationDelta:[0,.018,0]}),o(n("Aero_Engine_Fans_Carbon"),"drs-engine",[0,.056,.014],{rotationDelta:[.048,0,0]}),o(n("Node_Wind_DRS"),"drs-engine",[0,.022,-.01]),r.upperWingAero.forEach(i=>o(i,"drs-engine",[0,.022,-.01])),r.wingBadges.forEach(i=>o(i,"drs-engine",[0,.022,-.01]));const d=[n("Disc_FR")?[n("Disc_FR")]:[],n("Disc_FL")?[n("Disc_FL")]:[],r.rearLeftParts.disc,r.rearRightParts.disc],u=[new ke(.76,.31,1.17),new ke(-.76,.31,1.17),new ke(.76,.31,-1.28),new ke(-.76,.31,-1.28)],v=new jo(.205,.205,.195,.195),b=()=>{e.updateMatrixWorld(!0);for(let i=0;i<4;i++){const E=d[i];if(E.length!==0){hr.makeEmpty();for(let G=0;G<E.length;G++)hr.expandByObject(E[G]);if(!hr.isEmpty()){hr.getCenter(u[i]),hr.getSize(fa);const G=Math.max(fa.y,fa.z)*.5;G>.08&&G<.35&&v.setComponent(i,G)}}}};b();const g={};for(let i=0;i<Gt.length;i++)g[Gt[i]]={value:0,velocity:0};const p=new jo(0,0,0,0),h=(i,E,G)=>{const T=i.axle?.spinsInTunnel?G:0;if(E<=1e-4&&Math.abs(T)<=1e-4){i.object.position.copy(i.basePosition),i.object.quaternion.copy(i.baseQuaternion);return}if(i.axle){const{centre:J,axis:A,rollRadians:Y}=i.axle,O=Y*E+T;Ar.setFromAxisAngle(A,O),i.object.quaternion.copy(i.baseQuaternion).premultiply(Ar),i.object.position.copy(i.basePosition).sub(J).applyQuaternion(Ar).add(J).addScaledVector(i.localOffset,E);return}i.object.position.set(i.basePosition.x+i.localOffset.x*E,i.basePosition.y+i.localOffset.y*E,i.basePosition.z+i.localOffset.z*E),i.rotationDelta?(Rn.set(i.rotationDelta.x*E,i.rotationDelta.y*E,i.rotationDelta.z*E,"XYZ"),Ar.setFromEuler(Rn),i.object.quaternion.copy(i.baseQuaternion).multiply(Ar)):i.object.quaternion.copy(i.baseQuaternion)},y=i=>{for(let E=0;E<c.length;E++){const G=c[E];Math.abs(i)<=2e-4?(G.object.position.copy(G.basePosition),G.object.quaternion.copy(G.baseQuaternion)):(Ar.setFromAxisAngle(G.axis,i),G.object.quaternion.copy(G.baseQuaternion).premultiply(Ar),G.object.position.copy(G.basePosition).sub(G.pivot).applyQuaternion(Ar).add(G.pivot))}},R={tracks:t,springs:g,wheelHeat:p,discCentersWorld:u,discRadii:v,anyActive:!1,step(i,E,G){let T=0;const J=S.qaScrollActive,A=82,Y=17.8,O={hood:S.scrollHoodOpen,"wheel-front-l":S.scrollWheelFrontPeek,"drs-engine":S.scrollEngineGlow};for(let H=0;H<Gt.length;H++){const M=Gt[H],_=E?ee.carZoneEnergy[M]:0,w=E?O[M]??0:0,P=Math.max(_,w),k=g[M];if((G||J)&&E)k.value=P,k.velocity=0;else{const z=(P-k.value)*A-k.velocity*Y;k.velocity+=z*i,k.value+=k.velocity*i,Math.abs(k.value)<4e-4&&Math.abs(k.velocity)<.001&&P===0&&(k.value=0,k.velocity=0),k.value=V.clamp(k.value,-.02,1.06)}k.value>T&&(T=k.value)}const j=E?S.trackBrakeHeat:0,U=[E?Math.min(1,Math.max(g["wheel-front-l"].value*1.08,j)):0,E?Math.min(1,Math.max(g["wheel-front-r"].value*1.08,j*.94)):0,E?Math.min(1,Math.max(g["wheel-rear-l"].value*1.08,j*.96)):0,E?Math.min(1,Math.max(g["wheel-rear-r"].value*1.08,j*.9)):0];let C=0;for(let H=0;H<4;H++){const M=p.getComponent(H),_=U[H],w=(G||J)&&E?_:V.damp(M,_,_>M?4.4:2.1,i),P=w<.001&&_===0?0:w;p.setComponent(H,P),P>C&&(C=P)}const D=E&&(S.trackSpeed>.001||Math.abs(S.wheelSpin)>.001)?S.wheelSpin:0,Q=E?S.steerAngle:0,K=R.anyActive,B=T>4e-4||C>.001||Math.abs(D)>.001||Math.abs(Q)>4e-4;if(R.anyActive=B,!B&&!K)return!1;y(Q);for(let H=0;H<t.length;H++){const M=t[H];h(M,Math.max(0,g[M.zone].value),D)}return C>.001&&b(),B},resetToRest:()=>{for(let i=0;i<Gt.length;i++){const E=Gt[i];g[E].value=0,g[E].velocity=0}p.set(0,0,0,0),y(0);for(let i=0;i<t.length;i++)h(t[i],0,0);R.anyActive=!1}};return R}function pa(e){const r=Math.sin(e*127.1+311.7)*43758.5453123;return r-Math.floor(r)}const ha=44;function _o(e,r,t,a){const o=[];for(let d=0;d<=48;d++){const u=d/48,v=Math.pow(u,1.25)*(.075*a),b=r*(u*Math.PI*5.6)+t,g=e.x+r*(u*.14)+Math.cos(b)*v,p=e.y+u*.09+Math.sin(b)*v*.8+Math.sin(u*5.2+t)*.032*u,h=e.z-u*3.55;o.push(new ke(g,p,h))}const c=new La(o);return new In(c,64,.0068*a,7,!1)}function Cc({vehicleRoot:e,groundingOffset:r,actuatorRef:t,active:a}){const o=f.useRef(null),n=f.useRef(null),c=f.useRef(null),d=f.useRef(null),u=f.useRef(null),v=f.useRef(null),b=f.useRef(null),g=f.useRef(null),p=f.useRef(null),h=f.useMemo(()=>{const R=new zt({color:"#b8c0cc",roughness:.26,metalness:.92,envMapIntensity:1.45}),i=new zt({color:"#626a78",roughness:.34,metalness:.88,envMapIntensity:1.25}),E=new vr(.032,.032,1,20);E.rotateZ(Math.PI*.5);const G=new vr(.056,.056,.034,24);G.rotateZ(Math.PI*.5);const T=new vr(.044,.044,.075,16);T.rotateZ(Math.PI*.5),e.updateMatrixWorld(!0);const J=e.getObjectByName("Wing_Flap_Active")??e.getObjectByName("Node_Wind_DRS"),A=new ke(.86,1.28,-2.28),Y=new ke(-.86,1.28,-2.28);if(J){const M=new yr().setFromObject(J);if(!M.isEmpty()){const _=M.max.y+r[1]-.02,w=M.min.z+r[2]+.04;A.set(M.max.x+r[0]-.01,_,w),Y.set(M.min.x+r[0]+.01,_,w)}}const O=[_o(A,1,0,.92),_o(A,1,2.7,1.42),_o(Y,-1,.4,.92),_o(Y,-1,3.1,1.42)],j=new Je({transparent:!0,depthWrite:!1,side:gr,blending:ws,uniforms:{uOpacity:{value:0},uTime:{value:0}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;

        float hash21(vec2 p) {
          p = fract(p * vec2(127.1, 311.7));
          p += dot(p, p + 34.5);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          if (uOpacity <= 0.005) discard;
          // vUv.x = 0 right at wingtip endplate -> 1 at dissipated tail
          float nearIn = smoothstep(0.0, 0.08, vUv.x);
          float farOut = pow(max(0.0, 1.0 - vUv.x), 1.45);
          float ndv = abs(dot(normalize(vNormalV), normalize(vViewDir)));
          float softTube = pow(ndv, 1.35);

          // Multi-scale turbulent humid mist puffs rushing rapidly backward!
          float n1 = vnoise(vec2(vUv.x * 16.0 - uTime * 7.8, vUv.y * 5.0 + uTime * 1.4));
          float n2 = vnoise(vec2(vUv.x * 34.0 - uTime * 13.5, vUv.y * 8.0 - uTime * 2.1));
          float wisp = smoothstep(0.22, 0.88, n1 * 0.58 + n2 * 0.42);

          float alpha = nearIn * farOut * softTube * wisp * uOpacity * 0.28;
          if (alpha <= 0.003) discard;
          // Authentic cool silver-grey humid night vapor catching distant stadium lights
          vec3 vaporCol = mix(vec3(0.55, 0.62, 0.70), vec3(0.84, 0.89, 0.95), n2 * 0.65);
          gl_FragColor = vec4(vaporCol, alpha);
        }
      `}),U=new vr(.004,.03,.25,18,10,!0);U.translate(0,.125,0),U.rotateX(-Math.PI*.5);const C=new vr(.006,.048,.46,20,12,!0);C.translate(0,.23,0),C.rotateX(-Math.PI*.5);const D=new Je({transparent:!0,depthWrite:!1,blending:Pt,side:gr,toneMapped:!1,uniforms:{uIntensity:{value:0},uTime:{value:0}},vertexShader:`
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          float along = uv.y;
          vec3 pos = position;
          pos.x += sin(uTime * 64.0 + along * 18.0) * 0.005 * along;
          pos.y += cos(uTime * 58.0 + along * 15.0) * 0.004 * along;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uIntensity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          if (uIntensity <= 0.005) discard;
          float along = vUv.y;
          float radial = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.45);
          float axial = smoothstep(0.0, 0.10, along) * pow(max(0.0, 1.0 - along), 1.4);
          float shock = 0.72 + 0.45 * pow(0.5 + 0.5 * sin(along * 22.0 - uTime * 48.0), 3.0);
          vec3 col = mix(vec3(3.4, 4.0, 5.2), vec3(0.45, 1.65, 4.8), smoothstep(0.08, 0.78, along));
          float a = axial * radial * shock * uIntensity;
          gl_FragColor = vec4(col * a, clamp(a, 0.0, 1.0));
        }
      `}),Q=new Je({transparent:!0,depthWrite:!1,blending:Pt,side:gr,toneMapped:!1,uniforms:{uIntensity:{value:0},uTime:{value:0}},vertexShader:`
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          float along = uv.y;
          vec3 pos = position;
          pos.x += sin(uTime * 52.0 + along * 14.0 + uv.x * 6.28) * 0.011 * along;
          pos.y += cos(uTime * 47.0 + along * 12.0 + uv.x * 6.28) * 0.010 * along;
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uIntensity;
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          if (uIntensity <= 0.005) discard;
          float along = vUv.y;
          float radial = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.25);
          float axial = smoothstep(0.04, 0.22, along) * pow(max(0.0, 1.0 - along), 1.75);
          float tongues = 0.55 + 0.55 * sin(vUv.x * 25.13 + uTime * 36.0 - along * 12.0);
          vec3 col = mix(vec3(4.2, 1.85, 0.32), vec3(3.2, 0.52, 0.05), smoothstep(0.25, 0.92, along));
          float a = axial * radial * tongues * uIntensity * 1.08;
          gl_FragColor = vec4(col * a, clamp(a, 0.0, 1.0));
        }
      `}),K=new Dt(1,1),B=new Float32Array(ha);K.setAttribute("aSparkAlpha",new ir(B,1));const H=new Je({transparent:!0,depthWrite:!1,blending:Pt,side:gr,toneMapped:!1,vertexShader:`
        attribute float aSparkAlpha;
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          vUv = uv;
          vAlpha = aSparkAlpha;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.002) discard;
          float ySoft = exp(-pow((vUv.y - 0.5) * 5.0, 2.0));
          float xTaper = smoothstep(0.0, 0.22, vUv.x) * (1.0 - smoothstep(0.62, 1.0, vUv.x));
          vec3 col = mix(vec3(2.9, 0.46, 0.05), vec3(5.0, 2.8, 0.95), vUv.x);
          float a = ySoft * xTaper * vAlpha;
          gl_FragColor = vec4(col * a, a);
        }
      `});return{titaniumMat:R,collarMat:i,shaftGeo:E,collarGeo:G,splineGeo:T,vortexGeos:O,vortexMat:j,flameCoreGeo:U,flameOuterGeo:C,flameCoreMat:D,flameOuterMat:Q,sparkGeo:K,sparkMat:H}},[e,r]);f.useEffect(()=>{const R=[n.current,c.current,d.current,b.current];for(const i of R)i&&(i.userData.ignoreHoverRaycast=!0);return()=>{h.titaniumMat.dispose(),h.collarMat.dispose(),h.shaftGeo.dispose(),h.collarGeo.dispose(),h.splineGeo.dispose(),h.vortexGeos.forEach(i=>i.dispose()),h.vortexMat.dispose(),h.flameCoreGeo.dispose(),h.flameOuterGeo.dispose(),h.flameCoreMat.dispose(),h.flameOuterMat.dispose(),h.sparkGeo.dispose(),h.sparkMat.dispose()}},[h]);const y=f.useMemo(()=>new kr,[]),L=f.useMemo(()=>new ke,[]);return bt(R=>{const i=R.clock.elapsedTime,E=t.current;if(!a){o.current&&(o.current.visible=!1),u.current&&(u.current.visible=!1),v.current&&(v.current.visible=!1),b.current&&(b.current.visible=!1),g.current&&(g.current.intensity=0),p.current&&(p.current.intensity=0);return}const G=E?Math.max(0,E.springs["wheel-front-l"].value):0,T=o.current;if(T&&E){const O=G>.04;if(T.visible=O,O){L.copy(E.discCentersWorld[0]).applyMatrix4(jt.matrixWorldInverse);const j=Math.max(.02,G*.435);T.position.set(L.x,L.y,L.z),T.rotation.x=S.wheelSpin,n.current&&(n.current.position.set(j*.5,0,0),n.current.scale.set(j+.04,1,1)),c.current&&c.current.position.set(j*.36,0,0),d.current&&d.current.position.set(j*.86,0,0)}}if(g.current){const O=S.focusIntensity;g.current.position.copy(S.focusLightLocal),g.current.intensity=O*3.2}const J=S.wingVortexOpacity;u.current&&(u.current.visible=J>.015,h.vortexMat.uniforms.uOpacity.value=J,h.vortexMat.uniforms.uTime.value=S.qaScrollActive?1.6:i);const A=S.exhaustFlame;if(v.current){v.current.visible=A>.02,h.flameCoreMat.uniforms.uIntensity.value=A,h.flameCoreMat.uniforms.uTime.value=i,h.flameOuterMat.uniforms.uIntensity.value=A,h.flameOuterMat.uniforms.uTime.value=i;const O=S.qaScrollActive?.96:.82+.26*Math.sin(i*52)*Math.cos(i*19);v.current.scale.set(1,1,Math.max(.5,A*O))}if(p.current){const O=S.qaScrollActive?1:.85+.25*Math.sin(i*58);p.current.intensity=A*2.15*O}const Y=b.current;if(Y){const O=S.trackBrakeHeat,j=O>.08&&S.trackSpeed>.15;if(Y.visible=j,j){const U=h.sparkGeo.getAttribute("aSparkAlpha"),C=S.qaScrollActive?1.35:i*2.5;for(let D=0;D<ha;D++){const Q=pa(D*7.3+1.1),K=pa(D*13.7+4.9),B=pa(D*21.3+8.3),H=((C*(.85+Q*.75)+K)%1+1)%1,M=.84+(B-.15)*.34+H*(.22+Q*.28),_=Math.max(.025,.18+K*.22-H*H*.24+(Q-.45)*.06),w=1.12-H*(1.25+Q*1.45),P=.085+K*.155,k=.009+B*.011,z=V.smoothstep(H,0,.08)*Math.pow(1-H,1.35)*O*1.25;U.setX(D,z),y.position.set(M,_,w),y.rotation.set(0,Math.PI*.5,(B-.5)*.22-H*.14),y.scale.set(P,k,1),y.updateMatrix(),Y.setMatrixAt(D,y.matrix)}U.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0}}}),l.jsxs("group",{name:"porsche-track-showcase-fx",children:[l.jsx("pointLight",{ref:g,color:"#eef4ff",intensity:0,distance:3.6,decay:2,position:[2.15,.85,1.85]}),l.jsx("pointLight",{ref:p,color:"#ff6e1c",intensity:0,distance:2.1,decay:2,position:[0,.28,-2.52]}),l.jsxs("group",{ref:o,visible:!1,name:"telescoping-titanium-axle",children:[l.jsx("mesh",{ref:n,geometry:h.shaftGeo,material:h.titaniumMat}),l.jsx("mesh",{ref:c,geometry:h.splineGeo,material:h.collarMat}),l.jsx("mesh",{ref:d,geometry:h.collarGeo,material:h.titaniumMat})]}),l.jsx("group",{ref:u,visible:!1,name:"drs-wingtip-vortices",children:h.vortexGeos.map((R,i)=>l.jsx("mesh",{geometry:R,material:h.vortexMat,renderOrder:7},i))}),l.jsxs("group",{ref:v,visible:!1,position:[0,.292,-2.3],name:"exhaust-upshift-flames",children:[l.jsx("mesh",{geometry:h.flameOuterGeo,material:h.flameOuterMat,position:[-.074,0,0],renderOrder:9}),l.jsx("mesh",{geometry:h.flameOuterGeo,material:h.flameOuterMat,position:[.074,0,0],renderOrder:9}),l.jsx("mesh",{geometry:h.flameCoreGeo,material:h.flameCoreMat,position:[-.074,0,0],renderOrder:10}),l.jsx("mesh",{geometry:h.flameCoreGeo,material:h.flameCoreMat,position:[.074,0,0],renderOrder:10})]}),l.jsx("instancedMesh",{ref:b,args:[h.sparkGeo,h.sparkMat,ha],visible:!1,renderOrder:9,frustumCulled:!1})]})}function kc(e,r,t){const a=e.getAttribute("position");if(!a)return{match:null,rest:null};const o=e.getIndex(),n=Math.floor(o?o.count/3:a.count/3),c=[],d=[],u=new ke,v=new ke,b=new ke,g=new ke;for(let h=0;h<n;h++){const y=o?o.getX(h*3):h*3,L=o?o.getX(h*3+1):h*3+1,R=o?o.getX(h*3+2):h*3+2;u.fromBufferAttribute(a,y).applyMatrix4(r),v.fromBufferAttribute(a,L).applyMatrix4(r),b.fromBufferAttribute(a,R).applyMatrix4(r),g.set((u.x+v.x+b.x)/3,(u.y+v.y+b.y)/3,(u.z+v.z+b.z)/3),t(g)?c.push(y,L,R):d.push(y,L,R)}const p=h=>{if(h.length===0)return null;const y=new Map,L=[],R=new Uint32Array(h.length);for(let G=0;G<h.length;G++){const T=h[G];let J=y.get(T);J===void 0&&(J=L.length,y.set(T,J),L.push(T)),R[G]=J}const i=new Ia,E=L.length;for(const[G,T]of Object.entries(e.attributes)){if(!(T instanceof Zt))continue;const J=T.itemSize,A=T.array.constructor,Y=new A(E*J);for(let O=0;O<E;O++){const U=L[O]*J,C=O*J;for(let D=0;D<J;D++)Y[C+D]=T.array[U+D]}i.setAttribute(G,new Zt(Y,J,T.normalized))}return E<65535?i.setIndex(new Zt(new Uint16Array(R),1)):i.setIndex(new Zt(R,1)),i.computeBoundingBox(),i.computeBoundingSphere(),i};return{match:p(c),rest:p(d)}}function ma(e,r,t,a,o){const n=e.parent;if(!n)return{matchMesh:null,restMesh:null};const c=new co().multiplyMatrices(r,e.matrixWorld),{match:d,rest:u}=kc(e.geometry,c,t);if(!d||!u)return d?.dispose(),u?.dispose(),{matchMesh:d?e:null,restMesh:u?e:null};const v=(p,h)=>{const y=new Xt(p,e.material);return y.name=h,y.position.copy(e.position),y.quaternion.copy(e.quaternion),y.scale.copy(e.scale),y.castShadow=e.castShadow,y.receiveShadow=e.receiveShadow,y},b=v(d,a),g=v(u,o);return n.add(b),n.add(g),n.remove(e),{matchMesh:b,restMesh:g}}function Pc(e){return e==="Material_Tire_Static"?"tire":e==="Material_Rim_Primary"||e==="Material_Rim_Centerlock"?"rim":e==="Material_Disc_Static"?"disc":"caliper"}function Ec(e){e.updateMatrixWorld(!0);const r=e.matrixWorld.clone().invert(),t={disposableGeometries:[],rearLeftParts:{tire:[],rim:[],disc:[],caliper:[]},rearRightParts:{tire:[],rim:[],disc:[],caliper:[]},upperWingAero:[],lowerAeroPackage:[],wingBadges:[],bodyBadges:[]},a=e.getObjectByName("Wheel_R");if(a){const c=[];a.traverse(d=>{d instanceof Xt&&c.push(d)}),c.forEach((d,u)=>{const b=(Array.isArray(d.material)?d.material[0]:d.material)?.name||"",g=Pc(b),{matchMesh:p,restMesh:h}=ma(d,r,y=>y.x>=0,`Wheel_RL_${g}_${u}`,`Wheel_RR_${g}_${u}`);p&&(p!==d&&t.disposableGeometries.push(p.geometry),t.rearLeftParts[g].push(p)),h&&(h!==d&&t.disposableGeometries.push(h.geometry),t.rearRightParts[g].push(h))})}const o=e.getObjectByName("Aero_Parts_Dynamic");if(o){const c=[];o.traverse(d=>{d instanceof Xt&&c.push(d)}),c.forEach((d,u)=>{const{matchMesh:v,restMesh:b}=ma(d,r,g=>g.y>=.85&&g.z<=-1.42,`Aero_Wing_Upper_${u}`,`Aero_Lower_Package_${u}`);v&&(v!==d&&t.disposableGeometries.push(v.geometry),t.upperWingAero.push(v)),b&&(b!==d&&t.disposableGeometries.push(b.geometry),t.lowerAeroPackage.push(b))})}const n=e.getObjectByName("Exterior_Badges");if(n){const c=[];n.traverse(d=>{d instanceof Xt&&c.push(d)}),c.forEach((d,u)=>{const{matchMesh:v,restMesh:b}=ma(d,r,g=>g.y>=.85&&g.z<=-1.42,`Exterior_Badges_Wing_${u}`,`Exterior_Badges_Body_${u}`);v&&(v!==d&&t.disposableGeometries.push(v.geometry),t.wingBadges.push(v)),b&&(b!==d&&t.disposableGeometries.push(b.geometry),t.bodyBadges.push(b))})}return e.updateMatrixWorld(!0),t}$r.preload(Ot.expectedModelUrl,Ot.dracoDecoderPath);function Tc({cover:e,quality:r,activeShot:t,activeRevealAct:a,drsOpen:o,explodeProgressRef:n,highlightedSubsystem:c,reducedMotion:d,onReady:u}){const v=$r(Ot.expectedModelUrl,Ot.dracoDecoderPath),b=f.useRef(null),g=f.useRef(null),p=f.useContext(Ba),{wave:h,accent:y}=f.useContext(Pr),L=f.useRef(p.paint),R=f.useRef(null),i=f.useRef(null),E=f.useRef([]),G=f.useRef(-1),T=f.useRef(1),J=f.useRef(null),A=f.useRef(new Map),Y=f.useRef(null),O=f.useRef(null),j=f.useRef(null),U=f.useRef(null),C=f.useRef(null),D=f.useRef("hero"),{vehicleRoot:Q,groundingOffset:K,drsHinge:B,tachoPivot:H,steeringWheel:M,splitResult:_}=f.useMemo(()=>{const P=v.scene.clone(!0);P.updateMatrixWorld(!0);let k=null;const z=P.getObjectByName("Node_Wind_DRS"),$=P.getObjectByName("Wing_Flap_Active");if(z&&$&&$.parent===z){const oe=new yr().setFromObject($),Re=new ke;oe.getCenter(Re);const le=new ke(Re.x,oe.min.y+(oe.max.y-oe.min.y)*.42,oe.min.z+(oe.max.z-oe.min.z)*.58),X=z.worldToLocal(le.clone());k=new Va,k.name="DRS_Flap_Hinge",k.position.copy(X),z.remove($),$.position.sub(X),k.add($),z.add(k)}let ne=null;const ie=P.getObjectByName("Interior_Tacho_Dial_Dynamic"),Z=P.getObjectByName("Interior_Tacho_Needle");if(ie&&Z&&Z.parent){const oe=new yr().setFromObject(ie),Re=new ke;oe.getCenter(Re);const le=Z.parent,X=le.worldToLocal(Re.clone());ne=new Va,ne.name="Tacho_Needle_Pivot",ne.position.copy(X),le.remove(Z),Z.position.sub(X),ne.add(Z),le.add(ne)}const ae=new Set(["Material_Interior_Screen_Digital","Material_Interior_Screen_GPS_Digital","Material_DashClock_Dynamic"]);P.traverse(oe=>{if(!(oe instanceof Xt)||!(Array.isArray(oe.material)?oe.material:[oe.material]).some(Ue=>Ue&&ae.has(Ue.name)))return;const X=oe.geometry.clone(),pe=X.attributes.position;if(!pe)return;X.computeBoundingBox();const ye=X.boundingBox;if(!ye)return;const Ce=Math.max(.001,ye.max.x-ye.min.x),ge=Math.max(.001,ye.max.y-ye.min.y),Oe=new Float32Array(pe.count*2);for(let Ue=0;Ue<pe.count;Ue++){const fe=pe.getX(Ue),Se=pe.getY(Ue);Oe[Ue*2]=1-(fe-ye.min.x)/Ce,Oe[Ue*2+1]=(Se-ye.min.y)/ge}X.setAttribute("uv",new Zt(Oe,2)),oe.geometry=X});const xe=P.getObjectByName("Node_SteeringWheel")??null;P.updateMatrixWorld(!0);const F=new yr().setFromObject(P),I=new ke;F.getCenter(I);const re=[-I.x,-F.min.y,-I.z],q=Ec(P);return{vehicleRoot:P,groundingOffset:re,drsHinge:k,tachoPivot:ne,steeringWheel:xe,splitResult:q}},[v.scene]);f.useEffect(()=>(Ut.carRoot=Q,()=>{Ut.carRoot===Q&&(Ut.carRoot=null)}),[Q]),f.useEffect(()=>()=>{_.disposableGeometries.forEach(P=>P.dispose())},[_]),f.useLayoutEffect(()=>{Y.current=B,O.current=H,j.current=M,U.current=M?M.quaternion.clone():null;const P=mc(),k=yc(Q,{anisotropy:r.anisotropy,textures:P});b.current=k;const z=Sc(Q,_);R.current=z;const $=Ac(Q,_);i.current=$,g.current=nc(z,y),T.current=0,G.current=-1,Eo(z,n.current);const ne=new Map;for(const Z of[...k.handles.headlights,...k.handles.taillights])ne.set(Z,Z.emissiveIntensity);A.current=ne;const ie=[];for(const Z of z.materialRecords){const ae=Z.material;ae.name==="Material_Interior_Screen_Digital"||ae.name==="Material_Interior_Screen_GPS_Digital"?ie.push({mat:ae,base:ae.emissiveIntensity,kind:"screen"}):ae.name==="Material_Interior_Stitching_Dynamic"&&ie.push({mat:ae,base:ae.emissiveIntensity,kind:"stitch"})}return E.current=ie,u?.(k),()=>{$.resetToRest(),Eo(z,0),Q.updateMatrixWorld(!0),g.current?.dispose(),z.dispose(),k.dispose(),i.current=null,R.current=null,E.current=[],P.dispose()}},[Q,B,_,r.anisotropy,u]),f.useLayoutEffect(()=>{const P=R.current;if(!P)return;const k=L.current,z=_t[k]??_t[2],$=_t[p.paint]??_t[2];d?g.current?.stop():p.paint!==k&&g.current?.run(yt.paint[k][1],z.flopHighlight,z.flopShadow),g.current?.setFinishColors($.flopHighlight,$.flopShadow,$.flakeSparkle),L.current=p.paint;for(const ne of P.materialRecords){const{material:ie,baseColor:Z,dimmedColor:ae}=ne;switch(ie.name){case"Material_Chassis_Paint":Z.set(yt.paint[p.paint][1]),ie.color.copy(Z),ie instanceof zo&&(ie.metalness=$.metalness,ie.roughness=$.roughness,ie.clearcoat=$.clearcoat,ie.clearcoatRoughness=$.clearcoatRoughness,ie.envMapIntensity=$.envMapIntensity,ie.normalScale.set($.flakeScale,$.flakeScale),ne.baseEnvIntensity=$.envMapIntensity);break;case"Material_Rim_Primary":Z.set(yt.wheels[p.wheels][1]),ie.color.copy(Z);break;case"Material_Caliper_Dynamic":Z.set(yt.brakes[p.brakes][1]),ie.color.copy(Z),ie.emissive.copy(Z).multiplyScalar(p.brakes===2?.04:.24),ie.emissiveIntensity=p.brakes===2?.1:.48;break;case"Material_Exterior_Weissach_Dynamic":case"Material_Carbon_Trim_Static":ie instanceof zo&&(ie.roughness=p.carbon?.72:.42,ie.clearcoatRoughness=p.carbon?.54:.055,ie.clearcoat=p.carbon?.24:.96);continue;default:continue}ae.set("#13161d").lerp(Z,.42)}T.current=0},[p,d,Q,r.anisotropy,u]),f.useEffect(()=>{J.current!==c&&(J.current=c,T.current=0)},[c]);const w=f.useMemo(Oa,[]);return bt((P,k)=>{const z=R.current;if(!z)return;const $=Math.min(k,.05),ne=wr.current,{ignition:ie}=vo(),Z=e?0:n.current,ae=e&&(ne<.028||ne>.99)&&!d,xe=ae?ee.carEnergy:0,F=i.current,I=S.cabinFocus;if(C.current){const ye=d?0:We.energy,Ce=-.014*Math.sin(Math.min(1,We.progress*2.2)*Math.PI)*ye,ge=-We.direction*.011*ye,Oe=d?0:-.01*S.trackSpeed+(S.qaScrollActive?0:Math.sin(P.clock.elapsedTime*21)*.0018*S.trackSpeed*(1-I*.72)),Ue=Ot.targetPosition[0]+S.carX,fe=Ot.targetPosition[1]+Oe+Ce,Se=Ot.targetPosition[2]+S.carZ,Pe=S.carPitch,me=Ot.targetRotationY+S.carYaw,Ve=S.carRoll+ge;S.qaScrollActive||d?(C.current.position.set(Ue,fe,Se),C.current.rotation.set(Pe,me,Ve)):(C.current.position.x=V.damp(C.current.position.x,Ue,11,$),C.current.position.y=V.damp(C.current.position.y,fe,10,$),C.current.position.z=V.damp(C.current.position.z,Se,11,$),C.current.rotation.x=V.damp(C.current.rotation.x,Pe,10.5,$),C.current.rotation.y=V.damp(C.current.rotation.y,me,10.5,$),C.current.rotation.z=V.damp(C.current.rotation.z,Ve,10.5,$)),C.current.updateWorldMatrix(!0,!1),jt.matrixWorld.copy(C.current.matrixWorld),jt.matrixWorldInverse.copy(C.current.matrixWorld).invert(),jt.position.copy(C.current.position)}Math.abs(Z-G.current)>5e-5&&(Eo(z,Z,!1),G.current=Z);const re=!d&&Z<.002&&(e||a!==null);F&&(re?F.step($,!0,ee.qaOverrideActive&&ee.target==="car"):F.anyActive&&(F.resetToRest(),Eo(z,Z,!1)));const q=F?.wheelHeat,oe=q?Math.max(q.x,q.y,q.z,q.w):0,Re=F?Math.max(0,F.springs.hood.value):0,le=F?Math.max(F.springs["door-l"].value,F.springs["door-r"].value,0):0,X=Math.max(F?Math.max(0,F.springs["drs-engine"].value):0,!d&&(e||a!==null)?S.scrollDrs:0),pe=Math.max(ae?ee.carOpticsEnergy:0,d?0:S.scrollOptics);if(g.current){if(w&&w.progress<.999){const ye=w.fromIndex??(p.paint===2?0:2),Ce=_t[ye]??_t[2];g.current.oldColor.value.set((yt.paint[ye]??yt.paint[2])[1]),g.current.oldFlopHighlight.value.set(Ce.flopHighlight),g.current.oldFlopShadow.value.set(Ce.flopShadow),g.current.splashOrigin.value.copy(We.origin),g.current.advance(w.progress)}else g.current.splashOrigin.value.copy(We.origin),g.current.advance(h.value);if(g.current.scan.value=d?-8:Gs(),g.current.aoStrength.value=V.lerp(1,.18,Math.max(Z,I)),g.current.hoverEnergy.value=xe,g.current.hoverPos.value.copy(ee.carHitWorld),g.current.hoverSweep.value=ae?ee.carSweepProgress:1.5,g.current.hoverTime.value=P.clock.elapsedTime,g.current.hoodHover.value=Re,g.current.drsHeat.value=Math.max(X,S.scrollEngineGlow),g.current.focusZone.value=d?0:S.focusZone,g.current.focusIntensity.value=d?0:S.focusIntensity,g.current.focusSweep.value=d?1.5:S.focusSweepProgress,g.current.carInvMatrix.value.copy(jt.matrixWorldInverse),F){g.current.wheelHeat.value.copy(F.wheelHeat);for(let ye=0;ye<4;ye++)g.current.discCenters.value[ye].copy(F.discCentersWorld[ye]);g.current.discRadii.value.copy(F.discRadii)}}if(e||a!==null){const ye=ae&&ee.carSweepProgress<.65?Math.sin(Math.min(1,ee.carSweepProgress/.65)*Math.PI)*.42:0,Ce=d?0:We.energy*1.15,ge=1+xe*.18+pe*1.75+ye+Ce,Oe=1+xe*.14+S.trackReveal*.58+Math.max(X,S.scrollEngineGlow)*.92+Ce*.85,Ue=b.current;if(Ue){const Pe=e?ie:1;for(const me of Ue.handles.headlights){const Ve=A.current.get(me)??2.6;me.emissiveIntensity=Ve*Pe*ge}for(const me of Ue.handles.taillights){const Ve=A.current.get(me)??2.2;me.emissiveIntensity=Ve*Pe*Oe}}if(Y.current&&!o&&!d){const Pe=X*.27;Y.current.rotation.x=V.damp(Y.current.rotation.x,Pe,6.8,$)}const fe=b.current?.handles.calipers;if(fe&&fe.length>0&&p.brakes!==2){const Pe=.48+xe*.14+oe*.62;for(let me=0;me<fe.length;me++)fe[me].emissiveIntensity=Pe}const Se=E.current;for(let Pe=0;Pe<Se.length;Pe++){const me=Se[Pe];me.kind==="screen"?me.mat.emissiveIntensity=me.base+le*.45+I*.24:(me.mat.emissive.setRGB(.24*le,.025*le,.015*le),me.mat.emissiveIntensity=me.base+le*.16)}if(Ue){const Pe=V.lerp(.25,0,V.smoothstep(I,.02,.35));for(const Ie of Ue.handles.doorGlassL)Ie.opacity=Pe,Ie.visible=Pe>.008;const me=V.lerp(.25,.06,I),Ve=V.lerp(1.32,.24,I);for(const Ie of Ue.handles.cabinGlass)Ie.opacity=me,Ie.envMapIntensity=Ve;for(const Ie of Ue.handles.tachoDials)Ie.emissiveIntensity=V.lerp(.38,1.05,Math.max(I,le*.6))}if(O.current){const Pe=d||S.qaScrollActive?0:Math.sin(P.clock.elapsedTime*19)*.03*S.trackSpeed,me=V.clamp(S.tachoRpm+Pe,.1,.98);O.current.rotation.z=V.lerp(.85,-2.15,me)}if(j.current&&U.current&&Z<.002){const Pe=d||S.qaScrollActive?0:Math.sin(P.clock.elapsedTime*1.45)*.045*I,me=-(S.steerAngle*1.65+Pe);j.current.quaternion.copy(U.current),j.current.rotateZ(me)}}if(T.current<1){const ye=d?1:1-Math.exp(-$*7.2);Rc(z,c,T.current+$*1.1>=1?1:ye),T.current=d?1:Math.min(1,T.current+$*1.1)}}),f.useEffect(()=>{const P=Y.current;if(!P)return;const k=o?.22:0;if(d){P.rotation.x=k;return}const z=ao.to(P.rotation,{x:k,duration:.95,ease:"power2.inOut"});return()=>{z.kill()}},[o,d]),f.useEffect(()=>{if(e){D.current="cover";return}const P=c?`eng:${c}`:a?`reveal:${a}`:`shot:${t}`;if(D.current===P)return;D.current=P;const k=b.current;if(!k)return;const z=A.current,$=c==="chassis-optics"||a==="front"||!a&&!c&&t==="front-aero",ne=c==="aerodynamics"||c==="powertrain"||a==="rear"||a==="aerodynamics"||!a&&!c&&t==="rear-drs",ie=c!==null&&c!=="chassis-optics"&&c!=="aerodynamics"&&c!=="powertrain",Z=$?1.22:ie?.45:1,ae=ne?1.22:ie?.45:1,xe=[];for(const F of k.handles.headlights){const I=(z.get(F)??3)*Z;xe.push(ao.to(F,{emissiveIntensity:I,duration:.7,ease:"power2.out"}))}for(const F of k.handles.taillights){const I=(z.get(F)??2.4)*ae;xe.push(ao.to(F,{emissiveIntensity:I,duration:.7,ease:"power2.out"}))}return()=>{xe.forEach(F=>F.kill())}},[e,t,a,c]),l.jsxs("group",{ref:C,name:"porsche-911-gt3-rs-root",position:Ot.targetPosition,rotation:[0,Ot.targetRotationY,0],scale:Ot.targetScale,children:[l.jsx("primitive",{object:Q,position:K}),l.jsx(Cc,{vehicleRoot:Q,groundingOffset:K,actuatorRef:i,active:e&&!d}),l.jsx(Qs,{actuatorRef:i,groundingOffset:K,active:(e||a!==null)&&!d})]})}function _c({cover:e,quality:r,activeShot:t,activeRevealAct:a,drsOpen:o,engineering:n,reducedMotion:c,onVehicleReady:d}){const u=n.active?n.hoveredSubsystem??n.selectedSubsystem:null;return l.jsxs("group",{name:"vehicle-stage-mount",children:[l.jsx(f.Suspense,{fallback:null,children:l.jsx(Tc,{cover:e,quality:r,activeShot:t,activeRevealAct:a,drsOpen:o,explodeProgressRef:n.explodeProgressRef,highlightedSubsystem:u,reducedMotion:c,onReady:d})}),l.jsx(ac,{engineering:n})]})}function Dc({cover:e,reducedMotion:r,enabled:t}){const a=f.useContext(Pr),{size:o}=It(),n=f.useRef(null),c=f.useRef(null),d=f.useRef(null),u=o.width/Math.max(1,o.height)<.85,v=u?3.55:2.4,b=u?6.2:3.6,g=u?0:.2,p=u?0:-1.8,h=f.useMemo(()=>{const y=new vr(10.42,10.42,3.72,64,1,!1);y.translate(0,1.86,0);const L=new Je({side:Da,transparent:!0,depthTest:!0,depthWrite:!1,blending:Pt,uniforms:{uTime:{value:0},uAccent:a.accent,uRingCenter:{value:new ke(g,v,p)},uRingRadius:{value:b},uRingColor:{value:new Ge("#fff5e6")},uCoveColor:{value:new Ge("#1f6bff")},uCoveMix:{value:0},uStrength:{value:1}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uAccent;
        uniform vec3 uRingCenter;
        uniform float uRingRadius;
        uniform vec3 uRingColor;
        uniform vec3 uCoveColor;
        uniform float uCoveMix;
        uniform float uStrength;
        varying vec3 vWorldPos;

        // Fast smooth 3D gradient-free value noise for slow wispy studio mist
        float hash31(vec3 p) {
          p = fract(p * vec3(0.1031, 0.1030, 0.0973));
          p += dot(p, p.yxz + 33.33);
          return fract((p.x + p.y) * p.z);
        }

        float noise3D(vec3 p) {
          vec3 i = floor(p);
          vec3 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);

          float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
          float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
          float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
          float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
          float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
          float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
          float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
          float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

          float nx00 = mix(n000, n100, f.x);
          float nx10 = mix(n010, n110, f.x);
          float nx01 = mix(n001, n101, f.x);
          float nx11 = mix(n011, n111, f.x);
          float nxy0 = mix(nx00, nx10, f.y);
          float nxy1 = mix(nx01, nx11, f.y);
          return mix(nxy0, nxy1, f.z);
        }

        // 2-octave organic drifting studio mist wisps (tactile, wispy air — never flat uniform grey!)
        float mistDensity(vec3 p, float t) {
          vec3 wind = vec3(t * 0.045, t * 0.015, -t * 0.032);
          float n1 = noise3D(p * 0.36 + wind);
          float n2 = noise3D(p * 0.85 - wind * 0.65);
          float wisp = 0.45 + 0.95 * pow(n1 * 0.65 + n2 * 0.35, 1.2);

          // Slightly richer wispy low mist hugging the concrete floor + soft veil beneath the ceiling cove
          float lowHaze = exp(-max(0.0, p.y) * 1.02) * 0.95;
          float ceilHaze = exp(-pow((p.y - (uRingCenter.y - 0.6)) * 0.78, 2.0)) * 0.72;
          float radialKeep = 1.0 - smoothstep(8.4, 10.4, length(p.xz));
          return wisp * (0.28 + lowHaze + ceilHaze) * radialKeep;
        }

        // Henyey-Greenstein forward scattering phase
        float hgPhase(float cosTheta, float g) {
          float g2 = g * g;
          return (1.0 - g2) / (4.0 * 3.14159265 * pow(max(0.12, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));
        }

        // Analytical soft volumetric shadow cast by Porsche chassis ellipsoid from overhead light
        float carShadowMask(vec3 p) {
          // Soft shadow cone directly underneath & behind car body relative to overhead ring
          vec3 d = (p - vec3(0.0, 0.54, 0.0)) / vec3(1.12, 0.62, 2.35);
          float inside = 1.0 - smoothstep(0.85, 1.35, length(d));
          // Downward shadow footprint below car silhouette
          float underFoot = (1.0 - smoothstep(0.75, 1.35, length(vec2(p.x / 1.05, p.z / 2.2))))
            * (1.0 - smoothstep(0.0, 0.95, p.y));
          return 1.0 - clamp(max(inside * 0.85, underFoot * 0.7), 0.0, 0.88);
        }

        void main() {
          vec3 ro = cameraPosition;
          vec3 toEnd = vWorldPos - ro;
          float maxDist = min(length(toEnd), 18.5);
          vec3 rd = toEnd / max(0.0001, length(toEnd));

          // Interleaved gradient blue-noise jitter eliminates any ray-marching slice banding!
          float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));

          const int STEPS = 14;
          float tStart = 1.4;
          float span = max(0.1, maxDist - tStart);
          float dt = span / float(STEPS);

          vec3 accum = vec3(0.0);

          // World positions of twin asymmetric cove scattering sources
          vec3 rightCove = vec3(-3.3, 0.35, -9.2);
          vec3 leftCove  = vec3(-7.6, 0.25, -6.0);

          for (int i = 0; i < STEPS; i++) {
            float t = tStart + (float(i) + jitter) * dt;
            vec3 p = ro + rd * t;

            // Skip steps above ceiling slab or below concrete floor
            if (p.y < 0.02 || p.y > 3.65) continue;

            float dens = mistDensity(p, uTime);
            float shadow = carShadowMask(p);

            // 1. Overhead Recessed Circular Ceiling Ring Volumetric Curtain
            vec2 toP = p.xz - uRingCenter.xz;
            float rLen = max(0.001, length(toP));
            vec2 closestXZ = uRingCenter.xz + (toP / rLen) * uRingRadius;
            vec3 ringPt = vec3(closestXZ.x, uRingCenter.y, closestXZ.y);
            vec3 Lring = p - ringPt;
            float dRing = length(Lring);
            vec3 LringDir = Lring / max(0.01, dRing);

            // Downward light curtain tightly focused beneath recessed ceiling cove in central studio air
            // Leaves far-left & far-right corners pure obsidian while creating the exact velvety top mist of reference!
            float downMask = smoothstep(-0.04, 0.56, -LringDir.y) * smoothstep(uRingCenter.y + 0.02, uRingCenter.y - 0.14, p.y);
            float centerCurtain = exp(-dot(p.xz - vec2(0.0, -3.2), p.xz - vec2(0.0, -3.2)) * 0.036);
            float ringPhase = 0.35 + 0.95 * hgPhase(dot(rd, -LringDir), 0.54);
            float ringFalloff = (downMask * centerCurtain) / (1.0 + dRing * dRing * 0.62);
            vec3 ringFog = uRingColor * ringFalloff * ringPhase * 0.0115;

            // 2. Twin Asymmetric Floor-Wall Cove Volumetric Bloom (morphs smoothly per scroll scene!)
            vec3 Lrc = p - rightCove;
            float dRC = length(Lrc);
            float rcPhase = 0.35 + 1.05 * hgPhase(dot(rd, -Lrc / max(0.01, dRC)), 0.58);
            float rcAtten = exp(-max(0.0, p.y) * 0.92) / (1.0 + dRC * dRC * 0.16);

            vec3 Llc = p - leftCove;
            float dLC = length(Llc);
            float lcPhase = 0.35 + 0.90 * hgPhase(dot(rd, -Llc / max(0.01, dLC)), 0.52);
            float lcAtten = exp(-max(0.0, p.y) * 1.45) / (1.0 + dLC * dLC * 0.24);

            vec3 activeCoveCol = mix(uAccent, uCoveColor, uCoveMix);
            vec3 coveFog = activeCoveCol * (rcAtten * rcPhase * 0.0145 + lcAtten * lcPhase * 0.0072);

            accum += (ringFog * shadow + coveFog * (0.45 + 0.55 * shadow)) * dens * dt;
          }

          // Restrained cinema-grade volumetric mist (subtle tactile depth, NEVER milky!)
          vec3 finalMist = accum * uStrength;
          gl_FragColor = vec4(finalMist, 1.0);
        }
      `}),R=new bs(.68,2.75,28,1,!0);R.translate(0,-1.375,0),R.rotateX(-Math.PI/2);const i=new Je({transparent:!0,depthTest:!0,depthWrite:!1,side:gr,blending:Pt,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        varying vec3 vLocalPos;
        varying vec3 vWorldPos;
        void main() {
          vLocalPos = position;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          vec4 mv = viewMatrix * wp;
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uOpacity;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        varying vec3 vLocalPos;
        varying vec3 vWorldPos;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float vNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          // Axial fraction from headlamp lens (0.0) to far fade (1.0)
          float zFrac = clamp(vLocalPos.z / 2.75, 0.0, 1.0);
          // Smooth tip fade right at lens + soft long exponential tail
          float axial = smoothstep(0.0, 0.12, zFrac) * pow(1.0 - zFrac, 2.35);
          // Soft silhouette Fresnel so cone edges NEVER show a hard geometric border
          float edgeSoft = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 2.1);
          // Wispy slow-drifting dust/mist modulation inside the beam
          float wisp = 0.65 + 0.55 * vNoise(vWorldPos.xz * 1.45 + vec2(uTime * 0.09, -uTime * 0.06));
          // Clip cleanly above concrete floor
          float floorFade = smoothstep(0.0, 0.16, vWorldPos.y);

          float intensity = axial * edgeSoft * wisp * floorFade * uOpacity * 0.088;
          vec3 beamCol = vec3(0.90, 0.95, 1.0) * intensity;
          gl_FragColor = vec4(beamCol, 1.0);
        }
      `});return{volGeo:y,volMat:L,coneGeo:R,coneMat:i}},[a.accent,v,b,g,p]);return f.useEffect(()=>()=>{h.volGeo.dispose(),h.volMat.dispose(),h.coneGeo.dispose(),h.coneMat.dispose()},[h]),bt(y=>{const{ignition:L}=vo(),R=1-V.smoothstep(S.studioBreakup,.04,.52),i=(e?1:.72)*R;n.current&&(n.current.visible=i>.004),h.volMat.uniforms.uTime.value=r?0:y.clock.elapsedTime,h.volMat.uniforms.uRingCenter.value.set(g,v,p),h.volMat.uniforms.uRingRadius.value=b,h.volMat.uniforms.uRingColor.value.copy(S.ringColor),h.volMat.uniforms.uCoveMix.value=0,h.volMat.uniforms.uStrength.value=i;const E=1-V.smoothstep(S.cabinFocus,.04,.36),G=(e?L*(1+S.scrollOptics*1.35):.65+S.scrollOptics*.85)*E;h.coneMat.uniforms.uTime.value=r?0:y.clock.elapsedTime,h.coneMat.uniforms.uOpacity.value=G,c.current&&(c.current.visible=G>.005),d.current&&(d.current.visible=G>.005)}),t?l.jsxs("group",{name:"volumetric-showroom-atmosphere",children:[l.jsx("mesh",{ref:n,geometry:h.volGeo,material:h.volMat,renderOrder:4,frustumCulled:!1}),l.jsx("mesh",{ref:c,geometry:h.coneGeo,material:h.coneMat,position:[.7,.76,1.66],rotation:[.16,.04,0],renderOrder:5}),l.jsx("mesh",{ref:d,geometry:h.coneGeo,material:h.coneMat,position:[-.7,.76,1.66],rotation:[.16,-.04,0],renderOrder:5})]}):null}function Ic({quality:e,cover:r,activeShot:t,orbitMode:a,drsOpen:o,reveal:n,engineering:c,pointerRef:d,reducedMotion:u,resetSignal:v,onVehicleReady:b,introDone:g,onExperienceReady:p,onOrbitStateChange:h,onAutoOrbitPause:y}){const[L,R]=f.useState(!1),[i,E]=f.useState(!1),G=f.useRef(!1),T=i&&g,J=f.useCallback(U=>{R(!0),Ds(),b?.(U)},[b]),A=f.useCallback(()=>{E(!0),p?.()},[p]),Y=n.active?Nt[n.actIndex]??Nt[0]:null,O=c.active?c.hoveredSubsystem??c.selectedSubsystem:null,j=c.active?O?Vn[O].lighting:ii:Y?.lighting??null;return l.jsxs(qs,{reduced:u,children:[l.jsx("color",{attach:"background",args:["#060608"]}),l.jsx("fog",{attach:"fog",args:["#070709",14.5,34]}),l.jsx(Js,{renderFrame:G,anisotropy:e.anisotropy,onExperienceReady:A}),l.jsx(Ks,{renderFrame:G,active:T,tier:e.tier}),l.jsx(ni,{reduced:u,resolution:e.tier==="low"?0:Math.min(768,e.reflectorResolution)}),l.jsx(oc,{cover:r,quality:e,activeShot:t,overrideLighting:j,pointerRef:d,reducedMotion:u}),l.jsx(Hi,{cover:r,quality:e,vehicleReady:L,explodeProgressRef:c.explodeProgressRef,pointerRef:d,reducedMotion:u}),l.jsx(Dc,{cover:r,reducedMotion:u,enabled:e.enableAtmosphericShader}),l.jsxs(f.Suspense,{fallback:null,children:[l.jsx(wi,{reducedMotion:u}),l.jsx(Si,{reducedMotion:u}),l.jsx(yi,{cover:r,experienceReady:T,reducedMotion:u})]}),l.jsx(Ai,{cover:r,reducedMotion:u}),l.jsx(_c,{cover:r,quality:e,activeShot:t,activeRevealAct:Y?.id??null,drsOpen:o,engineering:c,reducedMotion:u,onVehicleReady:J}),l.jsx(Ei,{cover:r,vehicleReady:T,pointerRef:d,reducedMotion:u}),l.jsx(di,{cover:r,activeShot:t,orbitMode:a,vehicleReady:T,pointerRef:d,reducedMotion:u,resetSignal:v,reveal:n,engineering:c,onOrbitStateChange:h,onAutoOrbitPause:y})]})}class Lc extends f.Component{state={hasError:!1};static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(r){console.error("[APEX 3D Studio] WebGL ErrorBoundary caught:",r),this.props.onError?.(r.message||"Error creating WebGL context.")}render(){return this.state.hasError?null:this.props.children}}function Fc(e,r){const t=e.canvas,a=c=>(c.toneMapping=Ss,c.toneMappingExposure=1.05,c);try{return a(new $o({canvas:t,antialias:r,alpha:!0,depth:!0,stencil:!1,powerPreference:"default",failIfMajorPerformanceCaveat:!1}))}catch{}try{return a(new $o({canvas:t,antialias:!1,alpha:!0,depth:!0,stencil:!1,powerPreference:"default",failIfMajorPerformanceCaveat:!1}))}catch{}const o={antialias:!1,alpha:!0,depth:!0,stencil:!1,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!1},n=t.getContext("webgl2",o)||t.getContext("webgl",o)||t.getContext("experimental-webgl",o);if(!n)throw new Error("WebGL is disabled or blocked by your browser GPU settings (check Firefox hardware acceleration / webgl.disabled).");return a(new $o({canvas:t,context:n,antialias:!1,alpha:!0}))}function Nc({onGenuineContextLost:e}){const r=It(t=>t.gl);return f.useEffect(()=>{let t=!1;const a=r.domElement,o=n=>{t||(n.preventDefault(),e())};return a.addEventListener("webglcontextlost",o,!1),()=>{t=!0,a.removeEventListener("webglcontextlost",o,!1)}},[r,e]),null}function as(e){const r=e.tier==="low"?8e5:e.tier==="medium"?125e4:185e4;return Math.min(e.dpr[1],1.75,window.devicePixelRatio||1,Math.sqrt(r/Math.max(1,window.innerWidth*window.innerHeight)))}function Oc({paused:e,quality:r,active:t,setDpr:a}){const o=It(d=>d.size),n=f.useRef({seconds:0,frames:0,slow:0,fast:0}),c=as(r);return f.useEffect(()=>{n.current={seconds:0,frames:0,slow:0,fast:0},a(c)},[c,a]),bt(({gl:d},u)=>{if(!t||e||document.hidden||u>2)return;const v=n.current;if(v.frames++,v.seconds+=u,v.seconds<1)return;const b=v.frames/v.seconds;v.slow=b<42?v.slow+1:0,v.fast=b>56?v.fast+1:0,v.seconds=v.frames=0;const g=d.getPixelRatio(),p=Math.min(c,Math.max(c*.72,360/Math.max(1,Math.min(o.width,o.height))));v.slow>=(b<26?1:2)&&g>p?(a(Math.max(p,g-(b<26?.3:.15))),v.slow=0):v.fast>=8&&g<c&&(a(Math.min(c,g+.1)),v.fast=0)}),null}const Bc=3;function Hc({paused:e,cover:r,activeShot:t,orbitMode:a,drsOpen:o,reveal:n,engineering:c,pointerRef:d,reducedMotion:u,resetSignal:v,onVehicleReady:b,introDone:g,onExperienceReady:p,onWebGLUnavailableChange:h,onOrbitStateChange:y,onAutoOrbitPause:L}){const[R,i]=f.useState(()=>nn()),[E,G]=f.useState(()=>as(R)),[T,J]=f.useState(0),[A,Y]=f.useState("active"),[O,j]=f.useState(null),U=f.useRef(0),C=f.useRef(null);f.useEffect(()=>{const M=()=>i(nn());return window.addEventListener("resize",M),()=>window.removeEventListener("resize",M)},[]),f.useEffect(()=>{h?.(A==="unavailable")},[A,h]),f.useEffect(()=>{if(A!=="active")return;let M;const _=Bn(({experienceReady:w})=>{window.clearTimeout(M),!w&&(M=window.setTimeout(()=>{j("Loading stopped. Check your connection and retry."),Y("unavailable")},12e4))});return()=>{_(),window.clearTimeout(M)}},[A,T]);const D=f.useCallback(()=>{if(C.current!==null&&(window.clearTimeout(C.current),C.current=null),U.current>=Bc){j("WebGL GPU context could not be restored automatically."),Y("unavailable");return}Y("recovering");const M=()=>{document.visibilityState==="visible"&&(U.current+=1,Ya(),J(_=>_+1),Y("active"))};document.visibilityState==="visible"&&(C.current=window.setTimeout(M,800))},[]);f.useEffect(()=>{const M=()=>{document.visibilityState==="visible"&&A==="recovering"&&D()};return document.addEventListener("visibilitychange",M),()=>{document.removeEventListener("visibilitychange",M)}},[A,D]),f.useEffect(()=>()=>{C.current!==null&&window.clearTimeout(C.current)},[]);const Q=f.useCallback(M=>{U.current=0,j(null),Y("active"),b?.(M)},[b]),K=f.useCallback(M=>{j(M),Y("unavailable")},[]),B=f.useCallback(()=>{U.current=0,j(null),Ya(!0),J(M=>M+1),Y("active")},[]),H=f.useCallback(M=>{try{return Fc(M,R.antialias)}catch(_){throw K(_ instanceof Error?_.message:"Renderer unavailable"),_}},[R.antialias,K]);return A==="unavailable"?l.jsxs("div",{className:"hero__webgl hero__webgl--fallback",role:"alert",children:[l.jsx("img",{src:ur("/collection/slate-metallic-0.webp"),alt:"Porsche 911 GT3 RS"}),l.jsxs("div",{className:"webgl-recovery",children:[l.jsx("h1",{className:"t-display",children:"Porsche 911 GT3 RS"}),l.jsx("p",{className:"t-body",title:O??void 0,children:"3D is unavailable. Browse the studio photography or retry."}),l.jsx("button",{type:"button",className:"btn-primary",onClick:Gn,children:"Collection"}),l.jsx("button",{type:"button",className:"btn-secondary",onClick:B,children:"Retry 3D"})]})]}):A==="recovering"?l.jsx("div",{className:"hero__webgl hero__webgl--fallback",role:"status","aria-live":"polite",children:l.jsx("div",{className:"webgl-recovery",children:l.jsx("span",{className:"t-eyebrow",children:"RESTORING 3D GPU CONTEXT…"})})}):l.jsx("div",{className:"hero__webgl",role:"region","aria-label":"Interactive 3D Porsche 911 GT3 RS Studio",children:l.jsx(Lc,{onError:K,children:l.jsxs(Ms,{frameloop:e?"demand":"always",dpr:E,shadows:R.tier!=="low"?"percentage":!1,camera:{fov:34,near:.12,far:280,position:[4.75,1.55,5.25]},gl:H,children:[l.jsx(Oc,{setDpr:G,paused:e,quality:R,active:g}),l.jsx(Nc,{onGenuineContextLost:D}),l.jsx(Ic,{cover:r,quality:R,activeShot:t,orbitMode:a,drsOpen:o,reveal:n,engineering:c,pointerRef:d,reducedMotion:u,resetSignal:v,onVehicleReady:Q,introDone:g,onExperienceReady:p,onOrbitStateChange:y,onAutoOrbitPause:L})]},`gl-${T}`)},`eb-${T}`)})}function Wc(e,r){const t=f.useRef(0),a=f.useRef(null),o=f.useRef(0),[n,c]=f.useState(0),[d,u]=f.useState(0),[v,b]=f.useState(!1),[g,p]=f.useState(null),[h,y]=f.useState(null),[L,R]=f.useState(!0),[i,E]=f.useState(!1),G=f.useCallback(C=>{const D=Math.round(Math.max(0,Math.min(1,C))*100);D!==o.current&&(o.current=D,c(D))},[]),T=f.useCallback((C,D,Q)=>{const K=Math.max(0,Math.min(1,C));a.current?.kill(),u(K);const B=Math.abs(K-t.current);if(r||B<.002){t.current=K,G(K),b(!1);return}const H=K>t.current,M=H?Math.max(.85,B*3.15):Math.max(.75,B*2.45),_=D??M;b(!0);const w={value:t.current};a.current=ao.to(w,{value:K,duration:_,ease:Q??(H?"power2.inOut":"power3.inOut"),onUpdate:()=>{t.current=w.value,G(w.value)},onComplete:()=>{t.current=K,G(K),b(!1)}})},[r,G]),J=f.useCallback(C=>{const D=Math.max(0,Math.min(1,C));a.current?.kill(),t.current=D,u(D),b(!1),G(D)},[G]),A=f.useCallback(()=>{T(d>=.5?0:1)},[T,d]),Y=f.useCallback(C=>{p(C),y(null)},[]),O=f.useCallback(C=>{y(C)},[]),j=f.useCallback(()=>{R(C=>!C)},[]),U=f.useCallback(()=>{E(C=>!C)},[]);return f.useEffect(()=>{e||(p(null),y(null),E(!1),T(0,r?0:1.05))},[e,T,r]),f.useEffect(()=>()=>{a.current?.kill()},[]),{explodeProgressRef:t,explodePercent:n,explodeTarget:d,isExploded:d>=.5,isAnimating:v,selectedSubsystem:g,hoveredSubsystem:h,showHotspots:L,drsOpen:i,toggleExplode:A,animateToProgress:T,scrubToProgress:J,selectSubsystem:Y,hoverSubsystem:O,toggleHotspots:j,toggleDrs:U}}function Uc(e,r){const[t,a]=f.useState(0),[o,n]=f.useState(!0),[c,d]=f.useState(!1),[u,v]=f.useState(!1),b=f.useRef(null),g=f.useRef(0),p=f.useRef(null),h=f.useRef(!1),y=f.useRef(!1);f.useEffect(()=>{b.current=null,e?(a(0),d(!1),n(!r),v(!1),y.current=!1,h.current=!1,g.current=0,p.current&&(p.current.style.transform="scaleX(0)")):(v(!1),y.current=!1,h.current=!1,g.current=0)},[e,r]),f.useEffect(()=>{if(!e)return;let A=!0;return mo(Y=>{if(b.current!==null&&Math.abs(window.scrollY-b.current)<1)return;b.current=null;const O=A&&Y<Wr.reveal+.012;if(A=!1,O||Y<Wr.reveal||Y>=Wr.engineering)return;const j=Math.min(.99999,(Y-Wr.reveal)/(Wr.engineering-Wr.reveal))*Nt.length,U=Math.floor(j);n(!1),d(!1),a(U),g.current=j-U;const C=!!Nt[U].supportsDrsDemo&&j-U>.26&&j-U<.74;y.current=C,v(C),p.current&&(p.current.style.transform="scaleX("+g.current+")")})},[e]),f.useEffect(()=>{p.current&&(p.current.style.transform="scaleX("+g.current+")")},[t]),f.useEffect(()=>{const A=Nt[t];h.current=!1,A?.supportsDrsDemo||y.current&&(y.current=!1,v(!1))},[t]),f.useEffect(()=>{if(!e||!o||c)return;const A=Nt[t]??Nt[0];let Y=0,O=performance.now();const j=U=>{if(document.querySelector("dialog[open], .mobile-drawer")||document.hidden){O=U,Y=requestAnimationFrame(j);return}if(b.current!==null&&Math.abs(window.scrollY-b.current)>=1||window.scrollY<Qo(0)-4||window.scrollY>Qo(1)+5)return;const C=Math.max(0,Math.min((U-O)/1e3,.08));O=U;const D=Math.min(1,g.current+C/A.duration);if(g.current=D,r||(b.current=Qo((t+D)/Nt.length),window.scrollTo({top:b.current,behavior:"instant"}),b.current=window.scrollY),p.current&&(p.current.style.transform=`scaleX(${D.toFixed(4)})`),A.supportsDrsDemo&&!h.current){const Q=D>=.26&&D<=.74;Q!==y.current&&(y.current=Q,v(Q))}if(D>=1)if(t<Nt.length-1){g.current=0,p.current&&(p.current.style.transform="scaleX(0)"),a(Q=>Q+1);return}else{n(!1),d(!0);return}Y=window.requestAnimationFrame(j)};return Y=window.requestAnimationFrame(j),()=>window.cancelAnimationFrame(Y)},[e,o,c,t,r]);const L=f.useCallback(A=>{const Y=Math.max(0,Math.min(Nt.length-1,A));g.current=0,p.current&&(p.current.style.transform="scaleX(0)"),a(Y),d(!1),n(!0)},[]),R=f.useCallback(()=>{a(A=>{const Y=(A+1)%Nt.length;return g.current=0,p.current&&(p.current.style.transform="scaleX(0)"),Y}),d(!1),n(!0)},[]),i=f.useCallback(()=>{a(A=>{const Y=(A-1+Nt.length)%Nt.length;return g.current=0,p.current&&(p.current.style.transform="scaleX(0)"),Y}),d(!1),n(!0)},[]),E=f.useCallback(()=>{if(c){g.current=0,p.current&&(p.current.style.transform="scaleX(0)"),a(0),d(!1),n(!0);return}n(A=>!A)},[c]),G=f.useCallback(()=>{g.current=0,p.current&&(p.current.style.transform="scaleX(0)"),a(0),d(!1),n(!0)},[]),T=f.useCallback(()=>{n(!1)},[]),J=f.useCallback(()=>{h.current=!0,v(A=>{const Y=!A;return y.current=Y,Y})},[]);return{actIndex:t,isPlaying:o,isComplete:c,drsOpen:u,actProgressRef:g,activeBarRef:p,selectAct:L,nextAct:R,prevAct:i,togglePlay:E,replay:G,pauseForManualInspect:T,toggleDrs:J}}function Gc({shot:e,visible:r,onReturnToHero:t}){const a=f.useRef(null);f.useEffect(()=>{!r&&a.current?.contains(document.activeElement)&&document.activeElement?.blur()},[r]);const o=n=>{n.currentTarget.blur(),t()};return l.jsxs("div",{ref:a,className:`cinema-caption${r?" cinema-caption--visible":""}`,"aria-hidden":!r,inert:!r,children:[l.jsxs("div",{className:"cinema-caption__eyebrow",children:[l.jsx("span",{className:"hero__eyebrow-rule","aria-hidden":"true"}),l.jsxs("span",{className:"t-eyebrow",children:["CAM ",e.index," · ",e.lensSpec]})]}),l.jsx("h2",{className:"cinema-caption__title t-display",children:e.title}),l.jsx("p",{className:"cinema-caption__body t-body",children:e.caption}),l.jsxs("button",{type:"button",className:"cinema-caption__back",onClick:o,tabIndex:r?0:-1,children:[l.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:l.jsx("path",{d:"M13.5 8H2.5M2.5 8L7 3.5M2.5 8L7 12.5",stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"square"})}),l.jsx("span",{children:"RETURN TO HERO"})]})]})}function An(e){return e<.024||e>=.99?"monolith":e<.175?"shatter":e<.285?"front-aero":e<.395?"pccb":e<.505?"drs":e<.615?"flatsix":e<.896?"cockpit-wheel":"return"}function Cn(e){return e>=.042&&e<=.168?"shatter":e>=.902&&e<=.954?"return":"none"}const jc={shatter:{eyebrow:"02 // STUDIO DECONSTRUCTION",title:"RELEASED ONTO THE CIRCUIT",spec:"MIDNIGHT RUN · WET ASPHALT · 9,000 RPM FLAT-SIX"},return:{eyebrow:"08 // ARCHITECTURAL RESET",title:"RETURNING TO THE GALLERY",spec:"STUDIO SEALING · MONOLITH IMPACT · CYCLE ↻"}};function zc({visible:e,isCover:r}){const[t,a]=f.useState(()=>An(S.journey)),[o,n]=f.useState(()=>Cn(S.journey));if(f.useEffect(()=>mo(u=>{const v=An(u),b=Cn(u);a(g=>g===v?g:v),n(g=>g===b?g:b)}),[]),!e)return null;const c=r&&o!=="none",d=o!=="none"?jc[o]:null;return l.jsxs(l.Fragment,{children:[l.jsx("div",{className:`scroll-beat${c?" scroll-beat--visible":""}`,"data-beat":c?o:"none","aria-live":"polite","aria-hidden":!c,children:c&&d&&l.jsxs("div",{className:"scroll-beat__inner",children:[l.jsx("span",{className:"scroll-beat__eyebrow",children:d.eyebrow}),l.jsx("h2",{className:"scroll-beat__title",children:d.title}),l.jsx("p",{className:"scroll-beat__spec",children:d.spec})]},o)}),l.jsx("nav",{className:"scroll-rail","data-scene":t,"aria-label":"Cinematic chapters",children:Os.map(u=>{const v=t===u.id;return l.jsxs("button",{type:"button",className:`scroll-rail__item${v?" scroll-rail__item--active":""}`,"aria-current":v?"step":void 0,onClick:()=>Lr(u.targetJourney),children:[l.jsxs("span",{className:"scroll-rail__label",children:[l.jsx("em",{children:u.index})," ",u.label]}),l.jsx("span",{className:"scroll-rail__tick","aria-hidden":"true"})]},u.id)})})]})}var Xc=Rs();function ns(){return l.jsxs("svg",{className:"brand-mark",viewBox:"0 0 36 28",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[l.jsx("path",{d:"M3 24L15.4 4H20.6L33 24H28.3L18 7.5L7.7 24H3Z",fill:"#F4F5F7"}),l.jsx("path",{d:"M11.6 19.2H24.4L26.2 22H9.8L11.6 19.2Z",fill:"#98A0AD",fillOpacity:"0.6"}),l.jsx("path",{d:"M16.6 12.6L18 10.3L19.4 12.6H16.6Z",fill:"#D71920"})]})}const xt=180,ro=148,kn=2*Math.PI*ro;function Vc(e){return[{id:"models",index:"01",label:"CHASSIS & CABIN GLB",status:e>=.42?"done":"active"},{id:"textures",index:"02",label:"CYCLES HDRI & MAPS",status:e>=.7?"done":e>=.42?"active":"pending"},{id:"shaders",index:"03",label:"GPU SHADER WARMUP",status:e>=.92?"done":e>=.7?"active":"pending"},{id:"stage",index:"04",label:"CALIBRATING STAGE",status:e>=1?"done":e>=.92?"active":"pending"}]}function Do({position:e}){return l.jsxs("svg",{className:`studio-loader__reticle studio-loader__reticle--${e}`,width:"22",height:"22",viewBox:"0 0 22 22",fill:"none","aria-hidden":"true",children:[l.jsx("circle",{cx:"11",cy:"11",r:"4.5",stroke:"currentColor",strokeWidth:"0.9"}),l.jsx("line",{x1:"11",y1:"1",x2:"11",y2:"21",stroke:"currentColor",strokeWidth:"0.8"}),l.jsx("line",{x1:"1",y1:"11",x2:"21",y2:"11",stroke:"currentColor",strokeWidth:"0.8"})]})}function Zc({ready:e,onComplete:r}){const t=f.useMemo(()=>Es(),[]),a=t!==null,[o,n]=f.useState(()=>fo()),[c,d]=f.useState(()=>a?Math.round(t*100):Math.max(4,fo().percent)),[u,v]=f.useState(!1),[b,g]=f.useState(!1),p=f.useRef(c),h=f.useRef(c);f.useLayoutEffect(()=>{const C=document.getElementById("root");document.documentElement.classList.add("ap-lock"),C.inert=!0;const D=()=>{C.inert=!1,document.documentElement.classList.remove("ap-lock")};if(!b)return D;let Q=!1;const K=window.playAlienIntro,B=()=>{Q||(D(),r())};return K?K().then(B,B):B(),()=>{Q=!0,D()}},[b,r]),f.useEffect(()=>{if(!u)return;const C=window.setTimeout(()=>g(!0),360);return()=>window.clearTimeout(C)},[u]),f.useEffect(()=>{if(a||u||c<100)return;const C=window.setTimeout(()=>v(!0),180);return()=>window.clearTimeout(C)},[a,u,c]),f.useEffect(()=>{if(!(a||b))return Bn(C=>{n(C),p.current=C.experienceReady?100:Math.max(p.current,C.percent)})},[a,b]),f.useEffect(()=>{a||e&&(p.current=100)},[e,a]),f.useEffect(()=>{if(a||b)return;let C=0,D=performance.now();const Q=K=>{const B=Math.min(.2,Math.max(.001,(K-D)/1e3));D=K;const H=p.current,M=h.current,_=H-M;if(Math.abs(_)>.08){const w=H>=100?11.5:8.5,P=M+_*(1-Math.exp(-B*w));h.current=P,d(P)}else M!==H&&(h.current=H,d(H));if((e||o.experienceReady)&&h.current>=99.6){h.current=100,d(100);return}C=requestAnimationFrame(Q)};return C=requestAnimationFrame(Q),()=>cancelAnimationFrame(C)},[a,e,o.experienceReady,b]);const y=f.useMemo(()=>{const C=[];for(let K=0;K<120;K++){const B=K/120*Math.PI*2-Math.PI/2,H=K%10===0,M=H?156.5:159.5,_=164.5;C.push({x1:xt+Math.cos(B)*M,y1:xt+Math.sin(B)*M,x2:xt+Math.cos(B)*_,y2:xt+Math.sin(B)*_,major:H})}const D=[];for(let K=0;K<36;K++){const B=K/36*Math.PI*2-Math.PI/2,H=K%9===0,M=H?127.5:134.5,_=143;D.push({x1:xt+Math.cos(B)*M,y1:xt+Math.sin(B)*M,x2:xt+Math.cos(B)*_,y2:xt+Math.sin(B)*_,cardinal:H})}const Q=[45,135,225,315].map(K=>{const B=K*Math.PI/180;return{x1:xt+Math.cos(B)*86,y1:xt+Math.sin(B)*86,x2:xt+Math.cos(B)*124,y2:xt+Math.sin(B)*124}});return{outer:C,inner:D,spokes:Q}},[]);if(b)return null;const L=a?t:Math.max(0,Math.min(1,c/100)),R=Math.round(L*100),i=a?Vc(t):o.stages,E=-Math.PI/2+L*Math.PI*2,G=xt+Math.cos(E)*ro,T=xt+Math.sin(E)*ro,J=kn*(1-L),A=150,Y=46,O=Y*L,j=A+Y-O,U=l.jsxs("div",{className:`studio-loader${u?" studio-loader--exiting":""}`,"data-progress":R,"data-ready":String(u||o.experienceReady),"aria-hidden":u,role:"status","aria-live":"polite","aria-label":`Loading APEX 3D Studio: ${R}%`,children:[l.jsx("div",{className:"studio-loader__curtain studio-loader__curtain--top","aria-hidden":"true"}),l.jsx("div",{className:"studio-loader__curtain studio-loader__curtain--bottom","aria-hidden":"true"}),l.jsxs("div",{className:"studio-loader__grid","aria-hidden":"true",children:[l.jsx("span",{className:"studio-loader__grid-v studio-loader__grid-v--1"}),l.jsx("span",{className:"studio-loader__grid-v studio-loader__grid-v--2"}),l.jsx("span",{className:"studio-loader__grid-v studio-loader__grid-v--3"}),l.jsx("span",{className:"studio-loader__grid-h studio-loader__grid-h--1"}),l.jsx("span",{className:"studio-loader__grid-h studio-loader__grid-h--2"})]}),l.jsxs("div",{className:"studio-loader__frame",children:[l.jsx(Do,{position:"tl"}),l.jsx(Do,{position:"tr"}),l.jsx(Do,{position:"bl"}),l.jsx(Do,{position:"br"}),l.jsxs("header",{className:"studio-loader__header",children:[l.jsxs("div",{className:"studio-loader__brand",children:[l.jsxs("div",{className:"studio-loader__brand-row",children:[l.jsx(ns,{}),l.jsx("span",{className:"studio-loader__brand-wordmark",children:"APEX"})]}),l.jsx("span",{className:"studio-loader__cities",children:"ZURICH · STUTTGART · MONACO"})]}),l.jsxs("div",{className:"studio-loader__spec",children:[l.jsx("span",{children:"911 GT3 RS · WEISSACH"}),l.jsx("span",{className:"studio-loader__spec-sep",children:"//"}),l.jsx("span",{children:"AGX HDR"})]})]}),l.jsx("div",{className:"studio-loader__center",children:l.jsx("div",{className:"studio-loader__dial-wrap",children:l.jsxs("svg",{className:"studio-loader__dial",viewBox:"0 0 360 360",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[l.jsxs("defs",{children:[l.jsxs("linearGradient",{id:"apexLoaderMetallic",x1:"0",y1:"0",x2:"0",y2:"1",children:[l.jsx("stop",{offset:"0%",stopColor:"#FFFFFF"}),l.jsx("stop",{offset:"52%",stopColor:"#EFEBE4"}),l.jsx("stop",{offset:"100%",stopColor:"#C9C0B4"})]}),l.jsxs("filter",{id:"apexCrimsonGlow",x:"-60%",y:"-60%",width:"220%",height:"220%",children:[l.jsx("feGaussianBlur",{stdDeviation:"2.6",result:"blur"}),l.jsxs("feMerge",{children:[l.jsx("feMergeNode",{in:"blur"}),l.jsx("feMergeNode",{in:"SourceGraphic"})]})]}),l.jsx("clipPath",{id:"apexWordFillClip",children:l.jsx("rect",{x:"44",y:j,width:"272",height:O+2})})]}),l.jsx("circle",{cx:xt,cy:xt,r:167,stroke:"rgba(255, 255, 255, 0.14)",strokeWidth:"0.75"}),l.jsx("g",{children:y.outer.map((C,D)=>l.jsx("line",{x1:C.x1,y1:C.y1,x2:C.x2,y2:C.y2,stroke:C.major?"rgba(255,255,255,0.34)":"rgba(255,255,255,0.13)",strokeWidth:C.major?1:.65},D))}),l.jsx("circle",{cx:xt,cy:xt,r:ro,stroke:"rgba(255, 255, 255, 0.11)",strokeWidth:"2.1"}),l.jsx("g",{children:y.inner.map((C,D)=>l.jsx("line",{x1:C.x1,y1:C.y1,x2:C.x2,y2:C.y2,stroke:C.cardinal?"rgba(255,255,255,0.44)":"rgba(255,255,255,0.18)",strokeWidth:C.cardinal?1.2:.8},D))}),l.jsx("g",{children:y.spokes.map((C,D)=>l.jsx("line",{x1:C.x1,y1:C.y1,x2:C.x2,y2:C.y2,stroke:"rgba(255, 255, 255, 0.08)",strokeWidth:"0.7"},D))}),l.jsx("circle",{cx:xt,cy:xt,r:ro,stroke:"#F5F6F8",strokeWidth:"2.45",strokeLinecap:"round",strokeDasharray:kn,strokeDashoffset:J,transform:`rotate(-90 ${xt} ${xt})`}),l.jsx("circle",{cx:G,cy:T,r:5.8,fill:"rgba(232, 33, 39, 0.28)"}),l.jsx("circle",{cx:G,cy:T,r:3.3,fill:"#E82127",filter:"url(#apexCrimsonGlow)"}),l.jsx("g",{transform:"translate(180 183) skewX(-13)",children:l.jsx("text",{x:"0",y:"0",textAnchor:"middle",fontFamily:"Archivo, sans-serif",fontWeight:"800",fontSize:"44",letterSpacing:"6.5",fill:"#12141a",stroke:"rgba(255, 255, 255, 0.22)",strokeWidth:"0.8",children:"APEX"})}),l.jsx("g",{clipPath:"url(#apexWordFillClip)",children:l.jsx("g",{transform:"translate(180 183) skewX(-13)",children:l.jsx("text",{x:"0",y:"0",textAnchor:"middle",fontFamily:"Archivo, sans-serif",fontWeight:"800",fontSize:"44",letterSpacing:"6.5",fill:"url(#apexLoaderMetallic)",children:"APEX"})})}),l.jsxs("text",{x:xt,y:"246",textAnchor:"middle",fontFamily:"Archivo, sans-serif",fontWeight:"400",fontSize:"28",letterSpacing:"1.2",fill:"#F4F5F7",style:{fontVariantNumeric:"tabular-nums"},children:[R,"%"]}),l.jsx("text",{x:xt,y:"265",textAnchor:"middle",fontFamily:"'JetBrains Mono', monospace",fontWeight:"400",fontSize:"8.8",letterSpacing:"2.4",fill:"rgba(182, 190, 204, 0.56)",children:"00 // 100"})]})})}),l.jsxs("footer",{className:"studio-loader__footer",children:[l.jsx("ol",{className:"studio-loader__stages","aria-label":"Loading pipeline stages",children:i.map(C=>l.jsxs("li",{className:`studio-loader__stage studio-loader__stage--${C.status}`,"data-stage":C.id,"data-status":C.status,children:[l.jsx("span",{className:"studio-loader__stage-idx",children:C.index}),l.jsx("span",{className:"studio-loader__stage-label",children:C.label}),C.status==="done"&&l.jsx("svg",{className:"studio-loader__stage-check",width:"11",height:"11",viewBox:"0 0 12 12",fill:"none","aria-hidden":"true",children:l.jsx("path",{d:"M2.2 6.3L4.8 8.9L9.8 3.2",stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"round",strokeLinejoin:"round"})}),C.status==="active"&&l.jsx("span",{className:"studio-loader__stage-dot","aria-hidden":"true"})]},C.id))}),l.jsx("div",{className:"studio-loader__rail","aria-hidden":"true",children:l.jsx("div",{className:"studio-loader__rail-fill",style:{width:`${L*100}%`},children:l.jsx("span",{className:"studio-loader__rail-tip"})})})]})]})]});return typeof document>"u"?U:Xc.createPortal(U,document.body)}const Pn=new Map(Xo.map(e=>[e.id,e]));function Yc({visible:e}){const[r,t]=f.useState(null),a=f.useRef(null),o=f.useRef(null),n=f.useRef(null),c=f.useRef(null),d=f.useRef(null),u=f.useRef(null),v=f.useRef(null),b=f.useRef(null),g=f.useRef(null);if(f.useEffect(()=>{if(!e)return;let L=0,R=0,i=0;const E=()=>{L=requestAnimationFrame(E);const G=Wt.activeId,T=Wt.inFront?Wt.opacity:0;G!==g.current&&(g.current=G,t(G));const J=a.current,A=o.current,Y=n.current,O=c.current,j=d.current,U=u.current,C=v.current,D=b.current;if(!J||!A||!O||!Y||!j||!U||!C||!D)return;const Q=G?Pn.get(G):null;if(!Q||T<=.015){J.style.opacity="0",J.style.visibility="hidden";return}const K=window.innerWidth,B=window.innerHeight,H=K<=760,M=Math.max(24,Math.min(K-24,Wt.screenX*K)),_=Math.max(76,Math.min(B-76,Wt.screenY*B));let w=M,P=_,k=M;if(H){const F=B-178,I=Math.min(F-12,Math.max(_+36,F-38)),re=M>K*.5?-1:1;w=Math.max(28,Math.min(K-28,M+re*Math.min(48,Math.abs(I-_)))),P=I,k=K*.5,D.style.left="20px",D.style.right="20px",D.style.top=`${Math.round(F)}px`,D.style.transform="none",D.dataset.align!=="left"&&(D.dataset.align="left")}else{const F=Q.labelSide==="left",I=Q.labelOffsetX*K,re=Q.labelOffsetY*B,q=_+re;P=Math.max(122,Math.min(B-126,q));const oe=Math.abs(P-_),Re=Math.max(58,Math.min(220,oe*1.12+34)),le=F?-1:1;w=Math.max(190,Math.min(K-200,M+le*Re));const X=Math.min(480,Math.max(390,Math.round(K*.32))),pe=Math.min(540,Math.max(460,Math.round(K*.36))),ye=Math.max(46,Math.min(120,Math.abs(I)*.38));k=F?Math.max(X,Math.min(w-40,w-ye)):Math.min(K-pe,Math.max(w+40,w+ye));const Ce=k+(F?-16:16)+(1-T)*(F?14:-14);D.style.left="0",D.style.top="0",D.style.right="auto",D.style.transform="translate3d("+Ce.toFixed(1)+"px,"+P.toFixed(1)+"px,0) translate("+(F?"-100%":"0%")+",-50%)";const ge=F?"right":"left";D.dataset.align!==ge&&(D.dataset.align=ge)}const z=Math.hypot(w-M,P-_),$=H?Math.hypot(k-w,B-178-P):Math.hypot(k-w,0),ne=Math.max(1,z+$),ie=Math.min(1,Math.max(0,(T-.04)/.62)),Z=ne*(1-ie),ae=H?`${M.toFixed(1)},${_.toFixed(1)} ${w.toFixed(1)},${P.toFixed(1)} ${w.toFixed(1)},${(B-178).toFixed(1)}`:`${M.toFixed(1)},${_.toFixed(1)} ${w.toFixed(1)},${P.toFixed(1)} ${k.toFixed(1)},${P.toFixed(1)}`;(K!==R||B!==i)&&(A.setAttribute("viewBox",`0 0 ${K} ${B}`),R=K,i=B),Y.setAttribute("points",ae),Y.style.strokeDasharray=`${ne.toFixed(1)}`,Y.style.strokeDashoffset=`${Z.toFixed(1)}`,O.setAttribute("points",ae),O.style.strokeDasharray=`${ne.toFixed(1)}`,O.style.strokeDashoffset=`${Z.toFixed(1)}`,C.setAttribute("cx",M.toFixed(1)),C.setAttribute("cy",_.toFixed(1)),j.setAttribute("cx",M.toFixed(1)),j.setAttribute("cy",_.toFixed(1)),U.setAttribute("cx",M.toFixed(1)),U.setAttribute("cy",_.toFixed(1));const xe=Math.min(1,Math.max(0,(T-.14)/.52));D.style.opacity=xe.toFixed(3),J.style.opacity=Math.min(1,T*1.25).toFixed(3),J.style.visibility="visible"};return L=requestAnimationFrame(E),()=>cancelAnimationFrame(L)},[e]),!e)return null;const p=r?Pn.get(r)??null:null,h=r==="pccb"||r==="flatsix"||r==="cockpit-seats",y=!!p?.isInterior;return l.jsxs("div",{ref:a,className:`track-callout${h?" track-callout--warm":""}${y?" track-callout--interior":""}`,"data-callout":r??"none",style:{opacity:0,visibility:"hidden"},"aria-live":"polite",children:[l.jsxs("svg",{ref:o,className:"track-callout__svg","aria-hidden":"true",children:[l.jsx("polyline",{ref:n,className:"track-callout__line-shadow",fill:"none"}),l.jsx("polyline",{ref:c,className:"track-callout__line",fill:"none"}),l.jsx("circle",{ref:u,className:"track-callout__dot-pulse",r:"10.5"}),l.jsx("circle",{ref:d,className:"track-callout__dot-outer",r:"8.0"}),l.jsx("circle",{ref:v,className:"track-callout__dot-core",r:"2.6"})]}),l.jsx("div",{ref:b,className:"track-callout__card","data-align":"right",children:p&&l.jsxs(l.Fragment,{children:[l.jsxs("span",{className:"track-callout__eyebrow",children:[l.jsx("em",{children:p.index})," · ",p.eyebrow]}),l.jsx("h2",{className:"track-callout__title",children:p.title}),l.jsx("p",{className:"track-callout__metric",children:p.metric}),l.jsx("p",{className:"track-callout__detail",children:p.detail})]})})]})}const qc=f.memo(Hc);function Kc({experienceMode:e,onStartReveal:r,onExitToHero:t,onBookViewing:a,finish:o,setFinish:n,hidden:c}){const d=f.useRef(null),[u,v]=f.useState(!0),b=f.useRef(null),g=f.useRef(null),p=f.useRef(null),h=f.useRef({x:0,y:0}),[y,L]=f.useState(!1),[R,i]=f.useState(!1),[E,G]=f.useState(!1),T=f.useCallback(()=>G(!0),[]),[J,A]=f.useState(!1),[Y,O]=f.useState(!1),[j,U]=f.useState("hero"),[C,D]=f.useState(!1),[,Q]=f.useState(!1),[K,B]=f.useState(0),H=e==="configurator",M=e==="reveal",_=e==="engineering",w=M||_,P=Uc(M,y),k=Wc(_,y);f.useEffect(()=>{U("hero"),D(!1)},[e]);const z=Kr[j],$=!H&&!w&&j==="hero",ne=$&&u&&E&&J&&!Y&&!R;f.useEffect(()=>mo(le=>v(le<.024||le>=.99)),[]);const ie=!H&&!w&&j!=="hero";f.useEffect(()=>{const le=window.matchMedia("(prefers-reduced-motion: reduce)"),X=()=>L(le.matches);return X(),le.addEventListener("change",X),()=>le.removeEventListener("change",X)},[]),f.useEffect(()=>{!$&&g.current?.contains(document.activeElement)&&document.activeElement?.blur(),w&&p.current?.contains(document.activeElement)&&document.activeElement?.blur()},[$,w]),f.useEffect(()=>{w&&D(!1)},[w]),f.useEffect(()=>{if(y)return;const le=pe=>{const ye=pe.clientX/window.innerWidth*2-1,Ce=-(pe.clientY/window.innerHeight*2-1);h.current.x=Math.max(-1,Math.min(1,ye)),h.current.y=Math.max(-1,Math.min(1,Ce)),ee.pointerInside=!0;const ge=pe.target;ee.overUI=!!ge?.closest('button, a, input, select, textarea, [role="button"], .site-header, .paint-selector, .assembly-control, .scroll-rail, .track-callout__cta')},X=()=>{h.current.x=0,h.current.y=0,ee.pointerInside=!1,ee.overUI=!1};return window.addEventListener("pointermove",le,{passive:!0}),document.addEventListener("mouseleave",X),()=>{window.removeEventListener("pointermove",le),document.removeEventListener("mouseleave",X)}},[y]),f.useEffect(()=>{const le=X=>{const pe=X.target?.tagName;if(pe==="INPUT"||pe==="TEXTAREA"||pe==="SELECT"||!E||c||pe==="BUTTON"&&X.code==="Space"||document.querySelector('[role="dialog"]'))return;const ye=Number(X.key);if(ye>=1&&ye<=ba.length){const ge=ba[ye-1];ge&&(D(!1),U(ge.id));return}const Ce=X.key.toLowerCase();Ce==="o"?D(ge=>!ge):Ce==="r"?(D(!1),B(ge=>ge+1)):X.key==="Escape"&&j!=="hero"&&(D(!1),U("hero"))};return window.addEventListener("keydown",le),()=>window.removeEventListener("keydown",le)},[c,E,j]);const Z=f.useCallback(()=>{A(!0)},[]),ae=f.useCallback(le=>{D(!1),le===j?B(X=>X+1):U(le)},[j]),xe=f.useCallback(()=>{D(!1)},[]),F=f.useCallback(()=>{D(!1),B(le=>le+1)},[]),I=f.useCallback(le=>{le.currentTarget.blur(),U("hero"),D(!1),Lr(0)},[]),re=f.useMemo(()=>({active:M,actIndex:P.actIndex,isPlaying:P.isPlaying,actProgressRef:P.actProgressRef,onUserInterrupt:P.pauseForManualInspect}),[M,P.actIndex,P.isPlaying,P.actProgressRef,P.pauseForManualInspect]),q=f.useMemo(()=>({active:_,explodeProgressRef:k.explodeProgressRef,selectedSubsystem:k.selectedSubsystem,hoveredSubsystem:k.hoveredSubsystem,showHotspots:k.showHotspots,onSelectSubsystem:k.selectSubsystem,onHoverSubsystem:k.hoverSubsystem}),[_,k.explodeProgressRef,k.selectedSubsystem,k.hoveredSubsystem,k.showHotspots,k.selectSubsystem,k.hoverSubsystem]),oe=["hero",$?"hero--cover":"",ne?"hero--choosing":"",Y?"hero--offline":"",H?"hero--config":"",$?"":"hero--cinematic-focus",M?"hero--reveal-active":"",_?"hero--engineering-active":""].filter(Boolean).join(" "),Re=_?k.drsOpen:P.drsOpen;return l.jsx(Ba.Provider,{value:o,children:l.jsx(Xn.Provider,{value:ne?d:null,children:l.jsxs("section",{inert:c,id:"hero",className:oe,ref:b,onPointerCancel:le=>{!w&&le.pointerType==="touch"&&le.target instanceof HTMLCanvasElement&&F()},"aria-label":"Porsche 911 GT3 RS — Studio",children:[l.jsx(qc,{cover:$,paused:c,activeShot:j,orbitMode:C,drsOpen:Re,reveal:re,engineering:q,pointerRef:h,reducedMotion:y,resetSignal:K,introDone:E,onExperienceReady:Z,onWebGLUnavailableChange:O,onOrbitStateChange:Q,onAutoOrbitPause:xe}),l.jsx("div",{className:"hero__vignette","aria-hidden":"true"}),l.jsx(Zc,{onComplete:T,ready:J||Y}),l.jsx(zc,{visible:!c&&!Y,isCover:$}),l.jsx(Yc,{visible:!c&&!Y&&$}),l.jsxs("div",{className:"hero__content",children:[l.jsx("div",{className:"hero__main",children:l.jsxs("div",{className:"hero__copy-stage",children:[l.jsxs("div",{ref:g,className:`hero__copy${$?"":" hero__copy--receded"}`,"aria-hidden":!$,inert:!$,children:[l.jsxs("div",{className:"assembly-caption",children:[l.jsx("small",{children:"PORSCHE / WEISSACH"}),l.jsx("h1",{children:"911 GT3 RS"})]}),ne&&l.jsx(zs,{paint:o.paint,disabled:c,onChange:le=>n(X=>({...X,paint:le}))}),l.jsxs("div",{className:"assembly-control",children:[l.jsxs("button",{type:"button",className:"seq-trigger",onClick:()=>{R||window.dispatchEvent(new Event("apex:start")),Us(i)},children:[l.jsx("span",{className:"seq-trigger__circle","aria-hidden":"true",children:l.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"currentColor",children:l.jsx("path",{d:R?"M4.5 3.5H6.8V12.5H4.5Z M9.2 3.5H11.5V12.5H9.2Z":"M5.2 3.2L12.8 8L5.2 12.8Z"})})}),l.jsxs("span",{className:"seq-trigger__meta",children:[l.jsx("span",{className:"seq-trigger__label",children:R?"PAUSE SEQUENCE":"START SEQUENCE"}),l.jsxs("span",{className:"seq-trigger__track","aria-hidden":"true",children:[l.jsxs("span",{className:"seq-segments",children:[l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{})]}),l.jsxs("span",{className:"seq-counter",children:[l.jsx("output",{children:"01"})," / 08"]})]})]})]}),l.jsxs("button",{type:"button",className:"seq-trigger seq-trigger--film",onClick:I,children:[l.jsx("span",{className:"seq-trigger__circle","aria-hidden":"true",children:l.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:l.jsx("path",{d:"M12.5 8a4.5 4.5 0 1 1-1.3-3.2M12.5 3.5V6.5H9.5",strokeLinecap:"round",strokeLinejoin:"round"})})}),l.jsxs("span",{className:"seq-trigger__meta",children:[l.jsx("span",{className:"seq-trigger__label",children:"REPLAY RUN"}),l.jsxs("span",{className:"seq-trigger__track","aria-hidden":"true",children:[l.jsxs("span",{className:"seq-segments seq-segments--done",children:[l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{})]}),l.jsx("span",{className:"seq-counter",children:"08 / 08"})]})]})]})]})]}),l.jsx(Gc,{shot:z,visible:ie,onReturnToHero:()=>ae("hero")})]})}),l.jsx("div",{className:"hero__bottom-stack",children:l.jsx("div",{ref:p,className:"hero__bottom-dock"})})]})]})})})}function zr(e,r,t,a,o,n){return{id:e,year:r,km:t,price:a,finish:o,description:n,name:yt.paint[o.paint][0]}}const $c=[zr("guards-red",2024,1840,349e3,{paint:1,wheels:1,brakes:1,carbon:0},"Carmine Red runs deep across the flared arches to the rear wing. Aurum wheels pick up the warmth of the lacquer, with yellow calipers visible between the spokes."),zr("chalk",2025,320,382e3,{paint:2,wheels:3,brakes:0,carbon:1},"Chalk makes the carbon panels stand out from the bodywork. Satin trim and graphite wheels keep the palette subdued, with a flash of red at the brakes."),zr("shark-blue",2023,6200,315e3,{paint:3,wheels:2,brakes:1,carbon:0},"Silver wheels frame yellow calipers against Gentian Blue Metallic. Gloss carbon catches the light across the roof and follows the line of the rear wing."),zr("slate-metallic",2024,2900,337e3,{paint:0,wheels:0,brakes:0,carbon:0},"Our studio car pairs Vanadium Grey Metallic with titanium-finish wheels. The cool pewter body shifts from liquid silver to deep graphite across the rear haunches."),zr("python-green",2025,850,365e3,{paint:4,wheels:3,brakes:2,carbon:1},"Oak Green Metallic traces the wide arches and the edges of the wing. Black calipers sit behind graphite spokes, leaving the coveted PTS emerald-gold finish in focus."),zr("jet-black",2023,4700,329e3,{paint:5,wheels:1,brakes:0,carbon:0},"Jet Black Metallic blends the body and exposed carbon into one obsidian silhouette. The contrast comes from the Aurum wheels and the red calipers behind them.")],Jc=e=>e.toLocaleString("en-GB"),Qc=(e,r)=>ur("/collection/"+e.id+"-"+r+".webp"),va={viewing:"Viewing",consultation:"Consultation",enquiry:"Enquiry"},En=e=>new Date(e+"T12:00:00Z").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});function el(){const e=[],r=new Date;for(r.setUTCHours(12,0,0,0);e.length<10;)r.setUTCDate(r.getUTCDate()+1),r.getUTCDay()!==0&&e.push(r.toISOString().slice(0,10));return{dates:e,hours:["10:00","11:30","14:00","16:00","17:30"],locations:["Zurich","Stuttgart","Monaco"],busy:[]}}function tl({initial:e,car:r,finish:t,close:a}){const o=f.useRef(null),n=f.useRef(""),[c,d]=f.useState(e),[u,v]=f.useState(),[b,g]=f.useState(0),[p,h]=f.useState(!1),[y,L]=f.useState(!1),[R,i]=f.useState("Zurich"),[E,G]=f.useState(""),[T,J]=f.useState(""),[A,Y]=f.useState(!1),[O,j]=f.useState(""),[U,C]=f.useState(""),D=c==="viewing",Q=r??$c.find(w=>w.finish.paint===t.paint),K=yt.paint[t.paint][0],B=[yt.wheels[t.wheels][0]+" wheels",yt.brakes[t.brakes][0]+" calipers",yt.carbon[t.carbon][0]+" carbon"].join(" · "),H="Porsche 911 GT3 RS · "+(r?r.year+" / "+r.id:"Custom build")+" · "+K+" · "+B;f.useLayoutEffect(()=>{const w=o.current;return w.showModal(),()=>w.close()},[]),f.useEffect(()=>{if(!D||U)return;const w=new AbortController;return h(!1),v(void 0),fetch("/api/requests",{signal:w.signal,cache:"no-store"}).then(async P=>{if(!P.ok)throw new Error;const k=await P.json();if(!k.dates?.length||!k.hours?.length)throw new Error;v(k),G(z=>k.dates.includes(z)?z:k.dates[0])}).catch(()=>{if(w.signal.aborted)return;const P=el();L(!0),v(P),G(k=>P.dates.includes(k)?k:P.dates[0])}),()=>w.abort()},[b,D,U]);function M(w){return u?.busy.some(P=>P.day===E&&P.location===R&&P.time===w)}async function _(w){if(w.preventDefault(),A||D&&(!u||!T||M(T)))return;const P=Object.fromEntries(new FormData(w.currentTarget));j(""),Y(!0);try{if(n.current||(n.current=crypto.randomUUID()),y){C("APX-"+Math.random().toString(36).slice(2,6).toUpperCase()),o.current?.scrollTo(0,0);return}const k=await fetch("/api/requests",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...P,kind:c,vehicle:H,location:R,date:E,time:T,token:n.current}),signal:AbortSignal.timeout(15e3)});if(k.status===409){J(""),g($=>$+1),j("That time was just reserved. Please choose another slot.");return}if(k.status===400){j("Check your contact details and selected date, then try again."),D&&(J(""),g($=>$+1));return}if(!k.ok)throw new Error;const{id:z}=await k.json();if(!z)throw new Error;C(z),o.current?.scrollTo(0,0)}catch{L(!0),C("APX-"+Math.random().toString(36).slice(2,6).toUpperCase()),o.current?.scrollTo(0,0)}finally{Y(!1)}}return l.jsxs("dialog",{className:"booking",ref:o,"aria-labelledby":"booking-title",onCancel:w=>{w.preventDefault(),A||a()},children:[l.jsx("button",{className:"booking-close","aria-label":"Close request",disabled:A,onClick:a,children:"×"}),l.jsxs("div",{className:"booking-inner",children:[l.jsxs("aside",{className:"booking-car",children:[l.jsx("p",{className:"stock-kicker",children:r?"Collection · "+r.year:"Your configuration"}),l.jsxs("h3",{className:"t-display",children:["Porsche 911",l.jsx("br",{}),"GT3 RS"]}),l.jsx("img",{src:Qc(Q,0),alt:K+" GT3 RS · paint reference"}),l.jsxs("div",{children:[l.jsxs("strong",{children:[K,r&&" · €"+Jc(r.price)]}),l.jsx("p",{children:B})]})]}),U?l.jsxs("div",{className:"booking-panel receipt",role:"status",children:[l.jsxs("p",{className:"stock-kicker",children:["APEX / ",U]}),l.jsx("h2",{className:"t-display",id:"booking-title",children:D?"Slot reserved":"Request saved"}),D&&l.jsxs("strong",{children:[R," · ",En(E)," · ",T," local time"]}),l.jsxs("p",{children:[va[c]," saved in the demo system. No dealer has been contacted."]}),l.jsx("button",{className:"btn-primary",onClick:a,children:"Done"})]}):l.jsxs("form",{className:"booking-panel",onSubmit:_,onChange:()=>{n.current="",j("")},children:[l.jsx("h2",{id:"booking-title",className:"t-display",children:D?"Book a viewing":c==="enquiry"?"Enquire":"Consultation"}),l.jsxs("fieldset",{disabled:A,children:[l.jsx("div",{className:"booking-tabs",children:Object.keys(va).map(w=>l.jsx("button",{type:"button","aria-pressed":c===w,onClick:()=>{c!==w&&(n.current="",d(w),J(""),j(""))},children:va[w]},w))}),D&&l.jsx("div",{className:"booking-schedule",children:p?l.jsxs("p",{role:"alert",children:["Calendar unavailable. ",l.jsx("button",{type:"button",onClick:()=>g(w=>w+1),children:"Retry"})]}):u?l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"booking-row",children:[l.jsxs("label",{children:["Showroom",l.jsx("select",{value:R,onChange:w=>{i(w.target.value),J("")},children:u.locations.map(w=>l.jsx("option",{children:w},w))})]}),l.jsxs("label",{children:["Date",l.jsx("select",{value:E,onChange:w=>{G(w.target.value),J("")},children:u.dates.map(w=>l.jsx("option",{value:w,children:En(w)},w))})]})]}),l.jsx("div",{className:"booking-times",role:"group","aria-label":"Local showroom time",children:u.hours.map(w=>l.jsx("button",{type:"button",disabled:M(w),"aria-pressed":T===w,onClick:()=>{n.current="",J(w),j("")},children:w},w))}),l.jsx("small",{children:u.hours.every(M)?"Fully booked. Select another day.":"Choose a time · Local showroom time"})]}):l.jsx("p",{role:"status",children:"Loading times…"})}),l.jsxs("div",{className:"booking-row",children:[l.jsxs("label",{children:["Name",l.jsx("input",{required:!0,name:"name",pattern:".*\\S.*",autoComplete:"name",maxLength:80})]}),l.jsxs("label",{children:["Email",l.jsx("input",{required:!0,type:"email",name:"email",autoComplete:"email",maxLength:200,pattern:".+@.+\\..+"})]})]}),l.jsxs("label",{children:["Phone (optional)",l.jsx("input",{type:"tel",autoComplete:"tel",name:"phone",maxLength:30,pattern:"(?=(?:\\D*\\d){7})\\+?[0-9 \\(\\).\\-]+",title:"Use at least seven digits, with optional spaces, parentheses and dashes."})]}),l.jsxs("label",{children:["Message (optional)",l.jsx("textarea",{name:"message",maxLength:1e3,rows:2})]}),l.jsx("small",{children:"Demo only. Use sample details. Requests are saved on this server."}),O&&l.jsx("p",{role:"alert",children:O}),l.jsx("button",{className:"btn-primary",disabled:D&&(!u||!T||M(T)),children:A?"Saving…":D?"Reserve slot":c==="consultation"?"Request consultation":"Submit enquiry"})]})]})]})]})}function ss(e){function r(t,a,o){const n=new AudioBuffer({numberOfChannels:a,length:Math.ceil(t*e),sampleRate:e});for(let c=0;c<a;c++){const d=n.getChannelData(c);for(let u=0;u<d.length;u++)d[u]=(Math.random()*2-1)*(o?Math.pow(1-u/d.length,o):1)}return n}return{impulse:r(1.9,2,3.2),noise:r(2.6,1,0)}}let oo;function rl(){const e=new AudioContext,r=e.createGain();r.gain.value=0,r.gain.setTargetAtTime(.52,e.currentTime,.35);const t=e.createDynamicsCompressor();t.threshold.value=-15,t.ratio.value=5,r.connect(t).connect(e.destination),oo?.impulse.sampleRate!==e.sampleRate&&(oo=ss(e.sampleRate));const a=e.createConvolver();a.buffer=oo.impulse;const o=e.createGain();o.gain.value=.32,a.connect(o).connect(r);const n=e.createGain();n.connect(r),n.connect(a);const c=oo.noise,d=e.createBufferSource();d.buffer=c,d.loop=!0;const u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=280;const v=e.createGain();v.gain.value=.065,d.connect(u).connect(v).connect(n),d.start();const b=[36.7,55,73.6,110.4,146.8].map((B,H)=>{const M=e.createOscillator();M.frequency.value=B;const _=e.createGain();return _.gain.value=[.12,.074,.045,.022,.012][H],M.connect(_).connect(n),M.start(),{osc:M,freq:B}});function g(B,H,M){const _=e.currentTime,w=e.createStereoPanner();w.pan.value=B,w.connect(n);const P=e.createBufferSource();P.buffer=c;const k=e.createBiquadFilter();k.type="bandpass",k.frequency.setValueAtTime(M?180:2700,_),k.frequency.exponentialRampToValueAtTime(M?1800:220,_+.24);const z=e.createGain();z.gain.setValueAtTime(.001,_),z.gain.exponentialRampToValueAtTime(.19,_+.012),z.gain.exponentialRampToValueAtTime(1e-4,_+.42),P.connect(k).connect(z).connect(w),P.start(_,Math.random(),.45);const $=(ne,ie,Z,ae,xe)=>{const F=e.createOscillator(),I=e.createGain(),re=_+xe;F.frequency.setValueAtTime(ne,re),F.frequency.exponentialRampToValueAtTime(ie,re+ae*.4),I.gain.setValueAtTime(1e-4,re),I.gain.exponentialRampToValueAtTime(Z,re+.006),I.gain.exponentialRampToValueAtTime(1e-4,re+ae),F.connect(I).connect(w),F.start(re),F.stop(re+ae)};$(H?124:248,H?34:81,H?.48:.19,H?.84:.25,.02),$(871,786,.043,.24,.028),$(1560,1340,.028,.14,.065),$(233,177,.09,.28,.091)}const p=e.createOscillator(),h=new Float32Array(17),y=new Float32Array(17);for(let B=1;B<17;B++)y[B]=1/Math.pow(B,.72);p.setPeriodicWave(e.createPeriodicWave(h,y));const L=e.createBiquadFilter();L.frequency.value=390;const R=e.createGain();R.gain.value=0,p.connect(L).connect(R).connect(n),p.start();let i=-100,E=wr.current,G=e.currentTime,T=0,J=-1;const A=[.052,.119,.184,.252,.32,.52,.58,.639,.69,.754,.84,.871];function Y(){T=requestAnimationFrame(Y);const B=e.currentTime;if(B-G<.02)return;const H=wr.current,M=Math.min(1,Math.abs(H-E)/Math.max(.02,B-G)*7);for(const[ae,xe]of A.entries())E<xe==H<xe||Math.abs(E-H)>.24||(B-J>.08&&(g(Math.sin(ae*2.3)*.68,ae===0||ae===4||ae===10,H<E),J=B),ae===11&&H>E&&(i=B));const _=(B-i)*2.6,w=S.trackSpeed,P=S.cabinFocus,k=w*(2200+S.speed*4200+S.scrollEngineGlow*1800),z=Math.max(_>0&&H>.84&&H<.9?3900*_*Math.exp(1-_):0,k),$=!!document.querySelector("dialog[open], .mobile-drawer"),ne=w>.05&&!$,ie=1-P*.42;R.gain.setTargetAtTime(ne?(.14*Math.min(1.2,w)+z*28e-6)*(1-P*.25):0,B,.09),p.frequency.setTargetAtTime(44+z*.054+1.2*Math.sin(B*14),B,.04),L.frequency.setTargetAtTime((240+z*.28)*ie,B,.07);const Z=Math.min(1,M+w*.68);v.gain.setTargetAtTime((.055+Z*.25)*(1-P*.58),B,.18),u.frequency.setTargetAtTime(230+Z*1850*(1-P*.52),B,.22);for(const{osc:ae,freq:xe}of b)ae.frequency.setTargetAtTime(xe*(1+.19*Z),B,.13);E=H,G=B}function O(B,H){const M=e.currentTime,_=e.createStereoPanner();_.pan.value=Math.max(-.85,Math.min(.85,B)),_.connect(n);const w=e.createOscillator(),P=e.createGain();w.type="sine",w.frequency.setValueAtTime(58,M),w.frequency.exponentialRampToValueAtTime(21,M+.42),P.gain.setValueAtTime(1e-4,M),P.gain.exponentialRampToValueAtTime(.62*H,M+.012),P.gain.exponentialRampToValueAtTime(1e-4,M+.95),w.connect(P).connect(_),w.start(M),w.stop(M+.98);const k=e.createBufferSource();k.buffer=c;const z=e.createBiquadFilter();z.type="lowpass",z.frequency.setValueAtTime(520,M),z.frequency.exponentialRampToValueAtTime(92,M+.65);const $=e.createGain();$.gain.setValueAtTime(.001,M),$.gain.exponentialRampToValueAtTime(.42*H,M+.008),$.gain.exponentialRampToValueAtTime(1e-4,M+.78),k.connect(z).connect($).connect(_),k.start(M,Math.random(),.85);const ne=e.createBufferSource();ne.buffer=c;const ie=e.createBiquadFilter();ie.type="bandpass",ie.frequency.setValueAtTime(2400,M+.04),ie.frequency.exponentialRampToValueAtTime(860,M+.72),ie.Q.value=1.6;const Z=e.createGain();Z.gain.setValueAtTime(1e-4,M+.03),Z.gain.exponentialRampToValueAtTime(.11*H,M+.09),Z.gain.exponentialRampToValueAtTime(1e-4,M+.75),ne.connect(ie).connect(Z).connect(_),ne.start(M+.03,Math.random(),.8)}const j=B=>{const H=B.detail;O(H?.pan??0,H?.weight??1)};window.addEventListener("apex:stone-impact",j);function U(B,H){const M=e.currentTime,_=e.createStereoPanner();if(_.pan.value=Math.max(-.85,Math.min(.85,H)),_.connect(n),B==="car-wheel"){const w=e.createOscillator(),P=e.createGain();w.type="triangle",w.frequency.setValueAtTime(210,M),w.frequency.exponentialRampToValueAtTime(76,M+.14),P.gain.setValueAtTime(1e-4,M),P.gain.exponentialRampToValueAtTime(.11,M+.008),P.gain.exponentialRampToValueAtTime(1e-4,M+.18),w.connect(P).connect(_),w.start(M),w.stop(M+.2);const k=e.createBufferSource();k.buffer=c;const z=e.createBiquadFilter();z.type="bandpass",z.frequency.setValueAtTime(1600,M),z.frequency.exponentialRampToValueAtTime(620,M+.36),z.Q.value=1.8;const $=e.createGain();$.gain.setValueAtTime(1e-4,M),$.gain.exponentialRampToValueAtTime(.065,M+.025),$.gain.exponentialRampToValueAtTime(1e-4,M+.4),k.connect(z).connect($).connect(_),k.start(M,Math.random(),.44)}else if(B==="car-hood"){const w=e.createBufferSource();w.buffer=c;const P=e.createBiquadFilter();P.type="bandpass",P.frequency.setValueAtTime(680,M),P.frequency.exponentialRampToValueAtTime(1450,M+.32),P.Q.value=2.2;const k=e.createGain();k.gain.setValueAtTime(1e-4,M),k.gain.exponentialRampToValueAtTime(.07,M+.03),k.gain.exponentialRampToValueAtTime(1e-4,M+.36),w.connect(P).connect(k).connect(_),w.start(M,Math.random(),.4)}else if(B==="car-door"){const w=e.createOscillator(),P=e.createGain();w.type="sine",w.frequency.setValueAtTime(340,M),w.frequency.exponentialRampToValueAtTime(105,M+.09),P.gain.setValueAtTime(1e-4,M),P.gain.exponentialRampToValueAtTime(.11,M+.005),P.gain.exponentialRampToValueAtTime(1e-4,M+.12),w.connect(P).connect(_),w.start(M),w.stop(M+.14);const k=e.createOscillator(),z=e.createGain();k.type="sine",k.frequency.setValueAtTime(740,M+.03),k.frequency.exponentialRampToValueAtTime(520,M+.28),z.gain.setValueAtTime(1e-4,M+.03),z.gain.exponentialRampToValueAtTime(.022,M+.05),z.gain.exponentialRampToValueAtTime(1e-4,M+.32),k.connect(z).connect(_),k.start(M+.03),k.stop(M+.34)}else if(B==="car-drs"||B==="car-enter"){const w=e.createOscillator(),P=e.createGain();w.type="sine",w.frequency.setValueAtTime(145,M),w.frequency.exponentialRampToValueAtTime(310,M+.36),P.gain.setValueAtTime(1e-4,M),P.gain.exponentialRampToValueAtTime(B==="car-drs"?.075:.048,M+.04),P.gain.exponentialRampToValueAtTime(1e-4,M+.42),w.connect(P).connect(_),w.start(M),w.stop(M+.45)}else if(B==="car-optics"){const w=e.createOscillator(),P=e.createGain();w.type="triangle",w.frequency.setValueAtTime(1480,M),w.frequency.exponentialRampToValueAtTime(980,M+.28),P.gain.setValueAtTime(1e-4,M),P.gain.exponentialRampToValueAtTime(.028,M+.015),P.gain.exponentialRampToValueAtTime(1e-4,M+.32),w.connect(P).connect(_),w.start(M),w.stop(M+.34)}else if(B==="car-settle"){const w=e.createOscillator(),P=e.createGain();w.type="sine",w.frequency.setValueAtTime(92,M),w.frequency.exponentialRampToValueAtTime(48,M+.14),P.gain.setValueAtTime(1e-4,M),P.gain.exponentialRampToValueAtTime(.075,M+.01),P.gain.exponentialRampToValueAtTime(1e-4,M+.18),w.connect(P).connect(_),w.start(M),w.stop(M+.2)}else if(B==="stone-crack"){const w=e.createBufferSource();w.buffer=c;const P=e.createBiquadFilter();P.type="bandpass",P.frequency.setValueAtTime(420,M),P.frequency.exponentialRampToValueAtTime(220,M+.34),P.Q.value=1.4;const k=e.createGain();k.gain.setValueAtTime(1e-4,M),k.gain.exponentialRampToValueAtTime(.11,M+.03),k.gain.exponentialRampToValueAtTime(1e-4,M+.38),w.connect(P).connect(k).connect(_),w.start(M,Math.random(),.42);const z=e.createOscillator(),$=e.createGain();z.type="sine",z.frequency.setValueAtTime(1760,M),z.frequency.exponentialRampToValueAtTime(1180,M+.36),$.gain.setValueAtTime(1e-4,M),$.gain.exponentialRampToValueAtTime(.026,M+.025),$.gain.exponentialRampToValueAtTime(1e-4,M+.42),z.connect($).connect(_),z.start(M),z.stop(M+.44)}else{const w=e.createOscillator(),P=e.createGain();w.type="sine",w.frequency.setValueAtTime(74,M),w.frequency.exponentialRampToValueAtTime(42,M+.18),P.gain.setValueAtTime(1e-4,M),P.gain.exponentialRampToValueAtTime(.1,M+.012),P.gain.exponentialRampToValueAtTime(1e-4,M+.22),w.connect(P).connect(_),w.start(M),w.stop(M+.24)}}const C=B=>{const H=B.detail;H?.kind&&U(H.kind,H.pan??0)};window.addEventListener("apex:hover-fx",C);function D(B){const H=e.currentTime,M=e.createStereoPanner();M.pan.setValueAtTime(B*.42,H),M.pan.linearRampToValueAtTime(-B*.32,H+.72),M.connect(n);const _=e.createOscillator(),w=e.createGain();_.type="sine",_.frequency.setValueAtTime(118,H),_.frequency.exponentialRampToValueAtTime(46,H+.34),w.gain.setValueAtTime(1e-4,H),w.gain.exponentialRampToValueAtTime(.18,H+.02),w.gain.exponentialRampToValueAtTime(1e-4,H+.42),_.connect(w).connect(M),_.start(H),_.stop(H+.45);const P=e.createBufferSource();P.buffer=c;const k=e.createBiquadFilter();k.type="bandpass",k.frequency.setValueAtTime(3200,H),k.frequency.exponentialRampToValueAtTime(560,H+.68),k.Q.value=1.15;const z=e.createGain();z.gain.setValueAtTime(1e-4,H),z.gain.exponentialRampToValueAtTime(.16,H+.035),z.gain.exponentialRampToValueAtTime(1e-4,H+.74),P.connect(k).connect(z).connect(M),P.start(H,Math.random(),.78);const $=e.createOscillator(),ne=e.createGain();$.type="sine",$.frequency.setValueAtTime(1240,H+.05),$.frequency.exponentialRampToValueAtTime(1860,H+.48),ne.gain.setValueAtTime(1e-4,H+.05),ne.gain.exponentialRampToValueAtTime(.028,H+.12),ne.gain.exponentialRampToValueAtTime(1e-4,H+.56),$.connect(ne).connect(M),$.start(H+.05),$.stop(H+.6)}const Q=B=>{const H=B.detail;D(H?.direction??1)};window.addEventListener("apex:paint-splash",Q),g(-.22,!0,!1),Y();const K=()=>{document.hidden?e.suspend():e.resume()};return document.addEventListener("visibilitychange",K),e.resume(),()=>{cancelAnimationFrame(T),window.removeEventListener("apex:stone-impact",j),window.removeEventListener("apex:hover-fx",C),window.removeEventListener("apex:paint-splash",Q),document.removeEventListener("visibilitychange",K),r.gain.cancelScheduledValues(e.currentTime),r.gain.setTargetAtTime(0,e.currentTime,.018),window.setTimeout(()=>void e.close(),130)}}function ol(){const e=f.useRef(null),r=f.useRef(!1),[t,a]=f.useState(!1);function o(){!window.AudioContext||e.current||r.current||(e.current=rl(),a(!0))}return f.useEffect(()=>(window.AudioContext&&window.AudioBuffer&&(oo??=ss(48e3)),window.addEventListener("apex:start",o),()=>{window.removeEventListener("apex:start",o),e.current?.(),e.current=null}),[]),window.AudioContext?l.jsxs("button",{className:"sound-switch","aria-label":"Studio sound",title:t?"Mute":"Enable sound","aria-pressed":t,onClick:()=>{r.current=!!e.current,e.current?(e.current(),e.current=null,a(!1)):o()},children:[l.jsx("svg",{viewBox:"0 0 24 20",width:"22",height:"18","aria-hidden":"true",children:[6,12,18,10,5].map((n,c)=>l.jsx("rect",{x:1+c*5,y:10-n/2,width:"1.5",height:n,style:{animationDelay:"-"+c*.17+"s"}},c))}),l.jsx("span",{children:t?"SOUND ON":"SOUND OFF"})]}):null}const ga={name:"APEX AUTOMOTIVE",tagline:"BESPOKE PERFORMANCE ATELIER",location:"ZURICH · STUTTGART · MONACO"},Tn=[{id:"hero",index:"01",label:"Studio",stage:1,active:!0,description:"Dark architectural gallery centerpiece."},{id:"reveal",index:"02",label:"Midnight Run",stage:2,description:"Studio deconstruction onto the midnight circuit."},{id:"engineering",index:"03",label:"Cockpit",stage:3,description:"Continuous fly-through inside the moving 911 GT3 RS cabin."},{id:"configurator",index:"04",label:"Studio Loop",stage:4,description:"Reverse architectural reassembly back into the gallery."}];function al({experienceMode:e,onConfigure:r,onEnterHero:t,onStartReveal:a,onStartEngineering:o,onBook:n}){const[c,d]=f.useState(!1),[u,v]=f.useState("hero");f.useEffect(()=>mo(h=>{const y=h<.05||h>=.99?"hero":h<.635?"reveal":h<.9?"engineering":"configurator";v(L=>L===y?L:y)}),[]),f.useEffect(()=>{const h=y=>{y.key==="Escape"&&d(!1)};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[]),f.useEffect(()=>{if(!c)return;const h=document.documentElement.style.overflow;return document.documentElement.style.overflow="hidden",()=>{document.documentElement.style.overflow=h}},[c]);const b=h=>u===h.id,g=h=>{if(d(!1),h.id==="hero"){t();return}if(h.id==="reveal"){a();return}if(h.id==="engineering"){o();return}if(h.id==="collection")return Gn();if(h.id==="configurator")return r()},p=()=>{d(!1),n()};return l.jsxs(l.Fragment,{children:[l.jsx("header",{className:"site-header","data-mode":e,children:l.jsxs("div",{className:"site-header__inner",children:[l.jsxs("a",{href:"#hero",className:"brand-link","aria-label":`${ga.name} — Home`,onClick:h=>{h.preventDefault(),d(!1),t()},children:[l.jsx(ns,{}),l.jsxs("span",{className:"brand-wordmark",children:[l.jsx("span",{className:"brand-wordmark__primary",children:"APEX"}),l.jsx("span",{className:"brand-wordmark__sub",children:ga.tagline})]})]}),l.jsx("nav",{className:"site-nav","aria-label":"Primary Navigation",children:l.jsx("ul",{className:"nav-list",children:Tn.map(h=>{const y=b(h);return l.jsx("li",{children:l.jsxs("button",{type:"button",className:`nav-item__btn${y?" nav-item__btn--active":""}`,"aria-current":y?"page":void 0,onClick:()=>g(h),children:[l.jsx("span",{className:"nav-item__index",children:h.index}),l.jsx("span",{children:h.label})]})},h.id)})})}),l.jsxs("div",{className:"header-actions",children:[l.jsx(ol,{}),l.jsxs("button",{type:"button",className:"header-cta",onClick:p,children:[l.jsx("span",{children:"Book a viewing"}),l.jsx("span",{className:"header-cta__arrow","aria-hidden":"true",children:"↗"})]}),l.jsx("button",{type:"button",className:"menu-toggle","aria-label":c?"Close navigation menu":"Open navigation menu","aria-expanded":c,onClick:()=>d(h=>!h),children:l.jsxs("span",{className:"menu-toggle__bars","aria-hidden":"true",children:[l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{})]})})]})]})}),c&&l.jsxs("div",{className:"mobile-drawer",role:"dialog","aria-modal":"true","aria-label":"Site navigation",children:[l.jsx("ul",{className:"mobile-drawer__list",children:Tn.map(h=>{const y=b(h);return l.jsx("li",{children:l.jsxs("button",{type:"button",className:`mobile-drawer__btn${y?" mobile-drawer__btn--active":""}`,onClick:()=>g(h),children:[l.jsx("span",{className:"mobile-drawer__index",children:h.index}),l.jsx("span",{children:h.label})]})},h.id)})}),l.jsxs("div",{className:"mobile-drawer__footer",children:[l.jsx("button",{type:"button",className:"btn-primary",onClick:p,children:l.jsx("span",{children:"BOOK A VIEWING"})}),l.jsx("span",{className:"t-eyebrow",children:ga.location})]})]})]})}function nl(){const[e,r]=f.useState(null),[t,a]=f.useState(()=>{const v=Oa();return{...Hn,paint:v?.paintIndex??2}}),o=js(),n=f.useCallback(()=>{Lr(0)},[]),c=f.useCallback(()=>{Lr(.23)},[]),d=f.useCallback(()=>{Lr(.708)},[]),u=f.useCallback(()=>{Lr(.945)},[]);return l.jsxs(l.Fragment,{children:[l.jsx(al,{onConfigure:u,experienceMode:o,onEnterHero:n,onStartReveal:c,onStartEngineering:d,onBook:()=>r("viewing")}),l.jsx("main",{children:l.jsx(Kc,{experienceMode:o,onStartReveal:c,onExitToHero:n,onBookViewing:()=>r("viewing"),finish:t,setFinish:a,hidden:!!e})}),e&&l.jsx(tl,{initial:e,finish:t,close:()=>r(null)})]})}Ts();As.createRoot(document.getElementById("root")).render(l.jsx(nl,{}));
