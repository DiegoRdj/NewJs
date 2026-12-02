const a = [1, 2, 3];
const b = [4, 5, 6];
const c = [7, 8, 9];

let d = a.concat(b).concat(c)
console.log(d);

const e = [...a , ...b , ...c]
console.log(e);
