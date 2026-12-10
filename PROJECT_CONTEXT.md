# Meine Lernwelt – Projektkontext

**Aktueller abgeglichener Stand: 2026-12-10, App-Version 1.23.7 (main).**

Erstmalige Dokumentation: 2026-12-07, App-Version 1.20.17.
Diese Datei beschreibt die dauerhaften Ziele, Entscheidungen und Arbeitsregeln. Der aktuelle Code ist die maßgebliche Quelle für Implementierungsdetails; README.md enthält die Versionshistorie. Bei Widersprüchen aktuelle Implementierung und jüngste Änderungswünsche prüfen, nicht stillschweigend alte Regeln wiederherstellen. Als historisch gekennzeichnete Abschnitte dienen der Nachvollziehbarkeit; für die aktuellen Buchstabenregeln gilt der Abschnitt „Erweiterung: Buchstabenteams in L1–L5“ einschließlich der dort dokumentierten Folgeänderungen.

## Ziel und pädagogische Leitlinien
- Deutschsprachige Lernspiel-PWA für Kindergarten- und Vorschulkinder, ungefähr 3–6 Jahre. Ausgangspunkt: spielerisches Lernen von Buchstaben, ersten Wörtern, Mengen, Rechnen, Aufmerksamkeit, Gedächtnis und logischem Denken.
- Kinder sollen möglichst selbstständig spielen können, auch ohne lesen zu können. Wenig Text, eindeutige Symbole, große Touchflächen, gesprochene Anweisungen auf Wunsch.
- Kurze, überschaubare Runden; Lernen und Erfolgserlebnis vor Nutzungsdauer. Keine Werbung, Kaufanreize, täglichen Pflichtserien oder künstlichen Verlustdruck hinzufügen. Neue Belohnungsmechaniken hinsichtlich übermäßiger Bindung kritisch prüfen.
- Schwierigkeitsstufen 1–5 je Spiel frei wählbar, nicht dauerhaft im Profil festgelegt.
- Fehler freundlich und unmittelbar rückmelden; bereits verdiente Sterne nicht wegnehmen.

## Technik und Dateien
- Repository: https://github.com/phossba/Meine-Lernwelt (main); statische Bereitstellung über GitHub Pages.
- Vanilla HTML/CSS/JavaScript, kein Build-System erforderlich. Installierbare PWA; Android/Chrome und Nutzung vom Homescreen besonders wichtig.
- index.html: Einstieg; app.js: Spiele, Navigation, Daten, Audio und Elternbereich; style.css: Gestaltung; manifest.webmanifest und icons/: Installation; sw.js: Offline-Cache und Updates; sounds/: lokale Tonaufnahmen samt CREDITS.md; zauberkarte.webp: illustrierter Zauberweg.
- localStorage-Schlüssel `meine-lernwelt-v1`; Profile, Fortschritte, Einstellungen, Tagesnutzung und Statistiken lokal. Keine bestehenden Daten bei Updates löschen oder inkompatibel ändern. Keine personenbezogenen Daten in das öffentliche Repository aufnehmen.
- Sprachsynthese über verfügbare deutsche Gerätestimmen (hochwertige/natürliche Stimmen bevorzugen, Eltern können Stimme wählen). Je nach Stimme kann Internet erforderlich sein; lokale Safari-Aufnahmen funktionieren offline.
- APP_VERSION in app.js und CACHE in sw.js müssen bei funktionalen Releases zusammenpassen. Weitere Versionsreferenzen in index.html und anderen Dateien prüfen; README.md um Änderungsnotiz ergänzen. Neue Offline-Ressourcen in ASSETS aufnehmen. Zauberkarte wird separat bei erfolgreichem Laden gecacht.
- Versionsnummer muss die tatsächlich laufende Version anzeigen, auch nach Aktualisierung der installierten PWA.

## UX und Audio
- Startseite mit bis zu acht farblich unterscheidbaren, schlichten plastischen Spielkacheln; kein überladener Hintergrund. Symbole und Layout bei Änderungen konsistent halten.
- Levelauswahl mit fünf Punkten (gefüllt entsprechend der Schwierigkeit), Sternwert und Medaille für abgeschlossene Stufen.
- Zurück aus dem Spiel führt zur Levelauswahl, von dort zur Startseite. Vorleseknopf im Spiel bleibt gut erreichbar.
- Tonschalter betrifft automatische Sprachansagen, nicht richtig/falsch-Feedback und nicht die manuelle Vorlesefunktion. Beim Einschalten nur kurzer Bestätigungston. Geräuschesafari spielt Zielgeräusche unabhängig von der Spracheinstellung automatisch ab.
- Kurze freundliche positive und negative Feedbacktöne; Rundenabschluss mit Feuerwerk/Konfetti, Rücksicht auf reduzierte Bewegung. Bestehende Animationen nicht unnötig intensivieren.
- Seit v1.23.5 normales großes I ohne eigens gezeichnete Querbalken; stattdessen kleines lateinisches l in grundschulnaher Form mit dezentem, nach rechts gebogenem Fuß. Gilt für alle Buchstabenanzeigen im Buchstabendetektiv L1–5 einschließlich Wort-/Teamsteinen, Leseoptionen und Drag-Vorschau, Buchstaben-Memory L5 sowie Luftballonjagd L3/L5 (dort derzeit nur Großbuchstaben). Nur visuelle Darstellung; echte Zeichen, Sprache, Auswertung und übrige Buchstaben unverändert. Ohne externe Schriftdatei, auch offline. Ersetzt die I-Darstellung aus v1.23.3–1.23.4. Seit v1.23.6 orientiert sich die Form des kleinen l optisch am kräftigen Stamm und abgerundeten unteren Abschluss des kleinen t, ohne dessen Querstrich und mit der höheren l-Oberlänge. Senkrechte Strichstärke .16em, Fußstärke .14em, Gesamtbreite .30em, Höhe .74em, dezenter gebogener Fuß (Radius .19em). Größen und Farbe skalieren mit der umgebenden Schrift; Grundlinie unverändert. Ziel ist ein harmonisches Schriftbild auch innerhalb von Wörtern wie Salat.
- Symbole für Links/Rechts und Steuerpfeile als optisch gleich große SVGs. Mobile Layouts möglichst kompakt und ohne unnötiges Scrollen.

