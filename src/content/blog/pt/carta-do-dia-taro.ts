import type { Post } from "../types";

const post: Post = {
  slug: "carta-do-dia-taro",
  lang: "pt",
  title: "Carta do dia do tarô: como ler em cinco minutos",
  metaTitle: "Carta do dia do tarô: como ler em 5 minutos",
  description:
    "O que é a carta do dia do tarô, como tirar e interpretar a sua em cinco minutos: perguntas para refletir, a carta invertida e como manter um diário.",
  excerpt:
    "Um minuto de manhã, uma carta e uma ideia para o dia. Como tirar, como ler em cinco minutos com cinco perguntas e por que um diário muda tudo.",
  keywords: ["carta do dia tarô", "tarô do dia", "tarô diário", "carta de tarô de hoje"],
  cover: "m17",
  published: "2026-12-19",
  updated: "2026-12-19",
  intro: [
    "Tirar uma carta toda manhã é a prática de tarô mais simples e, para muita gente, a mais útil. Não precisa de pergunta nem de tiragem: só um minuto, uma carta e a intenção de prestar atenção no que ela diz ao longo do dia.",
    "Aqui você vê como fazer, como interpretar a carta em cinco minutos mesmo sem saber tarô e como transformar isso em um hábito que, com o tempo, ensina as 78 cartas quase sem você perceber.",
  ],
  sections: [
    {
      h: "O que é a carta do dia",
      blocks: [
        "É uma única carta que você tira para o dia que começa. Não é uma previsão do que vai acontecer, e sim um foco: um tema, uma atitude ou uma pergunta que acompanha você até a noite.",
        "Funciona por dois motivos. Primeiro, porque uma carta se lê rápido e não sobrecarrega. Segundo, porque a repetição ensina: em alguns meses você terá visto cada carta várias vezes, em dias diferentes, e vai começar a reconhecer como ela se manifesta na sua vida.",
      ],
    },
    {
      h: "Como tirar: um ritual de um minuto",
      blocks: [
        {
          steps: [
            "**Respire.** Antes de olhar o celular ou o e-mail, pare um instante e pense no dia que você tem pela frente.",
            "**Revele a carta.** Com um baralho físico, embaralhe e tire uma. No Mistique, toque na carta para virá-la.",
            "**Leia a mensagem.** As palavras-chave e uma frase de significado bastam para começar.",
            "**Fique com uma ideia.** Uma palavra ou uma frase para levar com você.",
          ],
        },
        "Uma regra de ouro: **uma carta por dia**. Se você tira outra porque não gostou da primeira, perde justamente o que a prática pode ensinar. No Mistique, a carta é definida no servidor e é a mesma o dia todo, mesmo que você feche o app e abra de novo.",
      ],
    },
    {
      h: "Como interpretar em cinco minutos",
      blocks: [
        "Você não precisa decorar significados. Estas cinco perguntas funcionam com qualquer carta:",
        {
          steps: [
            "**O que você vê primeiro?** Uma cor, um gesto, um objeto. A primeira impressão costuma ser a mais honesta.",
            "**O que dizem as palavras-chave?** Por exemplo, [A Estrela](card:m17): esperança, cura, inspiração.",
            "**Onde isso aparece hoje?** Uma reunião, uma conversa pendente, algo que preocupa você.",
            "**Que conselho ela dá?** Cada carta sugere uma atitude: esperar, agir, soltar, falar com clareza.",
            "**Que pequeno gesto você pode fazer?** Uma ligação, um tempo para você, dizer não a alguma coisa. A carta ganha sentido quando você a coloca em prática.",
          ],
        },
        "Se quiser se aprofundar, cada carta tem seu significado completo no amor, no trabalho e como resposta de sim ou não. Comece pelos [22 arcanos maiores](blog:arcanos-maiores-significado), que são os que mais pesam, e siga com os [56 arcanos menores](blog:arcanos-menores). Se você está começando do zero, há um plano de quatro semanas em [tarô para iniciantes](blog:taro-para-iniciantes).",
      ],
    },
    {
      h: "Se a carta sair invertida",
      blocks: [
        "Uma carta de cabeça para baixo não é má notícia. Ela costuma falar da mesma energia, só que bloqueada, em excesso ou vivida para dentro. [O Sol](card:m19) invertido, por exemplo, não é tristeza: é uma alegria que demora a chegar ou um otimismo que convém moderar.",
        "No Mistique, um pouco mais de uma em cada quatro cartas sai invertida, e o app mostra o significado invertido junto com o conselho da carta.",
      ],
    },
    {
      h: "Volte a ela à noite",
      blocks: [
        "Metade do aprendizado chega no fim do dia. Antes de dormir, dedique um minuto a olhar para trás:",
        {
          list: [
            "Onde a carta apareceu hoje? Em uma pessoa, uma situação, um estado de espírito?",
            "Você seguiu o conselho dela? O que aconteceu?",
            "Mudaria algo na forma como a interpretou de manhã?",
          ],
        },
      ],
    },
    {
      h: "Mantenha um diário de tarô",
      blocks: [
        "Escrever duas ou três linhas por dia multiplica o que você aprende. Depois de algumas semanas você vai ver padrões: cartas que voltam, temas que se repetem e como muda o seu jeito de ler.",
        "Um modelo que funciona:",
        {
          table: [
            ["Campo", "Exemplo"],
            ["Data e carta", "Segunda-feira · [O Eremita](card:m09)"],
            ["Como eu me sentia", "Cansaço"],
            ["O que ela sugeriu", "Preciso parar um pouco e me escutar."],
            ["O que aconteceu", "Cancelei um compromisso e à tarde estava com a cabeça muito mais leve."],
          ],
        },
        "No Mistique, o diário fica dentro do app: cada nota fica ligada à carta do dia e a como você se sentia, e você pode relê-la quando quiser.",
      ],
    },
    {
      h: "A sequência: por que voltar todo dia",
      blocks: [
        "O que transforma a carta do dia em hábito é a constância. Por isso o Mistique conta a sua sequência: os dias seguidos em que você revelou sua carta. Se um dia você não tirar, a sequência recomeça, mas o seu recorde fica guardado.",
        "Não se trata de nunca falhar, e sim de reservar um minuto por dia para você. A carta é a desculpa.",
        {
          cta: {
            title: "Sua carta de hoje está esperando",
            text: "Tire a sua no Mistique: uma carta por dia, o significado normal e invertido, sua sequência e seu diário. Grátis, no navegador e sem baixar nada.",
            button: "Revelar minha carta",
          },
        },
      ],
    },
  ],
  related: ["taro-para-iniciantes", "arcanos-maiores-significado", "tiragem-tres-cartas"],
};

export default post;
