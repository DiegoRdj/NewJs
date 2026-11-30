function criarGerenciador() {
        let array = []
        id = 0
        return {
                adicionarTarefa(nome) {
                        let tarefa = {
                                id: ++ id,
                                concluida : false,
                                nomeDaTarefa : nome
                };
                        array.push(tarefa)
                },

                removerTarefa(id) {
                        array = array.filter(tarefa => tarefa.id !== id)
                },

                concluirTarefa(idParaConcluir) {
                        const item = array.find((tarefa) => tarefa.id === idParaConcluir);
                        if (item) {
                                item.concluida = true;
                        }
                },

                listarTarefa() {
                        for (const element of array) {
                                console.log(element);
                        }
                },

                FiltrarTarefa(callback) {
                        let resultados = []

                        for (const numero of array) {
                                if (callback(numero)) {
                                        resultados.push(numero)
                                }
                        }
                        return resultados       
                }
        };

}



const gerenciador = criarGerenciador();

gerenciador.adicionarTarefa("Estudar JavaScript");
gerenciador.adicionarTarefa("Jogar Persona");
gerenciador.adicionarTarefa("Ir para a faculdade");

gerenciador.listarTarefa();
gerenciador.concluirTarefa(2);

gerenciador.listarTarefa();

console.log("Tarefas concluídas:");
console.log(gerenciador.FiltrarTarefa(tarefa => tarefa.concluida));

gerenciador.removerTarefa(1);

console.log("Após a remoção:");
gerenciador.listarTarefa();