# Bewerbungs-Website von Hattie Seraphim Schwarz

Reines HTML, CSS und JavaScript. Kein Baukasten, keine Cookies, kein Tracking.
Inhalte änderst du direkt auf der Website über den **Bearbeiten-Modus**.

## Aufbau der Website

- **Startseite:** Name, Über mich, Skills, zwei Kacheln zu Werdegang und Projekten, Hobbys, Kontakt.
- **Werdegang:** eigene Seite unter `…/#werdegang`. Auf dem Computer läuft sie beim Scrollen seitwärts, auf dem Handy untereinander.
- **Projekte:** eigene Seite unter `…/#projekte` als Kartenfächer. Jedes Projekt hat eine Detailseite, z. B. `…/#projekt-motorrad-telemetrie`.
- **Sprachen:** Deutsch, Englisch, Niederländisch, Italienisch, Französisch, Spanisch. Die Seite wählt automatisch die Sprache des Browsers; Besucher können oben umschalten.
  Für einen Link in einer bestimmten Sprache `?lang=` anhängen, z. B. `https://BENUTZERNAME.github.io/?lang=en` oder `…/?lang=nl#projekte`.
- Impressum und Datenschutz bleiben auf Deutsch (rechtlich maßgeblich).

## Was drin ist

| Datei | Wofür |
|---|---|
| `index.html` | die Website; alle Inhalte stehen unten im Block `<script id="inhalt">` |
| `style.css` | Aussehen der Website |
| `app.js` | Anzeige, Animationen, Projektseiten, Kontaktformular |
| `bearbeiten.js` | Bearbeiten-Modus (wird nur geladen, wenn du ihn aufrufst) |
| `impressum.html`, `datenschutz.html`, `legal.css` | Impressum und Datenschutz |
| `foto.jpg` | dein Porträt |
| `muster-hell.svg`, `muster-dunkel.svg` | Hintergrund mit Höhenlinien |
| `favicon.svg` | Symbol im Browser-Tab |
| `fonts/` | Schriftarten (lokal, kein Abruf bei Google) und ihre Lizenzen |
| `bilder/` | entsteht automatisch, wenn du Fotos hochlädst |
| `admin.json` | entsteht automatisch beim Einrichten; enthält deinen GitHub-Token **verschlüsselt** |

## Vor dem Hochladen

- [ ] In `impressum.html` und `datenschutz.html` die **grün markierten Stellen** ausfüllen und das `<span class="todo">` drumherum löschen.
- [ ] In `datenschutz.html` den Abschnitt zum Kontaktformular mit den Angaben von Web3Forms ergänzen (stehen auf web3forms.com).
- [ ] Texte gegenlesen. Impressum und Datenschutz sind Vorlagen und **keine Rechtsberatung**.

## 1. Hochladen auf GitHub Pages (kostenlos)

