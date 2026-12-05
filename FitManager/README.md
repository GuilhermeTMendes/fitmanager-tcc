# FitManager — Sistema de Gerenciamento de Academias

O **FitManager** é o projeto de TCC do curso Técnico em Desenvolvimento de Sistemas da Proz Educação. A proposta é oferecer uma plataforma de gestão para academias, com painel administrativo web e aplicativo móvel para alunos.

## Objetivo

Centralizar informações da academia, reduzindo controles manuais e facilitando o acompanhamento de alunos, planos, matrículas, pagamentos e treinos.

## Tecnologias

| Tecnologia | Aplicação |
|---|---|
| HTML5, CSS3 e JavaScript | Painel web |
| PHP e PDO | API e regras de negócio |
| MySQL | Banco de dados relacional |
| Expo e React Native | Aplicativo móvel planejado |
| Mercado Pago | Provedor de pagamento escolhido para integração futura |
| Git e GitHub | Versionamento |

## Estado atual do repositório

**Implementado no código:**
- Interface inicial do painel administrativo.
- Endpoint PHP de alunos com operações GET, POST, PUT e DELETE.
- Validação básica no servidor e consultas preparadas com PDO.
- Script SQL inicial com sete tabelas: alunos, planos, matrículas, pagamentos, treinos, exercícios e treino_exercicios.

**Ainda não implementado ou não integrado:**
- CRUD de planos, matrículas, pagamentos e treinos.
- Autenticação, recuperação de senha e perfis de acesso.
- Integração de pagamentos com Mercado Pago.
- Aplicativo Expo/React Native executável.
- Publicação em servidor com HTTPS, monitoramento e backups.

Os preços exibidos na tela de planos são exemplos ilustrativos, não ofertas comerciais configuradas.

## Estrutura

- `frontend/`: interface web.
- `backend/`: API PHP e modelo de configuração local.
- `database/`: script SQL.
- `app/`: planejamento do aplicativo móvel.
- `docs/`: arquitetura, requisitos e DER.
- `prototipos/`: telas conceituais.

## Como executar localmente

### Requisitos

- XAMPP com Apache, PHP e MySQL.
- Navegador web.

### Instalação

1. Baixe ou clone o repositório.
2. Coloque a pasta `FitManager` em `C:\\xampp\\htdocs\\fitmanager\\`.
3. Inicie Apache e MySQL no XAMPP.
4. Abra o phpMyAdmin em `http://localhost/phpmyadmin/`.
5. Importe `database/fitmanager.sql`.
6. Na pasta `backend/`, copie `conexao.example.php` para `conexao.php`.
7. Ajuste usuário e senha do MySQL no arquivo local `conexao.php`.
8. Abra `http://localhost/fitmanager/FitManager/frontend/`.

O arquivo `backend/conexao.php` contém credenciais locais e não deve ser enviado ao GitHub. O `.gitignore` da pasta `FitManager` já prevê essa exclusão.

## Diagnóstico rápido da API

Acesse `http://localhost/fitmanager/FitManager/backend/alunos.php`. A resposta esperada é um JSON (por exemplo, `[]` quando não há alunos). Se a resposta não for JSON, verifique a conexão local e o log de erros do Apache/PHP. Consulte também `frontend/README.md`.

## Documentação

- `docs/requisitos.md`: requisitos do sistema.
- `docs/arquitetura.md`: arquitetura atual e arquitetura planejada.
- `docs/banco-der.md`: modelo de dados.
- `app/README.md`: escopo planejado do aplicativo.

## Próxima evolução

A prioridade é estabilizar e testar o CRUD de alunos no ambiente local. Depois, a implementação deve avançar para autenticação e API, planos e matrículas, pagamentos com Mercado Pago, treinos, aplicativo móvel, testes integrados e documentação final.

## Desenvolvedor

Guilherme Tolentino Mendes  
Técnico em Desenvolvimento de Sistemas — Proz Educação  
Turma 251BTTDS · Professor Luciano Rocha
