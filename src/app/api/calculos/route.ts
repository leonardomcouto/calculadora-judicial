import { NextRequest } from "next/server";

import {
  Calculo
} from "@/types/calculo.types";

import {
  CodeGeneratorService
} from "@/services/codigo/code-generator.service";

import {
  HashService
} from "@/services/hash/hash.service";

import {
  CalculationStorageService
} from "@/services/storage/calculation-storage.service";

export async function POST(
  request: NextRequest
) {
  try {
    const calculo =
      (await request.json()) as Calculo;

    /**
     * Código
     */

    if (!calculo.codigo) {
      calculo.codigo =
        CodeGeneratorService.generate();
    }

    /**
     * Hash
     */

    calculo.hash =
      await HashService.generate(
        calculo
      );

    /**
     * Serialização
     */

    const json =
      CalculationStorageService.serialize(
        calculo
      );

    /**
     * TODO:
     * Persistir em R2
     */

    console.log(
      "JSON preparado:",
      json.length
    );

    return Response.json({
      success: true,

      codigo:
        calculo.codigo,

      hash:
        calculo.hash
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,

        error:
          "Erro ao salvar cálculo."
      },
      {
        status: 500
      }
    );
  }
}