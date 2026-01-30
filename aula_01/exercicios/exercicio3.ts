import leia = require("readline-sync");

const numeros: Set<number> = new Set<number>();

console.log("Digite 10 numeros inteiros nao repetidos")

while(numeros.size< 10){
    
    numeros.add(leia.questionInt(`Digite o ${numeros.size +1} numero da lista: `));

}

console.log("Listar dados do Set: \n")
console.log(numeros)

