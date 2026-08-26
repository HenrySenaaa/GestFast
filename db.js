// db.js - Banco de Dados Simulado em Memória (GestFast ERP)
function normalize(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

class MockDatabase {
  constructor() {
    this.init();
  }

  init() {
    this.perfis = [
      { id_perfil: 1, nome_perfil: 'Administrador' },
      { id_perfil: 2, nome_perfil: 'BackOffice' },
      { id_perfil: 3, nome_perfil: 'Funcionario' }
    ];

    this.usuarios = [
      {
        id_usuario: 1,
        nome: 'Francisco (Proprietário)',
        email: 'proprietario@padarianovayork.com',
        cargo: 'Proprietário',
        status: 'Ativo',
        data_criacao: '2026-01-10',
        id_perfil: 1
      },
      {
        id_usuario: 2,
        nome: 'Henry Sena',
        email: 'henry@padarianovayork.com',
        cargo: 'Atendente / Estoquista',
        status: 'Ativo',
        data_criacao: '2026-02-01',
        id_perfil: 3
      }
    ];

    this.categorias = [
      { id_categoria: 1, nome_categoria: 'Pães', descricao: 'Pães artesanais, franceses, baguetes e doces' },
      { id_categoria: 2, nome_categoria: 'Bebidas & Cafés', descricao: 'Cafés, sucos, refrigerantes e laticínios' },
      { id_categoria: 3, nome_categoria: 'Mercearia & Insumos', descricao: 'Farinhas, açúcares, fermentos e ingredientes' },
      { id_categoria: 4, nome_categoria: 'Confeitaria & Bolos', descricao: 'Bolos, doces, tortas e sobremesas' },
      { id_categoria: 5, nome_categoria: 'Frios & Derivados', descricao: 'Queijos, presuntos, manteigas e requeijão' }
    ];

    this.produtos = [
      {
        id_produto: 1,
        codigo_barras: '78910001',
        nome_produto: 'Pão de Queijo',
        descricao: 'Pão de queijo tradicional mineiro 50g',
        unidade: 'UN',
        preco_custo: 1.20,
        preco_venda: 3.50,
        quantidade_estoque: 10,
        estoque_minimo: 30,
        status: 'Ativo',
        id_categoria: 1,
        lote: '546320',
        validade: '2026-08-28'
      },
      {
        id_produto: 2,
        codigo_barras: '78910002',
        nome_produto: 'Café Pilão 320g',
        descricao: 'Café torrado e moído tradicional 320g',
        unidade: 'Pacote',
        preco_custo: 12.50,
        preco_venda: 18.90,
        quantidade_estoque: 20,
        estoque_minimo: 25,
        status: 'Ativo',
        id_categoria: 2,
        lote: '548417',
        validade: '2026-12-15'
      },
      {
        id_produto: 3,
        codigo_barras: '78910003',
        nome_produto: 'Bolo de Cenoura',
        descricao: 'Bolo caseiro de cenoura com calda de chocolate',
        unidade: 'UN',
        preco_custo: 8.00,
        preco_venda: 18.00,
        quantidade_estoque: 4,
        estoque_minimo: 10,
        status: 'Ativo',
        id_categoria: 4,
        lote: '546328',
        validade: '2026-08-27'
      },
      {
        id_produto: 4,
        codigo_barras: '78910004',
        nome_produto: 'Pão Francês',
        descricao: 'Pão francês fresquinho por quilo',
        unidade: 'KG',
        preco_custo: 5.50,
        preco_venda: 16.90,
        quantidade_estoque: 70,
        estoque_minimo: 30,
        status: 'Ativo',
        id_categoria: 1,
        lote: '545846',
        validade: '2026-08-26'
      },
      {
        id_produto: 5,
        codigo_barras: '78910005',
        nome_produto: 'Açúcar Cristal 1kg',
        descricao: 'Açúcar cristal refinado 1kg',
        unidade: 'Pacote',
        preco_custo: 3.20,
        preco_venda: 5.50,
        quantidade_estoque: 12,
        estoque_minimo: 20,
        status: 'Ativo',
        id_categoria: 3,
        lote: '546326',
        validade: '2027-01-20'
      },
      {
        id_produto: 6,
        codigo_barras: '78910006',
        nome_produto: 'Farinha de Trigo Especial 1kg',
        descricao: 'Farinha de trigo tipo 1 para panificação',
        unidade: 'Pacote',
        preco_custo: 4.10,
        preco_venda: 6.80,
        quantidade_estoque: 18,
        estoque_minimo: 40,
        status: 'Ativo',
        id_categoria: 3,
        lote: '547890',
        validade: '2026-11-30'
      },
      {
        id_produto: 7,
        codigo_barras: '78910007',
        nome_produto: 'Queijo Mussarela Fatiado',
        descricao: 'Queijo mussarela fatiado fresco',
        unidade: 'KG',
        preco_custo: 32.00,
        preco_venda: 48.00,
        quantidade_estoque: 6,
        estoque_minimo: 15,
        status: 'Ativo',
        id_categoria: 5,
        lote: '549012',
        validade: '2026-09-05'
      },
      {
        id_produto: 8,
        codigo_barras: '78910008',
        nome_produto: 'Leite Integral 1L',
        descricao: 'Leite UHT integral 1L',
        unidade: 'UN',
        preco_custo: 3.80,
        preco_venda: 5.90,
        quantidade_estoque: 80,
        estoque_minimo: 30,
        status: 'Ativo',
        id_categoria: 2,
        lote: '548900',
        validade: '2026-10-10'
      },
      {
        id_produto: 9,
        codigo_barras: '78910009',
        nome_produto: 'Ovos Brancos Granjeiros (Dúzia)',
        descricao: 'Ovos brancos tipo grande',
        unidade: 'DZ',
        preco_custo: 8.50,
        preco_venda: 14.00,
        quantidade_estoque: 100,
        estoque_minimo: 35,
        status: 'Ativo',
        id_categoria: 3,
        lote: '549111',
        validade: '2026-09-12'
      }
    ];

    this.requisicoes = [
      {
        id_requisicao: 1,
        codigo_pedido: 'REQ-9666',
        fornecedor: 'Empresa Pão de Açúcar Dist.',
        produto_nome: 'Café Pilão 320g',
        id_produto: 2,
        quantidade_pedida: 50,
        quantidade_atendida: 15,
        unidade: 'Pacote',
        valor_unitario: 12.50,
        valor_total: 625.00,
        situacao: 'Em Aberto',
        data_pedido: '2026-08-24',
        previsao_entrega: '2026-08-27'
      },
      {
        id_requisicao: 2,
        codigo_pedido: 'REQ-9667',
        fornecedor: 'Granja Santo André Ltda',
        produto_nome: 'Ovos Brancos Granjeiros (Dúzia)',
        id_produto: 9,
        quantidade_pedida: 100,
        quantidade_atendida: 0,
        unidade: 'DZ',
        valor_unitario: 8.50,
        valor_total: 850.00,
        situacao: 'Em Aberto',
        data_pedido: '2026-08-25',
        previsao_entrega: '2026-08-28'
      },
      {
        id_requisicao: 3,
        codigo_pedido: 'REQ-9668',
        fornecedor: 'Moinho Paulista de Trigo',
        produto_nome: 'Farinha de Trigo Especial 1kg',
        id_produto: 6,
        quantidade_pedida: 20,
        quantidade_atendida: 0,
        unidade: 'Pacote',
        valor_unitario: 4.10,
        valor_total: 82.00,
        situacao: 'Em Aberto',
        data_pedido: '2026-08-25',
        previsao_entrega: '2026-08-29'
      },
      {
        id_requisicao: 4,
        codigo_pedido: 'REQ-9669',
        fornecedor: 'Confeitaria Doce Arte',
        produto_nome: 'Bolo de Cenoura',
        id_produto: 3,
        quantidade_pedida: 30,
        quantidade_atendida: 0,
        unidade: 'UN',
        valor_unitario: 8.00,
        valor_total: 240.00,
        situacao: 'Em Aberto',
        data_pedido: '2026-08-25',
        previsao_entrega: '2026-08-27'
      },
      {
        id_requisicao: 5,
        codigo_pedido: 'REQ-9670',
        fornecedor: 'Panificadora Central',
        produto_nome: 'Pão Francês',
        id_produto: 4,
        quantidade_pedida: 60,
        quantidade_atendida: 60,
        unidade: 'KG',
        valor_unitario: 5.50,
        valor_total: 330.00,
        situacao: 'Finalizado',
        data_pedido: '2026-08-23',
        previsao_entrega: '2026-08-24'
      },
      {
        id_requisicao: 6,
        codigo_pedido: 'REQ-9671',
        fornecedor: 'Laticínios ABC',
        produto_nome: 'Leite Integral 1L',
        id_produto: 8,
        quantidade_pedida: 80,
        quantidade_atendida: 0,
        unidade: 'UN',
        valor_unitario: 3.80,
        valor_total: 304.00,
        situacao: 'Em Aberto',
        data_pedido: '2026-08-25',
        previsao_entrega: '2026-08-28'
      }
    ];
  }

  // RF10 e RF11: Agregação de dados para o Dashboard
  getDashboardData() {
    const totalProdutos = this.produtos.length;
    const produtosEmAlerta = this.getAlertasCriticos();
    const totalEmEstoque = this.produtos.reduce((acc, p) => acc + Number(p.quantidade_estoque), 0);
    const requisicoesAbertas = this.requisicoes.filter(r => r.situacao === 'Em Aberto');
    
    const categoriasMap = {};
    this.categorias.forEach(c => { categoriasMap[c.id_categoria] = { nome: c.nome_categoria, total: 0 }; });
    this.produtos.forEach(p => {
      if (categoriasMap[p.id_categoria]) {
        categoriasMap[p.id_categoria].total += Number(p.quantidade_estoque);
      }
    });

    const distribuicaoEstoque = Object.values(categoriasMap)
      .filter(item => item.total > 0)
      .map(item => ({
        categoria: item.nome,
        quantidade: item.total,
        porcentagem: totalEmEstoque > 0 ? ((item.total / totalEmEstoque) * 100).toFixed(1) : 0
      }));

    return {
      usuarioAtivo: this.usuarios[0],
      metricas: {
        totalProdutos,
        alertasCriticosCount: produtosEmAlerta.length,
        totalItensEstoque: totalEmEstoque,
        requisicoesAbertasCount: requisicoesAbertas.length
      },
      alertas: produtosEmAlerta,
      ultimasCompras: this.requisicoes.slice(0, 6),
      distribuicaoEstoque
    };
  }

  getAlertasCriticos() {
    return this.produtos
      .filter(p => Number(p.quantidade_estoque) <= Number(p.estoque_minimo))
      .map(p => ({
        id_produto: p.id_produto,
        nome_produto: p.nome_produto,
        unidade: p.unidade,
        quantidade_estoque: p.quantidade_estoque,
        estoque_minimo: p.estoque_minimo,
        categoria_id: p.id_categoria,
        mensagem: `${p.nome_produto} atingiu o nível crítico (${p.quantidade_estoque} ${p.unidade} em estoque, mín: ${p.estoque_minimo})`
      }));
  }

  searchProducts(query) {
    if (!query) return this.produtos;
    const term = normalize(query);
    return this.produtos.filter(p => 
      normalize(p.nome_produto).includes(term) ||
      normalize(p.codigo_barras).includes(term) ||
      normalize(p.descricao).includes(term)
    );
  }

  createRequisicao(data) {
    const newId = this.requisicoes.length + 1;
    const req = {
      id_requisicao: newId,
      codigo_pedido: `REQ-${9660 + newId}`,
      fornecedor: data.fornecedor || 'Fornecedor Padrão',
      produto_nome: data.produto_nome,
      id_produto: data.id_produto ? Number(data.id_produto) : null,
      quantidade_pedida: Number(data.quantidade_pedida) || 1,
      quantidade_atendida: 0,
      unidade: data.unidade || 'UN',
      valor_unitario: Number(data.valor_unitario) || 0,
      valor_total: (Number(data.quantidade_pedida) || 1) * (Number(data.valor_unitario) || 0),
      situacao: 'Em Aberto',
      data_pedido: new Date().toISOString().split('T')[0],
      previsao_entrega: data.previsao_entrega || 'A Definir'
    };
    this.requisicoes.unshift(req);
    return req;
  }
}

module.exports = new MockDatabase();