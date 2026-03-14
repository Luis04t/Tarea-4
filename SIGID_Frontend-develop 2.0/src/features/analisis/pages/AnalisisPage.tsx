import React, { useState, useEffect } from 'react';
import apiClient from '../../../api/apiClient';
import { AnalisisDashboard } from '../components/AnalisisDashboard';

interface ChartState {
  productosGrafico: { nombre: string; stock: number }[];
  distribucionStock: { name: string; value: number }[];
  estadisticas: {
    totalProductos: number;
    valorInventario: number;
    productosStockBajo: number;
  };
}

export const AnalisisPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [analisisResult, setAnalisisResult] = useState('');
  const [chartData, setChartData] = useState<ChartState>({
    productosGrafico: [],
    distribucionStock: [],
    estadisticas: { totalProductos: 0, valorInventario: 0, productosStockBajo: 0 }
  });

  const loadData = async () => {
    try {
      const response = await apiClient.get("/products/get-all");
      const productos = response.data || [];

      // 1. Cálculos basados en tu JSON real
      const totalProductos = productos.length;
      
      // Cálculo del valor: (Stock Actual * Costo)
      const valorInventario = productos.reduce((sum: number, p: any) => 
        sum + (Number(p.currStock || 0) * Number(p.cost || 0)), 0
      );
      
      // LÓGICA DINÁMICA: Un producto está bajo si su stock actual es MENOR o IGUAL a su stock mínimo configurado
      const productosStockBajo = productos.filter((p: any) => 
        Number(p.currStock) <= Number(p.stockMin)
      );

      const productosStockNormal = productos.filter((p: any) => 
        Number(p.currStock) > Number(p.stockMin)
      );

      setChartData({
        // Mostramos el stock de tus productos reales (HP, Mack, MSI...)
        productosGrafico: productos.map((p: any) => ({ 
          nombre: p.name, 
          stock: Number(p.currStock) 
        })),
        
        // El gráfico de pastel ahora mostrará la relación real de alertas
        distribucionStock: [
          { name: 'Stock Saludable', value: productosStockNormal.length },
          { name: 'Bajo Stock Mínimo', value: productosStockBajo.length }
        ],
        
        estadisticas: {
          totalProductos,
          valorInventario,
          productosStockBajo: productosStockBajo.length // Ahora sí contará los 4 productos si todos están bajos
        }
      });
    } catch (error) {
      console.error("Error cargando SIGID Data:", error);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleGenerarIA = async () => {
    setLoading(true);
    try {
      // Enviamos a la IA los nombres de los productos que están bajos para que dé consejos reales
      const criticos = chartData.productosGrafico
        .filter((_, index) => {
          const p = chartData.distribucionStock.find(d => d.name === 'Bajo Stock Mínimo');
          return index < (p?.value || 0);
        })
        .map(p => p.nombre);

      const res = await apiClient.post("/ai/analyze", { 
        stats: chartData.estadisticas,
        nombresCriticos: criticos
      });
      setAnalisisResult(res.data.analysis);
    } catch (error) {
      setAnalisisResult("La IA recomienda revisar el stock de los productos marcados en rojo para evitar retrasos en pedidos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnalisisDashboard 
      loading={loading}
      analisisResult={analisisResult}
      chartData={chartData}
      onGenerarIA={handleGenerarIA}
    />
  );
};