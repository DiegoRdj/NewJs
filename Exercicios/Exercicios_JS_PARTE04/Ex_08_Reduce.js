const produtos = [
    { nome: "Mouse", preco: 80, quantidade: 5 },
    { nome: "Teclado", preco: 150, quantidade: 3 },
    { nome: "Monitor", preco: 900, quantidade: 2 }
];

let total = produtos.reduce(function (ac, valor) {
    ac += (valor.preco * valor.quantidade)
    return ac
}, 0)
console.log(total);
