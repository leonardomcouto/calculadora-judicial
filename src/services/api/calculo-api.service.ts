import {
  Calculo
} from "@/types/calculo.types";

export interface SaveCalculationResponse {
  success: boolean;

  codigo?: string;

  hash?: string;

  error?: string;
}

export class CalculoApiService {
  static async salvar(
    calculo: Calculo
  ): Promise<SaveCalculationResponse> {
    const response =
      await fetch(
        "/api/calculos",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body:
            JSON.stringify(
              calculo
            )
        }
      );

    const resultado =
      await response.json();

    if (!response.ok) {
      throw new Error(
        resultado.error ??
          "Erro ao salvar cálculo."
      );
    }

    return resultado;
  }

  static async recuperar(
    codigo: string
  ): Promise<Calculo> {
    const response =
      await fetch(
        `/api/calculos/${codigo}`
      );

    const resultado =
      await response.json();

    if (!response.ok) {
      throw new Error(
        resultado.error ??
          "Erro ao recuperar cálculo."
      );
    }

    return resultado as Calculo;
  }

  static async verificarSaude() {
    const response =
      await fetch(
        "/api/health"
      );

    if (!response.ok) {
      throw new Error(
        "Serviço indisponível."
      );
    }

    return response.json();
  }
}