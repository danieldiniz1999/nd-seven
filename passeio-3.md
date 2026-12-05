# Passeio 3 — ND-Seven CRM (04/12/2026 ~22:04-22:15)

Site publicado conferido antes: `data-commit-sha="71d948b"` (correções do passeio 2 no ar).
Login: `danieldiniz` / senha atual. 3 logins, sem erro.

## Correções do passeio 2 conferidas

1. **Ctrl+K / Cmd+K — PASSOU.** Abre a busca em Contatos, Funil e Financeiro. Busca "Mariana" retornou 5 contatos.
2. **Dashboard reflete criações — PASSOU.** Antes: vendas R$ 22.240, 5 negócios, 100 contatos, previsão R$ 60.610. Depois de criar contato TESTE e negócio TESTE, sem recarregar: 6 negócios, 101 contatos, previsão R$ 61.610. Depois de recarregar, persistiu. Conversões do Financeiro são os fechados do Funil: 1 conversão, Vértice Soluções, R$ 7.640. Faturamento R$ 22.240 = R$ 7.640 confirmada + R$ 14.600 a receber.
3. **Sessão ativa, oferta e checkout — PARCIAL.** Sem redirecionamento para a Central em nenhuma tentativa, mas a oferta pública NÃO é exibida com sessão ativa: o app toma a tela e mostra o painel. O checkout só é acessível a partir da landing deslogada, não há caminho dentro do app para abri-lo. "Voltar para a oferta" com sessão ativa não pôde ser testado (deslogado funciona). Recarregar dentro da empresa volta na mesma tela, só com "Carregando o ND7...", sem flash da página pública.
4. **WhatsApp — PASSOU.** Aviso "não configurado" visível ao abrir a tela, sem clicar em nada.
5. **Landing = Dashboard Demo v2 — PASSOU.** Vendas R$ 22.240, conversão 1,0%, meta 37%, 101 leads, 6 em negociação, iguais ao Dashboard, já com os TESTE.

## Telas

Todas PASSARAM: Painel, Contatos (101), Funil (5 abertos R$ 60.610 + 1 fechado R$ 7.640), Financeiro (R$ 22.240, confirmada R$ 7.640, a receber R$ 14.600), Agenda (5 compromissos, TESTE criado para 10/12 10h), Equipe (3 acessos), Configurações (4 abas), WhatsApp, Mensagens (3 abas, TESTE já aparece como destinatário), Minha Assinatura (Mensal, renovação 3 de janeiro de 2027), Painel Admin (MRR R$ 379,70, 3 empresas ativas). Sair e entrar de novo passou (2 saídas, 3 entradas). Checkout deslogado até a tela de pagamento, sem confirmar nada (CEP 60175-000 completou o endereço sozinho).

Layout em celular: PENDENTE (navegador não estreita a janela). Fica para o celular do Daniel.

## Itens TESTE criados (só no navegador do passeio, localStorage)

- Contato "TESTE Contato Passeio 3" (teste.passeio3@empresa.com, (85) 99000-0000).
- Negócio "TESTE Negócio Passeio 3" (R$ 1.000, Novo lead).
- Compromisso "TESTE Compromisso Passeio 3" (10/12/2026, 10:00).
- Cadastro de checkout preenchido com "TESTE Checkout Passeio 3", sem conta nem pagamento.

## Ressalvas menores do passeio 3

1. Busca global: clicar num resultado só fecha o modal, não abre o detalhe.
2. Checkout: erro do cartão continua visível depois de trocar para PIX.
3. Assinatura: botão "Ver planos e preços" apareceu na primeira visita e não na segunda.
4. Checkout: na primeira abertura, o cartão pré-visualizado exibia dados de sessão anterior (nome DANIEL DINIZ, validade 12/2030); na segunda, campos vazios.

## Correções aplicadas (após o passeio 3)

1. **Item 3:** abrir `/#planos` logado agora mostra a oferta, não o painel (a restauração da sessão respeita o hash). Botão "Ver planos e preços" agora sempre visível em Minha Assinatura, ao lado de "Gerenciar assinatura", e leva para a oferta.
2. **Ressalva 1:** clicar num contato na busca abre o detalhe do contato (modal novo, com e-mail, telefone, empresa e situação; clicar numa linha de Contatos também abre o detalhe). Clicar num negócio na busca abre o formulário de edição dele no Funil.
3. **Ressalva 2:** trocar o método de pagamento limpa a mensagem de erro do cartão.
4. **Ressalva 4:** os campos do cartão não pedem mais preenchimento automático do navegador (a causa do dado antigo era o `autoComplete` de cartão, que chamava o cartão salvo no navegador).
5. **Ressalva 3:** resolvida pelo botão permanente do item 1.

Verificado: tsc limpo, eslint 0 erros (1 aviso antigo, fora do escopo), build verde.
Sem migration. Pendente: Publish do Daniel na Lovable, depois passeio 4. Celular continua pendente para ele.
