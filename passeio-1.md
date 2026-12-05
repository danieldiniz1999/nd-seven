# Passeio 1 — correções dos 13 erros (2026-12-04)

Site publicado: https://nd7.nissidigital.com.br
Commit: (ver `git log -1`)

## Base comum (erro 10)

Causa: cada tela tinha números fixos e soltos no código, sem relação entre eles.
Mudança: criado `src/lib/demo-data.ts`, uma só base de demonstração. Todas as telas
(Dashboard, Contatos, Funil, Financeiro, Agenda, Mensagens, busca) calculam a partir
dela. A Demo v2 usa os mesmos registros com valores menores, para as duas empresas
não mostrarem números exatamente iguais.

Números da Demo v1, agora coerentes em todas as telas: 128 contatos; 6 negócios
somando R$ 87.500, 5 em aberto somando R$ 77.700; 12 conversões somando
R$ 36.240 (receita confirmada); R$ 18.720 a receber; faturamento R$ 54.960;
ticket médio R$ 3.020; taxa de conversão 9,4%. A prévia do funil no Dashboard
usa os estágios reais do Funil com a contagem certa de cada um. O histórico da
assinatura é gerado a partir da renovação (hoje + 30 dias) e sempre alcança ela.

## 1. Contatos

Achado: a tela só tinha cabeçalho e o botão "Novo contato" só mostrava um aviso.
Causa: `WorkspaceScreen` era um cartão estático, sem lista nem formulário.
Mudança: nova `ContactsScreen` com a lista da base comum, busca por nome, empresa
ou e-mail, filtro por situação (Todos, Cliente, Lead, Prospect), mensagem de vazio
e formulário real de novo contato (nome, e-mail, telefone, empresa, situação),
salvo no navegador por empresa.

## 2. Agenda

Achado: mesmo padrão, corpo vazio e o botão só mostrava um aviso.
Causa: o mesmo `WorkspaceScreen` estático.
Mudança: nova `AgendaScreen` com calendário do mês (dias com compromisso marcados,
toque no dia filtra a lista), lista de compromissos da base comum e formulário real
de novo compromisso (título, data, hora, empresa ou contato), salvo no navegador
por empresa. As atividades do Dashboard passam a vir da mesma lista.

## 3. WhatsApp

Achado: "Conectar WhatsApp" falha e nenhum QR aparece.
Causa: o servidor da Evolution configurado (`api.nissidigital.com.br`, instância
`ndseven`) não responde a conexão HTTPS. O DNS resolve, mas a conexão falha.
As chaves existem no código e no `.env.example`; o problema é o servidor não
responder, não falta de chave no código.
Mudança: a tela verifica o status ao abrir e, se a Evolution não responder, mostra
um painel em vermelho explicando que o WhatsApp não está configurado e o que falta
(conferir EVOLUTION_API_URL, EVOLUTION_API_KEY e EVOLUTION_INSTANCE_NAME nas
Secrets da Lovable). Nenhum QR é inventado. O endpoint `/api/evolution/connect`
agora devolve o motivo do erro junto com o 502. O aviso de erro passa a usar
ícone de erro (triângulo) e fundo vermelho, nunca o ícone verde de certo.

## 4. Financeiro

Achado: o gráfico "Evolução do faturamento" ficava vazio.
Causa: as barras usavam altura em `%` dentro de um contêiner flex sem altura
definida, então a altura resolvia para zero.
Mudança: o contêiner da barra ganhou altura total e as barras passaram a ser a
receita confirmada acumulada nos últimos 28 dias, calculada a partir das
conversões da base comum. A tabela mostra as 12 conversões (o selo dizia 12 e a
tabela só tinha 3) e foi criada uma seção "Valores a receber" com os 3 valores
que somam R$ 18.720. A exportação em PDF e CSV usa os mesmos dados.

## 5. Novo assinante e Gerenciar assinatura

Achado: os dois botões abriam o checkout de nova assinatura.
Causa: `Admin` chamava `openCheckout` e `MySubscription` recebia `checkout` como
ação do botão.
Mudança: "Novo assinante" abre um formulário de cadastro de assinante (empresa,
responsável, e-mail, plano, mensalidade, status) que cria a linha na tabela do
Admin. "Gerenciar assinatura" abre um painel de gestão da assinatura ativa:
troca de periodicidade (Mensal, Trimestral, Semestral, Anual, com os valores do
checkout), renovação recalculada, cancelamento com confirmação e reativação.
Nenhum dos dois abre checkout novo.

## 6. Sessão perdida

