
function fatorial(numeroParaFatorar, num = 1) {
    if (numeroParaFatorar > 0) {

        num *= numeroParaFatorar;
        numeroParaFatorar--;
        
        return fatorial(numeroParaFatorar, num);
    } else {
        return num;
    }
}

console.log(fatorial(5));
