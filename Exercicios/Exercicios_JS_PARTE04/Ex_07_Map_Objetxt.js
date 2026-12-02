const jogos = [
    { nome: "Persona 5", preco: 200 },
    { nome: "Minecraft", preco: 100 },
    { nome: "GTA VI", preco: 450 }
];

let aplicarDesconto = jogos.map(valor => ({
    nome: valor.nome,
    preco: valor.preco - (valor.preco * 20 / 100)
}))
console.log(aplicarDesconto);
console.log(jogos);
