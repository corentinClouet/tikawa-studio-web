import { createHash } from 'node:crypto';

/** The design-system proposals the switcher offers (src/styles/tokens.css). */
export const proposals = ['nuit', 'doux'] as const;
export type Proposal = (typeof proposals)[number];
export type Theme = 'light' | 'dark';

/**
 * Runs in <head> before paint: sets data-theme on <html> to the mode asked in the address
 * (?theme=dark), else the one the visitor chose, else the system's. A choice is kept in the
 * browser only while it differs from the system's, so the site follows the system again
 * as soon as the two agree.
 */
export const themeBoot =
  "(function(){var r=document.documentElement,m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'," +
  "q=new URLSearchParams(location.search).get('theme'),t=null,ok=function(v){return v==='light'||v==='dark'};" +
  "try{t=localStorage.getItem('theme');if(ok(q))q===m?localStorage.removeItem('theme'):localStorage.setItem('theme',q)}catch(e){}" +
  'r.dataset.theme=ok(q)?q:ok(t)?t:m})();';

/** Wires the light/dark button (components/ThemeToggle.astro) and follows system changes. */
export const themeSwitch = `(function(){var r=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)'),b=document.querySelectorAll('[data-theme-toggle]');
function sys(){return mq.matches?'dark':'light'}
function sync(){b.forEach(function(x){x.setAttribute('aria-pressed',String(r.dataset.theme==='dark'))})}
sync();b.forEach(function(x){x.addEventListener('click',function(){var t=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=t;
try{t===sys()?localStorage.removeItem('theme'):localStorage.setItem('theme',t)}catch(e){}sync()})});
mq.addEventListener('change',function(){var s=null;try{s=localStorage.getItem('theme')}catch(e){}if(!s){r.dataset.theme=sys();sync()}})})();`;

/**
 * Runs in <head> before paint: applies the proposal asked in the address (?ds=doux)
 * or kept from a previous visit, so the page never flashes another one. A page that sets
 * data-ds-lock on <html> (the comparison page) keeps its own value.
 */
export const dsBoot =
  "try{var r=document.documentElement,k=['nuit','doux'],q=new URLSearchParams(location.search).get('ds'),s=localStorage.getItem('ds');" +
  "if(k.indexOf(q)>-1){localStorage.setItem('ds',q);s=q}if(k.indexOf(s)>-1&&!r.hasAttribute('data-ds-lock'))r.dataset.ds=s}catch(e){}";

/** Wires the proposal switcher (components/DsSwitcher.astro). */
export const dsSwitch = `(function(){var r=document.documentElement,b=document.querySelectorAll('[data-ds-pick]');
function sync(){b.forEach(function(x){x.setAttribute('aria-pressed',String(x.getAttribute('data-ds-pick')===r.dataset.ds))})}
sync();b.forEach(function(x){x.addEventListener('click',function(){var d=x.getAttribute('data-ds-pick');r.dataset.ds=d;
try{localStorage.setItem('ds',d)}catch(e){}sync()})})})();`;

export const sha256 = (code: string): `sha256-${string}` =>
  `sha256-${createHash('sha256').update(code).digest('base64')}`;
