import { IMIDZHPRO_CONFIG } from '@/src/config/astanaImidzhpro';
import { AstanaTrackingData, AstanaLeadFormData } from '@/src/types/astanaClinic';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ym?: (...args: unknown[]) => void;
  }
}

const STORAGE_KEY = 'imidzhpro_marketing_params';

function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const matches = document.cookie.match(
    new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') + '=([^;]*)')
  );
  return matches ? decodeURIComponent(matches[1]) : null;
}

function generateEventId(): string {
  return `lead_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export function initImidzhproTrackingParams(): AstanaTrackingData {
  if (typeof window === 'undefined') {
    return {
      eventId: generateEventId(),
      eventSourceUrl: 'https://yarkozhivi.space/astana-imidzhpro/',
      referrer: '',
      userAgent: '',
    };
  }

  const urlParams = new URLSearchParams(window.location.search);
  let storedParams: Partial<AstanaTrackingData> = {};

  try {
    const raw = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
    if (raw) {
      storedParams = JSON.parse(raw);
    }
  } catch {
    // ignore storage errors
  }

  const fbclid = urlParams.get('fbclid') || storedParams.fbclid || undefined;
  let fbc = getCookie('_fbc') || storedParams.fbc || undefined;
  if (!fbc && fbclid) {
    fbc = `fb.1.${Date.now()}.${fbclid}`;
  }
  const fbp = getCookie('_fbp') || storedParams.fbp || undefined;

  const utm_source = urlParams.get('utm_source') || storedParams.utm_source || undefined;
  const utm_medium = urlParams.get('utm_medium') || storedParams.utm_medium || undefined;
  const utm_campaign = urlParams.get('utm_campaign') || storedParams.utm_campaign || undefined;
  const utm_content = urlParams.get('utm_content') || storedParams.utm_content || undefined;
  const utm_term = urlParams.get('utm_term') || storedParams.utm_term || undefined;

  const data: AstanaTrackingData = {
    eventId: generateEventId(),
    fbclid,
    fbc,
    fbp,
    utm_source,
    utm_medium,
    utm_campaign,
    utm_content,
    utm_term,
    eventSourceUrl: window.location.href,
    referrer: document.referrer || storedParams.referrer || '',
    userAgent: navigator.userAgent,
  };

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }

  return data;
}

export function trackImidzhproInitiateCheckout(contentName = 'Imidzh Pro Hero CTA'): void {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'InitiateCheckout', {
      content_name: contentName,
      content_category: 'Wellness & Beauty',
      currency: 'KZT',
      value: 0,
    });
  }
  if (typeof window !== 'undefined' && typeof window.ym === 'function') {
    window.ym(IMIDZHPRO_CONFIG.yandexMetrikaId, 'reachGoal', 'initiate_checkout');
  }
}

export function trackImidzhproLead(eventId: string): void {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq(
      'track',
      'Lead',
      {
        content_name: 'Заявка на сеанс — Имидж Pro (Астана)',
        content_category: 'Wellness & Beauty',
        currency: 'KZT',
        value: 0,
      },
      { eventID: eventId }
    );
  }
  if (typeof window !== 'undefined' && typeof window.ym === 'function') {
    window.ym(IMIDZHPRO_CONFIG.yandexMetrikaId, 'reachGoal', 'lead_submitted');
  }
}

export async function submitImidzhproLead(
  formData: AstanaLeadFormData,
  tracking: AstanaTrackingData
): Promise<{ success: boolean }> {
  const eventId = tracking.eventId || generateEventId();

  trackImidzhproLead(eventId);

  const payload = {
    event_id: eventId,
    name: formData.name.trim(),
    phone: formData.phone.trim(),
    profession: 'Частный клиент (процедура)',
    city: IMIDZHPRO_CONFIG.siteKey,
    site_key: IMIDZHPRO_CONFIG.siteKey,
    source: formData.source || 'Форма записи — Имидж Pro (Астана)',
    notes: 'Клуб красоты «Имидж Pro», г. Астана, ул. Туркестан, 34б',
    tracking: {
      ...tracking,
      eventId,
      eventSourceUrl: typeof window !== 'undefined' ? window.location.href : tracking.eventSourceUrl,
    },
  };

  try {
    const response = await fetch(IMIDZHPRO_CONFIG.webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return { success: true };
    }
    console.warn('[ImidzhPro] Webhook response status:', response.status);
    return { success: false };
  } catch (error) {
    console.error('[ImidzhPro] Lead submission error:', error);
    return { success: false };
  }
}
