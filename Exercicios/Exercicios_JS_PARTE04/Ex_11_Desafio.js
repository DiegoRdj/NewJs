function criarLoja() {
    let jogo = []
    let id = 0

    return {
        adicionarJogo(nome, preco, quantidade, categoria){
            id += 1
            jogo.push({nome, preco, quantidade, categoria, id})
        },
        removerJogo(id){
            jogo = jogo.filter(valor => valor.id !== id)
        },
        buscarCategoria(categoria){
            return jogo.filter(valor => valor.categoria === categoria)
        },
        listarNomes(){
            let nomes = jogo.map(nomes => nomes.nome)
            return nomes
        },
        aplicarDesconto(porcentagem){
            return jogo.map(valor => ({
            ...valor,
            preco: valor.preco - (valor.preco * porcentagem / 100)
        }))
        },

        calcularValorEstoque(){
            let valorEstoque = jogo.reduce(function (ac, valor) {
                ac += valor.quantidade * valor.preco
                return ac
            }, 0)
            return valorEstoque
        },

        listarJogos(){
            jogo.forEach(valor => {
                console.log(valor);
                
            });
        },
        calcularValorCategoria(categoria){
            let catJogo = jogo.filter(valor => valor.categoria === categoria)
            .reduce(function (ac, valor) {
                ac += valor.quantidade * valor.preco
                return ac
            }, 0)
            return catJogo
        }
    }
}

let loja = criarLoja()

loja.adicionarJogo("Persona 5 Royal", 200, 5, "RPG");
loja.adicionarJogo("Minecraft", 100, 10, "Sandbox");
loja.adicionarJogo("Persona 3 Reload", 300, 3, "RPG");
loja.adicionarJogo("GTA VI", 450, 4, "Acao");

loja.listarJogos();

console.log(loja.listarNomes());
console.log(loja.buscarCategoria("RPG"));
console.log(loja.aplicarDesconto(20));
console.log(loja.calcularValorEstoque());
console.log(loja.calcularValorCategoria("RPG"));

loja.removerJogo(2);
loja.listarJogos();