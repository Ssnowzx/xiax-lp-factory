## Why

O dono pediu o filme da barbearia no nível do filme do salão e uma página melhor, "muito profissional pensando no
celular tbm" (2026-12-02). Na conferência da página apareceu: todas as seções no mesmo couro escuro, um topo com
telas pequenas, vãos grandes no celular, telas desenhadas no lugar do app, o mesmo R$ 2.000 dito duas vezes e
promessas fora do que o plano entrega (cartão fidelidade e vitrine no Essencial, clube e sinal por Pix no Completo,
"em construção", app para instalar "em breve").

## What Changes

- **Topo:** a cena do filme (cadeira de barbeiro com o celular no assento, azulejo verde, poste), na largura da tela;
  no celular vem um recorte próprio, abaixo do botão.
- **Filme** logo abaixo do topo: 1 min 29 s, com música e sem narração. No celular toca a versão em pé. Só baixa
  quando a pessoa toca em "Assistir ao filme".
- **Ritmo:** seções em azulejo branco alternam com o couro e o verde-garrafa; vãos menores no celular.
- **Feito para barbearia:** seção nova, como uma tabela de preços, em grupos por plano.
- **Telas:** as do app de verdade no lugar das desenhadas.
- **Promessas:** Essencial, Completo e dúvidas dizem o que o app faz hoje; o terceiro número deixa de repetir R$ 2.000.
- O salão não muda.

## Capabilities

### New Capabilities

- `barbershop-landing`: topo, filme, ritmo de cores e promessas da página da barbearia.

### Modified Capabilities

Nenhuma.

## Impact

- **Código:** `lib/content/{types,barbershop,salon}.ts`, `components/landing/landing-page.tsx`,
  `components/sections/{hero,filme,caixa,feito-para-barbearia}.tsx`, `styles/tokens.css`, `app/globals.css`.
- **Arquivos:** `public/film/`, `public/hero/`, `public/screens/central-*.webp`. O projeto do filme fica em
  `~/Cursor/xchair-video-barbearia`.
- **Música:** "Try Me", Mixkit Stock Music Free License: web e redes sociais, anúncio incluído; não vale para TV e rádio.
