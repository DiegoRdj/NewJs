// Factory Function / Contrutor Function


// Factory Function

function criaPessoa(nome, sobrenome) {
    return{
        nome,
        sobrenome,
        nomeCompleto(){
            return `${this.nome} ${this.sobrenome}`
        }
    };
}

const p1 = criaPessoa('Ichigo', "Kurosaki")
console.log(p1.nomeCompleto());

// Constructor Function

function Pessoa(nome, sobrenome){
    this.nome = nome;
    this.sobrenome = sobrenome
    Object.freeze() // qnd faz isso, é impossivel mudar dps, so pd manipular antes, nem delete
}

const p2 = new Pessoa("Uryu", "Ishida")
p2.nome = 'Rukia'
console.log(p2);


