//desafio 1
console.log('\n\nDesafio 1');
function tipoNumero(numero) {
    if (isNaN(numero)) {
        console.log(`Nao foi informado um número`);
        return;
    }
    numero = parseFloat(numero);
    if (numero > 0) {
        console.log(`O número ${numero} é positivo`);
    } else if (numero < 0) {
        console.log(`O número ${numero} é negativo`);
    } else {
        console.log(`O número é 0`);
    }
}

tipoNumero(-10);
tipoNumero('A');
tipoNumero(1209);
tipoNumero(0);
tipoNumero(0.5);
tipoNumero(-3.141529);

//desafio 2

console.log('\n\nDesafio 2');
function maiorDeIdade(idade) {
    if (isNaN(idade) || idade < 0) {
        console.log(`${idade} não é uma idade válida`);
        return;
    }
    idade = parseInt(idade);
    if (idade >= 18) {
        console.log(`Com ${idade} anos: é maior de idade`);
    } else {
        console.log(`Com ${idade} anos: é menor de idade`);
    }
}

maiorDeIdade(-1);
maiorDeIdade('x');
maiorDeIdade(12);
maiorDeIdade(18);
maiorDeIdade(30);
maiorDeIdade(75);


//desafio 3
console.log('\n\nDesafio 3');
function stringEstaVazia(str) {
    if (isNaN(str)) {
        console.log(`A string ${str} não é válida`);
        return;
    }
    if (str == '') {
        console.log(`A string ${str} está vazia`);
    } else {
        console.log(`A string ${str} não está vazia`);
    }
}

stringEstaVazia(1);
stringEstaVazia('x');
stringEstaVazia('');


//desafio 4
console.log('\n\nDesafio 4');

function isAnoBissexto(ano) {
    if (isNaN(ano)) {
        console.log(`O ano ${ano} informado não é válido`);
        return;
    }

    if (ano < 1582) {
        console.log(`O ano de ${ano} foi antes 1582, ou seja, antes de existir calendário gregoriano com anos bissextos`);
        return;
    }

    if (ano % 4 == 0) {
        if (ano % 100 == 0) {
            if (ano % 400 == 0) {
                console.log(`O ano ${ano} é bissexto`);
            } else {
                console.log(`O ano ${ano} não é bissexto`);
            }
        } else {
            console.log(`O ano ${ano} é bissexto`);
        }
    } else {
        console.log(`O ano ${ano} não é bissexto`);
    }

}

isAnoBissexto(300);
isAnoBissexto(1900);
isAnoBissexto(2000);
isAnoBissexto(2024);
isAnoBissexto(2100);


//desafio 5
console.log('\n\nDesafio 5');

function media(numero1, numero2) {
    if (isNaN(numero1)) {
        console.log(`Não é possível calcular a média. O primeiro número (${numero1}) não é válido`);
        return;
    }
    if (isNaN(numero2)) {
        console.log(`Não é possível calcular a média. O segundo número (${numero2}) não é válido`);
        return;
    }

    console.log(`A média de ${numero1} e ${numero2} é ` + (numero1 + numero2) / 2);
}

media('a', 10);
media(5, 'b');
media(5, 7);
media(-1, 3);



//desafio 6
console.log('\n\nDesafio 6');

function tamanho(arr) {
    if (!arr || !Array.isArray(arr)) {
        return `O array ${arr} é inválido`;
    } else {
        return `O tamanho do array ${arr} é ${arr.length}`;
    }

}

console.log(tamanho('A'));
console.log(tamanho(1));
console.log(tamanho([1, 2, 3, 4, 5]));
console.log(tamanho(['a', 'b', 'c']));
console.log(tamanho(['x', 0]));


//desafios 7
console.log('\n\nDesafios 7');

function estaNoArray(arr, elemento) {

    if (!arr || !Array.isArray(arr)) {
        return `O array ${arr} é inválido`;
    }

    if (!elemento) {
        return `O elemento ${elemento} é inválido`;
    }

    if (arr.includes(elemento)) {
        return `O array ${arr} contém o elemento ${elemento}`;
    } else {
        return `O array ${arr} não contém o elemento ${elemento}`;
    }
}

