/* =========================================================
   POD CLUB — app.js
   ---------------------------------------------------------
   👉 EDITE APENAS O BLOCO "CONFIG" ABAIXO PARA PERSONALIZAR
   ========================================================= */

const CONFIG = {
  /* ---- Identidade ---- */
  marca:        'POD CLUB',

  /* ---- WhatsApp (só números: DDI + DDD + número) ---- */
  whatsapp:     '5511999999999',
  instagram:    'https://instagram.com/seu_perfil',

  /* ---- Pix ----
     chave: CPF, CNPJ, e-mail, telefone (+5511...) ou chave aleatória
     recebedor: nome de quem recebe (máx. 25 caracteres, sem acento)
     cidade: cidade do recebedor (máx. 15 caracteres, sem acento)     */
  pix: {
    chave:      'sua-chave-pix@email.com',
    recebedor:  'SEU NOME AQUI',
    cidade:     'SAO PAULO'
  },

  /* ---- Entrega ----
     regioes: o cliente escolhe a dele no carrinho e já vê o prazo.
     taxa: null = usa a taxa padrão abaixo. Coloque um número
     (ex.: 25.00) se quiser cobrar frete diferente por região.      */
  entrega: {
    taxa:            15.00,   // taxa padrão de entrega em R$
    gratisAcimaDe:   150.00,  // frete grátis a partir deste valor
    regioes: [
      { id:'capital',  nome:'Capital',             curto:'capital',  prazo:'até 2 dias úteis', taxa:null },
      { id:'interior', nome:'Interior / outros estados', curto:'interior', prazo:'até 4 dias úteis', taxa:null }
    ]
  },

  /* ---- Desconto progressivo ---- */
  desconto: {
    percentual:      5,       // % de desconto
    acimaDe:         200.00   // a partir deste valor de subtotal
  },

  /* ---- Fotos dos produtos ----
     Deixe false enquanto a pasta img/ estiver vazia (o site desenha
     um pod na cor do sabor). Assim que colocar as fotos lá, mude
     para true e as imagens aparecem.                               */
  fotos: true,

  /* Fotos diferentes por modelo (o corpo do V250 é diferente do V55 etc).
     Deixe false enquanto as pastas img/v55, img/v80… estiverem vazias:
     aí todos os modelos mostram a foto geral do sabor.
     Coloque as fotos nas pastas e mude para true.                      */
  fotosPorModelo: true,

  /* Como mostrar o formato do aparelho de cada modelo:
       'inset'     → foto do sabor grande + miniatura do aparelho no canto,
                     que troca junto com o modelo escolhido  (padrão)
       'principal' → o aparelho do modelo vira a foto principal do card
       'off'       → não mostra o formato
     As fotos de aparelho ficam em img/modelos/<modelo>.webp         */
  formatoPorModelo: 'inset'
};

/* =========================================================
   CATÁLOGO
   ---------------------------------------------------------
   MODELOS = as versões do aparelho (puffs + preço).
   SABORES = os sabores, que valem para TODOS os modelos.

   O cliente escolhe o modelo dentro do card do sabor.
   Para tirar um modelo de um sabor específico (acabou o estoque
   daquela combinação), use "semModelos: ['v500']" no sabor.
   Para um preço diferente em um sabor, use "precos: { v500: 190 }".
   ========================================================= */

const MODELOS = [
  { id:'v55',  nome:'V55',  puffs:'5.500',  curto:'5,5K', preco:55,  precoDe:75,  pasta:'img/v55'  },
  { id:'v80',  nome:'V80',  puffs:'8.000',  curto:'8K',   preco:70,  precoDe:95,  pasta:'img/v80'  },
  { id:'v155', nome:'V155', puffs:'15.500', curto:'15,5K',preco:90,  precoDe:120, pasta:'img/v155' },
  { id:'v250', nome:'V250', puffs:'25.000', curto:'25K',  preco:110, precoDe:145, pasta:'img/v250' },
  { id:'v400', nome:'V400', puffs:'40.000', curto:'40K',  preco:135, precoDe:175, pasta:'img/v400' },
  { id:'v500', nome:'V500', puffs:'50.000', curto:'50K',  preco:155, precoDe:199, pasta:'img/v500' }
];

/* extensão dos arquivos dentro das pastas de modelo */
const FOTO_EXT = '.webp';

/* modelo que já vem selecionado no card (use um id de MODELOS) */
const MODELO_PADRAO = 'v155';

const SABORES = [
  { id:'banana-cherry',      nome:'Banana Cherry',       cor:'#c82a44', categoria:'frutas', nota:4.9, avaliacoes:52, estoque:12, tag:null,               img:'img/banana-cherry.webp' },
  { id:'banana-ice',         nome:'Banana Ice',          cor:'#e8c45a', categoria:'ice',    nota:4.8, avaliacoes:37, estoque:14, tag:null,               img:'img/banana-ice.webp' },
  { id:'blueberry-lemon',    nome:'Blueberry Lemon',     cor:'#e0b23c', categoria:'frutas', nota:4.9, avaliacoes:44, estoque:10, tag:null,               img:'img/blueberry-lemon.webp' },
  { id:'grape-ice',          nome:'Grape Ice',           cor:'#9b5cc4', categoria:'ice',    nota:5.0, avaliacoes:61, estoque:9,  tag:'mais vendido',     img:'img/grape-ice.webp' },
  { id:'grapefruit-mint',    nome:'Grapefruit Mint',     cor:'#f0674a', categoria:'ice',    nota:4.7, avaliacoes:28, estoque:11, tag:null,               img:'img/grapefruit-mint.webp' },
  { id:'green-apple',        nome:'Green Apple',         cor:'#7dc63f', categoria:'frutas', nota:4.8, avaliacoes:33, estoque:13, tag:null,               img:'img/green-apple.webp' },
  { id:'icy-mint',           nome:'Icy Mint',            cor:'#3ad6c8', categoria:'ice',    nota:4.8, avaliacoes:40, estoque:15, tag:null,               img:'img/icy-mint.webp' },
  { id:'watermelon-ice',     nome:'Watermelon Ice',      cor:'#e8384f', categoria:'ice',    nota:5.0, avaliacoes:58, estoque:8,  tag:'mais vendido',     img:'img/watermelon-ice.webp' },
  { id:'strawberry-kiwi',    nome:'Strawberry Kiwi',     cor:'#e04a63', categoria:'frutas', nota:4.9, avaliacoes:46, estoque:6,  tag:'últimas unidades', img:'img/strawberry-kiwi.webp' },
  { id:'passion-fruit-kiwi', nome:'Passion Fruit Kiwi',  cor:'#d9a62e', categoria:'frutas', nota:4.9, avaliacoes:31, estoque:7,  tag:'novo',             img:'img/passion-fruit-kiwi.webp' }
];

