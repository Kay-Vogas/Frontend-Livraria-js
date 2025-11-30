import { BASEURL } from "./const.js";
import { getBase64, getStringBase64 } from "./utils.js";


const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalOverlay = document.getElementById('modalOverlay');
const bookForm = document.getElementById('bookForm');


const openModal = () => {
    modalOverlay.classList.remove('hidden');
};

const closeModal = () => {
    modalOverlay.classList.add('hidden');
};

openModalBtn.addEventListener('click', openModal);


closeModalBtn.addEventListener('click', closeModal);


modalOverlay.addEventListener('click', (event) => {

    if (event.target === modalOverlay) {
        closeModal();
    }
});



function rowLivros(pLivro) {
    return `<tr data-livro='${encodeURIComponent(JSON.stringify(pLivro))}' id="tr${pLivro.id}">
                            <th scope="row">${pLivro.id}</th>
                            <td>${pLivro.titulo}</td>
                            <td>${pLivro.autor}</td>
                            <td>${pLivro.categoria}</td>
                            <td>R$ ${pLivro.preco}</td>
                            <td> <button type="button" class="btn btn-primary btn-alterar"
                                data-id=${pLivro.id}>Alterar</button> <button type="button"
                                class="btn-red btn-excluir" data-id=${pLivro.id}>Excluir</button></td>
                         </tr>`;
}

function carregaLivros() {
    const bodyLivros = document.querySelector("#bodyLivros");
    bodyLivros.innerHTML = "";

    fetch(`${BASEURL}livros`)
        .then((resp) => resp.json())
        .then((livros) => {
            livros.forEach((livro) => {
                bodyLivros.innerHTML += rowLivros(livro);
            });
            associaEventos();
        });
}

carregaLivros();


function associaEventos() {

    bookForm.addEventListener('submit', async (event) => {

        event.preventDefault();

        const titulo = document.getElementById('titulo').value;
        const autor = document.getElementById('autor').value;
        const categoria = document.getElementById('categoria').value;
        const preco = document.getElementById('preco').value;
        const imagemInput = document.getElementById('imagem');
        const arquivoCapa = imagemInput.files[0];

        let novoLivro = {
            titulo: titulo,
            autor: autor,
            categoria: categoria,
            preco: parseFloat(preco)
        };

        if (arquivoCapa) {
            try {
                novoLivro.imagem = await getBase64(arquivoCapa);
            } catch (error) {
                console.error("Erro ao converter a imagem:", error);
                return;
            }
        }


        let url = `${BASEURL}livros`;
        let method = 'POST';

        // Se o formulário tiver um 'data-id', então é uma ATUALIZAÇÃO!
        if (bookForm.dataset.id) {
            url = `${BASEURL}livros/${bookForm.dataset.id}`; // Muda a URL para /livros/ID
            method = 'PUT';
        }

        const dados = JSON.stringify(novoLivro);

        console.log('Enviando requisição:', method, url);

        fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
            body: dados
        })
            .then((res) => res.text())
            .then((status) => {
                if (status.toLowerCase() == "ok") {
                    bookForm.reset();
                    delete bookForm.dataset.id;
                    closeModal();
                    carregaLivros();
                } else {
                    alert("Ocorreu um erro ao salvar.");
                }
            });

    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
            closeModal();
        }
    });

    const btnsAlterar = document.querySelectorAll(".btn-alterar");
    btnsAlterar.forEach(btn => {
        btn.onclick = (e) => {
            const tr = document.querySelector(`#tr${e.target.dataset.id}`);
            const livro = JSON.parse(decodeURIComponent(tr.dataset.livro));

             
            bookForm.querySelector("#titulo").value = livro.titulo;
            bookForm.querySelector("#autor").value = livro.autor;
            bookForm.querySelector("#categoria").value = livro.categoria;
            bookForm.querySelector("#preco").value = livro.preco;   


            // Define o ID no formulário para que o submit saiba que é uma atualização
            bookForm.dataset.id = livro.id;

            openModal(); // Abre o modal com os dados preenchidos
        }
    });

    const btnsExcluir = document.querySelectorAll(".btn-excluir");

    btnsExcluir.forEach(btn =>{
        btn.onclick = (e) =>{

            const  id = e.target.dataset.id;

            if(confirm(`Tem certeza que deseja excluir o livro de ID ${id}?`)){
                
                fetch(`${BASEURL}livros/${id}`,{
                    method: 'DELETE'
                })
                .then(res => res.text())
                .then(status => {
                    if (status.toLowerCase() == 'ok') {
                        carregaLivros(); // Recarrega a lista para remover o item excluído
                    } else {
                        alert("Não foi possível excluir o livro.");
                    }
                })    
            }

        }

    })

}