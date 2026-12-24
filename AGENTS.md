# WLANThermo: Hinweise für die Weiterentwicklung mit Codex

Dieses Repository enthält ein bestehendes IP-Symcon-Modul. Arbeite auf dem aktuellen Repository-Stand weiter. Die Entwicklung soll auch ohne frühere Chats nachvollziehbar sein.

## Einstieg

1. Lies zuerst `WEITERENTWICKLUNG.md`, `README.md`, die jüngsten Einträge in `docs/CHANGELOG.md` und `docs/VALIDIERUNG.md`.
2. Prüfe `library.json`, aktuellen Branch, Arbeitskopie und GitHub-Stand. Version 1.11.9 / Build 31 ist der dokumentierte Ausgangsstand; neuere Commits nicht überschreiben.
3. Die konkrete Benutzeranfrage bestimmt die Änderung. `MASTER-PROMPT-IP-Symcon-Premium-Visu-v3.md` ist eine wiederverwendbare Vorlage und kein Auftrag, dieses fertige Modul neu aufzubauen.
4. Halte wichtige neue Entscheidungen und offene Prüfungen im Repository fest. Verlasse dich nicht auf einen früheren Chat.

## Kompatibilität und Daten

- IP-Symcon ab 9.0; WLANThermo Mini V3; vorhandene Modul-/Bibliotheks-GUIDs, Präfix `WLT`, Idents und bestehende Konfigurationen erhalten.
- Keine vorhandenen Variablen oder Archive automatisch löschen. Optionale Variablen nur bei Auswahl anlegen. Die HTML-SDK-Kachel benötigt keine zusätzlichen Statusvariablen.
- Daten-/Gerätegültigkeit, administrative Freigabe und Sichtbarkeit unterscheiden. MEATER-Paare nur über sichere Zuordnung bilden; Garraumwerte bleiben schreibgeschützt.
- Jede Geräteaktion serverseitig prüfen. Vorhandene Schreibsperren, Parametergrenzen, Transportschutz und Rückleseprüfung erhalten. Reine Ansichtsauswahl darf die Gerätekonfiguration nicht verändern.
- Zugangsdaten, persönliche Symcon-Sicherungen und Gerätebilder nicht in das öffentliche Repository aufnehmen. Keine realen Gerätebefehle oder Benachrichtigungen ohne entsprechenden Auftrag als Test ausführen.

## Bewährte Bedienung erhalten

- Ab 1.13.0 Symcon-Design und Geräteautomatik getrennt halten; eigene deckende Farbe, Akzent und Überschrift unabhängig speichern. Host-Abstände einschließlich null, volle Hintergrundfläche und Kontrast auch bei Grau erhalten. Äußeren Titel nur über native Objekteinstellung ausblenden, nicht umbenennen oder fremde DOMs verändern.

- Ab Version 1.12.0: Nicht erreichbares Gerät lässt die pollende Instanz aktiv (102); Online-/Gültigkeitsflags bleiben falsch und Schreibaktionen gesperrt. Echte Fehler nicht verbergen.
- Ab 1.12.1: Visu-Tonauswahl pro Bediengerät/Browser und Instanz merken, ohne Testton beim Wiederöffnen übernehmen; bei Autoplay-Sperren eine notwendige Freigabe klar anzeigen. Gespeicherte Auswahl ist keine garantierte Wiedergabeerlaubnis. Nur beobachtete Zielübergänge melden, keine alten Alarme nach Öffnen/Quellwechsel/Wiederverbinden. Audiofehler sichtbar behandeln; IPSView-/Browser-Unterstützung nicht ungeprüft zusagen.

- Schmale Ansicht: Kopftemperatur links und Fühlerauswahl daneben; Verbindung/Aktualisieren und Geräteinfos unten. Unter 401 px obere Bereiche untereinander.
- Breite Ansicht mit gültiger Kopftemperatur: Titel/Verbindung links, Temperatur zur Gesamtansicht mittig, Geräteinfos/Fühlerauswahl rechts. Ohne sichtbare Kopftemperatur die freie Mitte für Titel/Bilder nutzen; keine leere Temperaturspalte reservieren.
- Fühlerauswahl muss bereits nach dem Öffnen bedienbar sein, ohne vorherige Größenänderung. Keine verdeckten Klickflächen.
- Touch-Eingabe mit eigenem dreispaltigen Ziffernblock und eigener Vorgabenliste erhalten. Eingabe und Geräteübernahme bleiben getrennte Schritte.
- Offene Eingaben und Auswahlen nicht durch Live-Daten überschreiben. Erfolgshinweise nur kurz zeigen; Gerätefehler getrennt darstellen.
- CSS-Selektoren passend begrenzen: Zifferntasten dürfen nicht die volle Formularbreite erben. Responsive Regeln konsolidieren statt unbegrenzt Overrides anzuhängen.

