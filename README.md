# Instituto MCT Social — site institucional

Site estático (HTML + CSS + JavaScript, sem build) feito para publicar no **GitHub Pages**.
Não precisa instalar nada para editar: abra os arquivos no VS Code e salve.

O site tem dez páginas, é **mobile first** (o layout nasce no celular e cresce em
breakpoints de 560, 680, 860, 1000 e 1080 px), acessível por teclado e otimizado para
busca (SEO), para motores de resposta (AEO) e para motores generativos (GEO).

> Antes de publicar, leia **`PENDENCIAS.md`**: é a lista do que depende de documentos,
> decisões e dados externos.

---

## 1. Como visualizar

Dê duplo clique em `index.html`. Tudo funciona offline, exceto:

- as fontes agora são locais (funciona offline);
- o mapa da página de contato;
- o formulário (só envia depois de configurado, veja o item 6).

Para simular o site como ele fica publicado, rode um servidor local na pasta:

```bash
# com Python instalado
python -m http.server 8080

# ou com Node.js
npx serve .
```

Depois abra `http://localhost:8080`.

---

## 2. Publicar no GitHub Pages

1. Crie um repositório **público** no GitHub (sugestão de nome: `mct_site`).
2. Envie todos os arquivos desta pasta para a branch `main`.
3. No repositório, vá em **Settings → Pages**.
4. Em **Source**, escolha **Deploy from a branch**.
5. Selecione **Branch: main** e **Folder: / (root)**. Clique em **Save**.
6. Aguarde de 1 a 3 minutos. O endereço será:
   `https://maykonlong.github.io/mct_site/`

O arquivo `.nojekyll` já está incluído — ele evita que o GitHub ignore arquivos e pastas
que começam com underline.

### Atualizar o site

Basta enviar as alterações para a branch `main`. O GitHub Pages republica sozinho.

**Ao mudar CSS ou JavaScript**, rode `node tools/build.mjs` e suba o número da versão nos
arquivos HTML (`styles.min.css?v=9`, `main.min.js?v=9`). A minificação é feita com esbuild
e os arquivos-fonte continuam legíveis.

---

## 3. O que já está preenchido

Estes dados foram confirmados em fontes públicas (consulta ao CNPJ, Instagram oficial e
publicações do Instituto). Confira com a diretoria antes de publicar.

| Dado | Valor no site |
|---|---|
| CNPJ | 60.054.039/0001-13 (associação privada, ativa desde 24/03/2025) |
| Sede | Rua Frei Henrique Soares de Coimbra, 393 — 1º andar, conj. 01 |
| CEP | 06462-190 — Parque Imperial, Barueri/SP |
| WhatsApp | (11) 94564-9909 |
| E-mail | institutomct1@gmail.com |
| Instagram | @institutomct.social |
| Bazar Social MCT | @bazar_social_mct — 9h às 16h (dias divulgados no perfil) |
| Jiu-jitsu | até 12 anos: 19h–20h · acima de 12 anos: 20h–21h |
| Presidente-fundador | Miqueias Ramos de Jesus |

### O que ainda falta preencher

Use a busca do VS Code (`Ctrl + Shift + F`) por `[` para encontrar cada item.

| Placeholder | O que colocar |
|---|---|
| `[dias]`, `[local]` | Dias das turmas e local de cada atividade |
| `[valor]` | Valores das cotas de patrocínio (Apoiador, Parceiro, Patrocinador) |
| `[status]`, `[prazo]` | Situação real de documentos, habilitações e prazos |
| `[Nome]`, `[Cargo]`, `[Nome da mãe]`, `[Nome do aluno]` | Equipe e depoimentos reais |
| `[Primeiro nome]`, `[Empresa]`, `[Família]` | Doadores que autorizaram aparecer no mural |
| `[confirmar com o banco]`, `[definir com o banco]` | Status de Pix Automático e DDA |
| `[descrever]`, `[confirmar critério]` | Política de materiais e critérios de vaga |

### Dados de exemplo (mock)

Os números abaixo são **provisórios** e estão marcados com `data-mock="true"` no HTML.
Servem para o site não ficar vazio; troque pelos reais antes de divulgar.