## Spiele und aktuelle Regeln
Alle Spiele haben fünf Level. Normalerweise zehn Aufgaben pro Runde; Memory zählt Paare, Roboterweg fünf Schätze. Bei Änderungen die bestehenden Regeln anderer Spiele erhalten.

| Spiel (ID) | L1 | L2 | L3 | L4 | L5 |
|---|---|---|---|---|---|
| Buchstabendetektiv (letters) | Einzelbuchstaben/Teams, Groß/Klein gemischt | zwei Einheiten je Aufgabe | Wortanfänge als Einzelbuchstaben/Teams | Wörter bauen und lesen mit Teams, nur Großbuchstaben | Wörter bauen und lesen mit Teams, normale Groß-/Kleinschreibung |
| Zählmeister (count) | gruppiert 4–10 | gruppiert 8–14 | gruppiert 12–20 | Mengen 3–12 vergleichen | bis 10 ergänzen |
| Rechenzwerge (math) | Plus mit Bildern ohne Zahlen | Plus mit Bildern | Plus/Minus mit Bildern | Plus/Minus ohne Bilder | fehlender zweiter Operand |
| Memory (memory) | 4 Bildkarten | 6 Bildkarten | 8 Bildkarten | 12 Bildkarten | 16 Karten: Groß-/Kleinbuchstabenpaare |
| Suchdetektiv (search) | gleiches Bild | ähnliche Bilder | anderes Bild | Bildpaare in Reihenfolge | abweichendes Zeichen |
| Luftballonjagd (balloon) | alle roten Ballons | Farbe | Buchstabe | Zahl | Farbe und Buchstabe |
| Roboterweg (robot) | 3×3 direkt | 5×5 direkt | 3×3 Pfeilplan | 4×4 mit Hindernissen | 5×5 mit Hindernissen |
| Geräuschesafari (safari) | 1 Ton / 3 Bilder | 1 / 6 | 2 / 6 | 3 / 6 | 4 / 6 |

### Besondere Spielregeln
- Buchstaben L1 und L3: zehn unterschiedliche Ziele (Einzelbuchstaben/Teams) pro Runde; L2: 20 unterschiedliche Ziele in zehn Zweieraufgaben (Groß-/Kleinschreibung zählt als derselbe Buchstabe). L4/L5: zehn unterschiedliche Zielwörter über beide Aufgabenarten hinweg; einzelne Buchstaben innerhalb von Wörtern und Antwortalternativen dürfen sich wiederholen.
- Buchstaben L4/L5: je fünf Aufgaben pro Runde in den Modi Wörterbauen und Lesen, gemischt. Groß-/Kleinschreibung entsprechend Level erhalten.
- Zählen: übersichtliche gleichmäßige Gruppen, Vergleichssymbole groß und vertikal gruppiert; L5 Zehnerfeld plus passende Ergänzungsrechnung.
- Rechnen: regulärer Ergebnisraum L1 bis 5, sonst bis 10; gezielte Verdopplungen bei 50 % der Additionsauswahl (L1 bis 2+2, sonst bis 6+6). Subtraktion nur 1–3 abziehen. L5 Lücke ausschließlich im zweiten Operanden.
- Suchdetektiv: keine unnötigen erklärenden Symbolzeilen in L3/L5; Vorlesen weiterhin möglich. Ersetzt den früheren Musterprofi.
- Ballons: Geschwindigkeit innerhalb jeder Runde linear bis etwa doppelt so schnell beim zehnten Treffer. Falscher Ballon reduziert nur Rundenfortschritt um einen Schritt (Minimum 0), niemals bereits verdiente Sterne.
- Roboter: L1/L2 direkte Steuerung, L3–5 Pfeilfolge planen und starten. Einzelne Befehle durch Antippen löschen. Konfiguration (Raster, minimale/maximale Weglänge, Hindernisse): L1 (3,1,3,0), L2 (5,2,6,0), L3 (3,2,4,0), L4 (4,3,5,2), L5 (5,4,7,4). Alle Aufgaben lösbar. Nach Schatz bleibt Roboter innerhalb der Runde am erreichten Feld; neue Runde startet zufällig.
- Safari: 15 echte lokale Geräusche: Hund, Frosch, Glocke, Vogel, Feuerwerk, Katze, Trompete, Polizeisirene (deutsches Martinshorn), Kuh, Affe, Violine, tickende Uhr, Niesen, Toilettenspülung, Elefant. Pegel kindgerecht, Feuerwerk leiser, kurze Ausschnitte mit sanften Übergängen und Pausen. Quellen/Lizenzen in sounds/CREDITS.md dokumentieren.
- Safari L1/L2: zehn unterschiedliche Zielgeräusche pro Runde. L2–5: zwischen unmittelbar aufeinanderfolgenden Aufgaben drei oder vier der sechs Auswahlbilder austauschen (50/50), übrige behalten, Positionen mischen. L3–5: keine unmittelbare Wiederholung eines Zielgeräuschs aus der vorherigen Aufgabe; innerhalb einer Sequenz unterschiedliche Geräusche, Reihenfolge beim Antworten beachten. Genügend zulässige Ziele garantieren. Manuelle Wiederholung möglich; Antworten erst nach Wiedergabe freigeben.

