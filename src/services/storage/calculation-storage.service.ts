import {
  Calculo
} from "@/types/calculo.types";

export class CalculationStorageService {
  static serialize(
    calculo: Calculo
  ): string {
    return JSON.stringify(
      calculo,
      null,
      2
    );
  }

  static deserialize(
    json: string
  ): Calculo {
    return JSON.parse(
      json
    ) as Calculo;
  }
}