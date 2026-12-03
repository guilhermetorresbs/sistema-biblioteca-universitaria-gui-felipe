export class Usuario {
  public readonly matricula: string;
  public readonly nome: string;
  public bloqueado: boolean;

  constructor(matricula: string, nome: string, bloqueado: boolean = false) {
    this.matricula = matricula;
    this.nome = nome;
    this.bloqueado = bloqueado;
  }

  bloquear(): void {
    this.bloqueado = true;
  }

  desbloquear(): void {
    this.bloqueado = false;
  }
}
