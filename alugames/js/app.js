let jogos = [
    document.getElementById('game-1'),
    document.getElementById('game-2'),
    document.getElementById('game-3')
];

function alugados(){
    let alugados = 0;
    for(let jogo = 1; jogo <= 3; jogo++){
        console.log(jogo);
        
        let tagLi = document.getElementById(`game-${jogo}`);    
        let tagA = tagLi.querySelector('a');        
        if(tagA.innerHTML == 'Devolver'){
            alugados++;
        }
    }
    return alugados;
}

function alterarStatus(codigoJogo){
    let tagLi = document.getElementById(`game-${codigoJogo}`);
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
    console.log('jogos alugados = '+alugados());
}