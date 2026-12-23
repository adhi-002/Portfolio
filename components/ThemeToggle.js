'use client';
import { useEffect, useRef } from 'react';

// Runs in <head> before the page is drawn, so the wrong colours never flash.
// It uses the visitor's saved choice, or their device's setting.
export const themeScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}
if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
document.documentElement.dataset.theme=t})()`;

export default function ThemeToggle() {
  const button = useRef(null);
  const show = (theme) => {
    document.documentElement.dataset.theme = theme;
    button.current.setAttribute('aria-pressed', String(theme === 'dark'));
  };

  useEffect(() => {
    show(document.documentElement.dataset.theme);
    // Follow the device until the visitor picks a mode here.
    const device = matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      try { if (localStorage.getItem('theme')) return; } catch { /* storage blocked */ }
      show(device.matches ? 'dark' : 'light');
    };
    device.addEventListener('change', follow);
    return () => device.removeEventListener('change', follow);
  }, []);

  const toggle = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch { /* storage blocked */ }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { show(next); return; }

    // The new colours spread out in a circle from the button.
    const { left, top, width, height } = button.current.getBoundingClientRect();
    const x = left + width / 2, y = top + height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(() => show(next)).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {});
  };

  return (
    <button ref={button} type="button" className="theme-toggle" aria-label="Dark mode" onClick={toggle}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
        <g className="sun"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2m0 15v2M2.5 12h2m15 0h2M5.3 5.3l1.4 1.4m10.6 10.6 1.4 1.4m0-13.4-1.4 1.4M6.7 17.3l-1.4 1.4" /></g>
      </svg>
    </button>
  );
}
