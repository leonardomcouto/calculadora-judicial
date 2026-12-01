import {
  CompetenciaIndice
} from "@/types/indice.types";

import {
  IndiceRepository
} from "../indice.repository";

export class MemoryIndiceRepository
  implements IndiceRepository
{
  private indices:
    CompetenciaIndice[] = [];

  async buscarIndice(
    indice: string,
    competencia: string
  ) {
    return (
      this.indices.find(
        item =>
          item.indice === indice &&
          item.competencia === competencia
      ) ?? null
    );
  }

  async buscarPeriodo(
    indice: string,
    competencias: string[]
  ) {
    return this.indices.filter(
      item =>
        item.indice === indice &&
        competencias.includes(
          item.competencia
        )
    );
  }

  async listar(
    indice: string
  ) {
    return this.indices.filter(
      item =>
        item.indice === indice
    );
  }

  async salvar(
    item: CompetenciaIndice
  ) {
    this.indices.push(
      item
    );
  }

  async atualizar(
    item: CompetenciaIndice
  ) {}

  async excluir() {}
}