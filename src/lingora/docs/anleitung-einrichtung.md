# Schritt für Schritt: Was du selbst einrichten musst

Reihenfolge: zuerst E-Mail (A), dann Sicherheit (B), dann Stripe (C), zum Schluss Rechtliches (D).
Geheime Schlüssel (API-Keys, Passwörter) nie in den Chat schreiben, nur direkt in Supabase/Stripe eintragen.
Die Menünamen können sich bei den Anbietern leicht ändern; gemeint ist jeweils der beschriebene Bereich.

---

## A. Gebrandete E-Mails mit eigenem Absender (ca. 25 Min.)

### A1. Resend-Konto und Domain
1. Öffne **resend.com** → „Sign up“ → mit deiner E-Mail registrieren.
2. Links **Domains** → **Add Domain** → `grammarbay.com` eingeben, Region **EU (Ireland)** wählen → **Add**.
3. Resend zeigt jetzt 3–4 DNS-Einträge (Typ **MX**, **TXT** für SPF, **TXT** für DKIM `resend._domainkey`, optional DMARC). Tab offen lassen.

### A2. DNS-Einträge in Cloudflare
1. Öffne **dash.cloudflare.com** → Domain **grammarbay.com** → links **DNS → Records**.
2. Für jeden Eintrag aus Resend: **Add record** → Typ, Name und Inhalt genau abschreiben (Kopieren-Knopf bei Resend nutzen) → Proxy-Status **DNS only** (graue Wolke) → **Save**.
3. Zurück zu Resend → **Verify DNS Records**. Nach einigen Minuten steht dort **Verified** (kann bis zu 1 Stunde dauern).

### A3. API-Schlüssel bei Resend
1. Resend → **API Keys** → **Create API Key** → Name `supabase-smtp`, Berechtigung **Sending access**, Domain `grammarbay.com` → **Add**.
2. Den Schlüssel (`re_…`) kopieren. Er wird nur einmal angezeigt.

### A4. SMTP in Supabase eintragen
1. Öffne **supabase.com/dashboard** → Projekt **GrammarBay** (`lwulcoheyhqtgrsxtnpk`).
2. Links **Authentication** → **Emails** → Reiter **SMTP Settings** → **Enable Custom SMTP** einschalten.
3. Eintragen:
   - Sender email: `ahoi@grammarbay.com`
   - Sender name: `GrammarBay`
   - Host: `smtp.resend.com`
   - Port: `465`
   - Username: `resend`
   - Password: der Schlüssel `re_…` aus A3
4. **Save**.

### A5. Die 6 Vorlagen einfügen
Die Dateien liegen im Repo unter `src/lingora/supabase/templates/` (auf GitHub: Datei öffnen → **Raw** → alles markieren und kopieren).

1. Supabase → **Authentication** → **Emails** → Reiter **Templates**.
2. Für jede Vorlage: links auswählen → **Subject** ersetzen → im Feld **Body** alles löschen und den Inhalt der HTML-Datei einfügen → **Save**.

| Vorlage | Datei | Betreff |
|---|---|---|
| Confirm signup | `confirmation.html` | Willkommen an Bord! Bestätige deine E-Mail · Welcome aboard |
| Invite user | `invite.html` | Du bist zu GrammarBay eingeladen · You’re invited |
| Magic Link | `magic_link.html` | Dein Anmeldelink für GrammarBay · Your sign-in link |
| Change Email Address | `email_change.html` | Bestätige deine neue E-Mail-Adresse · Confirm your new email |
| Reset Password | `recovery.html` | Neues Passwort für GrammarBay · Reset your password |
| Reauthentication | `reauthentication.html` | Dein Bestätigungscode für GrammarBay · Your code |

### A6. Adressen für die Links
1. Supabase → **Authentication** → **URL Configuration**.
2. **Site URL**: `https://grammarbay.com/grammarfirst/lingora`
3. **Redirect URLs** → **Add URL**: `https://grammarbay.com/**` → **Save**.

### A7. Testen
1. In einem privaten Browserfenster auf grammarbay.com ein neues Konto mit einer zweiten E-Mail-Adresse anlegen → die Willkommens-Mail sollte innerhalb einer Minute kommen.
2. Abmelden → **Passwort vergessen** → Mail kommt, Link öffnet die App.
3. Landet etwas im Spam: in Resend → **Logs** nachsehen und mir Bescheid geben.

---

## B. Sicherheit (ca. 5 Min.)

### B1. Supabase: geleakte Passwörter blockieren
Supabase → **Authentication** → **Policies** (oder **Settings → Password security**) → **Leaked password protection** einschalten → **Save**.
(Je nach Supabase-Tarif nur im Pro-Plan verfügbar – dann überspringen.)

### B2. Vercel: Zwei-Faktor-Anmeldung
**vercel.com** → oben rechts Profilbild → **Account Settings** → **Authentication** → **Two-Factor Authentication** → mit einer Authenticator-App (z. B. Google Authenticator, 1Password) einrichten. Die Wiederherstellungscodes sicher aufbewahren.