## Wortschatzerweiterung: Buchstabendetektiv (historischer Stand v1.21.0)

Historischer Wortschatz v1.21.0: 145 Wörter (46 bisherige, 99 neue). Falter 🦋 und Traube 🍇 wurden entfernt. Seit v1.23.0 umfasst der aktuelle Wortschatz 148 Wörter (die folgenden 145 unverändert, zusätzlich 🪼 Qualle, 🕷️ Spinne und 🐴 Pferd). Die nachstehenden historischen Aufgabenregeln wurden teilweise durch v1.22.0 und v1.23.0 ersetzt.

### Vollständige Wort-Emoji-Liste zum Stand v1.21.0 (145 Wörter)
- **Beibehalten (46):** 🐱 Katze, 🐶 Hund, 🐭 Maus, 🐟 Fisch, 🐻 Bär, 🦁 Löwe, 🐸 Frosch, 🐰 Hase, 🦊 Fuchs, 🐼 Panda, 🐯 Tiger, 🦓 Zebra, 🐘 Elefant, 🦉 Eule, 🐝 Biene, 🐦 Vogel, 🦒 Giraffe, 🍎 Apfel, 🍐 Birne, 🍌 Banane, 🍋 Zitrone, 🍒 Kirsche, 🥝 Kiwi, 🥕 Karotte, 🍞 Brot, 🥚 Ei, 🧃 Saft, 🚗 Auto, 🚲 Fahrrad, 🚌 Bus, 🚆 Zug, 🚀 Rakete, 🌙 Mond, ☀️ Sonne, ⭐ Stern, 🌹 Rose, 🌳 Baum, 🏠 Haus, ⚽ Ball, 👑 Krone, 🧢 Mütze, 🕯️ Kerze, 🛏️ Bett, 🚪 Tür, 📕 Buch, 🧦 Socke.
- **Neu – Tiere (19):** 🐬 Delfin, 🦕 Dino, 🦔 Igel, 🦏 Nashorn, 🐒 Affe, 🐐 Ziege, 🐌 Schnecke, 🦆 Ente, 🐋 Wal, 🐀 Ratte, 🦄 Einhorn, 🐺 Wolf, 🦙 Lama, 🦭 Robbe, 🐄 Kuh, 🐖 Schwein, 🐑 Schaf, 🦀 Krabbe, 🦜 Papagei.
- **Neu – Essen und Trinken (18):** 🍊 Orange, 🍅 Tomate, 🍕 Pizza, 🍝 Nudeln, 🥗 Salat, 🥣 Suppe, 🧀 Käse, 🥛 Milch, 🍚 Reis, 🍯 Honig, 🍉 Melone, 🍓 Erdbeere, 🥔 Kartoffel, 🍰 Kuchen, 🍦 Eis, 🥨 Brezel, 🥒 Gurke, 🌽 Mais.
- **Neu – Fahrzeuge (7):** 🛸 Ufo, 🚕 Taxi, 🚜 Traktor, ✈️ Flugzeug, 🚢 Schiff, 🛶 Kanu, 🛴 Roller.
- **Neu – Natur (9):** ☁️ Wolke, 🌈 Regenbogen, 🏝️ Insel, 🔥 Feuer, 🌊 Welle, 🍄 Pilz, 🏔️ Berg, 🌵 Kaktus, ❄️ Schnee.
- **Neu – Alltag (30):** 🧥 Jacke, 🪀 Jojo, ⌚ Uhr, 🧸 Teddy, 🪁 Drachen, 🪜 Leiter, 🔑 Schlüssel, 💡 Lampe, 📷 Kamera, 🧼 Seife, 🥫 Dose, 🪣 Eimer, 👖 Hose, 👗 Kleid, 👒 Hut, 👓 Brille, 🥄 Löffel, ✂️ Schere, 🪥 Zahnbürste, 🖊️ Stift, 🎒 Rucksack, 🎁 Geschenk, 🎈 Ballon, 🧩 Puzzle, 🪞 Spiegel, 🔔 Glocke, 🥁 Trommel, 🧹 Besen, 🪑 Stuhl, 🧺 Korb.
- **Neu – Körperteile (9):** 👃 Nase, 👂 Ohr, 🦶 Fuß, ✋ Hand, 👄 Mund, 🦵 Bein, 🦷 Zahn, 👁️ Auge, 💪 Arm.
- **Neu – Weitere Begriffe (7):** 🤖 Roboter, 👸 Prinzessin, 🏰 Burg, 💎 Diamant, ❤️ Herz, 🧚 Fee, ⛄ Schneemann.

