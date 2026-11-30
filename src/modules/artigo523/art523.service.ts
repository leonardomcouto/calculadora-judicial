import Decimal from "decimal.js";

export type Art523Modo =
  | "multa_honorarios"
  | "somente_multa"
  | "nao_aplicar";

export interface Art523Input {
  valorBase: string;

  modo: Art523Modo;
}

export interface Art523Output {
  multa523: string;

  honorarios523: string;

  total523: string;

  memoria: string[];
}

export class Art523Service {
  static calcular(
    input: Art523Input
  ): Art523Output {
    const base =
      new Decimal(
        input.valorBase
      );

    let multa =
      new Decimal(0);

    let honorarios =
      new Decimal(0);

    if (
      input.modo ===
      "multa_honorarios"
    ) {
      multa =
        base.mul(0.1);

      honorarios =
        base.mul(0.1);
    }

    if (
      input.modo ===
      "somente_multa"
    ) {
      multa =
        base.mul(0.1);
    }

    return {
      multa523:
        multa.toString(),

      honorarios523:
        honorarios.toString(),

      total523:
        multa
          .plus(
            honorarios
          )
          .toString(),

      memoria: [
        `Base: ${base}`
      ]
    };
  }
}