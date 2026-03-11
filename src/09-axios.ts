import { ProductService } from './api-consumption/product.service.js';
import { type Product } from './api-consumption/product.model.js';
import type { CreateProductDTO, UpdateProductDTO } from './api-consumption/product.dtos.js';
import { faker } from '@faker-js/faker';
// Axios => API by which we can fetch resource in node js (fetch equivalent)
(async () => {

  // Since this operation is asynchronous and takes a while to execute
  // we must to await for the operation resolution in order to get the result

  const chooseRandomId = (min: 0 | 1, max: number): number => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  let id: number = chooseRandomId(1, 100);

  try {
    const products: Product[] = await ProductService.getProducts(10, 2);
    console.log('There is a total of', products.length, 'products.');
    console.log(products);

    //const product: Product = await ProductService.getProductById(id);
    //console.log(product?.title, product?.id);

    /*
    const data: CreateProductDTO = {
      title: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      categoryId: faker.number.int({min: 1, max: 10}),
      images: [faker.image.url()],
      price: parseFloat(faker.number.float({min: 1, max: 10}).toFixed(2))
    };
    const productCreated: Product = await ProductService.createProduct(data);
    console.log(productCreated);
    */

    const changes: UpdateProductDTO = {
      description: "This Alan's description.",
      title: "The most common title of ever."
    };

    // const productChanged: Product = await ProductService.updateProduct(id, changes);
    // console.log('Product updated:', productChanged);

    const wasDeleted = await ProductService.deleteProduct(id);
    console.log(wasDeleted);
  }
  catch (error) {
    const err = error as Error;
    console.log(err.message);
  }


})();
