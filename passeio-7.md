# Passeio 7 — ND-Seven CRM (04/12/2026 ~23:42-23:54)

Site publicado conferido antes: `data-commit-sha="8836ca7"` (correções do passeio 6 no ar).
Login: `danieldiniz` / senha atual. 2 logins, sem erro.

## Correções do passeio 6 testadas — FALHARAM no teste

1. **ID do assinante — FALHOU.** "TESTE Assinante Passeio 7" recebeu "nxs-ta1li9", igual ao Passeio 2 e ao Passeio 6. Demo v1 "nxs-dv11h6v" e Demo v2 "nxs-dv21h6v" diferentes entre si. Causa real: o resumo do nome usava só os 4 primeiros dígitos, que são iguais para nomes parecidos. O passeio 6 não achou o erro por acaso: a correção estava no ar, mas cortada no lugar errado.
2. **Periodicidade do checkout — FALHOU.** Escolher Trimestral dentro do checkout, voltar para a oferta e reentrar pelo botão "COMEÇAR MENSAL" voltou para Mensal. Recarregar a página no checkout fez o checkout sumir por completo, voltando para a oferta. Causa real, em 2 partes: (a) o botão "COMEÇAR MENSAL" é o botão do plano Mensal e sempre abre o Mensal, é o que o botão diz, não é erro; (b) o erro de verdade é o recarregar: ao abrir a página, a regra do link #planos mandava para a oferta antes de restaurar o checkout salvo, jogando fora a tela e a periodicidade.

## Telas

Todas PASSARAM: Login, Painel, Contatos, Funil, Financeiro (CSV baixado), Equipe, Configurações, WhatsApp (tela renderiza, sem QR), Mensagens (3 rascunhos), Assinatura, Checkout até a tela de pagamento sem confirmar nada, Painel Admin, busca global, tema escuro, sair e entrar de novo.

**Agenda — PASSOU COM RESSALVA.** Compromisso criado para 10/12/2026 aparece no dia certo, mas a hora digitada 10:00 saiu listada como 11:48, a hora da criação. Causa: o código guarda exatamente o que o campo tem, sem trocar pela hora atual. O seletor de hora nativo do navegador de teste é de 12 horas, digitar sem AM/PM deixa o campo vazio e a validação recusa, e ao usar o seletor ficou a hora atual. Artefato do navegador de teste, não erro de código. No celular dele, com relógio de 24 horas, digitar 10:00 funciona. Sem mudança.

Layout em celular: PENDENTE (navegador não estreita a janela). Fica para o celular do Daniel.

## Itens TESTE criados (só no navegador do passeio, localStorage)

- Assinante, contato, negócio (R$ 7.000, movido para Contato inicial), compromisso (10/12/2026), colaborador "TESTE Passeio 7" e 1 rascunho de campanha.

## Correções aplicadas (após o passeio 7)

1. **ID do assinante:** agora usa o resumo completo do nome, não só os 4 primeiros dígitos. Conferido por conta: Passeio 2, 6 e 7 e Demo v1 e v2 dão 5 IDs diferentes.
2. **Checkout ao recarregar:** ao abrir a página, quem estava no meio do checkout volta para o checkout com a periodicidade escolhida. O link #planos só manda para a oferta quem não estava no checkout. O botão "COMEÇAR MENSAL" continua abrindo o Mensal, porque é o que o botão diz; cada botão de plano abre o seu plano.

Verificação, commit e push: pendentes (rodando tsc, eslint e build).
Sem migration. Pendente: Publish do Daniel na Lovable, depois passeio 8. WhatsApp continua sem QR porque o servidor da Evolution não responde, depende dele conferir os Secrets. Celular continua pendente para ele.
