import {type Product} from './product.model.js';

export interface CreateProductDTO
  extends Readonly<Omit<Product, 'id' | 'category' | 'creationAt' | 'updatedAt' | 'slug'>> {
    readonly categoryId: number
  }

export interface UpdateProductDTO extends Partial<CreateProductDTO>{};
