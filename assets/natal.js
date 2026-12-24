/* Enfeites de Natal na tela inicial (pedido do autor, 24/12/2026: "faz os que você recomenda").
   Só de 20/12 a 06/01 (data do computador). Neve caindo atrás da interface (canvas com pointer-events: none)
   e um gorro em cima da figura central. Desenhos do site. Com "reduzir movimento", a neve fica parada.
   Dá para desligar no painel "Personalizar" (seção Aparência do site): jarvis:natal = "off". */
(function () {
  "use strict";
  const J = window.JARVIS || (window.JARVIS = {});
  const K = "jarvis:natal";
  const reduz = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  /* época: 20 de dezembro a 6 de janeiro, inclusive */
  const epoca = (d) => { d = d || (window.__natalData ? new Date(window.__natalData) : new Date()); /* __natalData: só para teste */ const m = d.getMonth() + 1, dia = d.getDate(); return (m === 12 && dia >= 20) || (m === 1 && dia <= 6); };
  const desligado = () => { try { return localStorage.getItem(K) === "off"; } catch (e) { return false; } };
  const ativo = () => epoca() && !desligado();

  const GORRO = `<svg class="jv-gorro" viewBox="0 0 120 100" aria-hidden="true">
    <path d="M14 78 C 30 40, 58 14, 92 22 C 104 25, 110 36, 104 50 C 98 40, 86 36, 74 42 C 70 56, 74 68, 82 78 Z" fill="#d23b3b"/>
    <path d="M14 78 C 30 40, 58 14, 92 22 C 80 24, 60 40, 46 78 Z" fill="#b02a2a" opacity=".55"/>
    <rect x="6" y="72" width="84" height="18" rx="9" fill="#f4f1ea"/>
    <circle cx="104" cy="54" r="10" fill="#f4f1ea"/>
  </svg>`;

  function neve(onde) {
    if (!onde || onde.querySelector(".jv-neve")) return;
    const cv = document.createElement("canvas"); cv.className = "jv-neve"; cv.setAttribute("aria-hidden", "true");
    const ceu = onde.querySelector(".jv-ceu"); if (ceu) ceu.after(cv); else onde.prepend(cv);
    const ctx = cv.getContext("2d"); if (!ctx) return;
    let W = 0, H = 0, fl = [], raf = 0, ult = 0;
    const semente = (n) => () => ((n = (n * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    function monta() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const r = semente(11), n = Math.round(Math.min(140, Math.max(50, (W * H) / 11000)));
      fl = Array.from({ length: n }, () => ({ x: r() * W, y: r() * H, raio: 0.8 + r() * 2.2, v: 18 + r() * 34, f: r() * 6.28, a: 0.35 + r() * 0.5 }));
    }
    function desenha(t) {
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = "#ffffff";
      for (const p of fl) { ctx.globalAlpha = p.a; ctx.beginPath(); ctx.arc(p.x + Math.sin(p.f + t * 0.0008) * 6, p.y, p.raio, 0, 6.2832); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    function passo(t) {
      if (!document.body.contains(cv)) { cancelAnimationFrame(raf); window.removeEventListener("resize", onRes); return; }
      if (document.querySelector(".anim-acesso.cheia")) { ult = t; raf = requestAnimationFrame(passo); return; } /* como o céu: não rouba quadros da animação de tela cheia */
      const dt = Math.min(0.05, ult ? (t - ult) / 1000 : 0); ult = t;
      for (const p of fl) { p.y += p.v * dt; if (p.y > H + 4) { p.y = -4; } }
      desenha(t); J._neveQuadros = (J._neveQuadros || 0) + 1; raf = requestAnimationFrame(passo);
    }
    const onRes = () => { monta(); desenha(0); };
    monta(); window.addEventListener("resize", onRes); desenha(0);
    if (reduz()) return; /* reduzir movimento: neve parada */
    raf = requestAnimationFrame(passo);
  }

  function gorro(jv) {
    const ilu = jv && jv.querySelector(".jv-ilu"); if (!ilu || ilu.querySelector(".jv-gorro")) return;
    ilu.insertAdjacentHTML("beforeend", GORRO);
  }

  /* a figura central é redesenhada (innerHTML) quando a pessoa troca de figura: o gorro volta junto */
  const desenha0 = J.desenhaFigura;
  if (desenha0 && !desenha0._natal) { J.desenhaFigura = function (ilu) { const r = desenha0.apply(this, arguments); if (ativo() && ilu) { const jv = ilu.closest(".jv"); if (jv) gorro(jv); } return r; }; J.desenhaFigura._natal = true; }

  J.natal = {
    epoca, ativo, desligado,
    poe: (liga) => { try { if (liga) localStorage.removeItem(K); else localStorage.setItem(K, "off"); } catch (e) {} const jv = document.querySelector(".jv"); if (!jv) return; if (liga) J.natal.enfeita(jv); else jv.querySelectorAll(".jv-neve, .jv-gorro").forEach((x) => x.remove()); },
    enfeita: (jv) => { if (!jv || !ativo()) return; neve(jv); gorro(jv); },
  };
})();
