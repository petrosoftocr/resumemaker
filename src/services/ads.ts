export type DownloadFormat = 'pdf' | 'docx';
export type RewardedAdResult = 'granted' | 'unavailable' | 'closed';

const env = import.meta.env;

export const GOOGLE_ADS_ID = (env.VITE_GOOGLE_ADS_ID || '').trim();
export const ADSENSE_CLIENT = (env.VITE_ADSENSE_CLIENT || '').trim();
export const ADSENSE_DISPLAY_SLOT = (env.VITE_ADSENSE_DISPLAY_SLOT || '').trim();
export const ADSENSE_HOME_SLOT = (env.VITE_ADSENSE_HOME_SLOT || ADSENSE_DISPLAY_SLOT).trim();
export const ADSENSE_TEMPLATES_SLOT = (env.VITE_ADSENSE_TEMPLATES_SLOT || ADSENSE_DISPLAY_SLOT).trim();
export const ADSENSE_BUILDER_SLOT = (env.VITE_ADSENSE_BUILDER_SLOT || ADSENSE_DISPLAY_SLOT).trim();
export const GAM_REWARDED_AD_UNIT = (env.VITE_GAM_REWARDED_AD_UNIT || '').trim();

const PDF_CONVERSION_LABEL = (env.VITE_GOOGLE_ADS_PDF_CONVERSION_LABEL || '').trim();
const DOCX_CONVERSION_LABEL = (env.VITE_GOOGLE_ADS_DOCX_CONVERSION_LABEL || '').trim();

function getGtag(): ((...args: unknown[]) => void) | null {
  const fn = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
  return typeof fn === 'function' ? fn : null;
}

export function trackPageView(path: string): void {
  const gtag = getGtag();
  if (!gtag || !GOOGLE_ADS_ID.startsWith('AW-')) return;

  gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackDownloadConversion(format: DownloadFormat): void {
  const gtag = getGtag();
  if (!gtag) return;

  gtag('event', 'resume_download', { format });

  const label = format === 'pdf' ? PDF_CONVERSION_LABEL : DOCX_CONVERSION_LABEL;
  if (GOOGLE_ADS_ID.startsWith('AW-') && label) {
    gtag('event', 'conversion', {
      send_to: `${GOOGLE_ADS_ID}/${label}`,
      value: 1,
      currency: 'USD',
    });
  }
}

export function isAdSenseConfigured(slot?: string): boolean {
  return ADSENSE_CLIENT.startsWith('ca-pub-') && Boolean((slot || ADSENSE_DISPLAY_SLOT).trim());
}

export function requestAdSenseRender(): void {
  try {
    const w = window as Window & { adsbygoogle?: unknown[] };
    w.adsbygoogle = w.adsbygoogle || [];
    w.adsbygoogle.push({});
  } catch (error) {
    console.warn('AdSense ad could not be requested:', error);
  }
}

function loadScriptOnce(id: string, src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.getElementById(id) as HTMLScriptElement | null;
    if (existing) {
      if (existing.dataset.loaded === 'true') {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.id = id;
    script.async = true;
    script.src = src;
    script.crossOrigin = 'anonymous';
    script.addEventListener('load', () => {
      script.dataset.loaded = 'true';
      resolve();
    }, { once: true });
    script.addEventListener('error', () => reject(new Error(`Failed to load ${src}`)), { once: true });
    document.head.appendChild(script);
  });
}

/**
 * Requests a Google Ad Manager rewarded web ad after the user explicitly opts in.
 * The caller should only grant the download after this resolves to "granted".
 */
export async function showRewardedDownloadAd(): Promise<RewardedAdResult> {
  if (!GAM_REWARDED_AD_UNIT) return 'unavailable';

  try {
    await loadScriptOnce('google-publisher-tag', 'https://securepubads.g.doubleclick.net/tag/js/gpt.js');
  } catch {
    return 'unavailable';
  }

  return new Promise<RewardedAdResult>((resolve) => {
    const w = window as Window & { googletag?: any };
    const googletag = w.googletag = w.googletag || { cmd: [] };
    let settled = false;
    let rewardedSlot: any = null;
    let timeoutId: number | undefined;

    const finish = (result: RewardedAdResult) => {
      if (settled) return;
      settled = true;
      if (timeoutId) window.clearTimeout(timeoutId);
      try {
        if (rewardedSlot && googletag.destroySlots) googletag.destroySlots([rewardedSlot]);
      } catch {
        // Cleanup failure should not affect the user's result.
      }
      resolve(result);
    };

    timeoutId = window.setTimeout(() => finish('unavailable'), 12000);

    googletag.cmd.push(() => {
      try {
        rewardedSlot = googletag.defineOutOfPageSlot(
          GAM_REWARDED_AD_UNIT,
          googletag.enums.OutOfPageFormat.REWARDED,
        );

        if (!rewardedSlot) {
          finish('unavailable');
          return;
        }

        rewardedSlot.addService(googletag.pubads());

        googletag.pubads().addEventListener('rewardedSlotReady', (event: any) => {
          if (event.slot !== rewardedSlot || settled) return;
          const shown = event.makeRewardedVisible();
          if (!shown) finish('unavailable');
        });

        googletag.pubads().addEventListener('rewardedSlotGranted', (event: any) => {
          if (event.slot === rewardedSlot) finish('granted');
        });

        googletag.pubads().addEventListener('rewardedSlotClosed', (event: any) => {
          if (event.slot === rewardedSlot && !settled) finish('closed');
        });

        googletag.pubads().addEventListener('slotRenderEnded', (event: any) => {
          if (event.slot === rewardedSlot && event.isEmpty) finish('unavailable');
        });

        googletag.enableServices();
        googletag.display(rewardedSlot);
      } catch (error) {
        console.error('Rewarded ad request failed:', error);
        finish('unavailable');
      }
    });
  });
}
