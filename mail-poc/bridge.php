<?php
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
function reply(array $v,int $code=200): never { http_response_code($code); echo json_encode($v, JSON_UNESCAPED_UNICODE); exit; }
function fail(string $m,int $code=400): never { reply(['ok'=>false,'error'=>$m],$code); }
const MAILBOX='info@aframad.com';
const HOSTS=['ircln05-g2.ihglobaldns.com','mail.aframad.com'];
const SIGN_KEY=<<<'KEY'
-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvi7ts9ZHkYZB2JRAdG7A
lKvhMjeQhAwONF5aDgPyyVtD3Y5Y+rcsKVrXzmAar7h/Kao8X+zqPgsQASkYm0t1
YQdupq+rG9oQpU8SKk0bPQDICGp3nWA5WP5VURc137TEYDssVFrPTx2vDSXU6j0q
URymgVb9LgabTVYOf4dlzzD4sIeBihlJmknBL7JUbGkiVPI4nfPSy1gqvPK6c/JN
KkUG4I8L/12nkEXP5FFu0ndHzdjsysW5oWlO9qE6TlQWroZJi86dQZmD7RTiTNy2
pKY5xndcJo1G3dXmKKb0LwhM2GACopeTj2FX+sW8DNd8BfivxrXW2Gm5UXui74nl
5QIDAQAB
-----END PUBLIC KEY-----
KEY;
$raw=file_get_contents('php://input',false,null,0,32769);
if ($_SERVER['REQUEST_METHOD']!=='POST' || $raw===false || strlen($raw)>32768) fail('Not found',404);
$stamp=$_SERVER['HTTP_X_AFRA_TIMESTAMP']??'';
$nonce=$_SERVER['HTTP_X_AFRA_NONCE']??'';
$sig=base64_decode($_SERVER['HTTP_X_AFRA_SIGNATURE']??'',true);
if (!preg_match('/^\d{10}$/D',$stamp)||abs(time()-(int)$stamp)>90||!preg_match('/^[a-f0-9]{32}$/D',$nonce)||!$sig||openssl_verify($stamp."\n".$nonce."\n".$raw,$sig,SIGN_KEY,OPENSSL_ALGO_SHA256)!==1) fail('Not found',404);
$d=json_decode($raw,true);
if(!is_array($d)) fail('Bad request');
$root=realpath($_SERVER['DOCUMENT_ROOT']??'');
if(!$root||dirname($root)===$root) fail('Storage unavailable',503);
$dir=dirname($root).'/.afra-mail-poc-private';
umask(0077);
if(!is_dir($dir)&&!mkdir($dir,0700)) fail('Storage unavailable',503);
if(is_link($dir)||!is_dir($dir)) fail('Storage unavailable',503);
$lock=fopen($dir.'/lock','c');
if(!$lock||!flock($lock,LOCK_EX)) fail('Storage unavailable',503);
$seenFile=$dir.'/seen.json';
$seen=is_file($seenFile)?json_decode(file_get_contents($seenFile),true):[];
if(!is_array($seen)) $seen=[];
$seen=array_filter($seen,fn($t)=>is_int($t)&&$t>time()-180);
if(isset($seen[$nonce])) fail('Duplicate request',409);
$seen[$nonce]=time();
if(file_put_contents($seenFile,json_encode($seen),LOCK_EX)===false) fail('Storage unavailable',503);
$p=$dir.'/connection.json';
$s=is_file($p)?json_decode(file_get_contents($p),true):[];
if(!is_array($s)) $s=[];
$op=$d['op']??'';
function saveState(string $p,array $s): void {if(file_put_contents($p,json_encode($s),LOCK_EX)===false) fail('Storage unavailable',503);}
function tlsReachable(string $host,int $port): bool { $ctx=stream_context_create(['ssl'=>['verify_peer'=>true,'verify_peer_name'=>true,'peer_name'=>$host,'SNI_enabled'=>true]]);
 $stream=@stream_socket_client('ssl://'.$host.':'.$port,$errno,$errstr,4,STREAM_CLIENT_CONNECT,$ctx);
 if(!$stream) return false; fclose($stream); return true;}
