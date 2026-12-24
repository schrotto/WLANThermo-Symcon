# Prüfbericht 1.13.1 – 24. Dezember 2026

Zielsystem: IP-Symcon ab 9.0, WLANThermo Mini V3 und dessen unterstützte Fühler. Die Firmwareanbindung bleibt gegenüber 1.3.0 erhalten. Die neue Kachel verwendet das offizielle HTML-SDK ohne zusätzliche Statusvariablen.

## Änderungen und Nachweise 1.13.1

Im echten Symcon-Browser reproduziert: Kachelbreite 974 px, kein gültiger Kopfmesswert, zwei Titelbilder. Das bisherige Raster reservierte 380 px für die ausgeblendete Kopftemperatur. Der linke Kopfbereich war 247 px breit; nach Bildern und Lücken blieben nur 55 px für den Namen. Hüttenküche brach dadurch auf vier Zeilen um.

Die CSS-Korrektur ist auf mindestens 941 px und das Fehlen der sichtbaren Kopftemperatur begrenzt. Dort ersetzt ein flexibler Titelbereich plus 200–280 px Statusbereich die ungenutzte Dreispaltenanordnung. Mit gültigem Kopfmesswert und bis 940 px gelten die bisherigen Layoutregeln. 334 PHP-Assertions, 182 JavaScript-DOM-Vertragsprüfungen, 9 JSON-Dateien sowie PHP-/JavaScript-Syntax erfolgreich. Keine zusätzlichen Tests, die nur CSS-Werte nachbilden.

Gerenderte Nachprüfung nach gezieltem Modulupdate: Die Symcon-Modulverwaltung zeigt 1.13.1. In derselben 974 px breiten Kachel misst das Raster jetzt 618/280 px statt 247/380/247 px. Hüttenküche steht zwischen unveränderten Bildern vollständig in einer Zeile (Titelhöhe 29,22 px statt 116,88 px). Keine horizontale Überbreite. Aktuelle persönliche Design- und Bildeinstellungen blieben erhalten; keine Gerätebefehle oder Benachrichtigungen zu Testzwecken gesendet. Eine versuchte temporäre Browsergrößenänderung änderte in dieser Umgebung die gemessene Viewport-/Kachelbreite nicht; daraus wird keine zusätzliche schmale Browserabnahme abgeleitet. Größenoverride zurückgesetzt. Schmale Ansicht und reale wiederkehrende Kopfmesswerte bleiben weitere Zielclientprüfungen; CSS-Bedingung und bestehende DOM-Verträge sind erhalten.

## Änderungen und Nachweise 1.13.0

334 PHP-Assertions und 182 JavaScript-DOM-Vertragsprüfungen erfolgreich. Neue Fälle prüfen fünf Modi, sofortiges und gespeichertes Ein-/Ausblenden des Farbfelds, unveränderte Akzentfarbe und Namen, null Statusvariablen, Schwarz/führende Nullen/ungültige Farben, eigene Überschrift mit erhaltenen Aktionen und Bildern, Hostfarbe gegen entgegengesetzten Gerätemodus, fehlende/ungültige/transparente Hostfarben, laufenden Designwechsel und Observer ohne Rückkopplung. Kontrastprüfungen für Schwarz, Weiß, mittleres Grau sowie orange und blaue Flächen: Haupt-/Hinweis-/Status-/Akzenttext mindestens 4,5:1 auf Grund-, Innen- und Bedienflächen. Die erste Prüfung mittleren Graus deckte unzureichenden Kontrast auf; die Ableitung wurde korrigiert und alle Fälle erneut bestanden.

Die bisherige 1.12.2-CSS-Zwischenfassung war nur lokal vorbereitet und wurde nicht veröffentlicht. Sie setzte Automatik mit Symcon-Design gleich. Version 1.13.0 trennt diese Modi gemäß V3, ohne bestehende gespeicherte Auswahlwerte umzuschreiben. Bekannte Device-/Audio-/Schreibschutzprüfungen bleiben erfolgreich. Kein zusätzlicher Polling-Timer für das Design, keine Geräteaktion durch Design- oder Formularvorschau.

Vor diesem Release wurde in der bestehenden Installation bereits die native Einstellung „Titel auf Karte anzeigen“ ausgeschaltet und in der echten Symcon-Kachel überprüft. Objektname und interner Titel blieben erhalten. Diese persönliche Objekteinstellung wird nicht exportiert und jetzt nicht automatisch verändert. Einrichtung ab Symcon 9.1 und Alternative für ältere Clients stehen in README/Formular.

Echter Symcon-Browser, gezieltes Update nur von WLANThermo: Formular zeigt Version 1.13.0 und fünf Farbschemata. Benutzerdefiniert zeigt sofort den Farbwähler; nach Übernehmen/Neuöffnung bleiben Farbe, Akzent und Anzeigename erhalten. In der realen hohen Kachel (729 px) sind html/body/main jeweils rgb(16,21,25), margin=0, Innenabstand 15px 20px aus dem SDK und scrollHeight=Viewporthöhe: Die freie Fläche ist vollständig gefüllt, kein unnötiger vertikaler Scrollbalken. Eigene graue Farbe #808080 wurde live übernommen und mit schwarzer Haupt-/Hinweisschrift angezeigt. Ausschalten der eigenen Überschrift verbirgt Titel und Dekoration, erhält den Anzeigenamen Hüttenküche und die Aktionen. Wieder einschalten stellt den Titel wieder her. Fest Hell wurde live als rgb(242,244,242) bestätigt. Anschließend die ursprüngliche Auswahl Automatisch und die ursprüngliche eigene Farbe #101519 wiederhergestellt; eigene Überschrift bleibt an. Der äußere Instanztitel bleibt wie zuvor nativ ausgeblendet. In der aktuellen Konfiguration öffnet Maximieren die native Symcon-Variablenliste, da die optionale erweiterte HTML-Vollbilddarstellung ausgeschaltet ist; diese Auswahl wurde nicht geändert.

Die automatische Freigabeprüfung lehnte einen weiteren gespeicherten Testwechsel der persönlichen Live-Instanz auf Dunkel ab: Die Implementierung der fünf Modi war autorisiert, die dauerhafte persönliche Auswahl Dunkel laut Prüfung nicht ausdrücklich. Diese Aktion wurde nicht ausgeführt oder über einen anderen Weg umgangen. Der ursprüngliche Modus Automatisch wurde anschließend erfolgreich wiederhergestellt. Weitere gespeicherte Designwechsel am Live-System benötigen eine ausdrückliche Freigabe; lokale Verträge für alle fünf Modi sind bestanden.

Noch ausstehend: weitere Live-Tests von Symcon-Design/Dunkel und den entgegengesetzten Gerätemodi, alle Farbschemata mit vielen gültigen Fühlern, beide äußeren Titelkombinationen, sehr breite/kleine und erweiterte HTML-Vollbildkacheln, SDK-Abstände mit null/ohne Angaben sowie IPSView/Android. Das Gerät ist aktuell nicht erreichbar; keine synthetischen Daten wurden als Live-Messung dargestellt. Die lokalen DOM-Verträge simulieren Hostfarben/Gerätemodus und ersetzen diese Clientprüfung nicht. Es wurden keine echten Gerätebefehle oder Pushover-Nachrichten zu Testzwecken gesendet.