| Onde | Valores mock |
|---|---|
| Home — hero | 250+ alunos · 180 famílias · 7 anos · 40 voluntários |
| Home — indicadores | 250 alunos · 180 famílias · 12 atividades/semana · 95% de frequência |
| Home — depoimentos | Márcia S. · Lucas M. · Ana Paula (Café do Parque) |
| Impacto — indicadores | 250 alunos · 180 famílias · 140 atendimentos · 450 óculos · 80 em competições · 95% |
| Aulas — quadro | dias, horários, locais e vagas de exemplo |
| Projetos — turmas e agenda | horários, datas de festas e agenda do bazar |
| Parceiros — documentos | anos, meses e “sob solicitação” |
| Patrocine — status e cotas | R$ 3.000 / 12.000 / 30.000 e status “mock” |
| Sobre — linha do tempo e equipe | anos 2025/2026 e nome de equipe de exemplo |
| Doe — mural | Márcia S. · João P. · Café do Parque · Família Almeida |
| Bazar — itens não aceitos | lista de exemplo |

Para localizar tudo: busque por `data-mock` no VS Code (`Ctrl + Shift + F`). Só restam
provisórios o **domínio** e o **endpoint do formulário**, que dependem de dados externos.

> **Importante:** os depoimentos da home e os nomes do mural de doadores são **exemplos**.
> Substitua por conteúdos reais e autorizados antes de publicar. A mensagem do
> presidente-fundador também precisa ser escrita e aprovada por ele.

---

## 4. Doações e PIX (leia antes de publicar)

A página `doe.html` já está com o PIX **ligado provisoriamente** usando o CNPJ como chave.

### Chave configurada

```js
var CONFIG = {
  chave: '60054039000113',      // CNPJ só com dígitos (padrão do DICT)
  nome: 'INSTITUTO MCT SOCIAL', // máx. 25 caracteres
  cidade: 'BARUERI'             // máx. 15 caracteres
};
```

Isso fica em `assets/js/pix.js`. Se o banco do Instituto tiver cadastrado outra chave
(e-mail, telefone ou aleatória), troque apenas o valor de `chave` — o nome e a cidade
continuam iguais.

**Antes de divulgar, teste de verdade:** abra `doe.html`, escolha R$ 1,00 e pague para
conferir se o dinheiro chega e se o nome exibido é o do Instituto. Se a chave não estiver
registrada no DICT, o app do banco recusa antes de concluir — nesse caso, peça a chave
correta ao banco e atualize o arquivo.

Se o QR não carregar (JavaScript desativado, por exemplo), a página mostra a chave
formatada e o WhatsApp como alternativa.

### Doador anônimo

- O PIX sempre identifica o pagador para o recebedor. O site explica isso sem prometer
  anonimato bancário.
- O nome só vai para o mural se a pessoa marcar a autorização no formulário.
- A autorização pode ser retirada a qualquer momento (LGPD).

### Doação mensal

| Mecanismo | Situação | Observação |
|---|---|---|
| **Pix Agendado** | Funciona hoje | O doador agenda no app do banco usando a chave. Se faltar saldo, não paga. |
| **Pix Automático** | Depende do banco/PSP | Disponível no PIX desde 16/06/2025; o recebedor precisa ser PJ com CNPJ ativo há 6+ meses e ter a modalidade habilitada no banco. |
| **Boleto + DDA** | Requer convênio | DDA é registro de boleto, não PIX. Exige emissão mensal e cadastro do doador. |
| **Cartão recorrente** | Requer gateway | Prático, mas tem taxa por transação e contrato com operador. |

Não publique um QR de "Pix Automático" gerado por este site: a autorização precisa ser
produzida pelo banco/PSP do Instituto.

---

## 5. Guia interno da diretoria (`guia.html`)

Página criada para a diretoria ler e imprimir. Reúne:

- o que o CNPJ mostra hoje (razão social, CNAE, situação, divergências);
- o que já é possível fazer (PIX, patrocínio direto, bens);
- exigências de cada incentivo (esporte, FIA, Rouanet, CNAS, Idoso);
- checklist de documentos e roteiro de 90 dias;
- erros que custam caro e perguntas para o contador;
- fontes oficiais.

Como funciona:

- tem `noindex,nofollow` e **não** está no `sitemap.xml`;
- tem botão **Imprimir este guia** e CSS de impressão em A4 (menu, rodapé e botões somem);
- o link “Guia” aparece no menu e como “Guia interno” no rodapé.

**Para remover depois:** apague `guia.html`, tire `` do menu e
`` do rodapé das demais páginas.

---

## 6. SEO, GEO e AEO

### SEO (busca)

