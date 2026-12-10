// Os nomes das chaves separam os dados deste projeto dos outros sites.
var chaveUsuarios = "papelIdeia_usuarios";
var chaveProdutos = "papelIdeia_produtos";
var chaveCarrinho = "papelIdeia_carrinho";
var chaveSessao = "papelIdeia_sessao";
var senhaDemonstrativa = "teste123";
var produtoAtual = null;

// Inicia somente o conteúdo correspondente à página aberta.
function iniciarPagina(pagina) {
    mostrarUsuario();

    if (pagina == "inicio") {
        mostrarInicio();
    } else if (pagina == "produtos") {
        mostrarProdutos();
    } else if (pagina == "detalhe") {
        mostrarDetalhe();
    } else if (pagina == "carrinho") {
        mostrarCarrinho();
    }
}

// JSON transforma o texto do localStorage de volta em um array.
function lerDados(chave) {
    try {
        var texto = localStorage.getItem(chave);
        if (texto == null) {
            return [];
        }

        var dados = JSON.parse(texto);
        if (!Array.isArray(dados)) {
            throw "Formato de dados inválido.";
        }
        return dados;
    } catch (erro) {
        mostrarMensagem("avisoArmazenamento", "Não foi possível ler os dados salvos. Confira se o armazenamento do navegador está disponível.", true);
        return [];
    }
}

function salvarDados(chave, dados) {
    try {
        localStorage.setItem(chave, JSON.stringify(dados));
        return true;
    } catch (erro) {
        mostrarMensagem("avisoArmazenamento", "Não foi possível salvar. O armazenamento pode estar bloqueado ou cheio. A alteração não foi concluída.", true);
        return false;
    }
}

function mostrarMensagem(id, texto, erro) {
    var elemento = document.getElementById(id);
    elemento.textContent = texto;
    if (erro) {
        elemento.className = "mensagem erro";
    } else {
        elemento.className = "mensagem";
    }
}

// textContent mostra o que foi digitado como texto, sem executar HTML.
function criarTexto(tipo, texto, classe) {
    var elemento = document.createElement(tipo);
    elemento.textContent = texto;
    if (classe) {
        elemento.className = classe;
    }
    return elemento;
}