console.log(estaNoArray(['A', 'B', 'C'], 'A'));
console.log(estaNoArray(['A', 'B', 'C'], 1));
console.log(estaNoArray(['A', 'B', 'C'], null));
console.log(estaNoArray('A', 'A'));
console.log(estaNoArray([0, 1, 2], 'A'));
console.log(estaNoArray([0, 1, 2], 3));
console.log(estaNoArray([3, 4, 5], 3));




//desafio 8
console.log('\n\nDesafio 8');

function estaNoArray2(arr, elemento) {

    if (!arr || !Array.isArray(arr)) {
        return `O array ${arr} é inválido`;
    }

    if (!elemento) {
        return `O elemento ${elemento} é inválido`;
    }

    let achou = false;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === elemento) {
            achou = true;
            break;
        }

    }

    if (achou) {
        return `O array ${arr} contém o elemento ${elemento}`;
    } else {
        return `O array ${arr} não contém o elemento ${elemento}`;
    }
}

console.log(estaNoArray2(['A', 'B', 'C'], 'A'));
console.log(estaNoArray2(['A', 'B', 'C'], '1'));
console.log(estaNoArray2(['A', 'B', 'C'], null));
console.log(estaNoArray2('A', 'A'));
console.log(estaNoArray2([0, 1, 2], 'A'));
console.log(estaNoArray2([0, 1, 2], 3));
console.log(estaNoArray2([3, 4, 5], 3));


//desafio 9
console.log('\n\nDesafio 9');
let coisas = ['tesoura', 'lápis', 'caneta', 'borracha'];
console.log(coisas.includes('cola'));
console.log(coisas.includes('lápis'));

//desafio 10
console.log('\n\nDesafio 10');

function estudanteEstaNoArray(arr, elemento) {

    if (!arr || !Array.isArray(arr)) {
        return `O array ${arr} é inválido`;
    }

    if (!elemento) {
        return `O elemento ${elemento} é inválido`;
    }

    let achou = false;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === elemento) {
            achou = true;
            break;
        }

    }

    if (achou) {
        return `O estudante ${elemento} faz parte do grupo`;
    } else {
        return `O estudante ${elemento} não faz parte do grupo`;
    }
}

let estudantes = ['Enzo', 'Messi', 'Riquelme', 'Alexia', 'Marta', 'Cristiane'];
console.log(estudanteEstaNoArray(estudantes, 1));
console.log(estudanteEstaNoArray(estudantes, 'Messi'));
console.log(estudanteEstaNoArray(estudantes, 'Cristiano'));
console.log(estudanteEstaNoArray(estudantes, 'Alexia'));


//desafio 11
console.log('\n\nDesafio 11');

function somaParProdutoImpar(arr) {
    if (!arr || !Array.isArray(arr)) {
        return `O array ${arr} é inválido`;
    }
    if (arr.length == 0){
        return `O array [${arr}] está vazio, logo a soma = 0 e o produto = 0`;
    }
    let pares = [];
    let impares = [];
    let soma = 0;
    let produto = 1;

    for(let i = 0; i < arr.length; i++){
        if(isNaN(arr[i])){
            return `O array [${arr}] contém elementos que não são números, portando a soma = 0 e o produto = 0`;
        } else {
            if(isPar(arr[i])){
                pares.push(arr[i]);
                soma += arr[i];
            } else { 
                impares.push(arr[i]);
                produto *= arr[i];
            }
        }
        
    }


    return `O array [${arr}] `
    + (pares.length > 0 ? `tem os elementos pares ${pares} com soma = ${soma}` : 'não tem elementos pares')
    + ' e '    
    + (impares.length > 0 ? `tem os elementos ímpares ${impares} com produto = ${produto} `: 'não tem elementos ímpares');

}


function isPar(numero) {
    return numero % 2 == 0;
}

console.log(somaParProdutoImpar([]));
console.log(somaParProdutoImpar('A'));
console.log(somaParProdutoImpar([0, 1, 2, 3]));
console.log(somaParProdutoImpar([4, 5, 'A', 7]));
console.log(somaParProdutoImpar([1, 3, 5, 7, 9]));
console.log(somaParProdutoImpar([2, 4, 6, 8, 10]));