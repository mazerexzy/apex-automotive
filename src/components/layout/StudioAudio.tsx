import { useEffect, useRef, useState } from 'react';
import type { HoverAudioEventKind } from '../../animations/hoverBus';
import { scrollDirector } from '../../animations/scrollDirector';
import { approach } from '../../animations/story';

// Prepare the two long noise buffers during loading. AudioContext creation
// and playback stay inside the user's gesture. Convolver rates must match.
function prepareBuffers(sampleRate: number) {
  function samples(seconds: number, channels: number, decay: number) {
    const buffer = new AudioBuffer({ numberOfChannels: channels, length: Math.ceil(seconds * sampleRate), sampleRate });
    for (let channel = 0; channel < channels; channel++) {
      const data = buffer.getChannelData(channel);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * (decay ? Math.pow(1 - i / data.length, decay) : 1);
      }
    }
    return buffer;
  }
  return { impulse: samples(1.9, 2, 3.2), noise: samples(2.6, 1, 0) };
}

let prepared: ReturnType<typeof prepareBuffers> | undefined;

function createScore() {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.gain.setTargetAtTime(.52,ctx.currentTime,.35);
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -15;
  limiter.ratio.value = 5;
  master.connect(limiter).connect(ctx.destination);

  // Early reflections of the chamber, followed by a short, diffuse stereo tail.
  if (prepared?.impulse.sampleRate !== ctx.sampleRate) prepared = prepareBuffers(ctx.sampleRate);
  const room = ctx.createConvolver();
  room.buffer = prepared.impulse;
  const wet = ctx.createGain();
  wet.gain.value = .32;
  room.connect(wet).connect(master);
  const send = ctx.createGain();
  send.connect(master);
  send.connect(room);
  const noise = prepared.noise;
  const vent = ctx.createBufferSource();
  vent.buffer = noise;
  vent.loop = true;
  const air = ctx.createBiquadFilter();
  air.type='bandpass';
  air.frequency.value=280;
  const wind=ctx.createGain();
  wind.gain.value=.065;
  vent.connect(air).connect(wind).connect(send);
  vent.start();

  const hum = [36.7,55,73.6,110.4,146.8].map((freq,i)=>{
    const osc=ctx.createOscillator();
    osc.frequency.value=freq;
    const gain=ctx.createGain();
    gain.gain.value=[.12,.074,.045,.022,.012][i];
    osc.connect(gain).connect(send);
    osc.start();
    return {osc,freq};
  });

  function strike(pan:number, heavy:boolean, backwards:boolean){
    const t = ctx.currentTime;
    const panner=ctx.createStereoPanner();
    panner.pan.value=pan;
    panner.connect(send);
    const hiss=ctx.createBufferSource();
    hiss.buffer=noise;
    const filter=ctx.createBiquadFilter();
    filter.type='bandpass';
    filter.frequency.setValueAtTime(backwards?180:2700,t);
    filter.frequency.exponentialRampToValueAtTime(backwards?1800:220,t+.24);
    const level=ctx.createGain();
    level.gain.setValueAtTime(.001,t);
    level.gain.exponentialRampToValueAtTime(.19,t+.012);
    level.gain.exponentialRampToValueAtTime(.0001,t+.42);
    hiss.connect(filter).connect(level).connect(panner);
    hiss.start(t,Math.random(),.45);
    const hit = (pitch:number,end:number,amp:number,release:number,delay:number)=>{
      const ring=ctx.createOscillator();
      const env=ctx.createGain();
      const when=t+delay;
      ring.frequency.setValueAtTime(pitch,when);
      ring.frequency.exponentialRampToValueAtTime(end,when+release*.4);
      env.gain.setValueAtTime(.0001,when);
      env.gain.exponentialRampToValueAtTime(amp,when+.006);
      env.gain.exponentialRampToValueAtTime(.0001,when+release);
      ring.connect(env).connect(panner);
      ring.start(when);ring.stop(when+release);
    };
    hit(heavy?124:248,heavy?34:81,heavy?.48:.19,heavy?.84:.25,.02);
    hit(871,786,.043,.24,.028);
    hit(1560,1340,.028,.14,.065);
    hit(233,177,.09,.28,.091);
  }

  // Six firing pulses per two crank revolutions, plus a filtered exhaust bed.
  const engine = ctx.createOscillator();
  const real=new Float32Array(17),imag=new Float32Array(17);
  for(let i=1;i<17;i++) imag[i]=1/Math.pow(i,.72);
  engine.setPeriodicWave(ctx.createPeriodicWave(real,imag));
  const exhaust=ctx.createBiquadFilter();
  exhaust.frequency.value=390;
  const motor=ctx.createGain();
  motor.gain.value=0;
  engine.connect(exhaust).connect(motor).connect(send);
  engine.start();
  let fired=-100;
  let previous=approach.current;
  let last=ctx.currentTime;
  let frame=0;
  let lastImpact=-1;
  const cues=[.052,.119,.184,.252,.32,.52,.58,.639,.69,.754,.84,.871];
  function tick(){
    frame=requestAnimationFrame(tick);
    const now=ctx.currentTime;
    if (now-last < .02) return;
    const p=approach.current;
    const speed=Math.min(1,Math.abs(p-previous)/Math.max(.02,now-last)*7);
    for (const [i,cue] of cues.entries()){
      if ((previous<cue)===(p<cue) || Math.abs(previous-p)>.24) continue;
      if (now-lastImpact>.08) {
        strike(Math.sin(i*2.3)*.68,i===0||i===4||i===10,p<previous);
        lastImpact=now;
      }
      if(i===11 && p>previous) fired=now;
    }
    const rev = (now-fired)*2.6;
    const trackSpd = scrollDirector.trackSpeed;
    const cabin = scrollDirector.cabinFocus;
    const scrollRev = trackSpd * (2200 + scrollDirector.speed * 4200 + scrollDirector.scrollEngineGlow * 1800);
    const rpm = Math.max(rev>0 && p>.84 && p<.90 ? 3900*rev*Math.exp(1-rev):0, scrollRev);
    const uiOpen = !!document.querySelector('dialog[open], .mobile-drawer');
    const running = trackSpd > 0.05 && !uiOpen;
    // Slightly warmer, acoustically insulated cabin exhaust resonance inside the cockpit!
    const cabinFilterMul = 1 - cabin * 0.42;
    motor.gain.setTargetAtTime(running ? (0.14 * Math.min(1.2, trackSpd) + rpm * 0.000028) * (1 - cabin * 0.25) : 0, now, .09);
    engine.frequency.setTargetAtTime(44 + rpm * .054 + 1.2 * Math.sin(now * 14), now, .04);
    exhaust.frequency.setTargetAtTime((240 + rpm * .28) * cabinFilterMul, now, .07);
    const windLevel = Math.min(1, speed + trackSpd * 0.68);
    wind.gain.setTargetAtTime((.055 + windLevel * .25) * (1 - cabin * 0.58), now, .18);
    air.frequency.setTargetAtTime(230 + windLevel * 1850 * (1 - cabin * 0.52), now, .22);
    for(const {osc,freq} of hum) osc.frequency.setTargetAtTime(freq*(1+.19*windLevel),now,.13);
    previous=p;
    last=now;
  }
  function stoneImpact(pan: number, weight: number) {
    const t = ctx.currentTime;
    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-0.85, Math.min(0.85, pan));
    panner.connect(send);

    // 1. Deep chest-thumping sub-bass seismic concrete slam (58Hz -> 21Hz)
    const sub = ctx.createOscillator();
    const subEnv = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(58, t);
    sub.frequency.exponentialRampToValueAtTime(21, t + 0.42);
    subEnv.gain.setValueAtTime(0.0001, t);
    subEnv.gain.exponentialRampToValueAtTime(0.62 * weight, t + 0.012);
    subEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
    sub.connect(subEnv).connect(panner);
    sub.start(t);
    sub.stop(t + 0.98);

    // 2. Heavy low-pass stone-on-concrete crack & rumble
    const rumble = ctx.createBufferSource();
    rumble.buffer = noise;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(520, t);
    lp.frequency.exponentialRampToValueAtTime(92, t + 0.65);
    const rEnv = ctx.createGain();
    rEnv.gain.setValueAtTime(0.001, t);
    rEnv.gain.exponentialRampToValueAtTime(0.42 * weight, t + 0.008);
    rEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.78);
    rumble.connect(lp).connect(rEnv).connect(panner);
    rumble.start(t, Math.random(), 0.85);

    // 3. High-frequency gravel & stone shard scatter tail
    const gravel = ctx.createBufferSource();
    gravel.buffer = noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, t + 0.04);
    bp.frequency.exponentialRampToValueAtTime(860, t + 0.72);
    bp.Q.value = 1.6;
    const gEnv = ctx.createGain();
    gEnv.gain.setValueAtTime(0.0001, t + 0.03);
    gEnv.gain.exponentialRampToValueAtTime(0.11 * weight, t + 0.09);
    gEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
    gravel.connect(bp).connect(gEnv).connect(panner);
    gravel.start(t + 0.03, Math.random(), 0.8);
  }

  const onStoneImpact = (event: Event) => {
    const detail = (event as CustomEvent<{ pan?: number; weight?: number }>).detail;
    stoneImpact(detail?.pan ?? 0, detail?.weight ?? 1);
  };
  window.addEventListener('apex:stone-impact', onStoneImpact);

  function hoverFx(kind: HoverAudioEventKind, pan: number) {
    const t = ctx.currentTime;
    const panner = ctx.createStereoPanner();
    panner.pan.value = Math.max(-0.85, Math.min(0.85, pan));
    panner.connect(send);

    if (kind === 'car-wheel') {
      // Precision center-lock mechanical unseat click + subtle hot ceramic thermal hiss
      const lock = ctx.createOscillator();
      const lEnv = ctx.createGain();
      lock.type = 'triangle';
      lock.frequency.setValueAtTime(210, t);
      lock.frequency.exponentialRampToValueAtTime(76, t + 0.14);
      lEnv.gain.setValueAtTime(0.0001, t);
      lEnv.gain.exponentialRampToValueAtTime(0.11, t + 0.008);
      lEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      lock.connect(lEnv).connect(panner);
      lock.start(t);
      lock.stop(t + 0.20);

      const hiss = ctx.createBufferSource();
      hiss.buffer = noise;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600, t);
      bp.frequency.exponentialRampToValueAtTime(620, t + 0.36);
      bp.Q.value = 1.8;
      const hEnv = ctx.createGain();
      hEnv.gain.setValueAtTime(0.0001, t);
      hEnv.gain.exponentialRampToValueAtTime(0.065, t + 0.025);
      hEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.40);
      hiss.connect(bp).connect(hEnv).connect(panner);
      hiss.start(t, Math.random(), 0.44);
    } else if (kind === 'car-hood') {
      // Smooth damped carbon gas-strut unlatch & pneumatic glide
      const strut = ctx.createBufferSource();
      strut.buffer = noise;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(680, t);
      bp.frequency.exponentialRampToValueAtTime(1450, t + 0.32);
      bp.Q.value = 2.2;
      const sEnv = ctx.createGain();
      sEnv.gain.setValueAtTime(0.0001, t);
      sEnv.gain.exponentialRampToValueAtTime(0.07, t + 0.03);
      sEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      strut.connect(bp).connect(sEnv).connect(panner);
      strut.start(t, Math.random(), 0.4);
    } else if (kind === 'car-door') {
      // Signature German frameless-door precision micro-latch pop + cabin seal breath
      const click = ctx.createOscillator();
      const cEnv = ctx.createGain();
      click.type = 'sine';
      click.frequency.setValueAtTime(340, t);
      click.frequency.exponentialRampToValueAtTime(105, t + 0.09);
      cEnv.gain.setValueAtTime(0.0001, t);
      cEnv.gain.exponentialRampToValueAtTime(0.11, t + 0.005);
      cEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      click.connect(cEnv).connect(panner);
      click.start(t);
      click.stop(t + 0.14);

      const chime = ctx.createOscillator();
      const chEnv = ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(740, t + 0.03);
      chime.frequency.exponentialRampToValueAtTime(520, t + 0.28);
      chEnv.gain.setValueAtTime(0.0001, t + 0.03);
      chEnv.gain.exponentialRampToValueAtTime(0.022, t + 0.05);
      chEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
      chime.connect(chEnv).connect(panner);
      chime.start(t + 0.03);
      chime.stop(t + 0.34);
    } else if (kind === 'car-drs' || kind === 'car-enter') {
      // Whisper-sleek Porsche active DRS hydraulic actuator hum + precision optical chime
      const servo = ctx.createOscillator();
      const sEnv = ctx.createGain();
      servo.type = 'sine';
      servo.frequency.setValueAtTime(145, t);
      servo.frequency.exponentialRampToValueAtTime(310, t + 0.36);
      sEnv.gain.setValueAtTime(0.0001, t);
      sEnv.gain.exponentialRampToValueAtTime(kind === 'car-drs' ? 0.075 : 0.048, t + 0.04);
      sEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      servo.connect(sEnv).connect(panner);
      servo.start(t);
      servo.stop(t + 0.45);
    } else if (kind === 'car-optics') {
      // Crisp high-voltage PDLS+ Matrix LED optical startup chime
      const glint = ctx.createOscillator();
      const gEnv = ctx.createGain();
      glint.type = 'triangle';
      glint.frequency.setValueAtTime(1480, t);
      glint.frequency.exponentialRampToValueAtTime(980, t + 0.28);
      gEnv.gain.setValueAtTime(0.0001, t);
      gEnv.gain.exponentialRampToValueAtTime(0.028, t + 0.015);
      gEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
      glint.connect(gEnv).connect(panner);
      glint.start(t);
      glint.stop(t + 0.34);
    } else if (kind === 'car-settle') {
      // Soft damped German precision lock-flush settle
      const thud = ctx.createOscillator();
      const tEnv = ctx.createGain();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(92, t);
      thud.frequency.exponentialRampToValueAtTime(48, t + 0.14);
      tEnv.gain.setValueAtTime(0.0001, t);
      tEnv.gain.exponentialRampToValueAtTime(0.075, t + 0.01);
      tEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      thud.connect(tEnv).connect(panner);
      thud.start(t);
      thud.stop(t + 0.20);
    } else if (kind === 'stone-crack') {
      // Tactile low stone-brick scraping slide + ethereal crystalline crackle shimmer (matching aengel.io!)
      const scrape = ctx.createBufferSource();
      scrape.buffer = noise;
      const lp = ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.frequency.setValueAtTime(420, t);
      lp.frequency.exponentialRampToValueAtTime(220, t + 0.34);
      lp.Q.value = 1.4;
      const sEnv = ctx.createGain();
      sEnv.gain.setValueAtTime(0.0001, t);
      sEnv.gain.exponentialRampToValueAtTime(0.11, t + 0.03);
      sEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
      scrape.connect(lp).connect(sEnv).connect(panner);
      scrape.start(t, Math.random(), 0.42);

      // Crystalline ice-blue fissure shimmer overtone
      const chime = ctx.createOscillator();
      const cEnv = ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(1760, t);
      chime.frequency.exponentialRampToValueAtTime(1180, t + 0.36);
      cEnv.gain.setValueAtTime(0.0001, t);
      cEnv.gain.exponentialRampToValueAtTime(0.026, t + 0.025);
      cEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      chime.connect(cEnv).connect(panner);
      chime.start(t);
      chime.stop(t + 0.44);
    } else {
      // Subtle solid stone brick gliding flush back into masonry course
      const settle = ctx.createOscillator();
      const lEnv = ctx.createGain();
      settle.type = 'sine';
      settle.frequency.setValueAtTime(74, t);
      settle.frequency.exponentialRampToValueAtTime(42, t + 0.18);
      lEnv.gain.setValueAtTime(0.0001, t);
      lEnv.gain.exponentialRampToValueAtTime(0.10, t + 0.012);
      lEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      settle.connect(lEnv).connect(panner);
      settle.start(t);
      settle.stop(t + 0.24);
    }
  }

  const onHoverFx = (event: Event) => {
    const detail = (event as CustomEvent<{ kind?: HoverAudioEventKind; pan?: number }>).detail;
    if (detail?.kind) {
      hoverFx(detail.kind, detail.pan ?? 0);
    }
  };
  window.addEventListener('apex:hover-fx', onHoverFx);

  function paintSplashFx(direction: number) {
    const t = ctx.currentTime;
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(direction * 0.42, t);
    panner.pan.linearRampToValueAtTime(-direction * 0.32, t + 0.72);
    panner.connect(send);

    // 1. Tactile low fluid wave impulse (pressurized paint surge hitting front fender)
    const waveSub = ctx.createOscillator();
    const wEnv = ctx.createGain();
    waveSub.type = 'sine';
    waveSub.frequency.setValueAtTime(118, t);
    waveSub.frequency.exponentialRampToValueAtTime(46, t + 0.34);
    wEnv.gain.setValueAtTime(0.0001, t);
    wEnv.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
    wEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    waveSub.connect(wEnv).connect(panner);
    waveSub.start(t);
    waveSub.stop(t + 0.45);

    // 2. Silky sweeping aerosol liquid-spray splash across bodywork
    const spray = ctx.createBufferSource();
    spray.buffer = noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(3200, t);
    bp.frequency.exponentialRampToValueAtTime(560, t + 0.68);
    bp.Q.value = 1.15;
    const sEnv = ctx.createGain();
    sEnv.gain.setValueAtTime(0.0001, t);
    sEnv.gain.exponentialRampToValueAtTime(0.16, t + 0.035);
    sEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.74);
    spray.connect(bp).connect(sEnv).connect(panner);
    spray.start(t, Math.random(), 0.78);

    // 3. Clean crystalline clearcoat-cure harmonic shimmer
    const chime = ctx.createOscillator();
    const cEnv = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(1240, t + 0.05);
    chime.frequency.exponentialRampToValueAtTime(1860, t + 0.48);
    cEnv.gain.setValueAtTime(0.0001, t + 0.05);
    cEnv.gain.exponentialRampToValueAtTime(0.028, t + 0.12);
    cEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.56);
    chime.connect(cEnv).connect(panner);
    chime.start(t + 0.05);
    chime.stop(t + 0.60);
  }

  const onPaintSplash = (event: Event) => {
    const detail = (event as CustomEvent<{ direction?: number }>).detail;
    paintSplashFx(detail?.direction ?? 1);
  };
  window.addEventListener('apex:paint-splash', onPaintSplash);

  strike(-.22,true,false);
  tick();
  const visibility=()=>{ if(document.hidden)void ctx.suspend(); else void ctx.resume(); };
  document.addEventListener('visibilitychange',visibility);
  void ctx.resume();
  return ()=>{
    cancelAnimationFrame(frame);
    window.removeEventListener('apex:stone-impact', onStoneImpact);
    window.removeEventListener('apex:hover-fx', onHoverFx);
    window.removeEventListener('apex:paint-splash', onPaintSplash);
    document.removeEventListener('visibilitychange',visibility);
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0,ctx.currentTime,.018);
    window.setTimeout(()=>void ctx.close(),130);
  };
}

