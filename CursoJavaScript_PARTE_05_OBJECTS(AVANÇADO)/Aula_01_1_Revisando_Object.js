const pessoa = {
    // corpo
    nome: "Joker",
    sobrenome: "Personas"
}
const chave = 'sobrenome'
console.log(pessoa.nome);
console.log(pessoa[chave]); // é interessante pq é dinamica

const pessoa2 = new Object();
pessoa2.nome = 'Yu'
pessoa2.sobrenome = 'Narukami'
pessoa2.idade = 32

console.log(pessoa2.nome, pessoa2.sobrenome);

delete pessoa2.sobrenome
console.log(pessoa2);

pessoa2.falarNome = function () {
    return (`${this.nome} esta falando seu nome`);   
}

pessoa2.getDataNascimento = function () {
    const data = new Date()  
    return data.getFullYear() - this.idade;
}

console.log(pessoa2.getDataNascimento());
console.log(pessoa2.falarNome());

for (const chave in pessoa2) {
    console.log(pessoa2[chave, chave]);
}
