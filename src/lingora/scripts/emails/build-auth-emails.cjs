/**
 * Builds GrammarBay's branded auth emails for Supabase (sign-up, password reset,
 * magic link, email change, invite, re-authentication) from one shared layout.
 *
 *   node scripts/emails/build-auth-emails.cjs
 *
 * Output: supabase/templates/*.html (paste each into Supabase → Authentication →
 * Emails → Templates, together with the subject below) and
 * supabase/templates/preview.html with example values to look at in a browser.
 * The {{ .ConfirmationURL }}-style placeholders are filled in by Supabase.
 * Bilingual: German first, a short English version below. Table layout and
 * inline styles, so it looks right in Gmail, Outlook, Apple Mail and on phones.
 */
const fs = require('node:fs');
const path = require('node:path');

const out = path.join(__dirname, '../../supabase/templates');
const LOGO = 'https://grammarbay.com/grammarfirst/lingora/pwa-192.png';
const SITE = 'https://grammarbay.com';
const C = { navy: '#0F4C75', navyDark: '#0A3352', gold: '#F2B705', cream: '#F6F1E7', ink: '#1C2430', soft: '#5B6573', line: '#E6DFCF' };
const font = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const emails = [
  {
    file: 'welcome', subject: 'Willkommen bei GrammarBay! Bitte kurz bestätigen · Welcome aboard',
    preheader: 'Dein Konto ist bereit. Bestätige deine E-Mail, wann es dir passt.',
    title: 'Willkommen an Bord, Matrose!',
    intro: 'Dein GrammarBay-Konto ist angelegt und du kannst sofort lernen. Bitte bestätige bei Gelegenheit, dass diese E-Mail-Adresse dir gehört.',
    button: 'E-Mail bestätigen', url: '{{ .ConfirmURL }}',
    second: ['Das war ich nicht – Konto löschen', '{{ .DeleteURL }}'],
    extra: [['🧭', 'Dein Lernpfad wartet', 'Kurze Lektionen, jeden Tag ein Stück.'], ['🏴‍☠️', 'Dein Pirat', 'Sammle Edelsteine und kleide ihn im Shop ein.'], ['🤝', 'Echte Menschen', 'Finde Tandempartner in der Community.']],
    note: 'Du hast dich nicht bei GrammarBay angemeldet? Dann hat jemand deine Adresse benutzt. Tippe auf „Das war ich nicht“, dann wird das Konto sofort gelöscht.',
    en: ['Welcome aboard!', 'Your GrammarBay account is ready. Please confirm that this email address is yours. Not you? <a href="{{ .DeleteURL }}" style="color:#0F4C75;font-weight:800;">Delete the account →</a>', 'Confirm email'],
    noFile: true,
  },
  {
    file: 'confirmation', subject: 'Willkommen an Bord! Bestätige deine E-Mail · Welcome aboard',
    preheader: 'Ein Tipp, und dein Konto bei GrammarBay ist bereit.',
    title: 'Willkommen an Bord, Matrose!',
    intro: 'Schön, dass du da bist. Bestätige deine E-Mail-Adresse, dann ist dein GrammarBay-Konto bereit: Lektionen von A1 bis C2, dein eigener Pirat und Menschen, mit denen du üben kannst.',
    button: 'E-Mail bestätigen', url: '{{ .ConfirmationURL }}',
    extra: [['🧭', 'Dein Lernpfad wartet', 'Kurze Lektionen, jeden Tag ein Stück.'], ['🏴‍☠️', 'Dein Pirat', 'Sammle Edelsteine und kleide ihn im Shop ein.'], ['🤝', 'Echte Menschen', 'Finde Tandempartner in der Community.']],
    note: 'Du hast dich nicht bei GrammarBay angemeldet? Dann ignoriere diese E-Mail einfach, es wird kein Konto erstellt.',
    en: ['Welcome aboard!', 'Please confirm your email address to finish setting up your GrammarBay account.', 'Confirm email'],
  },
  {
    file: 'recovery', subject: 'Neues Passwort für GrammarBay · Reset your password',
    preheader: 'Setze dein Passwort mit einem Tipp zurück. Der Link gilt eine Stunde.',
    title: 'Passwort vergessen? Kein Problem.',
    intro: 'Selbst der beste Kapitän verliert mal seinen Schlüssel. Tippe auf den Knopf und wähle ein neues Passwort. Der Link gilt eine Stunde und funktioniert nur einmal.',
    button: 'Neues Passwort wählen', url: '{{ .ConfirmationURL }}',
    note: 'Du hast kein neues Passwort angefordert? Dann musst du nichts tun, dein bisheriges Passwort bleibt gültig.',
    en: ['Forgot your password?', 'Tap the button to choose a new password. The link is valid for one hour and works once.', 'Choose a new password'],
  },
  {
    file: 'magic_link', subject: 'Dein Anmeldelink für GrammarBay · Your sign-in link',
    preheader: 'Ein Tipp, und du bist angemeldet. Ganz ohne Passwort.',
    title: 'Hier ist dein Anmeldelink',
    intro: 'Tippe auf den Knopf, und du bist bei GrammarBay angemeldet, ganz ohne Passwort. Der Link gilt eine Stunde und funktioniert nur einmal.',
    button: 'Jetzt anmelden', url: '{{ .ConfirmationURL }}',
    note: 'Du wolltest dich nicht anmelden? Dann ignoriere diese E-Mail, ohne den Link passiert nichts.',
    en: ['Your sign-in link', 'Tap the button to sign in to GrammarBay, no password needed. The link is valid for one hour.', 'Sign in'],
  },
  {
    file: 'email_change', subject: 'Bestätige deine neue E-Mail-Adresse · Confirm your new email',
    preheader: 'Noch ein Tipp, dann nutzt GrammarBay deine neue Adresse.',
    title: 'Neue E-Mail-Adresse bestätigen',
    intro: 'Du möchtest deine Adresse bei GrammarBay von <strong>{{ .Email }}</strong> zu <strong>{{ .NewEmail }}</strong> ändern. Bestätige die Änderung mit einem Tipp.',
    button: 'Neue Adresse bestätigen', url: '{{ .ConfirmationURL }}',
    note: 'Das warst nicht du? Dann ignoriere diese E-Mail und ändere zur Sicherheit dein Passwort.',
    en: ['Confirm your new email', 'Tap the button to switch your GrammarBay address to {{ .NewEmail }}.', 'Confirm new email'],
  },
  {
    file: 'invite', subject: 'Du bist zu GrammarBay eingeladen · You’re invited',
    preheader: 'Jemand möchte mit dir Sprachen lernen.',
    title: 'Ahoi! Du bist eingeladen.',
    intro: 'Du wurdest zu GrammarBay eingeladen, der Sprach-App mit kurzen Grammatik-Lektionen, einem eigenen Piraten und echten Tandempartnern. Nimm die Einladung an und leg los, es ist kostenlos.',
    button: 'Einladung annehmen', url: '{{ .ConfirmationURL }}',
    note: 'Du kennst GrammarBay nicht und erwartest keine Einladung? Dann ignoriere diese E-Mail einfach.',
    en: ['You’re invited!', 'You have been invited to GrammarBay. Accept the invite to start learning, it’s free.', 'Accept invite'],
  },
  {
    file: 'reauthentication', subject: 'Dein Bestätigungscode für GrammarBay · Your code',
    preheader: 'Dein Code, um eine wichtige Änderung zu bestätigen.',
    title: 'Dein Bestätigungscode',
    intro: 'Gib diesen Code in GrammarBay ein, um die Änderung zu bestätigen:',
    code: '{{ .Token }}',
    note: 'Den Code nie weitergeben. GrammarBay fragt dich nie per Telefon oder Chat danach.',
    en: ['Your confirmation code', 'Enter this code in GrammarBay to confirm the change: {{ .Token }}', null],
  },
];

