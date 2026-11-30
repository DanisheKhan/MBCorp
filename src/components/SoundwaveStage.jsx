import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { SOUNDWAVE_PRESETS } from '../data/siteData';

gsap.registerPlugin(ScrollTrigger);

export default function SoundwaveStage({ activeTrack }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [activePresetId, setActivePresetId] = useState('club');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const preset =
    SOUNDWAVE_PRESETS.find((p) => p.id === activePresetId) || SOUNDWAVE_PRESETS[0];

  const configRef = useRef({
    speed: preset.speed,
    amplitude: preset.amplitude,
    primary: new THREE.Color(preset.primaryHex),
    secondary: new THREE.Color(preset.secondaryHex),
    tertiary: new THREE.Color(preset.tertiaryHex),
    pointerX: 0,
    pointerY: 0,
    shockwave: 0,
    beatBoost: 0,
    scrollTilt: 0,
  });

  const audioCtxRef = useRef(null);
  const beatIntervalRef = useRef(null);

  useEffect(() => {
    configRef.current.speed = preset.speed;
    configRef.current.amplitude = activeTrack
      ? preset.amplitude * 1.2
      : preset.amplitude;
    configRef.current.primary.set(preset.primaryHex);
    configRef.current.secondary.set(preset.secondaryHex);
    configRef.current.tertiary.set(preset.tertiaryHex);
  }, [preset, activeTrack]);

  // Optional Web Audio synthesized kick/bass pulse
  useEffect(() => {
    if (!audioEnabled) {
      if (beatIntervalRef.current) {
        clearInterval(beatIntervalRef.current);
        beatIntervalRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
        audioCtxRef.current.suspend().catch(() => {});
      }
      return;
    }

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContextClass();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    let step = 0;
    const triggerBeat = () => {
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.21);

      if (step % 2 === 1) {
        const subOsc = ctx.createOscillator();
        const subGain = ctx.createGain();
        subOsc.type = 'triangle';
        const noteMul = step % 4 === 3 ? 1.5 : 1.25;
        subOsc.frequency.setValueAtTime(preset.baseFreq * noteMul, now);
        subGain.gain.setValueAtTime(0.08, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        subOsc.connect(subGain);
        subGain.connect(ctx.destination);
        subOsc.start(now);
        subOsc.stop(now + 0.19);
      }

      configRef.current.beatBoost = 1;
      step += 1;
    };

    const intervalMs = Math.round((60 / preset.bpm) * 1000);
    triggerBeat();
    beatIntervalRef.current = setInterval(triggerBeat, intervalMs);

    return () => {
      if (beatIntervalRef.current) {
        clearInterval(beatIntervalRef.current);
        beatIntervalRef.current = null;
      }
    };
  }, [audioEnabled, preset.bpm, preset.baseFreq]);

  useEffect(() => {
    return () => {
      if (beatIntervalRef.current) {
        clearInterval(beatIntervalRef.current);
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Three.js WebGL Particle Field + Orbital Rings + GSAP ScrollTrigger
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglError(true));
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 16 / 9, 0.1, 100);
    camera.position.set(0, 4.8, 12.5);
    camera.lookAt(0, 0, 0);

    const gridCols = 54;
    const gridRows = 54;
    const count = gridCols * gridRows;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const baseCoords = new Float32Array(count * 2);

    const spacing = 0.34;
    let ptr = 0;
    for (let ix = 0; ix < gridCols; ix += 1) {
      for (let iz = 0; iz < gridRows; iz += 1) {
        const x = (ix - gridCols / 2) * spacing;
        const z = (iz - gridRows / 2) * spacing;
        positions[ptr * 3] = x;
        positions[ptr * 3 + 1] = 0;
        positions[ptr * 3 + 2] = z;
        baseCoords[ptr * 2] = x;
        baseCoords[ptr * 2 + 1] = z;

        colors[ptr * 3] = 1;
        colors[ptr * 3 + 1] = 0.2;
        colors[ptr * 3 + 2] = 0.6;
        ptr += 1;
      }
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const ringGeo1 = new THREE.TorusGeometry(4.6, 0.03, 12, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xff1e8a,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.4;
    scene.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(6.2, 0.025, 12, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 2.6;
    scene.add(ring2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const gsapCtx = gsap.context(() => {
      gsap.from('.soundwave-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          configRef.current.scrollTilt = (self.progress - 0.5) * 0.7;
        },
      });
    }, sectionRef);

    let rafId = 0;
    let time = 0;
    const tempColor = new THREE.Color();

    const renderFrame = () => {
      const cfg = configRef.current;
      const stepDelta = prefersReducedMotion ? 0 : 0.016 * cfg.speed;
      time += stepDelta;

      cfg.shockwave *= 0.93;
      cfg.beatBoost *= 0.88;

      const posAttr = particleGeo.attributes.position;
      const colAttr = particleGeo.attributes.color;
      const posArr = posAttr.array;
      const colArr = colAttr.array;

      const totalBoost = 1 + cfg.beatBoost * 0.55 + cfg.shockwave * 0.9;

      for (let i = 0; i < count; i += 1) {
        const x = baseCoords[i * 2];
        const z = baseCoords[i * 2 + 1];
        const dist = Math.sqrt(x * x + z * z);

        const waveA = Math.sin(x * 0.48 + time) * Math.cos(z * 0.42 + time * 0.7);
        const waveB = Math.sin(dist * 0.85 - time * 1.6) * 0.6;
        const pointerDist = Math.hypot(x - cfg.pointerX * 6, z - cfg.pointerY * 5);
        const pointerLift = Math.exp(-pointerDist * 0.35) * 1.4;
        const shock =
          cfg.shockwave > 0.01
            ? Math.sin(dist * 1.4 - (1 - cfg.shockwave) * 12) * cfg.shockwave * 1.6
            : 0;

        const y = (waveA + waveB) * cfg.amplitude * totalBoost + pointerLift + shock;
        posArr[i * 3 + 1] = y;

        const blend = THREE.MathUtils.clamp((y + 1.8) / 3.8, 0, 1);
        if (blend < 0.5) {
          tempColor.lerpColors(cfg.tertiary, cfg.secondary, blend * 2);
        } else {
          tempColor.lerpColors(cfg.secondary, cfg.primary, (blend - 0.5) * 2);
        }
        colArr[i * 3] = tempColor.r;
        colArr[i * 3 + 1] = tempColor.g;
        colArr[i * 3 + 2] = tempColor.b;
      }

      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      particles.rotation.y =
        time * 0.08 + cfg.pointerX * 0.25 + cfg.scrollTilt * 0.4;
      ring1.rotation.z = time * 0.35;
      ring1.scale.setScalar(1 + cfg.beatBoost * 0.06 + cfg.shockwave * 0.14);
      ringMat1.color.lerp(cfg.primary, 0.08);

      ring2.rotation.z = -time * 0.22;
      ring2.scale.setScalar(1 + cfg.beatBoost * 0.04);
      ringMat2.color.lerp(cfg.secondary, 0.08);

      camera.position.y = 4.6 - cfg.scrollTilt * 1.2 + cfg.pointerY * 0.6;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      gsapCtx.revert();
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      renderer.dispose();
    };
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    configRef.current.pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    configRef.current.pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleDropBeat = () => {
    configRef.current.shockwave = 1;
    configRef.current.beatBoost = 1;
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.65 },
      colors: [preset.primaryHex, preset.secondaryHex, preset.tertiaryHex, '#ffffff'],
      disableForReducedMotion: true,
    });
  };

  return (
    <section
      ref={sectionRef}
      className="mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-6 lg:px-8"
    >
      <div className="soundwave-reveal mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-3">
            <h2 className="font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
              SOUNDWAVE
            </h2>
            <span className="font-serif-accent text-4xl text-[#ff3b9a] sm:text-5xl">
              reactive
            </span>
          </div>
          <p className="mt-2 max-w-xl text-sm text-white/60 sm:text-base">
            Interactive 3D WebGL frequency arena. Move your cursor to warp the
            wave, drop a beat shockwave, or sync with the synthesized BPM pulse.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAudioEnabled((prev) => !prev)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider uppercase transition ${
              audioEnabled
                ? 'border-[#bef264] bg-[#bef264]/15 text-[#bef264] shadow-[0_0_20px_rgba(190,242,100,0.3)]'
                : 'border-white/15 bg-white/[0.04] text-white/75 hover:border-white/35 hover:text-white'
            }`}
          >
            {audioEnabled ? '🔊 Beat Synth: Live' : '🔈 Beat Synth: Off'}
          </button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleDropBeat}
            className="cursor-pointer rounded-full bg-gradient-to-r from-[#ff1e8a] via-[#d946ef] to-[#7c3aed] px-4 py-1.5 text-xs font-extrabold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(255,30,138,0.45)]"
          >
            Drop the Beat ⚡
          </motion.button>
        </div>
      </div>

      {/* Three.js Canvas Arena */}
      <div
        onMouseMove={handlePointerMove}
        onMouseLeave={() => {
          configRef.current.pointerX = 0;
          configRef.current.pointerY = 0;
        }}
        className="soundwave-reveal relative h-[360px] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#080612]/90 shadow-[0_24px_70px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-[420px]"
      >
        {!webglError ? (
          <canvas ref={canvasRef} className="block h-full w-full" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-white/60">
            3D Soundwave stage active
          </div>
        )}

        {/* Top HUD overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
          <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1 backdrop-blur-md">
            <span
              className="h-2 w-2 animate-ping rounded-full"
              style={{ backgroundColor: preset.primaryHex }}
            />
            <span className="text-[11px] font-bold tracking-[0.18em] text-white/85 uppercase">
              {preset.bpm} BPM &middot; {activeTrack ? activeTrack.displayTitle : preset.label}
            </span>
          </div>
          <span className="hidden rounded-full border border-white/10 bg-black/45 px-3 py-1 text-[11px] text-white/55 backdrop-blur-md sm:inline-block">
            2,900+ WebGL Particles
          </span>
        </div>

        {/* Bottom Preset Selector Overlay */}
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-t from-[#06050a]/95 via-[#06050a]/60 to-transparent p-4 sm:p-6">
          <div className="flex flex-wrap gap-2">
            {SOUNDWAVE_PRESETS.map((item) => {
              const selected = item.id === activePresetId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePresetId(item.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    selected
                      ? 'bg-white text-[#09080f] shadow-[0_0_20px_rgba(255,255,255,0.35)]'
                      : 'border border-white/15 bg-black/50 text-white/75 backdrop-blur-md hover:border-white/35 hover:text-white'
                  }`}
                >
                  {item.label} &middot; {item.bpm}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-white/45">
            Move cursor across field to bend wave
          </span>
        </div>
      </div>
    </section>
  );
}
