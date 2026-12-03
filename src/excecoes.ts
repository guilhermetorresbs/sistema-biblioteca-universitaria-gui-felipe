export class BibliotecaException extends Error {
  constructor(mensagem: string) {
    super(mensagem);
  }
}

export class ItemIndisponivelException extends BibliotecaException {
  constructor(codigo: string) {
    super(`Item ${codigo} não está disponível`);
  }
}

export class UsuarioBloqueadoException extends BibliotecaException {
  constructor(matricula: string) {
    super(`Usuário com matrícula ${matricula} está bloqueado`);
  }
}

export class ItemNaoEncontradoException extends BibliotecaException {
  constructor(codigo: string) {
    super(`Item com código ${codigo} não encontrado`);
  }
}

export class UsuarioNaoEncontradoException extends BibliotecaException {
  constructor(matricula: string) {
    super(`Usuário com matrícula ${matricula} não encontrado`);
  }
}