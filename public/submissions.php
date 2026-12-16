<?php
function pending(): array {
    $rows=query("SELECT id,payload FROM submissions WHERE status='pending' ORDER BY id DESC");
    $items=[];
    foreach ($rows as $row) {
        $items[]=['id'=>$row['id'],'status'=>'PENDING REVIEW']+json_decode($row['payload'],true);
    }
    return $items;
}
function applyProject(array $data): never {
    throttle('apply',10);
    $item=[];
    foreach (['title','replacesApp','category','aiMode','aiFilter','platform','license','githubUrl','submittedBy','builderName','summary'] as $key)
        $item[$key]=field($data,$key,$key==='summary'?5000:150);
    if (!preg_match('~^https://github\.com/[a-zA-Z0-9_-]+/[a-zA-Z0-9_.-]+/?$~D',$item['githubUrl'])) fail('Enter a GitHub repository URL.');
    if (!preg_match('/^@[a-zA-Z0-9_-]{1,64}$/D',$item['submittedBy'])) fail('Invalid builder handle.');
    $price=$data['replacesPriceMo'] ?? null;
    if (!is_numeric($price) || $price<0 || $price>10000000) fail('Invalid price.');
    $item['replacesPriceMo']=(float)$price;
    $steps=$data['setupSteps'] ?? [];
    if (!is_array($steps) || count($steps)>30) fail('Invalid setup steps.');
    foreach ($steps as $step) {
        if (!is_array($step)) fail('Invalid setup step.');
        $item['setupSteps'][]=['title'=>field($step,'title'),'command'=>field($step,'command',4096)];
    }
    db()->beginTransaction();
    $id=queueProject($item);
    db()->commit();
    respond(['id'=>'sub-'.$id]+catalog());
}
function moderate(string $action,array $data): never {
    db()->beginTransaction();
    $id=(int)($data['id'] ?? 0);
    $row=query("SELECT payload FROM submissions WHERE id=? AND status='pending' FOR UPDATE",[$id])->fetchColumn();
    if (!$row) fail('Submission already reviewed or missing.',409);
    $item=json_decode($row,true);
    $status='rejected';
    if ($action==='approve') {
        $status='approved';
        $handle=substr($item['submittedBy'],1);
        query('INSERT IGNORE INTO builders(handle,name) VALUES (?,?)',[$handle,$item['builderName']]);
        saveTool(['builder'=>$handle]+$data['tool']);
    }
    query('UPDATE submissions SET status=? WHERE id=?',[$status,$id]);
    activity(ucfirst($status).' '.$item['title']);
    db()->commit();
    respond(catalog());
}

function queueProject(array $item): string {
    query('INSERT INTO submissions(payload) VALUES (?)',[json_encode($item,JSON_THROW_ON_ERROR)]);
    $id=db()->lastInsertId();
    activity('Submitted '.$item['title']);
    return $id;
}
