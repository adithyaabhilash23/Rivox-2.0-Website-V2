import type { MutableRefObject } from 'react';
import { ArrowRight } from 'lucide-react';
import { SplitTextReveal } from '../components/kinetic/SplitTextReveal';
import { DecryptedText } from '../components/kinetic/DecryptedText';
import { MagneticButton } from '../components/kinetic/MagneticButton';
import { VelocityMarquee } from '../components/kinetic/VelocityMarquee';
import { STUDIO_URL } from '../config/studio';

interface LaunchCTAActProps {
  velocityRef: MutableRefObject<number>;
  reducedMotion: boolean;
}

const MARQUEE_SPECS = [
  '720P @ 15 FPS MEDIAMTX',
  'SINGLE FP16 CUDA WORKER',
  '3.3–4.2 GB VRAM CEILING',
  'DIJKSTRA DETERMINISTIC ROUTING',
  '10S AUTO-FAILOVER',
  'CANONICAL BUILDING JSON',
  'FIRE & VIOLENCE SCOPE',
];

export function LaunchCTAAct({
  velocityRef,
  reducedMotion,
}: LaunchCTAActProps) {
  return (
    <section
      id="act-launch"
      tabIndex={-1}
      className="relative min-h-[96svh] w-full flex flex-col justify-end pt-36 pb-0"
    >
      <div className="relative z-10 w-full bg-gradient-to-t from-[#05070c] via-[#05070c]/88 to-transparent pt-28 pb-12 px-5 sm:px-8 lg:pl-[84px] lg:pr-12">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#10b981] uppercase mb-4">
              <DecryptedText text="06 / OPERATIONS CONSOLE GATE" />
            </p>
            <SplitTextReveal
              as="h2"
              className="font-display font-bold text-[#f4f6fb] text-[2.6rem] sm:text-[4.2rem] lg:text-[5.2rem] leading-[0.92] tracking-[-0.04em]"
              segments={[
                { text: 'Deploy Spatial' },
                { text: 'Awareness.', serif: true, className: 'font-normal text-[#10b981]' },
              ]}
            />
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
            <MagneticButton
              href={STUDIO_URL}
              strength={0.32}
              className="tap-target swiss-btn swiss-btn-primary h-13 px-8 cursor-pointer no-underline"
            >
              <span>Operator Login</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </MagneticButton>
            <p className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#8994ab] lg:text-right max-w-xs">
              Decision-support prototype; not a certified autonomous life-safety system.
            </p>
          </div>
        </div>
      </div>

      {/* Velocity-responsive architectural marquee ribbon */}
      <footer className="relative z-10 bg-[#05070c]">
        <VelocityMarquee
          items={MARQUEE_SPECS}
          velocityRef={velocityRef}
          reducedMotion={reducedMotion}
        />
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:pl-28 lg:pr-12 py-5 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#8994ab]">
          <span>RIVOX 2.0 · Standalone Showcase</span>
          <span>React · TypeScript · Three.js GLSL · Lenis · Motion</span>
        </div>
      </footer>
    </section>
  );
}
