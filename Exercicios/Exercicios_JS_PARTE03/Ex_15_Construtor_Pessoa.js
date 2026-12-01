function Pessoa(nome, idade) {
    this.nome = nome
    this.idade = idade

    this.chamarNome = function () {
        return `${this.nome} tem ${this.idade} anos`
   };
}
const novaPessoa = new Pessoa('joker', 16)
console.log(novaPessoa.chamarNome());
