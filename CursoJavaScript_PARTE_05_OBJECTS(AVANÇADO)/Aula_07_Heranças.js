function Produto(nome, preco) {
    this.nome = nome;
    this.preco = preco;

}

Produto.prototype.aumento = function (quantia) {
    this.preco += quantia;
}

Produto.prototype.desconto = function (quantia) {
    this.preco -= quantia;
}

function Camiseta(nome, preco, cor) {
    Produto.call(this, nome, preco)
    this.cor = cor
}

function Caneca(nome, preco, material, estoque) {
    Produto.call(this, nome, preco)
    this.material = material
    this.estoque = estoque
}

Caneca.prototype = Object.create(Caneca.prototype)
Caneca.prototype.constructor = Caneca

Camiseta.prototype = Object.create(Produto.prototype)
Camiseta.prototype.constructor = Camiseta

Camiseta.prototype.aumento = function (percentual) {
    this.preco = this.preco + (this.preco * (percentual / 100))
}

const produto = new Produto("Gen", 25)

const camiseta = new Camiseta("Regata", 7.5, 'Preta')
camiseta.aumento(10)
console.log(camiseta);

Object.defineProperty(this, 'estoque', {
    enumerable: true,
    configurable: false,
    get: function () {
        return estoque
    },
    set: function (valor) {
        if (typeof valor !== 'number') return;
        estoque = valor
    }
})

const caneca = new Caneca('Caneca', 14, 'plastico', 5)

console.log(caneca);
console.log(caneca.estoque);
console.log(camiseta);
console.log(produto);
