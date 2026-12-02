# Spec Delta

## Purpose

A página da barbearia mostra o produto em filme, alterna claro e escuro e diz o que o app faz hoje.

## ADDED Requirements

### Requirement: Topo com a cena da cadeira
O topo SHALL mostrar a cadeira de barbeiro com a página da barbearia no celular. A partir de 768 px a cena SHALL ocupar a
largura da tela atrás do texto; abaixo disso SHALL vir um recorte próprio, depois da promessa e do botão.

#### Scenario: Celular
- **WHEN** a página abre a 390 px
- **THEN** a promessa e o botão vêm antes da imagem
- **AND** só o recorte do celular é baixado

### Requirement: Filme do produto
A página SHALL mostrar o filme logo abaixo do topo, com capa, duração e um botão. O vídeo SHALL NOT ser baixado antes do
toque. Abaixo de 768 px a capa e o vídeo SHALL ser os da versão em pé. A seção SHALL dizer que o filme mostra o plano
Completo, que abre em breve, e que os dados são de exemplo, e SHALL trazer uma descrição escrita.

#### Scenario: Antes do toque
- **WHEN** a pessoa rola até o fim sem tocar no filme
- **THEN** nenhum arquivo MP4 é pedido

#### Scenario: Toque no celular
- **WHEN** a pessoa toca em "Assistir ao filme" a 390 px
- **THEN** toca o arquivo em pé, com som e controles, e o foco do teclado vai para o vídeo

### Requirement: Claro e escuro alternados
Nenhuma seção clara SHALL ficar ao lado de outra seção clara de mesma cor sem uma seção escura entre elas, e todo texto
SHALL ter contraste de 4,5:1 ou mais sobre o fundo da seção.

#### Scenario: Azulejo branco
- **WHEN** a página mostra a conta da falta, a lista de espera, o caixa, a página da barbearia e as dúvidas
- **THEN** elas usam a paleta de azulejo, entre seções de couro ou verde

### Requirement: Feito para barbearia
A seção SHALL apresentar os recursos como uma tabela de preços: o nome, um pontilhado e, no lugar do preço, o que a casa
ganha, em grupos com o plano em que eles vêm. O grupo do Completo SHALL trazer o selo "Em breve".

#### Scenario: Recurso do Completo
- **WHEN** a seção mostra a comissão por barbeiro
- **THEN** ela aparece no grupo do Completo, com o selo "Em breve"

### Requirement: Promessas do que existe
O Essencial SHALL NOT listar cartão fidelidade, avaliações ou loja. O Completo SHALL NOT listar clube de assinatura nem
sinal por Pix enquanto eles não estiverem prontos no app.

#### Scenario: Cartões dos planos
- **WHEN** a pessoa lê os planos
- **THEN** cada linha existe no app no plano em que aparece
