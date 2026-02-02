import leia = require("readline-sync");

const cores: Array<String> = new Array<String>();

console.log("Digite 5 cores: ")

while(cores.length< 5){
    
    let cor = leia.question(`Digite a ${cores.length +1} cor da lista: `)
    if(!cores.includes(cor) ){
        cores.push(cor)
    }else{
        console.log("cor ja adicionada, insira outra")
    }
    
}

console.log("\nListar todas as cores:\n");

for(let cor of cores){
    console.log(cor);
}

console.log("\nListar todas as cores ordenadas: \n")

cores.sort();
for(let cor of cores){
    console.log(cor);
}