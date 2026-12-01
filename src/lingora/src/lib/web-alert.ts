/**
 * React Native Web ships Alert.alert as an empty function, so on the web
 * every error message, confirmation and menu built with it silently does
 * nothing (log out, delete post, failed saves...). This replaces it with a
 * small in-page dialog: a title, a message and one button per action, with
 * destructive actions in red and Cancel at the bottom. Tapping outside or
 * pressing Escape cancels. Imported once from the root layout; native
 * platforms keep the real Alert.
 */
import { Alert, Platform, type AlertButton } from 'react-native';

const STYLE_ID = 'gb-alert-style';
const css = `
.gb-alert{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:flex-end;justify-content:center;
  background:rgba(8,20,32,.45);padding:16px;animation:gb-alert-fade .15s ease-out}
@media (min-width:600px){.gb-alert{align-items:center}}
.gb-alert__card{width:100%;max-width:400px;background:#fff;color:#111;border-radius:18px;padding:18px;
  box-shadow:0 12px 40px rgba(0,0,0,.25);font:15px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;
  animation:gb-alert-up .18s ease-out}
.gb-alert__title{font-weight:800;font-size:17px;margin:0 0 4px}
.gb-alert__text{margin:0 0 14px;color:#555;white-space:pre-line}
.gb-alert__buttons{display:flex;flex-direction:column;gap:8px}
.gb-alert__button{border:0;border-radius:12px;padding:12px 14px;font:700 15px inherit;font-family:inherit;cursor:pointer;
  background:#EEF3F8;color:#0B2B45}
.gb-alert__button--primary{background:#0B2B45;color:#fff}
.gb-alert__button--destructive{background:#FDECEC;color:#C62828}
.gb-alert__button--cancel{background:transparent;color:#555}
.gb-alert__button:focus-visible{outline:3px solid #F2B705;outline-offset:2px}
@media (prefers-color-scheme:dark){
  .gb-alert__card{background:#1C1F24;color:#F2F2F2}.gb-alert__text{color:#B8BCC4}
  .gb-alert__button{background:#2A2F37;color:#F2F2F2}.gb-alert__button--primary{background:#F2B705;color:#111}
  .gb-alert__button--destructive{background:#3A2224;color:#FF8A80}.gb-alert__button--cancel{background:transparent;color:#B8BCC4}}
@keyframes gb-alert-fade{from{opacity:0}}@keyframes gb-alert-up{from{transform:translateY(16px);opacity:.6}}
@media (prefers-reduced-motion:reduce){.gb-alert,.gb-alert__card{animation:none}}`;

function showDialog(title: string, message: string | undefined, buttons: AlertButton[]) {
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }
  const cancel = buttons.find((button) => button.style === 'cancel');
  const actions = buttons.filter((button) => button !== cancel);
  const previousFocus = document.activeElement as HTMLElement | null;

  const overlay = document.createElement('div');
  overlay.className = 'gb-alert';
  const card = document.createElement('div');
  card.className = 'gb-alert__card';
  card.setAttribute('role', 'alertdialog');
  card.setAttribute('aria-modal', 'true');
  if (title) {
    const heading = document.createElement('p');
    heading.className = 'gb-alert__title';
    heading.id = 'gb-alert-title';
    heading.textContent = title;
    card.appendChild(heading);
    card.setAttribute('aria-labelledby', heading.id);
  }
  if (message) {
    const text = document.createElement('p');
    text.className = 'gb-alert__text';
    text.textContent = message;
    card.appendChild(text);
  }
  const row = document.createElement('div');
  row.className = 'gb-alert__buttons';
  card.appendChild(row);
  overlay.appendChild(card);

  let closed = false;
  const close = (button?: AlertButton) => {
    if (closed) return;
    closed = true;
    document.removeEventListener('keydown', onKey, true);
    overlay.remove();
    previousFocus?.focus?.();
    button?.onPress?.();
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') { event.preventDefault(); close(cancel); }
  };

  // A plain notice gets one OK button.
  const list: AlertButton[] = actions.length || cancel ? [...actions, ...(cancel ? [cancel] : [])] : [{ text: 'OK' }];
  list.forEach((button, index) => {
    const element = document.createElement('button');
    element.type = 'button';
    const kind = button.style === 'destructive' ? 'destructive' : button === cancel ? 'cancel'
      : index === 0 && actions.length === 1 ? 'primary' : '';
    element.className = `gb-alert__button${kind ? ` gb-alert__button--${kind}` : ''}`;
    element.textContent = button.text ?? 'OK';
    element.addEventListener('click', () => close(button));
    row.appendChild(element);
  });

  overlay.addEventListener('click', (event) => { if (event.target === overlay) close(cancel); });
  document.addEventListener('keydown', onKey, true);
  document.body.appendChild(overlay);
  (row.querySelector('button') as HTMLButtonElement | null)?.focus();
}

if (Platform.OS === 'web' && typeof window !== 'undefined' && typeof document !== 'undefined') {
  Alert.alert = (title: string, message?: string, buttons?: AlertButton[]) => {
    showDialog(title, message, buttons ?? []);
  };
}