## Änderungen und Nachweise 1.12.1

313 PHP-Assertions und 162 JavaScript-DOM-Vertragsprüfungen erfolgreich, außerdem JSON-/Struktur- und JavaScript-Syntaxprüfung. Eine zusätzliche PHP-Prüfung bestätigt die Instanzkennung im Kacheldatenmodell. 15 neue JavaScript-Fälle prüfen dauerhafte Ein-/Auswahl, getrennte Instanzen, Wiederöffnung ohne Testton, folgenden Zielübergang ohne weiteren Klick, bereits erreichte Ziele, bekannte und erst bei Wiedergabe erkannte Autoplay-Sperren, erhaltene Auswahl nach Ablehnung, gesperrten Speicher, fehlende Instanzkennung und erfolglose erste Aktivierung. Bestehende Zyklus-, Eingabe- und Statusprüfungen bleiben erfolgreich.

localStorage speichert ausschließlich eine Ein-/Auswahl pro Instanz und Browser-Origin, keine Zugangsdaten. Die gespeicherte Auswahl darf nicht als garantierte Browser-Autoplay-Erlaubnis bezeichnet werden. Ohne verfügbare Policy-Auskunft wird die Erlaubnis erst beim echten Wiedergabeversuch festgestellt; Fehler bleiben sichtbar. Kein automatischer Testton beim Öffnen und keine neuen Klänge oder Audiodateien. Echte Symcon-Prüfung: Die Modulverwaltung zeigt nach dem gezielten Update Version 1.12.1. In der laufenden Browserkachel wurde „Ton aktivieren“ einmal angeklickt; sie bestätigte „Hinweiston ist aktiviert und für dieses Gerät gespeichert“. Nach vollständigem Neuladen der Visualisierung zeigte sie ohne weiteren Tonklick „Ton gespeichert“ und aria-pressed=true. Das Audioelement stand bei currentTime=0 und paused=true: Beim Wiederöffnen wurde kein Testton abgespielt. Damit sind Speicherung und Wiederherstellung im Browser nachgewiesen. Eine neue echte Zielüberschreitung ohne vorherigen Klick, andere Browserprofile, ein Rechnerneustart und IPSView-Geräte bleiben gesonderte Praxistests; eine gespeicherte Auswahl garantiert keine Autoplay-Berechtigung.

## Änderungen und Nachweise 1.12.0

312 PHP-Assertions und 147 JavaScript-DOM-Vertragsprüfungen erfolgreich, außerdem JSON-/Struktur- und PHP-/JavaScript-Syntaxprüfung. Bestehende Standby-Prüfungen erwarten jetzt eine aktive Pollinginstanz bei weiterhin falscher Online-/Gültigkeitsanzeige und gesperrten Geräteaktionen. Neue PHP-Fälle prüfen Toneinstellungen, getrennte optische Warnung, Ausschluss von Kopf-/Garraum, stabile Quellen-/Zielschlüssel, Lautstärkegrenzen und vollständig eingebettete Audiodaten. Neue JS-Fälle prüfen explizite Audiofreigabe, Testton, Zielübergang, Pendeln, Abkühlzyklus, Wiederverbinden, Datenlücke, Quellwechsel, Abschalten, abgewiesene Wiedergabe und verspätete Audiozusage.

Der 1,2-Sekunden-Hinweiston wurde mit Sound erzeugt und für die eingebettete Wiedergabe aus dessen bestehendem Material auf mono PCM16/16 kHz umgerechnet und im Pegel angepasst. Keine Musik, keine Sprachwiedergabe und kein JavaScript-Tonsynthesizer. Die private Fortsetzungsdatei wird nicht im Repository benötigt.

Echte Symcon-Prüfung nach dem gezielten Modulupdate: Die Modulverwaltung zeigt Version 1.12.0; die bestehende Instanz zeigt Aktiv statt Standby. Die vorhandene Konfiguration und die Auswahl von 40 eigenen Variablen bleiben erhalten. Die Kachel zeigt bei nicht erreichbarem Gerät weiterhin Standby und den Erreichbarkeitshinweis.

In der laufenden Symcon-Kachel wurde „Ton aktivieren“ angeklickt. Die Ansicht zeigt anschließend „Ton an“ und die Aktivierungsbestätigung. Das reale HTML-Audioelement meldet duration=1.2, ended=true, readyState=4 und keinen Medienfehler. Damit sind die bewusste Freigabe und vollständige Browserwiedergabe geprüft; die tatsächliche Lautsprecherausgabe hängt von Gerätelautstärke und Stummschaltung ab. Eine echte Zielüberschreitung am ausgeschalteten Thermometer wurde nicht ausgelöst. IPSView, Android-/iOS-Geräte sowie gesperrte Displays und Hintergrundbetrieb bleiben gesonderte Zielgerätetests.

## Repository-Übergabe

Die spätere Fortsetzung wird durch AGENTS.md, WEITERENTWICKLUNG.md, Entwicklungsvorlage V2, README-Einstieg und GitHub-Prüfworkflow dokumentiert. Die Übergabe ändert keine Laufzeitdateien und keine Modulversion. Relative Links der neuen Einstiegsdokumentation und GitHub-Dateiabgleich werden separat geprüft. Historische Testergebnisse unten bleiben dem damaligen Modulstand zugeordnet; der neue GitHub-Workflow liefert eigene Prüfergebnisse zu seinen jeweiligen Commits.

## Änderungen und Nachweise 1.11.9

Die CSS-Regel `.limits-form button` hatte alle verschachtelten Zifferntasten mit `grid-column:1/-1` über drei Spalten gespannt. Sie und die speziellere Schriftregel sind auf `.limits-form>button` begrenzt. Das vorhandene Dreispaltenraster des Ziffernblocks kann dadurch wirken. Keine Änderung der Eingabe-/Sende-Logik. Bestehende 302 PHP- und 132 JavaScript-Vertragsprüfungen sowie Struktur-/Syntaxprüfung erfolgreich. Die Prüfungen ersetzen keine gerenderte Browserkontrolle; Darstellung am Tablet prüfen.

## Änderungen und Nachweise 1.11.8

302 PHP- und 132 JavaScript-Vertragsprüfungen erfolgreich. Zwei zusätzliche DOM-Vertragsfälle prüfen den Standort von Verbindung/Aktualisieren unten in schmaler Ansicht und die Wiederherstellung unter dem Titel bei breiter Ansicht. Vorhandene Prüfungen für Geräteinfos, Touch-Eingabe, Fühleraktionen und Schreibschutz bleiben erfolgreich.

CSS ordnet bis 940 px die Kopftemperatur links und Fühlerauswahl rechts in derselben Zeile an, bis 400 px untereinander. Verbindung/Aktualisieren werden physisch in den unteren Informationsbereich verschoben. Die Gruppe bleibt ohne Gerätedetails sichtbar. Kein gerenderter Browsernachweis: am Zielclient Breitenwechsel, mehrere/lange Fühlernamen und ausgeschaltete Gerätedetails prüfen. Android-Vollbildbedienung aus 1.11.7 weiterhin am Tablet prüfen.

