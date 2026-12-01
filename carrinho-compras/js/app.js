limpar();

function adicionar(){

    // componentes
    let selectProduto = document.getElementById('produto');
    let inputQuantidade =  document.getElementById('quantidade');
    let listaProdutos = document.getElementById('lista-produtos');
    let spanValorTotal = document.getElementById('valor-total');

    //dados do produto
    let produto = selectProduto.value;    
    let dadosProduto = produto.split('-');
    let nomeProduto = dadosProduto[0];
    let precoProduto = tratarValor(dadosProduto[1]);
    console.log(produto);    
    console.log(dadosProduto);

    
    //quantidade
    let quantidade = parseInt(inputQuantidade.value);
    console.log(quantidade);
    
    if (isNaN(quantidade) || quantidade <= 0) {
        alert('Quantidade inválida');
        return;
    }


    //total
    let valorTotal = tratarValor(spanValorTotal.innerHTML);
    console.log(valorTotal);

    let totalItem = quantidade * precoProduto;
    valorTotal = valorTotal + totalItem;

    //let qtde = '1';
    //let nomeProduto = 'Celular'
    //let preco = '1400';
    console.log(valorTotal.innerHTML);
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
    
    spanValorTotal.innerHTML = 'R$'+valorTotal+",00";

    //limpeza
    inputQuantidade.value = '';
    selectProduto.selectedIndex = 0;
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