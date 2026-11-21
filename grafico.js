/* =========================================
   HELPMATH — GRÁFICO INTERATIVO
   Zoom (roda do mouse / pinça), arrastar, valor de f(x) ao passar o mouse
   ou tocar, raízes, máximos/mínimos, reta tangente, f'(x), área da integral
   e ponto do limite.
   Uso: HelpMathGrafico.montar(elemento, { texto, assunto })  → true/false
   ========================================= */

(function () {
  "use strict";

  // =========================================
  // 1. LEITURA DA EXPRESSÃO (texto → função JS)
  // =========================================

  const FUNCOES = {
    sen: Math.sin, sin: Math.sin, cos: Math.cos, tg: Math.tan, tan: Math.tan,
    sec: x => 1 / Math.cos(x), cossec: x => 1 / Math.sin(x), csc: x => 1 / Math.sin(x),
    cotg: x => 1 / Math.tan(x), cotan: x => 1 / Math.tan(x), cot: x => 1 / Math.tan(x),
    arcsen: Math.asin, arcsin: Math.asin, asin: Math.asin,
    arccos: Math.acos, acos: Math.acos,
    arctg: Math.atan, arctan: Math.atan, atan: Math.atan,
    senh: Math.sinh, sinh: Math.sinh, cosh: Math.cosh, tgh: Math.tanh, tanh: Math.tanh,
    ln: Math.log, log: Math.log10, exp: Math.exp,
    sqrt: Math.sqrt, raiz: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs
  };
  const CONSTANTES = { pi: Math.PI, e: Math.E, oo: Infinity };
  // nomes mais longos primeiro: "senh" antes de "sen", "exp" antes de "e"
  const NOMES = Object.keys(FUNCOES).concat(Object.keys(CONSTANTES)).sort((a, b) => b.length - a.length);

  function normalizar(t) {
    return String(t)
      .toLowerCase()
      .replace(/[−–—]/g, "-")
      .replace(/[×·⋅]/g, "*")
      .replace(/÷/g, "/")
      .replace(/²/g, "^2").replace(/³/g, "^3")
      .replace(/π/g, "pi")
      .replace(/∞/g, "oo")
      .replace(/√/g, "sqrt").replace(/∛/g, "cbrt")
      .replace(/→/g, "->")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenizar(s) {
    s = s.replace(/(\d),(\d)/g, "$1.$2"); // 2,5 → 2.5
    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === " ") { i++; continue; }
      if (/[0-9.]/.test(c)) {
        const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/);
        if (!m) throw new Error("número inválido");
        tokens.push({ t: "num", v: parseFloat(m[0]) });
        i += m[0].length;
        continue;
      }
      if (/[a-z]/.test(c)) {
        const nome = NOMES.find(n => s.startsWith(n, i));
        if (nome) {
          tokens.push(FUNCOES[nome] ? { t: "fn", v: FUNCOES[nome] } : { t: "const", v: CONSTANTES[nome] });
          i += nome.length;
        } else if (c === "x") {
          tokens.push({ t: "var" });
          i++;
        } else {
          throw new Error("variável desconhecida: " + c);
        }
        continue;
      }
      if ("+-*/^".includes(c)) { tokens.push({ t: "op", v: c }); i++; continue; }
      if ("([{".includes(c)) { tokens.push({ t: "(" }); i++; continue; }
      if (")]}".includes(c)) { tokens.push({ t: ")" }); i++; continue; }
      if (c === "|") { tokens.push({ t: "|" }); i++; continue; }
      throw new Error("símbolo não suportado: " + c);
    }
    return tokens;
  }

  function potencia(a, b) {
    if (a < 0 && !Number.isInteger(b)) {
      // raiz ímpar de número negativo: x^(1/3) com x < 0
      const inv = 1 / b;
      if (Math.abs(inv - Math.round(inv)) < 1e-9 && Math.round(inv) % 2 !== 0) {
        return -Math.pow(-a, b);
      }
    }
    return Math.pow(a, b);
  }

  function compilar(texto) {
    const tk = tokenizar(texto);
    let p = 0;
    const ver = () => tk[p];
    const comeca = t => t && (t.t === "num" || t.t === "var" || t.t === "fn" || t.t === "const" || t.t === "(");

    function expr() {
      let esq = termo();
      while (ver() && ver().t === "op" && (ver().v === "+" || ver().v === "-")) {
        const op = tk[p++].v;
        const a = esq, b = termo();
        esq = op === "+" ? x => a(x) + b(x) : x => a(x) - b(x);
      }
      return esq;
    }

    function termo() {
      let esq = unario();
      for (;;) {
        const t = ver();
        if (t && t.t === "op" && (t.v === "*" || t.v === "/")) {
          p++;
          const a = esq, b = unario();
          esq = t.v === "*" ? x => a(x) * b(x) : x => a(x) / b(x);
        } else if (comeca(t)) {
          const a = esq, b = unario(); // multiplicação implícita: 2x, x sen(x), (x+1)(x-1)
          esq = x => a(x) * b(x);
        } else {
          break;
        }
      }
      return esq;
    }

    function unario() {
      const t = ver();
      if (t && t.t === "op" && t.v === "-") { p++; const a = unario(); return x => -a(x); }
      if (t && t.t === "op" && t.v === "+") { p++; return unario(); }
      return pot();
    }

    function pot() {
      const base = primario();
      if (ver() && ver().t === "op" && ver().v === "^") {
        p++;
        const exp = unario(); // associativo à direita: 2^3^2 = 2^(3^2)
        return x => potencia(base(x), exp(x));
      }
      return base;
    }

    function primario() {
      const t = tk[p++];
      if (!t) throw new Error("expressão incompleta");
      if (t.t === "num") { const v = t.v; return () => v; }
      if (t.t === "var") return x => x;
      if (t.t === "const") { const v = t.v; return () => v; }
      if (t.t === "(") {
        const dentro = expr();
        if (!ver() || ver().t !== ")") throw new Error("falta fechar parênteses");
        p++;
        return dentro;
      }
      if (t.t === "|") {
        const dentro = expr();
        if (!ver() || ver().t !== "|") throw new Error("falta fechar |");
        p++;
        return x => Math.abs(dentro(x));
      }
      if (t.t === "fn") {
        const f = t.v;
        let expoente = null;
        if (ver() && ver().t === "op" && ver().v === "^") { // sen^2(x)
          p++;
          expoente = primario();
        }
        const arg = ver() && ver().t === "(" ? primario() : pot(); // sen(x) ou sen x
        if (expoente) return x => potencia(f(arg(x)), expoente(x));
        return x => f(arg(x));
      }
      throw new Error("expressão inválida");
    }

    const f = expr();
    if (p < tk.length) throw new Error("sobrou texto na expressão");
    return f;
  }

  function valorConstante(texto) {
    const t = normalizar(texto).replace(/\s/g, "");
    if (t === "oo" || t === "+oo") return Infinity;
    if (t === "-oo") return -Infinity;
    if (/x/.test(t)) throw new Error("ponto inválido");
    return compilar(t)(0);
  }

  function separarLimites(texto) {
    const partes = texto.includes(";") ? texto.split(";") : /,\s/.test(texto) ? texto.split(/,\s+/) : texto.split(",");
    if (partes.length !== 2) throw new Error("limites de integração inválidos");
    return partes.map(valorConstante);
  }

  const tirarFx = s => s.replace(/^(?:f|g|h|y)\s*(?:\(\s*x\s*\))?\s*=\s*/, "").trim();
  const tirarDx = s => s.replace(/\s*\bd\s*x\s*$/, "").trim();

  // Entende o que o usuário digitou e devolve as curvas e o contexto do gráfico.
  function interpretar(textoOriginal, assunto) {
    let t = normalizar(textoOriginal);
    let tipo = assunto && assunto !== "automatico" ? assunto : null;

    if (!tipo) {
      if (/\blim/.test(t)) tipo = "limites";
      else if (/∫|integral|integrar/.test(t)) tipo = "integrais";
      else if (/deriv|^d(\^\d+)?\s*\/\s*dx/.test(t)) tipo = "derivadas";
      else if (/=/.test(t) && !/^(?:f|g|h|y)\s*(?:\(\s*x\s*\))?\s*=/.test(t)) tipo = "equacoes";
      else tipo = "funcoes";
    }

    const cfg = { tipo, curvas: [] };
    let corpo = t;

    if (tipo === "limites") {
      let m = t.match(/lim\s*\(\s*x\s*(?:->|tende a)\s*([^)]+)\)\s*(.+)$/) ||
              t.match(/lim\s*_?\s*x\s*->\s*(\S+)\s+(.+)$/);
      let ponto;
      if (m) {
        ponto = m[1]; corpo = m[2];
      } else {
        m = t.match(/(?:limite|lim)\s+(?:de\s+)?(.+?)\s+(?:quando|com|para)\s+x\s+(?:tende\s+(?:a|para)|->)\s*(.+)$/);
        if (!m) return null;
        corpo = m[1]; ponto = m[2];
      }
      ponto = ponto.trim();
      let lado = 0;
      if (/pela direita/.test(ponto)) { lado = 1; ponto = ponto.replace(/pela direita/, ""); }
      if (/pela esquerda/.test(ponto)) { lado = -1; ponto = ponto.replace(/pela esquerda/, ""); }
      ponto = ponto.trim();
      if (ponto.length > 1 && /[+]$/.test(ponto)) { lado = 1; ponto = ponto.slice(0, -1); }
      else if (ponto.length > 1 && /-$/.test(ponto)) { lado = -1; ponto = ponto.slice(0, -1); }
      cfg.limite = { x0: valorConstante(ponto), lado };
    }

    if (tipo === "derivadas") {
      const ponto = corpo.match(/\s+(?:em|no ponto|para|quando)\s+x\s*=\s*(.+)$/);
      if (ponto) {
        cfg.pontoTangente = valorConstante(ponto[1]);
        corpo = corpo.slice(0, ponto.index);
      }
      cfg.ordem = /segunda/.test(corpo) ? 2 : /terceira/.test(corpo) ? 3 : 1;
      const ordemD = corpo.match(/^d\^(\d+)/);
      if (ordemD) cfg.ordem = Number(ordemD[1]);
      corpo = corpo
        .replace(/^.*?\bderiv\w*\b(?:\s+\w+)?\s+de\s+/, "")
        .replace(/^d(?:\^\d+)?\s*\/\s*dx(?:\^\d+)?\s*/, "")
        .replace(/^(?:derive|derivar)\s+/, "");
    }

    if (tipo === "integrais") {
      let m;
      if ((m = corpo.match(/^∫\s*\[([^\]]+)\]\s*(.+)$/))) {
        const [a, b] = separarLimites(m[1]);
        cfg.integral = { a, b };
        corpo = m[2];
      } else if ((m = corpo.match(/integral\s+(?:definida\s+)?de\s+(\S+)\s+a(?:t[eé])?\s+(\S+)\s+de\s+(.+)$/))) {
        cfg.integral = { a: valorConstante(m[1]), b: valorConstante(m[2]) };
        corpo = m[3];
      } else if ((m = corpo.match(/integral\s+(?:indefinida\s+)?de\s+(.+)$/))) {
        corpo = m[1];
      } else {
        corpo = corpo.replace(/^∫\s*/, "");
      }
      corpo = tirarDx(corpo);
    }

    corpo = tirarFx(corpo.trim());

    if (tipo === "equacoes") {
      const lados = corpo.split("=");
      if (lados.length !== 2) return null;
      cfg.curvas.push({ f: compilar(lados[0]), rotulo: lados[0].trim() });
      cfg.curvas.push({ f: compilar(lados[1]), rotulo: lados[1].trim() });
      return cfg;
    }

    if (/=/.test(corpo)) return null; // ex.: derivada implícita (tem y)
    cfg.curvas.push({ f: compilar(corpo), rotulo: corpo });
    return cfg;
  }

  // =========================================
  // 2. FERRAMENTAS NUMÉRICAS
  // =========================================

  const finito = Number.isFinite;

  function seguro(f) {
    return x => {
      try {
        const y = f(x);
        return typeof y === "number" ? y : NaN;
      } catch {
        return NaN;
      }
    };
  }

  function derivadaNum(f) {
    return x => {
      const h = 1e-5 * Math.max(1, Math.abs(x));
      return (f(x + h) - f(x - h)) / (2 * h);
    };
  }

  function bissecao(g, a, b, ga) {
    for (let k = 0; k < 60; k++) {
      const m = (a + b) / 2;
      const gm = g(m);
      if (!finito(gm)) return NaN;
      if (gm === 0) return m;
      if ((gm < 0) === (ga < 0)) { a = m; ga = gm; } else { b = m; }
    }
    return (a + b) / 2;
  }

  // Raízes de f em [a, b] (descarta trocas de sinal em assíntotas, como tg(x)).
  function acharRaizes(f, a, b, n = 1200) {
    const res = [];
    const dx = (b - a) / n;
    let x0 = a, y0 = f(a);
    for (let i = 1; i <= n; i++) {
      const x1 = a + i * dx, y1 = f(x1);
      if (finito(y0) && finito(y1)) {
        if (y0 === 0) res.push(x0);
        else if (y0 * y1 < 0) {
          const r = bissecao(f, x0, x1, y0);
          const fr = f(r);
          if (finito(r) && finito(fr) && Math.abs(fr) < 1e-6 * Math.max(1, Math.abs(y0), Math.abs(y1)) && Math.abs(fr) < 1e-3) {
            res.push(r);
          }
        }
      }
      x0 = x1; y0 = y1;
    }
    return unicos(res, (b - a) * 1e-6);
  }

  // Máximos e mínimos locais (troca de sinal de f').
  function acharExtremos(f, a, b, n = 900) {
    const d = derivadaNum(f);
    const res = [];
    const dx = (b - a) / n;
    let x0 = a, d0 = d(a);
    for (let i = 1; i <= n; i++) {
      const x1 = a + i * dx, d1 = d(x1);
      if (finito(d0) && finito(d1) && d0 * d1 < 0) {
        const r = bissecao(d, x0, x1, d0);
        const fr = f(r);
        // descarta polos (ex.: 1/x² em x = 0): f precisa ser contínua ali
        if (finito(r) && finito(fr) && finito(f(r - dx)) && finito(f(r + dx)) &&
            Math.abs(f(r - dx) - fr) < 10 * dx * (1 + Math.abs(d0) + Math.abs(d1)) + 1e-9 * Math.abs(fr) + 1) {
          res.push({ x: r, y: fr, tipo: d0 > 0 ? "max" : "min" });
        }
      }
      x0 = x1; d0 = d1;
    }
    const filtrados = [];
    res.forEach(p => {
      if (!filtrados.some(q => Math.abs(q.x - p.x) < (b - a) * 1e-5)) filtrados.push(p);
    });
    return filtrados;
  }

  function unicos(lista, tol) {
    lista.sort((a, b) => a - b);
    const out = [];
    lista.forEach(v => { if (!out.length || Math.abs(v - out[out.length - 1]) > tol) out.push(v); });
    return out;
  }

  function limiteNumerico(f, x0, sinal) {
    let vals;
    if (!finito(x0)) {
      const s = x0 > 0 ? 1 : -1;
      vals = [1e2, 1e3, 1e4, 1e5, 1e6].map(k => f(s * k));
    } else {
      vals = [1e-2, 1e-3, 1e-4, 1e-5, 1e-6].map(h => f(x0 + sinal * h * Math.max(1, Math.abs(x0))));
    }
    const ok = vals.filter(finito);
    if (ok.length < 3) {
      return NaN;
    }
    const ult = ok[ok.length - 1], pen = ok[ok.length - 2];
    if (Math.abs(ult) > 1e4 && Math.abs(ult) > Math.abs(pen) * 5 && Math.sign(ult) === Math.sign(pen)) return ult > 0 ? Infinity : -Infinity;
    let melhor = 0;
    for (let i = 1; i < ok.length - 1; i++) {
      if (Math.abs(ok[i + 1] - ok[i]) < Math.abs(ok[melhor + 1] - ok[melhor])) melhor = i;
    }
    const v = ok[melhor + 1];
    return Math.abs(ok[melhor + 1] - ok[melhor]) < 1e-3 * (1 + Math.abs(v)) ? v : NaN;
  }

  function simpson(f, a, b, n = 2000) {
    const h = (b - a) / n;
    let s = f(a) + f(b);
    for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2);
    const r = s * h / 3;
    return finito(r) ? r : NaN;
  }

  function fmt(n) {
    if (Number.isNaN(n)) return "indefinido";
    if (!finito(n)) return n > 0 ? "∞" : "−∞";
    if (Math.abs(n) < 1e-9) return "0";
    const a = Math.abs(n);
    if (a >= 1e5 || a < 1e-3) {
      // notação científica legível: 2,5·10⁶ em vez de 2.500e+6
      const exp = Math.floor(Math.log10(a));
      const mant = Number((n / Math.pow(10, exp)).toFixed(3));
      const sobrescrito = String(exp).replace(/-/g, "⁻").replace(/\d/g, d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
      const m = String(mant).replace(".", ",").replace("-", "−");
      return (m === "1" ? "" : m === "−1" ? "−" : m + "·") + "10" + sobrescrito;
    }
    return String(Number(n.toFixed(4))).replace(".", ",").replace("-", "−");
  }

  function passoBonito(bruto) {
    const p = Math.pow(10, Math.floor(Math.log10(bruto)));
    const r = bruto / p;
    return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p;
  }

  // =========================================
  // 3. COMPONENTE DO GRÁFICO
  // =========================================

  const CORES = {
    fundo: "#0c1427",
    grade: "rgba(255,255,255,0.055)",
    eixo: "rgba(255,255,255,0.38)",
    texto: "rgba(226,232,255,0.62)",
    curvas: ["#60a5fa", "#c084fc"],
    derivada: "#34d399",
    tangente: "#fbbf24",
    raiz: "#34d399",
    max: "#f472b6",
    min: "#f472b6",
    area: "rgba(96,165,250,0.20)",
    limite: "#fbbf24"
  };

  function criarEl(tag, classe, html) {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (html !== undefined) el.innerHTML = html;
    return el;
  }

  function montar(container, opcoes) {
    let cfg;
    try {
      cfg = interpretar(opcoes.texto, opcoes.assunto);
    } catch (e) {
      cfg = null;
    }
    if (!cfg || !cfg.curvas.length) return false;

    cfg.curvas.forEach((c, i) => { c.f = seguro(c.f); c.cor = CORES.curvas[i]; });
    const f = cfg.curvas[0].f;
    const df = derivadaNum(f);
    const ehEquacao = cfg.tipo === "equacoes";
    const diferenca = ehEquacao ? (x => cfg.curvas[0].f(x) - cfg.curvas[1].f(x)) : f;

    // ---------- janela inicial ----------
    let xmin = -10, xmax = 10;
    if (cfg.integral && finito(cfg.integral.a) && finito(cfg.integral.b)) {
      const c = (cfg.integral.a + cfg.integral.b) / 2;
      const w = Math.max(4, Math.abs(cfg.integral.b - cfg.integral.a) * 2);
      xmin = c - w / 2; xmax = c + w / 2;
    } else if (cfg.limite) {
      const x0 = cfg.limite.x0;
      if (finito(x0)) { xmin = x0 - 5; xmax = x0 + 5; }
      else if (x0 > 0) { xmin = -5; xmax = 60; }
      else { xmin = -60; xmax = 5; }
    } else if (finito(cfg.pontoTangente)) {
      xmin = cfg.pontoTangente - 5; xmax = cfg.pontoTangente + 5;
    } else {
      // enquadra raízes e extremos, se forem poucos
      const r = acharRaizes(diferenca, -50, 50, 2000);
      const e = acharExtremos(f, -50, 50, 2000).map(p => p.x);
      const pts = r.concat(e);
      if (pts.length && pts.length <= 6) {
        const lo = Math.min(...pts), hi = Math.max(...pts);
        const folga = Math.max(3, (hi - lo) * 0.35);
        xmin = lo - folga; xmax = hi + folga;
        if (xmax - xmin < 6) { const c = (xmin + xmax) / 2; xmin = c - 3; xmax = c + 3; }
      }
    }

    function ajustarY(x1, x2) {
      const ys = [];
      const n = 400;
      for (let i = 0; i <= n; i++) {
        const x = x1 + (x2 - x1) * i / n;
        cfg.curvas.forEach(c => { const y = c.f(x); if (finito(y)) ys.push(y); });
      }
      if (ys.length < 2) return null;
      ys.sort((a, b) => a - b);
      const pct = q => ys[Math.min(ys.length - 1, Math.floor(q * (ys.length - 1)))];
      let lo = pct(0.04), hi = pct(0.96);
      const span = hi - lo || 1;
      if (lo > 0 && lo < span * 1.5) lo = 0;   // mostra o eixo x quando está perto
      if (hi < 0 && -hi < span * 1.5) hi = 0;
      if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
      const folga = (hi - lo) * 0.15;
      return [lo - folga, hi + folga];
    }

    const yIni = ajustarY(xmin, xmax);
    if (!yIni) return false; // nada desenhável
    let [ymin, ymax] = yIni;
    const inicial = { xmin, xmax, ymin, ymax };

    // ---------- estrutura HTML ----------
    container.innerHTML = "";
    container.classList.add("hm-graph");

    const barra = criarEl("div", "hm-graph-toolbar");
    const btnMais = criarEl("button", "hm-gbtn", "+");
    const btnMenos = criarEl("button", "hm-gbtn", "−");
    const btnReset = criarEl("button", "hm-gbtn", "⟲");
    btnMais.title = "Aproximar"; btnMenos.title = "Afastar"; btnReset.title = "Voltar à visão inicial";
    [btnMais, btnMenos, btnReset].forEach(b => { b.type = "button"; barra.appendChild(b); });
    barra.appendChild(criarEl("span", "hm-gsep"));

    const estado = {
      tangente: cfg.tipo === "derivadas",
      derivada: cfg.tipo === "derivadas",
      ponto: null,   // x do ponto acompanhado
      fixo: false
    };

    function chip(texto, chave, cor) {
      const b = criarEl("button", "hm-gchip", `<i style="background:${cor}"></i>${texto}`);
      b.type = "button";
      b.setAttribute("aria-pressed", String(estado[chave]));
      b.addEventListener("click", () => {
        estado[chave] = !estado[chave];
        b.setAttribute("aria-pressed", String(estado[chave]));
        if (chave === "tangente" && estado.tangente && estado.ponto === null) estado.ponto = pontoPadrao();
        desenhar();
        atualizarLeitura();
      });
      return b;
    }
    barra.appendChild(chip("Reta tangente", "tangente", CORES.tangente));
    if (!ehEquacao) barra.appendChild(chip("Derivada f′(x)", "derivada", CORES.derivada));
    container.appendChild(barra);

    const moldura = criarEl("div", "hm-graph-canvas");
    const canvas = document.createElement("canvas");
    canvas.tabIndex = 0;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Gráfico interativo. Arraste para mover, use Ctrl mais a roda do mouse ou dois dedos para dar zoom.");
    moldura.appendChild(canvas);
    const dica = criarEl("div", "hm-graph-hint", "Arraste para mover · Ctrl + roda do mouse ou pinça para zoom · toque para ver o valor");
    moldura.appendChild(dica);
    container.appendChild(moldura);

    const leitura = criarEl("div", "hm-graph-readout");
    container.appendChild(leitura);
    const legenda = criarEl("div", "hm-graph-legend");
    container.appendChild(legenda);

    const ctx = canvas.getContext("2d");
    let W = 0, H = 0;
    let marcadores = { raizes: [], extremos: [], interceptoY: null };

    const px = x => (x - xmin) / (xmax - xmin) * W;
    const py = y => H - (y - ymin) / (ymax - ymin) * H;
    const xDe = p => xmin + p / W * (xmax - xmin);
    const yDe = p => ymin + (H - p) / H * (ymax - ymin);

    function pontoPadrao() {
      if (finito(cfg.pontoTangente)) return cfg.pontoTangente;
      const c = (xmin + xmax) / 2;
      const cand = [1, c, c + (xmax - xmin) * 0.1];
      return cand.find(x => x > xmin && x < xmax && finito(f(x)) && finito(df(x))) ?? c;
    }
    if (estado.tangente) estado.ponto = pontoPadrao();

    // ---------- desenho ----------
    // O canvas fica em posição absoluta dentro da moldura: ele nunca empurra o
    // tamanho da página, então o gráfico não cresce sozinho em nenhum layout.
    let ultimoDpr = 0;
    function redimensionar() {
      const largura = Math.floor(moldura.clientWidth) || 600;
      const altura = Math.round(Math.max(260, Math.min(440, largura * 0.62)));
      const dpr = window.devicePixelRatio || 1;
      if (largura === W && altura === H && dpr === ultimoDpr) return;
      W = largura; H = altura; ultimoDpr = dpr;
      moldura.style.height = H + "px";
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      desenhar();
    }

    function tracarCurva(g, cor, largura, tracejado) {
      const n = Math.ceil(W);
      ctx.beginPath();
      ctx.strokeStyle = cor;
      ctx.lineWidth = largura;
      ctx.setLineDash(tracejado ? [6, 5] : []);
      let caneta = false, yAnt = NaN, xAnt = NaN;
      for (let i = 0; i <= n; i++) {
        const x = xDe(i);
        const y = g(x);
        if (!finito(y)) { caneta = false; yAnt = NaN; continue; }
        let pY = py(y);
        pY = Math.max(-H * 4, Math.min(H * 5, pY));
        if (caneta && Math.abs(pY - py(yAnt)) > H * 0.5) {
          // possível assíntota: confere o ponto do meio
          const ym = g((x + xAnt) / 2);
          const lo = Math.min(y, yAnt), hi = Math.max(y, yAnt);
          const tol = (hi - lo) * 0.05;
          if (!finito(ym) || ym < lo - tol || ym > hi + tol) caneta = false;
        }
        if (caneta) ctx.lineTo(i, pY); else ctx.moveTo(i, pY);
        caneta = true; yAnt = y; xAnt = x;
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function bolinha(x, y, cor, raio = 4.5, vazada = false) {
      const X = px(x), Y = py(y);
      if (X < -10 || X > W + 10 || Y < -10 || Y > H + 10) return;
      ctx.beginPath();
      ctx.arc(X, Y, raio, 0, Math.PI * 2);
      if (vazada) {
        ctx.fillStyle = CORES.fundo;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = cor;
        ctx.stroke();
      } else {
        ctx.fillStyle = cor;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = CORES.fundo;
        ctx.stroke();
      }
    }

    function desenhar() {
      if (!W) return;
      ctx.fillStyle = CORES.fundo;
      ctx.fillRect(0, 0, W, H);
      ctx.font = "11px Inter, system-ui, sans-serif";

      // grade + números
      const sx = passoBonito((xmax - xmin) / Math.max(3, W / 85));
      const sy = passoBonito((ymax - ymin) / Math.max(3, H / 60));
      const eixoXpx = Math.max(0, Math.min(H, py(0)));
      const eixoYpx = Math.max(0, Math.min(W, px(0)));

      ctx.lineWidth = 1;
      ctx.strokeStyle = CORES.grade;
      ctx.fillStyle = CORES.texto;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      for (let v = Math.ceil(xmin / sx) * sx; v <= xmax; v += sx) {
        const X = Math.round(px(v)) + 0.5;
        ctx.beginPath(); ctx.moveTo(X, 0); ctx.lineTo(X, H); ctx.stroke();
        if (Math.abs(v) > sx / 2 && X > 16 && X < W - 16) {
          const ty = Math.min(H - 14, eixoXpx + 4);
          ctx.fillText(fmt(Number(v.toPrecision(12))), X, ty);
        }
      }
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let v = Math.ceil(ymin / sy) * sy; v <= ymax; v += sy) {
        const Y = Math.round(py(v)) + 0.5;
        ctx.beginPath(); ctx.moveTo(0, Y); ctx.lineTo(W, Y); ctx.stroke();
        if (Math.abs(v) > sy / 2) {
          const tx = Math.max(30, eixoYpx - 5);
          ctx.fillText(fmt(Number(v.toPrecision(12))), tx, Y);
        }
      }

      // eixos
      ctx.strokeStyle = CORES.eixo;
      ctx.lineWidth = 1.2;
      if (ymin <= 0 && ymax >= 0) { ctx.beginPath(); ctx.moveTo(0, py(0)); ctx.lineTo(W, py(0)); ctx.stroke(); }
      if (xmin <= 0 && xmax >= 0) { ctx.beginPath(); ctx.moveTo(px(0), 0); ctx.lineTo(px(0), H); ctx.stroke(); }

      // área da integral definida
      if (cfg.integral) {
        const a = Math.max(Math.min(cfg.integral.a, cfg.integral.b), xmin);
        const b = Math.min(Math.max(cfg.integral.a, cfg.integral.b), xmax);
        if (b > a) {
          ctx.fillStyle = CORES.area;
          const i0 = Math.floor(px(a)), i1 = Math.ceil(px(b));
          const zero = py(0);
          for (let i = i0; i <= i1; i++) {
            const y = f(xDe(i));
            if (!finito(y)) continue;
            const Y = Math.max(-H, Math.min(2 * H, py(y)));
            ctx.fillRect(i - 0.5, Math.min(Y, zero), 1.1, Math.abs(Y - zero));
          }
          ctx.strokeStyle = "rgba(96,165,250,0.6)";
          ctx.setLineDash([4, 4]);
          [cfg.integral.a, cfg.integral.b].forEach(v => {
            if (finito(v)) { ctx.beginPath(); ctx.moveTo(px(v), 0); ctx.lineTo(px(v), H); ctx.stroke(); }
          });
          ctx.setLineDash([]);
        }
      }

      // derivada
      if (estado.derivada && !ehEquacao) tracarCurva(df, CORES.derivada, 1.8, true);

      // curvas principais
      cfg.curvas.forEach(c => tracarCurva(c.f, c.cor, 2.6, false));

      // limite
      if (cfg.limite && finito(cfg.limite.x0)) {
        const x0 = cfg.limite.x0;
        ctx.strokeStyle = "rgba(251,191,36,0.55)";
        ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(px(x0), 0); ctx.lineTo(px(x0), H); ctx.stroke();
        ctx.setLineDash([]);
        const lados = cfg.limite.lado ? [cfg.limite.lado] : [-1, 1];
        lados.forEach(s => {
          const L = limiteNumerico(f, x0, s);
          if (finito(L)) bolinha(x0, L, CORES.limite, 5.5, !finito(f(x0)) || Math.abs(f(x0) - L) > 1e-6);
        });
      }

      // marcadores
      marcadores.raizes.forEach(r => bolinha(r, ehEquacao ? cfg.curvas[0].f(r) : 0, CORES.raiz));
      if (!ehEquacao) marcadores.extremos.forEach(p => bolinha(p.x, p.y, CORES.max));
      if (marcadores.interceptoY !== null && !ehEquacao) bolinha(0, marcadores.interceptoY, "#e2e8ff", 3.5);

      // ponto acompanhado + reta tangente
      if (estado.ponto !== null) {
        const x0 = estado.ponto, y0 = f(x0);
        if (finito(y0)) {
          const X = px(x0), Y = py(y0);
          ctx.strokeStyle = "rgba(255,255,255,0.25)";
          ctx.setLineDash([3, 4]);
          ctx.beginPath();
          ctx.moveTo(X, Y); ctx.lineTo(X, Math.max(0, Math.min(H, py(0))));
          ctx.moveTo(X, Y); ctx.lineTo(Math.max(0, Math.min(W, px(0))), Y);
          ctx.stroke();
          ctx.setLineDash([]);

          if (estado.tangente) {
            const m = df(x0);
            if (finito(m)) {
              ctx.strokeStyle = CORES.tangente;
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.moveTo(0, py(y0 + m * (xmin - x0)));
              ctx.lineTo(W, py(y0 + m * (xmax - x0)));
              ctx.stroke();
            }
          }
          bolinha(x0, y0, "#ffffff", 5.5);

          // etiqueta
          const etiqueta = `(${fmt(x0)}; ${fmt(y0)})`;
          ctx.font = "600 12px Inter, system-ui, sans-serif";
          const largura = ctx.measureText(etiqueta).width + 14;
          let ex = X + 10, ey = Y - 30;
          if (ex + largura > W - 4) ex = X - 10 - largura;
          if (ey < 4) ey = Y + 10;
          ctx.fillStyle = "rgba(11,16,32,0.92)";
          ctx.strokeStyle = "rgba(255,255,255,0.18)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(ex, ey, largura, 22, 6); else ctx.rect(ex, ey, largura, 22);
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#ffffff";
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          ctx.fillText(etiqueta, ex + 7, ey + 11);
        }
      }
    }

    // ---------- textos abaixo do gráfico ----------
    function atualizarLeitura() {
      if (estado.ponto === null || !finito(f(estado.ponto))) {
        leitura.innerHTML = `<span class="hm-muted">Passe o mouse ou toque no gráfico para ver os valores de f(x).</span>`;
        return;
      }
      const x0 = estado.ponto, y0 = f(x0), m = df(x0);
      let html = `<span><b>x</b> = ${fmt(x0)}</span><span><b>f(x)</b> = ${fmt(y0)}</span>`;
      if (finito(m)) html += `<span><b>f′(x)</b> = ${fmt(m)}</span>`;
      if (estado.tangente && finito(m)) {
        const b = y0 - m * x0;
        const mZero = Math.abs(m) < 1e-7;
        const mTxt = mZero ? "" : m === 1 ? "x" : m === -1 ? "−x" : `${fmt(m)}x`;
        const bTxt = Math.abs(b) < 1e-9 ? (mZero ? "0" : "") : mZero ? fmt(b) : (b < 0 ? ` − ${fmt(-b)}` : ` + ${fmt(b)}`);
        html += `<span class="hm-tan">Reta tangente: y = ${mTxt}${bTxt}</span>`;
      }
      if (estado.fixo) html += `<button type="button" class="hm-gchip hm-soltar">Soltar ponto</button>`;
      leitura.innerHTML = html;
      const soltar = leitura.querySelector(".hm-soltar");
      if (soltar) soltar.addEventListener("click", () => {
        estado.fixo = false;
        if (!estado.tangente) estado.ponto = null;
        desenhar(); atualizarLeitura();
      });
    }

    function itemLegenda(cor, html, x) {
      const el = criarEl(x !== undefined ? "button" : "span", "hm-legend-item", `<i style="background:${cor}"></i>${html}`);
      if (x !== undefined) {
        el.type = "button";
        el.title = "Mostrar esse ponto";
        el.addEventListener("click", () => { estado.ponto = x; estado.fixo = true; centralizarEm(x); });
      }
      legenda.appendChild(el);
    }

    function atualizarLegenda() {
      legenda.innerHTML = "";
      if (ehEquacao) {
        itemLegenda(cfg.curvas[0].cor, `y = ${escapar(cfg.curvas[0].rotulo)}`);
        itemLegenda(cfg.curvas[1].cor, `y = ${escapar(cfg.curvas[1].rotulo)}`);
      }
      const nomeRaiz = ehEquacao ? "Solução" : "Raiz";
      // muitas raízes (funções periódicas): mostra as mais próximas do centro
      const centro = (xmin + xmax) / 2;
      const perto = (lista, n, val) => lista.slice().sort((u, v) => Math.abs(val(u) - centro) - Math.abs(val(v) - centro)).slice(0, n).sort((u, v) => val(u) - val(v));
      perto(marcadores.raizes, 5, r => r).forEach(r => itemLegenda(CORES.raiz, `${nomeRaiz}: x ≈ ${fmt(r)}`, r));
      if (marcadores.raizes.length > 5) itemLegenda(CORES.raiz, `+${marcadores.raizes.length - 5} ${ehEquacao ? "soluções" : "raízes"} na tela`);
      if (!ehEquacao) {
        const unico = marcadores.extremos.length === 1;
        const centroE = (xmin + xmax) / 2;
        marcadores.extremos.slice().sort((u, v) => Math.abs(u.x - centroE) - Math.abs(v.x - centroE)).slice(0, 4).sort((u, v) => u.x - v.x).forEach(p => {
          const nome = unico && cfg.tipo === "funcoes" ? "Vértice" : p.tipo === "max" ? "Máx. local" : "Mín. local";
          itemLegenda(CORES.max, `${nome} (${fmt(p.x)}; ${fmt(p.y)})`, p.x);
        });
        if (marcadores.extremos.length > 4) itemLegenda(CORES.max, `+${marcadores.extremos.length - 4} máx./mín. na tela`);
        if (marcadores.interceptoY !== null) itemLegenda("#e2e8ff", `Corta o eixo y em (0; ${fmt(marcadores.interceptoY)})`, 0);
      }
      if (cfg.limite) {
        const x0 = cfg.limite.x0;
        const lados = cfg.limite.lado ? [cfg.limite.lado] : [-1, 1];
        const vals = lados.map(s => limiteNumerico(f, x0, s));
        const seta = finito(x0) ? fmt(x0) : (x0 > 0 ? "∞" : "−∞");
        if (vals.length === 2 && !(Math.abs(vals[0] - vals[1]) < 1e-3 * (1 + Math.abs(vals[0]))) && vals[0] !== vals[1]) {
          itemLegenda(CORES.limite, `Pela esquerda ≈ ${fmt(vals[0])} · pela direita ≈ ${fmt(vals[1])} (x → ${seta})`);
        } else {
          itemLegenda(CORES.limite, `Limite ≈ ${fmt(vals[0])} quando x → ${seta}${cfg.limite.lado > 0 ? "⁺" : cfg.limite.lado < 0 ? "⁻" : ""}`, finito(x0) ? x0 : undefined);
        }
      }
      if (cfg.integral && finito(cfg.integral.a) && finito(cfg.integral.b)) {
        const area = simpson(f, cfg.integral.a, cfg.integral.b);
        if (finito(area)) itemLegenda(CORES.area.replace("0.20", "0.9"), `Área com sinal de ${fmt(cfg.integral.a)} a ${fmt(cfg.integral.b)} ≈ ${fmt(area)}`);
      }
      if (estado.derivada && !ehEquacao) itemLegenda(CORES.derivada, "f′(x) (tracejada)");
    }

    function escapar(s) {
      return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[c]);
    }

    let timerMarcadores = null;
    function recalcularMarcadores() {
      clearTimeout(timerMarcadores);
      timerMarcadores = setTimeout(() => {
        const a = xmin, b = xmax;
        marcadores.raizes = acharRaizes(diferenca, a, b);
        marcadores.extremos = ehEquacao ? [] : acharExtremos(f, a, b);
        // raiz "encostada" (ex.: x² em 0) aparece como extremo com f = 0
        if (!ehEquacao) {
          marcadores.extremos.forEach(p => {
            if (Math.abs(p.y) < 1e-9 && !marcadores.raizes.some(r => Math.abs(r - p.x) < (b - a) * 1e-4)) marcadores.raizes.push(p.x);
          });
          marcadores.raizes.sort((u, v) => u - v);
        }
        const y0 = f(0);
        marcadores.interceptoY = a <= 0 && b >= 0 && finito(y0) ? y0 : null;
        atualizarLegenda();
        desenhar();
      }, 90);
    }

    // ---------- interação ----------
    let quadroPendente = false;
    function agendar() {
      if (quadroPendente) return;
      quadroPendente = true;
      requestAnimationFrame(() => { quadroPendente = false; desenhar(); });
    }

    function zoom(fator, cx, cy) {
      const x0 = xDe(cx), y0 = yDe(cy);
      const novoW = (xmax - xmin) * fator, novoH = (ymax - ymin) * fator;
      // limites de zoom: evita afastar até perder o gráfico de vista
      if ((fator > 1 && (novoW > 2000 || novoH > 1e6)) || (fator < 1 && (novoW < 1e-3 || novoH < 1e-3))) {
        mostrarAviso(fator > 1 ? "Limite de afastamento — use ⟲ para voltar à visão inicial" : "Limite de aproximação");
        return;
      }
      xmin = x0 - (cx / W) * novoW; xmax = xmin + novoW;
      ymax = y0 + (cy / H) * novoH; ymin = ymax - novoH;
      agendar(); recalcularMarcadores();
    }

    function mover(dxPx, dyPx) {
      const dx = dxPx / W * (xmax - xmin), dy = dyPx / H * (ymax - ymin);
      xmin -= dx; xmax -= dx; ymin += dy; ymax += dy;
      agendar(); recalcularMarcadores();
    }

    function centralizarEm(x) {
      const meio = (xmax - xmin) / 2;
      if (x < xmin + meio * 0.2 || x > xmax - meio * 0.2) { xmin = x - meio; xmax = x + meio; }
      const y = f(x);
      if (finito(y) && (y < ymin || y > ymax)) { const m = (ymax - ymin) / 2; ymin = y - m; ymax = y + m; }
      recalcularMarcadores(); desenhar(); atualizarLeitura();
    }

    // aproxima o ponto de um marcador próximo (facilita no celular)
    function grudar(x) {
      const tol = 12 / W * (xmax - xmin);
      const alvos = marcadores.raizes.concat(marcadores.extremos.map(p => p.x));
      if (marcadores.interceptoY !== null) alvos.push(0);
      let melhor = x, dist = tol;
      alvos.forEach(a => { if (Math.abs(a - x) < dist) { dist = Math.abs(a - x); melhor = a; } });
      return melhor;
    }

    function posicao(ev) {
      const r = canvas.getBoundingClientRect();
      return { x: ev.clientX - r.left, y: ev.clientY - r.top };
    }

    const ponteiros = new Map();
    let arrasto = null; // { x, y, movido }
    let pinca = null;   // { dist, cx, cy }

    canvas.addEventListener("pointerdown", ev => {
      canvas.setPointerCapture(ev.pointerId);
      const p = posicao(ev);
      ponteiros.set(ev.pointerId, p);
      dica.classList.add("hm-hide");
      if (ponteiros.size === 1) {
        arrasto = { x: p.x, y: p.y, x0: p.x, y0: p.y, movido: false };
      } else if (ponteiros.size === 2) {
        const [a, b] = [...ponteiros.values()];
        pinca = { dist: Math.hypot(a.x - b.x, a.y - b.y) };
        arrasto = null;
      }
    });

    canvas.addEventListener("pointermove", ev => {
      const p = posicao(ev);
      if (ponteiros.has(ev.pointerId)) ponteiros.set(ev.pointerId, p);

      if (pinca && ponteiros.size === 2) {
        const [a, b] = [...ponteiros.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist > 10 && pinca.dist > 10) zoom(pinca.dist / dist, (a.x + b.x) / 2, (a.y + b.y) / 2);
        pinca.dist = dist;
        return;
      }

      if (arrasto) {
        const dx = p.x - arrasto.x, dy = p.y - arrasto.y;
        if (!arrasto.movido && Math.hypot(p.x - arrasto.x0, p.y - arrasto.y0) > 5) {
          arrasto.movido = true;
          canvas.classList.add("hm-grabbing");
        }
        if (arrasto.movido) mover(dx, dy);
        arrasto.x = p.x; arrasto.y = p.y;
        return;
      }

      // mouse passando por cima: acompanha a curva
      if (ev.pointerType === "mouse" && !estado.fixo) {
        estado.ponto = grudar(xDe(p.x));
        agendar(); atualizarLeitura();
      }
    });

    function soltar(ev) {
      const p = posicao(ev);
      if (arrasto && !arrasto.movido && ponteiros.size === 1) {
        // toque/clique sem arrastar: fixa o ponto
        estado.ponto = grudar(xDe(p.x));
        estado.fixo = true;
        desenhar(); atualizarLeitura();
      }
      ponteiros.delete(ev.pointerId);
      if (ponteiros.size < 2) pinca = null;
      if (ponteiros.size === 0) { arrasto = null; canvas.classList.remove("hm-grabbing"); }
    }
    canvas.addEventListener("pointerup", soltar);
    canvas.addEventListener("pointercancel", soltar);

    canvas.addEventListener("pointerleave", ev => {
      if (ev.pointerType === "mouse" && !estado.fixo && !estado.tangente) {
        estado.ponto = null;
        agendar(); atualizarLeitura();
      }
    });

    // Roda do mouse só dá zoom com Ctrl apertado (ou pinça no touchpad).
    // Sem isso, rolar a página por cima do gráfico afastava o zoom sem parar.
    canvas.addEventListener("wheel", ev => {
      if (!ev.ctrlKey && !ev.metaKey) {
        mostrarAviso("Segure Ctrl e use a roda do mouse para dar zoom");
        return; // deixa a página rolar normalmente
      }
      ev.preventDefault();
      const p = posicao(ev);
      zoom(Math.exp(Math.max(-60, Math.min(60, ev.deltaY)) * 0.004), p.x, p.y);
    }, { passive: false });

    let timerAviso = null;
    function mostrarAviso(texto) {
      dica.textContent = texto;
      dica.classList.remove("hm-hide");
      clearTimeout(timerAviso);
      timerAviso = setTimeout(() => dica.classList.add("hm-hide"), 1800);
    }

    canvas.addEventListener("keydown", ev => {
      const passo = 40;
      const acoes = {
        ArrowLeft: () => mover(passo, 0), ArrowRight: () => mover(-passo, 0),
        ArrowUp: () => mover(0, passo), ArrowDown: () => mover(0, -passo),
        "+": () => zoom(0.8, W / 2, H / 2), "=": () => zoom(0.8, W / 2, H / 2),
        "-": () => zoom(1.25, W / 2, H / 2), "0": resetar
      };
      if (acoes[ev.key]) { ev.preventDefault(); acoes[ev.key](); }
    });

    function resetar() {
      ({ xmin, xmax, ymin, ymax } = inicial);
      recalcularMarcadores(); desenhar();
    }

    btnMais.addEventListener("click", () => zoom(0.7, W / 2, H / 2));
    btnMenos.addEventListener("click", () => zoom(1 / 0.7, W / 2, H / 2));
    btnReset.addEventListener("click", resetar);

    if ("ResizeObserver" in window) {
      let pedido = 0;
      const obs = new ResizeObserver(() => {
        cancelAnimationFrame(pedido);
        pedido = requestAnimationFrame(() => {
          if (!moldura.isConnected) { obs.disconnect(); return; } // gráfico antigo removido
          redimensionar();
        });
      });
      obs.observe(moldura);
    } else {
      window.addEventListener("resize", redimensionar);
    }

    setTimeout(() => dica.classList.add("hm-hide"), 5000);
    redimensionar();
    recalcularMarcadores();
    atualizarLeitura();
    return true;
  }

  window.HelpMathGrafico = { montar, interpretar, compilar };
})();
