import Decimal from "decimal.js";

export interface MultaInput {
  valorBase: string;

  percentual: string;

  valorFixo: string;
}

export interface MultaOutput {
  multaPercentual: string;

  multaValorFixo: string;

  multaTotal: string;

  memoria: string[];
}

export class MultaService {
  static calcular(
    input: MultaInput
  ): MultaOutput {
    const base =
      new Decimal(
        input.valorBase || "0"
      );

    const percentual =
      new Decimal(
        input.percentual || "0"
      );

    const valorFixo =
      new Decimal(
        input.valorFixo || "0"
      );

    const multaPercentual =
      base.mul(
        percentual.div(100)
      );

    const multaTotal =
      multaPercentual.plus(
        valorFixo
      );

    return {
      multaPercentual:
        multaPercentual.toString(),

      multaValorFixo:
        valorFixo.toString(),

      multaTotal:
        multaTotal.toString(),

      memoria: [
        `Base: ${base}`,
        `Multa Total: ${multaTotal}`
      ]
    };
  }
}