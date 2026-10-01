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

## 2026-09-30 — Separação do domínio de receitas

**Decisão:** manter os tipos e as regras de negócio das receitas em
`apps/web/src/domain/recipe`, separados da interface e da futura leitura de PDFs.

**Motivação:** permitir que o cálculo seja testado e reutilizado sem depender
do React, do navegador ou da tecnologia usada para extrair o conteúdo do PDF.

**Consequências:** mudanças na interface ou no leitor de PDF não deverão alterar
diretamente as regras de cálculo. As carreiras não identificadas são sinalizadas
em vez de serem consideradas silenciosamente como zero.

## 2026-10-01 — Interpretador independente da leitura de PDF

**Decisão:** desenvolver a interpretação das receitas a partir de texto simples,
sem dependência direta da tecnologia que realizará a leitura do PDF.

**Motivação:** permitir que o interpretador seja testado isoladamente e receba
texto proveniente de diferentes fontes, como PDFs, OCR ou entrada manual.

**Formato inicial:** são reconhecidos os marcadores `Carreira`, `Carr`, `R`,
`Rnd`, `Row`, `Round` e numeração seguida de ponto. A contagem de pontos é
considerada segura quando aparece entre parênteses no final da linha.

**Consequência:** linhas não reconhecidas são ignoradas e contagens ausentes
recebem `null`, evitando que o sistema invente valores.