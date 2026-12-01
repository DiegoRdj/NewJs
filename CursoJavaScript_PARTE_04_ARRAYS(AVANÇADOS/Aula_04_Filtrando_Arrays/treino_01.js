//               0   1   2  3  4  5  6  7  8  9   10  11  12
const numeros = [5, 50, 80, 1, 2, 3, 5, 8, 7, 11, 15, 22, 27]

//criando função por fora
//  function callbackFilter(valor, indice, array) {
//     console.log(valor, indice, array);
    
//      return valor > 10
//  } 

// const numerosFiltrados2 = numeros.filter(callbackFilter)

// const numerosFiltrados = numeros.filter(function () {
//     return valor > 10;
// })

const numerosFiltrados = numeros.filter(valor => valor > 10)

console.log(numerosFiltrados);
console.log(numerosFiltrados2);
