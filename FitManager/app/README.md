# Aplicativo móvel FitManager

## Tecnologia escolhida

O aplicativo será desenvolvido com **Expo e React Native** e consumirá a mesma API PHP utilizada pelo painel web. Assim, os dados de alunos, matrículas, pagamentos e treinos poderão ser compartilhados entre as plataformas.

## Situação atual

Esta pasta ainda não contém um projeto Expo executável. Este README registra a decisão tecnológica e o planejamento; não significa que o aplicativo já esteja implementado.

## Escopo planejado

- Autenticação e recuperação de acesso.
- Perfil e dados do aluno.
- Plano contratado e situação da matrícula.
- Mensalidades, histórico e comprovantes.
- Treinos, exercícios e acompanhamento de evolução.
- Notificações e informações da academia.

## Integração

O aplicativo não deverá conectar diretamente ao MySQL. A comunicação será feita por endpoints HTTPS da API PHP, com autenticação e autorização no servidor.

## Próximas etapas

1. Estabilizar a API e definir autenticação.
2. Criar o projeto Expo e configurar os ambientes.
3. Implementar login e perfil.
4. Integrar planos, pagamentos e treinos.
5. Testar o fluxo completo com a API compartilhada.
