# GrammarBay Plus – Konzept und Einrichtung

## Grundidee

**Lernen ist und bleibt komplett gratis.** Alle Lektionen von A1 bis C2, alle Sprachen, Wiederholungen, Niveautests und die Community, ohne Tageslimit und ohne Werbung. GrammarBay Plus verkauft keine Lerninhalte, sondern **Extras und Spaß**: Wer die App mag, unterstützt sie für weniger als ein Kaffee im Jahr und bekommt dafür sichtbare Belohnungen.

- **Preis:** 4,99 € pro Jahr, ein einziger Plan, jährlich verlängert, jederzeit kündbar.
- **Warum so günstig:** Bei 4,99 € überlegt niemand lange. Ziel ist eine hohe Umwandlungsrate (Ziel: 3–5 % der aktiven Konten) statt wenige teure Abos. Der Preis passt zum Versprechen „Lernen ist gratis“.
- **Kein Testzeitraum nötig:** Der Preis ist so niedrig, dass ein Gratismonat nur Komplexität bringt.

## Was Plus freischaltet (alles schon in der App)

| | Gratis | Plus |
|---|---|---|
| Alle Lektionen A1–C2, alle Sprachen | ✓ | ✓ |
| Wortstationen, Wiederholungen, Niveautests | ✓ | ✓ |
| Partner, Chats, Forum, Live-Räume | ✓ | ✓ |
| KI-Gesprächspartner | 10 pro Tag | 150 pro Tag |
| Edelsteine und Saison-Belohnungen | ×1 | ×2 |
| Exklusive Piraten-Skins und Ausrüstung | – | ✓ |
| ✦ PLUS-Abzeichen im Profil | – | ✓ |

**Plus-Skins (12 Stück):** Plus-Kapitänsmantel, goldener Kapitänsmantel, königlicher Purpurmantel, Diamantsäbel, Regenbogen-Papagei, schneeweißer Papagei, Lagunen-Streifen, Meerglas-Halstuch, Sonnenhut, Rettungshelm, Lesebrille, Hintergrund „Auf dem Schiffsdeck“. Neue Plus-Skins jede Saison halten das Abo frisch (z. B. Weihnachtsmütze im Dezember, Osterhase-Papagei im Frühling).

## Wo Plus in der App auftaucht

Unaufdringlich, nie als Sperre vor dem Lernen:

1. **Startseite:** eine kleine blaue Plus-Karte unter „Quests & mehr“.
2. **Piratenshop:** Karte „Plus-Skins für deinen Piraten“ oben; tippt man ein Plus-Teil an, öffnet sich die Plus-Seite.
3. **Profil → Menü:** Eintrag „✦ GrammarBay Plus“.
4. **Einstellungen:** Knopf „✦ GrammarBay Plus“.
5. **KI-Partner:** Hinweis auf Plus, wenn die 10 Gratis-Gespräche des Tages aufgebraucht sind.

Mitglieder sehen die Karten nicht mehr, dafür ✦ PLUS im Profil und die Plus-Teile im Shop als „gratis“.

## Ideen für später

- **Familien-/Klassen-Plus** (z. B. 14,99 € pro Jahr für bis zu 6 Konten) für Schulen und Tandem-Gruppen.
- **Plus verschenken:** Gutschein-Code über einen zweiten Stripe-Link.
- **Saison-Skin-Drops:** jede Saison 2–3 neue Plus-Teile.
- **Streak-Schutz:** einmal pro Woche ein verpasster Tag gratis.

## Einrichten (du, ca. 30–45 Minuten)

1. **Stripe-Konto** auf stripe.com anlegen und verifizieren (Firmen-/Einzelunternehmerdaten, Bankkonto).
2. **Produkt „GrammarBay Plus“** mit einem Preis: **4,99 € jährlich, wiederkehrend**.
3. **Payment Link** für diesen Preis erstellen. Unter „Nach der Zahlung“ → Weiterleitung auf `https://grammarbay.com/grammarfirst/lingora/plus`.
4. **Kundenportal** aktivieren (Einstellungen → Billing → Customer portal: Kündigen erlauben) und den Portal-Link kopieren.
5. Mir beide Links schicken (oder in `src/features/plus/config.ts` bei `yearly.url` und `manageUrl` eintragen). Sobald `yearly.url` gefüllt ist, erscheint der Kaufen-Knopf.
6. In Stripe → Entwickler → Webhooks einen Endpunkt anlegen:
   `https://lwulcoheyhqtgrsxtnpk.supabase.co/functions/v1/stripe-webhook`
   Ereignisse: `checkout.session.completed`, `invoice.paid`, `customer.subscription.deleted`.
