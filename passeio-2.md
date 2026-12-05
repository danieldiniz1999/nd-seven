# Passeio 2 — correções

Data: 2026-12-04. Commit: `9e946e9389abcb4866f0d8d83091080b38fa20b6` — "Passeio 2: correcoes dos itens 6, 8 e 10" (push feito para `main`).
Verificações: `npx tsc --noEmit` limpo, `npm run lint` 0 erros (7 avisos pré-existentes), `npm run build` verde.
Nenhuma migration de banco foi necessária.

O passeio 2 conferiu as 13 correções do passeio 1. Dez passaram. Itens corrigidos aqui:

## 1. Busca, atalho Ctrl+K / Cmd+K não abria (item 8, FALHOU)

Achado: o clique abria a busca e ela funcionava, mas Ctrl+K e Cmd+K não abriam.
Causa: o atalho só valia quando a tela era "crm" (Painel) ou "admin" (Central). Nas outras telas do painel (Contatos, Funil, Financeiro, Agenda, WhatsApp, Mensagens, Equipe, Configurações, Assinatura) o atalho não fazia nada, embora o botão da busca apareça em todas elas.
Correção: o atalho agora abre em qualquer tela do painel, exceto landing, login e checkout. O ouvinte passou para a fase de captura e aceita `event.code === "KeyK"` além da tecla, para nenhum foco ou atalho da página roubar a tecla antes.

## 2. Dashboard não reflete mudanças reais (item 10, FALHOU)

Achado: depois de criar um negócio TESTE, o Funil passou a ter 6 negócios (R$ 78.700) e os Contatos 129, mas o Dashboard continuou mostrando 5 negócios, R$ 77.700 e 128 contatos mesmo após recarregar.
Causa: o Dashboard lia só a base estática de demonstração (`demoDataFor`), enquanto Funil e Contatos leem o estado com os itens criados no navegador.
Correção: criada `liveDemoData(company)` em `src/lib/demo-data.ts`, fonte viva que junta a base com os negócios, contatos e compromissos criados (mesma regra de leitura das telas, incluindo a limpeza dos negócios em branco da versão antiga). Dashboard, Financeiro, busca e Mensagens passaram a ler dessa fonte. Um negócio, contato ou compromisso criado aparece no Dashboard na hora e continua lá após recarregar.

Ressalva do mesmo item: as 12 conversões do Financeiro não correspondiam ao único negócio "Fechado" do Funil (R$ 9.800).
Correção: as conversões do Financeiro agora são os negócios fechados do Funil (`conversionsFromDeals`). A lista inventada de 12 conversões foi apagada. Receita confirmada, faturamento, ticket médio e taxa de conversão passam a ser calculados a partir dos negócios fechados, então os números batem em todas as telas.
Números novos da base: Demo v1, 128 contatos, 6 negócios (5 em aberto, R$ 77.700), 1 fechado, 1 conversão de R$ 9.800, R$ 18.720 a receber, faturamento R$ 28.520, ticket R$ 9.800, conversão 0,8%. Demo v2, 100 contatos, 6 negócios (5 em aberto, R$ 60.610), 1 fechado, 1 conversão de R$ 7.640, R$ 14.600 a receber, faturamento R$ 22.240, ticket R$ 7.640, conversão 1,0%.

## 3. Voltar do checkout e recarregar (item 6, PARCIAL)

Achado (a): com a sessão ativa não foi possível testar o "Voltar para a oferta", porque o app jogava todo usuário logado que carregava a página pública para a Central, e o checkout público ficava inacessível.
Causa: a restauração da sessão, ao abrir, mandava todo usuário logado para o painel, sem exceção.
Correção: quem estava vendo a oferta ou o checkout continua lá, mesmo logado. O botão "Acessar Painel" na oferta leva direto ao painel quando já há sessão, sem pedir login de novo. O "Voltar para a oferta" volta para a oferta sem deslogar.

Achado (b): recarregar dentro de uma empresa não perdia a empresa, mas mostrava um flash da página pública e voltava sempre no Painel, perdendo a tela em que se estava.
Causa: a tela salva só era guardada quando a vista era Painel ou Central, e a restauração só voltava para o Painel ou a Central. Além disso, a página pública era a tela inicial enquanto a sessão restaurava.
Correção: a tela exata, a empresa e a periodicidade do checkout passam a ser guardadas para todas as telas, e a restauração volta para a tela exata. Enquanto a sessão restaura, a tela mostra só "Carregando o ND7...", nunca a página pública.

## 4. WhatsApp, aviso só depois de clicar em "Conectar" (item 3, ressalva)

Achado: o aviso de "WhatsApp não configurado" só aparecia depois de clicar em "Conectar WhatsApp". Ao abrir a tela só havia "Conecte seu WhatsApp" e o botão.
Causa: a verificação ao abrir só tratava o estado "error" como integração fora do ar. Quando o servidor da Evolution responde com erro HTTP (instância ou chave errada), o estado vem como "disconnected" e o aviso não aparecia. Além disso, a consulta podia demorar até 15 segundos quando a conexão trava.
Correção: ao abrir, o aviso aparece para qualquer falha, "error" ou "disconnected", resposta sem sucesso ou demora. A consulta tem limite de 8 segundos no navegador e no servidor, para o aviso aparecer rápido. O botão "Verificar conexão" recebeu o mesmo tratamento.

## 5. Landing, números de marketing divergentes (observação extra)

Achado: a página pública mostrava "Vendas no mês R$ 42.860" e "Novos leads 128", mas o Dashboard da Demo v2 mostrava R$ 42.870.
Causa: os números da vitrine estavam escritos à mão no código e o de vendas estava errado em R$ 10. Os outros ("32,8% conversão média", "88% concluída", "Em negociação 24") também não vinham da base.
Correção: os números da vitrine passam a ser calculados da base de demonstração da Demo v2, a mesma do Dashboard, então não divergem mais. Atenção: como as conversões passaram a ser os negócios fechados (item 2), o faturamento da Demo v2 mudou de R$ 42.870 para R$ 22.240 (1 negócio fechado de R$ 7.640 + R$ 14.600 a receber). A vitrine agora mostra R$ 22.240, conversão 1,0%, meta 37%, 100 novos leads e 5 em negociação, iguais ao Dashboard da Demo v2. O valor R$ 42.870 citado no passeio era o faturamento antigo, antes da correção das conversões.

## Limpeza

As tabelas `deals`, `contacts`, `activities`, `pipelines`, `companies` e `subscriptions` no Supabase estão vazias. O aplicativo não grava esses itens no banco, só no armazenamento local do navegador do passeio. Os 4 itens de teste do passeio 2 (assinante, contato, negócio e compromisso, todos na Demo v1) estavam só no navegador, não havia nada para apagar no banco e nada foi apagado.

## Pendente do usuário

- Publicar na Lovable e rodar o passeio 3.
- WhatsApp: conferir EVOLUTION_API_URL, EVOLUTION_API_KEY e EVOLUTION_INSTANCE_NAME nas Secrets da Lovable. O servidor configurado hoje (api.nissidigital.com.br, instância ndseven) não responde à conexão, então o QR não vai aparecer até isso ser corrigido.
- Teste de layout no celular continua pendente, porque o navegador do computador não estreita a janela. Não foi testado aqui.
