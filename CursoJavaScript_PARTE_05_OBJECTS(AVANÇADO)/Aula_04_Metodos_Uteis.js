const produto = {nome: "Caneca", preco: 1.8};
const outraCOisa = {
    ...produto,  // copiou produto
    material: "porcelana"
}
// Object.freeze(produto);
// produto.nome = "outro nome" // nao altera pois congelou

const caneca = Object.assign({}, produto, { material: 'porcelana'}) // faz o mesmo de outra coisa


const outraCaneca = {nome: produto.nome, preco: produto.preco} 

produto.nome = "Jason"
outraCOisa.preco = 2.5
console.log(outraCOisa);
console.log(caneca);
console.log(outraCaneca);
console.log(produto);

Object.defineProperty(produto, 'nome', {
    writable: false,
    configurable: false,
    value: "Ichigo"
})

console.log(Object.getOwnPropertyDescriptor(produto, 'nome'));
// verifica   
//   value:
//   writable:
//   enumerable: 
//   configurable:

console.log(Object.keys(produto)); // nome e preco, as chaves
console.log(Object.values(produto)); // os valores
console.log(Object.entries(produto)); // nome, ichigo - preco, 1.8

for (const entry of Object.entries(produto)) {
    console.log(entry[0], entry[1]); //mostra nome e preco   
}
