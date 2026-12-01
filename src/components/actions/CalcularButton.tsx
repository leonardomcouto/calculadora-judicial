"use client";

import {
  Button
} from "@/components/ui/Button";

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
    const resultado =
      await CalculationFacade.calcular(
        calculo
      );

    setCalculo(
      resultado
    );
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