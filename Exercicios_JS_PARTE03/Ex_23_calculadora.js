function calculadora(n1, n2, operacao) {
    if (operacao == "+") {
        return n1 + n2
    } else if (operacao == "-") {
        return n1 - n2
    }  else if (operacao == "*") {
        return n1 * n2
    }  else if (operacao == "/") {
        return n1 / n2
    }
}

console.log(calculadora(10, 20, "*"));
