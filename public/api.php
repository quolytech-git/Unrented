<?php
declare(strict_types=1);
require __DIR__.'/database.php';
ini_set('display_errors','0');
header('Content-Type: application/json');
header('Cache-Control: no-store');

function respond(array $result, int $status=200): never {
    http_response_code($status);
    echo json_encode($result, JSON_THROW_ON_ERROR);
    exit;
}
function fail(string $message, int $status=422): never {
    if (($_GET['action'] ?? '')==='github') {
        $reason = match ($status) {
            409 => 'existing', 403 => 'expired', 429 => 'limited',
            default => str_contains($message,'not configured') ? 'disabled' : 'failed'
        };
        header('Location: /unrented/login?github_error='.$reason, true, 303);
        exit;
    }
    respond(['error'=>$message], $status);
}
set_exception_handler(function(Throwable $e) {
    if ($e instanceof PDOException && ($e->errorInfo[1] ?? null) === 1062)
        fail('That account or record already exists.',409);
    error_log(get_class($e).' '.$e->getCode().' at '.$e->getLine());
    fail('Service unavailable. Please try again later.',503);
});

session_name('unrented');
session_start(['use_strict_mode'=>1,'cookie_httponly'=>1,'cookie_samesite'=>'Lax',
    'cookie_secure'=>!in_array($_SERVER['SERVER_NAME'],['localhost','127.0.0.1'],true)]);

function field(array $data,string $key,int $max=150): string {
    $v = $data[$key] ?? null;
    if (!is_string($v) || trim($v)==='' || strlen($v)>$max) fail("Invalid $key.");
    return trim($v);
}
function emailOf(array $data): string {
    $email = strtolower(field($data,'email',254));
    if (!filter_var($email,FILTER_VALIDATE_EMAIL)) fail('Invalid email.');
    return $email;
}
function viewer(): ?array {
    if (!isset($_SESSION['uid'])) return null;
    return query('SELECT id,name,email,handle,admin FROM users WHERE id=?',[$_SESSION['uid']])->fetch() ?: null;
}
function signIn(int $id): void {
    session_regenerate_id(true);
    $_SESSION=['uid'=>$id];
}
function throttle(string $group,int $max): void {
    $bucket=hash('sha256',$group.'|'.$_SERVER['REMOTE_ADDR'].'|'.intdiv(time(),600));
    query('INSERT INTO request_limits(bucket,expires) VALUES (?,?) ON DUPLICATE KEY UPDATE hits=hits+1',[$bucket,time()+600]);
    if (query('SELECT hits FROM request_limits WHERE bucket=?',[$bucket])->fetchColumn()>$max)
        fail('Too many requests. Try again in ten minutes.',429);
    if (random_int(1,50)===1) query('DELETE FROM request_limits WHERE expires < UNIX_TIMESTAMP()');
}

$action=$_GET['action'] ?? '';
if ($action==='google' && $_SERVER['REQUEST_METHOD']==='GET') {
    require __DIR__.'/google.php';
    googleLogin();
}
if ($action==='github') {
    require __DIR__.'/github.php';
    githubLogin();
}
if ($_SERVER['REQUEST_METHOD']!=='POST' || ($_SERVER['HTTP_X_UNRENTED'] ?? '')!=='1'
    || ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '')==='cross-site') fail('Invalid request.',403);
$raw=file_get_contents('php://input',false,null,0,65537);
if (strlen($raw)>65536) fail('Request too large.',413);
$data=json_decode($raw,true,16);
if (!is_array($data)) fail('Expected JSON.',400);
$user=viewer();
require __DIR__.'/catalog.php';
require __DIR__.'/submissions.php';
if (in_array($action,['contact','support'],true)) {
    require __DIR__.'/inbox.php';
    receiveMessage($action,$data);
}
if ($action==='apply') applyProject($data);
if ($action==='catalog') respond(catalog());

switch ($action) {
    case 'vote':
        if (!$user) fail('Sign in to vote.',401);
        throttle('votes',120);
        $tool=query('SELECT id FROM tools WHERE slug=?',[field($data,'slug',180)])->fetchColumn();
        if (!$tool) fail('Unknown tool.',404);
        query(($data['voted'] ?? false) === true
            ? 'INSERT IGNORE INTO votes(tool_id,user_id) VALUES (?,?)'
            : 'DELETE FROM votes WHERE tool_id=? AND user_id=?',[$tool,$user['id']]);
        respond(catalog());
    case 'subscribe':
        throttle('subscribe',10);
        $topic=field($data,'topic',40);
        if (!in_array($topic,['ALL RELEASES','CRM & FORMS','DEV & AI'],true)) fail('Invalid topic.');
        query('INSERT INTO subscribers(email,topic) VALUES (?,?) ON DUPLICATE KEY UPDATE topic=VALUES(topic)',[emailOf($data),$topic]);
        respond(['saved'=>true]);
    case 'session': respond(['user'=>$user]);
    case 'logout':
        $_SESSION=[];
        session_destroy();
        respond(['user'=>null]);
    case 'signup':
    case 'login':
        throttle('auth',20);
        $email=emailOf($data);
        $password=$data['password'] ?? '';
        if (!is_string($password) || strlen($password)>72 || str_contains($password,chr(0))) fail('Invalid password.');
        if ($action==='signup') {
            if (strlen(trim($password))<10) fail('Use a password of 10 to 72 bytes.');
            $handle=ltrim(field($data,'handle',64),'@');
            if (!preg_match('/^[a-z0-9_-]+$/iD',$handle)) fail('Invalid handle.');
            query('INSERT INTO users(email,handle,name,password_hash) VALUES (?,?,?,?)',
                [$email,$handle,field($data,'name'),password_hash($password,PASSWORD_DEFAULT)]);
            signIn((int)db()->lastInsertId());
        } else {
            $account=query('SELECT id,password_hash FROM users WHERE email=?',[$email])->fetch();
            if (!$account || !password_verify($password,$account['password_hash'] ?? '')) fail('Invalid email or password.',401);
            signIn($account['id']);
        }
        respond(['user'=>viewer()]);
}
if (empty($user['admin'])) fail('Administrator access required.',403);
if ($action==='record') {
    $event=field($data,'event');
    if (!in_array($event,['Exported unrented-catalog.json','Copied generated sitemap.xml','Copied generated llms.txt'],true)) fail('Invalid event.');
    activity($event);
    respond(catalog());
}
if ($action==='verify') {
    $handle=field($data,'handle',64);
    db()->beginTransaction();
    if (!query('UPDATE builders SET verified=NOT verified WHERE handle=?',[$handle])->rowCount()) fail('Unknown builder.',404);
    activity("Changed verification for @$handle");
    db()->commit();
    respond(catalog());
}
if (in_array($action,['approve','reject'],true)) moderate($action,$data);
if (in_array($action,['create','update','delete','reset'],true)) editCatalog($action,$data);
fail('Unknown action.',404);
