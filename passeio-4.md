# Passeio 4 — ND-Seven CRM (04/12/2026 ~22:33-22:43)

Site publicado conferido antes: `data-commit-sha="c9ffd6a"` (correções do passeio 3 no ar).
Login: `danieldiniz` / senha atual. 2 logins, sem erro.

## Correções do passeio 3 conferidas

1. **Oferta / planos com sessão ativa — PARCIAL, 1a FALHOU, 1b e 1c PASSARAM.**
   - 1a FALHOU: abrir https://nd7.nissidigital.com.br/#planos com a sessão ativa NÃO mostra a oferta, mostra o painel. Testado duas vezes: como Super Admin continuou na Central, dentro da Demo v2 continuou no Dashboard. A URL fica em #planos, o conteúdo é o painel.
   - 1b PASSOU: botão "Ver planos e preços" sempre visível em Minha Assinatura e leva à oferta.
   - 1c PASSOU: "Voltar para a oferta" no checkout volta para a oferta sem deslogar.
2. **Busca global — PASSOU tudo.** "Mariana" abre o detalhe de Mariana Alves (Lead, mariana.alves@empresa.com, (85) 99000-1000, Almeida & Costa). Clicar numa linha de Contatos abre o detalhe (Carlos Alves, Ótica Visão). "Lumen" abre o negócio "Diagnóstico de operação" no formulário de edição (Lumen Partners, R$ 11.230, Diagnóstico).
3. **Checkout Cartão para PIX — PASSOU.** Erro do cartão aparece ao continuar com cartão vazio e some ao trocar para PIX.
4. **Campos do cartão vazios — PASSOU.** 4 campos vazios ao abrir o checkout, prévia com placeholders.

## Telas

Todas PASSARAM: Dashboard (R$ 22.240, 6 negócios, 102 contatos após o TESTE), Contatos (101, filtros e busca), Funil (6 estágios, 7 negócios, visão em Lista), Financeiro (R$ 22.240, R$ 7.640 confirmada, R$ 14.600 a receber, Exportar abre PDF/CSV), Agenda (6 compromissos), Equipe (3 acessos), Configurações (Empresa e Processos), WhatsApp (só visual), Mensagens (só visual), Assinatura (Mensal, renovação 3 Jan 2027), Painel Admin (filtros, "Pendente" vazio coerente). Checkout até a tela de pagamento sem confirmar nada.

Layout em celular: PENDENTE (navegador não estreita a janela). Fica para o celular do Daniel.

## Itens TESTE criados (só no navegador do passeio, localStorage)

- Contato "TESTE Contato Passeio 4" (teste.passeio4@empresa.com, (85) 99000-4444).
- Compromisso "TESTE Compromisso Passeio 4" (10/12/2026, 10:00).
- Dados TESTE digitados no checkout ficaram só no formulário, não foram enviados.

## Observações menores

- No formulário "Novo compromisso", o botão do seletor de data foi recusado por estar coberto por outro elemento, mas digitar a data funcionou e o compromisso foi criado.
- Nas capturas, os painéis de detalhe aparecem desfocados, mas os dados estavam legíveis na página.

## Causa do 1a e correções aplicadas (após o passeio 4)

Causa: a correção do passeio 3 só olhava o hash ao carregar a página. O passeio navegou para /#planos sem recarregar, dentro da mesma aba, e a sessão já restaurada não olhou o hash de novo. Por isso o painel continuou.

Correções:
1. Ouvinte de mudança de hash: abrir /#planos a qualquer momento, com ou sem recarregar, mostra a oferta.
2. Campos de data e hora do "Novo compromisso": clicar em qualquer lugar do campo abre o seletor nativo, para não depender só do botãozinho do calendário.

Verificado: tsc limpo, eslint 0 erros (1 aviso antigo, fora do escopo), build verde.
Sem migration. Pendente: Publish do Daniel na Lovable, depois passeio 5. Celular continua pendente para ele.