const CATEGORIAS = [
  { id:'todos',  label:'Todos os sabores' },
  { id:'ice',    label:'❄️ Ice & Menta' },
  { id:'frutas', label:'🍓 Frutas' }
];

const DEPOIMENTOS = [
  { nome:'Lucas M.',    quando:'há 2 dias',    nota:5, texto:'Pedi na segunda e chegou na quinta, direitinho como prometido. Veio lacrado, com selo. Blue Razz é absurdo de bom.' },
  { nome:'Beatriz R.',  quando:'há 5 dias',    nota:5, texto:'Já é a terceira vez que compro. Pix na hora, manda o comprovante e pronto. Atendimento top.' },
  { nome:'Rafael S.',   quando:'há 1 semana',  nota:5, texto:'Tava com medo de ser falsificado, mas é original mesmo. Puxada limpa, bateria durou o esperado.' },
  { nome:'Camila T.',   quando:'há 1 semana',  nota:5, texto:'Veio um com problema na bateria e trocaram no dia seguinte sem enrolação. Virei cliente fiel.' },
  { nome:'Diego A.',    quando:'há 2 semanas', nota:5, texto:'Melhor preço que achei e ainda com frete grátis. Chegou em 3 dias, embalagem discreta, ninguém viu o que era.' },
  { nome:'Ana Paula',   quando:'há 3 semanas', nota:5, texto:'Me ajudaram a escolher o sabor pelo WhatsApp. Peguei o Mint e tá perfeito pro dia a dia.' }
];

const FAQ = [
  { q:'Os produtos são originais?', a:'Sim. Trabalhamos somente com lotes lacrados e com selo de autenticidade verificável no site do fabricante. Se chegar algo fora disso, devolvemos 100% do valor.' },
  { q:'Em quanto tempo chega?', a:'A entrega é full: assim que o Pix é confirmado o pedido é separado e postado em até 1 dia útil. Na capital chega em até 2 dias úteis; no interior e em outros estados, em até 4 dias úteis. Você recebe o código de rastreio no WhatsApp pra acompanhar cada etapa.' },
  { q:'Como sei qual prazo vale pra mim?', a:'No carrinho você escolhe entre Capital e Interior antes de pagar — o prazo aparece ali na hora, junto do valor da entrega, e vai junto no seu pedido pelo WhatsApp.' },
  { q:'Como funciona o pagamento?', a:'Por enquanto trabalhamos só com Pix. Ao finalizar o pedido o site gera o QR Code e o código copia e cola já com o valor exato. Você paga, manda o comprovante no WhatsApp e o pedido entra na separação.' },
  { q:'A embalagem é discreta?', a:'Totalmente. Enviamos em embalagem neutra, sem identificação do conteúdo e sem nome da loja por fora.' },
  { q:'E se o pod vier com defeito?', a:'Fazemos a troca sem custo. Grave um vídeo mostrando o problema, manda no WhatsApp e a gente resolve — o reenvio sai em até 1 dia útil.' },
  { q:'Posso trocar o sabor depois de pagar?', a:'Pode, desde que o pedido ainda não tenha sido postado. É só chamar no WhatsApp com o número do pedido.' },
  { q:'Tem desconto pra quem compra mais?', a:'Tem. Acima de R$ 150 o frete sai de graça, e pra compras em maior quantidade chama no WhatsApp que a gente fecha um valor especial.' }
];

/* =========================================================
   HELPERS
   ========================================================= */

const $  = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

const brl = n => n.toLocaleString('pt-BR', { style:'currency', currency:'BRL' });

const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

const stars = n => '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));

function toast(msg){
  const el = $('#toast'), txt = $('#toastText');
  txt.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('is-on'), 2600);
}

/* =========================================================
   PRELOADER + AGE GATE
   ========================================================= */

window.addEventListener('load', () => {
  setTimeout(() => $('#preloader').classList.add('is-done'), 650);
});

(function ageGate(){
  const gate = $('#agegate');
  let ok = false;
  try { ok = localStorage.getItem('podclub_age') === '1'; } catch(e){}

  if (!ok){
    setTimeout(() => {
      gate.hidden = false;
      document.body.classList.add('is-locked');
    }, 900);
  }

  gate.addEventListener('click', e => {
    const btn = e.target.closest('[data-age]');
    if (!btn) return;
    if (btn.dataset.age === 'yes'){
      try { localStorage.setItem('podclub_age', '1'); } catch(e){}
      gate.hidden = true;
      document.body.classList.remove('is-locked');
    } else {
      gate.innerHTML = '<div class="agegate__card"><div class="agegate__glow"></div>' +
        '<h2>Acesso restrito</h2><p>Este site é destinado apenas a maiores de 18 anos. ' +
        'Obrigado pela visita e volte quando tiver a idade permitida.</p></div>';
    }
  });
})();

