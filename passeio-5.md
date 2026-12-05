# Passeio 5 — ND-Seven CRM (04/12/2026 ~22:52-23:05)

Site publicado conferido antes: `data-commit-sha="904c13e"` (correções do passeio 4 no ar).
Login: `danieldiniz` / senha atual. 2 logins, sem erro.

## Correções do passeio 4 conferidas — PASSARAM

1. **/#planos com sessão ativa — PASSOU.** Na mesma aba, sem recarregar, mostra a oferta (4 planos). Depois de recarregar em /#planos, também mostra a oferta.
2. **Data e hora do compromisso — PASSOU.** Clicar em qualquer lugar dos campos abre os seletores. Compromisso "TESTE Compromisso Passeio 5" criado para 10/12/2026 às 10:00, aparece em "Próximos compromissos" (8 no total).

## Telas

Todas PASSARAM, menos o WhatsApp (abaixo): Login, Dashboard, Contatos (129 para 130 após o TESTE), Funil (com ressalva), Financeiro (exportação CSV baixada, 322 bytes), Agenda, Equipe, Configurações, Mensagens, Assinatura, Painel Admin, Checkout até a tela de pagamento sem confirmar nada, sair e entrar de novo, busca global e tema escuro/claro.

Layout em celular: PENDENTE (navegador não estreita a janela). Fica para o celular do Daniel.

## Erros encontrados

1. **WhatsApp — FALHOU, sem QR.** Mensagem na tela: "WhatsApp não configurado. O servidor da Evolution não respondeu (api.nissidigital.com.br, instância ndseven), por isso nenhum QR Code foi gerado." Não é erro de código: a tela mostra o motivo certo e o que falta conferir. Depende do Daniel conferir EVOLUTION_API_URL, EVOLUTION_API_KEY e EVOLUTION_INSTANCE_NAME nos Secrets da Lovable. Pendente dele desde o passeio 1.
2. **Funil, ressalva menor:** clicar na seta de mover o negócio abria o detalhe com o estágio antigo (o quadro e o aviso mostravam o certo, e reabrir o detalhe mostrava o certo). Causa: o clique na seta subia para o clique do card, que abria o detalhe com o negócio de antes da mudança.
3. **Painel, observação menor:** o botão "Novo contato" do Dashboard só navegava para Contatos, em vez de abrir o formulário.

## Itens TESTE criados (só no navegador do passeio, localStorage)

- Compromisso "TESTE Compromisso Passeio 5" (10/12/2026, 10:00).
- Contato "TESTE Contato Passeio 5" (teste.passeio5@teste.com, (85) 99000-0005).
- Negócio "TESTE Negócio Passeio 5" (valor editado de R$ 5.000 para R$ 5.500 no teste).

## Correções aplicadas (após o passeio 5)

1. **Funil:** o clique nas setas de mover não abre mais o detalhe (só move). Clicar no card continua abrindo o detalhe com o estágio certo.
2. **Painel:** o botão "Novo contato" do Dashboard agora abre a tela de Contatos já com o formulário aberto.

Verificado: tsc limpo, eslint 0 erros (1 aviso antigo, fora do escopo), build verde.
Sem migration. Pendente: Publish do Daniel na Lovable, depois passeio 6. WhatsApp depende dele conferir os Secrets. Celular continua pendente para ele.