const button = (label, url, big = true) => `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;">
  <tr><td align="center" bgcolor="${C.gold}" style="border-radius:14px;border-bottom:4px solid #C99600;">
    <a href="${url}" target="_blank" style="display:inline-block;padding:${big ? '16px 34px' : '11px 22px'};font-family:${font};font-size:${big ? 17 : 15}px;font-weight:800;color:#2B2000;text-decoration:none;border-radius:14px;">${label}</a>
  </td></tr>
</table>`;

function render(mail) {
  const extra = mail.extra ? `
  <tr><td style="padding:8px 36px 4px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      ${mail.extra.map(([icon, head, text]) => `
      <tr>
        <td width="44" valign="top" style="padding:10px 0;font-size:26px;line-height:30px;">${icon}</td>
        <td valign="top" style="padding:10px 0;font-family:${font};">
          <div style="font-size:15px;font-weight:800;color:${C.ink};">${head}</div>
          <div style="font-size:14px;line-height:20px;color:${C.soft};">${text}</div>
        </td>
      </tr>`).join('')}
    </table>
  </td></tr>` : '';
  const action = mail.code ? `
  <tr><td align="center" style="padding:8px 36px 24px;">
    <div style="display:inline-block;padding:16px 28px;border-radius:14px;background:${C.cream};border:2px dashed ${C.navy};font-family:'SFMono-Regular',Menlo,Consolas,monospace;font-size:32px;font-weight:800;letter-spacing:8px;color:${C.navy};">${mail.code}</div>
  </td></tr>` : `
  <tr><td align="center" style="padding:8px 36px 8px;">${button(mail.button, mail.url)}</td></tr>
  <tr><td align="center" style="padding:10px 36px 20px;font-family:${font};font-size:12px;line-height:18px;color:${C.soft};">
    Der Knopf funktioniert nicht? Kopiere diesen Link in deinen Browser:<br>
    <a href="${mail.url}" style="color:${C.navy};word-break:break-all;">${mail.url}</a>
  </td></tr>${mail.second ? `
  <tr><td align="center" style="padding:0 36px 18px;">
    <a href="${mail.second[1]}" target="_blank" style="display:inline-block;padding:10px 20px;border:2px solid ${C.line};border-radius:12px;font-family:${font};font-size:14px;font-weight:800;color:${C.soft};text-decoration:none;">${mail.second[0]}</a>
  </td></tr>` : ''}`;
  const [enTitle, enText, enButton] = mail.en;
  return `<!doctype html>
<html lang="de" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${mail.subject}</title>
<style>
  @media (max-width:620px){ .card{width:100%!important;border-radius:0!important;} .pad{padding-left:22px!important;padding-right:22px!important;} }
  a{color:${C.navy};}
</style>
</head>
<body style="margin:0;padding:0;background:${C.cream};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${mail.preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.cream}" style="background:${C.cream};">
<tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" class="card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#FFFFFF;border-radius:22px;overflow:hidden;border:1px solid ${C.line};">
    <!-- Header: the bay at dusk with the GrammarBay pirate -->
    <tr><td align="center" bgcolor="${C.navy}" style="background:${C.navy};background-image:linear-gradient(180deg,${C.navy} 0%,${C.navyDark} 100%);padding:30px 24px 26px;">
      <img src="${LOGO}" width="84" height="84" alt="GrammarBay" style="display:block;border:0;border-radius:22px;margin:0 auto 12px;">
      <div style="font-family:${font};font-size:24px;font-weight:900;letter-spacing:0.3px;color:#FFFFFF;">Grammar<span style="color:${C.gold};">Bay</span></div>
      <div style="font-family:${font};font-size:13px;color:rgba(255,255,255,0.8);margin-top:4px;">Sprachen lernen, Schritt für Schritt</div>
    </td></tr>
    <tr><td style="height:6px;line-height:6px;font-size:0;background:${C.gold};">&nbsp;</td></tr>
    <!-- Message -->
    <tr><td class="pad" style="padding:34px 36px 10px;font-family:${font};">
      <h1 style="margin:0 0 12px;font-size:25px;line-height:31px;font-weight:900;color:${C.ink};">${mail.title}</h1>
      <p style="margin:0;font-size:16px;line-height:25px;color:${C.ink};">${mail.intro}</p>
    </td></tr>
    ${action}
    ${extra}
    <tr><td class="pad" style="padding:8px 36px 26px;font-family:${font};">
      <div style="padding:14px 16px;border-radius:12px;background:${C.cream};font-size:13px;line-height:20px;color:${C.soft};">🔒 ${mail.note}</div>
    </td></tr>
    <!-- English -->
    <tr><td class="pad" style="padding:0 36px 30px;font-family:${font};">
      <div style="border-top:1px solid ${C.line};padding-top:20px;">
        <div style="font-size:12px;font-weight:800;letter-spacing:1px;color:${C.navy};text-transform:uppercase;margin-bottom:6px;">English</div>
        <div style="font-size:15px;font-weight:800;color:${C.ink};margin-bottom:4px;">${enTitle}</div>
        <div style="font-size:14px;line-height:21px;color:${C.soft};">${enText}${enButton ? ` <a href="${mail.url}" style="color:${C.navy};font-weight:800;">${enButton} →</a>` : ''}</div>
      </div>
    </td></tr>
  </table>
  <!-- Footer -->
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="card" style="width:600px;max-width:600px;">
    <tr><td align="center" style="padding:20px 24px 8px;font-family:${font};font-size:12px;line-height:19px;color:${C.soft};">
      Ahoi und viel Spaß beim Lernen! Captain Salty und das GrammarBay-Team<br>
      <a href="${SITE}" style="color:${C.navy};font-weight:700;text-decoration:none;">grammarbay.com</a> ·
      <a href="${SITE}/grammarfirst/lingora/privacy" style="color:${C.soft};">Datenschutz</a> ·
      <a href="${SITE}/grammarfirst/lingora/imprint" style="color:${C.soft};">Impressum</a>
    </td></tr>
    <tr><td align="center" style="padding:0 24px 24px;font-family:${font};font-size:11px;line-height:17px;color:#9AA1AB;">
      Diese E-Mail wurde an {{ .Email }} gesendet, weil jemand diese Adresse bei GrammarBay angegeben hat.
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>
`;
}

