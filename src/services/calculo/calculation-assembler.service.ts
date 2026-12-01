import {
  Calculo
} from "@/types/calculo.types";

import {
  EngineResult
} from "@/modules/calculo/calculation-engine-v2.service";

export class CalculationAssemblerService {
  static assemble(
    calculo: Calculo,
    resultado: EngineResult
  ): Calculo {
    return {
      ...calculo,

      parcelasCalculadas:
        resultado.parcelasCalculadas,

      indicesHistoricos:
        resultado.indicesHistoricos,

      memoriaCalculo: {
        blocos: [
          {
            titulo:
              "Memória de Cálculo",

            linhas:
              resultado.memoria
          }
        ]
      },

      resultado:
        resultado.resultado
    };
  }
}