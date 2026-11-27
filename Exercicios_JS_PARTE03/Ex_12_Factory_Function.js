// Ex 12 factory function 

function criarPessoa(nome, idade) {
    return{
        nome, idade,
        aprentar(){
            return `Olá, eu sou ${this.nome} e tenho ${this.idade} anos`
        }
    }
}

const pessoa = criarPessoa("Joker", 16)
console.log(pessoa.aprentar())