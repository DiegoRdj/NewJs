const nomes = ['Ichigo', 'Rukia', 'Uryu', 'Chad', 'Momo', 'Gin']

//                             a partir do inidice, ele adiciona
// nomes.splice(indice, delete, element1, element2, element3);

//pop
const removidos = nomes.splice(-1, 1)
console.log(nomes, removidos);

// shift
const removidosS = nomes.splice(0, 1)
console.log(nomes, removidosS);

// Push

const adicionarP =  nomes.splice(nomes.length, 1, 'Midoriya')
console.log(nomes, adicionarP);

const adicionarUS =  nomes.splice(0, 0, 'Uraraka')
console.log(nomes, adicionarP);


