function* geradorInfinito(){
    let i = 0

    while (True) {
        yield `Valor ${i}`
        i++
    }
}

let gi = geradorInfinito()
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);
console.log(gi.next().value);

