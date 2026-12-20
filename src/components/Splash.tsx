export const SPLASH_KEY = "civicmgl_splash_shown";

/**
 * Prerendered backdrop shown until the browser-only app shell mounts. It has no logo:
 * the admin logo lives in localStorage, so StartupSplash fades it in on the same blue.
 */
export default function Splash() {
  return <div className="splash-backdrop fixed inset-0 z-[9999]" />;
}
