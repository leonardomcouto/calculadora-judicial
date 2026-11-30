import Decimal from "decimal.js";

export interface JurosInput {
  valorBase: string;

  taxaMensal: string;

  dataInicial: string;

  dataFinal: string;

  tipo:
    | "simples"
    | "compostos";

  proRataDie: boolean;
}

export interface JurosOutput {
  valorBase: string;

  juros: string;

  valorFinal: string;

  memoria: string[];
}

export class JurosService {
  static calcular(
    input: JurosInput
  ): JurosOutput {
    const base =
      new Decimal(
        input.valorBase
      );

    const taxa =
      new Decimal(
        input.taxaMensal
      );

    const meses = 1;

    let juros =
      new Decimal(0);

    if (
      input.tipo ===
      "compostos"
    ) {
      juros =
        base
          .mul(
            new Decimal(1)
              .plus(
                taxa.div(
                  100
                )
              )
              .pow(
                meses
              )
          )
          .minus(base);
    } else {
      juros =
        base.mul(
          taxa
            .div(100)
            .mul(meses)
        );
    }

    return {
      valorBase:
        base.toString(),

      juros:
        juros.toString(),

      valorFinal:
        base
          .plus(juros)
          .toString(),

      memoria: [
        `Base: ${base.toString()}`,
        `Juros: ${juros.toString()}`
      ]
    };
  }
}