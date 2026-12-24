# POD CLUB — página de vendas

Página estática (HTML + CSS + JS puro). Sem build, sem servidor, sem banco.

```
index.html          estrutura da página
styles.css          visual (dark neon)
app.js              CONFIG + catálogo + carrinho + Pix   ← é aqui que você edita
vendor/qrcode.min.js  biblioteca de QR Code (local, não depende de internet)
```

## 1. Configurar (obrigatório antes de vender)

Abra `app.js`. As **30 primeiras linhas** são tudo que você precisa mexer:

```js
const CONFIG = {
  marca:     'POD CLUB',              // nome da sua loja
  whatsapp:  '5511999999999',         // DDI + DDD + número, só dígitos
  instagram: 'https://instagram.com/seu_perfil',

  pix: {
    chave:     'sua-chave-pix@email.com',  // CPF, CNPJ, e-mail, telefone ou aleatória
    recebedor: 'SEU NOME AQUI',            // máx. 25 caracteres, SEM acento
    cidade:    'SAO PAULO'                 // máx. 15 caracteres, SEM acento
  },

  entrega: {
    taxa:          15.00,   // taxa padrão de entrega
    gratisAcimaDe: 150.00,  // frete grátis a partir desse valor
    regioes: [
      { id:'capital',  nome:'Capital',  prazo:'até 2 dias úteis', taxa:null },
      { id:'interior', nome:'Interior / outros estados',
                       prazo:'até 4 dias úteis', taxa:null }
    ]
  },

  desconto: {
    percentual: 5,          // % de desconto
    acimaDe:    200.00      // a partir desse subtotal
  },

  fotos: false              // true depois de colocar as fotos na pasta img/
};
```

> O nome e a cidade **precisam ser sem acento** — é exigência do padrão do Pix.
> Se o QR não abrir no banco, quase sempre é acento ou chave digitada errada.

## 2. Catálogo: sabores × modelos

O catálogo tem duas listas. **Todo sabor sai em todos os modelos** — são 10 sabores
× 6 modelos = 60 combinações, mas você só mantém 16 linhas.

**`MODELOS`** — as versões do aparelho, com puffs e preço:

```js
{ id:'v155', nome:'V155', puffs:'15.500', curto:'15,5K', preco:90, precoDe:120 },
```

| Modelo | Puffs | Preço | De |
|---|---|---|---|
| V55  | 5.500  | R$ 55  | R$ 75 |
| V80  | 8.000  | R$ 70  | R$ 95 |
| V155 | 15.500 | R$ 90  | R$ 120 |
| V250 | 25.000 | R$ 110 | R$ 145 |
| V400 | 40.000 | R$ 135 | R$ 175 |
| V500 | 50.000 | R$ 155 | R$ 199 |

> **Esses preços são chute meu — confira todos antes de publicar.**
> `precoDe` é o valor riscado; use `null` se não quiser mostrar.

**`SABORES`** — os 10 sabores:

```js
{ id:'grape-ice', nome:'Grape Ice', cor:'#9b5cc4', categoria:'ice',
  nota:5.0, avaliacoes:61, estoque:9, tag:'mais vendido',
  img:'img/grape-ice.webp' },
```

- `cor` pinta o brilho do card e o chip do modelo selecionado.
- `categoria`: `ice` ou `frutas` (os filtros do topo).
- `estoque` vale por combinação sabor+modelo e trava o carrinho quando acaba.
- `tag`: `'mais vendido'`, `'novo'`, `'últimas unidades'` ou `null`.
- `MODELO_PADRAO` (logo acima da lista) define qual modelo já vem marcado no card.

**Exceções por sabor**, quando precisar:

```js
// esse sabor não tem V500 em estoque
{ id:'icy-mint', ..., semModelos:['v500'] },

// esse sabor custa diferente no V500
{ id:'grape-ice', ..., precos:{ v500: 190 }, precosDe:{ v500: 240 } },
```

## 3. Fotos

São três níveis de foto, e o site usa o primeiro que existir:

| Prioridade | Arquivo | O que mostra |
|---|---|---|
| 1 | `img/v250/watermelon-ice.webp` | a foto exata daquele sabor naquele modelo |
| 2 | `img/watermelon-ice.webp` | a foto do sabor (as 10 que você mandou) |
| 3 | — | um pod desenhado na cor do sabor |

Hoje existem o nível 2 (10 sabores) e as fotos de **formato de aparelho**
em `img/modelos/` — V55, V80, V155 e V500 prontos; **faltam V250 e V400**.

**Como o formato aparece** — `CONFIG.formatoPorModelo`:

- `'inset'` *(atual)*: a foto do sabor continua grande e uma miniatura do
  aparelho aparece no canto, trocando junto com o modelo escolhido.
