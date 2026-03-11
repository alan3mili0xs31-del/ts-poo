(async ()=>{
  const sumar = (a: number, b: number): number => a + b;
  const multiplicar = (a: number, b: number): number => a * b;
  const restar = (a: number, b: number): number => a - b;
  const dividir = (a: number, b: number): number => {
    if (b === 0)
      throw new Error('Dividision over zero is not allowed.');
    return a / b;
  };

  // This is like a delegator
  type myCallBackOperator = (a: number, b: number) => number;

  const operar = (
    callbackfn: myCallBackOperator,
    x: number,
    y: number
  ) => {
    const result: number = callbackfn(x, y);
    console.log(result);
  }

  operar(sumar, 1, 2);
  operar(restar, 5, 1);
  operar(multiplicar, 4, 5);
  operar(dividir, 10, 2);
  /*
  interface Product {
    title: string,
    price: number
  }

  const cargarCompra = (carrito: Product[]) => {
    console.log('Cargando carrito de productos...');
    return carrito;
  };

  const procesarPago = (carrito: Product[]): [number, Product[]] => {
    console.log('Generando total....');
    let total = 0;
    setTimeout(() => {
      carrito.forEach(item => total += item.price);
      console.log('Total generado!');
      return [total, carrito];
    });

  }

  const imprimirFactura = (datos: [number, Product[]]): string => {
    let factura: string = '';
    datos[1].forEach(product => factura += `Item: ${product.title} --- Price: ${product.price}\n`);
    factura += `Total a pagar: $${datos[0]}`;
    return factura;
  }*/
    /*
    setTimeout(() => console.log('Estoy lavando los alimentos.'), 2000);
    setTimeout(() => console.log('Los alimentos se estan cocinando.'), 5000);
    setTimeout(() => console.log('Estoy siviendo los alimentos.'), 3000);
    console.log('Todos a cenar!');


    setTimeout(() => {
      console.log('Estoy lavando los alimentos.');
      setTimeout(() => {
        console.log('Los alimentos se estan cocinando.');
          setTimeout(() => {
            console.log('Estoy siviendo los alimentos.');
            console.log('Todos a cenar!');
          }, 3000);
      }, 5000);
    }, 2000);
    */

    const lavarAlimentos = () => 'Alimentos lavados.';
    const cocinarAlimentos = () => 'Alimentos cocinados.';
    const servirAlimentos = () => 'Comida servida.';
    const llamarATodosACenar = () => 'Todos a cenar!';
    // Callback is a function passed as parameter to another function and called inside.
    // This is the first way js gave us to do multithread and asynchronous programming.
    /*
    console.log('Voy a lavar los alimentos.');
    setTimeout(() => {
      console.log(lavarAlimentos());
      console.log('Voy a poner a cocinar los alimentos.');
      setTimeout(() => {
          console.log(cocinarAlimentos());
          console.log('Voy a servir los alimentos.');
          setTimeout(() => {
            console.log(servirAlimentos());
            console.log(llamarATodosACenar());
          }, 3000);
      }, 5000);
    }, 2000);
    */
   // Promise is an object that can resolve or reject as result.
   // This along .then() are the second solution in asynchronous programming js solution.
    const programarTarea = (delay: number, operation: () => string): Promise<string> => {
      return new Promise((resolve) =>
        setTimeout(() => resolve(operation()), delay)
      );
    }

    const cookDinnerPromises = () => {
      console.log('Voy a lavar los alimentos.');
      programarTarea(2000, lavarAlimentos)
      .then(data => {
        console.log(data);
        console.log('Voy a poner a cocinar los alimentos.');
        return programarTarea(5000, cocinarAlimentos);
      })
      .then(data => {
        console.log(data);
        console.log('Voy a servir los alimentos.');
        return programarTarea(3000, servirAlimentos);
      })
      .then((data => {
        console.log(data);
        console.log(llamarATodosACenar());
      }));
    }


  // And the final and last improve to do asynchronous programming is
  // using promises and async/await.
  // await is like .then() and make our program wait for the task to resolve it.
  const cookDinnerAsync = async () => {
    console.log('Voy a lavar los alimentos.');
    const task1 = await programarTarea(2000, lavarAlimentos);
    console.log(task1);
    console.log('Voy a poner a cocinar los alimentos.');
    const task2 = await programarTarea(5000, cocinarAlimentos);
    console.log(task2);
    console.log('Voy a servir los alimentos.');
    const task3 = await programarTarea(3000, servirAlimentos);
    console.log(task3);
    console.log(llamarATodosACenar());
    console.log('Este es codigo sincrono!');
  }

  cookDinnerAsync();

})()
