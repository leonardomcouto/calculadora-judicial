"use client";

import {
  Button
} from "@/components/ui/Button";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

export function CalcularButton() {
  const {
    calculo,
    setCalculo
  } = useCalculoForm();

  function calcular() {
    const principal =
      calculo.debitos.reduce(
        (
          total,
          debito
        ) =>
          total +
          Number(
            debito.valorOriginal || 0
          ),
        0
      );

    setCalculo({
      ...calculo,

      resultado: {
        ...calculo.resultado,

        principal:
          principal.toFixed(
            2
          ),

        totalFinal:
          principal.toFixed(
            2
          )
      }
    });
  }

  return (
    <Button
      onClick={
        calcular
      }
    >
      Calcular
    </Button>
  );
}