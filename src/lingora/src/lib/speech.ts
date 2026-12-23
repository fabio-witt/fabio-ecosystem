import { isQuiet } from './quiet-mode';
import * as Speech from 'expo-speech';
import { useSyncExternalStore } from 'react';
import { isSoundEnabled } from './feedback';

// Device voices per course: the preferred locale first, then fallbacks that
// still pronounce the language correctly. Zurich German has no system voice,
// so a Swiss (or any) German voice reads it and pronunciation is approximate.
const voices: Record<string, string[]> = {
  de: ['de-DE', 'de-AT', 'de-CH', 'de'],
  en: ['en-GB', 'en-US', 'en-AU', 'en'],
  es: ['es-ES', 'es-MX', 'es-US', 'es'],
  fr: ['fr-FR', 'fr-CH', 'fr-CA', 'fr'],
  it: ['it-IT', 'it'],
  ru: ['ru-RU', 'ru'],
  pl: ['pl-PL', 'pl'],
  gsw: ['de-CH', 'de-DE', 'de'],
  ga: ['ga-IE', 'ga'],
  pt: ['pt-PT', 'pt-BR', 'pt'],
  // Croatian; a Bosnian voice reads Croatian text correctly as well.
  sh: ['hr-HR', 'hr', 'bs-BA', 'bs'],
  id: ['id-ID', 'id'],
  nl: ['nl-NL', 'nl-BE', 'nl'],
  no: ['nb-NO', 'no-NO', 'nn-NO', 'nb', 'no'],
  ca: ['ca-ES', 'ca'],
  eu: ['eu-ES', 'eu'],
  cy: ['cy-GB', 'cy'],
  ar: ['ar-SA', 'ar-EG', 'ar'],
  zh: ['zh-CN', 'zh-TW', 'zh'],
  ja: ['ja-JP', 'ja'],
  tr: ['tr-TR', 'tr'],
  el: ['el-GR', 'el'],
  sv: ['sv-SE', 'sv-FI', 'sv'],
  sk: ['sk-SK', 'sk'],
  cs: ['cs-CZ', 'cs'],
  uk: ['uk-UA', 'uk'],
  da: ['da-DK', 'da'],
  ro: ['ro-RO', 'ro'],
  ko: ['ko-KR', 'ko'],
  fi: ['fi-FI', 'fi'],
  hu: ['hu-HU', 'hu'],
  io: ['it-IT', 'io'],
  isv: ['cs-CZ', 'isv'],
  crh: ['tr-TR', 'crh'],
  jam: ['en-JM', 'jam'],
  hwc: ['en-US', 'hwc'],
  nan: ['zh-TW', 'nan'],
  yue: ['zh-HK', 'yue'],
  rom: ['sr-RS', 'rom'],
  crs: ['fr-FR', 'crs'],
  pcm: ['en-NG', 'pcm'],
  kri: ['en-GB', 'kri'],
  kea: ['pt-PT', 'kea'],
  hmn: ['en-US', 'hmn'],
  srn: ['nl-NL', 'srn'],
  mfe: ['fr-FR', 'mfe'],
  ckb: ['ckb-IQ', 'ckb'],
  ps: ['ps-AF', 'ps'],
  ug: ['ug-CN', 'ug'],
  ia: ['it-IT', 'ia'],
  cha: ['es-ES', 'cha'],
  pdt: ['nl-NL', 'pdt'],
  tok: ['fi-FI', 'tok'],
  ty: ['fr-FR', 'ty'],
  ay: ['es-BO', 'ay'],
  pap: ['nl-NL', 'pap'],
  bi: ['en-AU', 'bi'],
  sco: ['en-GB', 'sco'],
  si: ['si-LK', 'si'],
  or: ['or-IN', 'or'],
  as: ['as-IN', 'as'],
  lo: ['lo-LA', 'lo'],
  km: ['km-KH', 'km'],
  my: ['my-MM', 'my'],
  ml: ['ml-IN', 'ml'],
  hil: ['fil-PH', 'hil'],
  ss: ['ss-ZA', 'ss'],
  gu: ['gu-IN', 'gu'],
  te: ['te-IN', 'te'],
  kn: ['kn-IN', 'kn'],
  mr: ['mr-IN', 'mr'],
  pa: ['pa-IN', 'pa'],
  ta: ['ta-IN', 'ta'],
  ku: ['ku', 'ku'],
  scn: ['it-IT', 'scn'],
  vec: ['it-IT', 'vec'],
  tk: ['tk-TM', 'tk'],
  ba: ['ba-RU', 'ba'],
  nso: ['nso-ZA', 'nso'],
  tt: ['tt-RU', 'tt'],
  ts: ['ts-ZA', 'ts'],
  lad: ['es-ES', 'lad'],
  su: ['su-ID', 'su'],
  rn: ['rn-BI', 'rn'],
  ee: ['ee-GH', 'ee'],
  ny: ['ny-MW', 'ny'],
  lg: ['lg-UG', 'lg'],
  tet: ['pt-PT', 'tet'],
  ilo: ['fil-PH', 'ilo'],
  bm: ['bm-ML', 'bm'],
  to: ['to-TO', 'to'],
  tw: ['ak-GH', 'tw'],
  tpi: ['en-AU', 'tpi'],
  fj: ['fj-FJ', 'fj'],
  ht: ['ht-HT', 'ht'],
  sm: ['sm-WS', 'sm'],
  ln: ['ln-CD', 'ln'],
  om: ['om-ET', 'om'],
  tn: ['tn-ZA', 'tn'],
  wo: ['wo-SN', 'wo'],
  ig: ['ig-NG', 'ig'],
  st: ['st-ZA', 'st'],
  sn: ['sn-ZW', 'sn'],
  jv: ['jv-ID', 'jv'],
  ceb: ['fil-PH', 'ceb'],
  rw: ['rw-RW', 'rw'],
  so: ['so-SO', 'so'],
  xh: ['xh-ZA', 'xh'],
  mg: ['mg-MG', 'mg'],
  fy: ['fy-NL', 'fy'],
  fo: ['fo-FO', 'fo'],
  ha: ['ha-NG', 'ha'],
  lb: ['lb-LU', 'lb'],
  zu: ['zu-ZA', 'zu'],
  be: ['be-BY', 'be'],
  gl: ['gl-ES', 'gl'],
  mt: ['mt-MT', 'mt'],
  af: ['af-ZA', 'af'],
  tg: ['tg-TJ', 'tg'],
  ne: ['ne-NP', 'ne'],
  yo: ['yo-NG', 'yo'],
  mn: ['mn-MN', 'mn'],
  am: ['am-ET', 'am'],
  ky: ['ky-KG', 'ky'],
  kk: ['kk-KZ', 'kk'],
  uz: ['uz-UZ', 'uz'],
  eo: ['eo', 'eo'],
  ka: ['ka-GE', 'ka'],
  hy: ['hy-AM', 'hy'],
  az: ['az-AZ', 'az'],
  mk: ['mk-MK', 'mk'],
  ms: ['ms-MY', 'ms'],
  bn: ['bn-BD', 'bn'],
  lv: ['lv-LV', 'lv'],
  sq: ['sq-AL', 'sq'],
  ur: ['ur-PK', 'ur'],
  fa: ['fa-IR', 'fa'],
  lt: ['lt-LT', 'lt'],
  sl: ['sl-SI', 'sl'],
  th: ['th-TH', 'th'],
  tl: ['fil-PH', 'tl'],
  is: ['is-IS', 'is'],
  he: ['he-IL', 'he'],
  hi: ['hi-IN', 'hi'],
  et: ['et-EE', 'et'],
  vi: ['vi-VN', 'vi'],
  bg: ['bg-BG', 'bg'],
  sw: ['sw-KE', 'sw'],
  // Latin, Romansh, Neapolitan, Sardinian, Corsican, Low German, Cornish, Manx and the dialect
  // courses have no device voices; a neighbouring language would sound wrong.
};