### Pädagogische Auswahl und Spielregeln
- Bei der Wortschatzerweiterung v1.21.0 blieben L1/L2 unverändert; die nachfolgend dokumentierte Weiterentwicklung von L1/L2 wurde in v1.22.0 umgesetzt.
- L3: erweiterter Wortpool; bisherige Ausschlüsse für St, Sp, Sch, Ch, Ei, Eu und Au beibehalten. 22 Anfangsbuchstaben: A, B, D, E, F, G, H, I, J, K, L, M, N, O, P, R, S, T, U, V, W, Z. C, Q, X, Y nicht erzwingen.
- L4/L5 Wörterbauen: eigener pädagogisch gefilterter Pool kurzer, möglichst lautnaher Wörter (bisher maximal fünf Buchstaben, keine Umlaute oder ß). Besonders geeignet sind z. B. Dino, Lama, Igel, Nase, Jojo, Hase, Rose, Wal, Kanu, Ufo, Hut, Dose, Hose, Lampe, Panda, Bus, Zug und Salat. Doppelbuchstaben, Diphthonge, Dehnungs-h, Auslautverhärtung und schwierige Laut-Buchstaben-Zuordnungen bewusst berücksichtigen; nicht pauschal jedes kurze Wort aufnehmen.
- L4/L5 Lesen: größerer Pool, nach leicht (Wal, Bus, Nase, Dino), mittel (Tomate, Delfin, Brezel) und anspruchsvoll (Regenbogen, Zahnbürste, Prinzessin) differenzieren. Implementiert: zwei leichte, zwei mittlere und eine anspruchsvolle Leseaufgabe je Runde, zufällig gemischt; Zuordnung über readingDifficulty in app.js. Wörterbauen: 85 Wörter (2–5 ASCII-Buchstaben, Ausschlüsse Fisch, Fuchs, Biene, Buch); einige orthografisch anspruchsvollere kurze Wörter bleiben bewusst enthalten. Lesen: alle 145 Wörter; ähnliche Bildbezeichnungen werden in readingAlternatives als konkurrierende Antworten ausgeschlossen. L4 nur Großbuchstaben, L5 Groß-/Kleinschreibung. Je fünf Lese- und Bauaufgaben pro Runde beibehalten.
- Mehrdeutige Emojis (z. B. Ratte/Maus, Mütze/Kappe, Welle/Meer, Dose/Konserve, Arm/Muskel) berücksichtigen, besonders bei Leseaufgaben ohne vorgelesenes Zielwort. Die abgestimmte Liste nicht eigenmächtig kürzen.
- Keine Wiederholungen innerhalb eines Zehner-Sets: L1 zehn und L2 zwanzig unterschiedliche Zielbuchstaben; L3 zehn unterschiedliche Zielwörter, Ziel-Emojis und Anfangsbuchstaben; L4/L5 zehn unterschiedliche Zielwörter und Ziel-Emojis über Lesen und Wörterbauen hinweg. Einzelne Buchstaben innerhalb von Wörtern und Antwortalternativen dürfen sich wiederholen. Zwischen Runden sind Wiederholungen erlaubt.
- Nicht gewählte neue Vorschläge: Qualle, Wurst, Hubschrauber, Tulpe, Blatt, Sofa, Stiefel, Besteck, Kamm, Flöte, Weihnachtsmann, CD, Yoga, Xylophon.

## Weiterentwicklung: Buchstabendetektiv L1/L2 (historischer Stand v1.22.0)

