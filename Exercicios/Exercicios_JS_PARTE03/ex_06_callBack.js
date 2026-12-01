let executarOperacao = (a, b, operacao) => {
        return operacao(a,b)
   }
console.log(executarOperacao(10, 5, (a, b) => a + b))
console.log(executarOperacao(10, 5, (a, b) => a * b))