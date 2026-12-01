# Tasks

## 1. Preços

- [x] 1.1 Testes: preços 99 / 499 / 1.199, Completo sem a linha "de 6 a 10", `perDayNote` arredondando e exato; ver vermelho
- [x] 1.2 `lib/data/plans.ts`: preços, nota do Completo e `perDayNote`; verificar `plans.test.ts` verde
- [x] 1.3 `planos-table.tsx`: linha por dia acima das notas, área de três linhas; conferir os cards nas duas páginas

## 2. Cores

- [x] 2.1 Testes de contraste do Porcelana novo e do `porcelain-night`; ver vermelho
- [x] 2.2 `styles/tokens.css`: Porcelana pérola/vinho, `--page-tint`, faixa nude e bloco `porcelain-night`; verificar verde
- [x] 2.3 `app/globals.css`: linho tingido, seções noturnas, cabeçalho sólido, kicker/botão/menu em caixa normal

## 3. Seções

- [x] 3.1 Testes de conteúdo: seções noturnas só entre as da página, topo com foto + celular + lembrete, barbearia sem noite
- [x] 3.2 `types.ts` (união do topo, `NightContent`), `salon.ts`, envoltório em `landing-page.tsx`
- [x] 3.3 `hero.tsx`: variante com foto em arco; foto em `public/hero/` conferida sem marca a 100%
- [x] 3.4 `feito-para-salao.tsx` como cardápio
- [x] 3.5 Imagem de compartilhamento do salão nas cores novas

## 4. Verificação

- [x] 4.1 `npm test`, `npx tsc --noEmit`, `npm run lint`
- [x] 4.2 Build + `next start`: fotos de `/salao` a 390, 1024 e 1440 px, com e sem movimento; nenhum erro no console
- [x] 4.3 `/` igual pixel a pixel até a seção de planos (antes × depois)
- [x] 4.4 `qa/v5-coming-soon.mjs`, `qa/v5-terms.mjs`, `qa/v5-sharpness.mjs /salao`; foto do topo servida a ≥ 2x

## 5. Passos e celular (retorno do dono)

- [x] 5.1 Passos do salão sem caixa, frase em Fraunces, números em itálico; fio só na fileira
- [x] 5.2 Notas de rodapé e de telas em caixa normal no salão (`fine-print`)
- [x] 5.3 Celular: 48 px entre planos, balão da lista de espera fora do botão, estado do cardápio sob o nome
- [x] 5.4 Barbearia a 1440 px igual à produção com as imagens escondidas; `npm test`, `tsc`, coming-soon e termos verdes

