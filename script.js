
async function buscarUsuario() {

    const usuario = document.getElementById("usuario").value;

    const resultado = document.getElementById("resultado");

    if (usuario === "") {
        resultado.innerHTML = "Digite um nome de usuário!";
        return;
    }

    try {

        const resposta = await fetch(
            `https://api.github.com/users/${usuario}`
        );

        if (!resposta.ok) {
            resultado.innerHTML = "Usuário não encontrado!";
            return;
        }

        const dados = await resposta.json();

        resultado.innerHTML = `
            <img src="${dados.avatar_url}">

            <h2>${dados.name || dados.login}</h2>

            <p>@${dados.login}</p>

            <p>${dados.bio || "Este usuário não possui biografia."}</p>

            <p>Localização: ${dados.location || "Não informada"}</p>

            <p>Empresa: ${dados.company || "Não informada"}</p>

            <div class="estatisticas">

                <div>
                    <h3>${dados.followers}</h3>
                    <p>Seguidores</p>
                </div>

                <div>
                    <h3>${dados.following}</h3>
                    <p>Seguindo</p>
                </div>

                <div>
                    <h3>${dados.public_repos}</h3>
                    <p>Repositórios</p>
                </div>

            </div>

            <p>Conta criada em: ${new Date(dados.created_at).toLocaleDateString("pt-BR")}</p>

            <a href="${dados.html_url}" target="_blank">
                Acessar perfil no GitHub
            </a>
        `;

    } catch (erro) {

        resultado.innerHTML = "Erro ao consultar o GitHub.";

        console.log(erro);
    }
}


function limparPesquisa() {

    document.getElementById("usuario").value = "";

    document.getElementById("resultado").innerHTML = "";

}
