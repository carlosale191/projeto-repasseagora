
//cadastro de usuários
function enviarCadastro(event) {
    event.preventDefault();

    try {
        const novoUsuario = {
            //simula um id
            id: Date.now(),
            nome: document.forms["criarConta"]["nome"].value.trim(),
            email: document.forms["criarConta"]["email"].value.trim(),
            cidade: document.forms["criarConta"]["cidade"].value.trim(),
            uf: document.forms["criarConta"]["uf"].value.trim(),
            cep: document.forms["criarConta"]["cep"].value.trim(),
            logradouro: document.forms["criarConta"]["logradouro"].value.trim(),
            bairro: document.forms["criarConta"]["bairro"].value.trim(),
            numero: document.forms["criarConta"]["numero"].value.trim(),
            telefone: document.forms["criarConta"]["fone"].value.trim(),
            senha: document.forms["criarConta"]["senha"].value.trim(),
            data: new Date()
        };

        for (let campo in novoUsuario) {
            if (novoUsuario[campo] === "" || campo === null) {
                alert('Preencha todos os campos.');
                return;
            }
        }


        //faz um array de objetos
        const usuariosExistentes = JSON.parse(localStorage.getItem('usuarios')) || [];
        usuariosExistentes.push(novoUsuario);
        localStorage.setItem('usuarios', JSON.stringify(usuariosExistentes));

        const recuperaObj = JSON.parse(localStorage.getItem('usuarios'));
        console.log(recuperaObj)
        alert("Usuário criado com sucesso!")
        document.forms["criarConta"].reset();
    } catch (e) {
        alert('Ocorreu um erro inesperado: ', e.message);
    }
}

//cadastro de produto
function enviarProduto(event) {
    event.preventDefault();

    try {
        const novoProduto = {
            id: Date.now(),
            item: document.forms["cadastroProduto"]["item"].value.trim(),
            descricao: document.forms["cadastroProduto"]["descricao"].value.trim(),
            categoria: document.forms["cadastroProduto"]["categoria"].value.trim(),
            tempo: document.forms["cadastroProduto"]["tempo"].value.trim(),
            estado: document.forms["cadastroProduto"]["estado"].value.trim(),
            tipo: document.forms["cadastroProduto"]["tipo"].value.trim(),
            data: new Date()
        };

        for (let campo in novoProduto) {
            if (novoProduto[campo] === "" || novoProduto[campo] === null) {
                alert('Preencha os campos necessários');
                return;
            }
        }


        const produtosExistentes = JSON.parse(localStorage.getItem('produtos')) || [];
        produtosExistentes.push(novoProduto);
        localStorage.setItem('produtos', JSON.stringify(produtosExistentes));

        const recuperaObj = JSON.parse(localStorage.getItem('produtos'));
        console.log(recuperaObj)
        alert('Produto cadastrado com sucesso!');
        document.forms["cadastroProduto"].reset();
    } catch (e) {
        alert('Ocorreu um erro inesperado: ', e.message);
    }
}

function efetuarLogin(event) {
    event.preventDefault();
    const emailLogin = document.getElementById('emailLogin').value.trim();
    const senhaLogin = document.getElementById('senhaLogin').value.trim();

    try {
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        const usuarioEncontrado = usuarios.find(
            usr => usr.email === emailLogin && usr.senha === senhaLogin);

        if (usuarioEncontrado) {
            window.location.href = "cadastroProd.html";
        } else {
            document.forms['login'].reset();
            alert('E-mail ou senha inválidos.')
        }
    } catch (e) {
        alert('Ocorreu um erro inesperado: ', e.message);
    }


}