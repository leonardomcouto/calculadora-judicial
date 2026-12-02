import {
  Calculo,
  Debito,
  ParcelaCalculada
} from "@/types/calculo.types";

import {
  ResultadoConsolidado
} from "@/types/resultado.types";

export interface EngineResult {
  parcelasCalculadas:
    ParcelaCalculada[];

  indicesHistoricos: any[];

  memoria: string[];

  resultado:
    ResultadoConsolidado;
}

export class CalculationEngineService {
  static async calcular(
    calculo: Calculo
  ): Promise<EngineResult> {
    const parcelasCalculadas:
      ParcelaCalculada[] = [];

    const memoria: string[] =
      [];

    let principal = 0;

    for (
      let i = 0;
      i <
      calculo.debitos.length;
      i++
    ) {
      const debito: Debito =
        calculo.debitos[i];

      const valor =
        Number(
          debito.valorOriginal || 0
        );

      principal += valor;

      parcelasCalculadas.push({
        ordem: i + 1,

        vencimento:
          debito.vencimento,

        descricao:
          debito.descricao,

        valorOriginal:
          valor.toFixed(2),

        fatorCorrecao:
          "1.000000",

        valorCorrigido:
          valor.toFixed(2),

        jurosMoratorios:
          "0.00",

        jurosCompensatorios:
          "0.00",

        totalParcela:
          valor.toFixed(2)
      });

      memoria.push(
        `Parcela ${
          i + 1
        }`
      );

      memoria.push(
        `Descrição: ${debito.descricao}`
      );

      memoria.push(
        `Valor Original: ${valor.toFixed(
          2
        )}`
      );

      memoria.push("");
    }

    const resultado:
      ResultadoConsolidado =
      {
        principal:
          principal.toFixed(
            2
          ),

        correcaoMonetaria:
          "0.00",

        jurosMoratorios:
          "0.00",

        jurosCompensatorios:
          "0.00",

        baseMulta:
          principal.toFixed(
            2
          ),

        multa: "0.00",

        baseHonorarios:
          principal.toFixed(
            2
          ),

        honorarios:
          "0.00",

        baseArt523:
          principal.toFixed(
            2
          ),

        multa523:
          "0.00",

        honorarios523:
          "0.00",

        custas: "0.00",

        despesas:
          "0.00",

        pagamentosOriginal:
          "0.00",

        pagamentosAtualizados:
          "0.00",

        subtotalAntesAbatimentos:
          principal.toFixed(
            2
          ),

        totalAbatimentos:
          "0.00",

        totalFinal:
          principal.toFixed(
            2
          )
      };

    return {
      parcelasCalculadas,

      indicesHistoricos:
        [],

      memoria,

      resultado
    };
  }
}