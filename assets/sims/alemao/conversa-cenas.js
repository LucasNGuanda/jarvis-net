/* Cenários desenhados da aba Conversação do alemão (desenho do site, SVG + CSS; nada copiado de jogo, filme ou livro).
   SIM.deConvCenas.<nome>(placas) devolve o <svg>. Os letreiros em alemão vêm de SIM.DEC.placas (gerado por
   tools/alemao/gera-conversa.py, cada palavra conferida nas fontes alemãs): este arquivo não traz palavra alemã nenhuma.
   Três versões por conversa, sorteadas a cada vez (como no russo e no japonês):
     padaria: backerei1 (padaria de rua com casas de enxaimel e vitrine de pretzels), backerei2 (balcão de manhã, sol na
              janela e máquina de café), backerei3 (barraca de mercado de inverno, com neve e luzinhas);
     estação: bahnhof1 (rua de casas de enxaimel com a placa da estação), bahnhof2 (fachada da estação à noite, com o
              relógio), bahnhof3 (plataforma com o trem passando e a placa da plataforma);
     escola: schule1 (prédio da escola no outono), schule2 (sala de aula com a lousa), schule3 (pátio com o campinho de futebol).
   Usa as classes de animação do arquivo do russo (cvs-*), que é carregado junto, e acrescenta as suas (cvd-*).
   Com "reduzir movimento", nada se mexe. */
