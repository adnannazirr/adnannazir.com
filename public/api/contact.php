<?php
declare(strict_types=1);

/** Contact endpoint. Accepts JSON, validates, limits, stores in MySQL (optional) and sends an email. */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false]);
}

$configFile = getenv('CONTACT_CONFIG') ?: dirname(__DIR__, 2) . '/private/config.php';
if (!is_file($configFile)) {
    error_log('contact: missing private/config.php');
    reply(503, ['ok' => false]);
}
$config = require $configFile;

// Browsers always send Origin on a cross-site POST. JSON-only also forces a preflight, which we never answer.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, $config['origins'], true)) {
    reply(403, ['ok' => false]);
}
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
    reply(415, ['ok' => false]);
}
$raw = file_get_contents('php://input', false, null, 0, 32769);
if ($raw === false || strlen($raw) > 32768) {
    reply(413, ['ok' => false]);
}
$in = json_decode($raw, true);
if (!is_array($in)) {
    reply(400, ['ok' => false]);
}

/** One line of plain text: no control characters, so nothing can reach the mail headers. */
$line = static function (string $key, int $max) use ($in): string {
    $v = is_string($in[$key] ?? null) ? $in[$key] : '';
    return mb_substr(trim((string) preg_replace('/[\p{Cc}\p{Cf}]+/u', ' ', $v)), 0, $max);
};

// Bots fill the hidden field or answer in under three seconds. They get a polite "ok" and nothing happens.
$elapsed = is_numeric($in['elapsed'] ?? null) ? (int) $in['elapsed'] : 0;
if ($line('website', 200) !== '' || $elapsed < 3000) {
    reply(200, ['ok' => true]);
}

$topics = ['AI system', 'Software product', 'Website or store', 'Automation', 'Something else'];
$name = $line('name', 160);
$email = $line('email', 160);
$topic = in_array($in['topic'] ?? null, $topics, true) ? $in['topic'] : 'Something else';
$message = is_string($in['message'] ?? null) ? $in['message'] : '';
$message = mb_substr(trim((string) preg_replace('/[^\P{C}\n\t]+/u', '', str_replace("\r\n", "\n", $message))), 0, 5000);

$errors = [];
if (mb_strlen($name) < 2) {
    $errors['name'] = 'Please add your name.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = "This doesn't look like an email address.";
}
if (mb_strlen($message) < 10) {
    $errors['message'] = 'Please add a little more.';
}
if ($errors) {
    reply(422, ['ok' => false, 'errors' => $errors]);
}

$ipHash = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $config['salt']);
$stored = false;

if (!empty($config['db'])) {
    try {
        $pdo = new PDO($config['db']['dsn'], $config['db']['user'], $config['db']['pass'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]);
        $recent = $pdo->prepare('SELECT COUNT(*) FROM contact_submissions WHERE ip_hash = ? AND created_at > ?');
        $recent->execute([$ipHash, gmdate('Y-m-d H:i:s', time() - 3600)]);
        if ((int) $recent->fetchColumn() >= 5) {
            reply(429, ['ok' => false]);
        }
        $pdo->prepare('INSERT INTO contact_submissions (name, email, topic, message, ip_hash, created_at) VALUES (?, ?, ?, ?, ?, ?)')
            ->execute([$name, $email, $topic, $message, $ipHash, gmdate('Y-m-d H:i:s')]);
        $stored = true;
    } catch (PDOException $e) {
        // Don't lose the message: the email below is still attempted.
        error_log('contact: database error ' . $e->getCode());
    }
}

if (!$stored) {
    // The same limit without a database, using one small temp file per hashed address.
    $file = sys_get_temp_dir() . '/contact_' . substr($ipHash, 0, 32);
    $h = fopen($file, 'c+');
    if ($h && flock($h, LOCK_EX)) {
        $hits = array_filter(explode(',', (string) stream_get_contents($h)), static fn ($t) => (int) $t > time() - 3600);
        if (count($hits) >= 5) {
            reply(429, ['ok' => false]);
        }
        $hits[] = time();
        ftruncate($h, 0);
        rewind($h);
        fwrite($h, implode(',', $hits));
        fclose($h);
    }
}

$sent = @mail(
    $config['mail_to'],
    mb_encode_mimeheader("Website: $topic, from $name", 'UTF-8', 'Q'),
    "Name: $name\nEmail: $email\nTopic: $topic\n\n$message\n",
    ['From' => $config['mail_from'], 'Reply-To' => $email, 'Content-Type' => 'text/plain; charset=utf-8', 'MIME-Version' => '1.0'],
);
if (!$sent) {
    error_log('contact: mail() failed');
}

// Only claim success if the message exists somewhere.
reply($stored || $sent ? 200 : 502, ['ok' => $stored || $sent]);
