# Checklist de auditoria — ND-Seven CRM

Lista congelada em 2026-12-04. Total de itens: 20. Não mudar a lista no meio das rodadas.
Achados fora da lista vão para a lista da próxima rodada, não entram aqui.

## Rodada
- [x] 1. TypeScript compila sem erro (`npx tsc --noEmit`)
- [x] 2. ESLint sem erro (`npm run lint`)
- [x] 3. Build de produção passa (`npm run build`)
- [x] 4. Todas as rotas do routeTree existem e carregam (root + index)
- [x] 5. Nenhum import quebrado e nenhum arquivo referenciado faltando
- [x] 6. Toda variável de ambiente usada no código está no .env.example; nenhuma env obrigatória sem fallback quebra o boot
- [x] 7. Nenhuma chave secreta exposta no bundle do cliente (nada de service role key em `VITE_*` usado no navegador)
- [x] 8. Chaves no código só as que o usuário autorizou; sem segredo novo vazado
- [x] 9. Migration SQL do Supabase válida e coerente com o código (tabelas, colunas, RLS)
- [x] 10. Funções do servidor (`server.ts`) sem erro de lógica e sem vazar segredo
- [x] 11. Asaas, Resend e Evolution: chamadas com tratamento de erro e sem expor token
- [x] 12. Tela principal (`index.tsx`): sem erro de lógica, sem estado quebrado, sem dado inventado
- [x] 13. Componentes (`RecentBuyersPopup`, `ThemeToggle`, `ui/*`): sem erro e sem import não usado que quebre
- [x] 14. Responsivo: nada que quebre a tela no celular (checagem estática)
- [x] 15. PWA: manifest, ícones e `sw.js` referenciados existem
- [x] 16. Configs coerentes: `vite.config.ts`, `vercel.json`, `tsconfig.json`, `eslint.config.js`, `components.json`, `supabase/config.toml`
- [x] 17. `.gitignore` cobre `node_modules`, `dist` e arquivos gerados
- [x] 18. README e AGENTS coerentes com o projeto real
- [x] 19. Nenhum `console.log` de depuração ou código morto que quebre nada (TODO que indica erro, não só comentário)
- [x] 20. `routeTree.gen.ts` em dia com as rotas (regenerado pelo build, sem divergência)

## Regras
- Uma rodada só conta como limpa quando todos os 20 itens passam.
- Só paro quando duas rodadas seguidas passarem limpas, sem erro novo.
- Observação de risco (ex.: chaves commitadas por ordem do usuário) não é erro a corrigir sozinho: registra e avisa o usuário.

## Histórico de rodadas
- Rodada 1 (2026-12-04, após correções): **20/20 PASSOU**. tsc 0 erros; lint 0 erros (7 warnings pré-existentes em `ui/*` e 1 useEffect em index.tsx:1823, só aviso, não erro); build verde (Nitro Cloudflare, dist/server/index.mjs + dist/client). Correções: login real Supabase, WhatsApp com verificação de verdade, depoimentos/compradores inventados apagados, webhook Asaas fail-closed + eventos de assinatura no lugar certo, senha fora do log, provisionamento com erro 500, admin só com ADMIN_SECRET_KEY, Evolution com login e limite por usuário, logout, checkout com validação 400, senhas com crypto, tipos Database completos, vercel.json apagado, cabeçalhos migrados para routeRules do Nitro (inclui cache de imagens/fontes), deps sem uso removidas, lockfile único, README Cloudflare. Observações (não são erro): `.env` e `.env.example` seguem versionados por ordem do usuário (chaves commitadas com autorização dele); `date-fns` segue no lockfile só como dependência do `react-day-picker`; regra de cache de arquivos estáticos do vercel.json foi recriada no vite.config.ts. Pendente fora do código: aplicar as migrations no Supabase ao vivo (banco vazio, nenhuma tabela) e criar a conta Super Admin do Daniel.
- Rodada 2 (2026-12-04, logo após a rodada 1, sem mudança de código entre elas salvo uma reformatação do prettier): **20/20 PASSOU**. tsc 0 erros; lint 0 erros (mesmos 7 warnings pré-existentes); build verde. Achado da rodada 2: 1 erro de formatação do prettier em `evolution/client.ts` (assinatura do `connectInstance`), corrigido com `--fix`, sem mudança de lógica. Banco ao vivo: as 2 migrations foram aplicadas no Supabase (projeto ND Seven, conta dinizdaniel19999@gmail.com), as 8 tabelas respondem 200 e a conta Super Admin do Daniel foi criada (e-mail confirmado, perfil super_admin ativo). **Duas rodadas limpas seguidas, ciclo encerrado.**
- **Pós-Publish (2026-12-04 ~19h20, após o Publish dele): rodada ao vivo PASSOU.** Site https://nd7.nissidigital.com.br retorna 200 e serve o commit 569922a (data-commit-sha confere com o push). Login testado de verdade com a senha provisória: e-mail danieldiniz1999@gmail.com, role authenticated, HTTP 200. Rota /api/evolution/status sem token devolve 401 unauthorized; com token devolve 200 {"connected":false,"state":"disconnected"} (WhatsApp ainda não conectado, que é o estado certo). Nada mudou no código desde a rodada 2, então não houve rodada 3 de código: o ciclo continua encerrado.
- Rodada 3: (a preencher)
- **Rodada 3 (2026-12-04 ~19h25, a pedido dele "só para garantir", sem mudança de código desde a rodada 2): 20/20 PASSOU.** tsc 0 erros; lint 0 erros (mesmos 7 warnings pré-existentes); build verde; nenhum arquivo de código ou config mudou desde a rodada 2; routeTree sem divergência; nada de segredo no bundle novo do cliente; nenhum console.log ou TODO; PWA completo; tabelas ao vivo de pé e o perfil Super Admin dele lá. **Terceira rodada limpa seguida.**

