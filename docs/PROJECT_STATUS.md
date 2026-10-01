# Status do projeto

## Projeto

Linha Delas, uma iniciativa da Miigu by Mia para apoiar a precificação e a valorização do trabalho de mulheres artesãs.

## Objetivo do MVP atual

Desenvolver um módulo capaz de receber uma receita de amigurumi em PDF, extrair seu texto e calcular a quantidade estimada de pontos da peça.

## Etapa atual

Foi implementado o primeiro interpretador de texto de receitas. O sistema
reconhece diferentes marcadores de carreira em português e inglês, extrai a
contagem declarada entre parênteses e converte blocos de texto em listas
estruturadas de carreiras. A implementação possui 21 testes automatizados.

## Concluído

- ambiente Linux configurado com WSL2;
- Node.js 24 instalado e gerenciado pelo fnm;
- Git configurado;
- VS Code conectado ao WSL;
- repositório Git inicializado;
- versão do Node registrada;
- arquivo `.gitignore` criado;
- documentação inicial criada;
- primeiro commit realizado.
- aplicação web criada com React, TypeScript e Vite;
- dependências instaladas com npm;
- primeira interface do Linha Delas implementada;
- servidor de desenvolvimento executado no WSL2;
- código validado com ESLint;
- versão de produção gerada com sucesso.

## Próximos passos

- registrar as decisões técnicas do projeto;
- organizar o backlog inicial;
- criar a aplicação com TypeScript;
- configurar testes automatizados;
- modelar os dados de uma receita;
- implementar o primeiro contador de pontos.

## Decisões importantes

- o desenvolvimento será modular;
- os cálculos serão separados da interface;
- o primeiro MVP aceitará PDFs com texto selecionável;
- a artesã poderá revisar informações que não forem reconhecidas;
- as receitas deverão ser processadas com privacidade;
- os resultados deverão ser explicados em linguagem simples.

## Última atualização

25 de setembro de 2026.