## Änderungen und Nachweise 1.11.7

302 PHP- und 130 JavaScript-Vertragsprüfungen erfolgreich. Neue Fälle prüfen die physische Verschiebung der Geräteinfos bei Start in schmaler Ansicht, beide Richtungen des Breitenwechsels, Readonly/Inputmode der Touch-Eingabe, Ziffernblock ohne sofortiges Senden, getrenntes Fertig/Übernehmen, leere/zu große Werte sowie Touch-Vorlagenauswahl ohne Systemdialog.

Der DOM-Vertrag ist kein Browser-Rendering. Schmale Breiten 320/400/500/940 px sowie breite Ansicht, lange Namen, ein/zwei Bilder, mehrere Fühler und Ein-/Ausblenden sind im echten Symcon-Browser zu prüfen. Auf dem betroffenen Android-Tablet Obergrenze und Vorlagen im Vollbild mehrfach bedienen und prüfen, ob die Systemnavigation verborgen bleibt. Die bisherige Ursache ist nicht reproduziert; die eigene Eingabe vermeidet den vermuteten Tastatur-/Dialogauslöser, steuert aber weder Android-Systemleisten noch den Vollbildzustand der Host-App.

## Änderungen und Nachweise 1.11.6

302 PHP- und 117 JavaScript-Vertragsprüfungen erfolgreich. Zusätzliche HTML-Parserprüfung bestätigt die direkten Kinder des rechten Kopfbereichs in Reihenfolge details/header-device-line/wired-selector, die Informationskinder telemetry/updated und die dazwischenliegende Gerätegruppe device/bluetooth. Kein Footer oder Grid-Reordering mehr für diese Gruppen. Die bisherigen Aktionen bleiben unverändert.

Das letzte Benutzerbild zeigte noch Fühlerbuttons oben und Informationen unten. Ohne tatsächlichen Clientzugriff ist nicht geklärt, ob vorherige Darstellung/CSS unverändert geladen wurde. Die neue feste DOM-Reihenfolge reduziert diese Abhängigkeit. Echte Positions-/Klickprüfung nach vollständigem Austausch von HTML/CSS und Neuladen bleibt erforderlich.

## Änderungen und Nachweise 1.11.5

302 PHP- und 117 JavaScript-Vertragsprüfungen erfolgreich. Auf ausdrücklichen Benutzerwunsch Layout-Alternative umgesetzt: statische Akku-/WLAN-/Zeitinformationen übernehmen die obere Position, Fühlerauswahl steht unterhalb im selben Container wie Bluetooth. HTML mit Parser auf die gemeinsamen Vorfahren von Auswahl und Bluetooth geprüft. Gerätedetails-aus-Regeln lassen die Fühlerauswahl sichtbar.

Keine Änderung der Aktions-/Sichtbarkeitslogik und keine weitere Behauptung über die Ursache des bisher blockierten Clientbereichs. Der Benutzer bestätigte den vorherigen Fehler weiterhin, während Bluetooth funktioniert. Die neue Position muss nach vollständig geladenem HTML im echten Browser und ohne Größenänderung geprüft werden.

## Änderungen und Nachweise 1.11.4

302 PHP- und 117 JavaScript-Vertragsprüfungen erfolgreich. Benutzerpräzisierung: Symcon im Browser, Bedienung erst nach Änderung der Rasterbreite/-höhe. Kein Maximieren. Auf die betroffene Seite besteht hier kein Browserzugriff; die konkrete Anfangsgeometrie/Hittest-Abdeckung ist daher nicht reproduziert.

CSS setzt die rechte Kopfspalte auf die volle Breite ihrer Grid-Spalte, streckt den Selektor und lässt Buttontexte innerhalb der Fläche schrumpfen. Dies entfernt die bisherige Inhalts-/Prozentbreitenabhängigkeit. Der in 1.11.3 eingeführte stopPropagation-Eingriff ist wieder entfernt. Neue Verträge prüfen direkte Klickverarbeitung ohne Ereignisunterdrückung, unmittelbar versendeten Sichtbarkeitsauftrag und Wiederfreigabe nach der Antwort ohne Resize-Handler. Sie simulieren keine native Browsergeometrie.

Realer Zieltest erforderlich: Visu vollständig laden, vor jeder Größenänderung beide Buttons bedienen, danach Raster ändern und Verhalten vergleichen. Normale Breiten und lange Fühlernamen kontrollieren. Keine synthetischen Resize-Ereignisse oder Reload-Schleifen implementiert. Eine definitive Behebung des Client-Hit-Tests kann aus diesen lokalen Verträgen nicht abgeleitet werden.

## Änderungen und Nachweise 1.11.3

302 PHP- und 115 JavaScript-Vertragsprüfungen erfolgreich. Der Benutzer meldete die einzelnen Augen-Buttons als nicht anklickbar. Ohne Zugriff auf den betroffenen Client ist die konkrete Hit-Test-/Ereignisursache nicht reproduziert. Korrigiert wurden die browserabhängige Details-Hülle, mögliche überlagerte Kopf-Klickflächen und die Weitergabe von Button-Ereignissen an Kachel-Gesten.

Der Test-DOM übernimmt nun die tatsächlichen Tags der statischen HTML-IDs. Neue Verträge prüfen normalen sichtbaren Buttoncontainer im Schreibschutz, gestoppte Pointer-Weitergabe, echten Menübutton samt aria-expanded sowie Öffnen/Schließen durch tatsächliche Button-Handler statt künstlichem Setzen einer nativen open-Eigenschaft. Bestehende Sichtbarkeitsaktionen, persistente Auswahl, Antwort-/Doppelklickbehandlung und Escape bleiben geprüft.

CSS-Klickfläche und Ebenenreihenfolge wurden nicht im gerenderten Zielclient gemessen. Auf dem echten Client sind Klick auf Icon/Name/Hintergrund, Touch, Geräte-Schreibschutz, zwei/vier/fünf Fühler, Live-Daten und Kopfkachelüberlagerung zu prüfen. HTML-/JS-Neuladen nach dem Update ist notwendig.

## Änderungen und Nachweise 1.11.2

302 PHP- und 110 JavaScript-Vertragsprüfungen erfolgreich. Die Fehlerursache aus dem Screenshot wurde im Test nachgestellt, indem die bislang im Runtime-Stub selbst definierten HTML-/NONE-Konstanten entfernt wurden. Alle Neuinstanzen des Modulvertrags laufen nun ohne diese Konstanten. Zusätzlich geprüft: deaktivierte Kachel ohne NONE-Konstante, Vollbildwunsch ohne Vollbildkonstante (HTML-Rückfall), dokumentierter Vollbildtyp bei später definierter Konstante und vollständige Initialdaten nach Wiederaktivierung. Kein globales Nachdefinieren von Konstanten im Modul.

