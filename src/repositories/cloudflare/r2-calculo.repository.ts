import {
  Calculo
} from "@/types/calculo.types";

import {
  CalculoRepository
} from "../calculo.repository";

import {
  R2Bucket
} from "@/types/r2.types";

export class R2CalculoRepository
  implements CalculoRepository
{
  constructor(
    private bucket: R2Bucket
  ) {}

  async salvar(
    calculo: Calculo
  ) {
    await this.bucket.put(
      `${calculo.codigo}/atual.json`,
      JSON.stringify(
        calculo,
        null,
        2
      )
    );
  }

  async recuperar(
    codigo: string
  ) {
    const arquivo =
      await this.bucket.get(
        `${codigo}/atual.json`
      );

    if (!arquivo) {
      return null;
    }

    return JSON.parse(
      await arquivo.text()
    );
  }

  async recuperarVersao() {
    return null;
  }

  async excluirVersao() {}
}