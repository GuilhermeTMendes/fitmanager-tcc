# Back-end — FitManager

O back-end atual utiliza PHP e PDO. O endpoint `alunos.php` disponibiliza as operações GET, POST, PUT e DELETE para o cadastro de alunos.

## Configuração local

1. Inicie Apache e MySQL no XAMPP.
2. Importe `database/fitmanager.sql` pelo phpMyAdmin.
3. Copie `conexao.example.php` para um arquivo chamado `conexao.php` nesta mesma pasta.
4. No arquivo local `conexao.php`, configure o usuário e a senha do MySQL do seu computador.
5. Não envie `conexao.php` ao GitHub. O `.gitignore` em `FitManager/.gitignore` já contém a regra para ignorá-lo.

No XAMPP padrão, o usuário costuma ser `root` e a senha pode estar vazia, mas confirme a configuração do seu ambiente.

## Testar a API

Com Apache e MySQL ativos, acesse:

`http://localhost/fitmanager/FitManager/backend/alunos.php`

A resposta deve ser JSON. Uma lista vazia é representada por `[]`. Se ocorrer erro de conexão, confira o banco `fitmanager`, o arquivo local `conexao.php` e os logs do Apache/PHP.

## Endpoints atuais

| Método | Endpoint | Ação |
|---|---|---|
| GET | `alunos.php` | Lista alunos |
| POST | `alunos.php` | Cadastra aluno |
| PUT | `alunos.php` | Atualiza aluno |
| DELETE | `alunos.php` | Exclui aluno |

Os demais módulos e a autenticação ainda precisam ser implementados. Não há integração de pagamentos ativa nesta versão.
