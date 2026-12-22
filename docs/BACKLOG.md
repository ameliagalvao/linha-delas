# Acompanhamento do Linha Delas
**Iniciativa:** Miigu by Mia

**Responsável:** Amelia Galvao

**Última atualização:** 14/10/2026 — aula 6

Este documento reúne o estado do projeto, as tarefas pendentes e o histórico
das aulas com suas decisões e competências aplicadas. Consolida o antigo
backlog e os documentos DECISIONS.md, PROJECT_STATUS.md e
REGISTRO-ATIVIDADES.md.

## Objetivo e escopo

O Linha Delas busca apoiar a precificação e a valorização do trabalho de mulheres artesãs, incluindo profissionais de baixa renda e com pouco contato com tecnologia. A interface deve considerar dificuldades de visão e utilizar linguagem simples.

O objetivo do MVP é receber uma receita de amigurumi em PDF com texto selecionável, extrair suas instruções e apoiar a contagem de pontos, com revisão pela artesã. Esse fluxo ainda está em desenvolvimento: a leitura do PDF e o cálculo do domínio existem, mas a tela ainda não apresenta o total da receita.

O projeto aplica conhecimentos de requisitos, desenvolvimento web, modelagem de dados, arquitetura, algoritmos, testes, usabilidade, acessibilidade, privacidade e controle de versões. Inteligência artificial e recursos específicos de PWA/mobile são possibilidades futuras, ainda não implementadas.

## Estado atual

- Ambiente Windows com WSL2/Linux, fish, VS Code e Node.js 24 gerenciado pelo fnm; versão registrada em `.node-version`.
- Repositório Git inicializado, identidade configurada, proteção do e-mail e `.gitignore` preparados; primeiro commit registrado como `4694dc5`.
- Aplicação React, TypeScript e Vite criada em `apps/web`, com primeira interface e validações de ESLint e build realizadas durante o desenvolvimento.
- Tipos de receitas, partes e carreiras e regras de cálculo separados da interface em `apps/web/src/domain/recipe`.
- Cálculo inicial sobre receitas já estruturadas, sinalizando carreiras com contagem não identificada.
- Testes unitários configurados com Vitest e desenvolvimento do interpretador guiado por testes.
- Parser de texto com marcadores `Carreira`, `Carr`, `R`, `Rnd`, `Row`, `Round`, `V`, `C` e `Volta`, incluindo espaço entre o marcador e o número, além de numeração seguida de ponto.
- Extração de totais numéricos entre parênteses no final da instrução; contagens ausentes são representadas por `null`.
- Seleção de PDF e extração local de texto com PDF.js, separada do domínio de receitas.
- Exibição do texto extraído, da quantidade de páginas processadas e de mensagens para ausência de texto ou falha de leitura.
- Aviso quando o texto extraído não contém carreiras com totais reconhecidos pelo parser.
- Interface inicial com fontes maiores, contraste, campos rotulados e mensagens de estado; avaliação de acessibilidade com usuárias ainda pendente.

## Limitações conhecidas

- PDFs com instruções em imagens precisam de OCR, ainda não implementado. Um PDF pode conter texto selecionável apenas em marcas de identificação do comprador.
- Extrair texto ou reconhecer algumas carreiras não garante a leitura completa da receita. O aviso atual é uma verificação inicial, não uma validação de completude.
- Intervalos com os marcadores suportados, ou sem marcador, são expandidos em carreiras individuais. Formatos ainda não reconhecidos e intervalos inválidos continuam sem uma indicação específica de pendência na interface.
- Linhas não reconhecidas são descartadas pelo parser atual. Uma carreira reconhecida sem total recebe `null`; uma linha descartada não aparece automaticamente como pendência. Portanto, o cálculo das carreiras reconhecidas pode omitir instruções do PDF.
- Totais em outros formatos, instruções quebradas entre linhas e layouts em colunas ainda exigem tratamento.
- Partes, multiplicidades como “faça 2” e alternativas de uma mesma receita ainda não são identificadas automaticamente no PDF.
- A tela permite conferir o texto, mas ainda não oferece edição dos dados estruturados nem o total de pontos da receita.
- A validação inicial verifica a extensão do arquivo e tenta abri-lo com o leitor; limite de tamanho e validações adicionais ainda estão pendentes.
- Ainda não há OCR, IA, precificação, comparação de mercado ou instalação como PWA implementados.

## Próximos passos

### Contagem e revisão — prioridade imediata

