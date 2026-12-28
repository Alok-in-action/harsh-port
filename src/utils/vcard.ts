export const PROFILE_CONTACT = {
  fullNameHindi: 'हर्ष राठौर',
  firstNameLatin: 'Harsh',
  lastNameLatin: 'Rathore',
  fullNameLatin: 'Harsh Rathore',
  organization: 'भारतीय जनता पार्टी, युवा मोर्चा',
  location: 'उज्जैन महानगर',
  phoneDisplay: '+91 75664 47703',
  phoneE164: '+917566447703',
  whatsappUrl: 'https://wa.me/917566447703',
  email: 'harshrathoreabvp@gmail.com',
  socials: {
    x: 'https://x.com/harshrathoreujn?s=11',
    instagram:
      'https://www.instagram.com/harshrathoremp?avpt=MWxjcXpzcHBoZmI2NA%3D%3D&utm_source=qr',
    facebook: 'https://www.facebook.com/share/1AG6xpRRzG/?mibextid=wwXIfr',
  },
} as const;

/** Safe gentle haptic pulse for Android Chrome and supported mobile browsers */
export function triggerHaptic(durationMs = 10): void {
  try {
    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.vibrate === 'function'
    ) {
      navigator.vibrate(durationMs);
    }
  } catch {
    // Silently ignore if blocked by browser policy
  }
}

/** RFC 6350/2426 escaping for vCard text fields */
function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/** Build and trigger download of a UTF-8 vCard 3.0 (.vcf) file */
export function downloadVCard(): void {
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : '';

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N;CHARSET=UTF-8:${escapeVCardValue(PROFILE_CONTACT.lastNameLatin)};${escapeVCardValue(PROFILE_CONTACT.firstNameLatin)};;;`,
    `FN;CHARSET=UTF-8:${escapeVCardValue(PROFILE_CONTACT.fullNameHindi)} (${escapeVCardValue(PROFILE_CONTACT.fullNameLatin)})`,
    `ORG;CHARSET=UTF-8:${escapeVCardValue(PROFILE_CONTACT.organization)}`,
    `TITLE;CHARSET=UTF-8:${escapeVCardValue(PROFILE_CONTACT.location)}`,
    `TEL;TYPE=CELL,VOICE:${PROFILE_CONTACT.phoneE164}`,
    `EMAIL;TYPE=INTERNET:${escapeVCardValue(PROFILE_CONTACT.email)}`,
    ...(pageUrl ? [`URL:${escapeVCardValue(pageUrl)}`] : []),
    `X-SOCIALPROFILE;type=twitter:${PROFILE_CONTACT.socials.x}`,
    `X-SOCIALPROFILE;type=instagram:${PROFILE_CONTACT.socials.instagram}`,
    `X-SOCIALPROFILE;type=facebook:${PROFILE_CONTACT.socials.facebook}`,
    `NOTE;CHARSET=UTF-8:${escapeVCardValue(`${PROFILE_CONTACT.organization} | ${PROFILE_CONTACT.location} | WhatsApp: ${PROFILE_CONTACT.phoneE164}`)}`,
    'END:VCARD',
  ];

  const blob = new Blob([lines.join('\r\n') + '\r\n'], {
    type: 'text/vcard;charset=utf-8',
  });
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = 'Harsh-Rathore.vcf';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
}

export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed';

/** Uses native Web Share sheet on mobile, falling back to clipboard copy on desktop */
export async function shareProfile(): Promise<ShareOutcome> {
  const url =
    typeof window !== 'undefined' ? window.location.href : '';
  const title = `${PROFILE_CONTACT.fullNameHindi} | ${PROFILE_CONTACT.organization} | ${PROFILE_CONTACT.location}`;
  const text = `${PROFILE_CONTACT.fullNameHindi}\n${PROFILE_CONTACT.organization}\n${PROFILE_CONTACT.location}`;

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy if share fails unexpectedly
    }
  }

  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      await navigator.clipboard.writeText(url);
      return 'copied';
    }
  } catch {
    // Fall through to legacy copy fallback
  }

  // Legacy textarea fallback for non-HTTPS or restricted mobile WebViews
  try {
    if (typeof document !== 'undefined' && url) {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      textarea.style.pointerEvents = 'none';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (copied) return 'copied';
    }
  } catch {
    // Return failed below
  }

  return 'failed';
}
