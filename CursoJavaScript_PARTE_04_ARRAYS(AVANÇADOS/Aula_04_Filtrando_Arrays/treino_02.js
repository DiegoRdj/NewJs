const pessoas = [
    { nome: 'Ichigo', idade: 15},
    { nome: 'Midoriya', idade: 16},
    { nome: 'Lu Guang', idade: 51},
    { nome: 'Nice', idade: 20},
    { nome: 'Anya', idade: 7},
    { nome: 'Renji', idade: 200}
];

const pessoasComNomeGrande = pessoas.filter(obj => obj.nome.length >= 5)
const pessoasComMaisDe50 = pessoas.filter(valor => valor.idade >= 50)
const pessoasQueTerminaComA = pessoas.filter(obj => obj.nome.toLocaleLowerCase().endsWith('a'))

console.log("Nomes grandes");
console.log(pessoasComNomeGrande);
console.log();


console.log("Pessoas com mais de 50");
console.log(pessoasComMaisDe50);
console.log();

console.log("Nomes que terminam com A");
console.log(pessoasQueTerminaComA);
console.log();