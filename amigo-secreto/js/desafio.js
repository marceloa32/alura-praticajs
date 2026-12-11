//desafio 2

let minhaLista = [1,2,3];
let outra = [4,5,6];

let novaLista = minhaLista.concat(outra);
console.log(novaLista);

//desafio 3
novaLista.pop();
console.log(novaLista);

//desafio 4
console.log(fisherYatesShuffle(novaLista));
function fisherYatesShuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

//desafio 5

function removerDuplicatas(array){
    let novo = [];
    for(let i = 0; i < array.length; i++){
        if(!novo.includes(array[i])){
            novo.push(array[i]);
        }
    }
    return novo;
}

console.log(removerDuplicatas(novaLista));
console.log(removerDuplicatas([2,7,10,9,1,10,3,2,1, 3,7,6,4]));