"use client";

import { Button } from "@/components/ui/Button";

import {
  useCalculoForm
} from "@/hooks/use-calculo-form";

import {
  CodeGeneratorService
} from "@/services/codigo/code-generator.service";

import {
  HashService
} from "@/services/hash/hash.service";

export function SalvarButton() {
  const {
    calculo,
    setCalculo
  } = useCalculoForm();

  async function salvar() {
    let calculoAtual =
      calculo;

    if (
      !calculoAtual.codigo
    ) {
      calculoAtual = {
        ...calculoAtual,

        codigo:
          CodeGeneratorService.generate()
      };
    }

    const hash =
      await HashService.generate(
        calculoAtual
      );

    calculoAtual = {
      ...calculoAtual,

      hash
    };

    setCalculo(
      calculoAtual
    );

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
          calculoAtual
        )
    }
  );

const resultado =
  await response.json();

if (!response.ok) {
  throw new Error(
    resultado.error
  );
}

    alert(
      `Cálculo salvo.\nCódigo: ${calculoAtual.codigo}`
    );
  }

  return (
    <Button
      variant="success"
      onClick={salvar}
    >
      Salvar
    </Button>
  );
}