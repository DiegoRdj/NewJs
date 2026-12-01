function criarProduto(nome, preco) {
    return{
        nome,
        preco,

        mostrarPreco(){
            return `${this.nome} custa R$${this.preco}`
        }
    }
}

const produto = criarProduto("teclado", 150)
console.log(produto.mostrarPreco());