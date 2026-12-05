// PRI01: o crivo do laboratório é comparado com a divisão por tentativa escrita aqui, para todo N de 30 a 200 e toda etapa; a contagem é refeita à parte.
module.exports = async (p, ok) => {
  const r = await p.evaluate(() => { const primo = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
    const u = SIM.olCrivo._ult, ruins = []; let n = 0;
    for (let N = 30; N <= 200; N++) { const us = []; for (let q = 2; q * q <= N; q++) if (primo(q)) us.push(q);
      for (let k = 0; k <= us.length; k++) { u.poe({ N, k }); const s = u.est(); n++; const feitos = us.slice(0, k);
        // à parte: de pé = números de 2 a N que não são múltiplos próprios de nenhum primo já usado
        const vivos = []; for (let x = 2; x <= N; x++) if (!feitos.some((q) => x % q === 0 && x !== q)) vivos.push(x);
        if (s.kmax !== us.length || s.vivos.join() !== vivos.join() || s.riscados !== N - 1 - vivos.length || s.completo !== (k === us.length)) ruins.push(`N=${N} k=${k}`);
        if (k === us.length && (vivos.some((x) => !primo(x)) || s.pi !== vivos.length)) ruins.push(`fim N=${N}`);
        if (k < us.length && k > 0 && !vivos.some((x) => !primo(x)) && N >= us[k] * us[k]) ruins.push(`cedo N=${N} k=${k}`); } }
    // a tela
    u.poe({ N: 100, k: 4 }); const cel = (e) => document.querySelectorAll(`#lab-crivo [data-e=${e}]`).length, t100 = [cel('primo'), cel('risc'), cel('um'), cel('vivo')], lt = document.querySelector('#lab-crivo .leitor').textContent, st = document.querySelector('#lab-crivo .status').textContent;
    u.poe({ N: 100, k: 1 }); const t1 = [cel('primo'), cel('risc'), cel('vivo')], st1 = document.querySelector('#lab-crivo .status').textContent, e91 = document.querySelector('#lab-crivo [data-n="91"]').dataset.e, e90 = document.querySelector('#lab-crivo [data-n="90"]').dataset.e;
    u.poe({ N: 30, k: 6 }); const k30 = u.est();
    const sN = document.querySelector('#lab-crivo [data-v=N]'); sN.value = '120'; sN.dispatchEvent(new Event('input', { bubbles: true })); const sk = document.querySelector('#lab-crivo [data-v=k]'); sk.value = '4'; sk.dispatchEvent(new Event('input', { bubbles: true })); const d = u.est(); u.poe({ N: 100, k: 0 });
    return { ruins, n, t100, lt, st, t1, st1, e91, e90, k30: [k30.k, k30.kmax, k30.pi], d: [d.N, d.k, d.completo, d.pi] }; });
  // até 100: 25 primos, 74 riscados, o número 1 à parte; com só o 2 feito: 49 riscados (pares de 4 a 100) e 49 de pé além do 2
  ok(r.ruins.length === 0 && r.n > 700 && r.t100.join() === '25,74,1,0' && /π\(N\)25/.test(r.lt) && /2, 3, 5, 7/.test(r.lt) && /todos os primos até 100/.test(r.st) && r.t1.join() === '1,49,49' && /é <b>3<\/b>|menor número de pé ainda não usado é 3/.test(r.st1) && /3² = 9/.test(r.st1) && r.e91 === 'vivo' && r.e90 === 'risc' && r.k30.join() === '3,3,10' && r.d.join() === '120,4,true,30',
    `laboratório do crivo: nas ${r.n} combinações de N (30 a 200) e etapa, os números de pé, os riscados e o número de etapas batem com a divisão por tentativa feita à parte; no fim sobram só primos, e antes do fim ainda há composto de pé; até 100 a tela mostra 25 primos e 74 riscados; os dois controles funcionam` + (r.ruins.length ? ' → ' + r.ruins.slice(0, 5).join('; ') : ''));
  const t = await p.evaluate(() => { const primo = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }, mdc = (a, b) => (b ? mdc(b, a % b) : a);
    const u = SIM.olContaPrimos._ult, ruins = []; let n = 0; const ps = []; for (let x = 2; x <= 10000; x++) if (primo(x)) ps.push(x);
    for (const X of [100, 200, 500, 1000, 2500, 5000, 7700, 10000]) for (let m = 3; m <= 12; m++) { u.poe({ X, m }); const s = u.est(); n++; const at = ps.filter((q) => q <= X), cl = Array(m).fill(0); at.forEach((q) => cl[q % m]++);
      let g = 0, gp = 2; for (let i = 0; i + 1 < at.length; i++) if (at[i + 1] - at[i] > g) { g = at[i + 1] - at[i]; gp = at[i]; }
      const fora = at.filter((q) => m % q === 0).length;
      if (s.X !== X || s.pi !== at.length || Math.abs(s.aprox - X / Math.log(X)) > 1e-9 || s.classes.join() !== cl.join() || s.lac.g !== g || s.lac.p !== gp || s.foraCop !== fora || s.coprimos.some((a) => mdc(a, m) !== 1)) ruins.push(`X=${X} m=${m}`); }
    u.poe({ X: 1000, m: 4 }); const e = u.est(), lt = document.querySelector('#lab-conta .leitor').textContent, st = document.querySelector('#lab-conta .status').textContent, barras = document.querySelectorAll('#lab-conta rect[data-r]').length, esc = document.querySelector('#lab-conta [data-g=esc]').getAttribute('d').length;
    u.poe({ X: 10000, m: 10 }); const e2 = u.est(), lt2 = document.querySelector('#lab-conta .leitor').textContent;
    const sc = document.querySelector('#lab-conta [data-v=c]'); sc.value = '1'; sc.dispatchEvent(new Event('input', { bubbles: true })); const d = u.est(); u.poe({ X: 1000, m: 4 });
    return { ruins, n, e: [e.pi, e.classes.join(' '), e.lac.g, e.lac.p, e.foraCop], lt, st, barras, esc, e2: [e2.pi, e2.classes.join(' '), e2.lac.g, e2.lac.p, e2.razao.toFixed(3)], lt2, d: [d.X, d.pi] }; });
  // conferido em Python: π(1000) = 168, classes módulo 4: 0, 80, 1, 87; π(10⁴) = 1229, razão 1,132, maior lacuna 36 (de 9551 a 9587); módulo 10: 0 40 1 42 0 1 0 46 0 38 até 1000 (não usado aqui)
  ok(t.ruins.length === 0 && t.n === 80 && t.e.join('|') === '168|0 80 1 87|20|887|1' && /π\(x\)168/.test(t.lt) && /144,8/.test(t.lt) && /1,161/.test(t.lt) && /não demonstrado aqui/.test(t.st) && t.barras === 4 && t.esc > 200 && t.e2[0] === 1229 && t.e2[2] === 36 && t.e2[3] === 9551 && t.e2[4] === '1.132' && /9\.551 a 9\.587/.test(t.lt2) && t.d.join() === '100,25',
    `laboratório da contagem: em ${t.n} combinações de x e de módulo, π(x), x / ln x, as classes de resto e a maior lacuna batem com a contagem feita à parte por divisão por tentativa; π(1000) = 168 com 80 primos 4k + 1 e 87 primos 4k + 3; π(10 000) = 1229, razão 1,132 e maior lacuna 36; o texto diz que o teorema é só enunciado` + (t.ruins.length ? ' → ' + t.ruins.slice(0, 5).join('; ') : ''));
};
