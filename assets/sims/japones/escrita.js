/* Japonês · núcleo da escrita (SIM.ja): kana, moras, leitura em letras latinas (Hepburn) e figuras.
   Nenhuma letra, leitura ou palavra é escrita aqui: tudo vem de SIM.JA (assets/sims/japones/dados.js, GERADO).
   A regra de leitura (Z.romaji) é MODELO e se mede: Z.placarRomaji() compara, na hora, com as palavras que a fonte traz com a leitura.
   A mesma regra existe no gerador (tools/japones/gera-japones.py), que não grava se ela errar onde não pode errar. */
(function () {
  "use strict";
  const SIM = (window.SIM = window.SIM || {});
  const J = () => SIM.JA;
  const Z = (SIM.ja = {});
  const JA = (Z.FONTE = "'Noto Sans JP','Hiragino Sans','Yu Gothic','Meiryo',sans-serif");
  const cp = (c) => c.charCodeAt(0);
  Z.ehHira = (c) => cp(c) >= 0x3041 && cp(c) <= 0x3096;
  Z.ehKata = (c) => cp(c) >= 0x30a1 && cp(c) <= 0x30fa;
  Z.ehKana = (s) => [...String(s)].every((c) => Z.ehHira(c) || Z.ehKata(c) || c === "ー");
  /* troca de escrita, letra por letra (as duas tabelas ficam a 0x60 uma da outra no Unicode; o gerador confere isso contra a fonte) */
  Z.paraHira = (s) => [...String(s)].map((c) => (cp(c) >= 0x30a1 && cp(c) <= 0x30f6 ? String.fromCharCode(cp(c) - 0x60) : c)).join("");
  Z.paraKata = (s) => [...String(s)].map((c) => (Z.ehHira(c) ? String.fromCharCode(cp(c) + 0x60) : c)).join("");
  Z.temKata = (s) => [...String(s)].some(Z.ehKata);
  /* entrada da tabela (aceita hiragana ou katakana) */
  Z.de = (k) => { const h = Z.paraHira(k); return J().KANA.find((x) => x.h === h) || null; };
  Z.hoje = () => J().KANA.filter((x) => x.obs !== "antiga");
  Z.simples = () => J().KANA.filter((x) => x.tipo === "base" && x.obs !== "antiga");
  /* corta uma palavra em moras escritas: ゃ ゅ ょ pequenos grudam na letra de antes; っ, ん e ー são moras sozinhas */
  /* combinações estendidas do katakana (ティ, ファ, チェ…): tabela da fonte, SIM.JA.EXT; a vogal pequena gruda na letra de antes só se o par está na tabela */
  let _ext = null; const EXT = () => _ext || (_ext = Object.fromEntries((J().EXT || []).map((x) => [x.k, x.r])));
  Z.ext = (m) => EXT()[m] || null;
  Z.moras = (s) => { const m = []; for (const c of String(s)) { if ("ゃゅょャュョ".includes(c) && m.length) m[m.length - 1] += c; else if ("ァィゥェォヮ".includes(c) && m.length && EXT()[m[m.length - 1] + c]) m[m.length - 1] += c; else m.push(c); } return m; };
  Z.tipoMora = (m) => { const h = Z.paraHira(m); return EXT()[m] ? "ext" : h === "っ" ? "dobra" : h === "ん" ? "n" : m === "ー" ? "longa" : h.length === 2 ? "comb" : (Z.de(h) || {}).tipo || "?"; };
  const MAC = { a: "ā", i: "ī", u: "ū", e: "ē", o: "ō" };
  /* leitura em letras latinas. junta = true: junta as vogais que a fonte diz formarem som longo (a+a, u+u, e+e, o+o, o+u) quando a palavra
     está em hiragana; em katakana, vogal longa só com ー. Devolve também os passos, mora por mora. null = letra fora da tabela. */
  Z.leitura = (kana, junta = true) => { const kata = Z.temKata(kana), mor = Z.moras(kana), hs = mor.map(Z.paraHira), out = [], passos = []; let dobra = false;
    for (let i = 0; i < mor.length; i++) { const h = hs[i];
      if (h === "っ") { dobra = true; passos.push({ m: mor[i], r: "", t: "dobra" }); continue; }
      if (h === "ー") { if (!out.length) return null; const v = out[out.length - 1].slice(-1); out[out.length - 1] = out[out.length - 1].slice(0, -1) + (MAC[v] || v); passos.push({ m: mor[i], r: "", t: "longa" }); continue; }
      if (h === "ん") { const px = i + 1 < hs.length ? Z.de(hs[i + 1]) : null, r = px && px.obs !== "antiga" && "aiueoy".includes(px.r[0]) ? "n'" : "n"; out.push(r); passos.push({ m: mor[i], r, t: "n" }); continue; }
      const X = EXT()[mor[i]], K = X ? null : Z.de(h); if (!X && (!K || K.obs === "antiga")) return null; let r = X || K.r, t = X ? "ext" : K.tipo;
      if (dobra) { r = (r.startsWith("ch") ? "t" : r[0]) + r; dobra = false; t = "dobrada"; }
      if (junta && !kata && "あいうえお".includes(h) && out.length) { const a = out[out.length - 1].slice(-1);
        if ((a === r && "aueo".includes(a)) || (a === "o" && r === "u")) { out[out.length - 1] = out[out.length - 1].slice(0, -1) + MAC[a]; passos.push({ m: mor[i], r: "", t: "junta" }); continue; } }
      out.push(r); passos.push({ m: mor[i], r, t }); }
    return { r: out.join(""), passos }; };
  Z.romaji = (kana, junta = true) => { const l = Z.leitura(kana, junta); return l ? l.r : null; };
  /* palavras que a fonte traz com a leitura */
  Z.ex = (g) => J().EX.filter((e) => !g || (Array.isArray(g) ? g.includes(e.g) : e.g === g));
  Z.GRUPOS = { longa_mesmo: "vogal longa, no mesmo pedaço da palavra", longa_sep: "duas vogais de pedaços diferentes", outras: "outras vogais vizinhas", emprest: "palavra emprestada com ー", emprest_sep: "palavra emprestada, vogais vizinhas", n: "o ん", sokuon: "consoante dobrada (っ)" };
  Z.confere = (e, junta = true) => Z.romaji(e.k, junta) === e.r.toLowerCase();
  /* placar da regra, calculado na hora: por grupo, quantas leituras da fonte a regra refaz juntando as vogais e sem juntar */
  Z.placarRomaji = () => { const o = {}; let a = 0, b = 0, n = 0; Object.keys(Z.GRUPOS).forEach((g) => { const l = Z.ex(g), x = l.filter((e) => Z.confere(e, true)).length, y = l.filter((e) => Z.confere(e, false)).length; o[g] = [x, y, l.length]; a += x; b += y; n += l.length; }); o.total = [a, b, n]; o.erra = Z.ex().filter((e) => !Z.confere(e, true)).map((e) => e.k); return o; };

  /* ---------- texto e figuras ---------- */
  Z.jp = (t, tam) => `<span lang="ja" style="font-family:${JA};font-size:${tam || "1.2em"}">${t}</span>`;
  Z.alts = (certo, erradas, p) => SIM.alt5(certo, [...new Set(erradas)].filter((e) => e !== certo), p);
  const svg = (D, W, H, s) => (D ? D.svg(W, H, s, "figura") : `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;display:block;margin:0 auto">${s}</svg>`);
  /* cartão com texto em japonês (t) e uma linha pequena embaixo (sub) */
  Z.cartao = (t, sub, D, o = {}) => { const n = [...String(t)].length, f = o.f || Math.min(58, Math.floor(440 / Math.max(n, 4))), H = o.h || 126;
    return svg(D, 560, H, `<rect x="30" y="8" width="500" height="${H - 34}" rx="12" style="fill:var(--card2);stroke:var(--line)"/><text x="280" y="${(H - 34) / 2 + 8 + f * 0.36}" text-anchor="middle" lang="ja" style="font:500 ${f}px ${JA};fill:var(--ink)">${t}</text>` + (sub ? `<text x="280" y="${H - 8}" text-anchor="middle" style="font:500 12.5px Inter,system-ui,sans-serif;fill:var(--ink2)">${sub}</text>` : "")); };
  /* fileira de casas (moras ou letras); o.leit = textos embaixo; o.marca = índices destacados; o.lat = índices cujo texto é latino */
  Z.casas = (ps, D, o = {}) => { const n = ps.length, compr = Math.max(...ps.map((p) => [...String(p)].length)), rot = o.leit ? Math.max(...o.leit.map((l) => String(l).length)) * 7.8 + 10 : 0, w = Math.min(Math.floor(500 / n), Math.max(76, compr * 34, rot)), x0 = (560 - n * w) / 2, H = o.leit ? 104 : 80; let s = "";
    ps.forEach((p, i) => { const marc = (o.marca || []).includes(i), lat = (o.lat || []).includes(i) || /^[\x20-\x7eāīūēō?+=→·]+$/.test(String(p)), tam = Math.min(32, (w - 12) / Math.max(1, [...String(p)].length * (lat ? 0.62 : 1.02)));
      s += `<rect x="${x0 + i * w + 3}" y="8" width="${w - 6}" height="60" rx="9" style="fill:${marc ? "color-mix(in srgb,var(--mod) 26%,var(--card2))" : "var(--card2)"};stroke:${marc ? "var(--mod)" : "var(--line)"}"/><text x="${x0 + i * w + w / 2}" y="${38 + tam * 0.36}" text-anchor="middle" ${lat ? "" : 'lang="ja"'} style="font:${lat ? 600 : 500} ${tam.toFixed(1)}px ${lat ? "Inter,system-ui,sans-serif" : JA};fill:var(--ink)">${p}</text>` +
        (o.leit ? `<text x="${x0 + i * w + w / 2}" y="90" text-anchor="middle" style="font:600 13px Inter,system-ui,sans-serif;fill:var(--ink2)">${o.leit[i]}</text>` : ""); });
    return svg(D, 560, H, s); };
  /* a palavra cortada em moras, com a leitura de cada pedaço embaixo ("?" se esconde) */
  Z.figMoras = (kana, D, o = {}) => { const l = Z.leitura(kana, o.junta !== false), ms = Z.moras(kana); return Z.casas(ms, D, { leit: ms.map((m, i) => (o.esconde ? "?" : l ? (l.passos[i].r || { dobra: "dobra a próxima", longa: "alonga", junta: "alonga" }[l.passos[i].t] || "") : "?")), marca: o.marca }); };

  /* ---------- som: só com voz japonesa do navegador ---------- */
  Z.vozes = () => { try { return (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter((v) => /^ja(\b|[-_])/i.test(v.lang || "")); } catch (e) { return []; } };
  Z.fala = (txt) => { const vs = Z.vozes(); if (!vs.length) return false; let cfg = {}; try { cfg = JSON.parse(localStorage.getItem("jap:voz") || "{}") || {}; } catch (e) {}
    try { const u = new SpeechSynthesisUtterance(txt), v = vs.find((x) => x.name === cfg.nome) || vs[0]; u.voice = v; u.lang = v.lang; u.rate = cfg.vel || 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); Z._dito = txt; return true; } catch (e) { return false; } };
  /* botão "ouvir" dentro de um laboratório: devolve o HTML; Z.ligaOuvir(el) liga todos os de dentro de el */
  Z.btOuvir = (txt) => `<button class="bt peq" type="button" data-ouvir="${txt}">ouvir</button>`;
  Z.ligaOuvir = (el, aviso) => el.querySelectorAll("[data-ouvir]").forEach((b) => { if (b.dataset.ligado) return; b.dataset.ligado = "1"; b.addEventListener("click", () => { if (!Z.fala(b.dataset.ouvir) && aviso) aviso.textContent = "Este navegador não tem voz japonesa instalada. O site não lê japonês com voz de outra língua."; }); });
})();
