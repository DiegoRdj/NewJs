// new Obeject -> Object.prototype
const objA = {
    chaveA: 'A'
//  ___proto___: objA
};

const objB = {
    chaveB: 'B'
//  ___proto___: objA
};

const objC = new Object();
objC.chaveC = 'C';

Object.setPrototypeOf(objB, objA); // conecta o B ate o A, permitindo usar CHAVE:A
Object.setPrototypeOf(objC, objB); // O C conecta no B q conecta no A
console.log(objB.chaveA);

function Produto(nome, preco) {
    this.nome = nome;
    this.preco = preco
}
Produto.prototype.desconto = function (percentual) {
    this.preco = this.preco - (this.preco * (percentual / 100))
}

Produto.prototype.aumento = function (percentual) {
    this.preco = this.preco + (this.preco * (percentual / 100))
}

const p1 = new Produto('Persona', 200)
p1.desconto(30)
p1.aumento(5)
console.log(p1);

// Literal
const p2 = {
    nome: 'Caneca',
    preco: 15 //NOME TEM Q SER IGUAL DAS CHAVES
}

Object.setPrototypeOf(p2, Produto.prototype)

p2.aumento(40)
console.log(p2);

const p3 = Object.create(Produto.prototype, {
    preco: {
        writable: true,
        configurable: true,
        enumerable: true,
        value: 113
    },
    tamanho: {
        writable: true,
        configurable: true,
        enumerable: true,
        value: 93
    }
})
p3.aumento(10)
console.log(p3);
