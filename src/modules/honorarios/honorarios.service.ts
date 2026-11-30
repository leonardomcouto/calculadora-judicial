import Decimal from "decimal.js";

export interface HonorariosInput {
  valorBase: string;

  multa: string;

  percentual: string;

  valorFixo: string;

  incidirSobreMulta: boolean;
}

export interface HonorariosOutput {
  honorariosTotal: string;

  memoria: string[];
}

export class HonorariosService {
  static calcular(
    input: HonorariosInput
  ): HonorariosOutput {
    let base =
      new Decimal(
        input.valorBase
      );

    if (
      input.incidirSobreMulta
    ) {
      base =
        base.plus(
          input.multa
        );
    }

    const percentual =
      new Decimal(
        input.percentual || "0"
      );

    const fixo =
      new Decimal(
        input.valorFixo || "0"
      );

    const total =
      base
        .mul(
          percentual.div(100)
        )
        .plus(fixo);

    return {
      honorariosTotal:
        total.toString(),

      memoria: [
        `Base: ${base}`,
        `Honorários: ${total}`
      ]
    };
  }
}