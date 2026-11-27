function executarOperacao(a, b, callback) {
    return callback(a, b)
}

console.log(executarOperacao(10, 5, (a, b) => a + b));
console.log(executarOperacao(10, 5, (a, b) => a * b));
console.log(executarOperacao(40, 20, (a, b) => a - b));
