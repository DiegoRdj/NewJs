// getters and setters

function Produto(nome, preco, estoque) {
    this.nome = nome;
    this.preco = preco

    let estoquePrivado = estoque

    Object.defineProperty(this, 'estoque', {
        enumerable: true, // mostra a chave
        // value: estoque, // valor
        // writable: false, // pode alterar
        configurable: false, // configuravel,
        get: function () {
            return estoquePrivado;
        },
        set: function (valor) {
           if (typeof valor !== 'number') {
                throw new TypeError('NUMERO')
           }
            estoquePrivado = valor
        }
    })
    
}

function criarProduto(nome) {
        return {
            get nome(){
                return nome;
            },
            set nome(valor){
                valor = valor.replace('coisa.', '')
                nome = valor;
            }
        }
    }


const p1 = new Produto("Persona", 200, 10)
console.log(p1);
//p1.estoque = "valor q eu quero"
console.log(p1.estoque);

const p2 = criarProduto("Joker")
p2.nome = 'qualquer Cosia'
console.log(p2.nome);


