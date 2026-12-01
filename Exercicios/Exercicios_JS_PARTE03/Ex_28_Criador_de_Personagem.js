function criarPersonagem(nome, vida, status) {
    return{
        nome, vida, status,
        mostrarStatus(){
            return `${nome} possui ${vida} de vida e ${status} de ataque.`
        }
    }

}
let criador = criarPersonagem("joker", 40, 230)
console.log(criador.mostrarStatus());