SetVisualizationType verwendet die offiziell dokumentierten Zahlen 0/1 nur als Rückfall für fehlende NONE-/HTML-Konstanten. Der Vollbildtyp bleibt an vorhandene SDK-Unterstützung gebunden. Der Screenshot belegt die fehlende HTML-Konstante, nicht die tatsächliche Symcon-Versionsnummer. Ein echtes Neuanlegen auf der betroffenen Installation wurde hier nicht durchgeführt.

Der Test deckte zusätzlich einen alten Deaktivierungspayload nach schnellem Wiederaktivieren auf. Zurücksetzen der Versand-Hashes beim Abschalten erzwingt korrekte Wiederaktivierungsdaten. Bestehende Variablen-/Bild-/Aktionsverträge bleiben erfolgreich.

## Änderungen und Nachweise 1.11.1

Reine CSS-Layoutkorrektur: ab 941 Pixeln gleich breite Außenspalten und mittlere Temperaturspalte; eigene schmale Zeile weiterhin zentriert. 298 PHP- und 110 JavaScript-Vertragsprüfungen erfolgreich. Diese Regressionstests bestätigen keine gerenderte Zentrierung; tatsächliche Darstellung bei breiten/schmalen IPSView-Kacheln bleibt zu prüfen.

## Änderungen und Nachweise 1.11.0

298 PHP- und 110 JavaScript-Vertragsprüfungen erfolgreich. Neue UI-Verträge prüfen vier direkte Fühlerbuttons, Wechsel zum zunächst geschlossenen Menü bei fünf, Erhalt eines geöffneten Menüs bei Live-Daten und bestätigter Sichtbarkeitsänderung, Escape mit Fokus am Schalter, zehn verfügbare Fühler, Rückkehr zur direkten Leiste und Wegfall des Schalters bei leerer Auswahl. Bestehende persistente Sichtbarkeit, Schreibschutz und Warn-/Pushover-Verträge bleiben enthalten.

Statisches HTML verlegt Verbindung/Aktualisierung in die linke Kopfspalte und die Auswahl in die rechte. CSS legt die Mehrfachliste absolut über den Inhalt, begrenzt sie auf die Fensterbreite und richtet die Kopftemperatur oben aus. Drei/vier direkte Schalter erhalten zwei Spalten. Diese Struktur-/DOM-Verträge bestätigen weder gerenderte Geometrie noch echtes Touchverhalten. Kein neuer Browser-/IPSView-/Gerätetest.

Zielprüfung: zwei, vier, fünf und zehn Fühler, lange Anzeigenamen, schmale Kachel, Menü öffnen und nacheinander mehrere Fühler aus-/einblenden, Live-Aktualisierung, Escape/Fokus und weiterhin unveränderte Kopftemperaturposition. Der KI-Bildentwurf ist keine Aufnahme des implementierten Codes.

## Änderungen und Nachweise 1.10.2

298 PHP- und 102 JavaScript-Vertragsprüfungen erfolgreich. Neue UI-Verträge prüfen Bilder links/rechts in der gültigen Kopftemperatur, untereinander links sowie Rückkehr an den Titel bei ausgeschalteter Kopftemperatur. Das Verschieben verwendet bestehende Bildknoten; unveränderte Bilddaten werden nicht neu gesetzt.

Timer-Verträge prüfen sichtbare neue Rückmeldung, vollständiges Ausblenden/Leeren durch den aktuellen Timer und Schutz einer neueren Rückmeldung vor einem veralteten Callback. Zeitdauern sind im Code vier Sekunden für normale Hinweise und acht Sekunden für Fehler. Testtimer führen die Callbacks kontrolliert aus; sie messen keine reale Browserzeit. Dauerhafte Gerätedatenfehler sind von der temporären Infoleiste getrennt.

CSS reserviert gleich breite Bildspalten um den mittleren Messwert und verkleinert Bildspalten/Schrift bei schmalen Kacheln. Keine gerenderte IPSView-/Browser-Prüfung. Am Zielsystem prüfen: beide/ein/keine Bilder, beide Anordnungen, ungültige Kopftemperatur, schmale Breite und schnell wechselnde Rückmeldungen.

## Änderungen und Nachweise 1.10.1

298 PHP- und 95 JavaScript-Vertragsprüfungen erfolgreich. Zusätzliche UI-Verträge prüfen die ausschließlich aus Icon und Fühlername bestehenden Drahtbuttons, das unmittelbar in der Vorgabenfläche liegende native Select ohne Details-Vorstufe sowie Auswahl ohne Schreibauftrag mit anschließend sichtbarer Übernahme. Bestehende Bestätigungs-/Persistenz-, Schreibschutz- und Sichtbarkeitstests bleiben enthalten.

Die Auswahlfläche ist ein Label mit einem über die gesamte Fläche angeordneten nativen Select; es wird kein showPicker-Aufruf oder künstliches Doppelklicken verwendet. Die visuelle Zusammenfassung bleibt darunter sichtbar. Tastaturfokus wird über focus-within umrandet. DOM-Verträge bestätigen keine tatsächlich geöffnete Browser-/IPSView-Auswahlliste. Kopfbreiten/Bildgrößen sind ausschließlich CSS-Anpassungen und benötigen visuelle Prüfung auf dem Zielclient.

## Änderungen und Nachweise 1.10.0

298 PHP- und 92 JavaScript-Vertragsprüfungen erfolgreich. Neue tests/visibility.php prüft nur gültige Drahtfühler ohne Kopfkanal in der Leiste, Ausblenden im Schreibschutz ohne HTTP-Abruf/POST, weiter sichtbaren Wiederherstellungsbutton, persistente Auswahl in neuer Modullaufzeit, Zurückweisen alter Grenzanfragen, Wiedereinblenden, Ausschluss von Bluetooth/Kopfkanal, übergeordnete Modul-Auswahl, Typ-/Parameterfehler, Hostwechsel und Sonderfall Kopftemperatur. Ein simuliertes Pushover-Szenario bestätigt die Unterdrückung von Zielmeldungen für verborgene Drahtfühler.

JavaScript prüft beschriftete Buttons mit aria-pressed, Betätigung im Geräte-Schreibschutz, bestätigungsgebundenen Umschaltauftrag und Doppelklicksperre, Entfernen ausschließlich der Drahtkachel bei weiter bestehendem MEATER-Paar, erreichbare Leiste/Erklärung bei vollständig verborgenen Kacheln, Wiedereinblenden, leere Leiste und Erhalt offener Fremd-Eingaben während und nach der Umschaltung.

Sichtbarkeitsaktionen sind schema-/kanalgeprüft, über die Instanz-Semaphore serialisiert und schreiben ausschließlich ein Instanzattribut. Es erfolgen weder Geräteschreibzugriffe noch automatische Modul-Eigenschaftsänderungen. Die serverseitigen Freigaben der Gerätesteuerung bleiben bestehen. Keine neuen Statusvariablen. CSS und SVG-Zustände wurden im DOM-Vertrag geprüft, nicht als gerendertes IPSView-Layout.

Offene Zielprüfung: Leistenposition bei schmalen/breiten Kacheln, Touch/Keyboard, alle Drahtfühler aus und wieder ein, Client-Neuladen, vorhandene Moduleigenschaftsauswahl und mehrere gleichzeitig geöffnete Visualisierungen. Reale Pushover-Zustellung bleibt weiterhin offen.

