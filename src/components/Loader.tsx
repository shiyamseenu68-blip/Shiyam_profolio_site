import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`loader-screen ${hidden ? 'hidden' : ''}`}>
      <div className="loader-logo">SHIYAM</div>
      <div className="loader-bar-container">
        <div className="loader-bar" />
      </div>
      <div className="mt-6 text-xs tracking-[0.3em] text-white/40 uppercase">Loading Experience</div>
    </div>
  );
}
