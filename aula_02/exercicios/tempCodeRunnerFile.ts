import leia = require("readline-sync");
import queue = require("../queue");

let clientes = new queue<String>();
let menu: number;

console.log(`    *******************************
    1 - Adicionar Cliente na Fila
    2 - Listar todos os Clientes
    3 - Retirar Cliente da Fila
    0 - Sair

    *******************************`);

do {
  menu = leia.questionInt(`\nEntre com a opcao desejada: \n`);

  switch (menu) {
    case 1: {
      clientes.enqueue(leia.question("Digite o nome: "));
      console.log(`\nFila: \n`);
      clientes.printQueue();
      console.log("\nCliente Adicionado!");
      break;
    }
    case 2: {
      if (!clientes.isEmpty()) {
        console.log(`\nFila:\n`);
        clientes.printQueue();
      } else {
        console.log("\n A fila esta vazia!");
      }

      break;
    }
    case 3: {
      if (!clientes.isEmpty()) {
        clientes.dequeue();
        console.log(`\nFila: \n`);

        clientes.printQueue();

        console.log(`\nCliente Removido!`);
      } else {
        console.log("\n A fila esta vazia!");
      }

      break;
    }
    case 0: {
        break;
    }
    default: {
      console.log(`\nOpção invalida!
                Insira uma opcao do menu.`);
    }
  }
} while (menu !== 0);

console.log("\nPrograma Finalizado!");
