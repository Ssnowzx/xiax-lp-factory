## D1. O filme não pesa na página

Até o toque, a seção é um pôster (`next/image`, lazy) e um botão. O `<video>` só existe depois do toque, então quem rola
a página não baixa vídeo. O toque é o gesto que libera o som no navegador. Dois arquivos: 1080p e 720p, escolhidos por
`media` no `<source>`.

*Alternativa:* vídeo mudo tocando sozinho no topo. Descartada: pesa no LCP, e a música é metade do filme.

## D2. Recurso pronto não é plano à venda

`SALON_FEATURES[id].status` diz se o app faz; `PLANS[].status` diz se dá para comprar. Virar o recurso não vira o plano: o
Completo continua "Em breve", e a nota da seção e a do filme dizem isso com todas as letras.

## D3. A fidelidade segue o app

O catálogo do app dá `loyalty`, `reviews` e `shopEnabled` ao Completo (change `plan-tiers`, D5). A página do salão segue.

## D4. O filme liga o topo escuro à página clara

A seção continua a noite do topo: título à esquerda, texto à direita e o filme apoiado metade no escuro, metade na página
pérola, com um filete dourado. A capa é um quadro do mesmo cenário 3D no estilo Rosé, renderizado a 2880 px e servido a
2400 (o filme ocupa 1200 px): parede livre à esquerda para o botão e contraste com a página. A capa porcelana da primeira
versão foi descartada porque era bege sobre rosado. No celular o filme vai de borda a borda.
