<?php

declare(strict_types=1);

$sound = new TestDevice(false);
$sound->deviceData['channel'][1]['max'] = 70;
$sound->deviceData['channel'][1]['temp'] = 69;
$sound->Update();
$view = end($sound->visualizationMessages);
check($view['instanceID'] === $sound->InstanceID, 'Instanzkennung trennt gespeicherte Toneinstellungen verschiedener Kacheln');
check($view['config']['targetSoundEnabled'] && $view['config']['targetSoundVolume'] === 60, 'Lokaler Visu-Ton wird ohne Pushover und ohne neue Variablen angeboten');
check(!$view['channels'][1]['targetReached'] && $view['channels'][1]['soundKey'] !== '' && $view['channels'][2]['soundKey'] === '', 'Nur der Kernfühler erhält einen Tonzyklus, MEATER-Garraum bleibt ausgeschlossen');
$key = $view['channels'][1]['soundKey'];
$sound->deviceData['channel'][1]['temp'] = 70;
$sound->properties['TargetWarningEnabled'] = false;
$sound->Update(); $view = end($sound->visualizationMessages);
check($view['channels'][1]['targetReached'] && $view['channels'][1]['targetAlert'] === '', 'Zielton bleibt unabhängig von der roten Warnanzeige aktiv');
check($view['channels'][1]['soundKey'] === $key, 'Neue Messwerte ändern den Tonzyklus nicht');
$sound->deviceData['channel'][1]['max'] = 71;
$sound->Update(); $view = end($sound->visualizationMessages);
check($view['channels'][1]['soundKey'] !== $key, 'Geänderter Zielwert erhält einen neuen Tonzyklus');
$sound->deviceData['channel'][1]['temp'] = 68;
$sound->Update(); $view = end($sound->visualizationMessages);
check($view['channels'][1]['soundReset'], 'Erneute Freigabe erfordert einen Messwert mindestens zwei Grad unter dem Ziel');
$sound->properties['TileHeaderChannel'] = 13;
$sound->Update(); $view = end($sound->visualizationMessages);
check($view['channels'][1]['soundKey'] === '', 'Separate Kopftemperatur löst keinen Kerntemperaturton aus');
$sound->properties['TileHeaderChannel'] = 1;
$sound->properties['TargetSoundEnabled'] = false;
$sound->Update(); $view = end($sound->visualizationMessages);
check(!$view['config']['targetSoundEnabled'] && $view['channels'][1]['soundKey'] === '', 'Visu-Ton lässt sich vollständig in der Instanz abschalten');
$sound->properties['TargetSoundVolume'] = 101;
$sound->ApplyChanges();
check($sound->status === 201, 'Ungültige Lautstärke wird als Konfigurationsfehler abgewiesen');
$sound->properties['TargetSoundVolume'] = 60;
$sound->ApplyChanges();
$html = $sound->GetVisualizationTile();
check(str_contains($html, 'data:audio/wav;base64,UklGR') && !str_contains($html, '__WLT_TARGET_AUDIO__'), 'Hinweiston ist direkt im HTML eingebettet und benötigt keinen externen Abruf');
