// Generates three static design-direction samples (A, B, C) from one content template.
// Usage: node design-samples/build.mjs   → writes design-samples/a.html, b.html, c.html
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const directions = {
  a: {
    name: "A · Nordic Linen & Calm",
    fonts:
      "family=Plus+Jakarta+Sans:wght@500;600;700&family=Inter:wght@400;500;600",
    css: `
      :root{--bg:#F4F0EF;--card:#FFFFFF;--tint:#C1C4B1;--primary:#546C4F;--primary-ink:#fff;--accent:#9BA284;
        --text:#283D42;--muted:#55605a;--border:#E1DCDC;--radius:14px;--head:"Plus Jakarta Sans",sans-serif;--body:"Inter",sans-serif;
        --hero-bg:var(--bg);--hero-text:var(--text);--footer-bg:#283D42;--footer-text:#F4F0EF;--shadow:none;--base:17px}
      .card{border:1px solid var(--border)}
      .trust{display:grid;grid-template-columns:2fr 1fr 1fr;grid-auto-rows:auto;gap:16px}
      .trust .pill:first-child{grid-row:span 2;background:var(--primary);color:#fff}
      .trust .pill:first-child p{color:#e8efe6}
      .hero-img{border-radius:var(--radius)}
    `,
  },
  b: {
    name: "B · Quiet Moonlit Trust",
    fonts:
      "family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700",
    css: `
      :root{--bg:#F4F0EF;--card:#FFFFFF;--tint:#B2CAD6;--primary:#526678;--primary-ink:#fff;--accent:#D7D5C8;
        --text:#08100D;--muted:#4a5559;--border:#E1DCDC;--radius:10px;--head:"Fraunces",serif;--body:"Plus Jakarta Sans",sans-serif;
        --hero-bg:#283D42;--hero-text:#F4F0EF;--footer-bg:#283D42;--footer-text:#F4F0EF;--shadow:0 1px 2px rgba(8,16,13,.06);--base:17px}
      header.site{background:#283D42;color:#F4F0EF;border-bottom:1px solid #3a5157}
      header.site a{color:#F4F0EF}
      header.site .btn{background:#D7D5C8;color:#283D42}
      .hero .btn-primary{background:#D7D5C8;color:#283D42}
      .hero .btn-ghost{color:#F4F0EF;border-color:#8aa0a8}
      .hero .chip{background:rgba(244,240,239,.08);color:#F4F0EF;border-color:#4b6168}
      .hero .lead,.hero .anchor small{color:#d5dcdc}
      .moon{display:block}
      .mobile-bar{background:rgba(40,61,66,.86);backdrop-filter:blur(10px)}
      .mobile-bar a{color:#F4F0EF}.mobile-bar a.cta{background:#D7D5C8;color:#283D42}
      .trust{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
      .trust .pill{background:transparent;border:0;border-right:1px solid var(--border);border-radius:0}
      .trust .pill:last-child{border-right:0}
      .freq .on{background:#283D42;color:#F4F0EF}
      .hero-img{border-radius:200px 200px var(--radius) var(--radius)}
    `,
  },
  c: {
    name: "C · Warm Neighborhood Care",
    fonts: "family=Lora:wght@500;600&family=Source+Sans+3:wght@400;600;700",
    css: `
      :root{--bg:#F4F0EF;--card:#FFFFFF;--tint:#D7D5C8;--primary:#546C4F;--primary-ink:#fff;--accent:#DDC6BB;
        --text:#283D42;--muted:#4f5a55;--border:#e4dcd6;--radius:20px;--head:"Lora",serif;--body:"Source Sans 3",sans-serif;
        --hero-bg:var(--bg);--hero-text:var(--text);--footer-bg:#3d4a44;--footer-text:#F4F0EF;--shadow:0 8px 24px rgba(40,61,66,.08);--base:18px}
      .card{border:0}
      .trust{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
      .trust .pill{background:#D7D5C8;border:0}
      .scribble{background:linear-gradient(transparent 70%,#DDC6BB 70%,#DDC6BB 92%,transparent 92%);padding:0 4px}
      .phone-big{display:inline-flex}
      .hero-img{border-radius:28px}
      .btn{border-radius:999px}
    `,
  },
};

