function adicionar(){
    let objAmigo = document.getElementById('nome-amigo');
    let objListaAmigos = document.getElementById('lista-amigos');
    let nomeAmigo = objAmigo.value;

    if(!nomeAmigo){
        alert('Informe o nome de um amigo');
        return;
    }

    let amigos = objListaAmigos.textContent.split(', ');
    if(jaEstaNaLista(amigos, nomeAmigo)){
        alert(`${nomeAmigo} já faz parte do Amigo Secreto`);
        return;
    }

    let buttonAmigo = `<button onclick=remover('${nomeAmigo}')>${nomeAmigo}</button>`;
    if(objListaAmigos.textContent == ''){
        objListaAmigos.innerHTML = buttonAmigo;
    } else { 
        objListaAmigos.innerHTML = objListaAmigos.innerHTML + ', ' + buttonAmigo;
        //objListaAmigos.textContent = objListaAmigos.textContent +', ' + nomeAmigo;
    }

    objAmigo.value = '';
}


function sortear(){

    let objListaAmigos = document.getElementById('lista-amigos');
    let objListaSorteio = document.getElementById('lista-sorteio');

    if(objListaAmigos.textContent == ''){
        alert('Adicione participantes antes de sortear!');
        return;
    }

    let amigos = objListaAmigos.textContent.split(', ');
    if(amigos.length < 3){
        alert('Adicione mais participantes antes de sortear!');
        return;
    }

    objListaSorteio.innerHTML = '';
    let disponiveis = objListaAmigos.textContent.split(', ');
    let sorteio = [];

    let sorteou = false;

    while(!sorteou){

        sorteio = gerarNumeros(amigos.length);

        let ok = true;
        for(let i = 0; i < amigos.length; i++){
            if(sorteio[i] == i){
                console.log(amigos[i] + ' sorteou a si mesmo');
                ok = false;
                break;
            }
        }

        if(ok){
            sorteou = true;
        }
    }

    for(let i = 0; i < amigos.length; i++){

        objListaSorteio.innerHTML = objListaSorteio.innerHTML 
        + `${amigos[i]} -> ${amigos[sorteio[i]]} <br>`;

    }




}

function gerarNumeros(qtd){
    let sorteio = [];
    while(sorteio.length < qtd){
        let numeroEscolhido = parseInt(Math.random() * qtd);
       // console.log(numeroEscolhido);
        if(!sorteio.includes(numeroEscolhido)){
            sorteio.push(numeroEscolhido);
        }
    }
    console.log(sorteio);
    return sorteio;
    
}

function reiniciar(){
    let objAmigo = document.getElementById('nome-amigo');
    let objListaAmigos = document.getElementById('lista-amigos');
    let objListaSorteio = document.getElementById('lista-sorteio');
    objAmigo.value = '';
    objListaAmigos.textContent = '';
    objListaSorteio.textContent = '';
}

function remover(amigo){
    console.log(amigo);
    let objListaAmigos = document.getElementById('lista-amigos');   
    let amigos = objListaAmigos.textContent.split(', ');
    if(amigos.includes(amigo)){
        amigos = removerDoArray(amigos,amigo);
    }
    console.log(amigos);
    let novos = '';
    for(let i = 0; i < amigos.length; i++){
        if(novos.length > 0){
            novos += ', ';
        }
        let buttonAmigo = `<button onclick=remover('${amigos[i]}')>${amigos[i]}</button>`;
        novos += buttonAmigo;
    }
    objListaAmigos.innerHTML = novos;
}

function removerDoArray(array, remover){
    let novo = [];
    for(let i = 0; i < array.length; i++){
        if(array[i] != remover){
            novo.push(array[i]);
        }
    }
    return novo;
}


function jaEstaNaLista(amigos, amigo){
    for(let i = 0; i < amigos.length; i++){
        if(amigos[i].toUpperCase() == amigo.toUpperCase()){
            return true;
        }
    }
    return false;
}