// =============================================
//  BRASA & MASSA — Lógica do Checkout
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  renderResumoCheckout();
  setupPagamentoOpcoes();
  setupMascaras();
  setupCepAutoFill();
});

function renderResumoCheckout() {
  const itens = Carrinho.get();
  const resumo = document.getElementById('resumoCheckout');
  if (!resumo) return;

  if (itens.length === 0) {
    window.location.href = 'carrinho.html';
    return;
  }

  const subtotal = Carrinho.subtotal();
  const frete = subtotal >= 60 ? 0 : 8.90;
  const total = subtotal + frete;

  resumo.innerHTML = `
    <h2>Resumo</h2>
    ${itens.map(i => `
      <div class="resumo__linha">
        <span>${i.qtd}x ${i.nome}</span>
        <span>${formatarPreco(i.preco * i.qtd)}</span>
      </div>
    `).join('')}
    <div class="resumo__linha" style="margin-top:0.75rem">
      <span>Subtotal</span>
      <span>${formatarPreco(subtotal)}</span>
    </div>
    <div class="resumo__linha">
      <span>Frete</span>
      <span>${frete === 0 ? 'Grátis 🎉' : formatarPreco(frete)}</span>
    </div>
    <div class="resumo__total">
      <span>Total</span>
      <strong>${formatarPreco(total)}</strong>
    </div>
    <button class="btn btn--primary" onclick="confirmarPedido()" style="width:100%;text-align:center;margin-top:1.5rem;padding:1rem;font-size:1rem">
      Confirmar Pedido ✓
    </button>
  `;
}

// Troca campos conforme método de pagamento
function setupPagamentoOpcoes() {
  const opcoes = document.querySelectorAll('.pagamento-opcao');
  opcoes.forEach(opcao => {
    opcao.addEventListener('click', () => {
      opcoes.forEach(o => o.classList.remove('active'));
      opcao.classList.add('active');

      const valor = opcao.querySelector('input').value;
      document.getElementById('camposCartao').style.display  = valor === 'cartao' ? 'block' : 'none';
      document.getElementById('camposPix').style.display     = valor === 'pix'    ? 'block' : 'none';
      document.getElementById('camposDinheiro').style.display= valor === 'dinheiro'? 'block' : 'none';
    });
  });
}

// Máscaras simples
function setupMascaras() {
  const numCartao = document.getElementById('numCartao');
  if (numCartao) {
    numCartao.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 16);
      e.target.value = v.replace(/(\d{4})(?=\d)/g, '$1 ');
    });
  }

  const validade = document.getElementById('validade');
  if (validade) {
    validade.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length >= 3) v = v.slice(0,2) + '/' + v.slice(2,4);
      e.target.value = v;
    });
  }

  const cepInput = document.getElementById('cepCheckout');
  if (cepInput) {
    cepInput.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length > 5) v = v.slice(0,5) + '-' + v.slice(5,8);
      e.target.value = v;
    });
  }
}

// Auto-preenche endereço pelo CEP (API ViaCEP gratuita)
function setupCepAutoFill() {
  const cepInput = document.getElementById('cepCheckout');
  if (!cepInput) return;

  cepInput.addEventListener('blur', async () => {
    const cep = cepInput.value.replace(/\D/g, '');
    if (cep.length !== 8) return;

    try {
      // TODO (backend): integrar com API de frete real aqui
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await res.json();
      if (data.erro) return;

      document.getElementById('rua').value    = data.logradouro || '';
      document.getElementById('bairro').value = data.bairro || '';
      document.getElementById('numero').focus();
    } catch (e) {
      console.warn('Erro ao buscar CEP:', e);
    }
  });
}

// Valida e confirma pedido
function confirmarPedido() {
  const nome = document.getElementById('nomeCliente')?.value.trim();
  const tel  = document.getElementById('telefone')?.value.trim();
  const cep  = document.getElementById('cepCheckout')?.value.trim();
  const num  = document.getElementById('numero')?.value.trim();

  if (!nome || !tel || !cep || !num) {
    mostrarToast('Preencha todos os campos obrigatórios!');
    return;
  }

  // Gera número de pedido simulado
  const numPedido = 'BM-' + Date.now().toString().slice(-6);
  localStorage.setItem('brasa_ultimo_pedido', numPedido);

  // TODO (backend): aqui você enviaria os dados para sua API
  // const pedido = {
  //   itens: Carrinho.get(),
  //   total: Carrinho.subtotal(),
  //   cliente: { nome, telefone: tel, endereco: { cep, numero: num } },
  //   pagamento: document.querySelector('.pagamento-opcao.active input').value
  // };
  // await fetch('/api/pedidos', { method: 'POST', body: JSON.stringify(pedido) });

  Carrinho.limpar();
  window.location.href = 'confirmacao.html';
}
