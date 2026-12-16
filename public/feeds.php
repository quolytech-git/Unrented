<?php
require __DIR__.'/database.php';
ini_set('display_errors','0');
$base='https://quolytech.com/unrented/';
$xml=($_GET['format'] ?? '')==='sitemap.xml';
header($xml ? 'Content-Type: application/xml' : 'Content-Type: text/plain; charset=utf-8');
try {
    $tools=query('SELECT slug,payload FROM tools ORDER BY id DESC')->fetchAll();
} catch (Throwable $e) {
    http_response_code(503);
    exit;
}
if ($xml) {
    echo '<?xml version="1.0" encoding="UTF-8"?>',PHP_EOL,
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',PHP_EOL;
    $paths=['','work','services','studio','blogs','pricing','builders','submit','developers','support','contact','legal'];
    foreach ($tools as $tool) $paths[]='work/'.rawurlencode($tool['slug']);
    foreach ($paths as $path) echo "<url><loc>$base$path</loc></url>",PHP_EOL;
    echo '</urlset>';
} else {
    echo explode('## Open-Source Tools',file_get_contents(__DIR__.'/llms.txt'))[0];
    echo '## Open-Source Tools',PHP_EOL;
    foreach ($tools as $row) {
        $tool=json_decode($row['payload'],true);
        $title=preg_replace('/[\r\n]+/',' ',$tool['title']);
        echo "- $title ($base".'work/'.rawurlencode($row['slug']).')',PHP_EOL;
    }
}