(function () {
  "use strict";
  const CSS = `
  .cvd-folha{animation:cvdFolha linear infinite;transform-box:fill-box;transform-origin:center}@keyframes cvdFolha{from{transform:translate(0,-30px) rotate(0)}to{transform:translate(70px,240px) rotate(-320deg)}}
  .cvd-pisca{animation:cvdPisca 1.8s ease-in-out infinite}@keyframes cvdPisca{50%{opacity:.25}}
  .cvd-sol{animation:cvdSol 7s ease-in-out infinite}@keyframes cvdSol{50%{opacity:.55}}
  .cvd-bola{animation:cvdBola 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes cvdBola{0%,100%{transform:translate(0,0)}50%{transform:translate(70px,-50px) rotate(220deg)}}
  .cvd-ponteiro{animation:cvdPont 60s linear infinite;transform-box:view-box}@keyframes cvdPont{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion:reduce){.cvd-folha,.cvd-pisca,.cvd-sol,.cvd-bola,.cvd-ponteiro{animation:none}}`;
  if (!document.getElementById("cvd-css")) { const s = document.createElement("style"); s.id = "cvd-css"; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }

  /* números "aleatórios" fixos (mesmo desenho sempre) */
  const R = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (x) => x.toFixed(1);
  const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const vapor = (x, y) => `<g class="cvs-vapor" transform="translate(${x},${y})" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-8 0c-6-10 6-14 0-24"/><path d="M2 0c-6-10 6-14 0-24"/><path d="M12 2c-6-10 6-14 0-22"/></g>`;
  /* personagem (desenho simples do site); a boca mexe quando ele fala */
  const pessoa = (x, y, o) => { o = o || {};
    const cab = o.corCab || "#6b4423";
    return `<g transform="translate(${x},${y})"><rect x="-27" y="40" width="54" height="84" rx="22" fill="${o.roupa || "#2e4a7a"}"/>${o.avental ? `<path d="M-19 58h38v66h-38z" fill="${o.avental}"/><path d="M-19 58c6-8 32-8 38 0" fill="none" stroke="${o.avental}" stroke-width="4"/>` : ""}${o.cachecol ? `<path d="M-20 40h40v10h-40z" fill="${o.cachecol}"/><path d="M8 48v24h10V48z" fill="${o.cachecol}"/>` : ""}
      <circle cx="0" cy="18" r="24" fill="${o.pele || "#f3d2b3"}"/>${o.rabo ? `<path d="M18 8c16 8 14 34 4 44" fill="none" stroke="${cab}" stroke-width="9" stroke-linecap="round"/>` : ""}<path d="M-24 14c2-28 46-28 48 0-6-10-14-12-20-8-8-6-20-4-28 8z" fill="${cab}"/>
      ${o.touca ? `<path d="M-25 8c0-30 50-30 50 0z" fill="${o.touca}"/><circle cx="0" cy="-16" r="6" fill="#fff"/>` : ""}${o.chapeu ? `<path d="M-22 2c-4-26 8-34 22-30 14-4 26 4 22 30z" fill="#fff"/><path d="M-24 4h48" stroke="#ddd" stroke-width="4"/>` : ""}
      <g class="cvs-pisca"><circle cx="-8" cy="18" r="2.7" fill="#222"/><circle cx="8" cy="18" r="2.7" fill="#222"/></g><circle cx="-14" cy="26" r="3.5" fill="#e8907a" opacity=".45"/><circle cx="14" cy="26" r="3.5" fill="#e8907a" opacity=".45"/>
      <rect class="cv-boca" x="-6" y="30" width="12" height="2.6" rx="1.3" fill="#8a3b2e"/>${o.oculos ? `<g fill="none" stroke="#222" stroke-width="2"><circle cx="-8" cy="18" r="6"/><circle cx="8" cy="18" r="6"/><path d="M-2 18h4"/></g>` : ""}</g>`; };
  const xicara = (x, y, s, cor) => `<g transform="translate(${x},${y}) scale(${s || 1})"><path d="M0 0h40l-5 32h-30z" fill="${cor || "#f5efe6"}"/><path d="M40 8c13 0 13 18 0 18" fill="none" stroke="${cor || "#f5efe6"}" stroke-width="4"/><ellipse cx="20" cy="34" rx="28" ry="4" fill="${cor || "#f5efe6"}" opacity=".85"/></g>`;
  /* pretzel: três voltas de massa dourada */
  const brezel = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s || 1})" fill="none" stroke="#a5622a" stroke-width="7" stroke-linecap="round"><path d="M-18 14c-14-4-14-26 2-28 12-2 18 12 16 24M18 14c14-4 14-26-2-28-12-2-18 12-16 24"/><path d="M-14 16c10-10 18-10 28 0"/><g stroke="#f5efe6" stroke-width="1.6" stroke-dasharray="1 7"><path d="M-18 14c-14-4-14-26 2-28 12-2 18 12 16 24M18 14c14-4 14-26-2-28-12-2-18 12-16 24"/></g></g>`;
  /* pãozinho redondo com o corte em cima */
  const brotchen = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s || 1})"><ellipse cx="0" cy="0" rx="20" ry="13" fill="#c98b4a"/><path d="M-10 -4c6 4 14 4 20 0" stroke="#8e5726" stroke-width="3" fill="none"/></g>`;
  /* casa de enxaimel (vigas escuras sobre reboco claro) */
  const fachwerk = (x, w, h, base, cor, tel) => { const y = base - h;
    let vig = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${cor || "#f1e4c8"}"/>`;
    for (let k = 0; k <= w; k += w / 4) vig += `<path d="M${f1(x + k)} ${y}v${h}" stroke="#4a2c18" stroke-width="5"/>`;
    vig += `<path d="M${x} ${y + h / 2}h${w}M${x} ${y}h${w}" stroke="#4a2c18" stroke-width="5"/>`;
    for (let k = 0; k < w; k += w / 4) vig += `<path d="M${f1(x + k)} ${f1(y + h / 2)}l${f1(w / 4)} ${f1(-h / 2)}" stroke="#4a2c18" stroke-width="4"/>`;
    for (let k = 0; k < 2; k++) vig += `<rect class="cvs-luz" x="${f1(x + w * (0.12 + 0.5 * k))}" y="${f1(y + h * 0.6)}" width="${f1(w * 0.22)}" height="${f1(h * 0.28)}" fill="#ffd98a" opacity=".85"/>`;
    return vig + `<path d="M${x - 8} ${y}L${x + w / 2} ${y - h * 0.55}L${x + w + 8} ${y}z" fill="${tel || "#9b3b2a"}"/>`; };
  const placa = (x, y, t, fundo, cor, tam) => { const n = [...String(t || "")].length, k = tam || 20, w = n * k * 0.72 + 24;
    return `<g transform="translate(${x},${y})"><rect x="${f1(-w / 2)}" y="-${k}" width="${f1(w)}" height="${f1(k * 1.6)}" rx="4" fill="${fundo || "#1d3d6b"}" stroke="#0e1f38" stroke-width="2"/><text x="0" y="${f1(k * 0.36)}" text-anchor="middle" style="font:700 ${k}px var(--f-text);fill:${cor || "#ffffff"};letter-spacing:.06em">${esc(t)}</text></g>`; };
  const neve = (n, w, h, sem) => Array.from({ length: n }, (_, i) => `<circle cx="${f1(R(i, sem) * w)}" cy="${f1(R(i, sem + 1) * h)}" r="${f1(1.5 + R(i, sem + 2) * 2.5)}" fill="#fff" opacity="${(.5 + R(i, sem + 3) * .5).toFixed(2)}" style="animation-duration:${f1(5 + R(i, sem + 4) * 6)}s;animation-delay:-${f1(R(i, sem + 5) * 10)}s"/>`).join("");
  const folhas = (n, x0, w, sem) => Array.from({ length: n }, (_, i) => `<ellipse class="cvd-folha" cx="${f1(x0 + R(i, sem) * w)}" cy="${f1(R(i, sem + 1) * 30)}" rx="5" ry="3" fill="${["#e0892e", "#c9502b", "#e8b33c"][i % 3]}" style="animation-duration:${f1(7 + R(i, sem + 2) * 6)}s;animation-delay:-${f1(R(i, sem + 3) * 12)}s"/>`).join("");
  const arvore = (x, y, s, cores) => `<g transform="translate(${x},${y}) scale(${s || 1})"><path d="M0 0v-60" stroke="#5a3b2a" stroke-width="9"/><g class="cvs-copa">${Array.from({ length: 8 }, (_, i) => `<circle cx="${f1(-36 + R(i, 4) * 72)}" cy="${f1(-104 + R(i, 5) * 50)}" r="${f1(20 + R(i, 6) * 12)}" fill="${(cores || ["#d9792b", "#c4502a", "#e0a43a"])[i % 3]}"/>`).join("")}</g></g>`;
  const luzinhas = (x0, x1, y, sem) => { let s = `<path d="M${x0} ${y}Q${(x0 + x1) / 2} ${y + 26} ${x1} ${y}" stroke="#333" stroke-width="2" fill="none"/>`; for (let i = 0; i <= 10; i++) { const t = i / 10, xx = x0 + (x1 - x0) * t, yy = y + 26 * 4 * t * (1 - t) * 0.5 * 2 / 2; s += `<circle class="cvd-pisca" cx="${f1(xx)}" cy="${f1(yy + 2)}" r="4" fill="${["#ffd34d", "#ff6b6b", "#7ee08a"][i % 3]}" style="animation-delay:-${f1(R(i, sem) * 1.8)}s"/>`; } return s; };

  const C = {};
  /* ---------- padaria 1: rua de enxaimel, vitrine com pretzels ---------- */
  C.backerei1 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: padaria numa rua de casas de enxaimel"><defs><linearGradient id="b1c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc6ea"/><stop offset="1" stop-color="#d8eefa"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#b1c)"/>${fachwerk(20, 170, 140, 200)}${fachwerk(700, 180, 150, 200, "#f4dcc0", "#7a3a24")}
      <rect x="220" y="44" width="460" height="156" fill="#f3e9d6"/><rect x="220" y="36" width="460" height="22" fill="#9b3b2a"/>
      ${placa(450, 82, P.baeckerei, "#5a3420", "#ffe8b0", 24)}
      <rect x="250" y="112" width="160" height="80" rx="4" fill="#fdf6e6" stroke="#5a3420" stroke-width="5"/>${brezel(290, 140, .9)}${brezel(350, 152, .8)}${brotchen(300, 176)}${brotchen(350, 180, .9)}
      ${pessoa(610, 76, { roupa: "#f5f5f5", avental: "#c98b4a", chapeu: true })}
      <rect x="430" y="178" width="240" height="22" rx="4" fill="#7a4e2e"/>${brezel(470, 168, .6)}
      <rect x="0" y="200" width="900" height="60" fill="#9a958c"/>${Array.from({ length: 20 }, (_, i) => `<path d="M${i * 46} 200l-10 60" stroke="#7d786f" stroke-width="2"/>`).join("")}
      <g class="cvs-ave"><path class="cvs-asa" d="M0 40l10 6 10-6" stroke="#333" stroke-width="2" fill="none"/></g></svg>`; };
  /* ---------- padaria 2: balcão de manhã, sol pela janela, máquina de café ---------- */
  C.backerei2 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: balcão de padaria de manhã"><defs><linearGradient id="b2p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e3c0"/><stop offset="1" stop-color="#e8c993"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#b2p)"/>
      <rect x="40" y="30" width="200" height="130" fill="#bfe3f7"/><circle cx="190" cy="70" r="26" fill="#ffd84d"/><path d="M40 30h200v130H40z" fill="none" stroke="#7a5230" stroke-width="10"/><path d="M140 30v130M40 95h200" stroke="#7a5230" stroke-width="6"/>
      <path class="cvd-sol" d="M240 40L520 200H300L240 150z" fill="#fff6cf" opacity=".5"/>
      <g transform="translate(700,40)"><rect x="-90" y="0" width="180" height="20" rx="3" fill="#5a3420"/>${[0, 1, 2].map((k) => `<rect x="-86" y="${28 + k * 38}" width="172" height="6" fill="#5a3420"/>${[0, 1, 2, 3].map((j) => (k + j) % 2 ? brezel(-60 + j * 40, 16 + k * 38, .5) : brotchen(-60 + j * 40, 22 + k * 38, .7)).join("")}`).join("")}</g>
      ${placa(450, 46, P.kaffee, "#2f2016", "#ffd98a", 22)}
      ${pessoa(470, 72, { roupa: "#3a6b4a", avental: "#f5efe6", corCab: "#c4733b", rabo: true })}
      <rect x="0" y="190" width="900" height="70" fill="#7a4e2e"/><rect x="0" y="182" width="900" height="12" fill="#5a3420"/>
      <g transform="translate(300,118)"><rect x="0" y="0" width="70" height="64" rx="6" fill="#bfc6cc"/><rect x="10" y="10" width="50" height="14" rx="3" fill="#333"/><circle class="cvd-pisca" cx="20" cy="17" r="3" fill="#7ee08a"/><rect x="26" y="30" width="18" height="8" fill="#555"/></g>${xicara(318, 152, .6)}${vapor(330, 146)}${xicara(560, 156, .7)}${vapor(574, 148)}${brezel(640, 170, .6)}</svg>`; };
  /* ---------- padaria 3: barraca de mercado de inverno, neve e luzinhas ---------- */
  C.backerei3 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: barraca de mercado de inverno com neve"><defs><linearGradient id="b3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#152446"/><stop offset="1" stop-color="#3b4f7d"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#b3c)"/>${fachwerk(30, 150, 120, 205, "#d9cdb4", "#3c2a40")}${fachwerk(720, 150, 130, 205, "#e1d3b8", "#3c2a40")}
      <path d="M260 70L450 20L640 70z" fill="#a33b2a"/><path d="M260 70h380v14H260z" fill="#f5efe6"/>${luzinhas(270, 630, 86, 2)}
      <rect x="270" y="84" width="360" height="110" fill="#5a3420"/>${placa(450, 50, P.baeckerei, "#f5efe6", "#7a2a1a", 20)}
      ${pessoa(450, 92, { roupa: "#2d5a3d", touca: "#c0392b", cachecol: "#e3c06a" })}
      <rect x="270" y="176" width="360" height="24" fill="#7a4e2e"/>${brezel(320, 166, .7)}${brezel(380, 168, .6)}${brezel(520, 166, .7)}${xicara(570, 160, .55, "#c0392b")}${vapor(582, 152)}
      <rect x="0" y="200" width="900" height="60" fill="#e9eef6"/><g class="cvs-neve" transform="translate(0,0)">${neve(46, 900, 200, 5)}</g></svg>`; };

  /* ---------- estação 1: rua de enxaimel com a placa da estação ---------- */
  C.bahnhof1 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: rua com a placa da estação"><defs><linearGradient id="h1c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9dd0f0"/><stop offset="1" stop-color="#e4f3fb"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#h1c)"/>${fachwerk(20, 150, 130, 196)}${fachwerk(190, 130, 110, 196, "#f4dcc0")}${fachwerk(600, 140, 120, 196, "#efe2c4", "#6f3424")}${fachwerk(760, 130, 140, 196)}
      <g transform="translate(470,90)"><path d="M0 0v110" stroke="#555" stroke-width="7"/><g transform="translate(0,6)"><path d="M-6 -16h120l18 16-18 16H-6z" fill="#f5f5f5" stroke="#333" stroke-width="2"/><text x="52" y="6" text-anchor="middle" style="font:700 16px var(--f-text);fill:#1d3d6b">${esc(P.bahnhof)}</text></g></g>
      ${pessoa(380, 76, { roupa: "#7a3a5a", corCab: "#2a1d14" })}
      <rect x="0" y="196" width="900" height="64" fill="#8f8a82"/><path d="M0 228h900" stroke="#f5f5f5" stroke-width="4" stroke-dasharray="30 24"/>
      <g class="cvs-ave"><path class="cvs-asa" d="M0 34l10 6 10-6" stroke="#333" stroke-width="2" fill="none"/></g></svg>`; };
  /* ---------- estação 2: fachada da estação à noite com o relógio ---------- */
  C.bahnhof2 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: fachada da estação à noite"><defs><linearGradient id="h2c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1a33"/><stop offset="1" stop-color="#2c3a5e"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#h2c)"/>${Array.from({ length: 30 }, (_, i) => `<circle class="cvd-pisca" cx="${f1(R(i, 1) * 900)}" cy="${f1(R(i, 2) * 70)}" r="1.4" fill="#fff" style="animation-delay:-${f1(R(i, 3) * 2)}s"/>`).join("")}
      <path d="M200 200V70h500v130z" fill="#8a5a44"/><path d="M180 70h540L450 18z" fill="#5a3a2e"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M${250 + k * 100} 200v-70a40 40 0 0 1 60 0v70z" fill="#ffd98a" class="cvs-luz" opacity=".85"/>`).join("")}
      <g transform="translate(450,52)"><circle r="26" fill="#f5f5f5" stroke="#333" stroke-width="4"/><path d="M0 0v-16" stroke="#333" stroke-width="4" stroke-linecap="round"/><path class="cvd-ponteiro" d="M0 0h18" stroke="#c0392b" stroke-width="2.5" stroke-linecap="round" style="transform-origin:0 0"/></g>
      ${placa(450, 116, P.bahnhof, "#1d3d6b", "#ffffff", 22)}
      ${pessoa(130, 76, { roupa: "#2e4a7a", corCab: "#d9b36a", cachecol: "#c0392b" })}
      <rect x="0" y="200" width="900" height="60" fill="#3a3a44"/><circle class="cvs-luz" cx="70" cy="120" r="34" fill="#ffd98a" opacity=".25"/><path d="M70 120v80" stroke="#222" stroke-width="5"/><circle cx="70" cy="120" r="9" fill="#ffd98a"/></svg>`; };
  /* ---------- estação 3: plataforma com o trem passando ---------- */
  C.bahnhof3 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: plataforma com o trem passando"><defs><linearGradient id="h3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b7c9d6"/><stop offset="1" stop-color="#e2ebf1"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#h3c)"/><path d="M0 40h900" stroke="#6b7480" stroke-width="10"/>${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${60 + k * 160} 40v110" stroke="#6b7480" stroke-width="8"/>`).join("")}
      <g class="cvs-trem"><rect x="0" y="80" width="640" height="80" rx="18" fill="#e8e8e8"/><rect x="0" y="134" width="640" height="10" fill="#c0392b"/>${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${30 + k * 86}" y="92" width="60" height="30" rx="5" fill="#2b3d55"/>`).join("")}</g>
      <rect x="0" y="160" width="900" height="100" fill="#9b9b9b"/><path d="M0 164h900" stroke="#f2c94c" stroke-width="5" stroke-dasharray="20 10"/>
      <g transform="translate(620,46)"><path d="M0 0v30" stroke="#333" stroke-width="3"/><rect x="-70" y="30" width="140" height="40" rx="4" fill="#1d3d6b"/><text x="0" y="57" text-anchor="middle" style="font:700 17px var(--f-text);fill:#fff;letter-spacing:.06em">${esc(P.gleis)}</text></g>
      ${pessoa(300, 110, { roupa: "#4a3a6b", corCab: "#3a2414", oculos: true })}</svg>`; };

  /* ---------- escola 1: prédio da escola no outono ---------- */
  C.schule1 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: prédio da escola no outono"><defs><linearGradient id="s1c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3c98b"/><stop offset="1" stop-color="#fbe7c6"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#s1c)"/>
      <rect x="270" y="50" width="400" height="150" fill="#c9a27a"/><path d="M260 50h420v12H260z" fill="#7a4e2e"/>${[0, 1].map((r) => [0, 1, 2, 3, 4, 5].map((k) => `<rect x="${290 + k * 64}" y="${80 + r * 56}" width="40" height="34" fill="#dfeffa" stroke="#7a4e2e" stroke-width="3"/>`).join("")).join("")}
      ${placa(470, 34, P.schule, "#2d5a3d", "#ffffff", 20)}<rect x="450" y="160" width="40" height="40" fill="#5a3420"/>
      ${arvore(110, 200, 1.1)}${arvore(780, 200, 1.2, ["#e0a43a", "#d9792b", "#b8452a"])}${folhas(20, 20, 860, 3)}
      ${pessoa(200, 76, { roupa: "#c0392b", corCab: "#e0b25a" })}
      <rect x="0" y="200" width="900" height="60" fill="#8cae5e"/><path d="M0 200h900" stroke="#6d8f46" stroke-width="4"/></svg>`; };
  /* ---------- escola 2: sala de aula com a lousa ---------- */
  C.schule2 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: sala de aula com a lousa"><rect width="900" height="260" fill="#e8dfcf"/>
      <rect x="160" y="30" width="460" height="130" rx="4" fill="#24453a" stroke="#7a4e2e" stroke-width="8"/>
      <g stroke="#f5f5f5" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"><path d="M200 120q40-70 80 0t80 0"/><path d="M190 140h200M200 60v90"/><circle cx="480" cy="90" r="34"/><path d="M480 90l30-16M446 90h68"/><path d="M560 60l20 40-40 0z"/></g>
      ${placa(760, 52, P.schule, "#2d5a3d", "#ffffff", 18)}<rect x="680" y="80" width="160" height="100" fill="#bfe3f7" stroke="#7a4e2e" stroke-width="6"/>${arvore(760, 186, .55, ["#7fb55a", "#5d9a45", "#a3c96b"])}
      ${pessoa(110, 74, { roupa: "#3a5a8a", corCab: "#2a1d14", oculos: true })}
      <rect x="0" y="196" width="900" height="64" fill="#b08a60"/>${[0, 1, 2].map((k) => `<rect x="${260 + k * 180}" y="176" width="140" height="14" rx="3" fill="#7a4e2e"/><rect x="${270 + k * 180}" y="190" width="8" height="40" fill="#5a3420"/><rect x="${382 + k * 180}" y="190" width="8" height="40" fill="#5a3420"/>`).join("")}
      <rect x="300" y="166" width="40" height="10" fill="#f5efe6"/><rect x="500" y="164" width="34" height="12" fill="#c0392b"/></svg>`; };
  /* ---------- escola 3: pátio com o campinho de futebol ---------- */
  C.schule3 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: pátio da escola com campinho de futebol"><defs><linearGradient id="s3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc1ea"/><stop offset="1" stop-color="#cbe7f6"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#s3c)"/><rect x="560" y="40" width="320" height="130" fill="#c9a27a"/>${[0, 1, 2, 3].map((k) => `<rect x="${580 + k * 74}" y="70" width="44" height="34" fill="#dfeffa" stroke="#7a4e2e" stroke-width="3"/>`).join("")}${placa(720, 140, P.schule, "#2d5a3d", "#ffffff", 18)}
      <rect x="0" y="150" width="900" height="110" fill="#6fae4f"/><path d="M40 160h480v90H40z" fill="none" stroke="#fff" stroke-width="3"/><path d="M280 160v90" stroke="#fff" stroke-width="3"/><circle cx="280" cy="205" r="22" fill="none" stroke="#fff" stroke-width="3"/>
      <g stroke="#fff" stroke-width="5" fill="none"><path d="M40 176h-24v58h24"/></g><circle class="cvd-bola" cx="220" cy="226" r="10" fill="#fff" stroke="#222" stroke-width="2"/>
      ${arvore(500, 156, .8, ["#7fb55a", "#5d9a45", "#a3c96b"])}${pessoa(400, 64, { roupa: "#e07a2e", corCab: "#3a2414" })}
      <g class="cvs-ave"><path class="cvs-asa" d="M0 30l10 6 10-6" stroke="#333" stroke-width="2" fill="none"/></g></svg>`; };

  C.VARIANTES = { backerei: ["backerei1", "backerei2", "backerei3"], bahnhof: ["bahnhof1", "bahnhof2", "bahnhof3"], schule: ["schule1", "schule2", "schule3"] };
  window.SIM = window.SIM || {};
  SIM.deConvCenas = C;
})();
