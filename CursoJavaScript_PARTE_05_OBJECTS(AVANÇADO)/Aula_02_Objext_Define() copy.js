// defineProperty - defineProperties

function Produto(nome, preco, estoque) {
    this.nome = nome;
    this.preco = preco
    this.estoque = estoque

    Object.defineProperty(this, 'estoque', {
        enumerable: true, // mostra a chave
        value: estoque, // valor
        writable: false, // pode alterar
        configurable: false // configuravel
    })

    Object.defineProperties(this, {
        nome: {
        enumerable: true, // mostra a chave
        value: estoque, // valor
        writable: false, // pode alterar
        configurable: false // configuravel
        },
        preco: {
        enumerable: true, // mostra a chave
        value: estoque, // valor
        writable: false, // pode alterar
        configurable: false // configuravel
        }
    })

}

const p1 = new Produto("Persona", 200, 10)
delete p1.estoque; // nao funciona por conta do configurable
console.log(p1);

