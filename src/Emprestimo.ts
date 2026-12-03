import { ItemAcervo } from "./ItemAcervo";
import { Usuario } from "./Usuario";

export class Emprestimo {
  public readonly usuario: Usuario;
  public readonly item: ItemAcervo;
  public readonly dataEmprestimo: Date;
  public readonly dataPrevistaDevolucao: Date;

  constructor(usuario: Usuario, item: ItemAcervo) {
    this.usuario = usuario;
    this.item = item;
    this.dataEmprestimo = new Date();
    this.dataPrevistaDevolucao = new Date(this.dataEmprestimo.getTime());
    this.dataPrevistaDevolucao.setDate(
      this.dataPrevistaDevolucao.getDate() + item.prazoEmprestimoDias()
    );
  }
}
