<?php
declare(strict_types=1);

function googleRequest(string $url, array $fields=[], string $token=''): array {
    $curl = curl_init($url);
    $headers = ['Accept: application/json'];
    if ($token !== '') $headers[] = 'Authorization: Bearer '.$token;
    curl_setopt_array($curl, [
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 12,
    ]);
    if ($fields) curl_setopt($curl, CURLOPT_POSTFIELDS, http_build_query($fields));
    $response = json_decode((string)curl_exec($curl), true);
    if (curl_getinfo($curl, CURLINFO_RESPONSE_CODE) !== 200 || !is_array($response)) {
        throw new RuntimeException('provider');
    }
    return $response;
}

function googleAuthorizationUrl(array $config): string {
    $verifier = bin2hex(random_bytes(32));
    $_SESSION['google'] = [
        'state' => bin2hex(random_bytes(32)),
        'verifier' => $verifier,
        'expires' => time() + 600,
    ];
    return 'https://accounts.google.com/o/oauth2/v2/auth?'.http_build_query([
        'client_id' => $config['client_id'],
        'redirect_uri' => $config['redirect_uri'],
        'response_type' => 'code',
        'scope' => 'openid email profile',
        'state' => $_SESSION['google']['state'],
        'code_challenge' => rtrim(strtr(base64_encode(hash('sha256', $verifier, true)), '+/', '-_'), '='),
        'code_challenge_method' => 'S256',
    ]);
}

function googleAccount(array $config, array $params, callable $request): int {
    $attempt = $_SESSION['google'] ?? null;
    unset($_SESSION['google']);
    if (!$attempt || $attempt['expires'] < time() || !is_string($params['state'] ?? null)
        || !hash_equals($attempt['state'], $params['state'])) {
        throw new RuntimeException('expired');
    }
    if (isset($params['error']) || !is_string($params['code'] ?? null) || !$params['code']) {
        throw new RuntimeException('cancelled');
    }
    $result = $request('https://oauth2.googleapis.com/token', [
        'code' => $params['code'],
        'client_id' => $config['client_id'],
        'client_secret' => $config['client_secret'],
        'redirect_uri' => $config['redirect_uri'],
        'grant_type' => 'authorization_code',
        'code_verifier' => $attempt['verifier'],
    ]);
    if (empty($result['access_token'])) throw new RuntimeException('provider');
    $profile = $request('https://openidconnect.googleapis.com/v1/userinfo', [], $result['access_token']);
    $sub = $profile['sub'] ?? '';
    $email = strtolower($profile['email'] ?? '');
    if (($profile['email_verified'] ?? false) !== true || !filter_var($email, FILTER_VALIDATE_EMAIL)
        || strlen($email)>254 || !is_string($sub) || !preg_match('/^[!-~]{1,255}$/D', $sub)) {
        throw new RuntimeException('unverified');
    }

    // Only the provider subject can identify a returning user.
    $id = query('SELECT id FROM users WHERE google_sub=?', [$sub])->fetchColumn();
    if ($id) return (int)$id;
    $name = trim($profile['name'] ?? '') ?: explode('@', $email)[0];
    $handle = 'builder-'.bin2hex(random_bytes(6));
    try {
        query('INSERT INTO users(google_sub,email,handle,name) VALUES (?,?,?,?)',
            [$sub, $email, $handle, mb_substr($name, 0, 150)]);
    } catch (PDOException $e) {
        if (($e->errorInfo[1] ?? null) === 1062) throw new RuntimeException('existing');
        throw $e;
    }
    return (int)db()->lastInsertId();
}

function googleLogin(): never {
    header('Referrer-Policy: no-referrer');
    $location = '/unrented/login';
    try {
        $config = require getenv('UNRENTED_CONFIG') ?: dirname(__DIR__,2).'/unrented.local.php';
        $google = $config['google'] ?? [];
        if (empty($google['client_id']) || empty($google['client_secret']) || empty($google['redirect_uri'])) {
            throw new RuntimeException('disabled');
        }
        throttle('google', 30);
        if (!isset($_GET['code']) && !isset($_GET['error']) && !isset($_GET['state'])) {
            $location = googleAuthorizationUrl($google);
        } else {
            signIn(googleAccount($google, $_GET, 'googleRequest'));
        }
    } catch (Throwable $e) {
        $reason = $e->getMessage();
        $allowed = ['expired','cancelled','existing','unverified','disabled'];
        $location .= '?google_error='.(in_array($reason, $allowed, true) ? $reason : 'provider');
    }
    header('Location: '.$location, true, 303);
    exit;
}
