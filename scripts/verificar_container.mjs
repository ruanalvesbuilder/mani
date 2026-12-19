// Verifica o servidor real; não substitui os testes de navegador ou HTTPS externo.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const base=new URL(process.env.MANI_TEST_URL??'http://127.0.0.1:8080');
if(!['127.0.0.1','localhost','[::1]'].includes(base.hostname))throw new Error('Use somente o contêiner de teste em loopback.');
let verificacoes=0;
async function ler(path,status=200,opcoes={}){
  const r=await fetch(new URL(path,base),{redirect:'manual',signal:AbortSignal.timeout(10000),...opcoes});
  assert.equal(r.status,status,path);
  assert.equal(r.headers.get('x-content-type-options'),'nosniff',path);
  assert.equal(r.headers.get('x-frame-options'),'DENY',path);
  assert.equal(r.headers.get('referrer-policy'),'no-referrer',path);
  assert.match(r.headers.get('permissions-policy'),/geolocation=\(self\)/);
  assert.match(r.headers.get('content-security-policy'),/frame-ancestors 'none'/);
  assert.equal(r.headers.get('server'),null);
  verificacoes++;return r;
}
const inicio=await (await ler('/')).text();
assert.match(inicio,/<html lang="pt-BR"/);
for(const path of ['/buscar','/perfil','/mani','/soro','/fontes','/campanhas','/vacinas','/dose-certa','/medicamento/pfpb-losartana-potassica-50mg','/local/MT/teste']){
  assert.equal(await (await ler(path)).text(),inicio,path);
}
assert.equal(await (await ler('/healthz')).text(),'ok');
assert.equal(await (await ler('/perfil',200,{method:'HEAD'})).text(),'');
await ler('/perfil',405,{method:'POST',body:'teste-sem-dados-pessoais'});
for(const path of ['/.env','/.git/config','/_headers','/_redirects','/api/nao-existe','/assets/nao-existe.js','/dados/rede/ZZ.json'])await ler(path,404);
for(const path of ['/sw.js','/index.html','/dados/rede-metadata.json']){
  assert.equal((await ler(path)).headers.get('cache-control'),'no-cache',path);
}
const rede=await (await ler('/dados/rede/MT.json')).json();
assert.ok(rede.farmacias.length>0);assert.ok(rede.unidades.length>0);
const script=inicio.match(/src="([^"]+\/_expo\/[^" ]+\.js)"/)?.[1]??inicio.match(/src="(\/_expo\/[^" ]+\.js)"/)?.[1];
assert.ok(script,'Bundle do aplicativo no HTML');
const bundle=await ler(script);
assert.match(bundle.headers.get('cache-control'),/max-age=31536000, immutable/);
assert.match(bundle.headers.get('content-type'),/javascript/);
const avisos=await (await ler('/THIRD_PARTY_NOTICES.txt')).text();
assert.match(avisos,/structured-headers@0.5.0/);
assert.match(avisos,/Código próprio: AGPL-3\.0-only © 2026 Ruan Alves/);
assert.match(avisos,/react@[^\r\n]+ — MIT/);
assert.match(await (await ler('/LICENSE.txt')).text(),/GNU AFFERO GENERAL PUBLIC LICENSE/);
assert.match(await (await ler('/NOTICE.txt')).text(),/Copyright \(c\) 2026 Ruan Alves/);
const id=execFileSync('docker',['compose','ps','-q','web'],{encoding:'utf8'}).trim();
assert.match(id,/^[a-f0-9]+$/);
const [estado]=JSON.parse(execFileSync('docker',['inspect',id],{encoding:'utf8'}));
assert.equal(estado.Config.User,'10001:10001');assert.equal(estado.HostConfig.ReadonlyRootfs,true);
assert.ok(estado.HostConfig.CapDrop.includes('ALL'));
assert.ok(estado.HostConfig.SecurityOpt.includes('no-new-privileges:true'));
assert.equal(execFileSync('docker',['exec',id,'id','-u'],{encoding:'utf8'}).trim(),'10001');
console.log(JSON.stringify({verificacoes,servidor:base.origin,resultado:'aprovado'}));