- L1 vereint die bisherigen L1/L2-Einzelaufgaben: pro Aufgabe ein Zielbuchstabe, Auswahl durch Antippen; zufälliger Wechsel zwischen Groß-zu-Klein und Klein-zu-Groß. Drei Antwortmöglichkeiten mit ähnlichen Buchstaben als Ablenkung, zehn Aufgaben mit zehn unterschiedlichen Zielbuchstaben aus A–Z, je ein Stern (maximal zehn pro Runde).
- L2: zehn Zweieraufgaben mit jeweils zwei unterschiedlichen Buchstabenpaaren, insgesamt 20 Zuordnungen und 20 unterschiedliche Zielbuchstaben pro Runde. Groß-/Kleinschreibung zählt als derselbe Buchstabe. Pro Aufgabe zufällig Groß-zu-Klein oder Klein-zu-Groß; beide Zielbuchstaben haben dabei dieselbe Groß-/Kleinschreibung. Positionen der Auswahlbuchstaben zufällig mischen.
- L2-Oberfläche: zwei Zielbuchstaben oben mit je einem Zuordnungsfeld, zwei passende Auswahlbuchstaben unten. Freie Reihenfolge der Zuordnung, kein vorgeschriebener erster Buchstabe.
- Zwei gleichberechtigte Bedienweisen auf derselben Oberfläche, ohne Modusumschaltung: (1) oberen Zielbuchstaben antippen, danach unten den passenden Buchstaben antippen; (2) unteren Buchstaben per Drag-and-drop direkt zum passenden oberen Feld ziehen. Beide Bedienweisen dürfen innerhalb einer Aufgabe kombiniert werden. Große Touchflächen, Android/Chrome berücksichtigen; Pointer Events werden für die Drag-and-drop-Bedienung verwendet.
- Richtige Zuordnungen bleiben sichtbar und bereits verwendete Auswahlbuchstaben sind nicht erneut zuordenbar. Falsche Zuordnung gibt freundliches Fehlerfeedback; falsch gezogene Buchstaben springen zurück. Loslassen außerhalb eines Zielfeldes zählt nicht als Fehler.
- Erst nach beiden richtigen Zuordnungen ist die Aufgabe abgeschlossen: zwei Sterne pro vollständiger Zweieraufgabe, nicht pro Einzelzuordnung, maximal 20 Sterne pro Runde. Fortschrittsanzeige zählt die zehn Zweieraufgaben. Keine bereits verdienten Sterne abziehen.
- L3–5 einschließlich Wortschatz, Differenzierung und Wiederholungsregeln unverändert lassen. Bestehende Profile, Sterne, Medaillen und Statistikdaten erhalten; Trefferstatistik erfasst einzelne tatsächlich versuchte Zuordnungen.
- Die Regeln ersetzen seit v1.22.0 die bisherigen L1/L2-Regeln.

## Erweiterung: Buchstabenteams in L1–L5 (implementiert in v1.23.0)

Ziel: Kinder lernen häufige Buchstabenkombinationen als zusammengehörige Einheiten kennen und nutzen diese beim Übergang vom Buchstabenlernen zum Lesen. Integration in den bestehenden Buchstabendetektiv, kein zusätzliches Spiel. Diese Regeln ergänzen bzw. ersetzen seit v1.23.0 die betreffenden historischen Regeln der Versionen v1.21.0 und v1.22.0.

### Gemeinsame Regeln und Wortschatz
- Zwölf grundlegende Buchstabenteams: Qu/qu, Sch/sch, Ch/ch, Ei/ei, Au/au, Eu/eu, Äu/äu, Ie/ie, Sp/sp, St/st, Pf/pf, Ck/ck. Ck ersetzt den zunächst vorgeschlagenen Kandidaten Ng. Ng, Tz und Ai sind nicht Bestandteil dieser Erweiterung.
- L1–L3: die großgeschriebene Form eines Teams hat nur den ersten Buchstaben groß (Sch, nicht SCH); klein vollständig kleingeschrieben. L4 verwendet weiterhin reine Großschreibung, L5 normale deutsche Groß-/Kleinschreibung.
- Q in den Buchstabenaufgaben des Buchstabendetektivs ausschließlich als Qu/qu vermitteln, nicht als isoliertes Ziel oder falsche Antwort. Andere Spiele nicht ändern. Die Teams sind ohne Freischaltreihenfolge verfügbar, soweit die jeweilige Aufgabenart sie sinnvoll unterstützt. Seit v1.23.2 sind es in L1/L2 zehn Teams ohne Ie/ie (seit v1.23.1) und Äu/äu (seit v1.23.2); L3 bleibt unverändert. L4/L5 behalten ie und ergänzen passende Doppelkonsonanten.
- Der bestehende Wortschatz von 145 Wörtern wurde in v1.23.0 um genau drei Wort-Emoji-Paare erweitert: 🪼 Qualle, 🕷️ Spinne, 🐴 Pferd. Damit insgesamt 148 Wörter. Qualle ist trotz früherer Abwahl jetzt ausdrücklich genehmigt. Qualle, Spinne und Pferd sind im Lesepool als mittelschwer eingeordnet. Keine neuen Umlautwörter aufnehmen: insbesondere Bäume und Häuser nicht ergänzen. Die bisherige Wortliste bleibt ansonsten erhalten (bestehende Umlautwörter im Lesepool nicht eigenmächtig entfernen). Äu entfällt seit v1.23.2 auch in L1/L2; ohne geeignetes Wort im Bestand keine Äu-Zielaufgaben in L3–5. Der Teamwortschatz für L4/L5 bleibt unverändert.
- Zielwiederholungen innerhalb einer Zehnerrunde ausschließen; Groß-/Kleinschreibung zählt als dieselbe Einheit. Einzelbuchstabe und Team (z. B. S und Sch) sind unterschiedliche Ziele und dürfen in verschiedenen Aufgaben derselben Runde vorkommen. Zwischen Runden sind Wiederholungen erlaubt.
- Bestehende Navigation, Audio-/Feedback-Regeln, Belohnungen, frei wählbare Levels, Profile, Medaillen und Statistikdaten erhalten.

