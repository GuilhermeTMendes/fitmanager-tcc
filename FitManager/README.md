# FitManager — Sistema de Gerenciamento de Academias

O **FitManager** é um projeto acadêmico de conclusão do curso Técnico em Desenvolvimento de Sistemas da Proz Educação. Esta versão foi preparada como **demonstração web**, com foco na apresentação do painel administrativo.

## Objetivo
Demonstrar como uma academia pode organizar alunos, planos, mensalidades e fichas de treino em uma interface única.

## Funcionalidades demonstrativas
- Painel inicial com indicadores e resumo de atividades.
- Cadastro, consulta, pesquisa, edição e exclusão de alunos.
- Apresentação de três planos com valores ilustrativos.
- Cadastro de alunos com situação ativa ou inativa, além de pesquisa, edição e exclusão.\n- Gestão demonstrativa de mensalidades: registrar novos lançamentos, alterar situação (paga, pendente ou atrasada) e forma de pagamento (PIX, dinheiro, cartão ou transferência).\n- Resumo financeiro com valores recebidos e pendentes.
- Visualização de exemplos de fichas de treino.
- Persistência dos cadastros de alunos no navegador por meio de `localStorage`.

## Tecnologias desta demonstração
HTML5, CSS3 e JavaScript. Não é necessário banco de dados, PHP ou API externa para executar a demonstração.

## Como executar
1. Baixe ou clone este repositório.
2. Abra `FitManager/frontend/index.html` no navegador. Para uma execução local mais próxima de um ambiente web, também é possível usar a extensão Live Server do VS Code.
3. Cadastre, edite e exclua alunos na seção **Alunos**. Os dados ficam salvos no navegador utilizado.

## Importante sobre os dados
Esta versão utiliza dados fictícios para planos, mensalidades e treinos. Os cadastros de alunos e as alterações de mensalidades ficam salvos localmente no navegador. As mensalidades e valores são fictícios. Não existe integração com banco de dados, autenticação, processamento de pagamentos ou API externa nesta versão. Portanto, trata-se de um protótipo funcional para fins acadêmicos, não de um sistema pronto para uso comercial.

Para reiniciar os alunos de demonstração, limpe os dados locais do site no navegador ou remova a chave `fitmanager_demo_students_v1` do armazenamento local.

## Estrutura
- `frontend/index.html`: estrutura das telas.
- `frontend/css/style.css`: identidade visual e responsividade.
- `frontend/js/script.js`: navegação, dados demonstrativos e operações locais.
- `backend/` e `database/`: materiais das etapas anteriores do projeto, não utilizados por esta versão demonstrativa.

## Projeto acadêmico
Proz Educação · Técnico em Desenvolvimento de Sistemas  
Turma 251BTTDS · Professor Luciano Rocha  
Desenvolvedor: Guilherme Tolentino Mendes
## Acesso demonstrativo

A versão web inclui uma tela de login demonstrativa antes do painel administrativo.

- **E-mail:** `admin@fitmanager.com`
- **Senha:** `fitmanager123`

O acesso é validado no próprio navegador e serve somente para apresentação acadêmica. Não é autenticação segura para uso real ou comercial; não utilize dados ou senhas pessoais.


## Gerenciamento de administradores
Depois de entrar no painel, abra **Administradores** no menu lateral para criar novas contas (nome, e-mail e senha) ou excluir contas existentes. A conta conectada e a última conta restante não podem ser excluídas. Os acessos são armazenados no navegador, apenas para demonstração.

Conta inicial: `admin@fitmanager.com` · Senha: `fitmanager123`.

**Limitação:** as senhas ficam armazenadas no `localStorage` desta versão demonstrativa. Não utilize este mecanismo em um sistema real ou com dados pessoais.
