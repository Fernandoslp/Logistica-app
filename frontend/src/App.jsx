import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [equipamentos, setEquipamentos] = useState([]);
  const [busca, setBusca] = useState('');
  const [form, setForm] = useState({
    nome: '', categoria: '', modelo: '', serial: '', tag: '', comentarios: ''
  });

  const API_URL = 'http://localhost:3000/api/equipamentos';

  const buscarEquipamentos = async () => {
    try {
      const response = await axios.get(API_URL);
      setEquipamentos(response.data);
    } catch (error) {
      console.error('Erro ao buscar equipamentos:', error);
    }
  };

  useEffect(() => {
    buscarEquipamentos();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, form);
      alert('Equipamento cadastrado com sucesso!');
      setForm({ nome: '', categoria: '', modelo: '', serial: '', tag: '', comentarios: '' });
      buscarEquipamentos();
    } catch (error) {
      alert(error.response?.data?.erro || 'Erro ao cadastrar equipamento.');
    }
  };

  const alternarLocalizacao = async (item) => {
    const novaLocalizacao = item.localizacao === 'base' ? 'cliente' : 'base';
    const motivo = prompt(`Movimentando para ${novaLocalizacao.toUpperCase()}. Insira uma observação/chamado:`);
    
    if (motivo === null) return;

    try {
      await axios.put(`${API_URL}/${item.id}`, {
        localizacao: novaLocalizacao,
        comentarios: motivo || item.comentarios
      });
      buscarEquipamentos();
    } catch (error) {
      alert('Erro ao atualizar localização do equipamento.');
    }
  };

  const equipamentosFiltrados = equipamentos.filter((item) => {
    const termo = busca.toLowerCase();
    return (
      item.nome.toLowerCase().includes(termo) ||
      item.serial.toLowerCase().includes(termo) ||
      (item.tag && item.tag.toLowerCase().includes(termo))
    );
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      
      {/* HEADER DO DASHBOARD */}
      <header style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '28px', color: '#1e293b', fontWeight: '700' }}>📦 Controle de Ativos Logísticos</h1>
          <p style={{ color: '#64748b', marginTop: '4px', fontSize: '14px' }}>Painel corporativo para rastreabilidade e movimentação de hardware</p>
        </div>
        <div style={{ background: '#e2e8f0', padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: '600', color: '#334155' }}>
          Total: {equipamentos.length} itens
        </div>
      </header>

      {/* GRID LAYOUT: Formulário na esquerda (4 partes) e Listagem na direita (8 partes) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.5fr', gap: '30px', alignItems: 'start' }}>
        
        {/* CARD 1: FORMULÁRIO DE CADASTRO */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)' }}>
          <h2 style={{ fontSize: '18px', color: '#1e293b', marginBottom: '16px', fontWeight: '600' }}>Cadastrar Equipamento</h2>
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Nome do Ativo</label>
              <input type="text" name="nome" placeholder="Ex: Roteador Cisco 1100" value={form.nome} onChange={handleChange} required 
                     style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Categoria</label>
                <input type="text" name="categoria" placeholder="Ex: Switch" value={form.categoria} onChange={handleChange} required 
                       style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Modelo</label>
                <input type="text" name="modelo" placeholder="Ex: C9200" value={form.modelo} onChange={handleChange} required 
                       style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Número de Serial (Único)</label>
              <input type="text" name="serial" placeholder="Ex: FTX24050XYZ" value={form.serial} onChange={handleChange} required 
                     style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', fontWeight: '500' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Tag / QR Code Patrimonial</label>
              <input type="text" name="tag" placeholder="Ex: TAG-2026-004" value={form.tag} onChange={handleChange} 
                     style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Observações Iniciais</label>
              <textarea name="comentarios" placeholder="Notas sobre o estado ou lote do equipamento..." value={form.comentarios} onChange={handleChange} rows="3"
                        style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '14px', resize: 'none' }} />
            </div>

            <button type="submit" style={{ padding: '12px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', fontSize: '14px', marginTop: '5px', transition: 'background 0.2s' }}>
              📥 Registrar no Banco
            </button>
          </form>
        </div>

        {/* CARD 2: TABELA DE INVENTÁRIO E BUSCA */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)' }}>
          
          {/* BARRA DE FILTRO INTEGRADA */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', gap: '20px' }}>
            <h2 style={{ fontSize: '18px', color: '#1e293b', fontWeight: '600' }}>Itens em Estoque ({equipamentosFiltrados.length})</h2>
            <div style={{ display: 'flex', gap: '8px', width: '60%', maxWidth: '350px' }}>
              <input 
                type="text" 
                placeholder="🔍 Filtrar por Nome, Serial ou Tag..." 
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', fontSize: '14px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
              {busca && (
                <button onClick={() => setBusca('')} style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', padding: '0 12px', cursor: 'pointer', fontSize: '13px' }}>Limpar</button>
              )}
            </div>
          </div>

          {/* TABELA CORPORATIVA STYLE */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #edf2f7', color: '#64748b', fontWeight: '600' }}>
                  <th style={{ padding: '12px 8px' }}>Equipamento / Modelo</th>
                  <th style={{ padding: '12px 8px' }}>Rastreabilidade</th>
                  <th style={{ padding: '12px 8px' }}>Localização</th>
                  <th style={{ padding: '12px 8px' }}>Histórico / Último Chamado</th>
                  <th style={{ padding: '12px 8px', textAlign: 'right' }}>Ação Logística</th>
                </tr>
              </thead>
              <tbody>
                {equipamentosFiltrados.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '30px', color: '#94a3b8' }}>Nenhum ativo localizado com os termos informados.</td>
                  </tr>
                ) : (
                  equipamentosFiltrados.map((item) => (
                    <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                      <td style={{ padding: '16px 8px' }}>
                        <span style={{ fontWeight: '600', color: '#1e293b', display: 'block' }}>{item.nome}</span>
                        <span style={{ fontSize: '12px', color: '#94a3b8' }}>{item.categoria} • {item.modelo}</span>
                      </td>
                      <td style={{ padding: '16px 8px' }}>
                        <span style={{ display: 'block', color: '#334155', fontWeight: '500' }}>🔢 {item.serial}</span>
                        <span style={{ fontSize: '12px', color: '#64748b' }}>🏷️ Tag: {item.tag || 'N/A'}</span>
                      </td>
                      <td style={{ padding: '16px 8px' }}>
                        <span style={{ 
                          background: item.localizacao === 'base' ? '#dcfce7' : '#fef9c3', 
                          color: item.localizacao === 'base' ? '#15803d' : '#a16207',
                          padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', display: 'inline-block'
                        }}>
                          {item.localizacao.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ padding: '16px 8px', maxWidth: '220px', color: '#475569', fontSize: '13px' }}>
                        {item.comentarios || <span style={{ color: '#94a3b8', italic: 'true' }}>Sem ocorrências.</span>}
                      </td>
                      <td style={{ padding: '16px 8px', textAlign: 'right' }}>
                        <button 
                          onClick={() => alternarLocalizacao(item)}
                          style={{
                            background: item.localizacao === 'base' ? '#10b981' : '#f59e0b',
                            color: 'white', border: 'none', padding: '8px 12px', cursor: 'pointer', borderRadius: '6px', fontSize: '12px', fontWeight: '600', boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                          }}
                        >
                          {item.localizacao === 'base' ? '🚀 Despachar' : '🏠 Receber'}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>

    </div>
  );
}

export default App;