## Context

A página do salão (`/salao`) nasceu na v5 como a barbearia com outro tema. Ela herdou a estrutura e trocou as cores
pelas do Porcelana do app. O resultado ficou plano: fundo, faixas e cartões no mesmo bege, acento terracota, e nenhum
momento de contraste.

## Decisions

### D1. Paleta pérola, ameixa e vinho
O Porcelana da página passa a pérola `#F5ECE9`, texto `#26171C`, secundário `#56454A`, rótulos `#6C5A5F`, acento vinho
`#8B2A47` e faixa nude `#EFE1DC`. O linho continua (o dono pediu textura): o arquivo tem média marfim, então o corpo o
multiplica por `--page-tint` e a faixa por `--band-tint` para chegar às cores novas sem gerar outro arquivo. Todos os
pares passam AA, provados em `lib/ui/contrast.test.ts`, inclusive na trama mais escura.

### D2. Seções noturnas por envoltório
`PageContent.night` lista as seções escuras e liga o "chrome" (cabeçalho, rodapé, barra do celular). `LandingPage`
põe cada uma num `<div data-theme="porcelain-night" class="contents">`: não cria caixa, só troca os tokens e a cor
herdada; a seção pinta o ameixa sobre o mesmo linho (vira veludo). Sem `night`, nada é envolvido: o DOM da barbearia é
o mesmo de antes. O cabeçalho noturno é sólido a 97%, porque a 90% o pérola aparecia cinza por trás.

### D3. Topo com foto em arco
`HeroContent` vira união: `ScreensHeroContent` (barbearia, computador + celular) e `PhotoHeroContent` (salão, foto +
celular + lembrete). O arco é um meio círculo de verdade num retrato 4:5 (`.frame-arch-portrait`), com um contorno
afastado que repete a moldura das fotos do app. A foto é a mesma do app (`stock/salon/hair.jpg`), cortada a
1552 × 1940; servida a 1080 px numa tela 2x de 1440, onde ocupa ~490 px. O balão do WhatsApp some abaixo de 768 px,
onde cobriria as mãos da cabeleireira; o mesmo lembrete abre o passo 3. A âncora da tesoura 3D fica sobre a coroa do
arco.

### D4. Cardápio no lugar de cartões
"Feito para salão" vira uma lista de serviços de salão: título, pontilhado e o estado onde ficaria o preço. Mantém
`data-feature`/`data-feature-status` e o selo `data-coming-soon`, que `qa/v5-coming-soon.mjs` confere.

### D5. Caixa normal nos rótulos do salão
Kicker, botões e menu ganham as classes-gancho `kicker`, `btn` e `nav-link`, sem efeito no tema escuro. No Porcelana,
o kicker vira Manrope 600 no acento, e botão e menu ficam em caixa normal. Os selos ("Em breve", "Disponível agora")
continuam em caixa-alta: são etiquetas, não frases.

### D6. Preços e preço por dia
R$ 99 / R$ 499 / a partir de R$ 1.199. `perDayNote` divide o mês em 30 dias e arredonda para cima ("menos de R$ 17 por
dia"); se a divisão dá reais inteiros, diz o valor exato. Como um mês real tem mais de 30 dias em média, a frase
continua verdadeira. A linha fica acima das notas, no acento, e a área das notas reserva três linhas para as funções
começarem na mesma altura nos três cards.

### D7. Passos abertos e notas em caixa normal
Dono, 2026-12-01, depois do primeiro ar: "achando meio feio esses cards e fonte". No salão, os passos perdem a caixa em
volta: a tela do app fica na página com moldura própria (`--radius-media`, sombra e3), a frase vai para a Fraunces em
tamanho de leitura e os números para o itálico. Empilhado (abaixo de 1024 px), o fio entre os passos some: sem caixa
atrás, ele cortaria as frases. As notas de rodapé e "Telas reais do Xchair · dados de exemplo" (classe `fine-print`)
deixam a caixa-alta espaçada. Tudo por classes-gancho (`step-*`, `fine-print`) sem efeito no tema escuro.

A captura do dono mostrava os cartões escuros. Não é a página: o cartão `#F2E8E5` aparecia `#433B39` e o vinho
`#8B2A47` aparecia `#E994AD`, a troca de cores de uma extensão de modo escuro do Safari. No WebKit puro os cartões
saem claros.

### D8. Respiro no celular (as duas páginas)
Abaixo de 1024 px, os cards de plano ficam a 48 px um do outro (eram 20 px, e o selo do card de baixo encostava no de
cima). Abaixo de 640 px, o balão do WhatsApp da lista de espera sobe só 16 px sobre o painel (eram 64 px e cobriam o
botão "Oferecer a vaga"). No cardápio do salão, o estado desce para baixo do nome e o pontilhado some. No
computador, a barbearia continua igual pixel a pixel.

## Risks / Trade-offs

- [Recursos já feitos no app ainda aparecem "Em breve"] → vários estão "aguardando revisão do dono" no roadmap do app;
  continuam com o selo até o dono aprovar, pela regra "só promete o que existe".
- [Completo a R$ 499 com até 5 profissionais] → mantido o limite do app (`plan-tiers`); o dono decide se o Completo
  passa a cobrir mais gente.
