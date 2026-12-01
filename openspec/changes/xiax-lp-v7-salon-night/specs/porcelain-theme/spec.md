# Spec Delta

## Purpose

A página do salão deixa o marfim e a terracota por pérola, ameixa e vinho, com seções noturnas que dão o contraste que
faltava (dono, 2026-12-01: "meia feia").

## MODIFIED Requirements

### Requirement: Cores do Porcelana com contraste AA
A página do salão SHALL usar o fundo `#F5ECE9`, o texto `#26171C`, o texto secundário `#56454A`, o acento `#8B2A47` e o
texto sobre o acento `#FCF6F4`. As seções noturnas SHALL usar o fundo `#251519`, o texto `#F8F0EE`, o acento `#EDBDC0` e
o texto sobre o acento `#251519`. Todo par de texto e fundo SHALL ter contraste de pelo menos 4,5:1. Contornos de
controle SHALL ter pelo menos 3:1.

#### Scenario: Botão principal no topo
- **WHEN** o botão "Chamar no WhatsApp" aparece no topo noturno
- **THEN** o texto ameixa sobre o blush tem contraste de pelo menos 4,5:1

#### Scenario: Texto secundário
- **WHEN** o texto secundário aparece sobre o pérola, a faixa nude ou o ameixa
- **THEN** o contraste é de pelo menos 4,5:1, também sobre a trama mais escura do linho

### Requirement: Superfície clara
O fundo SHALL ser pérola com a textura de linho do Porcelana, que não reduz o contraste abaixo de AA. A textura de couro
da barbearia SHALL NOT aparecer na página do salão.

#### Scenario: Setores separados
- **WHEN** o visitante rola a página do salão
- **THEN** o topo, a galeria, os planos e o fechamento aparecem em ameixa, e entre eles os setores claros alternam o
  pérola e uma faixa nude com a mesma textura
- **AND** o cabeçalho, o rodapé e a barra do celular ficam em ameixa

### Requirement: Tipografia do Porcelana
Os títulos SHALL usar Fraunces (peso 500), em caixa normal, com o destaque em itálico no acento. O texto corrido SHALL
usar Manrope 500. Kicker, botões e menu SHALL ficar em caixa normal; selos curtos ("Em breve", "Disponível agora") podem
ficar em caixa-alta espaçada.

#### Scenario: Kicker
- **WHEN** um título traz o seu kicker
- **THEN** o kicker aparece em caixa normal, no acento, sem letras espaçadas
