import type { Post } from "../types";

const post: Post = {
  slug: "taro-sim-ou-nao",
  lang: "pt",
  title: "Tarô sim ou não: o que responde cada uma das 78 cartas",
  metaTitle: "Tarô sim ou não: o que responde cada carta",
  description:
    "Quais cartas do tarô dizem sim, não ou talvez, como a resposta muda quando a carta sai invertida e como formular bem a pergunta. Com a tabela das 78.",
  excerpt:
    "Uma carta, uma pergunta e uma resposta com nuances. O que diz cada um dos 78 arcanos, o que acontece se ele sai invertido e como perguntar para a resposta servir.",
  keywords: ["tarô sim ou não", "cartas do tarô que dizem sim", "tarô sim ou não significado", "carta invertida sim ou não"],
  cover: "m11",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "A tiragem de sim ou não é a mais simples do tarô: uma pergunta, uma carta e uma resposta. Por isso é a favorita quando você está em dúvida entre dois caminhos e precisa de algo mais claro do que um palpite.",
    "Mas nenhuma carta é um “sim” ou um “não” seco. Cada uma traz uma nuance que importa tanto quanto a resposta. Aqui está o que responde cada um dos 78 arcanos, como a resposta muda quando a carta sai invertida e como formular a pergunta para que ela sirva de verdade.",
    {
      note: [
        "Das 78 cartas, **{si} tendem ao sim**, **{quizas} ao talvez** e **{no} ao não**.",
        "Invertida, a resposta desce um degrau: o sim vira talvez e o talvez vira não.",
        "A resposta orienta; a nuance da carta é que diz o que fazer com ela.",
      ],
    },
  ],
  sections: [
    {
      h: "Como funciona uma tiragem de sim ou não",
      blocks: [
        "Você pensa em uma pergunta que possa ser respondida com sim ou não, embaralha e tira uma única carta. A carta é lida em duas camadas: primeiro para que lado ela pende (sim, não ou talvez) e depois o que ela conta sobre a situação.",
        "As cartas de avanço, união ou conquista, como [O Sol](card:m19) ou [A Estrela](card:m17), tendem ao sim. As de perda, conflito ou bloqueio, como [A Torre](card:m16) ou o [Dez de Espadas](card:espadas-10), ao não. E as que falam de espera, mistério ou equilíbrio, como [A Lua](card:m18) ou [O Enforcado](card:m12), deixam a resposta no ar: é um talvez.",
        { h3: "Se a carta sair invertida" },
        "Uma carta invertida não inverte a resposta: ela a enfraquece. É o critério que usamos no Mistique: o **sim** vira **talvez**, o **talvez** vira **não** e o **não** continua **não**. Faz sentido: a invertida costuma falar da mesma energia, só que bloqueada, atrasada ou vivida para dentro. Explicamos com exemplos no [guia das cartas invertidas](blog:cartas-invertidas-taro).",
      ],
    },
    {
      h: "Como formular a pergunta",
      blocks: [
        "A resposta só é tão clara quanto a pergunta. Algumas regras mudam tudo:",
        {
          list: [
            "**Uma coisa de cada vez.** “Mudo de emprego e de cidade?” são duas perguntas.",
            "**Sobre você e o que você pode fazer.** “Vale a pena eu mandar uma mensagem?” funciona melhor do que “Essa pessoa vai me escrever?”.",
            "**Com um prazo.** “Este mês é um bom momento para…?” dá uma resposta mais útil do que uma pergunta sem tempo.",
            "**Uma vez só.** Repetir a pergunta até sair a carta que você quer anula a resposta. Se sair um talvez, espere ou use uma tiragem maior.",
          ],
        },
        {
          table: [
            ["Em vez de…", "Melhor assim"],
            ["Essa pessoa vai voltar?", "Vale a pena eu dar o primeiro passo e conversar?"],
            ["Vai dar tudo certo?", "Este mês é um bom momento para apresentar meu projeto?"],
            ["Devo largar tudo?", "Tirar alguns dias me ajuda a decidir com calma?"],
          ],
        },
        "E uma observação importante: o tarô é uma ferramenta para refletir, não substitui o conselho de um profissional. Em decisões de saúde, dinheiro ou questões jurídicas, a carta pode ajudar você a organizar o que sente, não a decidir no seu lugar.",
      ],
    },
    {
      h: "Arcanos maiores: sim, não ou talvez",
      blocks: [
        "Os 22 arcanos maiores falam dos grandes temas, então a resposta deles pesa mais. Os sins mais claros são [O Sol](card:m19), [A Estrela](card:m17) e [O Mundo](card:m21). Os nãos, [A Morte](card:m13), [O Diabo](card:m15) e [A Torre](card:m16): nem sempre anunciam algo ruim, mas dizem que o que você pergunta não vai sair do jeito que imagina. [A Sacerdotisa](card:m02), [O Eremita](card:m09) ou [A Lua](card:m18) pedem paciência antes de responder.",
        { yesNo: "majors" },
        "Quer entender cada um a fundo? Há um resumo dos 22 em [os arcanos maiores e seu significado](blog:arcanos-maiores-significado).",
      ],
    },
    {
      h: "Paus: ação, paixão e projetos",
      blocks: [
        "Paus é o naipe do fogo: iniciativa, desejo e movimento. Por isso quase todas as cartas dizem sim. As exceções são o [Cinco de Paus](card:bastos-05) e o [Nove de Paus](card:bastos-09), que falam de competição e de uma última prova (talvez), e o [Dez de Paus](card:bastos-10), que avisa de uma carga excessiva (não).",
        { yesNo: "bastos" },
      ],
    },
    {
      h: "Copas: emoções, vínculos e intuição",
      blocks: [
        "Copas responde às perguntas do coração. É generoso com o sim, mas o [Cinco de Copas](card:copas-05) (perda, luto) e o [Oito de Copas](card:copas-08) (ir embora em busca de outra coisa) dizem não. O [Quatro](card:copas-04) e o [Sete de Copas](card:copas-07) deixam um talvez: apatia em um caso, opções demais no outro.",
        { yesNo: "copas" },
      ],
    },
    {
      h: "Espadas: mente, verdade e conflito",
      blocks: [
        "Espadas é o naipe mais exigente: é onde se concentram os nãos. Do Três ao Dez, quase todas falam de dor, bloqueio ou preocupação. Mesmo assim, o [Ás de Espadas](card:espadas-01) (clareza) e o [Seis de Espadas](card:espadas-06) (virar a página) dizem sim, assim como o Cavaleiro e o Rei.",
        { yesNo: "espadas" },
      ],
    },
    {
      h: "Ouros: dinheiro, corpo e o material",
      blocks: [
        "Ouros responde com os pés no chão. A maioria das cartas diz sim, porque fala de trabalho que dá fruto. O único não é o [Cinco de Ouros](card:oros-05) (escassez); o [Dois](card:oros-02), o [Quatro](card:oros-04) e o [Sete de Ouros](card:oros-07) pedem fazer malabarismos, não se agarrar ao controle ou esperar a colheita.",
        { yesNo: "oros" },
      ],
    },
    {
      h: "Quando a resposta é “talvez”",
      blocks: [
        "Um talvez não é uma carta que falhou: é uma resposta em si. Costuma dizer que ainda falta informação, que depende de você ou que não é o momento. Antes de perguntar de novo:",
        {
          steps: [
            "Leia a nuance da carta: ela pede para esperar, olhar para dentro, equilibrar algo?",
            "Revise a pergunta: era uma coisa só, sobre você, com um prazo?",
            "Se precisar de contexto, faça uma [tiragem de três cartas](blog:tiragem-tres-cartas): passado, presente e futuro contam a história que uma carta só não consegue contar.",
          ],
        },
        {
          cta: {
            title: "Pergunte às cartas no Mistique",
            text: "A tiragem de sim ou não é grátis: uma carta, a resposta e a nuance para entendê-la. Com o plano grátis você tem uma consulta por dia.",
            button: "Fazer minha pergunta",
          },
        },
      ],
    },
  ],
  related: ["perguntas-para-o-taro", "cartas-invertidas-taro", "tiragem-tres-cartas"],
};

export default post;