/* =========================================================
   LINKS DE CONTATO
   ========================================================= */

const whatsBase = `https://wa.me/${CONFIG.whatsapp}`;

function whatsLink(texto){
  return `${whatsBase}?text=${encodeURIComponent(texto)}`;
}

$('#whatsFab').href   = whatsLink(`Oi! Vim pelo site da ${CONFIG.marca} e queria tirar uma dúvida sobre os sabores.`);
$('#footerWhats').href = $('#whatsFab').href;
$('#footerInsta').href = CONFIG.instagram;
$('#year').textContent = new Date().getFullYear();

/* =========================================================
   HEADER / NAV / CURSOR
   ========================================================= */

const header = $('#header');
addEventListener('scroll', () => {
  header.classList.toggle('is-stuck', scrollY > 10);
}, { passive:true });

const burger = $('#burger'), nav = $('#nav');
burger.addEventListener('click', () => {
  burger.classList.toggle('is-open');
  nav.classList.toggle('is-open');
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A'){
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
  }
});

if (matchMedia('(hover:hover)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const glow = $('#cursorGlow');
  let gx = 0, gy = 0, cx = 0, cy = 0, rodando = false;
  const passo = () => {
    cx += (gx - cx) * 0.14;
    cy += (gy - cy) * 0.14;
    glow.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    // para o loop quando ja chegou: nao segura o compositor acordado a toa
    if (Math.abs(gx - cx) < .5 && Math.abs(gy - cy) < .5){ rodando = false; return; }
    requestAnimationFrame(passo);
  };
  addEventListener('mousemove', e => {
    gx = e.clientX; gy = e.clientY;
    document.body.classList.add('has-cursor');
    if (!rodando){ rodando = true; requestAnimationFrame(passo); }
  }, { passive:true });
}

/* =========================================================
   REVEAL ON SCROLL
   ========================================================= */

const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting){
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    }
  });
}, { threshold:0.12, rootMargin:'0px 0px -40px' });

function observeReveals(){ $$('.reveal:not(.is-in)').forEach(el => io.observe(el)); }

/* =========================================================
   CONTADORES
   ========================================================= */

function animateCounter(el){
  const to = parseFloat(el.dataset.to);
  const dec = parseInt(el.dataset.decimals || '0', 10);
  const sfx = el.dataset.suffix || '';
  const dur = 1500;
  const t0 = performance.now();

  (function step(now){
    const p = Math.min((now - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    let v = to * eased;
    if (dec) v = (v / 10).toFixed(dec);
    else     v = Math.round(v).toLocaleString('pt-BR');
    el.textContent = v + sfx;
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

const ioCount = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting){ animateCounter(en.target); ioCount.unobserve(en.target); }
  });
}, { threshold:0.6 });
$$('.counter').forEach(el => ioCount.observe(el));

/* "pessoas vendo agora" — varia suavemente */
(function liveViewers(){
  const el = $('#liveViewers');
  let n = 28 + Math.floor(Math.random() * 22);
  el.textContent = n;
  setInterval(() => {
    n = Math.max(14, Math.min(72, n + (Math.random() < .5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3))));
    el.textContent = n;
  }, 4200);
})();

/* =========================================================
   MARQUEE DE SABORES
   ========================================================= */

(function marquee(){
  const track = $('#marqueeTrack');
  const itens = SABORES.map(p =>
    `<span class="marquee__item"><i style="background:${p.cor}"></i>${esc(p.nome)}</span>`
  ).join('');
  track.innerHTML = itens + itens; // duplicado para loop contínuo
})();

/* =========================================================
   PRODUTOS
   ========================================================= */

let filtroAtual = 'todos';

/* ---- helpers de sabor × modelo ---- */
const sabor  = id => SABORES.find(s => s.id === id);
const modelo = id => MODELOS.find(m => m.id === id);

/** modelos disponíveis para um sabor */
function modelosDe(sab){
  const fora = sab.semModelos || [];
  return MODELOS.filter(m => !fora.includes(m.id));
}

/** preço de um sabor num modelo (permite override por sabor) */
function precoDe(sab, mod){
  const o = sab.precos && sab.precos[mod.id];
  return (typeof o === 'number') ? o : mod.preco;
}
function precoAntigoDe(sab, mod){
  const o = sab.precosDe && sab.precosDe[mod.id];
  if (typeof o === 'number') return o;
  return (typeof mod.precoDe === 'number') ? mod.precoDe : null;
}

/**
 * Fotos de um sabor num modelo, em ordem de preferência:
 *   1. foto específica declarada no sabor  (imgs: { v250: '...' })
 *   2. img/<modelo>/<sabor>.webp           (convenção de pastas)
 *   3. foto geral do sabor                 (img: '...')
 * A primeira que carregar é a que aparece.
 */
function fotosDe(sab, mod){
  if (!CONFIG.fotos) return [];
  const lista = [];
  if (CONFIG.fotosPorModelo){
    if (sab.imgs && sab.imgs[mod.id]) lista.push(sab.imgs[mod.id]);
    else if (mod.pasta)               lista.push(`${mod.pasta}/${sab.id}${FOTO_EXT}`);
  }
  if (CONFIG.formatoPorModelo === 'principal') lista.push(fotoDoAparelho(mod));
  if (sab.img) lista.push(sab.img);
  return lista;
}

/** foto do aparelho (sem sabor) daquele modelo */
const fotoDoAparelho = mod => `img/modelos/${mod.id}${FOTO_EXT}`;

/** o recorte do aparelho aparece inteiro, não cortado */
const ehRecorte = src => String(src || '').indexOf('/modelos/') !== -1;

