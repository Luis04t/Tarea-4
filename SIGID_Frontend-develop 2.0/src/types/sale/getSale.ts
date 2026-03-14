export interface getSale{
  id: string;
  buyerName: string;
  sellerName: string;
  buyerDate: Date;
  rncBuyer: string;
  ncf: string;
  saleDetails: saleDetails[]; //el conjunto de productos con la informacion
}

interface saleDetails {
  id: string;
  productName: string;
  quantity: number;
  subtotal: number;
  total: number;
}