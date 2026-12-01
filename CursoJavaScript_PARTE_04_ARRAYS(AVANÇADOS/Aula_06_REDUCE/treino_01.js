// reduzir tudo a um unico numero
//               0   1   2  3  4  5  6  7  8  9   10  11  12
const numeros = [5, 50, 80, 1, 2, 3, 5, 8, 7, 11, 15, 22, 27]

const total = numeros.reduce(function (acumulador, valor, indice, array) {
    acumulador += valor
    return acumulador
}, 0) // o 0 é o valor inicial, pode mandar outras coisas x

const pares = numeros.reduce(function (acumulador, valor, indice, array) {
    if (valor % 2 == 0)  acumulador.push(valor)
    return acumulador
}, [])

console.log(total);
console.log(pares);
