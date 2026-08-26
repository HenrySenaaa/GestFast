// app.js - Consumo de API e Interatividade do GestFast ERP
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('global-search');
  const searchDropdown = document.getElementById('search-results-dropdown');
  const searchResultsList = document.getElementById('search-results-list');
  const searchClearBtn = document.getElementById('search-clear-btn');

  const statAlertasCount = document.getElementById('stat-alertas-count');
  const statRequisicoesCount = document.getElementById('stat-requisicoes-count');
  const statTotalProdutos = document.getElementById('stat-total-produtos');

  const listaAlertas = document.getElementById('lista-alertas-criticos');
  const tabelaComprasBody = document.getElementById('tabela-compras-body');
  const chartLegendContainer = document.getElementById('chart-legend-container');
  const canvas = document.getElementById('stockDistributionChart');

  const modalRequisicao = document.getElementById('modal-requisicao');
  const btnNovaRequisicaoModal = document.getElementById('btn-nova-requisicao-modal');
  const btnModalClose = document.getElementById('btn-modal-close');
  const btnCancelarModal = document.getElementById('btn-cancelar-modal');
  const formNovaRequisicao = document.getElementById('form-nova-requisicao');
  const reqProdutoSelect = document.getElementById('req-produto');
  const reqUnidadeInput = document.getElementById('req-unidade');
  const reqValorUnitario = document.getElementById('req-valor-unitario');

  async function carregarDashboard() {
    try {
      const res = await fetch('/api/dashboard');
      const json = await res.json();
      if (json.success) {
        renderizar(json.data);
      }
    } catch (err) {
      mostrarToast('Erro ao carregar dados do servidor.', 'error');
    }
  }

  async function carregarProdutosSelect() {
    try {
      const res = await fetch('/api/products');
      const json = await res.json();
      if (json.success) {
        reqProdutoSelect.innerHTML = '<option value="">Selecione o produto...</option>' +
          json.products.map(p => `<option value="${p.id_produto}" data-unidade="${p.unidade}" data-custo="${p.preco_custo}" data-nome="${p.nome_produto}">${p.nome_produto} (${p.unidade})</option>`).join('');
      }
    } catch (e) {}
  }

  function renderizar(data) {
    const { metricas, alertas, ultimasCompras, distribuicaoEstoque } = data;

    statAlertasCount.textContent = metricas.alertasCriticosCount;
    statRequisicoesCount.textContent = metricas.requisicoesAbertasCount;
    statTotalProdutos.textContent = metricas.totalProdutos;

    // Alertas
    if (alertas.length === 0) {
      listaAlertas.innerHTML = '<div style="color:#16a34a; font-size:0.8rem;">Nenhum produto em nível crítico.</div>';
    } else {
      listaAlertas.innerHTML = alertas.map(a => `
        <div class="alert-item">
          <div><strong>${a.nome_produto}</strong><br><small>Estoque: ${a.quantidade_estoque} ${a.unidade} (Mín: ${a.estoque_minimo})</small></div>
          <span style="color:#dc2626; font-weight:bold;">${a.quantidade_estoque} ${a.unidade}</span>
        </div>
      `).join('');
    }

    // Tabela de Compras
    tabelaComprasBody.innerHTML = ultimasCompras.map(c => `
      <tr>
        <td><strong>${c.produto_nome}</strong></td>
        <td>x${c.quantidade_pedida} ${c.unidade}</td>
        <td>${c.fornecedor}</td>
        <td><span style="font-size:0.7rem; font-weight:bold;">${c.situacao}</span></td>
      </tr>
    `).join('');

    // Gráfico de Pizza no Canvas
    desenharGrafico(distribuicaoEstoque);
  }

  function desenharGrafico(distribuicao) {
    if (!canvas || !distribuicao.length) return;
    const ctx = canvas.getContext('2d');
    const colors = ['#2563eb', '#f59e0b', '#10b981', '#ec4899', '#6366f1'];
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const total = distribuicao.reduce((acc, c) => acc + Number(c.quantidade), 0);
    let startAngle = -0.5 * Math.PI;

    distribuicao.forEach((item, i) => {
      const slice = (Number(item.quantidade) / total) * 2 * Math.PI;
      ctx.beginPath();
      ctx.moveTo(100, 100);
      ctx.arc(100, 100, 85, startAngle, startAngle + slice);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      startAngle += slice;
    });

    chartLegendContainer.innerHTML = distribuicao.map((item, i) => `
      <div class="legend-item">
        <span style="display:inline-block;width:10px;height:10px;background:${colors[i % colors.length]};margin-right:4px;"></span>
        ${item.categoria}: <strong>${item.porcentagem}%</strong> (${item.quantidade})
      </div>
    `).join('');
  }

  // Busca Instantânea com Autocomplete
  let debounceTimer;
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    searchClearBtn.style.display = val ? 'block' : 'none';
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(async () => {
      if (!val) { searchDropdown.style.display = 'none'; return; }
      const res = await fetch(`/api/products?q=${encodeURIComponent(val)}`);
      const json = await res.json();
      if (json.success && json.products.length > 0) {
        searchResultsList.innerHTML = json.products.map(p => `
          <div class="search-item">
            <div><strong>${p.nome_produto}</strong><br><small>Cód: ${p.codigo_barras} | R$ ${Number(p.preco_venda).toFixed(2)}</small></div>
            <div style="font-size:0.75rem; font-weight:bold;">${p.quantidade_estoque} ${p.unidade}</div>
          </div>
        `).join('');
        searchDropdown.style.display = 'block';
      } else {
        searchResultsList.innerHTML = '<div style="padding:8px; font-size:0.75rem;">Nenhum produto encontrado.</div>';
        searchDropdown.style.display = 'block';
      }
    }, 200);
  });

  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchClearBtn.style.display = 'none';
    searchDropdown.style.display = 'none';
  });

  // Modal e Ações
  reqProdutoSelect.addEventListener('change', () => {
    const opt = reqProdutoSelect.options[reqProdutoSelect.selectedIndex];
    if (opt && opt.dataset.unidade) {
      reqUnidadeInput.value = opt.dataset.unidade;
      reqValorUnitario.value = opt.dataset.custo;
    }
  });

  function abrirModal(id = null) {
    modalRequisicao.style.display = 'flex';
    if (id) {
      reqProdutoSelect.value = id;
      reqProdutoSelect.dispatchEvent(new Event('change'));
    }
  }

  btnNovaRequisicaoModal.addEventListener('click', () => abrirModal());
  btnModalClose.addEventListener('click', () => { modalRequisicao.style.display = 'none'; });
  btnCancelarModal.addEventListener('click', () => { modalRequisicao.style.display = 'none'; });

  formNovaRequisicao.addEventListener('submit', async (e) => {
    e.preventDefault();
    const opt = reqProdutoSelect.options[reqProdutoSelect.selectedIndex];
    const payload = {
      id_produto: reqProdutoSelect.value,
      produto_nome: opt ? opt.dataset.nome : 'Item Insumo',
      quantidade_pedida: document.getElementById('req-quantidade').value,
      unidade: reqUnidadeInput.value,
      fornecedor: document.getElementById('req-fornecedor').value,
      valor_unitario: reqValorUnitario.value
    };

    const res = await fetch('/api/requisitions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (json.success) {
      modalRequisicao.style.display = 'none';
      formNovaRequisicao.reset();
      mostrarToast('Requisição registrada com sucesso!', 'success');
      carregarDashboard();
    }
  });

  document.getElementById('btn-atualizar-alertas').addEventListener('click', () => {
    carregarDashboard();
    mostrarToast('Dashboard atualizado.', 'info');
  });

  document.getElementById('btn-solicitar-todos').addEventListener('click', () => abrirModal(1));
  document.getElementById('action-comprar-pao').addEventListener('click', () => abrirModal(1));
  document.getElementById('action-fornecedor').addEventListener('click', () => abrirModal());

  function mostrarToast(msg, tipo = 'info') {
    const c = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = `toast ${tipo}`;
    t.textContent = msg;
    c.appendChild(t);
    setTimeout(() => { t.remove(); }, 3000);
  }

  carregarDashboard();
  carregarProdutosSelect();
});