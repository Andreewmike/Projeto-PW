# Folha Certa

## Integrantes

- Andrew Mike Borba
- Higor dos Anjos
- Vinicius Vieira
- Henrique Coelho

## Tema

Papelaria virtual demonstrativa desenvolvida para a disciplina de Programação Web. O site permite cadastrar materiais, consultar produtos e simular compras em um carrinho.

## Como abrir o projeto

1. Mantenha os arquivos do projeto na mesma pasta.
2. Abra o arquivo `index.html` em um navegador com JavaScript e armazenamento local habilitados.
3. Use o menu para acessar as páginas de cadastro, produtos e carrinho. A página de detalhes é aberta pelo link de um produto na página inicial.

Os dados são armazenados no próprio navegador, por meio do `localStorage`. Eles continuam disponíveis após recarregar a página, mas são específicos do navegador e podem ser apagados ao limpar seus dados.


## Funcionalidades implementadas

- Cadastro de usuários com nome e e-mail e acesso demonstrativo com e-mail cadastrado e senha fictícia `teste123`.
- Mensagens de erro para campos vazios, e-mail inválido ou não cadastrado e senha incorreta.
- Cadastro e remoção de produtos, com nome, categoria, descrição, preço e caminho da imagem.
- Validação dos dados do produto e prévia da imagem, com tratamento para imagem indisponível.
- Listagem dos produtos na página inicial e abertura da página de detalhes do produto selecionado.
- Inclusão de produtos no carrinho a partir da página de detalhes, com escolha da quantidade.
- Exibição dos itens do carrinho, preços unitários, quantidades, subtotais e total geral, além de remoção individual de itens.
- Persistência de usuários, produtos e carrinho no armazenamento local do navegador e mensagens para listas vazias.
