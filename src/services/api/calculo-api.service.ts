import {
  Calculo
} from "@/types/calculo.types";

export class CalculoApiService {
  static async salvar(
    calculo: Calculo
  ) {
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

    return response.json();
  }

  static async recuperar(
    codigo: string
  ) {
    const response =
      await fetch(
        `/api/calculos/${codigo}`
      );

    return response.json();
  }
}