// =============================================
//  BRASA & MASSA — Gerenciador de Carrinho
//  Armazena pedido em localStorage
//  TODO (backend): sincronizar carrinho com sessão do usuário via API
// =============================================

const Carrinho = {

  // Retorna o carrinho atual do localStorage
  get() {
    return JSON.parse(localStorage.getItem('brasa_carrinho') || '[]');
  },

  // Salva o carrinho no localStorage
  save(itens) {
    localStorage.setItem('brasa_carrinho', JSON.stringify(itens));
    this.atualizarContador();
  },

  // Adiciona item ou incrementa quantidade
  adicionar(produtoId) {
    const produto = PRODUTOS.find(p => p.id === produtoId);
    if (!produto) return;

    const itens = this.get();
    const idx = itens.findIndex(i => i.id === produtoId);

    if (idx >= 0) {
      itens[idx].qtd += 1;
    } else {
      itens.push({ ...produto, qtd: 1 });
    }

    this.save(itens);
    mostrarToast(`${produto.nome} adicionado! 🔥`);
  },

  // Remove item completamente
  remover(produtoId) {
    const itens = this.get().filter(i => i.id !== produtoId);
    this.save(itens);
  },

  // Altera quantidade (mínimo 1)
  alterarQtd(produtoId, delta) {
    const itens = this.get();
    const idx = itens.findIndex(i => i.id === produtoId);
    if (idx < 0) return;

    itens[idx].qtd = Math.max(1, itens[idx].qtd + delta);
    this.save(itens);
  },

  // Retorna subtotal
  subtotal() {
    return this.get().reduce((acc, i) => acc + i.preco * i.qtd, 0);
  },

  // Retorna total de itens
  totalItens() {
    return this.get().reduce((acc, i) => acc + i.qtd, 0);
  },

  // Limpa o carrinho
  limpar() {
    localStorage.removeItem('brasa_carrinho');
    this.atualizarContador();
  },

  // Atualiza badge do carrinho na navbar
  atualizarContador() {
    const contadores = document.querySelectorAll('#cartCount');
    const total = this.totalItens();
    contadores.forEach(el => {
      el.textContent = total;
      el.style.display = total > 0 ? 'flex' : 'none';
    });
  }
};

// Toast de notificação
function mostrarToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// Inicializa contador ao carregar qualquer página
document.addEventListener('DOMContentLoaded', () => Carrinho.atualizarContador());
