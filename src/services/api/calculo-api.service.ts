import {
  Calculo
} from "@/types/calculo.types";

export interface SaveCalculationResponse {
  success: boolean;

  codigo?: string;

  hash?: string;

  error?: string;
}

const STORAGE_KEY = "calculos_juridicos";

export class CalculoApiService {
  static async salvar(
    calculo: Calculo
  ): Promise<SaveCalculationResponse> {
    try {
      if (typeof window === "undefined") {
        throw new Error(
          "localStorage não disponível no servidor"
        );
      }

      const calculos = this.obterTodos();
      calculos[calculo.codigo] = calculo;

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(calculos)
      );

      return {
        success: true,
        codigo: calculo.codigo,
        hash: calculo.hash
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Erro ao salvar cálculo."
      };
    }
  }

  static async recuperar(
    codigo: string
  ): Promise<Calculo> {
    try {
      if (typeof window === "undefined") {
        throw new Error(
          "localStorage não disponível no servidor"
        );
      }

      const calculos = this.obterTodos();
      const calculo = calculos[codigo];

      if (!calculo) {
        throw new Error(
          "Cálculo não encontrado."
        );
      }

      return calculo;
    } catch (error) {
      throw error;
    }
  }

  private static obterTodos(): Record<
    string,
    Calculo
  > {
    if (typeof window === "undefined") {
      return {};
    }

    try {
      const dados =
        localStorage.getItem(
          STORAGE_KEY
        );

      return dados
        ? JSON.parse(dados)
        : {};
    } catch {
      return {};
    }
  }

  static async verificarSaude() {
    return {
      status: "ok",
      timestamp: new Date().toISOString()
    };
  }
}