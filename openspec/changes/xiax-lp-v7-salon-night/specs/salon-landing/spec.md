# Spec Delta

## Purpose

O topo do salão abre com uma foto de salão de verdade, e "Feito para salão" deixa de ser uma grade de cartões iguais.

## MODIFIED Requirements

### Requirement: Telas reais com dados de exemplo
As imagens do sistema SHALL ser telas do Xchair, nítidas numa tela 2x, com texto alternativo em português; na seção de
modelos, cada tela SHALL estar no estilo que apresenta. Toda área com telas SHALL trazer a nota "Telas reais do Xchair ·
dados de exemplo". Os dados das telas SHALL ser de um salão de exemplo.

#### Scenario: Topo
- **WHEN** o topo carrega
- **THEN** mostra uma cabeleireira atendendo numa moldura em arco, a tela de início do salão num celular à frente e,
  a partir de 768 px, o lembrete do WhatsApp na borda do arco, com a nota de dados de exemplo
- **AND** a foto é servida a pelo menos o dobro da largura em que aparece

### Requirement: Seção "Feito para salão"
A seção SHALL apresentar os recursos de salão como um cardápio: o nome, um pontilhado e, no lugar do preço, o estado
("Já funciona no app" ou o selo "Em breve"), com uma frase sobre a dor que resolve. Recurso em construção SHALL NOT ter
tela do app nem imagem que pareça tela do app.

#### Scenario: Pausa da química
- **WHEN** a seção mostra o tempo de pausa
- **THEN** o selo "Em breve" está na linha do nome, depois do pontilhado, e não há tela de app
