# Wer trinkt?

Partyspiel im Browser. Der Host erstellt eine Runde, alle anderen kommen per Link, QR-Code oder Code dazu, ohne Anmeldung.

## Online stellen mit Render

1. Bei github.com anmelden, oben auf **+** und **New repository**. Name: `wer-trinkt`, dann **Create repository**.
2. Auf **uploading an existing file** klicken. Den INHALT dieses Ordners hineinziehen, also `server.js`, `spiel.js`, `fragen.js`, `package.json` und den ganzen Ordner `public`. Dann **Commit changes**.
3. Bei render.com mit GitHub anmelden, **New** und **Web Service** wählen, das Repository `wer-trinkt` auswählen.
4. Einstellungen: Language `Node`, Region `Frankfurt`, Build Command `npm install`, Start Command `npm start`, Instance Type `Free`.
5. Auf **Deploy** klicken und warten. Danach steht oben die Adresse der Seite.

Wichtig:
- `server.js` muss im Repository ganz oben liegen, nicht in einem Unterordner.
- Nur eine Instanz laufen lassen. Die Runden liegen im Arbeitsspeicher.
- Während einer Runde nichts neu hochladen, sonst ist sie weg.

## Auf dem eigenen Computer starten

Node.js ab Version 18 installieren, in diesem Ordner `npm start` ausführen und http://localhost:3000 öffnen.

## Etwas ändern

- Fragen: `fragen.js`
- Getränke und Gläser: `public/drinks.js`
- Bilder zu den Schätzfragen: `public/bilder.js`
- Silvester-Design an oder aus: `SAISON` in `public/app.js`
