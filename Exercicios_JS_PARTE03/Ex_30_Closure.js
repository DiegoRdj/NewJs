function criarContador() {
let contador = 0
    return {
       incrementar(){
        contador += 1
       },
       decrementar(){
        contador -= 1
       },
       mostrarContador(){
        return(contador)
       }
    }

}
let criar = criarContador()
criar.incrementar()
criar.incrementar()
criar.incrementar()
criar.decrementar()
criar.decrementar()
console.log(criar.mostrarContador());
