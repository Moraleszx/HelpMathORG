const R = String.raw;

const AULAS = {

  // =======================================================
  // FUNÇÕES
  // =======================================================
  funcoes: {
    eyebrow: "MATEMÁTICA",
    titulo: "Funções",
    resumo: "Entenda o que é uma função, conheça os tipos principais e aprenda a encontrar raízes, vértice e domínio.",
    conceito: [
      R`Uma **função** é uma regra que associa cada valor de $x$ (a entrada) a **um único** valor de $y$ (a saída). Escrevemos $y = f(x)$ e lemos "f de x".`,
      R`Exemplo: em $f(x) = 2x + 1$, se $x = 3$, então $f(3) = 2\cdot 3 + 1 = 7$. A função "pega" o 3 e "devolve" o 7.`,
      R`O **domínio** é o conjunto de valores de $x$ que podem entrar na função. A **raiz** (ou zero) é o valor de $x$ que faz $f(x) = 0$, ou seja, onde o gráfico corta o eixo $x$.`,
    ],
    regras: {
      titulo: "Tipos principais",
      itens: [
        { nome: "Afim (1º grau)", formula: R`f(x) = ax + b`, nota: R`Gráfico é uma reta. $a$ é a inclinação e $b$ é onde corta o eixo $y$. Raiz: $x = -\frac{b}{a}$.` },
        { nome: "Quadrática (2º grau)", formula: R`f(x) = ax^2 + bx + c`, nota: R`Gráfico é uma parábola. Se $a > 0$ abre para cima; se $a < 0$, para baixo.` },
        { nome: "Bhaskara", formula: R`x = \frac{-b \pm \sqrt{\Delta}}{2a},\quad \Delta = b^2 - 4ac`, nota: R`$\Delta > 0$: duas raízes. $\Delta = 0$: uma raiz dupla. $\Delta < 0$: nenhuma raiz real.` },
        { nome: "Vértice da parábola", formula: R`V = \left(-\frac{b}{2a},\ -\frac{\Delta}{4a}\right)`, nota: R`É o ponto mais baixo (se $a > 0$) ou mais alto (se $a < 0$) do gráfico.` },
        { nome: "Exponencial", formula: R`f(x) = a^x`, nota: R`Com $a > 0$ e $a \ne 1$. Cresce se $a > 1$ e decresce se $0 < a < 1$. Nunca toca o eixo $x$.` },
        { nome: "Logarítmica", formula: R`f(x) = \log_a x`, nota: R`É a inversa da exponencial. Só existe para $x > 0$.` },
        { nome: "Trigonométrica (seno e cosseno)", formula: R`f(x) = a\,\sen(bx),\quad g(x) = a\,\cos(bx)`, nota: R`Gráfico é uma onda. Amplitude $|a|$: a imagem vai de $-|a|$ a $|a|$. Período $\frac{2\pi}{|b|}$.` },
        { nome: "Trigonométrica (tangente)", formula: R`f(x) = \tg x = \frac{\sen x}{\cos x}`, nota: R`Não existe onde $\cos x = 0$, ou seja, $x \ne \frac{\pi}{2} + k\pi$. Período $\pi$ e imagem $\mathbb{R}$.` },
      ],
    },
    metodo: {
      titulo: "Como analisar uma função",
      passos: [
        R`**Identifique o tipo** olhando o maior expoente de $x$ (1 = afim, 2 = quadrática) ou se aparece $\sen$, $\cos$ ou $\tg$ (trigonométrica).`,
        R`**Separe os coeficientes** $a$, $b$ e $c$, sempre com o sinal que está na frente.`,
        R`**Ache as raízes** fazendo $f(x) = 0$.`,
        R`**Ache onde corta o eixo y** calculando $f(0)$.`,
        R`**Na quadrática, ache o vértice** e veja se a parábola abre para cima ou para baixo.`,
        R`**Confira o domínio:** raiz quadrada exige radicando $\ge 0$ e denominador não pode ser $0$.`,
      ],
    },
    exemplos: [
      {
        titulo: "Função afim",
        enunciado: R`Analise $f(x) = 2x - 6$.`,
        passos: [
          { texto: R`É uma função afim. Os coeficientes são:`, formula: R`a = 2,\quad b = -6` },
          { texto: R`Raiz: igualamos a zero e isolamos $x$.`, formula: R`2x - 6 = 0 \;\Rightarrow\; 2x = 6 \;\Rightarrow\; x = 3` },
          { texto: R`Corte no eixo $y$: substituímos $x = 0$.`, formula: R`f(0) = 2\cdot 0 - 6 = -6` },
          { texto: R`Como $a = 2 > 0$, a função é **crescente**.` },
        ],
        resposta: R`\text{Raiz } x = 3,\ \text{corta o eixo } y \text{ em } -6,\ \text{crescente}`,
        testar: "f(x) = 2x - 6",
      },
      {
        titulo: "Função quadrática",
        enunciado: R`Encontre as raízes e o vértice de $f(x) = x^2 - 5x + 6$.`,
        passos: [
          { texto: R`Coeficientes:`, formula: R`a = 1,\quad b = -5,\quad c = 6` },
          { texto: R`Calculamos o discriminante:`, formula: R`\Delta = (-5)^2 - 4\cdot 1\cdot 6 = 25 - 24 = 1` },
          { texto: R`Como $\Delta > 0$, há duas raízes. Aplicamos Bhaskara:`, formula: R`x = \frac{5 \pm \sqrt{1}}{2} \;\Rightarrow\; x_1 = 3,\quad x_2 = 2` },
          { texto: R`Vértice:`, formula: R`x_V = -\frac{-5}{2\cdot 1} = \frac{5}{2},\qquad y_V = -\frac{1}{4\cdot 1} = -\frac{1}{4}` },
          { texto: R`Como $a = 1 > 0$, a parábola abre para cima e o vértice é o **ponto de mínimo**.` },
        ],
        resposta: R`x_1 = 2,\ x_2 = 3,\quad V = \left(\tfrac{5}{2},\ -\tfrac{1}{4}\right)`,
        testar: "f(x) = x^2 - 5x + 6",
      },
      {
        titulo: "Domínio",
        enunciado: R`Qual é o domínio de $f(x) = \sqrt{x - 4}$?`,
        passos: [
          { texto: R`Não existe raiz quadrada de número negativo nos reais. Então o que está dentro da raiz precisa ser $\ge 0$:`, formula: R`x - 4 \ge 0` },
          { texto: R`Resolvemos a inequação:`, formula: R`x \ge 4` },
        ],
        resposta: R`D = [4,\ +\infty)`,
        testar: "f(x) = sqrt(x - 4)",
      },
      {
        titulo: "Função trigonométrica",
        enunciado: R`Encontre a amplitude, o período e a imagem de $f(x) = 3\,\sen(2x)$.`,
        passos: [
          { texto: R`Comparamos com $f(x) = a\,\sen(bx)$:`, formula: R`a = 3,\quad b = 2` },
          { texto: R`A amplitude é o valor de $|a|$:`, formula: R`|a| = 3` },
          { texto: R`O período é o tamanho de uma onda completa:`, formula: R`P = \frac{2\pi}{|b|} = \frac{2\pi}{2} = \pi` },
          { texto: R`Como $\sen(2x)$ vai de $-1$ a $1$, multiplicando por 3 a função vai de $-3$ a $3$.` },
        ],
        resposta: R`\text{Amplitude } 3,\ \text{período } \pi,\ \text{Im} = [-3,\ 3]`,
        testar: "f(x) = 3 sen(2x)",
      },
    ],
    erros: [
      R`Esquecer o sinal do coeficiente: em $x^2 - 5x + 6$, o $b$ é $-5$, não $5$.`,
      R`Errar $-b$ quando $b$ é negativo: se $b = -5$, então $-b = 5$.`,
      R`Achar que $\Delta < 0$ significa "erro": significa apenas que a função **não corta** o eixo $x$.`,
      R`Esquecer as restrições de domínio (raiz de número negativo, divisão por zero, log de número $\le 0$).`,
      R`Calcular o período como $2\pi \cdot b$: o certo é **dividir**, $\frac{2\pi}{|b|}$.`,
    ],
    exercicios: [
      { enunciado: R`Encontre a raiz de $f(x) = 3x + 9$.`, resposta: R`x = -3`, testar: "f(x) = 3x + 9" },
      { enunciado: R`Encontre as raízes de $f(x) = x^2 - 4$.`, resposta: R`x = -2 \text{ e } x = 2`, testar: "f(x) = x^2 - 4" },
      { enunciado: R`Encontre o vértice de $f(x) = x^2 - 6x + 5$.`, resposta: R`V = (3,\ -4)`, testar: "f(x) = x^2 - 6x + 5" },
      { enunciado: R`Encontre o período de $f(x) = \cos(4x)$.`, resposta: R`P = \frac{\pi}{2}`, testar: "f(x) = cos(4x)" },
    ],
  },

  // =======================================================
  // LIMITES
  // =======================================================
  limites: {
    eyebrow: "CÁLCULO DIFERENCIAL",
    titulo: "Limites",
    resumo: "Descubra de qual valor uma função se aproxima e aprenda a sair das indeterminações como 0/0.",
    conceito: [
      R`O **limite** responde à pergunta: "quando $x$ chega cada vez mais perto de um valor $a$, de qual valor $f(x)$ se aproxima?"`,
      R`Escrevemos $\displaystyle\lim_{x \to a} f(x) = L$. O importante é o **comportamento perto** de $a$, e não necessariamente o valor exato em $a$. A função nem precisa existir em $a$.`,
      R`O limite só existe se, chegando **pela esquerda** ($x \to a^-$) e **pela direita** ($x \to a^+$), a função se aproxima do **mesmo valor**.`,
    ],
    destaque: R`\lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L`,
    regras: {
      titulo: "Resultados que você vai usar muito",
      itens: [
        { nome: "Polinômios", formula: R`\lim_{x \to a} p(x) = p(a)`, nota: R`Em polinômios basta substituir. Eles são contínuos em todo lugar.` },
        { nome: "Limite fundamental trigonométrico", formula: R`\lim_{x \to 0} \frac{\sen x}{x} = 1`, nota: R`Com $x$ em radianos.` },
        { nome: "Limite fundamental exponencial", formula: R`\lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x = e`, nota: R`É a origem do número $e \approx 2{,}718$.` },
        { nome: "Número sobre infinito", formula: R`\lim_{x \to \infty} \frac{k}{x^n} = 0`, nota: R`Para qualquer constante $k$ e $n > 0$.` },
        { nome: "Formas indeterminadas", formula: R`\frac{0}{0},\ \frac{\infty}{\infty},\ \infty - \infty,\ 0 \cdot \infty,\ 1^\infty`, nota: R`Não têm valor pronto. É preciso transformar a expressão antes de calcular.` },
        { nome: "L'Hôpital", formula: R`\lim \frac{f}{g} = \lim \frac{f'}{g'}`, nota: R`Vale quando dá $\frac{0}{0}$ ou $\frac{\infty}{\infty}$. Deriva-se em cima e embaixo **separadamente**.` },
      ],
    },
    metodo: {
      titulo: "Roteiro para resolver qualquer limite",
      passos: [
        R`**Substitua** $x$ pelo valor de $a$.`,
        R`**Deu um número?** Esse é o limite. Pronto!`,
        R`**Deu $\frac{0}{0}$?** Fatore e simplifique, racionalize (se tiver raiz) ou use L'Hôpital.`,
        R`**Deu $\frac{k}{0}$ com $k \ne 0$?** O limite vai para $\pm\infty$. Analise os limites laterais para ver o sinal.`,
        R`**$x \to \infty$ com fração de polinômios?** Divida tudo pela maior potência de $x$ do denominador.`,
        R`**Tem seno?** Tente transformar no limite fundamental $\frac{\sen u}{u} \to 1$.`,
      ],
    },
    exemplos: [
      {
        titulo: "Substituição direta",
        enunciado: R`Calcule $\displaystyle\lim_{x \to 2} (x^2 + 3x)$.`,
        passos: [
          { texto: R`É um polinômio, então basta substituir $x = 2$:`, formula: R`2^2 + 3\cdot 2 = 4 + 6 = 10` },
        ],
        resposta: R`\lim_{x \to 2} (x^2 + 3x) = 10`,
        testar: "lim(x->2) x^2 + 3x",
      },
      {
        titulo: "Indeterminação 0/0 (fatoração)",
        enunciado: R`Calcule $\displaystyle\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$.`,
        passos: [
          { texto: R`Substituindo $x = 3$ aparece uma indeterminação:`, formula: R`\frac{3^2 - 9}{3 - 3} = \frac{0}{0}` },
          { texto: R`Fatoramos o numerador com a diferença de quadrados $a^2 - b^2 = (a - b)(a + b)$:`, formula: R`\frac{x^2 - 9}{x - 3} = \frac{(x - 3)(x + 3)}{x - 3}` },
          { texto: R`Cortamos $(x - 3)$. Podemos fazer isso porque $x$ está perto de 3, mas não é igual a 3:`, formula: R`= x + 3` },
          { texto: R`Agora substituímos:`, formula: R`3 + 3 = 6` },
        ],
        resposta: R`\lim_{x \to 3} \frac{x^2 - 9}{x - 3} = 6`,
        testar: "lim(x->3) (x^2 - 9)/(x - 3)",
      },
      {
        titulo: "Limite no infinito",
        enunciado: R`Calcule $\displaystyle\lim_{x \to \infty} \frac{3x^2 + 1}{x^2 - 2}$.`,
        passos: [
          { texto: R`Substituir dá $\frac{\infty}{\infty}$. Dividimos tudo pela maior potência do denominador, $x^2$:`, formula: R`\frac{3x^2 + 1}{x^2 - 2} = \frac{3 + \frac{1}{x^2}}{1 - \frac{2}{x^2}}` },
          { texto: R`Quando $x \to \infty$, as frações $\frac{1}{x^2}$ e $\frac{2}{x^2}$ vão para $0$:`, formula: R`\frac{3 + 0}{1 - 0} = 3` },
        ],
        resposta: R`\lim_{x \to \infty} \frac{3x^2 + 1}{x^2 - 2} = 3`,
        testar: "lim(x->oo) (3x^2 + 1)/(x^2 - 2)",
      },
      {
        titulo: "Limite fundamental",
        enunciado: R`Calcule $\displaystyle\lim_{x \to 0} \frac{\sen(3x)}{x}$.`,
        passos: [
          { texto: R`Substituir dá $\frac{0}{0}$. Queremos o formato $\frac{\sen u}{u}$ com $u = 3x$. Para isso, multiplicamos em cima e embaixo por 3:`, formula: R`\frac{\sen(3x)}{x} = 3 \cdot \frac{\sen(3x)}{3x}` },
          { texto: R`Quando $x \to 0$, também $3x \to 0$. Então $\frac{\sen(3x)}{3x} \to 1$:`, formula: R`3 \cdot 1 = 3` },
        ],
        resposta: R`\lim_{x \to 0} \frac{\sen(3x)}{x} = 3`,
        testar: "lim(x->0) sen(3x)/x",
      },
      {
        titulo: "Limites laterais diferentes",
        enunciado: R`O limite $\displaystyle\lim_{x \to 0} \frac{1}{x}$ existe?`,
        passos: [
          { texto: R`Pela direita, $x$ é positivo e muito pequeno (0,1; 0,01; 0,001…), então $\frac{1}{x}$ fica enorme e positivo:`, formula: R`\lim_{x \to 0^+} \frac{1}{x} = +\infty` },
          { texto: R`Pela esquerda, $x$ é negativo e muito pequeno, então $\frac{1}{x}$ fica enorme e negativo:`, formula: R`\lim_{x \to 0^-} \frac{1}{x} = -\infty` },
          { texto: R`Os laterais são diferentes, então o limite bilateral **não existe**.` },
        ],
        resposta: R`\text{O limite não existe}`,
        testar: "lim(x->0) 1/x",
      },
    ],
    erros: [
      R`Dizer que $\frac{0}{0} = 0$ ou que $\frac{0}{0} = 1$. É uma **indeterminação**: o resultado depende da expressão.`,
      R`Dizer que $\frac{\infty}{\infty} = 1$. Também é indeterminação.`,
      R`Usar L'Hôpital como regra do quociente. Deriva-se o numerador e o denominador **separadamente**.`,
      R`Esquecer de checar os limites laterais quando aparece $\frac{k}{0}$.`,
      R`Usar o limite fundamental com $x$ em graus. Ele só vale em radianos.`,
    ],
    exercicios: [
      { enunciado: R`Calcule $\displaystyle\lim_{x \to 1} \frac{x^2 - 1}{x - 1}$.`, resposta: R`2`, testar: "lim(x->1) (x^2 - 1)/(x - 1)" },
      { enunciado: R`Calcule $\displaystyle\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$. Dica: racionalize.`, resposta: R`\frac{1}{4}`, testar: "lim(x->4) (sqrt(x) - 2)/(x - 4)" },
      { enunciado: R`Calcule $\displaystyle\lim_{x \to \infty} \frac{5x + 2}{2x - 1}$.`, resposta: R`\frac{5}{2}`, testar: "lim(x->oo) (5x + 2)/(2x - 1)" },
    ],
  },

  // =======================================================
  // DERIVADAS
  // =======================================================
  derivadas: {
    eyebrow: "CÁLCULO DIFERENCIAL",
    titulo: "Derivadas",
    resumo: "Aprenda as regras de derivação, quando usar cada uma e como achar a reta tangente.",
    conceito: [
      R`A **derivada** mede a **taxa de variação instantânea** de uma função: o quanto $f(x)$ muda quando $x$ muda um pouquinho.`,
      R`Geometricamente, $f'(a)$ é a **inclinação da reta tangente** ao gráfico no ponto $x = a$. Se $f'(a) > 0$ a função está subindo; se $f'(a) < 0$, está descendo; se $f'(a) = 0$, pode ser um máximo ou mínimo.`,
      R`Na física, se $s(t)$ é a posição, então $s'(t)$ é a velocidade.`,
    ],
    destaque: R`f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}`,
    regras: {
      titulo: "Tabela de derivadas",
      itens: [
        { nome: "Constante", formula: R`(k)' = 0`, nota: R`Número sozinho não varia.` },
        { nome: "Potência", formula: R`(x^n)' = n\,x^{n-1}`, nota: R`O expoente desce multiplicando e diminui 1.` },
        { nome: "Exponencial", formula: R`(e^x)' = e^x,\quad (a^x)' = a^x \ln a`, nota: R`A única função que é a própria derivada é $e^x$ (e seus múltiplos).` },
        { nome: "Logaritmo", formula: R`(\ln x)' = \frac{1}{x}`, nota: R`Para $x > 0$.` },
        { nome: "Trigonométricas", formula: R`(\sen x)' = \cos x,\quad (\cos x)' = -\sen x,\quad (\tg x)' = \sec^2 x`, nota: R`Cuidado com o sinal negativo na derivada do cosseno.` },
        { nome: "Soma", formula: R`(f + g)' = f' + g'`, nota: R`Deriva-se termo a termo.` },
        { nome: "Produto", formula: R`(u\,v)' = u'\,v + u\,v'`, nota: R`"Deriva o primeiro e mantém o segundo, mais mantém o primeiro e deriva o segundo".` },
        { nome: "Quociente", formula: R`\left(\frac{u}{v}\right)' = \frac{u'\,v - u\,v'}{v^2}`, nota: R`A ordem importa por causa do sinal de menos.` },
        { nome: "Cadeia", formula: R`[f(g(x))]' = f'(g(x)) \cdot g'(x)`, nota: R`Deriva "a de fora" mantendo a de dentro e multiplica pela derivada "da de dentro".` },
      ],
    },
    metodo: {
      titulo: "Como derivar passo a passo",
      passos: [
        R`**Olhe a estrutura** da função: é soma, produto, quociente ou uma função dentro de outra?`,
        R`**Soma de termos:** derive cada termo separadamente.`,
        R`**Dois fatores com $x$ multiplicando:** regra do produto.`,
        R`**Fração com $x$ em cima e embaixo:** regra do quociente.`,
        R`**Algo diferente de $x$ dentro de uma função** (como $\sen(x^2)$ ou $(2x + 1)^5$): regra da cadeia.`,
        R`**Simplifique** o resultado no final.`,
      ],
    },
    exemplos: [
      {
        titulo: "Regra da potência",
        enunciado: R`Derive $f(x) = 3x^4 - 5x^2 + 7x - 2$.`,
        passos: [
          { texto: R`Derivamos cada termo com $(x^n)' = n\,x^{n-1}$:`, formula: R`(3x^4)' = 12x^3,\quad (-5x^2)' = -10x,\quad (7x)' = 7,\quad (-2)' = 0` },
          { texto: R`Juntamos os resultados:`, formula: R`f'(x) = 12x^3 - 10x + 7` },
        ],
        resposta: R`f'(x) = 12x^3 - 10x + 7`,
        testar: "derivada de 3x^4 - 5x^2 + 7x - 2",
      },
      {
        titulo: "Regra do produto",
        enunciado: R`Derive $f(x) = x^2 \sen x$.`,
        passos: [
          { texto: R`São dois fatores com $x$. Chamamos:`, formula: R`u = x^2 \;\Rightarrow\; u' = 2x,\qquad v = \sen x \;\Rightarrow\; v' = \cos x` },
          { texto: R`Aplicamos $(u\,v)' = u'\,v + u\,v'$:`, formula: R`f'(x) = 2x\,\sen x + x^2 \cos x` },
        ],
        resposta: R`f'(x) = 2x\,\sen x + x^2 \cos x`,
        testar: "derivada de x^2 sen(x)",
      },
      {
        titulo: "Regra do quociente",
        enunciado: R`Derive $f(x) = \dfrac{x + 1}{x - 1}$.`,
        passos: [
          { texto: R`Numerador e denominador:`, formula: R`u = x + 1 \;\Rightarrow\; u' = 1,\qquad v = x - 1 \;\Rightarrow\; v' = 1` },
          { texto: R`Aplicamos a regra do quociente:`, formula: R`f'(x) = \frac{1\cdot(x - 1) - (x + 1)\cdot 1}{(x - 1)^2}` },
          { texto: R`Simplificamos o numerador:`, formula: R`x - 1 - x - 1 = -2 \;\Rightarrow\; f'(x) = \frac{-2}{(x - 1)^2}` },
        ],
        resposta: R`f'(x) = -\frac{2}{(x - 1)^2}`,
        testar: "derivada de (x + 1)/(x - 1)",
      },
      {
        titulo: "Regra da cadeia",
        enunciado: R`Derive $f(x) = (2x + 1)^5$.`,
        passos: [
          { texto: R`Tem uma função "de dentro" e uma "de fora":`, formula: R`\text{dentro: } g = 2x + 1,\qquad \text{fora: } g^5` },
          { texto: R`Derivamos a de fora mantendo a de dentro:`, formula: R`5\,(2x + 1)^4` },
          { texto: R`Multiplicamos pela derivada da de dentro, $(2x + 1)' = 2$:`, formula: R`f'(x) = 5\,(2x + 1)^4 \cdot 2 = 10\,(2x + 1)^4` },
        ],
        resposta: R`f'(x) = 10\,(2x + 1)^4`,
        testar: "derivada de (2x + 1)^5",
      },
      {
        titulo: "Reta tangente",
        enunciado: R`Encontre a reta tangente a $f(x) = x^2$ no ponto em que $x = 3$.`,
        passos: [
          { texto: R`Ponto de tangência:`, formula: R`f(3) = 3^2 = 9 \;\Rightarrow\; (3,\ 9)` },
          { texto: R`Inclinação, que é a derivada no ponto:`, formula: R`f'(x) = 2x \;\Rightarrow\; m = f'(3) = 6` },
          { texto: R`Equação da reta $y - y_0 = m\,(x - x_0)$:`, formula: R`y - 9 = 6\,(x - 3) \;\Rightarrow\; y = 6x - 9` },
        ],
        resposta: R`y = 6x - 9`,
        testar: "derivada de x^2",
      },
    ],
    erros: [
      R`Achar que a derivada do produto é o produto das derivadas: $(u\,v)' \ne u' \cdot v'$.`,
      R`Esquecer de multiplicar pela derivada de dentro na regra da cadeia.`,
      R`Trocar a ordem no quociente: é $u'\,v - u\,v'$, e não o contrário.`,
      R`Errar o sinal: $(\cos x)' = -\sen x$.`,
      R`Achar que $(e^{2x})' = e^{2x}$. Pela cadeia, $(e^{2x})' = 2e^{2x}$.`,
    ],
    exercicios: [
      { enunciado: R`Derive $f(x) = x^3 - 4x$.`, resposta: R`f'(x) = 3x^2 - 4`, testar: "derivada de x^3 - 4x" },
      { enunciado: R`Derive $f(x) = e^{2x}$.`, resposta: R`f'(x) = 2e^{2x}`, testar: "derivada de e^(2x)" },
      { enunciado: R`Derive $f(x) = \ln(x^2 + 1)$.`, resposta: R`f'(x) = \frac{2x}{x^2 + 1}`, testar: "derivada de ln(x^2 + 1)" },
    ],
  },

  // =======================================================
  // INTEGRAIS
  // =======================================================
  integrais: {
    eyebrow: "CÁLCULO INTEGRAL",
    titulo: "Integrais",
    resumo: "Aprenda a integrar como o caminho inverso da derivada e a calcular áreas com a integral definida.",
    conceito: [
      R`A **integral indefinida** é o caminho inverso da derivada. Integrar $f(x)$ é encontrar uma função $F(x)$, chamada **primitiva**, cuja derivada é $f(x)$.`,
      R`Somamos sempre uma constante $+\,C$, porque a derivada de qualquer constante é zero. Por exemplo: $x^2$, $x^2 + 5$ e $x^2 - 7$ têm a mesma derivada, $2x$.`,
      R`A **integral definida** $\int_a^b f(x)\,dx$ é um número: a área com sinal entre o gráfico e o eixo $x$, de $a$ até $b$. Ela é calculada com o **Teorema Fundamental do Cálculo**.`,
    ],
    destaque: R`\int_a^b f(x)\,dx = F(b) - F(a), \quad \text{onde } F' = f`,
    regras: {
      titulo: "Tabela de integrais",
      itens: [
        { nome: "Constante", formula: R`\int k\,dx = kx + C`, nota: R`Exemplo: $\int 5\,dx = 5x + C$.` },
        { nome: "Potência", formula: R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C`, nota: R`Soma 1 no expoente e divide pelo novo expoente. Vale para $n \ne -1$.` },
        { nome: "Um sobre x", formula: R`\int \frac{1}{x}\,dx = \ln|x| + C`, nota: R`É o caso $n = -1$, que a regra da potência não cobre.` },
        { nome: "Exponencial", formula: R`\int e^x\,dx = e^x + C,\quad \int e^{kx}\,dx = \frac{e^{kx}}{k} + C`, nota: R`$e^x$ é a própria integral.` },
        { nome: "Trigonométricas", formula: R`\int \sen x\,dx = -\cos x + C,\quad \int \cos x\,dx = \sen x + C`, nota: R`O sinal de menos fica no seno, ao contrário da derivada.` },
        { nome: "Substituição", formula: R`u = g(x),\quad du = g'(x)\,dx`, nota: R`Use quando aparecer uma função e a derivada dela multiplicando.` },
        { nome: "Por partes", formula: R`\int u\,dv = u\,v - \int v\,du`, nota: R`Use em produtos como $x\,e^x$ e $x \sen x$. Para escolher o $u$, siga a ordem LIATE: Logarítmica, Inversa trig., Algébrica, Trigonométrica, Exponencial.` },
      ],
    },
    metodo: {
      titulo: "Como integrar passo a passo",
      passos: [
        R`**Separe a soma** em integrais menores e tire as constantes para fora.`,
        R`**Procure na tabela.** Muitas integrais saem direto.`,
        R`**Tem uma função e a derivada dela multiplicando?** Use substituição.`,
        R`**Produto de tipos diferentes** (polinômio vezes exponencial ou trigonométrica)? Use por partes.`,
        R`**Integral indefinida?** Não esqueça o $+\,C$.`,
        R`**Integral definida?** Ache a primitiva $F$ e calcule $F(b) - F(a)$.`,
        R`**Confira:** derive o resultado. Você deve voltar à função original.`,
      ],
    },
    exemplos: [
      {
        titulo: "Regra da potência",
        enunciado: R`Calcule $\displaystyle\int (3x^2 + 4x - 5)\,dx$.`,
        passos: [
          { texto: R`Integramos termo a termo com $\int x^n\,dx = \frac{x^{n+1}}{n+1}$:`, formula: R`\int 3x^2\,dx = 3\cdot\frac{x^3}{3} = x^3,\qquad \int 4x\,dx = 4\cdot\frac{x^2}{2} = 2x^2,\qquad \int -5\,dx = -5x` },
          { texto: R`Juntamos e somamos a constante:`, formula: R`x^3 + 2x^2 - 5x + C` },
          { texto: R`Conferência: derivando $x^3 + 2x^2 - 5x$ obtemos $3x^2 + 4x - 5$ ✓` },
        ],
        resposta: R`x^3 + 2x^2 - 5x + C`,
        testar: "∫ (3x^2 + 4x - 5) dx",
      },
      {
        titulo: "Integral definida",
        enunciado: R`Calcule $\displaystyle\int_0^2 x^2\,dx$.`,
        passos: [
          { texto: R`Primitiva:`, formula: R`F(x) = \frac{x^3}{3}` },
          { texto: R`Teorema Fundamental, $F(2) - F(0)$:`, formula: R`\frac{2^3}{3} - \frac{0^3}{3} = \frac{8}{3} - 0 = \frac{8}{3}` },
        ],
        resposta: R`\int_0^2 x^2\,dx = \frac{8}{3} \approx 2{,}667`,
        testar: "∫[0, 2] x^2 dx",
      },
      {
        titulo: "Substituição",
        enunciado: R`Calcule $\displaystyle\int 2x\,(x^2 + 1)^3\,dx$.`,
        passos: [
          { texto: R`Repare que $2x$ é a derivada de $x^2 + 1$. Fazemos:`, formula: R`u = x^2 + 1 \;\Rightarrow\; du = 2x\,dx` },
          { texto: R`A integral fica bem mais simples:`, formula: R`\int u^3\,du = \frac{u^4}{4} + C` },
          { texto: R`Voltamos para $x$:`, formula: R`\frac{(x^2 + 1)^4}{4} + C` },
          { texto: R`Se o HelpMath mostrar o resultado expandido, como $\frac{x^8}{4} + x^6 + \dots$, a resposta continua certa. As duas formas diferem só por uma constante, que fica dentro do $C$.` },
        ],
        resposta: R`\frac{(x^2 + 1)^4}{4} + C`,
        testar: "∫ 2x (x^2 + 1)^3 dx",
      },
      {
        titulo: "Por partes",
        enunciado: R`Calcule $\displaystyle\int x\,e^x\,dx$.`,
        passos: [
          { texto: R`Pela ordem LIATE, a parte algébrica vira $u$:`, formula: R`u = x \;\Rightarrow\; du = dx,\qquad dv = e^x\,dx \;\Rightarrow\; v = e^x` },
          { texto: R`Aplicamos $\int u\,dv = u\,v - \int v\,du$:`, formula: R`\int x\,e^x\,dx = x\,e^x - \int e^x\,dx` },
          { texto: R`A integral que sobrou é direta:`, formula: R`= x\,e^x - e^x + C = e^x\,(x - 1) + C` },
        ],
        resposta: R`e^x\,(x - 1) + C`,
        testar: "∫ x e^x dx",
      },
      {
        titulo: "Área sob o seno",
        enunciado: R`Calcule a área sob $\sen x$ de $0$ até $\pi$.`,
        passos: [
          { texto: R`Primitiva:`, formula: R`\int \sen x\,dx = -\cos x` },
          { texto: R`Teorema Fundamental:`, formula: R`\left[-\cos x\right]_0^{\pi} = -\cos \pi - (-\cos 0) = -(-1) + 1 = 2` },
        ],
        resposta: R`\int_0^{\pi} \sen x\,dx = 2`,
        testar: "∫[0, pi] sen(x) dx",
      },
    ],
    erros: [
      R`Esquecer o $+\,C$ na integral indefinida.`,
      R`Usar a regra da potência em $\int \frac{1}{x}\,dx$. Daria divisão por zero; o certo é $\ln|x| + C$.`,
      R`Inverter a ordem na definida: é $F(b) - F(a)$, o de cima menos o de baixo.`,
      R`Integrar produto multiplicando as integrais: $\int f\,g\,dx \ne \int f\,dx \cdot \int g\,dx$.`,
      R`Fazer a substituição e esquecer de trocar o $dx$ por $du$.`,
    ],
    exercicios: [
      { enunciado: R`Calcule $\displaystyle\int \cos x\,dx$.`, resposta: R`\sen x + C`, testar: "∫ cos(x) dx" },
      { enunciado: R`Calcule $\displaystyle\int_1^3 2x\,dx$.`, resposta: R`3^2 - 1^2 = 8`, testar: "∫[1, 3] 2x dx" },
      { enunciado: R`Calcule $\displaystyle\int e^{3x}\,dx$.`, resposta: R`\frac{e^{3x}}{3} + C`, testar: "∫ e^(3x) dx" },
    ],
  },

  // =======================================================
  // EQUAÇÕES
  // =======================================================
  equacoes: {
    eyebrow: "ÁLGEBRA",
    titulo: "Equações",
    resumo: "Aprenda a isolar a incógnita nos tipos de equação mais comuns e a verificar se a resposta realmente serve.",
    conceito: [
      R`Uma **equação** é uma igualdade com um valor desconhecido, a **incógnita** (normalmente $x$). Resolver é encontrar os valores de $x$ que deixam a igualdade verdadeira.`,
      R`A regra de ouro: **o que você faz de um lado, faz do outro.** Somar, subtrair, multiplicar ou dividir (por algo diferente de zero) os dois lados mantém a igualdade.`,
      R`No final, **sempre verifique** substituindo a resposta na equação original. Em equações com raiz ou logaritmo, às vezes aparecem soluções "falsas".`,
    ],
    regras: {
      titulo: "Tipos de equação e como resolver",
      itens: [
        { nome: "1º grau", formula: R`ax + b = 0 \;\Rightarrow\; x = -\frac{b}{a}`, nota: R`Junte os termos com $x$ de um lado e os números do outro.` },
        { nome: "2º grau", formula: R`ax^2 + bx + c = 0`, nota: R`Use Bhaskara: $x = \frac{-b \pm \sqrt{\Delta}}{2a}$ com $\Delta = b^2 - 4ac$.` },
        { nome: "Exponencial", formula: R`a^{f(x)} = a^{g(x)} \;\Rightarrow\; f(x) = g(x)`, nota: R`Escreva os dois lados na mesma base e iguale os expoentes.` },
        { nome: "Logarítmica", formula: R`\log_a f(x) = k \;\Rightarrow\; f(x) = a^k`, nota: R`Condição de existência: o logaritmando precisa ser $> 0$.` },
        { nome: "Irracional (com raiz)", formula: R`\sqrt{f(x)} = g(x) \;\Rightarrow\; f(x) = g(x)^2`, nota: R`Elevar ao quadrado pode criar soluções falsas. **Verifique sempre!**` },
        { nome: "Trigonométrica", formula: R`\sen x = k`, nota: R`Tem infinitas soluções, que se repetem a cada volta ($+\,2k\pi$).` },
      ],
    },
    metodo: {
      titulo: "Roteiro para resolver uma equação",
      passos: [
        R`**Identifique o tipo** de equação.`,
        R`**Anote as restrições:** denominador $\ne 0$, radicando $\ge 0$, logaritmando $> 0$.`,
        R`**Simplifique** cada lado: tire parênteses e junte os termos semelhantes.`,
        R`**Isole $x$** com o método do tipo (operações inversas, Bhaskara, mesma base…).`,
        R`**Verifique** cada solução na equação original e descarte as que não servem.`,
      ],
    },
    exemplos: [
      {
        titulo: "1º grau",
        enunciado: R`Resolva $3x - 7 = 2x + 5$.`,
        passos: [
          { texto: R`Passamos os termos com $x$ para a esquerda e os números para a direita, trocando o sinal:`, formula: R`3x - 2x = 5 + 7` },
          { texto: R`Simplificamos:`, formula: R`x = 12` },
          { texto: R`Verificação: $3\cdot 12 - 7 = 29$ e $2\cdot 12 + 5 = 29$ ✓` },
        ],
        resposta: R`x = 12`,
        testar: "3x - 7 = 2x + 5",
      },
      {
        titulo: "2º grau",
        enunciado: R`Resolva $x^2 - 5x + 6 = 0$.`,
        passos: [
          { texto: R`Coeficientes e discriminante:`, formula: R`a = 1,\ b = -5,\ c = 6 \;\Rightarrow\; \Delta = 25 - 24 = 1` },
          { texto: R`Bhaskara:`, formula: R`x = \frac{5 \pm 1}{2} \;\Rightarrow\; x_1 = 3,\quad x_2 = 2` },
          { texto: R`Verificação: $3^2 - 15 + 6 = 0$ ✓ e $2^2 - 10 + 6 = 0$ ✓` },
        ],
        resposta: R`x = 2 \;\text{ ou }\; x = 3`,
        testar: "x^2 - 5x + 6 = 0",
      },
      {
        titulo: "Exponencial",
        enunciado: R`Resolva $2^{x + 1} = 32$.`,
        passos: [
          { texto: R`Escrevemos 32 como potência de 2:`, formula: R`32 = 2^5 \;\Rightarrow\; 2^{x + 1} = 2^5` },
          { texto: R`Bases iguais, então os expoentes são iguais:`, formula: R`x + 1 = 5 \;\Rightarrow\; x = 4` },
        ],
        resposta: R`x = 4`,
        testar: "2^(x+1) = 32",
      },
      {
        titulo: "Logarítmica",
        enunciado: R`Resolva $\log_2(x - 1) = 3$.`,
        passos: [
          { texto: R`Condição de existência:`, formula: R`x - 1 > 0 \;\Rightarrow\; x > 1` },
          { texto: R`Pela definição de logaritmo, $\log_a b = k \iff b = a^k$:`, formula: R`x - 1 = 2^3 = 8 \;\Rightarrow\; x = 9` },
          { texto: R`Como $9 > 1$, a solução vale ✓` },
        ],
        resposta: R`x = 9`,
        testar: "log_2(x - 1) = 3",
      },
      {
        titulo: "Com raiz (cuidado com solução falsa)",
        enunciado: R`Resolva $\sqrt{x + 5} = x - 1$.`,
        passos: [
          { texto: R`Elevamos os dois lados ao quadrado:`, formula: R`x + 5 = (x - 1)^2 = x^2 - 2x + 1` },
          { texto: R`Passamos tudo para um lado:`, formula: R`x^2 - 3x - 4 = 0 \;\Rightarrow\; x = 4 \;\text{ ou }\; x = -1` },
          { texto: R`Verificamos $x = 4$. Os dois lados dão 3, então **serve** ✓`, formula: R`\sqrt{4 + 5} = \sqrt{9} = 3 \quad\text{e}\quad 4 - 1 = 3` },
          { texto: R`Verificamos $x = -1$. Os lados dão resultados diferentes, então **não serve** ✗`, formula: R`\sqrt{-1 + 5} = \sqrt{4} = 2 \quad\text{mas}\quad -1 - 1 = -2` },
          { texto: R`O $x = -1$ é uma **raiz estranha**: surgiu ao elevar ao quadrado, mas não serve na equação original.` },
        ],
        resposta: R`x = 4`,
        testar: "sqrt(x + 5) = x - 1",
      },
      {
        titulo: "Trigonométrica",
        enunciado: R`Resolva $\sen x = \frac{1}{2}$.`,
        passos: [
          { texto: R`No círculo trigonométrico, o seno vale $\frac{1}{2}$ em dois ângulos da primeira volta:`, formula: R`x = \frac{\pi}{6} \;(30^\circ) \quad\text{e}\quad x = \frac{5\pi}{6} \;(150^\circ)` },
          { texto: R`Como o seno se repete a cada volta completa, somamos $2k\pi$ com $k$ inteiro:`, formula: R`x = \frac{\pi}{6} + 2k\pi \quad\text{ou}\quad x = \frac{5\pi}{6} + 2k\pi,\quad k \in \mathbb{Z}` },
        ],
        resposta: R`x = \frac{\pi}{6} + 2k\pi \;\text{ ou }\; x = \frac{5\pi}{6} + 2k\pi`,
        testar: "sen(x) = 1/2",
      },
    ],
    erros: [
      R`Esquecer de trocar o sinal ao passar um termo para o outro lado.`,
      R`Dividir os dois lados por $x$: isso faz perder a solução $x = 0$. Em $x^2 = 3x$, o certo é fatorar, $x(x - 3) = 0$, e obter $x = 0$ ou $x = 3$.`,
      R`Não verificar as soluções em equações com raiz ou logaritmo.`,
      R`Escrever $\sqrt{x^2} = x$. O certo é $\sqrt{x^2} = |x|$, e por isso $x^2 = 16$ tem duas soluções: $\pm 4$.`,
    ],
    exercicios: [
      { enunciado: R`Resolva $5x + 3 = 18$.`, resposta: R`x = 3`, testar: "5x + 3 = 18" },
      { enunciado: R`Resolva $x^2 - 16 = 0$.`, resposta: R`x = -4 \;\text{ ou }\; x = 4`, testar: "x^2 - 16 = 0" },
      { enunciado: R`Resolva $3^x = 81$.`, resposta: R`x = 4`, testar: "3^x = 81" },
    ],
  },
};


// =========================================
// RENDERIZAÇÃO
// =========================================

const MACROS_KATEX = {
  "\\sen": "\\operatorname{sen}",
  "\\tg": "\\operatorname{tg}",
  "\\cotg": "\\operatorname{cotg}",
  "\\cossec": "\\operatorname{cossec}",
};

function aulaTeX(latex, emBloco) {
  if (window.katex) {
    try {
      return katex.renderToString(latex, {
        displayMode: emBloco,
        throwOnError: false,
        output: "html",
        macros: { ...MACROS_KATEX },
      });
    } catch {
      /* cai no texto puro */
    }
  }
  return `<code>${escaparHTML(latex)}</code>`;
}

// Texto com **negrito**, $fórmula na linha$ e $$fórmula em destaque$$
function aulaTexto(texto) {
  // 1) troca cada fórmula por uma marca, 2) escapa o texto e aplica o negrito,
  // 3) devolve as fórmulas já desenhadas. Assim o negrito pode conter fórmulas.
  const formulas = [];
  const marcado = texto.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_, bloco, linha) => {
    formulas.push(bloco !== undefined ? aulaTeX(bloco, true) : aulaTeX(linha, false));
    return `\u0000${formulas.length - 1}\u0000`;
  });
  return escaparHTML(marcado)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\u0000(\d+)\u0000/g, (_, i) => formulas[Number(i)]);
}