function selectedHost(): ?string {foreach(HOSTS as $h){if(tlsReachable($h,993)&&tlsReachable($h,465)) return $h;} return null;}
function openInbox(string $host,string $pw) {imap_timeout(IMAP_OPENTIMEOUT,8);imap_timeout(IMAP_READTIMEOUT,8);
 return @imap_open('{'.$host.':993/imap/ssl/validate-cert}INBOX',MAILBOX,$pw,OP_READONLY,1);}
function pw(array $d): string {$v=$d['password']??null;if(!is_string($v)||strlen($v)<1||strlen($v)>1024) fail('Missing password');return $v;}
function configured(array $s): string {$h=$s['host']??'';if(!in_array($h,HOSTS,true)||empty($s['cipher'])) fail('Connect mailbox first',409);return $h;}
if($op==='health') reply(['ok'=>true,'configured'=>!empty($s['cipher']),'host'=>$s['host']??null,'last_test'=>$s['last_test']??null,'mailbox'=>MAILBOX]);
if($op==='disconnect'){if(is_file($p)&&!unlink($p)) fail('Unable to disconnect',503);reply(['ok'=>true,'configured'=>false]);}
if($op==='connect'){
 $pass=pw($d);$cipher=$d['cipher']??'';
 if(!is_string($cipher)||strlen($cipher)>4096||!preg_match('/^[A-Za-z0-9+\/=.:]+$/D',$cipher)) fail('Invalid encrypted data');
 $h=selectedHost();if(!$h) fail('Secure mail server ports not reachable',503);
 $m=openInbox($h,$pass);if(!$m) fail('IMAP login rejected; verify mailbox password',401);imap_close($m);
 saveState($p,['host'=>$h,'cipher'=>$cipher]);reply(['ok'=>true,'configured'=>true,'mailbox'=>MAILBOX,'host'=>$h,'imap_authenticated'=>true]);
}
if($op==='get'){configured($s);reply(['ok'=>true,'cipher'=>$s['cipher']]);}
if($op==='send'){
 $h=configured($s);$pass=pw($d);$id='AFRA-POC-'.bin2hex(random_bytes(8));
 $body="From: ".MAILBOX."\r\nTo: ".MAILBOX."\r\nSubject: ".$id."\r\nDate: ".gmdate('D, d M Y H:i:s')." +0000\r\nMessage-ID: <".$id."@aframad.com>\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\nAfra Mail connection test. No action required.\r\n";
 $in=fopen('php://temp','r+');fwrite($in,$body);rewind($in);
 $ch=curl_init('smtps://'.$h.':465');
 curl_setopt_array($ch,[CURLOPT_USERNAME=>MAILBOX,CURLOPT_PASSWORD=>$pass,CURLOPT_MAIL_FROM=>MAILBOX,CURLOPT_MAIL_RCPT=>[MAILBOX],CURLOPT_UPLOAD=>true,CURLOPT_INFILE=>$in,CURLOPT_INFILESIZE=>strlen($body),CURLOPT_SSL_VERIFYPEER=>true,CURLOPT_SSL_VERIFYHOST=>2,CURLOPT_CONNECTTIMEOUT=>8,CURLOPT_TIMEOUT=>20,CURLOPT_RETURNTRANSFER=>true,CURLOPT_VERBOSE=>false]);
 $ok=curl_exec($ch)!==false; $smtp=(int)curl_getinfo($ch,CURLINFO_RESPONSE_CODE);curl_close($ch);fclose($in);
 if(!$ok||$smtp<200||$smtp>=300) fail('SMTP test rejected',502);
 $s['last_test']=$id;saveState($p,$s);reply(['ok'=>true,'sent'=>true,'test_id'=>$id,'recipient'=>MAILBOX]);
}
if($op==='read'){
 $h=configured($s);$pass=pw($d);$id=$s['last_test']??'';
 if(!preg_match('/^AFRA-POC-[a-f0-9]{16}$/D',$id)) fail('Send a test first',409);
 $m=openInbox($h,$pass);if(!$m) fail('IMAP login rejected',401);
 $found=@imap_search($m,'SUBJECT "'.$id.'"',SE_UID);imap_close($m);
 reply(['ok'=>true,'received'=>is_array($found)&&count($found)>0,'test_id'=>$id,'mailbox'=>MAILBOX]);
}
fail('Unsupported operation',400);
