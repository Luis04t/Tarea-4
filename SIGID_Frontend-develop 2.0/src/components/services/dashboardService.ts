import apiClient from "../../api/apiClient";

export interface DashboardSummary {
  totalProducts: number;
  totalInventoryValue: number;
  lowStockProducts: number;
}

export interface LowStockProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  cost: number;
  currentStock: number;
  minimumStock: number;
  stockDifference: number;
  status: string;
}


const delay = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms));


export const dashboardService = {

  getSummary: async (): Promise<DashboardSummary> => {


    const response = await apiClient.get(`inventory/stats`);
    return response.data?.data ?? response.data;
  },

  getLowStock: async (): Promise<LowStockProduct[]> => {

    

    const response = await apiClient.get(`inventory/low-stock`);
    const data = response.data?.data ?? response.data;
    return Array.isArray(data) ? data : [];
  }

};