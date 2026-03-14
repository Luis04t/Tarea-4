export default interface ProductDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  cost: number;
  currStock: number;
  stockMin: number;
  status: string;
}