/** monta a tag <img> com a cascata de alternativas */
function fotoHTML(sab, mod, cls, alt){
  const fotos = fotosDe(sab, mod);
  if (!fotos.length) return '';
  const resto = fotos.slice(1);
  return `<img class="${cls}" src="${esc(fotos[0])}"
    data-fallbacks="${esc(JSON.stringify(resto))}"
    width="600" height="600"
    alt="${esc(alt)}" loading="lazy" decoding="async" fetchpriority="low">`;
}

/** id de carrinho = sabor + modelo */
const skuId   = (saborId, modeloId) => `${saborId}__${modeloId}`;
const skuParts = sku => {
  const [s, m] = String(sku).split('__');
  return { sab: sabor(s), mod: modelo(m) };
};
const skuValido = sku => {
  const { sab, mod } = skuParts(sku);
  return !!(sab && mod && modelosDe(sab).some(x => x.id === mod.id));
};

/** modelo selecionado em cada card */
const modeloSel = {};
SABORES.forEach(s => {
  const disp = modelosDe(s);
  modeloSel[s.id] = disp.some(m => m.id === MODELO_PADRAO) ? MODELO_PADRAO : disp[0].id;
});

function cardHTML(sab){
  const mods = modelosDe(sab);
  const mod  = modelo(modeloSel[sab.id]);
  const preco = precoDe(sab, mod);
  const velho = precoAntigoDe(sab, mod);
  const off   = velho ? Math.round((1 - preco / velho) * 100) : 0;

  let tag = '';
  if (sab.tag === 'últimas unidades') tag = `<span class="card__tag card__tag--low">últimas ${sab.estoque}</span>`;
  else if (sab.tag)                   tag = `<span class="card__tag">${esc(sab.tag)}</span>`;
  else if (off >= 15)                 tag = `<span class="card__tag card__tag--off">-${off}%</span>`;

  const chips = mods.map(m => `
    <button class="vchip${m.id === mod.id ? ' is-active' : ''}"
            data-modelo="${esc(m.id)}" data-sabor="${esc(sab.id)}"
            title="${esc(m.nome)} · ${esc(m.puffs)} puffs">
      ${esc(m.nome)}<i>${esc(m.curto)}</i>
    </button>`).join('');

  return `
  <article class="card" style="--accent:${sab.cor}" data-cat="${sab.categoria}" data-sabor-card="${esc(sab.id)}">
    <div class="card__glow"></div>
    ${tag}
    <div class="card__media">
      <div class="card__rings"></div>
      <div class="pod"><span class="pod__puffs">${esc(mod.curto)}</span></div>
      ${fotoHTML(sab, mod, 'card__photo', `Ignite ${sab.nome} ${mod.nome}`)}
      ${CONFIG.formatoPorModelo === 'inset' ? `<img class="card__inset" data-inset src="${esc(fotoDoAparelho(mod))}" width="260" height="260" alt="Formato do Ignite ${esc(mod.nome)}" loading="lazy" decoding="async" fetchpriority="low">` : ''}
      <span class="card__model" data-model-badge>${esc(mod.nome)}</span>
    </div>
    <div class="card__body">
      <span class="card__flavor">Ignite</span>
      <h3 class="card__name">${esc(sab.nome)}</h3>

      <div class="card__rating">
        <span class="stars">${stars(sab.nota)}</span>
        <b>${sab.nota.toFixed(1)}</b><span>(${sab.avaliacoes})</span>
      </div>

      <div class="vchips" role="group" aria-label="Escolha o modelo">${chips}</div>
      <span class="card__puffs" data-puffs>${esc(mod.puffs)} puffs · ${esc(mod.nome)}</span>

      <span class="card__stock">${sab.estoque <= 6 ? `restam <b>${sab.estoque}</b> unidades` : '&nbsp;'}</span>
      <div class="card__foot">
        <div class="price">
          <span class="price__old" data-old>${velho ? brl(velho) : '&nbsp;'}</span>
          <span class="price__now" data-now>${brl(preco)}</span>
        </div>
        <button class="add" data-add="${esc(skuId(sab.id, mod.id))}" aria-label="Adicionar ${esc(sab.nome)} ao carrinho">+</button>
      </div>
    </div>
  </article>`;
}

/** troca o modelo de um card sem re-renderizar a lista toda */
function trocarModelo(saborId, modeloId){
  const sab = sabor(saborId), mod = modelo(modeloId);
  if (!sab || !mod) return;
  modeloSel[saborId] = modeloId;

  const card = $(`[data-sabor-card="${saborId}"]`);
  if (!card) return;

  $$('.vchip', card).forEach(c => c.classList.toggle('is-active', c.dataset.modelo === modeloId));

  const preco = precoDe(sab, mod);
  const velho = precoAntigoDe(sab, mod);
  $('[data-now]', card).textContent  = brl(preco);
  $('[data-old]', card).innerHTML    = velho ? brl(velho) : '&nbsp;';
  $('[data-puffs]', card).textContent = `${mod.puffs} puffs · ${mod.nome}`;
  $('.pod__puffs', card).textContent = mod.curto;

  const badge = $('[data-model-badge]', card);
  if (badge) badge.textContent = mod.nome;

  trocarFotoDoCard(card, sab, mod);

  const inset = $('[data-inset]', card);
  if (inset){
    inset.classList.remove('is-swap'); void inset.offsetWidth; inset.classList.add('is-swap');
    inset.hidden = false;
    inset.alt = `Formato do Ignite ${mod.nome}`;
    inset.src = fotoDoAparelho(mod);
  }

  const add = $('.add', card);
  add.dataset.add = skuId(saborId, modeloId);
  add.classList.remove('is-pulse'); void add.offsetWidth; add.classList.add('is-pulse');

  atualizarBotoesAdd();
}