### L1 – Einzelzuordnung
- Zehn Aufgaben: genau sieben Einzelbuchstaben und drei unterschiedliche Buchstabenteams (70:30), zufällig gemischt. Zehn unterschiedliche Ziele; drei Antwortmöglichkeiten je Aufgabe.
- Je Aufgabe ausschließlich Antworten derselben Kategorie: drei Einzelbuchstaben oder drei Buchstabenteams. Seit v1.23.2 weder Ie/ie noch Äu/äu als Ziel oder Antwortalternative. Keine isolierten Q/q als Antwort. Ähnliche Zeichen bzw. Teams können als Ablenkungen dienen.
- Groß-zu-Klein und Klein-zu-Groß im Verhältnis 50:50, zufällig verteilt. Teams z. B. Sch ↔ sch, Ck ↔ ck. Antippen wie bisher, keine besondere farbige Teammarkierung.
- Ein Stern pro richtiger Aufgabe, zehn Sterne pro vollständiger Runde.

### L2 – Zweierzuordnung
- Zehn Zweieraufgaben, insgesamt 20 unterschiedliche Ziele (14 Einzelbuchstaben und sechs Teams, 70:30). Genau fünf Aufgaben mit zwei Einzelbuchstaben, vier mit einem Einzelbuchstaben und einem Team, eine mit zwei Teams; Reihenfolge und Positionen zufällig mischen.
- Seit v1.23.2 weder Ie/ie noch Äu/äu als Ziel oder Auswahlstein; zehn verfügbare Teams. Beide Ziele innerhalb einer Aufgabe haben dieselbe Groß-/Kleinschreibungsrichtung; Groß-zu-Klein und Klein-zu-Groß 50:50. Teamformen wie in L1.
- Bestehende Zweieroberfläche: zwei Zielkarten und zwei Auswahlsteine; Zuordnung in beliebiger Reihenfolge durch Antippen (Ziel, dann Auswahl) oder Drag-and-drop (Auswahl zum Ziel). Beide Bedienweisen ohne Umschalten kombinierbar.
- Richtige Zuordnung bleibt sichtbar, verwendeter Stein nicht erneut verfügbar; falsche Zuordnung mit freundlichem Feedback, falsch gezogene Steine zurücksetzen. Loslassen außerhalb eines Zielfelds ist kein Fehler. Keine besondere farbige Teammarkierung.
- Zwei Sterne erst nach beiden richtigen Zuordnungen; zehn Aufgaben bzw. 20 Sterne pro voller Runde. Statistik zählt einzelne tatsächliche Zuordnungsversuche.

### L3 – Wortanfänge erkennen
- Zehn Aufgaben mit genau sieben Einzelbuchstaben-Zielen und drei Team-Zielen (70:30), zufällig gemischt. Zehn unterschiedliche Zielwörter, Ziel-Emojis und Anfangseinheiten.
- Acht geeignete Wortanfangsteams: Qu (Qualle), Sch (Schaf), Ei (Eis), Au (Auto), Eu (Eule), Sp (Spinne), St (Stern), Pf (Pferd). Ch, Äu, Ie und Ck vorerst nicht als Wortanfangsziel verwenden.
- Bisher ausgeschlossene Wortanfänge mit geeigneten Teams wieder freigeben, jeweils das ganze Team als korrekte Anfangseinheit (Schaf → Sch, nicht S). Geeignete Einzelbuchstaben-Ziele aus dem bestehenden Pool beibehalten; keine erzwungenen Beispiele für seltene Anfangsbuchstaben.
- Drei Antwortmöglichkeiten; Einzelbuchstaben und Teams dürfen gemischt sein, jedoch niemals zwei Optionen, von denen eine der vollständige Präfix der anderen ist (Groß-/Kleinschreibung ignorieren). Dies gilt für alle Optionen paarweise, nicht nur für die richtige Antwort: z. B. niemals S mit Sch/Sp/St, A mit Au, E mit Ei/Eu, P mit Pf, C mit Ch/Ck, I mit Ie oder Ä mit Äu. Sch und St sind hingegen gleichzeitig zulässig. Keine isolierten Q/q. Aktuell sind alle 148 Wort-Emoji-Paare für L3 verfügbar, verteilt auf 22 Einzelanfänge und acht Team-Anfänge.
- Beispiel Schaf: Pf / Sch / St zulässig; S / Sch / St unzulässig. Beispiel Auto: Ei / Eu / Au zulässig; A / Ei / Au unzulässig. S und Sch können in getrennten Aufgaben derselben Runde vorkommen.
- Bild und gesprochener Wortanfang-Auftrag wie bisher, keine besondere farbige Teammarkierung. Schreibweise A, Sch, Ei usw.; drei Sterne pro richtiger Aufgabe, 30 pro voller Runde.

