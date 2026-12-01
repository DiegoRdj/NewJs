function criarInventario() {
    let itens = []
    return  {
        adicionarItem(nome){
            itens.push(nome)
        },
        removerItem(nome){
            const indice = itens.indexOf(nome);
            if (indice !== -1) {
            itens.splice(indice, 1);
            }
        },
        listarItens(){
          for (const element of itens) {
            console.log(element);
          }  
        }
    }
}
let inventario = criarInventario()
inventario.adicionarItem("Espada")
inventario.adicionarItem("Poção")
inventario.adicionarItem("fone")
inventario.removerItem("fone")
inventario.listarItens()

