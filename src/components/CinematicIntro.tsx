import { useEffect, useRef, useState } from 'react';

interface Props {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const handleEnded = () => {
      setExiting(true);
      window.setTimeout(onComplete, 700);
    };

    videoEl.addEventListener('ended', handleEnded);

    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay blocked — fall back to timed exit
        const t = window.setTimeout(handleEnded, 6000);
        return () => clearTimeout(t);
      });
    }

    // Safety: if video never fires 'ended' (e.g. slow load), exit after 8s
    const safety = window.setTimeout(handleEnded, 8000);

    return () => {
      videoEl.removeEventListener('ended', handleEnded);
      clearTimeout(safety);
    };
  }, [onComplete]);

  function handleSkip() {
    setExiting(true);
    window.setTimeout(onComplete, 700);
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden transition-opacity duration-700 ${exiting ? 'opacity-0' : 'opacity-100'}`}
    >
      <video
        ref={videoRef}
        src="https://www.image2url.com/r2/default/videos/1783227111015-fae8b7c4-a380-40a3-be43-b98c8262e485.mp4"
        muted
        playsInline
        autoPlay
        className="w-full h-full object-cover"
      />

      <button
        onClick={handleSkip}
        className="absolute bottom-8 right-8 text-xs text-white/40 hover:text-white/80 tracking-[0.3em] uppercase transition-colors z-10"
      >
        Skip ›
      </button>
    </div>
  );
}
