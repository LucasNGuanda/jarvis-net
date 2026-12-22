/* Cenários desenhados da aba Conversação do japonês (desenho do site, SVG + CSS; nada copiado de jogo, filme ou livro).
   SIM.jaConvCenas.<nome>(placas) devolve o <svg>. Os letreiros em japonês vêm de SIM.JAC.placas (gerado por
   tools/japones/gera-conversa.py, cada letreiro conferido nas fontes): este arquivo não traz palavra japonesa nenhuma.
   Três versões por conversa, sorteadas a cada vez (como no russo):
     café: kissa1 (café antigo de madeira, cortina na porta e cerejeira na janela), kissa2 (café moderno à noite, neon e
           chuva), kissa3 (barraca de festa de verão, lanternas de papel e fogos);
     estação: eki1 (plataforma com o trem passando), eki2 (rua com portal de templo e folhas de outono), eki3 (frente da
           estação à noite, com neve e máquina de bebidas);
     escola: gakko1 (prédio da escola com cerejeiras), gakko2 (sala de aula), gakko3 (terraço da escola no fim da tarde).
   Usa as classes de animação do arquivo do russo (cvs-*), que é carregado junto, e acrescenta as suas (cvj-*).
   Com "reduzir movimento", nada se mexe. */
(function () {
  "use strict";
  const CSS = `
  .cvj-petala{animation:cvjPetala linear infinite;transform-box:fill-box;transform-origin:center}@keyframes cvjPetala{from{transform:translate(0,-30px) rotate(0)}to{transform:translate(-60px,240px) rotate(360deg)}}
  .cvj-folha{animation:cvjFolha linear infinite;transform-box:fill-box;transform-origin:center}@keyframes cvjFolha{from{transform:translate(0,-30px) rotate(0)}to{transform:translate(50px,240px) rotate(-300deg)}}
  .cvj-fogo{animation:cvjFogo 3.6s ease-out infinite;transform-box:fill-box;transform-origin:center}@keyframes cvjFogo{0%{transform:scale(.1);opacity:0}15%{opacity:1}70%{transform:scale(1);opacity:.85}100%{transform:scale(1.15);opacity:0}}
  .cvj-nuvem{animation:cvjNuvem 40s linear infinite}@keyframes cvjNuvem{from{transform:translateX(-200px)}to{transform:translateX(1000px)}}
  .cvj-brilho{animation:cvjBrilho 2.8s ease-in-out infinite}@keyframes cvjBrilho{50%{opacity:.45}}
  @media (prefers-reduced-motion:reduce){.cvj-petala,.cvj-folha,.cvj-fogo,.cvj-nuvem,.cvj-brilho{animation:none}}`;
  if (!document.getElementById("cvj-css")) { const s = document.createElement("style"); s.id = "cvj-css"; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }

  /* números "aleatórios" fixos (mesmo desenho sempre) */
  const R = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (x) => x.toFixed(1);
  const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const vapor = (x, y) => `<g class="cvs-vapor" transform="translate(${x},${y})" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-8 0c-6-10 6-14 0-24"/><path d="M2 0c-6-10 6-14 0-24"/><path d="M12 2c-6-10 6-14 0-22"/></g>`;
  /* personagem (desenho simples do site); a boca mexe quando ele fala */
  const pessoa = (x, y, o) => { o = o || {};
    const cab = o.corCab || "#1d1a1f";
    return `<g transform="translate(${x},${y})"><rect x="-27" y="40" width="54" height="84" rx="22" fill="${o.roupa || "#2e4a7a"}"/>${o.avental ? `<path d="M-19 58h38v66h-38z" fill="${o.avental}"/><path d="M-19 58c6-8 32-8 38 0" fill="none" stroke="${o.avental}" stroke-width="4"/>` : ""}${o.extra || ""}
      <circle cx="0" cy="18" r="24" fill="${o.pele || "#f3d2b3"}"/>${o.rabo ? `<path d="M18 8c16 8 14 34 4 44" fill="none" stroke="${cab}" stroke-width="9" stroke-linecap="round"/>` : ""}<path d="M-24 14c2-28 46-28 48 0-6-10-14-12-20-8-8-6-20-4-28 8z" fill="${cab}"/>
      <g class="cvs-pisca"><circle cx="-8" cy="18" r="2.7" fill="#222"/><circle cx="8" cy="18" r="2.7" fill="#222"/></g><circle cx="-14" cy="26" r="3.5" fill="#e8907a" opacity=".45"/><circle cx="14" cy="26" r="3.5" fill="#e8907a" opacity=".45"/>
      <rect class="cv-boca" x="-6" y="30" width="12" height="2.6" rx="1.3" fill="#8a3b2e"/>${o.faixa ? `<path d="M-24 4h48" stroke="${o.faixa}" stroke-width="6"/>` : ""}</g>`; };
  const xicara = (x, y, s, cor) => `<g transform="translate(${x},${y}) scale(${s || 1})"><path d="M0 0h40l-5 32h-30z" fill="${cor || "#f5efe6"}"/><path d="M40 8c13 0 13 18 0 18" fill="none" stroke="${cor || "#f5efe6"}" stroke-width="4"/><ellipse cx="20" cy="34" rx="28" ry="4" fill="${cor || "#f5efe6"}" opacity=".85"/></g>`;
  const chawan = (x, y, cor) => `<g transform="translate(${x},${y})"><path d="M-18 0h36c0 16-8 22-18 22S-18 16-18 0z" fill="${cor || "#3f6b5a"}"/><ellipse cx="0" cy="0" rx="18" ry="4" fill="#7fae6a"/></g>`;
  /* pétalas de cerejeira caindo dentro de uma caixa */
  const petalas = (n, x0, w, sem, cor) => Array.from({ length: n }, (_, i) => `<ellipse class="cvj-petala" cx="${f1(x0 + R(i, sem) * w)}" cy="${f1(R(i, sem + 1) * 30)}" rx="${f1(3 + R(i, sem + 2) * 2.5)}" ry="2.2" fill="${cor || "#f7c3d4"}" opacity="${(.6 + R(i, sem + 3) * .4).toFixed(2)}" style="animation-duration:${f1(6 + R(i, sem + 4) * 6)}s;animation-delay:-${f1(R(i, sem + 5) * 12)}s"/>`).join("");
  /* copa de cerejeira: bolas rosadas */
  const cerejeira = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s || 1})"><path d="M0 0v-70M0 -40l-26 -22M0 -52l22 -20" stroke="#5a3b2a" stroke-width="8" stroke-linecap="round" fill="none"/><g class="cvs-copa">${Array.from({ length: 11 }, (_, i) => `<circle cx="${f1(-46 + R(i, 7) * 92)}" cy="${f1(-118 + R(i, 8) * 56)}" r="${f1(20 + R(i, 9) * 14)}" fill="${["#f6b8cc", "#f9cddc", "#f2a5bd"][i % 3]}"/>`).join("")}</g></g>`;
  /* lanterna de papel */
  const lanterna = (x, y, cor, t) => `<g transform="translate(${x},${y})"><path d="M0 -18v8" stroke="#333" stroke-width="2"/><g class="cvs-balanca"><rect x="-13" y="-10" width="26" height="4" rx="1" fill="#2a2a2a"/><ellipse cx="0" cy="12" rx="17" ry="20" fill="${cor || "#e5533d"}"/>${[-10, -3, 4, 11].map((k) => `<path d="M-16 ${12 + k}h32" stroke="#000" stroke-opacity=".18" stroke-width="1.5"/>`).join("")}<rect x="-13" y="30" width="26" height="4" rx="1" fill="#2a2a2a"/><ellipse class="cvs-luz" cx="0" cy="12" rx="30" ry="32" fill="${cor || "#e5533d"}" opacity=".2"/>${t ? `<text x="0" y="17" text-anchor="middle" style="font:700 14px var(--f-text);fill:#2a1010">${esc(t)}</text>` : ""}</g></g>`;
  const placaV = (x, y, t, cor, fundo, passo) => { const ch = [...String(t || "")], k = passo || 30, h = 14 + ch.length * k;
    return `<g transform="translate(${x},${y})"><rect x="-20" y="0" width="40" height="${h}" rx="3" fill="${fundo || "#f5efe6"}" stroke="#3a2414" stroke-width="3"/>${ch.map((c, i) => `<text x="0" y="${Math.round(k * 0.8) + 4 + i * k}" text-anchor="middle" style="font:700 ${Math.round(k * 0.8)}px var(--f-text);fill:${cor || "#2a1a10"}">${esc(c)}</text>`).join("")}</g>`; };

  const C = {};
  /* ---------- café 1: café antigo, madeira, cortina na porta e cerejeira na janela ---------- */
  C.kissa1 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: café antigo de madeira"><defs><linearGradient id="k1p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4429"/><stop offset="1" stop-color="#4a2f1c"/></linearGradient><clipPath id="k1j"><rect x="40" y="30" width="250" height="140"/></clipPath></defs>
      <rect width="900" height="260" fill="url(#k1p)"/>${Array.from({ length: 18 }, (_, i) => `<path d="M${i * 50} 0v200" stroke="#3e2716" stroke-width="2" opacity=".5"/>`).join("")}
      <rect x="40" y="30" width="250" height="140" fill="#cfe7f5"/><g clip-path="url(#k1j)">${cerejeira(170, 210, 1.1)}${petalas(22, 40, 250, 3)}</g>
      <rect x="40" y="30" width="250" height="140" fill="none" stroke="#2e1c10" stroke-width="10"/><path d="M165 30v140M40 100h250" stroke="#2e1c10" stroke-width="6"/>
      <g transform="translate(720,20)"><rect x="-70" y="0" width="140" height="180" fill="#2a1a10"/><rect x="-74" y="0" width="148" height="12" fill="#1a0f08"/>
        <g class="cvs-balanca">${[-52, -17, 18, 53].map((k) => `<rect x="${k - 16}" y="12" width="32" height="74" fill="#23395b"/>`).join("")}</g>
        <text x="0" y="60" text-anchor="middle" style="font:700 26px var(--f-text);fill:#f5efe6">${esc(P.kissa)}</text></g>
      ${lanterna(470, 32, "#f2e6c8")}${lanterna(600, 32, "#f2e6c8")}
      ${pessoa(520, 74, { roupa: "#ffffff", avental: "#2a2a2a", corCab: "#1d1a1f" })}
      <rect x="0" y="196" width="900" height="64" fill="#3a2414"/><rect x="330" y="176" width="330" height="22" rx="4" fill="#7a4e2e"/>
      <g transform="translate(360,128)"><path d="M14 0h18v18H14z" fill="#d9e6ee" opacity=".8"/><path d="M10 18h26l-6 30H16z" fill="#c9dbe6" opacity=".85"/><rect x="6" y="46" width="34" height="4" fill="#555"/></g>
      ${xicara(430, 144, .8)}${vapor(446, 136)}${chawan(612, 170)}</svg>`; };
  /* ---------- café 2: café moderno à noite, neon, chuva e prédios com janelas acesas ---------- */
  C.kissa2 = (P) => { P = P || {};
    const predios = [[0, 70, 90], [95, 40, 70], [170, 90, 110], [290, 55, 80]].map(([x, y, w], i) => `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}" fill="#1a1530"/>${Array.from({ length: 12 }, (_, k) => `<rect x="${x + 8 + (k % 3) * (w / 3 - 2)}" y="${y + 10 + Math.floor(k / 3) * 26}" width="${w / 3 - 10}" height="14" fill="${R(i, k) > .45 ? "#ffd56b" : "#2a2448"}" opacity=".85"/>`).join("")}`).join("");
    const chuva = Array.from({ length: 60 }, (_, i) => `<path d="M${f1(R(i, 1) * 400)} ${f1(R(i, 2) * 40)}l-6 18" stroke="#9fc4ff" stroke-width="1.6" opacity=".6" style="animation-duration:${f1(.7 + R(i, 3) * .6)}s;animation-delay:-${f1(R(i, 4))}s"/>`).join("");
    return `<svg viewBox="0 0 900 260" aria-label="cenário: café moderno à noite"><defs><clipPath id="k2j"><rect x="20" y="20" width="400" height="170"/></clipPath><radialGradient id="k2n" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff4fa0" stop-opacity=".55"/><stop offset="1" stop-color="#ff4fa0" stop-opacity="0"/></radialGradient></defs>
      <rect width="900" height="260" fill="#241634"/><rect x="20" y="20" width="400" height="170" fill="#0e0b1d"/><g clip-path="url(#k2j)">${predios}<g class="cvs-chuva">${chuva}</g></g>
      <rect x="20" y="20" width="400" height="170" fill="none" stroke="#3b2a55" stroke-width="8"/>
      <g class="cvs-neon"><ellipse cx="640" cy="58" rx="170" ry="60" fill="url(#k2n)"/><text x="640" y="72" text-anchor="middle" style="font:700 44px var(--f-text);fill:#ffd1e6;stroke:#ff4fa0;stroke-width:2">${esc(P.cafe)}</text></g>
      ${pessoa(640, 90, { roupa: "#1f1f2e", avental: "#ff4fa0", corCab: "#3b2a55", rabo: true })}
      <rect x="0" y="200" width="900" height="60" fill="#120c1f"/><rect x="460" y="182" width="360" height="20" rx="4" fill="#b8407f"/><rect x="460" y="182" width="360" height="5" fill="#ff7cbc"/>
      ${xicara(520, 150, .8, "#ffffff")}${vapor(536, 142)}<g transform="translate(740,140)"><rect x="0" y="0" width="22" height="42" rx="4" fill="#e5e5f0"/><rect x="0" y="12" width="22" height="14" fill="#6fc3b2"/></g></svg>`; };
  /* ---------- café 3: barraca de festa de verão, lanternas de papel e fogos de artifício ---------- */
  C.kissa3 = (P) => { P = P || {};
    const fogo = (x, y, cor, d) => `<g class="cvj-fogo" style="animation-delay:-${d}s" transform="translate(${x},${y})">${Array.from({ length: 14 }, (_, k) => { const a = k / 14 * Math.PI * 2; return `<path d="M${f1(Math.cos(a) * 10)} ${f1(Math.sin(a) * 10)}L${f1(Math.cos(a) * 34)} ${f1(Math.sin(a) * 34)}" stroke="${cor}" stroke-width="3" stroke-linecap="round"/>`; }).join("")}</g>`;
    const estrelas = Array.from({ length: 30 }, (_, i) => `<circle cx="${f1(R(i, 11) * 900)}" cy="${f1(R(i, 12) * 90)}" r="${f1(.8 + R(i, 13))}" fill="#fff" opacity=".7"/>`).join("");
    return `<svg viewBox="0 0 900 260" aria-label="cenário: barraca de festa de verão"><rect width="900" height="260" fill="#16213e"/>${estrelas}${fogo(120, 60, "#ffd56b", 0)}${fogo(800, 50, "#ff6f91", 1.2)}${fogo(300, 40, "#7fd3ff", 2.4)}
      <g transform="translate(450,0)"><rect x="-260" y="60" width="520" height="22" fill="#c0392b"/>${Array.from({ length: 10 }, (_, k) => `<path d="M${-260 + k * 52} 82h52l-26 26z" fill="${k % 2 ? "#f5efe6" : "#c0392b"}"/>`).join("")}
        <path d="M-250 82v120M250 82v120" stroke="#5a3b2a" stroke-width="10"/>
        ${placaV(-200, 88, P.kissa, "#c0392b", null, 26)}</g>
      ${lanterna(120, 110, "#e5533d")}${lanterna(780, 110, "#e5533d")}${[-180, -90, 0, 90, 180].map((k, i) => lanterna(450 + k, 22, i % 2 ? "#f2c14e" : "#e5533d")).join("")}
      ${pessoa(470, 92, { roupa: "#2e5aa8", faixa: "#f5efe6", corCab: "#1d1a1f", extra: `<path d="M-27 60h54" stroke="#f5efe6" stroke-width="5"/>` })}
      <rect x="0" y="200" width="900" height="60" fill="#3a2a20"/><rect x="230" y="180" width="440" height="22" rx="3" fill="#8a5a32"/>
      ${chawan(560, 168, "#c0392b")}${xicara(380, 146, .8)}${vapor(396, 138)}</svg>`; };

  /* ---------- estação 1: plataforma, trem passando, placa da estação e relógio ---------- */
  C.eki1 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: plataforma da estação"><rect width="900" height="260" fill="#bfe0f2"/><g class="cvj-nuvem"><ellipse cx="100" cy="40" rx="60" ry="16" fill="#fff" opacity=".9"/><ellipse cx="420" cy="26" rx="44" ry="12" fill="#fff" opacity=".8"/></g>
      <path d="M0 120h900" stroke="#6d7b85" stroke-width="4"/><rect x="0" y="122" width="900" height="40" fill="#8a949b"/>
      <g class="cvs-trem"><rect x="0" y="70" width="640" height="70" rx="16" fill="#e8eef2"/><rect x="0" y="118" width="640" height="10" fill="#2e8b57"/>${Array.from({ length: 9 }, (_, k) => `<rect x="${20 + k * 68}" y="82" width="50" height="26" rx="4" fill="#5b7a99"/>`).join("")}<path d="M640 70q30 0 40 50v20h-40z" fill="#e8eef2"/></g>
      <rect x="0" y="160" width="900" height="100" fill="#c9c2b4"/><path d="M0 162h900" stroke="#f2c14e" stroke-width="8" stroke-dasharray="20 10"/>
      <g transform="translate(150,30)"><path d="M0 0v130M200 0v130" stroke="#555" stroke-width="6"/><rect x="-10" y="20" width="220" height="56" rx="6" fill="#fff" stroke="#2e8b57" stroke-width="5"/><text x="100" y="62" text-anchor="middle" style="font:700 34px var(--f-text);fill:#1b2a33">${esc(P.eki)}</text></g>
      <g transform="translate(560,40)"><path d="M0 -40v14" stroke="#555" stroke-width="4"/><circle r="24" fill="#fff" stroke="#333" stroke-width="4"/><path d="M0 0V-15M0 0l11 5" stroke="#333" stroke-width="3" stroke-linecap="round"/></g>
      ${pessoa(700, 116, { roupa: "#5a6b7a", corCab: "#1d1a1f", extra: `<rect x="22" y="70" width="26" height="34" rx="4" fill="#3a2414"/>` })}</svg>`; };
  /* ---------- estação 2: rua com portal de templo, folhas de outono e a entrada da estação ---------- */
  C.eki2 = (P) => { P = P || {};
    const folhas = Array.from({ length: 22 }, (_, i) => `<path class="cvj-folha" d="M${f1(R(i, 21) * 900)} ${f1(R(i, 22) * 30)}l5 -6 5 6 -5 6z" fill="${["#e5533d", "#f2a03d", "#c0392b"][i % 3]}" style="animation-duration:${f1(7 + R(i, 23) * 6)}s;animation-delay:-${f1(R(i, 24) * 12)}s"/>`).join("");
    const bordo = (x) => `<g transform="translate(${x},200)"><path d="M0 0v-60" stroke="#5a3b2a" stroke-width="8"/><g class="cvs-copa">${Array.from({ length: 8 }, (_, i) => `<circle cx="${f1(-40 + R(i + x, 31) * 80)}" cy="${f1(-110 + R(i + x, 32) * 50)}" r="${f1(18 + R(i + x, 33) * 12)}" fill="${["#e5533d", "#f2a03d", "#d35400"][i % 3]}"/>`).join("")}</g></g>`;
    return `<svg viewBox="0 0 900 260" aria-label="cenário: rua com portal de templo no outono"><rect width="900" height="260" fill="#f6dcb8"/><circle cx="780" cy="50" r="26" fill="#fff1c9"/>
      <g transform="translate(180,40)"><rect x="-130" y="0" width="260" height="16" rx="6" fill="#c0392b"/><rect x="-110" y="30" width="220" height="12" fill="#c0392b"/><rect x="-90" y="10" width="20" height="150" fill="#c0392b"/><rect x="70" y="10" width="20" height="150" fill="#c0392b"/><rect x="-140" y="-8" width="280" height="10" rx="4" fill="#2a2a2a"/></g>
      ${bordo(360)}${bordo(860)}
      <g transform="translate(560,70)"><rect x="0" y="0" width="200" height="130" fill="#d9d4cc"/><rect x="40" y="40" width="120" height="90" fill="#3a3a44"/><path d="M40 40l60-30 60 30" fill="none" stroke="#555" stroke-width="6"/><rect x="20" y="-34" width="160" height="40" rx="6" fill="#1b4f72"/><text x="100" y="-6" text-anchor="middle" style="font:700 26px var(--f-text);fill:#fff">${esc(P.eki)}</text></g>
      ${pessoa(470, 96, { roupa: "#8e5a3c", corCab: "#1d1a1f", rabo: true })}
      <rect x="0" y="200" width="900" height="60" fill="#9a9086"/><path d="M0 230h900" stroke="#fff" stroke-width="3" stroke-dasharray="40 30" opacity=".6"/>${folhas}</svg>`; };
  /* ---------- estação 3: frente da estação à noite, neve, máquina de bebidas acesa ---------- */
  C.eki3 = (P) => { P = P || {};
    const neve = Array.from({ length: 70 }, (_, i) => `<circle cx="${f1(R(i, 41) * 900)}" cy="${f1(R(i, 42) * 40)}" r="${f1(1.2 + R(i, 43) * 2.2)}" fill="#fff" opacity="${(.5 + R(i, 44) * .5).toFixed(2)}" style="animation-duration:${f1(5 + R(i, 45) * 6)}s;animation-delay:-${f1(R(i, 46) * 10)}s"/>`).join("");
    return `<svg viewBox="0 0 900 260" aria-label="cenário: frente da estação à noite com neve"><rect width="900" height="260" fill="#1b2440"/>
      <g transform="translate(80,40)"><rect x="0" y="0" width="420" height="160" fill="#3a4060"/><rect x="0" y="0" width="420" height="20" fill="#272c45"/>${Array.from({ length: 4 }, (_, k) => `<rect x="${30 + k * 100}" y="60" width="70" height="100" fill="#ffd98a" opacity=".85"/>`).join("")}<rect x="110" y="-38" width="200" height="44" rx="6" fill="#f5efe6"/><text x="210" y="-6" text-anchor="middle" style="font:700 30px var(--f-text);fill:#1b2440">${esc(P.eki)}</text></g>
      <g transform="translate(560,90)"><rect x="0" y="0" width="70" height="110" rx="6" fill="#d8e6f2"/><rect class="cvj-brilho" x="6" y="8" width="58" height="56" fill="#ffffff"/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect x="${12 + c * 17}" y="${14 + r * 17}" width="11" height="13" rx="2" fill="${["#e5533d", "#2e8b57", "#f2a03d", "#3d5a80"][(r + c) % 4]}"/>`).join("")).join("")}<rect x="14" y="80" width="42" height="12" rx="3" fill="#333"/></g>
      ${pessoa(720, 96, { roupa: "#7a2e2e", corCab: "#1d1a1f", extra: `<path d="M-26 50h52" stroke="#f5efe6" stroke-width="10"/>` })}
      <rect x="0" y="200" width="900" height="60" fill="#e9eef5"/><g class="cvs-neve">${neve}</g></svg>`; };

  /* ---------- escola 1: prédio da escola com relógio, cerejeiras e a placa no portão ---------- */
  C.gakko1 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: escola com cerejeiras"><rect width="900" height="260" fill="#cde8f6"/><g class="cvj-nuvem"><ellipse cx="200" cy="34" rx="56" ry="14" fill="#fff"/><ellipse cx="620" cy="24" rx="40" ry="11" fill="#fff" opacity=".85"/></g>
      <g transform="translate(250,40)"><rect x="0" y="20" width="420" height="140" fill="#f2efe6"/><rect x="170" y="0" width="80" height="40" fill="#f2efe6"/><circle cx="210" cy="22" r="14" fill="#fff" stroke="#555" stroke-width="3"/><path d="M210 22v-9M210 22l7 3" stroke="#333" stroke-width="2"/>${[0, 1, 2].map((r) => Array.from({ length: 8 }, (_, c) => `<rect x="${18 + c * 50}" y="${40 + r * 38}" width="34" height="24" fill="#8fc4e3"/>`).join("")).join("")}</g>
      ${cerejeira(130, 200, 1.2)}${cerejeira(780, 200, 1.1)}
      <g transform="translate(80,110)"><rect x="0" y="0" width="16" height="90" fill="#8a8a8a"/></g>${placaV(108, 96, P.gakko, "#1b2a33")}
      ${pessoa(560, 96, { roupa: "#1f2f4a", corCab: "#1d1a1f", extra: `<path d="M-14 44l14 14 14-14" fill="#c0392b"/>` })}
      <rect x="0" y="200" width="900" height="60" fill="#c2b49a"/>${petalas(30, 0, 900, 51)}</svg>`; };
  /* ---------- escola 2: sala de aula, quadro (só símbolos), janelas com cerejeira ---------- */
  C.gakko2 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: sala de aula"><defs><clipPath id="g2j"><rect x="560" y="30" width="300" height="130"/></clipPath></defs><rect width="900" height="260" fill="#ece3cf"/>
      <rect x="50" y="36" width="400" height="140" rx="6" fill="#2f5a46" stroke="#8a5a32" stroke-width="10"/>
      <g fill="none" stroke="#f2f2e6" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M80 90q30-50 60 0t60 0"/><circle cx="330" cy="86" r="26"/><path d="M304 86h52M330 60v52"/><path d="M90 140h80M240 146l30-30 30 30z"/><path d="M330 150h90"/></g>
      <rect x="560" y="30" width="300" height="130" fill="#cfe7f5"/><g clip-path="url(#g2j)">${cerejeira(640, 200, .9)}${cerejeira(800, 210, .8)}${petalas(18, 560, 300, 61)}</g>
      <rect x="560" y="30" width="300" height="130" fill="none" stroke="#fff" stroke-width="8"/><path d="M710 30v130M560 95h300" stroke="#fff" stroke-width="6"/>
      ${pessoa(500, 96, { roupa: "#1f2f4a", corCab: "#1d1a1f", rabo: true, extra: `<path d="M-14 44l14 14 14-14" fill="#3d5a80"/>` })}
      <rect x="0" y="200" width="900" height="60" fill="#b8925f"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 100} 200v60" stroke="#9a764a" stroke-width="2"/>`).join("")}
      <g transform="translate(600,176)"><rect x="0" y="0" width="160" height="14" rx="3" fill="#d1a86a"/><path d="M14 14v40M146 14v40" stroke="#6b4f33" stroke-width="6"/><rect x="24" y="-12" width="44" height="12" rx="2" fill="#4a90c2"/><rect x="80" y="-8" width="34" height="8" fill="#e5533d"/></g></svg>`; };
  /* ---------- escola 3: terraço da escola no fim da tarde, grade, céu alaranjado ---------- */
  C.gakko3 = (P) => { P = P || {};
    return `<svg viewBox="0 0 900 260" aria-label="cenário: terraço da escola no fim da tarde"><defs><linearGradient id="g3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a7a"/><stop offset=".6" stop-color="#f28c5a"/><stop offset="1" stop-color="#ffd38a"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#g3c)"/><circle cx="700" cy="150" r="40" fill="#fff1c9" opacity=".9"/><g class="cvj-nuvem"><ellipse cx="300" cy="60" rx="70" ry="12" fill="#f7b38e" opacity=".8"/></g>
      ${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${k * 130}" y="${150 - (k % 3) * 22}" width="110" height="${60 + (k % 3) * 22}" fill="#3a2f5a" opacity=".55"/>`).join("")}
      <rect x="0" y="196" width="900" height="64" fill="#8d8a86"/>
      <g stroke="#2b2b2b" stroke-width="3">${Array.from({ length: 46 }, (_, k) => `<path d="M${k * 20} 120v80"/>`).join("")}<path d="M0 120h900M0 160h900" stroke-width="5"/></g>
      ${pessoa(430, 92, { roupa: "#1f2f4a", corCab: "#1d1a1f", extra: `<path d="M-14 44l14 14 14-14" fill="#c0392b"/>` })}
      <g transform="translate(560,170)"><rect x="0" y="0" width="60" height="30" rx="4" fill="#e5533d"/><rect x="6" y="-6" width="48" height="8" rx="3" fill="#f5efe6"/></g>
      <g transform="translate(150,40)">${placaV(0, 0, P.gakko, "#1b2a33", "#f5efe6")}</g></svg>`; };

  C.VARIANTES = { kissa: ["kissa1", "kissa2", "kissa3"], eki: ["eki1", "eki2", "eki3"], gakko: ["gakko1", "gakko2", "gakko3"] };
  window.SIM = window.SIM || {}; SIM.jaConvCenas = C;
})();
