<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, bool $success): void {
    http_response_code($status);
    echo json_encode(['success' => $success]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false);
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 20000) {
    respond(413, false);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
if ($origin !== '') {
    $parts = parse_url($origin);
    $originHost = strtolower(($parts['host'] ?? '') . (isset($parts['port']) ? ':' . $parts['port'] : ''));
    if ($originHost !== $host) {
        respond(403, false);
    }
}
$settingsPath = __DIR__ . '/../dynamic/contact-settings.php';
if (!is_file($settingsPath)) {
    respond(503, false);
}
$settings = require $settingsPath;
$recipient = $settings['recipient'] ?? '';
if (!is_string($recipient) || preg_match('/[\r\n]/', $recipient) || !filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
    respond(503, false);
}
$fields = [];
foreach (['name' => 150, 'email' => 254, 'subject' => 200, 'message' => 10000] as $key => $limit) {
    $value = $_POST[$key] ?? '';
    if (!is_string($value) || trim($value) === '' || strlen($value) > $limit || preg_match('//u', $value) !== 1) {
        respond(422, false);
    }
    $fields[$key] = trim($value);
}
if (!filter_var($fields['email'], FILTER_VALIDATE_EMAIL) ||
    preg_match('/[\r\n]/', $fields['email'] . $fields['subject'] . $fields['name'])) {
    respond(422, false);
}
if (!empty($_POST['website'])) {
    respond(200, true);
}
$sender = $settings['sender'] ?? '';
if ($sender === '') {
    $sender = 'no-reply@' . substr(strrchr($recipient, '@'), 1);
}
if (!is_string($sender) || preg_match('/[\r\n]/', $sender) || !filter_var($sender, FILTER_VALIDATE_EMAIL)) {
    respond(503, false);
}

// Lock one bounded timestamp file per client and endpoint to prevent double sends.
$rateKey = hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? 'unknown'));
$rateFile = @fopen(sys_get_temp_dir() . '/glod-contact-' . $rateKey, 'c+');
if ($rateFile === false || !flock($rateFile, LOCK_EX)) {
    respond(503, false);
}
$lastSent = (int) stream_get_contents($rateFile);
if (time() - $lastSent < 60) {
    flock($rateFile, LOCK_UN);
    fclose($rateFile);
    respond(429, false);
}
$subject = '=?UTF-8?B?' . base64_encode($fields['subject']) . '?=';
$body = "Name: " . $fields['name'] . "\nEmail: " . $fields['email'] . "\n\n" . $fields['message'];
$headers = [
    'From: ' . $sender,
    'Reply-To: ' . $fields['email'],
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit'
];
try {
    $sent = @mail($recipient, $subject, $body, implode("\r\n", $headers));
} catch (Throwable $error) {
    $sent = false;
}
if ($sent) {
    rewind($rateFile);
    ftruncate($rateFile, 0);
    fwrite($rateFile, (string) time());
    fflush($rateFile);
}
flock($rateFile, LOCK_UN);
fclose($rateFile);
respond($sent ? 200 : 502, $sent);
