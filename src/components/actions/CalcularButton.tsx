"use client";

import { Button } from "@/components/ui/Button";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

import {
  CalculationFacade
} from "@/services/calculo/calculation.facade";

export function CalcularButton() {
  const {
    calculo,
    setCalculo
  } = useCalculoForm();

  async function handleCalcular() {
    try {
      const calculoCalculado =
        await CalculationFacade.calcular(
          calculo
        );

      setCalculo(
        calculoCalculado
      );

      alert(
        "Cálculo realizado com sucesso."
      );
    } catch (
      error
    ) {
      console.error(
        error
      );

      alert(
        "Erro ao realizar o cálculo."
      );
    }
  }

  return (
    <Button
      variant="success"
      onClick={
        handleCalcular
      }
    >
      Calcular
    </Button>
  );
}
