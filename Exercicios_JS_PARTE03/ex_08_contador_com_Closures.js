function criarContador() {
    let contador = 0

    return function() {
        contador++
        return contador
    }
}

const cont = criarContador();

console.log(cont());
console.log(cont());
console.log(cont());
console.log(cont());
