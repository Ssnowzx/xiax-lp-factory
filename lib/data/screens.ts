/**
 * Real Xchair screens used on the page (change xiax-lp-v4-xchair · design D2). Files come from
 * `scripts/capture-screens.mjs` + `scripts/optimize-screens.mjs`; `width`/`height` are the
 * file's pixels (2 per CSS px of the app), so `next/image` never upscales them.
 *
 * The data on every screen is fictional (Barbearia Central, its barbers and clients): the
 * page labels them as an example and never presents them as a real customer.
 */
export interface Screen {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export type ScreenId =
  | "centralStepTime"
  | "centralStepAgenda"
  | "centralStepConfirmed"
  | "centralWaitlist"
  | "centralGoal"
  | "centralCommission"
  | "centralRent"
  | "centralTicket"
  | "salonHome"
  | "salonDayAgenda"
  | "salonStepTimeChoice"
  | "salonStepDayAgenda"
  | "salonStepConfirmed"
  | "salonAttentionToday"
  | "salonMonthResults"
  | "themeNavalha"
  | "themeVelhaGuarda"
  | "themePoste"
  | "themeOficina"
  | "themePorcelana"
  | "themeRose"
  | "themeSalvia"
  | "themeNoiteDeGala";

export const SCREENS: Record<ScreenId, Screen> = {
  // Barbershop cuts of the running app (scripts/barbershop-screens.mjs, 3 px per CSS px).
  centralStepTime: {
    src: "/screens/central-step-time.webp",
    width: 1170,
    height: 1170,
    alt: "Escolha do horário no celular: os dias de março com sábado, 14, escolhido, as 15:00 marcadas e a barra com Sábado, 14, 15:00, Corte + Barba com Diego e o botão Continuar.",
  },
  centralStepAgenda: {
    src: "/screens/central-step-agenda.webp",
    width: 1170,
    height: 1170,
    alt: "Trecho da agenda de sábado: atendimentos confirmados ou sem resposta e, das 15:00 às 16:15, o novo horário de Lucas Fontes, Corte + Barba.",
  },
  centralStepConfirmed: {
    src: "/screens/central-step-confirmed.webp",
    width: 1170,
    height: 1170,
    alt: "Tela de agendamento confirmado no celular: sábado, 14 de março às 15:00, Corte + Barba.",
  },
  centralWaitlist: {
    src: "/screens/central-waitlist.webp",
    width: 1170,
    height: 900,
    alt: "Agenda do barbeiro: um horário livre com 1 cliente na lista de espera e o botão Oferecer vaga, e a vaga das 15:30 às 16:15 reservada para a lista de espera.",
  },
  centralGoal: {
    src: "/screens/central-goal.webp",
    width: 1074,
    height: 477,
    alt: "Faturamento do mês: R$ 2.298,91 de R$ 5.000. Com o que já está agendado, fecha em R$ 4.809 e faltam R$ 191 para a meta.",
  },
  centralCommission: {
    src: "/screens/central-commission.webp",
    width: 1074,
    height: 990,
    alt: "Comissão de um corte, aberta: valor cobrado R$ 40, base R$ 40, regra de 50% e R$ 20 pagos ao barbeiro.",
  },
  centralRent: {
    src: "/screens/central-rent.webp",
    width: 1122,
    height: 492,
    alt: "Cadastro do barbeiro com a remuneração em Aluguel de cadeira e o valor do aluguel em R$ 180.",
  },
  centralTicket: {
    src: "/screens/central-ticket.webp",
    width: 1074,
    height: 642,
    alt: "Pagamentos de uma comanda: R$ 40 no Pix e R$ 45 no crédito em 2 vezes, com a taxa de R$ 2,07 e o líquido de R$ 42,93.",
  },
  salonHome: {
    src: "/screens/salon-home.webp",
    width: 780,
    height: 1688,
    alt: "Tela de início da página de um salão de exemplo no celular: foto de uma cliente de cabelo cacheado, o nome Salão Aurora, os botões Agendar e Ver serviços e as categorias Cabelo, Unhas, Escova e Coloração.",
  },
  salonDayAgenda: {
    src: "/screens/salon-day-agenda.webp",
    width: 2880,
    height: 1800,
    alt: "Painel da dona do salão no computador com a agenda do dia: agendados, confirmados, encaixes e recebido hoje no topo, os horários de Camila, Bianca e Lívia com a linha da hora atual e, ao lado, o quadro Precisa de atenção hoje.",
  },
  salonStepTimeChoice: {
    src: "/screens/salon-step-time-choice.webp",
    width: 780,
    height: 780,
    alt: "Escolha do horário no celular: dias da semana com sábado lotado e domingo fechado, e os horários livres de manhã, de tarde e de noite, com 15h00 escolhido para uma escova modelada.",
  },
  salonStepDayAgenda: {
    src: "/screens/salon-step-day-agenda.webp",
    width: 1120,
    height: 1120,
    alt: "Trecho da agenda do dia do salão: atendimentos de escova, corte feminino, manicure e coloração, a linha da hora atual às 14h20 e um horário livre das 16h às 17h com 3 clientes na lista de espera.",
  },
  salonStepConfirmed: {
    src: "/screens/salon-step-confirmed.webp",
    width: 780,
    height: 780,
    alt: "Tela de horário confirmado no celular: sexta, 30 de outubro às 15h00, com escova modelada de 50 minutos com a Camila logo abaixo.",
  },
  salonAttentionToday: {
    src: "/screens/salon-attention-today.webp",
    width: 1008,
    height: 1140,
    alt: "Quadro Precisa de atenção hoje: 5 clientes ainda não confirmaram e uma profissional está livre das 16h às 17h com 3 clientes esperando vaga, cada aviso com o botão da ação.",
  },
  salonMonthResults: {
    src: "/screens/salon-month-results.webp",
    width: 1480,
    height: 848,
    alt: "Gráfico de faturamento acumulado do mês: R$ 48.320 até o dia 28, acima da linha de setembro e perto da meta de R$ 55 mil.",
  },
  // The home of the booking page in each look the owner picks in the panel (#modelos).
  themeNavalha: {
    src: "/screens/central-home.webp",
    width: 1170,
    height: 2532,
    alt: "Página de uma barbearia de exemplo no estilo Navalha: fundo escuro, o nome Barbearia Central em serifa com detalhe champanhe e o botão Agendar horário em champanhe.",
  },
  themeVelhaGuarda: {
    src: "/screens/central-velha-guarda.webp",
    width: 1170,
    height: 2532,
    alt: "Página de uma barbearia de exemplo no estilo Velha Guarda: fundo de madeira escura, o nome Barbearia Central em serifa clássica com detalhe em dourado envelhecido e o botão Agendar horário dourado.",
  },
  themePoste: {
    src: "/screens/central-poste.webp",
    width: 1170,
    height: 2532,
    alt: "Página de uma barbearia de exemplo no estilo Poste: papel claro abaixo da foto, o nome Barbearia Central em letras condensadas com destaque vermelho e o botão Agendar horário vermelho.",
  },
  themeOficina: {
    src: "/screens/central-oficina.webp",
    width: 1170,
    height: 2532,
    alt: "Página de uma barbearia de exemplo no estilo Oficina: fundo verde-garrafa quase preto, o nome Barbearia Central em letras condensadas com destaque em latão e o botão Agendar horário em latão.",
  },
  themePorcelana: {
    src: "/screens/theme-porcelana.webp",
    width: 780,
    height: 1688,
    alt: "Página de um salão de exemplo no estilo Porcelana: fundo marfim, foto em arco, o nome Salão Aurora em serifa com destaque terracota e o botão Agendar horário terracota.",
  },
  themeRose: {
    src: "/screens/theme-rose.webp",
    width: 780,
    height: 1688,
    alt: "Página de um salão de exemplo no estilo Rosé: fundo blush claro, foto em arco, o nome Salão Aurora em serifa delicada com destaque rosa queimado e o botão Agendar horário rosa queimado.",
  },
  themeSalvia: {
    src: "/screens/theme-salvia.webp",
    width: 780,
    height: 1688,
    alt: "Página de um salão de exemplo no estilo Sálvia: fundo de névoa verde, foto em arco, o nome Salão Aurora em serifa suave com destaque verde e o botão Agendar horário verde-sálvia.",
  },
  themeNoiteDeGala: {
    src: "/screens/theme-noite-de-gala.webp",
    width: 780,
    height: 1688,
    alt: "Página de um salão de exemplo no estilo Noite de Gala: fundo ameixa quase preto, foto em arco, o nome Salão Aurora em serifa de alto contraste com destaque blush e o botão Agendar horário blush.",
  },
};
