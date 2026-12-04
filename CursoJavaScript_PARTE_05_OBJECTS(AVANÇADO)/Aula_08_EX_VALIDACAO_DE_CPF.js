/**
 * 
 */

let cpf = '123.456.789-09';
let cpfLimpo = cpf.replace(/\D+/g, '')
let cpfArray = Array.from(cpfLimpo)
console.log(cpfArray.reduce((ac, val) => ac + Number(val), 0));

function verificarPrimeiroDigito() {
    let verificarPrimeiroDigito = cpfArray
        .slice(0, 9)
        .map((valor, indice) => Number(valor) * (10 - indice))
        .reduce(function (ac, valor) {
            ac += valor
            return ac
        }, 0)

    let digito = 11 - (verificarPrimeiroDigito % 11)

    if (digito > 9) {
        return 0
    } else {
        return digito
    }

}
console.log(verificarPrimeiroDigito());

function verificarSegundoDigito() {
    let verificaSegundo = cpfArray
        .slice(0, 10)
        .map((valor, indice) => Number(valor) * (11 - indice))
        .reduce(function (ac, valor) {
            ac += valor
            return ac
        }, 0)

    let digito = 11 - (verificaSegundo % 11)

    if (digito > 9) {
        return 0
    } else {
        return digito
    }
}

console.log(verificarSegundoDigito());



