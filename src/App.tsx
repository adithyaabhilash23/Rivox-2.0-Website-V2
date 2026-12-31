import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { ParticleTwinEngine } from './scene/ParticleTwinEngine';
import { solveEvacuationRoutes } from './scene/evacuationGraph';
import { OptionalExternalSceneSlot } from './components/kinetic/OptionalExternalSceneSlot';
import { TacticalCursor } from './components/kinetic/TacticalCursor';
import { BootPreloader } from './components/BootPreloader';
import { Navbar } from './components/Navbar';
import { ScrollProgressRail } from './components/ScrollProgressRail';
import { HeroAct } from './sections/HeroAct';
import { IngestionAct } from './sections/IngestionAct';
import { TwinSensorsAct } from './sections/TwinSensorsAct';
import { CascadeAIAct } from './sections/CascadeAIAct';
import { EvacuationAct } from './sections/EvacuationAct';
import { SearchComputeAct } from './sections/SearchComputeAct';
import { LaunchCTAAct } from './sections/LaunchCTAAct';
import { rivoxSynth } from './audio/rivoxSynth';
import {
  ACTS,
  type ComputeMode,
  type HazardToggleId,
  type ThreatPipelineType,
  type ThreatSimMode,
} from './types/rivox';

export default function App() {
  const [sceneReady, setSceneReady] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeActIndex, setActiveActIndex] = useState(0);

  const [threatSimMode, setThreatSimMode] = useState<ThreatSimMode>('normal');
  const [pipelineType, setPipelineType] = useState<ThreatPipelineType>('fire');
  const [activeHazards, setActiveHazards] = useState<HazardToggleId[]>(['FOOD_COURT']);
  const [computeMode, setComputeMode] = useState<ComputeMode>('distributed');
  const [scanTriggerCount, setScanTriggerCount] = useState(0);
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'complete'>('idle');

  const [audioEnabled, setAudioEnabled] = useState(false); // Strictly OFF by default
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [motionPaused, setMotionPaused] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const velocityRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.title = 'RIVOX 2.0 — Spatial Surveillance & Emergency Decision Support';
  }, []);

  useEffect(() => {

    const measureActiveAct = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      setScrollProgress(p);

      // Robust viewport-overlap detection handles tall sticky scrollytelling stages (Acts 01 & 04) cleanly
      const probeY = window.innerHeight * 0.45;
      let bestIdx = 0;
      let bestDist = Infinity;
      for (const act of ACTS) {
        const el = document.getElementById(act.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          bestIdx = act.index;
          bestDist = 0;
          break;
        }
        const edgeDist = Math.min(Math.abs(rect.top - probeY), Math.abs(rect.bottom - probeY));
        if (edgeDist < bestDist) {
          bestDist = edgeDist;
          bestIdx = act.index;
        }
      }
      setActiveActIndex(bestIdx);
    };

    if (reducedMotion || motionPaused) {
      lenisRef.current = null;
      measureActiveAct();
      window.addEventListener('scroll', measureActiveAct, { passive: true });
      window.addEventListener('resize', measureActiveAct, { passive: true });
      return () => {
        window.removeEventListener('scroll', measureActiveAct);
        window.removeEventListener('resize', measureActiveAct);
      };
    }

    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (instance) => {
      velocityRef.current = instance.velocity || 0;
      measureActiveAct();
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      velocityRef.current *= 0.92;
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    measureActiveAct();

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, motionPaused]);

  const handleSceneReady = useCallback(() => setSceneReady(true), []);
  const handleScanComplete = useCallback(() => setScanStatus('complete'), []);
  const handleShockwave = useCallback(() => rivoxSynth.playShockwave(), []);

  const handleToggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    rivoxSynth.setEnabled(next);
  };

  const handleInitiateScan = () => {
    setScanStatus('scanning');
    setScanTriggerCount((c) => c + 1);
    rivoxSynth.playShockwave();
    const target = document.getElementById('act-ingestion');
    if (target) {
      if (lenisRef.current && !reducedMotion && !motionPaused) {
        lenisRef.current.scrollTo(target, { duration: 1.25 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }
  };

  const handleRetriggerScan = () => {
    setScanStatus('scanning');
    setScanTriggerCount((c) => c + 1);
    rivoxSynth.playShockwave();
  };

  const handleThreatModeChange = (next: ThreatSimMode) => {
    setThreatSimMode(next);
    rivoxSynth.playTick(next === 'confirmed_threat' ? 420 : next === 'false_alarm' ? 580 : 720);
  };

  const handlePipelineTypeChange = (next: ThreatPipelineType) => {
    setPipelineType(next);
    rivoxSynth.playTick(next === 'violence' ? 680 : 540);
  };

  const handleComputeModeChange = (next: ComputeMode) => {
    setComputeMode(next);
    rivoxSynth.playTick(next === 'failover' ? 380 : next === 'distributed' ? 780 : 620);
  };

  const handleToggleHazard = (id: HazardToggleId) => {
    setActiveHazards((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      const sol = solveEvacuationRoutes(next);
      rivoxSynth.playRouteChime(sol.allExitsCompromised);
      return next;
    });
  };

  const handleResetHazards = () => {
    setActiveHazards([]);
    rivoxSynth.playRouteChime(false);
  };

  const motionDisabled = reducedMotion || motionPaused;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100svh] bg-[#05070c] text-[#f4f6fb]">
        <BootPreloader sceneReady={sceneReady} reducedMotion={reducedMotion} />

        <a href="#hero-heading" className="skip-link visually-hidden">
          Skip to main content
        </a>

        <div className="film-grain" aria-hidden="true" />
        <TacticalCursor enabled={!motionDisabled} />

        <OptionalExternalSceneSlot>
          <ParticleTwinEngine
            scrollProgress={scrollProgress}
            activeHazards={activeHazards}
            threatSimMode={threatSimMode}
            pipelineType={pipelineType}
            computeMode={computeMode}
            scanTriggerCount={scanTriggerCount}
            reducedMotion={reducedMotion}
            motionPaused={motionPaused}
            onReady={handleSceneReady}
            onScanComplete={handleScanComplete}
            onShockwave={handleShockwave}
          />
        </OptionalExternalSceneSlot>

        <Navbar
          activeActIndex={activeActIndex}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((p) => !p)}
          audioEnabled={audioEnabled}
          onToggleAudio={handleToggleAudio}
        />

        <ScrollProgressRail activeActIndex={activeActIndex} scrollProgress={scrollProgress} />

        <main className="relative z-10">
          <HeroAct
            onInitiateScan={handleInitiateScan}
            scanStatus={scanStatus}
          />

          <IngestionAct scanStatus={scanStatus} onRetriggerScan={handleRetriggerScan} />

          <TwinSensorsAct />

          <CascadeAIAct
            mode={threatSimMode}
            onModeChange={handleThreatModeChange}
            pipelineType={pipelineType}
            onPipelineTypeChange={handlePipelineTypeChange}
            reducedMotion={motionDisabled}
          />

          <EvacuationAct
            activeHazards={activeHazards}
            onToggleHazard={handleToggleHazard}
            onResetHazards={handleResetHazards}
          />

          <SearchComputeAct computeMode={computeMode} onComputeModeChange={handleComputeModeChange} />

          <LaunchCTAAct
            velocityRef={velocityRef}
            reducedMotion={motionDisabled}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
