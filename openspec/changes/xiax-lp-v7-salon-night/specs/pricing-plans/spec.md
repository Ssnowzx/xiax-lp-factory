# Spec Delta

## Purpose

Preços novos do dono (2026-12-01) e o preço contado por dia em cada card.

## MODIFIED Requirements

### Requirement: Três planos com estado
A página SHALL listar Essencial (R$ 99/mês, R$ 79/mês no anual, 1 profissional, disponível), Completo (R$ 499/mês, até 5
profissionais, em breve) e Signature ("a partir de R$ 1.199" por unidade, sob consulta, em breve). Cada card SHALL
mostrar o preço por dia, com o mês dividido em 30 dias e arredondado para cima: "menos de R$ 4 por dia", "menos de R$ 17
por dia" e "menos de R$ 40 por dia".

#### Scenario: Cards de planos
- **WHEN** a seção de planos é exibida
- **THEN** só o Essencial aparece como disponível, os outros dois levam "Em breve", e cada um mostra o preço do mês e o
  preço por dia

#### Scenario: Sem equipe maior mais barata
- **WHEN** o visitante lê o card do Completo
- **THEN** não há preço de faixa maior de equipe abaixo do preço do próprio Completo
