//desafio 2

function converterEmValor(texto){
    return parseInt(texto);
}

console.log(converterEmValor(1000));
console.log(converterEmValor(8));

//desafio 3

function calculadora(operacao, operando1, operando2){

    let resultado = 0;

    if(operacao == '+'){
        resultado = operando1 + operando2;
    } else if (operacao == '-'){
        resultado = operando1 - operando2;
    } else if (operacao == '*'){
        resultado = operando1 * operando2;  
    } else if (operacao == '/'){
        if(!operando2){
            console.log('Divisao por zero');
        } else { 
            resultado = operando1 / operando2;
        }
    }

    return resultado;
}

let a = 32;
let b = 8;
console.log(`${a} + ${b} = ${calculadora('+',a,b)}`);
console.log(`${a} - ${b} = ${calculadora('-',a,b)}`);
console.log(`${a} * ${b} = ${calculadora('*',a,b)}`);
console.log(`${a} / ${b} = ${calculadora('/',a,b)}`);


//desafio 4
function par(numero){
    if(numero % 2 == 0){
        console.log(`${numero} é par`);
    } else { 
        console.log(`${numero} é ímpar`);
    }
}

par(31);
par(256);


//desafio c
function converterTemperatura(escalaDesejada, graus){

    let grausConvertidos;

    if(escalaDesejada == 'C'){
        //esta em fahrenheit e vai para celsius
        grausConvertidos = (graus - 32) * (5/9);
    } else if (escalaDesejada = 'F'){
        //esta em celsius e vai para farenheit
        grausConvertidos = graus * (9 / 5) + 32;
    }


    return grausConvertidos;
}

console.log(`0° C = ${converterTemperatura('F', 0)} °F`);
console.log(`32° F = ${converterTemperatura('C', 32)} °C`);
console.log(`30° C = ${converterTemperatura('F', 30)} °F`);
console.log(`77° F = ${converterTemperatura('C', 77)} °C`);