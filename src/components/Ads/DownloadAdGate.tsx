import { useEffect, useState } from 'react';
import { Download, Play, X } from 'lucide-react';
import { GAM_REWARDED_AD_UNIT, type DownloadFormat, showRewardedDownloadAd } from '../../services/ads';

interface DownloadAdGateProps {
  open: boolean;
  format: DownloadFormat;
  onClose: () => void;
  onUnlocked: () => Promise<void> | void;
}

type GateState = 'idle' | 'loading' | 'unavailable' | 'closed' | 'exporting';

export default function DownloadAdGate({ open, format, onClose, onUnlocked }: DownloadAdGateProps) {
  const [state, setState] = useState<GateState>('idle');

  useEffect(() => {
    if (open) setState('idle');
  }, [open, format]);

  if (!open) return null;

  const label = format.toUpperCase();
  const configured = Boolean(GAM_REWARDED_AD_UNIT);

  const watchAndDownload = async () => {
    setState('loading');
    const result = await showRewardedDownloadAd();

    if (result === 'granted') {
      setState('exporting');
      try {
        await onUnlocked();
        onClose();
      } finally {
        setState('idle');
      }
      return;
    }

    setState(result === 'closed' ? 'closed' : 'unavailable');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="download-ad-title">
      <div className="w-full max-w-[440px] rounded-2xl border border-white/[0.12] bg-[#0a0a0a] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.14em] text-muted">Download</p>
            <h2 id="download-ad-title" className="text-xl font-medium text-primary">Watch an ad to download {label}</h2>
          </div>
          <button onClick={onClose} className="rounded-full border border-white/[0.1] p-2 text-secondary hover:text-primary" aria-label="Close"><X size={16} /></button>
        </div>

        <p className="mt-4 text-[13px] leading-relaxed text-secondary">
          Your resume is ready. View one rewarded ad to unlock this {label} download. You can cancel without showing an ad.
        </p>

        {!configured && (
          <div className="mt-5 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-[12px] leading-relaxed text-amber-100/80">
            Rewarded ads are not configured yet. Add <code className="text-amber-100">VITE_GAM_REWARDED_AD_UNIT</code> in your deployment environment.
          </div>
        )}

        {state === 'unavailable' && (
          <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[12px] leading-relaxed text-secondary">
            No rewarded ad is available right now. Please try again shortly.
          </div>
        )}

        {state === 'closed' && (
          <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[12px] leading-relaxed text-secondary">
            The ad was closed before the reward was granted, so the download remains locked.
          </div>
        )}

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button onClick={onClose} disabled={state === 'loading' || state === 'exporting'} className="rounded-full border border-white/[0.12] px-5 py-2.5 text-[13px] text-secondary hover:text-primary disabled:opacity-50">Cancel</button>
          <button onClick={watchAndDownload} disabled={!configured || state === 'loading' || state === 'exporting'} className="flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-medium text-black hover:bg-white disabled:cursor-not-allowed disabled:opacity-40">
            {state === 'loading' ? <><Play size={14} /> Loading ad…</> : state === 'exporting' ? <><Download size={14} /> Preparing {label}…</> : <><Play size={14} /> Watch ad & download</>}
          </button>
        </div>
      </div>
    </div>
  );
}
