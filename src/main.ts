import { Biblioteca } from "./Biblioteca";
import {
  ItemIndisponivelException,
  ItemNaoEncontradoException,
  UsuarioBloqueadoException,
  UsuarioNaoEncontradoException,
} from "./excecoes";
import { Dvd, Equipamento, Livro, Periodico } from "./Itens";
import { Usuario } from "./Usuario";

const biblioteca = new Biblioteca();

const ana = new Usuario("2024-001", "Ana");
const bruno = new Usuario("2024-002", "Bruno");
const carla = new Usuario("2024-003", "Carla");
carla.bloquear();
biblioteca.cadastrarUsuario(ana);
biblioteca.cadastrarUsuario(bruno);
biblioteca.cadastrarUsuario(carla);

const livro1 = new Livro("L1", "Clean Code");
const livro2 = new Livro("L2", "Algoritmos");
const dvd1 = new Dvd("D1", "DVD Programação");
const dvd2 = new Dvd("D2", "DVD Banco de Dados");
const periodico1 = new Periodico("P1", "Revista Computação");
const periodico2 = new Periodico("P2", "Revista Engenharia");
const equip1 = new Equipamento("E1", "Calculadora Casio");
const equip2 = new Equipamento("E2", "Calculadora HP");
biblioteca.cadastrarItem(livro1);
biblioteca.cadastrarItem(livro2);
biblioteca.cadastrarItem(dvd1);
biblioteca.cadastrarItem(dvd2);
biblioteca.cadastrarItem(periodico1);
biblioteca.cadastrarItem(periodico2);
biblioteca.cadastrarItem(equip1);
biblioteca.cadastrarItem(equip2);

const e1 = biblioteca.emprestar("2024-001", "L1");
console.log(`${e1.usuario.nome} pegou ${e1.item.titulo}, devolução em ${e1.dataPrevistaDevolucao.toLocaleDateString("pt-BR")}`);

const e2 = biblioteca.emprestar("2024-002", "D1");
console.log(`${e2.usuario.nome} pegou ${e2.item.titulo}, devolução em ${e2.dataPrevistaDevolucao.toLocaleDateString("pt-BR")}`);

const e3 = biblioteca.emprestar("2024-001", "E1");
console.log(`${e3.usuario.nome} pegou ${e3.item.titulo}, devolução em ${e3.dataPrevistaDevolucao.toLocaleDateString("pt-BR")}`);

try {
  biblioteca.emprestar("2024-002", "L1");
} catch (e) {
  if (e instanceof ItemIndisponivelException) {
    console.log("Erro: " + e.message);
  }
}

try {
  biblioteca.emprestar("2024-123", "L2");
} catch (e) {
  if (e instanceof UsuarioNaoEncontradoException) {
    console.log("Erro: " + e.message);
  }
}

try {
  biblioteca.emprestar("2024-003", "L2");
} catch (e) {
  if (e instanceof UsuarioBloqueadoException) {
    console.log("Erro: " + e.message);
  }
}

try {
  biblioteca.emprestar("2024-001", "X999");
} catch (e) {
  if (e instanceof ItemNaoEncontradoException) {
    console.log("Erro: " + e.message);
  }
}

biblioteca.devolver("L1");
console.log("L1 disponível após devolução? " + livro1.estaDisponivel());

biblioteca.devolver("D1");
console.log("D1 disponível após devolução? " + dvd1.estaDisponivel());

console.log("Itens disponíveis:");
for (const item of biblioteca.itensDisponiveis()) {
  console.log("- " + item.codigo + ": " + item.titulo);
}