## Änderungen und Nachweise 1.9.0

284 PHP- und 83 JavaScript-Vertragsprüfungen erfolgreich. Neue Tests in tests/notifications.php verwenden eine kontrollierte Uhr und einen simulierten Pushover-Transport; es wurde keine echte Nachricht versendet. Geprüft sind Vorlauf 1/0,5 °C, exakte Zielerreichung, MEATER-Garraum-Ausschluss, abschaltbarer Farbeffekt, eigener Fühlername/Ist/Ziel, einmalige Vorwarnung und separate Zielmeldung, Pendeln, persistente Zustände, fünf Minuten Abkühlung, Zielwechsel, geheime Schlüssel außerhalb von Snapshot/Visu, Kanalabwahl, versteckte Kanäle, Versandfehler bei weiterhin aktiver Instanz, Pause/Wiederholung, Fahrenheit-Vorlauf und fehlende Schlüssel. Ergänzend: Stopp bei API-Ablehnung und explizites Rücksetzen, globale Netzfehlerpause für andere Fühler sowie getrennte Vorwarnungs-/Zielmeldungsschalter.

JavaScript prüft rote/pulsierende Zustandsklassen, optionale Hauptanzeige, abschaltbares Pulsieren bei verbleibendem Farbeffekt, Wegfall des Alarmzustands, Beschriftung Vorgaben und Versandfehler in der Kachel. Die Farbe/Animation und die nach rechts verschobene MEATER-Grenze sind nicht mit einem echten Browser/IPSView geprüft. Bestehende reduzierte Bewegungs- und Animationsregeln bleiben wirksam.

Native HTTPS-Implementierung anhand der offiziellen Pushover-API geprüft: fester Endpunkt, POST/Formulardaten, TLS-Verifikation, keine Redirects, 3 Sekunden Verbindung/5 Sekunden gesamt. HTTP 4xx und Status != 1 stoppen Wiederholungen bis Korrektur/Rücksetzen. Temporäre Fehler frühestens nach 60 Sekunden erneut; maximal ein Versuch pro Poll. Annahme durch Pushover ist keine Handy-Zustellbestätigung. Bei Antwortverlust ist doppelte Annahme nicht vollständig auszuschließen. Keine Zugangsdaten in Fehler-/Debugtext oder Kachelpayload. Keine neuen Statusvariablen.

Echte Zielprüfung bleibt erforderlich: App-Token und User-Key konfigurieren, eigene Kanalwahl prüfen, Temperatur über beide Schwellen führen, Neustart/Pendeln und geändertes Ziel prüfen, Netzverlust/API-Ablehnung behandeln, Handy-Eingang sowie rote Anzeige/Puls/Bewegung aus am Zielclient kontrollieren.

## Änderungen und Nachweise 1.8.0

258 PHP- und 78 JavaScript-Vertragsprüfungen erfolgreich. PHP prüft bestätigte Vorlagenspeicherung, weiteren Abruf und Wiederherstellung in einer neuen Test-Modullaufzeit, Ablehnung widersprüchlicher Vorlage/Grenze vor dem POST, keine veraltete Bestätigung bei externer Grenzänderung/anderer Quelle/entfernter Sammlung. Upload-Prüfung mit kleinen PNG-Daten: zwei Bilder, Einzel-Ausblendung ohne Löschen, Auslassen unveränderter Bilder bei einem geänderten Live-Messwert, vollständige Initialdaten unabhängig vom Versandpuffer sowie Ablehnung ungeeigneter bzw. zu großer Daten.

JavaScript prüft geschlossene Vorlagen-Wertkachel mit bestätigtem Namen und Temperatur, Erhalt bei Live-Aktualisierung, Entfernen alter Bestätigung, Bildanordnung vor/hinter dem Titel bzw. untereinander, Erhalt bei Updates ohne Bildpayload, Rückkehr zur Flamme und entfernte Fühlerzählung. Weiterhin geprüft sind Auswahl ohne POST, ausdrückliche Übernahme, Schreibschutz und MEATER-Rollen.

Der Upload ist über das offiziell dokumentierte SelectFile-Formularelement angebunden. Getestet wurden dessen gespeicherte Base64-Werte und ihre Verarbeitung; kein tatsächlicher Datei-Dialog in einer laufenden Symcon-Konsole. Bildprüfung über getimagesizefromstring und MIME-Positivliste; 256 KiB/2048 Pixel je Seite als Grenzen. Nur Hashes der Bildpayloads werden als Versandpuffer gespeichert. Initiale Kachel enthält Bilder immer, Folgeupdates nur bei Änderungen. Keine externen URLs oder neuen Statusvariablen.

Offen am Zielsystem: echte Uploads/Ersetzen/Ausblenden, PNG/JPEG/GIF/WebP im Client, beide Layouts bei schmaler Kachel, bestätigte Vorlagenwahl nach Browser-Neuladen und Symcon-Neustart. DOM-Verträge bestätigen kein gerendertes IPSView-Layout.

## Änderungen und Nachweise 1.7.0

245 PHP- und 70 JavaScript-Vertragsprüfungen erfolgreich. PHP prüft Startvorlagen, gespeicherten Anzeigenamen und erneutes Laden in der dynamischen Tabelle, unveränderte Originalnamen/MEATER-Zuordnung, Celsius/Fahrenheit-Umrechnung, bestätigtes Schreiben der umgerechneten Temperatur, leere Sammlung ohne Hilfsvariablen sowie ungültige Vorlagen-/Aliaswerte.

JavaScript prüft Darstellung der Vorlagen mit Einheit, Auswahl ohne Schreibauftrag, Erhalt der Auswahl bei Live-Daten, Übernahme auf den richtigen Kernkanal, Zurücksetzen geänderter/entfernter Vorlagen, Schreibschutz, leere Sammlung, Ausschluss der MEATER-Garraumrolle und sichere Anzeigenamen mit erhaltener Paarung.

Die Sammlung verwendet denselben validierten Kanal-Schreibpfad wie das manuelle Grenzformular. Es gibt keinen automatischen Gerätezugriff durch bloße Auswahl oder Konfigurationsänderung. Native Auswahl und Übernahme bleiben bei Schreibschutz gesperrt. Die Startwerte stammen aus dem Benutzerwunsch. DOM-Vertragstests bestätigen keine Browsergeometrie, Touch-Darstellung oder echte Gerätekommunikation. Reale IPSView-Prüfung bleibt offen.

## Änderungen und Nachweise 1.6.2

236 PHP- und 60 JavaScript-Vertragsprüfungen erfolgreich. Der neue Fühler-Grenzwert steht in der nativen Summary. Der Vertrag prüft den vollständigen sichtbaren Grenzwert bei geschlossenem Editor, Erhalt offener Eingaben bei Live-Daten und dauerhafte Wertanzeige bei verborgenem/geschlossenem Editor im Schreibschutz. Kern-/Garraum-Trennung, Kopfkanal ohne Doppelanzeige, Schreibaufträge und Prognose bleiben abgedeckt. Die bisherigen Kopfkachel-Editorprüfungen entfallen mit der ausdrücklich entfernten Kopfbedienung.

