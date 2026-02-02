import leia = require("readline-sync");

const participantes: Map<number, string> = new Map<number, string>();
let matricula:number, nome: string;

participantes.set(1, "Ana");
participantes.set(2, "Samuel");
participantes.set(3, "Leonardo");
participantes.set(4, "Camila");

matricula = leia.questionInt("Insira o numero da matricul: ");
nome = leia.question("insira o nome do participante:")

participantes.set(matricula, nome);

for(let [matricula, nome] of participantes){
    console.log(`Matricula: ${matricula} - Nome: ${nome}`)
}

// Procurar um elemento pela chave
console.log("Exstie a matricula? ", participantes.has(2));

// Procurar um elemento pelo valor
console.log("Existe a participante Ana? ", Array.from(participantes.values()).includes("Ana"));

//Procurar um valor com base na chave
console.log("Qual é nome do aluno com a matricula 3", participantes.get(3));

participantes.delete(3);

console.table(participantes);