/** troca (ou recria) a foto do card ao mudar de modelo */
function trocarFotoDoCard(card, sab, mod){
  const fotos = fotosDe(sab, mod);
  const media = $('.card__media', card);
  let img = $('.card__photo', card);

  if (!fotos.length){ if (img) img.remove(); return; }

  if (!img){
    media.insertAdjacentHTML('beforeend', fotoHTML(sab, mod, 'card__photo', `Ignite ${sab.nome} ${mod.nome}`));
    img = $('.card__photo', card);
    prepararFoto(img);
    return;
  }

  img.dataset.fallbacks = JSON.stringify(fotos.slice(1));
  img.alt = `Ignite ${sab.nome} ${mod.nome}`;
  img.classList.remove('is-swap'); void img.offsetWidth; img.classList.add('is-swap');
  img.src = fotos[0];
  img.classList.toggle('is-cutout', ehRecorte(fotos[0]));
}

document.addEventListener('click', e => {
  const chip = e.target.closest('[data-modelo]');
  if (chip) trocarModelo(chip.dataset.sabor, chip.dataset.modelo);
});

function renderProdutos(){
  const lista = filtroAtual === 'todos'
    ? SABORES
    : SABORES.filter(s => s.categoria === filtroAtual);

  const wrap = $('#products');
  wrap.innerHTML = lista.map(cardHTML).join('');
  $$('.card', wrap).forEach((c, i) => c.style.animationDelay = `${i * 45}ms`);
  $('#productsEmpty').hidden = lista.length > 0;
  bindTilt();
  bindPhotoFallback(wrap);
  atualizarBotoesAdd();
}

/* Foto não encontrada: tenta a próxima da lista; no fim, pod desenhado */
function bindPhotoFallback(ctx){
  $$('.card__photo, .citem__photo', ctx).forEach(prepararFoto);
  prepararInsets(ctx);
}

function prepararInsets(ctx){
  $$('[data-inset]', ctx).forEach(img => {
    if (img._insetReady) return;
    img._insetReady = true;
    img.addEventListener('error', () => { img.hidden = true; });
    img.addEventListener('load',  () => { img.hidden = false; });
    if (img.complete && img.naturalWidth === 0) img.hidden = true;
  });
}

function prepararFoto(img){
  if (img._fbReady) return;
  img._fbReady = true;
  const marcar = () => img.classList.toggle('is-cutout', ehRecorte(img.getAttribute('src')));
  marcar();
  img.addEventListener('load', marcar);
  img.addEventListener('error', () => {
    let resto = [];
    try { resto = JSON.parse(img.dataset.fallbacks || '[]'); } catch(e){}
    const proxima = resto.shift();
    if (proxima){
      img.dataset.fallbacks = JSON.stringify(resto);
      img.src = proxima;
    } else {
      img.remove();
    }
  });
  if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event('error'));
}

function renderFiltros(){
  $('#filters').innerHTML = CATEGORIAS.map(c =>
    `<button class="chip${c.id === filtroAtual ? ' is-active' : ''}" data-filter="${c.id}">${c.label}</button>`
  ).join('');
}

document.addEventListener('click', e => {
  const chip = e.target.closest('[data-filter]');
  if (chip){
    filtroAtual = chip.dataset.filter;
    renderFiltros();
    renderProdutos();
  }
  if (e.target.closest('[data-filter-reset]')){
    filtroAtual = 'todos';
    renderFiltros();
    renderProdutos();
  }
});

