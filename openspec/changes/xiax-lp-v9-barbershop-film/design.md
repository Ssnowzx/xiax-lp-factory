# Design

## D1 · Tom por seção

`PageContent.tones` (antes `night`) diz a paleta de cada seção e da moldura da página. O `Tone` continua sendo um
`display: contents`: troca só as cores. Duas paletas novas, tiradas do cenário do filme: `tile` (azulejo branco, tinta
escura, vermelho do poste) e `bottle` (verde-garrafa e latão). O couro continua sendo o fundo da página.

O branco é frio (#EEF0EC), não bege: o dono já recusou bege sobre bege. As telas escuras do app são a âncora das seções claras.

## D2 · Azulejo desenhado

Um SVG de 148 px embutido no CSS, sem pedido de rede. A linha do rejunte é o pior fundo que um texto encontra, e o teste de
contraste prova todos os textos nela.

## D3 · Topo

Cena 3D do filme em dois recortes, um `<picture>` só: o celular nunca baixa o do computador. O texto fica no HTML; a sombra
do lado do texto garante o contraste.

## D4 · Filme em pé

Abaixo de 768 px, capa e vídeo 9:16: um filme deitado num celular em pé tem um quarto da tela. `portrait` é opcional, e o
salão segue com o filme deitado.

## D5 · Tabela de preços

A seção da barbearia usa a forma que todo dono tem na parede. No lugar do preço vai o que a casa ganha; o plano e o selo
"Em breve" encabeçam cada grupo.

## Riscos

- Imagem do topo maior que a anterior: JPG servido pelo `next/image` em AVIF/WebP no tamanho da tela.
- O filme mostra o Completo, que ainda não está à venda: a nota embaixo do filme e a última cena dizem isso.
