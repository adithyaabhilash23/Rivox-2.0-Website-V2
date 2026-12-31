import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { ACTS } from '../types/rivox';
import { STUDIO_URL } from '../config/studio';
import { MagneticButton } from './kinetic/MagneticButton';
import { DecryptedText } from './kinetic/DecryptedText';

interface NavbarProps {
  activeActIndex: number;
  motionPaused: boolean;
  onToggleMotion: () => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
}

export function Navbar({
  activeActIndex,
  motionPaused,
  onToggleMotion,
  audioEnabled,
  onToggleAudio,
}: NavbarProps) {
  const currentAct = ACTS[activeActIndex] ?? ACTS[0];

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[68px] hairline-b bg-[#05070c]/75 backdrop-blur-md">
      <div className="h-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-3">
        {/* Stark Swiss Wordmark */}
        <a
          href="#act-hero"
          data-cursor="interact"
          className="flex items-center gap-2.5 text-[#f4f6fb] no-underline shrink-0"
          aria-label="RIVOX 2.0 Home"
        >
          <span className="w-2 h-2 rounded-full bg-[#38bdf8] status-pulse shrink-0" aria-hidden="true" />
          <span className="font-mono-tech text-xs font-semibold tracking-[0.18em] uppercase">
            RIVOX <span className="text-[#38bdf8]">2.0</span>
          </span>
        </a>

        {/* Scroll Act Indicator (00–06) */}
        <div className="hidden lg:flex items-center gap-4 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#8994ab]">
          <span className="text-[#f4f6fb] font-medium">
            {currentAct.code} <span className="text-white/25">/</span> 06
          </span>
          <span className="h-3 w-px bg-white/15" aria-hidden="true" />
          <DecryptedText text={currentAct.shortLabel} speedMs={18} />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={audioEnabled}
            data-cursor="interact"
            aria-label={audioEnabled ? 'Mute tactical audio cues' : 'Enable tactical audio cues'}
            className={`tap-target h-9 px-2.5 sm:px-3 rounded-full hairline-t hairline-b hairline-l hairline-r transition-colors flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase cursor-pointer whitespace-nowrap ${
              audioEnabled
                ? 'text-[#38bdf8] border-[#38bdf8]/60'
                : 'text-[#8994ab] hover:text-[#f4f6fb] hover:border-white/35'
            }`}
          >
            {audioEnabled ? (
              <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{audioEnabled ? 'AUDIO: ON' : 'AUDIO: OFF'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            data-cursor="interact"
            aria-label={motionPaused ? 'Resume 3D scene motion' : 'Pause 3D scene motion'}
            className="tap-target h-9 px-2.5 sm:px-3 rounded-full hairline-t hairline-b hairline-l hairline-r text-[#8994ab] hover:text-[#f4f6fb] hover:border-white/35 transition-colors flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase cursor-pointer"
          >
            {motionPaused ? (
              <>
                <Play className="w-3 h-3 text-[#10b981]" aria-hidden="true" />
                <span className="hidden md:inline">Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" />
                <span className="hidden md:inline">Motion</span>
              </>
            )}
          </button>

          <MagneticButton
            href={STUDIO_URL}
            strength={0.24}
            className="tap-target swiss-btn swiss-btn-ghost h-9 px-3.5 sm:px-4 cursor-pointer whitespace-nowrap no-underline"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" aria-hidden="true" />
            <span>Operator Login</span>
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
