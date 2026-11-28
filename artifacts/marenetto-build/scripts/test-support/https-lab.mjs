import { createSecureServer } from 'node:http2';
import { createServer, request } from 'node:http';
import { connect } from 'node:net';
import { mkdtemp,readFile,rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
// Test-only TLS tunnel: the browser keeps the canonical HTTPS origin and
// negotiates HTTP/2 and content coding normally. No DNS, trust store or live site changes.
export async function httpsLab(target) {
  const directory=await mkdtemp(path.join(tmpdir(),'marenetto-tls-'));
  execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','1',
    '-subj','/CN=www.marenettobuild.com','-addext','subjectAltName=DNS:www.marenettobuild.com',
    '-keyout',path.join(directory,'key.pem'),'-out',path.join(directory,'cert.pem')],{stdio:'ignore'});
  const sockets=new Set(),sessions=new Set();
  const hop=new Set(['connection','keep-alive','transfer-encoding','upgrade','proxy-connection']);
  const headers=values=>Object.fromEntries(Object.entries(values).filter(([key])=>!key.startsWith(':')&&!hop.has(key)));
  const tls=createSecureServer({key:await readFile(path.join(directory,'key.pem')),cert:await readFile(path.join(directory,'cert.pem')),allowHTTP1:true},(req,res)=>{
    const upstream=request(new URL(req.url,target),{method:req.method,headers:{...headers(req.headers),host:'www.marenettobuild.com','x-forwarded-host':'www.marenettobuild.com','x-forwarded-proto':'https'}},response=>{
      res.writeHead(response.statusCode,headers(response.headers)); response.pipe(res);
    });
    upstream.on('error',()=>{if(!res.headersSent)res.writeHead(502);res.end();});
    req.pipe(upstream);
  });
  tls.on('session',session=>{sessions.add(session);session.on('close',()=>sessions.delete(session));});
  const proxy=createServer((_req,res)=>{res.writeHead(405);res.end();});
  proxy.on('connect',(req,socket,head)=>{
    const destination=new URL('https://'+req.url);
    const local=destination.hostname==='www.marenettobuild.com'&&(destination.port===''||destination.port==='443');
    const peer=connect(local?tls.address().port:Number(destination.port||443),local?'127.0.0.1':destination.hostname);
    for(const connection of [socket,peer]){sockets.add(connection);connection.on('close',()=>sockets.delete(connection));}
    peer.once('connect',()=>{socket.write('HTTP/1.1 200 Connection Established\r\n\r\n');if(head.length)peer.write(head);socket.pipe(peer);peer.pipe(socket);});
    peer.on('error',()=>socket.destroy());socket.on('error',()=>peer.destroy());
  });
  tls.listen(0,'127.0.0.1');await once(tls,'listening');
  proxy.listen(0,'127.0.0.1');await once(proxy,'listening');
  return {origin:'https://www.marenettobuild.com',proxy:{server:`http://127.0.0.1:${proxy.address().port}`},
    async close(){
      for(const socket of sockets)socket.destroy();
      for(const session of sessions)session.destroy();
      await Promise.all([new Promise(resolve=>proxy.close(resolve)),new Promise(resolve=>tls.close(resolve))]);
      await rm(directory,{recursive:true,force:true});
    }};
}
