const form = document.getElementById("formItem");

const mensagem = document.getElementById("mensagem");

const listaItens = document.getElementById("listaItens");

const API_URL = "http://127.0.0.1:8000/itens";

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const item = {

        nome_item: document.getElementById("nome_item").value,

        categoria: document.getElementById("categoria").value,

        descricao: document.getElementById("descricao").value,

        valor: parseFloat(document.getElementById("valor").value),

        imagem: document.getElementById("imagem").value

    };

    try {

        const resposta = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(item)

        });

        const dados = await resposta.json();

        mensagem.textContent =
            `Item registrado! Código: ${dados.codigo_vault}`;

        mensagem.style.color = "green";

        form.reset();

        carregarItens();

    } catch (erro) {

        mensagem.textContent = "Erro ao registrar item";

        mensagem.style.color = "red";

        console.error(erro);

    }

});

async function carregarItens() {

    try {

        const resposta = await fetch(API_URL);

        const itens = await resposta.json();

        listaItens.innerHTML = "";

        itens.forEach(item => {

            const card = `
                <div class="card">

                    <img src="${item.imagem}" class="imagem-item">

                    <h3>${item.nome_item}</h3>

                    <p><strong>Categoria:</strong>  ${item.categoria}</p>

                    <p>${item.descricao}</p>

                    <p><strong>Valor:</strong>
                    ${Number(item.valor).toLocaleString('pt-BR',
                        {style: 'currency',
                        currency: 'BRL'
                        })}</p>

                    <span class="codigo">
                        ${item.codigo_vault}
                    </span>

                </div>
            `;

            listaItens.innerHTML += card;

        });

    } catch (erro) {

        console.error("Erro ao carregar itens:", erro);

    }

}

carregarItens();