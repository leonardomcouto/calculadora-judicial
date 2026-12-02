import {
  Calculo
} from "@/types/calculo.types";

import {
  CalculationEngineService
} from "@/modules/calculo/calculation-engine.service";

import {
  CalculationAssemblerService,
  EngineResult
} from "@/services/calculo/calculation-assembler.service";

export class CalculationFacade {
  static async calcular(
    calculo: Calculo
  ): Promise<Calculo> {
    const resultadoEngine: EngineResult =
      await CalculationEngineService.calcular(
        calculo
      );

    const calculoFinal =
      CalculationAssemblerService.assemble(
        calculo,
        resultadoEngine
      );

    return calculoFinal;
  }

  static limpar(
    calculo: Calculo
  ): Calculo {
    return CalculationAssemblerService.limparResultado(
      calculo
    );
  }
}