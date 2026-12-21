import{D as La,u as dr,a as Do,C as je,V as Pe,M as V,r as p,b as cr,j as c,c as At,W as Pr,L as wo,H as go,O as zn,P as Bt,S as tt,d as Tt,e as Zr,f as Kt,g as Ht,h as Gn,N as Br,i as Xn,T as Vn,I as uo,A as It,k as Mo,l as bo,F as Ko,m as To,R as Ft,n as lr,o as to,B as Ea,p as Fa,q as Zn,s as qt,t as _r,v as Yn,w as eo,x as Co,y as Pa,z as Qt,E as qn,G as Na,J as Kn,K as Zo,Q as $n,U as Wo,X as yn,Y as _o,Z as ur,_ as ga,$ as wn,a0 as _a,a1 as bn,a2 as Jn,a3 as Ro,a4 as Qn,a5 as Qo,a6 as Fo,a7 as vr,a8 as Yr,a9 as es,aa as ts,ab as os,ac as Hr,ad as Wr,ae as Gr,af as rs,ag as Oa,ah as as,ai as ns,aj as qr,ak as ss,al as is,am as cs}from"./three-C5hvhUpv.js";import{g as ar}from"./gsap-DdEiTQuA.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const n of r)if(n.type==="childList")for(const u of n.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function o(r){const n={};return r.integrity&&(n.integrity=r.integrity),r.referrerPolicy&&(n.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?n.credentials="include":r.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function a(r){if(r.ep)return;r.ep=!0;const n=o(r);fetch(r.href,n)}})();const ls={BASE_URL:"./"};function Xe(e){const t=e.replace(/^\/+/,""),r=`${ls?.BASE_URL}${t}`;if(typeof window<"u"&&typeof document<"u")try{return new URL(r,document.baseURI).href}catch{return r}return r}const jt={expectedModelUrl:Xe("/models/porsche-911-gt3-rs.glb"),dracoDecoderPath:Xe("/draco/"),studioPreviewUrl:Xe("/collection/slate-metallic-0.webp"),targetScale:1,targetPosition:[0,0,0],targetRotationY:0},us=[jt.expectedModelUrl,Xe("/models/apex-stone-monolith.glb")],fs=Xe("/models/apex-brick-meta.json"),ds=Xe("/hall/apex_studio_vault.exr"),ps=[Xe("/hall/concrete_floor_02_Diffuse.jpg"),Xe("/hall/concrete_floor_02_nor_gl.jpg"),Xe("/hall/concrete_floor_02_Rough.jpg"),Xe("/hall/concrete_wall_007_Diffuse.jpg"),Xe("/hall/concrete_wall_007_nor_gl.jpg"),Xe("/hall/concrete_wall_007_Rough.jpg"),Xe("/hall/hall_wall_neutral_gi.jpg"),Xe("/hall/hall_ceiling_gi.jpg"),Xe("/hall/hall_outer_ceiling_gi.jpg"),Xe("/hall/hall_floor_neutral_gi.jpg"),Xe("/hall/hall_floor_cove_gi.jpg"),Xe("/hall/porsche_cycles_shadow.png")];let Ba=!1,Kr=null;function hs(){if(typeof window>"u")return null;const e=window.location.hostname;if(e!=="127.0.0.1"&&e!=="localhost")return null;const t=new URLSearchParams(window.location.search).get("loaderPreview");if(t===null)return null;const o=Number(t);return Number.isFinite(o)?Math.max(0,Math.min(1,o>1?o/100:o)):null}const Ae={loaderProgress:0,vehicleMounted:!1,monolithMounted:!1,deconstructionMounted:!1,trackMounted:!1,brickMetaReady:!1,hdriProgress:0,hdriReady:!1,shaderWarmupProgress:0,shadersWarmed:!1,stageCalibrationProgress:0,stageCalibrated:!1,experienceReady:!1,maxReportedPercent:0},xa=new Set;let nr=null;function Mn(){const e=(Ae.vehicleMounted?.45:0)+(Ae.monolithMounted?.25:0)+(Ae.brickMetaReady?.1:0)+(Ae.deconstructionMounted?.1:0)+(Ae.trackMounted?.1:0),t=Ae.vehicleMounted&&Ae.monolithMounted&&Ae.deconstructionMounted&&Ae.trackMounted&&Ae.brickMetaReady,o=t?1:Math.max(e,Math.min(.86,Ae.loaderProgress*.86)),a=Ae.hdriReady&&t,r=a?1:Math.min(.95,Ae.hdriProgress*.65+Ae.loaderProgress*.35),n=t&&Ae.hdriReady,u=Ae.shadersWarmed?1:Ae.shaderWarmupProgress,f=Ae.stageCalibrated?1:Ae.stageCalibrationProgress,l=Ae.experienceReady?100:Math.min(99,Math.round(o*42+r*28+u*22+f*8));l>Ae.maxReportedPercent&&(Ae.maxReportedPercent=l);const v=Ae.experienceReady?100:Ae.maxReportedPercent,b=t?"done":"active",g=a?"done":t||Ae.hdriProgress>.05?"active":"pending",h=Ae.shadersWarmed?"done":n?"active":"pending",m=Ae.experienceReady?"done":Ae.shadersWarmed?"active":"pending";return{percent:v,experienceReady:Ae.experienceReady,assetsReadyForWarmup:n,stages:[{id:"models",index:"01",label:"CHASSIS & CABIN GLB",status:b},{id:"textures",index:"02",label:"CYCLES HDRI & MAPS",status:g},{id:"shaders",index:"03",label:"GPU SHADER WARMUP",status:h},{id:"stage",index:"04",label:"CALIBRATING STAGE",status:m}],flags:{vehicleMounted:Ae.vehicleMounted,monolithMounted:Ae.monolithMounted,deconstructionMounted:Ae.deconstructionMounted,trackMounted:Ae.trackMounted,brickMetaReady:Ae.brickMetaReady,hdriReady:Ae.hdriReady,shadersWarmed:Ae.shadersWarmed,stageCalibrated:Ae.stageCalibrated}}}function so(){nr=Mn(),xa.forEach(e=>e(nr))}function jr(){return nr||(nr=Mn()),nr}function ms(e){return xa.add(e),e(jr()),()=>{xa.delete(e)}}function Sn(){return Kr||(Kr=fetch(fs).then(e=>e.ok?e.json():null).then(e=>(Ae.brickMetaReady||(Ae.brickMetaReady=!0,so()),e?.letters?e:null)).catch(()=>(Ae.brickMetaReady||(Ae.brickMetaReady=!0,so()),null))),Kr}function vs(){if(Ba||typeof window>"u")return;Ba=!0;const e=La.onProgress;La.onProgress=(t,o,a)=>{e?.(t,o,a),a>0&&Rn(o/a*100)};for(const t of us)dr.preload(t,jt.dracoDecoderPath);Do.preload([...ps]),Sn()}function Rn(e){const t=Math.max(0,Math.min(1,e/100));Math.abs(t-Ae.loaderProgress)<.01||(Ae.loaderProgress=Math.max(Ae.loaderProgress,t),so())}function gs(){Ae.vehicleMounted||(Ae.vehicleMounted=!0,so())}function xs(){Ae.monolithMounted||(Ae.monolithMounted=!0,so())}function ys(){Ae.deconstructionMounted||(Ae.deconstructionMounted=!0,so())}function ws(){Ae.trackMounted||(Ae.trackMounted=!0,so())}function Ha(e){const t=Math.max(0,Math.min(1,e));t<=Ae.hdriProgress+.02&&t<1||(Ae.hdriProgress=t,so())}function Wa(){Ae.hdriReady||(Ae.hdriProgress=1,Ae.hdriReady=!0,so())}function er(e){const t=Math.max(0,Math.min(1,e));t<=Ae.shaderWarmupProgress&&t<1||(Ae.shaderWarmupProgress=t,t>=1&&(Ae.shadersWarmed=!0),so())}function $r(e){const t=Math.max(0,Math.min(1,e));t<=Ae.stageCalibrationProgress&&t<1||(Ae.stageCalibrationProgress=t,t>=1&&(Ae.stageCalibrated=!0),so())}function ja(){Ae.experienceReady||(Ae.vehicleMounted=!0,Ae.monolithMounted=!0,Ae.deconstructionMounted=!0,Ae.trackMounted=!0,Ae.brickMetaReady=!0,Ae.hdriProgress=1,Ae.hdriReady=!0,Ae.shaderWarmupProgress=1,Ae.shadersWarmed=!0,Ae.stageCalibrationProgress=1,Ae.stageCalibrated=!0,Ae.experienceReady=!0,Ae.maxReportedPercent=100,so())}const We={active:!1,version:0,progress:1,energy:0,fromIndex:2,toIndex:2,origin:new Pe(.62,.56,1.52),color:new je("#c2c1b9"),highlightColor:new je("#e4e3dc"),prevColor:new je("#c2c1b9"),direction:1};function Ta(){if(typeof window>"u")return null;const e=window.location.hostname;if(e!=="127.0.0.1"&&e!=="localhost")return null;const t=new URLSearchParams(window.location.search),o=t.get("paintSplash"),a=t.get("paint");if(o===null&&a===null)return null;const r=o!==null&&Number.isFinite(Number(o))?V.clamp(Number(o),0,1):1,n=a!==null&&Number.isFinite(Number(a))?Math.max(0,Math.min(5,Math.floor(Number(a)))):null,u=t.get("fromPaint"),f=u!==null&&Number.isFinite(Number(u))?Math.max(0,Math.min(5,Math.floor(Number(u)))):null;return{progress:r,paintIndex:n,fromIndex:f}}function bs(e,t,o,a,r){const n=t>e||e===5&&t===0?1:-1;We.active=!0,We.version+=1,We.progress=0,We.energy=1,We.fromIndex=e,We.toIndex=t,We.direction=n,We.origin.set(n*.56,.58,1.48),We.prevColor.set(o),We.color.set(a),We.highlightColor.set(r),typeof window<"u"&&window.dispatchEvent(new CustomEvent("apex:paint-splash",{detail:{fromIndex:e,toIndex:t,direction:n}}))}const Mt={paint:[["Vanadium Grey Metallic","#525b68"],["Carmine Red","#8c0c14"],["Chalk","#c2c1b9"],["Gentian Blue Metallic","#0d2e6e"],["Oak Green Metallic","#163f2a"],["Jet Black Metallic","#0b0d12"]],wheels:[["Titanium","#7e8694"],["Aurum","#c29650"],["Silver","#d8dee6"],["Graphite","#32363d"]],brakes:[["Red","#e8161e"],["Yellow","#eab614"],["Black","#222429"]],carbon:[["Gloss",""],["Satin",""]]},Ot=[{category:"METALLIC · M7F",flopHighlight:"#96a5b8",flopShadow:"#1b2029",flakeSparkle:.56,swatchGradient:"radial-gradient(circle at 32% 28%, #b3c0d1 0%, #5b6574 44%, #1e232c 100%)",metalness:.78,roughness:.165,clearcoat:1,clearcoatRoughness:.022,envMapIntensity:1.62,flakeScale:.022},{category:"SPECIAL COLOUR · M3C",flopHighlight:"#df1c24",flopShadow:"#2b0205",flakeSparkle:.24,swatchGradient:"radial-gradient(circle at 32% 28%, #f03c42 0%, #9b0c15 48%, #2e0306 100%)",metalness:.34,roughness:.118,clearcoat:1,clearcoatRoughness:.016,envMapIntensity:1.56,flakeScale:.008},{category:"SPECIAL COLOUR · M9A",flopHighlight:"#e4e3db",flopShadow:"#5b5d5a",flakeSparkle:.08,swatchGradient:"radial-gradient(circle at 32% 28%, #f2f1ea 0%, #c4c3bb 52%, #595b58 100%)",metalness:.32,roughness:.125,clearcoat:1,clearcoatRoughness:.016,envMapIntensity:1.5,flakeScale:.004},{category:"METALLIC · M5D",flopHighlight:"#2b74eb",flopShadow:"#040d26",flakeSparkle:.64,swatchGradient:"radial-gradient(circle at 32% 28%, #4b8ff7 0%, #103784 48%, #040d24 100%)",metalness:.72,roughness:.145,clearcoat:1,clearcoatRoughness:.018,envMapIntensity:1.62,flakeScale:.022},{category:"PAINT TO SAMPLE · 22L",flopHighlight:"#4a8c57",flopShadow:"#05140b",flakeSparkle:.6,swatchGradient:"radial-gradient(circle at 32% 28%, #63ab6e 0%, #1a4d32 48%, #06150c 100%)",metalness:.68,roughness:.148,clearcoat:1,clearcoatRoughness:.018,envMapIntensity:1.6,flakeScale:.02},{category:"METALLIC · C9X",flopHighlight:"#323947",flopShadow:"#020305",flakeSparkle:.5,swatchGradient:"radial-gradient(circle at 32% 28%, #4c5566 0%, #14171f 48%, #020305 100%)",metalness:.56,roughness:.108,clearcoat:1,clearcoatRoughness:.015,envMapIntensity:1.72,flakeScale:.018}],An={paint:2,wheels:0,brakes:0,carbon:0},Da=p.createContext(An),$o=[],ut={offsetY:0,pitch:0,roll:0,fovKick:0,shockEnergy:0,timeSinceHit:99,hitX:-2,hitZ:-2.9};function Cn(e,t,o=1,a=0,r=!0){$o.push({age:0,duration:.56+o*.14,strength:o,seed:e*3.17+t*1.91+$o.length*7.3,pan:a}),ut.hitX=e,ut.hitZ=t,ut.timeSinceHit=0,ut.shockEnergy=Math.min(1.5,ut.shockEnergy+.85*o),r&&typeof window<"u"&&window.dispatchEvent(new CustomEvent("apex:stone-impact",{detail:{pan:Math.max(-.85,Math.min(.85,a)),weight:o}}))}function Ua(){$o.length=0,ut.offsetY=0,ut.pitch=0,ut.roll=0,ut.fovKick=0,ut.shockEnergy=0,ut.timeSinceHit=99}function za(e){const t=Math.min(e,.05);ut.timeSinceHit+=t,ut.shockEnergy=Math.max(0,ut.shockEnergy-t*1.45);let o=0,a=0,r=0,n=0;for(let u=$o.length-1;u>=0;u--){const f=$o[u];if(f.age+=t,f.age>=f.duration){$o.splice(u,1);continue}const l=f.age,v=Math.exp(-l*8.2)*(1-l/f.duration),b=Math.sin(l*28)*Math.exp(-l*11.5),g=Math.sin(l*54+f.seed)*.45+Math.cos(l*86+f.seed*1.7)*.25;o+=(-.048*Math.exp(-l*16)+.022*b+.008*g*v)*f.strength,a+=(.0068*b+.0026*g*v)*f.strength,r+=(.0038*Math.cos(l*42+f.seed)*v+.0018*f.pan*b)*f.strength,n+=.28*Math.exp(-l*14)*f.strength}ut.offsetY=o,ut.pitch=a,ut.roll=r,ut.fovKick=n}const Ms=[{id:"monolith",index:"01",label:"STUDIO",targetJourney:0},{id:"shatter",index:"02",label:"BREAKOUT",targetJourney:.095},{id:"front-aero",index:"03",label:"FRONT AERO",targetJourney:.23},{id:"pccb",index:"04",label:"PCCB BRAKES",targetJourney:.34},{id:"drs",index:"05",label:"ACTIVE DRS",targetJourney:.45},{id:"flatsix",index:"06",label:"4.0L FLAT-SIX",targetJourney:.56},{id:"cockpit-wheel",index:"07",label:"COCKPIT",targetJourney:.708},{id:"return",index:"08",label:"RETURN ↻",targetJourney:.945}],Ur=[{id:"front-aero",index:"01",eyebrow:"FRONT AERODYNAMICS",title:"WEISSACH CFRP & PDLS+",metric:"2× NACA DUCTS · ACTIVE DIFFUSER",detail:"Exposed Weissach carbon hood vents central radiator airflow while 4-point matrix LEDs carve the midnight circuit.",anchor3D:[.18,.76,1.48],focusLightLocal:[.55,1.55,2.35],labelSide:"left",labelOffsetX:-.27,labelOffsetY:-.2,window:[.175,.202,.262,.285],shaderZone:1},{id:"pccb",index:"02",eyebrow:"BRAKING SYSTEM",title:"PCCB · 410 MM CARBON-CERAMIC",metric:"6-PISTON MONOBLOC · 750°C",detail:"Cross-drilled ceramic composite rotors and forged center-lock hubs resist fade under relentless 285 km/h braking.",anchor3D:[.78,.46,1.09],focusLightLocal:[2.15,.85,1.85],labelSide:"right",labelOffsetX:.28,labelOffsetY:-.22,window:[.285,.312,.372,.395],shaderZone:2},{id:"drs",index:"03",eyebrow:"ACTIVE AERODYNAMICS",title:"SWAN-NECK DRS · 860 KG",metric:"HYDRAULIC DUAL-PLANE · 0.4S",detail:"Top-mounted carbon pylons preserve under-wing suction, cutting clean condensation vortices at GT3 Cup downforce.",anchor3D:[.46,1.24,-2.06],focusLightLocal:[1.35,2.25,-2.65],labelSide:"left",labelOffsetX:-.29,labelOffsetY:-.24,window:[.395,.422,.482,.505],shaderZone:3},{id:"flatsix",index:"04",eyebrow:"POWERTRAIN",title:"4.0L FLAT-SIX · 9,000 RPM",metric:"525 PS · BRUSHED TITANIUM EXHAUST",detail:"Six individual throttle bodies, rigid motorsport valvetrain and center-exit titanium pipes at full song.",anchor3D:[0,.295,-2.28],focusLightLocal:[.25,1.15,-3.15],labelSide:"left",labelOffsetX:-.35,labelOffsetY:-.22,window:[.505,.53,.59,.615],shaderZone:4},{id:"cockpit-wheel",index:"05",eyebrow:"DRIVER INTERFACE",title:"GT3 RS WHEEL & 9,000 RPM",metric:"4× ROTARY CHASSIS DIALS · TRACK SCREEN",detail:"Fingertip control over rebound damping, differential lock, traction and active DRS without lifting off the Race-Tex rim.",anchor3D:[.34,.735,.16],focusLightLocal:[.25,1.05,-.05],labelSide:"left",labelOffsetX:-.22,labelOffsetY:.16,window:[.665,.688,.728,.748],shaderZone:0,isInterior:!0},{id:"cockpit-console",index:"06",eyebrow:"TRACK TELEMETRY",title:"7-SPEED PDK & SPORT CHRONO",metric:"50 MS SHIFTS · NÜRBURGRING 6:49.328",detail:'Short-ratio motorsport PDK selector paired with high-contrast 10.9" OLED telemetry and dash-mounted lap chrono.',anchor3D:[0,.67,.18],focusLightLocal:[-.08,1.02,.12],labelSide:"right",labelOffsetX:.22,labelOffsetY:.15,window:[.748,.77,.806,.824],shaderZone:0,isInterior:!0},{id:"cockpit-seats",index:"07",eyebrow:"WEISSACH COCKPIT",title:"CFRP FULL BUCKET SEATS",metric:"CARBON MONOCOQUE SHELL · RACE-TEX",detail:"Molded carbon-fiber bucket seats in perforated Guards Red Race-Tex save 11 kg while locking the driver at 1.9G.",anchor3D:[.34,.74,-.28],focusLightLocal:[.12,1.08,-.18],labelSide:"left",labelOffsetX:-.24,labelOffsetY:.16,window:[.824,.844,.876,.896],shaderZone:0,isInterior:!0}];function lt(e,t,o){const a=V.clamp((o-e)/(t-e),0,1);return a*a*(3-2*a)}function Nt(e,t,o,a,r){return lt(t,o,e)*(1-lt(a,r,e))}function kn(){if(typeof window>"u")return null;const e=window.location.hostname;if(e!=="127.0.0.1"&&e!=="localhost")return null;const t=new URLSearchParams(window.location.search).get("scroll");if(t===null)return null;const o=Number(t);return Number.isFinite(o)?V.clamp(o,0,1):null}const Xt={activeId:null,opacity:0,screenX:.5,screenY:.5,inFront:!0},Ss=new je("#fff5e6"),Rs=new je("#c6e4ff"),Yt={matrixWorld:new cr,matrixWorldInverse:new cr,position:new Pe},M={targetJourney:0,journey:0,velocity:0,speed:0,brakeFlash:0,sceneId:"monolith",brickCrackWave:0,brickShatter:0,studioBreakup:0,intactStudioAlpha:1,floorFracture:0,studioReturnProgress:0,returnLockArmed:!1,returnDropArmed:!1,returnDropPhase:0,trackReveal:0,trackDistance:0,trackSpeed:0,wheelSpin:0,trackCurve:0,cabinFocus:0,tachoRpm:.12,carX:0,carZ:0,carYaw:0,carRoll:0,carPitch:0,steerAngle:0,focusZone:0,focusIntensity:0,focusSweepProgress:1.5,focusLightLocal:new Pe(2.15,.85,1.85),scrollHoodOpen:0,scrollWheelFrontPeek:0,scrollOptics:0,trackBrakeHeat:0,scrollDrs:0,scrollEngineGlow:0,wingVortexOpacity:0,exhaustFlame:0,activeCalloutId:null,activeCalloutOpacity:0,ringColor:new je("#fff5e6"),ringIntensity:1,coveBrightness:1,keyIntensityMul:1,fovKick:0,qaScrollActive:!1};let Ga=0,Xa=0;function Va(e,t){const o=Math.max(.001,Math.min(e,.08)),a=kn();if(a!==null)M.qaScrollActive=!0,M.targetJourney=a,M.journey=a,M.velocity=a>.04&&a<.9?.35:0;else{M.qaScrollActive=!1;const _=M.journey;if(t)M.journey=M.targetJourney;else{const w=1-Math.exp(-o*13.5);M.journey+=(M.targetJourney-M.journey)*w,Math.abs(M.targetJourney-M.journey)<18e-5&&(M.journey=M.targetJourney)}const x=(M.journey-_)/o;M.velocity=V.damp(M.velocity,x,9.5,o)}const r=M.journey,n=Math.min(2.8,Math.abs(M.velocity)*5.2);M.speed=V.damp(M.speed,Math.min(1.6,n*.72),8,o);const u=Ga-n;u>.42&&r>.12&&r<.62?M.brakeFlash=Math.min(1,M.brakeFlash+u*.45):M.brakeFlash=V.damp(M.brakeFlash,0,2.2,o),Ga=n,r<.024||r>=.992?M.sceneId="monolith":r<.175?M.sceneId="shatter":r<.285?M.sceneId="front-aero":r<.395?M.sceneId="pccb":r<.505?M.sceneId="drs":r<.615?M.sceneId="flatsix":r<.748?M.sceneId="cockpit-wheel":r<.824?M.sceneId="cockpit-console":r<.896?M.sceneId="cockpit-seats":M.sceneId="return";const f=lt(.028,.165,r),l=1-lt(.896,.954,r);M.studioBreakup=f*l;const v=lt(.018,.148,r);M.brickShatter=r>=.95?0:v,M.returnDropPhase=lt(.95,.992,r),M.brickCrackWave=lt(.008,.062,r)*(1-lt(.135,.168,r));const b=lt(.028,.142,r),g=1-lt(.898,.948,r);M.floorFracture=b*g,M.intactStudioAlpha=Math.max(1-lt(.026,.05,r),lt(.936,.954,r)),M.studioReturnProgress=Nt(r,.896,.924,.954,.974);const h=lt(.03,.135,r),m=1-lt(.902,.95,r);M.trackReveal=h*m;const y=Nt(r,.625,.668,.886,.922);M.cabinFocus=y;const I=Nt(r,.896,.916,.936,.952),C=lt(.02,.148,r)*(1-lt(.892,.944,r))*V.lerp(1,.78,y),i=C*(1+.58*Math.min(1,M.speed));M.trackSpeed=i;const P=.12+C*.66+Nt(r,.505,.56,.74,.82)*.18+Math.min(.12,M.speed*.1);if(M.tachoRpm=V.clamp(P,.1,.96),M.qaScrollActive)M.trackDistance=r<.975?r*210:0,M.wheelSpin=r<.965?r*56:0;else if(!t&&C>.002){const _=i*38;M.trackDistance+=_*o,M.wheelSpin+=_/.34*o}else(r>=.965||r<.015)&&(M.wheelSpin=0);const z=Nt(r,.12,.22,.37,.44)*.95,E=Nt(r,.41,.49,.6,.66)*-1.02,Z=Nt(r,.66,.72,.83,.89)*.72;M.trackCurve=t?0:(z+E+Z)*M.trackReveal;const S=t?0:lt(.025,.088,r)*(1-lt(.605,.665,r)),Y=Nt(r,.175,.205,.262,.285),N=Nt(r,.285,.312,.372,.395),X=Nt(r,.395,.422,.482,.505),O=Nt(r,.505,.53,.59,.615);if(S>.001){const _=V.clamp((r-.07)/.54,0,1),x=Math.sin(_*Math.PI*3.1)*1.05*lt(.1,.2,r),w=Math.cos(_*Math.PI*3.1)*lt(.1,.2,r),k=Nt(r,.025,.075,.15,.2),A=-.036*k,W=.034*N+.02*M.brakeFlash,ee=-.03*(X*.5+O),$=.32*k-.18*N+.32*O;M.carX=x*S,M.carZ=$*S,M.carYaw=(w*.082+M.trackCurve*.045)*S,M.carRoll=(-w*.036-M.trackCurve*.02)*S,M.carPitch=(A+W+ee)*S;const se=1-N*.88;M.steerAngle=V.clamp(w*.19+M.trackCurve*.12,-.24,.24)*S*se}else M.carX=0,M.carZ=0,M.carYaw=0,M.carRoll=0,M.carPitch=t?0:I*.024,M.steerAngle=t?0:M.trackCurve*.14*y;let L=null,B=0;for(let _=0;_<Ur.length;_++){const x=Ur[_],[w,k,A,W]=x.window,ee=Nt(r,w,k,A,W);ee>B&&(B=ee,L=x)}const U=B>.035&&L?L.shaderZone:0;U!==Xa?(Xa=U,M.focusSweepProgress=U>0?M.qaScrollActive?.52:0:1.5):U>0&&!M.qaScrollActive&&M.focusSweepProgress<1.35&&(M.focusSweepProgress=Math.min(1.5,M.focusSweepProgress+o*1.15)),M.activeCalloutId=B>.035&&L?L.id:null,M.activeCalloutOpacity=B,M.focusZone=t?0:U,M.focusIntensity=t||U===0?0:B,L&&M.focusLightLocal.set(L.focusLightLocal[0],L.focusLightLocal[1],L.focusLightLocal[2]),M.scrollHoodOpen=t?0:Y*1.05,M.scrollWheelFrontPeek=t?0:N*.96,M.trackBrakeHeat=V.clamp(Math.max(N*1.05,M.brakeFlash*.95,I*.82),0,1),M.scrollDrs=Math.max(X*1,O*.45,lt(.085,.155,r)*(1-lt(.175,.215,r))*.48),M.scrollEngineGlow=Math.max(X*.62,O*1),M.wingVortexOpacity=t?0:Math.max(X*1,O*.72),M.exhaustFlame=t?0:Math.max(O*1,Nt(r,.062,.098,.138,.172)*.55),M.scrollOptics=Math.max(M.trackReveal*.92,Y*1.28);const q=Math.max(lt(.018,.095,r)*(1-lt(.16,.2,r)),Nt(r,.896,.924,.946,.962)),J=Nt(r,.942,.954,.97,.988)*.32;M.ringColor.copy(Ss).lerp(Rs,q),M.ringIntensity=Math.max(1-lt(.115,.175,r),lt(.932,.952,r))+J,M.coveBrightness=Math.max(1-lt(.026,.125,r),lt(.934,.956,r)),M.keyIntensityMul=V.lerp(1,.74,M.trackReveal);const T=t||y>.05||r>.89?0:Math.min(5.8,M.speed*3.5);M.fovKick=V.damp(M.fovKick,T,7.5,o)}const Uo={reveal:.23,engineering:.708};function Xr(){const e=document.getElementById("hero");return Math.max(1,(e?.parentElement?.offsetHeight??0)-(e?.offsetHeight??0))}function En(){Bo(.708)}function Jr(e){return Math.round(Xr()*Math.max(0,Math.min(1,e)))}let So;function Bo(e,t=1550){So?.();const o=Math.max(0,Math.min(1,e)),a=Math.round(Xr()*o),r=window.scrollY;if(matchMedia("(prefers-reduced-motion: reduce)").matches||Math.abs(a-r)<8){window.scrollTo({top:a,behavior:"instant"});return}const u=Math.min(1.5,Math.max(.55,Math.abs(a-r)/(window.innerHeight*2))),f=Math.round(t*u),l=performance.now(),v=new AbortController;let b=0;const g=()=>{cancelAnimationFrame(b),v.abort(),So=void 0};So=g;const h=()=>g();for(const y of["wheel","touchstart","keydown","resize","pagehide"])window.addEventListener(y,h,{passive:!0,signal:v.signal});const m=y=>{const I=Math.min(1,Math.max(0,(y-l)/f)),C=I<.5?4*I*I*I:1-Math.pow(-2*I+2,3)/2;window.scrollTo({top:Math.round(r+(a-r)*C),behavior:"instant"}),I<1?b=requestAnimationFrame(m):g()};b=requestAnimationFrame(m)}function As(e){if(So){So();return}const t=window.scrollY,o=Xr();if(matchMedia("(prefers-reduced-motion: reduce)").matches){window.scrollTo({top:0,behavior:"instant"});return}const a=Math.max(.08,1-t/Math.max(1,o)),r=Math.max(2400,28e3*a);e(!0);const n=performance.now(),u=new AbortController;let f=0;const l=()=>{cancelAnimationFrame(f),u.abort(),So=void 0,e(!1)};So=l;const v=g=>{const h=g instanceof KeyboardEvent?g.key:null;g.type!=="wheel"&&g.target instanceof Element&&g.target.closest(".assembly-control, .sound-switch")&&(!h||h==="Enter"||h===" ")||l()};for(const g of["wheel","touchstart","pointerdown","keydown","resize","pagehide"])window.addEventListener(g,v,{passive:!0,signal:u.signal});document.addEventListener("visibilitychange",l,{signal:u.signal});const b=g=>{const h=Math.min(1,Math.max(0,(g-n)/r)),m=.55*h+.45*h*h*(3-2*h),y=t+(o-t)*m;window.scrollTo({top:y,behavior:"instant"}),h<1?f=requestAnimationFrame(b):(M.returnDropArmed&&(M.returnDropArmed=!1,window.dispatchEvent(new Event("apex:return-drop"))),window.scrollTo({top:0,behavior:"instant"}),M.targetJourney=0,M.journey=0,Ao.current=0,l())};f=requestAnimationFrame(b)}function pr(e){const t=()=>{const o=kn();if(o!==null){e(o);return}e(Math.min(1,Math.max(0,window.scrollY/Xr())))};return t(),window.addEventListener("scroll",t,{passive:!0}),window.addEventListener("resize",t),()=>{window.removeEventListener("scroll",t),window.removeEventListener("resize",t)}}const Ao={current:0};function Cs(e){return-8}function hr(e){return{split:0,lift:0,ignition:1}}function ks(){const[e,t]=p.useState("hero");return p.useEffect(()=>{const o=document.getElementById("hero"),a=o.querySelector("output"),r=matchMedia("(prefers-reduced-motion: reduce)");let n=0,u=performance.now(),f=0;const l=g=>{const h=Math.min(.1,Math.max(.001,(g-u)/1e3));u=g,Va(h,r.matches),!M.qaScrollActive&&!r.matches&&(M.journey>.24&&M.journey<.92&&(M.returnDropArmed=!0),M.journey>.72&&M.journey<.92?M.returnLockArmed=!0:M.returnLockArmed&&M.journey>=.944&&M.studioBreakup<.08&&(M.returnLockArmed=!1,Cn(0,0,.44,0,!0))),!M.qaScrollActive&&!So&&g>f&&M.targetJourney>=.994&&M.journey>=.989&&(f=g+750,M.returnDropArmed&&!r.matches&&(M.returnDropArmed=!1,window.dispatchEvent(new Event("apex:return-drop"))),M.targetJourney=2e-4,M.journey=2e-4,M.velocity=0,M.speed=0,Ao.current=2e-4,window.scrollTo({top:2,behavior:"instant"}));const m=M.journey;Ao.current=m,o.style.setProperty("--lead",String(m>.985?0:m)),document.documentElement.style.setProperty("--journey",(m>.992?0:m).toFixed(4));const y=m>=.992?1:Math.min(8,Math.max(1,Math.floor(m*7.999)+1));a&&(a.textContent=String(y).padStart(2,"0")),o.dataset.step=String(y),o.dataset.scene=M.sceneId,o.toggleAttribute("data-built",!1),o.toggleAttribute("data-in-motion",m>.012&&m<.99),n=Math.abs(M.targetJourney-M.journey)>2e-4||M.speed>.005||M.brakeFlash>.005||M.trackReveal>.01||M.cabinFocus>.01?requestAnimationFrame(l):0},v=()=>{n||(u=performance.now(),n=requestAnimationFrame(l))},b=pr(g=>{M.targetJourney=g,v(),t("hero")});return Va(.016,r.matches),Ao.current=M.journey,v(),()=>{So?.(),b(),cancelAnimationFrame(n)}},[]),e}const Pn=p.createContext(null);function Es({paint:e,onChange:t,disabled:o}){const a=p.useContext(Pn),r=Mt.paint;return p.useEffect(()=>{if(o)return;const n=u=>{if(u.defaultPrevented||u.altKey||u.ctrlKey||u.metaKey||u.shiftKey||u.key!=="ArrowLeft"&&u.key!=="ArrowRight"||document.querySelector('[role="dialog"]')||u.target instanceof HTMLElement&&u.target.closest('input, textarea, select, [contenteditable], [role="slider"], [role="dialog"]'))return;u.preventDefault();const f=(e+(u.key==="ArrowRight"?1:-1)+r.length)%r.length;t(f),u.target instanceof HTMLElement&&u.target.closest(".paint-chips")&&a?.current?.querySelectorAll(".paint-chips button")[f]?.focus({preventScroll:!0})};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)},[e,r,t,o,a]),c.jsxs("div",{className:"paint-select",role:"group","aria-label":"Exterior paint",ref:a,children:[c.jsx("button",{type:"button",className:"paint-arrow paint-prev","aria-label":"Previous paint",onClick:()=>t((e+r.length-1)%r.length),children:c.jsx("svg",{viewBox:"0 0 20 20",width:"18",height:"18",fill:"none","aria-hidden":"true",children:c.jsx("path",{d:"M15.5 10H4.5M4.5 10L9.2 5.3M4.5 10L9.2 14.7",stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"round",strokeLinejoin:"round"})})}),c.jsxs("div",{className:"paint-options",children:[c.jsxs("div",{className:"paint-name","aria-live":"polite","aria-atomic":"true",children:[c.jsx("span",{children:r[e][0]},e),c.jsx("em",{className:"paint-category",children:(Ot[e]??Ot[2]).category},`cat-${e}`)]}),c.jsx("div",{className:"paint-chips",children:r.map(([n,u],f)=>{const l=Ot[f]??Ot[2];return c.jsx("button",{type:"button","aria-label":n,title:`${n} · ${l.category}`,"aria-pressed":e===f,tabIndex:e===f?0:-1,style:{"--chip-accent":l.flopHighlight},onClick:()=>t(f),children:c.jsx("i",{style:{background:l.swatchGradient,backgroundColor:u}})},n)})})]}),c.jsx("button",{type:"button",className:"paint-arrow paint-next","aria-label":"Next paint",onClick:()=>t((e+1)%r.length),children:c.jsx("svg",{viewBox:"0 0 20 20",width:"18",height:"18",fill:"none","aria-hidden":"true",children:c.jsx("path",{d:"M4.5 10H15.5M15.5 10L10.8 5.3M15.5 10L10.8 14.7",stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"round",strokeLinejoin:"round"})})})]})}function Ps(){if(typeof window>"u")return null;const e=window.location.hostname;if(e!=="127.0.0.1"&&e!=="localhost")return null;const t=new URLSearchParams(window.location.search),o=t.get("hover");if(!o)return null;const a=t.get("hoverAmt"),r=a!==null&&Number.isFinite(Number(a))?V.clamp(Number(a),0,1):1,n=t.get("hx"),u=t.get("hy"),f=n!==null&&Number.isFinite(Number(n))?Number(n):-.34,l=u!==null&&Number.isFinite(Number(u))?Number(u):1.18,b={car:"body",carWheelFL:"wheel-front-l",carWheelFR:"wheel-front-r",carWheelRL:"wheel-rear-l",carWheelRR:"wheel-rear-r",carHood:"hood",carDoor:"door-l",carDoorR:"door-r",carDrs:"drs-engine",carOptics:"optics-front"}[o];if(b)return{mode:"car",carZone:b,stoneIndices:[],amount:r,cursorLocalX:f,cursorLocalY:l};const h={stoneA:[0],stoneP:[1],stoneE:[2],stoneX:[3],stoneAX:[0,3],stoneALL:[0,1,2,3]}[o];return h?{mode:"stone",carZone:"none",stoneIndices:h,amount:r,cursorLocalX:f,cursorLocalY:l}:null}const Vt={carRoot:null,stoneMeshes:[null,null,null,null]},Q={overUI:!1,pointerInside:!1,isDragging:!1,target:"none",carHovered:!1,carEnergy:0,carZone:"none",carZoneEnergy:{"wheel-front-l":0,"wheel-front-r":0,"wheel-rear-l":0,"wheel-rear-r":0,hood:0,"door-l":0,"door-r":0,"drs-engine":0,"optics-front":0},carOpticsEnergy:0,carSweepProgress:1.5,carHitWorld:new Pe(.42,.78,1.05),carHitRaw:new Pe(.42,.78,1.05),carHitAngle:.4,hoveredStoneIndex:-1,qaStoneMask:[!1,!1,!1,!1],qaOverrideActive:!1,qaAmount:0,stoneLanded:[!1,!1,!1,!1],stoneEnergy:[0,0,0,0],stoneCursorLocal:[new Pe(-.34,1.18,.22),new Pe(.16,1.24,.22),new Pe(0,1.12,.22),new Pe(.32,1.22,.22)],stoneHitLocal:[new Pe(-.34,1.18,.22),new Pe(.16,1.24,.22),new Pe(0,1.12,.22),new Pe(.32,1.22,.22)],stoneHitWorld:new Pe(0,1.2,-5)},Zt=["wheel-front-l","wheel-front-r","wheel-rear-l","wheel-rear-r","hood","door-l","door-r","drs-engine","optics-front"];function _s(){Q.target="none",Q.carHovered=!1,Q.carEnergy=0,Q.carZone="none",Q.carOpticsEnergy=0,Q.carSweepProgress=1.5;for(let e=0;e<Zt.length;e++)Q.carZoneEnergy[Zt[e]]=0;Q.hoveredStoneIndex=-1,Q.qaOverrideActive=!1,Q.qaAmount=0;for(let e=0;e<4;e++)Q.stoneEnergy[e]=0,Q.qaStoneMask[e]=!1}function gr(e,t=0){typeof window>"u"||window.dispatchEvent(new CustomEvent("apex:hover-fx",{detail:{kind:e,pan:V.clamp(t,-.85,.85)}}))}const ya=[{id:"hero",index:"01",shortLabel:"HERO",railLabel:"THE MACHINE",title:"ESTABLISHING STUDIO THREE-QUARTER",lensSpec:"50MM PRIME · F/2.0 · 34° FOV",caption:"Commanding studio establishing angle framing the Weissach carbon hood, forged center-lock wheels, and swan-neck DRS wing.",target:[0,.56,.04],azimuth:Math.atan2(3.95,4.35),polar:Math.acos(1.14/Math.hypot(3.95,1.14,4.35)),subjectSpan:4.48,desktopFill:.515,mobileFill:.76,desktopFov:34,mobileFov:38,desktopShiftX:-.168,desktopShiftY:.02,mobileShiftY:.275,minDistance:4.1,maxDistance:10.5,duration:1.45,lighting:{keyIntensity:.72,keyPosition:[1.4,11.4,1.4],rimAccentIntensity:1.1,rimAccentPosition:[4.2,3.2,3.6],rimAccentColor:"#eef4ff",atmosphereIntensity:.042}},{id:"front-aero",index:"02",shortLabel:"FRONT AERO",railLabel:"FRONT AERO",title:"ACTIVE FRONT DIFFUSER & MATRIX OPTICS",lensSpec:"65MM ANAMORPHIC · F/1.8",caption:"Twin NACA radiator extractors channel turbulent air across the exposed carbon hood while PDLS+ quad-point LEDs cut the obsidian vault.",target:[.02,.46,1.08],azimuth:.34,polar:1.41,subjectSpan:2.85,desktopFill:.54,mobileFill:.78,desktopFov:30,mobileFov:34,desktopShiftX:-.15,desktopShiftY:.03,mobileShiftY:.265,minDistance:3.1,maxDistance:8.5,duration:1.55,lighting:{keyIntensity:.78,keyPosition:[.8,10.8,3.2],rimAccentIntensity:1.45,rimAccentPosition:[2.4,2.4,5.2],rimAccentColor:"#f2f6ff",atmosphereIntensity:.052}},{id:"profile",index:"03",shortLabel:"PROFILE",railLabel:"SILHOUETTE",title:"MOTORSPORT FLYLINE & FENDER LOUVERS",lensSpec:"85MM TELEPHOTO · F/2.2",caption:"Pure side elevation tracing the widebody 992 roofline, front-arch pressure-relief louvers, and 860 kg aero balance.",target:[0,.54,-.06],azimuth:Math.PI/2,polar:1.45,subjectSpan:4.68,desktopFill:.55,mobileFill:.82,desktopFov:28,mobileFov:36,desktopShiftX:-.148,desktopShiftY:.03,mobileShiftY:.275,minDistance:4.5,maxDistance:12.8,duration:1.65,lighting:{keyIntensity:.74,keyPosition:[2.6,11.2,.2],rimAccentIntensity:1.25,rimAccentPosition:[5.5,2.8,.4],rimAccentColor:"#e8effa",atmosphereIntensity:.045}},{id:"rear-drs",index:"04",shortLabel:"REAR DRS",railLabel:"REAR DRS",title:"SWAN-NECK DRS WING & 992 LIGHT BAR",lensSpec:"58MM CINEMA · F/2.0",caption:"Hydraulically actuated dual-plane carbon wing suspended over the continuous laser-red 992 light strip and brushed titanium exhausts.",target:[0,.58,-.46],azimuth:2.52,polar:1.36,subjectSpan:3.95,desktopFill:.55,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.15,desktopShiftY:.025,mobileShiftY:.27,minDistance:3.8,maxDistance:10.6,duration:1.85,lighting:{keyIntensity:.7,keyPosition:[-1.2,11.2,-2.4],rimAccentIntensity:1.75,rimAccentPosition:[-3.4,3.8,-4.8],rimAccentColor:"#e8effc",atmosphereIntensity:.056}},{id:"wheel-macro",index:"05",shortLabel:"MACRO",railLabel:"PCCB MACRO",title:"FORGED CENTER-LOCK & PCCB CALIPERS",lensSpec:"100MM MACRO · F/2.8",caption:"Lightweight forged Y-spoke wheel housing 410 mm perforated carbon-ceramic rotors and six-piston monobloc calipers.",target:[.78,.37,1.15],azimuth:1.54,polar:1.43,subjectSpan:1.48,desktopFill:.47,mobileFill:.76,desktopFov:26,mobileFov:30,desktopShiftX:-.175,desktopShiftY:.015,mobileShiftY:.265,minDistance:1.9,maxDistance:6.2,duration:1.5,lighting:{keyIntensity:.82,keyPosition:[3.2,9.6,2.2],rimAccentIntensity:1.85,rimAccentPosition:[3.6,1.6,2.4],rimAccentColor:"#f5f8ff",atmosphereIntensity:.035}},{id:"weissach-top",index:"06",shortLabel:"WEISSACH",railLabel:"WEISSACH",title:"EXPOSED 2×2 CARBON WEAVE & COCKPIT",lensSpec:"55MM CRANE · F/2.4",caption:"Elevated overhead crane inspection revealing the full-length Weissach carbon hood and roof panels above the race-spec cockpit.",target:[0,.48,-.08],azimuth:.96,polar:.86,subjectSpan:4.55,desktopFill:.51,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.155,desktopShiftY:.015,mobileShiftY:.27,minDistance:4.2,maxDistance:11.4,duration:1.7,lighting:{keyIntensity:.85,keyPosition:[1.6,11.8,1.2],rimAccentIntensity:1.35,rimAccentPosition:[3.4,5.2,2.2],rimAccentColor:"#f0f5ff",atmosphereIntensity:.048}}],Jo=ya.reduce((e,t)=>(e[t.id]=t,e),{});function Tr(e,t,o,a=!1){const r=Math.max(.35,t/Math.max(1,o)),n=t<=900,u=t>900&&t<=1200;if(a&&e.id==="hero"){const P=n?34:31,E=Math.max(n?4.85:6.95,4.4*r)/(2*r*Math.tan(V.degToRad(P/2)));return{azimuth:n?.89:.99,polar:1.38,distance:E,fov:P,target:new Pe(0,.61,0),shiftX:0,shiftY:o*(n&&r<1.1?-.018:-.065),minDistance:E*.62,maxDistance:E*1.65,fogNear:E+2,fogFar:E+10}}const f=n?e.mobileFov:e.desktopFov,l=Math.tan(V.degToRad(f*.5)),v=n&&e.id==="hero"?Math.atan2(3.15,4.95):e.azimuth,b=n&&e.id==="hero"?Math.acos(1.38/Math.hypot(3.15,1.38,4.95)):e.polar,g=n&&e.id==="hero"?4.15:e.subjectSpan,h=n?e.mobileFill:u?e.desktopFill*.96:e.desktopFill,y=g*.5/h/(l*r),I=n?V.clamp(y,e.minDistance*1.15,17.8):V.clamp(y,e.minDistance,e.maxDistance),C=n?0:t*(u?e.desktopShiftX*.92:e.desktopShiftX),i=o*(n?e.mobileShiftY:e.desktopShiftY);return{target:new Pe(...e.target),azimuth:v,polar:b,distance:I,fov:f,shiftX:C,shiftY:i,minDistance:n?Math.max(2.6,I*.58):Math.max(1.85,e.minDistance*.82),maxDistance:Math.max(I*1.38,e.maxDistance),fogNear:I+2.2,fogFar:I+10.2}}function Za(e,t,o,a,r=new Pe){const n=Math.sin(o);return r.set(e.x+t*n*Math.sin(a),e.y+t*Math.cos(o),e.z+t*n*Math.cos(a)),r}function Ts(e,t){let o=(t-e)%(Math.PI*2);return o>Math.PI&&(o-=Math.PI*2),o<=-Math.PI&&(o+=Math.PI*2),o}function Ya(){if(typeof window>"u")return xr.high;const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=window.innerWidth<768,o=navigator.hardwareConcurrency||4,a=navigator.deviceMemory;return e||t&&o<=4?xr.low:t||a!==void 0&&a<=4?xr.medium:xr.high}const xr={high:{tier:"high",dpr:[1,2],antialias:!0,enableAtmosphericShader:!0,enableReflectiveFloor:!0,reflectorResolution:1024,contactShadowResolution:512,envResolution:512,anisotropy:16,dustParticleCount:380,shadowMapSize:1536},medium:{tier:"medium",dpr:[1,1.5],antialias:!0,enableAtmosphericShader:!0,enableReflectiveFloor:!0,reflectorResolution:512,contactShadowResolution:256,envResolution:256,anisotropy:8,dustParticleCount:200,shadowMapSize:1024},low:{tier:"low",dpr:[1,1.25],antialias:!1,enableAtmosphericShader:!1,enableReflectiveFloor:!1,reflectorResolution:0,contactShadowResolution:256,envResolution:128,anisotropy:4,dustParticleCount:0,shadowMapSize:512}},wa={"Vanadium Grey Metallic":"#9eb4cc","Carmine Red":"#de3b32",Chalk:"#e0a25e","Gentian Blue Metallic":"#3d86e8","Oak Green Metallic":"#5ea86b","Jet Black Metallic":"#c4a987"};function ba(e){const t=Mt.paint[e]??Mt.paint[2];return{accent:{value:new je(wa[t[0]])},wave:{value:1}}}const Io=p.createContext(ba(2)),Ds=1.18;function Is({reduced:e,children:t}){const{paint:o}=p.useContext(Da),[a]=p.useState(()=>ba(o)),r=p.useMemo(()=>ba(o).accent.value,[o]),[n]=p.useState(()=>({paint:o,from:a.accent.value.clone(),qaApplied:!1}));return p.useEffect(()=>{const u=Ot[o]??Ot[2],f=(Mt.paint[o]??Mt.paint[2])[1];We.color.set(f),We.highlightColor.set(u.flopHighlight),We.toIndex=o},[o]),At((u,f)=>{const l=Math.min(f,.05),{accent:v,wave:b}=a,g=Ta();if(g&&g.progress<.999){const P=g.paintIndex??o,z=g.fromIndex??(P===2?0:2),E=Mt.paint[z]??Mt.paint[2],Z=Mt.paint[P]??Mt.paint[2],S=Ot[P]??Ot[2];b.value=g.progress,We.active=!0,We.progress=g.progress,We.energy=Math.sin(Math.min(1,g.progress*1.25)*Math.PI),We.fromIndex=z,We.toIndex=P,We.prevColor.set(E[1]),We.color.set(Z[1]),We.highlightColor.set(S.flopHighlight),We.origin.set(.56,.58,1.48);const Y=Math.min(1,g.progress/.78);v.value.lerpColors(new je(wa[E[0]]),new je(wa[Z[0]]),Y*Y*(3-2*Y));return}if(n.paint!==o){const P=n.paint;n.paint=o,n.from.copy(v.value),b.value=e?1:0;const z=Mt.paint[P]??Mt.paint[2],E=Mt.paint[o]??Mt.paint[2],Z=Ot[o]??Ot[2];e?(We.active=!1,We.progress=1,We.energy=0,We.color.set(E[1]),We.highlightColor.set(Z.flopHighlight)):bs(P,o,z[1],E[1],Z.flopHighlight)}if(b.value>=1){We.active&&(We.active=!1,We.progress=1,We.energy=0);return}b.value=e?1:Math.min(1,b.value+l/Ds);const h=b.value;We.progress=h;const m=Math.min(1,h/.12),y=Math.pow(Math.max(0,1-h),1.55);We.energy=m*y;const I=Math.min(1,h/.72),C=I*I*(3-2*I);v.value.lerpColors(n.from,r,C);const i=1+We.energy*.42;v.value.multiplyScalar(i)},-2),c.jsx(Io.Provider,{value:a,children:t})}const Qr=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function Ls({samples:e}){const t=p.useMemo(()=>{const o=new Pr(2,2,{samples:e,type:go,minFilter:wo,magFilter:wo}),a=new Pr(2,2,{type:go,minFilter:wo,magFilter:wo}),r=new Pr(2,2,{type:go,minFilter:wo,magFilter:wo}),n=new zn(-1,1,1,-1,0,1),u=new Bt(2,2),f=new tt({uniforms:{tScene:{value:o.texture}},depthTest:!1,depthWrite:!1,vertexShader:Qr,fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D tScene;
        void main() {
          vec3 c = texture2D(tScene, vUv).rgb;
          float lum = max(c.r, max(c.g, c.b));
          float soft = smoothstep(1.05, 2.4, lum);
          gl_FragColor = vec4(min(c, vec3(4.5)) * soft, 1.0);
        }
      `}),l=new tt({uniforms:{tInput:{value:null},uTexel:{value:new Tt(1/512,1/512)},uDir:{value:new Tt(1,0)}},depthTest:!1,depthWrite:!1,vertexShader:Qr,fragmentShader:`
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
      `}),v=new tt({uniforms:{tScene:{value:o.texture},tBloom:{value:a.texture}},depthTest:!1,depthWrite:!1,vertexShader:Qr,fragmentShader:`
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
      `}),b=new Zr;b.add(new Kt(u,f));const g=new Zr;g.add(new Kt(u,l));const h=new Zr;return h.add(new Kt(u,v)),{sceneTarget:o,blurA:a,blurB:r,orthoCam:n,quadGeo:u,extractMat:f,blurMat:l,compositeMat:v,extractScene:b,blurScene:g,compositeScene:h,size:new Tt}},[e]);return p.useEffect(()=>()=>{t.sceneTarget.dispose(),t.blurA.dispose(),t.blurB.dispose(),t.quadGeo.dispose(),t.extractMat.dispose(),t.blurMat.dispose(),t.compositeMat.dispose()},[t]),At(({gl:o,scene:a,camera:r})=>{if(!o.extensions.has("EXT_color_buffer_float")){o.render(a,r);return}o.getDrawingBufferSize(t.size);const n=Math.max(2,t.size.x),u=Math.max(2,t.size.y),f=Math.max(2,Math.floor(n*.35)),l=Math.max(2,Math.floor(u*.35));(t.sceneTarget.width!==n||t.sceneTarget.height!==u)&&t.sceneTarget.setSize(n,u),(t.blurA.width!==f||t.blurA.height!==l)&&(t.blurA.setSize(f,l),t.blurB.setSize(f,l)),t.blurMat.uniforms.uTexel.value.set(1/f,1/l),o.setRenderTarget(t.sceneTarget),o.render(a,r),o.setRenderTarget(t.blurA),o.render(t.extractScene,t.orthoCam);for(let v=0;v<2;v++)t.blurMat.uniforms.tInput.value=t.blurA.texture,t.blurMat.uniforms.uDir.value.set(1,0),o.setRenderTarget(t.blurB),o.render(t.blurScene,t.orthoCam),t.blurMat.uniforms.tInput.value=t.blurB.texture,t.blurMat.uniforms.uDir.value.set(0,1),o.setRenderTarget(t.blurA),o.render(t.blurScene,t.orthoCam);o.setRenderTarget(null),o.render(t.compositeScene,t.orthoCam)},1),null}const Fs=["map","normalMap","roughnessMap","metalnessMap","emissiveMap","aoMap","alphaMap","bumpMap","clearcoatNormalMap","clearcoatRoughnessMap","envMap"];function Ns(e){const t=new Set,o=[],a=r=>{r instanceof Vn&&!t.has(r)&&(t.add(r),o.push(r))};return a(e.environment),e.traverse(r=>{const u=r.material;if(!u)return;const f=Array.isArray(u)?u:[u];for(const l of f){if(!l)continue;const v=l;for(const b of Fs)a(v[b]);if(l instanceof tt&&l.uniforms)for(const b of Object.values(l.uniforms))b&&a(b.value)}}),o}function qa(e){const t=[];return e.traverse(o=>{o instanceof Xn||(!o.visible||o.frustumCulled)&&(t.push({obj:o,visible:o.visible,frustumCulled:o.frustumCulled}),o.visible=!0,o.frustumCulled=!1)}),t}function Ka(e){for(let t=0;t<e.length;t++){const o=e[t];o.obj.visible=o.visible,o.obj.frustumCulled=o.frustumCulled}}function Os({onExperienceReady:e}){const{gl:t,scene:o,camera:a}=Ht(),{progress:r}=Gn(),n=p.useRef("waiting"),u=p.useRef([]),f=p.useRef(e);return f.current=e,p.useEffect(()=>{Rn(r)},[r]),p.useEffect(()=>{const l=window.setTimeout(()=>{n.current!=="done"&&(n.current="done",ja(),f.current?.())},14e3);return()=>window.clearTimeout(l)},[]),At(()=>{const l=n.current;if(l!=="done"){if(l==="waiting"){if(!jr().assetsReadyForWarmup)return;u.current=Ns(o),n.current="tex-1",er(.12);return}if(l==="tex-1"){const v=u.current,b=Math.ceil(v.length*.5);for(let g=0;g<b;g++)try{t.initTexture(v[g])}catch{}n.current="tex-2",er(.36);return}if(l==="tex-2"){const v=u.current,b=Math.ceil(v.length*.5);for(let g=b;g<v.length;g++)try{t.initTexture(v[g])}catch{}u.current=[],n.current="compile",er(.58);return}if(l==="compile"){const v=qa(o);try{o.updateMatrixWorld(!0),t.compile(o,a)}catch{}finally{Ka(v)}n.current="pso",er(.84);return}if(l==="pso"){const v=t.getRenderTarget(),b=new Pr(64,64,{minFilter:Br,magFilter:Br,depthBuffer:!0,stencilBuffer:!1}),g=qa(o);try{t.shadowMap.needsUpdate=!0,t.setRenderTarget(b),t.render(o,a)}catch{}finally{t.setRenderTarget(v),Ka(g),b.dispose()}n.current="settle-1",er(1),$r(.35);return}if(l==="settle-1"){t.shadowMap.needsUpdate=!0,n.current="settle-2",$r(.75);return}l==="settle-2"&&(n.current="done",$r(1),ja(),f.current?.())}}),null}const zo=32;function yr(e){const t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}const lo={intensity:0,x:.84,z:1.17};function Bs({actuatorRef:e,groundingOffset:t,active:o}){const{camera:a}=Ht(),r=p.useRef(null),n=p.useRef(null),u=p.useRef(null),f=p.useRef(null),l=p.useRef(null),v=p.useRef(null),b=p.useRef(-1),g=p.useRef(Array.from({length:zo},(L,B)=>({active:!1,x:0,y:-10,z:0,vx:0,vy:0,vz:0,age:0,life:.6,size:.01,seed:yr(B*19.3+5.7)}))),h=p.useRef(0),m=p.useRef(0),{emberGeo:y,emberMat:I}=p.useMemo(()=>{const L=new Bt(1,1),B=new Float32Array(zo);L.setAttribute("aEmberAlpha",new uo(B,1));const U=new tt({transparent:!0,depthWrite:!1,blending:It,vertexShader:`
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
      `});return{emberGeo:L,emberMat:U}},[]),{engineCoreGeo:C,engineCoreMat:i}=p.useMemo(()=>{const L=new Bt(.84,.2,1,1),B=new tt({transparent:!0,depthWrite:!1,blending:It,side:Mo,uniforms:{uEnergy:{value:0},uTime:{value:0}},vertexShader:`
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
      `});return{engineCoreGeo:L,engineCoreMat:B}},[]),{beamGeo:P,beamMat:z}=p.useMemo(()=>{const B=new bo(.07,.74,3.15,28,1,!0);B.translate(0,-3.15*.5,0),B.rotateX(-Math.PI*.5);const U=new tt({transparent:!0,depthWrite:!1,blending:It,side:Ko,uniforms:{uEnergy:{value:0},uTime:{value:0}},vertexShader:`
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
      `});return{beamGeo:B,beamMat:U}},[]);p.useEffect(()=>{const L=[u.current,f.current,l.current,v.current];for(const B of L)B&&(B.userData.ignoreHoverRaycast=!0)},[]),p.useEffect(()=>()=>{lo.intensity=0,y.dispose(),I.dispose(),C.dispose(),i.dispose(),P.dispose(),z.dispose()},[y,I,C,i,P,z]);const E=p.useMemo(()=>new To,[]),Z=p.useMemo(()=>new Pe,[]),S=p.useMemo(()=>new Pe,[]),Y=p.useMemo(()=>new cr,[]),N=t[0],X=t[1],O=t[2];return At((L,B)=>{const U=Math.min(B,.05),q=L.clock.elapsedTime,J=e.current;if(!o||!J){r.current&&(r.current.intensity=0),n.current&&(n.current.intensity=0),u.current&&(u.current.visible=!1),f.current&&(f.current.visible=!1),l.current&&(l.current.visible=!1),v.current&&(v.current.visible=!1),lo.intensity=0;return}const T=J.wheelHeat,_=[T.x,T.y,T.z,T.w];let x=0,w=0;for(let F=0;F<4;F++)_[F]>x&&(x=_[F],w=F);const k=Math.max(0,J.springs.hood.value),A=Math.max(0,J.springs["door-l"].value),W=Math.max(0,J.springs["door-r"].value),ee=Math.max(A,W),$=Math.max(0,J.springs["drs-engine"].value,M.scrollEngineGlow),se=1-V.smoothstep(M.cabinFocus,.04,.36),K=Math.max(0,Q.carOpticsEnergy,M.scrollOptics)*se,ce=J.discCentersWorld[w],fe=w===0||w===2?1:-1;Y.copy(Yt.matrixWorld).invert();const G=S.copy(ce).applyMatrix4(Y);r.current&&(x>.005?(Z.set(G.x+fe*.07,Math.max(.24,G.y+.01),G.z+(w<2?.02:-.02)),b.current!==w||r.current.intensity<.05?(r.current.position.copy(Z),b.current=w):r.current.position.lerp(Z,1-Math.exp(-U*24)),r.current.intensity=x*.62):r.current.intensity=V.damp(r.current.intensity,0,12,U)),lo.intensity=x,lo.x=ce.x+fe*.14,lo.z=ce.z;const H=u.current;if(H){const F=y.getAttribute("aEmberAlpha");if(Q.qaOverrideActive&&(Q.carZone==="wheel-front-l"||Q.carZone==="wheel-front-r"||Q.carZone==="wheel-rear-l"||Q.carZone==="wheel-rear-r")&&x>.05){for(let te=0;te<zo;te++){if(te>=15){F.setX(te,0),E.position.set(0,-10,0),E.scale.setScalar(1e-4),E.updateMatrix(),H.setMatrixAt(te,E.matrix);continue}const ue=yr(te*9.7+1.3),de=yr(te*15.1+4.7),Oe=yr(te*23.3+8.9),Ie=-1.75+ue*3.8,we=.145+de*.135,Te=G.x+fe*(.04+Oe*.18),ne=Math.max(.05,G.y+Math.sin(Ie)*we-Oe*.05),Ce=G.z+Math.cos(Ie)*we,ge=.0095+ue*.0105;F.setX(te,(.58+.42*(1-de))*x),E.position.set(Te,ne,Ce),E.quaternion.copy(a.quaternion),E.scale.set(ge,ge,1),E.updateMatrix(),H.setMatrixAt(te,E.matrix)}H.visible=!0,F.needsUpdate=!0,H.instanceMatrix.needsUpdate=!0}else{const ve=g.current;if(x>.25)for(h.current+=U*(10+x*14);h.current>=1;){h.current-=1;const ue=ve[m.current];m.current=(m.current+1)%zo;const de=Math.random()*Math.PI*2,Oe=.12+Math.random()*.085;ue.active=!0,ue.x=G.x+fe*(.02+Math.random()*.06),ue.y=Math.max(.08,G.y+Math.sin(de)*Oe),ue.z=G.z+Math.cos(de)*Oe,ue.vx=fe*(.06+Math.random()*.14),ue.vy=-.05+Math.random()*.16,ue.vz=(Math.random()-.5)*.14,ue.age=0,ue.life=.42+Math.random()*.55,ue.size=.009+Math.random()*.01}let te=!1;for(let ue=0;ue<zo;ue++){const de=ve[ue];if(!de.active){F.setX(ue,0),E.position.set(0,-10,0),E.scale.setScalar(1e-4),E.updateMatrix(),H.setMatrixAt(ue,E.matrix);continue}if(de.age+=U,de.age>=de.life){de.active=!1,F.setX(ue,0),E.position.set(0,-10,0),E.scale.setScalar(1e-4),E.updateMatrix(),H.setMatrixAt(ue,E.matrix);continue}te=!0;const Oe=de.age/de.life;de.vy-=.14*U,de.x+=de.vx*U,de.y=Math.max(.02,de.y+de.vy*U),de.z+=(de.vz+Math.sin(q*5+de.seed*19)*.04)*U,de.vx*=Math.exp(-U*1.9);const Ie=V.smoothstep(Oe,0,.12)*Math.pow(1-Oe,1.7)*(.75+.25*Math.sin(q*14+de.seed*31)),we=de.size*(.65+.45*(1-Oe));F.setX(ue,Ie),E.position.set(de.x,de.y,de.z),E.quaternion.copy(a.quaternion),E.scale.set(we,we,1),E.updateMatrix(),H.setMatrixAt(ue,E.matrix)}H.visible=te,te&&(F.needsUpdate=!0,H.instanceMatrix.needsUpdate=!0)}}if(n.current){const F=n.current,ae=M.cabinFocus;if(ae>.02)F.color.set("#f4eadf"),F.distance=2.8,F.position.set(N+.02,X+1.09,O-.36),F.intensity=ae*.95;else if(k>=ee&&k>=$&&k>.005)F.color.set("#cfe4ff"),F.distance=.92,F.position.set(N+0,X+.58,O+1.56),F.intensity=k*1.15;else if(ee>=$&&ee>.005){const ve=A>=W?1:-1;F.color.set("#d92410"),F.distance=1.15,F.position.set(N+ve*.18,X+.72,O-.14),F.intensity=ee*1.55}else $>.005?(F.color.set("#ff5010"),F.distance=.92,F.position.set(N+0,X+.82,O-1.92),F.intensity=$*.95):F.intensity=0}f.current&&(f.current.visible=$>.01,i.uniforms.uEnergy.value=$,i.uniforms.uTime.value=q);const re=K>.01;z.uniforms.uEnergy.value=K,z.uniforms.uTime.value=q,l.current&&(l.current.visible=re),v.current&&(v.current.visible=re)}),c.jsxs("group",{name:"porsche-localized-hover-effects",children:[c.jsx("pointLight",{ref:r,color:"#ff3d08",intensity:0,distance:.86,decay:2,position:[.82,.32,1.17]}),c.jsx("instancedMesh",{ref:u,args:[y,I,zo],visible:!1,renderOrder:7,frustumCulled:!1}),c.jsx("pointLight",{ref:n,color:"#f4eadf",intensity:0,distance:2.8,decay:2,position:[N+.02,X+1.09,O-.36]}),c.jsx("mesh",{ref:f,geometry:C,material:i,position:[N+0,X+.792,O-1.89],rotation:[-Math.PI*.5+.11,0,0],visible:!1,renderOrder:4}),c.jsx("mesh",{ref:l,geometry:P,material:z,position:[N+.69,X+.655,O+1.66],rotation:[.165,.03,0],visible:!1,renderOrder:6}),c.jsx("mesh",{ref:v,geometry:P,material:z,position:[N-.69,X+.655,O+1.66],rotation:[.165,-.03,0],visible:!1,renderOrder:6})]})}function Hs(e){const t=p.useContext(Io),[o,a,r,n,u]=Do([Xe("/hall/concrete_floor_02_Diffuse.jpg"),Xe("/hall/concrete_floor_02_nor_gl.jpg"),Xe("/hall/concrete_floor_02_Rough.jpg"),Xe("/hall/hall_floor_neutral_gi.jpg"),Xe("/hall/hall_floor_cove_gi.jpg")]),f=p.useMemo(()=>{for(const g of[o,a,r])g.wrapS=g.wrapT=Ft,g.anisotropy=8,g.needsUpdate=!0;n.wrapS=n.wrapT=lr,u.wrapS=u.wrapT=lr,n.colorSpace=to,u.colorSpace=to;const l=new Bt(34,34),v=new tt({uniforms:{...t,albedo:{value:o},normalTex:{value:a},rough:{value:r},floorNeutralGi:{value:n},floorCoveGi:{value:u},uCarHover:{value:0},uCarAngle:{value:.4},uOpticsHover:{value:0},uWheelGlowPos:{value:new Tt(.88,1.17)},uWheelGlowIntensity:{value:0},uFloorFracture:{value:0},uCoveBright:{value:1}},vertexShader:`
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
      `}),b=new Kt(l,v);return b.rotation.x=-Math.PI/2,b.position.y=-.004,b.receiveShadow=!0,b},[o,a,r,n,u,t]);return At(()=>{const l=M.floorFracture;if(f.visible=l<.985,!f.visible)return;const v=f.material;v.uniforms.uCarHover.value=Q.carEnergy,v.uniforms.uCarAngle.value=Q.carHitAngle,v.uniforms.uOpticsHover.value=Math.max(Q.carOpticsEnergy,M.scrollOptics),v.uniforms.uWheelGlowPos.value.set(lo.x,lo.z),v.uniforms.uWheelGlowIntensity.value=lo.intensity,v.uniforms.uFloorFracture.value=l,v.uniforms.uCoveBright.value=M.coveBrightness}),p.useEffect(()=>()=>{f.geometry.dispose(),f.material.dispose()},[f]),c.jsx("primitive",{object:f})}const Ho=10.6,zr=3.78,Ma=540,$a=.036,Ja=.055;function Ws(){const t=Ma*4,o=2,a=t+1,r=new Float32Array(a*(o+1)*3),n=new Float32Array(a*(o+1)*3),u=new Float32Array(a*(o+1)*2),f=new Float32Array(a*(o+1)),l=new Float32Array(a*(o+1)),v=[0,.22,.78,.96],b=[Ho,Ho-$a,Ho-$a,Ho],g=[0,1,1,0],h=[-.72,-.18,.18,.72];let m=0,y=0,I=0;for(let P=0;P<=o;P++){const z=P/o,E=Ja+z*(zr-Ja);for(let Z=0;Z<=t;Z++){const S=Math.floor(Z/4),Y=Z%4,N=(S+v[Y])/Ma,X=N*Math.PI*2,O=b[Y],L=Math.sin(X),B=Math.cos(X);r[m]=O*L,r[m+1]=E,r[m+2]=O*B;const U=B,q=-L,J=h[Y]*.55;let T=-L+U*J,_=-B+q*J;const x=Math.hypot(T,_)||1;T/=x,_/=x,n[m]=T,n[m+1]=0,n[m+2]=_,m+=3,u[y]=N,u[y+1]=E/zr,y+=2,f[I]=g[Y],l[I]=h[Y],I+=1}}const C=[];for(let P=0;P<o;P++)for(let z=0;z<t;z++){const E=P*a+z,Z=E+1,S=(P+1)*a+z,Y=S+1;C.push(E,S,Y,E,Y,Z)}const i=new Pa;return i.setAttribute("position",new Qt(r,3)),i.setAttribute("normal",new Qt(n,3)),i.setAttribute("uv",new Qt(u,2)),i.setAttribute("aRibDepth",new Qt(f,1)),i.setAttribute("aRibSide",new Qt(l,1)),i.setIndex(C),i}function js(e){const t=document.createElement("canvas");t.width=512,t.height=512;const o=t.getContext("2d");o.clearRect(0,0,512,512),o.textAlign="center",o.textBaseline="middle",o.fillStyle="#ffffff",o.font='700 315px "Archivo", "Arial Black", sans-serif',o.fillText(e,256,266);const a=new eo(t);return a.colorSpace=Co,a.anisotropy=4,a.needsUpdate=!0,a}function Us({bay01Angle:e,bay01Y:t}){const o=p.useContext(Io),[a,r,n]=Do([Xe("/hall/concrete_wall_007_Diffuse.jpg"),Xe("/hall/concrete_wall_007_Rough.jpg"),Xe("/hall/hall_wall_neutral_gi.jpg")]),u=p.useRef(null),f=p.useMemo(()=>js("01"),[]),l=p.useMemo(()=>{a.wrapS=a.wrapT=Ft,r.wrapS=r.wrapT=Ft,n.wrapS=Ft,n.wrapT=lr,n.colorSpace=to;const v=Ws(),b=new tt({side:Ko,uniforms:{...o,concrete:{value:a},rough:{value:r},wallNeutralGi:{value:n},stencil01:{value:f},uBayAngle:{value:e},uBayY:{value:t},uCoveBright:{value:1}},vertexShader:`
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
          float flutePhase = vUv.x * ${Ma.toFixed(1)};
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
      `});return new Kt(v,b)},[a,r,n,f,o,e,t]);return p.useEffect(()=>{const v=l.material;v.uniforms.uBayAngle.value=e,v.uniforms.uBayY.value=t},[l,e,t]),At(()=>{const v=M.intactStudioAlpha>.02;if(u.current&&(u.current.visible=v),!v)return;const b=l.material;b.uniforms.uCoveBright.value=M.coveBrightness}),p.useEffect(()=>()=>{l.geometry.dispose(),l.material.dispose(),f.dispose()},[l,f]),c.jsxs("group",{ref:u,name:"fluted-concrete-wall",children:[c.jsx("primitive",{object:l}),c.jsxs("mesh",{"position-y":.045,children:[c.jsx("cylinderGeometry",{args:[Ho+.06,Ho+.06,.12,96,1,!0]}),c.jsx("meshBasicMaterial",{color:"#050507",side:Ea})]})]})}function zs(){const e=p.useRef(null),t=p.useRef(null),o=p.useRef(null),{size:a}=Ht(),r=a.width/Math.max(1,a.height)<.85,n=r?6.2:3.6,u=r?3.55:2.4,f=r?0:.2,l=r?0:-1.8,[v,b,g,h]=Do([Xe("/hall/hall_ceiling_gi.jpg"),Xe("/hall/hall_outer_ceiling_gi.jpg"),Xe("/hall/concrete_wall_007_Diffuse.jpg"),Xe("/hall/concrete_wall_007_Rough.jpg")]),m=p.useMemo(()=>{v.colorSpace=to,b.colorSpace=to,g.wrapS=g.wrapT=Ft,h.wrapS=h.wrapT=Ft;const y=new Fa(n,128);y.rotateX(Math.PI/2);const I=y.attributes.position,C=y.attributes.uv;for(let q=0;q<I.count;q++){const J=I.getX(q),T=I.getZ(q);C.setXY(q,.5+J/(2*n),.5+T/(2*n))}C.needsUpdate=!0;const i=new tt({side:Ko,uniforms:{ceilingGi:{value:v},plaster:{value:g},rough:{value:h}},vertexShader:`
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
      `}),P=[new Tt(n-.035,.03),new Tt(n-.01,0),new Tt(n+.045,0),new Tt(n+.06,.04),new Tt(n+.06,.34),new Tt(n-.035,.34)],z=new Zn(P,128),E=new qt({color:"#030305",roughness:.92,metalness:.04}),Z=new _r(n,.0165,24,240);Z.rotateX(Math.PI/2);const S=new tt({transparent:!0,depthWrite:!1,blending:It,uniforms:{uRingColor:{value:new je("#fff5e6")},uRingIntensity:{value:1}},vertexShader:`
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
      `}),Y=new Yn(n-.72,n+1.05,160);Y.rotateX(Math.PI/2);const N=new tt({transparent:!0,depthWrite:!1,blending:It,side:Ko,uniforms:{uRadius:{value:n},uRingColor:{value:new je("#fff5e6")},uRingIntensity:{value:1}},vertexShader:`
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
      `}),X=Ho+.2,O=new Fa(X,96);O.rotateX(Math.PI/2);const L=O.attributes.position,B=O.attributes.uv;for(let q=0;q<L.count;q++)B.setXY(q,.5+L.getX(q)/(2*X),.5+L.getZ(q)/(2*X));B.needsUpdate=!0;const U=new tt({side:Ko,uniforms:{outerCeilingGi:{value:b},plaster:{value:g}},vertexShader:`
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
      `});return{canopyGeo:y,canopyMat:i,fasciaGeo:z,fasciaMat:E,diffuserGeo:Z,diffuserMat:S,haloGeo:Y,haloMat:N,outerGeo:O,outerMat:U}},[n,v,b,g,h]);return p.useEffect(()=>()=>{m.canopyGeo.dispose(),m.canopyMat.dispose(),m.fasciaGeo.dispose(),m.fasciaMat.dispose(),m.diffuserGeo.dispose(),m.diffuserMat.dispose(),m.haloGeo.dispose(),m.haloMat.dispose(),m.outerGeo.dispose(),m.outerMat.dispose()},[m]),At(()=>{const y=M.intactStudioAlpha>.02;if(e.current&&(e.current.visible=y),!y)return;t.current&&(t.current.position.y=u),o.current&&(o.current.position.y=zr);const I=1+We.energy*.42;m.diffuserMat.uniforms.uRingColor.value.copy(M.ringColor).lerp(We.highlightColor,We.energy*.35),m.diffuserMat.uniforms.uRingIntensity.value=M.ringIntensity*I,m.haloMat.uniforms.uRingColor.value.copy(m.diffuserMat.uniforms.uRingColor.value),m.haloMat.uniforms.uRingIntensity.value=M.ringIntensity*I}),c.jsxs("group",{ref:e,name:"architectural-showroom-ceiling",children:[c.jsxs("group",{ref:t,position:[f,u,l],children:[c.jsx("mesh",{"position-y":.03,geometry:m.canopyGeo,material:m.canopyMat}),c.jsx("mesh",{geometry:m.fasciaGeo,material:m.fasciaMat}),c.jsx("mesh",{"position-y":-.004,geometry:m.diffuserGeo,material:m.diffuserMat}),c.jsx("mesh",{"position-y":-.012,geometry:m.haloGeo,material:m.haloMat})]}),c.jsx("mesh",{ref:o,position:[0,zr,0],geometry:m.outerGeo,material:m.outerMat})]})}function Gs({resolution:e,reduced:t}){const{size:o}=Ht(),a=o.width/Math.max(1,o.height)<.85,r=a?.86:1.145,n=a?2.66:1.84;return c.jsxs("group",{name:"APEX architectural gallery",children:[c.jsx(Us,{bay01Angle:r,bay01Y:n}),c.jsx(zs,{}),c.jsx(Hs,{resolution:e,reduced:t})]})}const Xs={target:[0,.58,-.02],azimuth:.84,polar:1.18,subjectSpan:4.9,desktopFill:.51,mobileFill:.78,desktopFov:33,mobileFov:38,desktopShiftX:-.155,desktopShiftY:.015,mobileShiftY:.255},Vs={keyIntensity:.84,keyPosition:[1.8,11.6,1.8],rimAccentIntensity:1.55,rimAccentPosition:[4.6,4.2,3.8],rimAccentColor:"#eef4ff",atmosphereIntensity:.045},Dr=[{id:"aerodynamics",index:"01",shortLabel:"DRS AERO",railLabel:"01 · DRS AERO",eyebrow:"SUBSYSTEM 01 · AERODYNAMICS",title:"ACTIVE SWAN-NECK DRS WING",subtitle:"HYDRAULIC DUAL-PLANE CFRP · 860 KG DOWNFORCE",description:"Top-mounted swan-neck pylons preserve undisturbed under-wing airflow. Hydraulically actuated upper element flattens via DRS on straights and locks at full attack under braking.",metrics:[{label:"PEAK DOWNFORCE",value:860,unit:"KG",decimals:0,sub:"AT 285 KM/H"},{label:"AERO BALANCE",value:33,unit:"%",decimals:0,sub:"FRONT BIAS"},{label:"DRS ACTUATION",value:.4,unit:"SEC",decimals:1,sub:"HYDRAULIC FLAP"}],hotspotBase:[0,1.31,-2.18],hotspotExplodeOffset:[0,.72,-.42],hotspotWindow:[.06,.44],supportsDrsDemo:!0,macroCamera:{target:[0,1.02,-1.78],azimuth:2.38,polar:1.18,subjectSpan:2.8,desktopFill:.52,mobileFill:.78,desktopFov:31,mobileFov:36,desktopShiftX:-.14,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.35,lighting:{keyIntensity:.78,keyPosition:[-1.4,11.2,-2.8],rimAccentIntensity:1.85,rimAccentPosition:[-2.8,4.4,-4.6],rimAccentColor:"#ecf3ff",atmosphereIntensity:.052}},{id:"weissach-body",index:"02",shortLabel:"WEISSACH",railLabel:"02 · WEISSACH",eyebrow:"SUBSYSTEM 02 · COMPOSITE SHELL",title:"WEISSACH CARBON BODYWORK",subtitle:"EXPOSED 2×2 CFRP HOOD, ROOF & DOORS · -22 KG",description:"Replacing the front luggage bay with a central motorsport radiator enables twin NACA carbon hood extractors, paired with exposed 2×2 weave CFRP roof and featherweight doors.",metrics:[{label:"CURB MASS",value:1450,unit:"KG",decimals:0,sub:"DIN UNLADEN"},{label:"WEISSACH SAVE",value:22,unit:"KG",decimals:0,sub:"CFRP PACKAGE"},{label:"CARBON PANELS",value:14,unit:"PCS",decimals:0,sub:"STRUCTURAL CFRP"}],hotspotBase:[0,1.29,-.35],hotspotExplodeOffset:[0,.92,-.02],hotspotWindow:[.04,.4],macroCamera:{target:[0,.94,.16],azimuth:.76,polar:.92,subjectSpan:4.2,desktopFill:.52,mobileFill:.8,desktopFov:32,mobileFov:36,desktopShiftX:-.15,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.65,lighting:{keyIntensity:.9,keyPosition:[1.6,12,1.6],rimAccentIntensity:1.55,rimAccentPosition:[3.6,5.4,2.6],rimAccentColor:"#f2f7ff",atmosphereIntensity:.048}},{id:"wheels-pccb",index:"03",shortLabel:"WHEELS & PCCB",railLabel:"03 · PCCB BRAKES",eyebrow:"SUBSYSTEM 03 · UNSPRUNG MASS",title:"FORGED MAGNESIUM & PCCB",subtitle:"CENTER-LOCK Y-SPOKE · 410MM CERAMIC ROTORS",description:"20/21-inch forged magnesium center-lock wheels cut 8 kg of rotational mass. Behind them sit 410 mm perforated carbon-ceramic discs and six-piston monobloc calipers.",metrics:[{label:"FRONT ROTOR",value:410,unit:"MM",decimals:0,sub:"CARBON CERAMIC"},{label:"CALIPER PISTONS",value:6,unit:"PISTONS",decimals:0,sub:"FIXED MONOBLOC"},{label:"MASS SAVED",value:8,unit:"KG",decimals:1,sub:"ROTATIONAL INERTIA"}],hotspotBase:[.92,.36,1.17],hotspotExplodeOffset:[.84,.04,0],hotspotWindow:[.22,.68],macroCamera:{target:[.88,.38,1.16],azimuth:1.14,polar:1.32,subjectSpan:1.95,desktopFill:.48,mobileFill:.76,desktopFov:28,mobileFov:33,desktopShiftX:-.15,desktopShiftY:.015,mobileShiftY:.25},explodedDistanceBoost:1.45,lighting:{keyIntensity:.86,keyPosition:[3.4,10.2,2.4],rimAccentIntensity:1.95,rimAccentPosition:[4.2,1.8,2.8],rimAccentColor:"#f5f8ff",atmosphereIntensity:.038}},{id:"powertrain",index:"04",shortLabel:"FLAT-SIX",railLabel:"04 · POWERTRAIN",eyebrow:"SUBSYSTEM 04 · POWERTRAIN",title:"4.0L NATURALLY ASPIRATED FLAT-SIX",subtitle:"INDIVIDUAL THROTTLE BODIES · 9,000 RPM · TITANIUM EXHAUST",description:"Motorsport-bred 4.0-liter naturally aspirated boxer engine with six individual throttle bodies, high-lift camshafts, short-ratio 7-speed PDK, and brushed titanium center exhaust.",metrics:[{label:"PEAK OUTPUT",value:525,unit:"PS",decimals:0,sub:"AT 8,500 RPM"},{label:"ENGINE REDLINE",value:9e3,unit:"RPM",decimals:0,sub:"NATURALLY ASPIRATED"},{label:"0–100 KM/H",value:3.2,unit:"SEC",decimals:1,sub:"7-SPEED PDK"}],hotspotBase:[0,.34,-2.28],hotspotExplodeOffset:[0,.02,-.78],hotspotWindow:[.46,.92],macroCamera:{target:[0,.38,-1.96],azimuth:2.74,polar:1.36,subjectSpan:2.6,desktopFill:.5,mobileFill:.78,desktopFov:30,mobileFov:35,desktopShiftX:-.14,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.25,lighting:{keyIntensity:.78,keyPosition:[.4,10.6,-3.2],rimAccentIntensity:1.9,rimAccentPosition:[1.8,1.9,-5.2],rimAccentColor:"#eef4ff",atmosphereIntensity:.05}},{id:"cockpit",index:"05",shortLabel:"COCKPIT",railLabel:"05 · COCKPIT",eyebrow:"SUBSYSTEM 05 · INTERIOR",title:"CFRP BUCKETS & TRACK COCKPIT",subtitle:"RACE-TEX FULL BUCKET SEATS · 4 ROTARY TRACK DIALS",description:"Full carbon-fiber bucket shells anchor the driver low inside the 992 cell. Four steering-wheel rotary dials allow live trackside adjustment of PASM damping, PTV+, traction, and DRS.",metrics:[{label:"ROTARY MODES",value:4,unit:"DIALS",decimals:0,sub:"PASM · PTV · TC · DRS"},{label:"LATERAL HOLD",value:2.1,unit:"G",decimals:1,sub:"CFRP BUCKET SHELL"},{label:"CARBON CAGE",value:6,unit:"KG",decimals:1,sub:"WEISSACH SPEC"}],hotspotBase:[.34,.92,-.16],hotspotExplodeOffset:[0,.42,-.04],hotspotWindow:[.42,.88],macroCamera:{target:[.16,.84,-.12],azimuth:1.18,polar:.98,subjectSpan:2.75,desktopFill:.52,mobileFill:.78,desktopFov:30,mobileFov:35,desktopShiftX:-.145,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.55,lighting:{keyIntensity:.92,keyPosition:[2.4,11.4,.4],rimAccentIntensity:1.65,rimAccentPosition:[3.8,3.8,.6],rimAccentColor:"#f5f8ff",atmosphereIntensity:.04}},{id:"chassis-optics",index:"06",shortLabel:"CHASSIS",railLabel:"06 · CHASSIS",eyebrow:"SUBSYSTEM 06 · ARCHITECTURE",title:"992 WIDEBODY & DOUBLE-WISHBONE",subtitle:"TEARDROP FRONT AXLE · AERO UNDERBODY · PDLS+ OPTICS",description:"Aluminum-steel composite widebody paired with a motorsport teardrop double-wishbone front suspension that generates 40 kg of pure axle downforce behind quad-point PDLS+ optics.",metrics:[{label:"WIDEBODY WIDTH",value:1900,unit:"MM",decimals:0,sub:"+29MM FRONT TRACK"},{label:"WISHBONE AERO",value:40,unit:"KG",decimals:0,sub:"TEARDROP LINKS"},{label:"RIGIDITY",value:38.5,unit:"KNM",decimals:1,sub:"992 MONOCOQUE"}],hotspotBase:[.68,.68,1.62],hotspotExplodeOffset:[0,.26,.34],hotspotWindow:[.44,.88],macroCamera:{target:[.06,.52,.88],azimuth:.52,polar:1.32,subjectSpan:3.4,desktopFill:.52,mobileFill:.78,desktopFov:31,mobileFov:35,desktopShiftX:-.14,desktopShiftY:.02,mobileShiftY:.25},explodedDistanceBoost:1.4,lighting:{keyIntensity:.82,keyPosition:[1,11,3.2],rimAccentIntensity:1.6,rimAccentPosition:[2.8,2.5,5],rimAccentColor:"#f2f6ff",atmosphereIntensity:.048}}],_n=Dr.reduce((e,t)=>(e[t.id]=t,e),{});function fr(e,t,o){if(o<=t)return e>=o?1:0;const a=Math.max(0,Math.min(1,(e-t)/(o-t)));return a*a*a*(a*(a*6-15)+10)}const Wt=[{id:"front",actNumber:"01",shortLabel:"FRONT",railLabel:"ACT 01 · FRONT",slate:"ACT 01 · 65MM LOW DOLLY SWEEP",title:"Front aero",narrative:"Air enters the central radiator through the nose and escapes through two openings in the bonnet.",telemetry:[{label:"FRONT AERO",value:"ACTIVE DIFFUSER"},{label:"HOOD DUCTS",value:"2× CARBON NACA"},{label:"OPTICS",value:"PDLS+ MATRIX"}],duration:3.2,entryDuration:1.55,start:{target:[.02,.46,1.05],azimuth:.56,polar:1.43,subjectSpan:3.15,desktopFill:.52,mobileFill:.78,desktopFov:31,mobileFov:35,desktopShiftX:-.12,desktopShiftY:.025,mobileShiftY:.27},end:{target:[0,.48,1.12],azimuth:.18,polar:1.38,subjectSpan:2.75,desktopFill:.53,mobileFill:.79,desktopFov:29,mobileFov:34,desktopShiftX:-.095,desktopShiftY:.025,mobileShiftY:.27},lighting:{keyIntensity:.78,keyPosition:[.8,10.8,3.2],rimAccentIntensity:1.55,rimAccentPosition:[2.4,2.4,5.2],rimAccentColor:"#f2f6ff",atmosphereIntensity:.05}},{id:"silhouette",actNumber:"02",shortLabel:"SILHOUETTE",railLabel:"ACT 02 · PROFILE",slate:"ACT 02 · 85MM LATERAL TRACKING",title:"In profile",narrative:"Louvers above the wheels release pressure from the front arches. Side blades guide air along the doors.",telemetry:[{label:"LENGTH",value:"4,572 MM"},{label:"WIDTH",value:"1,900 MM"},{label:"CURB MASS",value:"1,450 KG"}],duration:3.5,entryDuration:1.65,start:{target:[0,.54,.04],azimuth:1.36,polar:1.46,subjectSpan:4.72,desktopFill:.53,mobileFill:.8,desktopFov:29,mobileFov:36,desktopShiftX:-.155,desktopShiftY:.03,mobileShiftY:.275},end:{target:[0,.54,-.12],azimuth:1.72,polar:1.44,subjectSpan:4.62,desktopFill:.54,mobileFill:.81,desktopFov:28,mobileFov:36,desktopShiftX:-.15,desktopShiftY:.03,mobileShiftY:.275},lighting:{keyIntensity:.74,keyPosition:[2.6,11.2,.2],rimAccentIntensity:1.3,rimAccentPosition:[5.6,2.7,.2],rimAccentColor:"#e8effa",atmosphereIntensity:.045}},{id:"rear",actNumber:"03",shortLabel:"REAR",railLabel:"ACT 03 · REAR",slate:"ACT 03 · 58MM REAR ORBIT",title:"Rear diffuser",narrative:"A full-width light strip runs above the twin exhaust outlets and the fins of the rear diffuser.",telemetry:[{label:"POWERTRAIN",value:"4.0L FLAT-SIX"},{label:"REDLINE",value:"9,000 RPM"},{label:"EXHAUST",value:"TITANIUM DUAL"}],duration:3.4,entryDuration:1.75,start:{target:[0,.56,-.45],azimuth:2.34,polar:1.4,subjectSpan:4.05,desktopFill:.54,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.11,desktopShiftY:.025,mobileShiftY:.27},end:{target:[0,.58,-.52],azimuth:2.76,polar:1.35,subjectSpan:3.78,desktopFill:.55,mobileFill:.79,desktopFov:31,mobileFov:35,desktopShiftX:-.105,desktopShiftY:.025,mobileShiftY:.27},lighting:{keyIntensity:.7,keyPosition:[-1.2,11.2,-2.4],rimAccentIntensity:1.75,rimAccentPosition:[-3.2,3.4,-4.8],rimAccentColor:"#e8effc",atmosphereIntensity:.055}},{id:"aerodynamics",actNumber:"04",shortLabel:"AERO & DRS",railLabel:"ACT 04 · DRS",slate:"ACT 04 · ACTIVE AERO CRANE",title:"Active wing",narrative:"Open the upper flap to reduce drag. Close it to bring back the downforce.",telemetry:[{label:"PEAK LOAD",value:"860 KG @ 285"},{label:"REAR WING",value:"SWAN-NECK DRS"},{label:"BALANCE",value:"29% / 71% F·R"}],duration:4.1,entryDuration:1.6,supportsDrsDemo:!0,start:{target:[0,.94,-1.28],azimuth:2.24,polar:1.24,subjectSpan:3.15,desktopFill:.465,mobileFill:.76,desktopFov:31,mobileFov:35,desktopShiftX:-.195,desktopShiftY:.02,mobileShiftY:.265},end:{target:[0,.98,-1.36],azimuth:2.68,polar:1.08,subjectSpan:2.95,desktopFill:.48,mobileFill:.78,desktopFov:29,mobileFov:34,desktopShiftX:-.185,desktopShiftY:.02,mobileShiftY:.265},lighting:{keyIntensity:.78,keyPosition:[-.8,11.6,-2.6],rimAccentIntensity:2.1,rimAccentPosition:[-2.4,4.4,-4.6],rimAccentColor:"#eef4ff",atmosphereIntensity:.06}},{id:"wheels",actNumber:"05",shortLabel:"WHEELS",railLabel:"ACT 05 · WHEELS",slate:"ACT 05 · 100MM MACRO TRACK",title:"Centre lock",narrative:"A single centre nut secures each forged wheel. Behind the spokes, six pistons grip the front ceramic disc.",telemetry:[{label:"WHEELS",value:'20" / 21" FORGED'},{label:"FRONT ROTOR",value:"410 MM PCCB"},{label:"CALIPERS",value:"6-PISTON MONO"}],duration:3.6,entryDuration:1.7,start:{target:[.78,.37,1.15],azimuth:1.44,polar:1.45,subjectSpan:1.54,desktopFill:.46,mobileFill:.75,desktopFov:26,mobileFov:30,desktopShiftX:-.18,desktopShiftY:.015,mobileShiftY:.265},end:{target:[.78,.38,1.12],azimuth:1.72,polar:1.39,subjectSpan:1.42,desktopFill:.47,mobileFill:.76,desktopFov:25,mobileFov:29,desktopShiftX:-.185,desktopShiftY:.015,mobileShiftY:.265},lighting:{keyIntensity:.82,keyPosition:[3.2,9.6,2.2],rimAccentIntensity:1.9,rimAccentPosition:[3.6,1.55,2.3],rimAccentColor:"#f5f8ff",atmosphereIntensity:.036}},{id:"bodywork",actNumber:"06",shortLabel:"BODYWORK",railLabel:"ACT 06 · WEISSACH",slate:"ACT 06 · 55MM OVERHEAD CRANE",title:"Weissach",narrative:"Follow the exposed carbon weave from the bonnet to the roof and mirror caps.",telemetry:[{label:"PACKAGE",value:"WEISSACH CFRP"},{label:"ROOF & HOOD",value:"EXPOSED 2×2"},{label:"WEIGHT SAVED",value:"−15 KG CHASSIS"}],duration:3.9,entryDuration:1.7,start:{target:[0,.5,-.1],azimuth:1.14,polar:.78,subjectSpan:4.55,desktopFill:.54,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.115,desktopShiftY:.015,mobileShiftY:.27},end:{target:[0,.52,.02],azimuth:.72,polar:1.04,subjectSpan:4.42,desktopFill:.53,mobileFill:.78,desktopFov:32,mobileFov:36,desktopShiftX:-.14,desktopShiftY:.02,mobileShiftY:.27},lighting:{keyIntensity:.86,keyPosition:[1.6,11.8,1.2],rimAccentIntensity:1.45,rimAccentPosition:[3.4,5.2,2.2],rimAccentColor:"#f0f5ff",atmosphereIntensity:.048}}];function Qa(e,t,o){const a=Math.max(.35,t/Math.max(1,o)),r=t<=900,n=t>900&&t<=1200,u=r?e.mobileFov:e.desktopFov,f=Math.tan(V.degToRad(u*.5)),l=r?e.mobileFill:n?e.desktopFill*.95:e.desktopFill,b=e.subjectSpan*.5/l/(f*a),g=e.subjectSpan<2?1.9:3.2,h=r?17.8:12.6,m=V.clamp(b,g,h),y=r?0:t*(n?e.desktopShiftX*.92:e.desktopShiftX),I=o*(r?e.mobileShiftY:e.desktopShiftY);return{target:new Pe(...e.target),azimuth:e.azimuth,polar:e.polar,distance:m,fov:u,shiftX:y,shiftY:I,minDistance:Math.max(1.8,m*.58),maxDistance:Math.max(m*1.42,10.5)}}const Zs=[[.73,1.37,0,.56,.04,8.7,34,.168],[.06,1.49,0,.49,1.28,4.65,28,.157],[.85,1.3,.25,.55,.69,6.84,38,.165],[1.57,1.47,0,.56,0,8.35,26,.16],[2.24,1.23,0,.64,-.18,8.52,34,.16],[3.08,1.48,0,.59,-.78,5.32,31,.16],[2.78,1.18,0,.94,-1.28,5.4,34,.174],[2.26,.98,.06,1.12,-1.68,5.25,29,.205],[1.77,1.25,.46,.69,.05,7.75,42,.17],[1.06,1.48,.86,.37,1.17,3.22,26,.192],[1.12,1.13,.56,.62,1.02,5.1,38,.18],[.55,.39,0,.57,0,8.85,36,.16],[.84,1.18,0,.58,-.02,9.61,33,.155]];function Ys(e,t){const o=e<=900,a=e/Math.max(t,1),r=Tr(Jo.hero,e,t,!0),n=Zs.map(([f,l,v,b,g,h,m,y],I)=>{const C=o?m+5:m,i=o?h*(I===11?.83:.68):h,P=Math.max(i/a,I===11?6.55:I===7?3.5:0),z=Math.max(I===9?1.92:3.15,P/(2*Math.tan(V.degToRad(C/2))));return[f,l,v,b,g,z,C,o?0:-e*y,t*(o?.255:.014)]});n[0]=[r.azimuth,r.polar,r.target.x,r.target.y,r.target.z,r.distance,r.fov,r.shiftX,r.shiftY];const u=n.map((f,l)=>f.map((v,b)=>{const g=v-(n[l-1]?.[b]??v),h=(n[l+1]?.[b]??v)-v;return g*h>0?2*g*h/(g+h):0}));return f=>{const l=V.clamp(f*2,0,n.length-1),v=Math.min(n.length-2,Math.floor(l)),b=l-v,g=b*b*(3-2*b),h=m=>V.lerp(n[v][m],n[v+1][m],g)+b*(1-b)*((1-b)*u[v][m]-b*u[v+1][m]);return{azimuth:h(0),polar:h(1),targetX:h(2),targetY:h(3),targetZ:h(4),distance:h(5),fov:h(6),shiftX:h(7),shiftY:h(8)}}}function qs({cover:e,activeShot:t,orbitMode:o,vehicleReady:a,pointerRef:r,reducedMotion:n,resetSignal:u,reveal:f,engineering:l,onOrbitStateChange:v,onAutoOrbitPause:b}){const{camera:g,size:h,scene:m}=Ht(),y=p.useRef(null),I=p.useRef(!1),C=p.useRef(!1),i=p.useRef(!1),P=p.useRef(0),z=p.useRef(!1),E=p.useRef(f.active),Z=p.useRef(l.active),S=p.useRef({azimuth:.74,polar:1.38,distance:7.4,targetX:0,targetY:.56,targetZ:.04,fov:34,shiftX:0,shiftY:0}),Y=p.useRef(null),N=p.useRef({az:0,pol:0,dolly:0}),X=p.useRef(new Pe),O=p.useRef(new Pe),L=p.useRef(new Pe),B=p.useRef(new Pe),U=p.useRef(new Pe),q=p.useRef(new je("#070709")),J=p.useRef(new je("#070f1c")),T=p.useRef(new je("#060608")),_=p.useRef(new je("#040914")),[x,w]=p.useState({min:1.85,max:24}),k=()=>{const G=M.activeCalloutId,H=M.activeCalloutOpacity;if(!G||H<=.02){Xt.activeId=null,Xt.opacity=0;return}const re=Ur.find(ae=>ae.id===G);if(!re){Xt.activeId=null,Xt.opacity=0;return}g.updateMatrixWorld();const F=U.current.set(re.anchor3D[0],re.anchor3D[1],re.anchor3D[2]).applyMatrix4(Yt.matrixWorld);F.project(g),Xt.activeId=G,Xt.opacity=H,Xt.screenX=(F.x+1)*.5,Xt.screenY=(1-F.y)*.5,Xt.inFront=F.z>=-1&&F.z<=1},A=(G,H,re,F,ae,ve)=>{const te=g;if(!te.isPerspectiveCamera)return;const ue=V.clamp(G.polar+re,.34,Math.PI/2-.032),de=Math.max(1.8,G.distance+F),Ie=(V.lerp(9.8,28,M.studioBreakup)-Math.hypot(G.targetX,G.targetZ))/Math.sin(ue),we=(V.lerp(7.4,24,M.studioBreakup)-G.targetY)/Math.cos(ue),Te=Math.min(de,Ie,we),ne=V.radToDeg(2*Math.atan(Math.tan(V.degToRad(G.fov/2))*de/Te));X.current.set(G.targetX,G.targetY,G.targetZ),Za(X.current,Te,ue,G.azimuth+H,O.current),g.position.copy(O.current),Math.abs(te.fov-ne)>.005&&(te.fov=ne),Math.abs(te.near-.15)>.002&&(te.near=.15),te.setViewOffset(ae,ve,G.shiftX,G.shiftY,ae,ve),te.updateProjectionMatrix(),y.current?(y.current.minDistance=Math.min(y.current.minDistance,Te),y.current.target.copy(X.current),y.current.update()):g.lookAt(X.current),G.roll&&Math.abs(G.roll)>2e-4&&(g.rotateZ(G.roll),g.updateMatrixWorld());const Ce=M.trackReveal,ge=Math.max(Ce,M.studioBreakup);m.fog instanceof Na&&(m.fog.color.copy(q.current).lerp(J.current,Ce),m.fog.near=V.lerp(Te+2.6,26,ge),m.fog.far=V.lerp(Te+21,140,ge)),m.background instanceof je&&m.background.copy(T.current).lerp(_.current,Ce),k()},W=()=>{const G=y.current,H=G?G.target:X.current.set(0,.56,.04),re=g.position.clone().sub(H),F=new Kn().setFromVector3(re),ae=g;S.current.azimuth=F.theta,S.current.polar=F.phi,S.current.distance=F.radius,S.current.targetX=H.x,S.current.targetY=H.y,S.current.targetZ=H.z,ae.isPerspectiveCamera&&(S.current.fov=ae.fov)},ee=p.useMemo(()=>Ys(h.width,h.height),[h.width,h.height]),$=(G,H)=>({rig:ee(G+H),minDistance:1.8,maxDistance:Math.max(28,14*h.height/h.width)}),se=(G,H,re,F)=>{const ae=V.clamp(H,0,1),ve=re<=900;if(!G){const Ie=Qa(Xs,re,F),we=ae*(ve?Math.max(3.2,Ie.distance*.42):2.65);return{rig:{azimuth:Ie.azimuth+(n?0:ae*.47),polar:Ie.polar-(n?0:.36*Math.sin(ae*Math.PI)+ae*.27),distance:Ie.distance+we,targetX:Ie.target.x,targetY:Ie.target.y+ae*.28,targetZ:Ie.target.z-ae*.04,fov:Ie.fov,shiftX:Ie.shiftX,shiftY:Ie.shiftY+(ve?0:F*.024*ae)},minDistance:Math.max(2.6,Ie.minDistance*.72),maxDistance:Math.max(Ie.maxDistance+4.5,18)}}const te=_n[G],ue=Qa(te.macroCamera,re,F),de=fr(ae,te.hotspotWindow[0],te.hotspotWindow[1]),Oe=de*te.explodedDistanceBoost*(ve?1.3:1);return{rig:{azimuth:ue.azimuth,polar:ue.polar,distance:ue.distance+Oe,targetX:ue.target.x+te.hotspotExplodeOffset[0]*de*.65,targetY:ue.target.y+te.hotspotExplodeOffset[1]*de*.75,targetZ:ue.target.z+te.hotspotExplodeOffset[2]*de*.75,fov:ue.fov,shiftX:ue.shiftX,shiftY:ue.shiftY},minDistance:Math.max(1.8,ue.minDistance*.75),maxDistance:Math.max(ue.maxDistance+4,15)}},K=(G,H,re,F,ae="power3.inOut")=>{if(w({min:H,max:re}),y.current&&(y.current.minDistance=H,y.current.maxDistance=re),Y.current?.kill(),n||F<=0){S.current={...G},N.current={az:0,pol:0,dolly:0},i.current=!1,C.current=!1,v?.(!1),A(S.current,0,0,0,h.width,h.height);return}W();const ve={...S.current},te=Ts(ve.azimuth,G.azimuth),ue=ve.azimuth+te,de=Math.min(1.15,Math.abs(te)*.42);i.current=!0,C.current=!1,v?.(!1);const Oe={t:0};Y.current=ar.to(Oe,{t:1,duration:F,ease:ae,onUpdate:()=>{const Ie=Oe.t,we=Math.sin(Ie*Math.PI)*de;S.current.azimuth=V.lerp(ve.azimuth,ue,Ie),S.current.polar=V.lerp(ve.polar,G.polar,Ie),S.current.distance=V.lerp(ve.distance,G.distance,Ie)+we,S.current.targetX=V.lerp(ve.targetX,G.targetX,Ie),S.current.targetY=V.lerp(ve.targetY,G.targetY,Ie),S.current.targetZ=V.lerp(ve.targetZ,G.targetZ,Ie),S.current.fov=V.lerp(ve.fov,G.fov,Ie),S.current.shiftX=V.lerp(ve.shiftX,G.shiftX,Ie),S.current.shiftY=V.lerp(ve.shiftY,G.shiftY,Ie),N.current.az*=.9,N.current.pol*=.9,N.current.dolly*=.9,A(S.current,N.current.az,N.current.pol,N.current.dolly,h.width,h.height)},onComplete:()=>{S.current={...G},i.current=!1,A(S.current,0,0,0,h.width,h.height)}})},ce=(G,H,re="power3.inOut")=>{const F=Jo[G],ae=Tr(F,h.width,h.height,e);K({azimuth:ae.azimuth,polar:ae.polar,distance:ae.distance,targetX:ae.target.x,targetY:ae.target.y,targetZ:ae.target.z,fov:ae.fov,shiftX:ae.shiftX,shiftY:ae.shiftY},ae.minDistance,ae.maxDistance,H??F.duration,re)};p.useEffect(()=>{if(!a||z.current)return;if(z.current=!0,l.active){const{rig:F,minDistance:ae,maxDistance:ve}=se(l.selectedSubsystem,l.explodeProgressRef.current,h.width,h.height);K(F,ae,ve,n?0:1.35);return}if(f.active){const F=Wt[f.actIndex]??Wt[0],{rig:ae,minDistance:ve,maxDistance:te}=$(f.actIndex,f.actProgressRef.current);K(ae,ve,te,n?0:F.entryDuration);return}const G=Jo[t],H=Tr(G,h.width,h.height,e);if(w({min:H.minDistance,max:H.maxDistance}),y.current&&(y.current.minDistance=H.minDistance,y.current.maxDistance=H.maxDistance),n){ce(t,0);return}const re={azimuth:H.azimuth-.58,polar:1.48,distance:H.distance*.8,targetX:H.target.x,targetY:H.target.y+.06,targetZ:H.target.z+.7,fov:H.fov+3.5,shiftX:H.shiftX,shiftY:H.shiftY};S.current={...re},A(re,0,0,0,h.width,h.height),ce(t,2.35,"power3.out")},[a]),p.useEffect(()=>{!z.current||f.active||l.active||ce(t)},[t,e]),p.useEffect(()=>{z.current&&(f.active?(Y.current?.kill(),i.current=!1,C.current=!1,v?.(!1),w({min:1.8,max:Math.max(28,14*h.height/h.width)})):E.current&&!l.active&&ce(t,1.05,"power2.inOut"),E.current=f.active)},[f.active]),p.useEffect(()=>{if(z.current){if(l.active){const{rig:G,minDistance:H,maxDistance:re}=se(l.selectedSubsystem,l.explodeProgressRef.current,h.width,h.height),F=!Z.current;K(G,H,re,F?.42:1.2,F?"power2.out":"power3.inOut")}else Z.current&&!f.active&&ce(t,1.45,"power3.inOut");Z.current=l.active}},[l.active,l.selectedSubsystem]),p.useEffect(()=>{if(!e&&!f.active&&!l.active)return;const G=()=>{I.current||(C.current&&v?.(!1),C.current=!1,Y.current?.kill(),i.current=!1)};return window.addEventListener("scroll",G,{passive:!0}),()=>window.removeEventListener("scroll",G)},[e,l.active,f.active,v]),p.useEffect(()=>{if(!f.active||!f.isPlaying||!C.current)return;const{rig:G,minDistance:H,maxDistance:re}=$(f.actIndex,f.actProgressRef.current);K(G,H,re,.95,"power2.inOut")},[f.isPlaying]),p.useEffect(()=>{if(u!==0)if(l.active){const{rig:G,minDistance:H,maxDistance:re}=se(l.selectedSubsystem,l.explodeProgressRef.current,h.width,h.height);K(G,H,re,1,"power3.inOut")}else if(f.active){const{rig:G,minDistance:H,maxDistance:re}=$(f.actIndex,f.actProgressRef.current);K(G,H,re,1,"power3.inOut")}else ce(t,1.15,"power3.inOut")},[u]);const fe=p.useRef(h);return p.useEffect(()=>{if((fe.current.width!==h.width||fe.current.height!==h.height)&&(fe.current=h,Y.current?.kill(),i.current=!1,C.current=!1,v?.(!1)),l.active){const{rig:G,minDistance:H,maxDistance:re}=se(l.selectedSubsystem,l.explodeProgressRef.current,h.width,h.height);w({min:H,max:re}),y.current&&(y.current.minDistance=H,y.current.maxDistance=re),!i.current&&!C.current&&(S.current=G,A(S.current,N.current.az,N.current.pol,N.current.dolly,h.width,h.height))}else if(f.active){const{rig:G,minDistance:H,maxDistance:re}=$(f.actIndex,f.actProgressRef.current);w({min:H,max:re}),y.current&&(y.current.minDistance=H,y.current.maxDistance=re),!i.current&&!C.current&&(S.current=G,A(S.current,N.current.az,N.current.pol,N.current.dolly,h.width,h.height))}else{const G=Jo[t],H=Tr(G,h.width,h.height,e);w({min:H.minDistance,max:H.maxDistance}),y.current&&(y.current.minDistance=H.minDistance,y.current.maxDistance=H.maxDistance),!i.current&&!C.current&&(S.current={azimuth:o?S.current.azimuth:H.azimuth,polar:H.polar,distance:H.distance,targetX:H.target.x,targetY:H.target.y,targetZ:H.target.z,fov:H.fov,shiftX:H.shiftX,shiftY:H.shiftY},A(S.current,N.current.az,N.current.pol,N.current.dolly,h.width,h.height))}return()=>{const G=g;G.isPerspectiveCamera&&(G.clearViewOffset(),G.updateProjectionMatrix())}},[h.width,h.height]),p.useEffect(()=>()=>{Y.current?.kill()},[]),At((G,H)=>{if(e&&!o&&!I.current&&!C.current){Y.current?.kill(),Y.current=null,i.current=!1;const we=Ao.current,Te=h.width/h.height,ne=Te<.85,{smoothstep:Ce,lerp:ge}=V;a&&(P.current+=Math.min(.4,H));const Le=n?0:P.current,ye=n||M.qaScrollActive?0:1-Ce(Le,0,2.1),Je=M.qaScrollActive?0:(1-Ce(we,0,.05))*Math.sin(Le*.2),Fe=S.current,vt=ne?50:30,Ut=Math.max(ne?4.95:5.92,Te*3.28)/(2*Te*Math.tan(V.degToRad(vt/2)));if(n||we<=.001||we>=.994){const Ye=n?0:1,pt=n?0:We.energy;Fe.azimuth=.615+.032*Je-ye*.14,Fe.polar=1.476+ye*.025,Fe.distance=Ut*(1+ye*.11+.015*Je-pt*.016),Fe.targetX=0,Fe.targetY=.57+ut.offsetY*Ye,Fe.targetZ=.02,Fe.fov=vt+ut.fovKick*Ye+pt*1.15,Fe.shiftX=0,Fe.shiftY=-h.height*(ne?.015:.012),Fe.roll=0}else{const Ye=ne?.84:1,pt=ne?7:0,it=ne?.095:0,ct=[[0,.615,1.476,1,0,.57,.02,0,0,ne?-.015:-.012,0],[.095,.34,1.522,.77*Ye,.02,.52,.45,12.5+pt,0,ne?.04:-.01,-.074],[.155,-.26,1.05,1.06*Ye,.04,.54,.28,14.5+pt,0,it*.6,.068],[.23,.38,1.385,.7*Ye,.06,.56,1.15,6.2+pt,ne?0:-.108,ne?it:.032,.052],[.34,.54,1.495,.74*Ye,.34,.44,.76,8+pt,ne?0:.128,ne?it:-.012,-.058],[.45,2.3,1.285,.81*Ye,.06,.76,-1.02,9.6+pt,ne?0:-.125,ne?it:.088,.065],[.56,2.66,1.462,.78*Ye,.06,.52,-1.04,11.4+pt,ne?0:-.172,ne?it:.022,-.048],[.64,1.92,1.38,.58*Ye,.16,.74,-.22,12+pt,0,0,-.02],[.934,.79,1.448,.83*Ye,0,.56,.08,9.2+pt,0,-.012,-.026],[.96,.635,1.472,.97,0,.57,.03,1.8,0,ne?-.015:-.012,0],[.988,.615,1.476,1,0,.57,.02,0,0,ne?-.015:-.012,0],[1,.615,1.476,1,0,.57,.02,0,0,ne?-.015:-.012,0]],St=(Ve,rt)=>{let $e=0;for(;$e<Ve.length-2&&rt>Ve[$e+1][0];)$e++;const ht=Ve[Math.max(0,$e-1)],yt=Ve[$e],mt=Ve[$e+1],Ct=Ve[Math.min(Ve.length-1,$e+2)],Et=Math.max(1e-4,mt[0]-yt[0]),Pt=V.clamp((rt-yt[0])/Et,0,1),zt=Pt*Pt,oo=zt*Pt;return _t=>{const fo=ht[_t],po=yt[_t],xo=mt[_t],Lt=Ct[_t],Gt=.5*(xo-fo),s=.5*(Lt-po);return(2*oo-3*zt+1)*po+(oo-2*zt+Pt)*Gt+(-2*oo+3*zt)*xo+(oo-zt)*s}},Dt=St(ct,we),ke=Math.max(1-Ce(we,.02,.14),Ce(we,.946,.956)),_e=Ce(we,.618,.668)*(1-Ce(we,.888,.926)),De=M.qaScrollActive?0:(M.trackSpeed*(.38+.72*Math.min(1,M.speed))+M.exhaustFlame*.45)*(1-_e*.82),Ue=De*Math.sin(Le*26)*.0052,He=De*Math.cos(Le*19.5)*.002,Ge=De*Math.sin(Le*23)*.0042,Se=Yt.position.x*.82,Ke=Yt.position.z*.74;if(Fe.azimuth=Dt(1)+.032*Je-ye*.14+He,Fe.polar=Dt(2)+ye*.025,Fe.distance=Math.max(2.05,Ut*Dt(3)*(1+ye*.11)),Fe.targetX=Dt(4)+Se,Fe.targetY=Dt(5)+ut.offsetY*ke+Ue,Fe.targetZ=Dt(6)+Ke,Fe.fov=vt+Dt(7)+M.fovKick+ut.fovKick*ke,Fe.shiftX=Dt(8)*h.width*(1-_e),Fe.shiftY=Dt(9)*h.height*(1-_e),Fe.roll=Dt(10)+Ge,_e>.002){const Ve=g,rt=1-Math.exp(-H*3.6),$e=N.current;$e.az=ge($e.az,-r.current.x*.042,rt),$e.pol=ge($e.pol,-r.current.y*.022,rt);const ht=V.clamp(Fe.polar+$e.pol,.34,Math.PI/2-.032),yt=Math.max(1.8,Fe.distance),Ct=(V.lerp(9.8,28,M.studioBreakup)-Math.hypot(Fe.targetX,Fe.targetZ))/Math.sin(ht),Et=(V.lerp(7.4,24,M.studioBreakup)-Fe.targetY)/Math.cos(ht),Pt=Math.min(yt,Ct,Et),zt=V.radToDeg(2*Math.atan(Math.tan(V.degToRad(Fe.fov/2))*yt/Pt));X.current.set(Fe.targetX,Fe.targetY,Fe.targetZ),Za(X.current,Pt,ht,Fe.azimuth+$e.az,O.current);const _t=St([[.618,1.42,1.09,-.48,.16,.8,.3,ne?54:44,-.02],[.662,.56,1.03,-.34,.22,.8,.4,ne?58:48,0],[.708,.31,.96,ne?-.42:-.35,.2,.79,.48,ne?66:52,0],[.748,-.08,.965,-.3,.14,.76,.38,ne?60:50,.015],[.785,-.41,.97,ne?-.28:-.24,.05,.735,.32,ne?58:48,.018],[.824,-.44,.985,.06,.18,.73,-.18,ne?60:50,0],[.86,ne?-.42:-.46,.99,ne?.28:.24,.22,.71,-.28,ne?62:52,-.014],[.904,.74,1.09,.18,.02,.68,-.04,ne?52:44,0],[.932,2.5,1.18,2.55,0,.6,.04,ne?50:38,0]],we),fo=M.qaScrollActive?0:Math.sin(Le*22)*.0014*M.trackSpeed;L.current.set(_t(1),_t(2)+fo,_t(3)).applyMatrix4(Yt.matrixWorld),B.current.set(_t(4)-r.current.x*.06,_t(5)+r.current.y*.04,_t(6)).applyMatrix4(Yt.matrixWorld),O.current.lerp(L.current,_e),X.current.lerp(B.current,_e);const po=ge(zt,_t(7),_e),xo=ge(Fe.roll??0,_t(8),_e);g.position.copy(O.current),Ve.isPerspectiveCamera&&(Ve.fov=po,Ve.near=ge(.15,.035,_e),Ve.setViewOffset(h.width,h.height,Fe.shiftX,Fe.shiftY,h.width,h.height),Ve.updateProjectionMatrix()),y.current?(y.current.minDistance=.2,y.current.target.copy(X.current),y.current.update()):g.lookAt(X.current),Math.abs(xo)>2e-4&&(g.rotateZ(xo),g.updateMatrixWorld());const Lt=M.trackReveal;m.fog instanceof Na&&(m.fog.color.copy(q.current).lerp(J.current,Lt),m.fog.near=ge(14,26,Lt),m.fog.far=ge(34,140,Lt)),m.background instanceof je&&m.background.copy(T.current).lerp(_.current,Lt),k();return}}const dt=n?0:Math.max(1-Ce(we,.02,.14),Ce(we,.946,.956)),Qe=n?1:1-Math.exp(-H*3.6),st=N.current;st.az=ge(st.az,n?0:-r.current.x*.042,Qe),st.pol=ge(st.pol,n?0:-r.current.y*.022,Qe),y.current&&(y.current.minDistance=1.8,y.current.maxDistance=32),A(Fe,st.az+ut.roll*dt,st.pol+ut.pitch*dt,0,h.width,h.height);return}if(i.current||I.current)return;const re=Math.min(H,.05),F=G.clock.elapsedTime;if(l.active){if(C.current)return;const{rig:we}=se(l.selectedSubsystem,l.explodeProgressRef.current,h.width,h.height),Te=1-Math.exp(-re*4.8);if(S.current.azimuth=V.lerp(S.current.azimuth,we.azimuth,Te),S.current.polar=V.lerp(S.current.polar,we.polar,Te),S.current.distance=V.lerp(S.current.distance,we.distance,Te),S.current.targetX=V.lerp(S.current.targetX,we.targetX,Te),S.current.targetY=V.lerp(S.current.targetY,we.targetY,Te),S.current.targetZ=V.lerp(S.current.targetZ,we.targetZ,Te),S.current.fov=V.lerp(S.current.fov,we.fov,Te),S.current.shiftX=V.lerp(S.current.shiftX,we.shiftX,Te),S.current.shiftY=V.lerp(S.current.shiftY,we.shiftY,Te),!n){const ne=1-Math.exp(-re*2.8),Ce=l.selectedSubsystem!==null,ge=-r.current.x*(Ce?.04:.065),Le=-r.current.y*(Ce?.018:.028),ye=Math.sin(F*.25)*(Ce?.02:.045);N.current.az+=(ge-N.current.az)*ne,N.current.pol+=(Le-N.current.pol)*ne,N.current.dolly+=(ye-N.current.dolly)*ne}A(S.current,N.current.az,N.current.pol,N.current.dolly,h.width,h.height);return}if(f.active){if(C.current)return;const{rig:we}=$(f.actIndex,f.actProgressRef.current),Te=n?1:1-Math.exp(-re*9.4);if(S.current.azimuth=V.lerp(S.current.azimuth,we.azimuth,Te),S.current.polar=V.lerp(S.current.polar,we.polar,Te),S.current.distance=V.lerp(S.current.distance,we.distance,Te),S.current.targetX=V.lerp(S.current.targetX,we.targetX,Te),S.current.targetY=V.lerp(S.current.targetY,we.targetY,Te),S.current.targetZ=V.lerp(S.current.targetZ,we.targetZ,Te),S.current.fov=V.lerp(S.current.fov,we.fov,Te),S.current.shiftX=V.lerp(S.current.shiftX,we.shiftX,Te),S.current.shiftY=V.lerp(S.current.shiftY,we.shiftY,Te),!n){const ne=1-Math.exp(-re*2.8),Ce=-r.current.x*.045,ge=-r.current.y*.02;N.current.az+=(Ce-N.current.az)*ne,N.current.pol+=(ge-N.current.pol)*ne,N.current.dolly*=.92}A(S.current,N.current.az,N.current.pol,N.current.dolly,h.width,h.height);return}if(n)return;if(o){C.current&&(W(),C.current=!1),S.current.azimuth+=re*.14;const we=Math.sin(F*.32)*.018;A(S.current,0,we,0,h.width,h.height);return}if(C.current)return;const ae=1-Math.exp(-re*3.1),ve=t==="wheel-macro",te=ve?.055:.095,ue=ve?.025:.04,de=-r.current.x*te+Math.sin(F*.34)*.014,Oe=-r.current.y*ue+Math.cos(F*.26)*.007,Ie=Math.sin(F*.22)*(ve?.025:.06);N.current.az+=(de-N.current.az)*ae,N.current.pol+=(Oe-N.current.pol)*ae,N.current.dolly+=(Ie-N.current.dolly)*ae,A(S.current,N.current.az,N.current.pol,N.current.dolly,h.width,h.height)}),c.jsx(qn,{ref:y,makeDefault:!0,target:[0,.56,.04],enableZoom:!1,enablePan:!1,enableDamping:!0,dampingFactor:.055,rotateSpeed:.62,zoomSpeed:.75,minDistance:x.min,maxDistance:x.max,minPolarAngle:.28,maxPolarAngle:Math.PI/2-.045,onStart:()=>{I.current=!0,Q.isDragging=!0,Y.current?.kill(),i.current=!1,f.active&&f.isPlaying&&f.onUserInterrupt?.(),o&&b?.(),C.current||(C.current=!0,v?.(!0))},onEnd:()=>{I.current=!1,Q.isDragging=!1,W()}})}const Tn=Xe("/models/apex-stone-monolith.glb");dr.preload(Tn,jt.dracoDecoderPath);const Rt=[{id:"A",nodeName:"Stone_A",offsetX:-2.86,releaseAt:.34,dropHeight:4.75,gravity:30,cantZ:-.038,cantX:.022,weight:.96,pan:-.55},{id:"P",nodeName:"Stone_P",offsetX:-.96,releaseAt:.5,dropHeight:4.95,gravity:31,cantZ:.032,cantX:-.018,weight:1,pan:-.18},{id:"E",nodeName:"Stone_E",offsetX:.96,releaseAt:.66,dropHeight:5.15,gravity:32,cantZ:-.03,cantX:.02,weight:1.06,pan:.18},{id:"X",nodeName:"Stone_X",offsetX:2.86,releaseAt:.84,dropHeight:5.45,gravity:33.5,cantZ:.042,cantX:-.024,weight:1.26,pan:.55}],Oo=.615,Dn=5.45,ea=-Math.sin(Oo)*Dn,ta=-Math.cos(Oo)*Dn,en=1.16,Ks=.94,$s=.74,sr=128,tn=3,Sa=64,wr=Rt.length*Sa,Ir=44,on=Rt.length*Ir,Go=72;function Ra(e){return e.releaseAt+Math.sqrt(2*e.dropHeight/e.gravity)}function ao(e){const t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function Js(e,t){const o=Ra(e);if(t<e.releaseAt)return{y:e.dropHeight,rotZ:e.cantZ,rotX:e.cantX,ageSinceHit:-1,visible:!1};if(t<o){const f=t-e.releaseAt;return{y:Math.max(0,e.dropHeight-.5*e.gravity*f*f),rotZ:e.cantZ,rotX:e.cantX,ageSinceHit:-1,visible:!0}}const a=t-o;let r=0,n=0,u=0;if(a<.036){const f=a/.036;r=-.016*Math.sin(f*Math.PI),n=V.lerp(e.cantZ,-e.cantZ*.38,f*f),u=V.lerp(e.cantX,-e.cantX*.34,f*f)}else if(a<.118){const f=(a-.036)/.082;r=.017*Math.sin(f*Math.PI),n=V.lerp(-e.cantZ*.38,e.cantZ*.14,f),u=V.lerp(-e.cantX*.34,e.cantX*.12,f)}else if(a<.36){const f=a-.118,l=Math.exp(-f*15.5);r=.0034*Math.abs(Math.sin(f*64))*l,n=e.cantZ*.14*Math.cos(f*46)*l,u=e.cantX*.12*Math.cos(f*42)*l}return{y:r,rotZ:n,rotX:u,ageSinceHit:a,visible:!0}}function Qs(e,t){const a=e.radius*.62;let r=t,n=e.originX,u=e.originY,f=e.originZ,l=e.vx,v=e.vy,b=e.vz,g=e.rot0X,h=e.rot0Y,m=e.rot0Z,y=e.angX,I=e.angY,C=e.angZ;for(let i=0;i<4;i++){const P=Math.max(0,u-a),z=v*v+2*16.5*P,E=(v+Math.sqrt(Math.max(0,z)))/16.5;if(r<=E||E<.001)return n+=l*r,u=Math.max(a,u+v*r-.5*16.5*r*r),f+=b*r,g+=y*r,h+=I*r,m+=C*r,{x:n,y:u,z:f,rx:g,ry:h,rz:m};if(n+=l*E,u=a,f+=b*E,g+=y*E,h+=I*E,m+=C*E,r-=E,v=-(v-16.5*E)*e.restitution,l*=.52,b*=.52,y*=.44,I*=.44,C*=.44,v<.24){const S=Math.min(r,.26),Y=(1-Math.exp(-S*10.5))/10.5;return n+=l*Y,f+=b*Y,g+=y*Y*.35,h+=I*Y*.35,m+=C*Y*.35,{x:n,y:a,z:f,rx:g,ry:h,rz:m}}}return{x:n,y:a,z:f,rx:g,ry:h,rz:m}}function ei(){const e=new Uint16Array(sr*tn*4),t=new yn(e,sr,tn,_o,go);return t.minFilter=Br,t.magFilter=Br,t.wrapS=lr,t.wrapT=lr,t.generateMipmaps=!1,t.flipY=!1,t.needsUpdate=!0,{tex:t,data:e}}function ti(e,t,o,a,r){const n=new qt({name:"APEX_Stone_Brick_Masonry_v6",color:"#767a82",map:e,normalMap:t,normalScale:new Tt(2.35,2.35),roughnessMap:o,roughness:.8,metalness:.06,envMapIntensity:1.32,vertexColors:!1,side:Ko});return n.customProgramCacheKey=()=>"apex-stone-brick-masonry-v7-shatter",n.onBeforeCompile=u=>{u.uniforms.uAccent=a,u.uniforms.uPowder=r.powder,u.uniforms.uBrickTex=r.brickTex,u.uniforms.uCursorLocal=r.cursorLocal,u.uniforms.uCursorEnergy=r.cursorEnergy,u.uniforms.uBreachWave=r.breachWave,u.uniforms.uTime=r.time,u.vertexShader=`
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

      ${u.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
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
    `,u.fragmentShader=`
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

      ${u.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
    `},n}function oi({cover:e,experienceReady:t,reducedMotion:o}){const a=dr(Tn,jt.dracoDecoderPath),r=p.useContext(Io),{camera:n,size:u}=Ht(),f=u.width/Math.max(1,u.height)<.85,l=f?Ks:en,v=f?$s:1,[b,g,h]=Do([Xe("/hall/concrete_wall_007_Diffuse.jpg"),Xe("/hall/concrete_wall_007_nor_gl.jpg"),Xe("/hall/concrete_wall_007_Rough.jpg")]),[m,y]=p.useState(null);p.useEffect(()=>{xs();let ne=!1;return Sn().then(Ce=>{!ne&&Ce?.letters&&y(Ce)}),()=>{ne=!0}},[]);const I=p.useRef(null),C=p.useRef([null,null,null,null]),i=p.useRef([null,null,null,null]),P=p.useRef(null),z=p.useRef(null),E=p.useRef(null),Z=p.useRef(null),S=p.useRef(0),Y=p.useRef(null),N=p.useRef([!1,!1,!1,!1]),X=p.useRef(!1),O=p.useRef(!1),L=p.useRef({fade:-1,spread:-1,scale:-1}),B=p.useRef([{value:0},{value:0},{value:0},{value:0}]),U=p.useRef([[],[],[],[]]),q=p.useRef(null),J=p.useRef(Array.from({length:Go},(ne,Ce)=>({active:!1,letterIdx:0,x:0,y:-10,z:0,vx:0,vy:0,vz:0,age:0,life:1,size:.025,seed:ao(Ce*17.3+5.1)}))),T=p.useRef(0),_=p.useRef(0);p.useEffect(()=>{for(let ne=0;ne<4;ne++)Vt.stoneMeshes[ne]=i.current[ne];return()=>{for(let ne=0;ne<4;ne++)Vt.stoneMeshes[ne]===i.current[ne]&&(Vt.stoneMeshes[ne]=null),Q.stoneLanded[ne]=!1}},[]);const x=p.useMemo(()=>{if(typeof window>"u")return null;const ne=window.location.hostname;if(ne!=="127.0.0.1"&&ne!=="localhost")return null;const Ce=new URLSearchParams(window.location.search).get("stoneT");if(Ce===null)return null;const ge=Number(Ce);return Number.isFinite(ge)?ge:null},[]);p.useEffect(()=>{const ne=Je=>{S.current=Je,Y.current=null,N.current=[!1,!1,!1,!1],X.current=!1,O.current=!1;for(let Fe=0;Fe<4;Fe++){Q.stoneEnergy[Fe]=0,Q.stoneLanded[Fe]=!1;for(const vt of U.current[Fe])vt.energy=0,vt.disp=0,vt.vel=0}Ua()},Ce=()=>ne(0),ge=()=>ne(.26),Le=Je=>{const Fe=Je.target?.tagName;Fe==="INPUT"||Fe==="TEXTAREA"||Fe==="SELECT"||Je.key.toLowerCase()==="g"&&!Je.ctrlKey&&!Je.metaKey&&!Je.altKey&&Ce()},ye=()=>{document.hidden&&(Y.current=null)};return window.addEventListener("apex:replay-drop",Ce),window.addEventListener("apex:return-drop",ge),window.addEventListener("keydown",Le),document.addEventListener("visibilitychange",ye),()=>{window.removeEventListener("apex:replay-drop",Ce),window.removeEventListener("apex:return-drop",ge),window.removeEventListener("keydown",Le),document.removeEventListener("visibilitychange",ye)}},[]);const{letterGeos:w,shardGeo:k,letterMats:A,letterUniforms:W,brickTexBuffers:ee,shardMat:$,decalGeo:se,decalMats:K,waveGeo:ce,waveMats:fe,puffGeo:G,puffMat:H,sparkGeo:re,sparkMat:F,puffsData:ae,shardsData:ve}=p.useMemo(()=>{for(const De of[b,g,h])De.wrapS=De.wrapT=Ft,De.anisotropy=8,De.needsUpdate=!0;b.colorSpace=to,g.colorSpace=Co,h.colorSpace=Co;const ne={};a.scene.traverse(De=>{De instanceof Kt&&De.name&&(ne[De.name]=De.geometry)});const Ce=new Zo(1.1,1.9,.44),ge=Rt.map(De=>ne[De.nodeName]??Ce),Le=ne.Stone_Shard??new $n(.05,0),ye=Rt.map(()=>ei()),Je=Rt.map((De,Ue)=>({powder:{value:0},brickTex:{value:ye[Ue].tex},cursorLocal:{value:new Pe(0,1.1,.22)},cursorEnergy:{value:0},breachWave:{value:0},time:{value:0}})),Fe=Je.map(De=>ti(b,g,h,r.accent,De)),vt=new qt({name:"APEX_Basalt_Debris_Shards_v6",color:"#525761",map:b,normalMap:g,normalScale:new Tt(1.9,1.9),roughnessMap:h,roughness:.8,metalness:.06,envMapIntensity:1.25});vt.customProgramCacheKey=()=>"apex-basalt-shards-v6",vt.onBeforeCompile=De=>{De.uniforms.uAccent=r.accent,De.fragmentShader=`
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
      `};const ft=new Bt(5.2,4.8);ft.rotateX(-Math.PI/2);const Ut=Rt.map((De,Ue)=>new tt({transparent:!0,depthWrite:!1,uniforms:{uStoneY:{value:De.dropHeight},uCrackSpread:{value:0},uFade:{value:1},uSeed:{value:Ue*17.3+3.1},uAccent:r.accent},vertexShader:`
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
          `})),dt=new Bt(9.6,9.6);dt.rotateX(-Math.PI/2);const Qe=Rt.map((De,Ue)=>new tt({transparent:!0,depthWrite:!1,uniforms:{uAge:B.current[Ue],uSeed:{value:Ue*23.7+9.4},uAccent:r.accent,uFade:{value:1}},vertexShader:`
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
          `})),st=new Bt(1,1),Ye=new Float32Array(wr),pt=new Float32Array(wr),it=[];for(let De=0;De<Rt.length;De++){const Ue=Rt[De];for(let He=0;He<Sa;He++){const Ge=De*Sa+He,Se=He<26,Ke=ao(Ge*3.1+1.1),Ve=ao(Ge*5.7+2.3),rt=ao(Ge*7.9+4.7),$e=ao(Ge*11.3+8.9),ht=He/(Se?26:38)*Math.PI*2+(Ke-.5)*.42,yt=Math.cos(ht),mt=Math.sin(ht)*(Math.sin(ht)>0?.65:.85);it.push({letterIdx:De,baseX:Ue.offsetX+yt*(.42+Ve*.36),baseZ:mt*(.24+rt*.18),dirX:yt,dirZ:mt,speed:Se?4.2+Ve*4.6:1.7+Ve*3.2,drag:Se?3.5+rt*1.4:1.9+rt*1.1,riseSpeed:Se?.14+$e*.3:.34+$e*.76,maxLife:Se?1.15+rt*.7:2.55+rt*2.25,baseScale:Se?.32+Ke*.28:.38+Ke*.32,growScale:Se?.92+$e*.92:1.18+$e*1.4,rot0:Ke*Math.PI*2,rotSpeed:(Ve-.5)*(Se?2.2:1.15),seed:$e*42+Ge*.37,isSkirt:Se}),Ye[Ge]=$e*42+Ge*.37,pt[Ge]=0}}st.setAttribute("aSeed",new uo(Ye,1)),st.setAttribute("aPuffAlpha",new uo(pt,1));const ct=new tt({transparent:!0,depthWrite:!1,uniforms:{uAccent:r.accent},vertexShader:`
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
      `}),St=new Bt(1,1),Dt=new Float32Array(Go);St.setAttribute("aSparkAlpha",new uo(Dt,1));const ke=new tt({transparent:!0,depthWrite:!1,blending:It,toneMapped:!1,vertexShader:`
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
      `}),_e=[];for(let De=0;De<Rt.length;De++){const Ue=Rt[De];for(let He=0;He<Ir;He++){const Ge=De*Ir+He,Se=ao(Ge*4.3+11.7),Ke=ao(Ge*6.9+19.3),Ve=ao(Ge*9.1+29.7),rt=ao(Ge*13.7+41.1),$e=He/Ir*Math.PI*2+(Se-.5)*.52,ht=Math.cos($e),yt=Math.sin($e),mt=yt>0?yt*1.12:yt*.52;let Ct,Et,Pt;rt>.85?(Ct=.8+Ve*.38,Et=.85+Ke*1.45,Pt=1.45+Ve*1.85):rt>.5?(Ct=.46+Ve*.32,Et=1.15+Ke*2.1,Pt=1.85+Ve*2.35):(Ct=.24+Ve*.22,Et=1.25+Ke*2.45,Pt=1.6+Ve*2.5),_e.push({letterIdx:De,originX:Ue.offsetX+ht*(.42+Se*.44),originY:.05+Ve*.14,originZ:Math.max(-.25,mt*(.28+Ke*.24)),vx:ht*Et,vy:Pt,vz:mt*Et,scaleX:Ct*(.82+Se*.45),scaleY:Ct*(.52+Ke*.4),scaleZ:Ct*(.78+rt*.45),radius:Math.max(.012,Ct*.036),rot0X:Se*Math.PI*2,rot0Y:Ke*Math.PI*2,rot0Z:Ve*Math.PI*2,angX:(Se-.5)*24,angY:(Ke-.5)*24,angZ:(Ve-.5)*24,restitution:.2+rt*.14})}}return{letterGeos:ge,shardGeo:Le,letterMats:Fe,letterUniforms:Je,brickTexBuffers:ye,shardMat:vt,decalGeo:ft,decalMats:Ut,waveGeo:dt,waveMats:Qe,puffGeo:st,puffMat:ct,sparkGeo:St,sparkMat:ke,puffsData:it,shardsData:_e}},[a.scene,b,g,h,r.accent]);q.current=ee,p.useEffect(()=>{if(!m)return;const{toHalfFloat:ne}=ur;for(let Ce=0;Ce<Rt.length;Ce++){const ge=Rt[Ce].id,Le=m.letters[ge]??[],ye=[],Je=ee[Ce],Fe=Je.data;for(let vt=0;vt<Math.min(Le.length,sr);vt++){const[ft,Ut,dt,Qe,st,Ye,pt]=Le[vt];ye.push({cx:ft,cy:Ut,cz:dt,ox:Qe,oy:st,oz:Ye,seed:pt,energy:0,disp:0,vel:0,pushX:Qe,pushY:st,pushZ:Ye});const it=vt*4;Fe[it]=ne(ft),Fe[it+1]=ne(Ut),Fe[it+2]=ne(dt),Fe[it+3]=ne(pt)}U.current[Ce]=ye,Je.tex.needsUpdate=!0}},[m,ee]),p.useEffect(()=>()=>{A.forEach(ne=>ne.dispose()),ee.forEach(ne=>ne.tex.dispose()),$.dispose(),se.dispose(),K.forEach(ne=>ne.dispose()),ce.dispose(),fe.forEach(ne=>ne.dispose()),G.dispose(),H.dispose(),re.dispose(),F.dispose()},[A,ee,$,se,K,ce,fe,G,H,re,F]);const te=p.useMemo(()=>new To,[]),ue=p.useMemo(()=>new Wo().setFromAxisAngle(new Pe(0,1,0),-Oo),[]),de=p.useMemo(()=>new Wo,[]),Oe=p.useMemo(()=>new Wo,[]),Ie=p.useMemo(()=>new Pe(0,0,1),[]),we=p.useMemo(()=>new Pe,[]),Te=p.useRef(!1);return At((ne,Ce)=>{const ge=Math.min(Ce,.05),Le=o?0:M.brickCrackWave,ye=o?V.smoothstep(M.journey,.04,.25):M.brickShatter,Je=e&&ye<.992;if(I.current&&(I.current.visible=Je,I.current.position.y=o?-2.85*ye:0),!Je){Z.current&&(Z.current.intensity=0),Y.current=null,za(ge);return}if(!o&&!M.qaScrollActive&&x===null&&M.journey>=.95&&M.returnDropArmed){M.returnDropArmed=!1,S.current=.26,Y.current=ne.clock.elapsedTime,N.current=[!1,!1,!1,!1],X.current=!1,O.current=!1;for(let _e=0;_e<4;_e++){Q.stoneEnergy[_e]=0,Q.stoneLanded[_e]=!1;for(const De of U.current[_e])De.energy=0,De.disp=0,De.vel=0}Ua()}if(x!==null)S.current=x;else if(o)S.current=12;else if(M.qaScrollActive){const _e=M.journey;if(_e>=.95&&_e<.991){const De=V.clamp((_e-.95)/.041,0,1);S.current=V.lerp(.48,1.84,De),X.current=!1,O.current=!1}else S.current=12}else if(t&&!document.hidden){const _e=ne.clock.elapsedTime;if(Y.current===null)Y.current=_e;else{const De=Math.max(0,Math.min(.12,_e-Y.current));Y.current=_e,S.current+=De}}const Fe=S.current,vt=ne.clock.elapsedTime,ft=Math.sin(Oo),Ut=Math.cos(Oo),dt=1-V.smoothstep(ye,.25,.92),Qe=Le>.002||ye>.002,st=Te.current&&!Qe;Te.current=Qe;const{toHalfFloat:Ye}=ur;let pt=0,it=-1;for(let _e=0;_e<Rt.length;_e++){const De=Rt[_e],Ue=Js(De,Fe),He=C.current[_e],Ge=De.offsetX*v;if(Q.stoneLanded[_e]=Ue.ageSinceHit>.36||x!==null&&Ue.ageSinceHit>=0||M.qaScrollActive,He&&(He.visible=Ue.visible,He.position.set(Ge,Ue.y,0),He.rotation.set(Ue.rotX,0,Ue.rotZ),He.scale.setScalar(l)),Ue.ageSinceHit>=0&&!N.current[_e]&&x===null&&!M.qaScrollActive&&!o){N.current[_e]=!0;const s=ea+Ut*Ge,d=ta-ft*Ge;Cn(s,d,De.weight,De.pan,!0)}const Se=Math.max(0,Ue.ageSinceHit),Ke=Ue.ageSinceHit>=0?V.smoothstep(Se,0,.28):0,Ve=W[_e];Ve.powder.value=Ke,Ve.time.value=vt,Ve.cursorLocal.value.copy(Q.stoneCursorLocal[_e]),Ve.breachWave.value=Le*(1-V.smoothstep(ye,.68,.98));const rt=!o&&!Qe&&Q.stoneLanded[_e]&&(Q.hoveredStoneIndex===_e||Q.qaStoneMask[_e]),$e=rt?Q.qaOverrideActive?Q.qaAmount:Q.stoneEnergy[_e]:Qe?Le:Q.stoneEnergy[_e];Ve.cursorEnergy.value=Qe?0:$e;const ht=U.current[_e],yt=ee[_e],mt=yt.data,Ct=Q.stoneCursorLocal[_e],Et=Q.qaOverrideActive&&Q.qaStoneMask[_e];let Pt=0,zt=Qe||st;const oo=.52,_t=sr*4,fo=sr*2*4,po=Math.sign(De.offsetX)||1,xo=Math.abs(De.offsetX)/2.86*.26;for(let s=0;s<ht.length;s++){const d=ht[s],R=d.energy>0||Math.abs(d.disp)>0;let j=0,oe=0,he=0,D=0,me=0,le=0,ie=0,pe=0;if(Qe){const Re=xo+d.seed*.24+(1-Math.min(1,d.cy/1.9))*.14,Ne=V.smoothstep(Le,Re*.65,Re*.65+.34),be=V.smoothstep(ye,Re*.45,Math.min(1,.56+Re*.44)),Ee=be*be*(2.4-1.4*be),Be=po*(1.85+d.seed*2.55)+d.ox*(1.45+d.seed*1.15),qe=1.65+d.cy*1.35+d.seed*2.85,et=-(1.95+d.seed*2.75)+d.oz*.55,wt=Ne*(1-be)*.085;j=Be*Ee+d.ox*wt,oe=qe*Ee+(.04+d.seed*.06)*Ne,he=et*Ee+d.oz*wt*.7,D=(d.seed-.5)*4.2*Ee+(d.seed-.5)*.12*Ne,me=po*(1.45+d.seed*2.8)*Ee,le=(d.seed*5.3%1-.5)*3.8*Ee,ie=Ne*(1-V.smoothstep(be,.55,.98)),pe=Math.min(1,be*1.3+Ne*.35),d.energy=0,d.disp=0,d.vel=0}else{const Re=d.cx-Ct.x,Ne=d.cy-Ct.y,be=(d.cz-Ct.z)*.45,Ee=Math.hypot(Re,Ne,be);let Be=0;if(rt&&Ee<oo){const at=1-V.smoothstep(Ee,.04,oo);Be=V.clamp(at*(.84+.32*d.seed)*(Et?Q.qaAmount:1),0,1);const Ze=1/Math.max(.14,Ee),nt=Re*Ze,ro=Ne*Ze,ho=d.ox*.8+nt*.2,$t=d.oy*.48+ro*.14,Lo=d.oz*.82+.28,Vr=Math.hypot(ho,$t,Lo)||1;d.pushX=ho/Vr,d.pushY=$t/Vr,d.pushZ=Lo/Vr}if(Et)d.energy=Be,d.disp=Math.pow(Be,.86),d.vel=0;else{const at=Be>d.energy?6.4:4.4;d.energy=V.damp(d.energy,Be,at,ge),d.energy<.001&&Be===0&&(d.energy=0);const Ze=Math.pow(d.energy,.86),ho=(Ze-d.disp)*70-d.vel*15.6;d.vel+=ho*ge,d.disp+=d.vel*ge,Math.abs(d.disp)<5e-4&&Math.abs(d.vel)<.001&&Ze===0&&(d.disp=0,d.vel=0)}(R||d.energy>0||Math.abs(d.disp)>0||Et)&&(zt=!0);const qe=V.clamp(d.disp,-.05,1.15),et=(s*7+_e*3)%5,wt=et===0||et===2?.175+d.seed*.068:et===1||et===4?.095+d.seed*.048:.036+d.seed*.028,ot=qe*wt,ze=d.energy>.18?Math.sin(vt*(2.1+d.seed*1.5)+d.seed*25)*.0038*d.energy:0,gt=Math.abs(d.cx)>.22?1.24:1;j=d.pushX*ot*gt+ze*.45,oe=d.pushY*ot*.42+ze,he=d.pushZ*ot;const kt=qe*(.018+.042*d.seed);D=(d.seed-.5)*1.2*kt,me=Math.sign(d.pushX||1)*kt*.88,le=(d.seed*3.7%1-.5)*1.1*kt,ie=d.energy,pe=V.clamp(qe,0,1)}ie>Pt&&(Pt=ie);const Me=_t+s*4;mt[Me]=Ye(j),mt[Me+1]=Ye(oe),mt[Me+2]=Ye(he),mt[Me+3]=Ye(ie);const xe=fo+s*4;mt[xe]=Ye(D),mt[xe+1]=Ye(me),mt[xe+2]=Ye(le),mt[xe+3]=Ye(pe)}(zt||Q.stoneEnergy[_e]>.001)&&(yt.tex.needsUpdate=!0);const Lt=Math.max($e,Pt);Lt>pt&&(pt=Lt,it=_e);const Gt=K[_e];Gt.uniforms.uStoneY.value=Ue.visible?Ue.y:12,Gt.uniforms.uCrackSpread.value=Ue.ageSinceHit>=0?V.smoothstep(Se,0,.095):0,Gt.uniforms.uFade.value=dt,B.current[_e].value=Ue.ageSinceHit>=0?Se:0,fe[_e].uniforms.uFade.value=dt}if(Z.current)if(Qe&&dt>.05)we.set(0,1.55+ye*.9,.72),Z.current.position.lerp(we,1-Math.exp(-ge*12)),Z.current.intensity=Le*(1-ye*.72)*3.4*dt;else if(pt>.01&&it!==-1&&dt>.05){const _e=Rt[it],De=Q.stoneCursorLocal[it];we.set(_e.offsetX*v+De.x*l,Math.max(.28,De.y*l),(De.z+.52)*l),Z.current.position.lerp(we,1-Math.exp(-ge*16)),Z.current.intensity=pt*1.05*dt}else Z.current.intensity=V.damp(Z.current.intensity,0,8,ge);za(ge);const ct=E.current;if(ct){const _e=J.current;if(Q.qaOverrideActive&&Q.target==="stone"||M.qaScrollActive&&Qe){let Ue=0;de.copy(ue).multiply(n.quaternion);const He=re.getAttribute("aSparkAlpha"),Ge=Qe?56:22;for(let Se=0;Se<Go;Se++){const Ke=Se%4;if(!(Qe?!0:Q.qaStoneMask[Ke])||Ue>=Ge){He.setX(Se,0),te.position.set(0,-12,0),te.scale.setScalar(1e-4),te.updateMatrix(),ct.setMatrixAt(Se,te.matrix);continue}const rt=Rt[Ke],$e=Q.stoneCursorLocal[Ke],ht=ao(Se*7.3+1.9),yt=ao(Se*13.1+4.3),mt=ao(Se*19.7+8.1),Ct=ht*Math.PI*2,Et=Qe?.12+yt*1.15:.06+yt*.42,Pt=rt.offsetX*v*(1+ye*.55)+((Qe?0:$e.x)+Math.cos(Ct)*Et)*l,zt=Math.max(.12,((Qe?1.1+ye*1.35:$e.y)+Math.sin(Ct)*Et*.92+mt*.25)*l),oo=(.24+mt*.28-ye*.85)*l,_t=(Qe?.02+ht*.024:.014+ht*.017)*l,fo=Qe?Le*(1-ye*.55):Q.qaAmount;He.setX(Se,(.48+.52*(1-yt))*fo*dt),te.position.set(Pt,zt,oo),te.quaternion.copy(de),te.scale.set(_t,_t,1),te.updateMatrix(),ct.setMatrixAt(Se,te.matrix),Ue++}ct.visible=Ue>0&&dt>.02,He.needsUpdate=!0,ct.instanceMatrix.needsUpdate=!0}else{if((pt>.18||Qe&&Le>.15)&&dt>.05){const Ge=Qe?54*Le:15+pt*20;for(T.current+=ge*Ge;T.current>=1;){T.current-=1;const Se=_e[_.current];_.current=(_.current+1)%Go;const Ke=Qe?Math.floor(Math.random()*4):Math.max(0,it),Ve=Rt[Ke],rt=Q.stoneCursorLocal[Ke],$e=Math.random()*Math.PI*2,ht=Qe?.1+Math.random()*.95:.04+Math.random()*.38;Se.active=!0,Se.letterIdx=Ke,Se.x=Ve.offsetX*v*(1+ye*.4)+((Qe?0:rt.x)+Math.cos($e)*ht)*l,Se.y=Math.max(.1,((Qe?.95+ye*1.1:rt.y)+Math.sin($e)*ht*.95)*l),Se.z=(.22+Math.random()*.12-ye*.65)*l,Se.vx=Math.cos($e)*(Qe?.32+Math.random()*.45:.05+Math.random()*.12),Se.vy=Qe?.35+Math.random()*.65:.08+Math.random()*.24,Se.vz=(Qe?-.15:.06)+Math.random()*.18,Se.age=0,Se.life=.5+Math.random()*.72,Se.size=(Qe?.018+Math.random()*.022:.014+Math.random()*.017)*l}}let Ue=!1;const He=re.getAttribute("aSparkAlpha");de.copy(ue).multiply(n.quaternion);for(let Ge=0;Ge<Go;Ge++){const Se=_e[Ge];if(!Se.active){He.setX(Ge,0),te.position.set(0,-12,0),te.scale.setScalar(1e-4),te.updateMatrix(),ct.setMatrixAt(Ge,te.matrix);continue}if(Se.age+=ge,Se.age>=Se.life){Se.active=!1,He.setX(Ge,0),te.position.set(0,-12,0),te.scale.setScalar(1e-4),te.updateMatrix(),ct.setMatrixAt(Ge,te.matrix);continue}Ue=!0;const Ke=Se.age/Se.life;Se.x+=(Se.vx+Math.sin(vt*4+Se.seed*20)*.08)*ge,Se.y+=Se.vy*ge,Se.z+=Se.vz*ge,Se.vx*=Math.exp(-ge*1.4),Se.vz*=Math.exp(-ge*1.6);const Ve=V.smoothstep(Ke,0,.14)*Math.pow(1-Ke,1.55)*(.75+.25*Math.sin(vt*11+Se.seed*31))*dt,rt=Se.size*(.75+.45*(1-Ke));He.setX(Ge,Ve),te.position.set(Se.x,Se.y,Se.z),te.quaternion.copy(de),te.scale.set(rt,rt,1),te.updateMatrix(),ct.setMatrixAt(Ge,te.matrix)}ct.visible=Ue&&dt>.02,Ue&&(He.needsUpdate=!0,ct.instanceMatrix.needsUpdate=!0)}}(Math.abs(L.current.fade-dt)>.001||L.current.spread!==v||L.current.scale!==l)&&(X.current=!1,O.current=!1,L.current.fade=dt,L.current.spread=v,L.current.scale=l);const Dt=P.current;if(Dt&&(!X.current||Fe<5.6)){for(let _e=0;_e<on;_e++){const De=ve[_e],Ue=Rt[De.letterIdx],He=Fe-Ra(Ue);if(He<0)te.position.set(0,-10,0),te.scale.setScalar(1e-4);else{const Ge=Qs(De,He),Se=Ue.offsetX*(v-1);te.position.set(Ge.x+Se,Ge.y,Ge.z),te.rotation.set(Ge.rx,Ge.ry,Ge.rz);const Ke=dt*(l/en);te.scale.set(De.scaleX*Ke,De.scaleY*Ke,De.scaleZ*Ke)}te.updateMatrix(),Dt.setMatrixAt(_e,te.matrix)}Dt.instanceMatrix.needsUpdate=!0,Fe>=5.6&&(X.current=!0)}const ke=z.current;if(ke&&(!O.current||Fe<6.8)){const _e=G.getAttribute("aPuffAlpha");de.copy(ue).multiply(n.quaternion);let De=!1;for(let Ue=0;Ue<wr;Ue++){const He=ae[Ue],Ge=Rt[He.letterIdx],Se=Fe-Ra(Ge);if(Se<=0||Se>=He.maxLife||dt<.02)_e.setX(Ue,0),te.position.set(0,-10,0),te.scale.setScalar(1e-4);else{De=!0;const Ke=Se/He.maxLife,Ve=He.speed/He.drag*(1-Math.exp(-He.drag*Se)),rt=Ge.offsetX*(v-1),$e=He.baseX+rt+He.dirX*Ve,ht=He.baseZ+He.dirZ*Ve,yt=(He.isSkirt?.07:.11)+He.riseSpeed*Math.pow(Se,.72)*(.45+.55*Ke),mt=(He.baseScale+He.growScale*Math.pow(Ke,.56))*(f?.8:1),Ct=He.isSkirt?.4:.31,Et=V.smoothstep(Se,0,He.isSkirt?.04:.085)*Math.pow(1-Ke,He.isSkirt?1.85:1.55)*Ct*dt;_e.setX(Ue,Et),te.position.set($e,yt,ht),Oe.setFromAxisAngle(Ie,He.rot0+He.rotSpeed*Se),te.quaternion.copy(de).multiply(Oe),te.scale.set(mt,mt,1)}te.updateMatrix(),ke.setMatrixAt(Ue,te.matrix)}ke.visible=De,_e.needsUpdate=!0,ke.instanceMatrix.needsUpdate=!0,Fe>=6.8&&!De&&(O.current=!0)}}),c.jsxs(c.Fragment,{children:[c.jsx("group",{position:[ea,0,ta],rotation:[0,Oo,0],children:c.jsx("pointLight",{ref:Z,color:"#2e96ff",intensity:0,distance:3.6,decay:2,position:[0,1.2,.6]})}),c.jsxs("group",{ref:I,name:"apex-stone-monolith-stage",position:[ea,0,ta],rotation:[0,Oo,0],children:[Rt.map((ne,Ce)=>c.jsx("group",{ref:ge=>{C.current[Ce]=ge},position:[ne.offsetX*v,ne.dropHeight,0],scale:l,visible:!1,children:c.jsx("mesh",{ref:ge=>{i.current[Ce]=ge,Vt.stoneMeshes[Ce]=ge},geometry:w[Ce],material:A[Ce],castShadow:!0,receiveShadow:!0,frustumCulled:!1})},ne.id)),c.jsx("instancedMesh",{ref:E,args:[re,F,Go],visible:!1,renderOrder:6,frustumCulled:!1}),Rt.map((ne,Ce)=>c.jsx("mesh",{geometry:se,material:K[Ce],position:[ne.offsetX*v,.0045+Ce*3e-4,.62],renderOrder:2},`decal-${ne.id}`)),Rt.map((ne,Ce)=>c.jsx("mesh",{geometry:ce,material:fe[Ce],position:[ne.offsetX*v,.032+Ce*.004,0],renderOrder:3},`wave-${ne.id}`)),c.jsx("instancedMesh",{ref:P,args:[k,$,on],castShadow:!0,receiveShadow:!0,frustumCulled:!1}),c.jsx("instancedMesh",{ref:z,args:[G,H,wr],renderOrder:5,frustumCulled:!1})]})]})}function Jt(e){const t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}const Lr=20,In=2,rn=Lr*In,an=10.55,br=54,oa=12,ra=52;function ri({reducedMotion:e}){const{size:t}=Ht(),o=t.width/Math.max(1,t.height)<.85,a=o?5.6:3.6,r=o?3.45:2.4,n=o?0:.2,u=o?0:-1.8,[f,l,v,b,g]=Do([Xe("/hall/concrete_wall_007_Diffuse.jpg"),Xe("/hall/concrete_wall_007_nor_gl.jpg"),Xe("/hall/concrete_floor_02_Diffuse.jpg"),Xe("/hall/concrete_floor_02_nor_gl.jpg"),Xe("/hall/concrete_floor_02_Rough.jpg")]),h=p.useRef(null),m=p.useRef(null),y=p.useRef(null),I=p.useRef(null),C=p.useRef([]),{wallGeo:i,wallMat:P,wallSpecs:z,floorGeo:E,floorMat:Z,floorSpecs:S,arcGeo:Y,arcGlowGeo:N,arcFasciaGeo:X,arcMat:O,arcGlowMat:L,arcFasciaMat:B,arcSpecs:U,blastSparkGeo:q,blastSparkMat:J}=p.useMemo(()=>{for(const ue of[f,l,v,b,g])ue.wrapS=ue.wrapT=Ft,ue.needsUpdate=!0;const _=new Zo(1,1,.24),x=new qt({color:"#2c313b",map:f,normalMap:l,normalScale:new Tt(1.1,1.1),roughness:.84,metalness:.08,envMapIntensity:1.15,transparent:!0,opacity:1}),w=[],k=Math.PI*2/Lr;for(let ue=0;ue<In;ue++)for(let de=0;de<Lr;de++){const Oe=ue*Lr+de,Ie=(de+.5)*k,we=Jt(Oe*7.3+1.1),Te=Jt(Oe*13.7+4.9),ne=Jt(Oe*21.1+9.3),Ce=Math.sin(Ie),ge=Math.cos(Ie),Le=Ce>.12&&ge>.25,ye=(1-ge)*.14;w.push({angle:Ie,yBase:ue===0?.98:2.86,width:an*k*.93,height:1.82,delay:Le?0:ye+ue*.05+we*.09,seed:we,outDirX:Ce,outDirZ:ge,tanX:ge,tanZ:-Ce,inCameraSector:Le,spinX:(Te-.5)*1.15,spinY:(ne-.5)*1.35,spinZ:(we-.5)*.95})}const A=new bo(.46,.52,.068,7,1),W=A.attributes.position;for(let ue=0;ue<W.count;ue++){const de=W.getX(ue),Oe=W.getZ(ue),Ie=Math.atan2(Oe,de),we=.78+.42*Jt(Math.round(Ie*10)*11.3+3.7);W.setX(ue,de*we),W.setZ(ue,Oe*we)}A.computeVertexNormals();const ee=new qt({color:"#464c58",map:v,normalMap:b,normalScale:new Tt(1.4,1.4),roughnessMap:g,roughness:.74,metalness:.08,envMapIntensity:1.35,transparent:!0,opacity:1}),$=[];for(let ue=0;ue<br;ue++){const de=Jt(ue*5.9+2.1),Oe=Jt(ue*11.7+6.3),Ie=Jt(ue*17.3+8.7),we=Jt(ue*29.1+1.9),Te=ue/br,ne=2.15+Math.pow(Te,.76)*5.4,Ce=ue*2.39996+de*.42;let ge=Math.cos(Ce)*ne,Le=Math.sin(Ce)*ne;if(Math.abs(ge)<1.85&&Math.abs(Le)<3.05){const Fe=Math.atan2(Le,ge||1);ge=Math.cos(Fe)*2.35,Le=Math.sin(Fe)*3.35}const ye=Math.max(.01,Math.hypot(ge,Le)),Je=Le>-.5;$.push({x0:ge,z0:Le,sx:.45+Oe*.72,sy:.65+Ie*.65,sz:.45+we*.76,rotY0:de*Math.PI*2,delay:Math.min(.36,(ye-2)*.048+Oe*.06),seed:de,outX:ge/ye*(2.6+Ie*2.8),outZ:Le/ye*(1.2+we*1.4),lowZone:Je,spinX:(Oe-.5)*(Je?.85:1.65),spinY:(Ie-.5)*1.4,spinZ:(we-.5)*(Je?.75:1.55)})}const se=Math.PI*2/oa,K=new _r(a,.028,12,26,se*.82);K.rotateX(Math.PI/2);const ce=new _r(a,.072,10,26,se*.84);ce.rotateX(Math.PI/2);const fe=new _r(a,.042,8,26,se*.86);fe.rotateX(Math.PI/2);const G=new ga({color:new je(3.6,3.85,4.35),transparent:!0,opacity:1,toneMapped:!1}),H=new ga({color:new je("#b8dcff"),transparent:!0,opacity:.24,blending:It,depthWrite:!1,toneMapped:!1}),re=new qt({color:"#1b1f29",roughness:.72,metalness:.24,transparent:!0,opacity:1}),F=[];for(let ue=0;ue<oa;ue++){const de=ue*se,Oe=de+se*.41,Ie=Jt(ue*13.3+5.1),we=Jt(ue*23.7+2.9);F.push({theta0:de,delay:Ie*.14,seed:Ie,dirX:Math.cos(Oe),dirZ:-Math.sin(Oe),liftMul:1.05+we*2.1,tiltX:(Ie-.5)*.72,tiltZ:(we-.5)*.72})}const ae=new Bt(1,1),ve=new Float32Array(ra);ae.setAttribute("aSparkAlpha",new uo(ve,1));const te=new tt({transparent:!0,depthWrite:!1,blending:It,side:Mo,toneMapped:!1,vertexShader:`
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
      `});return{wallGeo:_,wallMat:x,wallSpecs:w,floorGeo:A,floorMat:ee,floorSpecs:$,arcGeo:K,arcGlowGeo:ce,arcFasciaGeo:fe,arcMat:G,arcGlowMat:H,arcFasciaMat:re,arcSpecs:F,blastSparkGeo:ae,blastSparkMat:te}},[f,l,v,b,g,a]);p.useEffect(()=>(ys(),m.current&&(m.current.userData.ignoreHoverRaycast=!0),y.current&&(y.current.userData.ignoreHoverRaycast=!0),()=>{i.dispose(),P.dispose(),E.dispose(),Z.dispose(),Y.dispose(),N.dispose(),X.dispose(),O.dispose(),L.dispose(),B.dispose(),q.dispose(),J.dispose()}),[i,P,E,Z,Y,N,X,O,L,B,q,J]);const T=p.useMemo(()=>new To,[]);return At(_=>{const x=h.current;if(!x)return;const w=e?0:M.studioBreakup,k=w>.002&&w<.985;if(x.visible=k,!k)return;const A=_.clock.elapsedTime,W=V.smoothstep(w,.002,.055),ee=1-V.smoothstep(w,.64,.96),$=W*ee,se=M.qaScrollActive?1:.86+.24*Math.sin(A*42)*(1-w);P.opacity=$,Z.opacity=$,O.opacity=$*se,L.opacity=$*.3*se,B.opacity=$;const K=m.current;if(K){for(let G=0;G<rn;G++){const H=z[G];if(H.inCameraSector&&w>.12){T.position.set(0,50,0),T.scale.setScalar(1e-4),T.updateMatrix(),K.setMatrixAt(G,T.matrix);continue}const re=V.smoothstep(w,H.delay,Math.min(1,H.delay+.58)),F=1-Math.exp(-re*4.1),ae=H.inCameraSector?17.5:8.5+H.seed*9.5,ve=an+F*ae,te=H.outDirX*ve+(H.inCameraSector?H.tanX*F*5.5:0),ue=H.yBase+F*(H.inCameraSector?8.5:2.1+H.seed*4.4),de=H.outDirZ*ve-(H.inCameraSector?0:F*(5.8+H.seed*6.5));T.position.set(te,ue,de),T.rotation.set(H.spinX*F*1.45,H.angle+Math.PI+H.spinY*F*1.35,H.spinZ*F*1.35);const Oe=(1-F*.42)*ee;T.scale.set(H.width*Oe,H.height*Oe,Oe),T.updateMatrix(),K.setMatrixAt(G,T.matrix)}K.instanceMatrix.needsUpdate=!0}const ce=y.current;if(ce){for(let G=0;G<br;G++){const H=S[G],re=V.smoothstep(w,H.delay,Math.min(1,H.delay+.52));if(re<=.001){T.position.set(0,-10,0),T.scale.setScalar(1e-4),T.updateMatrix(),ce.setMatrixAt(G,T.matrix);continue}const F=1-Math.exp(-re*4.2),ae=H.lowZone?Math.sin(Math.min(1,re*1.35)*Math.PI)*(.2+H.seed*.28)+F*.14:Math.sin(Math.min(1,re*1.45)*Math.PI)*(.36+H.seed*.54)+F*(.55+H.seed*.85),ve=H.x0+H.outX*F*1.15,te=.015+ae,ue=H.z0+H.outZ*F*.45-F*(6.8+H.seed*7.8);T.position.set(ve,te,ue),T.rotation.set(H.spinX*F*1.6,H.rotY0+H.spinY*F*1.5,H.spinZ*F*1.6);const de=V.smoothstep(re,0,.1)*(1-F*.42)*ee;T.scale.set(H.sx*de,H.sy*de,H.sz*de),T.updateMatrix(),ce.setMatrixAt(G,T.matrix)}ce.instanceMatrix.needsUpdate=!0}for(let G=0;G<oa;G++){const H=C.current[G];if(!H)continue;const re=U[G],F=V.smoothstep(w,re.delay,Math.min(1,re.delay+.62)),ae=1-Math.exp(-F*3.8);H.position.set(n+re.dirX*ae*(2.1+re.seed*2.6),r+ae*re.liftMul*1.15,u+re.dirZ*ae*1.8-ae*(5.4+re.seed*5.8)),H.rotation.set(re.tiltX*ae*1.3,re.theta0+re.seed*ae*.35,re.tiltZ*ae*1.3)}const fe=I.current;if(fe){const G=q.getAttribute("aSparkAlpha");for(let H=0;H<ra;H++){const re=Jt(H*7.7+1.3),F=Jt(H*13.1+4.9),ae=Jt(H*19.9+8.1),ve=re*Math.PI*2,te=1.9+F*4.8+w*(4.5+ae*6.5),ue=Math.cos(ve)*te,de=.25+ae*2.8+w*(.8+re*1.6),Oe=Math.sin(ve)*te*.7-w*(8.5+F*10),Ie=.32+F*.65,we=.012+ae*.014,Te=Math.sin(Math.min(1,w*1.3)*Math.PI)*(.45+.55*re)*ee;G.setX(H,Te),T.position.set(ue,de,Oe),T.rotation.set(0,Math.PI*.5,(ae-.5)*.3),T.scale.set(Ie,we,1),T.updateMatrix(),fe.setMatrixAt(H,T.matrix)}G.needsUpdate=!0,fe.instanceMatrix.needsUpdate=!0}}),c.jsxs("group",{ref:h,name:"studio-deconstruction-shatter",visible:!1,children:[c.jsx("instancedMesh",{ref:m,args:[i,P,rn],frustumCulled:!1,renderOrder:3}),c.jsx("instancedMesh",{ref:y,args:[E,Z,br],castShadow:!0,receiveShadow:!0,frustumCulled:!1,renderOrder:3}),c.jsx("instancedMesh",{ref:I,args:[q,J,ra],frustumCulled:!1,renderOrder:7}),U.map((_,x)=>c.jsxs("group",{ref:w=>{C.current[x]=w},position:[n,r,u],rotation:[0,_.theta0,0],children:[c.jsx("mesh",{geometry:X,material:B,"position-y":.052}),c.jsx("mesh",{geometry:Y,material:O,"position-y":-.012,renderOrder:5}),c.jsx("mesh",{geometry:N,material:L,"position-y":-.012,renderOrder:6})]},x))]})}const jo=200,Yo=-70,Aa=2,Fr=Math.floor(jo/Aa),nn=Fr*2,Ia=80,sn=jo/Ia,ai=Ia*4,Ln=4,Ca=Math.floor(jo/Ln),ni=Ca*2,Nr=18,Or=Math.floor(jo/Nr),Mr=Or*2,aa=44,na=72;function tr(e){const t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}function sa(e,t){const o=((e-t-Yo)%jo+jo)%jo;return Yo+o}function No(e,t){const a=Math.max(0,Math.abs(e)-5.5)/82;return t*21*Math.pow(a,1.65)}function cn(e,t){const o=Math.abs(e);if(o<=5.5)return 0;const r=(o-5.5)/82,n=t*21*1.65*Math.pow(r,.65)/82;return e>=0?n:-n}function si({reducedMotion:e}){const{camera:t}=Ht(),[o,a,r]=Do([Xe("/hall/concrete_floor_02_Diffuse.jpg"),Xe("/hall/concrete_floor_02_nor_gl.jpg"),Xe("/hall/concrete_floor_02_Rough.jpg")]),n=p.useRef(null),u=p.useRef(null),f=p.useRef(null),l=p.useRef(null),v=p.useRef(null),b=p.useRef(null),g=p.useRef(null),h=p.useRef(null),m=p.useRef(null),y=p.useRef(null),I=p.useRef(null),C=p.useMemo(()=>{for(const K of[o,a,r])K.wrapS=K.wrapT=Ft,K.anisotropy=8,K.needsUpdate=!0;const E=new Bt(76,230);E.rotateX(-Math.PI/2);const Z=new tt({uniforms:{uAlbedo:{value:o},uNormal:{value:a},uRough:{value:r},uTrackDist:{value:0},uReveal:{value:0},uOptics:{value:.85},uCurve:{value:0},uCarPos:{value:new Tt(0,0)},uWheelGlowPos:{value:new Tt(.84,1.17)},uWheelGlowInt:{value:0}},vertexShader:`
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
          float lampStep = ${Nr.toFixed(1)};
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
      `}),S=new Zo(.8,.068,Aa*1.02),Y=new qt({color:"#ffffff",roughness:.62,metalness:.06,envMapIntensity:.85}),N=new Zo(.14,.28,sn*1.06),X=new qt({color:"#5a6372",roughness:.38,metalness:.78,envMapIntensity:1.25}),O=new Zo(.055,2.25,.055),L=new qt({color:"#323946",roughness:.52,metalness:.72,envMapIntensity:.95}),B=new bo(.055,.095,6.4,8),U=new qt({color:"#1b2029",roughness:.52,metalness:.76}),q=new Zo(.72,.14,.32),J=new ga({color:"#ffffff",toneMapped:!1}),T=new Bt(5.6,5.6),_=new tt({transparent:!0,depthWrite:!1,blending:It,vertexShader:`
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
      `}),x=new wn(142,48,28),w=new tt({side:Ea,depthWrite:!1,uniforms:{uReveal:{value:0},uTime:{value:0}},vertexShader:`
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
      `}),k=new Bt(1,1),A=new Float32Array(aa);k.setAttribute("aSprayAlpha",new uo(A,1));const W=new tt({transparent:!0,depthWrite:!1,blending:It,vertexShader:`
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
      `}),ee=new Bt(1,1),$=new Float32Array(na);ee.setAttribute("aStreakAlpha",new uo($,1));const se=new tt({transparent:!0,depthWrite:!1,blending:It,side:Mo,toneMapped:!1,vertexShader:`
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
      `});return{roadGeo:E,roadMat:Z,kGeo:S,kMat:Y,railGeo:N,railMat:X,pGeo:O,pMat:L,lpGeo:B,lpMat:U,lhGeo:q,lhMat:J,lHaloGeo:T,lHaloMat:_,skyGeo:x,skyMat:w,sprayGeo:k,sprayMat:W,streakGeo:ee,streakMat:se}},[o,a,r]);p.useEffect(()=>{ws();const E=u.current;if(E){E.userData.ignoreHoverRaycast=!0;const B=new je("#b61e24"),U=new je("#cfd5de");for(let q=0;q<nn;q++){const J=q%Fr;E.setColorAt(q,J%2===0?B:U)}E.instanceColor&&(E.instanceColor.needsUpdate=!0)}const Z=b.current,S=g.current,Y=new je("#ffbe6e").multiplyScalar(4.2),N=new je("#e2f0ff").multiplyScalar(4),X=new je("#ff9432"),O=new je("#9ecbff");for(let B=0;B<Mr;B++){const U=B<Or;Z?.setColorAt(B,U?Y:N),S?.setColorAt(B,U?X:O)}Z?.instanceColor&&(Z.instanceColor.needsUpdate=!0),S?.instanceColor&&(S.instanceColor.needsUpdate=!0);const L=[f.current,l.current,v.current,b.current,g.current,h.current,m.current];for(const B of L)B&&(B.userData.ignoreHoverRaycast=!0)},[]),p.useEffect(()=>()=>{C.roadGeo.dispose(),C.roadMat.dispose(),C.kGeo.dispose(),C.kMat.dispose(),C.railGeo.dispose(),C.railMat.dispose(),C.pGeo.dispose(),C.pMat.dispose(),C.lpGeo.dispose(),C.lpMat.dispose(),C.lhGeo.dispose(),C.lhMat.dispose(),C.lHaloGeo.dispose(),C.lHaloMat.dispose(),C.skyGeo.dispose(),C.skyMat.dispose(),C.sprayGeo.dispose(),C.sprayMat.dispose(),C.streakGeo.dispose(),C.streakMat.dispose()},[C]);const i=p.useMemo(()=>new To,[]),P=p.useRef({ready:!1,dist:0,curve:0,reveal:0}),z=p.useRef({ready:!1,curve:0,reveal:0});return At(E=>{const Z=n.current;if(!Z)return;const S=M.trackReveal,Y=S>.002;if(Z.visible=Y,!Y){y.current&&(y.current.intensity=0),I.current&&(I.current.intensity=0);return}const N=M.trackDistance,X=M.trackSpeed,O=M.trackCurve,L=E.clock.elapsedTime,B=Yt.position.x,U=Yt.position.z;C.roadMat.uniforms.uTrackDist.value=N,C.roadMat.uniforms.uReveal.value=S,C.roadMat.uniforms.uOptics.value=Math.max(.55,M.scrollOptics),C.roadMat.uniforms.uCurve.value=O,C.roadMat.uniforms.uCarPos.value.set(B,U),C.roadMat.uniforms.uWheelGlowPos.value.set(lo.x,lo.z),C.roadMat.uniforms.uWheelGlowInt.value=lo.intensity,C.skyMat.uniforms.uReveal.value=S,C.skyMat.uniforms.uTime.value=L;const q=!P.current.ready||Math.abs(P.current.dist-N)>.002||Math.abs(P.current.curve-O)>5e-4||Math.abs(P.current.reveal-S)>.001;q&&(P.current.ready=!0,P.current.dist=N,P.current.curve=O,P.current.reveal=S);const J=u.current;if(J&&q){for(let K=0;K<2;K++){const ce=K===0?1:-1,fe=ce*5.76,G=ce*.045;for(let H=0;H<Fr;H++){const re=K*Fr+H,F=sa(Yo+H*Aa,N),ae=No(F,O),ve=Math.atan(cn(F,O));i.position.set(fe+ae,.015,F),i.rotation.set(0,ve,G),i.scale.setScalar(S),i.updateMatrix(),J.setMatrixAt(re,i.matrix)}}J.instanceMatrix.needsUpdate=!0}const T=!z.current.ready||Math.abs(z.current.curve-O)>5e-4||Math.abs(z.current.reveal-S)>.001,_=f.current;if(_&&T){z.current.ready=!0,z.current.curve=O,z.current.reveal=S;let K=0;for(let ce=0;ce<2;ce++){const G=(ce===0?1:-1)*8.45;for(let H=0;H<2;H++){const re=H===0?.38:.78;for(let F=0;F<Ia;F++){const ae=Yo+(F+.5)*sn,ve=No(ae,O),te=Math.atan(cn(ae,O));i.position.set(G+ve,re,ae),i.rotation.set(0,te,0),i.scale.setScalar(S),i.updateMatrix(),_.setMatrixAt(K++,i.matrix)}}}_.instanceMatrix.needsUpdate=!0}const x=l.current;if(x&&q){for(let K=0;K<2;K++){const fe=(K===0?1:-1)*8.65;for(let G=0;G<Ca;G++){const H=K*Ca+G,re=sa(Yo+G*Ln,N),F=No(re,O);i.position.set(fe+F,1.12,re),i.rotation.set(0,0,0),i.scale.setScalar(S),i.updateMatrix(),x.setMatrixAt(H,i.matrix)}}x.instanceMatrix.needsUpdate=!0}const w=v.current,k=b.current,A=g.current;let W=999,ee=999;for(let K=0;K<2;K++){const ce=K===0,fe=ce?9.15:-9.15,G=ce?8.45:-8.45,H=ce?.09:-.09,re=ce?0:Nr*.5;for(let F=0;F<Or;F++){const ae=K*Or+F,ve=sa(Yo+F*Nr+re,N),te=No(ve,O);ce&&Math.abs(ve)<Math.abs(W)&&(W=ve),!ce&&Math.abs(ve)<Math.abs(ee)&&(ee=ve),w&&q&&(i.position.set(fe+te,3.15,ve),i.rotation.set(0,0,H),i.scale.setScalar(S),i.updateMatrix(),w.setMatrixAt(ae,i.matrix)),k&&q&&(i.position.set(G+te,6.22,ve),i.rotation.set(0,0,ce?.25:-.25),i.scale.setScalar(S),i.updateMatrix(),k.setMatrixAt(ae,i.matrix)),A&&(i.position.set(G+te,6.18,ve),i.quaternion.copy(t.quaternion),i.scale.setScalar(S),i.updateMatrix(),A.setMatrixAt(ae,i.matrix))}}if(w&&q&&(w.instanceMatrix.needsUpdate=!0),k&&q&&(k.instanceMatrix.needsUpdate=!0),A&&(A.instanceMatrix.needsUpdate=!0),y.current){y.current.position.set(5.4+No(W,O),4.6,W);const K=Math.exp(-W*W*.018);y.current.intensity=S*(1.8+4.4*K)}if(I.current){I.current.position.set(-5.4+No(ee,O),4.4,ee);const K=Math.exp(-ee*ee*.018);I.current.intensity=S*(1.6+4*K)}const $=h.current;if($){const K=C.sprayGeo.getAttribute("aSprayAlpha"),ce=!e&&X>.15&&S>.15;if($.visible=ce,ce){for(let fe=0;fe<aa;fe++){const G=fe%2===0?1:-1,H=tr(fe*7.1+1.3),re=tr(fe*13.9+5.7),F=((N*.22+H*1)%1+1)%1,ae=U-1.48-F*6.8,ve=B+G*(.82+F*.55+(re-.5)*.28),te=.06+Math.pow(F,.72)*(.48+re*.36),ue=.34+F*1.15,de=V.smoothstep(F,0,.14)*Math.pow(1-F,1.8)*.105*S*Math.min(1,X);K.setX(fe,de),i.position.set(ve,te,ae),i.quaternion.copy(t.quaternion),i.scale.set(ue,ue*.72,1),i.updateMatrix(),$.setMatrixAt(fe,i.matrix)}K.needsUpdate=!0,$.instanceMatrix.needsUpdate=!0}}const se=m.current;if(se){const K=C.streakGeo.getAttribute("aStreakAlpha"),ce=!e&&X>.25&&S>.18;if(se.visible=ce,ce){const G=.45+.55*Math.min(1.4,X);for(let H=0;H<na;H++){const re=tr(H*11.3+2.7),F=tr(H*19.7+6.1),ae=tr(H*29.3+4.3),te=((re*38-N*1.85)%38+38)%38-16,de=(H%2===0?1:-1)*(2.15+F*5.8)+No(te,O),Oe=.22+ae*3.1,Ie=(.95+F*2.15)*G,we=.01+ae*.012,Te=V.smoothstep(te,-16,-9)*(1-V.smoothstep(te,14,22))*(.14+.22*re)*S*Math.min(1,X);K.setX(H,Te),i.position.set(de,Oe,te),i.rotation.set(0,Math.PI*.5,0),i.scale.set(Ie,we,1),i.updateMatrix(),se.setMatrixAt(H,i.matrix)}K.needsUpdate=!0,se.instanceMatrix.needsUpdate=!0}}}),c.jsxs(c.Fragment,{children:[c.jsx("pointLight",{ref:y,color:"#ff9c42",intensity:0,distance:21,decay:2,position:[5.4,4.6,8]}),c.jsx("pointLight",{ref:I,color:"#cbe6ff",intensity:0,distance:21,decay:2,position:[-5.4,4.4,-2]}),c.jsxs("group",{ref:n,name:"midnight-race-track",visible:!1,children:[c.jsx("mesh",{geometry:C.skyGeo,material:C.skyMat,renderOrder:-2,frustumCulled:!1}),c.jsx("mesh",{position:[0,-.009,24],geometry:C.roadGeo,material:C.roadMat,receiveShadow:!0}),c.jsx("instancedMesh",{ref:u,args:[C.kGeo,C.kMat,nn],frustumCulled:!1}),c.jsx("instancedMesh",{ref:f,args:[C.railGeo,C.railMat,ai],frustumCulled:!1}),c.jsx("instancedMesh",{ref:l,args:[C.pGeo,C.pMat,ni],frustumCulled:!1}),c.jsx("instancedMesh",{ref:v,args:[C.lpGeo,C.lpMat,Mr],frustumCulled:!1}),c.jsx("instancedMesh",{ref:b,args:[C.lhGeo,C.lhMat,Mr],frustumCulled:!1}),c.jsx("instancedMesh",{ref:g,args:[C.lHaloGeo,C.lHaloMat,Mr],frustumCulled:!1,renderOrder:5}),c.jsx("instancedMesh",{ref:h,args:[C.sprayGeo,C.sprayMat,aa],visible:!1,frustumCulled:!1,renderOrder:6}),c.jsx("instancedMesh",{ref:m,args:[C.streakGeo,C.streakMat,na],visible:!1,frustumCulled:!1,renderOrder:7})]})]})}const Sr=340,Xo=64;function ko(e){const t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}const mo=[{pts:[[.72,.52,1.72],[1.04,.78,1.38],[1.24,.94,.78],[1.36,.8,.08],[1.44,.44,-.58]],radius:.036,startT:.02,endT:.56,freq:5.5,seed:1.1},{pts:[[.42,.34,2.02],[.86,.56,1.76],[1.16,.68,1.12],[1.34,.5,.36]],radius:.028,startT:0,endT:.48,freq:6.2,seed:2.3},{pts:[[.18,.68,1.48],[.1,.98,.92],[-.08,1.34,.22],[-.24,1.46,-.58],[-.36,1.24,-1.35]],radius:.032,startT:.08,endT:.66,freq:4.8,seed:3.7},{pts:[[-.56,.56,1.66],[-.98,.84,1.22],[-1.24,.96,.52],[-1.38,.74,-.28]],radius:.032,startT:.06,endT:.58,freq:5.1,seed:4.9},{pts:[[.92,.42,.92],[1.32,.54,.42],[1.54,.48,-.26],[1.62,.22,-.96]],radius:.03,startT:.14,endT:.68,freq:6.8,seed:6.1},{pts:[[.88,.78,.54],[1.18,1.06,-.08],[1.34,1.12,-.82],[1.46,.84,-1.56]],radius:.034,startT:.18,endT:.74,freq:5.4,seed:7.4},{pts:[[.96,.76,-.78],[1.34,1.04,-1.26],[1.56,1.08,-1.82],[1.72,.72,-2.38]],radius:.038,startT:.3,endT:.86,freq:5.9,seed:8.8},{pts:[[.84,1.24,-1.84],[1.14,1.44,-2.26],[1.36,1.38,-2.76],[1.52,1.04,-3.22]],radius:.026,startT:.42,endT:.94,freq:7.1,seed:10.2},{pts:[[-.94,.78,-.68],[-1.32,1.08,-1.22],[-1.54,1.06,-1.84],[-1.68,.68,-2.42]],radius:.03,startT:.32,endT:.88,freq:5.6,seed:11.7},{pts:[[.24,1.28,-.28],[.36,1.54,-.96],[.44,1.58,-1.66],[.54,1.34,-2.36]],radius:.025,startT:.24,endT:.82,freq:6.4,seed:13.3}];function ii(e){const t=new _a(e.pts.map(([v,b,g])=>new Pe(v,b,g))),o=44,a=10,r=new bn(t,o,e.radius,a,!1),n=r.attributes.position,u=r.attributes.uv,f=new Pe,l=new Pe;for(let v=0;v<n.count;v++){const b=u.getX(v),g=u.getY(v);t.getPointAt(V.clamp(b,0,1),f);const h=Math.sin(Math.pow(b,.72)*Math.PI),m=.76+.34*Math.sin(b*e.freq*Math.PI+e.seed)*Math.sin(b*Math.PI),y=.84+.28*Math.cos(g*Math.PI*2+b*6),I=Math.max(.06,h*m*y);l.set(n.getX(v)-f.x,n.getY(v)-f.y,n.getZ(v)-f.z),l.multiplyScalar(I),n.setXYZ(v,f.x+l.x,f.y+l.y,f.z+l.z)}return r.computeVertexNormals(),r}function ci({cover:e,reducedMotion:t}){const{camera:o}=Ht(),a=p.useRef(null),r=p.useRef(null),n=p.useRef(null),u=p.useRef(null),f=p.useRef([]),l=p.useMemo(()=>{const I=mo.map(J=>ii(J)),C=mo.map(J=>new tt({transparent:!0,depthWrite:!0,side:Mo,uniforms:{uHead:{value:0},uTail:{value:0},uAlpha:{value:0},uColor:{value:new je("#c2c1b9")},uHighlight:{value:new je("#e4e3db")},uSeed:{value:J.seed}},vertexShader:`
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
          `})),i=new wn(1,8,6),P=new Float32Array(Sr);i.setAttribute("aDropAlpha",new uo(P,1));const z=new tt({transparent:!0,depthWrite:!0,uniforms:{uColor:{value:new je("#c2c1b9")},uHighlight:{value:new je("#e4e3db")}},vertexShader:`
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
      `}),E=mo.map(J=>new _a(J.pts.map(([T,_,x])=>new Pe(T,_,x)))),Z=new Pe,S=new Pe,Y=[];for(let J=0;J<Sr;J++){const T=J%mo.length,_=mo[T],x=E[T],w=ko(J*5.3+1.1),k=ko(J*11.7+4.7),A=ko(J*17.3+9.3),W=ko(J*23.9+2.5),ee=.14+w*.84;x.getPointAt(ee,Z),x.getTangentAt(ee,S).normalize();const $=.04+k*.11,se=Math.sign(Z.x)||1,K=.95+A*2.35,ce=W<.68;Y.push({sx:Z.x+(k-.5)*$,sy:Z.y+(A-.5)*$,sz:Z.z+(W-.5)*$,vx:S.x*K+se*(.45+k*1.15)+(w-.5)*.65,vy:S.y*K+.55+A*1.45,vz:S.z*K-.35+(W-.5)*.55,radius:ce?.0032+A*.0042:.0068+A*.0048,spawnT:V.lerp(_.startT,_.endT-.14,ee*.85),lifeT:.26+W*.32})}const N=new Bt(1,1),X=new Float32Array(Xo),O=new Float32Array(Xo);for(let J=0;J<Xo;J++)O[J]=ko(J*19.3+5.7)*40;N.setAttribute("aMistAlpha",new uo(X,1)),N.setAttribute("aMistSeed",new uo(O,1));const L=new tt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new je("#c2c1b9")},uHighlight:{value:new je("#e4e3db")}},vertexShader:`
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
      `}),B=[];for(let J=0;J<Xo;J++){const T=J%mo.length,_=mo[T],x=E[T],w=ko(J*7.1+3.1),k=ko(J*13.7+5.9),A=ko(J*21.3+2.3),W=.2+w*.72;x.getPointAt(W,Z);const ee=Math.sign(Z.x)||1;B.push({sx:Z.x,sy:Math.max(.18,Z.y),sz:Z.z,vx:ee*(.65+k*.95),vy:.25+A*.55,vz:-.45-w*.55,baseScale:.24+k*.24,growScale:.52+A*.62,spawnT:V.lerp(_.startT,_.endT-.16,W*.8),lifeT:.3+w*.3,rot0:k*Math.PI*2,rotSpeed:(A-.5)*2,seed:w*37})}const U=new Bt(14.5,14.5);U.rotateX(-Math.PI/2);const q=new tt({transparent:!0,depthWrite:!1,blending:It,uniforms:{uProgress:{value:1},uColor:{value:new je("#c2c1b9")},uHighlight:{value:new je("#e4e3db")}},vertexShader:`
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
      `});return{ribbonGeos:I,ribbonMats:C,dropGeo:i,dropMat:z,mistGeo:N,mistMat:L,ringGeo:U,ringMat:q,droplets:Y,mists:B}},[]);p.useEffect(()=>{r.current&&(r.current.userData.ignoreHoverRaycast=!0),n.current&&(n.current.userData.ignoreHoverRaycast=!0),u.current&&(u.current.userData.ignoreHoverRaycast=!0);for(const I of f.current)I&&(I.userData.ignoreHoverRaycast=!0);return()=>{l.ribbonGeos.forEach(I=>I.dispose()),l.ribbonMats.forEach(I=>I.dispose()),l.dropGeo.dispose(),l.dropMat.dispose(),l.mistGeo.dispose(),l.mistMat.dispose(),l.ringGeo.dispose(),l.ringMat.dispose()}},[l]);const v=p.useMemo(()=>new To,[]),b=p.useMemo(()=>new Pe(0,1,0),[]),g=p.useMemo(()=>new Pe,[]),h=p.useMemo(()=>new Wo,[]),m=p.useMemo(()=>new Wo,[]),y=p.useMemo(()=>new Pe(0,0,1),[]);return At(()=>{const I=a.current;if(!I)return;const C=We.progress,i=e&&!t&&We.active&&C>.001&&C<.995&&M.cabinFocus<.15;if(I.visible=i,!i)return;I.position.copy(Yt.position);const P=We.color,z=We.highlightColor;l.dropMat.uniforms.uColor.value.copy(P),l.dropMat.uniforms.uHighlight.value.copy(z),l.mistMat.uniforms.uColor.value.copy(P),l.mistMat.uniforms.uHighlight.value.copy(z),l.ringMat.uniforms.uProgress.value=C,l.ringMat.uniforms.uColor.value.copy(P),l.ringMat.uniforms.uHighlight.value.copy(z);const E=We.direction;for(let N=0;N<mo.length;N++){const X=mo[N],O=f.current[N],L=l.ribbonMats[N];if(!O)continue;const B=(C-X.startT)/Math.max(.01,X.endT-X.startT);if(B<=.001||B>=1){O.visible=!1;continue}O.visible=!0,O.scale.set(E,1,1);const U=Math.min(1.06,Math.pow(B,.56)*1.48),q=Math.max(0,(B-.24)*1.38),J=V.smoothstep(B,0,.1)*(1-V.smoothstep(B,.72,1));L.uniforms.uHead.value=U,L.uniforms.uTail.value=q,L.uniforms.uAlpha.value=J,L.uniforms.uColor.value.copy(P),L.uniforms.uHighlight.value.copy(z)}const Z=8.6,S=r.current;if(S){const N=l.dropGeo.getAttribute("aDropAlpha");for(let X=0;X<Sr;X++){const O=l.droplets[X],L=(C-O.spawnT)/O.lifeT;if(L<=0||L>=1){N.setX(X,0),v.position.set(0,-10,0),v.scale.setScalar(1e-4),v.updateMatrix(),S.setMatrixAt(X,v.matrix);continue}const B=L*.68,U=Math.exp(-B*1.35),q=(1-U)/1.35,J=O.sx*E+O.vx*E*q,T=O.sy+O.vy*B-.5*Z*B*B,_=O.sz+O.vz*q,x=V.smoothstep(L,0,.06)*(1-V.smoothstep(L,.65,1));if(N.setX(X,x),T<=.012){v.position.set(J,.009,_),v.rotation.set(0,0,0);const w=O.radius*(1.85+L*.7);v.scale.set(w,O.radius*.24,w)}else{const w=O.vx*E*U,k=O.vy-Z*B,A=O.vz*U,W=Math.hypot(w,k,A);v.position.set(J,T,_),W>.05?(g.set(w/W,k/W,A/W),h.setFromUnitVectors(b,g),v.quaternion.copy(h)):v.rotation.set(0,0,0);const ee=Math.min(2.35,1+W*.28),$=O.radius*(1.1-L*.32);v.scale.set($,$*ee,$)}v.updateMatrix(),S.setMatrixAt(X,v.matrix)}N.needsUpdate=!0,S.instanceMatrix.needsUpdate=!0}const Y=n.current;if(Y){const N=l.mistGeo.getAttribute("aMistAlpha");for(let X=0;X<Xo;X++){const O=l.mists[X],L=(C-O.spawnT)/O.lifeT;if(L<=0||L>=1){N.setX(X,0),v.position.set(0,-10,0),v.scale.setScalar(1e-4),v.updateMatrix(),Y.setMatrixAt(X,v.matrix);continue}const B=L*.62,U=(1-Math.exp(-B*2.5))/2.5,q=O.sx*E+O.vx*E*U,J=Math.max(.08,O.sy+O.vy*U),T=O.sz+O.vz*U,_=O.baseScale+O.growScale*Math.pow(L,.56),x=V.smoothstep(L,0,.14)*Math.pow(1-L,1.75)*.22;N.setX(X,x),v.position.set(q,J,T),m.setFromAxisAngle(y,O.rot0+O.rotSpeed*B),v.quaternion.copy(o.quaternion).multiply(m),v.scale.set(_,_,1),v.updateMatrix(),Y.setMatrixAt(X,v.matrix)}N.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0}}),c.jsxs("group",{ref:a,name:"paint-liquid-splash-fx",visible:!1,children:[mo.map((I,C)=>c.jsx("mesh",{ref:i=>{f.current[C]=i},geometry:l.ribbonGeos[C],material:l.ribbonMats[C],visible:!1,frustumCulled:!1,renderOrder:7},`ribbon-${C}`)),c.jsx("instancedMesh",{ref:r,args:[l.dropGeo,l.dropMat,Sr],frustumCulled:!1,renderOrder:8}),c.jsx("instancedMesh",{ref:n,args:[l.mistGeo,l.mistMat,Xo],frustumCulled:!1,renderOrder:6}),c.jsx("mesh",{ref:u,geometry:l.ringGeo,material:l.ringMat,position:[0,.011,0],renderOrder:4})]})}const ln=[-.55,-.18,.18,.55],un={none:[.48,.76,1.12],body:[.58,.76,.62],"wheel-front-l":[.84,.34,1.17],"wheel-front-r":[-.84,.34,1.17],"wheel-rear-l":[.84,.34,-1.28],"wheel-rear-r":[-.84,.34,-1.28],hood:[.02,.78,1.48],"door-l":[.86,.66,.04],"door-r":[-.86,.66,.04],"drs-engine":[.04,1.18,-2.02],"optics-front":[.68,.64,1.72]};function li(e){const t=e.name||"",o=new Set;let a=e;for(;a;)a.name&&o.add(a.name),a=a.parent;return o.has("Wheel_Node_FR")?"wheel-front-l":o.has("Wheel_Node_FL")?"wheel-front-r":t.startsWith("Wheel_RL_")?"wheel-rear-l":t.startsWith("Wheel_RR_")?"wheel-rear-r":o.has("Node_Hood")?"hood":o.has("Node_Door_L")?"door-l":o.has("Node_Door_R")?"door-r":o.has("Node_Wind_DRS")||o.has("Aero_Engine_Fans_Carbon")||o.has("Node_Light_Rear")||o.has("Exterior_ExhaustTips_Dynamic")||t.startsWith("Aero_Wing_Upper_")||t.startsWith("Exterior_Badges_Wing_")?"drs-engine":o.has("Node_Light_Front")?"optics-front":"none"}function ui(e,t,o,a){const r=t.get(e)??"none";if(r!=="none")return r;const{x:n,y:u,z:f}=o,l=Math.abs(n),v=e.name||"";if(f>1.46&&l>.44&&u>.32&&u<.88)return"optics-front";const b=v.includes("Underbody")||v.includes("Suspension")||v.includes("Powertrain")||v.includes("LowerAero");if(l>.42&&u<.68){const g=Math.hypot(f-1.168,u-.315),h=Math.hypot(f+1.287,u-.31);if(g<(b?.42:.36))return n>=0?"wheel-front-l":"wheel-front-r";if(h<(b?.42:.36))return n>=0?"wheel-rear-l":"wheel-rear-r"}return l<.68&&f>.72&&f<2.12&&u>.46?"hood":f<-1.52&&(u>.62||l<.42)?"drs-engine":v.includes("Interior")||v.includes("Seats")||v.includes("Windows_Cabin")||v.includes("SteeringWheel")?a==="door-l"||a==="door-r"?a:n>=0?"door-l":"door-r":f>-.78&&f<.66&&l>.64&&u>.22&&u<1.08?n>=0?"door-l":"door-r":"body"}function fi(e){switch(e){case"wheel-front-l":case"wheel-rear-l":return{kind:"car-wheel",pan:.24};case"wheel-front-r":case"wheel-rear-r":return{kind:"car-wheel",pan:-.24};case"hood":return{kind:"car-hood",pan:-.06};case"door-l":return{kind:"car-door",pan:.26};case"door-r":return{kind:"car-door",pan:-.26};case"drs-engine":return{kind:"car-drs",pan:.32};case"optics-front":return{kind:"car-optics",pan:-.18};default:return{kind:"car-enter",pan:0}}}function di({cover:e,vehicleReady:t,pointerRef:o,reducedMotion:a}){const{camera:r,gl:n}=Ht(),u=p.useMemo(()=>Ps(),[]),f=p.useMemo(()=>new Jn,[]),l=p.useMemo(()=>new Tt,[]),v=p.useMemo(()=>new Ro,[]),b=p.useMemo(()=>new Ro,[]),g=p.useMemo(()=>new Ro,[]),h=p.useMemo(()=>new Pe,[]),m=p.useMemo(()=>new Pe,[]),y=p.useMemo(()=>[],[]),I=p.useRef([]),C=p.useRef(new Map),i=p.useRef(null),P=p.useRef({x:99,y:99,elapsed:0}),z=p.useRef(!1),E=p.useRef("none"),Z=p.useRef(-1),S=p.useRef("");return p.useEffect(()=>()=>{_s(),n.domElement.style.cursor==="pointer"&&(n.domElement.style.cursor="")},[n]),At((Y,N)=>{const X=Math.min(N,.05),O=e&&t&&Ao.current<.032;if(u&&O){if(Q.qaOverrideActive=!0,Q.qaAmount=u.amount,u.mode==="car"){Q.target="car",Q.carHovered=!0,Q.carEnergy=u.amount,Q.carZone=u.carZone,Q.carSweepProgress=1.5;const[x,w,k]=un[u.carZone]??un.body;Q.carHitWorld.set(x,w,k),Q.carHitRaw.set(x,w,k),Q.carHitAngle=Math.atan2(x,k);for(let A=0;A<Zt.length;A++){const W=Zt[A];Q.carZoneEnergy[W]=u.carZone===W?u.amount:0}Q.carOpticsEnergy=u.carZone==="optics-front"?u.amount:0,Q.hoveredStoneIndex=-1;for(let A=0;A<4;A++)Q.qaStoneMask[A]=!1,Q.stoneEnergy[A]=0}else{Q.target="stone",Q.carHovered=!1,Q.carEnergy=0,Q.carZone="none",Q.carOpticsEnergy=0,Q.carSweepProgress=1.5;for(let A=0;A<Zt.length;A++)Q.carZoneEnergy[Zt[A]]=0;const x=u.stoneIndices[0]??-1;Q.hoveredStoneIndex=x;const w=[[-.36,1.16],[.24,1.38],[.18,1.58],[.36,1.32]],k=new URLSearchParams(window.location.search).has("hx");for(let A=0;A<4;A++){const W=u.stoneIndices.includes(A);Q.qaStoneMask[A]=W,Q.stoneEnergy[A]=W?u.amount:0;const[ee,$]=w[A],se=k?u.cursorLocalX:ee,K=k?u.cursorLocalY:$;Q.stoneHitLocal[A].set(se,K,.22),Q.stoneCursorLocal[A].set(se,K,.22)}if(x!==-1){const A=Vt.stoneMeshes[x];A&&(m.copy(Q.stoneCursorLocal[x]),A.localToWorld(m),Q.stoneHitWorld.copy(m))}}return}if(Q.qaOverrideActive=!1,Vt.carRoot!==i.current){i.current=Vt.carRoot,I.current=[];const x=new Map;Vt.carRoot&&Vt.carRoot.traverse(w=>{w instanceof Kt&&w.visible&&!w.userData?.ignoreHoverRaycast&&(I.current.push(w),x.set(w,li(w)))}),C.current=x}let L=!1,B="none",U=-1;if(O&&!a&&Q.pointerInside&&!Q.overUI&&!Q.isDragging){const x=o.current.x,w=o.current.y,k=Y.clock.elapsedTime;if(Math.abs(x-P.current.x)>.0012||Math.abs(w-P.current.y)>.0012||k-P.current.elapsed>.05){P.current.x=x,P.current.y=w,P.current.elapsed=k,l.set(x,w),f.setFromCamera(l,r);const ee=Vt.carRoot;if(ee&&I.current.length>0&&(v.setFromObject(ee),v.expandByScalar(.08),f.ray.intersectsBox(v))){if(y.length=0,f.intersectObjects(I.current,!1,y),y.length>0){L=!0;const $=y[0];Q.carHitRaw.copy($.point),Q.carHitAngle=Math.atan2($.point.x,$.point.z),h.copy($.point),ee.worldToLocal(h),B=ui($.object,C.current,h,E.current)}else if(E.current==="wheel-front-l"||E.current==="wheel-front-r"||E.current==="wheel-rear-l"||E.current==="wheel-rear-r"){const $=E.current==="wheel-front-l"||E.current==="wheel-front-r",se=E.current==="wheel-front-l"||E.current==="wheel-rear-l",K=se?1:-1,ce=$?1.168:-1.287;b.min.set(se?.56:-1.28,.02,ce-.36),b.max.set(se?1.28:-.56,.7,ce+.36),b.applyMatrix4(ee.matrixWorld),f.ray.intersectsBox(b)&&(L=!0,B=E.current,Q.carHitRaw.set(K*.88,.34,ce),Q.carHitAngle=Math.atan2(K*.88,ce))}}if(!L){const $=Vt.stoneMeshes;let se=1/0,K=-1,ce=null;for(let fe=0;fe<4;fe++){const G=$[fe];!G||!G.visible||!Q.stoneLanded[fe]||(G.geometry.boundingBox||G.geometry.computeBoundingBox(),!(G.geometry.boundingBox&&(g.copy(G.geometry.boundingBox).applyMatrix4(G.matrixWorld),g.expandByScalar(.06),!f.ray.intersectsBox(g)))&&(y.length=0,f.intersectObject(G,!1,y),y.length>0&&y[0].distance<se&&(se=y[0].distance,K=fe,ce=y[0].point)))}if(K!==-1&&ce){U=K;const fe=$[K];h.copy(ce),fe.worldToLocal(h),Q.stoneHitLocal[K].copy(h),Q.stoneEnergy[K]<.05&&Q.stoneCursorLocal[K].copy(h),Q.stoneHitWorld.lerp(ce,.35)}}}else L=Q.carHovered,B=Q.carZone,U=Q.hoveredStoneIndex}if(Q.carHovered=L,Q.carZone=L?B:"none",Q.hoveredStoneIndex=U,Q.target=L?"car":U!==-1?"stone":"none",L&&!z.current&&(Q.carSweepProgress=0,Q.carHitWorld.copy(Q.carHitRaw)),B!==E.current)if(L&&B!=="none"){const x=fi(B);(B!=="body"||!z.current)&&gr(x.kind,x.pan)}else!L&&z.current&&gr("car-settle",0);z.current=L,E.current=L?B:"none",U!==-1&&Z.current!==U?gr("stone-crack",ln[U]??0):U===-1&&Z.current!==-1&&gr("stone-settle",ln[Z.current]??0),Z.current=U;const J=L?1:0,T=L?4.8:3.2;Q.carEnergy=V.damp(Q.carEnergy,J,T,X),Q.carSweepProgress<1.35&&(Q.carSweepProgress+=X*1.32),Q.carHitWorld.lerp(Q.carHitRaw,1-Math.exp(-X*11));for(let x=0;x<Zt.length;x++){const w=Zt[x],k=L&&B===w&&O&&!a,A=k?1:0,W=k?6.2:4.2,ee=V.damp(Q.carZoneEnergy[w],A,W,X);Q.carZoneEnergy[w]=ee<5e-4&&!k?0:ee}Q.carOpticsEnergy=Q.carZoneEnergy["optics-front"];for(let x=0;x<4;x++){Q.qaStoneMask[x]=!1;const w=U===x&&O&&!a,k=w?1:0,A=w?5.6:4.2;Q.stoneEnergy[x]=V.damp(Q.stoneEnergy[x],k,A,X),w&&Q.stoneCursorLocal[x].lerp(Q.stoneHitLocal[x],1-Math.exp(-X*20))}const _=!O||Q.isDragging?"":U!==-1||L?"pointer":"";_!==S.current&&(S.current=_,n.domElement.style.cursor=_)}),null}function vo(e,t){const o=Math.sin(e*127.1+t*311.7)*43758.5453123;return o-Math.floor(o)}function pi(e=256){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d");if(o){const r=o.createImageData(e,e),n=r.data;for(let u=0;u<e;u++)for(let f=0;f<e;f++){const l=(u*e+f)*4,v=vo(f,u)*2-1,b=vo(f+73,u+151)*2-1;n[l]=Math.round(128+v*18),n[l+1]=Math.round(128+b*18),n[l+2]=250,n[l+3]=255}o.putImageData(r,0,0)}const a=new eo(t);return a.wrapS=Ft,a.wrapT=Ft,a.repeat.set(28,28),a.colorSpace=Co,a.needsUpdate=!0,a}function hi(e=256){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),a=document.createElement("canvas");a.width=e,a.height=e;const r=a.getContext("2d"),n=document.createElement("canvas");n.width=e,n.height=e;const u=n.getContext("2d");if(o&&r&&u){const b=o.createImageData(e,e),g=r.createImageData(e,e),h=u.createImageData(e,e),m=b.data,y=g.data,I=h.data,C=e/8;for(let i=0;i<e;i++)for(let P=0;P<e;P++){const z=Math.floor(P/C),E=Math.floor(i/C),Z=P%C/C,S=i%C/C,N=(z+E&3)<2,X=N?Z:S,O=N?S:Z,L=Math.sin(X*Math.PI),B=.72+.28*Math.sin(O*Math.PI),U=.94+.06*Math.sin(O*Math.PI*10),q=N?24+54*Math.pow(L,.75)*B*U:15+22*Math.pow(L,.85)*B*U,J=Math.max(10,Math.min(115,Math.round(q*.98))),T=Math.max(10,Math.min(118,Math.round(q*1))),_=Math.max(12,Math.min(126,Math.round(q*1.05))),x=Math.round(N?92+(1-L)*76:142+(1-L)*74),w=N?Math.cos(Z*Math.PI)*38:Math.cos(S*Math.PI)*10,k=N?Math.cos(S*Math.PI)*10:Math.cos(Z*Math.PI)*38,A=(i*e+P)*4;m[A]=J,m[A+1]=T,m[A+2]=_,m[A+3]=255,y[A]=x,y[A+1]=x,y[A+2]=x,y[A+3]=255,I[A]=Math.max(0,Math.min(255,Math.round(128+w))),I[A+1]=Math.max(0,Math.min(255,Math.round(128+k))),I[A+2]=242,I[A+3]=255}o.putImageData(b,0,0),r.putImageData(g,0,0),u.putImageData(h,0,0)}const f=new eo(t),l=new eo(a),v=new eo(n);for(const b of[f,l,v])b.wrapS=Ft,b.wrapT=Ft,b.repeat.set(2.4,2.4),b.anisotropy=8,b.needsUpdate=!0;return f.colorSpace=to,l.colorSpace=Co,v.colorSpace=Co,{albedo:f,roughness:l,normal:v}}function mi(e=256){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d");if(o){const r=o.createImageData(e,e),n=r.data;for(let u=0;u<e;u++)for(let f=0;f<e;f++){const l=(u*e+f)*4,v=(vo(f,u)-.5)*26,b=(vo(f+41,u+97)-.5)*26,g=Math.sin(u/e*Math.PI*32)*10;n[l]=Math.max(0,Math.min(255,Math.round(128+v))),n[l+1]=Math.max(0,Math.min(255,Math.round(128+b+g))),n[l+2]=246,n[l+3]=255}o.putImageData(r,0,0)}const a=new eo(t);return a.wrapS=Ft,a.wrapT=Ft,a.repeat.set(10,10),a.colorSpace=Co,a.needsUpdate=!0,a}function vi(e=512){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d");if(o){o.fillStyle="#747474",o.fillRect(0,0,e,e);for(let u=0;u<160;u++){const f=vo(u,1.3)*e,l=vo(u,7.9)*e,v=26+vo(u,19.7)*84,b=Math.round(114+(vo(u,41.1)-.5)*52),g=o.createRadialGradient(f,l,2,f,l,v);g.addColorStop(0,`rgba(${b}, ${b}, ${b}, 0.24)`),g.addColorStop(1,`rgba(${b}, ${b}, ${b}, 0)`),o.fillStyle=g,o.beginPath(),o.arc(f,l,v,0,Math.PI*2),o.fill()}const r=o.getImageData(0,0,e,e),n=r.data;for(let u=0;u<n.length;u+=4){const f=(vo(u*.13,u*.29)-.5)*14,l=Math.max(78,Math.min(156,Math.round(n[u]+f)));n[u]=l,n[u+1]=l,n[u+2]=l}o.putImageData(r,0,0)}const a=new eo(t);return a.wrapS=Ft,a.wrapT=Ft,a.repeat.set(5,5),a.colorSpace=Co,a.needsUpdate=!0,a}function gi(e=512,t=1024){const o=document.createElement("canvas");o.width=e,o.height=t;const a=o.getContext("2d");if(a){a.clearRect(0,0,e,t),a.save(),a.translate(e*.5,t*.5),a.scale(1,t/e);const n=a.createRadialGradient(0,0,e*.08,0,0,e*.43);n.addColorStop(0,"rgba(0, 0, 0, 0.94)"),n.addColorStop(.52,"rgba(0, 0, 0, 0.74)"),n.addColorStop(.78,"rgba(0, 0, 0, 0.24)"),n.addColorStop(1,"rgba(0, 0, 0, 0.0)"),a.fillStyle=n,a.beginPath(),a.arc(0,0,e*.44,0,Math.PI*2),a.fill(),a.restore()}const r=new eo(o);return r.colorSpace=to,r.needsUpdate=!0,r}function xi(e=1024){const t=document.createElement("canvas");t.width=e,t.height=e;const o=t.getContext("2d"),a=document.createElement("canvas");a.width=e,a.height=e;const r=a.getContext("2d"),n=e*.5,u=e*.5,f=e*.49;if(o&&r){o.fillStyle="#aeb5c0",o.fillRect(0,0,e,e),r.fillStyle="#5a5a5a",r.fillRect(0,0,e,e);for(let m=f*.46;m<f*.99;m+=1.5){const y=(vo(m*.7,5.1)-.5)*44,I=Math.sin(m*.16)*16,C=Math.max(115,Math.min(228,Math.round(172+y+I)));o.strokeStyle=`rgb(${C}, ${C+2}, ${C+6})`,o.lineWidth=1.6,o.beginPath(),o.arc(n,u,m,0,Math.PI*2),o.stroke();const i=Math.max(54,Math.min(132,Math.round(84-y*.55)));r.strokeStyle=`rgb(${i}, ${i}, ${i})`,r.lineWidth=1.6,r.beginPath(),r.arc(n,u,m,0,Math.PI*2),r.stroke()}for(let m=0;m<16;m++){const y=m/16*Math.PI*2,I=(m+.55)/16*Math.PI*2;o.fillStyle=m%2===0?"rgba(255, 255, 255, 0.045)":"rgba(18, 20, 26, 0.05)",o.beginPath(),o.moveTo(n,u),o.arc(n,u,f,y,I),o.closePath(),o.fill()}const b=14;for(let m=0;m<b;m++){const y=m/b*Math.PI*2;for(let I=0;I<5;I++){const C=I/4,i=f*(.55+C*.36),P=y+C*.24,z=n+Math.cos(P)*i,E=u+Math.sin(P)*i,Z=e*.0085;o.fillStyle="#c4cbd6",o.beginPath(),o.arc(z,E,Z*1.28,0,Math.PI*2),o.fill(),o.fillStyle="#090a0d",o.beginPath(),o.arc(z,E,Z,0,Math.PI*2),o.fill(),r.fillStyle="#e8e8e8",r.beginPath(),r.arc(z,E,Z*1.05,0,Math.PI*2),r.fill()}}const g=f*.48,h=o.createRadialGradient(n,u,g*.2,n,u,g);h.addColorStop(0,"#1e2127"),h.addColorStop(.84,"#2c3038"),h.addColorStop(1,"#101216"),o.fillStyle=h,o.beginPath(),o.arc(n,u,g,0,Math.PI*2),o.fill(),r.fillStyle="#9a9a9a",r.beginPath(),r.arc(n,u,g,0,Math.PI*2),r.fill();for(let m=0;m<10;m++){const y=m/10*Math.PI*2,I=n+Math.cos(y)*(g*.94),C=u+Math.sin(y)*(g*.94);o.fillStyle="#adb4bf",o.beginPath(),o.arc(I,C,e*.012,0,Math.PI*2),o.fill(),o.fillStyle="#191c22",o.beginPath(),o.arc(I,C,e*.0055,0,Math.PI*2),o.fill()}o.strokeStyle="#3c4048",o.lineWidth=e*.012,o.beginPath(),o.arc(n,u,f*.99,0,Math.PI*2),o.stroke()}const l=new eo(t);l.colorSpace=to,l.anisotropy=8,l.needsUpdate=!0;const v=new eo(a);return v.colorSpace=Co,v.anisotropy=8,v.needsUpdate=!0,{diffuse:l,roughness:v}}function yi(){const o=document.createElement("canvas");o.width=1024,o.height=384;const a=o.getContext("2d");if(a){a.fillStyle="#040609",a.fillRect(0,0,1024,384);const n=a.createLinearGradient(0,0,0,384);n.addColorStop(0,"#0a0f18"),n.addColorStop(.18,"#05070b"),n.addColorStop(1,"#030406"),a.fillStyle=n,a.fillRect(0,0,1024,384),a.strokeStyle="rgba(255, 255, 255, 0.14)",a.lineWidth=1.5,a.beginPath(),a.moveTo(28,62),a.lineTo(996,62),a.moveTo(318,82),a.lineTo(318,354),a.moveTo(712,82),a.lineTo(712,354),a.stroke(),a.font='600 18px "JetBrains Mono", monospace',a.fillStyle="#8cbef5",a.textAlign="left",a.fillText("TRACK PRECISION · WEISSACH",34,42),a.font='700 26px "JetBrains Mono", monospace',a.fillStyle="#f5f8fc",a.textAlign="center",a.fillText("LAP 01   6:49.328",1024*.5,44),a.font='600 17px "JetBrains Mono", monospace',a.fillStyle="#ff3d3d",a.textAlign="right",a.fillText("DRS ACTIVE",990,42),a.strokeStyle="rgba(180, 206, 240, 0.34)",a.lineWidth=2,a.beginPath(),a.roundRect(126,118,88,186,26),a.stroke(),a.strokeStyle="rgba(255, 255, 255, 0.14)",a.beginPath(),a.roundRect(142,158,56,84,14),a.stroke();const u=[{x:108,y:152,bar:"2.0",temp:"88°C",align:"right"},{x:232,y:152,bar:"2.0",temp:"87°C",align:"left"},{x:108,y:274,bar:"2.1",temp:"92°C",align:"right"},{x:232,y:274,bar:"2.1",temp:"91°C",align:"left"}];for(const b of u)a.fillStyle="#3890f5",a.fillRect(b.align==="right"?115:217,b.y-24,9,44),a.textAlign=b.align,a.font='700 24px "JetBrains Mono", monospace',a.fillStyle="#ffffff",a.fillText(b.bar,b.x-(b.align==="right"?6:-6),b.y-4),a.font='500 16px "JetBrains Mono", monospace',a.fillStyle="#89c0ff",a.fillText(b.temp,b.x-(b.align==="right"?6:-6),b.y+18);a.textAlign="center",a.font='500 14px "JetBrains Mono", monospace',a.fillStyle="rgba(220, 230, 245, 0.58)",a.fillText("MICHELIN CUP 2 R · BAR / °C",170,344);const f=[[412,296],[374,266],[362,224],[386,178],[438,152],[486,122],[546,108],[608,122],[652,156],[662,198],[626,222],[588,206],[562,246],[526,274],[472,294],[412,296]];a.strokeStyle="rgba(232, 240, 252, 0.88)",a.lineWidth=4.5,a.lineJoin="round",a.lineCap="round",a.beginPath(),f.forEach(([b,g],h)=>h===0?a.moveTo(b,g):a.lineTo(b,g)),a.stroke(),a.strokeStyle="#ff3838",a.lineWidth=5.5,a.beginPath();for(let b=4;b<=8;b++){const[g,h]=f[b];b===4?a.moveTo(g,h):a.lineTo(g,h)}a.stroke(),a.fillStyle="#ffffff",a.beginPath(),a.arc(608,122,8.5,0,Math.PI*2),a.fill(),a.strokeStyle="#ff3838",a.lineWidth=3,a.stroke(),a.textAlign="center",a.font='600 15px "JetBrains Mono", monospace',a.fillStyle="rgba(220, 232, 248, 0.72)",a.fillText("NÜRBURGRING NORDSCHLEIFE · 20.8 KM",515,344);const l=868,v=204;for(const b of[34,68,100])a.strokeStyle=b===100?"rgba(255, 255, 255, 0.34)":"rgba(255, 255, 255, 0.14)",a.lineWidth=1.5,a.beginPath(),a.arc(l,v,b,0,Math.PI*2),a.stroke();a.strokeStyle="rgba(255, 255, 255, 0.16)",a.beginPath(),a.moveTo(l-106,v),a.lineTo(l+106,v),a.moveTo(l,v-106),a.lineTo(l,v+106),a.stroke(),a.fillStyle="rgba(255, 56, 56, 0.24)",a.beginPath(),a.arc(l+42,v-26,22,0,Math.PI*2),a.fill(),a.fillStyle="#ff3838",a.beginPath(),a.arc(l+42,v-26,7.5,0,Math.PI*2),a.fill(),a.font='700 20px "JetBrains Mono", monospace',a.fillStyle="#f5f8fc",a.fillText("1.72 G  MAX",l,344)}const r=new eo(o);return r.colorSpace=to,r.anisotropy=8,r.needsUpdate=!0,r}function wi(){const o=document.createElement("canvas");o.width=1024,o.height=288;const a=o.getContext("2d");a&&(a.fillStyle="#030508",a.fillRect(0,0,1024,288),a.strokeStyle="rgba(235, 242, 255, 0.22)",a.lineWidth=2,a.beginPath(),a.arc(178,152,98,Math.PI*.78,Math.PI*2.22),a.stroke(),a.strokeStyle="#5eb0ff",a.lineWidth=5,a.beginPath(),a.arc(178,152,98,Math.PI*.78,Math.PI*1.72),a.stroke(),a.textAlign="center",a.font='700 44px "JetBrains Mono", monospace',a.fillStyle="#ffffff",a.fillText("94°C",178,158),a.font='600 15px "JetBrains Mono", monospace',a.fillStyle="#8cc2ff",a.fillText("OIL TEMP",178,186),a.fillStyle="rgba(230, 238, 250, 0.65)",a.fillText("H2O 89°C · 4.2 BAR",178,224),["#3ad96a","#3ad96a","#3ad96a","#f2c94c","#f2c94c","#ff3b30","#ff3b30","#ff3b30"].forEach((u,f)=>{a.fillStyle=u,a.beginPath(),a.roundRect(708+f*32,34,22,10,4),a.fill()}),a.strokeStyle="rgba(235, 242, 255, 0.22)",a.lineWidth=2,a.beginPath(),a.arc(844,158,98,Math.PI*.78,Math.PI*2.22),a.stroke(),a.strokeStyle="#ff3838",a.lineWidth=5,a.beginPath(),a.arc(844,158,98,Math.PI*.78,Math.PI*1.94),a.stroke(),a.textAlign="center",a.font='800 54px "JetBrains Mono", monospace',a.fillStyle="#ffffff",a.fillText("284",844,162),a.font='600 16px "JetBrains Mono", monospace',a.fillStyle="rgba(220, 232, 248, 0.72)",a.fillText("KM/H · PDK 4",844,192),a.fillStyle="#ff4646",a.font='700 16px "JetBrains Mono", monospace',a.fillText("TRACK · DRS",844,224));const r=new eo(o);return r.colorSpace=to,r.anisotropy=8,r.needsUpdate=!0,r}function bi(){const t=document.createElement("canvas");t.width=512,t.height=512;const o=t.getContext("2d"),a=512*.5,r=512*.5;if(o){o.fillStyle="#08090c",o.fillRect(0,0,512,512),o.strokeStyle="rgba(235, 240, 248, 0.35)",o.lineWidth=6,o.beginPath(),o.arc(a,r,220,0,Math.PI*2),o.stroke();for(let u=0;u<60;u++){const f=u/60*Math.PI*2-Math.PI*.5,l=u%5===0,v=l?176:196,b=214;o.strokeStyle=u===0?"#ff3232":l?"#f4f7fc":"rgba(220, 228, 240, 0.48)",o.lineWidth=u===0?8:l?5:2,o.beginPath(),o.moveTo(a+Math.cos(f)*v,r+Math.sin(f)*v),o.lineTo(a+Math.cos(f)*b,r+Math.sin(f)*b),o.stroke()}o.strokeStyle="#ff3030",o.lineWidth=7,o.lineCap="round",o.beginPath(),o.moveTo(a-28,r+16),o.lineTo(a+148,r-86),o.stroke(),o.fillStyle="#d8dee8",o.beginPath(),o.arc(a,r,14,0,Math.PI*2),o.fill()}const n=new eo(t);return n.colorSpace=to,n.anisotropy=4,n.needsUpdate=!0,n}function Fn(){const e=pi(),t=hi(),o=mi(),a=vi(),r=gi(),n=xi(),u=yi(),f=wi(),l=bi();return{metallicFlakeNormal:e,carbonWeaveAlbedo:t.albedo,carbonWeaveRoughness:t.roughness,carbonWeaveNormal:t.normal,tireRubberNormal:o,studioFloorRoughness:a,chassisContactShadow:r,brakeDiscBrushed:n.diffuse,brakeDiscRoughness:n.roughness,pcmTelemetryScreen:u,clusterDigitalScreen:f,sportChronoDial:l,dispose:()=>{e.dispose(),t.albedo.dispose(),t.roughness.dispose(),t.normal.dispose(),o.dispose(),a.dispose(),r.dispose(),n.diffuse.dispose(),n.roughness.dispose(),u.dispose(),f.dispose(),l.dispose()}}}const Mi=`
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
`,Si=`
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
`;function Ri(e,t){return new tt({vertexShader:Mi,fragmentShader:Si,uniforms:{uTime:{value:0},uPixelRatio:{value:Math.min(2,e)},uPointer:{value:new Tt(0,0)},uAccent:t??{value:new je("#e0a25e")},uRingY:{value:2.4},uIgnition:{value:1},uShockOrigin:{value:new Pe(-2,.1,-2.9)},uShockEnergy:{value:0},uWindPhase:{value:0},uWindStrength:{value:0}},transparent:!0,depthWrite:!1,blending:It,fog:!1})}function Ai(){const e=p.useMemo(()=>({front:{value:0},rear:{value:0},lift:{value:1}}),[]);return At(()=>{const{split:t,lift:o}=hr();e.front.value=1.22*1.22*fr(t,.3,.72),e.rear.value=1.22*1.22*fr(t,.34,.76),e.lift.value=o}),c.jsxs("mesh",{"rotation-x":-Math.PI/2,renderOrder:-1,children:[c.jsx("planeGeometry",{args:[12,12]}),c.jsx("shaderMaterial",{transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
      `})]})}const Ci=`
  varying vec2 floorPoint;
  void main() {
    floorPoint = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,ki=`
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
`;function Ei({progress:e}){const t=p.useRef(null),o=p.useRef(null),a=p.useMemo(()=>({progress:{value:0}}),[]);return At(()=>{t.current&&(t.current.uniforms.progress.value=e.current),o.current&&(o.current.visible=e.current>.001)}),c.jsxs("mesh",{ref:o,rotation:[-Math.PI/2,0,0],position:[0,.007,0],renderOrder:3,children:[c.jsx("planeGeometry",{args:[7.1,7.1]}),c.jsx("shaderMaterial",{ref:t,transparent:!0,depthWrite:!1,uniforms:a,vertexShader:Ci,fragmentShader:ki})]})}function Pi(e){const t=new Pa,o=new Float32Array(e*3),a=new Float32Array(e),r=new Float32Array(e);for(let n=0;n<e;n++){const u=Math.sin(n*12.9898+1.1)*43758.5453,f=Math.sin(n*78.233+2.3)*43758.5453,l=Math.sin(n*39.425+3.7)*43758.5453,v=Math.sin(n*91.117+5.1)*43758.5453,b=u-Math.floor(u),g=f-Math.floor(f),h=l-Math.floor(l),m=v-Math.floor(v);if(n<e*.5){const y=b*Math.PI*2,I=1.2+Math.sqrt(h)*4.8;o[n*3]=.2+Math.cos(y)*I,o[n*3+1]=.25+g*2.35,o[n*3+2]=-1.1+Math.sin(y)*I}else n<e*.8?(o[n*3]=-6.8+b*8.2,o[n*3+1]=.16+g*2.1,o[n*3+2]=-8.6+h*6.8):(o[n*3]=-2.4+b*4.8,o[n*3+1]=.14+g*1.45,o[n*3+2]=1.6+h*3.8);a[n]=.55+m*1.05,r[n]=b*Math.PI*2}return t.setAttribute("position",new Qt(o,3)),t.setAttribute("aScale",new Qt(a,1)),t.setAttribute("aPhase",new Qt(r,1)),t}function _i({cover:e,explodeProgressRef:t}){const o=Do(Xe("/hall/porsche_cycles_shadow.png")),a=p.useRef(null),r=p.useRef(null);return p.useEffect(()=>{o.colorSpace=to,o.anisotropy=4,o.needsUpdate=!0},[o]),At(()=>{if(!r.current||!a.current)return;const n=e?hr().lift:t.current,u=Math.max(M.trackReveal,M.studioBreakup),f=1-V.smoothstep(u,.05,.72),l=V.lerp(.99,.16,n)*f;a.current.visible=l>.01,Math.abs(r.current.opacity-l)>.002&&(r.current.opacity=l)}),c.jsxs("mesh",{ref:a,rotation:[-Math.PI/2,0,0],position:[0,.002,0],renderOrder:2,children:[c.jsx("planeGeometry",{args:[7.4,7.4]}),c.jsx("meshBasicMaterial",{ref:r,map:o,transparent:!0,opacity:.96,depthWrite:!1,fog:!1})]})}function Ti({cover:e,quality:t,vehicleReady:o,explodeProgressRef:a,pointerRef:r,reducedMotion:n}){const{gl:u,size:f}=Ht(),l=p.useContext(Io),[v,b]=p.useState(null),h=f.width/Math.max(1,f.height)<.85?3.55:2.4;return p.useEffect(()=>{const m={textures:Fn(),dustMaterial:Ri(u.getPixelRatio(),l.accent),dustGeometry:Pi(t.dustParticleCount)};return b(m),()=>{m.textures.dispose(),m.dustMaterial.dispose(),m.dustGeometry.dispose()}},[u,t.dustParticleCount,l.accent]),At(m=>{if(!v)return;const{ignition:y}=hr();v.dustMaterial.uniforms.uRingY.value=h,v.dustMaterial.uniforms.uIgnition.value=e?Math.max(y,M.scrollOptics):1,v.dustMaterial.uniforms.uShockOrigin.value.set(ut.hitX,.12,ut.hitZ),v.dustMaterial.uniforms.uShockEnergy.value=n?0:ut.shockEnergy,v.dustMaterial.uniforms.uWindPhase.value=n?0:M.trackDistance*.42,v.dustMaterial.uniforms.uWindStrength.value=n?0:Math.min(1,M.trackSpeed*.85),n||(v.dustMaterial.uniforms.uTime.value=m.clock.elapsedTime,v.dustMaterial.uniforms.uPointer.value.set(r.current.x,r.current.y))}),c.jsxs("group",{name:"studio-environment",children:[e&&c.jsx(Ai,{}),!e&&c.jsx(Ei,{progress:a}),c.jsx(p.Suspense,{fallback:null,children:c.jsx("group",{visible:o,children:c.jsx(_i,{cover:e,explodeProgressRef:a})})}),t.dustParticleCount>0&&v&&c.jsx("points",{geometry:v.dustGeometry,material:v.dustMaterial,renderOrder:6,frustumCulled:!1})]})}/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.2
*/var no=Uint8Array,qo=Uint16Array,Di=Int32Array,Nn=new no([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),On=new no([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ii=new no([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Bn=function(e,t){for(var o=new qo(31),a=0;a<31;++a)o[a]=t+=1<<e[a-1];for(var r=new Di(o[30]),a=1;a<30;++a)for(var n=o[a];n<o[a+1];++n)r[n]=n-o[a]<<5|a;return{b:o,r}},Hn=Bn(Nn,2),Wn=Hn.b,Li=Hn.r;Wn[28]=258,Li[258]=28;var Fi=Bn(On,0),Ni=Fi.b,ka=new qo(32768);for(var xt=0;xt<32768;++xt){var Eo=(xt&43690)>>1|(xt&21845)<<1;Eo=(Eo&52428)>>2|(Eo&13107)<<2,Eo=(Eo&61680)>>4|(Eo&3855)<<4,ka[xt]=((Eo&65280)>>8|(Eo&255)<<8)>>1}var ir=(function(e,t,o){for(var a=e.length,r=0,n=new qo(t);r<a;++r)e[r]&&++n[e[r]-1];var u=new qo(t);for(r=1;r<t;++r)u[r]=u[r-1]+n[r-1]<<1;var f;if(o){f=new qo(1<<t);var l=15-t;for(r=0;r<a;++r)if(e[r])for(var v=r<<4|e[r],b=t-e[r],g=u[e[r]-1]++<<b,h=g|(1<<b)-1;g<=h;++g)f[ka[g]>>l]=v}else for(f=new qo(a),r=0;r<a;++r)e[r]&&(f[r]=ka[u[e[r]-1]++]>>15-e[r]);return f}),mr=new no(288);for(var xt=0;xt<144;++xt)mr[xt]=8;for(var xt=144;xt<256;++xt)mr[xt]=9;for(var xt=256;xt<280;++xt)mr[xt]=7;for(var xt=280;xt<288;++xt)mr[xt]=8;var jn=new no(32);for(var xt=0;xt<32;++xt)jn[xt]=5;var Oi=ir(mr,9,1),Bi=ir(jn,5,1),ia=function(e){for(var t=e[0],o=1;o<e.length;++o)e[o]>t&&(t=e[o]);return t},io=function(e,t,o){var a=t/8|0;return(e[a]|e[a+1]<<8)>>(t&7)&o},ca=function(e,t){var o=t/8|0;return(e[o]|e[o+1]<<8|e[o+2]<<16)>>(t&7)},Hi=function(e){return(e+7)/8|0},Wi=function(e,t,o){return(o==null||o>e.length)&&(o=e.length),new no(e.subarray(t,o))},ji=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],co=function(e,t,o){var a=new Error(t||ji[e]);if(a.code=e,Error.captureStackTrace&&Error.captureStackTrace(a,co),!o)throw a;return a},Ui=function(e,t,o,a){var r=e.length,n=0;if(!r||t.f&&!t.l)return o||new no(0);var u=!o,f=u||t.i!=2,l=t.i;u&&(o=new no(r*3));var v=function(re){var F=o.length;if(re>F){var ae=new no(Math.max(F*2,re));ae.set(o),o=ae}},b=t.f||0,g=t.p||0,h=t.b||0,m=t.l,y=t.d,I=t.m,C=t.n,i=r*8;do{if(!m){b=io(e,g,1);var P=io(e,g+1,3);if(g+=3,P)if(P==1)m=Oi,y=Bi,I=9,C=5;else if(P==2){var S=io(e,g,31)+257,Y=io(e,g+10,15)+4,N=S+io(e,g+5,31)+1;g+=14;for(var X=new no(N),O=new no(19),L=0;L<Y;++L)O[Ii[L]]=io(e,g+L*3,7);g+=Y*3;for(var B=ia(O),U=(1<<B)-1,q=ir(O,B,1),L=0;L<N;){var J=q[io(e,g,U)];g+=J&15;var z=J>>4;if(z<16)X[L++]=z;else{var T=0,_=0;for(z==16?(_=3+io(e,g,3),g+=2,T=X[L-1]):z==17?(_=3+io(e,g,7),g+=3):z==18&&(_=11+io(e,g,127),g+=7);_--;)X[L++]=T}}var x=X.subarray(0,S),w=X.subarray(S);I=ia(x),C=ia(w),m=ir(x,I,1),y=ir(w,C,1)}else co(1);else{var z=Hi(g)+4,E=e[z-4]|e[z-3]<<8,Z=z+E;if(Z>r){l&&co(0);break}f&&v(h+E),o.set(e.subarray(z,Z),h),t.b=h+=E,t.p=g=Z*8,t.f=b;continue}if(g>i){l&&co(0);break}}f&&v(h+131072);for(var k=(1<<I)-1,A=(1<<C)-1,W=g;;W=g){var T=m[ca(e,g)&k],ee=T>>4;if(g+=T&15,g>i){l&&co(0);break}if(T||co(2),ee<256)o[h++]=ee;else if(ee==256){W=g,m=null;break}else{var $=ee-254;if(ee>264){var L=ee-257,se=Nn[L];$=io(e,g,(1<<se)-1)+Wn[L],g+=se}var K=y[ca(e,g)&A],ce=K>>4;K||co(3),g+=K&15;var w=Ni[ce];if(ce>3){var se=On[ce];w+=ca(e,g)&(1<<se)-1,g+=se}if(g>i){l&&co(0);break}f&&v(h+131072);var fe=h+$;if(h<w){var G=n-w,H=Math.min(w,fe);for(G+h<0&&co(3);h<H;++h)o[h]=a[G+h]}for(;h<fe;++h)o[h]=o[h-w]}}t.l=m,t.p=W,t.b=h,t.f=b,m&&(b=1,t.m=I,t.d=y,t.n=C)}while(!b);return h!=o.length&&u?Wi(o,0,h):o.subarray(0,h)},zi=new no(0),Gi=function(e,t){return((e[0]&15)!=8||e[0]>>4>7||(e[0]<<8|e[1])%31)&&co(6,"invalid zlib data"),(e[1]>>5&1)==1&&co(6,"invalid zlib data: "+(e[1]&32?"need":"unexpected")+" dictionary"),(e[1]>>3&4)+2};function Rr(e,t){return Ui(e.subarray(Gi(e),-4),{i:2},t,t)}var Xi=typeof TextDecoder<"u"&&new TextDecoder,Vi=0;try{Xi.decode(zi,{stream:!0}),Vi=1}catch{}class Zi extends Qn{constructor(t){super(t),this.type=go,this.outputFormat=_o}parse(t){const X=Math.pow(2.7182818,2.2);function O(s,d){let R=0;for(let oe=0;oe<65536;++oe)(oe==0||s[oe>>3]&1<<(oe&7))&&(d[R++]=oe);const j=R-1;for(;R<65536;)d[R++]=0;return j}function L(s){for(let d=0;d<16384;d++)s[d]={},s[d].len=0,s[d].lit=0,s[d].p=null}const B={l:0,c:0,lc:0};function U(s,d,R,j,oe){for(;R<s;)d=d<<8|pt(j,oe),R+=8;R-=s,B.l=d>>R&(1<<s)-1,B.c=d,B.lc=R}const q=new Array(59);function J(s){for(let R=0;R<=58;++R)q[R]=0;for(let R=0;R<65537;++R)q[s[R]]+=1;let d=0;for(let R=58;R>0;--R){const j=d+q[R]>>1;q[R]=d,d=j}for(let R=0;R<65537;++R){const j=s[R];j>0&&(s[R]=j|q[j]++<<6)}}function T(s,d,R,j,oe,he){const D=d;let me=0,le=0;for(;j<=oe;j++){if(D.value-d.value>R)return!1;U(6,me,le,s,D);const ie=B.l;if(me=B.c,le=B.lc,he[j]=ie,ie==63){if(D.value-d.value>R)throw new Error("Something wrong with hufUnpackEncTable");U(8,me,le,s,D);let pe=B.l+6;if(me=B.c,le=B.lc,j+pe>oe+1)throw new Error("Something wrong with hufUnpackEncTable");for(;pe--;)he[j++]=0;j--}else if(ie>=59){let pe=ie-59+2;if(j+pe>oe+1)throw new Error("Something wrong with hufUnpackEncTable");for(;pe--;)he[j++]=0;j--}}J(he)}function _(s){return s&63}function x(s){return s>>6}function w(s,d,R,j){for(;d<=R;d++){const oe=x(s[d]),he=_(s[d]);if(oe>>he)throw new Error("Invalid table entry");if(he>14){const D=j[oe>>he-14];if(D.len)throw new Error("Invalid table entry");if(D.lit++,D.p){const me=D.p;D.p=new Array(D.lit);for(let le=0;le<D.lit-1;++le)D.p[le]=me[le]}else D.p=new Array(1);D.p[D.lit-1]=d}else if(he){let D=0;for(let me=1<<14-he;me>0;me--){const le=j[(oe<<14-he)+D];if(le.len||le.p)throw new Error("Invalid table entry");le.len=he,le.lit=d,D++}}}return!0}const k={c:0,lc:0};function A(s,d,R,j){s=s<<8|pt(R,j),d+=8,k.c=s,k.lc=d}const W={c:0,lc:0};function ee(s,d,R,j,oe,he,D,me,le){if(s==d){j<8&&(A(R,j,oe,he),R=k.c,j=k.lc),j-=8;let ie=R>>j;if(ie=new Uint8Array([ie])[0],me.value+ie>le)return!1;const pe=D[me.value-1];for(;ie-- >0;)D[me.value++]=pe}else if(me.value<le)D[me.value++]=s;else return!1;W.c=R,W.lc=j}function $(s){return s&65535}function se(s){const d=$(s);return d>32767?d-65536:d}const K={a:0,b:0};function ce(s,d){const R=se(s),oe=se(d),he=R+(oe&1)+(oe>>1),D=he,me=he-oe;K.a=D,K.b=me}function fe(s,d){const R=$(s),j=$(d),oe=R-(j>>1)&65535,he=j+oe-32768&65535;K.a=he,K.b=oe}function G(s,d,R,j,oe,he,D){const me=D<16384,le=R>oe?oe:R;let ie=1,pe,Me;for(;ie<=le;)ie<<=1;for(ie>>=1,pe=ie,ie>>=1;ie>=1;){Me=0;const xe=Me+he*(oe-pe),Re=he*ie,Ne=he*pe,be=j*ie,Ee=j*pe;let Be,qe,et,wt;for(;Me<=xe;Me+=Ne){let ot=Me;const ze=Me+j*(R-pe);for(;ot<=ze;ot+=Ee){const gt=ot+be,kt=ot+Re,at=kt+be;me?(ce(s[ot+d],s[kt+d]),Be=K.a,et=K.b,ce(s[gt+d],s[at+d]),qe=K.a,wt=K.b,ce(Be,qe),s[ot+d]=K.a,s[gt+d]=K.b,ce(et,wt),s[kt+d]=K.a,s[at+d]=K.b):(fe(s[ot+d],s[kt+d]),Be=K.a,et=K.b,fe(s[gt+d],s[at+d]),qe=K.a,wt=K.b,fe(Be,qe),s[ot+d]=K.a,s[gt+d]=K.b,fe(et,wt),s[kt+d]=K.a,s[at+d]=K.b)}if(R&ie){const gt=ot+Re;me?ce(s[ot+d],s[gt+d]):fe(s[ot+d],s[gt+d]),Be=K.a,s[gt+d]=K.b,s[ot+d]=Be}}if(oe&ie){let ot=Me;const ze=Me+j*(R-pe);for(;ot<=ze;ot+=Ee){const gt=ot+be;me?ce(s[ot+d],s[gt+d]):fe(s[ot+d],s[gt+d]),Be=K.a,s[gt+d]=K.b,s[ot+d]=Be}}pe=ie,ie>>=1}return Me}function H(s,d,R,j,oe,he,D,me,le){let ie=0,pe=0;const Me=D,xe=Math.trunc(j.value+(oe+7)/8);for(;j.value<xe;)for(A(ie,pe,R,j),ie=k.c,pe=k.lc;pe>=14;){const Ne=ie>>pe-14&16383,be=d[Ne];if(be.len)pe-=be.len,ee(be.lit,he,ie,pe,R,j,me,le,Me),ie=W.c,pe=W.lc;else{if(!be.p)throw new Error("hufDecode issues");let Ee;for(Ee=0;Ee<be.lit;Ee++){const Be=_(s[be.p[Ee]]);for(;pe<Be&&j.value<xe;)A(ie,pe,R,j),ie=k.c,pe=k.lc;if(pe>=Be&&x(s[be.p[Ee]])==(ie>>pe-Be&(1<<Be)-1)){pe-=Be,ee(be.p[Ee],he,ie,pe,R,j,me,le,Me),ie=W.c,pe=W.lc;break}}if(Ee==be.lit)throw new Error("hufDecode issues")}}const Re=8-oe&7;for(ie>>=Re,pe-=Re;pe>0;){const Ne=d[ie<<14-pe&16383];if(Ne.len)pe-=Ne.len,ee(Ne.lit,he,ie,pe,R,j,me,le,Me),ie=W.c,pe=W.lc;else throw new Error("hufDecode issues")}return!0}function re(s,d,R,j,oe,he){const D={value:0},me=R.value,le=Ye(d,R),ie=Ye(d,R);R.value+=4;const pe=Ye(d,R);if(R.value+=4,le<0||le>=65537||ie<0||ie>=65537)throw new Error("Something wrong with HUF_ENCSIZE");const Me=new Array(65537),xe=new Array(16384);L(xe);const Re=j-(R.value-me);if(T(s,R,Re,le,ie,Me),pe>8*(j-(R.value-me)))throw new Error("Something wrong with hufUncompress");w(Me,le,ie,xe),H(Me,xe,s,R,pe,ie,he,oe,D)}function F(s,d,R){for(let j=0;j<R;++j)d[j]=s[d[j]]}function ae(s){for(let d=1;d<s.length;d++){const R=s[d-1]+s[d]-128;s[d]=R}}function ve(s,d){let R=0,j=Math.floor((s.length+1)/2),oe=0;const he=s.length-1;for(;!(oe>he||(d[oe++]=s[R++],oe>he));)d[oe++]=s[j++]}function te(s){let d=s.byteLength;const R=new Array;let j=0;const oe=new DataView(s);for(;d>0;){const he=oe.getInt8(j++);if(he<0){const D=-he;d-=D+1;for(let me=0;me<D;me++)R.push(oe.getUint8(j++))}else{const D=he;d-=2;const me=oe.getUint8(j++);for(let le=0;le<D+1;le++)R.push(me)}}return R}function ue(s,d,R,j,oe,he){let D=new DataView(he.buffer);const me=R[s.idx[0]].width,le=R[s.idx[0]].height,ie=3,pe=Math.floor(me/8),Me=Math.ceil(me/8),xe=Math.ceil(le/8),Re=me-(Me-1)*8,Ne=le-(xe-1)*8,be={value:0},Ee=new Array(ie),Be=new Array(ie),qe=new Array(ie),et=new Array(ie),wt=new Array(ie);for(let ze=0;ze<ie;++ze)wt[ze]=d[s.idx[ze]],Ee[ze]=ze<1?0:Ee[ze-1]+Me*xe,Be[ze]=new Float32Array(64),qe[ze]=new Uint16Array(64),et[ze]=new Uint16Array(Me*64);for(let ze=0;ze<xe;++ze){let gt=8;ze==xe-1&&(gt=Ne);let kt=8;for(let Ze=0;Ze<Me;++Ze){Ze==Me-1&&(kt=Re);for(let nt=0;nt<ie;++nt)qe[nt].fill(0),qe[nt][0]=oe[Ee[nt]++],Oe(be,j,qe[nt]),Ie(qe[nt],Be[nt]),we(Be[nt]);Te(Be);for(let nt=0;nt<ie;++nt)ne(Be[nt],et[nt],Ze*64)}let at=0;for(let Ze=0;Ze<ie;++Ze){const nt=R[s.idx[Ze]].type;for(let ro=8*ze;ro<8*ze+gt;++ro){at=wt[Ze][ro];for(let ho=0;ho<pe;++ho){const $t=ho*64+(ro&7)*8;D.setUint16(at+0*nt,et[Ze][$t+0],!0),D.setUint16(at+2*nt,et[Ze][$t+1],!0),D.setUint16(at+4*nt,et[Ze][$t+2],!0),D.setUint16(at+6*nt,et[Ze][$t+3],!0),D.setUint16(at+8*nt,et[Ze][$t+4],!0),D.setUint16(at+10*nt,et[Ze][$t+5],!0),D.setUint16(at+12*nt,et[Ze][$t+6],!0),D.setUint16(at+14*nt,et[Ze][$t+7],!0),at+=16*nt}}if(pe!=Me)for(let ro=8*ze;ro<8*ze+gt;++ro){const ho=wt[Ze][ro]+8*pe*2*nt,$t=pe*64+(ro&7)*8;for(let Lo=0;Lo<kt;++Lo)D.setUint16(ho+Lo*2*nt,et[Ze][$t+Lo],!0)}}}const ot=new Uint16Array(me);D=new DataView(he.buffer);for(let ze=0;ze<ie;++ze){R[s.idx[ze]].decoded=!0;const gt=R[s.idx[ze]].type;if(R[ze].type==2)for(let kt=0;kt<le;++kt){const at=wt[ze][kt];for(let Ze=0;Ze<me;++Ze)ot[Ze]=D.getUint16(at+Ze*2*gt,!0);for(let Ze=0;Ze<me;++Ze)D.setFloat32(at+Ze*2*gt,ke(ot[Ze]),!0)}}}function de(s,d,R,j,oe,he){const D=new DataView(he.buffer),me=R[s],le=me.width,ie=me.height,pe=Math.ceil(le/8),Me=Math.ceil(ie/8),xe=Math.floor(le/8),Re=le-(pe-1)*8,Ne=ie-(Me-1)*8,be={value:0};let Ee=0;const Be=new Float32Array(64),qe=new Uint16Array(64),et=new Uint16Array(pe*64);for(let wt=0;wt<Me;++wt){let ot=8;wt==Me-1&&(ot=Ne);for(let ze=0;ze<pe;++ze)qe.fill(0),qe[0]=oe[Ee++],Oe(be,j,qe),Ie(qe,Be),we(Be),ne(Be,et,ze*64);for(let ze=8*wt;ze<8*wt+ot;++ze){let gt=d[s][ze];for(let kt=0;kt<xe;++kt){const at=kt*64+(ze&7)*8;for(let Ze=0;Ze<8;++Ze)D.setUint16(gt+Ze*2*me.type,et[at+Ze],!0);gt+=16*me.type}if(pe!=xe){const kt=xe*64+(ze&7)*8;for(let at=0;at<Re;++at)D.setUint16(gt+at*2*me.type,et[kt+at],!0)}}}me.decoded=!0}function Oe(s,d,R){let j,oe=1;for(;oe<64;)j=d[s.value],j==65280?oe=64:j>>8==255?oe+=j&255:(R[oe]=j,oe++),s.value++}function Ie(s,d){d[0]=ke(s[0]),d[1]=ke(s[1]),d[2]=ke(s[5]),d[3]=ke(s[6]),d[4]=ke(s[14]),d[5]=ke(s[15]),d[6]=ke(s[27]),d[7]=ke(s[28]),d[8]=ke(s[2]),d[9]=ke(s[4]),d[10]=ke(s[7]),d[11]=ke(s[13]),d[12]=ke(s[16]),d[13]=ke(s[26]),d[14]=ke(s[29]),d[15]=ke(s[42]),d[16]=ke(s[3]),d[17]=ke(s[8]),d[18]=ke(s[12]),d[19]=ke(s[17]),d[20]=ke(s[25]),d[21]=ke(s[30]),d[22]=ke(s[41]),d[23]=ke(s[43]),d[24]=ke(s[9]),d[25]=ke(s[11]),d[26]=ke(s[18]),d[27]=ke(s[24]),d[28]=ke(s[31]),d[29]=ke(s[40]),d[30]=ke(s[44]),d[31]=ke(s[53]),d[32]=ke(s[10]),d[33]=ke(s[19]),d[34]=ke(s[23]),d[35]=ke(s[32]),d[36]=ke(s[39]),d[37]=ke(s[45]),d[38]=ke(s[52]),d[39]=ke(s[54]),d[40]=ke(s[20]),d[41]=ke(s[22]),d[42]=ke(s[33]),d[43]=ke(s[38]),d[44]=ke(s[46]),d[45]=ke(s[51]),d[46]=ke(s[55]),d[47]=ke(s[60]),d[48]=ke(s[21]),d[49]=ke(s[34]),d[50]=ke(s[37]),d[51]=ke(s[47]),d[52]=ke(s[50]),d[53]=ke(s[56]),d[54]=ke(s[59]),d[55]=ke(s[61]),d[56]=ke(s[35]),d[57]=ke(s[36]),d[58]=ke(s[48]),d[59]=ke(s[49]),d[60]=ke(s[57]),d[61]=ke(s[58]),d[62]=ke(s[62]),d[63]=ke(s[63])}function we(s){const d=.5*Math.cos(.7853975),R=.5*Math.cos(3.14159/16),j=.5*Math.cos(3.14159/8),oe=.5*Math.cos(3*3.14159/16),he=.5*Math.cos(5*3.14159/16),D=.5*Math.cos(3*3.14159/8),me=.5*Math.cos(7*3.14159/16),le=new Array(4),ie=new Array(4),pe=new Array(4),Me=new Array(4);for(let xe=0;xe<8;++xe){const Re=xe*8;le[0]=j*s[Re+2],le[1]=D*s[Re+2],le[2]=j*s[Re+6],le[3]=D*s[Re+6],ie[0]=R*s[Re+1]+oe*s[Re+3]+he*s[Re+5]+me*s[Re+7],ie[1]=oe*s[Re+1]-me*s[Re+3]-R*s[Re+5]-he*s[Re+7],ie[2]=he*s[Re+1]-R*s[Re+3]+me*s[Re+5]+oe*s[Re+7],ie[3]=me*s[Re+1]-he*s[Re+3]+oe*s[Re+5]-R*s[Re+7],pe[0]=d*(s[Re+0]+s[Re+4]),pe[3]=d*(s[Re+0]-s[Re+4]),pe[1]=le[0]+le[3],pe[2]=le[1]-le[2],Me[0]=pe[0]+pe[1],Me[1]=pe[3]+pe[2],Me[2]=pe[3]-pe[2],Me[3]=pe[0]-pe[1],s[Re+0]=Me[0]+ie[0],s[Re+1]=Me[1]+ie[1],s[Re+2]=Me[2]+ie[2],s[Re+3]=Me[3]+ie[3],s[Re+4]=Me[3]-ie[3],s[Re+5]=Me[2]-ie[2],s[Re+6]=Me[1]-ie[1],s[Re+7]=Me[0]-ie[0]}for(let xe=0;xe<8;++xe)le[0]=j*s[16+xe],le[1]=D*s[16+xe],le[2]=j*s[48+xe],le[3]=D*s[48+xe],ie[0]=R*s[8+xe]+oe*s[24+xe]+he*s[40+xe]+me*s[56+xe],ie[1]=oe*s[8+xe]-me*s[24+xe]-R*s[40+xe]-he*s[56+xe],ie[2]=he*s[8+xe]-R*s[24+xe]+me*s[40+xe]+oe*s[56+xe],ie[3]=me*s[8+xe]-he*s[24+xe]+oe*s[40+xe]-R*s[56+xe],pe[0]=d*(s[xe]+s[32+xe]),pe[3]=d*(s[xe]-s[32+xe]),pe[1]=le[0]+le[3],pe[2]=le[1]-le[2],Me[0]=pe[0]+pe[1],Me[1]=pe[3]+pe[2],Me[2]=pe[3]-pe[2],Me[3]=pe[0]-pe[1],s[0+xe]=Me[0]+ie[0],s[8+xe]=Me[1]+ie[1],s[16+xe]=Me[2]+ie[2],s[24+xe]=Me[3]+ie[3],s[32+xe]=Me[3]-ie[3],s[40+xe]=Me[2]-ie[2],s[48+xe]=Me[1]-ie[1],s[56+xe]=Me[0]-ie[0]}function Te(s){for(let d=0;d<64;++d){const R=s[0][d],j=s[1][d],oe=s[2][d];s[0][d]=R+1.5747*oe,s[1][d]=R-.1873*j-.4682*oe,s[2][d]=R+1.8556*j}}function ne(s,d,R){for(let j=0;j<64;++j)d[R+j]=ur.toHalfFloat(Ce(s[j]))}function Ce(s){return s<=1?Math.sign(s)*Math.pow(Math.abs(s),2.2):Math.sign(s)*Math.pow(X,Math.abs(s)-1)}function ge(s){return new DataView(s.array.buffer,s.offset.value,s.size)}function Le(s){const d=s.viewer.buffer.slice(s.offset.value,s.offset.value+s.size),R=new Uint8Array(te(d)),j=new Uint8Array(R.length);return ae(R),ve(R,j),new DataView(j.buffer)}function ye(s){const d=s.array.slice(s.offset.value,s.offset.value+s.size),R=Rr(d),j=new Uint8Array(R.length);return ae(R),ve(R,j),new DataView(j.buffer)}function Je(s){const d=s.viewer,R={value:s.offset.value},j=new Uint16Array(s.columns*s.lines*(s.inputChannels.length*s.type)),oe=new Uint8Array(8192);let he=0;const D=new Array(s.inputChannels.length);for(let Ne=0,be=s.inputChannels.length;Ne<be;Ne++)D[Ne]={},D[Ne].start=he,D[Ne].end=D[Ne].start,D[Ne].nx=s.columns,D[Ne].ny=s.lines,D[Ne].size=s.type,he+=D[Ne].nx*D[Ne].ny*D[Ne].size;const me=_e(d,R),le=_e(d,R);if(le>=8192)throw new Error("Something is wrong with PIZ_COMPRESSION BITMAP_SIZE");if(me<=le)for(let Ne=0;Ne<le-me+1;Ne++)oe[Ne+me]=it(d,R);const ie=new Uint16Array(65536),pe=O(oe,ie),Me=Ye(d,R);re(s.array,d,R,Me,j,he);for(let Ne=0;Ne<s.inputChannels.length;++Ne){const be=D[Ne];for(let Ee=0;Ee<D[Ne].size;++Ee)G(j,be.start+Ee,be.nx,be.size,be.ny,be.nx*be.size,pe)}F(ie,j,he);let xe=0;const Re=new Uint8Array(j.buffer.byteLength);for(let Ne=0;Ne<s.lines;Ne++)for(let be=0;be<s.inputChannels.length;be++){const Ee=D[be],Be=Ee.nx*Ee.size,qe=new Uint8Array(j.buffer,Ee.end*2,Be*2);Re.set(qe,xe),xe+=Be*2,Ee.end+=Be}return new DataView(Re.buffer)}function Fe(s){const d=s.array.slice(s.offset.value,s.offset.value+s.size),R=Rr(d),j=s.inputChannels.length*s.lines*s.columns*s.totalBytes,oe=new ArrayBuffer(j),he=new DataView(oe);let D=0,me=0;const le=new Array(4);for(let ie=0;ie<s.lines;ie++)for(let pe=0;pe<s.inputChannels.length;pe++){let Me=0;switch(s.inputChannels[pe].pixelType){case 1:le[0]=D,le[1]=le[0]+s.columns,D=le[1]+s.columns;for(let Re=0;Re<s.columns;++Re){const Ne=R[le[0]++]<<8|R[le[1]++];Me+=Ne,he.setUint16(me,Me,!0),me+=2}break;case 2:le[0]=D,le[1]=le[0]+s.columns,le[2]=le[1]+s.columns,D=le[2]+s.columns;for(let Re=0;Re<s.columns;++Re){const Ne=R[le[0]++]<<24|R[le[1]++]<<16|R[le[2]++]<<8;Me+=Ne,he.setUint32(me,Me,!0),me+=4}break}}return he}function vt(s){const d=s.viewer,R={value:s.offset.value},j=new Uint8Array(s.columns*s.lines*(s.inputChannels.length*s.type*2)),oe={version:ct(d,R),unknownUncompressedSize:ct(d,R),unknownCompressedSize:ct(d,R),acCompressedSize:ct(d,R),dcCompressedSize:ct(d,R),rleCompressedSize:ct(d,R),rleUncompressedSize:ct(d,R),rleRawSize:ct(d,R),totalAcUncompressedCount:ct(d,R),totalDcUncompressedCount:ct(d,R),acCompression:ct(d,R)};if(oe.version<2)throw new Error("EXRLoader.parse: "+Lt.compression+" version "+oe.version+" is unsupported");const he=new Array;let D=_e(d,R)-2;for(;D>0;){const be=ft(d.buffer,R),Ee=it(d,R),Be=Ee>>2&3,qe=(Ee>>4)-1,et=new Int8Array([qe])[0],wt=it(d,R);he.push({name:be,index:et,type:wt,compression:Be}),D-=be.length+3}const me=Lt.channels,le=new Array(s.inputChannels.length);for(let be=0;be<s.inputChannels.length;++be){const Ee=le[be]={},Be=me[be];Ee.name=Be.name,Ee.compression=0,Ee.decoded=!1,Ee.type=Be.pixelType,Ee.pLinear=Be.pLinear,Ee.width=s.columns,Ee.height=s.lines}const ie={idx:new Array(3)};for(let be=0;be<s.inputChannels.length;++be){const Ee=le[be];for(let Be=0;Be<he.length;++Be){const qe=he[Be];Ee.name==qe.name&&(Ee.compression=qe.compression,qe.index>=0&&(ie.idx[qe.index]=be),Ee.offset=be)}}let pe,Me,xe;if(oe.acCompressedSize>0)switch(oe.acCompression){case 0:pe=new Uint16Array(oe.totalAcUncompressedCount),re(s.array,d,R,oe.acCompressedSize,pe,oe.totalAcUncompressedCount);break;case 1:const be=s.array.slice(R.value,R.value+oe.totalAcUncompressedCount),Ee=Rr(be);pe=new Uint16Array(Ee.buffer),R.value+=oe.totalAcUncompressedCount;break}if(oe.dcCompressedSize>0){const be={array:s.array,offset:R,size:oe.dcCompressedSize};Me=new Uint16Array(ye(be).buffer),R.value+=oe.dcCompressedSize}if(oe.rleRawSize>0){const be=s.array.slice(R.value,R.value+oe.rleCompressedSize),Ee=Rr(be);xe=te(Ee.buffer),R.value+=oe.rleCompressedSize}let Re=0;const Ne=new Array(le.length);for(let be=0;be<Ne.length;++be)Ne[be]=new Array;for(let be=0;be<s.lines;++be)for(let Ee=0;Ee<le.length;++Ee)Ne[Ee].push(Re),Re+=le[Ee].width*s.type*2;ie.idx[0]!==void 0&&le[ie.idx[0]]&&ue(ie,Ne,le,pe,Me,j);for(let be=0;be<le.length;++be){const Ee=le[be];if(!Ee.decoded)switch(Ee.compression){case 2:let Be=0,qe=0;for(let et=0;et<s.lines;++et){let wt=Ne[be][Be];for(let ot=0;ot<Ee.width;++ot){for(let ze=0;ze<2*Ee.type;++ze)j[wt++]=xe[qe+ze*Ee.width*Ee.height];qe++}Be++}break;case 1:de(be,Ne,le,pe,Me,j);break;default:throw new Error("EXRLoader.parse: unsupported channel compression")}}return new DataView(j.buffer)}function ft(s,d){const R=new Uint8Array(s);let j=0;for(;R[d.value+j]!=0;)j+=1;const oe=new TextDecoder().decode(R.slice(d.value,d.value+j));return d.value=d.value+j+1,oe}function Ut(s,d,R){const j=new TextDecoder().decode(new Uint8Array(s).slice(d.value,d.value+R));return d.value=d.value+R,j}function dt(s,d){const R=st(s,d),j=Ye(s,d);return[R,j]}function Qe(s,d){const R=Ye(s,d),j=Ye(s,d);return[R,j]}function st(s,d){const R=s.getInt32(d.value,!0);return d.value=d.value+4,R}function Ye(s,d){const R=s.getUint32(d.value,!0);return d.value=d.value+4,R}function pt(s,d){const R=s[d.value];return d.value=d.value+1,R}function it(s,d){const R=s.getUint8(d.value);return d.value=d.value+1,R}const ct=function(s,d){let R;return"getBigInt64"in DataView.prototype?R=Number(s.getBigInt64(d.value,!0)):R=s.getUint32(d.value+4,!0)+Number(s.getUint32(d.value,!0)<<32),d.value+=8,R};function St(s,d){const R=s.getFloat32(d.value,!0);return d.value+=4,R}function Dt(s,d){return ur.toHalfFloat(St(s,d))}function ke(s){const d=(s&31744)>>10,R=s&1023;return(s>>15?-1:1)*(d?d===31?R?NaN:1/0:Math.pow(2,d-15)*(1+R/1024):6103515625e-14*(R/1024))}function _e(s,d){const R=s.getUint16(d.value,!0);return d.value+=2,R}function De(s,d){return ke(_e(s,d))}function Ue(s,d,R,j){const oe=R.value,he=[];for(;R.value<oe+j-1;){const D=ft(d,R),me=st(s,R),le=it(s,R);R.value+=3;const ie=st(s,R),pe=st(s,R);he.push({name:D,pixelType:me,pLinear:le,xSampling:ie,ySampling:pe})}return R.value+=1,he}function He(s,d){const R=St(s,d),j=St(s,d),oe=St(s,d),he=St(s,d),D=St(s,d),me=St(s,d),le=St(s,d),ie=St(s,d);return{redX:R,redY:j,greenX:oe,greenY:he,blueX:D,blueY:me,whiteX:le,whiteY:ie}}function Ge(s,d){const R=["NO_COMPRESSION","RLE_COMPRESSION","ZIPS_COMPRESSION","ZIP_COMPRESSION","PIZ_COMPRESSION","PXR24_COMPRESSION","B44_COMPRESSION","B44A_COMPRESSION","DWAA_COMPRESSION","DWAB_COMPRESSION"],j=it(s,d);return R[j]}function Se(s,d){const R=st(s,d),j=st(s,d),oe=st(s,d),he=st(s,d);return{xMin:R,yMin:j,xMax:oe,yMax:he}}function Ke(s,d){const R=["INCREASING_Y","DECREASING_Y","RANDOM_Y"],j=it(s,d);return R[j]}function Ve(s,d){const R=["ENVMAP_LATLONG","ENVMAP_CUBE"],j=it(s,d);return R[j]}function rt(s,d){const R=["ONE_LEVEL","MIPMAP_LEVELS","RIPMAP_LEVELS"],j=["ROUND_DOWN","ROUND_UP"],oe=Ye(s,d),he=Ye(s,d),D=it(s,d);return{xSize:oe,ySize:he,levelMode:R[D&15],roundingMode:j[D>>4]}}function $e(s,d){const R=St(s,d),j=St(s,d);return[R,j]}function ht(s,d){const R=St(s,d),j=St(s,d),oe=St(s,d);return[R,j,oe]}function yt(s,d,R,j,oe){if(j==="string"||j==="stringvector"||j==="iccProfile")return Ut(d,R,oe);if(j==="chlist")return Ue(s,d,R,oe);if(j==="chromaticities")return He(s,R);if(j==="compression")return Ge(s,R);if(j==="box2i")return Se(s,R);if(j==="envmap")return Ve(s,R);if(j==="tiledesc")return rt(s,R);if(j==="lineOrder")return Ke(s,R);if(j==="float")return St(s,R);if(j==="v2f")return $e(s,R);if(j==="v3f")return ht(s,R);if(j==="int")return st(s,R);if(j==="rational")return dt(s,R);if(j==="timecode")return Qe(s,R);if(j==="preview")return R.value+=oe,"skipped";R.value+=oe}function mt(s,d){const R=Math.log2(s);return d=="ROUND_DOWN"?Math.floor(R):Math.ceil(R)}function Ct(s,d,R){let j=0;switch(s.levelMode){case"ONE_LEVEL":j=1;break;case"MIPMAP_LEVELS":j=mt(Math.max(d,R),s.roundingMode)+1;break;case"RIPMAP_LEVELS":throw new Error("THREE.EXRLoader: RIPMAP_LEVELS tiles currently unsupported.")}return j}function Et(s,d,R,j){const oe=new Array(s);for(let he=0;he<s;he++){const D=1<<he;let me=d/D|0;j=="ROUND_UP"&&me*D<d&&(me+=1);const le=Math.max(me,1);oe[he]=(le+R-1)/R|0}return oe}function Pt(){const s=this,d=s.offset,R={value:0};for(let j=0;j<s.tileCount;j++){const oe=st(s.viewer,d),he=st(s.viewer,d);d.value+=8,s.size=Ye(s.viewer,d);const D=oe*s.blockWidth,me=he*s.blockHeight;s.columns=D+s.blockWidth>s.width?s.width-D:s.blockWidth,s.lines=me+s.blockHeight>s.height?s.height-me:s.blockHeight;const le=s.columns*s.totalBytes,pe=s.size<s.lines*le?s.uncompress(s):ge(s);d.value+=s.size;for(let Me=0;Me<s.lines;Me++){const xe=Me*s.columns*s.totalBytes;for(let Re=0;Re<s.inputChannels.length;Re++){const Ne=Lt.channels[Re].name,be=s.channelByteOffsets[Ne]*s.columns,Ee=s.decodeChannels[Ne];if(Ee===void 0)continue;R.value=xe+be;const Be=(s.height-(1+me+Me))*s.outLineWidth;for(let qe=0;qe<s.columns;qe++){const et=Be+(qe+D)*s.outputChannels+Ee;s.byteArray[et]=s.getter(pe,R)}}}}}function zt(){const s=this,d=s.offset,R={value:0};for(let j=0;j<s.height/s.blockHeight;j++){const oe=st(s.viewer,d)-Lt.dataWindow.yMin;s.size=Ye(s.viewer,d),s.lines=oe+s.blockHeight>s.height?s.height-oe:s.blockHeight;const he=s.columns*s.totalBytes,me=s.size<s.lines*he?s.uncompress(s):ge(s);d.value+=s.size;for(let le=0;le<s.blockHeight;le++){const ie=j*s.blockHeight,pe=le+s.scanOrder(ie);if(pe>=s.height)continue;const Me=le*he,xe=(s.height-1-pe)*s.outLineWidth;for(let Re=0;Re<s.inputChannels.length;Re++){const Ne=Lt.channels[Re].name,be=s.channelByteOffsets[Ne]*s.columns,Ee=s.decodeChannels[Ne];if(Ee!==void 0){R.value=Me+be;for(let Be=0;Be<s.columns;Be++){const qe=xe+Be*s.outputChannels+Ee;s.byteArray[qe]=s.getter(me,R)}}}}}}function oo(s,d,R){const j={};if(s.getUint32(0,!0)!=20000630)throw new Error("THREE.EXRLoader: Provided file doesn't appear to be in OpenEXR format.");j.version=s.getUint8(4);const oe=s.getUint8(5);j.spec={singleTile:!!(oe&2),longName:!!(oe&4),deepFormat:!!(oe&8),multiPart:!!(oe&16)},R.value=8;let he=!0;for(;he;){const D=ft(d,R);if(D==="")he=!1;else{const me=ft(d,R),le=Ye(s,R),ie=yt(s,d,R,me,le);ie===void 0?console.warn(`THREE.EXRLoader: Skipped unknown header attribute type '${me}'.`):j[D]=ie}}if((oe&-7)!=0)throw console.error("THREE.EXRHeader:",j),new Error("THREE.EXRLoader: Provided file is currently unsupported.");return j}function _t(s,d,R,j,oe,he){const D={size:0,viewer:d,array:R,offset:j,width:s.dataWindow.xMax-s.dataWindow.xMin+1,height:s.dataWindow.yMax-s.dataWindow.yMin+1,inputChannels:s.channels,channelByteOffsets:{},shouldExpand:!1,scanOrder:null,totalBytes:null,columns:null,lines:null,type:null,uncompress:null,getter:null,format:null,colorSpace:Fo};switch(s.compression){case"NO_COMPRESSION":D.blockHeight=1,D.uncompress=ge;break;case"RLE_COMPRESSION":D.blockHeight=1,D.uncompress=Le;break;case"ZIPS_COMPRESSION":D.blockHeight=1,D.uncompress=ye;break;case"ZIP_COMPRESSION":D.blockHeight=16,D.uncompress=ye;break;case"PIZ_COMPRESSION":D.blockHeight=32,D.uncompress=Je;break;case"PXR24_COMPRESSION":D.blockHeight=16,D.uncompress=Fe;break;case"DWAA_COMPRESSION":D.blockHeight=32,D.uncompress=vt;break;case"DWAB_COMPRESSION":D.blockHeight=256,D.uncompress=vt;break;default:throw new Error("EXRLoader.parse: "+s.compression+" is unsupported")}const me={};for(const xe of s.channels)switch(xe.name){case"Y":case"R":case"G":case"B":case"A":me[xe.name]=!0,D.type=xe.pixelType}let le=!1,ie=!1;if(me.R&&me.G&&me.B)D.outputChannels=4;else if(me.Y)D.outputChannels=1;else throw new Error("EXRLoader.parse: file contains unsupported data channels.");switch(D.outputChannels){case 4:he==_o?(le=!me.A,D.format=_o,D.colorSpace=Fo,D.outputChannels=4,D.decodeChannels={R:0,G:1,B:2,A:3}):he==Qo?(D.format=Qo,D.colorSpace=Fo,D.outputChannels=2,D.decodeChannels={R:0,G:1}):he==vr?(D.format=vr,D.colorSpace=Fo,D.outputChannels=1,D.decodeChannels={R:0}):ie=!0;break;case 1:he==_o?(le=!0,D.format=_o,D.colorSpace=Fo,D.outputChannels=4,D.shouldExpand=!0,D.decodeChannels={Y:0}):he==Qo?(D.format=Qo,D.colorSpace=Fo,D.outputChannels=2,D.shouldExpand=!0,D.decodeChannels={Y:0}):he==vr?(D.format=vr,D.colorSpace=Fo,D.outputChannels=1,D.decodeChannels={Y:0}):ie=!0;break;default:ie=!0}if(ie)throw new Error("EXRLoader.parse: invalid output format for specified file.");if(D.type==1)switch(oe){case Yr:D.getter=De;break;case go:D.getter=_e;break}else if(D.type==2)switch(oe){case Yr:D.getter=St;break;case go:D.getter=Dt}else throw new Error("EXRLoader.parse: unsupported pixelType "+D.type+" for "+s.compression+".");D.columns=D.width;const pe=D.width*D.height*D.outputChannels;switch(oe){case Yr:D.byteArray=new Float32Array(pe),le&&D.byteArray.fill(1,0,pe);break;case go:D.byteArray=new Uint16Array(pe),le&&D.byteArray.fill(15360,0,pe);break;default:console.error("THREE.EXRLoader: unsupported type: ",oe);break}let Me=0;for(const xe of s.channels)D.decodeChannels[xe.name]!==void 0&&(D.channelByteOffsets[xe.name]=Me),Me+=xe.pixelType*2;if(D.totalBytes=Me,D.outLineWidth=D.width*D.outputChannels,s.lineOrder==="INCREASING_Y"?D.scanOrder=xe=>xe:D.scanOrder=xe=>D.height-1-xe,s.spec.singleTile){D.blockHeight=s.tiles.ySize,D.blockWidth=s.tiles.xSize;const xe=Ct(s.tiles,D.width,D.height),Re=Et(xe,D.width,s.tiles.xSize,s.tiles.roundingMode),Ne=Et(xe,D.height,s.tiles.ySize,s.tiles.roundingMode);D.tileCount=Re[0]*Ne[0];for(let be=0;be<xe;be++)for(let Ee=0;Ee<Ne[be];Ee++)for(let Be=0;Be<Re[be];Be++)ct(d,j);D.decode=Pt.bind(D)}else{D.blockWidth=D.width;const xe=Math.ceil(D.height/D.blockHeight);for(let Re=0;Re<xe;Re++)ct(d,j);D.decode=zt.bind(D)}return D}const fo={value:0},po=new DataView(t),xo=new Uint8Array(t),Lt=oo(po,t,fo),Gt=_t(Lt,po,xo,fo,this.type,this.outputFormat);if(Gt.decode(),Gt.shouldExpand){const s=Gt.byteArray;if(this.outputFormat==_o)for(let d=0;d<s.length;d+=4)s[d+2]=s[d+1]=s[d];else if(this.outputFormat==Qo)for(let d=0;d<s.length;d+=2)s[d+1]=s[d]}return{header:Lt,width:Gt.width,height:Gt.height,data:Gt.byteArray,format:Gt.format,colorSpace:Gt.colorSpace,type:this.type}}setDataType(t){return this.type=t,this}setOutputFormat(t){return this.outputFormat=t,this}load(t,o,a,r){function n(u,f){u.colorSpace=f.colorSpace,u.minFilter=wo,u.magFilter=wo,u.generateMipmaps=!1,u.flipY=!1,o&&o(u,f)}return super.load(t,n,a,r)}}function Yi(){const{gl:e,scene:t}=Ht();return p.useEffect(()=>{let o=!1;const a=new es(e);a.compileEquirectangularShader();let r=null;const n=new Zi;return n.setDataType(go),n.load(ds,u=>{if(o){u.dispose();return}u.mapping=ts,r=a.fromEquirectangular(u),u.dispose(),t.environment=r.texture,t.environmentRotation.set(0,Math.PI*.5,0),Wa()},u=>{o||(u.lengthComputable&&u.total>0?Ha(Math.min(.95,u.loaded/u.total)):Ha(.45))},u=>{console.error("[APEX Studio] Failed to load Cycles HDRI:",u),Wa()}),()=>{o=!0,t.environment&&r&&t.environment===r.texture&&(t.environment=null),r?.dispose(),a.dispose()}},[e,t]),null}function qi({cover:e,quality:t,activeShot:o,overrideLighting:a,pointerRef:r,reducedMotion:n}){const{accent:u}=p.useContext(Io),f=p.useRef(null),l=p.useRef(null),v=p.useRef(null),b=p.useMemo(()=>{const E=new To;return E.position.set(.88,.34,1.34),E},[]),g=p.useMemo(()=>{const E=new To;return E.position.set(.88,.36,-1.24),E},[]),h=p.useRef(new Pe(2.4,9.8,3.2)),m=p.useRef(new Pe(4.6,2.2,4.4)),y=p.useRef(new je("#faf6ef")),I=p.useMemo(()=>new je("#eef4ff"),[]),C=p.useMemo(()=>new je("#ffd8b8"),[]),i=p.useRef(new Pe(999,999,999)),P=p.useRef(0),{gl:z}=Ht();return p.useEffect(()=>{const E=z.shadowMap.autoUpdate;return z.shadowMap.autoUpdate=!1,z.shadowMap.needsUpdate=!0,()=>{z.shadowMap.autoUpdate=E}},[z]),At((E,Z)=>{const S=M.cabinFocus;f.current&&(f.current.color.copy(u.value).lerp(C,S),f.current.position.set(V.lerp(-2.9,-.22,S),V.lerp(.92,1.12,S),V.lerp(-4.8,-.24,S)),f.current.distance=V.lerp(8.8,3,S),f.current.intensity=1.25*M.coveBrightness+S*.92);const Y=Math.min(Z,.05),N=1-Math.exp(-Y*2.4),X=a??Jo[o].lighting,O=E.clock.elapsedTime,L=E.camera.position,B=Math.atan2(L.x,L.z),U=Math.PI*.5,q=n?U:U+.16*Math.sin(B-.62)+.015*Math.sin(O*.4);E.scene.environmentRotation.y=V.damp(E.scene.environmentRotation.y,q,4,Y);const J=n?0:r.current.x,T=n?0:r.current.y;if(l.current){const _=(e?.88:X.keyIntensity)*M.keyIntensityMul,x=e?2.4:X.keyPosition[0],w=e?9.8:X.keyPosition[1],k=e?3.2:X.keyPosition[2];h.current.set(x+J*.45,w+T*.25,k-J*.25),l.current.position.lerp(h.current,N),l.current.intensity=V.lerp(l.current.intensity,_,N)}if(v.current){const _=n?1:.98+.02*Math.sin(O*.5),x=e?V.lerp(4.6,.16,S):X.rimAccentPosition[0],w=e?V.lerp(1.85,1.14,S):X.rimAccentPosition[1],k=e?V.lerp(4.4,-.48,S):X.rimAccentPosition[2],A=e?V.lerp(.16,.76,S):X.rimAccentIntensity;m.current.set(x+J*.3*(1-S),w+T*.15*(1-S),k),y.current.set(e?"#fbf7f1":X.rimAccentColor).lerp(I,S),v.current.distance=V.lerp(9.5,2.6,S),v.current.position.lerp(m.current,S>.05?.35:N),v.current.color.lerp(y.current,N),v.current.intensity=V.lerp(v.current.intensity,A*_,S>.05?.35:N)}if(t.tier!=="low"){const _=l.current!==null&&l.current.position.distanceToSquared(i.current)>4e-4,x=P.current<160||!e||M.studioBreakup>.004||M.floorFracture>.004||M.trackReveal>.004||M.brickShatter>.004||M.journey>.94||!Q.stoneLanded[3]||We.active||Q.carEnergy>.004||ut.shockEnergy>.004||_;P.current<160&&P.current++,S<.56&&x&&(z.shadowMap.needsUpdate=!0,l.current&&i.current.copy(l.current.position))}}),c.jsxs(c.Fragment,{children:[c.jsx(Yi,{}),c.jsx("ambientLight",{intensity:.035,color:"#d6d3ce"}),c.jsx("directionalLight",{ref:l,position:[2.4,9.8,3.2],intensity:.86,color:"#fbfdff",castShadow:t.tier!=="low","shadow-mapSize-width":t.shadowMapSize,"shadow-mapSize-height":t.shadowMapSize,"shadow-camera-left":-7.8,"shadow-camera-right":7.8,"shadow-camera-top":7.8,"shadow-camera-bottom":-7.8,"shadow-camera-near":2,"shadow-camera-far":23,"shadow-bias":-22e-5,"shadow-normalBias":.025,"shadow-radius":3.5}),c.jsx("pointLight",{ref:v,position:[4.6,1.85,4.4],intensity:.16,distance:9.5,decay:2,color:"#fbf7f1"}),c.jsx("primitive",{object:b}),c.jsx("primitive",{object:g}),c.jsx("spotLight",{position:[2.75,.4,1.36],target:b,angle:.27,penumbra:.85,intensity:2.65,distance:3.6,decay:2,color:"#f3f6fb"}),c.jsx("spotLight",{position:[2.75,.42,-1.24],target:g,angle:.27,penumbra:.85,intensity:2.9,distance:3.8,decay:2,color:"#f3f6fb"}),c.jsx("pointLight",{ref:f,position:[-2.9,.92,-4.8],intensity:1.25,distance:8.8,decay:2})]})}function Ki({engineering:e}){const t=p.useRef([]);return At(()=>{if(!e.active||!e.showHotspots)return;const o=e.explodeProgressRef.current;for(let a=0;a<Dr.length;a++){const r=t.current[a];if(!r)continue;const n=Dr[a],u=fr(o,n.hotspotWindow[0],n.hotspotWindow[1]);r.position.set(n.hotspotBase[0]+n.hotspotExplodeOffset[0]*u,n.hotspotBase[1]+n.hotspotExplodeOffset[1]*u,n.hotspotBase[2]+n.hotspotExplodeOffset[2]*u)}}),!e.active||!e.showHotspots?null:c.jsx("group",{name:"engineering-3d-hotspots",children:Dr.map((o,a)=>{const r=e.selectedSubsystem===o.id,n=e.hoveredSubsystem===o.id,u=e.selectedSubsystem!==null&&!r&&!n;return c.jsx("group",{ref:f=>{t.current[a]=f},position:o.hotspotBase,children:c.jsx(os,{center:!0,zIndexRange:[8,2],style:{pointerEvents:"none"},children:c.jsxs("button",{type:"button",className:["eng-pin",r?"eng-pin--active":"",n?"eng-pin--hovered":"",u?"eng-pin--dimmed":""].filter(Boolean).join(" "),"aria-label":`Inspect ${o.title}`,"aria-pressed":r,onClick:f=>{f.stopPropagation(),e.onSelectSubsystem(r?null:o.id)},onMouseEnter:()=>e.onHoverSubsystem(o.id),onMouseLeave:()=>e.onHoverSubsystem(null),onFocus:()=>e.onHoverSubsystem(o.id),onBlur:()=>e.onHoverSubsystem(null),children:[c.jsx("span",{className:"eng-pin__ring","aria-hidden":"true"}),c.jsx("span",{className:"eng-pin__dot","aria-hidden":"true"}),c.jsxs("span",{className:"eng-pin__tag",children:[c.jsx("span",{className:"eng-pin__index",children:o.index}),c.jsx("span",{className:"eng-pin__label",children:o.shortLabel})]})]})})},o.id)})})}function $i(e,t){const o={value:-4},a={value:1},r={value:0},n={value:new Pe(.56,.58,1.48)},u={value:new je("#c2c1b9")},f={value:new je("#e4e3db")},l={value:new je("#5b5d5a")},v={value:new je("#e4e3db")},b={value:new je("#5b5d5a")},g={value:.08},h={value:-8},m={value:1},y={value:new Pe(.45,.75,1.15)},I={value:0},C={value:1.5},i={value:0},P={value:new Hr(0,0,0,0)},z={value:[new Pe(.76,.31,1.17),new Pe(-.76,.31,1.17),new Pe(.76,.31,-1.28),new Pe(-.76,.31,-1.28)]},E={value:new Hr(.205,.205,.195,.195)},Z={value:0},S={value:0},Y={value:0},N={value:0},X={value:1.5},O={value:new cr},L=t??{value:new je("#e0a25e")},B=256,U=new Uint16Array(B*4),q=new yn(U,B,1,_o,go);q.minFilter=q.magFilter=wo,q.needsUpdate=!0;const J=new je,{toHalfFloat:T,fromHalfFloat:_}=ur;for(const x of e.materialRecords){const{material:w,isOpticalEmissive:k,subsystemId:A}=x,W=w.name==="Material_Chassis_Paint",ee=w.name.includes("Glass")||w.name.includes("Taillight_Housing")||w.transparent,$=w.name==="Material_Disc_Static",se=w.name==="Material_Caliper_Dynamic",K=$||se,ce=w.name==="Material_Rim_Primary"||w.name==="Material_Rim_Centerlock",fe=w.name==="Material_Exterior_Weissach_Dynamic",G=w.name==="Material_Exterior_LowerAero_Dynamic",H=w.name==="Material_Tire_Static",re=w.name==="Material_Exterior_ExhaustTips_Dynamic",F=w.name==="Material_Headlight_Emissive",ae=!k&&!ee,ve=A==="wheels-pccb",te=A==="aerodynamics",ue=A==="weissach-body",de=A==="powertrain"||re,Oe=ve?"sw":te?"sa":ue?"sb":de?"sp":"sc",Ie=K?.86:ce?.74:fe?.44:H?.22:G?.08:.14,we=K?.18:ce?.34:G?.92:W?.86:.68,Te=K?.16:ce?.32:G?.88:fe?.56:.78,ne=W?1:G?.22:fe?.35:0,Ce=W||fe,ge=$||se||ce||H,Le=$?"giDisc":se?"giCal":ce?"giRim":re?"giExh":G?"giAero":fe?"giWss":H?"giT":"giB";w.customProgramCacheKey=()=>`apex-pt-v14-${W?"paint":F?"pdls":"std"}-${ae?Le:"nogi"}-${Oe}${Ce?"-hov":""}`,w.onBeforeCompile=ye=>{ye.uniforms.uScan=h,W&&(ye.uniforms.uPaintEdge=o,ye.uniforms.uOldPaint={value:q},ye.uniforms.uSplashProgress=a,ye.uniforms.uSplashActive=r,ye.uniforms.uSplashOrigin=n,ye.uniforms.uOldColor=u,ye.uniforms.uOldFlopHighlight=f,ye.uniforms.uOldFlopShadow=l,ye.uniforms.uFlopHighlight=v,ye.uniforms.uFlopShadow=b,ye.uniforms.uFlakeSparkle=g),ae&&(ye.uniforms.uAoStrength=m,ye.uniforms.uAccent=L,ye.uniforms.uHoverTime=i,ye.uniforms.uFocusZone=Y,ye.uniforms.uFocusIntensity=N,ye.uniforms.uFocusSweep=X,ye.uniforms.uCarInvMatrix=O),Ce&&(ye.uniforms.uHoverPos=y,ye.uniforms.uHoverEnergy=I,ye.uniforms.uHoverSweep=C,ye.uniforms.uHoodHover=Z),ge&&(ye.uniforms.uWheelHeat=P,ye.uniforms.uDiscCenters=z,ye.uniforms.uDiscRadii=E),re&&(ye.uniforms.uDrsHeat=S);const Je=["varying float vHeight;",W?"varying float vPanel;":"",F?`#ifndef USE_COLOR
  attribute vec4 color;
#endif
varying vec3 vPdlsWeight;`:"",ae?`#ifndef USE_COLOR
  attribute vec4 color;
#endif
varying vec3 vCyclesGi;
varying vec3 vApexWorldNormal;
varying vec3 vApexWorldPos;`:""].filter(Boolean).join(`
`),Fe=["#include <project_vertex>","vec3 apexWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;","vHeight = apexWorldPos.y;",W?"vPanel = apexWorldPos.z + 0.36 * apexWorldPos.y;":"",F?"vPdlsWeight = color.rgb;":"",ae?`vCyclesGi = color.rgb;
vApexWorldPos = apexWorldPos;
vApexWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`:""].filter(Boolean).join(`
`);ye.vertexShader=`${Je}
${ye.vertexShader.replace("#include <project_vertex>",Fe)}`;let ft=`${["varying float vHeight;","uniform float uScan;",W?`varying float vPanel;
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
}`:"",F?"varying vec3 vPdlsWeight;":"",ae?`varying vec3 vCyclesGi;
varying vec3 vApexWorldNormal;
varying vec3 vApexWorldPos;
uniform float uAoStrength;
uniform vec3 uAccent;
uniform float uHoverTime;
uniform float uFocusZone;
uniform float uFocusIntensity;
uniform float uFocusSweep;
uniform mat4 uCarInvMatrix;
${Ce?`uniform vec3 uHoverPos;
uniform float uHoverEnergy;
uniform float uHoverSweep;
uniform float uHoodHover;`:""}
${ge?`uniform vec4 uWheelHeat;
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
${$?`float pccbHash2(vec2 p) {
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
${ye.fragmentShader}`;if(F&&(ft=ft.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          totalEmissiveRadiance *= vPdlsWeight;`)),W&&(ft=ft.replace("#include <map_fragment>",`// 1. Authentic 3-Tone Porsche Metallic Flop (facing brilliance -> core -> deep grazing lacquer)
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
          #include <map_fragment>`)),ae){const Ut=$?`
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
          }`:se||ce||H?`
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
              float faceRotor = ${se?"saturate(dot(wnThermal, toRotor) * 0.65 + 0.35)":"smoothstep(0.18, 0.92, dot(wnThermal, toRotor))"};
              float radAtten = exp(-nearDist * nearDist * ${se?"9.5":ce?"8.5":"7.5"}) * nearHeat;
              vec3 moltenBounce = vec3(1.55, 0.26, 0.028);
              reflectedLight.directDiffuse += diffuseColor.rgb * moltenBounce * faceRotor * radAtten * ${se?"0.46":ce?"0.12":"0.09"};
              reflectedLight.directSpecular += moltenBounce * faceRotor * radAtten * ${se?"0.28":ce?"0.10":"0.04"};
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
          }`:"";ft=ft.replace("#include <aomap_fragment>",`#include <aomap_fragment>
          {
            // Unpack 3-channel Blender Cycles Path-Traced GI:
            // x = Macro Studio AO (0.85m), y = Micro-Cavity Crevice AO (0.14m), z = Overhead Sky Visibility
            float macroRaw = smoothstep(0.02, 0.84, vCyclesGi.x);
            float microRaw = smoothstep(0.04, 0.78, vCyclesGi.y);
            float skyRaw   = smoothstep(0.03, 0.82, vCyclesGi.z);

            float macroOcc = mix(1.0, mix(${Ie.toFixed(2)}, 1.0, macroRaw), uAoStrength);
            float microOcc = mix(1.0, mix(0.28, 1.0, microRaw), uAoStrength * ${we.toFixed(2)});
            float skyOcc   = mix(1.0, mix(${Math.min(.86,Ie+.06).toFixed(2)}, 1.0, skyRaw), uAoStrength * ${Te.toFixed(2)});

            float combinedOcc = macroOcc * microOcc;

            // 1. Multi-Bounce Path-Traced Indirect Diffuse
            vec3 multiBounce = apexMultiBounceAO(macroOcc, diffuseColor.rgb) * microOcc;
            reflectedLight.indirectDiffuse *= multiBounce;

            // 2. Directional Overhead Specular & Clearcoat Occlusion
            #if defined( USE_CLEARCOAT )
              clearcoatSpecularIndirect *= mix(1.0, skyOcc * microOcc, ${Te.toFixed(2)});
            #endif
            #if defined( USE_ENVMAP ) && defined( STANDARD )
              float bakedDotNV = saturate( dot( geometryNormal, geometryViewDir ) );
              float specOcc = computeSpecularOcclusion( bakedDotNV, combinedOcc, material.roughness );
              reflectedLight.indirectSpecular *= mix(1.0, specOcc * skyOcc, ${Te.toFixed(2)});
            #endif

            // 3. Real-Time Path-Traced Floor-to-Body Indirect Radiosity Bounce
            float bounceW = ${ne.toFixed(2)} * uAoStrength;
            if (bounceW > 0.01) {
              vec3 wn = normalize(vApexWorldNormal);
              float downFace = saturate(-wn.y * 0.78 + 0.24);
              float nearFloor = exp(-max(0.0, vHeight) * 2.35);
              float rearBias = smoothstep(0.85, -1.65, vApexWorldPos.z);
              vec3 floorBounceCol = mix(vec3(0.038, 0.040, 0.044), uAccent * 0.085, 0.16 + 0.36 * rearBias);
              reflectedLight.indirectDiffuse += diffuseColor.rgb * floorBounceCol * downFace * nearFloor * macroOcc * bounceW;
            }
            ${Ce?`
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
              float wandBroad = pow(saturate(dot(hWn, wandH)), ${W?"22.0":"16.0"});
              float wandSharp = pow(saturate(dot(hWn, wandH)), ${W?"96.0":"52.0"});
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
            ${W?`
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
            ${se||ce||H||re?Ut:""}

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
                float frontHood = ${ue?"smoothstep(0.32, 0.72, carPos.z)":"0.0"};
                float frontNose = smoothstep(1.18, 1.62, carPos.z) * (1.0 - smoothstep(0.72, 0.98, carPos.y));
                focusMask = max(frontHood, frontNose);
                rimTint = vec3(0.92, 0.96, 1.0);
                rimGain = ${fe?"0.68":G?"0.45":"0.32"};
              } else if (uFocusZone < 2.5) {
                // Zone 2: Telescoped Front-Left Forged Wheel, Guards Red Caliper & Blazing 750°C PCCB Rotor
                float isFrontLeftWheel = ${ve?"smoothstep(0.18, 0.42, carPos.x) * smoothstep(0.18, 0.48, carPos.z)":"0.0"};
                float archLip = (1.0 - smoothstep(0.38, 0.76, length(carPos - vec3(0.84, 0.44, 1.18)))) * 0.45;
                focusMask = max(isFrontLeftWheel, archLip);
                rimTint = ${se?"vec3(1.0, 0.42, 0.16)":"vec3(0.94, 0.97, 1.0)"};
                rimGain = ${ce?"0.48":se?"0.55":H?"0.26":"0.16"};
              } else if (uFocusZone < 3.5) {
                // Zone 3: Active Carbon Swan-Neck DRS Wing & Rear Engine Louver Deck
                float isWingDeck = ${te?"1.0":"0.0"};
                float rearDeckHalo = smoothstep(-1.35, -1.78, carPos.z) * smoothstep(0.66, 0.96, carPos.y) * 0.55;
                focusMask = max(isWingDeck, rearDeckHalo);
                rimTint = vec3(0.94, 0.97, 1.0);
                rimGain = ${te?"0.64":"0.22"};
              } else {
                // Zone 4: 4.0L Flat-Six Brushed Titanium Twin Exhausts, Carbon Diffuser & Molten Engine Louvers
                float isPower = ${de?"1.0":"0.0"};
                float isRearDiffuser = ${G?"smoothstep(-1.38, -1.86, carPos.z) * (1.0 - smoothstep(0.46, 0.74, carPos.y))":"0.0"};
                float isEngineDeck = ${te?"1.0 - smoothstep(0.86, 1.06, carPos.y)":"0.0"};
                float tailGlowZone = smoothstep(-1.72, -2.12, carPos.z) * (1.0 - smoothstep(0.68, 0.94, carPos.y)) * 0.48;
                focusMask = max(max(isPower, isRearDiffuser), max(isEngineDeck, tailGlowZone));
                rimTint = ${re?"vec3(1.0, 0.78, 0.48)":"vec3(1.0, 0.56, 0.28)"};
                rimGain = ${re?"0.88":G?"0.46":"0.24"};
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
          }`),$?ft=ft.replace("#include <opaque_fragment>",`{
              ${Ut}
              outgoingLight += pccbThermalEmit;
            }
            float gap = abs(vHeight - uScan);
            outgoingLight += vec3(1.0, 0.043, 0.009) * (6.0 * exp(-gap * 126.0) + 0.36 * exp(-gap * 13.0));
            #include <opaque_fragment>`):ft=ft.replace("#include <opaque_fragment>",`float gap = abs(vHeight - uScan);
            outgoingLight += vec3(1.0, 0.043, 0.009) * (6.0 * exp(-gap * 126.0) + 0.36 * exp(-gap * 13.0));
            #include <opaque_fragment>`)}else ft=ft.replace("#include <opaque_fragment>",`float gap = abs(vHeight - uScan);
          outgoingLight += vec3(1.0, 0.043, 0.009) * (6.0 * exp(-gap * 126.0) + 0.36 * exp(-gap * 13.0));
          #include <opaque_fragment>`);ye.fragmentShader=ft},w.needsUpdate=!0}return{scan:h,aoStrength:m,hoverPos:y,hoverEnergy:I,hoverSweep:C,hoverTime:i,wheelHeat:P,discCenters:z,discRadii:E,hoodHover:Z,drsHeat:S,focusZone:Y,focusIntensity:N,focusSweep:X,carInvMatrix:O,splashProgress:a,splashActive:r,splashOrigin:n,flopHighlight:v,flopShadow:b,flakeSparkle:g,oldColor:u,oldFlopHighlight:f,oldFlopShadow:l,setFinishColors(x,w,k){v.value.set(x),b.value.set(w),g.value=k},run(x,w,k){u.value.set(x),f.value.set(w??x),l.value.set(k??x),a.value=0,r.value=1;const A=J.set(x).toArray();for(let W=0;W<B;W++){const ee=(W+.5)/B*8-4,$=V.smoothstep(ee-o.value,-.21,.21);for(let se=0;se<3;se++){const K=W*4+se;U[K]=T(V.lerp(_(U[K]),A[se],$))}}q.needsUpdate=!0,o.value=3.4},advance(x){if(a.value=x,r.value=x<.999?1:0,o.value===-4)return;const w=V.smoothstep(x,0,.76);o.value=V.lerp(3.4,-4,w)},dispose(){q.dispose()},stop(){o.value=-4,a.value=1,r.value=0}}}const Ji={exhaustTitanium:"#b8c0cd"};function Qi(e){if(e instanceof Wr){const o=e.clone();return o.vertexColors=!1,o}const t=e;return new Wr({name:e.name,color:t.color?t.color.clone():new je("#ffffff"),map:t.map??null,normalMap:t.normalMap??null,normalScale:t.normalScale?t.normalScale.clone():new Tt(1,1),roughnessMap:t.roughnessMap??null,metalnessMap:t.metalnessMap??null,aoMap:t.aoMap??null,alphaMap:t.alphaMap??null,metalness:t.metalness??.5,roughness:t.roughness??.5,transparent:e.transparent,opacity:e.opacity,alphaTest:e.alphaTest,side:e.side,vertexColors:!1})}function ec(e,t){const o=e,a=[o.map,o.normalMap,o.roughnessMap,o.metalnessMap,o.emissiveMap];for(const r of a)r&&(r.anisotropy=t,r.needsUpdate=!0)}function tc(e,t){const o={chassisPaint:[],weissachCarbon:[],lowerAero:[],rims:[],calipers:[],headlights:[],taillights:[],cabinGlass:[],doorGlassL:[],cockpitScreens:[],tachoDials:[]},a=new Map,r=new Map,n={};let u=0;const f=new Set(["Group_Exterior","Group_Dynamics","Group_Interior","Group_PowerTrain","Group_Suspension","Node_Hood","Node_Door_L","Node_Door_R","Node_Wind_DRS","Wheel_Node_FL","Wheel_Node_FR","Wheel_R"]);return e.traverse(l=>{if(l.name&&f.has(l.name)&&(n[l.name]=l),!(l instanceof Kt)||l.userData.isXrayGhost)return;u+=1;const v=l.name||"";r.set(l,l.material);const g=(Array.isArray(l.material)?l.material:[l.material]).map(m=>{if(!m)return m;const y=m.name||"",I=v==="Signal_Front_Emissive"?"front-drl":v.includes("Signal_Side")?"side-signal":v==="Door_Glass_L"?"door-glass-l":v==="Interior_Tacho_Needle"?"tacho-needle":"std",C=`${y}::${I}`;if(a.has(C))return a.get(C);const i=Qi(m);if(ec(i,t.anisotropy),I==="front-drl")i.map=null,i.color.set("#ffffff"),i.emissive.set("#f4f7fc"),i.emissiveIntensity=2.6,i.metalness=0,i.roughness=.06,i.toneMapped=!1,o.headlights.push(i);else if(I==="tacho-needle")i.color.set("#ef1c26"),i.emissive.set("#c4121a"),i.emissiveIntensity=.72,i.metalness=.1,i.roughness=.25,o.tachoDials.push(i);else if(y==="Material_Chassis_Paint")i.color.set("#bfc0b9"),i.metalness=.34,i.roughness=.135,i.clearcoat=1,i.clearcoatRoughness=.018,i.ior=1.52,i.reflectivity=.98,i.envMapIntensity=1.48,i.normalMap=t.textures.metallicFlakeNormal,i.normalScale.set(.003,.003),o.chassisPaint.push(i);else if(y==="Material_Exterior_Weissach_Dynamic"||y==="Material_Carbon_Trim_Static")i.map=t.textures.carbonWeaveAlbedo,i.roughnessMap=t.textures.carbonWeaveRoughness,i.normalMap=t.textures.carbonWeaveNormal,i.normalScale.set(.34,.34),i.color.set(y==="Material_Exterior_Weissach_Dynamic"?"#d8dde6":"#aeb4bf"),i.metalness=.2,i.roughness=.42,i.clearcoat=.96,i.clearcoatRoughness=.055,i.ior=1.52,i.envMapIntensity=1.58,o.weissachCarbon.push(i);else if(y==="Material_Exterior_LowerAero_Dynamic")i.map=null,i.color.set("#08090c"),i.metalness=.08,i.roughness=.38,i.clearcoat=.22,i.clearcoatRoughness=.24,i.envMapIntensity=.56,i.normalMap=t.textures.carbonWeaveNormal,i.normalScale.set(.22,.22),o.lowerAero.push(i);else if(y==="Material_Rim_Primary")i.color.set("#7e8694"),i.metalness=.72,i.roughness=.26,i.clearcoat=.32,i.clearcoatRoughness=.14,i.envMapIntensity=2.35,o.rims.push(i);else if(y==="Material_Rim_Centerlock")i.color.set("#4c525e"),i.metalness=.78,i.roughness=.24,i.clearcoat=.24,i.envMapIntensity=1.9,o.rims.push(i);else if(y==="Material_Caliper_Dynamic")i.color.set("#e8161e"),i.emissive.set("#580508"),i.emissiveIntensity=.48,i.metalness=.14,i.roughness=.18,i.clearcoat=1,i.clearcoatRoughness=.035,i.envMapIntensity=2,o.calipers.push(i);else if(y==="Material_Disc_Static")i.color.set("#eef3fc"),i.map=t.textures.brakeDiscBrushed,i.roughnessMap=t.textures.brakeDiscRoughness,i.metalness=.45,i.roughness=.44,i.clearcoat=.16,i.envMapIntensity=2.6;else if(y==="Material_Tire_Static")i.color.set("#1f2228"),i.metalness=.04,i.roughness=.72,i.clearcoat=.03,i.envMapIntensity=.72,i.normalMap=t.textures.tireRubberNormal,i.normalScale.set(.36,.36);else if(y==="Material_Glass_Cabin_Static")i.color.set("#06070a"),i.transparent=!0,i.opacity=.25,i.transmission=0,i.metalness=.1,i.roughness=.015,i.clearcoat=1,i.clearcoatRoughness=.015,i.ior=1.52,i.reflectivity=.96,i.envMapIntensity=1.32,i.depthWrite=!1,I==="door-glass-l"?o.doorGlassL.push(i):o.cabinGlass.push(i);else if(y==="Material_Glass_Lights_Static"||y==="Material_Taillight_Housing_Static")i.color.set("#14171d"),i.transparent=!0,i.opacity=y==="Material_Glass_Lights_Static"?.15:.24,i.transmission=0,i.metalness=.12,i.roughness=.015,i.clearcoat=1,i.clearcoatRoughness=.015,i.ior=1.52,i.envMapIntensity=1.55,i.depthWrite=!1;else if(y==="Material_Glass_Black_Static"||y==="Material_Plastic_Smooth_Static"||y==="Material_Structure_Lucid_Static")i.color.set("#050608"),i.metalness=.14,i.roughness=.12,i.clearcoat=.85,i.clearcoatRoughness=.05,i.envMapIntensity=.88;else if(y==="Material_Headlight_Emissive")i.color.set("#ffffff"),i.emissive.set("#f4f8ff"),i.emissiveIntensity=2.55,i.roughness=.04,i.metalness=0,i.toneMapped=!1,o.headlights.push(i);else if(y==="Material_Signal_Emissive"){const P=I==="side-signal";i.color.set(P?"#3c2110":"#ffffff"),i.emissive.set(P?"#ff6a00":"#f2f6ff"),i.emissiveIntensity=P?.45:2.5,i.roughness=.08,i.metalness=0,i.toneMapped=P,o.headlights.push(i)}else y==="Material_Taillight_Emissive"||y==="Material_Taillight_Brake_Emissive"?(i.color.set("#ff2626"),i.emissive.set("#e81218"),i.emissiveIntensity=y==="Material_Taillight_Emissive"?2.8:2,i.roughness=.12,i.metalness=0,i.toneMapped=!1,o.taillights.push(i)):y==="Material_Reflector_Red_Static"?(i.color.set("#960e14"),i.metalness=.25,i.roughness=.18,i.clearcoat=.85,i.envMapIntensity=1.25):y==="Material_Exterior_ExhaustTips_Dynamic"?(i.map=null,i.color.set(Ji.exhaustTitanium),i.metalness=.94,i.roughness=.22,i.clearcoat=.12,i.envMapIntensity=2):y==="Exterior_Badges"||y==="Material_Logo_Static"||y==="Material_Exterior_Badges_Dynamic"?(i.map||i.color.set("#a8b0bc"),i.metalness=y==="Exterior_Badges"?.55:.8,i.roughness=.2,i.clearcoat=.65,i.envMapIntensity=y==="Exterior_Badges"?2.2:1.65,y==="Exterior_Badges"&&(i.emissive.set("#2a1d08"),i.emissiveIntensity=.22)):y==="Material_RubberTrim_Static"||y==="Material_RubberTrim2_Staitc"||y==="Material_Wheels_Bolts_Static"?(i.color.set("#121418"),i.metalness=.04,i.roughness=.78,i.clearcoat=0,i.envMapIntensity=.5):y==="Material_Mirror_Glass_Static"?(i.color.set("#68717e"),i.metalness=.92,i.roughness=.08,i.envMapIntensity=.85):y==="Material_Radiator_Static"||y==="Material_Behind_Vents_Static"||y==="Material_Structure_Opaque_Static"||y==="Material_Warning_Triangle_Static"?(i.color.set("#14171d"),i.metalness=.42,i.roughness=.66,i.envMapIntensity=.5):y==="Material_Leather_Primary"||y==="Material_Upper_Leather_Dynamic"||y==="Material_Wheel_Leather_Dynamic"?(i.color.set(y==="Material_Leather_Primary"?"#1c1f26":"#181b22"),i.metalness=.02,i.roughness=.72,i.clearcoat=.05,i.envMapIntensity=.82):y==="Material_Leather_Secondary"||y==="Material_Interior_Accent_Dynamic"||y==="Material_Interior_Stitching_Dynamic"?(i.color.set("#c4161e"),i.emissive.set("#1a0204"),i.emissiveIntensity=.08,i.metalness=.04,i.roughness=.62,i.clearcoat=.06,i.envMapIntensity=.72):y==="Material_Interior_Screen_Digital"?(i.color.set("#0e1117"),i.map=t.textures.pcmTelemetryScreen,i.emissive.set("#ffffff"),i.emissiveMap=t.textures.pcmTelemetryScreen,i.emissiveIntensity=1.05,i.roughness=.24,i.metalness=.04,i.clearcoat=.16,i.clearcoatRoughness=.22,i.envMapIntensity=.14,o.cockpitScreens.push(i)):y==="Material_Interior_Screen_GPS_Digital"?(i.color.set("#0e1117"),i.map=t.textures.clusterDigitalScreen,i.emissive.set("#ffffff"),i.emissiveMap=t.textures.clusterDigitalScreen,i.emissiveIntensity=1.08,i.roughness=.24,i.metalness=.04,i.clearcoat=.16,i.clearcoatRoughness=.22,i.envMapIntensity=.14,o.cockpitScreens.push(i)):y==="Material_Sticker_Tacho_Dynamic"?(i.emissive.set("#fff4e4"),i.map&&(i.emissiveMap=i.map),i.emissiveIntensity=.42,i.roughness=.24,i.metalness=.05,o.tachoDials.push(i)):y==="Material_DashClock_Dynamic"?(i.color.set("#ffffff"),i.map=t.textures.sportChronoDial,i.emissive.set("#ffeed8"),i.emissiveMap=t.textures.sportChronoDial,i.emissiveIntensity=.35,i.roughness=.16,i.metalness=.12,o.tachoDials.push(i)):y==="Material_Interior_Metal_Static"||y==="Material_Interior_Metal_Lucid_Static"||y==="Material_Interior_Padel_Metal_Static"||y==="Material_Interior_Metallic_Structure_Static"?(i.color.set("#8c94a2"),i.metalness=.82,i.roughness=.28,i.envMapIntensity=1.45):(y.includes("Interior")||y.includes("SteeringWheel"))&&(i.envMapIntensity=Math.max(.75,Math.min(i.envMapIntensity??1,1.15)),i.roughness<.08&&!y.includes("Glass")&&!y.includes("Lucid")&&(i.roughness=.52));return i.fog=!1,i.needsUpdate=!0,a.set(C,i),i});l.material=Array.isArray(l.material)?g:g[0];const h=v.includes("Glass")||v.includes("Windows")||v.includes("Emissive");l.castShadow=!h,l.receiveShadow=!v.includes("Emissive")}),{handles:o,meshCount:u,materialCount:a.size,dispose(){r.forEach((l,v)=>{v.material=l}),a.forEach(l=>l.dispose()),r.clear(),a.clear()},namedAssemblies:n}}const oc=new je("#13161d"),rc=new je("#c7d6ec"),or=new Wo,fn=new Gr;function la(e,t){const o=e.parent;if(!o)return new Pe(...t);const a=o.worldToLocal(new Pe(0,0,0));return o.worldToLocal(new Pe(t[0],t[1],t[2])).sub(a)}function ac(e,t){const o=e.name||"",a=new Set;let r=e;for(;r;)r.name&&a.add(r.name),r=r.parent;return a.has("Node_Wind_DRS")||a.has("Aero_Engine_Fans_Carbon")||t.upperWingAero.includes(e)||t.wingBadges.includes(e)?"aerodynamics":a.has("Group_Dynamics")||a.has("Wheel_Node_FL")||a.has("Wheel_Node_FR")||a.has("Wheel_R")||o.startsWith("Wheel_RL_")||o.startsWith("Wheel_RR_")?"wheels-pccb":a.has("Node_Hood")||a.has("Aero_Roof_Panel")||a.has("Node_Door_L")||a.has("Node_Door_R")||a.has("Windows_Cabin_Static")||a.has("Chassis_Window_Trims_Static")?"weissach-body":a.has("Group_PowerTrain")||a.has("Chassis_Powertrain_Static")||a.has("Exterior_ExhaustTips_Dynamic")?"powertrain":a.has("Group_Interior")?"cockpit":"chassis-optics"}function nc(e,t){e.updateMatrixWorld(!0);const o=[],a=new Set,r=(h,m,y,I,C)=>{if(!h||a.has(h))return;a.add(h);const[i,P,z]=m,E=y<.2,S=la(h,[i*(E?1.42:1.22),P*(E?1.54:1.14),z*1.35]),N=/^(Tire_|Rim_|Wheel_R[LR]_(rim|tire)_)/.test(h.name)&&h.parent?{centre:h.parent.worldToLocal(new Ro().setFromObject(h).getCenter(new Pe)),axis:la(h,[1,0,0]).normalize()}:void 0;o.push({axle:N,studioOffset:S,object:h,basePosition:h.position.clone(),baseQuaternion:h.quaternion.clone(),localOffset:la(h,m),rotationDelta:C?new Gr(C[0],C[1],C[2],"XYZ"):void 0,startT:y,endT:I})},n=h=>e.getObjectByName(h);r(n("Aero_Roof_Panel"),[0,.92,-.02],.04,.4),r(n("Interior_Headliner"),[0,.72,-.02],.08,.42),r(n("Windows_Cabin_Static"),[0,.56,.02],.08,.42),r(n("Chassis_Window_Trims_Static"),[0,.42,0],.1,.44),r(n("Node_Hood"),[0,.62,.44],.02,.38,[-.11,0,0]),r(n("Node_Door_L"),[.92,.1,.04],.04,.42,[0,.09,0]),r(n("Node_Door_R"),[-.92,.1,.04],.04,.42,[0,-.09,0]),r(n("Node_Wind_DRS"),[0,.72,-.42],.06,.44),t.upperWingAero.forEach(h=>r(h,[0,.72,-.42],.06,.44)),t.wingBadges.forEach(h=>r(h,[0,.72,-.42],.06,.44)),r(n("Aero_Engine_Fans_Carbon"),[0,.5,-.24],.1,.46),r(n("Hub_FR"),[.14,.01,0],.22,.56),r(n("Brake_Static_FR"),[.28,.02,0],.22,.58),r(n("Caliper_Paint_FR"),[.28,.02,0],.22,.58),r(n("Disc_FR"),[.52,.03,0],.25,.64),r(n("Rim_Center_FR"),[.86,.04,0],.28,.68),r(n("Rim_Outer_FR"),[.86,.04,0],.28,.68),r(n("Tire_FR"),[1.22,.05,0],.3,.72),r(n("Hub_FL"),[-.14,.01,0],.22,.56),r(n("Brake_Static_FL"),[-.28,.02,0],.22,.58),r(n("Caliper_Paint_FL"),[-.28,.02,0],.22,.58),r(n("Disc_FL"),[-.52,.03,0],.25,.64),r(n("Rim_Center_FL"),[-.86,.04,0],.28,.68),r(n("Rim_Outer_FL"),[-.86,.04,0],.28,.68),r(n("Tire_FL"),[-1.22,.05,0],.3,.72),t.rearLeftParts.caliper.forEach(h=>r(h,[.28,.02,0],.26,.62)),t.rearLeftParts.disc.forEach(h=>r(h,[.52,.03,0],.29,.68)),t.rearLeftParts.rim.forEach(h=>r(h,[.86,.04,0],.32,.72)),t.rearLeftParts.tire.forEach(h=>r(h,[1.22,.05,0],.34,.76)),t.rearRightParts.caliper.forEach(h=>r(h,[-.28,.02,0],.26,.62)),t.rearRightParts.disc.forEach(h=>r(h,[-.52,.03,0],.29,.68)),t.rearRightParts.rim.forEach(h=>r(h,[-.86,.04,0],.32,.72)),t.rearRightParts.tire.forEach(h=>r(h,[-1.22,.05,0],.34,.76)),r(n("Chassis_Paint"),[0,.26,0],.4,.84),r(n("Badge_Rear_Lettering"),[0,.26,0],.4,.84),t.bodyBadges.forEach(h=>r(h,[0,.26,0],.4,.84)),r(n("Node_Light_Front"),[0,.26,.34],.44,.88),r(n("Node_Light_Rear"),[0,.26,-.34],.44,.88),r(n("Seats_Leather_Primary"),[0,.42,-.04],.42,.88),r(n("Seats_Leather_Secondary"),[0,.42,-.04],.42,.88),r(n("Seats_Structure_Static"),[0,.42,-.04],.42,.88),r(n("Node_SteeringWheel"),[0,.28,-.22],.46,.9);const u=n("Group_Interior");if(u)for(const h of u.children)a.has(h)||r(h,[0,.12,0],.46,.9);r(n("Chassis_Powertrain_Static"),[0,.02,-.26],.48,.94),r(n("Exterior_ExhaustTips_Dynamic"),[0,.02,-.78],.46,.96),t.lowerAeroPackage.forEach(h=>r(h,[0,-.045,0],.44,.92)),r(n("Chassis_Underbody_Static"),[0,-.055,0],.46,.94),r(n("Group_Suspension"),[0,-.025,0],.5,.96);const f=new Map,l=[];e.traverse(h=>{if(!(h instanceof Kt)||h.userData.isXrayGhost)return;const m=ac(h,t);l.push({mesh:h,subsystemId:m});const y=Array.isArray(h.material)?h.material:[h.material];for(const I of y){if(!(I instanceof qt))continue;let C=f.get(I.uuid);C||(C=new Set,f.set(I.uuid,C)),C.add(m)}});const v=new Map,b=[],g=[];for(const{mesh:h,subsystemId:m}of l){const I=(Array.isArray(h.material)?h.material:[h.material]).map(C=>{if(!(C instanceof qt))return C;const i=`${C.uuid}::${m}`;let P=v.get(i);if(!P){(f.get(C.uuid)?.size??1)>1?(P=C.clone(),g.push(P)):P=C,v.set(i,P);const E=P.emissiveIntensity>=.4&&(P.name.includes("Emissive")||P.name.includes("Headlight")||P.name.includes("Taillight")||P.name.includes("Signal")||P.name.includes("Screen"));b.push({material:P,subsystemId:m,baseColor:P.color.clone(),dimmedColor:P.color.clone().lerp(oc,.58),baseEnvIntensity:P.envMapIntensity,baseEmissive:P.emissive.clone(),baseEmissiveIntensity:P.emissiveIntensity,isOpticalEmissive:E})}return P});h.material=Array.isArray(h.material)?I:I[0]}return{tracks:o,materialRecords:b,clonedMaterials:g,dispose:()=>{g.forEach(h=>h.dispose())}}}function Ar(e,t,o=!1){const a=V.clamp(t,0,1);for(let r=0;r<e.tracks.length;r++){const n=e.tracks[r],u=fr(a,n.startT,n.endT),f=o?n.studioOffset:n.localOffset;if(n.object.position.set(n.basePosition.x+f.x*u,n.basePosition.y+f.y*u,n.basePosition.z+f.z*u),n.axle){const{centre:l,axis:v}=n.axle;or.setFromAxisAngle(v,o?-u*Math.PI*.85:0),n.object.quaternion.copy(n.baseQuaternion).premultiply(or),o&&u>0&&n.object.position.copy(n.basePosition).sub(l).applyQuaternion(or).add(l).addScaledVector(f,u)}n.rotationDelta&&(u<=1e-4?n.object.quaternion.copy(n.baseQuaternion):(fn.set(n.rotationDelta.x*u,n.rotationDelta.y*u,n.rotationDelta.z*u,"XYZ"),or.setFromEuler(fn),n.object.quaternion.copy(n.baseQuaternion).multiply(or)))}}function sc(e,t,o){for(let a=0;a<e.materialRecords.length;a++){const r=e.materialRecords[a],n=r.material;if(!t){n.color.lerp(r.baseColor,o),n.envMapIntensity=V.lerp(n.envMapIntensity,r.baseEnvIntensity,o),r.isOpticalEmissive||(n.emissive.lerp(r.baseEmissive,o),n.emissiveIntensity=V.lerp(n.emissiveIntensity,r.baseEmissiveIntensity,o));continue}r.subsystemId===t?(n.color.lerp(r.baseColor,o),n.envMapIntensity=V.lerp(n.envMapIntensity,Math.min(2.6,r.baseEnvIntensity*1.28),o),r.isOpticalEmissive||(n.emissive.lerp(rc,o),n.emissiveIntensity=V.lerp(n.emissiveIntensity,.075,o))):(n.color.lerp(r.dimmedColor,o),n.envMapIntensity=V.lerp(n.envMapIntensity,r.baseEnvIntensity*.3,o),r.isOpticalEmissive||(n.emissive.lerp(r.baseEmissive,o),n.emissiveIntensity=V.lerp(n.emissiveIntensity,r.baseEmissiveIntensity,o)))}}const Po=new Wo,dn=new Gr,yo=new Ro,Cr=new Pe,ua=new Pe;function fa(e,t){const o=e.parent;if(!o)return new Pe(...t);const a=o.worldToLocal(new Pe(0,0,0));return o.worldToLocal(new Pe(t[0],t[1],t[2])).sub(a)}function ic(e,t){e.updateMatrixWorld(!0);const o=[],a=new Set,r=(i,P,z,E)=>{if(!i||a.has(i))return;a.add(i);let Z;(E?.wheelRoll||E?.spinsInTunnel)&&i.parent&&(yo.setFromObject(i),yo.getCenter(Cr),Z={centre:i.parent.worldToLocal(Cr.clone()),axis:fa(i,[1,0,0]).normalize(),rollRadians:E.wheelRoll??0,spinsInTunnel:E.spinsInTunnel}),o.push({object:i,zone:P,basePosition:i.position.clone(),baseQuaternion:i.quaternion.clone(),localOffset:fa(i,z),rotationDelta:E?.rotationDelta?new Gr(E.rotationDelta[0],E.rotationDelta[1],E.rotationDelta[2],"XYZ"):void 0,axle:Z})},n=i=>e.getObjectByName(i),u=[];for(const i of["Wheel_Node_FR","Wheel_Node_FL"]){const P=n(i);P&&P.parent&&(yo.setFromObject(P),yo.getCenter(Cr),u.push({object:P,basePosition:P.position.clone(),baseQuaternion:P.quaternion.clone(),pivot:P.parent.worldToLocal(Cr.clone()),axis:fa(P,[0,1,0]).normalize()}))}r(n("Tire_FR"),"wheel-front-l",[.45,.006,0],{wheelRoll:-.18,spinsInTunnel:!0}),r(n("Rim_Outer_FR"),"wheel-front-l",[.45,.006,0],{wheelRoll:-.18,spinsInTunnel:!0}),r(n("Rim_Center_FR"),"wheel-front-l",[.45,.006,0],{wheelRoll:-.18,spinsInTunnel:!0}),r(n("Disc_FR"),"wheel-front-l",[.052,0,0],{spinsInTunnel:!0}),r(n("Caliper_Paint_FR"),"wheel-front-l",[.052,0,0]),r(n("Brake_Static_FR"),"wheel-front-l",[.052,0,0]),r(n("Tire_FL"),"wheel-front-r",[-.435,.012,-.024],{wheelRoll:-.18,spinsInTunnel:!0}),r(n("Rim_Outer_FL"),"wheel-front-r",[-.435,.012,-.024],{wheelRoll:-.18,spinsInTunnel:!0}),r(n("Rim_Center_FL"),"wheel-front-r",[-.435,.012,-.024],{wheelRoll:-.18,spinsInTunnel:!0}),r(n("Disc_FL"),"wheel-front-r",[-.052,0,0],{spinsInTunnel:!0}),r(n("Caliper_Paint_FL"),"wheel-front-r",[-.052,0,0]),r(n("Brake_Static_FL"),"wheel-front-r",[-.052,0,0]),t.rearLeftParts.tire.forEach(i=>r(i,"wheel-rear-l",[.42,.012,-.032],{wheelRoll:-.16,spinsInTunnel:!0})),t.rearLeftParts.rim.forEach(i=>r(i,"wheel-rear-l",[.42,.012,-.032],{wheelRoll:-.16,spinsInTunnel:!0})),t.rearLeftParts.disc.forEach(i=>r(i,"wheel-rear-l",[.048,0,0],{spinsInTunnel:!0})),t.rearLeftParts.caliper.forEach(i=>r(i,"wheel-rear-l",[.048,0,0])),t.rearRightParts.tire.forEach(i=>r(i,"wheel-rear-r",[-.42,.012,-.032],{wheelRoll:-.16,spinsInTunnel:!0})),t.rearRightParts.rim.forEach(i=>r(i,"wheel-rear-r",[-.42,.012,-.032],{wheelRoll:-.16,spinsInTunnel:!0})),t.rearRightParts.disc.forEach(i=>r(i,"wheel-rear-r",[-.048,0,0],{spinsInTunnel:!0})),t.rearRightParts.caliper.forEach(i=>r(i,"wheel-rear-r",[-.048,0,0])),r(n("Node_Hood"),"hood",[0,.008,.01],{rotationDelta:[-.068,0,0]}),r(n("Node_Door_L"),"door-l",[.076,.006,0],{rotationDelta:[0,-.018,0]}),r(n("Node_Door_R"),"door-r",[-.076,.006,0],{rotationDelta:[0,.018,0]}),r(n("Aero_Engine_Fans_Carbon"),"drs-engine",[0,.056,.014],{rotationDelta:[.048,0,0]}),r(n("Node_Wind_DRS"),"drs-engine",[0,.022,-.01]),t.upperWingAero.forEach(i=>r(i,"drs-engine",[0,.022,-.01])),t.wingBadges.forEach(i=>r(i,"drs-engine",[0,.022,-.01]));const f=[n("Disc_FR")?[n("Disc_FR")]:[],n("Disc_FL")?[n("Disc_FL")]:[],t.rearLeftParts.disc,t.rearRightParts.disc],l=[new Pe(.76,.31,1.17),new Pe(-.76,.31,1.17),new Pe(.76,.31,-1.28),new Pe(-.76,.31,-1.28)],v=new Hr(.205,.205,.195,.195),b=()=>{e.updateMatrixWorld(!0);for(let i=0;i<4;i++){const P=f[i];if(P.length!==0){yo.makeEmpty();for(let z=0;z<P.length;z++)yo.expandByObject(P[z]);if(!yo.isEmpty()){yo.getCenter(l[i]),yo.getSize(ua);const z=Math.max(ua.y,ua.z)*.5;z>.08&&z<.35&&v.setComponent(i,z)}}}};b();const g={};for(let i=0;i<Zt.length;i++)g[Zt[i]]={value:0,velocity:0};const h=new Hr(0,0,0,0),m=(i,P,z)=>{const E=i.axle?.spinsInTunnel?z:0;if(P<=1e-4&&Math.abs(E)<=1e-4){i.object.position.copy(i.basePosition),i.object.quaternion.copy(i.baseQuaternion);return}if(i.axle){const{centre:Z,axis:S,rollRadians:Y}=i.axle,N=Y*P+E;Po.setFromAxisAngle(S,N),i.object.quaternion.copy(i.baseQuaternion).premultiply(Po),i.object.position.copy(i.basePosition).sub(Z).applyQuaternion(Po).add(Z).addScaledVector(i.localOffset,P);return}i.object.position.set(i.basePosition.x+i.localOffset.x*P,i.basePosition.y+i.localOffset.y*P,i.basePosition.z+i.localOffset.z*P),i.rotationDelta?(dn.set(i.rotationDelta.x*P,i.rotationDelta.y*P,i.rotationDelta.z*P,"XYZ"),Po.setFromEuler(dn),i.object.quaternion.copy(i.baseQuaternion).multiply(Po)):i.object.quaternion.copy(i.baseQuaternion)},y=i=>{for(let P=0;P<u.length;P++){const z=u[P];Math.abs(i)<=2e-4?(z.object.position.copy(z.basePosition),z.object.quaternion.copy(z.baseQuaternion)):(Po.setFromAxisAngle(z.axis,i),z.object.quaternion.copy(z.baseQuaternion).premultiply(Po),z.object.position.copy(z.basePosition).sub(z.pivot).applyQuaternion(Po).add(z.pivot))}},C={tracks:o,springs:g,wheelHeat:h,discCentersWorld:l,discRadii:v,anyActive:!1,step(i,P,z){let E=0;const Z=M.qaScrollActive,S=82,Y=17.8,N={hood:M.scrollHoodOpen,"wheel-front-l":M.scrollWheelFrontPeek,"drs-engine":M.scrollEngineGlow};for(let T=0;T<Zt.length;T++){const _=Zt[T],x=P?Q.carZoneEnergy[_]:0,w=P?N[_]??0:0,k=Math.max(x,w),A=g[_];if((z||Z)&&P)A.value=k,A.velocity=0;else{const W=(k-A.value)*S-A.velocity*Y;A.velocity+=W*i,A.value+=A.velocity*i,Math.abs(A.value)<4e-4&&Math.abs(A.velocity)<.001&&k===0&&(A.value=0,A.velocity=0),A.value=V.clamp(A.value,-.02,1.06)}A.value>E&&(E=A.value)}const X=P?M.trackBrakeHeat:0,O=[P?Math.min(1,Math.max(g["wheel-front-l"].value*1.08,X)):0,P?Math.min(1,Math.max(g["wheel-front-r"].value*1.08,X*.94)):0,P?Math.min(1,Math.max(g["wheel-rear-l"].value*1.08,X*.96)):0,P?Math.min(1,Math.max(g["wheel-rear-r"].value*1.08,X*.9)):0];let L=0;for(let T=0;T<4;T++){const _=h.getComponent(T),x=O[T],w=(z||Z)&&P?x:V.damp(_,x,x>_?4.4:2.1,i),k=w<.001&&x===0?0:w;h.setComponent(T,k),k>L&&(L=k)}const B=P&&(M.trackSpeed>.001||Math.abs(M.wheelSpin)>.001)?M.wheelSpin:0,U=P?M.steerAngle:0,q=C.anyActive,J=E>4e-4||L>.001||Math.abs(B)>.001||Math.abs(U)>4e-4;if(C.anyActive=J,!J&&!q)return!1;y(U);for(let T=0;T<o.length;T++){const _=o[T];m(_,Math.max(0,g[_.zone].value),B)}return L>.001&&b(),J},resetToRest:()=>{for(let i=0;i<Zt.length;i++){const P=Zt[i];g[P].value=0,g[P].velocity=0}h.set(0,0,0,0),y(0);for(let i=0;i<o.length;i++)m(o[i],0,0);C.anyActive=!1}};return C}function da(e){const t=Math.sin(e*127.1+311.7)*43758.5453123;return t-Math.floor(t)}const pa=44;function kr(e,t,o,a){const r=[];for(let f=0;f<=48;f++){const l=f/48,v=Math.pow(l,1.25)*(.075*a),b=t*(l*Math.PI*5.6)+o,g=e.x+t*(l*.14)+Math.cos(b)*v,h=e.y+l*.09+Math.sin(b)*v*.8+Math.sin(l*5.2+o)*.032*l,m=e.z-l*3.55;r.push(new Pe(g,h,m))}const u=new _a(r);return new bn(u,64,.0068*a,7,!1)}function cc({vehicleRoot:e,groundingOffset:t,actuatorRef:o,active:a}){const r=p.useRef(null),n=p.useRef(null),u=p.useRef(null),f=p.useRef(null),l=p.useRef(null),v=p.useRef(null),b=p.useRef(null),g=p.useRef(null),h=p.useRef(null),m=p.useMemo(()=>{const C=new qt({color:"#b8c0cc",roughness:.26,metalness:.92,envMapIntensity:1.45}),i=new qt({color:"#626a78",roughness:.34,metalness:.88,envMapIntensity:1.25}),P=new bo(.032,.032,1,20);P.rotateZ(Math.PI*.5);const z=new bo(.056,.056,.034,24);z.rotateZ(Math.PI*.5);const E=new bo(.044,.044,.075,16);E.rotateZ(Math.PI*.5),e.updateMatrixWorld(!0);const Z=e.getObjectByName("Wing_Flap_Active")??e.getObjectByName("Node_Wind_DRS"),S=new Pe(.86,1.28,-2.28),Y=new Pe(-.86,1.28,-2.28);if(Z){const _=new Ro().setFromObject(Z);if(!_.isEmpty()){const x=_.max.y+t[1]-.02,w=_.min.z+t[2]+.04;S.set(_.max.x+t[0]-.01,x,w),Y.set(_.min.x+t[0]+.01,x,w)}}const N=[kr(S,1,0,.92),kr(S,1,2.7,1.42),kr(Y,-1,.4,.92),kr(Y,-1,3.1,1.42)],X=new tt({transparent:!0,depthWrite:!1,side:Mo,blending:rs,uniforms:{uOpacity:{value:0},uTime:{value:0}},vertexShader:`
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
      `}),O=new bo(.004,.03,.25,18,10,!0);O.translate(0,.125,0),O.rotateX(-Math.PI*.5);const L=new bo(.006,.048,.46,20,12,!0);L.translate(0,.23,0),L.rotateX(-Math.PI*.5);const B=new tt({transparent:!0,depthWrite:!1,blending:It,side:Mo,toneMapped:!1,uniforms:{uIntensity:{value:0},uTime:{value:0}},vertexShader:`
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
      `}),U=new tt({transparent:!0,depthWrite:!1,blending:It,side:Mo,toneMapped:!1,uniforms:{uIntensity:{value:0},uTime:{value:0}},vertexShader:`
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
      `}),q=new Bt(1,1),J=new Float32Array(pa);q.setAttribute("aSparkAlpha",new uo(J,1));const T=new tt({transparent:!0,depthWrite:!1,blending:It,side:Mo,toneMapped:!1,vertexShader:`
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
      `});return{titaniumMat:C,collarMat:i,shaftGeo:P,collarGeo:z,splineGeo:E,vortexGeos:N,vortexMat:X,flameCoreGeo:O,flameOuterGeo:L,flameCoreMat:B,flameOuterMat:U,sparkGeo:q,sparkMat:T}},[e,t]);p.useEffect(()=>{const C=[n.current,u.current,f.current,b.current];for(const i of C)i&&(i.userData.ignoreHoverRaycast=!0);return()=>{m.titaniumMat.dispose(),m.collarMat.dispose(),m.shaftGeo.dispose(),m.collarGeo.dispose(),m.splineGeo.dispose(),m.vortexGeos.forEach(i=>i.dispose()),m.vortexMat.dispose(),m.flameCoreGeo.dispose(),m.flameOuterGeo.dispose(),m.flameCoreMat.dispose(),m.flameOuterMat.dispose(),m.sparkGeo.dispose(),m.sparkMat.dispose()}},[m]);const y=p.useMemo(()=>new To,[]),I=p.useMemo(()=>new Pe,[]);return At(C=>{const i=C.clock.elapsedTime,P=o.current;if(!a){r.current&&(r.current.visible=!1),l.current&&(l.current.visible=!1),v.current&&(v.current.visible=!1),b.current&&(b.current.visible=!1),g.current&&(g.current.intensity=0),h.current&&(h.current.intensity=0);return}const z=P?Math.max(0,P.springs["wheel-front-l"].value):0,E=r.current;if(E&&P){const N=z>.04;if(E.visible=N,N){I.copy(P.discCentersWorld[0]).applyMatrix4(Yt.matrixWorldInverse);const X=Math.max(.02,z*.435);E.position.set(I.x,I.y,I.z),E.rotation.x=M.wheelSpin,n.current&&(n.current.position.set(X*.5,0,0),n.current.scale.set(X+.04,1,1)),u.current&&u.current.position.set(X*.36,0,0),f.current&&f.current.position.set(X*.86,0,0)}}if(g.current){const N=M.focusIntensity;g.current.position.copy(M.focusLightLocal),g.current.intensity=N*3.2}const Z=M.wingVortexOpacity;l.current&&(l.current.visible=Z>.015,m.vortexMat.uniforms.uOpacity.value=Z,m.vortexMat.uniforms.uTime.value=M.qaScrollActive?1.6:i);const S=M.exhaustFlame;if(v.current){v.current.visible=S>.02,m.flameCoreMat.uniforms.uIntensity.value=S,m.flameCoreMat.uniforms.uTime.value=i,m.flameOuterMat.uniforms.uIntensity.value=S,m.flameOuterMat.uniforms.uTime.value=i;const N=M.qaScrollActive?.96:.82+.26*Math.sin(i*52)*Math.cos(i*19);v.current.scale.set(1,1,Math.max(.5,S*N))}if(h.current){const N=M.qaScrollActive?1:.85+.25*Math.sin(i*58);h.current.intensity=S*2.15*N}const Y=b.current;if(Y){const N=M.trackBrakeHeat,X=N>.08&&M.trackSpeed>.15;if(Y.visible=X,X){const O=m.sparkGeo.getAttribute("aSparkAlpha"),L=M.qaScrollActive?1.35:i*2.5;for(let B=0;B<pa;B++){const U=da(B*7.3+1.1),q=da(B*13.7+4.9),J=da(B*21.3+8.3),T=((L*(.85+U*.75)+q)%1+1)%1,_=.84+(J-.15)*.34+T*(.22+U*.28),x=Math.max(.025,.18+q*.22-T*T*.24+(U-.45)*.06),w=1.12-T*(1.25+U*1.45),k=.085+q*.155,A=.009+J*.011,W=V.smoothstep(T,0,.08)*Math.pow(1-T,1.35)*N*1.25;O.setX(B,W),y.position.set(_,x,w),y.rotation.set(0,Math.PI*.5,(J-.5)*.22-T*.14),y.scale.set(k,A,1),y.updateMatrix(),Y.setMatrixAt(B,y.matrix)}O.needsUpdate=!0,Y.instanceMatrix.needsUpdate=!0}}}),c.jsxs("group",{name:"porsche-track-showcase-fx",children:[c.jsx("pointLight",{ref:g,color:"#eef4ff",intensity:0,distance:3.6,decay:2,position:[2.15,.85,1.85]}),c.jsx("pointLight",{ref:h,color:"#ff6e1c",intensity:0,distance:2.1,decay:2,position:[0,.28,-2.52]}),c.jsxs("group",{ref:r,visible:!1,name:"telescoping-titanium-axle",children:[c.jsx("mesh",{ref:n,geometry:m.shaftGeo,material:m.titaniumMat}),c.jsx("mesh",{ref:u,geometry:m.splineGeo,material:m.collarMat}),c.jsx("mesh",{ref:f,geometry:m.collarGeo,material:m.titaniumMat})]}),c.jsx("group",{ref:l,visible:!1,name:"drs-wingtip-vortices",children:m.vortexGeos.map((C,i)=>c.jsx("mesh",{geometry:C,material:m.vortexMat,renderOrder:7},i))}),c.jsxs("group",{ref:v,visible:!1,position:[0,.292,-2.3],name:"exhaust-upshift-flames",children:[c.jsx("mesh",{geometry:m.flameOuterGeo,material:m.flameOuterMat,position:[-.074,0,0],renderOrder:9}),c.jsx("mesh",{geometry:m.flameOuterGeo,material:m.flameOuterMat,position:[.074,0,0],renderOrder:9}),c.jsx("mesh",{geometry:m.flameCoreGeo,material:m.flameCoreMat,position:[-.074,0,0],renderOrder:10}),c.jsx("mesh",{geometry:m.flameCoreGeo,material:m.flameCoreMat,position:[.074,0,0],renderOrder:10})]}),c.jsx("instancedMesh",{ref:b,args:[m.sparkGeo,m.sparkMat,pa],visible:!1,renderOrder:9,frustumCulled:!1})]})}function lc(e,t,o){const a=e.getAttribute("position");if(!a)return{match:null,rest:null};const r=e.getIndex(),n=Math.floor(r?r.count/3:a.count/3),u=[],f=[],l=new Pe,v=new Pe,b=new Pe,g=new Pe;for(let m=0;m<n;m++){const y=r?r.getX(m*3):m*3,I=r?r.getX(m*3+1):m*3+1,C=r?r.getX(m*3+2):m*3+2;l.fromBufferAttribute(a,y).applyMatrix4(t),v.fromBufferAttribute(a,I).applyMatrix4(t),b.fromBufferAttribute(a,C).applyMatrix4(t),g.set((l.x+v.x+b.x)/3,(l.y+v.y+b.y)/3,(l.z+v.z+b.z)/3),o(g)?u.push(y,I,C):f.push(y,I,C)}const h=m=>{if(m.length===0)return null;const y=new Map,I=[],C=new Uint32Array(m.length);for(let z=0;z<m.length;z++){const E=m[z];let Z=y.get(E);Z===void 0&&(Z=I.length,y.set(E,Z),I.push(E)),C[z]=Z}const i=new Pa,P=I.length;for(const[z,E]of Object.entries(e.attributes)){if(!(E instanceof Qt))continue;const Z=E.itemSize,S=E.array.constructor,Y=new S(P*Z);for(let N=0;N<P;N++){const O=I[N]*Z,L=N*Z;for(let B=0;B<Z;B++)Y[L+B]=E.array[O+B]}i.setAttribute(z,new Qt(Y,Z,E.normalized))}return P<65535?i.setIndex(new Qt(new Uint16Array(C),1)):i.setIndex(new Qt(C,1)),i.computeBoundingBox(),i.computeBoundingSphere(),i};return{match:h(u),rest:h(f)}}function ha(e,t,o,a,r){const n=e.parent;if(!n)return{matchMesh:null,restMesh:null};const u=new cr().multiplyMatrices(t,e.matrixWorld),{match:f,rest:l}=lc(e.geometry,u,o);if(!f||!l)return f?.dispose(),l?.dispose(),{matchMesh:f?e:null,restMesh:l?e:null};const v=(h,m)=>{const y=new Kt(h,e.material);return y.name=m,y.position.copy(e.position),y.quaternion.copy(e.quaternion),y.scale.copy(e.scale),y.castShadow=e.castShadow,y.receiveShadow=e.receiveShadow,y},b=v(f,a),g=v(l,r);return n.add(b),n.add(g),n.remove(e),{matchMesh:b,restMesh:g}}function uc(e){return e==="Material_Tire_Static"?"tire":e==="Material_Rim_Primary"||e==="Material_Rim_Centerlock"?"rim":e==="Material_Disc_Static"?"disc":"caliper"}function fc(e){e.updateMatrixWorld(!0);const t=e.matrixWorld.clone().invert(),o={disposableGeometries:[],rearLeftParts:{tire:[],rim:[],disc:[],caliper:[]},rearRightParts:{tire:[],rim:[],disc:[],caliper:[]},upperWingAero:[],lowerAeroPackage:[],wingBadges:[],bodyBadges:[]},a=e.getObjectByName("Wheel_R");if(a){const u=[];a.traverse(f=>{f instanceof Kt&&u.push(f)}),u.forEach((f,l)=>{const b=(Array.isArray(f.material)?f.material[0]:f.material)?.name||"",g=uc(b),{matchMesh:h,restMesh:m}=ha(f,t,y=>y.x>=0,`Wheel_RL_${g}_${l}`,`Wheel_RR_${g}_${l}`);h&&(h!==f&&o.disposableGeometries.push(h.geometry),o.rearLeftParts[g].push(h)),m&&(m!==f&&o.disposableGeometries.push(m.geometry),o.rearRightParts[g].push(m))})}const r=e.getObjectByName("Aero_Parts_Dynamic");if(r){const u=[];r.traverse(f=>{f instanceof Kt&&u.push(f)}),u.forEach((f,l)=>{const{matchMesh:v,restMesh:b}=ha(f,t,g=>g.y>=.85&&g.z<=-1.42,`Aero_Wing_Upper_${l}`,`Aero_Lower_Package_${l}`);v&&(v!==f&&o.disposableGeometries.push(v.geometry),o.upperWingAero.push(v)),b&&(b!==f&&o.disposableGeometries.push(b.geometry),o.lowerAeroPackage.push(b))})}const n=e.getObjectByName("Exterior_Badges");if(n){const u=[];n.traverse(f=>{f instanceof Kt&&u.push(f)}),u.forEach((f,l)=>{const{matchMesh:v,restMesh:b}=ha(f,t,g=>g.y>=.85&&g.z<=-1.42,`Exterior_Badges_Wing_${l}`,`Exterior_Badges_Body_${l}`);v&&(v!==f&&o.disposableGeometries.push(v.geometry),o.wingBadges.push(v)),b&&(b!==f&&o.disposableGeometries.push(b.geometry),o.bodyBadges.push(b))})}return e.updateMatrixWorld(!0),o}dr.preload(jt.expectedModelUrl,jt.dracoDecoderPath);function dc({cover:e,quality:t,activeShot:o,activeRevealAct:a,drsOpen:r,explodeProgressRef:n,highlightedSubsystem:u,reducedMotion:f,onReady:l}){const v=dr(jt.expectedModelUrl,jt.dracoDecoderPath),b=p.useRef(null),g=p.useRef(null),h=p.useContext(Da),{wave:m,accent:y}=p.useContext(Io),I=p.useRef(h.paint),C=p.useRef(null),i=p.useRef(null),P=p.useRef([]),z=p.useRef(-1),E=p.useRef(1),Z=p.useRef(null),S=p.useRef(new Map),Y=p.useRef(null),N=p.useRef(null),X=p.useRef(null),O=p.useRef(null),L=p.useRef(null),B=p.useRef("hero"),{vehicleRoot:U,groundingOffset:q,drsHinge:J,tachoPivot:T,steeringWheel:_,splitResult:x}=p.useMemo(()=>{const w=v.scene.clone(!0);w.updateMatrixWorld(!0);let k=null;const A=w.getObjectByName("Node_Wind_DRS"),W=w.getObjectByName("Wing_Flap_Active");if(A&&W&&W.parent===A){const F=new Ro().setFromObject(W),ae=new Pe;F.getCenter(ae);const ve=new Pe(ae.x,F.min.y+(F.max.y-F.min.y)*.42,F.min.z+(F.max.z-F.min.z)*.58),te=A.worldToLocal(ve.clone());k=new Oa,k.name="DRS_Flap_Hinge",k.position.copy(te),A.remove(W),W.position.sub(te),k.add(W),A.add(k)}let ee=null;const $=w.getObjectByName("Interior_Tacho_Dial_Dynamic"),se=w.getObjectByName("Interior_Tacho_Needle");if($&&se&&se.parent){const F=new Ro().setFromObject($),ae=new Pe;F.getCenter(ae);const ve=se.parent,te=ve.worldToLocal(ae.clone());ee=new Oa,ee.name="Tacho_Needle_Pivot",ee.position.copy(te),ve.remove(se),se.position.sub(te),ee.add(se),ve.add(ee)}const K=new Set(["Material_Interior_Screen_Digital","Material_Interior_Screen_GPS_Digital","Material_DashClock_Dynamic"]);w.traverse(F=>{if(!(F instanceof Kt)||!(Array.isArray(F.material)?F.material:[F.material]).some(Te=>Te&&K.has(Te.name)))return;const te=F.geometry.clone(),ue=te.attributes.position;if(!ue)return;te.computeBoundingBox();const de=te.boundingBox;if(!de)return;const Oe=Math.max(.001,de.max.x-de.min.x),Ie=Math.max(.001,de.max.y-de.min.y),we=new Float32Array(ue.count*2);for(let Te=0;Te<ue.count;Te++){const ne=ue.getX(Te),Ce=ue.getY(Te);we[Te*2]=1-(ne-de.min.x)/Oe,we[Te*2+1]=(Ce-de.min.y)/Ie}te.setAttribute("uv",new Qt(we,2)),F.geometry=te});const ce=w.getObjectByName("Node_SteeringWheel")??null;w.updateMatrixWorld(!0);const fe=new Ro().setFromObject(w),G=new Pe;fe.getCenter(G);const H=[-G.x,-fe.min.y,-G.z],re=fc(w);return{vehicleRoot:w,groundingOffset:H,drsHinge:k,tachoPivot:ee,steeringWheel:ce,splitResult:re}},[v.scene]);return p.useEffect(()=>(Vt.carRoot=U,()=>{Vt.carRoot===U&&(Vt.carRoot=null)}),[U]),p.useEffect(()=>()=>{x.disposableGeometries.forEach(w=>w.dispose())},[x]),p.useLayoutEffect(()=>{Y.current=J,N.current=T,X.current=_,O.current=_?_.quaternion.clone():null;const w=Fn(),k=tc(U,{anisotropy:t.anisotropy,textures:w});b.current=k;const A=nc(U,x);C.current=A;const W=ic(U,x);i.current=W,g.current=$i(A,y),E.current=0,z.current=-1,Ar(A,n.current);const ee=new Map;for(const se of[...k.handles.headlights,...k.handles.taillights])ee.set(se,se.emissiveIntensity);S.current=ee;const $=[];for(const se of A.materialRecords){const K=se.material;K.name==="Material_Interior_Screen_Digital"||K.name==="Material_Interior_Screen_GPS_Digital"?$.push({mat:K,base:K.emissiveIntensity,kind:"screen"}):K.name==="Material_Interior_Stitching_Dynamic"&&$.push({mat:K,base:K.emissiveIntensity,kind:"stitch"})}return P.current=$,l?.(k),()=>{W.resetToRest(),Ar(A,0),U.updateMatrixWorld(!0),g.current?.dispose(),A.dispose(),k.dispose(),i.current=null,C.current=null,P.current=[],w.dispose()}},[U,J,x,t.anisotropy,l]),p.useLayoutEffect(()=>{const w=C.current;if(!w)return;const k=I.current,A=Ot[k]??Ot[2],W=Ot[h.paint]??Ot[2];f?g.current?.stop():h.paint!==k&&g.current?.run(Mt.paint[k][1],A.flopHighlight,A.flopShadow),g.current?.setFinishColors(W.flopHighlight,W.flopShadow,W.flakeSparkle),I.current=h.paint;for(const ee of w.materialRecords){const{material:$,baseColor:se,dimmedColor:K}=ee;switch($.name){case"Material_Chassis_Paint":se.set(Mt.paint[h.paint][1]),$.color.copy(se),$ instanceof Wr&&($.metalness=W.metalness,$.roughness=W.roughness,$.clearcoat=W.clearcoat,$.clearcoatRoughness=W.clearcoatRoughness,$.envMapIntensity=W.envMapIntensity,$.normalScale.set(W.flakeScale,W.flakeScale),ee.baseEnvIntensity=W.envMapIntensity);break;case"Material_Rim_Primary":se.set(Mt.wheels[h.wheels][1]),$.color.copy(se);break;case"Material_Caliper_Dynamic":se.set(Mt.brakes[h.brakes][1]),$.color.copy(se),$.emissive.copy(se).multiplyScalar(h.brakes===2?.04:.24),$.emissiveIntensity=h.brakes===2?.1:.48;break;case"Material_Exterior_Weissach_Dynamic":case"Material_Carbon_Trim_Static":$ instanceof Wr&&($.roughness=h.carbon?.72:.42,$.clearcoatRoughness=h.carbon?.54:.055,$.clearcoat=h.carbon?.24:.96);continue;default:continue}K.set("#13161d").lerp(se,.42)}E.current=0},[h,f,U,t.anisotropy,l]),p.useEffect(()=>{Z.current!==u&&(Z.current=u,E.current=0)},[u]),At((w,k)=>{const A=C.current;if(!A)return;const W=Math.min(k,.05),ee=Ao.current,{ignition:$}=hr(),se=e?0:n.current,K=e&&(ee<.028||ee>.99)&&!f,ce=K?Q.carEnergy:0,fe=i.current,G=M.cabinFocus;if(L.current){const de=f?0:We.energy,Oe=-.014*Math.sin(Math.min(1,We.progress*2.2)*Math.PI)*de,Ie=-We.direction*.011*de,we=f?0:-.01*M.trackSpeed+(M.qaScrollActive?0:Math.sin(w.clock.elapsedTime*21)*.0018*M.trackSpeed*(1-G*.72)),Te=jt.targetPosition[0]+M.carX,ne=jt.targetPosition[1]+we+Oe,Ce=jt.targetPosition[2]+M.carZ,ge=M.carPitch,Le=jt.targetRotationY+M.carYaw,ye=M.carRoll+Ie;M.qaScrollActive||f?(L.current.position.set(Te,ne,Ce),L.current.rotation.set(ge,Le,ye)):(L.current.position.x=V.damp(L.current.position.x,Te,11,W),L.current.position.y=V.damp(L.current.position.y,ne,10,W),L.current.position.z=V.damp(L.current.position.z,Ce,11,W),L.current.rotation.x=V.damp(L.current.rotation.x,ge,10.5,W),L.current.rotation.y=V.damp(L.current.rotation.y,Le,10.5,W),L.current.rotation.z=V.damp(L.current.rotation.z,ye,10.5,W)),L.current.updateWorldMatrix(!0,!1),Yt.matrixWorld.copy(L.current.matrixWorld),Yt.matrixWorldInverse.copy(L.current.matrixWorld).invert(),Yt.position.copy(L.current.position)}Math.abs(se-z.current)>5e-5&&(Ar(A,se,!1),z.current=se);const H=!f&&se<.002&&(e||a!==null);fe&&(H?fe.step(W,!0,Q.qaOverrideActive&&Q.target==="car"):fe.anyActive&&(fe.resetToRest(),Ar(A,se,!1)));const re=fe?.wheelHeat,F=re?Math.max(re.x,re.y,re.z,re.w):0,ae=fe?Math.max(0,fe.springs.hood.value):0,ve=fe?Math.max(fe.springs["door-l"].value,fe.springs["door-r"].value,0):0,te=Math.max(fe?Math.max(0,fe.springs["drs-engine"].value):0,!f&&(e||a!==null)?M.scrollDrs:0),ue=Math.max(K?Q.carOpticsEnergy:0,f?0:M.scrollOptics);if(g.current){const de=Ta();if(de&&de.progress<.999){const Oe=de.fromIndex??(h.paint===2?0:2),Ie=Ot[Oe]??Ot[2];g.current.oldColor.value.set((Mt.paint[Oe]??Mt.paint[2])[1]),g.current.oldFlopHighlight.value.set(Ie.flopHighlight),g.current.oldFlopShadow.value.set(Ie.flopShadow),g.current.splashOrigin.value.copy(We.origin),g.current.advance(de.progress)}else g.current.splashOrigin.value.copy(We.origin),g.current.advance(m.value);if(g.current.scan.value=f?-8:Cs(),g.current.aoStrength.value=V.lerp(1,.18,Math.max(se,G)),g.current.hoverEnergy.value=ce,g.current.hoverPos.value.copy(Q.carHitWorld),g.current.hoverSweep.value=K?Q.carSweepProgress:1.5,g.current.hoverTime.value=w.clock.elapsedTime,g.current.hoodHover.value=ae,g.current.drsHeat.value=Math.max(te,M.scrollEngineGlow),g.current.focusZone.value=f?0:M.focusZone,g.current.focusIntensity.value=f?0:M.focusIntensity,g.current.focusSweep.value=f?1.5:M.focusSweepProgress,g.current.carInvMatrix.value.copy(Yt.matrixWorldInverse),fe){g.current.wheelHeat.value.copy(fe.wheelHeat);for(let Oe=0;Oe<4;Oe++)g.current.discCenters.value[Oe].copy(fe.discCentersWorld[Oe]);g.current.discRadii.value.copy(fe.discRadii)}}if(e||a!==null){const de=K&&Q.carSweepProgress<.65?Math.sin(Math.min(1,Q.carSweepProgress/.65)*Math.PI)*.42:0,Oe=f?0:We.energy*1.15,Ie=1+ce*.18+ue*1.75+de+Oe,we=1+ce*.14+M.trackReveal*.58+Math.max(te,M.scrollEngineGlow)*.92+Oe*.85,Te=b.current;if(Te){const ge=e?$:1;for(const Le of Te.handles.headlights){const ye=S.current.get(Le)??2.6;Le.emissiveIntensity=ye*ge*Ie}for(const Le of Te.handles.taillights){const ye=S.current.get(Le)??2.2;Le.emissiveIntensity=ye*ge*we}}if(Y.current&&!r&&!f){const ge=te*.27;Y.current.rotation.x=V.damp(Y.current.rotation.x,ge,6.8,W)}const ne=b.current?.handles.calipers;if(ne&&ne.length>0&&h.brakes!==2){const ge=.48+ce*.14+F*.62;for(let Le=0;Le<ne.length;Le++)ne[Le].emissiveIntensity=ge}const Ce=P.current;for(let ge=0;ge<Ce.length;ge++){const Le=Ce[ge];Le.kind==="screen"?Le.mat.emissiveIntensity=Le.base+ve*.45+G*.24:(Le.mat.emissive.setRGB(.24*ve,.025*ve,.015*ve),Le.mat.emissiveIntensity=Le.base+ve*.16)}if(Te){const ge=V.lerp(.25,0,V.smoothstep(G,.02,.35));for(const Je of Te.handles.doorGlassL)Je.opacity=ge,Je.visible=ge>.008;const Le=V.lerp(.25,.06,G),ye=V.lerp(1.32,.24,G);for(const Je of Te.handles.cabinGlass)Je.opacity=Le,Je.envMapIntensity=ye;for(const Je of Te.handles.tachoDials)Je.emissiveIntensity=V.lerp(.38,1.05,Math.max(G,ve*.6))}if(N.current){const ge=f||M.qaScrollActive?0:Math.sin(w.clock.elapsedTime*19)*.03*M.trackSpeed,Le=V.clamp(M.tachoRpm+ge,.1,.98);N.current.rotation.z=V.lerp(.85,-2.15,Le)}if(X.current&&O.current&&se<.002){const ge=f||M.qaScrollActive?0:Math.sin(w.clock.elapsedTime*1.45)*.045*G,Le=-(M.steerAngle*1.65+ge);X.current.quaternion.copy(O.current),X.current.rotateZ(Le)}}if(E.current<1){const de=f?1:1-Math.exp(-W*7.2);sc(A,u,E.current+W*1.1>=1?1:de),E.current=f?1:Math.min(1,E.current+W*1.1)}}),p.useEffect(()=>{const w=Y.current;if(!w)return;const k=r?.22:0;if(f){w.rotation.x=k;return}const A=ar.to(w.rotation,{x:k,duration:.95,ease:"power2.inOut"});return()=>{A.kill()}},[r,f]),p.useEffect(()=>{if(e){B.current="cover";return}const w=u?`eng:${u}`:a?`reveal:${a}`:`shot:${o}`;if(B.current===w)return;B.current=w;const k=b.current;if(!k)return;const A=S.current,W=u==="chassis-optics"||a==="front"||!a&&!u&&o==="front-aero",ee=u==="aerodynamics"||u==="powertrain"||a==="rear"||a==="aerodynamics"||!a&&!u&&o==="rear-drs",$=u!==null&&u!=="chassis-optics"&&u!=="aerodynamics"&&u!=="powertrain",se=W?1.22:$?.45:1,K=ee?1.22:$?.45:1,ce=[];for(const fe of k.handles.headlights){const G=(A.get(fe)??3)*se;ce.push(ar.to(fe,{emissiveIntensity:G,duration:.7,ease:"power2.out"}))}for(const fe of k.handles.taillights){const G=(A.get(fe)??2.4)*K;ce.push(ar.to(fe,{emissiveIntensity:G,duration:.7,ease:"power2.out"}))}return()=>{ce.forEach(fe=>fe.kill())}},[e,o,a,u]),c.jsxs("group",{ref:L,name:"porsche-911-gt3-rs-root",position:jt.targetPosition,rotation:[0,jt.targetRotationY,0],scale:jt.targetScale,children:[c.jsx("primitive",{object:U,position:q}),c.jsx(cc,{vehicleRoot:U,groundingOffset:q,actuatorRef:i,active:e&&!f}),c.jsx(Bs,{actuatorRef:i,groundingOffset:q,active:(e||a!==null)&&!f})]})}function pc({cover:e,quality:t,activeShot:o,activeRevealAct:a,drsOpen:r,engineering:n,reducedMotion:u,onVehicleReady:f}){const l=n.active?n.hoveredSubsystem??n.selectedSubsystem:null;return c.jsxs("group",{name:"vehicle-stage-mount",children:[c.jsx(p.Suspense,{fallback:null,children:c.jsx(dc,{cover:e,quality:t,activeShot:o,activeRevealAct:a,drsOpen:r,explodeProgressRef:n.explodeProgressRef,highlightedSubsystem:l,reducedMotion:u,onReady:f})}),c.jsx(Ki,{engineering:n})]})}function hc({cover:e,reducedMotion:t,enabled:o}){const a=p.useContext(Io),{size:r}=Ht(),n=p.useRef(null),u=p.useRef(null),f=p.useRef(null),l=r.width/Math.max(1,r.height)<.85,v=l?3.55:2.4,b=l?6.2:3.6,g=l?0:.2,h=l?0:-1.8,m=p.useMemo(()=>{const y=new bo(10.42,10.42,3.72,64,1,!1);y.translate(0,1.86,0);const I=new tt({side:Ea,transparent:!0,depthTest:!0,depthWrite:!1,blending:It,uniforms:{uTime:{value:0},uAccent:a.accent,uRingCenter:{value:new Pe(g,v,h)},uRingRadius:{value:b},uRingColor:{value:new je("#fff5e6")},uCoveColor:{value:new je("#1f6bff")},uCoveMix:{value:0},uStrength:{value:1}},vertexShader:`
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
      `}),C=new as(.68,2.75,28,1,!0);C.translate(0,-1.375,0),C.rotateX(-Math.PI/2);const i=new tt({transparent:!0,depthTest:!0,depthWrite:!1,side:Mo,blending:It,uniforms:{uTime:{value:0},uOpacity:{value:1}},vertexShader:`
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
      `});return{volGeo:y,volMat:I,coneGeo:C,coneMat:i}},[a.accent,v,b,g,h]);return p.useEffect(()=>()=>{m.volGeo.dispose(),m.volMat.dispose(),m.coneGeo.dispose(),m.coneMat.dispose()},[m]),At(y=>{const{ignition:I}=hr(),C=1-V.smoothstep(M.studioBreakup,.04,.52),i=(e?1:.72)*C;n.current&&(n.current.visible=i>.004),m.volMat.uniforms.uTime.value=t?0:y.clock.elapsedTime,m.volMat.uniforms.uRingCenter.value.set(g,v,h),m.volMat.uniforms.uRingRadius.value=b,m.volMat.uniforms.uRingColor.value.copy(M.ringColor),m.volMat.uniforms.uCoveMix.value=0,m.volMat.uniforms.uStrength.value=i;const P=1-V.smoothstep(M.cabinFocus,.04,.36),z=(e?I*(1+M.scrollOptics*1.35):.65+M.scrollOptics*.85)*P;m.coneMat.uniforms.uTime.value=t?0:y.clock.elapsedTime,m.coneMat.uniforms.uOpacity.value=z,u.current&&(u.current.visible=z>.005),f.current&&(f.current.visible=z>.005)}),o?c.jsxs("group",{name:"volumetric-showroom-atmosphere",children:[c.jsx("mesh",{ref:n,geometry:m.volGeo,material:m.volMat,renderOrder:4,frustumCulled:!1}),c.jsx("mesh",{ref:u,geometry:m.coneGeo,material:m.coneMat,position:[.7,.76,1.66],rotation:[.16,.04,0],renderOrder:5}),c.jsx("mesh",{ref:f,geometry:m.coneGeo,material:m.coneMat,position:[-.7,.76,1.66],rotation:[.16,-.04,0],renderOrder:5})]}):null}function mc({quality:e,cover:t,activeShot:o,orbitMode:a,drsOpen:r,reveal:n,engineering:u,pointerRef:f,reducedMotion:l,resetSignal:v,onVehicleReady:b,onExperienceReady:g,onOrbitStateChange:h,onAutoOrbitPause:m}){const[y,I]=p.useState(!1),[C,i]=p.useState(!1),[P,z]=p.useState(()=>typeof window>"u"?!0:!!window.__alienIntroDone||!document.getElementById("alien-preloader"));p.useEffect(()=>{if(P)return;const O=()=>z(!0);window.addEventListener("alien:done",O,{once:!0});const L=window.setTimeout(O,7500);return()=>{window.removeEventListener("alien:done",O),window.clearTimeout(L)}},[P]);const E=C&&P,Z=p.useCallback(O=>{I(!0),gs(),b?.(O)},[b]),S=p.useCallback(()=>{i(!0),g?.()},[g]),Y=n.active?Wt[n.actIndex]??Wt[0]:null,N=u.active?u.hoveredSubsystem??u.selectedSubsystem:null,X=u.active?N?_n[N].lighting:Vs:Y?.lighting??null;return c.jsxs(Is,{reduced:l,children:[c.jsx("color",{attach:"background",args:["#060608"]}),c.jsx("fog",{attach:"fog",args:["#070709",14.5,34]}),c.jsx(Os,{onExperienceReady:S}),c.jsx(Ls,{samples:e.tier==="high"?4:0}),c.jsx(Gs,{reduced:l,resolution:e.tier==="low"?0:Math.min(768,e.reflectorResolution)}),c.jsx(qi,{cover:t,quality:e,activeShot:o,overrideLighting:X,pointerRef:f,reducedMotion:l}),c.jsx(Ti,{cover:t,quality:e,vehicleReady:y,explodeProgressRef:u.explodeProgressRef,pointerRef:f,reducedMotion:l}),c.jsx(hc,{cover:t,reducedMotion:l,enabled:e.enableAtmosphericShader}),c.jsxs(p.Suspense,{fallback:null,children:[c.jsx(ri,{reducedMotion:l}),c.jsx(si,{reducedMotion:l}),c.jsx(oi,{cover:t,experienceReady:E,reducedMotion:l})]}),c.jsx(ci,{cover:t,reducedMotion:l}),c.jsx(pc,{cover:t,quality:e,activeShot:o,activeRevealAct:Y?.id??null,drsOpen:r,engineering:u,reducedMotion:l,onVehicleReady:Z}),c.jsx(di,{cover:t,vehicleReady:y,pointerRef:f,reducedMotion:l}),c.jsx(qs,{cover:t,activeShot:o,orbitMode:a,vehicleReady:E,pointerRef:f,reducedMotion:l,resetSignal:v,reveal:n,engineering:u,onOrbitStateChange:h,onAutoOrbitPause:m})]})}class vc extends p.Component{state={hasError:!1};static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(t){console.error("[APEX 3D Studio] WebGL ErrorBoundary caught:",t),this.props.onError?.(t.message||"Error creating WebGL context.")}render(){return this.state.hasError?null:this.props.children}}function gc(e,t){const o=e.canvas,a=u=>(u.toneMapping=ss,u.toneMappingExposure=1.05,u);try{return a(new qr({canvas:o,antialias:t,alpha:!0,depth:!0,stencil:!1,powerPreference:"default",failIfMajorPerformanceCaveat:!1}))}catch{}try{return a(new qr({canvas:o,antialias:!1,alpha:!0,depth:!0,stencil:!1,powerPreference:"default",failIfMajorPerformanceCaveat:!1}))}catch{}const r={antialias:!1,alpha:!0,depth:!0,stencil:!1,preserveDrawingBuffer:!1,failIfMajorPerformanceCaveat:!1},n=o.getContext("webgl2",r)||o.getContext("webgl",r)||o.getContext("experimental-webgl",r);if(!n)throw new Error("WebGL is disabled or blocked by your browser GPU settings (check Firefox hardware acceleration / webgl.disabled).");return a(new qr({canvas:o,context:n,antialias:!1,alpha:!0}))}function xc({onGenuineContextLost:e}){const t=Ht(o=>o.gl);return p.useEffect(()=>{let o=!1;const a=t.domElement,r=n=>{o||(n.preventDefault(),e())};return a.addEventListener("webglcontextlost",r,!1),()=>{o=!0,a.removeEventListener("webglcontextlost",r,!1)}},[t,e]),null}function yc({paused:e,limit:t}){const{setDpr:o,size:a}=Ht(),r=p.useRef({seconds:0,frames:0,slow:0,fast:0}),n=Math.min(t,1.75,window.devicePixelRatio||1,Math.sqrt(185e4/Math.max(1,a.width*a.height)));return p.useEffect(()=>{r.current={seconds:0,frames:0,slow:0,fast:0},o(n)},[n,o]),At(({gl:u},f)=>{if(e||document.hidden||f>1)return;const l=r.current;if(l.frames++,l.seconds+=f,l.seconds<1)return;const v=l.frames/l.seconds;l.slow=v<42?l.slow+1:0,l.fast=v>56?l.fast+1:0,l.seconds=l.frames=0;const b=u.getPixelRatio(),g=Math.min(.8,n);l.slow>=2&&b>g?(o(Math.max(g,b-.2)),l.slow=0):l.fast>=5&&b<n&&(o(Math.min(n,b+.1)),l.fast=0)}),null}const wc=3;function bc({paused:e,cover:t,activeShot:o,orbitMode:a,drsOpen:r,reveal:n,engineering:u,pointerRef:f,reducedMotion:l,resetSignal:v,onVehicleReady:b,onExperienceReady:g,onWebGLUnavailableChange:h,onOrbitStateChange:m,onAutoOrbitPause:y}){const[I,C]=p.useState(()=>Ya()),[i,P]=p.useState(0),[z,E]=p.useState("active"),[Z,S]=p.useState(null),Y=p.useRef(0),N=p.useRef(null);p.useEffect(()=>{const q=()=>C(Ya());return window.addEventListener("resize",q),()=>window.removeEventListener("resize",q)},[]),p.useEffect(()=>{h?.(z!=="active")},[z,h]);const X=p.useCallback(()=>{if(N.current!==null&&(window.clearTimeout(N.current),N.current=null),Y.current>=wc){S("WebGL GPU context could not be restored automatically."),E("unavailable");return}E("recovering");const q=()=>{document.visibilityState==="visible"&&(Y.current+=1,P(J=>J+1),E("active"))};document.visibilityState==="visible"&&(N.current=window.setTimeout(q,800))},[]);p.useEffect(()=>{const q=()=>{document.visibilityState==="visible"&&z==="recovering"&&X()};return document.addEventListener("visibilitychange",q),()=>{document.removeEventListener("visibilitychange",q)}},[z,X]),p.useEffect(()=>()=>{N.current!==null&&window.clearTimeout(N.current)},[]);const O=p.useCallback(q=>{Y.current=0,S(null),E("active"),b?.(q)},[b]),L=p.useCallback(q=>{S(q),E("unavailable")},[]),B=p.useCallback(()=>{Y.current=0,S(null),P(q=>q+1),E("active")},[]),U=p.useCallback(q=>{try{return gc(q,I.antialias)}catch(J){throw L(J instanceof Error?J.message:"Renderer unavailable"),J}},[I.antialias,L]);return z==="unavailable"?c.jsxs("div",{className:"hero__webgl hero__webgl--fallback",role:"alert",children:[c.jsx("img",{src:Xe("/collection/slate-metallic-0.webp"),alt:"Porsche 911 GT3 RS"}),c.jsxs("div",{className:"webgl-recovery",children:[c.jsx("h1",{className:"t-display",children:"Porsche 911 GT3 RS"}),c.jsx("p",{className:"t-body",title:Z??void 0,children:"3D is unavailable. Browse the studio photography or retry."}),c.jsx("button",{type:"button",className:"btn-primary",onClick:En,children:"Collection"}),c.jsx("button",{type:"button",className:"btn-secondary",onClick:B,children:"Retry 3D"})]})]}):z==="recovering"?c.jsx("div",{className:"hero__webgl hero__webgl--fallback",role:"status","aria-live":"polite",children:c.jsx("div",{className:"webgl-recovery",children:c.jsx("span",{className:"t-eyebrow",children:"RESTORING 3D GPU CONTEXT…"})})}):c.jsx("div",{className:"hero__webgl",role:"region","aria-label":"Interactive 3D Porsche 911 GT3 RS Studio",children:c.jsx(vc,{onError:L,children:c.jsxs(ns,{frameloop:e?"demand":"always",dpr:I.dpr,shadows:I.tier!=="low"?"percentage":!1,camera:{fov:34,near:.12,far:280,position:[4.75,1.55,5.25]},gl:U,children:[c.jsx(yc,{paused:e,limit:I.dpr[1]}),c.jsx(xc,{onGenuineContextLost:X}),c.jsx(mc,{cover:t,quality:I,activeShot:o,orbitMode:a,drsOpen:r,reveal:n,engineering:u,pointerRef:f,reducedMotion:l,resetSignal:v,onVehicleReady:O,onExperienceReady:g,onOrbitStateChange:m,onAutoOrbitPause:y})]},`gl-${i}`)},`eb-${i}`)})}function Mc(e,t){const o=p.useRef(0),a=p.useRef(null),r=p.useRef(0),[n,u]=p.useState(0),[f,l]=p.useState(0),[v,b]=p.useState(!1),[g,h]=p.useState(null),[m,y]=p.useState(null),[I,C]=p.useState(!0),[i,P]=p.useState(!1),z=p.useCallback(L=>{const B=Math.round(Math.max(0,Math.min(1,L))*100);B!==r.current&&(r.current=B,u(B))},[]),E=p.useCallback((L,B,U)=>{const q=Math.max(0,Math.min(1,L));a.current?.kill(),l(q);const J=Math.abs(q-o.current);if(t||J<.002){o.current=q,z(q),b(!1);return}const T=q>o.current,_=T?Math.max(.85,J*3.15):Math.max(.75,J*2.45),x=B??_;b(!0);const w={value:o.current};a.current=ar.to(w,{value:q,duration:x,ease:U??(T?"power2.inOut":"power3.inOut"),onUpdate:()=>{o.current=w.value,z(w.value)},onComplete:()=>{o.current=q,z(q),b(!1)}})},[t,z]),Z=p.useCallback(L=>{const B=Math.max(0,Math.min(1,L));a.current?.kill(),o.current=B,l(B),b(!1),z(B)},[z]),S=p.useCallback(()=>{E(f>=.5?0:1)},[E,f]),Y=p.useCallback(L=>{h(L),y(null)},[]),N=p.useCallback(L=>{y(L)},[]),X=p.useCallback(()=>{C(L=>!L)},[]),O=p.useCallback(()=>{P(L=>!L)},[]);return p.useEffect(()=>{e||(h(null),y(null),P(!1),E(0,t?0:1.05))},[e,E,t]),p.useEffect(()=>()=>{a.current?.kill()},[]),{explodeProgressRef:o,explodePercent:n,explodeTarget:f,isExploded:f>=.5,isAnimating:v,selectedSubsystem:g,hoveredSubsystem:m,showHotspots:I,drsOpen:i,toggleExplode:S,animateToProgress:E,scrubToProgress:Z,selectSubsystem:Y,hoverSubsystem:N,toggleHotspots:X,toggleDrs:O}}function Sc(e,t){const[o,a]=p.useState(0),[r,n]=p.useState(!0),[u,f]=p.useState(!1),[l,v]=p.useState(!1),b=p.useRef(null),g=p.useRef(0),h=p.useRef(null),m=p.useRef(!1),y=p.useRef(!1);p.useEffect(()=>{b.current=null,e?(a(0),f(!1),n(!t),v(!1),y.current=!1,m.current=!1,g.current=0,h.current&&(h.current.style.transform="scaleX(0)")):(v(!1),y.current=!1,m.current=!1,g.current=0)},[e,t]),p.useEffect(()=>{if(!e)return;let S=!0;return pr(Y=>{if(b.current!==null&&Math.abs(window.scrollY-b.current)<1)return;b.current=null;const N=S&&Y<Uo.reveal+.012;if(S=!1,N||Y<Uo.reveal||Y>=Uo.engineering)return;const X=Math.min(.99999,(Y-Uo.reveal)/(Uo.engineering-Uo.reveal))*Wt.length,O=Math.floor(X);n(!1),f(!1),a(O),g.current=X-O;const L=!!Wt[O].supportsDrsDemo&&X-O>.26&&X-O<.74;y.current=L,v(L),h.current&&(h.current.style.transform="scaleX("+g.current+")")})},[e]),p.useEffect(()=>{h.current&&(h.current.style.transform="scaleX("+g.current+")")},[o]),p.useEffect(()=>{const S=Wt[o];m.current=!1,S?.supportsDrsDemo||y.current&&(y.current=!1,v(!1))},[o]),p.useEffect(()=>{if(!e||!r||u)return;const S=Wt[o]??Wt[0];let Y=0,N=performance.now();const X=O=>{if(document.querySelector("dialog[open], .mobile-drawer")||document.hidden){N=O,Y=requestAnimationFrame(X);return}if(b.current!==null&&Math.abs(window.scrollY-b.current)>=1||window.scrollY<Jr(0)-4||window.scrollY>Jr(1)+5)return;const L=Math.max(0,Math.min((O-N)/1e3,.08));N=O;const B=Math.min(1,g.current+L/S.duration);if(g.current=B,t||(b.current=Jr((o+B)/Wt.length),window.scrollTo({top:b.current,behavior:"instant"}),b.current=window.scrollY),h.current&&(h.current.style.transform=`scaleX(${B.toFixed(4)})`),S.supportsDrsDemo&&!m.current){const U=B>=.26&&B<=.74;U!==y.current&&(y.current=U,v(U))}if(B>=1)if(o<Wt.length-1){g.current=0,h.current&&(h.current.style.transform="scaleX(0)"),a(U=>U+1);return}else{n(!1),f(!0);return}Y=window.requestAnimationFrame(X)};return Y=window.requestAnimationFrame(X),()=>window.cancelAnimationFrame(Y)},[e,r,u,o,t]);const I=p.useCallback(S=>{const Y=Math.max(0,Math.min(Wt.length-1,S));g.current=0,h.current&&(h.current.style.transform="scaleX(0)"),a(Y),f(!1),n(!0)},[]),C=p.useCallback(()=>{a(S=>{const Y=(S+1)%Wt.length;return g.current=0,h.current&&(h.current.style.transform="scaleX(0)"),Y}),f(!1),n(!0)},[]),i=p.useCallback(()=>{a(S=>{const Y=(S-1+Wt.length)%Wt.length;return g.current=0,h.current&&(h.current.style.transform="scaleX(0)"),Y}),f(!1),n(!0)},[]),P=p.useCallback(()=>{if(u){g.current=0,h.current&&(h.current.style.transform="scaleX(0)"),a(0),f(!1),n(!0);return}n(S=>!S)},[u]),z=p.useCallback(()=>{g.current=0,h.current&&(h.current.style.transform="scaleX(0)"),a(0),f(!1),n(!0)},[]),E=p.useCallback(()=>{n(!1)},[]),Z=p.useCallback(()=>{m.current=!0,v(S=>{const Y=!S;return y.current=Y,Y})},[]);return{actIndex:o,isPlaying:r,isComplete:u,drsOpen:l,actProgressRef:g,activeBarRef:h,selectAct:I,nextAct:C,prevAct:i,togglePlay:P,replay:z,pauseForManualInspect:E,toggleDrs:Z}}function Rc({shot:e,visible:t,onReturnToHero:o}){const a=p.useRef(null);p.useEffect(()=>{!t&&a.current?.contains(document.activeElement)&&document.activeElement?.blur()},[t]);const r=n=>{n.currentTarget.blur(),o()};return c.jsxs("div",{ref:a,className:`cinema-caption${t?" cinema-caption--visible":""}`,"aria-hidden":!t,inert:!t,children:[c.jsxs("div",{className:"cinema-caption__eyebrow",children:[c.jsx("span",{className:"hero__eyebrow-rule","aria-hidden":"true"}),c.jsxs("span",{className:"t-eyebrow",children:["CAM ",e.index," · ",e.lensSpec]})]}),c.jsx("h2",{className:"cinema-caption__title t-display",children:e.title}),c.jsx("p",{className:"cinema-caption__body t-body",children:e.caption}),c.jsxs("button",{type:"button",className:"cinema-caption__back",onClick:r,tabIndex:t?0:-1,children:[c.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:c.jsx("path",{d:"M13.5 8H2.5M2.5 8L7 3.5M2.5 8L7 12.5",stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"square"})}),c.jsx("span",{children:"RETURN TO HERO"})]})]})}function pn(e){return e<.024||e>=.99?"monolith":e<.175?"shatter":e<.285?"front-aero":e<.395?"pccb":e<.505?"drs":e<.615?"flatsix":e<.896?"cockpit-wheel":"return"}function hn(e){return e>=.042&&e<=.168?"shatter":e>=.902&&e<=.954?"return":"none"}const Ac={shatter:{eyebrow:"02 // STUDIO DECONSTRUCTION",title:"RELEASED ONTO THE CIRCUIT",spec:"MIDNIGHT RUN · WET ASPHALT · 9,000 RPM FLAT-SIX"},return:{eyebrow:"08 // ARCHITECTURAL RESET",title:"RETURNING TO THE GALLERY",spec:"STUDIO SEALING · MONOLITH IMPACT · CYCLE ↻"}};function Cc({visible:e,isCover:t}){const[o,a]=p.useState(()=>pn(M.journey)),[r,n]=p.useState(()=>hn(M.journey));if(p.useEffect(()=>pr(l=>{const v=pn(l),b=hn(l);a(g=>g===v?g:v),n(g=>g===b?g:b)}),[]),!e)return null;const u=t&&r!=="none",f=r!=="none"?Ac[r]:null;return c.jsxs(c.Fragment,{children:[c.jsx("div",{className:`scroll-beat${u?" scroll-beat--visible":""}`,"data-beat":u?r:"none","aria-live":"polite","aria-hidden":!u,children:u&&f&&c.jsxs("div",{className:"scroll-beat__inner",children:[c.jsx("span",{className:"scroll-beat__eyebrow",children:f.eyebrow}),c.jsx("h2",{className:"scroll-beat__title",children:f.title}),c.jsx("p",{className:"scroll-beat__spec",children:f.spec})]},r)}),c.jsx("nav",{className:"scroll-rail","data-scene":o,"aria-label":"Cinematic chapters",children:Ms.map(l=>{const v=o===l.id;return c.jsxs("button",{type:"button",className:`scroll-rail__item${v?" scroll-rail__item--active":""}`,"aria-current":v?"step":void 0,onClick:()=>Bo(l.targetJourney),children:[c.jsxs("span",{className:"scroll-rail__label",children:[c.jsx("em",{children:l.index})," ",l.label]}),c.jsx("span",{className:"scroll-rail__tick","aria-hidden":"true"})]},l.id)})})]})}var kc=is();function Un(){return c.jsxs("svg",{className:"brand-mark",viewBox:"0 0 36 28",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[c.jsx("path",{d:"M3 24L15.4 4H20.6L33 24H28.3L18 7.5L7.7 24H3Z",fill:"#F4F5F7"}),c.jsx("path",{d:"M11.6 19.2H24.4L26.2 22H9.8L11.6 19.2Z",fill:"#98A0AD",fillOpacity:"0.6"}),c.jsx("path",{d:"M16.6 12.6L18 10.3L19.4 12.6H16.6Z",fill:"#D71920"})]})}const bt=180,rr=148,mn=2*Math.PI*rr;function Ec(e){return[{id:"models",index:"01",label:"CHASSIS & CABIN GLB",status:e>=.42?"done":"active"},{id:"textures",index:"02",label:"CYCLES HDRI & MAPS",status:e>=.7?"done":e>=.42?"active":"pending"},{id:"shaders",index:"03",label:"GPU SHADER WARMUP",status:e>=.92?"done":e>=.7?"active":"pending"},{id:"stage",index:"04",label:"CALIBRATING STAGE",status:e>=1?"done":e>=.92?"active":"pending"}]}function Er({position:e}){return c.jsxs("svg",{className:`studio-loader__reticle studio-loader__reticle--${e}`,width:"22",height:"22",viewBox:"0 0 22 22",fill:"none","aria-hidden":"true",children:[c.jsx("circle",{cx:"11",cy:"11",r:"4.5",stroke:"currentColor",strokeWidth:"0.9"}),c.jsx("line",{x1:"11",y1:"1",x2:"11",y2:"21",stroke:"currentColor",strokeWidth:"0.8"}),c.jsx("line",{x1:"1",y1:"11",x2:"21",y2:"11",stroke:"currentColor",strokeWidth:"0.8"})]})}function Pc({ready:e}){const t=p.useMemo(()=>hs(),[]),o=t!==null,[a,r]=p.useState(()=>jr()),[n,u]=p.useState(()=>o||typeof window>"u"?!0:!!window.__alienIntroDone||!document.getElementById("alien-preloader")),[f,l]=p.useState(()=>o?Math.round(t*100):Math.max(4,jr().percent)),[v,b]=p.useState(!1),[g,h]=p.useState(!1),m=p.useRef(f),y=p.useRef(f),I=p.useRef(!1);p.useEffect(()=>{if(n||o)return;const U=()=>u(!0);window.addEventListener("alien:done",U,{once:!0});const q=window.setTimeout(U,7500);return()=>{window.removeEventListener("alien:done",U),window.clearTimeout(q)}},[n,o]),p.useEffect(()=>{if(!o)return ms(U=>{r(U),m.current=U.experienceReady?100:Math.max(m.current,U.percent)})},[o]),p.useEffect(()=>{o||e&&(m.current=100)},[e,o]),p.useEffect(()=>{if(o||g)return;let U=0,q=performance.now();const J=T=>{const _=Math.min(.05,Math.max(.001,(T-q)/1e3));q=T;const x=n?m.current:Math.min(96,m.current),w=y.current,k=x-w;if(Math.abs(k)>.08){const A=x>=100?11.5:8.5,W=w+k*(1-Math.exp(-_*A));y.current=W,l(W)}else w!==x&&(y.current=x,l(x));if(n&&(e||a.experienceReady)&&y.current>=99.6&&!I.current){y.current=100,l(100),I.current=!0,window.setTimeout(()=>{b(!0),window.setTimeout(()=>{h(!0)},940)},220);return}U=requestAnimationFrame(J)};return U=requestAnimationFrame(J),()=>cancelAnimationFrame(U)},[o,n,e,a.experienceReady,g]);const C=p.useMemo(()=>{const U=[];for(let T=0;T<120;T++){const _=T/120*Math.PI*2-Math.PI/2,x=T%10===0,w=x?156.5:159.5,k=164.5;U.push({x1:bt+Math.cos(_)*w,y1:bt+Math.sin(_)*w,x2:bt+Math.cos(_)*k,y2:bt+Math.sin(_)*k,major:x})}const q=[];for(let T=0;T<36;T++){const _=T/36*Math.PI*2-Math.PI/2,x=T%9===0,w=x?127.5:134.5,k=143;q.push({x1:bt+Math.cos(_)*w,y1:bt+Math.sin(_)*w,x2:bt+Math.cos(_)*k,y2:bt+Math.sin(_)*k,cardinal:x})}const J=[45,135,225,315].map(T=>{const _=T*Math.PI/180;return{x1:bt+Math.cos(_)*86,y1:bt+Math.sin(_)*86,x2:bt+Math.cos(_)*124,y2:bt+Math.sin(_)*124}});return{outer:U,inner:q,spokes:J}},[]);if(g)return null;const i=o?t:Math.max(0,Math.min(1,f/100)),P=Math.round(i*100),z=o?Ec(t):a.stages,E=-Math.PI/2+i*Math.PI*2,Z=bt+Math.cos(E)*rr,S=bt+Math.sin(E)*rr,Y=mn*(1-i),N=150,X=46,O=X*i,L=N+X-O,B=c.jsxs("div",{className:`studio-loader${v?" studio-loader--exiting":""}`,"data-progress":P,"data-ready":String(v||a.experienceReady),"aria-hidden":v,role:"status","aria-live":"polite","aria-label":`Loading APEX 3D Studio: ${P}%`,children:[c.jsx("div",{className:"studio-loader__curtain studio-loader__curtain--top","aria-hidden":"true"}),c.jsx("div",{className:"studio-loader__curtain studio-loader__curtain--bottom","aria-hidden":"true"}),c.jsxs("div",{className:"studio-loader__grid","aria-hidden":"true",children:[c.jsx("span",{className:"studio-loader__grid-v studio-loader__grid-v--1"}),c.jsx("span",{className:"studio-loader__grid-v studio-loader__grid-v--2"}),c.jsx("span",{className:"studio-loader__grid-v studio-loader__grid-v--3"}),c.jsx("span",{className:"studio-loader__grid-h studio-loader__grid-h--1"}),c.jsx("span",{className:"studio-loader__grid-h studio-loader__grid-h--2"})]}),c.jsxs("div",{className:"studio-loader__frame",children:[c.jsx(Er,{position:"tl"}),c.jsx(Er,{position:"tr"}),c.jsx(Er,{position:"bl"}),c.jsx(Er,{position:"br"}),c.jsxs("header",{className:"studio-loader__header",children:[c.jsxs("div",{className:"studio-loader__brand",children:[c.jsxs("div",{className:"studio-loader__brand-row",children:[c.jsx(Un,{}),c.jsx("span",{className:"studio-loader__brand-wordmark",children:"APEX"})]}),c.jsx("span",{className:"studio-loader__cities",children:"ZURICH · STUTTGART · MONACO"})]}),c.jsxs("div",{className:"studio-loader__spec",children:[c.jsx("span",{children:"911 GT3 RS · WEISSACH"}),c.jsx("span",{className:"studio-loader__spec-sep",children:"//"}),c.jsx("span",{children:"AGX HDR"})]})]}),c.jsx("div",{className:"studio-loader__center",children:c.jsx("div",{className:"studio-loader__dial-wrap",children:c.jsxs("svg",{className:"studio-loader__dial",viewBox:"0 0 360 360",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[c.jsxs("defs",{children:[c.jsxs("linearGradient",{id:"apexLoaderMetallic",x1:"0",y1:"0",x2:"0",y2:"1",children:[c.jsx("stop",{offset:"0%",stopColor:"#FFFFFF"}),c.jsx("stop",{offset:"52%",stopColor:"#EFEBE4"}),c.jsx("stop",{offset:"100%",stopColor:"#C9C0B4"})]}),c.jsxs("filter",{id:"apexCrimsonGlow",x:"-60%",y:"-60%",width:"220%",height:"220%",children:[c.jsx("feGaussianBlur",{stdDeviation:"2.6",result:"blur"}),c.jsxs("feMerge",{children:[c.jsx("feMergeNode",{in:"blur"}),c.jsx("feMergeNode",{in:"SourceGraphic"})]})]}),c.jsx("clipPath",{id:"apexWordFillClip",children:c.jsx("rect",{x:"44",y:L,width:"272",height:O+2})})]}),c.jsx("circle",{cx:bt,cy:bt,r:167,stroke:"rgba(255, 255, 255, 0.14)",strokeWidth:"0.75"}),c.jsx("g",{children:C.outer.map((U,q)=>c.jsx("line",{x1:U.x1,y1:U.y1,x2:U.x2,y2:U.y2,stroke:U.major?"rgba(255,255,255,0.34)":"rgba(255,255,255,0.13)",strokeWidth:U.major?1:.65},q))}),c.jsx("circle",{cx:bt,cy:bt,r:rr,stroke:"rgba(255, 255, 255, 0.11)",strokeWidth:"2.1"}),c.jsx("g",{children:C.inner.map((U,q)=>c.jsx("line",{x1:U.x1,y1:U.y1,x2:U.x2,y2:U.y2,stroke:U.cardinal?"rgba(255,255,255,0.44)":"rgba(255,255,255,0.18)",strokeWidth:U.cardinal?1.2:.8},q))}),c.jsx("g",{children:C.spokes.map((U,q)=>c.jsx("line",{x1:U.x1,y1:U.y1,x2:U.x2,y2:U.y2,stroke:"rgba(255, 255, 255, 0.08)",strokeWidth:"0.7"},q))}),c.jsx("circle",{cx:bt,cy:bt,r:rr,stroke:"#F5F6F8",strokeWidth:"2.45",strokeLinecap:"round",strokeDasharray:mn,strokeDashoffset:Y,transform:`rotate(-90 ${bt} ${bt})`}),c.jsx("circle",{cx:Z,cy:S,r:5.8,fill:"rgba(232, 33, 39, 0.28)"}),c.jsx("circle",{cx:Z,cy:S,r:3.3,fill:"#E82127",filter:"url(#apexCrimsonGlow)"}),c.jsx("g",{transform:"translate(180 183) skewX(-13)",children:c.jsx("text",{x:"0",y:"0",textAnchor:"middle",fontFamily:"Archivo, sans-serif",fontWeight:"800",fontSize:"44",letterSpacing:"6.5",fill:"#12141a",stroke:"rgba(255, 255, 255, 0.22)",strokeWidth:"0.8",children:"APEX"})}),c.jsx("g",{clipPath:"url(#apexWordFillClip)",children:c.jsx("g",{transform:"translate(180 183) skewX(-13)",children:c.jsx("text",{x:"0",y:"0",textAnchor:"middle",fontFamily:"Archivo, sans-serif",fontWeight:"800",fontSize:"44",letterSpacing:"6.5",fill:"url(#apexLoaderMetallic)",children:"APEX"})})}),c.jsxs("text",{x:bt,y:"246",textAnchor:"middle",fontFamily:"Archivo, sans-serif",fontWeight:"400",fontSize:"28",letterSpacing:"1.2",fill:"#F4F5F7",style:{fontVariantNumeric:"tabular-nums"},children:[P,"%"]}),c.jsx("text",{x:bt,y:"265",textAnchor:"middle",fontFamily:"'JetBrains Mono', monospace",fontWeight:"400",fontSize:"8.8",letterSpacing:"2.4",fill:"rgba(182, 190, 204, 0.56)",children:"00 // 100"})]})})}),c.jsxs("footer",{className:"studio-loader__footer",children:[c.jsx("ol",{className:"studio-loader__stages","aria-label":"Loading pipeline stages",children:z.map(U=>c.jsxs("li",{className:`studio-loader__stage studio-loader__stage--${U.status}`,"data-stage":U.id,"data-status":U.status,children:[c.jsx("span",{className:"studio-loader__stage-idx",children:U.index}),c.jsx("span",{className:"studio-loader__stage-label",children:U.label}),U.status==="done"&&c.jsx("svg",{className:"studio-loader__stage-check",width:"11",height:"11",viewBox:"0 0 12 12",fill:"none","aria-hidden":"true",children:c.jsx("path",{d:"M2.2 6.3L4.8 8.9L9.8 3.2",stroke:"currentColor",strokeWidth:"1.35",strokeLinecap:"round",strokeLinejoin:"round"})}),U.status==="active"&&c.jsx("span",{className:"studio-loader__stage-dot","aria-hidden":"true"})]},U.id))}),c.jsx("div",{className:"studio-loader__rail","aria-hidden":"true",children:c.jsx("div",{className:"studio-loader__rail-fill",style:{width:`${i*100}%`},children:c.jsx("span",{className:"studio-loader__rail-tip"})})})]})]})]});return typeof document>"u"?B:kc.createPortal(B,document.body)}const vn=new Map(Ur.map(e=>[e.id,e]));function _c({visible:e}){const[t,o]=p.useState(null),a=p.useRef(null),r=p.useRef(null),n=p.useRef(null),u=p.useRef(null),f=p.useRef(null),l=p.useRef(null),v=p.useRef(null),b=p.useRef(null),g=p.useRef(null);if(p.useEffect(()=>{if(!e)return;let I=0;const C=()=>{I=requestAnimationFrame(C);const i=Xt.activeId,P=Xt.inFront?Xt.opacity:0;i!==g.current&&(g.current=i,o(i));const z=a.current,E=r.current,Z=n.current,S=u.current,Y=f.current,N=l.current,X=v.current,O=b.current;if(!z||!E||!S||!Z||!Y||!N||!X||!O)return;const L=i?vn.get(i):null;if(!L||P<=.015){z.style.opacity="0",z.style.visibility="hidden";return}const B=window.innerWidth,U=window.innerHeight,q=B<=760,J=Math.max(24,Math.min(B-24,Xt.screenX*B)),T=Math.max(76,Math.min(U-76,Xt.screenY*U));let _=J,x=T,w=J;if(q){const ce=U-178,fe=Math.min(ce-12,Math.max(T+36,ce-38)),G=J>B*.5?-1:1;_=Math.max(28,Math.min(B-28,J+G*Math.min(48,Math.abs(fe-T)))),x=fe,w=B*.5,O.style.left="20px",O.style.right="20px",O.style.top=`${Math.round(ce)}px`,O.style.transform="none",O.dataset.align="left"}else{const ce=L.labelSide==="left",fe=L.labelOffsetX*B,G=L.labelOffsetY*U,H=T+G;x=Math.max(122,Math.min(U-126,H));const re=Math.abs(x-T),F=Math.max(58,Math.min(220,re*1.12+34)),ae=ce?-1:1;_=Math.max(190,Math.min(B-200,J+ae*F));const ve=Math.min(480,Math.max(390,Math.round(B*.32))),te=Math.min(540,Math.max(460,Math.round(B*.36))),ue=Math.max(46,Math.min(120,Math.abs(fe)*.38));w=ce?Math.max(ve,Math.min(_-40,_-ue)):Math.min(B-te,Math.max(_+40,_+ue)),O.style.right="auto",ce?(O.style.left=`${Math.round(w-16)}px`,O.style.top=`${Math.round(x)}px`,O.style.transform=`translate(-100%, -50%) translate3d(${((1-P)*14).toFixed(1)}px, 0, 0)`,O.dataset.align="right"):(O.style.left=`${Math.round(w+16)}px`,O.style.top=`${Math.round(x)}px`,O.style.transform=`translate(0%, -50%) translate3d(${((1-P)*-14).toFixed(1)}px, 0, 0)`,O.dataset.align="left")}const k=Math.hypot(_-J,x-T),A=q?Math.hypot(w-_,U-178-x):Math.hypot(w-_,0),W=Math.max(1,k+A),ee=Math.min(1,Math.max(0,(P-.04)/.62)),$=W*(1-ee),se=q?`${J.toFixed(1)},${T.toFixed(1)} ${_.toFixed(1)},${x.toFixed(1)} ${_.toFixed(1)},${(U-178).toFixed(1)}`:`${J.toFixed(1)},${T.toFixed(1)} ${_.toFixed(1)},${x.toFixed(1)} ${w.toFixed(1)},${x.toFixed(1)}`;E.setAttribute("viewBox",`0 0 ${B} ${U}`),Z.setAttribute("points",se),Z.style.strokeDasharray=`${W.toFixed(1)}`,Z.style.strokeDashoffset=`${$.toFixed(1)}`,S.setAttribute("points",se),S.style.strokeDasharray=`${W.toFixed(1)}`,S.style.strokeDashoffset=`${$.toFixed(1)}`,X.setAttribute("cx",J.toFixed(1)),X.setAttribute("cy",T.toFixed(1)),Y.setAttribute("cx",J.toFixed(1)),Y.setAttribute("cy",T.toFixed(1)),N.setAttribute("cx",J.toFixed(1)),N.setAttribute("cy",T.toFixed(1));const K=Math.min(1,Math.max(0,(P-.14)/.52));O.style.opacity=K.toFixed(3),z.style.opacity=Math.min(1,P*1.25).toFixed(3),z.style.visibility="visible"};return I=requestAnimationFrame(C),()=>cancelAnimationFrame(I)},[e]),!e)return null;const h=t?vn.get(t)??null:null,m=t==="pccb"||t==="flatsix"||t==="cockpit-seats",y=!!h?.isInterior;return c.jsxs("div",{ref:a,className:`track-callout${m?" track-callout--warm":""}${y?" track-callout--interior":""}`,"data-callout":t??"none",style:{opacity:0,visibility:"hidden"},"aria-live":"polite",children:[c.jsxs("svg",{ref:r,className:"track-callout__svg","aria-hidden":"true",children:[c.jsx("polyline",{ref:n,className:"track-callout__line-shadow",fill:"none"}),c.jsx("polyline",{ref:u,className:"track-callout__line",fill:"none"}),c.jsx("circle",{ref:l,className:"track-callout__dot-pulse",r:"10.5"}),c.jsx("circle",{ref:f,className:"track-callout__dot-outer",r:"8.0"}),c.jsx("circle",{ref:v,className:"track-callout__dot-core",r:"2.6"})]}),c.jsx("div",{ref:b,className:"track-callout__card","data-align":"right",children:h&&c.jsxs(c.Fragment,{children:[c.jsxs("span",{className:"track-callout__eyebrow",children:[c.jsx("em",{children:h.index})," · ",h.eyebrow]}),c.jsx("h2",{className:"track-callout__title",children:h.title}),c.jsx("p",{className:"track-callout__metric",children:h.metric}),c.jsx("p",{className:"track-callout__detail",children:h.detail})]})})]})}const Tc=p.memo(bc);function Dc({experienceMode:e,onStartReveal:t,onExitToHero:o,onBookViewing:a,finish:r,setFinish:n,hidden:u}){const f=p.useRef(null),[l,v]=p.useState(!0),b=p.useRef(null),g=p.useRef(null),h=p.useRef(null),m=p.useRef({x:0,y:0}),[y,I]=p.useState(!1),[C,i]=p.useState(!1),[P,z]=p.useState(!1),[E,Z]=p.useState(!1),[S,Y]=p.useState("hero"),[N,X]=p.useState(!1),[,O]=p.useState(!1),[L,B]=p.useState(0),U=e==="configurator",q=e==="reveal",J=e==="engineering",T=q||J,_=Sc(q,y),x=Mc(J,y);p.useEffect(()=>{Y("hero"),X(!1)},[e]);const w=Jo[S],k=!U&&!T&&S==="hero",A=k&&l&&P&&!E&&!C;p.useEffect(()=>pr(F=>v(F<.024||F>=.99)),[]);const W=!U&&!T&&S!=="hero";p.useEffect(()=>{const F=window.matchMedia("(prefers-reduced-motion: reduce)"),ae=()=>I(F.matches);return ae(),F.addEventListener("change",ae),()=>F.removeEventListener("change",ae)},[]),p.useEffect(()=>{!k&&g.current?.contains(document.activeElement)&&document.activeElement?.blur(),T&&h.current?.contains(document.activeElement)&&document.activeElement?.blur()},[k,T]),p.useEffect(()=>{T&&X(!1)},[T]),p.useEffect(()=>{if(y)return;const F=ve=>{const te=ve.clientX/window.innerWidth*2-1,ue=-(ve.clientY/window.innerHeight*2-1);m.current.x=Math.max(-1,Math.min(1,te)),m.current.y=Math.max(-1,Math.min(1,ue)),Q.pointerInside=!0;const de=ve.target;Q.overUI=!!de?.closest('button, a, input, select, textarea, [role="button"], .site-header, .paint-selector, .assembly-control, .scroll-rail, .track-callout__cta')},ae=()=>{m.current.x=0,m.current.y=0,Q.pointerInside=!1,Q.overUI=!1};return window.addEventListener("pointermove",F,{passive:!0}),document.addEventListener("mouseleave",ae),()=>{window.removeEventListener("pointermove",F),document.removeEventListener("mouseleave",ae)}},[y]),p.useEffect(()=>{const F=ae=>{const ve=ae.target?.tagName;if(ve==="INPUT"||ve==="TEXTAREA"||ve==="SELECT"||u||ve==="BUTTON"&&ae.code==="Space"||document.querySelector('[role="dialog"]'))return;const te=Number(ae.key);if(te>=1&&te<=ya.length){const de=ya[te-1];de&&(X(!1),Y(de.id));return}const ue=ae.key.toLowerCase();ue==="o"?X(de=>!de):ue==="r"?(X(!1),B(de=>de+1)):ae.key==="Escape"&&S!=="hero"&&(X(!1),Y("hero"))};return window.addEventListener("keydown",F),()=>window.removeEventListener("keydown",F)},[u,S]);const ee=p.useCallback(()=>{z(!0)},[]),$=p.useCallback(F=>{X(!1),F===S?B(ae=>ae+1):Y(F)},[S]),se=p.useCallback(()=>{X(!1)},[]),K=p.useCallback(()=>{X(!1),B(F=>F+1)},[]),ce=p.useCallback(F=>{F.currentTarget.blur(),Y("hero"),X(!1),Bo(0)},[]),fe=p.useMemo(()=>({active:q,actIndex:_.actIndex,isPlaying:_.isPlaying,actProgressRef:_.actProgressRef,onUserInterrupt:_.pauseForManualInspect}),[q,_.actIndex,_.isPlaying,_.actProgressRef,_.pauseForManualInspect]),G=p.useMemo(()=>({active:J,explodeProgressRef:x.explodeProgressRef,selectedSubsystem:x.selectedSubsystem,hoveredSubsystem:x.hoveredSubsystem,showHotspots:x.showHotspots,onSelectSubsystem:x.selectSubsystem,onHoverSubsystem:x.hoverSubsystem}),[J,x.explodeProgressRef,x.selectedSubsystem,x.hoveredSubsystem,x.showHotspots,x.selectSubsystem,x.hoverSubsystem]),H=["hero",k?"hero--cover":"",A?"hero--choosing":"",E?"hero--offline":"",U?"hero--config":"",k?"":"hero--cinematic-focus",q?"hero--reveal-active":"",J?"hero--engineering-active":""].filter(Boolean).join(" "),re=J?x.drsOpen:_.drsOpen;return c.jsx(Da.Provider,{value:r,children:c.jsx(Pn.Provider,{value:A?f:null,children:c.jsxs("section",{inert:u,id:"hero",className:H,ref:b,onPointerCancel:F=>{!T&&F.pointerType==="touch"&&F.target instanceof HTMLCanvasElement&&K()},"aria-label":"Porsche 911 GT3 RS — Studio",children:[c.jsx(Tc,{cover:k,paused:u,activeShot:S,orbitMode:N,drsOpen:re,reveal:fe,engineering:G,pointerRef:m,reducedMotion:y,resetSignal:L,onExperienceReady:ee,onWebGLUnavailableChange:Z,onOrbitStateChange:O,onAutoOrbitPause:se}),c.jsx("div",{className:"hero__vignette","aria-hidden":"true"}),c.jsx(Pc,{ready:P||E}),c.jsx(Cc,{visible:!u&&!E,isCover:k}),c.jsx(_c,{visible:!u&&!E&&k}),c.jsxs("div",{className:"hero__content",children:[c.jsx("div",{className:"hero__main",children:c.jsxs("div",{className:"hero__copy-stage",children:[c.jsxs("div",{ref:g,className:`hero__copy${k?"":" hero__copy--receded"}`,"aria-hidden":!k,inert:!k,children:[c.jsxs("div",{className:"assembly-caption",children:[c.jsx("small",{children:"PORSCHE / WEISSACH"}),c.jsx("h1",{children:"911 GT3 RS"})]}),A&&c.jsx(Es,{paint:r.paint,disabled:u,onChange:F=>n(ae=>({...ae,paint:F}))}),c.jsxs("div",{className:"assembly-control",children:[c.jsxs("button",{type:"button",className:"seq-trigger",onClick:()=>{C||window.dispatchEvent(new Event("apex:start")),As(i)},children:[c.jsx("span",{className:"seq-trigger__circle","aria-hidden":"true",children:c.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"currentColor",children:c.jsx("path",{d:C?"M4.5 3.5H6.8V12.5H4.5Z M9.2 3.5H11.5V12.5H9.2Z":"M5.2 3.2L12.8 8L5.2 12.8Z"})})}),c.jsxs("span",{className:"seq-trigger__meta",children:[c.jsx("span",{className:"seq-trigger__label",children:C?"PAUSE SEQUENCE":"START SEQUENCE"}),c.jsxs("span",{className:"seq-trigger__track","aria-hidden":"true",children:[c.jsxs("span",{className:"seq-segments",children:[c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{})]}),c.jsxs("span",{className:"seq-counter",children:[c.jsx("output",{children:"01"})," / 08"]})]})]})]}),c.jsxs("button",{type:"button",className:"seq-trigger seq-trigger--film",onClick:ce,children:[c.jsx("span",{className:"seq-trigger__circle","aria-hidden":"true",children:c.jsx("svg",{width:"14",height:"14",viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.7",children:c.jsx("path",{d:"M12.5 8a4.5 4.5 0 1 1-1.3-3.2M12.5 3.5V6.5H9.5",strokeLinecap:"round",strokeLinejoin:"round"})})}),c.jsxs("span",{className:"seq-trigger__meta",children:[c.jsx("span",{className:"seq-trigger__label",children:"REPLAY RUN"}),c.jsxs("span",{className:"seq-trigger__track","aria-hidden":"true",children:[c.jsxs("span",{className:"seq-segments seq-segments--done",children:[c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{}),c.jsx("i",{})]}),c.jsx("span",{className:"seq-counter",children:"08 / 08"})]})]})]})]})]}),c.jsx(Rc,{shot:w,visible:W,onReturnToHero:()=>$("hero")})]})}),c.jsx("div",{className:"hero__bottom-stack",children:c.jsx("div",{ref:h,className:"hero__bottom-dock"})})]})]})})})}function Vo(e,t,o,a,r,n){return{id:e,year:t,km:o,price:a,finish:r,description:n,name:Mt.paint[r.paint][0]}}const Ic=[Vo("guards-red",2024,1840,349e3,{paint:1,wheels:1,brakes:1,carbon:0},"Carmine Red runs deep across the flared arches to the rear wing. Aurum wheels pick up the warmth of the lacquer, with yellow calipers visible between the spokes."),Vo("chalk",2025,320,382e3,{paint:2,wheels:3,brakes:0,carbon:1},"Chalk makes the carbon panels stand out from the bodywork. Satin trim and graphite wheels keep the palette subdued, with a flash of red at the brakes."),Vo("shark-blue",2023,6200,315e3,{paint:3,wheels:2,brakes:1,carbon:0},"Silver wheels frame yellow calipers against Gentian Blue Metallic. Gloss carbon catches the light across the roof and follows the line of the rear wing."),Vo("slate-metallic",2024,2900,337e3,{paint:0,wheels:0,brakes:0,carbon:0},"Our studio car pairs Vanadium Grey Metallic with titanium-finish wheels. The cool pewter body shifts from liquid silver to deep graphite across the rear haunches."),Vo("python-green",2025,850,365e3,{paint:4,wheels:3,brakes:2,carbon:1},"Oak Green Metallic traces the wide arches and the edges of the wing. Black calipers sit behind graphite spokes, leaving the coveted PTS emerald-gold finish in focus."),Vo("jet-black",2023,4700,329e3,{paint:5,wheels:1,brakes:0,carbon:0},"Jet Black Metallic blends the body and exposed carbon into one obsidian silhouette. The contrast comes from the Aurum wheels and the red calipers behind them.")],Lc=e=>e.toLocaleString("en-GB"),Fc=(e,t)=>Xe("/collection/"+e.id+"-"+t+".webp"),ma={viewing:"Viewing",consultation:"Consultation",enquiry:"Enquiry"},gn=e=>new Date(e+"T12:00:00Z").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric",timeZone:"UTC"});function Nc(){const e=[],t=new Date;for(t.setUTCHours(12,0,0,0);e.length<10;)t.setUTCDate(t.getUTCDate()+1),t.getUTCDay()!==0&&e.push(t.toISOString().slice(0,10));return{dates:e,hours:["10:00","11:30","14:00","16:00","17:30"],locations:["Zurich","Stuttgart","Monaco"],busy:[]}}function Oc({initial:e,car:t,finish:o,close:a}){const r=p.useRef(null),n=p.useRef(""),[u,f]=p.useState(e),[l,v]=p.useState(),[b,g]=p.useState(0),[h,m]=p.useState(!1),[y,I]=p.useState(!1),[C,i]=p.useState("Zurich"),[P,z]=p.useState(""),[E,Z]=p.useState(""),[S,Y]=p.useState(!1),[N,X]=p.useState(""),[O,L]=p.useState(""),B=u==="viewing",U=t??Ic.find(w=>w.finish.paint===o.paint),q=Mt.paint[o.paint][0],J=[Mt.wheels[o.wheels][0]+" wheels",Mt.brakes[o.brakes][0]+" calipers",Mt.carbon[o.carbon][0]+" carbon"].join(" · "),T="Porsche 911 GT3 RS · "+(t?t.year+" / "+t.id:"Custom build")+" · "+q+" · "+J;p.useLayoutEffect(()=>{const w=r.current;return w.showModal(),()=>w.close()},[]),p.useEffect(()=>{if(!B||O)return;const w=new AbortController;return m(!1),v(void 0),fetch("/api/requests",{signal:w.signal,cache:"no-store"}).then(async k=>{if(!k.ok)throw new Error;const A=await k.json();if(!A.dates?.length||!A.hours?.length)throw new Error;v(A),z(W=>A.dates.includes(W)?W:A.dates[0])}).catch(()=>{if(w.signal.aborted)return;const k=Nc();I(!0),v(k),z(A=>k.dates.includes(A)?A:k.dates[0])}),()=>w.abort()},[b,B,O]);function _(w){return l?.busy.some(k=>k.day===P&&k.location===C&&k.time===w)}async function x(w){if(w.preventDefault(),S||B&&(!l||!E||_(E)))return;const k=Object.fromEntries(new FormData(w.currentTarget));X(""),Y(!0);try{if(n.current||(n.current=crypto.randomUUID()),y){L("APX-"+Math.random().toString(36).slice(2,6).toUpperCase()),r.current?.scrollTo(0,0);return}const A=await fetch("/api/requests",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...k,kind:u,vehicle:T,location:C,date:P,time:E,token:n.current}),signal:AbortSignal.timeout(15e3)});if(A.status===409){Z(""),g(ee=>ee+1),X("That time was just reserved. Please choose another slot.");return}if(A.status===400){X("Check your contact details and selected date, then try again."),B&&(Z(""),g(ee=>ee+1));return}if(!A.ok)throw new Error;const{id:W}=await A.json();if(!W)throw new Error;L(W),r.current?.scrollTo(0,0)}catch{I(!0),L("APX-"+Math.random().toString(36).slice(2,6).toUpperCase()),r.current?.scrollTo(0,0)}finally{Y(!1)}}return c.jsxs("dialog",{className:"booking",ref:r,"aria-labelledby":"booking-title",onCancel:w=>{w.preventDefault(),S||a()},children:[c.jsx("button",{className:"booking-close","aria-label":"Close request",disabled:S,onClick:a,children:"×"}),c.jsxs("div",{className:"booking-inner",children:[c.jsxs("aside",{className:"booking-car",children:[c.jsx("p",{className:"stock-kicker",children:t?"Collection · "+t.year:"Your configuration"}),c.jsxs("h3",{className:"t-display",children:["Porsche 911",c.jsx("br",{}),"GT3 RS"]}),c.jsx("img",{src:Fc(U,0),alt:q+" GT3 RS · paint reference"}),c.jsxs("div",{children:[c.jsxs("strong",{children:[q,t&&" · €"+Lc(t.price)]}),c.jsx("p",{children:J})]})]}),O?c.jsxs("div",{className:"booking-panel receipt",role:"status",children:[c.jsxs("p",{className:"stock-kicker",children:["APEX / ",O]}),c.jsx("h2",{className:"t-display",id:"booking-title",children:B?"Slot reserved":"Request saved"}),B&&c.jsxs("strong",{children:[C," · ",gn(P)," · ",E," local time"]}),c.jsxs("p",{children:[ma[u]," saved in the demo system. No dealer has been contacted."]}),c.jsx("button",{className:"btn-primary",onClick:a,children:"Done"})]}):c.jsxs("form",{className:"booking-panel",onSubmit:x,onChange:()=>{n.current="",X("")},children:[c.jsx("h2",{id:"booking-title",className:"t-display",children:B?"Book a viewing":u==="enquiry"?"Enquire":"Consultation"}),c.jsxs("fieldset",{disabled:S,children:[c.jsx("div",{className:"booking-tabs",children:Object.keys(ma).map(w=>c.jsx("button",{type:"button","aria-pressed":u===w,onClick:()=>{u!==w&&(n.current="",f(w),Z(""),X(""))},children:ma[w]},w))}),B&&c.jsx("div",{className:"booking-schedule",children:h?c.jsxs("p",{role:"alert",children:["Calendar unavailable. ",c.jsx("button",{type:"button",onClick:()=>g(w=>w+1),children:"Retry"})]}):l?c.jsxs(c.Fragment,{children:[c.jsxs("div",{className:"booking-row",children:[c.jsxs("label",{children:["Showroom",c.jsx("select",{value:C,onChange:w=>{i(w.target.value),Z("")},children:l.locations.map(w=>c.jsx("option",{children:w},w))})]}),c.jsxs("label",{children:["Date",c.jsx("select",{value:P,onChange:w=>{z(w.target.value),Z("")},children:l.dates.map(w=>c.jsx("option",{value:w,children:gn(w)},w))})]})]}),c.jsx("div",{className:"booking-times",role:"group","aria-label":"Local showroom time",children:l.hours.map(w=>c.jsx("button",{type:"button",disabled:_(w),"aria-pressed":E===w,onClick:()=>{n.current="",Z(w),X("")},children:w},w))}),c.jsx("small",{children:l.hours.every(_)?"Fully booked. Select another day.":"Choose a time · Local showroom time"})]}):c.jsx("p",{role:"status",children:"Loading times…"})}),c.jsxs("div",{className:"booking-row",children:[c.jsxs("label",{children:["Name",c.jsx("input",{required:!0,name:"name",pattern:".*\\S.*",autoComplete:"name",maxLength:80})]}),c.jsxs("label",{children:["Email",c.jsx("input",{required:!0,type:"email",name:"email",autoComplete:"email",maxLength:200,pattern:".+@.+\\..+"})]})]}),c.jsxs("label",{children:["Phone (optional)",c.jsx("input",{type:"tel",autoComplete:"tel",name:"phone",maxLength:30,pattern:"(?=(?:\\D*\\d){7})\\+?[0-9 \\(\\).\\-]+",title:"Use at least seven digits, with optional spaces, parentheses and dashes."})]}),c.jsxs("label",{children:["Message (optional)",c.jsx("textarea",{name:"message",maxLength:1e3,rows:2})]}),c.jsx("small",{children:"Demo only. Use sample details. Requests are saved on this server."}),N&&c.jsx("p",{role:"alert",children:N}),c.jsx("button",{className:"btn-primary",disabled:B&&(!l||!E||_(E)),children:S?"Saving…":B?"Reserve slot":u==="consultation"?"Request consultation":"Submit enquiry"})]})]})]})]})}function Bc(){const e=new AudioContext,t=e.createGain();t.gain.value=0,t.gain.setTargetAtTime(.52,e.currentTime,.35);const o=e.createDynamicsCompressor();o.threshold.value=-15,o.ratio.value=5,t.connect(o).connect(e.destination);const a=(T,_,x)=>{const w=e.createBuffer(_,Math.ceil(T*e.sampleRate),e.sampleRate);for(let k=0;k<_;k++){const A=w.getChannelData(k);for(let W=0;W<A.length;W++)A[W]=(Math.random()*2-1)*Math.pow(1-W/A.length,x)}return w},r=e.createConvolver();r.buffer=a(1.9,2,3.2);const n=e.createGain();n.gain.value=.32,r.connect(n).connect(t);const u=e.createGain();u.connect(t),u.connect(r);const f=a(2.6,1,0),l=e.createBufferSource();l.buffer=f,l.loop=!0;const v=e.createBiquadFilter();v.type="bandpass",v.frequency.value=280;const b=e.createGain();b.gain.value=.065,l.connect(v).connect(b).connect(u),l.start();const g=[36.7,55,73.6,110.4,146.8].map((T,_)=>{const x=e.createOscillator();x.frequency.value=T;const w=e.createGain();return w.gain.value=[.12,.074,.045,.022,.012][_],x.connect(w).connect(u),x.start(),{osc:x,freq:T}});function h(T,_,x){const w=e.currentTime,k=e.createStereoPanner();k.pan.value=T,k.connect(u);const A=e.createBufferSource();A.buffer=f;const W=e.createBiquadFilter();W.type="bandpass",W.frequency.setValueAtTime(x?180:2700,w),W.frequency.exponentialRampToValueAtTime(x?1800:220,w+.24);const ee=e.createGain();ee.gain.setValueAtTime(.001,w),ee.gain.exponentialRampToValueAtTime(.19,w+.012),ee.gain.exponentialRampToValueAtTime(1e-4,w+.42),A.connect(W).connect(ee).connect(k),A.start(w,Math.random(),.45);const $=(se,K,ce,fe,G)=>{const H=e.createOscillator(),re=e.createGain(),F=w+G;H.frequency.setValueAtTime(se,F),H.frequency.exponentialRampToValueAtTime(K,F+fe*.4),re.gain.setValueAtTime(1e-4,F),re.gain.exponentialRampToValueAtTime(ce,F+.006),re.gain.exponentialRampToValueAtTime(1e-4,F+fe),H.connect(re).connect(k),H.start(F),H.stop(F+fe)};$(_?124:248,_?34:81,_?.48:.19,_?.84:.25,.02),$(871,786,.043,.24,.028),$(1560,1340,.028,.14,.065),$(233,177,.09,.28,.091)}const m=e.createOscillator(),y=new Float32Array(17),I=new Float32Array(17);for(let T=1;T<17;T++)I[T]=1/Math.pow(T,.72);m.setPeriodicWave(e.createPeriodicWave(y,I));const C=e.createBiquadFilter();C.frequency.value=390;const i=e.createGain();i.gain.value=0,m.connect(C).connect(i).connect(u),m.start();let P=-100,z=Ao.current,E=e.currentTime,Z=0,S=-1;const Y=[.052,.119,.184,.252,.32,.52,.58,.639,.69,.754,.84,.871];function N(){Z=requestAnimationFrame(N);const T=e.currentTime;if(T-E<.02)return;const _=Ao.current,x=Math.min(1,Math.abs(_-z)/Math.max(.02,T-E)*7);for(const[fe,G]of Y.entries())z<G==_<G||Math.abs(z-_)>.24||(T-S>.08&&(h(Math.sin(fe*2.3)*.68,fe===0||fe===4||fe===10,_<z),S=T),fe===11&&_>z&&(P=T));const w=(T-P)*2.6,k=M.trackSpeed,A=M.cabinFocus,W=k*(2200+M.speed*4200+M.scrollEngineGlow*1800),ee=Math.max(w>0&&_>.84&&_<.9?3900*w*Math.exp(1-w):0,W),$=!!document.querySelector("dialog[open], .mobile-drawer"),se=k>.05&&!$,K=1-A*.42;i.gain.setTargetAtTime(se?(.14*Math.min(1.2,k)+ee*28e-6)*(1-A*.25):0,T,.09),m.frequency.setTargetAtTime(44+ee*.054+1.2*Math.sin(T*14),T,.04),C.frequency.setTargetAtTime((240+ee*.28)*K,T,.07);const ce=Math.min(1,x+k*.68);b.gain.setTargetAtTime((.055+ce*.25)*(1-A*.58),T,.18),v.frequency.setTargetAtTime(230+ce*1850*(1-A*.52),T,.22);for(const{osc:fe,freq:G}of g)fe.frequency.setTargetAtTime(G*(1+.19*ce),T,.13);z=_,E=T}function X(T,_){const x=e.currentTime,w=e.createStereoPanner();w.pan.value=Math.max(-.85,Math.min(.85,T)),w.connect(u);const k=e.createOscillator(),A=e.createGain();k.type="sine",k.frequency.setValueAtTime(58,x),k.frequency.exponentialRampToValueAtTime(21,x+.42),A.gain.setValueAtTime(1e-4,x),A.gain.exponentialRampToValueAtTime(.62*_,x+.012),A.gain.exponentialRampToValueAtTime(1e-4,x+.95),k.connect(A).connect(w),k.start(x),k.stop(x+.98);const W=e.createBufferSource();W.buffer=f;const ee=e.createBiquadFilter();ee.type="lowpass",ee.frequency.setValueAtTime(520,x),ee.frequency.exponentialRampToValueAtTime(92,x+.65);const $=e.createGain();$.gain.setValueAtTime(.001,x),$.gain.exponentialRampToValueAtTime(.42*_,x+.008),$.gain.exponentialRampToValueAtTime(1e-4,x+.78),W.connect(ee).connect($).connect(w),W.start(x,Math.random(),.85);const se=e.createBufferSource();se.buffer=f;const K=e.createBiquadFilter();K.type="bandpass",K.frequency.setValueAtTime(2400,x+.04),K.frequency.exponentialRampToValueAtTime(860,x+.72),K.Q.value=1.6;const ce=e.createGain();ce.gain.setValueAtTime(1e-4,x+.03),ce.gain.exponentialRampToValueAtTime(.11*_,x+.09),ce.gain.exponentialRampToValueAtTime(1e-4,x+.75),se.connect(K).connect(ce).connect(w),se.start(x+.03,Math.random(),.8)}const O=T=>{const _=T.detail;X(_?.pan??0,_?.weight??1)};window.addEventListener("apex:stone-impact",O);function L(T,_){const x=e.currentTime,w=e.createStereoPanner();if(w.pan.value=Math.max(-.85,Math.min(.85,_)),w.connect(u),T==="car-wheel"){const k=e.createOscillator(),A=e.createGain();k.type="triangle",k.frequency.setValueAtTime(210,x),k.frequency.exponentialRampToValueAtTime(76,x+.14),A.gain.setValueAtTime(1e-4,x),A.gain.exponentialRampToValueAtTime(.11,x+.008),A.gain.exponentialRampToValueAtTime(1e-4,x+.18),k.connect(A).connect(w),k.start(x),k.stop(x+.2);const W=e.createBufferSource();W.buffer=f;const ee=e.createBiquadFilter();ee.type="bandpass",ee.frequency.setValueAtTime(1600,x),ee.frequency.exponentialRampToValueAtTime(620,x+.36),ee.Q.value=1.8;const $=e.createGain();$.gain.setValueAtTime(1e-4,x),$.gain.exponentialRampToValueAtTime(.065,x+.025),$.gain.exponentialRampToValueAtTime(1e-4,x+.4),W.connect(ee).connect($).connect(w),W.start(x,Math.random(),.44)}else if(T==="car-hood"){const k=e.createBufferSource();k.buffer=f;const A=e.createBiquadFilter();A.type="bandpass",A.frequency.setValueAtTime(680,x),A.frequency.exponentialRampToValueAtTime(1450,x+.32),A.Q.value=2.2;const W=e.createGain();W.gain.setValueAtTime(1e-4,x),W.gain.exponentialRampToValueAtTime(.07,x+.03),W.gain.exponentialRampToValueAtTime(1e-4,x+.36),k.connect(A).connect(W).connect(w),k.start(x,Math.random(),.4)}else if(T==="car-door"){const k=e.createOscillator(),A=e.createGain();k.type="sine",k.frequency.setValueAtTime(340,x),k.frequency.exponentialRampToValueAtTime(105,x+.09),A.gain.setValueAtTime(1e-4,x),A.gain.exponentialRampToValueAtTime(.11,x+.005),A.gain.exponentialRampToValueAtTime(1e-4,x+.12),k.connect(A).connect(w),k.start(x),k.stop(x+.14);const W=e.createOscillator(),ee=e.createGain();W.type="sine",W.frequency.setValueAtTime(740,x+.03),W.frequency.exponentialRampToValueAtTime(520,x+.28),ee.gain.setValueAtTime(1e-4,x+.03),ee.gain.exponentialRampToValueAtTime(.022,x+.05),ee.gain.exponentialRampToValueAtTime(1e-4,x+.32),W.connect(ee).connect(w),W.start(x+.03),W.stop(x+.34)}else if(T==="car-drs"||T==="car-enter"){const k=e.createOscillator(),A=e.createGain();k.type="sine",k.frequency.setValueAtTime(145,x),k.frequency.exponentialRampToValueAtTime(310,x+.36),A.gain.setValueAtTime(1e-4,x),A.gain.exponentialRampToValueAtTime(T==="car-drs"?.075:.048,x+.04),A.gain.exponentialRampToValueAtTime(1e-4,x+.42),k.connect(A).connect(w),k.start(x),k.stop(x+.45)}else if(T==="car-optics"){const k=e.createOscillator(),A=e.createGain();k.type="triangle",k.frequency.setValueAtTime(1480,x),k.frequency.exponentialRampToValueAtTime(980,x+.28),A.gain.setValueAtTime(1e-4,x),A.gain.exponentialRampToValueAtTime(.028,x+.015),A.gain.exponentialRampToValueAtTime(1e-4,x+.32),k.connect(A).connect(w),k.start(x),k.stop(x+.34)}else if(T==="car-settle"){const k=e.createOscillator(),A=e.createGain();k.type="sine",k.frequency.setValueAtTime(92,x),k.frequency.exponentialRampToValueAtTime(48,x+.14),A.gain.setValueAtTime(1e-4,x),A.gain.exponentialRampToValueAtTime(.075,x+.01),A.gain.exponentialRampToValueAtTime(1e-4,x+.18),k.connect(A).connect(w),k.start(x),k.stop(x+.2)}else if(T==="stone-crack"){const k=e.createBufferSource();k.buffer=f;const A=e.createBiquadFilter();A.type="bandpass",A.frequency.setValueAtTime(420,x),A.frequency.exponentialRampToValueAtTime(220,x+.34),A.Q.value=1.4;const W=e.createGain();W.gain.setValueAtTime(1e-4,x),W.gain.exponentialRampToValueAtTime(.11,x+.03),W.gain.exponentialRampToValueAtTime(1e-4,x+.38),k.connect(A).connect(W).connect(w),k.start(x,Math.random(),.42);const ee=e.createOscillator(),$=e.createGain();ee.type="sine",ee.frequency.setValueAtTime(1760,x),ee.frequency.exponentialRampToValueAtTime(1180,x+.36),$.gain.setValueAtTime(1e-4,x),$.gain.exponentialRampToValueAtTime(.026,x+.025),$.gain.exponentialRampToValueAtTime(1e-4,x+.42),ee.connect($).connect(w),ee.start(x),ee.stop(x+.44)}else{const k=e.createOscillator(),A=e.createGain();k.type="sine",k.frequency.setValueAtTime(74,x),k.frequency.exponentialRampToValueAtTime(42,x+.18),A.gain.setValueAtTime(1e-4,x),A.gain.exponentialRampToValueAtTime(.1,x+.012),A.gain.exponentialRampToValueAtTime(1e-4,x+.22),k.connect(A).connect(w),k.start(x),k.stop(x+.24)}}const B=T=>{const _=T.detail;_?.kind&&L(_.kind,_.pan??0)};window.addEventListener("apex:hover-fx",B);function U(T){const _=e.currentTime,x=e.createStereoPanner();x.pan.setValueAtTime(T*.42,_),x.pan.linearRampToValueAtTime(-T*.32,_+.72),x.connect(u);const w=e.createOscillator(),k=e.createGain();w.type="sine",w.frequency.setValueAtTime(118,_),w.frequency.exponentialRampToValueAtTime(46,_+.34),k.gain.setValueAtTime(1e-4,_),k.gain.exponentialRampToValueAtTime(.18,_+.02),k.gain.exponentialRampToValueAtTime(1e-4,_+.42),w.connect(k).connect(x),w.start(_),w.stop(_+.45);const A=e.createBufferSource();A.buffer=f;const W=e.createBiquadFilter();W.type="bandpass",W.frequency.setValueAtTime(3200,_),W.frequency.exponentialRampToValueAtTime(560,_+.68),W.Q.value=1.15;const ee=e.createGain();ee.gain.setValueAtTime(1e-4,_),ee.gain.exponentialRampToValueAtTime(.16,_+.035),ee.gain.exponentialRampToValueAtTime(1e-4,_+.74),A.connect(W).connect(ee).connect(x),A.start(_,Math.random(),.78);const $=e.createOscillator(),se=e.createGain();$.type="sine",$.frequency.setValueAtTime(1240,_+.05),$.frequency.exponentialRampToValueAtTime(1860,_+.48),se.gain.setValueAtTime(1e-4,_+.05),se.gain.exponentialRampToValueAtTime(.028,_+.12),se.gain.exponentialRampToValueAtTime(1e-4,_+.56),$.connect(se).connect(x),$.start(_+.05),$.stop(_+.6)}const q=T=>{const _=T.detail;U(_?.direction??1)};window.addEventListener("apex:paint-splash",q),h(-.22,!0,!1),N();const J=()=>{document.hidden?e.suspend():e.resume()};return document.addEventListener("visibilitychange",J),e.resume(),()=>{cancelAnimationFrame(Z),window.removeEventListener("apex:stone-impact",O),window.removeEventListener("apex:hover-fx",B),window.removeEventListener("apex:paint-splash",q),document.removeEventListener("visibilitychange",J),t.gain.cancelScheduledValues(e.currentTime),t.gain.setTargetAtTime(0,e.currentTime,.018),window.setTimeout(()=>void e.close(),130)}}function Hc(){const e=p.useRef(null),t=p.useRef(!1),[o,a]=p.useState(!1);function r(){!window.AudioContext||e.current||t.current||(e.current=Bc(),a(!0))}return p.useEffect(()=>(window.addEventListener("apex:start",r),()=>{window.removeEventListener("apex:start",r),e.current?.(),e.current=null}),[]),window.AudioContext?c.jsxs("button",{className:"sound-switch","aria-label":"Studio sound",title:o?"Mute":"Enable sound","aria-pressed":o,onClick:()=>{t.current=!!e.current,e.current?(e.current(),e.current=null,a(!1)):r()},children:[c.jsx("svg",{viewBox:"0 0 24 20",width:"22",height:"18","aria-hidden":"true",children:[6,12,18,10,5].map((n,u)=>c.jsx("rect",{x:1+u*5,y:10-n/2,width:"1.5",height:n,style:{animationDelay:"-"+u*.17+"s"}},u))}),c.jsx("span",{children:o?"SOUND ON":"SOUND OFF"})]}):null}const va={name:"APEX AUTOMOTIVE",tagline:"BESPOKE PERFORMANCE ATELIER",location:"ZURICH · STUTTGART · MONACO"},xn=[{id:"hero",index:"01",label:"Studio",stage:1,active:!0,description:"Dark architectural gallery centerpiece."},{id:"reveal",index:"02",label:"Midnight Run",stage:2,description:"Studio deconstruction onto the midnight circuit."},{id:"engineering",index:"03",label:"Cockpit",stage:3,description:"Continuous fly-through inside the moving 911 GT3 RS cabin."},{id:"configurator",index:"04",label:"Studio Loop",stage:4,description:"Reverse architectural reassembly back into the gallery."}];function Wc({experienceMode:e,onConfigure:t,onEnterHero:o,onStartReveal:a,onStartEngineering:r,onBook:n}){const[u,f]=p.useState(!1),[l,v]=p.useState("hero");p.useEffect(()=>pr(m=>{const y=m<.05||m>=.99?"hero":m<.635?"reveal":m<.9?"engineering":"configurator";v(I=>I===y?I:y)}),[]),p.useEffect(()=>{const m=y=>{y.key==="Escape"&&f(!1)};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[]),p.useEffect(()=>{if(!u)return;const m=document.documentElement.style.overflow;return document.documentElement.style.overflow="hidden",()=>{document.documentElement.style.overflow=m}},[u]);const b=m=>l===m.id,g=m=>{if(f(!1),m.id==="hero"){o();return}if(m.id==="reveal"){a();return}if(m.id==="engineering"){r();return}if(m.id==="collection")return En();if(m.id==="configurator")return t()},h=()=>{f(!1),n()};return c.jsxs(c.Fragment,{children:[c.jsx("header",{className:"site-header","data-mode":e,children:c.jsxs("div",{className:"site-header__inner",children:[c.jsxs("a",{href:"#hero",className:"brand-link","aria-label":`${va.name} — Home`,onClick:m=>{m.preventDefault(),f(!1),o()},children:[c.jsx(Un,{}),c.jsxs("span",{className:"brand-wordmark",children:[c.jsx("span",{className:"brand-wordmark__primary",children:"APEX"}),c.jsx("span",{className:"brand-wordmark__sub",children:va.tagline})]})]}),c.jsx("nav",{className:"site-nav","aria-label":"Primary Navigation",children:c.jsx("ul",{className:"nav-list",children:xn.map(m=>{const y=b(m);return c.jsx("li",{children:c.jsxs("button",{type:"button",className:`nav-item__btn${y?" nav-item__btn--active":""}`,"aria-current":y?"page":void 0,onClick:()=>g(m),children:[c.jsx("span",{className:"nav-item__index",children:m.index}),c.jsx("span",{children:m.label})]})},m.id)})})}),c.jsxs("div",{className:"header-actions",children:[c.jsx(Hc,{}),c.jsxs("button",{type:"button",className:"header-cta",onClick:h,children:[c.jsx("span",{children:"Book a viewing"}),c.jsx("span",{className:"header-cta__arrow","aria-hidden":"true",children:"↗"})]}),c.jsx("button",{type:"button",className:"menu-toggle","aria-label":u?"Close navigation menu":"Open navigation menu","aria-expanded":u,onClick:()=>f(m=>!m),children:c.jsxs("span",{className:"menu-toggle__bars","aria-hidden":"true",children:[c.jsx("span",{}),c.jsx("span",{}),c.jsx("span",{})]})})]})]})}),u&&c.jsxs("div",{className:"mobile-drawer",role:"dialog","aria-modal":"true","aria-label":"Site navigation",children:[c.jsx("ul",{className:"mobile-drawer__list",children:xn.map(m=>{const y=b(m);return c.jsx("li",{children:c.jsxs("button",{type:"button",className:`mobile-drawer__btn${y?" mobile-drawer__btn--active":""}`,onClick:()=>g(m),children:[c.jsx("span",{className:"mobile-drawer__index",children:m.index}),c.jsx("span",{children:m.label})]})},m.id)})}),c.jsxs("div",{className:"mobile-drawer__footer",children:[c.jsx("button",{type:"button",className:"btn-primary",onClick:h,children:c.jsx("span",{children:"BOOK A VIEWING"})}),c.jsx("span",{className:"t-eyebrow",children:va.location})]})]})]})}function jc(){const[e,t]=p.useState(null),[o,a]=p.useState(()=>{const v=Ta();return{...An,paint:v?.paintIndex??2}}),r=ks(),n=p.useCallback(()=>{Bo(0)},[]),u=p.useCallback(()=>{Bo(.23)},[]),f=p.useCallback(()=>{Bo(.708)},[]),l=p.useCallback(()=>{Bo(.945)},[]);return c.jsxs(c.Fragment,{children:[c.jsx(Wc,{onConfigure:l,experienceMode:r,onEnterHero:n,onStartReveal:u,onStartEngineering:f,onBook:()=>t("viewing")}),c.jsx("main",{children:c.jsx(Dc,{experienceMode:r,onStartReveal:u,onExitToHero:n,onBookViewing:()=>t("viewing"),finish:o,setFinish:a,hidden:!!e})}),e&&c.jsx(Oc,{initial:e,finish:o,close:()=>t(null)})]})}vs();cs.createRoot(document.getElementById("root")).render(c.jsx(jc,{}));
