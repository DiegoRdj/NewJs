function ConstrutorDeProduro(nome, preco) {
    this.nome = nome
    this.preco = preco

    this.mostrarProduto = function () {
        return `${this.nome} custa R$${this.reco}`
    }
}
const produto = new ConstrutorDeProduro("Xbox", 2670.99)
console.log(produto.mostrarProduto());
