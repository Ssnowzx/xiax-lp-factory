## Why

O dono pediu um vídeo de apresentação do app para o salão e que a página de venda fosse atualizada "se faltar algo
ainda" (2026-12-02). Faltava: os oito recursos de salão marcados "Em breve" já estão prontos no app (itens 2, 6, 7 e 8
do mapa do APPbarbearia), a resposta sobre a pausa da química ainda dizia "Ainda não" e o site já se instala na tela
inicial do celular. Na mesma conferência apareceu uma promessa a mais: o cartão fidelidade estava no Essencial, e no app
ele é do Completo.

## What Changes

- **Filme** logo abaixo do topo do salão: 1 min 21 s, com música e sem narração. Só baixa quando a pessoa toca em
  "Assistir ao filme"; no celular vem um arquivo menor. Descrição escrita para quem não pode assistir e nota de que ele
  mostra o plano Completo, que abre em breve, com dados de exemplo.
- **Recursos de salão:** os dez passam a "Já funciona no app".
- **Plano Completo:** continua "Em breve" (fora da venda), agora com os relatórios do dono e o cartão fidelidade,
  avaliações e loja. O texto deixa de dizer que ele está em construção.
- **Essencial:** sai o cartão fidelidade, entra a instalação na tela inicial.
- **Dúvidas:** "pausa" e "celular" respondem o que o app faz hoje.
- A barbearia não muda.

## Capabilities

### New Capabilities

Nenhuma.

### Modified Capabilities

- `salon-landing` (changes `xiax-lp-v5-salon` e `xiax-lp-v7-salon-night`): filme e estado dos recursos.

## Impact

- **Código:** `components/sections/filme.tsx`, `lib/content/types.ts` (`FilmContent`), `lib/content/salon.ts`,
  `lib/content/salon-features.ts`, `components/landing/landing-page.tsx`, `lib/analytics/events.ts` (`film_play`),
  `qa/v5-coming-soon.mjs`.
- **Arquivos:** `public/film/` (dois MP4 e o pôster). O projeto do filme fica em `~/Cursor/xchair-video-salao`.
- **Música:** "Cat Walk", Mixkit Stock Music Free License: web e redes sociais, anúncio incluído; não vale para TV e rádio.
