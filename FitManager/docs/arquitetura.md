# Arquitetura do FitManager — versão demonstrativa

## Escopo desta versão

A entrega de apresentação utiliza uma arquitetura simples, executada no navegador:

`Navegador → HTML5 + CSS3 + JavaScript → localStorage`

- **HTML5:** estrutura das páginas e formulários.
- **CSS3:** identidade visual, componentes e adaptação a telas menores.
- **JavaScript:** navegação, validação básica, renderização das listas e operações de cadastro.
- **localStorage:** persistência local dos cadastros de alunos e das alterações de mensalidades no navegador.

## Módulos demonstrados

- Visão geral: indicadores e resumo da unidade.
- Alunos: cadastro, pesquisa, edição, exclusão e classificação como ativo ou inativo.
- Planos: apresentação de três opções e valores ilustrativos.
- Mensalidades: registro de novos lançamentos, histórico demonstrativo, alteração de situação e forma de pagamento, além de resumo de valores recebidos e pendentes.
- Treinos: exemplos de fichas e exercícios.

## Dados e limitações

Os alunos cadastrados ficam armazenados no navegador utilizado. Esses dados não são enviados a um servidor e não são compartilhados com outros computadores ou navegadores.

Planos, mensalidades e treinos são exemplos fictícios definidos no JavaScript. Não existe integração com MySQL, API externa, autenticação ou gateway de pagamento nesta versão.

## Tecnologias das etapas anteriores

O repositório também preserva os materiais desenvolvidos anteriormente com PHP, PDO e MySQL, incluindo o endpoint inicial de alunos e o script SQL. Esses componentes não são utilizados pela demonstração web atual, que foi simplificada para reduzir dependências e permitir uma apresentação local previsível.

## Possibilidades de evolução

Uma versão futura poderá integrar uma API PHP, banco MySQL, autenticação, controle de acesso, módulos financeiros persistentes e serviços de pagamento. Esses itens não são apresentados como implementados nesta entrega.