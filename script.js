const tarefas = [];

const texto = document.querySelector("#adicionartarefa");
const btnAdicionar = document.querySelector("#adicionarnovatarefa");
const ulTarefas = document.querySelector("#listadeTarefas");


const novaTarefa = () => {
    ulTarefas.innerHTML = "";

    let tarefaadd = document.querySelector("#textotarefa")


    tarefas.forEach((item, index) => {
        const addnovoItem = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        const botao = document.createElement("button");
        botao.textContent = "Deletar";
        botao.classList.add("deletar");
        const spantext = document.createElement("span");
        spantext.textContent = item;



        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                addnovoItem.style.backgroundColor = "gray";
                spantext.style.textDecoration = "Line-through";
                spantext.style.color = "#2c2929";
            } else {
                addnovoItem.style.backgroundColor = "aliceblue";
                spantext.style.textDecoration = "none";

            }
        });

        addnovoItem.appendChild(checkbox);
        addnovoItem.appendChild(spantext);
        addnovoItem.appendChild(botao);
        ulTarefas.appendChild(addnovoItem);

        botao.addEventListener("click", () => {
          
            tarefas.splice(index, 1);
           
            novaTarefa();
    });

    });
}

const adicionarNovatarefa = () => {
    const usuarioDigitou = texto.value;

    if (usuarioDigitou === "") {
        alert("Você precisa digitar algo");
        return;
    }

    tarefas.push(usuarioDigitou);
    novaTarefa();
    texto.value = "";

};
btnAdicionar.addEventListener("click", adicionarNovatarefa);