7. Einen **eingeschränkten API-Schlüssel** erstellen (nur Leserecht auf Subscriptions) und zusammen mit dem Webhook-Secret in Supabase hinterlegen: Supabase → Edge Functions → Secrets: `STRIPE_WEBHOOK_SECRET=whsec_…`, `STRIPE_SECRET_KEY=rk_…`. Diese Schlüssel bitte nie in den Chat schreiben.
8. Die Funktion `stripe-webhook` ist bereits in Supabase aktiv (JWT-Prüfung aus, sie prüft Stripes Signatur selbst). Sie wartet nur noch auf die beiden Secrets.
9. **Stripe Tax** einschalten (Umsatzsteuer/MWST automatisch, wichtig bei Kunden in der EU).
10. Zuerst im **Testmodus** mit der Testkarte 4242 4242 4242 4242 prüfen, dann live schalten.

### So funktioniert es technisch

- Die App hängt die Benutzer-ID als `client_reference_id` an den Payment Link.
- Nach der Zahlung ruft Stripe den Webhook auf. Er trägt die Mitgliedschaft in `plus_members` ein (Ablauf = Ende des bezahlten Jahres + 2 Tage Kulanz).
- Verlängerungen (`invoice.paid`) schieben das Ablaufdatum weiter, eine Kündigung beendet Plus zum Jahresende.
- Die App kann `plus_members` nur lesen. Schreiben darf nur der Server.

### Plus von Hand vergeben (Tests, Freunde, Gewinnspiele)

```sql
insert into public.plus_members (user_id, tier, source, expires_at)
values ('<user-id>', 'plus', 'promo', now() + interval '1 year')
on conflict (user_id) do update set tier = excluded.tier, source = excluded.source, expires_at = excluded.expires_at;
```

## Gebrandete E-Mails (Registrierung, Passwort vergessen, …)

Die Vorlagen liegen in `supabase/templates/` (Erzeugung: `node scripts/emails/build-auth-emails.cjs`, Vorschau: `supabase/templates/preview.html`). Deutsch zuerst, darunter kurz Englisch, Pirat und Farben von GrammarBay, funktioniert in Gmail, Outlook, Apple Mail und am Handy.

| Vorlage in Supabase | Datei | Betreff |
|---|---|---|
| Confirm signup | `confirmation.html` | Willkommen an Bord! Bestätige deine E-Mail · Welcome aboard |
| Reset password | `recovery.html` | Neues Passwort für GrammarBay · Reset your password |
| Magic link | `magic_link.html` | Dein Anmeldelink für GrammarBay · Your sign-in link |
| Change email address | `email_change.html` | Bestätige deine neue E-Mail-Adresse · Confirm your new email |
| Invite user | `invite.html` | Du bist zu GrammarBay eingeladen · You’re invited |
| Reauthentication | `reauthentication.html` | Dein Bestätigungscode für GrammarBay · Your code |

**Einrichten (du, ca. 20 Minuten):**

1. **Eigener E-Mail-Versand (SMTP)** – Pflicht für den Echtbetrieb: Der eingebaute Supabase-Versand schickt nur wenige Mails pro Stunde und landet oft im Spam. Empfehlung: **Resend** (resend.com, 3000 Mails/Monat gratis).
   - Bei Resend die Domain `grammarbay.com` hinzufügen und die angezeigten DNS-Einträge (SPF, DKIM, optional DMARC) in **Cloudflare** eintragen.
   - In Supabase → Authentication → Emails → SMTP Settings: Host `smtp.resend.com`, Port `465`, Benutzer `resend`, Passwort = Resend-API-Schlüssel, Absender `GrammarBay <ahoi@grammarbay.com>`.
2. In Supabase → Authentication → Emails → **Templates** jede Vorlage öffnen, den Betreff aus der Tabelle eintragen und den Inhalt der passenden HTML-Datei einfügen.
3. Supabase → Authentication → **URL Configuration**: Site URL `https://grammarbay.com/grammarfirst/lingora`, und unter Redirect URLs `https://grammarbay.com/**` erlauben.
4. Testen: neues Konto anlegen, „Passwort vergessen“ ausprobieren.

## Damit es professionell wird – Checkliste

- [ ] Stripe einrichten (oben) und mir Payment Link + Portal-Link geben.
- [ ] Resend + DNS in Cloudflare, SMTP in Supabase, Vorlagen einfügen.
- [ ] Supabase: „Leaked password protection“ einschalten (Authentication → Policies).
- [ ] Vercel: Zwei-Faktor-Anmeldung für dein Konto.
- [ ] Impressum mit vollständigem Namen und Adresse (Pflicht bei kostenpflichtigem Angebot).
- [ ] AGB und Datenschutz um Plus/Stripe/Resend ergänzen und juristisch prüfen lassen (Widerrufsrecht für digitale Inhalte in der EU!).
- [ ] Eine Support-Adresse, z. B. `hilfe@grammarbay.com` (Cloudflare Email Routing leitet gratis an dein Postfach weiter).
- [ ] In den nativen iOS-/Android-Apps müssen digitale Abos über Apple/Google laufen. Der Stripe-Weg gilt für die Web-App.
