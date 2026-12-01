let materias = [
    {nome: "Teclado", preco: 249.99},
    {nome: "Mouse", preco: 89.99},
    {nome: "Monitor", preco: 2999.99}
]
let total = 0
for (const lista of materias) {
    total += lista.preco
}
console.log(`preco total é de R$${total}`);
