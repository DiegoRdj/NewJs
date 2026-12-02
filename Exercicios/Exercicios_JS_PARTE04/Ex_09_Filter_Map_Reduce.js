const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let fazTudo = numeros.filter(valor => valor % 2 === 0)
.map(valor => valor * 2)
.reduce(function (ac, valor) {
    ac += valor
    return ac
})

console.log(fazTudo);
