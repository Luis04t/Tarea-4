export default interface CreateProductDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  cost: number;
  currStock: number;
  stockMin: number;
  status: string;
}