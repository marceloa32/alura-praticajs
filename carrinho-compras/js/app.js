limpar();

function adicionar(){

    // componentes
    let selectProduto = document.getElementById('produto');
    let inputQuantidade =  document.getElementById('quantidade');

    //----------
    //extrair dados do produto
    let produto = selectProduto.value;    

    //desafio 1
    if (produto == null || produto == ""){
        alert('Produto inválido');
        return;
    }
    let dadosProduto = produto.split('-');
    let nomeProduto = dadosProduto[0];
    let precoProduto = tratarValor(dadosProduto[1]);
    
    //----------
    //quantidade
    let quantidade = parseInt(inputQuantidade.value);    
    
    //desafio 1
    if (isNaN(quantidade) || quantidade <= 0) {
        alert('Quantidade inválida');
        return;
    }

    //----------
    //incluir no carrinho
    incluirProdutoNoCarrinho(nomeProduto, quantidade, precoProduto);
    
    //----------
    //limpeza
    inputQuantidade.value = '';
    selectProduto.selectedIndex = 0;
}

function incluirProdutoNoCarrinho(nomeProduto, quantidade, precoProduto){

    console.log(`produto: ${nomeProduto} quantidade: ${quantidade} preco unitario:${precoProduto}`);
    
    let totalItem = quantidade * precoProduto;

    let listaProdutos = document.getElementById('lista-produtos');    
    
    listaProdutos.innerHTML = listaProdutos.innerHTML + 
    '<section class="carrinho__produtos__produto">'
    +'<span class="texto-azul">'
    +quantidade
    +'x</span> '
    + nomeProduto 
    +' '
    +'<span class="texto-azul">'
    +'R$'
    +totalItem
    +',00'
    +'</span>'
    '</section>'
    ;
    
    somarAoTotal(totalItem);
}

function somarAoTotal(totalItem){
    
    let spanValorTotal = document.getElementById('valor-total');
    let valorTotal = tratarValor(spanValorTotal.innerHTML);
    
    console.log(valorTotal);
    
    valorTotal = valorTotal + totalItem;
    spanValorTotal.innerHTML = 'R$'+valorTotal+",00";
}

function tratarValor(valorComCifrao){
    return parseFloat(valorComCifrao.replace('R$','').replace(',','.'));    
}

function limpar(){
    let listaProdutos = document.getElementById("lista-produtos");
    
    listaProdutos.innerHTML = '<section class="carrinho__produtos__produto">'
    +'</section">';

    let valorTotal = document.getElementById('valor-total');
    valorTotal.innerHTML = 'R$0,00';

    let inputQuantidade =  document.getElementById('quantidade');
    inputQuantidade.innerHTML = '';

    let selectProduto = document.getElementById('produto');
    selectProduto.selectedIndex = 0;
}