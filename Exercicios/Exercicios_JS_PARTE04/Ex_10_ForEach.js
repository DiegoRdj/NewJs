const alunos = [
    { nome: "Carlos", nota: 8 },
    { nome: "Ana", nota: 5 },
    { nome: "Pedro", nota: 9 },
    { nome: "João", nota: 4 }
];

alunos.forEach(situacao => {
    if (situacao.nota > 7) {
        console.log(`${situacao.nome} - ${situacao.nota} - Aprovado`);
    } else {
        console.log(`${situacao.nome} - ${situacao.nota} - Reprovado`);
        
    }
    
});