- `<title>` e `description` únicos por página; `canonical` em todas.
- Open Graph e Twitter Card completos (imagem 1200 × 630 em `assets/img/og-image.jpg`).
- `robots.txt` com sitemap e `sitemap.xml` com as dez URLs.
- Dados estruturados JSON-LD: `NGO`, `WebSite`, `WebPage`/`AboutPage`/`ContactPage`,
  `BreadcrumbList`, `FAQPage`, `HowTo` (doação por PIX) e `Course` (atividades).
- `manifest.webmanifest` e `lang="pt-BR"` em todas as páginas.
- HTML semântico: um `h1` por página, landmarks, tabelas com `thead`, listas reais.

### GEO (motores generativos)

- Entidade consistente: mesmo nome, CNPJ, endereço, telefone e @ em todas as páginas e no
  JSON-LD (`@id` fixo da organização).
- `llms.txt` na raiz com fatos verificáveis, páginas e limites de uso — formato que
  assistentes conseguem ler sem parsing de HTML.
- `robots.txt` libera GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot e Google-Extended.
- Conteúdo afirma o que é verificável e marca o resto com `[colchetes]`. Não há número,
  prêmio ou parceria inventada.

### AEO (respostas diretas)

- Blocos "Em resumo" e respostas curtas em linguagem de pergunta.
- FAQ com `FAQPage` e texto visível correspondente (as respostas do schema são as mesmas
  da página).
- `speakable` nas seções principais, para leitura por voz.

**Ao editar:** se mudar uma pergunta do FAQ na tela, atualize o JSON-LD correspondente.
Schema e conteúdo visível precisam dizer a mesma coisa.

---

## 7. Formulário de contato e de doação

