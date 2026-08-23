import { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT, isAdSenseConfigured, requestAdSenseRender } from '../../services/ads';

interface DisplayAdProps {
  slot: string;
  className?: string;
}

export default function DisplayAd({ slot, className = '' }: DisplayAdProps) {
  const requested = useRef(false);
  const configured = isAdSenseConfigured(slot);

  useEffect(() => {
    if (!configured || requested.current) return;
    requested.current = true;
    const id = window.setTimeout(() => requestAdSenseRender(), 0);
    return () => window.clearTimeout(id);
  }, [configured, slot]);

  if (!configured) return null;

  return (
    <aside className={`w-full ${className}`} aria-label="Advertisement">
      <div className="mx-auto max-w-[1200px] px-6 py-3">
        <p className="mb-2 text-center text-[10px] uppercase tracking-[0.14em] text-muted">Advertisement</p>
        <ins
          className="adsbygoogle block min-h-[90px] overflow-hidden"
          style={{ display: 'block' }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
