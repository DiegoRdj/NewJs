function filtrarNumeros(numeros, callback) {
   let resultados = []

   for (const numero of numeros) {
        if (callback(numero)) {
            resultados.push(numero)
        }
   }
   return resultados
}

console.log(filtrarNumeros([1,2,3,5,6,7,8], function (par) {
    return par % 2 == 0
}));
