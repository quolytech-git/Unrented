<?php
// Run against a local test database. All account changes are rolled back.
require __DIR__.'/public/database.php';
require __DIR__.'/public/google.php';
function check(bool $ok): void {
    if (!$ok) throw new Exception('Google test failed');
}
function rejected(callable $run, string $reason): void {
    try { $run(); } catch (RuntimeException $e) {
        check($e->getMessage() === $reason);
        return;
    }
    throw new Exception('Unexpected success');
}
$config = ['client_id'=>'test','client_secret'=>bin2hex(random_bytes(16)),'redirect_uri'=>'http://localhost/callback'];
function attempt(): array {
    global $config;
    parse_str(parse_url(googleAuthorizationUrl($config),PHP_URL_QUERY), $params);
    check($params['code_challenge_method']==='S256' && !isset($params['client_secret']));
    return ['state'=>$params['state'],'code'=>'test'];
}
$sub = bin2hex(random_bytes(12));
$profile = ['sub'=>$sub,'email'=>$sub.'@example.org','email_verified'=>true,'name'=>'Test'];
$request = function($url,$fields,$token='') use (&$profile) {
    if ($fields) {
        check(strlen($fields['code_verifier'])===64);
        return ['access_token'=>'mock'];
    }
    check($token==='mock');
    return $profile;
};
db()->beginTransaction();
try {
    $params = attempt();
    $id = googleAccount($config,$params,$request);
    check($id>0 && !query('SELECT admin FROM users WHERE id=?',[$id])->fetchColumn());
    rejected(fn()=>googleAccount($config,$params,$request),'expired');
    check(googleAccount($config,attempt(),$request)===$id);
    $profile['sub'].='2';
    rejected(fn()=>googleAccount($config,attempt(),$request),'existing');
    $profile['email_verified']=false;
    rejected(fn()=>googleAccount($config,attempt(),$request),'unverified');
    rejected(fn()=>googleAccount($config,['state'=>'invalid']+attempt(),$request),'expired');
    rejected(fn()=>googleAccount($config,['error'=>'access_denied']+attempt(),$request),'cancelled');
    echo "Google account checks passed\n";
} finally {
    db()->rollBack();
}
