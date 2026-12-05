# Front-end web — FitManager

Interface administrativa desenvolvida com HTML5, CSS3 e JavaScript puro.

## O que está implementado

- Navegação entre Visão geral, Alunos, Planos, Mensalidades e Treinos.
- Cadastro, listagem, edição e exclusão de alunos por meio da API PHP.
- Exibição de mensagens de erro quando a API retorna uma resposta inválida ou um erro HTTP.

## O que ainda é apenas visual

- Os valores dos planos são ilustrativos; não existe CRUD de planos nesta versão.
- Mensalidades e treinos ainda não estão conectados ao back-end.
- A tela não possui autenticação. O texto de área administrativa não representa uma sessão protegida.

## Como executar

1. Inicie Apache e MySQL pelo XAMPP.
2. Coloque a pasta `FitManager` dentro de `C:\\xampp\\htdocs\\fitmanager\\`.
3. Configure o banco e o arquivo local `backend/conexao.php`, conforme `backend/README.md`.
4. Acesse `http://localhost/fitmanager/FitManager/frontend/`.

## Diagnóstico do cadastro de alunos

Antes de testar o formulário, abra diretamente:

`http://localhost/fitmanager/FitManager/backend/alunos.php`

A API deve responder com JSON: `[]` quando ainda não houver alunos, ou uma lista de registros.

- **404:** confira se a pasta está no caminho indicado.
- **Erro de conexão:** confira se MySQL está ativo, se o banco `fitmanager` foi importado e se `backend/conexao.php` existe localmente.
- **Resposta HTML ou página em branco:** confira o log de erros do Apache/PHP no XAMPP.
- **JSON funcionando, mas formulário falhando:** abra as ferramentas do navegador (F12), consulte a aba Console e a aba Network e verifique a requisição `alunos.php`.

Nunca publique `backend/conexao.php` nem credenciais reais no GitHub.