### B3. Support-Adresse (gratis)
1. Cloudflare → grammarbay.com → **Email** → **Email Routing** → **Get started**.
2. Adresse `hilfe@grammarbay.com` anlegen → Ziel: dein normales Postfach → bestätigen.
(Falls Cloudflare meldet, dass schon MX-Einträge von Resend existieren: Resend nutzt dafür eine Unterdomain `send.grammarbay.com`, das passt zusammen. Sonst kurz bei mir melden.)

---

## C. Stripe für GrammarBay Plus (ca. 30 Min.)

### C1. Konto
1. **stripe.com** → **Start now** → registrieren.
2. **Konto aktivieren**: Land, Rechtsform (z. B. Einzelunternehmen), Name, Adresse, Bankkonto (IBAN), Ausweis. Bis das fertig ist, kannst du im **Testmodus** schon alles einrichten.

### C2. Produkt und Preis
1. Stripe → **Produktkatalog** → **Produkt hinzufügen**.
2. Name: `GrammarBay Plus`, Beschreibung: `Exklusive Piraten-Skins, doppelte Edelsteine und mehr KI-Gespräche.`
3. Preis: **Wiederkehrend**, **4,99 EUR**, Abrechnungszeitraum **Jährlich** → **Produkt speichern**.

### C3. Payment Link
1. Im Produkt → **Payment Link erstellen** (oder **Zahlungslinks → Neu**).
2. Bei **Nach der Zahlung** → **Weiterleitung auf Ihre Website**: `https://grammarbay.com/grammarfirst/lingora/plus`
3. Optional: **Promotion-Codes zulassen** anhaken (für Gutscheine).
4. **Link erstellen** → die Adresse (`https://buy.stripe.com/…`) kopieren → **an mich schicken** (das ist kein Geheimnis).

### C4. Kundenportal (damit Mitglieder selbst kündigen können)
1. Stripe → **Einstellungen** (Zahnrad) → **Billing** → **Kundenportal**.
2. **Abonnements kündigen** erlauben → **Speichern**.
3. Den Link **Kundenportal-Link** (`https://billing.stripe.com/p/login/…`) kopieren → **an mich schicken**.

### C5. Webhook (damit Plus nach der Zahlung automatisch aktiv wird)
1. Stripe → **Entwickler** → **Webhooks** → **Endpunkt hinzufügen**.
2. Endpunkt-URL: `https://lwulcoheyhqtgrsxtnpk.supabase.co/functions/v1/stripe-webhook`
3. Ereignisse auswählen: `checkout.session.completed`, `invoice.paid`, `customer.subscription.deleted` → **Endpunkt hinzufügen**.
4. Im Endpunkt → **Signaturgeheimnis** → **Anzeigen** → `whsec_…` kopieren (geheim!).

### C6. Eingeschränkter API-Schlüssel
1. Stripe → **Entwickler** → **API-Schlüssel** → **Eingeschränkten Schlüssel erstellen**.
2. Name `grammarbay-webhook`; bei **Subscriptions** → **Lesen**; alles andere **Keine** → **Schlüssel erstellen**.
3. `rk_…` kopieren (geheim!).

### C7. Die zwei Geheimnisse in Supabase
1. Supabase → **Edge Functions** → **Secrets** (oder **Project Settings → Edge Functions**).
2. **Add new secret**:
   - Name `STRIPE_WEBHOOK_SECRET`, Wert `whsec_…`
   - Name `STRIPE_SECRET_KEY`, Wert `rk_…`
3. **Save**. Die Funktion `stripe-webhook` ist schon aktiv und nutzt sie sofort.

### C8. Steuern
Stripe → **Einstellungen** → **Tax** → **Stripe Tax aktivieren** → Firmensitz angeben. Im Produkt den Steuercode **„Digitale Dienstleistungen / SaaS“** wählen.

### C9. Testen
1. Oben in Stripe **Testmodus** einschalten und C2–C7 dort einmal durchspielen (Testmodus hat eigene Links und Schlüssel).
2. Mit Testkarte `4242 4242 4242 4242`, beliebiges Datum in der Zukunft, beliebige CVC bezahlen.
3. In der App sollte nach ~1 Minute ✦ PLUS erscheinen. Danach auf **Live** umschalten, C3–C7 im Live-Modus wiederholen und mir die Live-Links schicken.

---

## D. Rechtliches (vor dem ersten Verkauf)

1. **Impressum**: vollständiger Name, Postadresse, E-Mail. Schick mir die Angaben, ich trage sie in `/imprint` ein.
2. **Datenschutz**: Stripe (Zahlung) und Resend (E-Mail-Versand) als Dienstleister ergänzen – ich formuliere das, sobald beides eingerichtet ist.
3. **AGB/Widerruf**: Für EU-Kunden gilt bei digitalen Abos ein 14-tägiges Widerrufsrecht. Beim Kauf muss man zustimmen, dass die Leistung sofort beginnt. Am besten einmal von einer Anwältin/einem Anwalt oder einem Online-Rechtstext-Dienst (z. B. IT-Recht Kanzlei, eRecht24) prüfen lassen.

---

## Was du mir am Ende schicken musst
- Payment Link (`https://buy.stripe.com/…`)
- Kundenportal-Link (`https://billing.stripe.com/p/login/…`)
- Impressumsangaben

Dann schalte ich den Kaufen-Knopf frei und passe Impressum und Datenschutz an.