## Prüfungen

PHP 8.3 CLI, für den HTTP-Transporttest mit cURL-Erweiterung; Node.js und Python 3. Keine Composer- oder npm-Abhängigkeiten für die bestehenden Tests erforderlich. Die CI-Einrichtung steht in `.github/workflows/ci.yml`.

Bei Codeänderungen die passenden bestehenden Prüfungen ausführen. PHP-Tests erzeugen die Daten für nachfolgende Struktur-/JavaScript-Prüfungen:

```sh
php -n tests/run.php
python3 tests/structure.py
node --check WLANThermo/tile.js
node tests/tile-ui.cjs
find WLANThermo libs tests -name '*.php' -print0 | xargs -0 -n1 php -l
python3 tests/http_transport.py php
```

Für reine Textänderungen genügen passende Dokument-/Linkprüfungen. Keine persönlichen temporären Programmpfade als Voraussetzung festschreiben.

Zuletzt dokumentiert: 334 PHP-Assertions und 182 JS-DOM-Vertragsprüfungen. Aktuelle Zahlen nach Ausführung verwenden. DOM-Tests beweisen kein gerendertes Browserlayout; Symcon-/IPSView-, Android-Vollbild- und Hardwareprüfungen gesondert kennzeichnen. Fehlende SDK-Konstanten nicht in Testdoubles künstlich ergänzen und damit Neuinstallationsfehler verdecken.

## GitHub-Sicherung nach jeder Änderung

Dauerhafter Benutzerauftrag: Nach jeder abgeschlossenen Projektänderung den aktuellen Stand auf `https://github.com/schrotto/WLANThermo-Symcon` sichern. Das gilt auch für Dokumentation, Konfiguration und Projektregeln. Für diese Sicherung ist keine erneute Freigabe erforderlich, sofern der Benutzer für die konkrete Aufgabe keine abweichende Anweisung gibt.

- Vor der Bearbeitung den aktuellen GitHub-Stand prüfen und fremde Änderungen erhalten.
- Änderungen fachlich abschließen, passende Prüfungen ausführen und die betroffene Dokumentation aktualisieren.
- Den vollständigen zusammengehörigen Stand als nachvollziehbaren Commit nach GitHub übertragen. Bei freiem Hauptzweig `main` dort aktualisieren; keine erzwungenen Überschreibungen oder gelöschte Historie.
- Falls Branchschutz eine direkte Aktualisierung verhindert, den Stand auf einem Arbeitsbranch sichern und den vorgesehenen Pull-Request-Weg nutzen. Klar sagen, wenn `main` noch nicht aktualisiert ist.
- Nach dem Upload Commit und Online-Dateien prüfen; ausgelöste automatische Prüfungen kontrollieren. In der Übergabe den gespeicherten Stand verlinken.
- Bei fehlendem Zugang, Konflikten oder gescheitertem Upload ausdrücklich melden, dass die GitHub-Sicherung noch aussteht. Einen lokalen Stand niemals als online gesichert ausgeben.
- Zugangsdaten und persönliche Laufzeitdaten bleiben aus dem öffentlichen Repository ausgeschlossen. Die Regel betrifft die von Codex bearbeiteten Projektänderungen; sie richtet keine Hintergrundsynchronisation beliebiger lokaler Dateien ein.

## Übergabe

- Bei funktionalen Releases Version/Build, Änderungsverzeichnis und Prüfbericht aktualisieren. Dokumentationsänderungen benötigen keine neue Modulversion.
- Quellcode, Dokumentation und eventuelle Installationspakete konsistent halten. `docs/QUELLCODE.md` und die Vorschau sind abgeleitete Ausgaben, keine zweite Implementierung.
- In verständlichem Deutsch knapp berichten: Änderung, Nachweis, offene Punkte und gegebenenfalls nötiges Neuladen der Visualisierung.
- GitHub-Änderungen nur im vom Benutzer autorisierten Umfang veröffentlichen. Keine lokale Sicherung als erfolgreich hochgeladen bezeichnen; Online-Dateien und Commit nach dem Upload prüfen.
