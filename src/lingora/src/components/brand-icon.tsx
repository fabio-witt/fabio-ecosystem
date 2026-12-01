import { SvgXml } from 'react-native-svg';

import { brand } from '@/constants/brand';

/** The GrammarBay app icon: Captain Fabio, a classic pirate with tricorn hat, short brown hair and green eyes. */
const logo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="gb-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#13486e"/>
      <stop offset="1" stop-color="#0a2238"/>
    </linearGradient>
    <clipPath id="gb-shirt"><ellipse cx="60" cy="98" rx="30" ry="20"/></clipPath>
  </defs>
  <rect width="64" height="64" rx="18" fill="url(#gb-bg)"/>
  <g transform="translate(-8 2) scale(0.667)">
    <rect x="53" y="64" width="14" height="18" rx="5" fill="#DDAE90"/>
    <ellipse cx="60" cy="98" rx="30" ry="20" fill="#F4F1EA"/>
    <g clip-path="url(#gb-shirt)" fill="#1B3A5C"><rect x="28" y="84" width="64" height="4"/><rect x="28" y="92" width="64" height="4"/><rect x="28" y="100" width="64" height="4"/></g>
    <path d="M32 78 Q60 90 88 78 L88 86 Q60 98 32 86 Z" fill="#C0392B"/>
    <ellipse cx="35" cy="50" rx="4.5" ry="6.5" fill="#DDAE90"/>
    <ellipse cx="85" cy="50" rx="4.5" ry="6.5" fill="#DDAE90"/>
    <circle cx="34" cy="59" r="2.8" stroke="#E0A800" stroke-width="1.8" fill="none"/>
    <ellipse cx="60" cy="48" rx="25" ry="27" fill="#F3D2B8"/>
    <path d="M35 45 C33 24 47 17 60 17 C73 17 87 24 85 45 C82 37 77 33 70 32 C63 31 57 31 50 32 C43 33 38 37 35 45 Z" fill="#6B4226"/>
    <path d="M35.5 44 L39 44 L38.5 55 L36 53 Z M84.5 44 L81 44 L81.5 55 L84 53 Z" fill="#6B4226"/>
    <path d="M53 67 Q60 72.5 67 67" stroke="#7A2E2E" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <path d="M60 49 C58 55 56.5 57.5 59.5 58.5 C61.5 59 63 58 62.5 56.5" stroke="#DDAE90" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    <ellipse cx="50" cy="47" rx="5.2" ry="4.4" fill="#fff"/>
    <ellipse cx="70" cy="47" rx="5.2" ry="4.4" fill="#fff"/>
    <circle cx="50.5" cy="47.3" r="3" fill="#3E9E4F"/>
    <circle cx="70.5" cy="47.3" r="3" fill="#3E9E4F"/>
    <circle cx="50.5" cy="47.3" r="1.4" fill="#141414"/>
    <circle cx="70.5" cy="47.3" r="1.4" fill="#141414"/>
    <circle cx="51.6" cy="46.2" r="0.9" fill="#fff"/>
    <circle cx="71.6" cy="46.2" r="0.9" fill="#fff"/>
    <path d="M44 40 Q50 36.5 56 39.5" stroke="#4A2C18" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <path d="M64 39.5 Q70 36.5 76 40" stroke="#4A2C18" stroke-width="2.4" stroke-linecap="round" fill="none"/>
    <g transform="translate(60 33) scale(0.74) translate(-60 -30)">
      <path d="M26 28 C28 2 44 -10 60 -10 C76 -10 92 2 94 28 C80 22 40 22 26 28 Z" fill="#2A303C"/>
      <path d="M7 35 C20 30 30 8 60 4 C90 8 100 30 113 35 C96 26 80 24 60 26 C40 24 24 26 7 35 Z" fill="#1F2430"/>
      <path d="M7 35 C24 26 40 24 60 26 C80 24 96 26 113 35" stroke="#E0A800" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M54 16 L66 4 M54 4 L66 16" stroke="#F4F1EA" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="60" cy="9" r="5.2" fill="#F4F1EA"/>
      <circle cx="58" cy="8.6" r="1.4" fill="#1F2430"/>
      <circle cx="62" cy="8.6" r="1.4" fill="#1F2430"/>
    </g>
  </g>
</svg>`;

/**
 * GrammarBay Professional: a calm mark instead of the pirate – a round white G
 * (a speech bubble turning into a letter), a golden light of the bay and a wave.
 */
export const professionalLogo = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="gbp-bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1B5E86"/>
      <stop offset="1" stop-color="#0B2238"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="16" fill="url(#gbp-bg)"/>
  <path d="M43.5 22.4 A15 15 0 1 0 46.8 34.6 H33.5" stroke="#FFFFFF" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <circle cx="48" cy="16.5" r="3.6" fill="#F2B705"/>
  <path d="M12 52 Q22 47 32 52 T52 52" stroke="#5FA8D3" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"/>
</svg>`;

/** The pirate in playful mode, the Professional mark in Professional mode. */
export function BrandIcon({ size = 36 }: { size?: number }) {
  return <SvgXml xml={brand.gamified ? logo : professionalLogo} width={size} height={size} accessible={false} />;
}
