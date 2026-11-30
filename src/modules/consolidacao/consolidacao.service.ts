import Decimal from "decimal.js";

export interface ConsolidacaoInput {
  principal: string;

  correcaoMonetaria: string;

  jurosMoratorios: string;

  jurosCompensatorios: string;

  multa: string;

  honorarios: string;

  multa523: string;

  honorarios523: string;

  custas: string;

  despesas: string;

  pagamentosOriginal: string;

  pagamentosAtualizados: string;
}

export class ConsolidacaoService {
  static calcular(
    input: ConsolidacaoInput
  ) {
    const subtotal =
      new Decimal(
        input.principal
      )
        .plus(
          input.correcaoMonetaria
        )
        .plus(
          input.jurosMoratorios
        )
        .plus(
          input.jurosCompensatorios
        )
        .plus(input.multa)
        .plus(
          input.honorarios
        )
        .plus(
          input.multa523
        )
        .plus(
          input.honorarios523
        )
        .plus(input.custas)
        .plus(
          input.despesas
        );

    const totalFinal =
      subtotal.minus(
        input.pagamentosAtualizados
      );

    return {
      principal:
        input.principal,

      correcaoMonetaria:
        input.correcaoMonetaria,

      jurosMoratorios:
        input.jurosMoratorios,

      jurosCompensatorios:
        input.jurosCompensatorios,

      baseMulta:
        input.principal,

      multa:
        input.multa,

      baseHonorarios:
        input.principal,

      honorarios:
        input.honorarios,

      baseArt523:
        input.principal,

      multa523:
        input.multa523,

      honorarios523:
        input.honorarios523,

      custas:
        input.custas,

      despesas:
        input.despesas,

      pagamentosOriginal:
        input.pagamentosOriginal,

      pagamentosAtualizados:
        input.pagamentosAtualizados,

      subtotalAntesAbatimentos:
        subtotal.toString(),

      totalAbatimentos:
        input.pagamentosAtualizados,

      totalFinal:
        totalFinal.toString()
    };
  }
}