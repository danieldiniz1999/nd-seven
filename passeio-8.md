# Passeio 8 — ND-Seven CRM (05/12/2026 00:05-00:21)

Site publicado conferido antes: `data-commit-sha="58192f3"` (correções do passeio 7 no ar).
Login: `danieldiniz` / senha atual. 3 logins, sem erro.

## Resultado: LIMPO. Nenhum erro de funcionamento em nenhuma tela.

## Correções do passeio 7 conferidas — PASSARAM

1. **ID do assinante — PASSOU.** Todos os IDs diferentes: Demo v1 nxs-dv11h6vk54, Demo v2 nxs-dv21h6vk55, Passeio 2 nxs-ta1li9d5v, Passeio 6 nxs-ta1li9d5z, Passeio 7 nxs-ta1li9d60. Novo assinante "TESTE Assinante Passeio 8" com ID novo nxs-ta1li9d61. Receita recorrente R$ 769,40, 6 empresas ativas.
2. **Checkout Trimestral — PASSOU.** Abrir por "ASSINAR TRIMESTRAL" abre em Trimestral (R$ 359,70 por ciclo). Recarregar a página (F5) mantém o checkout em Trimestral. Navegar para a raiz volta ao checkout em Trimestral. "COMEÇAR MENSAL" abre em Mensal, comportamento certo dele. Troca de periodicidade dentro do checkout funciona. Cadastro vazio bloqueia com "Por favor, informe seu nome completo.", sem confirmar pagamento.

## Telas

Todas PASSARAM: Login, Painel (R$ 28.520, 10 negócios, 133 contatos), Contatos, Funil (Kanban, Grade e Lista), Financeiro (CSV baixado), Agenda (11 compromissos), Equipe (7 acessos), Configurações, WhatsApp (tela renderiza, sem QR), Mensagens (rascunho de envio em massa), Assinatura, Painel Admin, busca global, recuperação de senha, sair e entrar de novo. Isolamento por empresa confirmado: os itens TESTE da Demo v1 não aparecem dentro da empresa TESTE Assinante Passeio 8, que tem os dados de demonstração dela.

**WhatsApp:** tela inicial de conexão, sem QR e sem mensagem de "não configurado". Os Secrets da Evolution foram criados na Lovable, mas ainda não foram publicados, então o site testado ainda usava a configuração antiga. O QR só aparece depois do Publish.

**Layout em celular:** PENDENTE (navegador não estreita a janela). Fica para o celular do Daniel.

## Observações (não são erros)

- Digitação direta nos seletores nativos de data e hora não preencheu os campos neste navegador automatizado; a hora ficou 10:13 em vez de 10:00. Para um usuário clicando no seletor, é o comportamento normal do navegador.
- Um clique na aba Automação falhou uma vez por erro transitório do navegador e funcionou na segunda tentativa.

## Itens TESTE criados (só no navegador do passeio, localStorage)

- Assinante, contato, negócio (R$ 8.000), compromisso (11/12/2026, 10:13), colaborador "TESTE Passeio 8" e rascunho de envio em massa.

## Encerramento do ciclo

Por ordem do Daniel (2026-12-05 ~00h08), o ciclo de passeios para aqui. Passeio 8 limpo, sem correção pendente de código. Fica pendente só dele: Publish (para os Secrets da Evolution valerem e o QR aparecer) e o teste do layout no celular.
