# Decisões técnicas

Este documento registra decisões importantes tomadas durante o desenvolvimento do Linha Delas.

## 1. Desenvolvimento modular

### Decisão

Separar o sistema em módulos independentes, como leitura de PDF, interpretação da receita, contagem de pontos, estimativa de tempo e precificação.

### Motivo

A separação permite adicionar novas funcionalidades sem comprometer módulos que já estejam funcionando.

## 2. TypeScript

### Decisão

Utilizar TypeScript como linguagem principal.

### Motivo

O TypeScript permite definir os formatos dos dados e identificar determinados erros durante o desenvolvimento, antes da execução da aplicação.

## 3. React e Vite

### Decisão

Iniciar o MVP como uma aplicação web construída com React e Vite.

### Motivo

A aplicação poderá ser testada gratuitamente no navegador e terá uma interface adaptada para celulares. A lógica principal poderá ser reaproveitada futuramente em uma aplicação móvel.

## 4. Processamento inicial de PDFs selecionáveis

### Decisão

Na primeira versão, aceitar receitas em PDF que possuam texto selecionável.

### Motivo

Esse formato permite extrair o conteúdo sem contratar serviços externos. PDFs formados apenas por imagens poderão ser tratados posteriormente por um módulo de OCR.

## 5. Contagem determinística

### Decisão

Utilizar regras programadas e testáveis para realizar a contagem de pontos.

### Motivo

O mesmo conteúdo sempre deverá produzir o mesmo resultado. A inteligência artificial poderá auxiliar na interpretação, mas o cálculo final deverá ser transparente e verificável.

## 6. Revisão pela artesã

### Decisão

Permitir que a usuária confira e corrija informações extraídas da receita.

### Motivo

Receitas de crochê podem utilizar abreviações e formas de escrita diferentes. O sistema não deverá apresentar uma estimativa incerta como se fosse exata.

## 7. Privacidade

### Decisão

Evitar o armazenamento permanente dos PDFs no primeiro MVP.

### Motivo

As receitas podem ser protegidas por direitos autorais ou conter conteúdo adquirido pela artesã. Sempre que possível, o processamento deverá acontecer no próprio dispositivo.