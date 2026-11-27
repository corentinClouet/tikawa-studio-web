import { createHash } from 'node:crypto';

/** Runs in <head> before paint, so a saved dark theme never flashes light. */
export const themeBoot =
  "try{if(localStorage.getItem('theme')==='espresso')document.documentElement.dataset.theme='espresso'}catch(e){}";

/** Wires the theme toggle button (components/ThemeSwitch.astro). */
export const themeToggle = `(function(){var b=document.getElementById('theme-toggle'),r=document.documentElement;if(!b)return;
function sync(){b.setAttribute('aria-pressed',String(r.dataset.theme==='espresso'))}
sync();b.addEventListener('click',function(){var d=r.dataset.theme!=='espresso';
if(d)r.dataset.theme='espresso';else delete r.dataset.theme;
try{localStorage.setItem('theme',d?'espresso':'latte')}catch(e){}sync()})})();`;

export const sha256 = (code: string): `sha256-${string}` => `sha256-${createHash('sha256').update(code).digest('base64')}`;