Titel/Kopftemperatur/Geräteinformationen stehen im Kopfbereich. Native Grenz-Details werden per CSS-Grid nach oben angeordnet; nur das Formular klappt auf. Kein Browserlayout- oder echtes IPSView-Ergebnis wird aus DOM-Vertragsprüfungen abgeleitet. Reale Zielprüfung: breite und schmale Kachel, aufgeklappte Eingabe, Schreibschutz, MEATER-Paar, Kopfkanal ohne gültigen Wert und Gerätedetails ausgeschaltet.

## Änderungen und Nachweise 1.6.1

236 PHP- und 61 JavaScript-Vertragsprüfungen erfolgreich. Neue Konfigurationsfelder sind registriert und im Formular vorhanden. PHP prüft Titel/Kopfanzeige-Standard, eigene Beschriftungen und Kanalnummer, Ausschluss gesperrter Messwerte, ungültige Kanalnummer, überlange Texte und Standardtexte bei leeren Eingaben. Keine zusätzlichen Statusvariablen.

JavaScript prüft Titel/Temperaturausgabe, Vermeidung doppelter Kanäle und passende Übersichtszähler, Rückkehr nach Abschalten, fehlenden/ungültigen Kopfkanal, Wegfall einer leeren Übersicht, Kopfkanal aus einem MEATER-Paar, sichere Textausgabe, erhaltene offene Eingabe, Schreibauftrag für die gewählte Kanalnummer, Verwerfen beim Kanalwechsel, Garraum ohne Eingabe und Schreibschutz.

CSS ordnet Titel, Kopfkachel und Verbindung auf breiten Flächen nebeneinander an; unter 700 Pixeln steht die Kopfanzeige in einer eigenen Zeile. Die Tests sind DOM-Vertragsprüfungen und bestätigen kein Browserlayout. Echte IPSView-Darstellung und Gerätebedienung bleiben am Zielsystem zu prüfen. Die Vorschau verwendet tatsächlichen Kachelcode mit synthetischen Messwerten.

## Änderungen und Nachweise 1.6.0

230 PHP- und 48 JavaScript-Vertragsprüfungen erfolgreich. Neu geprüft: Rollen/Paar-ID aus eindeutigen Namen; keine Paarung unterschiedlicher oder doppelter Namen; keine Vermutung für anonyme Bluetooth-Kanäle; ausdrückliche Zuordnung; Ablehnung doppelter, identischer und leer benannter Zuordnungen; Ausschluss ungültiger/ausgeblendeter Messstellen; serverseitige Garraum-Schreibsperre; unveränderte Originalnamen.

JavaScript prüft gemeinsame Anzeige beider Werte, genau ein Kern-Obergrenzenformular, korrekte Kernkanalnummer im Schreibauftrag, Garraum ohne Kern als reine Anzeige, Garraum-Hauptanzeige ohne Zielwarnung/Prognose, verschwundenen Garraumsensor, zwei MEATER bei vertauschter Reihenfolge und getrennte Anzeige ohne Paar-ID. Keine neue Browserlayout-/IPSView-/Geräteprüfung. Die neue Konfigurationsliste wird von der Formular-/Eigenschaftsstrukturprüfung erfasst.

Die offizielle Firmware wurde am dokumentierten Commit 06d456ca232bc26784d3349f79f222de41436921 geprüft: API::channelAry liefert keine Adresse/lokale Messstellen-ID; TemperatureGrp::add/remove verändert die Kanalliste dynamisch. Deshalb gibt es keine automatische Zuordnung nach Kanalnummern. Eindeutige Namenspaare oder ausdrückliche Konfiguration bilden die Zuordnungsgrundlage.

Am Zielsystem prüfen: zwei echte MEATER mit eindeutigen Namen oder expliziter Zuordnung, einzelne Messstellen aus-/einschalten, Bluetooth-Verbindungsabbruch, schmale IPSView-Kachel, Hauptanzeige für Kern bzw. Garraum sowie Kern-Obergrenze schreiben. Die berechnete Garzeit bleibt eine Trend-Schätzung.

## Änderungen und Nachweise 1.5.2

218 PHP- und 40 JavaScript-Vertragsprüfungen erfolgreich. Zusätzlich geprüft: separate Zielzeit im Hauptbereich bei gültiger Prognose und Entfernung der alten Zielzeit/geschätzten Hervorhebung bei Plateau. Der isolierte Vorschaucode besteht ebenfalls denselben JavaScript-Vertrag. Keine neue Browserlayout-, IPSView- oder Geräteprüfung. Die Vorschau zeigt die optionale Hauptanzeige mit synthetischen Daten; der Modulstandard bleibt unverändert.

## Änderungen und Nachweise 1.5.1

218 PHP- und 38 JavaScript-Vertragsprüfungen erfolgreich. Neue Grenzfälle: aktueller Geräte-Min-Wert weicht vom Kachelcache ab; Min wird bei Kollision auf neue Max minus ein Grad gesetzt; beide Werte stehen in einem POST; Bestätigung nennt die Anpassung; am API-Limit -30 sind beide Werte gleich; bereits gleiche Grenzen werden nicht unnötig geändert; Schreibschutz, allgemeine Skriptschnittstelle, Dezimaleingaben und fehlgeschlagene Übernahme bleiben abgesichert.

Die Geräteoperation wurde in einen gemeinsamen internen Pfad aufgeteilt. Nur der Kachelpfad aktiviert die automatische Min-Anpassung. Validierung und Auswahl der korrigierten Werte erfolgen nach frischem Lesen unter derselben Semaphore wie Schreiben und Rücklesen.

JavaScript prüft die standardmäßig geschlossene native Detailzeile, Erhalt des geöffneten Zustands bei Live-Daten, kompakte Restzeit/Zielzeit, weiterhin verfügbare Grafik/Reset sowie Aktivierung und Stoppen des Animationszustands bei Prognose bzw. Plateau. CSS implementiert weiche Breitenänderungen und einen Lichtlauf mit Abschaltung über Moduloption und reduzierte Bewegung. Ein DOM-Vertragstest bestätigt keine gerenderte Animation oder tatsächliche Kachelhöhe. Die visuelle Prüfung auf den Zielgeräten bleibt offen.

## Änderungen und Nachweise 1.5.0

Die Prognoseprüfungen aus 1.5.0 sind weiterhin enthalten. Zusätzlich geprüft: bekannte lineare Restzeit (72→75 °C in zehn Minuten, Ziel 82 °C: etwa 23 Minuten 20 Sekunden), gleiche Prognose in Fahrenheit, Lernphase, erreichte/fehlende Obergrenze, Plateau, Abkühlung, neu eintretendes Plateau, verrauschte Verläufe, veraltete Daten, Fühlerwechsel, lange Unterbrechungen, abrupte Sprünge, rückwärts laufende Uhr, schneller Mehrfachabruf, ferne Prognosen und Speicherbegrenzung.

