const pessoas = [
    { nome: 'Ichigo', idade: 15},
    { nome: 'Midoriya', idade: 16},
    { nome: 'Lu Guang', idade: 51},
    { nome: 'Nice', idade: 20},
    { nome: 'Anya', idade: 7},
    { nome: 'Renji', idade: 200}
];

const pessoasMaisVelha = pessoas.reduce(function (acumulador, valor) {
    if (acumulador.idade > valor.idade) return acumulador;
    return valor 
}, 0) // 0 é o inicio do acumulador

console.log(pessoasMaisVelha);
