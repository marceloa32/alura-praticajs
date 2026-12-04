//desafio 3
exibirVersao();

function exibirVersao(){
    let objVersao = document.getElementById('versao');
    objVersao.textContent = 'Versao 0.0.1';
}

//desafio 2
function lerDados(){
    let objNome = document.getElementById('nome');
    let objEmail = document.getElementById('email');
    let objMensagem = document.getElementById('mensagem');
    let objDados = document.getElementById('dados');

    let nome = objNome.value;
    let email = objEmail.value;
    let mensagem = objMensagem.value;

    console.log(nome);
    console.log(email);
    console.log(mensagem);
    objDados.textContent = `Nome: ${nome} E-mail: ${email} Mensagem: ${mensagem}`;
}

//desafio 4
exibirSoma(20,30);

function exibirSoma(valor1, valor2){
    let resultado = valor1 + valor2;
    console.log(`${valor1} + ${valor2} = ${resultado}`)
}

//desafio 5
tratarDadosProduto('001;AGUA 500ML;2.99');
tratarDadosProduto('002;XICARA;5.99');

function tratarDadosProduto(texto){
    let campos = texto.split(";");
    console.log(`Codigo: ${campos[0]}`);
    console.log(`Descrição: ${campos[1]}`);
    console.log(`Preço: ${campos[2]}`);
}

//desafio 6
separarNumeros('10,3,5,9');
separarNumeros('2,4,6,8');

function separarNumeros(numeros){
    console.log(`Separando a lista de numeros ${numeros}`);
    let aNumeros = numeros.split(',');
    for(let i = 0; i < aNumeros.length; i++){
        console.log(aNumeros[i]);
    }
}