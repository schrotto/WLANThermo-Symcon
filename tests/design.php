<?php

declare(strict_types=1);

$design = new TestDevice(false);
check($design->properties['TileTheme'] === 'auto' && $design->properties['TileTitleVisible'] && $design->properties['TileBackground'] === 0x101519, 'Neue Instanz behält Automatik und eigene Überschrift ohne zusätzliche Variablen');
$design->properties['TileAccent'] = 0x00aabb;
$design->properties['TileTitle'] = '<b>Mein Grill</b>';
$findDesignField = function (array $elements, string $name) use (&$findDesignField): ?array {
    foreach ($elements as $element) {
        if (($element['name'] ?? '') === $name) { return $element; }
        if (isset($element['items']) && ($found = $findDesignField($element['items'], $name))) { return $found; }
    }
    return null;
};
foreach (['symcon','auto','light','dark','custom'] as $theme) {
    $design->properties['TileTheme'] = $theme;
    $design->ApplyChanges();
    $value = end($design->visualizationMessages);
    $form = json_decode($design->GetConfigurationForm(), true);
    check($design->status === 102 && $value['config']['theme'] === $theme && $value['config']['accent'] === '#00aabb' && $design->properties['TileTitle'] === '<b>Mein Grill</b>' && count($design->variables) === 0, 'Farbschema ' . $theme . ' erhält Akzent, Anzeigenamen und null Statusvariablen');
    check($findDesignField($form['elements'], 'TileBackground')['visible'] === ($theme === 'custom'), 'Gespeichertes Farbschema ' . $theme . ' steuert die Sichtbarkeit beim Öffnen');
}
$beforeDesign = [$design->properties, $design->writes];
$design->UpdateTileThemeFields('custom');
check($design->formUpdates['TileBackground']['visible'] === true && [$design->properties,$design->writes] === $beforeDesign, 'Farbwähler erscheint sofort ohne Speichern oder Gerätebefehl');
$design->UpdateTileThemeFields('symcon');
check($design->formUpdates['TileBackground']['visible'] === false && [$design->properties,$design->writes] === $beforeDesign, 'Farbwähler verschwindet ohne Verlust der gewählten Farbe');
foreach ([0=>'#000000', 1=>'#000001', 0x808080=>'#808080', 0xffffff=>'#ffffff', -1=>'#101519', 0x1000000=>'#101519'] as $input => $expected) {
    $design->properties['TileBackground'] = $input;
    $design->Update();
    preg_match('~<script id="initial-state" type="application/json">(.*?)</script>~s', $design->GetVisualizationTile(), $match);
    check(json_decode($match[1],true)['config']['background'] === $expected, 'Hintergrundwert ' . $input . ' wird sicher als ' . $expected . ' übertragen');
}
$design->properties['TileTitleVisible'] = false;
$design->Update();
check(end($design->visualizationMessages)['config']['titleVisible'] === false && $design->properties['TileTitle'] === '<b>Mein Grill</b>', 'Ausblenden der eigenen Überschrift erhält den Namen');
$form = json_decode($design->GetConfigurationForm(), true);
$field = $findDesignField($form['elements'],'TileTheme');
check(count($field['options']) === 5 && $field['onChange'] === 'WLT_UpdateTileThemeFields($id, $TileTheme);' && $findDesignField($form['elements'],'TileBackground')['allowTransparent'] === false, 'Formular verwendet fünf Modi und einen deckenden nativen Farbwähler');
