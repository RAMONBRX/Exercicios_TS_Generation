import leia = require("readline-sync");

const cores: Set<string> = new Set<string>();

cores.add("Azul");
cores.add("Verde");
cores.add("Azul");
cores.add("Vermelho");
cores.add("Amarelo");

//console.table(cores);
for(let cor of cores){
    console.log(cor);
}
//verifica se o numero existe na lista
console.log("O numero 5 existe? ", cores.has("Verde"));

// deletar elemento
cores.delete("Azul");

console.table(cores)