### L4/L5 – Wörterbauen und Lesen
- Je zehn Aufgaben pro Runde, fünf Wörterbauen und fünf Lesen, zufällig gemischt. Keine Wiederholung von Zielwort oder Ziel-Emoji über beide Modi hinweg. L4 ausschließlich Großbuchstaben (SCHAF), L5 normale Groß-/Kleinschreibung (Schaf).
- Wörterbauen: genau drei Wörter ohne Teams und zwei Wörter mit mindestens einem Team, zufällig gemischt. Pädagogische Vorauswahl beibehalten; zwei bis fünf Spielsteine statt maximal fünf Buchstaben. Ausschluss von Umlauten und ß im Bauwortpool beibehalten. Fisch, Biene und Buch sind mit Teamsteinen zugelassen, Fuchs bleibt ausgeschlossen. Längere geeignete Wörter wie Qualle und Spinne sind dank der Zerlegung zulässig. Aktueller Bauwortpool (v1.23.7): 106 Wörter, davon 52 ohne und 54 mit mindestens einem Team.
- Buchstabenteams innerhalb eines geeigneten Worts grundsätzlich als untrennbare Spielsteine behandeln, sofern die Kombination tatsächlich eine zusammengehörige Einheit bildet. Beispiele: Sch + a + f, M + au + s, B + ie + n + e, F + i + sch, S + o + ck + e, F + eu + e + r, A + pf + e + l, Sp + i + nn + e, Pf + e + r + d, Qu + a + ll + e (seit v1.23.1). Groß-/Kleinschreibung entsprechend der Position im Wort und dem Level.
- Zerlegung sprachlich prüfen: Sch hat Vorrang vor Ch; keine blind zusammengefassten Kombinationen über ungeeignete Wort-/Silben- bzw. Morphemgrenzen. Sp/St insbesondere auf ihre passende Verwendung prüfen. Für den festen Wortpool sind die Teamzerlegungen explizit in TEAM_SEGMENTS hinterlegt; Fuchs (chs = /ks/) bleibt aus dem Baupool ausgeschlossen und wird beim Lesen nicht als ch-Team markiert, st in Zahnbürste bleibt ebenfalls getrennt. Fisch, Biene und Buch sind wieder zugelassen. Einzelwort Ei hat nur einen Spielstein und ist deshalb nur im Lesepool/L3.
- Beim Bauen sequenziell den nächsten Spielstein auswählen, wie bisher mit drei Antwortmöglichkeiten. Bei gesuchtem Team ausschließlich andere Teams als Ablenkungen, bei gesuchtem Einzelbuchstaben ausschließlich Einzelbuchstaben. Spielsteine und Platzhalter müssen auch auf kleinen Mobilgeräten genug Breite für Mehrbuchstabenteams bieten. Statistik erfasst Auswahlversuche je Spielstein; Sterne erst nach vollständiger Aufgabe.
- Lesen: bisherige Schwierigkeitsverteilung beibehalten (zwei leichte, zwei mittlere, eine anspruchsvolle Aufgabe pro Runde); keine feste Teamquote. Alle 148 Wörter grundsätzlich im Lesepool, neue Wörter sinnvoll in readingDifficulty einordnen, eindeutige Lesealternativen wie bisher sicherstellen.
- Dezente, einheitliche hellblaue Hervorhebung aller Teams: beim Wörterbauen leichter hellblauer Hintergrund der Teamsteine, beim Lesen ausschließlich die Buchstaben des Teams in einer zurückhaltenden hellblauen Schriftfarbe. Keine verschiedenen Farben pro Team; gute Lesbarkeit und Kontrast zum Hintergrund sicherstellen (hell, aber nicht blass/unlesbar). L1–L3 ohne Teamfarben.
- Elternbereich pro Profil: Einstellung „Buchstabenteams farblich hervorheben“, standardmäßig aktiviert; deaktiviert keine farbliche Hervorhebung, Teamsteine bleiben beim Bauen trotzdem untrennbar. Bestehende Profile ohne gespeicherten Wert erhalten den Standard.
- Vier bzw. fünf Sterne pro vollständiger Aufgabe, maximal 40 bzw. 50 Sterne pro Runde. Bestehende Statistiken und Fortschritte erhalten.

### Doppelkonsonanten (implementiert in v1.23.1)
- Nur L4/L5: Doppelkonsonanten bb, dd, ff, ll, mm, nn, pp, ss, tt und zz (einschließlich der vorhandenen Lehnwörter Pizza, Puzzle, Teddy) werden in 26 geprüften Wörtern als zusammenhängende Spielsteine behandelt. Keine neuen Wörter. Keine Doppelkonsonanten in den Ziel- oder Antwortpools L1–L3.
- Keine blinde Zusammenfassung: Fahrrad behält r+r an der Zusammensetzungsgrenze Fahr/Rad; Schnee und Schneemann behalten e+e. Die expliziten TEAM_SEGMENTS sind maßgeblich.
- Doppelkonsonanten zählen beim Bauen zu den Teams, auch für die 3:2-Quote und Antwortalternativen. Der bestehende Profil-Farbschalter gilt für beide Teamarten. Markierung und Zerlegung beim Lesen/Bauen entsprechen L4-Großschreibung bzw. L5-Normalschreibung.
- Ie/ie ist in L1/L2 vollständig ausgeschlossen; seit v1.23.2 gilt dies auch für Äu/äu. Beim Bauen und Lesen bleibt der bisherige Teamwortschatz erhalten. L3, die sonstigen Aufgabenquoten, der Wortschatz und die bestehenden Spielstände bleiben unverändert.