1. Bei [github.com](https://github.com) ein Konto anlegen, z. B. `hattie-schwarz`.
2. **+ → New repository**, Name `BENUTZERNAME.github.io`, Sichtbarkeit **Public**, **Create repository**.
3. **uploading an existing file** anklicken, alle Dateien **und den Ordner `fonts`** hineinziehen, **Commit changes**.
4. **Settings → Pages**: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`, **Save**.
5. Nach ein bis zwei Minuten ist die Seite unter `https://BENUTZERNAME.github.io` online.

## 2. Bearbeiten-Modus einrichten (einmalig)

Damit die Website Änderungen speichern darf, braucht sie einen Schlüssel von GitHub (Token):

1. Auf GitHub oben rechts auf dein Profilbild → **Settings** → ganz unten **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. Einstellen:
   - **Token name:** z. B. `Website bearbeiten`
   - **Expiration:** z. B. 1 Jahr
   - **Repository access:** *Only select repositories* → dein Repository `BENUTZERNAME.github.io`
   - **Permissions → Repository permissions → Contents:** *Read and write*
3. **Generate token** und den Token kopieren (er wird nur einmal angezeigt).
4. Deine Website mit `#bearbeiten` am Ende öffnen, also `https://BENUTZERNAME.github.io/#bearbeiten`.
5. Repository, Token und ein **eigenes Passwort** (mindestens 12 Zeichen) eingeben → **Einrichten und anmelden**.

Ab dann reicht: Adresse mit `#bearbeiten` öffnen und Passwort eingeben.
Der Token wird mit deinem Passwort verschlüsselt in `admin.json` gespeichert. Wähle deshalb ein langes Passwort, das du sonst nirgends nutzt.
Wenn der Token abläuft: einen neuen erstellen und im Anmeldefenster auf **Neu einrichten** klicken.

## 3. Inhalte bearbeiten

- Oben rechts öffnet sich ein Panel mit Reitern: **Start, Über mich, Werdegang, Projekte, Skills, Hobbys, Kontakt**.
- Oben im Panel wählst du die **Sprache der Texte** (DE, EN, NL, IT, FR, ES). Jede Sprache wird einzeln gepflegt. Leere Felder zeigen auf der Seite den deutschen Text; der steht grau im Feld als Vorlage.
- Jede Änderung siehst du sofort links auf der Seite. Erst **Speichern** veröffentlicht sie. Nach 1 bis 2 Minuten ist alles online.
- **Neue Station:** Reiter *Werdegang* → **+ Station hinzufügen** (kommt oben dazu). Jede Station kann Fotos bekommen; ohne Foto zeigt die Seite eine Kachel mit der Jahreszahl.
- **Neues Projekt:** Reiter *Projekte* → **+ Projekt hinzufügen**. Jedes Projekt hat:
  - eine Kurzbeschreibung für die Karte,
  - eine ausführliche Beschreibung für die eigene Projektseite (Absätze mit Leerzeile trennen),
  - **Fotos** mit Bildunterschrift. Fotos werden beim Hochladen verkleinert, Standortdaten werden entfernt.
  - Jedes Projekt hat einen eigenen Link, z. B. `…/#projekt-motorrad-telemetrie`. Den kannst du in Bewerbungen verschicken.
- **Projektseite aufbauen** (Reiter *Projekte*, Projekt aufklappen):
  1. **Bilderstrecke:** Fotos hinzufügen und zu jedem Bild ein paar Sätze schreiben. Auf dem Computer laufen die Bilder beim Scrollen von rechts nach links durch, auf dem Handy stehen sie untereinander.
  2. **Ergebnis:** größeren Text zum Ergebnis schreiben und ein **Ergebnisbild** hochladen. Beides steht unter der Bilderstrecke.
  3. **Titelbild für die Karte** auswählen (ein Bild der Strecke, das Ergebnisbild oder eine Grafik).
  4. **Dokumentation:** Mit dem Häkchen erscheint auf der Projektseite „Dokumentation anfragen“. Der Knopf füllt das Kontaktformular vor; die Dokumentation selbst wird nicht veröffentlicht.
- **Porträt ersetzen:** Reiter *Über mich* → **Foto ersetzen**.
- Gelöschte Fotos bleiben im Ordner `bilder/` liegen, werden aber nicht mehr angezeigt.

## 4. Kontaktformular freischalten

1. Auf [web3forms.com](https://web3forms.com) deine E-Mail-Adresse eingeben und den **Access Key** aus der Bestätigungsmail kopieren.
2. Website mit `#bearbeiten` öffnen → Reiter **Kontakt** → Schlüssel einfügen → **Speichern**.

Nachrichten aus dem Formular kommen dann per E-Mail an diese Adresse. Bis dahin bittet das Formular Besucher, direkt eine E-Mail zu schreiben.

## 5. Eigene Domain verbinden (z. B. hattie-schwarz.de)

1. Domain bei einem Anbieter kaufen (z. B. INWX, Strato, IONOS).
2. DNS-Einträge beim Anbieter:

   | Typ | Name | Wert |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | BENUTZERNAME.github.io |

3. GitHub: **Settings → Pages → Custom domain** eintragen, später **Enforce HTTPS** anhaken.
