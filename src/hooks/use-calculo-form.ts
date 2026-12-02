import {
  Calculo
} from "@/types/calculo.types";

import {
  CalculationEngineV2Service
} from "@/modules/calculo/calculation-engine-v2.service";

import {
  CalculationAssemblerService
} from "@/services/calculo/calculation-assembler.service";

import {
  MemoryIndiceRepository
} from "@/repositories/memory/memory-indice.repository";

export class CalculationFacade {
  static async calcular(
    calculo: Calculo
  ): Promise<Calculo> {
    /**
     * Repositório temporário.
     *
     * Futuramente:
     *
     * CloudflareIndiceRepository
     */
    const indiceRepository =
      new MemoryIndiceRepository();

    const engine =
      new CalculationEngineV2Service(
        indiceRepository
      );

    const engineResult =
      await engine.calcular(
        calculo
      );

    const calculoFinal =
      CalculationAssemblerService.assemble(
        calculo,
        engineResult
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