/** BCP 47 language tag of the course, for speech recognition. */
export function speechLocale(courseId: string): string | undefined {
  return voices[courseId]?.[0];
}

// ---- Which voices does this device have? --------------------------------

type Voice = { identifier: string; language: string; name: string };
let available: Voice[] | null = null;
const listeners = new Set<() => void>();

function normalize(tag: string) {
  return tag.replace('_', '-').toLowerCase();
}

async function loadVoices() {
  try {
    const list = await Speech.getAvailableVoicesAsync();
    available = list.map((voice) => ({ identifier: voice.identifier, language: voice.language, name: voice.name }));
  } catch {
    available = [];
  }
  listeners.forEach((listener) => listener());
}

// Browsers fill the voice list a moment after the page loads.
void loadVoices();
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.addEventListener?.('voiceschanged', () => void loadVoices());
}

/** The best installed voice for a course, never a voice of another language. */
function voiceFor(courseId: string): Voice | undefined {
  const wanted = voices[courseId];
  if (!wanted || !available) return undefined;
  for (const tag of wanted) {
    const target = normalize(tag);
    const exact = available.filter((voice) => normalize(voice.language) === target);
    const prefix = target.includes('-') ? [] : available.filter((voice) => normalize(voice.language).split('-')[0] === target);
    const match = [...exact, ...prefix];
    // Prefer higher-quality voices when the device offers several.
    const best = match.find((voice) => /enhanced|premium|natural|neural|google/i.test(voice.name)) ?? match[0];
    if (best) return best;
  }
  return undefined;
}

/**
 * True when this device can read the course language with a matching voice.
 * While the voice list is still loading it optimistically says yes.
 */
export function canSpeak(courseId: string) {
  if (isQuiet()) return false;
  if (!voices[courseId]) return false;
  if (available === null) return true;
  return !!voiceFor(courseId);
}

/** Re-renders when the voice list has loaded, for buttons that depend on canSpeak. */
export function useVoicesReady() {
  return useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    () => available !== null,
    () => false,
  );
}

let requestId = 0;

export function stopSpeech() {
  requestId++;
  void Speech.stop().catch(() => {});
}

/**
 * Reads a word or sentence aloud with a voice of the course language.
 * If the device has no such voice it stays silent (and calls onError)
 * instead of reading the text with a wrong, e.g. English, voice.
 */
/**
 * Reads aloud only while sounds are on – for audio that starts by itself, so
 * people listening to their own music are not interrupted. Taps on a speaker
 * button use speak() and always play.
 */
export function speakAutomatically(text: string, courseId: string) {
  if (isSoundEnabled()) speak(text, courseId);
}

export function speak(text: string, courseId: string, onError?: () => void, rate = 0.9) {
  const tags = voices[courseId];
  if (!tags) return;
  const id = ++requestId;
  const notifyError = () => {
    if (requestId === id) onError?.();
  };
  const run = () => {
    const voice = voiceFor(courseId);
    if (!voice) {
      notifyError();
      return;
    }
    // Strip articles in brackets and alternatives like "grüezi / hoi" -> read both.
    const clean = text.replace(/\(.*?\)/g, '').replace(/\s*\/\s*/g, ', ').trim();
    void Speech.stop().then(() => {
      if (requestId === id) Speech.speak(clean, { language: voice.language, voice: voice.identifier, rate, onError: notifyError });
    }).catch(notifyError);
  };
  if (available === null) void loadVoices().then(run);
  else run();
}
