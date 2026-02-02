import leia = require("readline-sync");
import Queue = require("./queue");

const fila = new Queue<string>();

fila.enqueue("Renan");
fila.enqueue("Vivian");
fila.enqueue("Erick");
fila.enqueue(leia.question("Insira o nome: "));

//fila.printQueue();

fila.dequeue();

//fila.printQueue();

let busca = "Erick"
busca.toLowerCase();

console.log(busca);

console.log("Tamanho da Fila", fila.count());

console.log("O Erick esta na fila? ", fila.contains("Erick"));