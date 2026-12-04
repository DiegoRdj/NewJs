const pessoas = [
    { nome: 'Ichigo', idade: 15},
    { nome: 'Midoriya', idade: 16},
    { nome: 'Lu Guang', idade: 51},
    { nome: 'Nice', idade: 20},
    { nome: 'Anya', idade: 7},
    { nome: 'Renji', idade: 200}
];

const nomes = pessoas.map(obj => obj.nome)
console.log(nomes);

const idade = pessoas.map(obj => ({idade: obj.idade}))
console.log(idade);

const comIds = pessoas.map(function (obj, indice) {
    const newObj = {... obj}
    newObj.id = indice;
    return newObj   
})
console.log(comIds);
