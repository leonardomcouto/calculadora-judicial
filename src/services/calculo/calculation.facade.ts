import { Calculo } from "@/types/calculo.types";

export class CalculationFacade {
  static async calcular(
    calculo: Calculo
  ): Promise<Calculo> {
    /**
     * Integração temporária.
     *
     * Na próxima etapa vamos plugar:
     *
     * CalculationEngineV2Service
     */

    const principal =
      calculo.debitos.reduce(
        (total, debito) =>
          total +
          Number(
            debito.valorOriginal || 0
          ),
        0
      );

    return {
      ...calculo,

      resultado: {
        ...calculo.resultado,

        principal:
          principal.toFixed(2),

        totalFinal:
          principal.toFixed(2)
      }
    };
  }
}