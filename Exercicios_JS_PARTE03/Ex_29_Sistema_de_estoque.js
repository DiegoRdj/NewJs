function criarProduto(nome, quantidade) {
    return{
        nome, quantidade,

        adicionarEstoque(valor){
            this.quantidade += valor
        },
        removerEstoque(valor){
            if (valor > quantidade) {
                return("ERRO, VALOR NÃO PERMITIDO");
            } else{
                this.quantidade -= valor
            }
        },
        mostrarEstoque(){
            return(`${this.nome} possui ${this.quantidade} unidades em estoque.`)
        }
    };
}

gerador = criarProduto("Xbox", 10)
gerador.adicionarEstoque(5)
gerador.removerEstoque(3)
console.log(gerador.mostrarEstoque());
