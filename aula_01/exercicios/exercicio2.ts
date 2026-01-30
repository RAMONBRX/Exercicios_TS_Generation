import leia = require("readline-sync");

const numeros: Array<number> = new Array<number>();
let numero : number;
console.log("Digite 10 numeros interiros. ");

while(numeros.length< 10){
    
    let numero = leia.questionInt(`Digite o ${numeros.length +1} numero da lista: `)
    if(!numeros.includes(numero) ){
        numeros.push(numero);
    }else{
        console.log("numero ja adicionado, insira outro");
    }
    
}

 numero = leia.questionInt("Digite o numero que voce deseja encontrar: ");

if(numeros.includes(numero)){
    console.log(`O numero ${numero} esta localizado na posicao: ${numeros.indexOf(numero)}`);
}else{
    console.log(`O numero ${numero} nao foi encontrado!`);
}