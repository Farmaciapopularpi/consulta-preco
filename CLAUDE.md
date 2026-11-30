# Consulta de Preço · Farmácia Mais Popular

Contexto para o Claude trabalhar neste projeto. Leia antes de qualquer alteração.

## Quem usa e para quê
- Dono/gestor: **Romeu** (TI e análise de vendas da rede). Fala português do Brasil; responda sempre em português, de forma simples e direta (ele não é programador).
- Rede **Farmácia Mais Popular**, Piauí, 6 lojas: Valença (matriz), Novo Oriente, Pimenteiras, Inhuma, Ipiranga e Elesbão Veloso. ERP: **Linx Big**.
- O app é usado pelos **colaboradores no balcão** para consultar preço pelo código de barras e montar orçamentos para clientes (WhatsApp).

## Como o projeto funciona
- **Site estático (PWA)** publicado pelo GitHub Pages: https://farmaciapopularpi.github.io/consulta-preco/
- **O app fica em `index.html`** (HTML + CSS + JavaScript juntos). Há também `comprovantes.js` (módulo de comprovantes de PIX). Não há build, framework nem dependências locais; mantenha assim, sem etapas de build.
- Bibliotecas externas carregadas por CDN quando necessário: xlsx, pdf.js, Tesseract (OCR) e leitor de código de barras (ZXing).
- Publicar = commit + push na branch `main`. O site atualiza em ~1 minuto.
- **Banco de dados: Supabase** (projeto `htarbhgkmdrxgbtztile`).
  - Tabela `produtos` (k = código sem zeros à esquerda, c = código, d = descrição, p = preço normal, pp = preço promocional, f = fabricante). ~6.400 itens.
  - Tabela `config` (chave/valor jsonb): `campanha`, `promoInicio`, `promoFim`, `updatedAt`.
  - Tabelas protegidas por RLS; o app acessa só por funções RPC (SECURITY DEFINER). **Nunca** desligue RLS nem exponha dados fora das RPCs.
  - Quando `updatedAt` muda, os celulares baixam a base nova sozinhos.
- **App Android (.apk)**: pasta `android-app/` (Capacitor) + workflow `.github/workflows/android-apk.yml`. O app abre o site oficial, então mudanças no `index.html` já valem no app sem reinstalar. O GitHub gera o .apk sozinho quando algo em `android-app/` muda e publica em Releases → "App Android". No app, `appNativo()` detecta o Android e o compartilhamento de imagem usa os plugins Share/Filesystem.
- **Preços e promoções NÃO são alterados por aqui.** Isso é feito em outra conversa do Claude (claude.ai), a partir dos PDFs do Linx. Não edite preços no código.

## Funções do app (não quebrar)
- **Login** de colaborador com auto-cadastro; acesso liberado só após aprovação do gerente.
- **Leitura de código de barras** pela câmera (polyfill barcode-detector/ZXing para iPhone, recorte central, zoom 2x) + busca digitada por código ou nome.
- **Tela do produto**: promoção (selo com o nome da campanha, De/Por, % OFF, economia), sem promoção, ou não cadastrado.
- Promoção só aparece **dentro das datas** `promoInicio`–`promoFim` (fuso America/Fortaleza).
- O nome da campanha vem de `DB.campanha` (função `campNome()`); **não escreva "Black Friday" fixo** no código.
- **Cesta / orçamento** (salva no celular, localStorage `fmp_cesta_v1`):
  - quantidade, remover, item manual;
  - **desconto manual por item**: barra de 1% a 50% ou valor em R$ por unidade;
  - **entrega**: taxa de R$ 2,00 abaixo de R$ 35; grátis a partir de R$ 35 (constantes `ENTREGA_TAXA` e `ENTREGA_GRATIS_A_PARTIR`); interruptor salvo em `fmp_cesta_entrega`;
  - copiar orçamento em texto (WhatsApp) e gerar imagem PNG (canvas com logo), com Copiar imagem / Compartilhar / Baixar;
  - depois de enviar, pergunta se limpa a cesta para o próximo cliente.
- **Comprovantes de PIX**: colaboradores enviam os comprovantes e o gerente faz a conciliação do dia.
- **Painel do gerente** (engrenagem): colaboradores agrupados por loja (acordeão com animação de 0,5 s, busca, filtro, A–Z), aprovar/ativar/desativar, campanha e datas, base de preços.

## Regras de trabalho com o Romeu
- **Antes de mudar o visual ou o funcionamento do app, mostre uma prévia/explicação e espere ele aprovar.**
- Depois de aprovado, faça a alteração completa e explique em poucas linhas o que mudou.
- Teste a lógica antes de entregar (totais da cesta, desconto, taxa de entrega, datas da promoção).
- Não coloque senhas, chaves secretas ou dados de clientes no código.
- Antes de começar, rode `git pull` (ou peça para ele clicar em **Sync**), porque o mesmo arquivo também é alterado pela conversa do claude.ai.
- Para publicar: ele clica em **Commit** e **Sync** na aba Controle de Código-Fonte (ou você faz commit + push, se ele pedir).