const check = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const circle = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"><circle cx="12" cy="12" r="7.5"/></svg>`;
const moonSvg = `<svg class="moon" aria-hidden="true" viewBox="0 0 400 120" width="400" height="120"><g fill="none" stroke="#D7D5C8" stroke-width="1.5" opacity=".7">
  <path d="M40 60a22 22 0 1 0 0.1 0" stroke-dasharray="2 4"/><circle cx="140" cy="60" r="22"/><circle cx="240" cy="60" r="22"/><circle cx="340" cy="60" r="22"/></g>
  <path d="M140 38a22 22 0 0 1 0 44a12 22 0 0 0 0-44z" fill="#D7D5C8"/><path d="M240 38a22 22 0 0 1 0 44z" fill="#D7D5C8"/><circle cx="340" cy="60" r="22" fill="#D7D5C8"/></svg>`;

const img = (label, ratio = "4/3", cls = "") =>
  `<div class="img ${cls}" style="aspect-ratio:${ratio}" role="img" aria-label="Kuvan paikka: ${label}"><span>📷 KUVA (placeholder)<br><b>${label}</b></span></div>`;

const page = (key, d) => `<!DOCTYPE html>
<html lang="fi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Luna-siivouspalvelu – ${d.name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?${d.fonts}&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{background:var(--bg);color:var(--text);font-family:var(--body);font-size:var(--base);line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3,.logo{font-family:var(--head);line-height:1.15;letter-spacing:-.01em}
a{color:inherit;text-decoration:none}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px}
.tag{position:fixed;top:12px;right:12px;z-index:99;background:#08100D;color:#fff;font:600 12px/1 system-ui;padding:8px 12px;border-radius:99px;opacity:.85}
header.site{position:sticky;top:0;z-index:10;background:var(--bg);border-bottom:1px solid var(--border)}
header.site .wrap{display:flex;align-items:center;gap:28px;height:72px}
.logo{font-size:28px;font-weight:600;display:flex;align-items:baseline;gap:8px}
.logo small{font-family:var(--body);font-size:13px;font-weight:500;opacity:.75;letter-spacing:.04em;text-transform:uppercase}
nav.main{display:flex;gap:22px;font-size:15px;font-weight:500;margin-left:auto}
.lang{font-size:14px;font-weight:600;display:flex;gap:2px}.lang a{padding:10px 8px;border-radius:6px}.lang .cur{text-decoration:underline;text-underline-offset:4px}
.phone{font-size:15px;font-weight:600;white-space:nowrap}
.phone-big{display:none;align-items:center;gap:8px;background:var(--card);border:2px solid var(--primary);color:var(--primary);padding:10px 16px;border-radius:999px;font-weight:700}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 22px;border-radius:calc(var(--radius) - 2px);font-weight:600;font-size:16px;background:var(--primary);color:var(--primary-ink);border:2px solid transparent;white-space:nowrap}
.btn-ghost{background:transparent;color:var(--text);border-color:var(--border)}
.hero{background:var(--hero-bg);color:var(--hero-text);padding:72px 0 80px;position:relative;overflow:hidden}
.hero .wrap{display:grid;grid-template-columns:1.1fr .9fr;gap:56px;align-items:center}
.hero h1{font-size:52px;font-weight:600;margin-bottom:20px}
.hero .lead{font-size:19px;color:var(--muted);max-width:34ch;margin-bottom:24px}
.anchor{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;margin-bottom:28px}
.anchor strong{font-size:30px;font-variant-numeric:tabular-nums}
.anchor small{font-size:15px;color:var(--muted)}
.ctas{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:28px}
.chips{display:flex;gap:10px;flex-wrap:wrap}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:500;padding:6px 12px;border:1px solid var(--border);border-radius:99px;background:var(--card)}
.moon{display:none;position:absolute;right:-40px;top:24px;opacity:.9}
.img{background:repeating-linear-gradient(135deg,var(--tint) 0 14px,color-mix(in srgb,var(--tint) 70%,#fff) 14px 28px);display:grid;place-items:center;text-align:center;font-size:13px;color:#283D42;border-radius:var(--radius)}
.img span{background:rgba(255,255,255,.88);padding:10px 14px;border-radius:8px;line-height:1.4}
section{padding:80px 0}
.eyebrow{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--primary);margin-bottom:10px}
h2{font-size:38px;font-weight:600;margin-bottom:14px}
.sub{color:var(--muted);max-width:60ch;margin-bottom:36px}
.card{background:var(--card);border-radius:var(--radius);box-shadow:var(--shadow);padding:28px}
.calc{display:grid;grid-template-columns:1.25fr .75fr;gap:0;padding:0;overflow:hidden}
.calc .in{padding:32px;display:grid;gap:22px}
.tabs{display:flex;gap:6px;background:var(--bg);padding:5px;border-radius:calc(var(--radius) - 2px);width:max-content}
.tabs span{padding:10px 16px;border-radius:calc(var(--radius) - 5px);font-weight:600;font-size:15px}
.tabs .on{background:var(--card);box-shadow:0 1px 3px rgba(0,0,0,.08)}
.field label,.field .lbl{display:block;font-weight:600;margin-bottom:8px;font-size:15px}
.range{position:relative;height:6px;background:var(--border);border-radius:99px;margin:18px 0 8px}
.range i{position:absolute;inset:0 62% 0 0;background:var(--primary);border-radius:99px}
.range b{position:absolute;left:38%;top:50%;width:26px;height:26px;margin:-13px;border-radius:50%;background:#fff;border:3px solid var(--primary)}
.scale{display:flex;justify-content:space-between;font-size:13px;color:var(--muted)}
.freq{display:flex;gap:8px;flex-wrap:wrap}.freq span{padding:10px 14px;border:1px solid var(--border);border-radius:calc(var(--radius) - 4px);font-size:15px;font-weight:500}
.freq .on{background:var(--primary);color:#fff;border-color:var(--primary)}
.addons{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.addons span{display:flex;align-items:center;gap:10px;padding:12px 14px;border:1px solid var(--border);border-radius:calc(var(--radius) - 4px);font-size:15px}
.addons .on{border-color:var(--primary);background:color-mix(in srgb,var(--primary) 7%,#fff)}
.addons em{margin-left:auto;font-style:normal;color:var(--muted);font-size:13px}
.hours{display:flex;align-items:center;gap:12px}.hours span{width:44px;height:44px;border:1px solid var(--border);border-radius:10px;display:grid;place-items:center;font-size:20px}
.hours strong{font-size:20px;min-width:70px;text-align:center}
.out{background:color-mix(in srgb,var(--primary) 8%,var(--bg));padding:32px;display:flex;flex-direction:column;gap:14px}
.out .row{display:flex;justify-content:space-between;font-size:15px;font-variant-numeric:tabular-nums}
.out .total{font-size:42px;font-weight:700;font-family:var(--head);font-variant-numeric:tabular-nums}
.out .after{font-size:20px;font-weight:600;color:var(--primary)}
.out .note{font-size:13px;color:var(--muted);line-height:1.5}
.out hr{border:0;border-top:1px solid var(--border)}
.trust .pill{padding:22px;border:1px solid var(--border);border-radius:var(--radius);background:var(--card)}
.trust h3{font-size:18px;margin-bottom:6px;font-family:var(--body);font-weight:700}
.trust p{font-size:15px;color:var(--muted)}
.svc{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.svc .card{padding:0;overflow:hidden;display:flex;flex-direction:column}
.svc .img{border-radius:0}.svc .body{padding:24px;display:flex;flex-direction:column;gap:10px;flex:1}
.svc h3{font-size:24px}.svc .price{font-weight:700;font-variant-numeric:tabular-nums}.svc .price small{font-weight:400;color:var(--muted)}
.svc a.more{margin-top:auto;font-weight:600;color:var(--primary)}
.inc{display:grid;grid-template-columns:.8fr 1.2fr;gap:40px;align-items:start}
.acc{display:grid;gap:10px}
.acc .item{background:var(--card);border:1px solid var(--border);border-radius:calc(var(--radius) - 2px)}
.acc .head{display:flex;justify-content:space-between;padding:18px 22px;font-weight:600}
.acc ul{list-style:none;padding:0 22px 20px;display:grid;gap:8px}
.acc li{display:flex;gap:10px;align-items:center}.acc li svg{color:var(--primary);flex:none}
.acc li.add{color:var(--muted)}.acc li.add em{margin-left:auto;font-style:normal;font-size:13px}
.tax{background:var(--card);border-radius:var(--radius);padding:40px;display:grid;grid-template-columns:1fr 1fr;gap:40px;box-shadow:var(--shadow);border:1px solid var(--border)}
.tax .big{font-size:64px;font-family:var(--head);font-weight:600;color:var(--primary);line-height:1}
.tax dl{display:grid;grid-template-columns:1fr auto;gap:10px 20px;font-variant-numeric:tabular-nums}.tax dt{color:var(--muted)}.tax dd{font-weight:600;text-align:right}
footer{background:var(--footer-bg);color:var(--footer-text);padding:56px 0 100px;font-size:15px}
footer .wrap{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:40px}
footer h3{font-family:var(--body);font-size:15px;margin-bottom:10px}
footer p{opacity:.85}
.ph{background:#fff3c4;color:#5a4500;padding:0 4px;border-radius:3px;font-size:.9em}
.mobile-bar{display:none}
@media (max-width:820px){
  header.site .wrap{height:64px;gap:12px}
  nav.main,.phone,header.site .btn,.phone-big{display:none}
  .lang{margin-left:auto}
  .hero{padding:40px 0 48px}.hero .wrap,.calc,.inc,.tax,footer .wrap{grid-template-columns:minmax(0,1fr)}
  .calc .in,.out{padding:22px;min-width:0}.trust{grid-template-columns:repeat(2,minmax(0,1fr))!important}
  .tax{padding:24px}.out .total{font-size:36px}.addons span{min-width:0}
  .hero h1{font-size:36px}.hero .lead{font-size:17px}
  h2{font-size:30px}section{padding:56px 0}
  .svc{grid-template-columns:1fr!important}
  .trust .pill:first-child{grid-row:auto}
  .addons{grid-template-columns:1fr}.tabs{width:100%}.tabs span{flex:1;text-align:center;padding:10px 6px;font-size:14px}
  .moon{width:220px;right:-60px;top:8px}
  .mobile-bar{display:grid;grid-template-columns:1fr 1fr 1.3fr;gap:8px;position:fixed;left:0;right:0;bottom:0;padding:10px 12px;background:var(--card);border-top:1px solid var(--border);z-index:20}
  .mobile-bar a{min-height:48px;display:grid;place-items:center;font-weight:600;font-size:15px;border-radius:10px;border:1px solid var(--border)}
  .mobile-bar a.cta{background:var(--primary);color:#fff;border:0}
}
${d.css}
</style></head>
<body class="dir-${key}">
<div class="tag">${d.name}</div>
<header class="site"><div class="wrap">
  <a class="logo" href="#">luna <small>kotisiivous</small></a>
  <nav class="main" aria-label="Päävalikko"><a href="#">Palvelut</a><a href="#">Hinnasto</a><a href="#">Kotitalousvähennys</a><a href="#">UKK</a></nav>
  <a class="phone" href="#">☎ <span class="ph">040 000 0000</span></a>
  <a class="phone-big" href="#">☎ Soita <span class="ph">040 000 0000</span></a>
  <div class="lang"><a class="cur" href="#" aria-current="true">FI</a><span aria-hidden="true">|</span><a href="#" lang="en">EN</a></div>
  <a class="btn" href="#">Pyydä tarjous</a>
</div></header>

<div class="hero">${moonSvg}<div class="wrap">
  <div>
    <h1>Kotisiivous, muuttosiivous ja ikkunanpesu <span class="${key === "c" ? "scribble" : ""}"><span class="ph">[Kaupunki]</span></span></h1>
    <p class="lead">Anna meidän huolehtia kodistasi, jotta sinulle jää enemmän aikaa tärkeille asioille.</p>
    <div class="anchor"><strong>alk. 33,50 €/h</strong><small>sis. ALV 25,5 % · noin 20,10 €/h kotitalousvähennyksen jälkeen*</small></div>
    <div class="ctas"><a class="btn btn-primary" href="#">Laske hinta</a><a class="btn btn-ghost" href="#">Pyydä ilmainen tarjous</a></div>
    <div class="chips"><span class="chip">${check} Ennakkoperintärekisterissä</span><span class="chip">${check} Vakuutettu</span><span class="chip">${check} Ei sitoutumista</span></div>
  </div>
  ${img("Siivooja keittiössä, pehmeä päivänvalo", "4/5", "hero-img")}
</div></div>

<section><div class="wrap">
  <p class="eyebrow">Hintalaskuri</p><h2>Laske siivouksen hinta</h2>
  <p class="sub">Valitse palvelu ja asunnon koko. Näet heti arvion hinnasta – ennen kuin annat yhteystietojasi.</p>
  <div class="card calc">
    <div class="in">
      <div class="tabs" role="tablist"><span class="on">Kotisiivous</span><span>Muuttosiivous</span><span>Ikkunanpesu</span></div>
      <div class="field"><span class="lbl">Asunnon koko: <b>60 m²</b></span><div class="range"><i></i><b></b></div><div class="scale"><span>20 m²</span><span>200 m²</span></div></div>
      <div class="field"><span class="lbl">Kuinka usein?</span><div class="freq"><span>Viikoittain</span><span class="on">Joka 2. viikko</span><span>Kuukausittain</span><span>Kerran</span></div></div>
      <div class="field"><span class="lbl">Lisäpalvelut</span><div class="addons"><span class="on">${check} Uuni <em>+60 min</em></span><span>${circle} Jääkaappi <em>+60 min</em></span><span>${circle} Mikroaaltouuni <em>+15 min</em></span><span>${circle} Sauna <em>+60 min</em></span></div></div>
      <div class="field"><span class="lbl">Arvioitu kesto</span><div class="hours"><span>−</span><strong>3,5 h</strong><span>+</span></div></div>
    </div>
    <div class="out" aria-live="polite">
      <div class="row"><span>Kotisiivous 2,5 h</span><span>83,75 €</span></div>
      <div class="row"><span>Uuni 1 h</span><span>33,50 €</span></div>
      <hr>
      <span>Arvioitu hinta / kerta (sis. ALV)</span>
      <span class="total">117,25 €</span>
      <span class="after">≈ 70,35 € vähennyksen jälkeen*</span>
      <a class="btn" href="#">Pyydä tarjous tällä arviolla</a>
      <p class="note">*Kotitalousvähennys 2026: 40 % työn osuudesta, omavastuu 150 €/vuosi, enintään 2 100 €/hlö. Arvio on suuntaa-antava – vahvistamme lopullisen hinnan ennen siivousta. <span class="ph">Tuntimäärät ovat paikkamerkkejä.</span></p>
    </div>
  </div>
</div></section>

<section style="padding-top:0"><div class="wrap">
  <div class="trust">
    <div class="pill"><h3>Ennakkoperintärekisterissä</h3><p>Y-tunnus <span class="ph">1234567-8</span> – tarkista ytj.fi:stä. Oikeuttaa kotitalousvähennykseen.</p></div>
    <div class="pill"><h3>Vastuuvakuutus</h3><p>Vakuutusyhtiö <span class="ph">[nimi]</span></p></div>
    <div class="pill"><h3>Aina sama tuttu siivooja</h3><p>Sama henkilö joka kerta.</p></div>
    <div class="pill"><h3>Maksu siivouksen jälkeen</h3><p>Erittelevä lasku verottajaa varten.</p></div>
    ${key === "a" ? `<div class="pill"><h3>Tyytyväisyystakuu</h3><p>Korjaamme veloituksetta <span class="ph">[ehdot]</span>.</p></div>` : ""}
  </div>
</div></section>

<section style="background:color-mix(in srgb,var(--tint) 22%,var(--bg))"><div class="wrap">
  <p class="eyebrow">Palvelut</p><h2>Mitä teemme?</h2>
  <p class="sub">Tarjoamme säännöllistä kotisiivousta, muuttosiivousta sekä ikkunanpesua.</p>
  <div class="svc">
    <div class="card">${img("Siisti olohuone, puulattia", "16/10")}<div class="body"><h3>Säännöllinen kotisiivous</h3><p>Siivoamme toiveidesi mukaisesti ja autamme pitämään kotisi raikkaana ja viihtyisänä.</p><p class="price">alk. 33,50 €/h <small>sis. ALV</small></p><a class="more" href="#">Katso mitä sisältyy →</a></div></div>
    <div class="card">${img("Tyhjä asunto, kirkas keittiö", "16/10")}<div class="body"><h3>Muuttosiivous</h3><p>Valmistelemme uuden kotisi ennen muuttoa tai siivoamme entisen kotisi muuton jälkeen.</p><p class="price">alk. 43,50 €/h <small>sis. ALV</small></p><a class="more" href="#">Katso mitä sisältyy →</a></div></div>
    <div class="card">${img("Kirkas ikkuna, näkymä ulos", "16/10")}<div class="body"><h3>Ikkunanpesu</h3><p>Nauti valoisammista huoneista ja kirkkaista näkymistä.</p><p class="price">39,50 €/h <small>sis. ALV</small></p><a class="more" href="#">Katso mitä sisältyy →</a></div></div>
  </div>
</div></section>

<section><div class="wrap inc">
  <div><p class="eyebrow">Mitä hintaan sisältyy</p><h2>Selkeä tehtävälista – ei yllätyksiä</h2><p class="sub">Näet tarkalleen, mistä maksat. Lisäpalvelut on merkitty erikseen.</p>
    <div class="tabs"><span class="on">Kotisiivous</span><span>Muuttosiivous</span><span>Ikkunanpesu</span></div></div>
  <div class="acc">
    <div class="item"><div class="head"><span>Keittiö</span><span aria-hidden="true">−</span></div><ul>
      <li>${check} Keittiötasojen puhdistus</li><li>${check} Kaapistojen ulkopintojen pyyhkiminen</li><li>${check} Tiskialtaan ja hanojen puhdistus</li><li>${check} Kodinkoneiden ulkopinnat</li><li>${check} Lattian imurointi ja pesu</li>
      <li class="add">${circle} Uunin puhdistus <em>lisäpalvelu · 60 min</em></li><li class="add">${circle} Jääkaapin sisäpuoli <em>lisäpalvelu · 60 min</em></li></ul></div>
    <div class="item"><div class="head"><span>Kylpyhuone ja wc</span><span aria-hidden="true">+</span></div></div>
    <div class="item"><div class="head"><span>Olohuone ja makuuhuoneet</span><span aria-hidden="true">+</span></div></div>
    <div class="item"><div class="head"><span>Muut tilat</span><span aria-hidden="true">+</span></div></div>
  </div>
</div></section>

<section style="padding-top:0"><div class="wrap"><div class="tax">
  <div><p class="eyebrow">Kotitalousvähennys 2026–2027</p><p class="big">40 %</p><h2 style="font-size:28px;margin-top:12px">takaisin työn osuudesta</h2>
  <p class="sub" style="margin:0">Enintään 2 100 € henkilöä kohden vuodessa. Omavastuu 150 €. Vähennys haetaan OmaVerossa – saat meiltä erittelevän laskun.</p></div>
  <dl><dt>Esimerkki: 26 siivousta × 3 h</dt><dd></dd><dt>Työn osuus (sis. ALV)</dt><dd>2 613,00 €</dd><dt>40 % vähennys</dt><dd>1 045,20 €</dd><dt>− omavastuu</dt><dd>150,00 €</dd><dt><b>Arvioitu vähennys</b></dt><dd style="color:var(--primary)">895,20 €</dd></dl>
</div></div></section>

<footer><div class="wrap">
  <div><p class="logo" style="margin-bottom:12px">luna <small>kotisiivous</small></p><p><span class="ph">[Yrityksen virallinen nimi]</span> · Y-tunnus <span class="ph">1234567-8</span><br><span class="ph">[Osoite / palvelualue]</span></p></div>
  <div><h3>Yhteystiedot</h3><p><span class="ph">040 000 0000</span><br><span class="ph">info@esimerkki.fi</span><br>Ma–Pe <span class="ph">8–17</span></p></div>
  <div><h3>Tietoa</h3><p>Tietosuojaseloste<br>Kotitalousvähennys<br>FI | EN</p></div>
</div></footer>
<nav class="mobile-bar" aria-label="Pikayhteys"><a href="#">☎ Soita</a><a href="#">WhatsApp</a><a class="cta" href="#">Tarjouspyyntö</a></nav>
</body></html>`;

for (const [key, d] of Object.entries(directions)) {
  writeFileSync(join(here, `${key}.html`), page(key, d));
}
console.log("Wrote a.html, b.html, c.html");
