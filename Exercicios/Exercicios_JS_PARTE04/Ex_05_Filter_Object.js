const produtos = [
    { nome: "Mouse", preco: 80 },
    { nome: "Teclado", preco: 150 },
    { nome: "Monitor", preco: 900 },
    { nome: "Fone", preco: 60 }
];

let precoMaiorQue100 = produtos.filter(valor => valor.preco > 100)
console.log(precoMaiorQue100);