- [x] Interpretar intervalos de carreiras com testes, começando por casos como `V 7-10: pb em cada pb (24)` → quatro carreiras, 96 pontos.
- [x] Preservar trechos não reconhecidos e indicar sua posição no texto extraído.
- [x] Exibir carreiras sem total identificado e trechos não reconhecidos para conferência.
- [x] Unir continuações reconhecidas na linha imediatamente seguinte: total isolado, repetição e lista de pontos, conforme as regras cobertas pelos testes.
- [x] Permitir informar, corrigir e limpar manualmente o total de uma carreira, distinguindo zero de total não informado.
- [x] Validar os totais manuais, rejeitando valores negativos, fracionários e números fora do intervalo de inteiros seguros.
- [x] Preservar a análise original ao aplicar correções nos totais.
- [x] Exibir a soma dos totais revisados das carreiras listadas.
- [x] Distinguir soma parcial, carreiras com todos os totais informados e ausência de carreiras.
- [x] Atualizar a soma ao aplicar correções manuais.
- [x] Não considerar completo um cálculo sem carreiras.
- [x] Explicar que a soma das carreiras listadas pode não representar o total da peça.
- [x] Usar identificadores estáveis para manter cada editor associado à carreira correta durante inclusões e remoções.
- [x] Permitir adicionar carreiras ausentes e remover itens reconhecidos incorretamente.
- [ ] Facilitar o acesso à correção a partir da lista de carreiras sem total.
- [ ] Permitir corrigir o número e a instrução de uma carreira.
- [x] Organizar as carreiras por partes e permitir revisar a quantidade de cada parte.
- [x] Permitir informar manualmente quantidades de partes repetidas.
- [ ] Identificar automaticamente partes, repetições e alternativas, permitindo confirmar a interpretação e selecionar a versão desejada.
- [x] Exibir totais por parte e por receita a partir dos dados revisados, com pendências e explicação do resultado.

### Evolução da interpretação de PDFs

- [ ] Ampliar os formatos de totais reconhecidos e o tratamento de instruções divididas em várias linhas.
- [ ] Preservar contexto de páginas e blocos na extração e tratar a ordem de leitura em colunas.
- [ ] Criar um dicionário de abreviações de crochê.
- [ ] Interpretar pontos básicos, aumentos, diminuições e repetições para calcular carreiras sem total declarado.

### Robustez e experiência da usuária

- [ ] Definir limite de tamanho e ampliar as validações do arquivo PDF.
- [ ] Revisar a acessibilidade do fluxo completo: teclado, foco, ampliação, contraste, legibilidade, tamanho dos controles e clareza das mensagens.
- [ ] Realizar testes com artesãs e ajustar o fluxo conforme as dificuldades observadas.

### Critérios contínuos de desenvolvimento

- Acrescentar testes para cada novo formato e regra de contagem, incluindo casos que não devem ser reconhecidos.
- Manter textos legíveis, contraste, botões grandes, linguagem simples e pouca informação por tela.
- Preservar instruções não interpretadas e explicitar os limites dos resultados apresentados.
- Manter a leitura local do PDF e informar que as alterações da revisão são perdidas ao recarregar a página ou escolher outro arquivo.

### Evoluções futuras

- [ ] Adicionar OCR para instruções presentes em imagens.
- [ ] Estimar tempo de produção, calcular valor da hora de trabalho, materiais, custos indiretos e margem de lucro.
- [ ] Avaliar estimativas a partir de fotografias e uso de IA como apoio à interpretação.
- [ ] Comparar o preço calculado com referências de mercado, sem substituir a remuneração calculada por uma média de anúncios.
- [ ] Oferecer conteúdo educativo sobre precificação e valorização do trabalho artesanal.
- [ ] Preparar a aplicação como PWA para uso em computadores, Android e iOS.

## Histórico das aulas e decisões

### Aula 1 — Preparação do ambiente (24/09/2026)

**Entregas:** análise inicial do problema social; verificação do WSL2, Node.js, npm, Git e fnm; atualização do Node.js; criação do diretório do projeto e inicialização do Git; registro da versão do Node.

**Competências:** levantamento de requisitos, planejamento, sistemas operacionais, Linux, gerenciamento de ferramentas e controle de versões.

**Evidências:** anotações iniciais e prints das versões, do sistema operacional, de `git init`, de `.node-version` e de `git status`.

### Aula 2 — Planejamento e documentação (25/09/2026)

**Entregas:** configuração da identidade local do Git e proteção do endereço de e-mail; README, primeiro commit e documentação de status, decisões e backlog.

**Decisões e motivos:**

- Desenvolver módulos separados para leitura de PDF, interpretação, contagem, estimativa de tempo e precificação, reduzindo o impacto de mudanças entre funcionalidades.
- Utilizar TypeScript para explicitar os formatos dos dados e detectar determinados erros antes da execução.
- Iniciar com React e Vite para desenvolver e testar uma aplicação web adaptada a celulares; manter a lógica reutilizável.
- Começar com PDFs selecionáveis para evitar a necessidade de serviços pagos; acrescentar OCR posteriormente.
- Manter cálculos determinísticos e verificáveis. IA poderá auxiliar na interpretação, mas não substituir a transparência do cálculo.
- Prever revisão e correção pela artesã, pois receitas apresentam variações de escrita e podem gerar resultados incertos.
- Processar os PDFs no próprio dispositivo e evitar armazenamento permanente no MVP, considerando conteúdo autoral e dados presentes nos arquivos.

