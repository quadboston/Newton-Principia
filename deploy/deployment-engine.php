<?php
// Builds the files that readers get, from index.src.html:
//
//   prod/app.src.js  - the scripts listed between its two
//                      "replace with prod script" marks, joined
//   prod/app.css     - the stylesheets listed there, joined
//   index.prod.html  - index.src.html, with links to these two files in
//                      place of the list
//
// Run it with concatenate.sh. If anything is missing, it stops with an error
// before writing, so the GitHub Action doesn't publish an incomplete site.

set_error_handler(function ($level, $message) {
    stop($message);
});

chdir(__DIR__ . '/..');
$page = file_get_contents('index.src.html');

// the comments <!-- //\\ replace with prod script --> and
// <!-- \\// replace with prod script -->
$parts = preg_split(
    '#<!-- (?://\\\\\\\\|\\\\\\\\//) replace with prod script -->#', $page);
if (count($parts) !== 3) {
    stop('index.src.html needs two "replace with prod script" marks');
}
[$pageStart, $fileList, $pageEnd] = $parts;

$fileList = preg_replace('#<!--.*?-->#s', '', $fileList);
$scripts = joinFiles('#<script\s[^>]*src=["\']([^"\']+)#', $fileList);
$styles = joinFiles('#<link\s[^>]*href=["\']([^"\']+)#', $fileList);

if (!is_dir('prod')) {
    mkdir('prod');
}
file_put_contents('prod/app.src.js', $scripts);
file_put_contents('prod/app.css', $styles);
file_put_contents('index.prod.html', $pageStart . '
    <link rel="stylesheet" type="text/css" href="prod/app.css">
    <script src="prod/app.src.js"></script>' . $pageEnd);
echo "Built index.prod.html, prod/app.src.js and prod/app.css\n";


// joins the files whose paths the pattern finds in the list
function joinFiles($pathPattern, $fileList)
{
    preg_match_all($pathPattern, $fileList, $matches);
    if (!$matches[1]) {
        stop("index.src.html lists no files that match $pathPattern");
    }
    $text = '';
    foreach ($matches[1] as $path) {
        $text .= file_get_contents($path) . "\n";
    }
    return $text;
}

function stop($message)
{
    fwrite(STDERR, "Build stopped: $message\n");
    exit(1);
}
