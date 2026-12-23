/* Figuras centrais da tela inicial (β 3.9). CADASTRO: para acrescentar uma figura, acrescente um objeto em FIGURAS.
   Campos: id (único e permanente: fica salvo em jarvis:figura), nome (aparece no painel da engrenagem), padrao (só uma),
   svg(uid) → um <svg> com viewBox "-160 -130 320 260" (uid serve para ids internos: a miniatura do painel usa outro),
   quadro(sv, t) → desenha o instante t (em segundos de figura: já vem multiplicado pela velocidade escolhida).
   Estilo: arame luminoso, sem preenchimento pesado. Cores SEMPRE com var(--fg1), var(--fg2), var(--fg3): elas acompanham
   a cor do tema (o degradê do título) ou a cor escolhida no painel. */
(function () {
  "use strict";
  const f1 = (v) => v.toFixed(1);
  /* ---------- planeta com anel (o desenho original do Lucas: "fica rodando") ---------- */
  const R = 92, MERIDIANOS = 6, GIRO = Math.PI / 9, ORBITA = (2 * Math.PI) / 7;
  const planeta = {
    id: "planeta", nome: "Planeta com anel", padrao: true,
    svg(uid) {
      let mer = "", lat = "";
      for (let k = 0; k < MERIDIANOS; k++) mer += `<ellipse cx="0" cy="0" rx="${R}" ry="${R}" class="jv-mer"/>`;
      [-60, -30, 0, 30, 60].forEach((g) => { const y = R * Math.sin((g * Math.PI) / 180), rx = R * Math.cos((g * Math.PI) / 180); lat += `<ellipse cx="0" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(rx * 0.16)}" class="jv-lat"/>`; });
      return `<svg class="jv-fig jv-globo" viewBox="-160 -130 320 260" role="img" aria-label="Planeta girando com um anel em órbita">
        <defs><radialGradient id="luz-${uid}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="var(--fg3)" stop-opacity=".22"/><stop offset="1" stop-color="var(--fg2)" stop-opacity="0"/></radialGradient></defs>
        <g transform="rotate(-23)"><circle r="${R}" fill="url(#luz-${uid})" class="jv-borda"/>${lat}${mer}
        <g transform="rotate(18)"><ellipse rx="150" ry="34" class="jv-anel"/><circle r="5" cx="150" cy="0" class="jv-lua"/></g></g></svg>`;
    },
    quadro(sv, t) {
      sv.querySelectorAll(".jv-mer").forEach((e, k) => e.setAttribute("rx", f1(R * Math.abs(Math.cos((k * Math.PI) / MERIDIANOS + GIRO * t)))));
      const a = ORBITA * t, lua = sv.querySelector(".jv-lua");
      lua.setAttribute("cx", f1(150 * Math.cos(a))); lua.setAttribute("cy", f1(34 * Math.sin(a)));
      lua.style.opacity = Math.sin(a) < 0 && Math.abs(150 * Math.cos(a)) < R ? 0.3 : 1; /* atrás do planeta fica apagadinha */
    },
  };
  /* ---------- galáxia espiral: dois braços em espiral logarítmica (r = a·e^(bφ)), estrelas ao longo deles e núcleo brilhante ----------
     O desenho dos braços gira como um corpo rígido (é o "padrão" de onda de densidade, que gira com velocidade própria). */
  const A0 = 11, B0 = 0.22, PHI = 3.6 * Math.PI;
  const espiral = (fase, dr = 0) => { let d = ""; for (let k = 0; k <= 120; k++) { const p = (k / 120) * PHI, r = A0 * Math.exp(B0 * p) + dr; d += (k ? "L" : "M") + f1(r * Math.cos(p + fase)) + " " + f1(r * Math.sin(p + fase)); } return d; };
  let semente = 7; const aleat = () => ((semente = (semente * 16807) % 2147483647) / 2147483647); /* sorteio fixo: as estrelas são sempre as mesmas */
  const ESTRELAS = []; for (let b = 0; b < 2; b++) for (let k = 0; k < 34; k++) { const p = 0.3 + aleat() * (PHI - 0.4), r = A0 * Math.exp(B0 * p), j = (aleat() - 0.5) * 0.35 * r; ESTRELAS.push([(r + j) * Math.cos(p + b * Math.PI), (r + j) * Math.sin(p + b * Math.PI), 0.7 + aleat() * 1.3]); }
  for (let k = 0; k < 26; k++) { const a = aleat() * 2 * Math.PI, r = 24 + aleat() * 132; ESTRELAS.push([r * Math.cos(a), r * Math.sin(a), 0.5 + aleat() * 0.8]); }
  const galaxia = {
    id: "galaxia", nome: "Galáxia espiral",
    svg(uid) {
      return `<svg class="jv-fig jv-galaxia" viewBox="-160 -130 320 260" role="img" aria-label="Galáxia espiral girando devagar">
        <defs><radialGradient id="nuc-${uid}"><stop offset="0" stop-color="var(--fg3)" stop-opacity=".9"/><stop offset=".35" stop-color="var(--fg2)" stop-opacity=".35"/><stop offset="1" stop-color="var(--fg2)" stop-opacity="0"/></radialGradient></defs>
        <g transform="rotate(-18) scale(1 .6)"><g class="jv-gal-gira">
          <path d="${espiral(0)}" class="jv-braco"/><path d="${espiral(Math.PI)}" class="jv-braco"/>
          <path d="${espiral(0.32, -3)}" class="jv-braco2"/><path d="${espiral(Math.PI + 0.32, -3)}" class="jv-braco2"/>
          ${ESTRELAS.map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r.toFixed(2)}" class="jv-estrela"/>`).join("")}
          <circle r="34" fill="url(#nuc-${uid})"/><circle r="4.5" class="jv-nucleo"/></g></g></svg>`;
    },
    quadro(sv, t) { sv.querySelector(".jv-gal-gira").setAttribute("transform", `rotate(${f1((-8 * t) % 360)})`); },
  };
  /* ---------- buraco negro (β 4.4: o MESMO desenho da animação do ADM; window.BURACO é usado pelas duas) ----------
     Disco de acreção: faixa contínua desfocada (gás quente) + riscos finos girando na velocidade de Kepler (Ω ∝ r^-1,5, os de dentro
     mais rápidos); anel de fótons; a parte de trás do disco curvada por cima da sombra (lente gravitacional) e um arco fraco por baixo.
     Cores fixas, quentes (como na animação); a "cor própria" do painel gira o matiz inteiro (filtro hue-rotate). */
  const CORES_BN = ["#fff7e0", "#ffe08a", "#ffc04d", "#ff9a2e", "#ff7a1a", "#e85a10", "#b83a08"];
  const velBN = (rx, R) => 190 / Math.pow(rx / R, 1.5);
  const BURACO = (window.BURACO = {
    /* centro (x, y), raio do horizonte R, instante t (s), brilho b (0…1), uid = sufixo dos ids internos (cada desenho na página usa um) */
    svg(x, y, R, t, b, uid = "a") {
      const meia = (lado) => `<g clip-path="url(#bn-${lado}-${uid})"><g style="filter:url(#bn-f-${uid})">` + Array.from({ length: 10 }, (_, k) => { const rx = R * (1.28 + 0.19 * k), c = CORES_BN[Math.min(6, Math.round(k * 0.7))];
          return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(rx * 0.24)}" style="fill:none;stroke:${c};stroke-width:${f1(R * 0.22)};opacity:${(b * 0.5 * (1 - k / 11)).toFixed(2)}"/>`; }).join("") + `</g>` +
        CORES_BN.map((c, k) => { const rx = R * (1.35 + 0.27 * k), v = velBN(rx, R);
          return `<ellipse class="bn-risco" data-v="${f1(v)}" cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(rx * 0.24)}" style="fill:none;stroke:${k < 2 ? "#fffaf0" : c};stroke-width:${f1(Math.max(1, R * 0.07))};stroke-linecap:round;stroke-dasharray:${f1(rx * 0.55)} ${f1(rx * 0.22)} ${f1(rx * 0.18)} ${f1(rx * 0.3)};stroke-dashoffset:${f1(-t * v)};opacity:${(b * 0.75 * (1 - 0.08 * k)).toFixed(2)}"/>`; }).join("") + `</g>`;
      return `<defs><radialGradient id="bn-g-${uid}"><stop offset="0" stop-color="#ffd27a" stop-opacity="${(0.6 * b).toFixed(2)}"/><stop offset=".45" stop-color="#ff9a2e" stop-opacity="${(0.22 * b).toFixed(2)}"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
          <clipPath id="bn-cima-${uid}"><rect x="${f1(x - R * 6)}" y="${f1(y - R * 6)}" width="${f1(R * 12)}" height="${f1(R * 6)}"/></clipPath><clipPath id="bn-baixo-${uid}"><rect x="${f1(x - R * 6)}" y="${f1(y)}" width="${f1(R * 12)}" height="${f1(R * 6)}"/></clipPath>
          <filter id="bn-f-${uid}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${f1(Math.max(0.6, R * 0.07))}"/></filter></defs>
        <circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R * 4.2)}" style="fill:url(#bn-g-${uid})"/>
        ${meia("cima")}
        <ellipse cx="${f1(x)}" cy="${f1(y - R * 0.05)}" rx="${f1(R * 1.5)}" ry="${f1(R * 1.26)}" clip-path="url(#bn-cima-${uid})" style="fill:none;stroke:#ffd27a;stroke-width:${f1(R * 0.24)};opacity:${(0.85 * b).toFixed(2)};filter:url(#bn-f-${uid})"/>
        <ellipse cx="${f1(x)}" cy="${f1(y + R * 0.03)}" rx="${f1(R * 1.3)}" ry="${f1(R * 1.12)}" clip-path="url(#bn-baixo-${uid})" style="fill:none;stroke:#ffb04d;stroke-width:${f1(R * 0.1)};opacity:${(0.55 * b).toFixed(2)}"/>
        <circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}" style="fill:#000"/>
        <circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(R * 1.05)}" style="fill:none;stroke:#fff3cf;stroke-width:${f1(Math.max(1.2, R * 0.035))};opacity:${(0.5 + 0.5 * b).toFixed(2)}"/>
        ${meia("baixo")}`;
    },
    /* gira um desenho já montado (só mexe nos riscos: barato para a figura que roda o tempo todo) */
    gira(raiz, t) { raiz.querySelectorAll(".bn-risco").forEach((e) => { e.style.strokeDashoffset = f1(-t * +e.dataset.v); }); },
  });
  /* β 4.6: a figura tem DUAS formas. Normal = o buraco negro de arame (β 3.9), nas cores do tema, como as outras figuras.
     Com o título DOURADO do ADM = o buraco negro realista da animação. Ao ligar ou tirar o dourado, J.trocaBuraco faz a transição
     (o de agora gira e encolhe até sumir num clarão; o outro nasce do centro e cresce passando um pouco do tamanho). */
  const ANEIS = [60, 76, 94, 114, 136];
  const per = (rx, ry) => 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2);
  const arame = (uid) => `<defs><mask id="mk-${uid}" maskUnits="userSpaceOnUse" x="-160" y="-130" width="320" height="260"><rect x="-160" y="-130" width="320" height="260" fill="#fff"/><path d="M-39 0A39 39 0 0 1 39 0Z" fill="#000"/></mask></defs>
        <g transform="rotate(-10)">
          <path d="M-60 1C-60 -80 60 -80 60 1" class="jv-bn-lente"/><path d="M-60 1C-60 -70 60 -70 60 1" class="jv-bn-lente3"/><path d="M-47 5C-47 52 47 52 47 5" class="jv-bn-lente2"/>
          <circle r="35" class="jv-bn-centro"/><circle r="37.5" class="jv-bn-foton"/>
          <g mask="url(#mk-${uid})">${ANEIS.map((rx, k) => `<ellipse rx="${rx}" ry="${f1(rx * 0.2)}" class="jv-bn-anel" style="stroke-width:${(1.7 - k * 0.2).toFixed(2)};opacity:${(0.95 - k * 0.12).toFixed(2)}" data-l="${f1(per(rx, rx * 0.2))}"/>`).join("")}</g>
        </g>`;
  const buraco = {
    id: "buraconegro", nome: "Buraco negro",
    svg(uid) { const real = !!document.querySelector(".jv.dourado");
      return `<svg class="jv-fig jv-bn${real ? " real" : ""}" viewBox="-160 -130 320 260" role="img" aria-label="Buraco negro com disco de acreção girando"><g class="bn-arame">${arame(uid)}</g><g class="bn-real">${BURACO.svg(0, 0, 40, 2, 0.95, uid)}</g></svg>`; },
    quadro(sv, t) {
      sv.querySelectorAll(".jv-bn-anel").forEach((e, k) => { const rx = ANEIS[k], L = +e.dataset.l, w = 1.4 * Math.pow(ANEIS[0] / rx, 1.5); e.style.strokeDashoffset = f1(-(((w * t) / (2 * Math.PI)) * L) % L); });
      BURACO.gira(sv, t * 0.6);
    },
  };
  /* transição entre as duas formas, em todos os buracos negros da página (figura central e miniatura do painel) */
  const suaveB = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const voltaB = (v) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2); }; /* passa um pouco e volta */
  BURACO.troca = (real, sv) => {
    const lista = sv ? [sv] : [...document.querySelectorAll("svg.jv-bn")];
    lista.forEach((s) => {
      if (s.classList.contains("real") === real || s._trocando) return;
      const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches; if (reduz) { s.classList.toggle("real", real); return; }
      const sai = s.querySelector(real ? ".bn-arame" : ".bn-real"), entra = s.querySelector(real ? ".bn-real" : ".bn-arame");
      const ns = "http://www.w3.org/2000/svg", gid = "bn-cl-" + Math.random().toString(36).slice(2, 8), fl = document.createElementNS(ns, "g"); /* clarão macio: degradê que some nas bordas + um anel */
      fl.innerHTML = `<defs><radialGradient id="${gid}"><stop offset="0" stop-color="#fffbe8" stop-opacity="1"/><stop offset=".35" stop-color="#ffe7a8" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs><circle class="bn-cl-luz" style="fill:url(#${gid})"/><circle class="bn-cl-anel" style="fill:none;stroke:#fff3cf;stroke-width:2"/>`; s.appendChild(fl);
      const luz = fl.querySelector(".bn-cl-luz"), anel = fl.querySelector(".bn-cl-anel");
      s._trocando = true; s.classList.add("trocando"); let t0 = null;
      const q = (agora) => { if (t0 === null) t0 = agora; const t = (agora - t0) / 1000;
        const u = suaveB(t / 0.55), v = suaveB((t - 0.45) / 0.75), c = Math.sin(Math.PI * Math.min(1, t / 0.9));
        sai.setAttribute("transform", `rotate(${f1(220 * u)}) scale(${f1(Math.max(0.001, 1 - u))})`); sai.style.opacity = f1(1 - u);
        entra.setAttribute("transform", `rotate(${f1(-160 * (1 - v))}) scale(${(v > 0 ? voltaB(v) : 0.001).toFixed(3)})`); entra.style.opacity = f1(v);
        luz.setAttribute("r", f1(30 + 110 * suaveB(t / 0.8))); luz.style.opacity = f1(0.8 * c); anel.setAttribute("r", f1(20 + 150 * suaveB(t / 1.0))); anel.style.opacity = f1(0.9 * (1 - suaveB(t / 1.0)));
        if (t < 1.25) requestAnimationFrame(q);
        else { [sai, entra].forEach((g) => { g.removeAttribute("transform"); g.style.opacity = ""; }); fl.remove(); s.classList.toggle("real", real); s.classList.remove("trocando"); s._trocando = false; } };
      requestAnimationFrame(q);
    });
  };
  /* ---------- α 8.5 (ideia 24 do autor): DNA, pêndulo e torii ---------- */
  /* DNA: dupla hélice que gira em torno do eixo vertical. Cada fita é x = A·sen(k·y + φ), profundidade z = cos(k·y + φ);
     a parte de trás é desenhada mais apagada, e os degraus (pares de bases) ligam as duas fitas na mesma altura. */
  const DNA_A = 58, DNA_K = (2 * Math.PI) / 150, DNA_Y0 = -118, DNA_Y1 = 118, DNA_DEG = 15;
  const dna = {
    id: "dna", nome: "DNA (dupla hélice)",
    svg() {
      let deg = ""; for (let y = DNA_Y0 + 6; y <= DNA_Y1 - 6; y += DNA_DEG) deg += `<line class="jv-dna-deg" data-y="${y}" x1="0" y1="${y}" x2="0" y2="${y}"/>`;
      return `<svg class="jv-fig jv-dna" viewBox="-160 -130 320 260" role="img" aria-label="Dupla hélice de DNA girando">${deg}
        <path class="jv-dna-fita a tras"/><path class="jv-dna-fita b tras"/><path class="jv-dna-fita a frente"/><path class="jv-dna-fita b frente"/></svg>`;
    },
    quadro(sv, t) {
      const fase = 0.9 * t, cam = { "a frente": "", "a tras": "", "b frente": "", "b tras": "" };
      for (const [fita, d] of [["a", 0], ["b", Math.PI]]) {
        let ant = null;
        for (let y = DNA_Y0; y <= DNA_Y1; y += 3) {
          const u = DNA_K * y + fase + d, x = DNA_A * Math.sin(u), lado = Math.cos(u) >= 0 ? "frente" : "tras", k = fita + " " + lado;
          cam[k] += (ant === lado ? "L" : "M") + f1(x) + " " + y; ant = lado;
          if (ant !== lado) ant = lado;
        }
      }
      for (const k in cam) { const e = sv.querySelector(".jv-dna-fita." + k.replace(" ", ".")); if (e) e.setAttribute("d", cam[k] || "M0 0"); }
      sv.querySelectorAll(".jv-dna-deg").forEach((e) => { const y = +e.dataset.y, u = DNA_K * y + fase, x = DNA_A * Math.sin(u); e.setAttribute("x1", f1(x)); e.setAttribute("x2", f1(-x)); e.style.opacity = (0.25 + 0.6 * Math.abs(Math.sin(u))).toFixed(2); });
    },
  };
  /* Pêndulo simples com amplitude de 25°, resolvido pela equação EXATA θ'' = −(g/L)·sen θ (Runge-Kutta de 4ª ordem sobre um
     período, guardado numa tabela). O período exato é T = 4K(sen(θ0/2))/ω0, com K pela média aritmético-geométrica:
     T/T0 = 1,01203 para 25° (conferido em Python). O rastro mostra as últimas posições do peso. */
  const PEN_T0 = 2.2, PEN_W = (2 * Math.PI) / PEN_T0, PEN_A = (25 * Math.PI) / 180, PEN_L = 168, PEN_PIVO = -112;
  const agm = (a, b) => { for (let i = 0; i < 40; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return a; };
  const PEN_T = (4 * (Math.PI / (2 * agm(1, Math.cos(PEN_A / 2))))) / PEN_W; /* T = 4K/ω0, K = π/(2·agm(1, cos(θ0/2))) */
  const PEN_N = 600, PEN_TAB = (() => { const h = PEN_T / PEN_N, f = (th, w) => [w, -PEN_W * PEN_W * Math.sin(th)], o = [PEN_A]; let th = PEN_A, w = 0;
    for (let i = 0; i < PEN_N; i++) { const k1 = f(th, w), k2 = f(th + (h / 2) * k1[0], w + (h / 2) * k1[1]), k3 = f(th + (h / 2) * k2[0], w + (h / 2) * k2[1]), k4 = f(th + h * k3[0], w + h * k3[1]);
      th += (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); w += (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); o.push(th); } return o; })();
  const penTheta = (t) => { const u = (((t % PEN_T) + PEN_T) % PEN_T) / PEN_T * PEN_N, i = Math.floor(u), r = u - i; return PEN_TAB[i] * (1 - r) + PEN_TAB[Math.min(i + 1, PEN_N)] * r; };
  const pendulo = {
    id: "pendulo", nome: "Pêndulo",
    svg() {
      const arco = `M${f1(-PEN_L * Math.sin(PEN_A))} ${f1(PEN_PIVO + PEN_L * Math.cos(PEN_A))}A${PEN_L} ${PEN_L} 0 0 0 ${f1(PEN_L * Math.sin(PEN_A))} ${f1(PEN_PIVO + PEN_L * Math.cos(PEN_A))}`;
      return `<svg class="jv-fig jv-pendulo" viewBox="-160 -130 320 260" role="img" aria-label="Pêndulo simples balançando">
        <path d="M-70 ${PEN_PIVO}H70" class="jv-pen-teto"/>${[-60, -40, -20, 0, 20, 40, 60].map((x) => `<path d="M${x} ${PEN_PIVO}l-8 -9" class="jv-pen-teto fino"/>`).join("")}
        <path d="${arco}" class="jv-pen-arco"/><line x1="0" y1="${PEN_PIVO + PEN_L + 26}" x2="0" y2="${PEN_PIVO}" class="jv-pen-eixo"/>
        ${Array.from({ length: 7 }, (_, k) => `<circle r="${(13 - k * 1.4).toFixed(1)}" class="jv-pen-rastro" style="opacity:${(0.3 - k * 0.04).toFixed(2)}"/>`).join("")}
        <line x1="0" y1="${PEN_PIVO}" class="jv-pen-fio"/><circle cx="0" cy="${PEN_PIVO}" r="4" class="jv-pen-pivo"/><circle r="15" class="jv-pen-peso"/></svg>`;
    },
    quadro(sv, t) {
      const pos = (tt) => { const th = penTheta(tt); return [PEN_L * Math.sin(th), PEN_PIVO + PEN_L * Math.cos(th)]; }, [x, y] = pos(t), fio = sv.querySelector(".jv-pen-fio"), peso = sv.querySelector(".jv-pen-peso");
      fio.setAttribute("x2", f1(x)); fio.setAttribute("y2", f1(y)); peso.setAttribute("cx", f1(x)); peso.setAttribute("cy", f1(y));
      sv.querySelectorAll(".jv-pen-rastro").forEach((c, k) => { const [a, b] = pos(t - (k + 1) * 0.05); c.setAttribute("cx", f1(a)); c.setAttribute("cy", f1(b)); });
    },
  };
  pendulo._fis = { T: PEN_T, T0: PEN_T0, theta: penTheta, amp: PEN_A };
  /* Torii: portal japonês em traço simples, com o sol atrás, pétalas caindo e o reflexo ondulando na água. */
  let semP = 11; const aleP = () => ((semP = (semP * 16807) % 2147483647) / 2147483647);
  const PETALAS = Array.from({ length: 11 }, () => ({ x: -150 + aleP() * 300, v: 9 + aleP() * 8, f: aleP() * 6.28, a: 8 + aleP() * 14, g: aleP() * 360 }));
  const torii = {
    id: "torii", nome: "Torii com pétalas",
    svg() {
      return `<svg class="jv-fig jv-torii" viewBox="-160 -130 320 260" role="img" aria-label="Portal torii com o sol atrás e pétalas caindo">
        <circle cx="0" cy="-38" r="46" class="jv-to-sol"/>
        <path d="M-108 -82Q0 -100 108 -82" class="jv-to-kasagi"/><path d="M-96 -70H96" class="jv-to-viga"/><path d="M-82 -48H82" class="jv-to-viga"/>
        <path d="M0 -70V-48" class="jv-to-viga fino"/><path d="M-62 -78V72M62 -78V72" class="jv-to-pilar"/>
        <path d="M-150 76H150" class="jv-to-agua"/><path class="jv-to-reflexo"/>
        ${PETALAS.map(() => `<path d="M0 -4C3 -4 5 -1 4 2C3 4 0 5 0 5C0 5 -3 4 -4 2C-5 -1 -3 -4 0 -4Z" class="jv-to-petala"/>`).join("")}</svg>`;
    },
    quadro(sv, t) {
      sv.querySelectorAll(".jv-to-petala").forEach((e, i) => { const p = PETALAS[i], y = -130 + ((p.v * t + i * 23) % 205), x = p.x + p.a * Math.sin(0.8 * t + p.f); e.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(p.g + 40 * t)})`); });
      let d = ""; for (const xp of [-62, 62]) { d += "M" + xp + " 82"; for (let k = 1; k <= 10; k++) { const y = 82 + k * 4; d += "L" + f1(xp + 2.2 * Math.sin(2.4 * t + k * 0.9)) + " " + y; } }
      sv.querySelector(".jv-to-reflexo").setAttribute("d", d);
    },
  };
  /* Bolo da α 10.0 (centésima versão da alfa): bolo de dois andares em arame luminoso, dez velas com chamas que tremulam e faíscas subindo. */
  let semB = 7; const aleB = () => ((semB = (semB * 16807) % 2147483647) / 2147483647);
  const VELAS = Array.from({ length: 10 }, (_, i) => ({ x: -72 + i * 16, f: aleB() * 6.28, v: 5 + aleB() * 3 }));
  const FAISCAS = Array.from({ length: 14 }, () => ({ x: -90 + aleB() * 180, v: 14 + aleB() * 16, f: aleB() * 100, r: 1 + aleB() * 1.6 }));
  const bolo = {
    id: "bolo", nome: "Bolo com dez velas",
    svg() {
      return `<svg class="jv-fig jv-bolo" viewBox="-160 -130 320 260" role="img" aria-label="Bolo de dois andares com dez velas acesas">
        <ellipse cx="0" cy="104" rx="140" ry="12" class="jv-bo-prato"/>
        <path d="M-120 34V96Q0 116 120 96V34" class="jv-bo-andar"/><ellipse cx="0" cy="34" rx="120" ry="16" class="jv-bo-topo"/>
        <path d="M-120 52Q-100 66 -80 52T-40 52T0 52T40 52T80 52T120 52" class="jv-bo-cobertura"/>
        <path d="M-86 -14V30Q0 46 86 30V-14" class="jv-bo-andar"/><ellipse cx="0" cy="-14" rx="86" ry="12" class="jv-bo-topo"/>
        <path d="M-86 2Q-71 13 -57 2T-29 2T0 2T29 2T57 2T86 2" class="jv-bo-cobertura"/>
        ${VELAS.map((v) => `<path d="M${v.x} -16V-44" class="jv-bo-vela"/><path class="jv-bo-chama" d=""/>`).join("")}
        ${FAISCAS.map(() => `<circle class="jv-bo-faisca" r="1.4"/>`).join("")}</svg>`;
    },
    quadro(sv, t) {
      sv.querySelectorAll(".jv-bo-chama").forEach((e, i) => { const v = VELAS[i], a = 1 + 0.18 * Math.sin(v.v * t + v.f), b = 2.2 * Math.sin(1.7 * v.v * t + v.f), x = v.x, y = -46;
        e.setAttribute("d", `M${f1(x)} ${y}C${f1(x - 5)} ${f1(y - 6 * a)} ${f1(x + b - 1)} ${f1(y - 12 * a)} ${f1(x + b)} ${f1(y - 17 * a)}C${f1(x + b + 1)} ${f1(y - 12 * a)} ${f1(x + 5)} ${f1(y - 6 * a)} ${f1(x)} ${y}Z`); });
      sv.querySelectorAll(".jv-bo-faisca").forEach((e, i) => { const p = FAISCAS[i], k = ((p.v * t + p.f) % 110) / 110, y = -60 - k * 66; e.setAttribute("cx", f1(p.x + 6 * Math.sin(3 * t + i))); e.setAttribute("cy", f1(y)); e.setAttribute("r", f1(p.r * (1 - k) + 0.3)); e.style.opacity = f1(1 - k); });
    },
  };
  const FIGURAS = (window.FIGURAS = [planeta, galaxia, buraco, dna, pendulo, torii, bolo]);
  FIGURAS.porId = (id) => FIGURAS.find((f) => f.id === id) || FIGURAS.find((f) => f.padrao);
})();
