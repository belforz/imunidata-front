import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { getVacinacaoData } from '../config/imunidataService'; // Garanta que o caminho está correto

interface ChartData {
  name: string;
  value: number;
}

export const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [totalDoses, setTotalDoses] = useState<number>(0);
  const [dadosVacinas, setDadosVacinas] = useState<ChartData[]>([]);
  const [dadosEstados, setDadosEstados] = useState<ChartData[]>([]);

  const CORES_PIE = ['#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#3B82F6', '#EC4899'];

  useEffect(() => {
    const carregarMétricas = async () => {
      try {
        setLoading(true);
        const response = await getVacinacaoData();
        
        if (response && response.data) {
          const lista = Array.isArray(response.data) ? response.data : [response.data];
          
          setTotalDoses(lista.length);

          // Agrupamentos auxiliares
          const agrupaVacina: Record<string, number> = {};
          const agrupaEstado: Record<string, number> = {};

          lista.forEach((item: any) => {
            if (item.vacina) agrupaVacina[item.vacina] = (agrupaVacina[item.vacina] || 0) + 1;
            if (item.estado) agrupaEstado[item.estado] = (agrupaEstado[item.estado] || 0) + 1;
          });

          // Modelagem para o padrão aceito pelo Recharts [{ name: '...', value: 10 }]
          setDadosVacinas(Object.keys(agrupaVacina).map(key => ({ name: key, value: agrupaVacina[key] })));
          setDadosEstados(Object.keys(agrupaEstado).map(key => ({ name: key, value: agrupaEstado[key] })));
        }
      } catch (error) {
        console.error("Falha ao gerar dados estruturados do dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    carregarMétricas();
  }, []);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>Carregando dados estatísticos...</div>;
  }

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#0f62fe', margin: '0 0 5px 0' }}>ImuniData Dashboard</h1>
        <p style={{ color: '#64748b', margin: 0 }}>Gerenciamento e controle de registros vacinais</p>
      </header>

      {/* Grid de Cards superiores */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '220px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderLeft: '4px solid #0f62fe' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#64748b', fontSize: '13px', textTransform: 'uppercase' }}>Doses Cadastradas</h4>
          <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{totalDoses}</span>
        </div>
        <div style={{ flex: '1', minWidth: '220px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderLeft: '4px solid #10b981' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#64748b', fontSize: '13px', textTransform: 'uppercase' }}>Tipos de Vacinas</h4>
          <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{dadosVacinas.length}</span>
        </div>
        <div style={{ flex: '1', minWidth: '220px', backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderLeft: '4px solid #f59e0b' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#64748b', fontSize: '13px', textTransform: 'uppercase' }}>Estados Engajados</h4>
          <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{dadosEstados.length}</span>
        </div>
      </div>

      {/* Grid dos Gráficos */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '20px' }}>
        
        {/* Gráfico de Barras - Vacinas */}
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', height: '380px' }}>
          <h3 style={{ fontSize: '16px', color: '#1e293b', marginBottom: '20px' }}>Métricas por Imunizante</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={dadosVacinas} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" style={{ fontSize: '12px' }} />
              <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Bar dataKey="value" fill="#0f62fe" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Setores (Pizza) - Estados */}
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', height: '380px' }}>
          <h3 style={{ fontSize: '16px', color: '#1e293b', marginBottom: '20px' }}>Distribuição Territorial (UF)</h3>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie
                data={dadosEstados}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {dadosEstados.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CORES_PIE[index % CORES_PIE.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ fontSize: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};