<?php
function githubRequest(string $url, array $params=[], string $token=''): array {
    $curl=curl_init($url);
    $headers=['Accept: application/json','User-Agent: Unrented'];
    if ($token) $headers[]='Authorization: Bearer '.$token;
    curl_setopt_array($curl,[CURLOPT_HTTPHEADER=>$headers,CURLOPT_RETURNTRANSFER=>true,CURLOPT_TIMEOUT=>12]);
    if ($params) curl_setopt($curl,CURLOPT_POSTFIELDS,http_build_query($params));
    $result=json_decode((string)curl_exec($curl),true);
    if (curl_getinfo($curl,CURLINFO_RESPONSE_CODE)!==200 || !is_array($result) || isset($result['error']))
        fail('GitHub sign-in failed. Please retry.',502);
    return $result;
}
function githubLogin(): never {
    $config=require getenv('UNRENTED_CONFIG') ?: dirname(__DIR__,2).'/unrented.local.php';
    $oauth=$config['github'] ?? [];
    if (empty($oauth['client_id']) || empty($oauth['client_secret']) || empty($oauth['redirect_uri']))
        fail('GitHub sign-in is not configured. Please use email.',503);
    throttle('github',30);
    $params=['client_id'=>$oauth['client_id'],'redirect_uri'=>$oauth['redirect_uri']];
    if (!isset($_GET['code'])) {
        if (isset($_GET['error'])) fail('GitHub authorization cancelled.');
        $_SESSION['state']=bin2hex(random_bytes(32));
        $params+=['state'=>$_SESSION['state'],'scope'=>'user:email'];
        header('Location: https://github.com/login/oauth/authorize?'.http_build_query($params));
        exit;
    }
    $state=$_SESSION['state'] ?? null;
    unset($_SESSION['state']);
    if (!$state || !hash_equals($state,field($_GET,'state'))) fail('Expired sign-in.',403);
    $params+=['client_secret'=>$oauth['client_secret'],'code'=>field($_GET,'code',512)];
    $token=githubRequest('https://github.com/login/oauth/access_token',$params)['access_token'];
    $profile=githubRequest('https://api.github.com/user',[],$token);
    $id=query('SELECT id FROM users WHERE github_id=?',[$profile['id']])->fetchColumn();
    if (!$id) {
        foreach (githubRequest('https://api.github.com/user/emails',[],$token) as $entry) {
            if ($entry['verified'] && $entry['primary']) {
                query('INSERT INTO users(github_id,email,handle,name) VALUES (?,?,?,?)',
                    [$profile['id'],emailOf($entry),$profile['login'],$profile['name'] ?: $profile['login']]);
                $id=db()->lastInsertId();
                break;
            }
        }
    }
    if (!$id) fail('Verify your primary GitHub email first.');
    signIn((int)$id);
    header('Location: /unrented/login');
    exit;
}
