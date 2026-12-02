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
  ): Promise<void> {
    const versaoAtual =
      calculo.historicoVersoes.at(-1)
        ?.versao ?? 1;

    await this.bucket.put(
      `${calculo.codigo}/v${versaoAtual}.json`,
      JSON.stringify(
        calculo,
        null,
        2
      )
    );

    await this.bucket.put(
      `${calculo.codigo}/atual.json`,
      JSON.stringify(
        {
          codigo:
            calculo.codigo,

          versaoAtual,

          arquivo:
            `v${versaoAtual}.json`
        },
        null,
        2
      )
    );
  }

  async recuperar(
    codigo: string
  ): Promise<Calculo | null> {
    const arquivo =
      await this.bucket.get(
        `${codigo}/atual.json`
      );

    if (!arquivo) {
      return null;
    }

    return JSON.parse(
      await arquivo.text()
    ) as Calculo;
  }

  async recuperarVersao(
    codigo: string,
    versao: number
  ): Promise<Calculo | null> {
    const arquivo =
      await this.bucket.get(
        `${codigo}/v${versao}.json`
      );

    if (!arquivo) {
      return null;
    }

    return JSON.parse(
      await arquivo.text()
    ) as Calculo;
  }

  async excluirVersao(
    codigo: string,
    versao: number
  ): Promise<void> {
    await this.bucket.delete(
      `${codigo}/v${versao}.json`
    );
  }
}