**Competências:** documentação, requisitos, arquitetura, modularização, privacidade e controle de versões.

**Evidências:** arquivos de documentação, configuração local do Git e histórico do primeiro commit `4694dc5`.

### Aula 3 — Aplicação web inicial (25/09/2026)

**Entregas:** criação da aplicação React com TypeScript e Vite; instalação de dependências; primeira interface; execução do servidor no WSL2; validação com ESLint e geração da versão de produção.

**Competências:** desenvolvimento web, componentes de interface, responsividade, ferramentas de desenvolvimento e qualidade de código.

**Evidências:** primeira tela, resultados do ESLint e do build.

### Aula 4 — Modelagem e cálculo (30/09/2026)

**Entregas:** modelagem de receitas, partes e carreiras; regra inicial de cálculo; indicação de contagens não identificadas; testes unitários com Vitest.

**Decisão:** manter os tipos e as regras em `apps/web/src/domain/recipe`, sem dependência de React ou do leitor de PDF. Isso permite testar e reutilizar o cálculo isoladamente. Contagens ausentes devem ser sinalizadas, não consideradas silenciosamente como zero.

**Competências:** modelagem de dados, TypeScript, algoritmos, modularização, testes de software e controle de versões.

**Evidências:** código do domínio, testes e registros de execução da aula.

### Aula 5 — Interpretação de texto (01/10/2026)

**Entregas:** extração de totais declarados; interpretação de carreiras em formatos portugueses e ingleses; conversão de blocos de texto em listas de carreiras; aplicação de TDD. Ao final dessa etapa, o status registrava 21 testes automatizados.

**Decisão:** o interpretador recebe texto simples e não depende da tecnologia de leitura do PDF. Assim, poderá receber texto proveniente de PDF, OCR ou entrada manual. O formato inicial utiliza o número entre parênteses ao final da instrução; isso identifica um total declarado, mas não verifica se ele corresponde às operações da receita.

**Limitação identificada:** ignorar linhas não reconhecidas simplificou o primeiro parser, mas exige evolução para preservar pendências antes de apresentar resultados completos.

**Competências:** processamento de texto, expressões regulares, TypeScript, TDD, testes e separação de responsabilidades.

**Evidências:** implementação do interpretador, testes e resultados de execução.

### Aula 6 — Extração de texto de PDF (outubro/2026, até 14/10)

**Entregas:** leitura local com PDF.js, componente de seleção e exibição do texto, mensagens de erro e estados de processamento. Inclusão dos marcadores `V`, `C` e `Volta`, com ou sem espaço antes do número, e proteção contra a interpretação de intervalos como carreiras isoladas. A última execução de testes registrada durante a aula apresentou 27 testes aprovados.

**Validação com receitas reais:** o Labrador permitiu testar os novos marcadores; Lara não retornou texto; Ansiedade retornou texto de identificação do comprador, sem as instruções da receita. A mensagem foi ajustada para distinguir extração de texto de reconhecimento das carreiras. O comportamento dos cenários após o ajuste foi confirmado pela desenvolvedora.

**Decisão:** manter a extração em `infrastructure/pdf`, a interpretação em `domain/recipe` e a comunicação dos resultados na interface. Não inferir que a receita foi integralmente lida apenas porque algum texto foi extraído; ausência de carreiras reconhecidas também pode indicar uma notação ainda não suportada.

**Competências:** integração de bibliotecas, processamento assíncrono, leitura de arquivos, tratamento de erros, modularização, testes de regressão, usabilidade e privacidade.

**Evidências:** leitor de PDF, alterações e testes do parser, prints dos cenários e resultados de validação. Os PDFs e os dados pessoais dos compradores não precisam integrar o repositório.

**Documentação:** os quatro arquivos anteriores foram consolidados neste acompanhamento, removendo tarefas duplicadas e corrigindo a tabela do registro de atividades. O README permanece como apresentação e guia de execução. O relatório acadêmico com prints permanece separado.

### Aula 7 — Intervalos de carreiras (15/10/2026)

**Entregas:** criação de `parseRecipeRowRange` e integração ao
`parseRecipeText`. Intervalos são expandidos incluindo a primeira
e a última carreira, preservando a instrução e o total declarado.

**Formatos:** marcadores em português e inglês, numeração sem marcador
e diferentes tipos de traço entre os números.

**Decisões:** não corrigir automaticamente intervalos invertidos;
manter contagens ausentes como `null`; reutilizar a extração de totais
e o modelo de carreira existentes.

