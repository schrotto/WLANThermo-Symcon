# WLANThermo später weiterentwickeln

Diese Datei hält den Projektstand für eine Fortsetzung unabhängig vom bisherigen Chat fest. Sie enthält keine Zugangsdaten und keinen vollständigen Chatverlauf.

## Geprüfter Ausgangsstand

- Projekt: WLANThermo für IP-Symcon ab 9.0, WLANThermo Mini V3 und unterstützte MEATER-/Bluetooth-Fühler.
- GitHub: https://github.com/schrotto/WLANThermo-Symcon
- Sichtbarkeit beim Abgleich: öffentlich.
- Standardbranch: main.
- Bibliotheksversion: 1.11.9, Build 31.
- Geprüfter Online-Commit: 9f94509b5002e3a3b0ebc7c3ba57f4bc23ad27d4.
- Dauerhaft adressierbarer Ausgangsstand, solange Repository und Commit erhalten bleiben: https://github.com/schrotto/WLANThermo-Symcon/tree/9f94509b5002e3a3b0ebc7c3ba57f4bc23ad27d4

Beim Abgleich stimmten alle 35 online vorhandenen Dateien mit der lokalen Arbeitskopie überein. Das umfasst Modulcode, Bibliotheksmetadaten, Dokumentation und Tests. Keine abweichenden Online-Dateien gefunden.

## Übergabe im Repository

Das Repository enthält neben dem Modulcode auch:

- `AGENTS.md`: Einstieg und Projektregeln für künftige Codex-Sitzungen.
- `WEITERENTWICKLUNG.md`: diese Fortsetzungsanleitung und die wesentlichen Entwicklungsentscheidungen.
- `MASTER-PROMPT-IP-Symcon-Premium-Visu-v2.md`: wiederverwendbare Vorlage für weitere Module.
- `.github/workflows/ci.yml`: automatische Prüfungen bei GitHub-Pushes und Pull Requests.
- `.gitignore`: schließt erzeugte Testdateien und lokale Ausgabepakete aus Git aus.

Der oben verlinkte Commit ist der unveränderte Modul-Ausgangsstand. Spätere Übergabe-Commits ergänzen die Projektdokumentation. Für neue Arbeiten immer zuerst den aktuellen `main`-Stand lesen. Es ist kein alter Chat erforderlich, um den Code zu beziehen und weiterzuentwickeln.

Dauerhafter Benutzerauftrag: Codex sichert ab jetzt nach jeder abgeschlossenen Projektänderung den geprüften aktuellen Stand auf GitHub und kontrolliert den Upload. Dafür ist keine erneute Freigabe nötig, sofern für die konkrete Aufgabe nichts anderes angeordnet wird. Die verbindliche Vorgehensweise steht in AGENTS.md. Bei fehlgeschlagener Sicherung muss ausdrücklich auf den noch ausstehenden Upload hingewiesen werden.

Dies ist keine Hintergrundsynchronisation beliebiger lokaler Dateien. Auf einem neuen Rechner vorzugsweise eine frische Git-Arbeitskopie aus dem Repository anlegen.

## Aktueller Modulstand

Ab 1.13.1 nutzt der breite Kopf ohne gültige Kopftemperatur zwei statt drei Spalten, damit Titelbilder den Namen nicht zusammendrücken. Mit gültiger Kopftemperatur bleibt die symmetrische Mitte erhalten.

Symcon-Design übernimmt die Hostfarbe, Automatisch folgt ausschließlich dem Gerät. Eigene Hintergrundfarbe und Akzent bleiben getrennt gespeichert. Native Abstände werden mit Fallback übernommen, auch null. `TileTitleVisible` blendet die interne Überschrift mit Dekoration aus, ohne den Namen zu löschen oder Aktionen zu verstecken. Vorlage V3 ist zusätzlich zur historischen V2 im Repository. Die lokal vorbereitete Version 1.12.2 wurde nicht online veröffentlicht.

