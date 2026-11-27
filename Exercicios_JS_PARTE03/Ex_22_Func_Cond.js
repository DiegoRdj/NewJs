function verificarNota(nota) {
    if (nota >= 7) {
        return "Aprovado"
    } else if (nota >= 5 && nota < 7) {
        return "Recuperação"
    } else{
        return("Reprovado")
    }
}
console.log(verificarNota(10));
