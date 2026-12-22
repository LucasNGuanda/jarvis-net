/* Cenários desenhados da aba Conversação do russo (desenho do site, SVG + CSS; nada copiado).
   SIM.ruConvCenas.<nome>(placas) devolve o <svg>. Os letreiros em russo vêm de SIM.RUC.placas (gerado, cada palavra
   conferida nas fontes): este arquivo não traz palavra russa nenhuma.
   Café: três versões (cafe1 aconchegante com neve, cafe2 moderna à noite com neon e chuva, cafe3 quiosque de verão),
   para o autor escolher a que fica. Com "reduzir movimento", nada se mexe. */
(function () {
  "use strict";
  const CSS = `
  .cvs-neve circle{animation:cvsNeve linear infinite}@keyframes cvsNeve{from{transform:translate(0,-30px)}to{transform:translate(14px,190px)}}
  .cvs-chuva path{animation:cvsChuva linear infinite}@keyframes cvsChuva{from{transform:translate(0,-60px)}to{transform:translate(-18px,200px)}}
  .cvs-vapor path{animation:cvsVapor 3.4s ease-in-out infinite;transform-box:fill-box}.cvs-vapor path:nth-child(2){animation-delay:1.1s}.cvs-vapor path:nth-child(3){animation-delay:2.2s}
  @keyframes cvsVapor{0%{opacity:0;transform:translateY(10px)}40%{opacity:.75}100%{opacity:0;transform:translateY(-22px)}}
  .cvs-luz{animation:cvsLuz 4.5s ease-in-out infinite}@keyframes cvsLuz{50%{opacity:.6}}
  .cvs-neon{animation:cvsNeon 6s steps(1) infinite}@keyframes cvsNeon{0%,100%{opacity:1}91%{opacity:.35}92%{opacity:1}94%{opacity:.5}95%{opacity:1}}
  .cvs-balanca{animation:cvsBal 5s ease-in-out infinite;transform-origin:50% 0;transform-box:fill-box}@keyframes cvsBal{50%{transform:rotate(3deg)}}
  .cvs-copa{animation:cvsCopa 6s ease-in-out infinite;transform-origin:50% 100%;transform-box:fill-box}@keyframes cvsCopa{50%{transform:rotate(1.6deg) translateX(2px)}}
  .cvs-ave{animation:cvsAve 14s linear infinite}@keyframes cvsAve{from{transform:translateX(-80px)}to{transform:translateX(980px)}}
  .cvs-asa{animation:cvsAsa .5s ease-in-out infinite alternate;transform-origin:center;transform-box:fill-box}@keyframes cvsAsa{to{transform:scaleY(-.6)}}
  .cvs-pisca{animation:cvsPisca 5s infinite}@keyframes cvsPisca{0%,94%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
  .cvs-pisca{transform-origin:center;transform-box:fill-box}
  .cvs-trem{animation:cvsTrem 9s linear infinite}@keyframes cvsTrem{0%{transform:translateX(980px)}60%,100%{transform:translateX(-700px)}}
  .cv-boca{transform-origin:center;transform-box:fill-box}.cv-palco.fala .cv-boca{animation:cvBoca .22s ease-in-out infinite alternate}@keyframes cvBoca{to{transform:scaleY(2.6)}}
  @media (prefers-reduced-motion:reduce){.cvs-neve circle,.cvs-chuva path,.cvs-vapor path,.cvs-luz,.cvs-neon,.cvs-balanca,.cvs-copa,.cvs-ave,.cvs-asa,.cvs-pisca,.cvs-trem,.cv-palco.fala .cv-boca{animation:none}}`;
  if (!document.getElementById("cvs-css")) { const s = document.createElement("style"); s.id = "cvs-css"; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }

  /* números "aleatórios" fixos (mesmo desenho sempre) */
  const R = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const vapor = (x, y, cor) => `<g class="cvs-vapor" transform="translate(${x},${y})" fill="none" stroke="${cor || "#fff"}" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M-8 0c-6-10 6-14 0-24"/><path d="M2 0c-6-10 6-14 0-24"/><path d="M12 2c-6-10 6-14 0-22"/></g>`;
  /* personagem (desenho simples do site); a boca mexe quando ele fala */
  const pessoa = (x, y, o) => { o = o || {};
    return `<g transform="translate(${x},${y})"><rect x="-27" y="40" width="54" height="84" rx="22" fill="${o.roupa || "#7a2e2e"}"/>${o.avental ? `<path d="M-19 58h38v66h-38z" fill="${o.avental}"/><path d="M-19 58c6-8 32-8 38 0" fill="none" stroke="${o.avental}" stroke-width="4"/>` : ""}${o.extra || ""}
      <circle cx="0" cy="18" r="24" fill="${o.pele || "#f1c9a5"}"/>${o.cabelo === "coque" ? `<circle cx="0" cy="-8" r="10" fill="${o.corCab || "#3b2a20"}"/>` : ""}<path d="M-24 12c4-24 44-24 48 0-8-6-40-6-48 0z" fill="${o.corCab || "#3b2a20"}"/>
      <g class="cvs-pisca"><circle cx="-8" cy="17" r="2.7" fill="#222"/><circle cx="8" cy="17" r="2.7" fill="#222"/></g><circle cx="-14" cy="25" r="3.5" fill="#e8907a" opacity=".45"/><circle cx="14" cy="25" r="3.5" fill="#e8907a" opacity=".45"/>
      <rect class="cv-boca" x="-6" y="29" width="12" height="2.6" rx="1.3" fill="#8a3b2e"/>${o.chapeu || ""}</g>`; };
  const xicara = (x, y, s, cor) => `<g transform="translate(${x},${y}) scale(${s || 1})"><path d="M0 0h40l-5 32h-30z" fill="${cor || "#f5efe6"}"/><path d="M40 8c13 0 13 18 0 18" fill="none" stroke="${cor || "#f5efe6"}" stroke-width="4"/><ellipse cx="20" cy="34" rx="28" ry="4" fill="${cor || "#f5efe6"}" opacity=".85"/></g>`;

  const C = {};
  /* ---------- café 1: aconchegante, janela com neve, samovar e luminárias ---------- */
  C.cafe1 = (P) => { P = P || {};
    const neve = Array.from({ length: 46 }, (_, i) => `<circle cx="${(R(i, 1) * 330).toFixed(1)}" cy="${(R(i, 2) * 40).toFixed(1)}" r="${(1.2 + R(i, 3) * 2.2).toFixed(1)}" fill="#fff" opacity="${(.5 + R(i, 4) * .5).toFixed(2)}" style="animation-duration:${(5 + R(i, 5) * 6).toFixed(1)}s;animation-delay:-${(R(i, 6) * 10).toFixed(1)}s"/>`).join("");
    return `<svg viewBox="0 0 900 260" aria-label="cenário: café aconchegante"><defs>
      <linearGradient id="c1p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3620"/><stop offset="1" stop-color="#2d1a0f"/></linearGradient>
      <linearGradient id="c1j" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a4f"/><stop offset="1" stop-color="#5b6a9a"/></linearGradient>
      <radialGradient id="c1l" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#ffd38a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd38a" stop-opacity="0"/></radialGradient>
      <linearGradient id="c1b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6438"/><stop offset="1" stop-color="#6b4224"/></linearGradient>
      <clipPath id="c1c"><rect x="40" y="34" width="330" height="128" rx="6"/></clipPath></defs>
      <rect width="900" height="260" fill="url(#c1p)"/>
      ${Array.from({ length: 30 }, (_, i) => `<rect x="${i * 30}" y="0" width="2" height="190" fill="#000" opacity=".12"/>`).join("")}
      <g clip-path="url(#c1c)"><rect x="40" y="34" width="330" height="128" fill="url(#c1j)"/>
        <circle cx="320" cy="62" r="16" fill="#f3f0d8" opacity=".9"/>
        <path d="M40 162v-40l30-10 26 14 30-22 34 18 40-26 36 20 30-12 34 18 40-14 30 12v42z" fill="#2a3557"/>
        <g fill="#3a4672" transform="translate(-80,0)"><rect x="196" y="104" width="34" height="58"/><path d="M196 104c0-22 34-22 34 0z"/><path d="M213 74c-10 14-10 22 0 30 10-8 10-16 0-30z" fill="#c9a45a"/><rect x="212" y="64" width="2" height="12" fill="#c9a45a"/><rect x="250" y="120" width="24" height="42"/><path d="M250 120c0-16 24-16 24 0z"/><path d="M262 98c-7 10-7 16 0 22 7-6 7-12 0-22z" fill="#c9a45a"/></g>
        <path d="M40 162v-10c60-8 120 6 180-2s110 4 150 0v12z" fill="#e9eef8"/>
        <g class="cvs-neve" transform="translate(40,34)">${neve}</g></g>
      <rect x="36" y="30" width="338" height="136" rx="8" fill="none" stroke="#3a2414" stroke-width="10"/><path d="M205 30v136M36 98h338" stroke="#3a2414" stroke-width="6"/>
      <path d="M36 30c40 22 70 22 96 0M374 30c-40 22-70 22-96 0" fill="#8e2f3a" opacity=".9"/>
      ${[470, 620, 770].map((x) => `<g class="cvs-balanca"><path d="M${x} 0v30" stroke="#1a0f08" stroke-width="2"/><path d="M${x - 20} 30h40l-10 16h-20z" fill="#d68b3c"/><circle cx="${x}" cy="48" r="5" fill="#fff2c4"/><ellipse class="cvs-luz" cx="${x}" cy="80" rx="80" ry="60" fill="url(#c1l)"/></g>`).join("")}
      <rect x="440" y="56" width="150" height="58" rx="6" fill="#1b110a" stroke="#7a5332" stroke-width="3"/>
      <text x="515" y="94" text-anchor="middle" style="font:700 26px var(--f-text);fill:#f6d58e;letter-spacing:.12em">${P.cafe || ""}</text>
      ${pessoa(660, 64, { roupa: "#2f4f3e", avental: "#efe6d8", cabelo: "coque", corCab: "#6b3b1f" })}
      <rect x="0" y="182" width="900" height="78" fill="url(#c1b)"/><rect x="0" y="176" width="900" height="10" fill="#b77a45"/>
      <g transform="translate(760,104)"><ellipse cx="34" cy="74" rx="30" ry="6" fill="#000" opacity=".25"/><path d="M14 72h40l-4-10H18z" fill="#b8862f"/><path d="M8 20c0-16 52-16 52 0v30c0 10-52 10-52 0z" fill="#d9a441"/><path d="M14 12h40l-6-10H20z" fill="#b8862f"/><circle cx="34" cy="-2" r="5" fill="#d9a441"/><path d="M60 36h12v6h-12" fill="#b8862f"/><ellipse cx="34" cy="34" rx="20" ry="6" fill="#f3d37a" opacity=".5"/>${vapor(34, -12)}</g>
      ${xicara(470, 140, 1.05)}${vapor(490, 132)}
      <g transform="translate(560,150)"><ellipse cx="22" cy="24" rx="30" ry="5" fill="#e8dccb"/><path d="M0 20c4-18 40-18 44 0z" fill="#c98a43"/><path d="M6 14c8-4 24-4 32 0" stroke="#8a5523" stroke-width="2" fill="none"/></g>
      <rect x="0" y="236" width="900" height="24" fill="#3a2414" opacity=".5"/></svg>`; };

  /* ---------- café 2: cafeteria moderna à noite, letreiro de neon, chuva no vidro ---------- */
  C.cafe2 = (P) => { P = P || {};
    const chuva = Array.from({ length: 60 }, (_, i) => `<path d="M${(R(i, 7) * 360).toFixed(1)} ${(R(i, 8) * 40).toFixed(1)}l-4 14" stroke="#9fd8ff" stroke-width="1.4" opacity="${(.25 + R(i, 9) * .5).toFixed(2)}" style="animation-duration:${(0.8 + R(i, 10) * .7).toFixed(2)}s;animation-delay:-${(R(i, 11) * 2).toFixed(2)}s"/>`).join("");
    const bokeh = Array.from({ length: 18 }, (_, i) => `<circle cx="${(560 + R(i, 12) * 320).toFixed(0)}" cy="${(40 + R(i, 13) * 100).toFixed(0)}" r="${(6 + R(i, 14) * 14).toFixed(0)}" fill="${["#ff4fa0", "#3fd0ff", "#ffd166", "#9b6bff"][i % 4]}" opacity="${(.15 + R(i, 15) * .25).toFixed(2)}"/>`).join("");
    return `<svg viewBox="0 0 900 260" aria-label="cenário: cafeteria moderna à noite"><defs>
      <linearGradient id="c2p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#151a2e"/><stop offset="1" stop-color="#2a1838"/></linearGradient>
      <linearGradient id="c2v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1430"/><stop offset="1" stop-color="#27204a"/></linearGradient>
      <filter id="c2g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="c2bl"><feGaussianBlur stdDeviation="5"/></filter>
      <clipPath id="c2c"><rect x="530" y="24" width="350" height="140" rx="4"/></clipPath>
      <linearGradient id="c2b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3142"/><stop offset="1" stop-color="#1a1c26"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#c2p)"/>
      <g clip-path="url(#c2c)"><rect x="530" y="24" width="350" height="140" fill="url(#c2v)"/><g filter="url(#c2bl)">${bokeh}</g>
        ${[[540, 70, 50], [600, 50, 60], [670, 84, 40], [720, 40, 70], [800, 66, 50]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${170 - y}" fill="#0a0f22" opacity=".8"/>`).join("")}
        <g class="cvs-chuva" transform="translate(530,24)">${chuva}</g></g>
      <rect x="526" y="20" width="358" height="148" rx="6" fill="none" stroke="#0b0d16" stroke-width="8"/><path d="M705 20v148" stroke="#0b0d16" stroke-width="5"/>
      <g class="cvs-neon" filter="url(#c2g)"><rect x="70" y="30" width="200" height="64" rx="32" fill="none" stroke="#ff4fa0" stroke-width="4"/>
        <text x="170" y="73" text-anchor="middle" style="font:800 30px var(--f-text);fill:none;stroke:#ffd1e8;stroke-width:1.6;letter-spacing:.16em">${P.cafe || ""}</text></g>
      <g filter="url(#c2g)" opacity=".95">${xicara(300, 42, .9, "none")}<g transform="translate(300,42) scale(.9)"><path d="M0 0h40l-5 32h-30z" fill="none" stroke="#3fd0ff" stroke-width="3"/><path d="M40 8c13 0 13 18 0 18" fill="none" stroke="#3fd0ff" stroke-width="3"/></g></g>
      ${[455, 505].map((x) => `<g><path d="M${x} 0v40" stroke="#555" stroke-width="1.5"/><circle class="cvs-luz" cx="${x}" cy="46" r="7" fill="#ffe7a8" filter="url(#c2g)"/></g>`).join("")}
      ${pessoa(400, 64, { roupa: "#1f1f2a", avental: "#3a3f55", corCab: "#111", pele: "#e7b48f" })}
      <rect x="0" y="180" width="900" height="80" fill="url(#c2b)"/><rect x="0" y="174" width="900" height="8" fill="#b8407f" filter="url(#c2g)"/>
      <g transform="translate(150,100)"><rect x="0" y="0" width="120" height="76" rx="8" fill="#c9ced8"/><rect x="0" y="0" width="120" height="16" rx="6" fill="#8e95a3"/><circle cx="24" cy="40" r="10" fill="#2d3142"/><circle cx="96" cy="40" r="10" fill="#2d3142"/><circle cx="24" cy="40" r="3" fill="#3fd0ff" class="cvs-luz"/><circle cx="96" cy="40" r="3" fill="#ff4fa0" class="cvs-luz"/><path d="M52 50h16v10H52z" fill="#2d3142"/>${xicara(50, 64, .5)}${vapor(60, 58)}</g>
      ${xicara(560, 140, 1, "#f2f2f7")}${vapor(580, 132)}
      <g transform="translate(660,146)"><rect x="0" y="12" width="56" height="24" rx="4" fill="#f2f2f7"/><path d="M6 12c4-14 40-14 44 0z" fill="#e9b872"/><circle cx="18" cy="6" r="3" fill="#7a3d1e"/><circle cx="34" cy="4" r="3" fill="#7a3d1e"/></g></svg>`; };

  /* ---------- café 3: quiosque de verão na calçada, toldo listrado, árvores, pássaros ---------- */
  C.cafe3 = (P) => { P = P || {};
    const listras = Array.from({ length: 12 }, (_, i) => `<path d="M${330 + i * 30} 40h30l-6 40h-30z" fill="${i % 2 ? "#fff4e0" : "#e5533d"}"/>`).join("");
    const ondas = Array.from({ length: 12 }, (_, i) => `<path d="M${324 + i * 30} 80q15 18 30 0z" fill="${i % 2 ? "#fff4e0" : "#e5533d"}"/>`).join("");
    return `<svg viewBox="0 0 900 260" aria-label="cenário: quiosque de café na calçada"><defs>
      <linearGradient id="c3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fb7f2"/><stop offset="1" stop-color="#d9f1ff"/></linearGradient>
      <radialGradient id="c3s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6b0"/><stop offset=".5" stop-color="#ffd84a"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient></defs>
      <rect width="900" height="260" fill="url(#c3c)"/><circle cx="90" cy="54" r="60" fill="url(#c3s)"/>
      <g fill="#fff" opacity=".85"><ellipse cx="240" cy="40" rx="40" ry="12"/><ellipse cx="270" cy="34" rx="26" ry="12"/><ellipse cx="700" cy="30" rx="46" ry="12"/><ellipse cx="730" cy="24" rx="26" ry="10"/></g>
      <g class="cvs-ave"><g transform="translate(0,46)"><path class="cvs-asa" d="M0 0q8-8 16 0q8-8 16 0" fill="none" stroke="#2b3a4a" stroke-width="2.5"/></g><g transform="translate(40,62)"><path class="cvs-asa" d="M0 0q6-6 12 0q6-6 12 0" fill="none" stroke="#2b3a4a" stroke-width="2"/></g></g>
      ${[[0, 120, 70], [70, 96, 60], [760, 104, 80], [830, 80, 70]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}" fill="#e8c9a6"/>${Array.from({ length: 4 }, (_, k) => `<rect x="${x + 12 + (k % 2) * (w - 36)}" y="${y + 16 + Math.floor(k / 2) * 34}" width="14" height="20" fill="#9fc3dc"/>`).join("")}`).join("")}
      <g class="cvs-copa" transform="translate(190,70)"><rect x="-7" y="70" width="14" height="66" fill="#7a5232"/><circle cx="0" cy="44" r="46" fill="#3e8e4a"/><circle cx="-32" cy="66" r="30" fill="#4aa058"/><circle cx="30" cy="68" r="30" fill="#4aa058"/></g>
      <g class="cvs-copa" transform="translate(700,74)" style="animation-delay:-2s"><rect x="-7" y="66" width="14" height="66" fill="#7a5232"/><circle cx="0" cy="40" r="42" fill="#3e8e4a"/><circle cx="-28" cy="62" r="26" fill="#4aa058"/><circle cx="28" cy="62" r="26" fill="#4aa058"/></g>
      <rect x="0" y="200" width="900" height="60" fill="#c8c1b4"/>${Array.from({ length: 15 }, (_, i) => `<path d="M${i * 64} 200v60" stroke="#a9a195" stroke-width="2"/>`).join("")}
      <g><rect x="336" y="80" width="348" height="120" fill="#fff8ec"/>
        ${listras}${ondas}<rect x="326" y="34" width="368" height="10" rx="4" fill="#b53c2a"/>
        <rect x="430" y="8" width="160" height="30" rx="8" fill="#2f5240"/><text x="510" y="30" text-anchor="middle" style="font:800 18px var(--f-text);fill:#fff4e0;letter-spacing:.2em">${P.cafe || ""}</text>
        ${pessoa(510, 84, { roupa: "#e5533d", avental: "#fff4e0", corCab: "#3b2a20", chapeu: `<path d="M-26 0h52v-8c-6-10-46-10-52 0z" fill="#2f5240"/>` })}
        <rect x="336" y="150" width="348" height="50" fill="#5b8c6e"/>
        <rect x="330" y="146" width="360" height="10" rx="3" fill="#2f5240"/>${xicara(360, 118, .7)}${vapor(374, 110)}${xicara(620, 118, .7)}</g>
      ${[[150, "#4a90c2"], [790, "#e5a13d"]].map(([x, c]) => `<g transform="translate(${x},140)"><path d="M0 0v62" stroke="#555" stroke-width="3"/><path d="M-44 4q44-30 88 0z" fill="${c}"/><ellipse cx="0" cy="62" rx="30" ry="5" fill="#8a8275"/><rect x="-28" y="44" width="56" height="6" rx="2" fill="#6b5f4f"/>${xicara(-8, 30, .4)}</g>`).join("")}
      <g transform="translate(260,214)"><ellipse cx="0" cy="10" rx="12" ry="5" fill="#000" opacity=".15"/><ellipse cx="0" cy="0" rx="12" ry="8" fill="#8d8d99"/><circle cx="10" cy="-6" r="5" fill="#8d8d99"/><path d="M15 -6l5 1-5 1z" fill="#e0a64e"/></g></svg>`; };

  /* ---------- rua (metrô) e escola, para as outras histórias ---------- */
  C.rua1 = (P) => { P = P || {}; return `<svg viewBox="0 0 900 260" aria-label="cenário: rua"><defs><linearGradient id="cvr1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22325a"/><stop offset="1" stop-color="#5a4a6e"/></linearGradient></defs><rect width="900" height="260" fill="url(#cvr1)"/>
      ${[[20, 60, 120], [150, 30, 100], [260, 80, 130], [600, 40, 110], [720, 70, 160]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}" fill="#1a2238"/>${Array.from({ length: 12 }, (_, k) => `<rect x="${x + 12 + (k % 3) * (w - 30) / 2}" y="${y + 14 + Math.floor(k / 3) * 30}" width="12" height="14" fill="#e8c86a" opacity="${(k * 7 % 5) > 1 ? .8 : .15}"/>`).join("")}`).join("")}
      <rect x="0" y="200" width="900" height="60" fill="#2d2d36"/><path d="M0 230h900" stroke="#c9c9d2" stroke-width="3" stroke-dasharray="30 24" opacity=".5"/>
      <g transform="translate(470,60)"><path d="M0 0v140" stroke="#555" stroke-width="5"/><circle cx="0" cy="-2" r="26" fill="#ef5350"/><text x="0" y="8" text-anchor="middle" style="font:800 30px var(--f-text);fill:#fff">M</text><rect x="-44" y="34" width="88" height="22" rx="4" fill="#1a2238" stroke="#ef5350"/><text x="0" y="50" text-anchor="middle" style="font:700 13px var(--f-text);fill:#fff;letter-spacing:.1em">${P.metro || ""}</text></g>
      <g transform="translate(820,70)" class="cvs-luz"><path d="M0 0v130" stroke="#444" stroke-width="5"/><path d="M0 0h-24" stroke="#444" stroke-width="5"/><ellipse cx="-26" cy="8" rx="12" ry="6" fill="#ffe8a0"/><ellipse cx="-26" cy="40" rx="40" ry="40" fill="#ffe8a0" opacity=".1"/></g>
      ${pessoa(330, 82, { roupa: "#3d5a80", extra: `<path d="M-27 60h54" stroke="#2b4160" stroke-width="10"/>` })}</svg>`; };
  C.escola1 = (P) => { P = P || {}; return `<svg viewBox="0 0 900 260" aria-label="cenário: escola"><defs><linearGradient id="cve1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc4f0"/><stop offset="1" stop-color="#cdebf9"/></linearGradient></defs><rect width="900" height="260" fill="url(#cve1)"/>
      <circle cx="80" cy="50" r="26" fill="#ffe27a"/>
      <g class="cvs-ave"><g transform="translate(0,40)"><path class="cvs-asa" d="M0 0q8-8 16 0q8-8 16 0" fill="none" stroke="#2b3a4a" stroke-width="2.5"/></g></g>
      <g transform="translate(500,40)"><rect x="0" y="40" width="340" height="150" fill="#d98b5f"/><path d="M-12 44l182-44 182 44z" fill="#8c4a33"/><rect x="110" y="16" width="120" height="22" rx="4" fill="#fff4e0"/><text x="170" y="32" text-anchor="middle" style="font:800 14px var(--f-text);fill:#8c4a33;letter-spacing:.14em">${P.escola || ""}</text>${Array.from({ length: 8 }, (_, k) => `<rect x="${24 + (k % 4) * 80}" y="${64 + Math.floor(k / 4) * 54}" width="40" height="32" fill="#e8f4fb" stroke="#fff" stroke-width="3"/>`).join("")}<rect x="150" y="140" width="40" height="50" fill="#5a3322"/></g>
      <rect x="0" y="210" width="900" height="50" fill="#6fae5a"/>
      <g class="cvs-copa" transform="translate(120,90)"><rect x="-8" y="60" width="16" height="70" fill="#7a5232"/><circle cx="0" cy="40" r="46" fill="#3e8e4a"/><circle cx="-30" cy="62" r="30" fill="#4aa058"/><circle cx="30" cy="62" r="30" fill="#4aa058"/></g>
      ${pessoa(330, 92, { roupa: "#4a6fa5", extra: `<rect x="22" y="50" width="16" height="40" rx="5" fill="#c0392b"/>` })}</svg>`; };


  /* rua 2: inverno à noite, entrada do metrô com arco iluminado, neve caindo */
  C.rua2 = (P) => { P = P || {};
    const neve = Array.from({ length: 70 }, (_, i) => `<circle cx="${(R(i, 21) * 900).toFixed(1)}" cy="${(R(i, 22) * 40).toFixed(1)}" r="${(1.2 + R(i, 23) * 2.4).toFixed(1)}" fill="#fff" opacity="${(.5 + R(i, 24) * .5).toFixed(2)}" style="animation-duration:${(6 + R(i, 25) * 6).toFixed(1)}s;animation-delay:-${(R(i, 26) * 12).toFixed(1)}s"/>`).join("");
    return `<svg viewBox="0 0 900 260" aria-label="cenário: rua no inverno"><defs><linearGradient id="r2c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1630"/><stop offset="1" stop-color="#34405f"/></linearGradient><radialGradient id="r2l" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient></defs>
      <rect width="900" height="260" fill="url(#r2c)"/>
      ${[[0, 50, 150], [170, 80, 120], [640, 60, 120], [770, 30, 130]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}" fill="#1c2440"/>${Array.from({ length: 10 }, (_, k) => `<rect x="${x + 14 + (k % 2) * (w - 40)}" y="${y + 14 + Math.floor(k / 2) * 26}" width="14" height="14" fill="#ffd98a" opacity="${R(x + k, 30) > .45 ? .85 : .12}"/>`).join("")}`).join("")}
      <g transform="translate(330,70)"><path d="M0 130V40C0 0 240 0 240 40v90z" fill="#7a2230"/><path d="M24 130V48c0-26 192-26 192 0v82z" fill="#141a2e"/><path d="M40 130l20-40h120l20 40z" fill="#262f4d"/>${Array.from({ length: 5 }, (_, k) => `<path d="M${60 + k * 4} ${98 + k * 7}h${120 - k * 8}" stroke="#3a4670" stroke-width="3"/>`).join("")}
        <circle cx="120" cy="-6" r="24" fill="#d32f2f" stroke="#fff" stroke-width="3"/><text x="120" y="4" text-anchor="middle" style="font:800 28px var(--f-text);fill:#fff">M</text>
        <rect x="50" y="18" width="140" height="24" rx="4" fill="#d32f2f"/><text x="120" y="35" text-anchor="middle" style="font:800 15px var(--f-text);fill:#fff;letter-spacing:.14em">${P.metro || ""}</text>
        <circle class="cvs-luz" cx="0" cy="40" r="60" fill="url(#r2l)"/><circle class="cvs-luz" cx="240" cy="40" r="60" fill="url(#r2l)"/></g>
      <rect x="0" y="200" width="900" height="60" fill="#dfe6f2"/><path d="M0 200c120-8 260 6 420-2s300 6 480-2v10H0z" fill="#fff"/>
      ${pessoa(680, 82, { roupa: "#5a3a2a", corCab: "#2b1c14", chapeu: `<path d="M-26 2c0-30 52-30 52 0z" fill="#3b4a6b"/><rect x="-28" y="-2" width="56" height="8" rx="4" fill="#5a6b8c"/>`, extra: `<path d="M-27 52h54v10h-54z" fill="#b03030"/>` })}
      <g class="cvs-neve">${neve}</g></svg>`; };
  /* rua 3: dia de sol, avenida larga com bonde e placa do metrô */
  C.rua3 = (P) => { P = P || {}; return `<svg viewBox="0 0 900 260" aria-label="cenário: avenida de dia"><defs><linearGradient id="r3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fc6f5"/><stop offset="1" stop-color="#e3f4ff"/></linearGradient></defs>
      <rect width="900" height="260" fill="url(#r3c)"/><circle cx="800" cy="46" r="26" fill="#ffe27a"/>
      <g fill="#fff" opacity=".85"><ellipse cx="160" cy="44" rx="44" ry="12"/><ellipse cx="190" cy="36" rx="26" ry="12"/></g>
      <g class="cvs-ave"><g transform="translate(0,60)"><path class="cvs-asa" d="M0 0q8-8 16 0q8-8 16 0" fill="none" stroke="#2b3a4a" stroke-width="2.5"/></g></g>
      ${[[0, 70, 180, "#e9d3b0"], [180, 100, 150, "#d7b9a0"], [560, 80, 160, "#efe1c4"], [720, 110, 180, "#d9c3a5"]].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${190 - y}" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="8" fill="#b08d6a"/>${Array.from({ length: 8 }, (_, k) => `<rect x="${x + 16 + (k % 4) * (w - 40) / 3}" y="${y + 20 + Math.floor(k / 4) * 34}" width="14" height="22" fill="#a8cde3"/>`).join("")}`).join("")}
      <path d="M0 150h900" stroke="#555" stroke-width="1.5"/>
      <g class="cvs-ave" style="animation-duration:22s;animation-direction:reverse"><g transform="translate(0,140)"><rect x="0" y="0" width="210" height="46" rx="10" fill="#e24a3b"/><rect x="0" y="30" width="210" height="8" fill="#fff4e0"/>${Array.from({ length: 6 }, (_, k) => `<rect x="${12 + k * 32}" y="8" width="24" height="16" rx="3" fill="#cfe8f6"/>`).join("")}<path d="M100 0l-14-10M110 0l14-10" stroke="#555" stroke-width="2"/><circle cx="40" cy="48" r="7" fill="#333"/><circle cx="170" cy="48" r="7" fill="#333"/></g></g>
      <rect x="0" y="190" width="900" height="70" fill="#8b8f98"/><rect x="0" y="186" width="900" height="6" fill="#c9cdd4"/><path d="M0 222h900" stroke="#f2f2f2" stroke-width="3" stroke-dasharray="40 30"/>
      <g transform="translate(470,64)"><path d="M0 0v126" stroke="#444" stroke-width="5"/><rect x="-46" y="-4" width="92" height="40" rx="6" fill="#1565c0"/><circle cx="-26" cy="16" r="13" fill="#fff"/><text x="-26" y="22" text-anchor="middle" style="font:800 16px var(--f-text);fill:#1565c0">M</text><text x="14" y="21" text-anchor="middle" style="font:700 11px var(--f-text);fill:#fff;letter-spacing:.06em">${P.metro || ""}</text></g>
      <g class="cvs-copa" transform="translate(380,96)"><rect x="-6" y="40" width="12" height="54" fill="#7a5232"/><circle cx="0" cy="26" r="34" fill="#4aa058"/></g>
      ${pessoa(280, 84, { roupa: "#2e7d6b", corCab: "#7a4a24", extra: `<path d="M18 54l14 30" stroke="#5a3a2a" stroke-width="4"/><rect x="24" y="80" width="20" height="16" rx="3" fill="#8d6e63"/>` })}</svg>`; };
  /* escola 2: sala de aula com lousa (só símbolos, sem palavras), janela e relógio */
  C.escola2 = (P) => { P = P || {}; return `<svg viewBox="0 0 900 260" aria-label="cenário: sala de aula"><rect width="900" height="260" fill="#d9e4d3"/><rect x="0" y="0" width="900" height="16" fill="#c2d1bb"/>
      <rect x="70" y="36" width="380" height="140" rx="6" fill="#244a37" stroke="#8a5a32" stroke-width="10"/>
      <g fill="none" stroke="#f2f2e6" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M100 90q30-50 60 0t60 0"/><path d="M250 70l40 0M270 50v40"/><circle cx="350" cy="80" r="24"/><path d="M326 80h48M350 56v48"/><path d="M110 140h80M120 130l70 20"/><path d="M240 146l30-30 30 30z"/><path d="M330 150h90"/></g>
      <text x="380" y="142" style="font:600 22px var(--f-text);fill:#f2f2e6">π</text><text x="210" y="132" style="font:600 22px var(--f-text);fill:#f2f2e6">∫</text>
      <rect x="120" y="176" width="70" height="6" rx="2" fill="#f2f2e6"/>
      <g transform="translate(520,30)"><rect x="0" y="0" width="140" height="110" rx="4" fill="#9fd3f2" stroke="#fff" stroke-width="8"/><path d="M70 0v110M0 55h140" stroke="#fff" stroke-width="6"/><g class="cvs-copa"><circle cx="40" cy="96" r="26" fill="#4aa058"/></g><circle cx="118" cy="22" r="10" fill="#ffe27a"/></g>
      <g transform="translate(760,60)"><circle r="26" fill="#fff" stroke="#555" stroke-width="4"/><path d="M0 0V-16M0 0l12 6" stroke="#333" stroke-width="3" stroke-linecap="round"/></g>
      ${pessoa(600, 96, { roupa: "#6a4fb5", corCab: "#2b1c14", extra: `<rect x="-36" y="62" width="22" height="30" rx="3" fill="#e0a64e"/>` })}
      <rect x="0" y="200" width="900" height="60" fill="#a7825c"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 100} 200v60" stroke="#8a6a48" stroke-width="2"/>`).join("")}
      <g transform="translate(420,176)"><rect x="0" y="0" width="150" height="14" rx="3" fill="#c89a63"/><path d="M14 14v40M136 14v40" stroke="#6b4f33" stroke-width="6"/><rect x="20" y="-12" width="40" height="12" rx="2" fill="#4a90c2"/><rect x="70" y="-8" width="30" height="8" fill="#e5533d"/></g></svg>`; };
  /* escola 3: biblioteca da universidade, estantes e luminária */
  C.escola3 = (P) => { P = P || {}; const cores = ["#c0392b", "#2e7d6b", "#e0a64e", "#3d5a80", "#8e44ad", "#d35400", "#16a085"];
    const estante = (x) => `<g transform="translate(${x},24)"><rect x="0" y="0" width="200" height="176" fill="#6b4224"/>${[0, 1, 2, 3].map((r) => `<rect x="8" y="${8 + r * 42}" width="184" height="36" fill="#3a2414"/>${Array.from({ length: 12 }, (_, k) => `<rect x="${12 + k * 15}" y="${12 + r * 42 + (R(x + k, r) * 8).toFixed(0) * 1}" width="12" height="${32 - (R(x + k, r) * 8).toFixed(0)}" fill="${cores[(k + r * 3 + x) % cores.length]}"/>`).join("")}`).join("")}</g>`;
    return `<svg viewBox="0 0 900 260" aria-label="cenário: biblioteca"><rect width="900" height="260" fill="#4a3426"/>${estante(20)}${estante(240)}${estante(680)}
      <g transform="translate(470,0)"><path d="M70 0v40" stroke="#222" stroke-width="2"/><path d="M40 40h60l-12 18H52z" fill="#2e7d6b"/><ellipse class="cvs-luz" cx="70" cy="120" rx="110" ry="90" fill="#ffd38a" opacity=".22"/></g>
      ${pessoa(560, 92, { roupa: "#b03a48", corCab: "#e3c06a", cabelo: "coque" })}
      <rect x="0" y="200" width="900" height="60" fill="#7a5232"/><rect x="430" y="176" width="260" height="14" rx="3" fill="#a06a3a"/>
      <g transform="translate(470,152)"><path d="M0 24l40-8 40 8V0l-40 8L0 0z" fill="#f5efe6" stroke="#c9b99f"/><path d="M40 8v16" stroke="#c9b99f"/></g>${xicara(610, 146, .7)}${vapor(624, 140)}</svg>`; };
  C.VARIANTES = { cafe: ["cafe1", "cafe2", "cafe3"], rua: ["rua1", "rua2", "rua3"], escola: ["escola1", "escola2", "escola3"] };
  C.CAFES = [["cafe1", "Aconchegante, com neve na janela"], ["cafe2", "Moderna, à noite, com neon e chuva"], ["cafe3", "Quiosque de verão na calçada"]];
  window.SIM = window.SIM || {}; SIM.ruConvCenas = C;
})();
