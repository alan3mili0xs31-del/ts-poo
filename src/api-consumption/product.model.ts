import {type Category} from './category.model.js';

export interface Product {
    id: number,
    title: string,
    slug: string,
    price: number,
    description: string,
    category: Category,
    images: string[],
    creationAt: string,
    updatedAt: string
  }
