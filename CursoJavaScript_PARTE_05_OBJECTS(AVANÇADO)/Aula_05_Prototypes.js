function Pessoa(nome, sobrenome) {
    this.nome = nome;
    this.sobrenome = sobrenome;
    // this.nomeCompleto = () => "ORIGINAL "+ this.nome + ' ' + this.sobrenome
}

Pessoa.prototype.nomeCompleto                                          = function () {
    return this.nome + ' ' + this.sobrenome;
} //todos ligados a PESSOA, vao ter o "EAE" do protype


const pessoa1 = new Pessoa("Joker", 'Personas')
const pessoa2 = new Pessoa("Yu", 'Narukami')
const data = new Date()

console.log(data.getFullYear());


console.dir(pessoa1);
console.dir(pessoa2);
