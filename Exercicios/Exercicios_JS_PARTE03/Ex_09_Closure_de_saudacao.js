function criarSaudacao(nome){
    
    return function () {
        return `Olá ${nome}`
    }
}
const saudacaoJoker = criarSaudacao("joker")
const saudacaoMakoot = criarSaudacao("makoto")
console.log(saudacaoJoker());
console.log(saudacaoMakoot());
 
