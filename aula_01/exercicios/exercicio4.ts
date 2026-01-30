import leia = require("readline-sync");

const numeros: Set<number> = new Set<number>();
let numero : number;

console.log("Digite 10 numeros inteiros nao repetidos")

while(numeros.size< 10){
    
    numeros.add(leia.questionInt(`Digite o ${numeros.size +1} numero da lista: `));

}

 numero = leia.questionInt("\nDigite o numero que voce deseja encontrar: ");

if(numeros.has(numero)){
    console.log(`\nO numero ${numero} foi encontrado!`);
}else{
    console.log(`\nO numero ${numero} nao foi encontrado!`);
}