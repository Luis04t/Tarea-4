import React from 'react';
import { 
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, 
  CartesianGrid, Tooltip, Legend, ResponsiveContainer 
} from 'recharts';

interface AnalisisProps {
  loading: boolean;
  analisisResult: string;
  chartData: {
    productosGrafico: { nombre: string; stock: number }[];
    distribucionStock: { name: string; value: number }[];
    estadisticas: {
      totalProductos: number;
      valorInventario: number;
      productosStockBajo: number;
    };
  };
  onGenerarIA: () => void;
}

const COLORS = ['#FF6B35', '#27AE60', '#E74C3C', '#3498DB'];

export const AnalisisDashboard: React.FC<AnalisisProps> = ({ 
  loading, analisisResult, chartData, onGenerarIA 
}) => {
  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 'bold', margin: 0 }}>Análisis con IA</h2>
        <p style={{ color: '#666', fontSize: '1.1rem', marginTop: '0.5rem' }}>Predicción de demanda y recomendaciones inteligentes</p>
      </header>

      {/* Tarjetas de Estadísticas Reales */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <div style={cardStyle("#ff8c42")}>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>Valor Total Inventario</span>
          <h3 style={{ fontSize: '1.8rem', margin: '0.5rem 0' }}>RD$ {chartData.estadisticas.valorInventario.toLocaleString()}</h3>
        </div>
        <div style={cardStyle("#27AE60")}>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>Productos Registrados</span>
          <h3 style={{ fontSize: '1.8rem', margin: '0.5rem 0' }}>{chartData.estadisticas.totalProductos}</h3>
        </div>
        <div style={cardStyle("#E74C3C")}>
          <span style={{ fontSize: '0.9rem', color: '#666' }}>Alertas de Stock Bajo</span>
          <h3 style={{ fontSize: '1.8rem', margin: '0.5rem 0' }}>{chartData.estadisticas.productosStockBajo}</h3>
        </div>
      </div>

      {/* Gráficos Reales */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <div style={graphContainerStyle}>
          <h4 style={{ marginBottom: '1rem' }}>Disponibilidad (Top 10 Productos)</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData.productosGrafico}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="nombre" fontSize={11} tick={{fill: '#666'}} />
              <YAxis fontSize={12} />
              <Tooltip cursor={{fill: '#fff5f0'}} />
              <Bar dataKey="stock" fill="#ff8c42" radius={[4, 4, 0, 0]} name="Stock Actual" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={graphContainerStyle}>
          <h4 style={{ marginBottom: '1rem' }}>Estado del Inventario</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={chartData.distribucionStock} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={5} dataKey="value">
                {chartData.distribucionStock.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bloque de IA */}
      <div style={{ backgroundColor: '#fff5f0', padding: '3rem', borderRadius: '15px', border: '2px solid #ff8c42' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div>
            <h3 style={{ color: '#ff8c42', display: 'flex', alignItems: 'center', gap: '10px', marginTop: 0 }}>
              🧠 Análisis Inteligente
            </h3>
            <p style={{ fontWeight: 'bold', fontSize: '1.1rem', marginBottom: '1rem' }}>¿Qué hace el análisis con IA?</p>
            <ul style={{ paddingLeft: '1.2rem', lineHeight: '2', color: '#444' }}>
              <li>Analiza tendencias de ventas históricas</li>
              <li>Predice demanda futura (próximos 30 días)</li>
              <li>Identifica productos con riesgo de agotamiento</li>
              <li>Genera recomendaciones de reabastecimiento</li>
              <li>Detecta productos de baja rotación</li>
            </ul>
          </div>

          <div style={{ textAlign: 'center', borderLeft: '1px solid #ffdbc2', paddingLeft: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0' }}>¿Necesitas una predicción de compra?</h3>
            <p style={{ color: '#666', marginBottom: '1.5rem' }}>Gemini analizará tus tendencias para optimizar tu capital.</p>
            <button 
              onClick={onGenerarIA}
              disabled={loading || chartData.estadisticas.totalProductos === 0}
              style={{ 
                backgroundColor: '#ff8c42', color: 'white', padding: '1.1rem', 
                borderRadius: '10px', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' 
              }}
            >
              {loading ? "Analizando datos actuales..." : "✨ Generar Análisis con IA"}
            </button>
          </div>
        </div>

        {analisisResult && (
          <div style={{ marginTop: '2.5rem', backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', borderLeft: '6px solid #ff8c42', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            <h4 style={{ color: '#ff8c42', margin: '0 0 0.5rem 0' }}>🤖 Recomendación del Sistema:</h4>
            <p style={{ lineHeight: '1.6', color: '#333', margin: 0 }}>{analisisResult}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const cardStyle = (color: string) => ({
  backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px', 
  border: '1px solid #e5e7eb', borderTop: `5px solid ${color}`, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' 
});

const graphContainerStyle = {
  backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px', 
  border: '1px solid #e5e7eb', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' 
};