import type { Post } from "../types";

const post: Post = {
  slug: "cartas-de-nascimento-taro",
  lang: "pt",
  title: "Cartas de nascimento do tarô: como calcular as suas e a sua carta do ano",
  metaTitle: "Cartas de nascimento do tarô: como calcular",
  description:
    "Calcule suas cartas de nascimento do tarô com sua data: a de personalidade e a da alma, todos os pares possíveis e como descobrir sua carta do ano.",
  excerpt:
    "Some sua data de nascimento e descubra os arcanos maiores que acompanham você a vida toda. O cálculo passo a passo, os pares possíveis e sua carta do ano.",
  keywords: ["cartas de nascimento tarô", "carta de nascimento tarô", "arcano de nascimento", "carta do ano tarô", "tarô data de nascimento"],
  cover: "m19",
  published: "2026-12-22",
  updated: "2026-12-22",
  intro: [
    "As cartas de nascimento do tarô são os arcanos maiores que saem da soma da sua data de nascimento: dia, mês e ano. Quase sempre são duas, a carta da sua personalidade e a da sua alma, e não mudam a vida inteira. O método ficou popular com os livros de Mary K. Greer e é o que o Mistique usa.",
    "Aqui está o cálculo passo a passo, com exemplos, todas as combinações possíveis e como a mesma conta dá a sua carta do ano.",
  ],
  sections: [
    {
      h: "Como calcular suas cartas de nascimento",
      blocks: [
        {
          steps: [
            "**Some o dia, o mês e o ano do seu nascimento** como números inteiros. Se você nasceu em 13 de agosto de 1997: 13 + 8 + 1997 = 2018.",
            "**Some os algarismos do resultado**: 2 + 0 + 1 + 8 = 11.",
            "**Se passar de 22, some os algarismos de novo** até ficar em 22 ou menos.",
            "**Esse número é a sua carta de personalidade**, o arcano maior que o leva. O 11 é [a Justiça](card:m11).",
            "**Se tiver dois algarismos, some-os** e sai a sua carta da alma: 1 + 1 = 2, [a Sacerdotisa](card:m02).",
          ],
        },
        "Se o número já tem um algarismo só, de 1 a 9, a sua carta de personalidade e a da alma são a mesma: uma carta só, que vale em dobro.",
        {
          note: [
            "**Resumindo:** dia + mês + ano → soma dos algarismos até 22 ou menos → carta de personalidade → soma dos seus algarismos → carta da alma.",
          ],
        },
      ],
    },
    {
      h: "Os casos especiais: o 19 e o 22",
      blocks: [
        {
          list: [
            "**Se der 19, você tem três cartas**: [o Sol](card:m19) (19), [a Roda da Fortuna](card:m10) (1 + 9 = 10) e [o Mago](card:m01) (1 + 0 = 1). Acontece, por exemplo, com quem nasceu em 1º de novembro de 1960: 1 + 11 + 1960 = 1972, e 1 + 9 + 7 + 2 = 19.",
            "**Se der 22, a carta é [o Louco](card:m00)**, que no tarô é o 0, e o seu par é [o Imperador](card:m04) (2 + 2 = 4). Por exemplo, 1º de janeiro de 1991: 1 + 1 + 1991 = 1993, e 1 + 9 + 9 + 3 = 22.",
          ],
        },
        "**Some os números inteiros, não algarismo por algarismo.** Alguns sites somam a data algarismo por algarismo. A carta da alma sai igual, mas a de personalidade pode mudar: para 5 de maio de 2005, a soma inteira dá 8 e a dos algarismos, 17. O Mistique segue o método de Greer, com o dia, o mês e o ano inteiros.",
      ],
    },
    {
      h: "Todos os pares possíveis",
      blocks: [
        {
          table: [
            ["Número", "Personalidade", "Alma"],
            ["1 a 9", "A mesma carta", "A mesma carta"],
            ["10", "[A Roda da Fortuna](card:m10)", "[O Mago](card:m01)"],
            ["11", "[A Justiça](card:m11)", "[A Sacerdotisa](card:m02)"],
            ["12", "[O Enforcado](card:m12)", "[A Imperatriz](card:m03)"],
            ["13", "[A Morte](card:m13)", "[O Imperador](card:m04)"],
            ["14", "[A Temperança](card:m14)", "[O Hierofante](card:m05)"],
            ["15", "[O Diabo](card:m15)", "[Os Enamorados](card:m06)"],
            ["16", "[A Torre](card:m16)", "[O Carro](card:m07)"],
            ["17", "[A Estrela](card:m17)", "[A Força](card:m08)"],
            ["18", "[A Lua](card:m18)", "[O Eremita](card:m09)"],
            ["19", "[O Sol](card:m19) e [a Roda da Fortuna](card:m10)", "[O Mago](card:m01)"],
            ["20", "[O Julgamento](card:m20)", "[A Sacerdotisa](card:m02)"],
            ["21", "[O Mundo](card:m21)", "[A Imperatriz](card:m03)"],
            ["22", "[O Louco](card:m00)", "[O Imperador](card:m04)"],
          ],
        },
        "A carta da alma está sempre entre 1 e 9, então os pares formam famílias: o 1, o 10 e o 19 compartilham o impulso do Mago; o 2, o 11 e o 20, a intuição da Sacerdotisa.",
        "O Mistique usa a numeração do Rider-Waite-Smith, com a Força no 8 e a Justiça no 11. Nos baralhos de Marselha elas estão ao contrário: explicamos em [tarô de Marselha ou Rider-Waite](blog:taro-de-marselha-rider-waite).",
      ],
    },
    {
      h: "O que diz a sua carta da alma",
      blocks: [
        "A carta da alma acompanha você no fundo; a de personalidade é o jeito como você a vive para fora. Leia as duas como um espelho para pensar em você, não como um destino escrito. Estas são as nove cartas da alma, com as palavras-chave delas no Mistique:",
        {
          cards: [
            ["m01", "Você faz as coisas acontecerem. Seu desafio é colocar o seu talento a serviço de uma intenção e não se dispersar."],
            ["m02", "Você sabe mais do que diz. Sua força está na intuição e em se escutar antes de agir."],
            ["m03", "Você cria e cuida. O que você toca cresce, a começar por você."],
            ["m04", "Você precisa de ordem para se sentir livre e constrói estruturas que sustentam os outros."],
            ["m05", "Você aprende e ensina. Busca um sentido e um lugar ao qual pertencer."],
            ["m06", "Sua vida se move por escolhas e vínculos. Escolher segundo os seus valores é o seu aprendizado."],
            ["m07", "Você avança com determinação. Seu desafio é segurar as rédeas sem forçar o caminho."],
            ["m08", "Sua força é tranquila: coragem com compaixão e serenidade diante do que assusta."],
            ["m09", "Você precisa de silêncio para encontrar as suas respostas, e depois as compartilha."],
          ],
        },
        "Se o seu número tem dois algarismos, a carta de personalidade dá o tom à da alma. Um 17 vive a Força a partir da esperança da [Estrela](card:m17); um 11 vive a Sacerdotisa a partir da verdade da [Justiça](card:m11).",
      ],
    },
    {
      h: "A sua carta do ano",
      blocks: [
        "Com a mesma conta, trocando o ano do seu nascimento pelo ano em curso, sai a sua carta do ano: o tema que acompanha você durante esse ano. Vale só a primeira carta.",
        "Para quem nasceu em 13 de agosto, em 2027: 13 + 8 + 2027 = 2048, e 2 + 0 + 4 + 8 = 14, [a Temperança](card:m14). Um ano para buscar o equilíbrio e ter paciência.",
        "É um bom exercício para janeiro: anote a sua carta do ano no seu diário e volte a ela a cada poucos meses. Se quer saber como ler uma carta sozinha, veja [a carta do dia](blog:carta-do-dia-taro): o método é o mesmo.",
      ],
    },
    {
      h: "Não é o mesmo que a carta do seu signo",
      blocks: [
        "O seu signo do zodíaco também tem um arcano maior, mas ele vem da astrologia, não dos números. Segundo a Golden Dawn, Áries é [o Imperador](card:m04), Leão é [a Força](card:m08) e Libra, [a Justiça](card:m11). Você pode ter um 17 de nascimento e ser de Áries: são dois olhares diferentes que se completam.",
        "No Mistique, o “Seu céu” calcula as suas cartas de nascimento e a sua carta do ano quando você adiciona a sua data de nascimento. A data fica salva na sua conta e você pode apagá-la quando quiser.",
        {
          cta: {
            title: "Descubra as suas cartas de nascimento",
            text: "Com o Mistique+, o “Seu céu” calcula as suas cartas de nascimento e a sua carta do ano. O plano anual começa com 7 dias grátis se for a sua primeira assinatura.",
            button: "Ver minhas cartas",
          },
        },
      ],
    },
  ],
  related: ["arcanos-maiores-significado", "carta-do-dia-taro", "taro-de-marselha-rider-waite"],
};

export default post;
