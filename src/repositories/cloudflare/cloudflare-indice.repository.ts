import {
  CompetenciaIndice
} from "@/types/indice.types";

import {
  D1Database
} from "@/types/cloudflare.types";

import {
  IndiceRepository
} from "../indice.repository";

export class CloudflareIndiceRepository
  implements IndiceRepository
{
  constructor(
    private db: D1Database
  ) {}

  async buscarIndice(
    indice: string,
    competencia: string
  ) {
    const row =
      await this.db
        .prepare(
          `
          SELECT *
          FROM indices
          WHERE indice = ?
          AND competencia = ?
          LIMIT 1
          `
        )
        .bind(
          indice,
          competencia
        )
        .first<CompetenciaIndice>();

    return row;
  }

  async buscarPeriodo() {
    return [];
  }

  async listar() {
    return [];
  }

  async salvar() {}

  async atualizar() {}

  async excluir() {}
}