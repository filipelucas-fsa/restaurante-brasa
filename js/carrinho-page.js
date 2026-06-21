// =============================================
//  BRASA & MASSA — Lógica da página Carrinho
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  renderCarrinho();
});

function renderCarrinho() {
  const layout = document.getElementById('carrinhoLayout');
  const itens = Carrinho.get();

  if (itens.length === 0) {
    layout.innerHTML = `
      <div class="carrinho-vazio">
        <p>Seu carrinho está vazio 😔</p>
        <a href="../index.html#cardapio" class="btn btn--primary">Ver Cardápio</a>
      </div>
    `;
    return;
  }

  const subtotal = Carrinho.subtotal();
  const freteBase = subtotal >= 60 ? 0 : 8.90;

  layout.innerHTML = `
    <div class="itens-lista" id="itenslista">
      ${itens.map(item => `
        <div class="item-carrinho" id="item-${item.id}">
          <div class="item-carrinho__img">
            <div class="item-carrinho__img-placeholder">${item.emoji}</div>
          </div>
          <div class="item-carrinho__info">
            <h3>${item.nome}</h3>
            <p>${item.categoria === 'burger' ? 'Hambúrguer' : item.categoria === 'pizza' ? 'Pizza' : 'Bebida'}</p>
          </div>
          <div class="item-carrinho__acoes">
            <span class="item-carrinho__preco" id="preco-${item.id}">
              ${formatarPreco(item.preco * item.qtd)}
            </span>
            <div class="qtd-controls">
              <button onclick="alterarQtdUI(${item.id}, -1)">−</button>
              <span id="qtd-${item.id}">${item.qtd}</span>
              <button onclick="alterarQtdUI(${item.id}, +1)">+</button>
            </div>
            <button class="btn-remover" onclick="removerUI(${item.id})">✕ Remover</button>
          </div>
        </div>
      `).join('')}
    </div>

    <aside class="resumo">
      <h2>Resumo</h2>

      <div class="resumo__cep">
        <label>Calcular frete por CEP</label>
        <div class="input-cep">
          <input type="text" id="inputCep" placeholder="00000-000" maxlength="9" />
          <button onclick="calcularFrete()">Calcular</button>
        </div>
        <p class="frete-info" id="freteInfo"></p>
      </div>

      <div class="resumo__linha">
        <span>Subtotal (${itens.reduce((a,i)=>a+i.qtd,0)} itens)</span>
        <span id="resumoSubtotal">${formatarPreco(subtotal)}</span>
      </div>
      <div class="resumo__linha">
        <span>Frete</span>
        <span id="resumoFrete">${freteBase === 0 ? '🎉 Grátis' : formatarPreco(freteBase)}</span>
      </div>
      ${subtotal < 60 ? `<p style="font-size:0.75rem;color:var(--cinza-lt);margin-top:-0.3rem">Frete grátis acima de R$ 60,00</p>` : ''}

      <div class="resumo__total">
        <span>Total</span>
        <strong id="resumoTotal">${formatarPreco(subtotal + freteBase)}</strong>
      </div>

      <a href="checkout.html" class="btn btn--primary">Finalizar Pedido →</a>
      <a href="../index.html#cardapio" class="btn btn--outline" style="margin-top:0.75rem;text-align:center;display:block">
        ← Continuar comprando
      </a>
    </aside>
  `;

  // Máscara CEP
  const inputCep = document.getElementById('inputCep');
  if (inputCep) {
    inputCep.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '');
      if (v.length > 5) v = v.slice(0,5) + '-' + v.slice(5,8);
      e.target.value = v;
    });
  }
}

// Altera quantidade e re-renderiza valores
function alterarQtdUI(id, delta) {
  Carrinho.alterarQtd(id, delta);
  renderCarrinho();
}

// Remove item e re-renderiza
function removerUI(id) {
  Carrinho.remover(id);
  renderCarrinho();
  mostrarToast('Item removido do carrinho');
}

// Calcula frete via API ViaCEP (gratuita, sem backend)
async function calcularFrete() {
  const cep = document.getElementById('inputCep').value.replace(/\D/g, '');
  const info = document.getElementById('freteInfo');

  if (cep.length !== 8) {
    info.textContent = 'CEP inválido. Digite 8 dígitos.';
    info.className = 'frete-info';
    return;
  }

  info.textContent = 'Consultando...';

  try {
    // TODO (backend): substituir por API real de frete (Correios, Melhor Envio, etc.)
    // Por ora, usa ViaCEP só para validar o CEP e simular frete por estado
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await res.json();

    if (data.erro) {
      info.textContent = 'CEP não encontrado.';
      info.className = 'frete-info';
      return;
    }

    // Simulação de frete por UF
    const fretesPorUF = {
      SP: 8.90, RJ: 12.90, MG: 14.90, PR: 14.90,
      SC: 16.90, RS: 18.90, ES: 16.90, GO: 18.90
    };

    const subtotal = Carrinho.subtotal();
    if (subtotal >= 60) {
      info.textContent = `✓ ${data.localidade}/${data.uf} — Frete GRÁTIS para você!`;
      info.className = 'frete-info ok';
      document.getElementById('resumoFrete').textContent = '🎉 Grátis';
      document.getElementById('resumoTotal').textContent = formatarPreco(subtotal);
    } else {
      const frete = fretesPorUF[data.uf] || 22.90;
      info.textContent = `✓ ${data.localidade}/${data.uf} — Entrega estimada: 30–50 min`;
      info.className = 'frete-info ok';
      document.getElementById('resumoFrete').textContent = formatarPreco(frete);
      document.getElementById('resumoTotal').textContent = formatarPreco(subtotal + frete);
    }

  } catch (e) {
    info.textContent = 'Erro ao consultar CEP. Tente novamente.';
    info.className = 'frete-info';
  }
}
