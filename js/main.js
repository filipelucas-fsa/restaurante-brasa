// =============================================
//  BRASA & MASSA — Main script (index.html)
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // --- NAVBAR scroll ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // --- Renderiza produtos ---
  const grid = document.getElementById('produtosGrid');
  let categoriaAtiva = 'todos';

  function renderProdutos(cat) {
    const lista = cat === 'todos'
      ? PRODUTOS
      : PRODUTOS.filter(p => p.categoria === cat);

    grid.innerHTML = lista.map(p => `
      <article class="card" data-id="${p.id}">
        <div class="card__img-wrap">
          <img class="card__img" src="${p.imagem}" alt="${p.nome}" loading="lazy" />
          ${p.destaque ? '<span class="card__tag">🔥 Popular</span>' : ''}
          ${p.categoria === 'pizza' ? '<span class="card__tag card__tag--pizza">Pizza</span>' : ''}
          ${p.categoria === 'bebida' ? '<span class="card__tag card__tag--bebida">Bebida</span>' : ''}
        </div>
        <div class="card__body">
          <h3 class="card__nome">${p.nome}</h3>
          <p class="card__desc">${p.desc}</p>
          <div class="card__footer">
            <span class="card__preco">
              <small>R$</small> ${p.preco.toFixed(2).replace('.', ',')}
            </span>
            <button class="card__btn" onclick="Carrinho.adicionar(${p.id})">
              + Adicionar
            </button>
          </div>
        </div>
      </article>
    `).join('');
  }

  renderProdutos('todos');

  // --- Tabs de categoria ---
  document.querySelectorAll('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      categoriaAtiva = btn.dataset.cat;
      renderProdutos(categoriaAtiva);
    });
  });

});