fs.mkdirSync(out, { recursive: true });
const sample = { '{{ .ConfirmURL }}': 'https://grammarbay.com/grammarfirst/lingora/account-check?token=example&action=confirm', '{{ .DeleteURL }}': 'https://grammarbay.com/grammarfirst/lingora/account-check?token=example&action=delete', '{{ .ConfirmationURL }}': 'https://grammarbay.com/grammarfirst/lingora/auth/callback#example', '{{ .Token }}': '482915', '{{ .Email }}': 'matrose@example.com', '{{ .NewEmail }}': 'kapitaen@example.com' };
const previews = [];
const subjects = [];
for (const mail of emails) {
  const html = render(mail);
  if (mail.noFile) {
    // Sent by the signup-check edge function, not by Supabase Auth.
    const target = path.join(__dirname, '../../supabase/functions/signup-check/welcome.ts');
    fs.writeFileSync(target, `// Generated by scripts/emails/build-auth-emails.cjs – do not edit by hand.\nexport const welcomeSubject = ${JSON.stringify(mail.subject)};\nexport const welcomeHtml = ${JSON.stringify(html)};\n`);
  } else fs.writeFileSync(path.join(out, `${mail.file}.html`), html);
  subjects.push(`${mail.file}: ${mail.subject}`);
  const filled = Object.entries(sample).reduce((text, [key, value]) => text.split(key).join(value), html);
  previews.push(`<h2 style="font-family:sans-serif;margin:32px 0 8px;text-align:center">${mail.file} · Betreff: ${mail.subject}</h2><iframe style="width:100%;max-width:680px;height:1050px;border:0;display:block;margin:0 auto" srcdoc="${filled.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"></iframe>`);
}
fs.writeFileSync(path.join(out, 'subjects.txt'), subjects.join('\n') + '\n');
fs.writeFileSync(path.join(out, 'preview.html'), `<!doctype html><meta charset="utf-8"><title>GrammarBay emails</title><body style="background:#ddd;margin:0;padding:12px">${previews.join('')}</body>`);
console.log(`Wrote ${emails.length} templates to ${path.relative(process.cwd(), out)}`);
