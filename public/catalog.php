<?php
function catalog(): array {
    $rows=query('SELECT payload,(SELECT COUNT(*) FROM votes WHERE tool_id=t.id) AS score,
        EXISTS(SELECT 1 FROM votes WHERE tool_id=t.id AND user_id=?) AS voted
        FROM tools t ORDER BY t.id DESC',[$_SESSION['uid'] ?? 0]);
    $tools=[];
    foreach ($rows as $row) {
        $tool=json_decode($row['payload'],true);
        $tool['upvotes']=(int)$row['score'];
        $tool['voted']=(bool)$row['voted'];
        $tools[]=$tool;
    }
    $viewer=viewer();
    $admin=!empty($viewer['admin']);
    $log=$admin ? query("SELECT id,action,DATE_FORMAT(created_at,'%m-%d %H:%i') AS time FROM activity ORDER BY id DESC LIMIT 10")->fetchAll() : [];
    return ['viewer'=>$viewer,'tools'=>$tools,'activityLog'=>$log,'builders'=>builders($tools,$admin),'submissions'=>$admin ? pending() : [],
        'pendingCount'=>(int)query("SELECT COUNT(*) FROM submissions WHERE status='pending'")->fetchColumn()];
}
function activity(string $message): void {
    query('INSERT INTO activity(actor,action) VALUES (?,?)',[$_SESSION['uid'] ?? null,$message]);
}
function saveTool(array $tool, bool $update=false): void {
    $slug=field($tool,'slug',180);
    if (!preg_match('/^[a-z0-9-]+$/D',$slug)) fail('Invalid slug.');
    field($tool,'title');
    if (!empty($tool['githubUrl']) && !preg_match('~^https://github\.com/[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]*)?/?$~D',field($tool,'githubUrl',512)))
        fail('Enter a GitHub repository URL.');
    foreach (['replacesPriceMo','approvalPct','installs7d'] as $key) {
        if (!is_numeric($tool[$key] ?? null) || $tool[$key]<0) fail("Invalid $key.");
        $tool[$key]=(float)$tool[$key];
    }
    if ($tool['approvalPct']>100) fail('Invalid approval.');
    if ($update) {
        $old=query('SELECT payload FROM tools WHERE slug=? FOR UPDATE',[$slug])->fetchColumn();
        if (!$old) fail('Tool no longer exists.',404);
        $tool=array_replace(json_decode($old,true),$tool);
    }
    unset($tool['voted'],$tool['upvotes']);
    $payload=json_encode($tool,JSON_THROW_ON_ERROR);
    query($update ? 'UPDATE tools SET payload=? WHERE slug=?' : 'INSERT INTO tools(payload,slug) VALUES (?,?)',[$payload,$slug]);
}
function editCatalog(string $action,array $data): never {
    db()->beginTransaction();
    if ($action==='reset') {
        if (empty($data['tools'])) fail('Missing catalog.');
        query('DELETE FROM tools');
        foreach (array_reverse($data['tools']) as $tool) saveTool($tool);
        activity('Restored default catalog');
    } elseif ($action==='delete') {
        $slug=field($data,'slug',180);
        if (!query('DELETE FROM tools WHERE slug=?',[$slug])->rowCount()) fail('Tool not found.',404);
        activity("Deleted $slug");
    } else {
        saveTool($data,$action==='update');
        activity(ucfirst($action).' '.$data['title']);
    }
    db()->commit();
    respond(catalog());
}

function builders(array $tools,bool $admin): array {
    $rows=query('SELECT * FROM builders ORDER BY weeklyUsers DESC,handle')->fetchAll();
    foreach ($rows as &$row) {
        $count=$row['weeklyUsers'];
        $row['tier']=match(true) {
            $count>=100000=>'Legend', $count>=10000=>'Star', $count>=2500=>'Hit',
            $count>=1000=>'Breakout', $count>=100=>'Rising', default=>'New'
        };
        $row['apps']=count(array_filter($tools,fn($t)=>strcasecmp($t['builder'] ?? 'quolytech',$row['handle'])===0));
        if ($admin) $row['payout']='$'.$row['payout'];
        else unset($row['payout']);
    }
    return $rows;
}