function botaoTestar(expr, tipo, rotulo = "Resolver no HelpMath") {
  return `
    <button class="aula-testar" data-expr="${escaparHTML(expr)}" data-assunto="${tipo}">
      <span>${rotulo}</span><span aria-hidden="true">→</span>
    </button>`;
}

function montarAula(tipo, aula) {
  const id = sufixo => `${tipo}-${sufixo}`;

  const indice = [
    ["conceito", "O que é"],
    ["regras", aula.regras.titulo],
    ["metodo", "Passo a passo"],
    ["exemplos", "Exemplos resolvidos"],
    ["erros", "Erros comuns"],
    ["pratique", "Pratique"],
  ];

  const conceito = `
    <section class="aula-bloco" id="${id("conceito")}">
      <h2><span class="aula-num">1</span> O que é</h2>
      ${aula.conceito.map(p => `<p>${aulaTexto(p)}</p>`).join("")}
      ${aula.destaque ? `<div class="aula-destaque">${aulaTeX(aula.destaque, true)}</div>` : ""}
    </section>`;

  const regras = `
    <section class="aula-bloco" id="${id("regras")}">
      <h2><span class="aula-num">2</span> ${escaparHTML(aula.regras.titulo)}</h2>
      <div class="aula-regras">
        ${aula.regras.itens.map(r => `
          <div class="aula-regra">
            <strong>${escaparHTML(r.nome)}</strong>
            <div class="aula-regra-formula">${aulaTeX(r.formula, true)}</div>
            <p>${aulaTexto(r.nota)}</p>
          </div>`).join("")}
      </div>
    </section>`;

  const metodo = `
    <section class="aula-bloco" id="${id("metodo")}">
      <h2><span class="aula-num">3</span> ${escaparHTML(aula.metodo.titulo)}</h2>
      <ol class="aula-metodo">
        ${aula.metodo.passos.map(p => `<li>${aulaTexto(p)}</li>`).join("")}
      </ol>
    </section>`;

  const exemplos = `
    <section class="aula-bloco" id="${id("exemplos")}">
      <h2><span class="aula-num">4</span> Exemplos resolvidos</h2>
      ${aula.exemplos.map((ex, i) => `
        <article class="aula-exemplo">
          <header>
            <span class="card-label">EXEMPLO ${i + 1}</span>
            <h3>${escaparHTML(ex.titulo)}</h3>
          </header>
          <p class="aula-enunciado">${aulaTexto(ex.enunciado)}</p>
          <ol class="aula-passos">
            ${ex.passos.map(p => `
              <li>
                <p>${aulaTexto(p.texto)}</p>
                ${p.formula ? `<div class="aula-formula">${aulaTeX(p.formula, true)}</div>` : ""}
              </li>`).join("")}
          </ol>
          <div class="aula-resposta">
            <span class="aula-resposta-rotulo">RESPOSTA</span>
            ${aulaTeX(ex.resposta, true)}
          </div>
          ${botaoTestar(ex.testar, tipo)}
        </article>`).join("")}
    </section>`;

  const erros = `
    <section class="aula-bloco" id="${id("erros")}">
      <h2><span class="aula-num">5</span> Erros comuns</h2>
      <ul class="aula-erros">
        ${aula.erros.map(e => `<li>${aulaTexto(e)}</li>`).join("")}
      </ul>
    </section>`;

  const pratique = `
    <section class="aula-bloco" id="${id("pratique")}">
      <h2><span class="aula-num">6</span> Pratique</h2>
      <p class="aula-dica">Tente resolver sozinho primeiro. Depois confira a resposta ou veja a resolução completa no HelpMath.</p>
      <div class="aula-exercicios">
        ${aula.exercicios.map((ex, i) => `
          <div class="aula-exercicio">
            <span class="card-label">EXERCÍCIO ${i + 1}</span>
            <p>${aulaTexto(ex.enunciado)}</p>
            <details>
              <summary>Ver resposta</summary>
              <div class="aula-formula">${aulaTeX(ex.resposta, true)}</div>
            </details>
            ${botaoTestar(ex.testar, tipo, "Ver resolução completa")}
          </div>`).join("")}
      </div>
    </section>`;

  return `
    <span class="eyebrow">${escaparHTML(aula.eyebrow)}</span>
    <h1>${escaparHTML(aula.titulo)}</h1>
    <p>${escaparHTML(aula.resumo)}</p>

    <nav class="aula-indice" aria-label="Seções da aula">
      ${indice.map(([s, nome]) => `<a href="#${id(s)}">${escaparHTML(nome)}</a>`).join("")}
    </nav>

    ${conceito}
    ${regras}
    ${metodo}
    ${exemplos}
    ${erros}
    ${pratique}

    <div class="aula-cta">
      <div>
        <strong>Tem uma questão de ${escaparHTML(aula.titulo.toLowerCase())}?</strong>
        <p>Digite na central de resolução e veja o passo a passo.</p>
      </div>
      <button class="go-home aula-ir-central" data-assunto="${tipo}">Ir para a central →</button>
    </div>
  `;
}

function testarNoHelpMath(expr, tipo) {
  assunto.value = tipo;
  expressao.value = expr;
  erro.textContent = "";
  navegar("inicio");
  resolver();
}

function iniciarAulas() {
  Object.entries(AULAS).forEach(([tipo, aula]) => {
    const pagina = document.getElementById(`page-${tipo}`);
    if (!pagina) return;
    pagina.classList.add("aula-page");
    pagina.innerHTML = montarAula(tipo, aula);
  });

  // Um único ouvinte para todos os botões das aulas
  document.addEventListener("click", evento => {
    const testar = evento.target.closest(".aula-testar");
    if (testar) {
      testarNoHelpMath(testar.dataset.expr, testar.dataset.assunto);
      return;
    }

    const central = evento.target.closest(".aula-ir-central");
    if (central) {
      selecionarConteudo(central.dataset.assunto);
      return;
    }

    // Índice da aula: rola suavemente sem mudar o endereço da página
    const link = evento.target.closest(".aula-indice a");
    if (link) {
      evento.preventDefault();
      const alvo = document.querySelector(link.getAttribute("href"));
      if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

// O KaTeX é carregado com "defer": quando o DOMContentLoaded dispara, ele já está pronto.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarAulas);
} else {
  iniciarAulas();
}
