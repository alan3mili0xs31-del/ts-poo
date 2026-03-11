import { type Product } from "./product.model.js";
import { type CreateProductDTO, type UpdateProductDTO } from "./product.dtos.js";
import {Axios} from 'axios';

export class ProductService {
  private static api: Axios = new Axios();

  static readonly getProducts = async (
    offset: number = 0, limit: number = 5): Promise<Product[]> => {
    const result = await this.api.get(
      `https://api.escuelajs.co/api/v1/products?offset=${offset}&limit=${limit}`);
    return JSON.parse(result.data);
  };

  static readonly getProductById = async (id: number): Promise<Product> => {
    const result = await this.api.get(`https://api.escuelajs.co/api/v1/products/${id}`);
    if (result.status === 400)
      throw new Error(`No product found with id: ${id}.`);
    return JSON.parse(result.data);
  };

  static readonly createProduct = async (data: CreateProductDTO): Promise<Product> => {
    const newProduct = JSON.stringify(data);
    const result = await this.api.post(
      'https://api.escuelajs.co/api/v1/products/',
      newProduct,
      { headers: {"Content-Type": "application/json"}});
    return JSON.parse(result.data);
  };

  static readonly updateProduct = async (
    id: number, changes: UpdateProductDTO): Promise<Product> => {
    const result = await this.api.put(
      `https://api.escuelajs.co/api/v1/products/${id}`,
      JSON.stringify({precio: 100}),
      { headers: {"Content-Type": "application/json"}});
    if (result.status === 400)
      throw new Error(`No product found with id: ${id}.`);
    return JSON.parse(result.data);
  };

  static readonly deleteProduct = async (id: number): Promise<boolean> => {
    const result = await this.api.delete(`https://api.escuelajs.co/api/v1/products/${id}`);
    if (result.status === 400)
      throw new Error(`No product found with id: ${id}.`);
    return JSON.parse(result.data);
  };
};