Version **1.13.1, Build 36** setzt Abschnitt 5.6 der Vorlage V3 mit fünf Farbschemata und optionaler eigener Überschrift um, erhält den aktiven Wartebetrieb aus 1.12.0 und merkt die Visu-Toneinstellung im Browserspeicher pro Gerät/Browser und Instanz. Beim Wiederöffnen erscheint „Ton gespeichert“, ohne Testton. Erst ein neuer Zielübergang spielt einen Hinweis; Autoplay-Sperren werden angezeigt und nicht umgangen. Bei Speichersperren gilt die Auswahl nur für die aktuelle Ansicht. 334 PHP- und 182 JS-Vertragsprüfungen erfolgreich. Der oben verlinkte Commit 1.11.9 bleibt ein historischer Ausgangspunkt; für neue Änderungen den aktuellen main-Stand verwenden.

Der äußere Instanzname wurde in der bestehenden Symcon-Installation über „Instanzobjekt bearbeiten → Visuelle Einstellungen → Titel auf Karte anzeigen“ ausgeblendet. Der eigene Kacheltitel und der Objektname bleiben erhalten. Diese persönliche Objekteinstellung bei einer anderen Installation bei Bedarf erneut setzen.

## Was bereits funktioniert

Die Benutzerbestätigung zu 1.11.8 bestätigt das angepasste Layout. 1.11.9 korrigiert anschließend die dreispaltige Darstellung des Touch-Ziffernblocks; dessen Zielgerätedarstellung war beim Abgleich noch nicht ausdrücklich bestätigt.

- Lizenzsparende optionale Statusvariablen; HTML-SDK-Kachel kann ohne zusätzliche Statusvariablen arbeiten.
- Nur fachlich gültige Messwerte anzeigen; dauerhafte Ansichtsauswahl für kabelgebundene Fühler.
- Optionale separate Kopftemperatur, eigene Anzeigenamen und hochladbare Bilder.
- Gemeinsame MEATER-Karte für Kern- und Garraumtemperatur mit gesicherter Zuordnung.
- Obergrenzen und bestätigte Temperaturvorlagen, kompakte Trend-/Restzeitanzeige, optionale Zielwarnungen und Pushover.
- Breite Ansicht: Titel/Verbindung links, Temperatur mittig, Geräteinfos/Fühlerauswahl rechts.
- Schmale Ansicht: Temperatur links, Fühlerauswahl daneben; Verbindung/Aktualisieren und Geräteinfos unten. Sehr schmale Kacheln stapeln die oberen Bereiche.
- Eigener Touch-Ziffernblock und eigene Touch-Vorlagenliste. Ziffernblock in 1.11.9 mit drei Tasten je Zeile korrigiert.

Ausführliche Funktionen und Entscheidungen stehen in README.md und docs/CHANGELOG.md. Fachliche Hintergründe, Unterschiede der Clients und offene Prüfungen stehen in docs/VALIDIERUNG.md.

## In einem neuen Chat fortsetzen

Diesen Text zusammen mit der gewünschten Änderung verwenden:

> Ich möchte mein bestehendes IP-Symcon-Modul WLANThermo weiterentwickeln. Repository: https://github.com/schrotto/WLANThermo-Symcon. Bitte den aktuellen Stand auslesen und als Ausgangspunkt verwenden. Der hier dokumentierte Ausgangsstand ist Version 1.11.9, Build 31, Commit 9f94509b5002e3a3b0ebc7c3ba57f4bc23ad27d4. Lies README.md, docs/CHANGELOG.md und docs/VALIDIERUNG.md sowie AGENTS.md und WEITERENTWICKLUNG.md. Erhalte bestehende GUIDs, Idents, Konfigurationen, Daten und bewährte Bedienabläufe. Prüfe zuerst, ob inzwischen neuere Änderungen vorliegen. Meine gewünschte Änderung ist: …

Auf einem neuen Rechner Codex bei Bedarf mit dem eigenen GitHub-Konto verbinden oder das Repository zunächst herunterladen/klonen und den Ordner als Arbeitsprojekt öffnen. Ein neuer Chat muss den alten Gesprächsverlauf nicht kennen, wenn Quellcode, Entscheidungen und gewünschte Änderung vorliegen. Zusätzliche Detailwünsche oder nicht dokumentierte Beobachtungen müssen bei Bedarf erneut beschrieben werden.

## Mit GitHub weiterarbeiten

