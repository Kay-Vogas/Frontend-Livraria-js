import { BASEURL } from "./const.js";


function rowLivrosDiv(pLivro){
    return `  <article class="livro-card">
                    <img src="data:image/png;base64,${pLivro.imagem}" alt="Capa do ${pLivro.titulo}">
                    <h3>${pLivro.titulo}</h3>
                    <p> <b>Autor:</b> ${pLivro.autor}</p>
                    <p> <b>Categoria:</b> ${pLivro.categoria}</p>
                    <p> <b>Preço:</b> R$ ${pLivro.preco}</p>
                    <a  class="btn btn-reservar">Reservar</a>
                </article>`
}



function  carregaLivros(){
    const divLivros = document.querySelector("#bodyCards");
    divLivros.innerHTML = '';

    fetch(`${BASEURL}livros`)
        .then(resp => resp.json())
        .then(liv => {
            liv.forEach(livros => {
                divLivros.innerHTML += rowLivrosDiv(livros);
            });

            const todosOsBotoes = document.querySelectorAll(".btn-reservar");

            todosOsBotoes.forEach(btn => {
                btn.addEventListener('click', () => {
                    alert("Sua Reserva para Compra foi Feita!! Verifique sua Caixa de Email.");
                
                });
            });
        });
}
    

carregaLivros();