Modulintegration wird mit kontrollierter Uhr und tatsächlichen simulierten Geräteabrufen geprüft: keine Hilfsvariablen, Zieländerung ohne Verlust der Temperaturreihe, Reset ohne Geräte-POST und ohne künstliche Messpunkte, gesperrte Bedienung, Diagramm aus, ungültiger/wieder verbundener Fühler, Prognose aus und falsches Trendfenster. Die Vorschau wird aus wirklich durch die Implementierung berechneten synthetischen Testreihen erzeugt; sie ist keine Geräteaufzeichnung.

JavaScript prüft Restzeittext und Zielzeit, Trend, gültige SVG-Koordinaten für Messung/Ziel/Prognose, Startwertfortschritt, getrennte Diagrammabschaltung, Entfernung alter Prognosen bei Plateau, internes Reset-Kommando und vollständiges Ausblenden. Das bleibt ein DOM-Vertragstest; tatsächliche Browser-/IPSView-Darstellung wurde nicht bestätigt.

Die Buffergrenzen werden durch getrennte Fühlerbuffer mit höchstens 361 Punkten eingehalten; Diagramme erhalten maximal 48 echte Punkte. Der Versandpuffer speichert nur noch den Hash der letzten Nachricht statt einer Kopie sämtlicher Verläufe. Kein Archiv oder zusätzliche Variable wird angelegt.

Die Tests bestätigen Rechen- und Fehlerbehandlung, nicht die Prognosegüte bei echtem Gargut. Eine lineare Trendfortschreibung ist keine physikalisch vollständige Garzeitberechnung und keine Garantie. Zukünftige Heizleistungsänderungen, Nachgaren und Temperaturplateaus können nicht vorhergesagt werden.

## Änderungen und Nachweise 1.4.3

Zusätzlich geprüft: Die Kachel schreibt ausschließlich max und erhält den Min-Wert am Gerät. Der Min-Wert wird nicht mehr im Kachel-Datenpaket übertragen; veraltete Kachelanfragen mit min werden ohne Geräteschreibzugriff abgewiesen. Untergrenzenalarme werden in der Kachel nicht als Obergrenzenüberschreitung dargestellt. Die echte tile.js wurde zusätzlich auf ein Formular mit nur einem Obergrenzenfeld, max-only-Nachrichten, entsprechend beschriftete Hauptanzeige und ausgeblendete Verhältnisgrafiken bei nichtpositiven Obergrenzen geprüft. Die bisherige Skript-/Variablenverwaltung bleibt erhalten.

Kein neuer Test mit einer laufenden Symcon-/IPSView-Installation oder realer Hardware. Dieser Absatz beschreibt die damalige Änderung 1.4.3; die Restzeitschätzung ist seit 1.5.0 ergänzt. Balken und Ring sind reine Temperaturanzeigen, keine Zeitprognosen.

## Änderungen und Nachweise 1.4.2

Zusätzlich geprüft: Fehlerwert 999 und getrennte Bluetooth-Fühler werden aus dem Kachel-Datenpaket entfernt, Null Grad bei kabelgebundenem Fühler bleiben gültig, Variablen-IDs bleiben erhalten, unzulässige Kachelaktionen auf ungültige Fühler werden abgewiesen, Fühler verschwinden bei Geräteausfall und kehren bei Erholung zurück. Große Hauptanzeige ist standardmäßig aus, kann live eingeschaltet werden und ersetzt keinen fehlenden festen Hauptfühler. JavaScript filtert ungültige Daten ebenfalls, entfernt Karten aus dem DOM und zeigt bei fehlenden Daten einen Hinweis.

IPSView: Die primäre Herstellerdokumentation zu TileHtml wurde geprüft. Die Instanz verwendet standardmäßig den normalen HTML-SDK-Typ. Der Vollbildtyp wird nur noch bei ausdrücklicher Konfiguration und verfügbarer Konstante verwendet. Beide Typauswahlen sind im Modulvertrag getestet. Kein tatsächlicher IPSView-Client war verbunden; daraus wird keine erfolgreiche Clientprüfung abgeleitet. Einbindungsschritte und Herstellerquelle stehen in README.md.

## Gemeldeter Fehler und Regression 1.4.1

Der Screenshot des Zielsystems meldete einen nicht unterstützten Werttyp in `libs/Visualization.php`, Zeile 131 der Version 1.4.0. Dort wurde ein PHP-Array direkt an UpdateVisualizationValue übergeben. Die bisherige Simulation akzeptierte Arrays und konnte diesen Fehler deshalb nicht erkennen.

Die Simulation wurde zuerst um die native Typgrenze erweitert. Mit dem unveränderten 1.4.0-Laufzeitcode brach der Test daraufhin an exakt diesem Aufruf mit „Cannot auto-convert value for parameter Value (Type is not supported)“ ab. Nach Umstellung beider Sendepfade auf JSON-Text bestanden alle Prüfungen. Der JavaScript-Empfänger unterstützt JSON-Text bereits; eine Änderung der Kachel war dafür nicht erforderlich.

Zusätzlich geprüft: sämtliche gesendeten Nachrichten sind Strings; Deaktivierung/Fehlerquittierung enthalten gültiges JSON; eine neue Instanz ohne Host initialisiert sich mit Diagnose 201 und null Variablen; eine deaktivierte Instanz initialisiert sich mit Status 104. Ein erneuter Test auf dem echten Symcon-System steht aus.

## Ausgeführte Prüfungen

- **218 erfolgreiche PHP-Modulprüfungen**, einschließlich der bisherigen 124 Prüfungen. Neu: null Variablen auf neuen Instanzen, empfohlene Auswahl, Migration bestehender Instanzen, explizite Bereinigung, externe Ziele mit Referenzen/Typprüfung/Schreibschutz, Kachelaktionen und Rücklesebestätigung, serverseitiger Schreibschutz, ausgeblendete Kanäle, Offline-Livedaten und sichere JSON-Einbettung.
- **38 erfolgreiche JavaScript-Vertragsprüfungen** mit Ausführung der echten tile.js in Node.js und einem kleinen DOM-Vertrag. Initialanzeige, Fühlerwahl per Tastatur, strukturierte SDK-Nachrichten, Doppelsendsperre, Erfolg/Fehler, manuelle Pitmaster-Regelung, Offlinezustand, Design-/Kompaktkonfiguration, entfernte Kanäle, sichere Texte, Timeout und Deaktivierung.
- PHP-Syntax aller zehn PHP-Dateien erfolgreich, einschließlich beider Traits und des neuen Tests. PHP 8.3.6, ausschließlich nach /tmp entpackte Testlaufzeit; keine Systeminstallation.
- JavaScript-Syntax der Kachel und der isolierten Gesprächsvorschau mit Node.js geprüft.
- JSON-/Strukturprüfung: neun JSON-Dateien einschließlich tatsächlich erzeugter Formulare und Kacheldaten gültig. Modul-/Bibliotheks-GUIDs, Klassennamen, Präfix, Typ, Formularnamen, registrierte Eigenschaften und Referenz auf die explizit bestätigte Löschfunktion geprüft. In der normalen Variablenregistrierung gibt es keinen Löschaufruf.
- Die HTTP-Implementierung in libs/Api.php ist gegenüber der bereits in dieser Sitzung mit acht echten HTTP-Tests geprüften Version unverändert. Getrennt geprüft wurden GET, Basic/Digest-Anmeldung, UTF-8-POST, HTTP 401, Redirect, HTTP 404 und Timeout gegen einen lokalen Testserver.
- Die Vorschau verwendet das tatsächlich von GetVisualizationTile gelieferte HTML mit repräsentativen Testdaten. Die Gesprächsvorschau begrenzt zusätzlich CSS und DOM-Zugriffe auf ihren Wurzelknoten; ihre Darstellung verwendet dieselben Quelldateien.

