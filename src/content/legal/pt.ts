import type { LegalContent } from "./types";

const pt: LegalContent = {
  terms: {
    title: "Termos e condições",
    description: "Condições de uso do Mistique Tarot e da assinatura Mistique+: conta, pagamentos, renovação, cancelamento e direito de arrependimento.",
    intro: [
      "Estes termos regulam o uso de {site} e do app web {app} (juntos, “Mistique”), oferecidos por {company}. Ao usar o Mistique você aceita estes termos. Leia com calma: escrevemos para que sejam fáceis de entender.",
    ],
    sections: [
      {
        h: "O que é o Mistique",
        blocks: [
          "O Mistique é um app de tarô para o dia a dia: carta do dia, consultas e tiragens, diário, significados das 78 cartas e baralhos históricos. Funciona no navegador, sem baixar nada.",
          "As cartas são embaralhadas no nosso servidor com aleatoriedade criptográfica. Os significados foram escritos à mão.",
        ],
      },
      {
        h: "Entretenimento, não aconselhamento profissional",
        blocks: [
          "O Mistique é **entretenimento e uma ferramenta de reflexão pessoal**. As leituras não preveem o futuro nem substituem o aconselhamento de um profissional médico, psicológico, jurídico ou financeiro. Não tome decisões importantes com base apenas nelas.",
          "Se você está passando por um momento difícil, converse com alguém de confiança ou com um profissional.",
        ],
      },
      {
        h: "Idade mínima",
        blocks: [
          "Para usar o Mistique você precisa ter pelo menos 16 anos. Para assinar o Mistique+ você precisa ser maior de idade ou ter a permissão de sua mãe, pai ou responsável legal.",
        ],
      },
      {
        h: "Sua conta",
        blocks: [
          "Você pode entrar com o Google ou com e-mail e senha. Cuide dos seus dados de acesso: o que for feito na sua conta será considerado feito por você. Se achar que alguém entrou nela, [escreva para nós](@contact).",
          "Você pode apagar sua conta quando quiser pelo app. Ao apagá-la, excluímos seus dados (veja a [política de privacidade](@privacy)) e, se você tiver Mistique+, cancelamos também a assinatura.",
        ],
      },
      {
        h: "Plano gratuito e Mistique+",
        blocks: [
          "O Mistique é gratuito, com alguns limites. O **Mistique+** é uma assinatura paga, mensal ou anual, que remove esses limites e acrescenta recursos como todas as tiragens, a leitura detalhada e os baralhos históricos. O que cada plano inclui é explicado no app antes do pagamento.",
          {
            list: [
              "**Preço.** Você verá o preço final, com os impostos aplicáveis, antes de confirmar o pagamento.",
              "**Pagamento.** Os pagamentos são processados pela Stripe. Nós nunca vemos nem guardamos os dados do seu cartão.",
              "**Teste grátis.** O plano anual pode incluir alguns dias de teste grátis para quem nunca teve uma assinatura. Se você não cancelar antes do fim, a assinatura começa e o primeiro período é cobrado. Avisamos isso no momento da contratação.",
              "**Renovação automática.** A assinatura é renovada ao fim de cada período e o mesmo valor é cobrado até você cancelar.",
              "**Cancelamento.** Você pode cancelar quando quiser em Você → Mistique+. Você mantém o Mistique+ até o fim do período já pago e não será cobrado de novo.",
              "**Mudanças de preço.** Se mudarmos o preço, avisaremos com antecedência e o novo preço só valerá a partir da próxima renovação. Você poderá cancelar antes se não lhe convier.",
            ],
          },
        ],
      },
      {
        h: "Direito de arrependimento",
        blocks: [
          "Se você mora na União Europeia, tem **14 dias corridos** a partir da contratação para desistir do Mistique+ sem precisar dar explicações. Se mora no Brasil, aplica-se o prazo de 7 dias previsto no Código de Defesa do Consumidor.",
          "Ao contratar, você nos pede que o serviço comece imediatamente. Por isso, se desistir dentro do prazo, devolvemos o valor pago descontando a parte proporcional ao tempo em que você já usou o Mistique+, sempre que a lei do seu país o permita. Durante o teste grátis nada é cobrado.",
          "Para desistir, escreva para [{email}](mailto:{email}) a partir do e-mail da sua conta dizendo que deseja desistir. Devolveremos o valor em até 14 dias, pelo mesmo meio de pagamento.",
        ],
      },
      {
        h: "Uso aceitável",
        blocks: [
          "Pedimos que você use o Mistique com bom senso. Em especial, você não pode:",
          {
            list: [
              "usá-lo para fins ilegais ou para incomodar ou se passar por outras pessoas;",
              "tentar acessar contas ou dados que não são seus, ou burlar os limites do plano gratuito;",
              "copiar o conteúdo em massa, de forma automatizada ou para outro serviço;",
              "sobrecarregar, atacar ou tentar desmontar o serviço ou o seu código.",
            ],
          },
          "Se alguém descumprir essas regras de forma grave, podemos suspender ou encerrar a conta. Se for o seu caso, explicaremos o motivo e você poderá responder.",
        ],
      },
      {
        h: "Propriedade intelectual",
        blocks: [
          "Os textos, o design, o código, os baralhos originais (Celeste e Clássico), a marca e o logotipo do Mistique pertencem a {company} ou são usados sob licença. Você pode usá-los dentro do app e compartilhar suas cartas com as ferramentas que ele oferece, mas não pode copiá-los nem distribuí-los para outros fins.",
          "Os baralhos históricos são reproduções de obras em domínio público da Bibliothèque nationale de France (Gallica) e da Wikimedia Commons, reunidas pelo Tarotarium.",
          "O que você escreve no seu diário é seu. Só guardamos para mostrar a você.",
        ],
      },
      {
        h: "Disponibilidade e mudanças no serviço",
        blocks: [
          "Trabalhamos para que o Mistique funcione sempre, mas pode haver interrupções por manutenção, falhas ou causas alheias a nós. Vamos continuar melhorando o app e às vezes mudaremos ou retiraremos recursos. Se uma mudança piorar de forma importante o que você paga com o Mistique+, avisaremos e você poderá cancelar sem custo.",
        ],
      },
      {
        h: "Responsabilidade",
        blocks: [
          "Respondemos pelo Mistique nos termos previstos em lei. Não somos responsáveis pelas decisões que você tomar a partir das leituras nem por danos indiretos. Nada nestes termos limita os direitos que a lei lhe garante como consumidor nem a nossa responsabilidade em caso de dolo ou culpa grave.",
        ],
      },
      {
        h: "Mudanças nestes termos",
        blocks: [
          "Se mudarmos estes termos de forma relevante, avisaremos no app ou por e-mail antes que entrem em vigor. Se não concordar, você pode cancelar o Mistique+ e apagar sua conta.",
        ],
      },
      {
        h: "Lei aplicável e reclamações",
        blocks: [
          "Estes termos são regidos pela lei espanhola. Se você é consumidor, mantém a proteção das normas obrigatórias do seu país de residência e pode recorrer aos tribunais do seu domicílio.",
          "Se tiver qualquer problema, escreva primeiro para [{email}](mailto:{email}): quase tudo se resolve conversando. Você também pode procurar os órgãos de defesa do consumidor do seu país.",
        ],
      },
    ],
  },

  privacy: {
    title: "Política de privacidade",
    description: "Quais dados o Mistique Tarot trata, para quê, com quem compartilha, por quanto tempo guarda e como exercer seus direitos.",
    intro: [
      {
        note: [
          "Só pedimos o necessário para o Mistique funcionar.",
          "Não vendemos seus dados nem os usamos para publicidade.",
          "Sua data de nascimento é opcional e você pode apagá-la quando quiser.",
          "Você pode apagar sua conta e seus dados quando quiser pelo app.",
          "A análise, no site e no app, só é ativada se você aceitar.",
        ],
      },
      "Esta política explica como tratamos seus dados quando você visita {site} e quando usa o app web {app}. Ela atende ao RGPD europeu e à LGPD brasileira.",
    ],
    sections: [
      {
        h: "Controlador",
        blocks: [{ owner: true }, "Para qualquer questão sobre seus dados, escreva para [{email}](mailto:{email})."],
      },
      {
        h: "Quais dados tratamos",
        blocks: [
          {
            list: [
              "**Ao visitar o site:** dados técnicos da conexão (endereço IP, navegador, páginas visitadas). Se você aceitar a análise, também quais páginas você vê e em quais botões toca, que medimos com o Google Analytics por meio do Google Tag Manager.",
              "**Ao usar o app:** seu e-mail, o nome que você escolher (ou o da sua conta Google) e um identificador de usuário; suas preferências (idioma, fuso horário, baralho); suas tiragens e as perguntas que você escreve, as notas do diário e seu estado de ânimo; e sua atividade (sequência e estatísticas).",
              "**As perguntas de boas-vindas**, que são opcionais e podem ser puladas: o que traz você ao Mistique, quanto você sabe de tarô e como nos conheceu. Guardamos as respostas na sua conta para ordenar os temas de consulta e sugerir o guia a quem está começando, e para estatísticas agregadas.",
              "**O registro de atividade do app**, só se você aceitar a análise: quais telas você vê e o que faz nelas (revelar a carta, fazer uma tiragem, abrir o Mistique+…), quanto dura cada visita, o tipo de dispositivo e de sistema, o idioma, se você usa o site instalado como app e de onde você veio (os parâmetros utm do link e o site de origem). Fica guardado na sua conta, no Firebase (Google Cloud), para fazer estatísticas de uso e melhorar o Mistique.",
              "**Sua data de nascimento**, se você nos informar: guardamos na sua conta para calcular seu signo e suas cartas de nascimento, e você pode apagá-la quando quiser pelo app.",
              "**Se você assinar o Mistique+:** a Stripe trata seus dados de pagamento. Nós só recebemos o identificador de cliente, o plano, o status e as datas, e o valor e a data de cada cobrança ou reembolso, nunca o seu cartão.",
              "**Se você assinar a newsletter:** seu e-mail, o idioma, a data e a prova do seu consentimento.",
              "**Se você escrever para nós:** seu e-mail, seu nome e o que você nos contar, inclusive as opiniões enviadas pelo app.",
            ],
          },
        ],
      },
      {
        h: "Para que usamos e com qual base legal",
        blocks: [
          {
            table: [
              ["Finalidade", "Base legal"],
              ["Prestar o serviço e gerenciar sua conta", "Execução de contrato (art. 6.1.b RGPD; art. 7, V LGPD)"],
              ["Ordenar os temas de consulta e sugerir o guia de acordo com suas respostas de boas-vindas", "Execução de contrato (art. 6.1.b RGPD; art. 7, V LGPD)"],
              ["Cobrar o Mistique+ e cumprir obrigações fiscais e contábeis", "Contrato e obrigação legal (art. 6.1.b e c RGPD; art. 7, II e V LGPD)"],
              ["Medir o uso do site e do app (Google Analytics e o registro de atividade do app)", "Seu consentimento (art. 6.1.a RGPD; art. 7, I LGPD), que você pode retirar quando quiser"],
              ["Estatísticas agregadas de uso do app, segurança e prevenção de abusos", "Legítimo interesse em melhorar e proteger o serviço (art. 6.1.f RGPD; art. 7, IX LGPD)"],
              ["Enviar a newsletter", "Seu consentimento (art. 6.1.a RGPD; art. 7, I LGPD)"],
              ["Responder às suas mensagens", "Sua solicitação e nosso legítimo interesse em atendê-lo"],
            ],
          },
          "Não tomamos decisões automatizadas que afetem você de forma significativa nem criamos perfis para publicidade. Sua carta do dia é sorteada; ela não depende dos seus dados.",
        ],
      },
      {
        h: "Com quem compartilhamos",
        blocks: [
          "Para o Mistique funcionar, contamos com estes fornecedores, que tratam os dados em nosso nome e com contratos que os protegem:",
          {
            list: [
              "**Google** (Firebase: login, banco de dados, servidores e o registro de atividade do app; Google Analytics; e Google Tag Manager, que só é carregado se você aceitar a análise e carrega as outras ferramentas de medição conforme o que você aceitar).",
              "**Stripe** (pagamentos do Mistique+).",
              "**Vercel** (hospedagem do site e do app).",
              "**PostHog** (estatísticas de uso do app, com servidores na União Europeia).",
            ],
          },
          "**Publicidade:** no momento não usamos nenhuma plataforma de publicidade. Se um dia fizermos campanhas (por exemplo no Meta, TikTok ou Google Ads), a plataforma só receberá dados se você aceitar os cookies de publicidade: o que você faz no site e no app (criar a conta, iniciar um pagamento, pagar) e um identificador da sua conta. Vamos citá-la aqui antes de ativá-la.",
          "Também comunicaremos dados às autoridades quando a lei exigir. Nunca vendemos seus dados.",
        ],
      },
      {
        h: "Transferências internacionais",
        blocks: [
          "Alguns desses fornecedores têm sede nos Estados Unidos ou podem acessar os dados de lá. Nesses casos, a transferência é amparada pelo Marco de Privacidade de Dados UE-EUA ou pelas cláusulas contratuais padrão aprovadas pela Comissão Europeia.",
        ],
      },
      {
        h: "Por quanto tempo guardamos",
        blocks: [
          {
            list: [
              "**Conta e conteúdo:** enquanto você tiver a conta. Ao apagá-la, excluímos seus dados; as cópias de segurança são renovadas periodicamente.",
              "**Registro de atividade do app:** 400 dias, ou menos se você apagar a conta antes. Depois, só ficam números agregados, sem dados pessoais.",
              "**Respostas de boas-vindas e data de nascimento:** enquanto você tiver a conta. A data você pode apagar antes pelo app.",
              "**Dados de faturamento:** pelo tempo exigido por lei (na Espanha, até seis anos).",
              "**Newsletter:** até você cancelar a inscrição.",
              "**Mensagens:** pelo tempo necessário para atendê-lo e, depois, enquanto puderem surgir responsabilidades.",
              "**Cookies:** o que indica a [política de cookies](@cookies).",
            ],
          },
        ],
      },
      {
        h: "Seus direitos",
        blocks: [
          "Você pode nos pedir para acessar, corrigir ou apagar seus dados, levá-los para outro serviço (portabilidade), limitar o uso ou se opor a ele, e retirar a qualquer momento o consentimento que nos deu, sem que isso afete o tratamento anterior.",
          "Você pode retirar o consentimento de análise quando quiser: no app, em “Ajustes → Cookies de análise”, e neste site, com “Configurar cookies”, no rodapé de cada página.",
          "Escreva para [{email}](mailto:{email}) a partir do e-mail da sua conta ou indicando como identificá-lo. Responderemos em até um mês. Muita coisa você pode fazer sozinho no app, como corrigir seu nome ou apagar sua conta.",
          "Se achar que não tratamos bem seus dados, você pode reclamar à Agência Espanhola de Proteção de Dados ([aepd.es](https://www.aepd.es)), à ANPD no Brasil ou à autoridade do seu país.",
        ],
      },
      {
        h: "Menores",
        blocks: [
          "O Mistique não é destinado a menores de 16 anos. Se descobrirmos que recebemos dados de alguém abaixo dessa idade sem a permissão dos pais, vamos apagá-los.",
        ],
      },
      {
        h: "Segurança",
        blocks: [
          "Todas as conexões são criptografadas (HTTPS). As regras do nosso banco de dados impedem que outras pessoas vejam suas tiragens ou seu diário, e os pagamentos são processados pela Stripe, que cumpre o padrão PCI-DSS.",
        ],
      },
      {
        h: "Mudanças nesta política",
        blocks: [
          "Se a mudarmos de forma relevante, avisaremos no app ou por e-mail. A data da última atualização está no início desta página.",
        ],
      },
    ],
  },

  cookies: {
    title: "Política de cookies",
    description: "Quais cookies e armazenamento local o site e o app do Mistique Tarot usam, para que servem e como mudar suas preferências.",
    intro: [
      "Cookies são pequenos arquivos que um site guarda no seu navegador. Há tecnologias parecidas, como o armazenamento local, que servem para o mesmo. Aqui contamos quais usamos e como decidir sobre eles.",
    ],
    sections: [
      {
        h: "Os que usamos neste site",
        blocks: [
          {
            table: [
              ["Nome", "Quem", "Para quê", "Duração", "Tipo"],
              ["mistique_consent", "Mistique", "Guardar o que você escolhe sobre cookies", "12 meses", "Necessário"],
              ["mistique_lang (armazenamento local)", "Mistique", "Lembrar seu idioma", "Até você apagar", "Necessário"],
              ["mistique_offer (armazenamento de sessão)", "Mistique", "Não mostrar de novo a oferta de lançamento na mesma visita", "Até você fechar a aba", "Necessário"],
              ["mistique_utm (armazenamento de sessão)", "Mistique", "Lembrar durante a visita a campanha pela qual você chegou (parâmetros utm), para repassá-la ao app", "Até você fechar a aba", "Análise"],
              ["_ga", "Google Analytics", "Distinguir visitantes de forma anônima", "2 anos", "Análise"],
              ["_ga_<ID>", "Google Analytics", "Manter o estado da visita", "2 anos", "Análise"],
            ],
          },
          "O Google Tag Manager só é carregado se você aceitar a análise. Ele não guarda cookies: carrega o Google Analytics e, se você também aceitar a publicidade, as ferramentas de publicidade que estiverem ativas.",
          "No momento não usamos cookies de publicidade. Se um dia ativarmos uma plataforma de publicidade, seus cookies (por exemplo _fbp do Meta, _ttp do TikTok ou _gcl_au do Google Ads) aparecerão nesta tabela e só serão instalados se você aceitar a publicidade.",
        ],
      },
      {
        h: "Os que usamos no app",
        blocks: [
          {
            table: [
              ["Nome", "Quem", "Para quê", "Duração", "Tipo"],
              ["Sessão do Firebase (armazenamento local)", "Google Firebase", "Manter você conectado", "Até você sair", "Necessário"],
              ["Preferências (armazenamento local)", "Mistique", "Idioma, ajustes e uma cópia da sua data de nascimento para tê-la na hora (apagada ao sair da conta)", "Até você apagar", "Necessário"],
              ["mistique_launch (armazenamento de sessão)", "Mistique", "Lembrar durante a visita de onde você veio e o plano que escolheu no site", "Até você fechar a aba", "Necessário"],
              ["mistique_checkout (armazenamento de sessão)", "Mistique", "Lembrar a compra em andamento enquanto você paga na Stripe", "Até você fechar a aba", "Necessário"],
              ["_ga, _ga_<ID>", "Google Analytics", "Estatísticas de uso", "2 anos", "Análise"],
              ["ph_*", "PostHog", "Estatísticas de uso", "1 ano", "Análise"],
            ],
          },
          "Quando você paga o Mistique+, levamos você à página segura da Stripe, que usa seus próprios cookies para processar o pagamento e evitar fraudes.",
          "Se você aceitar a análise, o app também carrega o Google Tag Manager (sem cookies próprios) e guarda na sua conta um registro do que você faz nele, como explica a [política de privacidade](@privacy). Você pode retirar o consentimento em “Ajustes → Cookies de análise”.",
        ],
      },
      {
        h: "Cookies de terceiros",
        blocks: [
          "Google, Stripe e PostHog explicam seus cookies nas próprias políticas: [Google](https://policies.google.com/technologies/cookies), [Stripe](https://stripe.com/cookies-policy/legal) e [PostHog](https://posthog.com/privacy).",
        ],
      },
      {
        h: "Como mudar suas preferências",
        blocks: [
          "Você pode aceitar, recusar ou configurar os cookies quando quiser com o botão desta página ou com “Configurar cookies”, no rodapé de cada página. Retirar o consentimento não afeta o que já tiver sido tratado antes.",
          { cookieButton: true },
          "Você também pode apagar ou bloquear os cookies no seu navegador: [Chrome](https://support.google.com/chrome/answer/95647), [Firefox](https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox), [Safari](https://support.apple.com/guide/safari/sfri11471/mac) e [Edge](https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09). Se bloquear os necessários, algumas partes podem não funcionar.",
        ],
      },
      {
        h: "Quanto tempo dura sua escolha",
        blocks: [
          "Guardamos sua escolha por 12 meses. Depois desse tempo, ou se mudarmos os cookies que usamos, perguntaremos de novo.",
        ],
      },
    ],
  },

  legal: {
    title: "Aviso legal",
    description: "Dados do titular do Mistique Tarot e condições de uso deste site.",
    intro: [
      "Em cumprimento da Lei espanhola 34/2002, de serviços da sociedade da informação e de comércio eletrônico (LSSI-CE), estes são os dados do titular de {site}.",
    ],
    sections: [
      {
        h: "Titular",
        blocks: [{ owner: true }],
      },
      {
        h: "Objeto",
        blocks: [
          "Este site apresenta o {brand} e dá acesso ao seu app web, {app}. O uso do app e da assinatura Mistique+ é regido pelos [termos e condições](@terms).",
        ],
      },
      {
        h: "Uso do site",
        blocks: [
          "Ao navegar por este site, você se compromete a usá-lo de forma lícita e respeitosa, sem prejudicar seu funcionamento nem os direitos de terceiros.",
        ],
      },
      {
        h: "Propriedade intelectual e industrial",
        blocks: [
          "Os textos, o design, o código, a marca e o logotipo deste site pertencem a {company} ou são usados sob licença. É proibida sua reprodução ou distribuição sem permissão, salvo para uso pessoal. Os baralhos históricos exibidos são reproduções de obras em domínio público (Bibliothèque nationale de France, Wikimedia Commons, Tarotarium).",
        ],
      },
      {
        h: "Links",
        blocks: ["Este site pode incluir links para sites de terceiros. Não controlamos o conteúdo deles nem respondemos por ele."],
      },
      {
        h: "Responsabilidade",
        blocks: [
          "O conteúdo deste site é informativo e de entretenimento. Cuidamos para que esteja correto e disponível, mas não podemos garantir que não haja erros ou interrupções.",
        ],
      },
      {
        h: "Dados pessoais e cookies",
        blocks: [
          "Como tratamos seus dados está explicado na [política de privacidade](@privacy), e os cookies, na [política de cookies](@cookies).",
        ],
      },
      {
        h: "Lei aplicável",
        blocks: ["Este aviso legal é regido pela lei espanhola. Para qualquer dúvida, escreva para [{email}](mailto:{email})."],
      },
    ],
  },
};

export default pt;