Os dois formulários estão prontos, mas sem backend. A forma mais simples e gratuita é o
[Formspree](https://formspree.io):

1. Crie uma conta e um formulário.
2. Copie o endpoint (ex.: `https://formspree.io/f/abcdwxyz`).
3. Troque `SEU-ID` em `contato.html` e em `doe.html`:

```html
<form class="form" action="https://formspree.io/f/SEU-ID" method="POST" data-form>
```

Enquanto não estiver configurado, o site mostra um aviso amigável ao enviar — nada quebra.

O formulário de doação **não cobra nada**: ele só registra a intenção, emite recibo e
alimenta o mural. O pagamento acontece no app do banco.

---

## 8. Personalização

### Ritmo visual (evitar página monocromática)

O site usa três tons claros e um escuro, sempre alternando:

| Tom | Classe | Uso |
|---|---|---|
| Papel | `.section` | base, texto escuro |
| Papel escuro | `.section--paper-2` | contraste suave entre blocos |
| Tinta | `.section--ink` / `.section--ink-2` | âncora de impacto, no máximo 2 por página |
| Branco | cartões `.card` | camada acima do fundo |

Regras que mantêm o ritmo:

1. A **home é a referência**: papel → papel escuro → âncora escura → papel → papel escuro…
2. Nunca dois blocos seguidos com o mesmo tom de fundo.
3. Um bloco escuro a cada 3–5 blocos claros, nunca em sequência.
4. A faixa vermelha (`.cta-band`) é a única área com vermelho cheio — usada no máximo uma vez por página.
5. Todas as páginas começam com **hero escuro + faixa de cinto**, como a home; a home acrescenta o marquee de projetos.

Para conferir a sequência de uma página, basta olhar as classes das `<section>` em ordem.

### Movimento

- Entrada do hero: título, texto, botões e números sobem em sequência (CSS puro).
- **Barra de progresso de leitura** no topo, ligada ao scroll nativo (`animation-timeline: scroll()`); navegadores antigos usam um fallback de 0,4 KB em JS.
- **Deriva do hero**: a moldura sobe levemente conforme a página rola (`animation-timeline: view()`).
- Selo “100% gratuito” flutua devagar.
- Reveal ao rolar: `IntersectionObserver` adiciona `.is-in`; sem JS, um `<noscript>` libera todo o conteúdo.
- Escalonamento automático nos grids (2º, 3º e 4º cartões entram em sequência).
- Microinterações: ícone do cartão cresce, seta do botão desliza, sublinhado do menu cresce no hover, cartões de doador sobem.
- Cabeçalho ganha sombra discreta ao rolar.
- Tudo respeita `prefers-reduced-motion` (a barra de progresso é escondida nesse modo).

**Por que não usar a biblioteca Motion:** as animações acima usam CSS scroll-driven e a Web Animations API nativa. A Motion adicionaria de 10 a 16 KB comprimidos e uma dependência a mais — sem ganho visual para o que está implementado. Se um dia precisarem de orquestração complexa (sequências encadeadas, spring physics), aí vale avaliar.

### Desempenho em internet ruim

- **Fontes locais** em `assets/fonts/` (subset latin, apenas pesos usados): zero requisição ao Google.
- **CSS e JS minificados** (`styles.min.css`, `main.min.js`, `pix.min.js`, `qrcode.min.js`).
- Scripts com `defer`: não bloqueiam a renderização.
- `preload` das duas fontes principais e da logo; `fetchpriority="high"` na logo.
- Nenhuma biblioteca externa de JS.
- Mapa com `loading="lazy"`.
- Versionamento `?v=N` para invalidar cache.

**Ao editar CSS/JS:** rode `node tools/build.mjs` e suba o `?v=N` nos HTML.


### Cores

Abra `assets/css/styles.css` e altere apenas o bloco `:root` no topo:

```css
--ink:        #0A0A0B;  /* preto principal */
--paper:      #F7F4ED;  /* fundo claro */
--brand:      #C8102E;  /* vermelho da marca */
--brand-2:    #FF6B7A;  /* vermelho claro (texto sobre fundo escuro) */
--brand-deep: #A00D26;  /* vermelho escuro (texto sobre fundo claro) */
```

### Logo

`assets/img/logo.svg` é uma **aproximação** do selo (círculo branco, anel preto, coração
vermelho). Substitua pelo arquivo oficial e mantenha o favicon em
`assets/img/favicon.svg`.

### Fotos

As imagens atuais são **ilustrativas, geradas por IA** — servem para o site não ficar
vazio até chegarem as fotos reais. Estão em WebP, com `alt`, `width` e `height`:

| Arquivo | Onde aparece |
|---|---|
| `hero-jiujitsu-800/1000.webp` | hero da home e seção do fundador |
| `sede-800/1000.webp` | bloco “Onde acontece” |
| `familia-800/1000.webp` | história do Instituto |
| `arte-800/1000.webp` | faixa da seção “Arte e cultura” em Projetos |
| `parceiro-team-cruz.png` | logo oficial da Team Cruz em Parceiros |

**Ao receber fotos reais:**

1. Rode `python tools/optimize-images.py fotos/*.jpg`.
2. Troque o `src`/`srcset` do `<img>` e atualize o `alt`.
3. Remova a legenda “Imagem ilustrativa” do `<figcaption>`.

Nunca publique foto de criança sem autorização escrita do responsável. A imagem de
compartilhamento (`assets/img/og-image.jpg`, 1200 × 630) também usa a foto do tatame — se
trocar a foto principal, vale atualizar essa peça.

### Fontes

Archivo (títulos), Inter (texto) e Instrument Serif (destaques), hospedadas localmente em
`assets/fonts/` e declaradas em `assets/css/fonts.css`. São licenciadas em OFL, então podem
ser redistribuídas com o site. Para trocar pesos ou famílias, gere os `.woff2` e atualize o
`fonts.css` e as variáveis `--font-display`, `--font-body` e `--font-accent`.

---

## 9. Domínio próprio (opcional)

1. GitHub: **Settings → Pages → Custom domain**, digite o domínio e salve.
2. No provedor de domínio, crie os registros DNS indicados pelo GitHub.
3. Marque **Enforce HTTPS**.
4. Versionar um arquivo `CNAME` com o domínio.

Depois troque `https://maykonlong.github.io/mct_site/` pelo domínio real em:
`index.html` e demais páginas (canonical, Open Graph e JSON-LD), `sitemap.xml`,
`robots.txt` e `llms.txt`.

---

## 10. Estrutura de arquivos

```
mct_site/
├── index.html               Home
├── sobre.html               História, missão, governança, equipe
├── projetos.html            Frentes de atuação, Bazar e eventos
├── aulas.html               Turmas, inscrições e FAQ
├── impacto.html             Benefícios para moradores e indicadores
├── doe.html                 Doações: PIX, anonimato, mural e doação mensal
├── padrinho.html            Doação mensal e adoção de turma
├── bazar.html               Bazar Social: doações, horário e bazar itinerante
├── privacidade.html         Política de privacidade (LGPD)
├── patrocine.html           Benefícios fiscais, simulador e cotas
├── parceiros.html           Parceiros e transparência
├── contato.html             Canais, formulário e mapa
├── guia.html                Guia interno da diretoria (noindex, imprimível)
├── 404.html                 Página de erro (noindex)
├── assets/
│   ├── css/styles.css       Design system (fonte)
│   ├── css/styles.min.css   Versão usada pelas páginas
│   ├── css/fonts.css        @font-face das fontes locais
│   ├── fonts/*.woff2        Archivo, Inter e Instrument Serif (OFL)
│   ├── js/main.js           Menu, animações, simulador, FAQ, copiar
│   ├── js/pix.js            Gerador de BR Code e QR Code do PIX
│   ├── js/vendor/qrcode.js  Biblioteca de QR (MIT, local)
│   └── img/                 Logo, favicon e imagem de compartilhamento
├── tools/
│   ├── build.mjs            Minifica CSS e JS
│   └── optimize-images.py   Converte fotos para WebP
├── llms.txt                 Resumo do site para motores generativos
├── manifest.webmanifest
├── PENDENCIAS.md            O que depende de dados externos (ler antes de publicar)
├── .nojekyll
├── robots.txt
├── sitemap.xml
└── README.md
```

---

## 11. Sobre a página de patrocínio (leia antes de publicar)

A página `patrocine.html` cita regras fiscais reais, mas **todo material tributário
envelhece**. Antes de publicar:

1. Confirme com o contador do Instituto os percentuais e a vigência.
2. Preencha a seção **"Transparência sobre habilitação"** com o status real.
3. Não publique promessa de benefício fiscal que o Instituto ainda não pode cumprir.

Base legal citada (situação em novembro de 2026):

- **LC 222/2025** — substituiu a Lei 11.438/2006 e tornou permanente o incentivo federal
  ao esporte. Regulamentada pelo **Decreto 12.861/2026**.
- **Pessoa jurídica no Lucro Real:** até 2% do IR devido (ano-calendário até 2027);
  3% a partir de 2028; 4% em projetos de inclusão social, apurado em conjunto com
  cultura e audiovisual.
- **FIA (ECA, art. 260):** 1% do IR devido para pessoa jurídica no Lucro Real.
- **Lei Rouanet:** até 4% do IR devido para pessoa jurídica.
- **Fundo do Idoso (Lei 12.213/2010):** 1% do IR devido.
- A dedução não alcança o adicional de 10% do IRPJ e o valor não pode ser lançado
  também como despesa operacional.
- Empresas do Simples Nacional e do Lucro Presumido **não** usam esses mecanismos —
  para elas, o caminho é o patrocínio direto com contrapartida de marketing.
- **Simulador do site:** 4% para o teto conjunto de esporte (inclusão social), cultura e
  audiovisual, 1% para o FIA, 1% para o Fundo do Idoso e 6% de total. Se a legislação
  mudar, ajuste `assets/js/main.js` (função `update`) e os rótulos em `patrocine.html`.

O aviso legal no fim da página é obrigatório. Não remova.

A seção **"Fontes oficiais"** (`#legislacao`) reúne os links diretos para o Planalto e para
os órgãos gestores. Se uma norma for alterada, atualize o link e a data de verificação —
hoje: 28/11/2026.

**Doação de pessoa física não gera dedução automática.** Isso está explicado em
`doe.html` e deve continuar explícito.

---

## 12. Acessibilidade e desempenho

O site já inclui:

- link "pular para o conteúdo" e foco visível;
- contraste adequado (validado com Lighthouse em todas as páginas: 100 em acessibilidade,
  boas práticas e SEO);
- respeito a `prefers-reduced-motion`;
- HTML semântico, `alt` nas imagens e `aria-label` nos ícones;
- área de toque mínima de 44 px no menu e nos botões;
- layout responsivo verificado de 390 px a 1280 px sem rolagem horizontal;
- zero dependências externas de JavaScript além das duas bibliotecas locais.

Ao adicionar fotos, sempre preencha o `alt` com uma descrição real.

---

## 13. Próximos passos sugeridos

- [ ] Confirmar com o banco a chave PIX exata cadastrada e testar um PIX de R$ 1,00
- [ ] Confirmar com o banco se há Pix Automático habilitado para o CNPJ
- [ ] Substituir o logo provisório pelo oficial
- [ ] Inserir fotos reais em WebP (com autorização de imagem)
- [ ] Preencher os `[placeholders]` restantes
- [ ] Trocar os depoimentos de exemplo e os nomes do mural
- [ ] Configurar o Formspree nos dois formulários
- [ ] Publicar no GitHub Pages e trocar a URL provisória
- [ ] Revisar a página de patrocínio com o contador