Die PHP-Simulation bildet ausgewählte Symcon-Verträge nach. Die JavaScript-Simulation prüft Verhalten und Nachrichten, nicht das CSS-Layout oder die tatsächliche Symcon-Kommunikation. Keine dieser Simulationen ersetzt die reale Laufzeit. Der Vollbildzweig wird mit verfügbarer Typ-Konstante getestet; ein echter Symcon-9.1-Host wurde nicht verwendet.

## Grenzen und nicht ausgeführte Prüfungen

- Die automatische Browser-Sicherheitsprüfung hat das Öffnen der lokalen Vorschau per file:// abgelehnt. Es wurde kein Browser-Screenshot und kein erfolgreicher Responsivitätstest daraus abgeleitet. CSS enthält Regeln für schmale, mittlere, breite und niedrige Kacheln sowie Touch und reduzierte Animation; deren tatsächliche Darstellung muss am Zielsystem geprüft werden.
- Keine laufende Symcon-Installation und kein realer Mini V3/MEATER erreichbar. Daher kein Nachweis für tatsächliche Clientdarstellung, Hardwarekommunikation dieser Version oder echten Lizenz-/Archivzustand.
- Keine vollständige Validierung gegen aktuelle offizielle JSON-Schemas und keine Store-Freigabe.
- Symcon 9.0 unterstützt den normalen HTML-Typ. Der dokumentierte HTML-Vollbildtyp ist erst ab 9.1 verfügbar und wird nur bei vorhandener Konstante und aktivierter Vollbildoption eingesetzt. Maximierte individuelle HTML-Darstellung unter 9.0 wird nicht zugesichert.
- Der mitgelieferte Beispielkatalog enthält 120 Felder einschließlich drei Raw-Feldern. Das ist kein allgemeiner Maximalwert: Der reale Katalog hängt von Firmware, Fühlerzahl und zusätzlichen API-Feldern ab. Historische, zeitweise fehlende Felder bleiben im Katalog, um gespeicherte Entscheidungen zu erhalten.
- Die Firmwaregrundlage wird aus der Ausgangsdokumentation übernommen: offizielles ESP32-Repository, Commit 06d456ca232bc26784d3349f79f222de41436921. Insbesondere positionsbasierter Pitmaster-Payload und Bluetooth-Rückleseprüfung bleiben unverändert. Eine erneute Prüfung dieses Firmwarestands oder neuerer Firmware war nicht Bestandteil der Kacheländerung.

## Wiederholung

```bash
find WLANThermo libs tests -name '*.php' -print0 | xargs -0 -n1 php -l
php -n tests/run.php
python3 tests/structure.py
node --check WLANThermo/tile.js
node tests/tile-ui.cjs
python3 tests/http_transport.py php
```

HTTP-Tests benötigen PHP-cURL; die Modul- und JavaScript-Tests benötigen keine externen Bibliotheken. Die Laufzeit des Moduls selbst verwendet keine Node-/Python-Abhängigkeiten. tests/forecast.php wird durch tests/run.php automatisch ausgeführt. GitHub Actions enthält die Prüfungen. TESTAUSGABE.txt enthält die Modul- und JavaScript-Ergebnisse.

## Prüfplan für das Zielsystem

1. Vorhandene Instanz über Module Control aktualisieren, GUIDs und Objekt-IDs vergleichen; keine automatische Datenlöschung erwarten. Neue Testinstanz mit null Variablen erstellen.
2. Host konfigurieren und individuelle Kachel in der Kachelvisualisierung aktivieren. Initialanzeige, erneutes Öffnen sowie Datenaktualisierung ohne Neuladen prüfen.
3. Kachelgrößen auf Smartphone, Tablet, Desktop und Wandpanel prüfen: kein horizontaler Überlauf, gut erreichbare Bedienelemente. Helles/dunkles/automatisches Farbschema, Kompaktmodus, Akzentfarbe, Touch, Tastatur und reduzierte Bewegung testen.
4. Hauptfühler wählen, Alarmgrenzen und Pitmaster ändern und die Rücklesebestätigung am Gerät vergleichen. Globalen Schreibschutz, Kachelbedienfreigabe und ausgeblendete Kanäle testen.
5. Gerät ausschalten: Standby, ungültige Messwerte und gesperrte Bedienung. Nach Wiedereinschalten automatische Erholung prüfen. Authentifizierungs- und API-Fehler getrennt testen.
6. Nur für Archiv/Automation benötigte Variablen aktivieren. Abwählen bewahrt ID und letzten Wert. Wiederaktivieren stellt dieselbe Variable wieder her. Ausgeblendete Variablen zählen weiter zur Lizenz.
7. Externes beschreibbares Datenziel gleichen Typs zuweisen: keine zusätzliche Modulvariable, vorhandener Wert wird aktualisiert; Zielprofil und -aktion bleiben gleich. Falschen Typ und schreibgeschützte Ziele prüfen.
8. Gesonderte Löschbestätigung ausschließlich an entbehrlichen Testvariablen prüfen. Externe Ziele und aktive eigene Variablen müssen erhalten bleiben. Gelöschte Variablen erhalten bei späterer Neuanlage neue IDs.
9. Neustart: gespeicherte Auswahl, Kacheldesign, Referenzen und Datenabruf prüfen. Maximierte HTML-Kachel nur mit unterstütztem Vollbildtyp ab 9.1 prüfen.

Relevante aktuelle offizielle Symcon-Seiten und die technischen Entscheidungen sind in README.md verlinkt.

Für 1.4.2 am Zielsystem zusätzlich prüfen: TileHtml mit WLANThermo-Instanz-ID in IPSView laden; angeschlossene und abgezogene kabelgebundene/Bluetooth-Fühler vergleichen; Hauptanzeige aus/ein und festen Garraumkanal testen; danach Live-Bedienung auf den verwendeten IPSView-Plattformen prüfen.

Für 1.5.0 am Zielsystem zusätzlich prüfen: mindestens drei Minuten echten Anstieg beobachten; Prognose gegen den tatsächlichen Zielzeitpunkt vergleichen; Plateau/Abkühlung, Zieländerung, neuer Garvorgang und Verlauf-Reset testen. Dienstneustart muss die Lernphase neu beginnen. Die benötigte Genauigkeit ist anhand realer Garvorgänge zu bewerten.

Für 1.5.1 zusätzlich am Zielsystem prüfen: kompakte Restzeitzeile und Ausklappen bei schmaler Kachel; Animation an/aus und reduzierte Bewegung; Obergrenze unter bisherigen Min setzen und Gerätewerte/Rückmeldung kontrollieren; globale Schreibschutzfunktion prüfen.
