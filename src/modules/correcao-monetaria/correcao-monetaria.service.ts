import Decimal from "decimal.js";

import {
  CompetenciaIndice
} from "@/types/indice.types";

export interface CorrecaoMonetariaInput {
  valorOriginal: string;

  indice: string;

  dataInicial: string;

  dataFinal: string;

  tabelaIndices:
    CompetenciaIndice[];
}

export interface CompetenciaUtilizada {
  competencia: string;

  indice: string;

  valor: number;

  fator: string;

  fonte: string;
}

export interface CorrecaoMonetariaOutput {
  valorOriginal: string;

  fatorAcumulado: string;

  valorCorrigido: string;

  correcaoMonetaria: string;

  competenciasUtilizadas:
    number;

  competencias:
    CompetenciaUtilizada[];

  indicesHistoricos:
    CompetenciaIndice[];

  memoria: string[];
}

export class CorrecaoMonetariaService {
  static calcular(
    input: CorrecaoMonetariaInput
  ): CorrecaoMonetariaOutput {
    const valorOriginal =
      new Decimal(
        input.valorOriginal
      );

    let fatorAcumulado =
      new Decimal(1);

    const memoria: string[] =
      [];

    const competencias:
      CompetenciaUtilizada[] =
      [];

    const historicos:
      CompetenciaIndice[] = [];

    for (const indice of input.tabelaIndices) {
      const fator =
        new Decimal(1)
          .plus(
            new Decimal(
              indice.valor
            ).div(100)
          );

      fatorAcumulado =
        fatorAcumulado.mul(
          fator
        );

      competencias.push({
        competencia:
          indice.competencia,

        indice:
          indice.indice,

        valor:
          indice.valor,

        fator:
          fator.toString(),

        fonte:
          indice.fonte
      });

      historicos.push(
        indice
      );

      memoria.push(
        `${indice.competencia}: ${indice.valor}%`
      );
    }

    const valorCorrigido =
      valorOriginal.mul(
        fatorAcumulado
      );

    return {
      valorOriginal:
        valorOriginal.toString(),

      fatorAcumulado:
        fatorAcumulado.toString(),

      valorCorrigido:
        valorCorrigido.toString(),

      correcaoMonetaria:
        valorCorrigido
          .minus(
            valorOriginal
          )
          .toString(),

      competenciasUtilizadas:
        competencias.length,

      competencias,

      indicesHistoricos:
        historicos,

      memoria
    };
  }
}