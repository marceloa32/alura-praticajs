let objPista = document.getElementById('qtd-pista');
let objSuperior = document.getElementById('qtd-superior');
let objInferior = document.getElementById('qtd-inferior');
let objTipo = document.getElementById('tipo-ingresso');
let objQuantidade = document.getElementById('qtd');

//-----
let qtdPista = parseInt(objPista.textContent);
let qtdSuperior = parseInt(objSuperior.textContent);
let qtdInferior = parseInt(objInferior.textContent);
console.log(qtdPista);
console.log(qtdSuperior);
console.log(qtdInferior);


function comprar(){

    let tipoIngresso = objTipo.value;
    let quantidade = parseInt(objQuantidade.value);

    console.log(tipoIngresso);
    console.log(quantidade);

    if(tipoIngresso == null){
        alert('Tipo de ingresso inválido');
        return;
    }

    //desafio 1
    if(isNaN(quantidade) || quantidade <= 0){
        alert('Quantidade invalida');
        return;
    }
    console.log('tipo='+tipoIngresso);
    if(quantidadeDisponivel(tipoIngresso, quantidade)){
        atualizarQuantidade(tipoIngresso, quantidade);
        objTipo.selectedIndex = 0;
        objQuantidade.value = 0;
        alert('Parabéns! Ingressos reservados!');
    } else { 
        alert('A quantidade de ingressos solicitada não está disponível');
    }
    
    
}
function quantidadeDisponivel(tipoIngresso, quantidade){
    let quantidadeMax = 0;
    if(tipoIngresso == 'pista'){
        quantidadeMax = qtdPista;
    } else if(tipoIngresso == 'superior'){
        quantidadeMax = qtdSuperior;        
    } else if(tipoIngresso == 'inferior'){
        quantidadeMax = qtdInferior;                
    }
    return (quantidade <= quantidadeMax);
}

function atualizarQuantidade(tipoIngresso, quantidade){
 
    if(tipoIngresso == 'pista'){
        qtdPista -= quantidade;
        objPista.textContent = qtdPista;
    } else if(tipoIngresso == 'superior'){
        qtdSuperior -= quantidade;
        objSuperior.textContent = qtdSuperior;
    } else if(tipoIngresso == 'inferior'){
        qtdInferior -= quantidade;
        objInferior.textContent = qtdInferior;            
    }   
}



