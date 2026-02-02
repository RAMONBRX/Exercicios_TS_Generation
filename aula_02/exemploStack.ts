import leia = require("readline-sync");

import Stack = require("./Stack");

const pilha = new Stack<string>();

pilha.push("Renan");
pilha.push("Vivian");
pilha.push("Erick");
pilha.push(leia.question("Insira o nome: "));

pilha.printStack();

pilha.pop();

pilha.printStack();

let busca = "Erick"
busca.toLowerCase();

console.log(busca);

console.log("Tamanho da pilha", pilha.count());

console.log("O Erick esta na pilha? ", pilha.contains("Erick"));