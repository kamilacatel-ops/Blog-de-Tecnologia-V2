// Função responsável por alternar a classe de tema no body
function mudaTema() {
    const corpoPagina = document.body;
    
    // Altera a classe conforme o estado atual
    if (corpoPagina.classList.contains("tema-escuro")) {
        corpoPagina.classList.remove("tema-escuro");
    } else {
        corpoPagina.classList.add("tema-escuro");
    }
}

// Seleciona o botão de troca de tema pela sua classe
const botaoTema = document.querySelector(".btn-tema-escuro");

// Associa o clique do botão à execução da função de alteração de tema
botaoTema.addEventListener("click", mudaTema);