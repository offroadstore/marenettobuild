// HEAD selects the same content coding as GET, but never transmits a body.
// Pass a negotiation-only request view; routing/authentication see the real
// method and Node's ServerResponse retains its native HEAD body suppression.
export function encodingRequest(req) {
  const negotiation=Object.create(req),header=req.headers['accept-encoding'];
  if(typeof header==='string') {
    // Negotiator otherwise breaks equal-q ties using the client's token order
    // (Chrome lists gzip first). Qualities still win; prefer the smaller Brotli
    // representation only among equally acceptable codings.
    const preference=['br','gzip','deflate','identity','*'];
    const rank=value=>{const index=preference.indexOf(value.split(';')[0].trim().toLowerCase());return index<0?preference.length:index;};
    negotiation.headers={...req.headers,'accept-encoding':header.split(',').sort((a,b)=>rank(a)-rank(b)).join(',')};
  }
  if(req.method==='HEAD')negotiation.method='GET';
  return negotiation;
}
export function headCompression(middleware) {
  return (req,res,next) => middleware(encodingRequest(req),res,next);
}
export function compressibleMime(_req,res) {
  const type=String(res.getHeader('Content-Type')??'').split(';')[0].trim().toLowerCase();
  return !/font|woff|opentype|truetype/.test(type)&&(!type.startsWith('image/')||type==='image/svg+xml');
}
