let tarefas = [];

function adicionarTarefa() {
    let input = document.getElementById("inputTarefa");
    let tarefa = input.value.trim().toUpperCase();

    // Não deixar adicionar vazio
    if (tarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    // Verifica tarefa repetida
    if (tarefas.includes(tarefa)) {
        alert("Essa tarefa já existe na lista!");
        input.value = "";
        return;
    }

    // Adiciona no array
    tarefas.push(tarefa);

    // Atualiza a lista na tela
    atualizarLista();

    // Limpa campo
    input.value = "";
}


// Atualiza visualmente a lista
function atualizarLista() {
    let lista = document.getElementById("listaTarefas");
    lista.innerHTML = "";

    tarefas.forEach((item) => {
        let li = document.createElement("li");
        li.textContent = item;
        lista.appendChild(li);
    });
}


// LIMPAR LISTA (exigência da atividade)
function limparLista() {
    tarefas = [];
    atualizarLista();
}


// ORDENAR LISTA (exigência da atividade)
function ordenarLista() {
    tarefas.sort();   // ordena A–Z
    atualizarLista();
}