/* tilt 3D nos cards */
function bindTilt(){
  if (!matchMedia('(hover:hover)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  $$('.card').forEach(card => {
    let r = null, px = 0, py = 0, agendado = false;
    const pintar = () => {
      agendado = false;
      card.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateY(-6px)`;
    };
    card.addEventListener('mouseenter', () => { r = card.getBoundingClientRect(); }, { passive:true });
    card.addEventListener('mousemove', e => {
      if (!r) r = card.getBoundingClientRect();   // rect medido 1x, nao a cada evento
      px = (e.clientX - r.left) / r.width  - .5;
      py = (e.clientY - r.top)  / r.height - .5;
      if (!agendado){ agendado = true; requestAnimationFrame(pintar); }  // 1 escrita por frame
    }, { passive:true });
    card.addEventListener('mouseleave', () => { r = null; card.style.transform = ''; }, { passive:true });
  });
}

/* =========================================================
   DEPOIMENTOS + FAQ
   ========================================================= */

(function renderReviews(){
  const cores = ['#7c4dff','#ff3fa4','#19e3ff','#ffa62b','#2bff88','#ff6b3d'];
  $('#reviews').innerHTML = DEPOIMENTOS.map((d, i) => `
    <article class="review reveal">
      <div class="review__top">
        <div class="avatar" style="background:${cores[i % cores.length]}">${esc(d.nome[0])}</div>
        <div class="review__who"><b>${esc(d.nome)}</b><span>${esc(d.quando)}</span></div>
      </div>
      <span class="stars">${stars(d.nota)}</span>
      <p>“${esc(d.texto)}”</p>
      <span class="review__verified">✓ compra verificada</span>
    </article>`).join('');
})();

(function renderFaq(){
  $('#faqList').innerHTML = FAQ.map((f, i) => `
    <div class="faq__item reveal">
      <button class="faq__q" aria-expanded="false" data-faq="${i}">
        ${esc(f.q)} <i>+</i>
      </button>
      <div class="faq__a"><p>${esc(f.a)}</p></div>
    </div>`).join('');

  $('#faqList').addEventListener('click', e => {
    const btn = e.target.closest('[data-faq]');
    if (!btn) return;
    const item = btn.closest('.faq__item');
    const body = $('.faq__a', item);
    const open = item.classList.contains('is-open');

    $$('.faq__item.is-open').forEach(o => {
      o.classList.remove('is-open');
      $('.faq__a', o).style.maxHeight = '';
      $('.faq__q', o).setAttribute('aria-expanded', 'false');
    });

    if (!open){
      item.classList.add('is-open');
      body.style.maxHeight = body.scrollHeight + 'px';
      btn.setAttribute('aria-expanded', 'true');
    }
  });
})();

/* =========================================================
   CARRINHO
   ========================================================= */

let cart = [];
try { cart = JSON.parse(localStorage.getItem('podclub_cart') || '[]'); } catch(e){ cart = []; }
// o carrinho vem do localStorage, ou seja, do lado do cliente: sanear sempre
cart = cart
  .filter(i => i && skuValido(i.id))
  .map(i => {
    const { sab } = skuParts(i.id);
    const q = Math.floor(Number(i.qtd));
    return { id: i.id, qtd: Math.min(Math.max(Number.isFinite(q) ? q : 0, 0), sab.estoque) };
  })
  .filter(i => i.qtd > 0);

const saveCart = () => { try { localStorage.setItem('podclub_cart', JSON.stringify(cart)); } catch(e){} };
saveCart();   // regrava ja saneado

const cartCount = () => cart.reduce((s, i) => s + i.qtd, 0);
const cartSubtotal = () => cart.reduce((s, i) => {
  const { sab, mod } = skuParts(i.id);
  return s + precoDe(sab, mod) * i.qtd;
}, 0);

/* ---- região de entrega escolhida pelo cliente ---- */
const REGIOES = CONFIG.entrega.regioes;
let regiaoId = REGIOES[0].id;
try {
  const salva = localStorage.getItem('podclub_regiao');
  if (salva && REGIOES.some(r => r.id === salva)) regiaoId = salva;
} catch(e){}

const regiao = () => REGIOES.find(r => r.id === regiaoId) || REGIOES[0];

function setRegiao(id){
  if (!REGIOES.some(r => r.id === id)) return;
  regiaoId = id;
  try { localStorage.setItem('podclub_regiao', id); } catch(e){}
  renderRegioes();
  renderCart();
}

function shippingFor(sub){
  if (sub === 0) return null;
  if (sub >= CONFIG.entrega.gratisAcimaDe) return 0;
  const t = regiao().taxa;
  return (typeof t === 'number') ? t : CONFIG.entrega.taxa;
}

/** Desconto progressivo: X% a partir de Y reais de subtotal */
function discountFor(sub){
  const d = CONFIG.desconto;
  if (!d || !d.percentual || sub < d.acimaDe) return 0;
  return Math.round(sub * d.percentual) / 100;
}

/** Resumo completo do pedido */
function orderSummary(){
  const sub   = cartSubtotal();
  const desc  = discountFor(sub);
  const ship  = shippingFor(sub) || 0;
  return { sub, desc, ship, total: sub - desc + ship };
}

function addToCart(id){
  if (!skuValido(id)) return;
  const { sab, mod } = skuParts(id);
  const item = cart.find(i => i.id === id);
  const atual = item ? item.qtd : 0;

  if (atual >= sab.estoque){
    toast(`Só temos ${sab.estoque} un. de ${sab.nome} ${mod.nome} 😕`);
    return;
  }
  if (item) item.qtd++;
  else cart.push({ id, qtd:1 });

  saveCart(); renderCart();
  toast(`${sab.nome} ${mod.nome} adicionado ✓`);

  const btn = $('#cartBtn');
  btn.classList.remove('is-bump');
  void btn.offsetWidth;
  btn.classList.add('is-bump');
}

function changeQty(id, delta){
  const item = cart.find(i => i.id === id);
  if (!item) return;
  const { sab } = skuParts(id);
  const novo = item.qtd + delta;

  if (novo > sab.estoque){ toast(`Estoque máximo: ${sab.estoque} un.`); return; }
  if (novo <= 0) cart = cart.filter(i => i.id !== id);
  else item.qtd = novo;

  saveCart(); renderCart();
}

function renderCart(){
  const count = cartCount();
  const sub   = cartSubtotal();
  const ship  = shippingFor(sub);
  const desc  = discountFor(sub);

  /* badge */
  const badge = $('#cartCount');
  badge.textContent = count;
  badge.classList.toggle('is-on', count > 0);

  /* drawer vazio */
  $('#drawer').classList.toggle('is-empty', count === 0);

  /* itens */
  $('#cartItems').innerHTML = cart.map(i => {
    const { sab, mod } = skuParts(i.id);
    return `
    <div class="citem" style="--accent:${sab.cor}">
      <div class="citem__thumb"><i></i>${fotoHTML(sab, mod, 'citem__photo', '')}</div>
      <div>
        <div class="citem__name">${esc(sab.nome)}</div>
        <div class="citem__sub">Ignite ${esc(mod.nome)} · ${esc(mod.puffs)} puffs</div>
        <div class="citem__price">${brl(precoDe(sab, mod) * i.qtd)}</div>
      </div>
      <div class="qty">
        <button data-qty="-1" data-id="${esc(i.id)}" aria-label="Diminuir">−</button>
        <span>${i.qtd}</span>
        <button data-qty="1" data-id="${esc(i.id)}" aria-label="Aumentar">+</button>
      </div>
    </div>`;
  }).join('');

  /* totais */
  const total = sub - desc + (ship || 0);
  $('#cartSubtotal').textContent = brl(sub);
  $('#cartShipping').textContent = ship === null ? '—' : (ship === 0 ? 'Grátis 🎉' : brl(ship));
  $('#cartPrazo').textContent    = `${regiao().nome} · ${regiao().prazo}`;
  $('#cartTotal').textContent    = brl(total);

  $('#cartDiscountRow').hidden     = desc <= 0;
  $('#cartDiscount').textContent   = '− ' + brl(desc);
  $('#cartDiscountLabel').textContent = `Desconto ${CONFIG.desconto.percentual}%`;

  renderLadder(sub);
  bindPhotoFallback($('#cartItems'));

  /* barra mobile */
  const mb = $('#mobileBar');
  mb.classList.toggle('is-on', count > 0);
  $('#mobileBarCount').textContent = count === 1 ? '1 item' : `${count} itens`;
  $('#mobileBarTotal').textContent = brl(total);

  atualizarBotoesAdd();
}

/* botões "+" desabilitados quando a combinação atinge o estoque */
function atualizarBotoesAdd(){
  $$('[data-add]').forEach(b => {
    const sku = b.dataset.add;
    if (!skuValido(sku)) return;
    const { sab } = skuParts(sku);
    const it = cart.find(i => i.id === sku);
    b.disabled = !!it && it.qtd >= sab.estoque;
  });
}

/* ---- seletor de região no carrinho ---- */
function renderRegioes(){
  const wrap = $('#regioes');
  if (!wrap) return;
  wrap.innerHTML = REGIOES.map(r => `
    <button class="regiao${r.id === regiaoId ? ' is-active' : ''}" data-regiao="${esc(r.id)}">
      <b>${esc(r.nome)}</b>
      <span>${esc(r.prazo)}</span>
    </button>`).join('');
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-regiao]');
  if (b) setRegiao(b.dataset.regiao);
});

/* ---- escada de benefícios (frete grátis → desconto) ---- */
function renderLadder(sub){
  const alvoFrete = CONFIG.entrega.gratisAcimaDe;
  const alvoDesc  = CONFIG.desconto.acimaDe;
  const teto      = Math.max(alvoFrete, alvoDesc);

  const temFrete = sub >= alvoFrete;
  const temDesc  = sub >= alvoDesc;

  let txt;
  if (!temFrete)      txt = `Falta <b>${brl(alvoFrete - sub)}</b> pro <b>frete grátis</b>`;
  else if (!temDesc)  txt = `🎉 Frete grátis liberado! Falta <b>${brl(alvoDesc - sub)}</b> pra ganhar <b>${CONFIG.desconto.percentual}% OFF</b>`;
  else                txt = `🔥 Você tem <b>frete grátis + ${CONFIG.desconto.percentual}% de desconto</b>`;

  $('#freeshipText').innerHTML  = txt;
  $('#freeshipBar').style.width = Math.min(100, (sub / teto) * 100) + '%';

  const m1 = $('#ladderMark1'), m2 = $('#ladderMark2');
  m1.style.left = (alvoFrete / teto) * 100 + '%';
  m2.style.left = (alvoDesc  / teto) * 100 + '%';
  m1.classList.toggle('is-hit', temFrete);
  m2.classList.toggle('is-hit', temDesc);
  m1.dataset.label = 'frete grátis';
  m2.dataset.label = `${CONFIG.desconto.percentual}% OFF`;
}

document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) addToCart(add.dataset.add);

  const q = e.target.closest('[data-qty]');
  if (q) changeQty(q.dataset.id, parseInt(q.dataset.qty, 10));
});

/* ---- abrir / fechar drawer ---- */
const drawer = $('#drawer'), overlay = $('#overlay');

function openDrawer(){
  drawer.classList.add('is-open');
  overlay.classList.add('is-on');
  document.body.classList.add('is-locked');
}
function closeDrawer(){
  drawer.classList.remove('is-open');
  overlay.classList.remove('is-on');
  document.body.classList.remove('is-locked');
}

$('#cartBtn').addEventListener('click', openDrawer);
$('#drawerClose').addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);
$('#mobileBarBtn').addEventListener('click', openDrawer);
document.addEventListener('click', e => {
  if (e.target.closest('[data-close-drawer]')) closeDrawer();
});
addEventListener('keydown', e => {
  if (e.key === 'Escape'){ closeDrawer(); closePix(); }
});

/* =========================================================
   PIX — gerador de BR Code (EMV / copia e cola)
   ========================================================= */

/** Monta um campo EMV: id + tamanho (2 dígitos) + valor */
function emv(id, value){
  const v = String(value);
  return id + String(v.length).padStart(2, '0') + v;
}

/** CRC16-CCITT (FALSE) — polinômio 0x1021, inicial 0xFFFF */
function crc16(str){
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++){
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++){
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      crc &= 0xFFFF;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/** Remove acentos e caracteres não suportados pelo BR Code */
function sanitize(str, max){
  return String(str)
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^A-Za-z0-9 .\-]/g, '')
    .trim()
    .slice(0, max)
    .toUpperCase();
}

/**
 * Gera o payload Pix (BR Code estático com valor).
 * @param {{chave:string, nome:string, cidade:string, valor:number, txid:string}} o
 */
function pixPayload({ chave, nome, cidade, valor, txid }){
  const gui   = emv('00', 'br.gov.bcb.pix');
  const key   = emv('01', chave);
  const conta = emv('26', gui + key);

  const tx    = emv('62', emv('05', sanitize(txid, 25).replace(/[^A-Z0-9]/g, '') || '***'));

  let payload =
      emv('00', '01') +
      emv('01', '11') +            // 11 = QR reutilizável (evita "QR já utilizado" em releitura)
      conta +
      emv('52', '0000') +          // categoria do comerciante
      emv('53', '986') +           // BRL
      emv('54', valor.toFixed(2)) +
      emv('58', 'BR') +
      emv('59', sanitize(nome, 25)   || 'RECEBEDOR') +
      emv('60', sanitize(cidade, 15) || 'SAO PAULO') +
      tx;

  payload += '6304';
  return payload + crc16(payload);
}

/* =========================================================
   CHECKOUT (modal)
   ========================================================= */

const pixModal = $('#pixModal');
let pedidoAtual = null;

function openPix(){
  if (cartCount() === 0){ toast('Seu carrinho está vazio 🛒'); return; }
  pixModal.hidden = false;
  document.body.classList.add('is-locked');
  showStep(1);
}
function closePix(){
  pixModal.hidden = true;
  if (!drawer.classList.contains('is-open')) document.body.classList.remove('is-locked');
}
function showStep(n){
  $$('.modal__step', pixModal).forEach(s => s.hidden = (+s.dataset.step !== n));
}

$('#checkoutBtn').addEventListener('click', () => { closeDrawer(); openPix(); });
$('#pixClose').addEventListener('click', closePix);
$('#pixBack').addEventListener('click', () => showStep(1));
pixModal.addEventListener('click', e => { if (e.target === pixModal) closePix(); });

/* ---- máscara simples de telefone ---- */
$('input[name="fone"]').addEventListener('input', e => {
  let v = e.target.value.replace(/\D/g, '').slice(0, 11);
  if (v.length > 6)      v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
  else if (v.length > 2) v = `(${v.slice(0,2)}) ${v.slice(2)}`;
  else if (v.length > 0) v = `(${v}`;
  e.target.value = v;
});

/* ---- submit ---- */
$('#pixForm').addEventListener('submit', e => {
  e.preventDefault();
  const f    = e.target;
  const erro = $('#formError');
  erro.hidden = true;

  const dados = {
    nome:        f.nome.value.trim(),
    fone:        f.fone.value.trim(),
    endereco:    f.endereco.value.trim(),
    complemento: f.complemento.value.trim()
  };

  const faltando = [];
  if (dados.nome.length < 3)                      faltando.push('nome');
  if (dados.fone.replace(/\D/g,'').length < 10)   faltando.push('WhatsApp');
  if (dados.endereco.length < 6)                  faltando.push('endereço');

  $$('input', f).forEach(i => i.classList.remove('is-invalid'));
  if (faltando.length){
    erro.textContent = `Preencha corretamente: ${faltando.join(', ')}.`;
    erro.hidden = false;
    if (faltando.includes('nome'))     f.nome.classList.add('is-invalid');
    if (faltando.includes('WhatsApp')) f.fone.classList.add('is-invalid');
    if (faltando.includes('endereço')) f.endereco.classList.add('is-invalid');
    return;
  }

  gerarPedido(dados);
  showStep(2);
  pixModal.scrollTop = 0;
});

function gerarPedido(dados){
  const { sub, desc, ship, total } = orderSummary();
  const num = 'PC' + Date.now().toString().slice(-6);

  const itens = cart.map(i => {
    const { sab, mod } = skuParts(i.id);
    return `• ${i.qtd}x ${sab.nome} — Ignite ${mod.nome} (${mod.puffs} puffs) — ${brl(precoDe(sab, mod) * i.qtd)}`;
  }).join('\n');

  const payload = pixPayload({
    chave:  CONFIG.pix.chave,
    nome:   CONFIG.pix.recebedor,
    cidade: CONFIG.pix.cidade,
    valor:  total,
    txid:   num
  });

  pedidoAtual = { num, dados, itens, sub, desc, ship, total, payload };

  /* --- preenche a etapa 2 --- */
  $('#pixAmount').textContent   = brl(total);
  $('#pixReceiver').textContent = CONFIG.pix.recebedor;
  $('#pixKey').textContent      = CONFIG.pix.chave;
  $('#pixPayload').value        = payload;

  /* QR Code */
  const box = $('#pixQr');
  box.innerHTML = '';
  try {
    if (!window.QRCode) throw new Error('lib ausente');
    new QRCode(box, {
      text: payload,
      width: 320,
      height: 320,
      colorDark: '#000000',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
    $('#pixQrFallback').hidden = true;
  } catch(err){
    box.hidden = true;
    $('#pixQrFallback').hidden = false;
  }

  /* link do WhatsApp */
  const msg =
`*NOVO PEDIDO ${num}* — ${CONFIG.marca}

*Itens:*
${itens}

Subtotal: ${brl(sub)}${desc > 0 ? `
Desconto ${CONFIG.desconto.percentual}%: -${brl(desc)}` : ''}
Entrega (${regiao().nome}): ${ship === 0 ? 'Grátis' : brl(ship)}
Prazo: ${regiao().prazo}
*TOTAL: ${brl(total)}*

*Cliente:* ${dados.nome}
*WhatsApp:* ${dados.fone}
*Endereço:* ${dados.endereco}${dados.complemento ? ` — ${dados.complemento}` : ''}

Já fiz o Pix, segue o comprovante 👇`;

  $('#pixWhats').href = whatsLink(msg);
}

/* ---- copiar código Pix ---- */
$('#pixCopy').addEventListener('click', async () => {
  const ta = $('#pixPayload');
  try {
    await navigator.clipboard.writeText(ta.value);
  } catch(e){
    ta.select(); document.execCommand('copy');
  }
  toast('Código Pix copiado ✓ cole no seu banco');
  $('#pixCopy').textContent = 'Copiado ✓';
  setTimeout(() => $('#pixCopy').textContent = 'Copiar código Pix', 2200);
});

/* =========================================================
   BOOT
   ========================================================= */

renderFiltros();
renderProdutos();
renderRegioes();
renderCart();
observeReveals();


/* =========================================================
   PERFORMANCE: pausa animacao do que esta fora da tela
   ========================================================= */
(function pausarForaDaTela(){
  if (!('IntersectionObserver' in window)) return;
  const alvos = document.querySelectorAll('.hero, .marquee, .perks, .catalogo, .vantagens, .reviews, .cta-band, .faq, .footer, section');
  if (!alvos.length) return;
  const obs = new IntersectionObserver(ents => {
    ents.forEach(en => en.target.classList.toggle('is-parado', !en.isIntersecting));
  }, { rootMargin: '120px 0px' });
  // nao marca nada de saida: se o observer falhar, tudo continua animando
  alvos.forEach(el => obs.observe(el));
})();
