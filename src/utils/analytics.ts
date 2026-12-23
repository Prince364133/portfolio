const UTM_KEY = 'prince_utm_params';

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  landing_path?: string;
}

export function captureUtmParams(): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const next: UtmParams = {};
    (['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const).forEach((k) => {
      const val = params.get(k);
      if (val) next[k] = val;
    });
    if (Object.keys(next).length > 0) {
      next.landing_path = window.location.pathname;
      window.sessionStorage.setItem(UTM_KEY, JSON.stringify(next));
    } else if (!window.sessionStorage.getItem(UTM_KEY)) {
      window.sessionStorage.setItem(UTM_KEY, JSON.stringify({ landing_path: window.location.pathname }));
    }
  } catch {
    // Ignore storage restriction errors
  }
}

export function getCapturedUtm(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
}

export function trackEvent(eventName: string, props: Record<string, string | number | boolean> = {}): void {
  if (typeof window === 'undefined') return;
  const payload = {
    event: eventName,
    page_path: window.location.pathname,
    ...getCapturedUtm(),
    ...props,
  };
  const win = window as unknown as {
    dataLayer?: Record<string, unknown>[];
    gtag?: (cmd: string, ev: string, params: Record<string, unknown>) => void;
  };
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push(payload);
  }
  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, payload);
  }
}

export function buildWhatsAppHref(baseUrl: string, customMessage: string): string {
  const utm = getCapturedUtm();
  const refNote = utm.utm_source ? ` (ref: ${utm.utm_source})` : '';
  return `${baseUrl}?text=${encodeURIComponent(`${customMessage}${refNote}`)}`;
}