**Validação:** 48 testes automatizados aprovados, incluindo testes
da interpretação de intervalos e da integração com blocos de texto.

**Competências:** processamento de texto, expressões regulares,
estruturas de repetição, manipulação de listas, modularização,
TDD e testes de regressão.

**Próximo passo:** preservar trechos não reconhecidos e apresentar
pendências, evitando tratar uma leitura parcial como completa.

### Aula 8 — Conferência da leitura de receitas — 10/11/2026

Implementado:
- Análise do texto com preservação dos trechos não reconhecidos e de sua posição.
- Interface para conferir carreiras sem total e trechos não reconhecidos.
- Reaproveitamento da análise pelo interpretador de texto.
- Regra para não classificar listas numeradas sem total explícito como carreiras.
- Associação de um total isolado entre parênteses à carreira com marcador imediatamente anterior, quando ela está sem total.

Validação:
- 62 testes automatizados aprovados.
- ESLint executado sem erros.
- Compilação de produção concluída.
- Teste com receita real: 131 carreiras reconhecidas,
  3 carreiras sem total identificado e 402 trechos não reconhecidos.

Limitações:
- Instruções distribuídas em várias linhas ainda exigem revisão.
- Os trechos não reconhecidos incluem títulos, observações e instruções.
- Reconhecer carreiras não garante a leitura completa da receita.
- A revisão ainda é apenas visual, sem edição dos dados na interface.

Competências aplicadas:
- Processamento de texto, expressões regulares, modelagem em TypeScript,
  modularização, testes automatizados e desenvolvimento de interfaces.

Próximos passos:
- Tratar instruções de carreiras distribuídas em várias linhas.
- Melhorar a organização dos trechos apresentados para conferência.
- Avaliar a otimização do carregamento do JavaScript,
  considerando o aviso de tamanho emitido no build.

### Aula 9 — Continuações de carreiras em duas linhas — 11/11/2026

Implementado:
- Associação de uma repetição como "6 vezes (18)" à carreira
  imediatamente anterior, sem total, terminada em parêntese.
- Associação de uma lista simples com pb, aum e dim e total
  explícito à carreira anterior terminada em vírgula.
- Preservação dos trechos que não atendem às regras de associação.

Validação:
- 67 testes automatizados aprovados.
- ESLint executado sem erros.
- Compilação de produção concluída, com o aviso de tamanho
  do JavaScript já registrado anteriormente.
- Testes verificam a separação da próxima carreira, a interrupção
  por linha em branco e a preservação de observações.

Limitações:
- As novas regras cobrem formatos específicos em duas linhas.
- Instruções narrativas e continuações mais complexas ainda
  exigem revisão.
- O total é extraído da receita; as operações de crochê
  ainda não são calculadas a partir das instruções.

Competências aplicadas:
- Desenvolvimento orientado por testes, expressões regulares,
  processamento de texto e manutenção de regras de domínio.

### Aula 10 — Revisão manual dos totais — 21/12/2026

Implementado:
- Função de atualização do total por posição na lista, sem modificar
  os dados originais nem confundir carreiras com números repetidos.
- Validação de posições e totais: aceita inteiros seguros não negativos
  e null para total desconhecido.
- Separação entre análise original e carreiras em revisão no estado do React.
- Componente de edição com campo, botão de aplicação e mensagens de retorno.
- Atualização das pendências após cada correção.
- Limpeza da revisão ao selecionar outro arquivo.

Validação:
- 81 testes automatizados aprovados.
- ESLint sem erros e compilação de produção concluída.
- Conferência manual da edição, rejeição de valores inválidos
  e troca de PDF.

Limitações:
- As correções são perdidas ao recarregar a página ou trocar o arquivo.
- Ainda não é possível adicionar ou excluir carreiras pela interface.
- A edição dos totais não garante que a receita foi lida completamente.
- A tela ainda não apresenta a soma dos pontos revisados.

Melhorias previstas:
- Permitir acessar a edição diretamente pela lista de pendências.
- Integrar os dados revisados ao cálculo, sinalizando resultados parciais.
- Melhorar a navegação em receitas com muitas carreiras.

Competências aplicadas:
- TypeScript, imutabilidade, testes automatizados, validação de entradas,
  gerenciamento de estado em React, componentização e acessibilidade.

## Como manter este documento

Ao terminar uma aula, atualizar o estado atual e as limitações, ajustar as tarefas pendentes e acrescentar um registro breve com entregas, decisões relevantes, competências e evidências. Não repetir o mesmo andamento em outros arquivos.

Atualizar o README somente quando a apresentação do projeto ou as instruções de instalação, execução e testes mudarem. Usar este histórico como base para o relatório acadêmico, sem registro de duração neste documento.
