export interface Producto {
  id: number;
  name: string;
  description: string;
  price: number;
  cost: number;
  currStock: number;
  stockMin: number;
  status: string;
}

export interface FormErrors {
  [key: string]: string;
}