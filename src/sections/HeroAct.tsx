import { ArrowDownRight, ScanLine } from 'lucide-react';
import { SplitTextReveal } from '../components/kinetic/SplitTextReveal';
import { DecryptedText } from '../components/kinetic/DecryptedText';
import { MagneticButton } from '../components/kinetic/MagneticButton';

import { STUDIO_URL } from '../config/studio';

interface HeroActProps {
  onInitiateScan: () => void;
  scanStatus: 'idle' | 'scanning' | 'complete';
}

export function HeroAct({ onInitiateScan, scanStatus }: HeroActProps) {
  return (
    <section
      id="act-hero"
      tabIndex={-1}
      className="relative min-h-[100svh] w-full flex flex-col justify-end lg:justify-center pt-20 pb-10 lg:py-24 px-5 sm:px-8 lg:pl-[68px] lg:pr-8 xl:pr-10"
    >
      {/* Directional borderless bottom scrim on mobile only for legibility over particles */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 h-[56svh] edge-scrim-bottom pointer-events-none z-0" aria-hidden="true" />
      <div className="hidden lg:block fixed inset-y-0 left-0 w-[40%] edge-scrim-left pointer-events-none z-0 opacity-65" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto flex items-center">
        <div
          data-text-zone="true"
          data-text-side="left"
          className="w-full lg:max-w-[376px] xl:max-w-[392px] 2xl:max-w-[425px] mt-[26svh] sm:mt-[24svh] lg:mt-0"
        >
          <p className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.18em] text-[#38bdf8] uppercase mb-5 flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] status-pulse shrink-0" aria-hidden="true" />
            <DecryptedText text="RIVOX 2.0 // SPATIAL SURVEILLANCE ENGINE" speedMs={20} />
          </p>

          <SplitTextReveal
            as="h1"
            id="hero-heading"
            tabIndex={-1}
            immediate
            className="font-display font-bold text-[#f4f6fb] text-[2.4rem] sm:text-[3.4rem] lg:text-[clamp(2.25rem,3.05vw,3.45rem)] leading-[0.95] tracking-[-0.04em] mb-6"
            segments={[
              { text: 'Turn Passive CCTV Into a' },
              { text: 'Living', serif: true, className: 'font-normal text-[#38bdf8] tracking-[-0.015em]' },
              { text: '3D Evacuation Brain.' },
            ]}
          />

          <p className="text-[0.95rem] sm:text-[1.0rem] text-[#cbd5e1] lg:text-[#a0adc4] leading-[1.6] max-w-[38ch] mb-8">
            Static 2D floor plans condense into a GPU-driven digital twin. Single-link MediaMTX streams feed cascaded Fire &amp; Violence AI and deterministic Dijkstra egress routing.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={onInitiateScan}
              strength={0.3}
              className="tap-target swiss-btn swiss-btn-primary h-11 px-5 cursor-pointer"
            >
              <ScanLine className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{scanStatus === 'scanning' ? 'Scanning Twin…' : 'Initiate Blueprint Scan'}</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              href={STUDIO_URL}
              strength={0.26}
              className="tap-target swiss-btn swiss-btn-ghost h-11 px-5 cursor-pointer no-underline"
            >
              <span>Operator Login</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Swiss metadata rail */}
      <div className="hidden lg:flex items-center justify-between gap-6 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#8994ab] max-w-[1600px] w-full mx-auto absolute bottom-8 left-0 right-0 pl-[68px] pr-8 xl:pr-10 pointer-events-none">
        <div className="flex items-center gap-4">
          <span>100,000 GPU Particles</span>
          <span className="text-white/20" aria-hidden="true">/</span>
          <span>Click anywhere for shockwave</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Scroll to flatten blueprint</span>
          <span className="h-px w-10 bg-white/25" aria-hidden="true" />
          <span className="text-[#f4f6fb]">00—06</span>
        </div>
      </div>
    </section>
  );
}
