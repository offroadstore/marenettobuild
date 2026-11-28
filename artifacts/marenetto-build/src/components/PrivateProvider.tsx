import { useEffect, useRef, type ReactNode } from 'react';
import type { QueryClient } from '@tanstack/react-query';
import { ClerkProvider, SignIn, SignUp, useClerk } from '@clerk/react';
import { publishableKeyFromHost } from '@clerk/react/internal';
import { shadcn } from '@clerk/themes';
import { Route, Switch, useLocation } from 'wouter';

const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const stripBase = (path: string) => basePath && path.startsWith(basePath) ? path.slice(basePath.length) || '/' : path;
const appearance = {
  theme: shadcn, cssLayerName: 'clerk',
  options: { logoPlacement: 'inside' as const, logoLinkUrl: basePath || '/', logoImageUrl: `${basePath}/favicon.svg` },
  variables: {
    colorPrimary: '#9a634c', colorForeground: '#25302a', colorMutedForeground: '#69716a',
    colorDanger: '#b53c35', colorBackground: '#f8f6f0', colorInput: '#fffdfa',
    colorInputForeground: '#25302a', colorNeutral: '#d9d5ca', fontFamily: 'Manrope, sans-serif', borderRadius: '0.35rem',
  },
  elements: {
    rootBox: 'w-full flex justify-center',
    cardBox: 'bg-[#f8f6f0] rounded-2xl w-[440px] max-w-full overflow-hidden',
    card: '!shadow-none !border-0 !bg-transparent !rounded-none',
    footer: '!shadow-none !border-0 !bg-transparent !rounded-none',
    headerTitle: 'text-[#25302a] font-semibold', headerSubtitle: 'text-[#69716a]',
    socialButtonsBlockButtonText: 'text-[#25302a]', formFieldLabel: 'text-[#25302a]',
    footerActionLink: 'text-[#9a634c]', footerActionText: 'text-[#69716a]', dividerText: 'text-[#69716a]',
    logoBox: 'mx-auto', socialButtonsBlockButton: 'border-[#d9d5ca] bg-[#fffdfa]',
    formButtonPrimary: 'bg-[#25302a] text-white hover:bg-[#9a634c]',
    formFieldInput: 'bg-[#fffdfa] text-[#25302a] border-[#d9d5ca]', footerAction: 'bg-transparent',
    dividerLine: 'bg-[#d9d5ca]', alert: 'border-[#b53c35]', otpCodeFieldInput: 'bg-[#fffdfa] text-[#25302a]',
    formFieldRow: 'text-[#25302a]', main: 'text-[#25302a]',
  },
};
function SessionCache({ client }: { client: QueryClient }) {
  const { addListener } = useClerk();
  const previous = useRef<string | null | undefined>(undefined);
  useEffect(() => addListener(({ user }) => {
    const id = user?.id ?? null;
    if (previous.current !== undefined && previous.current !== id) client.clear();
    previous.current = id;
  }), [addListener, client]);
  return null;
}
function SignInPage() {
  useEffect(() => {
    document.title = 'Team sign in | Marenetto Build';
    document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex, nofollow, noarchive');
  }, []);
  return <div className="access-screen"><SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} /></div>;
}
function SignUpPage() {
  useEffect(() => {
    document.title = 'Create team account | Marenetto Build';
    document.querySelector('meta[name="robots"]')?.setAttribute('content', 'noindex, nofollow, noarchive');
  }, []);
  return <div className="access-screen"><SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} /></div>;
}
export default function PrivateProvider({ children, client }: { children: ReactNode; client: QueryClient }) {
  const [, setLocation] = useLocation();
  const key = typeof window === 'undefined' ? undefined : publishableKeyFromHost(window.location.hostname, import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);
  if (!key) return children;
  return <ClerkProvider publishableKey={key} proxyUrl={import.meta.env.VITE_CLERK_PROXY_URL}
    appearance={appearance} signInUrl={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`}
    routerPush={to => setLocation(stripBase(to))}
    routerReplace={to => setLocation(stripBase(to), { replace: true })}>
    <SessionCache client={client} />
    <Switch>
      <Route path="/sign-in/*?" component={SignInPage} />
      <Route path="/sign-up/*?" component={SignUpPage} />
      <Route>{children}</Route>
    </Switch>
  </ClerkProvider>;
}
