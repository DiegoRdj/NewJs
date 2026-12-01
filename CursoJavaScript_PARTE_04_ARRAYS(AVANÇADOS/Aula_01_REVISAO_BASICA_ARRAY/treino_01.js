// const nomes = new Array('nome1', ...) inutil praticamente

const nomes = ['Ichigo', 'Rukia', 'Uryu', 'Chad', 'Momo', 'Gin']

const novo = nomes // vai alterar DIRETAMENTE NO NOMES

nomes[2] = 'Orihime'
delete nomes[2] // remove o elemento mas nao altera o indice
console.log(nomes);
novo.shift() // remove no começo
const removido = novo.pop() // remove do final
console.log(nomes, removido);

nomes.push('Renji')
nomes.push('Zangetsu') // adiciona no final
nomes.unshift('Urahara') // adiciona no começo

const corta = nomes.slice(3, 6) // começa no 3 e para no 5
console.log(corta);

const nome = 'Aizen sla oq'
const nomeString = nomes.join(' ') // transforma array em String
const nomeSeparado = nome.split(' ') // vai criar um array separado por espaços

console.log(nomeSeparado);
console.log(nomeString);
