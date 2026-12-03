import { Emprestimo } from "./Emprestimo";
import {
  ItemIndisponivelException,
  ItemNaoEncontradoException,
  UsuarioBloqueadoException,
  UsuarioNaoEncontradoException,
} from "./excecoes";
import { ItemAcervo } from "./ItemAcervo";
import { Usuario } from "./Usuario";

export class Biblioteca {
  private usuarios: Usuario[] = [];
  private itens: ItemAcervo[] = [];
  private emprestimos: Emprestimo[] = [];

  cadastrarUsuario(usuario: Usuario): void {
    this.usuarios.push(usuario);
  }

  cadastrarItem(item: ItemAcervo): void {
    this.itens.push(item);
  }

  emprestar(matricula: string, codigo: string): Emprestimo {
    const usuario = this.usuarios.find((u) => u.matricula === matricula);
    if (!usuario) {
      throw new UsuarioNaoEncontradoException(matricula);
    }

    const item = this.itens.find((i) => i.codigo === codigo);
    if (!item) {
      throw new ItemNaoEncontradoException(codigo);
    }

    if (usuario.bloqueado) {
      throw new UsuarioBloqueadoException(matricula);
    }

    if (!item.estaDisponivel()) {
      throw new ItemIndisponivelException(codigo);
    }

    item.marcarComoEmprestado();
    const emprestimo = new Emprestimo(usuario, item);
    this.emprestimos.push(emprestimo);
    return emprestimo;
  }

  devolver(codigo: string): void {
    const emprestimo = this.emprestimos.find((e) => e.item.codigo === codigo);
    if (!emprestimo) {
      throw new ItemNaoEncontradoException(codigo);
    }

    emprestimo.item.marcarComoDevolvido();
    this.emprestimos = this.emprestimos.filter((e) => e !== emprestimo);
  }

  itensDisponiveis(): ItemAcervo[] {
    return this.itens.filter((i) => i.estaDisponivel());
  }
}
