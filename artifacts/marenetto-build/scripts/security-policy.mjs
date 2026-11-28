function analyticsFrameOrigin(value) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.origin === value ? value : undefined;
  } catch { return undefined; }
}

export function clerkFrontendOrigin(env=process.env) {
  const key=env.VITE_CLERK_PUBLISHABLE_KEY||env.CLERK_PUBLISHABLE_KEY;
  const match=typeof key==='string'&&key.match(/^pk_(?:test|live)_([A-Za-z0-9_+=/-]+)$/);
  if(!match)return undefined;
  const hostname=Buffer.from(match[1],'base64').toString('utf8').replace(/\$$/,'');
  if(!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9-]+$/i.test(hostname))return undefined;
  return new URL(`https://${hostname}`).origin;
}

export function setWebSecurityHeaders(res,env=process.env) {
  res.removeHeader?.('Server');
  res.removeHeader?.('X-Powered-By');
  // The same-origin proxy serves Clerk's SDK. Fraud protection rotates its
  // client hostname, so scope the wildcard to that exact service suffix.
  const clerkProtect = 'https://*.client.protect.clerk.com';
  // Dev uses its configured FAPI directly; managed production uses the
  // same-origin proxy. Never allow every Clerk tenant with a generic wildcard.
  const clerk=clerkFrontendOrigin(env);
  const clerkSources=clerk?` ${clerk}`:'';
  // Clerk's existing bot protection may invoke Turnstile only during a later
  // challenge, not when the guest form first renders. Keep that exact provider
  // available without allowing arbitrary frames or inline executable scripts.
  const turnstile='https://challenges.cloudflare.com';
  const analytics = analyticsFrameOrigin(env.MARENETTO_ANALYTICS_RUNTIME_ORIGIN);
  const directives = [
    "default-src 'self'",
    `script-src 'self' https://cdn.protect.clerk.com ${clerkProtect} https://www.googletagmanager.com ${turnstile}${clerkSources}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data: blob: https://img.clerk.com https://storage.googleapis.com https://www.facebook.com/tr/",
    `connect-src 'self' https://storage.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com ${[clerkProtect, ...[18443, 2082, 8443, 992].map(port => `${clerkProtect}:${port}`)].join(' ')} ${turnstile}${clerkSources}`,
    `frame-src 'self' https://www.youtube-nocookie.com ${turnstile}${clerkSources}${analytics ? ` ${analytics}` : ''}`,
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ];
  res.setHeader(
    env.MARENETTO_CSP_MODE === 'report-only' ? 'Content-Security-Policy-Report-Only' : 'Content-Security-Policy',
    directives.join('; '),
  );
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  // Production TLS and HSTS are supplied by Replit's edge. Setting the same
  // header here produces a duplicated Strict-Transport-Security field.
  if (env.NODE_ENV !== 'production') res.setHeader('Strict-Transport-Security', 'max-age=86400');
}
