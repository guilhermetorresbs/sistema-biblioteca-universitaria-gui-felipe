import { ItemAcervo } from "./ItemAcervo";

export class Livro extends ItemAcervo {
  prazoEmprestimoDias(): number {
    return 14;
  }
}

export class Dvd extends ItemAcervo {
  prazoEmprestimoDias(): number {
    return 7;
  }
}

export class Periodico extends ItemAcervo {
  prazoEmprestimoDias(): number {
    return 3;
  }
}

export class Equipamento extends ItemAcervo {
  prazoEmprestimoDias(): number {
    return 1;
  }
}