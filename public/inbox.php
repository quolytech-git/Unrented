<?php
function receiveMessage(string $action,array $data): never {
    throttle('messages',15);
    if ($action==='support') {
        $email=empty($data['email']) ? '' : emailOf($data);
        $message=['app'=>field($data,'selectedApp',250),'details'=>field($data,'details',10000)];
    } else {
        $email=emailOf($data);
        $message=['name'=>field($data,'name'),'mode'=>field($data,'mode')];
        if ($message['mode']==='submit') {
            $url=field($data,'repoUrl',512);
            if (!preg_match('~^https://github\.com/[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+/?$~D',$url)) fail('Enter a GitHub repository URL.');
            $message+=['repoUrl'=>$url,'replacesApp'=>field($data,'replacesApp')];
        } elseif ($message['mode']==='drop') {
            $message['budget']=field($data,'budget');
            $scopes=$data['selectedScopes'] ?? [];
            if (!is_array($scopes) || count($scopes)>4) fail('Invalid scopes.');
            foreach ($scopes as $scope) $message['scopes'][]=field(['scope'=>$scope],'scope');
        } else fail('Unknown request type.');
        if (!empty($data['brief'])) $message['brief']=field($data,'brief',10000);
    }
    db()->beginTransaction();
    query('INSERT INTO inbox(kind,email,payload) VALUES (?,?,?)',[$action,$email,json_encode($message)]);
    $id=db()->lastInsertId();
    activity("Received $action request #$id");
    db()->commit();
    respond(['id'=>$id]);
}
