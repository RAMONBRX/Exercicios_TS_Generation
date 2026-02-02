import leia = require("readline-sync");
import Stack = require("../Stack");

let livros = new Stack<String>();
let menu: number;

console.log(`    *******************************
    1 - Adicionar Livro na Pilha
    2 - Listar todos os livros
    3 - Retirar Livro da Pilha
    0 - Sair

    *******************************`);

do {
  menu = leia.questionInt(`\nEntre com a opcao desejada: `);

  switch (menu) {
    case 1: {
      livros.push(leia.question("Digite o nome: "));
      console.log(`\nPilha: \n`);
      livros.printStack();
      console.log("\nLivro Adicionado!");
      break;
    }
    case 2: {
      if (!livros.isEmpty()) {
        console.log(`\nPilha:\n`);
        livros.printStack();
      } else {
        console.log("\n A Pilha esta vazia!");
      }

      break;
    }
    case 3: {
      if (!livros.isEmpty()) {
        livros.pop();
        console.log(`\nPilha: \n`);

        livros.printStack();

        console.log(`\nUm Livro foi retirado da pilha!`);
      } else {
        console.log("\n A Pilha esta vazia!");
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