export function StudioAudio() {
  const stop=useRef<(() => void) | null>(null);
  const muted=useRef(false);
  const [enabled,setEnabled]=useState(false);
  function start(){
    if (!window.AudioContext || stop.current || muted.current) return;
    stop.current=createScore();
    setEnabled(true);
  }
  useEffect(()=>{
    if (window.AudioContext && window.AudioBuffer) prepared ??= prepareBuffers(48000);
    window.addEventListener('apex:start',start);
    return ()=>{window.removeEventListener('apex:start',start);stop.current?.();stop.current=null;};
  },[]);
  if (!window.AudioContext) return null;
  return <button className="sound-switch" aria-label="Studio sound" title={enabled ? 'Mute' : 'Enable sound'}
    aria-pressed={enabled} onClick={()=>{
      muted.current=!!stop.current;
      if(stop.current){stop.current();stop.current=null;setEnabled(false)}
      else start();
    }}>
    <svg viewBox="0 0 24 20" width="22" height="18" aria-hidden="true">
      {[6,12,18,10,5].map((height,i)=><rect key={i} x={1+i*5} y={10-height/2}
        width="1.5" height={height} style={{animationDelay:'-'+i*.17+'s'}}/>)}
    </svg>
    <span>{enabled ? 'SOUND ON' : 'SOUND OFF'}</span>
  </button>;
}
