# Plano de evolução — FitManager

Este documento separa o que existe no repositório do que precisa ser construído para chegar à demonstração comercial pretendida.

## Etapa 1 — Estabilização (prioridade imediata)

- Confirmar a conexão PHP/MySQL no ambiente local.
- Testar GET, POST, PUT e DELETE de alunos.
- Corrigir erros encontrados e registrar os resultados.
- Garantir que credenciais locais não sejam publicadas.

## Etapa 2 — Base segura da API

- Definir autenticação e recuperação de acesso.
- Criar perfis e permissões (administrador, equipe, treinador e aluno).
- Padronizar respostas JSON, validação e tratamento de erros.
- Definir configuração por ambiente e HTTPS para publicação.

## Etapa 3 — Gestão administrativa

- CRUD de planos.
- Matrículas e vínculo entre aluno e plano.
- Cobranças, pagamentos e histórico financeiro.
- Treinos, exercícios e atribuição aos alunos.
- Indicadores reais no painel e relatórios.

## Etapa 4 — Mercado Pago

- Criar conta de vendedor e credenciais de teste no painel do Mercado Pago.
- Implementar criação de preferência/cobrança exclusivamente no servidor.
- Registrar identificadores externos e estado da transação no banco.
- Receber notificações/webhooks, validar sua autenticidade e consultar o pagamento no provedor antes de atualizar o estado local.
- Testar pagamentos aprovados, pendentes, recusados, duplicidade e reenvio de notificações.
- Não armazenar dados completos de cartão no FitManager.

A integração deve começar em ambiente de teste. Não considerar pagamentos reais prontos sem credenciais de produção, HTTPS, webhook validado e testes completos.

## Etapa 5 — Aplicativo móvel

- Criar o projeto Expo/React Native.
- Configurar URL da API por ambiente.
- Implementar login, perfil, plano, pagamentos e treinos.
- Aplicar controle de sessão e permissões.
- Validar que web e aplicativo consultam os mesmos registros da API.

## Etapa 6 — Qualidade e apresentação

- Testes funcionais e de integração.
- Correção de problemas e revisão de segurança.
- Dados demonstrativos sem informações pessoais reais.
- Manual de instalação, documentação técnica e roteiro de demonstração.
- Registrar no TCC somente recursos efetivamente implementados e testados.

## Critério de conclusão

Cada módulo só deve ser marcado como concluído depois de funcionar no ambiente integrado, ter seus fluxos principais testados e possuir instruções de uso. O repositório atual ainda está no estágio inicial: CRUD de alunos e estrutura preliminar do banco.
