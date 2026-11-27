let processarNome = (nome,callback) => {
    return callback(nome)
}

console.log(processarNome("Joker", function (nome) {
    return(`Ola ${nome}`);    
}));
