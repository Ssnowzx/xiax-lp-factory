/**
 * The barbershop page (`/`) — changes xiax-lp-v5-salon (D2) and xiax-lp-v9-barbershop-film. Its rules
 * come from xiax-lp-v4-xchair: only what the Essencial does today is sold as live, every number is
 * cited, a product fact or a labelled example, and no promise is absolute.
 */
import type { PageContent } from "@/lib/content/types";

import { GALLERY_SLOTS } from "@/lib/data/gallery";
import { SCREENS } from "@/lib/data/screens";
import { REMINDER_DAY_BEFORE, SLOT_FREED } from "@/lib/data/whatsapp-messages";

const KEYWORD = "sistema de agendamento para barbearia";
const SCENE_ALT =
  "Cadeira de barbeiro de couro caramelo com um celular no assento, mostrando a página da Barbearia Central, diante de uma parede de azulejo verde, ao lado de um poste de barbeiro.";
const GREETING = "Olá! Tenho uma barbearia e quero conhecer o Xchair.";

export const BARBERSHOP: PageContent = {
  page: "barbershop",
  order: ["hero", "film", "pain", "steps", "numbers", "waitlist", "barberFeatures", "cash", "gallery", "showcase", "plans", "faq", "final"],
  // White tile between the bottle green and the leather, as on the film's set: no two light sections
  // in a row, and every dark app screen on a light section is its anchor.
  tones: {
    sections: {
      hero: "bottle",
      film: "bottle",
      pain: "tile",
      waitlist: "tile",
      barberFeatures: "bottle",
      cash: "tile",
      showcase: "tile",
      faq: "tile",
      final: "bottle",
    },
    chrome: "bottle",
  },
  seo: {
    path: "/",
    title: "Sistema de Agendamento para Barbearia | Xchair",
    description:
      "Sistema de agendamento para barbearia: o cliente marca sozinho, recebe a confirmação e os lembretes no WhatsApp, e a vaga de quem desmarca vai para a lista de espera.",
    keyword: KEYWORD,
    keywords: [KEYWORD, "agenda barbearia", "lembrete WhatsApp barbearia", "lista de espera barbearia", "reduzir falta barbearia"],
    audience: "Donos de barbearia",
  },
  whatsapp: {
    greeting: GREETING,
    plan: {
      available: "Olá! Tenho uma barbearia e quero conhecer o plano {plan} do Xchair.",
      consult: "Olá! Quero saber mais sobre o plano {plan} do Xchair.",
      notify: "Olá! Quero ser avisado quando o plano {plan} do Xchair sair.",
    },
  },

  hero: {
    kicker: "Sistema de agendamento para barbearia",
    title: ["Menos falta. ", { mark: "Cadeira cheia" }, "."],
    body: "O cliente marca sozinho na página da sua barbearia e recebe a confirmação e os lembretes no WhatsApp. Se alguém desmarca, a vaga vai para o próximo da lista de espera — sem você digitar nada.",
    checklist: [
      { text: "Confirmação e lembretes no WhatsApp, sem ninguém digitar", icon: "reminder" },
      { text: "Lista de espera que oferece a vaga de quem desmarcou" },
      { text: "Página de agendamento com as fotos da sua barbearia" },
    ],
    filmLink: "Ver o filme de 1 min 29 s",
    scene: {
      desktop: { src: "/hero/barbershop-scene.jpg", width: 2880, height: 1620, alt: SCENE_ALT },
      mobile: { src: "/hero/barbershop-scene-mobile.jpg", width: 1440, height: 1620, alt: SCENE_ALT },
    },
    message: REMINDER_DAY_BEFORE,
  },

  film: {
    skin: "tile",
    kicker: "Veja funcionando",
    title: "Um dia da sua barbearia, em um minuto e meio.",
    body: "O cliente marca sozinho, o lembrete sai, a vaga de quem desmarca acha outro dono e o acerto da equipe aparece pronto.",
    video: { desktop: "/film/xchair-barbearia-1080.mp4", mobile: "/film/xchair-barbearia-720.mp4" },
    poster: {
      src: "/film/xchair-barbearia-cover.jpg",
      width: 2400,
      height: 1350,
      alt: "Cadeira de barbeiro vermelha com um celular no assento, mostrando a página da Barbearia Central, diante de uma parede de azulejo branco, ao lado de um poste de barbeiro.",
    },
    portrait: {
      video: "/film/xchair-barbearia-vertical.mp4",
      poster: {
        src: "/film/xchair-barbearia-cover-vertical.jpg",
        width: 1080,
        height: 1920,
        alt: "Cadeira de barbeiro vermelha com um celular no assento, mostrando a página da Barbearia Central, diante de uma parede de azulejo branco.",
      },
    },
    duration: "1 min 29 s",
    description:
      "O filme não tem narração, só música. Começa com uma cadeira de barbeiro vazia girando enquanto as horas passam e com as mensagens que chegam quando o barbeiro está com a tesoura na mão. Depois a barbearia acende e mostra o cliente marcando corte e barba com o Diego para sábado às 15:00, as mensagens de confirmação e lembrete no WhatsApp, a agenda da equipe, a vaga de quem desmarcou indo para a lista de espera, o repetir em um toque e o cartão fidelidade, a comanda dividida entre Pix e cartão, a comissão e o aluguel de cadeira, o faturamento do mês, o que precisa de atenção e os quatro estilos da página.",
    note: "O filme mostra o plano Completo, que abre em breve. Telas reais do Xchair, com dados de exemplo.",
  },

  pain: {
    stat: { value: "~R$ 2.000", countTo: 2000 },
    kicker: "O que a falta custa",
    title: "Se 1 em cada 4 clientes falta, são R$ 2.000 a menos no mês.",
    body: [
      "Um exemplo: numa casa que fatura R$ 8.000, um cliente em cada quatro que não aparece leva ",
      { strong: "~R$ 2.000 por mês" },
      ". Faça a conta com a sua agenda. Caderno e WhatsApp na mão não lembram ninguém, e a cadeira fica parada.",
    ],
  },

  steps: {
    title: "Você corta. O resto anda sozinho.",
    kicker: "Em três passos",
    sweepTool: "razor",
    steps: [
      {
        lead: "O cliente marca sozinho",
        rest: " na página da sua barbearia, a qualquer hora — sem te chamar no WhatsApp.",
        // 15:00, picked, on the time choice.
        visual: {
          kind: "booking",
          screen: SCREENS.centralStepTime,
          fade: "none",
          ring: { left: "26.6%", top: "51.8%", width: "23.4%", height: "14.2%" },
        },
      },
      {
        lead: "Cai direto na agenda do dia",
        rest: " — com o serviço, o horário e o nome de quem vem, sem você anotar nada.",
        // the booking just made, on Saturday's agenda.
        visual: {
          kind: "agenda",
          screen: SCREENS.centralStepAgenda,
          fade: "both",
          ring: { left: "19%", top: "61.6%", width: "76.6%", height: "24.6%" },
        },
      },
      {
        lead: "Confirmação e lembretes saem sozinhos",
        rest: " no WhatsApp: na hora de marcar, na véspera e cerca de 2h antes.",
        visual: { kind: "reminder", screen: SCREENS.centralStepConfirmed, fade: "bottom", message: REMINDER_DAY_BEFORE },
      },
    ],
    footnote: "Pensado para a rotina da barbearia: corte, barba e combo, do jeito que você já trabalha.",
  },

  numbers: {
    title: "Lembrete funciona. Mais de um, melhor ainda.",
    kicker: "Na ponta do lápis",
    stats: [
      { value: "25%", countTo: 25, label: "menos faltas em clínicas quando o paciente recebe lembrete digital", anchor: true },
      {
        value: "3",
        prefix: "até",
        countTo: 3,
        label: "mensagens no WhatsApp por horário: confirmação, véspera e cerca de 2h antes",
        anchor: false,
      },
      { value: "24h", countTo: 24, label: "a sua página aceita agendamento, até com a barbearia fechada", anchor: false },
    ],
    source: {
      before: "Fonte do 25%:",
      label: "Robotham et al., BMJ Open, 2016",
      href: "https://pubmed.ncbi.nlm.nih.gov/27798006/",
      after:
        ", revisão de estudos em clínicas; mais de um lembrete funcionou melhor que um só.",
    },
  },

  waitlist: {
    kicker: "Lista de espera",
    title: "Desmarcou? A vaga já tem dono.",
    body: "Quem quer um horário que está lotado entra na lista de espera. Quando alguém desmarca, o Xchair oferece a vaga sozinho — ninguém da barbearia precisa mandar mensagem.",
    steps: [
      "O cliente desmarca pelo link que recebeu — sem te ligar.",
      "A vaga vira uma oferta no WhatsApp para o próximo da fila, com prazo para aceitar.",
      "Ele aceita pelo site e a vaga é dele. Passou o prazo, a oferta vai para o seguinte.",
    ],
    screen: SCREENS.centralWaitlist,
    message: SLOT_FREED,
  },

  barberFeatures: {
    kicker: "Feito para barbearia",
    title: "Do encaixe ao acerto da equipe.",
    body: "Tudo o que está na tabela já funciona no app. Cada grupo mostra o plano em que vem.",
    groups: [
      {
        plan: "Essencial",
        comingSoon: false,
        items: [
          { name: "Encaixe na agenda", value: "na hora", text: "Chegou gente fora de hora? Você encaixa, e a agenda avisa se o horário já está ocupado." },
          { name: "Ficha do cliente", value: "com histórico", text: "O que ele fez, quando e com quem, na mão antes de ele sentar." },
          { name: "Folga e feriado", value: "sai do site", text: "Marcou a folga, o site para de oferecer aqueles horários." },
          { name: "Meta do mês", value: "todo dia", text: "Quanto entrou, quanto já está agendado e quanto falta." },
        ],
      },
      {
        plan: "Completo",
        comingSoon: true,
        items: [
          { name: "Comissão por barbeiro", value: "pronta", text: "A parte de cada um sai calculada por atendimento, com o valor cobrado e a regra." },
          { name: "Aluguel de cadeira", value: "valor fixo", text: "Quem aluga entra com o valor por semana ou por mês, separado da comissão." },
          { name: "Comanda dividida", value: "Pix + cartão", text: "Um pedaço no Pix, outro no cartão, com a taxa e o líquido na hora." },
          { name: "Baixa no estoque", value: "sozinho", text: "O material do serviço sai do estoque quando a comanda fecha." },
          { name: "Caixa do dia", value: "conferido", text: "Sangria, contagem e fechamento com a diferença à vista." },
          { name: "Cliente que sumiu", value: "um toque", text: "O relatório mostra quem passou do tempo de voltar, com o botão para chamar." },
        ],
      },
    ],
    screens: [SCREENS.centralCommission, SCREENS.centralRent, SCREENS.centralTicket],
    note: "O Completo abre em breve. Telas reais do Xchair, com dados de exemplo.",
  },

  cash: {
    kicker: "Caixa",
    title: "Quanto entrou no mês. Sem caderno.",
    body: "Nada de fazer conta no fim do dia: o caixa do Xchair mostra o que entrou de verdade, já sem a taxa do cartão, e em quanto o mês fecha com o que já está agendado.",
    features: [
      "Cada atendimento entra com a taxa da maquininha já descontada",
      "Meta do mês e o resultado andando todo dia",
      "Extrato em CSV para o contador",
    ],
    screen: SCREENS.centralGoal,
    frame: "card",
  },

  gallery: {
    title: "Barbearia de verdade. Agenda à altura.",
    body: "Enquanto você corta, o cliente marca pelo celular e a confirmação e os lembretes saem sozinhos no WhatsApp. Ninguém larga a tesoura pra responder mensagem.",
    slots: GALLERY_SLOTS,
    phonePairs: true,
  },

  showcase: {
    kicker: "A página da sua barbearia",
    title: "É isso que o seu cliente vê.",
    body: "Uma página só da sua barbearia, com as suas fotos, os seus serviços e o próximo horário livre logo na capa. Sem barbearia concorrente do lado.",
    // What the client finds on the shop's page and in their own area — all live today.
    features: [
      "Fotos da sua barbearia, enviadas pelo painel",
      "Serviços com preço e duração",
      "O próximo horário livre na capa",
      "Área do cliente com o próximo horário, o histórico e “repetir o último serviço”",
      "Instala na tela inicial do celular, direto pelo navegador",
    ],
    // The barbershop looks the owner switches between in the panel (Configurações › Aparência),
    // all live today. Shown so the owner knows the page can change, never as a pick-one-here.
    themes: {
      title: "Quatro estilos. Um é a cara da sua barbearia.",
      note: "Você escolhe no painel, em Configurações, e troca quando quiser. Fotos, serviços e horários continuam no lugar.",
      defaultLabel: "Padrão",
      items: [
        {
          name: "Navalha",
          description: "Escuro e sofisticado, com detalhes em champanhe e títulos em serifa.",
          screen: SCREENS.themeNavalha,
          isDefault: true,
        },
        {
          name: "Velha Guarda",
          description: "Madeira escura e dourado envelhecido, com títulos em serifa clássica.",
          screen: SCREENS.themeVelhaGuarda,
        },
        {
          name: "Poste",
          description: "Papel claro e vermelho de poste, com títulos condensados em caixa alta.",
          screen: SCREENS.themePoste,
        },
        {
          name: "Oficina",
          description: "Verde-garrafa quase preto e latão, com títulos condensados em caixa alta.",
          screen: SCREENS.themeOficina,
        },
      ],
    },
  },

  plans: {
    title: "Comece pelo Essencial.",
    body: "É o plano que já está no ar: agenda, WhatsApp automático, lista de espera e caixa, para 1 profissional. O Completo, com a equipe e o acerto da casa, já funciona no app e abre em breve. O Signature está em construção.",
    featured: "essencial",
    cards: {
      essencial: {
        tagline: "Para o barbeiro que quer a agenda trabalhando sozinha",
        features: [
          "WhatsApp automático: confirmação na hora, lembrete na véspera e outro 2h antes",
          "Lista de espera: a vaga de quem desmarca vira oferta para o próximo da fila",
          "Sua página de agendamento, com suas fotos, serviços, preços e o próximo horário livre",
          "Agenda do dia com encaixe e o painel “Precisa de atenção hoje”",
          "Área do cliente e ficha com histórico",
          "Caixa com a taxa da maquininha já descontada, meta e resultado do mês, extrato em CSV",
          "No navegador do celular e do computador, e instalável na tela inicial",
        ],
      },
      completo: {
        tagline: "Para administrar a barbearia inteira, com a equipe",
        features: [
          "Agenda, preço e duração por profissional",
          "Comissão por serviço, aluguel de cadeira e relatório de parceria (Lei 13.352/2016)",
          "Comanda com pagamento dividido e crédito parcelado",
          "Caixa do dia com sangria e fechamento conferido",
          "Contas a pagar e a receber, cartão a receber por parcela, fluxo de caixa e lucro por serviço",
          "Estoque com custo, permissões por função e metas por profissional",
          "Cartão fidelidade, avaliações e loja na página da barbearia",
          "Relatórios: quanto rende cada atendimento, onde a agenda fica vazia e quem parou de voltar",
        ],
      },
      signature: {
        tagline: "Para a casa que quer o sistema trabalhando pelo faturamento",
        features: [
          "Recepcionista de WhatsApp com IA, que confirma e remarca",
          "Convite de retorno automático",
          "Várias unidades com visão de rede",
          "App nas lojas com a marca da barbearia",
          "Migração feita pela equipe do Xchair e gerente de sucesso",
        ],
      },
    },
  },

  faq: {
    title: "Pergunta de dono, resposta direta.",
    // No "cancele quando quiser" line until the owner confirms self-cancel.
    items: [
      {
        id: "whatsapp",
        question: "Já me viro no WhatsApp",
        answer:
          "Até o cliente esquecer. O WhatsApp na mão não lembra ninguém sozinho e não enche a vaga de quem desmarcou. No Xchair, a confirmação sai na hora do agendamento e os lembretes saem na véspera e cerca de 2h antes, sem ninguém digitar. E quando alguém desmarca, a vaga vira uma oferta no WhatsApp para o próximo da lista de espera: ele aceita pelo site e a cadeira não fica vazia.",
      },
      {
        id: "preco",
        question: "É caro?",
        answer:
          "Compare com a cadeira vazia: numa casa que fatura R$ 8.000, se 1 cliente em cada 4 falta, são cerca de R$ 2.000 a menos no mês. O Essencial custa R$ 99 por mês e já traz a página de agendamento da sua barbearia, a confirmação e os lembretes no WhatsApp e a lista de espera.",
      },
      {
        id: "config",
        question: "É complicado configurar?",
        answer:
          "Você assina, escolhe o endereço da sua página e ela fica pronta assim que o pagamento é confirmado. Depois cadastra os serviços com preço e duração e já começa a agendar.",
      },
      {
        id: "marketplace",
        question: "Meu cliente vai ver barbearia concorrente?",
        answer:
          "Não. O Xchair não é marketplace: sua página mostra só a sua barbearia, e a base de clientes é sua. Você conquista o cliente uma vez e ele volta pra você, não pra plataforma.",
      },
      {
        id: "celular",
        question: "Funciona no celular?",
        answer:
          "Sim. A página da sua barbearia e o seu painel abrem no navegador do celular e do computador, sem instalar nada. Quem quiser pode instalar na tela inicial, direto pelo navegador, e abrir como um app. O app nas lojas vem depois.",
      },
    ],
  },

  final: {
    kicker: "Fale com a gente",
    title: ["Comece hoje. Feche o mês ", { mark: "com menos falta" }, "."],
    body: "Chame no WhatsApp e veja o Xchair funcionando: o cliente marca sozinho, o WhatsApp lembra por você e a vaga de quem desmarca vai para o próximo da lista de espera.",
    nextSteps: [
      { title: "Você chama no WhatsApp", body: "A conversa já abre com esta mensagem:", sent: GREETING },
      { title: "A gente mostra o Xchair", body: "A página de agendamento, os lembretes e a lista de espera, funcionando." },
      {
        title: "Sua barbearia entra no ar",
        body: "Com o seu nome, as suas fotos e os seus serviços, assim que o pagamento é confirmado.",
      },
    ],
  },
};
