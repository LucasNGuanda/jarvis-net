/* Cenários desenhados da aba Conversação do sânscrito (desenho do site, SVG + CSS; nada copiado de jogo, filme ou livro).
   SIM.saConvCenas.<nome>(placas) devolve o <svg>. O único letreiro (ॐ) vem de SIM.SAC.placas (gerado por
   tools/sanscrito/gera-conversa.py e conferido nas fontes): este arquivo não traz palavra em sânscrito nenhuma.
   Três versões por conversa, sorteadas a cada vez (como nas outras línguas):
     rio: nadi1 (rio ao amanhecer, com elefante e cavalos), nadi2 (degraus na beira do rio no fim da tarde, com lamparinas
          boiando), nadi3 (rio na floresta à noite, com lua e vaga-lumes);
     escola do mestre: asrama1 (cabana de palha sob uma figueira grande), asrama2 (sala com manuscritos e lamparina),
          asrama3 (pátio à noite, com o fogo e as estrelas);
     amigo: mitra1 (rua de vila), mitra2 (mercado com toldos e frutas), mitra3 (festa com lamparinas e pipas).
   Usa as classes de animação do arquivo do russo (cvs-*) e acrescenta as suas (cvx-*). Com "reduzir movimento", nada se mexe. */
(function () {
  "use strict";
  const CSS = `
  .cvx-chama{animation:cvxChama .9s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes cvxChama{to{transform:scaleY(1.25) scaleX(.9)}}
  .cvx-boia{animation:cvxBoia 6s ease-in-out infinite}@keyframes cvxBoia{50%{transform:translate(14px,3px)}}
  .cvx-vaga{animation:cvxVaga 3s ease-in-out infinite}@keyframes cvxVaga{0%,100%{opacity:.1;transform:translate(0,0)}50%{opacity:1;transform:translate(10px,-8px)}}
  .cvx-pipa{animation:cvxPipa 4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes cvxPipa{50%{transform:rotate(8deg) translateY(-6px)}}
  .cvx-onda{animation:cvxOnda 5s ease-in-out infinite}@keyframes cvxOnda{50%{transform:translateX(-18px)}}
  @media (prefers-reduced-motion:reduce){.cvx-chama,.cvx-boia,.cvx-vaga,.cvx-pipa,.cvx-onda{animation:none}}`;
  if (!document.getElementById("cvx-css")) { const s = document.createElement("style"); s.id = "cvx-css"; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }

  const R = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const f1 = (x) => x.toFixed(1);
  const esc = (t) => String(t || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const DEVA = "'Noto Sans Devanagari',var(--f-text)";
  /* personagem (desenho simples do site); a boca mexe quando ele fala */
  const pessoa = (x, y, o) => { o = o || {};
    const cab = o.corCab || "#1d1612";
    return `<g transform="translate(${x},${y})"><rect x="-27" y="40" width="54" height="84" rx="22" fill="${o.roupa || "#e8d9b5"}"/>${o.faixa ? `<path d="M-24 50L22 108" stroke="${o.faixa}" stroke-width="9" stroke-linecap="round"/>` : ""}
      <circle cx="0" cy="18" r="24" fill="${o.pele || "#c98d5f"}"/>${o.coque ? `<circle cx="0" cy="-10" r="11" fill="${cab}"/>` : ""}<path d="M-24 14c2-28 46-28 48 0-6-10-14-12-20-8-8-6-20-4-28 8z" fill="${cab}"/>
      ${o.barba ? `<path d="M-20 22c2 30 38 30 40 0-4 10-10 12-20 12s-16-2-20-12z" fill="${o.barba}"/>` : ""}${o.tilak ? `<path d="M0 2v8" stroke="${o.tilak}" stroke-width="3" stroke-linecap="round"/>` : ""}
      <g class="cvs-pisca"><circle cx="-8" cy="18" r="2.7" fill="#222"/><circle cx="8" cy="18" r="2.7" fill="#222"/></g>
      <rect class="cv-boca" x="-6" y="${o.barba ? 29 : 30}" width="12" height="2.6" rx="1.3" fill="#6e2a20"/></g>`; };
  const palmeira = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s || 1})"><path d="M0 0c4-40 0-80-8-110" stroke="#6b4a2a" stroke-width="9" fill="none"/><g class="cvs-copa" transform="translate(-8,-110)">${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M0 0q${f1(Math.cos(k * 1.05) * 40)} ${f1(Math.sin(k * 1.05) * 20 - 20)} ${f1(Math.cos(k * 1.05) * 70)} ${f1(Math.sin(k * 1.05) * 30 + 6)}" stroke="#3f7d3a" stroke-width="10" fill="none" stroke-linecap="round"/>`).join("")}</g></g>`;
  const figueira = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s || 1})"><path d="M-14 0v-80M14 0v-80M0 -80v80" stroke="#5a3b2a" stroke-width="14"/>${[-60, -30, 30, 60].map((k) => `<path d="M${k} 0v-${70 + Math.abs(k) / 3}" stroke="#6b4a32" stroke-width="3"/>`).join("")}<g class="cvs-copa">${Array.from({ length: 12 }, (_, i) => `<circle cx="${f1(-110 + R(i, 3) * 220)}" cy="${f1(-150 + R(i, 4) * 70)}" r="${f1(30 + R(i, 5) * 18)}" fill="${["#2f6b34", "#3b7d3e", "#2a5e2f"][i % 3]}"/>`).join("")}</g></g>`;
  const elefante = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s || 1})"><ellipse cx="0" cy="0" rx="58" ry="36" fill="#8a8f98"/><rect x="-44" y="16" width="18" height="40" rx="6" fill="#7d838c"/><rect x="24" y="16" width="18" height="40" rx="6" fill="#7d838c"/><circle cx="-62" cy="-10" r="26" fill="#8a8f98"/><path d="M-82 -2c-10 20-6 42 6 52" stroke="#8a8f98" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="-50" cy="-12" rx="14" ry="20" fill="#7d838c"/><circle cx="-70" cy="-16" r="2.6" fill="#222"/></g>`;
  const cavalo = (x, y, s, cor) => `<g transform="translate(${x},${y}) scale(${s || 1})"><ellipse cx="0" cy="0" rx="40" ry="18" fill="${cor || "#7a4a2a"}"/>${[-30, -16, 16, 30].map((k) => `<rect x="${k - 4}" y="10" width="8" height="34" rx="3" fill="${cor || "#7a4a2a"}"/>`).join("")}<path d="M30 -8l22 -26 12 6-18 30z" fill="${cor || "#7a4a2a"}"/><path d="M34 -10l14 -22" stroke="#2a1a10" stroke-width="5"/><path d="M-40 -4c-14 4-16 20-10 28" stroke="#2a1a10" stroke-width="6" fill="none"/></g>`;
  const lamparina = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s || 1})"><path d="M-12 0h24c0 8-6 12-12 12S-12 8-12 0z" fill="#b5652a"/><ellipse class="cvx-chama" cx="0" cy="-6" rx="4" ry="9" fill="#ffb347"/><circle class="cvs-luz" cx="0" cy="-6" r="16" fill="#ffcf6b" opacity=".25"/></g>`;
  const agua = (y, cor1, cor2, h) => `<rect x="0" y="${y}" width="900" height="${h || 260 - y}" fill="${cor1}"/><g class="cvx-onda" opacity=".5">${Array.from({ length: 14 }, (_, i) => `<path d="M${f1(R(i, 2) * 880)} ${f1(y + 10 + R(i, 3) * ((h || 260 - y) - 20))}h${f1(30 + R(i, 4) * 50)}" stroke="${cor2}" stroke-width="3" stroke-linecap="round"/>`).join("")}</g>`;
  const cabana = (x, y) => `<g transform="translate(${x},${y})"><rect x="-60" y="-50" width="120" height="50" fill="#c9a26b"/><path d="M-76 -46L0 -100L76 -46z" fill="#a8823f"/>${[-60, -40, -20, 0, 20, 40, 60].map((k) => `<path d="M${k} -46l${k / 6} -${46 - Math.abs(k) * 0.6}" stroke="#8a6a30" stroke-width="2"/>`).join("")}<rect x="-14" y="-38" width="28" height="38" fill="#4a3220"/></g>`;
  const om = (x, y, t, tam, cor) => `<text x="${x}" y="${y}" text-anchor="middle" style="font:700 ${tam || 30}px ${DEVA};fill:${cor || "#e5b84a"}">${esc(t)}</text>`;
  const pipa = (x, y, cor, d) => `<g class="cvx-pipa" style="animation-delay:-${d || 0}s"><path d="M${x} ${y}l16 22-16 22-16-22z" fill="${cor}"/><path d="M${x} ${y + 44}q-10 30 10 60" stroke="#333" stroke-width="1.5" fill="none"/></g>`;

  const C = {};
  C.nadi1 = (P) => `<svg viewBox="0 0 900 260" aria-label="cenário: rio ao amanhecer com elefante e cavalos"><defs><linearGradient id="n1c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7b267"/><stop offset=".6" stop-color="#f9d8a6"/><stop offset="1" stop-color="#fbe9cc"/></linearGradient></defs>
    <rect width="900" height="260" fill="url(#n1c)"/><circle class="cvs-luz" cx="700" cy="120" r="46" fill="#ffdf7e"/>${palmeira(70, 170, 1)}${palmeira(820, 172, 1.1)}
    <path d="M0 160q200-20 450 0t450 0v20H0z" fill="#8fae5e"/>${agua(170, "#5b9bc4", "#cfe8f7")}
    ${elefante(250, 166, .9)}${cavalo(560, 154, .9)}${cavalo(640, 160, .8, "#5a3a22")}
    ${pessoa(420, 50, { roupa: "#e8d9b5", faixa: "#c0392b", tilak: "#d9442b" })}
    <g class="cvs-ave"><path class="cvs-asa" d="M0 40l10 6 10-6" stroke="#5a3a2a" stroke-width="2" fill="none"/></g></svg>`;
  C.nadi2 = (P) => `<svg viewBox="0 0 900 260" aria-label="cenário: degraus na beira do rio no fim da tarde"><defs><linearGradient id="n2c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2683c"/><stop offset="1" stop-color="#f6b46b"/></linearGradient></defs>
    <rect width="900" height="260" fill="url(#n2c)"/>
    <g fill="#c9845a"><path d="M560 120v-40l30-30 30 30v40z"/><path d="M640 120V60l40-50 40 50v60z"/><rect x="540" y="118" width="220" height="10"/></g><path d="M680 10v-12" stroke="#c9845a" stroke-width="3"/><path d="M680 -2l12 5-12 5z" fill="#ffd34d"/>
    ${[0, 1, 2, 3, 4].map((k) => `<rect x="${380 - k * 40}" y="${128 + k * 12}" width="${520 + k * 80}" height="12" fill="${k % 2 ? "#b9785a" : "#c9845a"}"/>`).join("")}
    ${agua(188, "#7a3d3a", "#f6b46b")}<g class="cvx-boia">${[0, 1, 2, 3, 4].map((k) => lamparina(140 + k * 150 + R(k, 1) * 40, 212 + R(k, 2) * 28, .9)).join("")}</g>
    ${pessoa(300, 34, { roupa: "#f2c14e", faixa: "#e5533d", tilak: "#d9442b" })}</svg>`;
  C.nadi3 = (P) => `<svg viewBox="0 0 900 260" aria-label="cenário: rio na floresta à noite com lua e vaga-lumes"><defs><linearGradient id="n3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1630"/><stop offset="1" stop-color="#1f3358"/></linearGradient></defs>
    <rect width="900" height="260" fill="url(#n3c)"/><circle cx="160" cy="60" r="32" fill="#f4efd8"/><circle cx="174" cy="52" r="30" fill="#0d1630" opacity=".15"/>
    ${Array.from({ length: 26 }, (_, i) => `<circle class="cvs-luz" cx="${f1(R(i, 1) * 900)}" cy="${f1(R(i, 2) * 90)}" r="1.4" fill="#fff" style="animation-delay:-${f1(R(i, 3) * 4)}s"/>`).join("")}
    ${figueira(760, 180, .8)}${palmeira(40, 180, .9)}<path d="M0 170q300-25 900 0v20H0z" fill="#1d3a2a"/>${agua(180, "#173052", "#6f8fc0")}<ellipse cx="160" cy="214" rx="40" ry="6" fill="#f4efd8" opacity=".35"/>
    ${Array.from({ length: 14 }, (_, i) => `<circle class="cvx-vaga" cx="${f1(80 + R(i, 7) * 760)}" cy="${f1(100 + R(i, 8) * 80)}" r="2.4" fill="#e8ff7a" style="animation-delay:-${f1(R(i, 9) * 3)}s"/>`).join("")}
    ${pessoa(470, 52, { roupa: "#3b5a8a", faixa: "#e5b84a" })}</svg>`;

  C.asrama1 = (P) => `<svg viewBox="0 0 900 260" aria-label="cenário: cabana de palha sob uma figueira grande"><defs><linearGradient id="a1c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a6d6ee"/><stop offset="1" stop-color="#e6f4ea"/></linearGradient></defs>
    <rect width="900" height="260" fill="url(#a1c)"/>${figueira(200, 200, 1.05)}${cabana(680, 200)}${om(680, 128, (P || {}).om, 28, "#8a4a1a")}
    <rect x="0" y="198" width="900" height="62" fill="#b08a55"/><path d="M0 198h900" stroke="#8c6a3a" stroke-width="3"/>
    ${pessoa(430, 74, { roupa: "#f2e4c4", faixa: "#e07a2e", barba: "#ddd", corCab: "#e8e8e8", coque: true, tilak: "#d9442b" })}
    <rect x="360" y="196" width="140" height="8" rx="3" fill="#6b4a2a"/>${lamparina(520, 192, .8)}</svg>`;
  C.asrama2 = (P) => `<svg viewBox="0 0 900 260" aria-label="cenário: sala com manuscritos e lamparina"><rect width="900" height="260" fill="#6b4a2e"/><rect width="900" height="260" fill="#f2a541" opacity=".12"/>
    <path d="M80 30h220v140H80z" fill="#3a2414"/><path d="M90 40h200v120H90z" fill="#e8c993" opacity=".9"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M100 ${56 + k * 22}h180" stroke="#8a5a2a" stroke-width="3" stroke-dasharray="${8 + k} 6"/>`).join("")}
    <g transform="translate(620,60)">${[0, 1, 2, 3].map((k) => `<rect x="${-120 + k * 6}" y="${k * 26}" width="240" height="16" rx="8" fill="${k % 2 ? "#d9b26a" : "#e6c584"}" stroke="#8a5a2a" stroke-width="2"/><path d="M${-100 + k * 6} ${8 + k * 26}h200" stroke="#8a5a2a" stroke-width="1.5" stroke-dasharray="3 4"/>`).join("")}</g>
    ${om(190, 22, (P || {}).om, 18, "#ffcf6b")}
    ${pessoa(440, 76, { roupa: "#f2e4c4", faixa: "#e07a2e", barba: "#ddd", corCab: "#e8e8e8", coque: true, tilak: "#d9442b" })}
    <rect x="0" y="196" width="900" height="64" fill="#8a6440"/><rect x="380" y="186" width="200" height="12" rx="4" fill="#4a3220"/>${lamparina(560, 182)}<rect x="400" y="176" width="70" height="10" rx="5" fill="#e6c584"/></svg>`;
  C.asrama3 = (P) => `<svg viewBox="0 0 900 260" aria-label="cenário: pátio à noite com o fogo e as estrelas"><defs><linearGradient id="a3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140f2a"/><stop offset="1" stop-color="#3a2a4f"/></linearGradient></defs>
    <rect width="900" height="260" fill="url(#a3c)"/>${Array.from({ length: 40 }, (_, i) => `<circle class="cvs-luz" cx="${f1(R(i, 4) * 900)}" cy="${f1(R(i, 5) * 120)}" r="${f1(1 + R(i, 6) * 1.4)}" fill="#fff" style="animation-delay:-${f1(R(i, 7) * 4)}s"/>`).join("")}
    ${cabana(150, 200)}${figueira(800, 200, .8)}<rect x="0" y="198" width="900" height="62" fill="#4a3426"/>
    <g transform="translate(560,196)"><rect x="-34" y="-12" width="68" height="14" fill="#8a5a3a"/>${[0, 1, 2].map((k) => `<path class="cvx-chama" d="M${-16 + k * 16} -10c-10-14 0-30 0-40 6 12 14 22 0 40z" fill="${["#ff7a2e", "#ffb347", "#ff9f43"][k]}" style="animation-delay:-${k * 0.3}s"/>`).join("")}<circle class="cvs-luz" cx="0" cy="-26" r="60" fill="#ff9f43" opacity=".18"/></g>
    ${om(150, 128, (P || {}).om, 22, "#ffcf6b")}${pessoa(420, 74, { roupa: "#f2e4c4", faixa: "#e07a2e", barba: "#ddd", corCab: "#e8e8e8", coque: true, tilak: "#d9442b" })}</svg>`;

  C.mitra1 = (P) => `<svg viewBox="0 0 900 260" aria-label="cenário: rua de vila"><defs><linearGradient id="m1c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3ef"/><stop offset="1" stop-color="#f6e7c8"/></linearGradient></defs>
    <rect width="900" height="260" fill="url(#m1c)"/>${[[30, 160, "#d98c5f"], [200, 140, "#e8b46a"], [620, 150, "#c96f4a"], [760, 130, "#e0a05a"]].map(([x, w, c]) => `<rect x="${x}" y="110" width="${w}" height="90" fill="${c}"/><path d="M${x - 6} 110h${w + 12}l-12-24h${-w + 12}z" fill="#8a4a2a"/><rect x="${x + w / 2 - 14}" y="150" width="28" height="50" fill="#5a3420"/><rect x="${x + 14}" y="128" width="24" height="20" fill="#3a5a7a"/>`).join("")}
    ${palmeira(520, 200, .9)}<rect x="0" y="198" width="900" height="62" fill="#d6b37a"/>
    ${pessoa(420, 74, { roupa: "#2e7d6b", faixa: "#f2c14e" })}<g class="cvs-ave"><path class="cvs-asa" d="M0 40l10 6 10-6" stroke="#333" stroke-width="2" fill="none"/></g></svg>`;
  C.mitra2 = (P) => `<svg viewBox="0 0 900 260" aria-label="cenário: mercado com toldos e frutas"><rect width="900" height="260" fill="#f2dfb5"/>
    ${[["#e5533d", "#f5efe6"], ["#2e7d6b", "#f2c14e"], ["#5b3fb5", "#f5efe6"], ["#e07a2e", "#f5efe6"]].map(([a, b], k) => `<g transform="translate(${30 + k * 220},40)"><path d="M0 40L20 0h160l20 40z" fill="${a}"/>${[0, 1, 2, 3].map((j) => `<path d="M${20 + j * 40} 0l-${10 - j * 2} 40h20l${10 - j * 2}-40z" fill="${b}" opacity=".85"/>`).join("")}<rect x="10" y="40" width="180" height="110" fill="#c9a26b" opacity=".35"/><rect x="0" y="120" width="200" height="30" fill="#8a5a3a"/>${[0, 1, 2, 3, 4, 5].map((j) => `<circle cx="${20 + j * 32}" cy="112" r="11" fill="${["#ffb347", "#e5533d", "#9ccc65", "#ffd34d"][(j + k) % 4]}"/>`).join("")}</g>`).join("")}
    <rect x="0" y="196" width="900" height="64" fill="#b8955e"/>${pessoa(470, 74, { roupa: "#c0392b", faixa: "#ffd34d" })}</svg>`;
  C.mitra3 = (P) => `<svg viewBox="0 0 900 260" aria-label="cenário: festa com lamparinas e pipas"><defs><linearGradient id="m3c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24204a"/><stop offset="1" stop-color="#5a3a6b"/></linearGradient></defs>
    <rect width="900" height="260" fill="url(#m3c)"/>${pipa(140, 30, "#e5533d", 0)}${pipa(300, 50, "#ffd34d", 1.2)}${pipa(720, 26, "#9ccc65", 2.1)}
    <rect x="80" y="120" width="300" height="80" fill="#8a5a6b"/><rect x="560" y="110" width="280" height="90" fill="#7a4a5a"/><path d="M70 120h320l-20-24H90zM550 110h300l-20-24H570z" fill="#4a2a3a"/>
    <rect x="0" y="198" width="900" height="62" fill="#3a2a3a"/>${Array.from({ length: 16 }, (_, k) => lamparina(30 + k * 56, 198, .9)).join("")}
    ${pessoa(470, 74, { roupa: "#f2c14e", faixa: "#e5533d", tilak: "#d9442b" })}</svg>`;

  C.VARIANTES = { nadi: ["nadi1", "nadi2", "nadi3"], asrama: ["asrama1", "asrama2", "asrama3"], mitra: ["mitra1", "mitra2", "mitra3"] };
  window.SIM = window.SIM || {};
  SIM.saConvCenas = C;
})();
