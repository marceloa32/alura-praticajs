let jogos = [
    document.getElementById('game-1'),
    document.getElementById('game-2'),
    document.getElementById('game-3')
];

function alterarStatus(codigoJogo){
    console.log(codigoJogo);
    let pos = codigoJogo - 1;
    let tagLi = jogos[pos];
    let tagDiv = tagLi.querySelector('div');
    let tagA = tagLi.querySelector('a');
    
    if(tagA.innerHTML == 'Devolver'){        
        tagDiv.classList.remove('dashboard__item__img--rented');
        tagA.classList.remove('dashboard__item__button--return');
        tagA.innerHTML = 'Alugar';
    } else { 
        tagDiv.classList.add('dashboard__item__img--rented');
        tagA.classList.add('dashboard__item__button--return');
        tagA.innerHTML = 'Devolver';
    }

}