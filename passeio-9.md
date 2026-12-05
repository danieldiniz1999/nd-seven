# Passeio 9 — ND-Seven CRM (05/12/2026 09:05-09:19)

Site publicado conferido antes: `data-commit-sha="5014d99"` (Publish após a criação dos Secrets da Evolution).
Login: `danieldiniz` / senha atual. 2 logins, sem erro.

## Resultado: 1 erro crítico, o resto passou

## WhatsApp — FALHOU (único erro)

Clicar em "Conectar WhatsApp" duas vezes: nenhum QR Code. Quadro vermelho "WhatsApp não configurado" com o texto dizendo que o servidor não respondeu (api.nissidigital.com.br, instância ndseven) e o aviso para conferir os Secrets. Nenhuma conexão completada.

**Diagnóstico feito por mim (05/12 ~09h20):**
- O servidor novo responde: `https://pool-evolution-api-026.cloud.pageup.dev.br/` dá HTTP 200, Evolution API 2.3.8, "it is working!".
- O servidor antigo NÃO responde: `https://api.nissidigital.com.br/` não conecta (HTTP 000).
- O texto de erro da tela é fixo no código (`src/routes/index.tsx:3667`), sempre cita api.nissidigital.com.br, mesmo quando o servidor configurado é outro. O texto sozinho não prova qual servidor o código tentou.
- O servidor do ND-Seven lê a URL do Secret (`getEnvValue` em `src/server.ts`, via `env` do Cloudflare) e só cai para o endereço antigo se o Secret não chegar no servidor publicado.
- Em teste: chamada direta ao servidor novo para conferir instância e QR, e chamada ao `/api/evolution/status` e `/api/evolution/connect` do site publicado com a sessão logada, para ver o erro exato do servidor.
- **Causa achada (05/12 ~09h26): a instância ndseven NÃO existe no servidor novo.** Teste direto: `/instance/connectionState/ndseven` e `/instance/connect/ndseven` devolvem 404 com "The ndseven instance does not exist". O connect do código não cria instância, só conecta a existente, por isso nenhum QR aparecia. O teste do console no site publicado não foi possível, o navegador não abre o DevTools neste ambiente, e não pedi para o Daniel fazer na mão.
- **Outro achado:** o texto de erro da tela mente sobre o servidor. Corrigido junto.

## Telas

Todas as outras PASSARAM: Login, Painel (134 contatos, 17 negócios, R$ 84.750 em pipeline), Contatos, Funil, Agenda (validação de data no passado funcionou), Mensagens (rascunho salvo), Equipe (8 acessos), Financeiro (CSV baixado), Configurações, Assinatura, Checkout até a tela de pagamento sem confirmar nada, Painel Admin (assinante novo com ID nxs-ta1li9d62), sair e entrar de novo, tema claro e escuro.

**Agenda — ressalva:** seletores nativos de data e hora não registraram cliques do mouse neste navegador automatizado; preenchido pelo teclado, o compromisso ficou 12:13 em vez de 10:00. Artefato do navegador de teste, não erro de código.

Layout em celular: PENDENTE (navegador não estreita a janela). Fica para o celular do Daniel.

## Itens TESTE criados (só no navegador do passeio, localStorage)

- Contato, negócio (R$ 9.000, movido para Contato inicial), compromisso (11/12/2026, 12:13), colaborador e assinante "TESTE Passeio 9", rascunho de campanha.

## Correções aplicadas (após o passeio 9)

1. **Instância criada sozinha:** o `connectInstance` agora, ao receber 404, cria a instância (POST `/instance/create`, com QR) e tenta conectar de novo uma vez. Na próxima vez que clicar em "Conectar WhatsApp", a instância ndseven é criada no servidor novo e o QR aparece.
2. **Erro honesto:** o servidor agora devolve o endereço real tentado e o motivo exato (`server` e `detail` nas respostas de `/api/evolution/status` e `/api/evolution/connect`), e a tela mostra esses valores em vez do texto fixo com o servidor antigo.

Verificado: tsc limpo, eslint 0 erros (1 aviso antigo, fora do escopo), build verde.
Sem migration. Pendente: Publish do Daniel na Lovable, depois só o teste da tela de WhatsApp para ver o QR.

## Verificação após o Publish (05/12 ~10h37)

**QR APARECEU.** Site publicado servindo o commit 838b9fe, conferido antes do teste. Ao clicar em "Conectar WhatsApp", o botão virou "Gerando QR Code..." e em menos de 15 segundos o QR estava na tela, com "QR Code pronto para leitura" e os botões "Confirmar leitura do QR Code" e "Cancelar". Nenhum erro. Pareamento não concluído, nada enviado, nada apagado. **Rodada encerrada por ordem dele (10h16):** paro por aqui, sem passeio 10. Fica para ele: ler o QR com o celular para conectar de verdade, e o teste do layout no celular.
