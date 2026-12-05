# Arquitetura do FitManager

## Arquitetura atual

A versão disponível no repositório possui três camadas:

1. **Front-end web:** interface administrativa em HTML, CSS e JavaScript.
2. **Back-end:** endpoint PHP para operações de cadastro, consulta, edição e exclusão de alunos.
3. **Banco de dados:** MySQL, com tabelas para alunos, planos, matrículas, pagamentos e treinos.

Fluxo atual implementado para alunos:

`Navegador → frontend/js/script.js → backend/alunos.php → MySQL`

O endpoint utiliza PDO e consultas preparadas. O arquivo de conexão com credenciais é local e não deve ser versionado.

## Arquitetura planejada para o produto completo

A evolução do FitManager prevê dois clientes conectados a uma API central:

`Painel web (HTML/CSS/JS) ─┐`

`Aplicativo (Expo/React Native) ─┼→ API PHP → MySQL`

`Mercado Pago → notificações/webhooks → API PHP`

- **Painel web:** gestão de alunos, planos, matrículas, pagamentos, treinos, equipe e relatórios.
- **Aplicativo móvel:** acesso do aluno ao perfil, matrícula, pagamentos e treinos.
- **API PHP:** autenticação, autorização, validação das regras de negócio e integração com serviços externos.
- **MySQL:** armazenamento compartilhado dos dados.
- **Mercado Pago:** processamento de pagamentos por meio de integração no servidor; notificações devem atualizar o status de forma validada.

## Segurança prevista

- Senhas armazenadas com hash seguro.
- Controle de acesso por perfil.
- Validação no servidor e consultas preparadas.
- HTTPS em ambiente publicado.
- Segredos e tokens fora do repositório.
- Validação de assinatura/autenticidade das notificações de pagamento.
- Registro de eventos importantes e política de backup.

## Estado de implementação

A API de alunos e a estrutura inicial do banco estão no repositório. O aplicativo Expo, a autenticação, os demais módulos administrativos e a integração com Mercado Pago ainda precisam ser desenvolvidos e testados. Esta seção descreve a arquitetura-alvo, não funcionalidades já entregues.
