function* gerador() {
    yield 'Valor 1'
    yield 'Valor 2'
    yield 'Valor 3'
    yield 'Valor 4'
    yield 'Valor 5'
}

const g = gerador()
console.log(g.next().value);
console.log(g.next().value);
console.log(g.next().value);
console.log(g.next().value);
console.log(g.next().value);
