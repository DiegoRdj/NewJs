function somaRecursiva(soma, num = 0) {
    if (soma >= 0) {
        
        num += soma
        soma--
        
        return somaRecursiva(soma, num)
    } else{
        return num
    }
}
console.log(somaRecursiva(4));
