import {
  Calculo,
  ParcelaCalculada
} from "@/types/calculo.types";

import {
  CompetenciaIndice
} from "@/types/indice.types";

import {
  ResultadoConsolidado
} from "@/types/resultado.types";

export interface EngineResult {
  parcelasCalculadas:
    ParcelaCalculada[];

  indicesHistoricos:
    CompetenciaIndice[];

  memoria: string[];

  resultado:
    ResultadoConsolidado;
}

export class CalculationAssemblerService {
  static assemble(
    calculo: Calculo,
    engineResult: EngineResult
  ): Calculo {
    return {
      ...calculo,

      parcelasCalculadas:
        engineResult.parcelasCalculadas,

      indicesHistoricos:
        engineResult.indicesHistoricos,

      memoriaCalculo: {
        blocos: [
          {
            titulo:
              "Memória de Cálculo",

            linhas:
              engineResult.memoria
          }
        ]
      },

      parametrosEfetivos: {
        ...calculo.parametrosEfetivos,

        indiceCorrecao:
          calculo.criterios
            .indiceCorrecao,

        competenciasUtilizadas:
          engineResult.indicesHistoricos
      },

      resultado:
        engineResult.resultado
    };
  }

  static limparResultado(
    calculo: Calculo
  ): Calculo {
    return {
      ...calculo,

      parcelasCalculadas: [],

      indicesHistoricos: [],

      memoriaCalculo: {
        blocos: []
      },

      resultado: {
        principal: "0",

        correcaoMonetaria:
          "0",

        jurosMoratorios:
          "0",

        jurosCompensatorios:
          "0",

        baseMulta: "0",

        multa: "0",

        baseHonorarios: "0",

        honorarios: "0",

        baseArt523: "0",

        multa523: "0",

        honorarios523: "0",

        custas: "0",

        despesas: "0",

        pagamentosOriginal:
          "0",

        pagamentosAtualizados:
          "0",

        subtotalAntesAbatimentos:
          "0",

        totalAbatimentos:
          "0",

        totalFinal: "0"
      }
    };
  }
}
