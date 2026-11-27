function criarConta(nome, salario) {
    return{
       

        depositar(valor){
            if (valor > 0) {
                return salario += valor
            } else {
                console.log("Valor de deposito invalido. Tente Novamente....")
            }
        },

        sacar(valor){
            if (valor <= salario && valor > 0) {
                return salario -= valor
            } else {
                console.log("Valor de saque Invalido");
                
            }
        },
        mostrarSalario(){
            return `Olá ${nome}, seu saldo atual é de ${salario}`
        }
    }
}

const conta = criarConta("Makoko", 80)
conta.sacar(70)
conta.depositar(150)
console.log(conta.mostrarSalario());