function formatarPreco(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

function emailValido(email) {
    var posicaoArroba = email.indexOf("@");
    var posicaoPonto = email.lastIndexOf(".");
    return posicaoArroba > 0 && posicaoPonto > posicaoArroba + 1 &&
        posicaoPonto < email.length - 1 && email.indexOf(" ") == -1 &&
        email.indexOf("@", posicaoArroba + 1) == -1;
}

function cadastrarUsuario() {
    var nome = document.getElementById("nomeUsuario").value.trim();
    var email = document.getElementById("emailCadastro").value.trim().toLowerCase();
    var usuarios = lerDados(chaveUsuarios);

    try {
        if (nome == "" || email == "") {
            throw "Preencha o nome e o e-mail.";
        }
        if (!emailValido(email)) {
            throw "Digite um e-mail válido, como nome@exemplo.com.";
        }
        for (var i = 0; i < usuarios.length; i++) {
            if (usuarios[i].email == email) {
                throw "Este e-mail já está cadastrado. Use o formulário de acesso.";
            }
        }

        var usuario = { nome: nome, email: email };
        usuarios.push(usuario);
        if (salvarDados(chaveUsuarios, usuarios)) {
            document.getElementById("formCadastro").reset();
            document.getElementById("emailAcesso").value = email;
            mostrarMensagem("mensagemCadastro", "Cadastro realizado! Entre com seu e-mail e a senha teste123.", false);
        }
    } catch (erro) {
        mostrarMensagem("mensagemCadastro", erro, true);
    }
}

function entrar() {
    var email = document.getElementById("emailAcesso").value.trim().toLowerCase();
    var senha = document.getElementById("senhaAcesso").value;
    var usuarios = lerDados(chaveUsuarios);
    var usuario = null;

    try {
        if (email == "" || senha == "") {
            throw "Preencha o e-mail e a senha demonstrativa.";
        }
        if (!emailValido(email)) {
            throw "Digite um e-mail válido.";
        }
        for (var i = 0; i < usuarios.length; i++) {
            if (usuarios[i].email == email) {
                usuario = usuarios[i];
            }
        }
        if (usuario == null) {
            throw "E-mail não cadastrado. Faça seu cadastro primeiro.";
        }
        if (senha != senhaDemonstrativa) {
            throw "Senha incorreta. A senha demonstrativa é teste123.";
        }

        // A sessão guarda apenas nome e e-mail. Nenhuma senha é salva.
        if (salvarDados(chaveSessao, [usuario])) {
            document.getElementById("senhaAcesso").value = "";
            mostrarUsuario();
            mostrarMensagem("mensagemAcesso", "Bem-vindo(a), " + usuario.nome + "!", false);
        }
    } catch (erro) {
        mostrarMensagem("mensagemAcesso", erro, true);
    }
}

function mostrarUsuario() {
    var sessao = lerDados(chaveSessao);
    var botaoSair = document.getElementById("botaoSair");
    if (sessao.length > 0) {
        document.getElementById("usuarioAtual").textContent = "Olá, " + sessao[0].nome + "!";
    } else {
        document.getElementById("usuarioAtual").textContent = "";
    }
    if (botaoSair) {
        botaoSair.hidden = sessao.length == 0;
    }
}

function sair() {
    try {
        localStorage.removeItem(chaveSessao);
        mostrarUsuario();
        mostrarMensagem("mensagemAcesso", "Você saiu do acesso demonstrativo.", false);
    } catch (erro) {
        mostrarMensagem("mensagemAcesso", "Não foi possível sair. Confira o armazenamento do navegador.", true);
    }
}

// As imagens devem estar dentro da pasta imagens do próprio projeto.
function caminhoImagemValido(caminho) {
    var caminhoMinusculo = caminho.toLowerCase();
    var extensao = caminhoMinusculo.substring(caminhoMinusculo.lastIndexOf("."));
    return caminho.indexOf("imagens/") == 0 && caminho.indexOf("..") == -1 &&
        caminho.indexOf(":") == -1 && caminho.indexOf("\\") == -1 &&
        (extensao == ".svg" || extensao == ".png" || extensao == ".jpg" ||
        extensao == ".jpeg" || extensao == ".webp" || extensao == ".gif");
}

function imagemIndisponivel(imagem) {
    // Evita repetir o evento se até a imagem padrão estiver faltando.
    imagem.onerror = null;
    imagem.src = "imagens/indisponivel.svg";
    imagem.alt = "Imagem indisponível";
    if (imagem.id == "previaImagem") {
        document.getElementById("mensagemPrevia").textContent = "Imagem indisponível. Confira o caminho e o arquivo na pasta imagens.";
    }
}

function criarImagem(caminho, nome) {
    var imagem = document.createElement("img");
    imagem.alt = "Imagem de " + nome;
    imagem.onerror = function () {
        imagemIndisponivel(this);
    };
    if (caminhoImagemValido(caminho)) {
        imagem.src = caminho;
    } else {
        imagemIndisponivel(imagem);
    }
    return imagem;
}

function atualizarPrevia() {
    var caminho = document.getElementById("imagemProduto").value.trim();
    var imagem = document.getElementById("previaImagem");
    imagem.onerror = function () {
        imagemIndisponivel(this);
    };
    if (caminhoImagemValido(caminho)) {
        imagem.alt = "Prévia da imagem do produto";
        document.getElementById("mensagemPrevia").textContent = "Prévia da imagem informada. Se não aparecer, confira o arquivo.";
        imagem.src = caminho;
    } else {
        imagemIndisponivel(imagem);
        if (caminho == "") {
            document.getElementById("mensagemPrevia").textContent = "Informe o caminho de uma imagem local.";
        }
    }
}

// O contador continua salvo mesmo quando um produto é removido.
function gerarId() {
    var ultimoId = Number(localStorage.getItem("papelIdeia_ultimoId"));
    var id = new Date().getTime();
    if (id <= ultimoId) {
        id = ultimoId + 1;
    }
    localStorage.setItem("papelIdeia_ultimoId", id);
    return id;
}

function cadastrarProduto() {
    var nome = document.getElementById("nomeProduto").value.trim();
    var categoria = document.getElementById("categoriaProduto").value.trim();
    var descricao = document.getElementById("descricaoProduto").value.trim();
    var precoTexto = document.getElementById("precoProduto").value.trim();
    var imagem = document.getElementById("imagemProduto").value.trim();
    var preco = Number(precoTexto.replace(",", "."));

    try {
        if (nome == "" || categoria == "" || descricao == "" || precoTexto == "" || imagem == "") {
            throw "Preencha nome, categoria, descrição, preço e caminho da imagem.";
        }
        if (isNaN(preco) || !isFinite(preco) || preco < 0) {
            throw "Informe um preço válido, igual ou maior que zero.";
        }
        if (!caminhoImagemValido(imagem)) {
            throw "Use um caminho local como imagens/caderno.svg ou imagens/foto.png.";
        }

        var produtos = lerDados(chaveProdutos);
        var produto = {
            id: gerarId(),
            nome: nome,
            categoria: categoria,
            descricao: descricao,
            preco: Math.round(preco * 100) / 100,
            imagem: imagem
        };
        if (!isFinite(produto.preco)) {
            throw "O preço informado é muito alto.";
        }
        produtos.push(produto);
        if (salvarDados(chaveProdutos, produtos)) {
            document.getElementById("formProduto").reset();
            atualizarPrevia();
            mostrarProdutos();
            mostrarMensagem("mensagemProduto", "Produto cadastrado! Ele já aparece na página inicial.", false);
        }
    } catch (erro) {
        mostrarMensagem("mensagemProduto", erro, true);
    }
}

function mostrarInicio() {
    var produtos = lerDados(chaveProdutos);
    var lista = document.getElementById("listaInicio");
    lista.textContent = "";
    if (produtos.length == 0) {
        lista.appendChild(criarTexto("p", "Ainda não há produtos. Acesse Produtos para cadastrar o primeiro material.", "vazio"));
    }
    for (var i = 0; i < produtos.length; i++) {
        var produto = produtos[i];
        var bloco = document.createElement("article");
        bloco.className = "produto";
        bloco.appendChild(criarImagem(produto.imagem, produto.nome));
        bloco.appendChild(criarTexto("p", produto.categoria, "categoria"));
        bloco.appendChild(criarTexto("h3", produto.nome));
        bloco.appendChild(criarTexto("p", formatarPreco(produto.preco)));
        var link = criarTexto("a", "Ver produto", "botao secundario");
        link.href = "detalhe.html?id=" + produto.id;
        bloco.appendChild(link);
        lista.appendChild(bloco);
    }
}

function mostrarProdutos() {
    var produtos = lerDados(chaveProdutos);
    var lista = document.getElementById("listaCadastro");
    lista.textContent = "";
    if (produtos.length == 0) {
        lista.appendChild(criarTexto("p", "Nenhum produto cadastrado.", "vazio"));
    }
    for (var i = 0; i < produtos.length; i++) {
        var produto = produtos[i];
        var linha = document.createElement("article");
        linha.className = "linha-produto";
        linha.appendChild(criarImagem(produto.imagem, produto.nome));
        var dados = document.createElement("div");
        dados.className = "dados-produto";
        dados.appendChild(criarTexto("h3", produto.nome));
        dados.appendChild(criarTexto("p", produto.categoria));
        dados.appendChild(criarTexto("p", formatarPreco(produto.preco)));
        linha.appendChild(dados);
        var botao = criarTexto("button", "Remover", "remover");
        botao.type = "button";
        botao.value = produto.id;
        botao.onclick = function () {
            removerProduto(Number(this.value));
        };
        linha.appendChild(botao);
        lista.appendChild(linha);
    }
}

function removerProduto(id) {
    var produtos = lerDados(chaveProdutos);
    for (var i = 0; i < produtos.length; i++) {
        if (produtos[i].id == id) {
            if (!confirm("Remover o produto " + produtos[i].nome + " do catálogo?")) {
                return;
            }
            produtos.splice(i, 1);
            if (salvarDados(chaveProdutos, produtos)) {
                mostrarProdutos();
                mostrarMensagem("mensagemProduto", "Produto removido do catálogo. Itens já adicionados ao carrinho são mantidos.", false);
            }
            return;
        }
    }
}

function mostrarDetalhe() {
    // O parâmetro id no link identifica o produto escolhido na página inicial.
    var parametros = new URLSearchParams(window.location.search);
    var id = Number(parametros.get("id"));
    var produtos = lerDados(chaveProdutos);
    produtoAtual = null;
    for (var i = 0; i < produtos.length; i++) {
        if (produtos[i].id == id) {
            produtoAtual = produtos[i];
        }
    }
    if (produtoAtual == null) {
        document.getElementById("detalheProduto").hidden = true;
        mostrarMensagem("mensagemDetalhe", "Produto não encontrado. Use o link acima para voltar ao início.", true);
        return;
    }
    document.getElementById("detalheProduto").hidden = false;
    document.getElementById("nomeDetalhe").textContent = produtoAtual.nome;
    document.getElementById("categoriaDetalhe").textContent = produtoAtual.categoria;
    document.getElementById("descricaoDetalhe").textContent = produtoAtual.descricao;
    document.getElementById("precoDetalhe").textContent = formatarPreco(produtoAtual.preco);
    var imagem = document.getElementById("imagemDetalhe");
    imagem.alt = "Imagem de " + produtoAtual.nome;
    imagem.onerror = function () { imagemIndisponivel(this); };
    if (caminhoImagemValido(produtoAtual.imagem)) {
        imagem.src = produtoAtual.imagem;
    } else {
        imagemIndisponivel(imagem);
    }
}

function comprar() {
    var quantidade = Number(document.getElementById("quantidadeProduto").value);
    try {
        // Confere novamente o catálogo caso o produto tenha sido removido em outra aba.
        mostrarDetalhe();
        if (produtoAtual == null) {
            throw "Este produto não está mais disponível no catálogo.";
        }
        if (!Number.isSafeInteger(quantidade) || quantidade <= 0) {
            throw "Informe uma quantidade inteira maior que zero.";
        }
        var carrinho = lerDados(chaveCarrinho);
        var encontrado = false;
        for (var i = 0; i < carrinho.length; i++) {
            if (carrinho[i].produtoId == produtoAtual.id) {
                if (!Number.isSafeInteger(carrinho[i].quantidade + quantidade)) {
                    throw "A quantidade informada é muito alta.";
                }
                carrinho[i].quantidade += quantidade;
                encontrado = true;
            }
        }
        if (!encontrado) {
            // Copia os dados: remover o catálogo não remove o item do carrinho.
            var item = {
                produtoId: produtoAtual.id,
                nome: produtoAtual.nome,
                preco: produtoAtual.preco,
                quantidade: quantidade,
                imagem: produtoAtual.imagem
            };
            carrinho.push(item);
        }
        if (salvarDados(chaveCarrinho, carrinho)) {
            mostrarMensagem("mensagemDetalhe", "Produto adicionado ao carrinho! Quantidade adicionada: " + quantidade + ".", false);
            document.getElementById("linkCarrinho").hidden = false;
        }
    } catch (erro) {
        mostrarMensagem("mensagemDetalhe", erro, true);
    }
}

function mostrarCarrinho() {
    var carrinho = lerDados(chaveCarrinho);
    var lista = document.getElementById("listaCarrinho");
    var totalCentavos = 0;
    var unidades = 0;
    lista.textContent = "";
    if (carrinho.length == 0) {
        lista.appendChild(criarTexto("p", "Seu carrinho está vazio.", "vazio"));
    }
    for (var i = 0; i < carrinho.length; i++) {
        var item = carrinho[i];
        // Calcula em centavos para evitar diferenças de arredondamento.
        var subtotalCentavos = Math.round(item.preco * 100) * item.quantidade;
        totalCentavos += subtotalCentavos;
        unidades += item.quantidade;
        var linha = document.createElement("article");
        linha.className = "linha-produto";
        linha.appendChild(criarImagem(item.imagem, item.nome));
        var dados = document.createElement("div");
        dados.className = "dados-produto";
        dados.appendChild(criarTexto("h3", item.nome));
        dados.appendChild(criarTexto("p", "Preço unitário: " + formatarPreco(item.preco)));
        dados.appendChild(criarTexto("p", "Quantidade: " + item.quantidade));
        dados.appendChild(criarTexto("p", "Subtotal: " + formatarPreco(subtotalCentavos / 100)));
        linha.appendChild(dados);
        var botao = criarTexto("button", "Remover", "remover");
        botao.type = "button";
        botao.value = item.produtoId;
        botao.onclick = function () {
            removerDoCarrinho(Number(this.value));
        };
        linha.appendChild(botao);
        lista.appendChild(linha);
    }
    document.getElementById("totalUnidades").textContent = unidades;
    document.getElementById("totalCarrinho").textContent = formatarPreco(totalCentavos / 100);
}

function removerDoCarrinho(id) {
    var carrinho = lerDados(chaveCarrinho);
    for (var i = 0; i < carrinho.length; i++) {
        if (carrinho[i].produtoId == id) {
            if (!confirm("Remover " + carrinho[i].nome + " do carrinho?")) {
                return;
            }
            carrinho.splice(i, 1);
            if (salvarDados(chaveCarrinho, carrinho)) {
                mostrarCarrinho();
                mostrarMensagem("mensagemCarrinho", "Item removido do carrinho.", false);
            }
            return;
        }
    }
}
