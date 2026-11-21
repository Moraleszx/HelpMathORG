/* =========================================
   HELPMATH — TECLADO MATEMÁTICO NA TELA
   Insere símbolos e modelos (sen(), lim, ∫...) no campo #expressao,
   na posição do cursor. No celular, esconde o teclado do sistema
   enquanto o teclado matemático está aberto.
   ========================================= */

(function () {
  "use strict";

  const campo = document.getElementById("expressao");
  if (!campo) return;

  const ehToque = window.matchMedia("(pointer: coarse)").matches;

  // § marca onde o cursor fica depois de inserir.
  // Se houver texto selecionado, ele entra no lugar do § (ex.: selecionar "x+1" e tocar √ → sqrt(x+1)).
  const ABAS = [
    {
      nome: "123",
      teclas: [
        ["7"], ["8"], ["9"], ["÷", "/"], ["(", "(§)"], [")", ")"],
        ["4"], ["5"], ["6"], ["×", "*"], ["x²", "^2"], ["xⁿ", "^"],
        ["1"], ["2"], ["3"], ["−", "-"], ["√", "sqrt(§)"], ["π", "pi"],
        ["0"], [","], ["x"], ["+"], ["="], ["e"]
      ]
    },
    {
      nome: "f(x)",
      teclas: [
        ["sen", "sen(§)"], ["cos", "cos(§)"], ["tg", "tg(§)"], ["ln", "ln(§)"], ["log", "log(§)"], ["eˣ", "e^(§)"],
        ["arcsen", "arcsen(§)"], ["arccos", "arccos(§)"], ["arctg", "arctg(§)"], ["sec", "sec(§)"], ["cossec", "cossec(§)"], ["cotg", "cotg(§)"],
        ["a⁄b", "(§)/()", "Fração"], ["1⁄x", "1/(§)"], ["|x|", "|§|", "Módulo"], ["x³", "^3"], ["∛", "^(1/3)", "Raiz cúbica"], ["ⁿ√", "^(1/§)", "Raiz n-ésima"],
        ["f(x) =", "f(x) = "], ["y"], ["∞", "oo"], ["x"], ["(", "(§)"], [")", ")"]
      ]
    },
    {
      nome: "Cálculo",
      teclas: [
        ["lim", "lim(x->§) ", "Limite"], ["lim⁺", "lim(x->§+) ", "Limite pela direita"], ["lim⁻", "lim(x->§-) ", "Limite pela esquerda"], ["x→∞", "lim(x->oo) ", "Limite no infinito"],
        ["d/dx", "d/dx ", "Derivada"], ["d²/dx²", "d^2/dx^2 ", "Segunda derivada"], ["∫", "∫ § dx", "Integral indefinida"], ["∫ₐᵇ", "∫[§, ]  dx", "Integral definida"],
        ["dx", " dx"], ["∞", "oo"], ["implícita", "derivada implícita de ", "Derivada implícita"], ["tende a", " quando x tende a ", "quando x tende a"]
      ]
    }
  ];

  // ---------- montagem ----------
  const referencia = campo.closest(".expression-wrapper") || campo;

  const barra = document.createElement("div");
  barra.className = "mk-bar";
  barra.innerHTML = `
    <button type="button" class="mk-toggle" aria-expanded="false" aria-controls="mk-panel">
      <span aria-hidden="true">⌨</span> Teclado matemático
    </button>`;

  const painel = document.createElement("div");
  painel.className = "mk-panel";
  painel.id = "mk-panel";
  painel.hidden = true;

  const abas = document.createElement("div");
  abas.className = "mk-tabs";
  abas.setAttribute("role", "tablist");
  painel.appendChild(abas);

  const grades = ABAS.map((aba, i) => {
    const botaoAba = document.createElement("button");
    botaoAba.type = "button";
    botaoAba.className = "mk-tab";
    botaoAba.textContent = aba.nome;
    botaoAba.setAttribute("role", "tab");
    botaoAba.dataset.aba = i;
    abas.appendChild(botaoAba);

    const grade = document.createElement("div");
    grade.className = "mk-grid" + (aba.nome === "Cálculo" ? " mk-grid-calc" : "");
    grade.setAttribute("role", "tabpanel");
    aba.teclas.forEach(([rotulo, inserir, titulo]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mk-key" + (/^\d$/.test(rotulo) ? " mk-num" : "");
      b.textContent = rotulo;
      b.dataset.ins = inserir ?? rotulo;
      b.title = titulo || rotulo;
      b.setAttribute("aria-label", titulo || rotulo);
      grade.appendChild(b);
    });
    painel.appendChild(grade);
    return { botaoAba, grade };
  });

  const controles = document.createElement("div");
  controles.className = "mk-controls";
  controles.innerHTML = `
    <button type="button" class="mk-key mk-ctrl" data-acao="esquerda" aria-label="Mover cursor para a esquerda">←</button>
    <button type="button" class="mk-key mk-ctrl" data-acao="direita" aria-label="Mover cursor para a direita">→</button>
    <button type="button" class="mk-key mk-ctrl" data-acao="pular" title="Pular para o próximo campo" aria-label="Pular para o próximo campo">⇥</button>
    <button type="button" class="mk-key mk-ctrl" data-acao="espaco" aria-label="Espaço">␣</button>
    <button type="button" class="mk-key mk-ctrl" data-acao="apagar" aria-label="Apagar">⌫</button>
    ${ehToque ? `<button type="button" class="mk-key mk-ctrl" data-acao="abc" aria-label="Usar o teclado do celular">ABC</button>` : ""}
    <button type="button" class="mk-key mk-go" data-acao="resolver">Resolver ↵</button>`;
  painel.appendChild(controles);

  referencia.insertAdjacentElement("afterend", barra);
  barra.insertAdjacentElement("afterend", painel);

  // ---------- abas ----------
  function abrirAba(i) {
    grades.forEach(({ botaoAba, grade }, j) => {
      const ativa = i === j;
      botaoAba.classList.toggle("active", ativa);
      botaoAba.setAttribute("aria-selected", String(ativa));
      grade.hidden = !ativa;
    });
  }
  abrirAba(0);

  // ---------- abrir / fechar ----------
  const toggle = barra.querySelector(".mk-toggle");

  function abrir(aberto) {
    painel.hidden = !aberto;
    toggle.setAttribute("aria-expanded", String(aberto));
    toggle.classList.toggle("active", aberto);
    // no celular, o teclado do sistema some enquanto o matemático está aberto
    if (ehToque) campo.inputMode = aberto ? "none" : "text";
  }
  toggle.addEventListener("click", () => abrir(painel.hidden));
  if (ehToque) abrir(true);

  // ---------- edição do texto ----------
  function garantirCursor() {
    if (document.activeElement !== campo) {
      campo.focus({ preventScroll: true });
    }
  }

  function avisarMudanca() {
    campo.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function inserir(modelo) {
    garantirCursor();
    const ini = campo.selectionStart ?? campo.value.length;
    const fim = campo.selectionEnd ?? ini;
    const selecionado = campo.value.slice(ini, fim);
    const marca = modelo.indexOf("§");
    const texto = modelo.replace("§", selecionado);
    campo.setRangeText(texto, ini, fim, "end");
    if (marca >= 0) {
      const pos = ini + marca + selecionado.length;
      campo.setSelectionRange(pos, pos);
    }
    avisarMudanca();
  }

  // apaga "sen(", "lim(x->", "d/dx "… de uma vez, e o par "()" vazio
  const BLOCOS = /(?:arcsen|arccos|arctg|cossec|cotg|sqrt|sen|cos|tg|sec|ln|log)\($|lim\(x->$|d\^2\/dx\^2 $|d\/dx $|e\^\($|f\(x\) = $|derivada implícita de $| quando x tende a $|∫\[$|∫ $/;

  function apagar() {
    garantirCursor();
    const ini = campo.selectionStart, fim = campo.selectionEnd;
    if (ini !== fim) {
      campo.setRangeText("", ini, fim, "end");
    } else if (ini > 0) {
      const antes = campo.value.slice(0, ini);
      const bloco = antes.match(BLOCOS);
      let de = bloco ? ini - bloco[0].length : ini - 1;
      let ate = ini;
      if (/[(\[|]$/.test(antes) && "([|".includes(antes.slice(-1))) {
        const par = { "(": ")", "[": "]", "|": "|" }[antes.slice(-1)];
        if (campo.value[ini] === par) ate = ini + 1;
      }
      campo.setRangeText("", de, ate, "end");
    }
    avisarMudanca();
  }

  function moverCursor(delta) {
    garantirCursor();
    const pos = Math.max(0, Math.min(campo.value.length, (delta < 0 ? campo.selectionStart : campo.selectionEnd) + delta));
    campo.setSelectionRange(pos, pos);
  }

  // pula para depois do próximo ")", "]" ou "," — útil nos modelos lim(x->_) e ∫[_, _]
  function pular() {
    garantirCursor();
    const pos = campo.selectionEnd;
    const resto = campo.value.slice(pos);
    const m = resto.search(/[)\],]/);
    let novo = m === -1 ? campo.value.length : pos + m + 1;
    if (campo.value[novo] === " ") novo++;
    campo.setSelectionRange(novo, novo);
  }

  // impede que o campo perca o foco (e o cursor) ao tocar nas teclas
  painel.addEventListener("pointerdown", ev => {
    if (ev.target.closest("button")) ev.preventDefault();
  });

  painel.addEventListener("click", ev => {
    const b = ev.target.closest("button");
    if (!b) return;

    if (b.classList.contains("mk-tab")) {
      abrirAba(Number(b.dataset.aba));
      return;
    }

    const acao = b.dataset.acao;
    if (acao === "apagar") apagar();
    else if (acao === "esquerda") moverCursor(-1);
    else if (acao === "direita") moverCursor(1);
    else if (acao === "pular") pular();
    else if (acao === "espaco") inserir(" ");
    else if (acao === "resolver") document.getElementById("calcular")?.click();
    else if (acao === "abc") {
      abrir(false);
      campo.blur();
      setTimeout(() => campo.focus(), 50);
    } else if (b.dataset.ins !== undefined) {
      inserir(b.dataset.ins);
    }
  });

  // segurar ⌫ apaga continuamente
  let repetir = null;
  const apagarBtn = controles.querySelector('[data-acao="apagar"]');
  apagarBtn.addEventListener("pointerdown", () => {
    clearInterval(repetir);
    let atraso = setTimeout(() => { repetir = setInterval(apagar, 70); }, 450);
    const parar = () => { clearTimeout(atraso); clearInterval(repetir); window.removeEventListener("pointerup", parar); };
    window.addEventListener("pointerup", parar);
  });

  // tocar no campo com o teclado matemático fechado volta ao teclado normal
  campo.addEventListener("focus", () => {
    if (ehToque && painel.hidden) campo.inputMode = "text";
  });
})();
