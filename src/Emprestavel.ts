/**
 * Contrato de qualquer item que possa ser emprestado.
 * A classe Biblioteca só conhece este tipo (programar para a interface).
 */
export interface Emprestavel {
  estaDisponivel(): boolean;
  marcarComoEmprestado(): void;
  marcarComoDevolvido(): void;
  prazoEmprestimoDias(): number;
}