### Abnahme und Implementierungsdetails
- Die exakten Aufgabenquoten, eindeutigen Ziele, Präfixfreiheit aller L3-Optionen, Wortzerlegungen, vollständigen Wörter-/Emoji-Pool und Lösbarkeit der gemischten Zehnerrunden prüfen.
- L2-Touchbedienung und L4/L5-Mehrbuchstabensteine auf kleinen Displays, Farbschalter in beiden Modi sowie Statistik und bestehende Profile prüfen. Version, Service Worker und README bei funktionalen Änderungen synchron aktualisieren.

## Belohnungen und Elternbereich
- Pro korrekter gelöster Aufgabe, Paar oder Ziel grundsätzlich Sterne entsprechend Levelnummer. Bereits verdiente Sterne auch bei Rundenabbruch erhalten.
- Kumulativ: 100 Sterne entsprechen einem Diamanten, 1.000 einem Einhorn. Keine Umtauschabzüge; Diamanten/Einhörner werden aus Gesamtsternen berechnet.
- Dezente weißgraue Belohnungsübersicht, klickbar zur Belohnungsseite. Fortschritt möglichst visuell statt zusätzlicher Zahlen; Sternensammlung als 10×10-Raster, Diamantensammlung und illustrierter Zauberweg mit sechs Stationen.
- Goldmedaillen je Profil, Spiel und abgeschlossenem Level. Neben der Medaille steht die Anzahl vollständig abgeschlossener Runden aus der vorhandenen Levelstatistik; alte Medaillen ohne erfasste Rundenzahl zeigen mindestens 1. Keine Rücksetzung von Medaillen bei Änderungen.
- Spielefreigabe pro Profil im Elternbereich: Alle acht Spiele einzeln aktivierbar. Neue und bestehende Profile ohne gespeicherte Freigaben starten nur mit dem Buchstabendetektiv. Deaktivierte Spiele sind nicht spielbar und auf der Startseite ausgeblendet; auch eine leere Auswahl ist möglich. Fortschritte und Statistiken bleiben erhalten.
- Elternbereich pro Profil: Buchstabenteam-Markierung (L4/L5) standardmäßig aktiv, separat abschaltbar; keine Änderung der Zerlegung beim Abschalten.
- Elternbereich pro Profil: Tageszeitlimit (0/5/10/15/20/30 Minuten), Einhörner und Zauberweg separat ein-/ausblendbar; Zauberweg setzt sichtbare Einhörner voraus. Seit v1.23.7 sind Einhörner bei neuen und vollständig zurückgesetzten Profilen standardmäßig sichtbar, der Zauberweg hingegen ausgeblendet. Bestehende Profile behalten ihre bisherigen Einstellungen (auch den bisherigen Standard bei fehlendem Zauberweg-Feld). Umschalten ändert keine gespeicherten Sterne.
- Elternstatistik je Spiel und Level: zwei Tabellen – abgeschlossene/gestartete Runden sowie richtige Antworten (Anzahl und Trefferquote gemeinsam in einer Zelle). Keine separate Sternetabelle; Sternedaten bleiben intern erhalten. Versuche und Sterne sofort erfassen, auch bei Abbruch. Gesamtquoten nach Anzahl Versuche gewichten. Memory zählt Paarversuche, Buchstabendetektiv L2 einzelne Zuordnungen, Wörterbauen einzelne Spielsteine (Einzelbuchstaben oder Teams), Ballons Klicks, Safari einzelne Bildantworten, Roboter L1/L2 direkte Schritte (richtig, wenn sie die kürzeste verbleibende Distanz zum Schatz verringern) bzw. L3–5 ausgeführte Pläne (richtig bei Erreichen des Schatzes).

## Arbeitsweise für neue Chats
1. Diese Datei, die aktuelle README.md und betroffene Quelldateien auf main lesen; nicht von alten ZIP-Dateien oder Chat-Ausschnitten ausgehen.
2. Änderungswunsch umsetzen, bestehende Funktionen und UI möglichst unverändert lassen. Keine unnötigen Refactorings oder zusätzlichen Features ohne Auftrag.
3. Bei Logikänderungen Grenzfälle, Zufallsverteilungen, Wiederholungsregeln, Lösbarkeit und korrekte Statistik prüfen. Bei UI/Audio auch kleine Android-Displays, Navigation, Abbruch, Mute und Offline-Verhalten berücksichtigen.
4. Bei funktionalen Änderungen Version, Cache und README synchron halten. Dokumentationsänderungen allein benötigen keine App-Versionserhöhung.
5. Tests tatsächlich durchführen, soweit möglich; nicht durchgeführte Geräte-/Browser-Tests ausdrücklich nennen.
6. Bei beauftragtem Upload nur vorgesehene Dateien committen, danach Commit und Version prüfen. Bestehenden Nutzerfortschritt schützen.
7. PROJECT_CONTEXT.md bei dauerhaften neuen Entscheidungen aktualisieren und den aktuellen Stand (Datum und App-Version) im Kopf bei Releases mitführen; README.md bleibt chronologisches Changelog. Keine vollständige Chat-Historie hier ansammeln.
