## Why

O dono da Xiax achou a página do salão "meia feia" ao lado da barbearia (2026-12-01): "da barbearia ta bom mais a do
salao nao". A página era a mesma estrutura da barbearia pintada de marfim e terracota: tudo no mesmo tom, pouco
contraste, nenhuma foto de beleza no topo, rótulos em caixa-alta espaçada sobre cada título e dez cartões iguais em
"Feito para salão". Era, ponto por ponto, a cara de página genérica.

No mesmo pedido, o dono mudou os preços: Essencial continua R$ 99, Completo R$ 499,90 e Signature R$ 1.199,90, com
liberdade para escolher o valor de melhor percepção ("trabalhe a psicologia de percepção").

## What Changes

- **Cores do salão:** fundo pérola rosado, texto ameixa e acento vinho (o esmalte vinho do salão) no lugar do marfim e
  da terracota; faixa nude rosé no lugar da areia.
- **Seções noturnas:** topo, galeria, planos e fechamento, mais o cabeçalho, o rodapé e a barra do celular, em ameixa
  com acento blush — o contraste que segura o olho, como o escuro da barbearia, com as cores do estilo Noite de Gala do
  app.
- **Topo com foto:** uma cabeleireira escovando uma cliente, numa moldura em arco de espelho de salão; na frente, o
  celular com a página do salão; na borda, o lembrete do WhatsApp (escondido no celular). A agenda do computador sai do
  topo do salão; ela continua no passo 2.
- **"Feito para salão" como cardápio:** nome do recurso, pontilhado e, no lugar do preço, o estado ("Já funciona no app"
  ou "Em breve").
- **Rótulos, botões e menu em caixa normal** no salão.
- **Preços (as duas páginas):** R$ 99, R$ 499 e "a partir de R$ 1.199". Sem centavos e terminando em 9: o primeiro
  dígito fica abaixo da próxima centena (499 se lê "quatrocentos e pouco"; 500, não), e o preço sem ",90" é mais curto,
  parece menor e menos de varejo. Cada card ganha o preço por dia: "menos de R$ 4", "R$ 17" e "R$ 40 por dia".
- Sai a linha "R$ 329/mês de 6 a 10": venderia equipe maior por menos que o próprio Completo.
- A barbearia não muda, exceto os preços e a linha por dia nos cards de plano.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `porcelain-theme` (change `xiax-lp-v5-salon`): cores, superfície, seções noturnas e tipografia dos rótulos.
- `salon-landing` (change `xiax-lp-v5-salon`): topo com foto e "Feito para salão" como cardápio.
- `pricing-plans` (change `xiax-lp-v4-xchair`): preços novos e preço por dia.

## Impact

- **Código:** `styles/tokens.css` (Porcelana recolorido + bloco `porcelain-night`), `app/globals.css`,
  `components/landing/landing-page.tsx` (envoltório noturno), `components/sections/hero.tsx` (variante com foto),
  `components/sections/feito-para-salao.tsx`, `components/sections/planos-table.tsx`, `lib/data/plans.ts`
  (`perDayNote`), `lib/content/types.ts`, `lib/content/salon.ts`, ganchos `kicker`/`btn`/`nav-link` nos componentes
  de UI, imagem de compartilhamento do salão.
- **Imagem:** `public/hero/salon-stylist.jpg` (foto de banco do app, licença Unsplash, crédito em
  `public/hero/CREDITS.md`).
- **App:** os preços do app vêm do produto no Abacate Pay; a change `plan-tiers` do APPbarbearia ainda descreve
  R$ 229 / R$ 329 / R$ 990 e precisa seguir estes valores quando os planos forem à venda.