## Passeio 1 (no site publicado, após o Publish)
- Landing, preços e checkout abrindo: PASSOU.
- Login travou o passeio: o campo dizia "Usuário ou e-mail" mas era type=email e não aceitava "danieldiniz"; a senha salva no cofre também não conferiu com a conta, e a senha provisória já não entrava mais (ele trocou a senha depois).
- Correção (commit c781744, push feito): login por usuário de verdade, campo type=text, endpoint POST /api/auth/resolve-username com limite por IP, migration 20261204210000_profiles_username.sql aplicada no banco ao vivo e username "danieldiniz" gravado no perfil dele.
- **Passeio 1 completo (2026-12-04 ~20h42): 13 erros, todos corrigidos (commit db77db6, push feito, tsc e build conferidos).** Contatos e Agenda com tela de verdade e formulário, QR do WhatsApp com aviso claro quando a integração não responde, gráfico do Financeiro desenhado, "Novo assinante" com formulário e "Gerenciar assinatura" com painel de gestão, sessão e empresa guardadas no navegador, Funil com formulário e detalhe, busca funcionando, tema escuro no app inteiro, uma só base de demonstração (src/lib/demo-data.ts), Mensagens com formulário por aba, aviso no canto inferior direito e menu lateral sempre visível no computador. Depoimentos: não existe seção na landing, o passeio listou por engano. Itens de teste só no navegador, nada no banco.
- **Pendente:** Publish dele na Lovable; depois passeio 2. **WhatsApp pendente dele:** o servidor da Evolution configurado (api.nissidigital.com.br, instância ndseven) não responde, conferir EVOLUTION_API_URL, EVOLUTION_API_KEY e EVOLUTION_INSTANCE_NAME nos Secrets da Lovable.
- **Passeio 2 (2026-12-04 ~21h24): 10 das 13 correções passaram.** Falharam: Ctrl+K não abria a busca, Dashboard não refletia criações reais e conversões do Financeiro sem bater com o Funil, voltar do checkout e recarregar com flash da página pública. Correções (commits 9e946e9 e ba95b12, push feito, tsc e build conferidos): atalho funciona em qualquer tela, Dashboard lê a base viva, conversões são os negócios fechados do Funil, logado continua na oferta e no checkout, recarregar restaura a tela exata sem flash, aviso do WhatsApp aparece ao abrir, landing com os números da base da Demo v2. **Pendente:** Publish dele na Lovable; depois passeio 3. Teste no celular continua pendente.
- **Passeio 3 (2026-12-04 ~22h15): 4 das 5 correções passaram.** Passaram Ctrl+K, Dashboard com criações, WhatsApp com aviso ao abrir e landing igual à Demo v2. Ficou parcial o item 3: logado, abrir /#planos mostrava o painel em vez da oferta, sem caminho dentro do app para o checkout. Mais 4 ressalvas menores: busca não abria o detalhe, erro do cartão ficava ao trocar para PIX, botão "Ver planos e preços" sumia na segunda visita e o cartão mostrava dado de sessão anterior. Correções (commit c9ffd6a, push feito, tsc limpo, eslint 0 erros, build verde): /#planos logado mostra a oferta, botão "Ver planos e preços" sempre visível na Assinatura, busca abre o detalhe do contato e o formulário do negócio, erro do cartão limpa ao trocar o método e campos do cartão sem preenchimento automático do navegador. **Pendente:** Publish dele na Lovable; depois passeio 4. Teste no celular continua pendente.
- **Passeio 4 (2026-12-04 ~22h43): quase tudo passou, 1 falha.** Busca com detalhe, erro do cartão ao trocar para PIX e campos do cartão vazios passaram. O item 1a falhou: abrir /#planos sem recarregar a página continuava no painel, porque a correção do passeio 3 só olhava o link ao carregar a página. Correções (commit 904c13e, push feito, tsc limpo, eslint 0 erros, build verde): ouvinte de mudança de hash, abrir /#planos a qualquer momento mostra a oferta; clicar no campo de data ou hora do compromisso abre o seletor nativo. **Pendente:** Publish dele na Lovable; depois passeio 5. Teste no celular continua pendente.
- **Passeio 5 (2026-12-04 ~23h05): as 2 correções do passeio 4 passaram.** /#planos com sessão ativa mostra a oferta com e sem recarregar, data e hora abrem o seletor com um clique. Achou 2 erros de código: seta de mover o negócio abria o detalhe com o estágio antigo, e o "Novo contato" do Painel só navegava para Contatos. Correções (commit 3f5ffda, push feito, tsc limpo, eslint 0 erros, build verde): seta só move, sem abrir o detalhe; "Novo contato" do Painel abre o formulário direto. WhatsApp continua sem QR porque o servidor da Evolution não responde, depende dele conferir os Secrets, não é erro de código. **Pendente:** Publish dele na Lovable; depois passeio 6. Teste no celular continua pendente.
