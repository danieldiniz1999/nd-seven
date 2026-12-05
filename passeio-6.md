# Passeio 6 — ND-Seven CRM (04/12/2026 ~23:18-23:31)

Site publicado conferido antes: `data-commit-sha="3f5ffda"` (correções do passeio 5 no ar).
Login: `danieldiniz` / senha atual. 2 logins, sem erro.

## Correções do passeio 5 conferidas — PASSARAM

1. **Funil — PASSOU.** Seta moveu "TESTE Negócio Passeio 5" de Novo lead para Contato inicial, com o aviso certo, e o detalhe NÃO abriu junto. Clicar no card abriu o detalhe com o estágio Contato inicial.
2. **Painel — PASSOU.** "Novo contato" abriu Contatos já com o formulário aberto.

## Telas

Todas PASSARAM: Login, Painel (Vendas R$ 28.520, 8 negócios, 131 contatos), Contatos (busca e detalhe), Funil (Kanban e Lista, 9 negócios), Financeiro (R$ 28.520, CSV baixado), Agenda (8 compromissos), Equipe (5 acessos após o TESTE), Configurações (salvou com sucesso), WhatsApp (tela renderiza, sem QR), Mensagens (2 rascunhos salvos, sem enviar), Assinatura, Checkout até a tela de pagamento sem confirmar nada, Painel Admin (receita R$ 509,60, 4 empresas ativas). Busca global, tema escuro/claro e sair/entrar de novo passaram.

Layout em celular: PENDENTE (navegador não estreita a janela). Fica para o celular do Daniel.

## Observações (nenhum bloqueador)

1. **Painel Admin, ID repetido:** "TESTE Assinante Passeio 6" e "TESTE Assinante Passeio 2" mostravam o mesmo ID "nxs-ta74f". O ID era só as iniciais do nome + sufixo fixo, sem unicidade.
2. **Checkout:** ao navegar para a raiz durante o checkout, a tela se manteve mas a periodicidade Trimestral voltou para Mensal. A escolha ficava só dentro do checkout, sem ir para o app.
3. **Agenda:** clicar no dia 10 no seletor nativo de data não preencheu o campo nesta automação; por teclado funcionou e o compromisso foi criado. Sem mudança: o campo funciona, o seletor nativo no navegador sem cabeça é instável.
4. **Painel:** botões do rodapé abaixo da dobra e a área não respondeu à rolagem nesta sessão; os destinos foram testados por outras vias. Sem mudança: artefato da automação.

## Itens TESTE criados (só no navegador do passeio, localStorage)

- Contato, negócio e compromisso "TESTE Passeio 6", colaborador "TESTE Colaborador Passeio 6", assinante "TESTE Assinante Passeio 6" e 2 campanhas em rascunho.

## Correções aplicadas (após o passeio 6)

1. **ID do assinante:** agora é iniciais + resumo do nome, único por empresa. Duas empresas com as mesmas iniciais não repetem mais o ID.
2. **Checkout:** a periodicidade escolhida agora vai para o app e é guardada, não volta para Mensal ao sair e voltar.

Verificado: tsc limpo, eslint 0 erros (1 aviso antigo, fora do escopo), build verde.
Sem migration. Pendente: Publish do Daniel na Lovable, depois passeio 7. WhatsApp continua sem QR porque o servidor da Evolution não responde, depende dele conferir os Secrets. Celular continua pendente para ele.
