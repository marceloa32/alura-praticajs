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
    
    if(tagA.innerHTML == 'Devolver' && confirm('Deseja devolver o jogo?')){      
        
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


let palavra1 = "seres";
let palavra2 = "teste";
let palavra3 = "javascript";
let resultado1 = palindromo(palavra1);
let resultado2 = palindromo(palavra2);
let resultado3 = palindromo(palavra3);
console.log(`${palavra1} é palíndromo? ${resultado1}`);
console.log(`${palavra2} é palíndromo? ${resultado2}`);
console.log(`${palavra3} é palíndromo? ${resultado3}`);

function palindromo(palavra){
    let invertida = "";
    for(let letra = palavra.length -1; letra >= 0; letra--){
        invertida += palavra[letra];
    }
    return palavra == invertida;
}