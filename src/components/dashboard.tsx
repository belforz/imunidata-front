import React, { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

import { getVacinacaoData } from '../config/imunidataService';

interface ChartData {
  name: string;
  value: number;
}

export const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);

  const [totalDoses, setTotalDoses] = useState<number>(0);

  const [dadosVacinas, setDadosVacinas] = useState<ChartData[]>([]);

  const [dadosEstados, setDadosEstados] = useState<ChartData[]>([]);

  // Paleta categórica validada para daltonismo (protan/deutan/tritan) — evita
  // pares vermelho/verde adjacentes. As fatias também recebem rótulo de texto,
  // então a cor nunca é a única forma de identificar o estado (WCAG 1.4.1).
  const CORES_PIE = [
    '#2a78d6', // azul
    '#eb6834', // laranja
    '#1baf7a', // água
    '#eda100', // amarelo
    '#e87ba4', // magenta
    '#4a3aa7'  // violeta
  ];

 useEffect(() => {
  const carregarMetricas = async () => {
    try {
      setLoading(true);

      const extractList = (d: any): any[] =>
        Array.isArray(d) ? d : Array.isArray(d?.data) ? d.data : [];

      
      let allItems: any[] = [];
      let page = 0;
      const MAX_PAGES = 100000; 

      while (page < MAX_PAGES) {
        const res = await getVacinacaoData({ page: String(page) });
        const list = extractList(res?.data);
        if (list.length === 0) break;
        allItems = allItems.concat(list);
        page++;
      }

      setTotalDoses(allItems.length);

      const agrupaVacina: Record<string, number> = {};
      const agrupaEstado: Record<string, number> = {};

      allItems.forEach((item: any) => {
        const vacina = item.vacina;
        const estado = item.estado;

        // CONTA POR VACINA
        if (vacina) {
          agrupaVacina[vacina] = (agrupaVacina[vacina] || 0) + 1;
        }

        // CONTA POR ESTADO
        if (estado) {
          agrupaEstado[estado] = (agrupaEstado[estado] || 0) + 1;
        }
      });

      const vacinasFormatadas = Object.keys(
        agrupaVacina
      )
        .map((key) => ({
          name: key,
          value: agrupaVacina[key]
        }))
        .sort((a, b) => b.value - a.value);

      const estadosFormatados = Object.keys(
        agrupaEstado
      )
        .map((key) => ({
          name: key,
          value: agrupaEstado[key]
        }))
        .sort((a, b) => b.value - a.value);

      setDadosVacinas(vacinasFormatadas);
      setDadosEstados(estadosFormatados);

    } catch (error) {
      console.error(
        'Falha ao carregar dashboard:',
        error
      );
    } finally {
      setLoading(false);
    }
  };

  carregarMetricas();
}, []);

  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style={{
          padding: '40px',
          textAlign: 'center',
          fontFamily: 'sans-serif'
        }}
      >
        Carregando dados estatísticos...
      </div>
    );
  }

  return (
    <main
      aria-label="Dashboard do ImuniData"
      aria-busy={loading}
      style={{
        padding: '30px',
        fontFamily: 'sans-serif',
        backgroundColor: '#f8fafc',
        minHeight: '100vh'
      }}
    >
      {/* HEADER */}
      <header 
        aria-labelledby="dashboard-title"
        style={{ marginBottom: '30px' }}>
          <h1
            id="dashboard-title"
            style={{
              color: '#0f62fe',
              margin: '0 0 5px 0'
            }}
          >
            ImuniData Dashboard
          </h1>

        <p
          style={{
            color: '#475569',
            margin: 0
          }}
        >
          Gerenciamento e controle de registros vacinais
        </p>
      </header>

      {/* CARDS */}
      <div
        role="region"
        aria-label="Resumo das métricas"
        style={{
          display: 'flex',
          gap: '20px',
          marginBottom: '30px',
          flexWrap: 'wrap'
        }}
      >
        {/* CARD 1 */}
        <div
          aria-labelledby="titulo-doses"
          style={{
            flex: '1',
            minWidth: '220px',
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            borderLeft: '4px solid #0f62fe'
          }}
        >
          <h4
            id="titulo-doses"
            style={{
              margin: '0 0 10px 0',
              color: '#64748b',
              fontSize: '13px',
              textTransform: 'uppercase'
            }}
          >
            Doses Aplicadas
          </h4>

          <span
            aria-label={`${totalDoses.toLocaleString('pt-BR')} doses aplicadas`}
            style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#1e293b'
            }}
          >
            {totalDoses.toLocaleString('pt-BR')}
          </span>
        </div>

        {/* CARD 2 */}
        <div
          aria-labelledby="titulo-tipos-vacinas"
          style={{
            flex: '1',
            minWidth: '220px',
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            borderLeft: '4px solid #10b981'
          }}
        >
          <h4
            id="titulo-tipos-vacinas"
            style={{
              margin: '0 0 10px 0',
              color: '#64748b',
              fontSize: '13px',
              textTransform: 'uppercase'
            }}
          >
            Tipos de Vacinas
          </h4>

          <span
            aria-label={`${dadosVacinas.length} tipos de vacinas`}
            style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#1e293b'
            }}
          >
            {dadosVacinas.length}
          </span>
        </div>

        {/* CARD 3 */}
        <div
          aria-labelledby="titulo-estados"
          style={{
            flex: '1',
            minWidth: '220px',
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            borderLeft: '4px solid #f59e0b'
          }}
        >
          <h4
            id="titulo-estados"
            style={{
              margin: '0 0 10px 0',
              color: '#64748b',
              fontSize: '13px',
              textTransform: 'uppercase'
            }}
          >
            Estados Engajados
          </h4>

          <span
            aria-label={`${dadosEstados.length} estados engajados`}
            style={{
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#1e293b'
            }}
          >
            {dadosEstados.length}
          </span>
        </div>
      </div>

      {/* GRÁFICOS */}
      <section
        aria-label="Visualizações estatísticas"
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px'
        }}
      >
        {/* BARRAS */}
        <section
          aria-labelledby="grafico-imunizantes-titulo"
          aria-describedby="grafico-imunizantes-descricao"
          style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            height: 380
          }}
        >
          <h3
            id="grafico-imunizantes-titulo"
            style={{
              fontSize: '16px',
              color: '#1e293b',
              marginBottom: '20px'
            }}
          >
            Métricas por Imunizante
          </h3>
          <p
            id="grafico-imunizantes-descricao"
            style={{
              position: 'absolute',
              width: '1px',
              height: '1px',
              padding: 0,
              margin: '-1px',
              overflow: 'hidden',
              clip: 'rect(0,0,0,0)',
              whiteSpace: 'nowrap',
              border: 0
            }}
          >
            Gráfico de barras com {dadosVacinas.length} imunizantes cadastrados.
            O gráfico apresenta a quantidade de doses aplicadas para cada imunizante.
          </p>

          <ResponsiveContainer width="100%" height="85%">
            <BarChart
              data={dadosVacinas}
              margin={{
                top: 10,
                right: 10,
                left: -20,
                bottom: 5
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="name"
                stroke="#64748b"
                style={{
                  fontSize: '12px'
                }}
              />

              <YAxis
                stroke="#64748b"
                style={{
                  fontSize: '12px'
                }}
                tickFormatter={(value: number) =>
                  `${(value / 1000).toFixed(0)}k`
                }
              />

              <Tooltip
                formatter={(value) => [
                  Number(value ?? 0).toLocaleString('pt-BR'),
                  'Doses'
                ]}
              />

              <Bar
                dataKey="value"
                fill="#0f62fe"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </section>

        {/* PIZZA */}
        <section
          aria-labelledby="grafico-estados-titulo"
          aria-describedby="grafico-estados-descricao"
          style={{
            backgroundColor: '#fff',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            height: 380
          }}
        >
          <h3
            id="grafico-estados-titulo"
            style={{
              fontSize: '16px',
              color: '#1e293b',
              marginBottom: '20px'
            }}
          >
            Distribuição Territorial (UF)
          </h3>
          <p
            id="grafico-estados-descricao"
            style={{
              position: 'absolute',
              width: '1px',
              height: '1px',
              padding: 0,
              margin: '-1px',
              overflow: 'hidden',
              clip: 'rect(0,0,0,0)',
              whiteSpace: 'nowrap',
              border: 0
            }}
          >
            Gráfico de pizza mostrando a distribuição de doses em {dadosEstados.length} estados.
          </p>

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
                nameKey="name"
                // rótulo direto em cada fatia: identifica o estado por texto,
                // não apenas pela cor (WCAG 1.4.1)
                label={({ name, percent }) =>
                  `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
                }
                labelLine={{ stroke: '#94a3b8' }}
                style={{ fontSize: '12px' }}
              >
                {dadosEstados.map((_entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    // contorno branco separa fatias adjacentes (contraste de forma)
                    stroke="#ffffff"
                    strokeWidth={2}
                    fill={
                      CORES_PIE[
                        index % CORES_PIE.length
                      ]
                    }
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) => [
                  Number(value ?? 0).toLocaleString('pt-BR'),
                  'Doses'
                ]}
              />

              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
                wrapperStyle={{
                  fontSize: '12px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </section>

      </section>
    </main>
  );
};

export default Dashboard;