Achado: voltar do checkout tirava o usuário do painel, e recarregar a página
dentro de uma empresa voltava para a Central Super Admin.
Causa: a tela e a empresa em exibição viviam só na memória; ao recarregar, o
restauração de sessão mandava todo Super Admin para o Admin.
Mudança: a tela, a empresa e o modo de visualização passam a ser guardados no
navegador (`nd7:session`) e restaurados ao carregar, junto com a sessão do
Supabase. O checkout guarda a tela de origem e o botão "Voltar para a oferta"
volta para ela.

## 7. Funil

Achado: "Novo negócio" criava na hora um negócio em branco e clicar no card não
abria nada.
Causa: `addDeal` inseria um registro fixo ("Novo negócio", "A definir", R$ 0) e o
card não tinha clique.
Mudança: "Novo negócio" abre um formulário (nome, empresa, valor, estágio) e só
cria depois de preenchido. Clicar no card abre o detalhe com edição, troca de
estágio e exclusão. Os negócios são salvos no navegador por empresa e negócios
em branco da versão antiga são limpos ao carregar.

## 8. Busca

Achado: nem o clique nem Ctrl+K abriam nada.
Causa: a barra de busca era um `div` estático, sem clique nem atalho.
Mudança: a barra virou botão e Ctrl+K / Cmd+K abre uma busca de verdade, que
procura contatos, negócios e empresas na base comum e leva ao resultado ao
clicar (ou com Enter, no primeiro resultado).

## 9. Tema escuro parcial

Achado: só o topo e alguns cards escureciam; o fundo continuava claro e os
textos ficavam quase invisíveis.
Causa: o CSS de `.app-main` fixava o fundo claro sem variante escura, e as
regras de utilitário do Tailwind perdem para regras sem camada no CSS.
Mudança: adicionadas variantes escuras em `src/styles.css` para `.app-main`,
`.checkout-page` e `.landing-page`. O tema escuro agora vale para o app inteiro.

## 10. Dados de demonstração inconsistentes

Ver "Base comum" no topo. Todos os números agora saem de `demo-data.ts` e são
calculados nas telas, sem valor fixo solto.

## 11. Mensagens

Achado: as abas "Envio em massa" e "Automação" só mudavam o rótulo do botão.
Causa: o formulário era o mesmo para os três modos.
Mudança: cada aba tem seu formulário. Individual: escolha de 1 contato e
mensagem. Envio em massa: vários contatos com "Selecionar todos" e importação
de lista (um contato por linha). Automação: escolha do gatilho (novo contato,
negócio fechado, sem retorno há 3 dias, aniversário), chave de ativação e
mensagem. O botão e o rótulo de salvar mudam com a aba, e a lista de campanhas
mostra o gatilho da automação.

## 12. Aviso cobrindo a navegação

Achado: o aviso (toast) cobria o botão "Voltar ao Super Admin" por alguns
segundos.
Causa: o aviso ficava fixo no topo, na mesma região da barra do topo.
Mudança: o aviso passou para o canto inferior direito e ganhou variante de erro
(ícone de triângulo, fundo vermelho) separada da variante de certo (ícone de
certo, fundo escuro).

## 13. Menu lateral

Achado: depois de navegar, os botões do menu não ficavam visíveis e era preciso
clicar em "Abrir menu" de novo.
Causa: a barra lateral era sempre um painel deslizante que fechava a cada
navegação.
Mudança: no computador a barra lateral fica sempre visível (fixa, sem deslizar)
e o botão "Abrir menu" só aparece no celular. No celular continua sendo um
painel que abre e fecha.

## Depoimentos da landing

O passeio listou "Depoimentos" entre as seções, mas não há nenhuma seção de
depoimentos no código nem na página publicada (conferido no `src/routes/index.tsx`
e no HTML servido). Nada para apagar.

## Limpeza

O passeio criou 3 itens de teste na Demo v1: um negócio em branco no Funil, um
rascunho de campanha em Mensagens e um colaborador "TESTE Colaborador Passeio"
em Equipe. Conferido no Supabase: as tabelas `deals`, `contacts`, `activities` e
`pipelines` estão vazias. O aplicativo não grava esses itens no banco, só no
armazenamento local do navegador do passeio. Não há nada para apagar no banco.
Como proteção, o Funil passa a limpar negócios em branco da versão antiga ao
carregar.

## Verificações

- `npx tsc --noEmit`: limpo.
- `npm run lint`: 0 erros, 7 avisos pré-existentes.
- `npm run build`: verde.
- Nenhuma migration de banco foi necessária (nada de esquema mudou).

## Pendente do usuário

- Publicar na Lovable e retomar o passeio 1 do início, para conferir as
  correções no site publicado.
- WhatsApp: conferir a URL, a chave da API e o nome da instância da Evolution
  nas Secrets da Lovable (EVOLUTION_API_URL, EVOLUTION_API_KEY,
  EVOLUTION_INSTANCE_NAME). O servidor configurado hoje não responde.
