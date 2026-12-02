# Spec Delta

## Purpose

A página do salão mostra o produto em filme e diz o que o app faz hoje.

## ADDED Requirements

### Requirement: Filme do produto
A página do salão SHALL mostrar, logo abaixo do topo, o filme do Xchair com pôster, duração e um botão. O vídeo SHALL NOT
ser baixado antes do toque. A seção SHALL dizer que o filme mostra o plano Completo, que abre em breve, e que os dados são
de exemplo, e SHALL trazer uma descrição escrita do filme. A seção SHALL usar a paleta noite, como o topo.

#### Scenario: Antes do toque
- **WHEN** a página carrega e a pessoa rola até o fim sem tocar no filme
- **THEN** nenhum arquivo MP4 é pedido

#### Scenario: Toque
- **WHEN** a pessoa toca em "Assistir ao filme"
- **THEN** o vídeo toca com som e controles, e o foco do teclado vai para ele
- **AND** abaixo de 768 px o arquivo é o de 720p

## MODIFIED Requirements

### Requirement: Seção "Feito para salão"
A seção SHALL apresentar os recursos de salão como um cardápio: o nome, um pontilhado e, no lugar do preço, o estado
("Já funciona no app" ou o selo "Em breve"), com uma frase sobre a dor que resolve. Recurso em construção SHALL NOT ter
tela do app nem imagem que pareça tela do app. A nota da seção SHALL dizer que os recursos fazem parte do Completo, que
abre em breve, e o que o Essencial atende hoje.

#### Scenario: Recurso pronto em plano fora da venda
- **WHEN** a seção mostra o tempo de pausa
- **THEN** a linha diz "Já funciona no app" e a nota diz que o Completo abre em breve