- `'principal'`: o aparelho do modelo vira a foto principal do card.
- `'off'`: não mostra o formato.

> No modo `'principal'`, repare que as fotos de aparelho têm o nome de um
> sabor impresso no corpo (a do V155 diz "Strawberry Kiwi"). Enquanto não
> existirem as fotos sabor+modelo, o modo `'inset'` evita essa confusão.

Para a foto principal trocar de verdade com o modelo, coloque os arquivos
em `img/v55/`, `img/v80/`, `img/v155/`, `img/v250/`, `img/v400/`, `img/v500/`
com o id do sabor como nome (`watermelon-ice.webp`). Detalhes e a lista de
nomes estão em `img/COMO-ADICIONAR-FOTOS.txt`.

## 4. Desconto progressivo

Dois níveis, configurados no `CONFIG` e aplicados sozinhos:

| Subtotal | O que o cliente ganha |
|---|---|
| a partir de R$ 150 | frete grátis |
| a partir de R$ 200 | frete grátis + 5% de desconto |

Aparecem em quatro lugares: na faixa animada do topo, na seção "Monte seu combo",
na barra de progresso do carrinho (com os dois marcos) e no resumo do pedido.
O desconto já entra no valor do QR Code do Pix e na mensagem do WhatsApp.

## 5. Prazo por região

O cliente escolhe **Capital** ou **Interior** no carrinho e vê o prazo na hora,
junto do valor da entrega. A escolha fica salva e vai junto na mensagem do WhatsApp.

| Região | Prazo |
|---|---|
| Capital | até 2 dias úteis |
| Interior / outros estados | até 4 dias úteis |

Para mudar os prazos, os nomes ou acrescentar uma terceira região, edite a lista
`entrega.regioes` no `CONFIG`. O campo `taxa` em cada região vale `null` (usa a taxa
padrão); coloque um número, ex.: `taxa: 25.00`, se quiser cobrar frete diferente
para o interior.

## 6. Como funciona a venda

1. Cliente monta o carrinho.
2. Clica em **Pagar com Pix** e preenche nome, WhatsApp e endereço.
3. A página gera o **QR Code e o copia-e-cola do Pix com o valor exato** do pedido
   (código BR Code padrão do Banco Central, gerado no navegador do cliente).
4. Ele paga e clica no botão verde, que abre o WhatsApp **com o pedido já escrito**:
   itens, quantidades, total, nome, telefone e endereço. Você só confere o comprovante.

Não existe backend: nada é cobrado automaticamente e nenhum dado passa por servidor.
A confirmação do pagamento é você quem faz, olhando o seu app do banco.

## 7. Tema visual

O visual é inspirado em **Vice City / Miami ao entardecer** — a mesma pegada do
GTA VI: rosa neon, laranja de pôr do sol, roxo profundo, palmeiras em silhueta,
grade em perspectiva, grão de filme e títulos em caixa alta condensada.

Nada aqui usa logo, fonte ou arte oficial da Rockstar (é marca registrada):
a tipografia é a **Anton** (Google Fonts) e os cenários são desenhados em CSS
e SVG no próprio site.

As cores ficam todas no `:root` do `styles.css`, nas primeiras linhas:

```css
--c1: #ff2d95;   /* rosa neon  */
--c2: #ffb13d;   /* sol poente */
--c3: #a63dff;   /* roxo       */
--c4: #00e8d0;   /* verde-água */
```

Mudar essas quatro linhas muda o site inteiro. O visual anterior
(violeta/ciano) está guardado em `styles.backup.css`.

## 8. Testar localmente

```
cd "pagina pod"
npx http-server -p 4173 -c-1 .
```
Ou simplesmente abra o `index.html` com dois cliques (funciona igual).

## 9. Publicar

Qualquer hospedagem de site estático serve. As mais rápidas:

- **Netlify Drop** — netlify.com/drop, arrasta a pasta inteira, sai no ar em segundos.
- **Vercel** — `npx vercel` dentro da pasta.
- **Cloudflare Pages / GitHub Pages** — sobe a pasta como repositório.

Depois é só apontar seu domínio.

## Avisos

- A página tem verificação de idade (18+), aviso de nicotina no rodapé e menção à
  RDC 855/2024 da ANVISA, que **proíbe a comercialização de vapes no Brasil**.
  Isso reduz risco, mas não torna a venda legal — a decisão é sua.
- Os números do topo (2.400 pedidos, 4.9 estrelas) e os depoimentos são exemplos.
  Troque por dados reais antes de publicar; propaganda enganosa é problema de verdade.
- O contador de "pessoas vendo agora" é decorativo. Se não quiser, apague a função
  `liveViewers` em `app.js` e o bloco `.pill` no `index.html`.
