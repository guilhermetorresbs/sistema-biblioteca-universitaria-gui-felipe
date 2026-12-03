import { Emprestavel } from "./Emprestavel";


export abstract class ItemAcervo implements Emprestavel {
  public readonly codigo: string;
  public readonly titulo: string;
  private disponivel: boolean = true;

  constructor(codigo: string, titulo: string) {
    this.codigo = codigo;
    this.titulo = titulo;
  }

  estaDisponivel(): boolean {
    return this.disponivel;
  }

  marcarComoEmprestado(): void {
    this.disponivel = false;
  }

  marcarComoDevolvido(): void {
    this.disponivel = true;
  }

  abstract prazoEmprestimoDias(): number;
}