1. Das Repository bei Bedarf als ZIP herunterladen oder mit Git klonen. Bei einem neuen Arbeitsordner: git clone https://github.com/schrotto/WLANThermo-Symcon.git
2. Vor Änderungen den aktuellen Online-Stand lesen. Bestehende Änderungen anderer Arbeitskopien beachten.
3. Änderungen zweckmäßig auf einem eigenen Branch bearbeiten, prüfen und als Commit speichern.
4. Den Commit nach GitHub übertragen (Push). Ein lokaler Commit allein ist noch keine Online-Sicherung. Ein eigener Branch oder Pull Request muss gegebenenfalls noch in main übernommen werden, damit die Standardversion ihn enthält.
5. Nach Freigabe den fertigen Stand eindeutig markieren, beispielsweise mit dem Tag v1.11.9 für genau den hier dokumentierten Ausgangsstand. Ein GitHub-Release kann zusätzlich das installierbare ZIP und Versionshinweise enthalten. Ein Tag oder Release ist keine Voraussetzung für die Fortsetzung; der genaue Ausgangscommit ist oben verlinkt.
6. Nach späteren Änderungen Version, Änderungsverzeichnis, Prüfbericht und diese Fortsetzungsnotiz aktuell halten.

Der Quellcode lebt unabhängig vom Chat im Repository weiter, solange das Repository erhalten bleibt. Ein genauer Commit-Link bezeichnet einen bestimmten Stand; main bezeichnet den jeweils aktuellen Stand. Tags sollten nicht nachträglich auf andere Commits verschoben werden. Die vorhandene GitHub-Historie enthält nur tatsächlich hochgeladene Zwischenstände, nicht automatisch jede Entwicklung aus dem Chat.

## Prüfungen

Zuletzt dokumentiert: 334 PHP-Assertions, 182 JavaScript-DOM-Vertragsprüfungen, JSON-/Struktur- und Syntaxprüfungen. Nicht mit vollständiger Browser- oder Hardwareabnahme gleichsetzen. Echte Pushover-Nachrichten wurden im Entwicklungsprozess nicht testweise versandt. Android-Systemnavigation kann durch die Kachel nicht garantiert gesteuert werden.

Übliche Befehle in einer eingerichteten PHP-/Node-/Python-Umgebung:

```sh
php -n tests/run.php
node --check WLANThermo/tile.js
node tests/tile-ui.cjs
python3 tests/structure.py
python3 tests/http_transport.py php
```

PHP-Tests erzeugen die Testdaten, die die nachfolgenden JavaScript-Prüfungen verwenden. CI-Konfiguration: .github/workflows/ci.yml. Keine persönlichen temporären Laufzeitpfade als Projektvoraussetzung übernehmen.

## Was eine Codesicherung nicht enthält

Persönliche Symcon-Instanzkonfiguration, Geräte-IP, Pushover-Schlüssel, im Modul gespeicherte Bilder, Variablenwerte und Archive sind keine automatisch enthaltenen Repository-Daten. Für die Wiederherstellung der eigenen Installation zusätzlich die passende Symcon-Sicherung aufbewahren. Zugangsdaten nicht in das öffentliche Repository aufnehmen.

## Relevante Dateien

- AGENTS.md: Projektregeln und Einstieg für Codex.
- WEITERENTWICKLUNG.md: Fortsetzungsanleitung.

- library.json: Version und Bibliothekskennung.
- WLANThermo/: Modul, Formular, HTML, CSS und JavaScript.
- libs/: Geräte-API, Variablenverwaltung, Visualisierung, Prognose und Benachrichtigungen.
- tests/: Tests und synthetische Testdaten.
- docs/: Änderungsverzeichnis, Prüfbericht, Vorschau, Testausgabe und weitere Dokumentation.
- MASTER-PROMPT-IP-Symcon-Premium-Visu-v2.md: wiederverwendbare Entwicklungsvorlage.
- outputs/WLANThermo-Symcon9-MiniV3-1.11.9.zip: lokales Installationspaket. outputs ist in der lokalen .gitignore ausgeschlossen; ZIP-Dateien können bei Bedarf getrennt als Release-Anhang gesichert werden.
