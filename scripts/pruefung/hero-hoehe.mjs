// Prüft die Höhe der Kopfbereiche in sehr hohen Fenstern (Googles Renderer) und auf normalen Geräten.
// Aufruf: node scripts/pruefung/hero-hoehe.mjs <basis-url>
// Playwright: PLAYWRIGHT_MODUL=<pfad zu playwright/index.mjs>, sonst das Paket "playwright".
const { chromium } = await import(process.env.PLAYWRIGHT_MODUL || 'playwright');
const basis = (process.argv[2] || 'http://127.0.0.1:4405').replace(/\/$/, '');
const seiten = ['/', '/en', '/laborcontainer/labtogo', '/en/lab-containers/labtogo'];
const GRENZE = 1400;
const fenster = [
  { name: 'handy-hoch', vp: { width: 412, height: 12000 }, mobil: true, hoch: true },
  { name: 'desktop-hoch', vp: { width: 1280, height: 9000 }, mobil: false, hoch: true },
  { name: 'handy', vp: { width: 412, height: 915 }, mobil: true, hoch: false },
  { name: 'desktop', vp: { width: 1440, height: 900 }, mobil: false, hoch: false },
];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let fehler = 0;
const melde = (ok, text) => { console.log(`${ok ? 'OK  ' : 'ROT '} ${text}`); if (!ok) fehler++; };
for (const f of fenster) {
  const ctx = await browser.newContext({ viewport: f.vp, isMobile: f.mobil, hasTouch: f.mobil, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  for (const s of seiten) {
    await p.goto(basis + s, { waitUntil: 'networkidle' });
    await p.waitForTimeout(1500);
    const m = await p.evaluate(() => {
      const hero = document.querySelector('main section');
      const h1 = document.querySelector('h1');
      const text = hero.querySelector('h1, p');
      const canvas = hero?.querySelector('canvas');
      const img = hero?.querySelector('img');
      const hr = hero.getBoundingClientRect();
      return {
        heroH: Math.round(hr.height), textTop: Math.round(text.getBoundingClientRect().top + scrollY), h1Top: Math.round(h1.getBoundingClientRect().top + scrollY),
        canvasH: canvas ? Math.round(canvas.getBoundingClientRect().height) : null,
        imgOk: img ? img.complete && img.naturalWidth > 0 : null,
        imgH: img ? Math.round(img.getBoundingClientRect().height) : null,
      };
    });
    const t = `${f.name} ${s}: Hero ${m.heroH}, erster Hero-Text ${m.textTop}, H1 ${m.h1Top}`;
    if (f.hoch) {
      melde(m.heroH <= GRENZE && m.textTop < GRENZE, `${t} (Grenze ${GRENZE})`);
    } else {
      const labtogo = s.includes('labtogo');
      const soll = Math.round(f.vp.height * (labtogo && f.mobil ? 0.9 : 1));
      melde(Math.abs(m.heroH - soll) <= 1 || (labtogo && m.heroH >= soll), `${t} (soll ${soll}${labtogo ? ' oder mehr' : ''})`);
    }
    if (s === '/' || s === '/en') {
      if (f.mobil) melde(m.imgOk && m.imgH === m.heroH, `${f.name} ${s}: Hero-Bild geladen, Höhe ${m.imgH} = Hero`);
      else melde(m.canvasH === m.heroH, `${f.name} ${s}: Animation (Leinwand) Höhe ${m.canvasH} = Hero`);
    }
  }
  await ctx.close();
}
await browser.close();
console.log(fehler ? `\n${fehler} Prüfung(en) rot` : '\nAlle Prüfungen grün');
process.exit(fehler ? 1 : 0);
